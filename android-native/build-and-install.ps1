$ErrorActionPreference = "Stop"

$jdk = "E:\CLion-2026.1.win\jbr\bin"
$sdk = "C:\Users\Lychee\.gemini\antigravity\scratch\android-env\sdk"
$adb = "$sdk\platform-tools\adb.exe"

# Locate build-tools dir (handle either 34.0.0 or android-14 subfolder from zip)
$btDir = Get-ChildItem "$sdk\build-tools" -Recurse -Filter "aapt2.exe" | Select-Object -First 1 -ExpandProperty DirectoryName
$androidJar = Get-ChildItem "$sdk\platforms" -Recurse -Filter "android.jar" | Select-Object -First 1 -ExpandProperty FullName

if (-not $btDir) { throw "aapt2.exe not found under $sdk\build-tools" }
if (-not $androidJar) { throw "android.jar not found under $sdk\platforms" }

$projectRoot = "C:\Users\Lychee\.gemini\antigravity\scratch\echo-english"
$nativeDir = "$projectRoot\android-native"
$buildDir = "$nativeDir\build"
$assetsDir = "$buildDir\assets\www"
$classesDir = "$buildDir\classes"
$dexDir = "$buildDir\dex"

if (Test-Path $buildDir) { Remove-Item -Recurse -Force $buildDir }
New-Item -ItemType Directory -Force -Path $assetsDir, $classesDir, $dexDir | Out-Null

Write-Host "[1/5] Copying H5 bundle into APK assets..."
Copy-Item -Recurse -Force "$projectRoot\dist\build\h5\*" $assetsDir

Write-Host "[2/5] Compiling MainActivity.java..."
& "$jdk\javac.exe" -source 8 -target 8 -classpath $androidJar -d $classesDir "$nativeDir\src\com\echoenglish\app\MainActivity.java"
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Host "[3/5] Converting bytecode to DEX via d8..."
$classFiles = Get-ChildItem $classesDir -Recurse -Filter "*.class" | ForEach-Object { $_.FullName }
$d8Jar = "$btDir\lib\d8.jar"
& "$jdk\java.exe" -cp $d8Jar com.android.tools.r8.D8 --lib $androidJar --min-api 24 --output $dexDir $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Host "[4/5] Packaging APK with aapt2 + zipalign + apksigner..."
$unsignedApk = "$buildDir\echo-unsigned.apk"
$alignedApk = "$buildDir\echo-aligned.apk"
$finalApk = "$nativeDir\EchoEnglish-debug.apk"

& "$btDir\aapt2.exe" link -o $unsignedApk -I $androidJar --manifest "$nativeDir\AndroidManifest.xml" -A "$buildDir\assets" --min-sdk-version 24 --target-sdk-version 34 --version-code 1 --version-name "1.0.0"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# Add classes.dex into APK (zip)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($unsignedApk, [System.IO.Compression.ZipArchiveMode]::Update)
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$dexDir\classes.dex", "classes.dex", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
$zip.Dispose()

& "$btDir\zipalign.exe" -f -p 4 $unsignedApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

# Create debug keystore if needed
$keystore = "$nativeDir\debug.keystore"
if (-not (Test-Path $keystore)) {
  & "$jdk\keytool.exe" -genkeypair -v -keystore $keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=EchoEnglish,OU=Dev,O=Echo,L=CN,S=CN,C=CN"
}

$apksignerJar = "$btDir\lib\apksigner.jar"
& "$jdk\java.exe" -jar $apksignerJar sign --ks $keystore --ks-pass pass:android --key-pass pass:android --ks-key-alias androiddebugkey --out $finalApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

Write-Host "[5/5] Installing APK to iQOO Pad2 Pro via ADB..."
& $adb install -r $finalApk
if ($LASTEXITCODE -ne 0) { throw "adb install failed" }

Write-Host "Launching Echo 语听 on tablet..."
& $adb shell am start -n com.echoenglish.app/.MainActivity
Write-Host "DONE! APK saved at: $finalApk"

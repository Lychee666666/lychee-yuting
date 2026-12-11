package com.echoenglish.app;

import android.content.res.AssetManager;
import android.net.Uri;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

class LocalAssetServer implements Runnable {
    private final AssetManager assets;
    private ServerSocket serverSocket;
    private volatile boolean running = true;
    private int port = 0;

    LocalAssetServer(AssetManager assets) throws IOException {
        this.assets = assets;
        try {
            this.serverSocket = new ServerSocket(18421, 32, InetAddress.getByName("127.0.0.1"));
        } catch (IOException e) {
            this.serverSocket = new ServerSocket(0, 32, InetAddress.getByName("127.0.0.1"));
        }
        this.port = this.serverSocket.getLocalPort();
    }

    int getPort() {
        return port;
    }

    void start() {
        Thread t = new Thread(this, "EchoLocalServer");
        t.setDaemon(true);
        t.start();
    }

    void stop() {
        running = false;
        try {
            if (serverSocket != null) serverSocket.close();
        } catch (IOException ignored) {
        }
    }

    @Override
    public void run() {
        while (running) {
            try {
                Socket client = serverSocket.accept();
                Thread worker = new Thread(new ClientHandler(assets, client));
                worker.setDaemon(true);
                worker.start();
            } catch (IOException e) {
                if (!running) break;
            }
        }
    }
}

class ClientHandler implements Runnable {
    private final AssetManager assets;
    private final Socket socket;

    ClientHandler(AssetManager assets, Socket socket) {
        this.assets = assets;
        this.socket = socket;
    }

    @Override
    public void run() {
        try (Socket s = socket) {
            s.setSoTimeout(10000);
            BufferedReader reader = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
            String requestLine = reader.readLine();
            if (requestLine == null || requestLine.isEmpty()) return;

            String rangeHeader = null;
            String line;
            while ((line = reader.readLine()) != null && !line.isEmpty()) {
                if (line.toLowerCase().startsWith("range:")) {
                    rangeHeader = line.substring(6).trim();
                }
            }

            String[] parts = requestLine.split(" ");
            String rawPath = parts.length > 1 ? parts[1] : "/index.html";
            int qIdx = rawPath.indexOf('?');
            if (qIdx >= 0) rawPath = rawPath.substring(0, qIdx);
            rawPath = URLDecoder.decode(rawPath, "UTF-8");
            if (rawPath.isEmpty() || "/".equals(rawPath)) {
                rawPath = "/index.html";
            }

            String assetPath = "www" + rawPath;
            byte[] data = readAsset(assetPath);
            if (data == null) {
                assetPath = "www/index.html";
                data = readAsset(assetPath);
            }

            OutputStream out = s.getOutputStream();
            if (data == null) {
                byte[] notFound = "Not Found".getBytes(StandardCharsets.UTF_8);
                String hdr = "HTTP/1.1 404 Not Found\r\nContent-Length: " + notFound.length + "\r\nConnection: close\r\n\r\n";
                out.write(hdr.getBytes(StandardCharsets.UTF_8));
                out.write(notFound);
                out.flush();
                return;
            }

            String mime = MainActivity.guessMimeType(assetPath);
            int total = data.length;

            if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                String spec = rangeHeader.substring(6).trim();
                String[] bounds = spec.split("-", -1);
                int start = bounds[0].isEmpty() ? 0 : Integer.parseInt(bounds[0]);
                int end = (bounds.length > 1 && !bounds[1].isEmpty()) ? Integer.parseInt(bounds[1]) : total - 1;
                if (start < 0) start = 0;
                if (end >= total) end = total - 1;
                int len = Math.max(0, end - start + 1);

                String hdr = "HTTP/1.1 206 Partial Content\r\n"
                        + "Content-Type: " + mime + "\r\n"
                        + "Accept-Ranges: bytes\r\n"
                        + "Content-Range: bytes " + start + "-" + end + "/" + total + "\r\n"
                        + "Content-Length: " + len + "\r\n"
                        + "Access-Control-Allow-Origin: *\r\n"
                        + "Connection: close\r\n\r\n";
                out.write(hdr.getBytes(StandardCharsets.UTF_8));
                out.write(data, start, len);
                out.flush();
            } else {
                String hdr = "HTTP/1.1 200 OK\r\n"
                        + "Content-Type: " + mime + "\r\n"
                        + "Accept-Ranges: bytes\r\n"
                        + "Content-Length: " + total + "\r\n"
                        + "Access-Control-Allow-Origin: *\r\n"
                        + "Connection: close\r\n\r\n";
                out.write(hdr.getBytes(StandardCharsets.UTF_8));
                out.write(data);
                out.flush();
            }
        } catch (Exception ignored) {
        }
    }

    private byte[] readAsset(String path) {
        try (InputStream is = assets.open(path);
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) != -1) {
                bos.write(buf, 0, n);
            }
            return bos.toByteArray();
        } catch (IOException e) {
            return null;
        }
    }
}

class JsDoneRunnable implements Runnable {
    private final WebView webView;
    private final String utteranceId;

    JsDoneRunnable(WebView webView, String utteranceId) {
        this.webView = webView;
        this.utteranceId = utteranceId;
    }

    @Override
    public void run() {
        if (webView != null) {
            webView.evaluateJavascript(
                    "window.__onAndroidTtsEnd && window.__onAndroidTtsEnd(" + utteranceId + ");",
                    null
            );
        }
    }
}

class EchoTtsListener extends UtteranceProgressListener {
    private final MainActivity activity;

    EchoTtsListener(MainActivity activity) {
        this.activity = activity;
    }

    @Override
    public void onStart(String utteranceId) {}

    @Override
    public void onDone(String utteranceId) {
        activity.notifyJsDone(utteranceId);
    }

    @Override
    public void onError(String utteranceId) {
        activity.notifyJsDone(utteranceId);
    }
}

class EchoChromeClient extends WebChromeClient {
    private final MainActivity activity;

    EchoChromeClient(MainActivity activity) {
        this.activity = activity;
    }

    @Override
    public boolean onShowFileChooser(
            WebView webView,
            ValueCallback<Uri[]> callback,
            FileChooserParams fileChooserParams
    ) {
        return activity.openFilePicker(callback);
    }
}

class EchoWebViewClient extends WebViewClient {
}

class AndroidTtsBridge {
    private final MainActivity activity;

    AndroidTtsBridge(MainActivity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public void speak(String text, float rate, String lang, int token) {
        activity.speakNative(text, rate, lang, token);
    }

    @JavascriptInterface
    public void stop() {
        activity.stopNative();
    }
}

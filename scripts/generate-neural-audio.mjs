import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const lessonsFile = path.join(projectRoot, 'src', 'data', 'lessons.ts');
const outAudioDir = path.join(projectRoot, 'src', 'static', 'audio');
const manifestFile = path.join(projectRoot, 'src', 'data', 'audioManifest.ts');

fs.mkdirSync(outAudioDir, { recursive: true });

// Extract BUILTIN_LESSONS from TypeScript file cleanly by stripping TS syntax
const tsSource = fs.readFileSync(lessonsFile, 'utf-8');
const jsSource = tsSource
  .replace(/^import .*?;\s*/gm, '')
  .replace(/export const BUILTIN_LESSONS:\s*Lesson\[\]\s*=/, 'const BUILTIN_LESSONS =') +
  '\nreturn BUILTIN_LESSONS;';
const BUILTIN_LESSONS = new Function(jsSource)();

const VOICE_MAP = {
  en: 'en-US-AndrewNeural',
  zh: 'zh-CN-YunxiNeural'
};

// Collect all unique (lang, text) pairs
const itemsMap = new Map();
function addItem(lang, text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const key = `${lang}|${clean}`;
  if (!itemsMap.has(key)) {
    const hash = crypto.createHash('md5').update(key).digest('hex').slice(0, 12);
    itemsMap.set(key, { key, lang, text: clean, hash });
  }
}

// Narrator cues
for (let i = 1; i <= 10; i++) {
  addItem('zh', `第${i}句，英文`);
}
addItem('zh', '讲解');
addItem('zh', '英文重复');
addItem('zh', '英文再次重复');
addItem('zh', '您听完啦，真棒！');

// All lesson sentences, translations, chunks, and keywords
for (const lesson of BUILTIN_LESSONS) {
  for (const s of lesson.sentences) {
    addItem('en', s.en);
    addItem('zh', `翻译。${s.zh}`);
    for (const c of s.chunks || []) {
      addItem('en', c.en);
      addItem('zh', `${c.zh}。${c.breakdown}`);
    }
    for (const kw of s.keyWords || []) {
      addItem('en', kw.word);
    }
  }
}

const items = Array.from(itemsMap.values());
console.log(`Total unique neural audio clips to prepare: ${items.length}`);

async function synthesizeOne(item, attempt = 1) {
  const destPath = path.join(outAudioDir, `${item.hash}.mp3`);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 512) {
    return true;
  }

  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE_MAP[item.lang], OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(item.text);
    const chunks = [];
    await new Promise((resolve, reject) => {
      audioStream.on('data', (d) => chunks.push(d));
      audioStream.on('end', resolve);
      audioStream.on('error', reject);
    });
    const buf = Buffer.concat(chunks);
    if (buf.length < 256) {
      throw new Error('Empty audio buffer');
    }
    fs.writeFileSync(destPath, buf);
    return true;
  } catch (err) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 800 * attempt));
      return synthesizeOne(item, attempt + 1);
    }
    console.error(`Failed [${item.lang}] ${item.text.slice(0, 30)}:`, err?.message || err);
    return false;
  }
}

// Run with concurrency = 4
let done = 0;
let ok = 0;
let cursor = 0;

async function worker() {
  while (cursor < items.length) {
    const idx = cursor++;
    const item = items[idx];
    const success = await synthesizeOne(item);
    done++;
    if (success) ok++;
    if (done % 15 === 0 || done === items.length) {
      console.log(`Progress: ${done}/${items.length} (success: ${ok})`);
    }
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);

// Write audioManifest.ts
const entries = {};
for (const item of items) {
  const destPath = path.join(outAudioDir, `${item.hash}.mp3`);
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 512) {
    entries[item.key] = `/static/audio/${item.hash}.mp3`;
  }
}

const manifestTs = `// Auto-generated Neural TTS offline audio manifest (zh-CN-YunxiNeural + en-US-AndrewNeural)
export const NEURAL_AUDIO_MANIFEST: Record<string, string> = ${JSON.stringify(entries, null, 2)};
`;

fs.writeFileSync(manifestFile, manifestTs, 'utf-8');
console.log(`Manifest written with ${Object.keys(entries).length} neural audio clips.`);
process.exit(0);

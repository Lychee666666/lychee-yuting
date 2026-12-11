import { getAiConfig } from './storage';
import { NEURAL_AUDIO_MANIFEST } from '../data/audioManifest';

let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
let segmentTimer: ReturnType<typeof setTimeout> | null = null;
let currentPlayToken = 0;

// #ifdef H5
let activeHtmlAudio: HTMLAudioElement | null = null;
// #endif
let activeUniAudio: UniApp.InnerAudioContext | null = null;

interface AndroidTTSBridge {
  speak(text: string, rate: number, lang: string, token: number): void;
  stop(): void;
}

declare global {
  interface Window {
    AndroidTTS?: AndroidTTSBridge;
    __onAndroidTtsEnd?: (token: number) => void;
  }
}

let activeNativeOnEnd: (() => void) | null = null;

function clearTimers() {
  if (fallbackTimer !== null) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  if (segmentTimer !== null) {
    clearTimeout(segmentTimer);
    segmentTimer = null;
  }
}

export function stopSpeech(): void {
  currentPlayToken += 1;
  activeNativeOnEnd = null;
  clearTimers();

  // #ifdef H5
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.src = '';
    } catch {
      // ignore
    }
    activeHtmlAudio = null;
  }
  if (typeof window !== 'undefined') {
    if (window.AndroidTTS) {
      try {
        window.AndroidTTS.stop();
      } catch {
        // ignore
      }
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
  // #endif

  if (activeUniAudio) {
    try {
      activeUniAudio.stop();
      activeUniAudio.destroy();
    } catch {
      // ignore
    }
    activeUniAudio = null;
  }
}

function pickVoice(lang: 'en-US' | 'en-GB' | 'zh-CN'): SpeechSynthesisVoice | null {
  // #ifdef H5
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  if (lang === 'zh-CN') {
    const zhPrefs = ['Microsoft Yunxi', 'Microsoft Xiaoxiao', 'Google 普通话', 'Ting-Ting', 'zh-CN', 'zh'];
    for (const kw of zhPrefs) {
      const found = voices.find((v) => v.name.includes(kw) || v.lang.toLowerCase().startsWith(kw.toLowerCase()));
      if (found) return found;
    }
    return voices.find((v) => v.lang.toLowerCase().startsWith('zh')) || null;
  }

  const preferredKeywords =
    lang === 'en-GB'
      ? ['Google UK English', 'Microsoft Libby', 'Microsoft Sonia', 'Daniel', 'en-GB']
      : ['Google US English', 'Microsoft Andrew', 'Microsoft Guy', 'Microsoft Aria', 'Samantha', 'en-US'];

  for (const kw of preferredKeywords) {
    const found = voices.find((v) => v.name.includes(kw) || v.lang === kw);
    if (found) return found;
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('en')) || null;
  // #endif
  return null;
}

export interface SpeakOptions {
  lang?: 'en' | 'zh';
  rate?: number;
  /** 可选：播放官方真题原声 MP3 的指定区间 */
  audioUrl?: string;
  startSec?: number;
  endSec?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

function playMp3Url(
  url: string,
  rate: number,
  token: number,
  options: SpeakOptions,
  fallbackFn: () => void
): void {
  // #ifdef H5
  if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
    try {
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.5, Math.min(2.0, rate));
      activeHtmlAudio = audio;

      const finish = () => {
        if (token !== currentPlayToken) return;
        clearTimers();
        if (activeHtmlAudio === audio) {
          audio.pause();
          activeHtmlAudio = null;
        }
        options.onEnd?.();
      };

      audio.onended = finish;
      audio.onerror = () => {
        if (token !== currentPlayToken) return;
        clearTimers();
        activeHtmlAudio = null;
        fallbackFn();
      };

      const startAt = options.startSec ?? 0;
      const endAt = options.endSec;

      const startPlayback = () => {
        if (token !== currentPlayToken) return;
        if (startAt > 0) {
          try {
            audio.currentTime = startAt;
          } catch {
            // ignore
          }
        }
        options.onStart?.();
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (token === currentPlayToken) {
              activeHtmlAudio = null;
              fallbackFn();
            }
          });
        }
        if (endAt !== undefined && endAt > startAt) {
          const ms = Math.round(((endAt - startAt) * 1000) / audio.playbackRate);
          segmentTimer = setTimeout(finish, Math.max(250, ms));
        }
      };

      if (startAt > 0) {
        audio.onloadedmetadata = startPlayback;
      } else {
        startPlayback();
      }
      return;
    } catch {
      fallbackFn();
      return;
    }
  }
  // #endif

  // Non-H5 (WeChat Mini Program / App) via uni.createInnerAudioContext
  try {
    const ctx = uni.createInnerAudioContext();
    activeUniAudio = ctx;
    ctx.src = url;
    ctx.playbackRate = Math.max(0.5, Math.min(2.0, rate));
    if (options.startSec && options.startSec > 0) {
      ctx.startTime = options.startSec;
    }
    ctx.onPlay(() => {
      if (token === currentPlayToken) options.onStart?.();
    });
    ctx.onEnded(() => {
      if (token === currentPlayToken) {
        clearTimers();
        options.onEnd?.();
      }
    });
    ctx.onError(() => {
      if (token === currentPlayToken) {
        clearTimers();
        fallbackFn();
      }
    });
    ctx.play();
    if (options.endSec !== undefined && options.startSec !== undefined && options.endSec > options.startSec) {
      const ms = Math.round(((options.endSec - options.startSec) * 1000) / rate);
      segmentTimer = setTimeout(() => {
        if (token === currentPlayToken) {
          try {
            ctx.stop();
          } catch {
            // ignore
          }
          options.onEnd?.();
        }
      }, Math.max(250, ms));
    }
  } catch {
    fallbackFn();
  }
}

/**
 * 跨端真人语音播放引擎（优先级从高到低）：
 * 1. 官方真题原声 MP3 切片（当课程附带 audioUrl 且为英文原句时）
 * 2. 预合成微软神经真人语音 MP3（zh-CN-YunxiNeural 云希 + en-US-AndrewNeural）
 * 3. Android 原生 TextToSpeech / 浏览器 Web Speech API 兜底（用于用户新粘贴的未合成文本）
 */
export function speakText(text: string, options: SpeakOptions = {}): void {
  stopSpeech();
  const token = currentPlayToken;
  const rate = options.rate ?? 1.0;
  const langKey: 'en' | 'zh' = options.lang === 'zh' ? 'zh' : 'en';
  const clean = text.trim();

  const runSystemFallback = () => {
    if (token !== currentPlayToken) return;
    const config = getAiConfig();
    const targetLang: 'en-US' | 'en-GB' | 'zh-CN' =
      langKey === 'zh' ? 'zh-CN' : config.voiceAccent || 'en-US';

    // #ifdef H5
    if (typeof window !== 'undefined' && window.AndroidTTS) {
      try {
        activeNativeOnEnd = () => {
          if (token === currentPlayToken) options.onEnd?.();
        };
        window.__onAndroidTtsEnd = (doneToken: number) => {
          if (doneToken === currentPlayToken && activeNativeOnEnd) {
            const cb = activeNativeOnEnd;
            activeNativeOnEnd = null;
            cb();
          }
        };
        options.onStart?.();
        window.AndroidTTS.speak(clean, rate, targetLang, token);
        return;
      } catch {
        // fall through
      }
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = targetLang;
        utter.rate = targetLang === 'zh-CN' ? Math.min(1.6, rate * 1.08) : rate;
        const voice = pickVoice(targetLang);
        if (voice) utter.voice = voice;

        utter.onstart = () => {
          if (token === currentPlayToken) options.onStart?.();
        };
        utter.onend = () => {
          if (token === currentPlayToken) options.onEnd?.();
        };
        utter.onerror = () => {
          if (token === currentPlayToken) {
            options.onError?.();
            options.onEnd?.();
          }
        };
        window.speechSynthesis.speak(utter);
        return;
      } catch {
        // fall through
      }
    }
    // #endif

    options.onStart?.();
    const unitCount =
      langKey === 'zh'
        ? Math.max(4, clean.length / 2.8)
        : Math.max(2, clean.split(/\s+/).length / 2.2);
    const durationMs = Math.round((unitCount * 1000) / rate);
    fallbackTimer = setTimeout(() => {
      if (token === currentPlayToken) options.onEnd?.();
    }, Math.max(900, durationMs));
  };

  // Priority 1: Official exam MP3 segment
  if (options.audioUrl && langKey === 'en') {
    playMp3Url(options.audioUrl, rate, token, options, runSystemFallback);
    return;
  }

  // Priority 2: Pre-synthesized Microsoft Neural TTS offline MP3
  const manifestKey = `${langKey}|${clean}`;
  const neuralUrl = NEURAL_AUDIO_MANIFEST[manifestKey];
  if (neuralUrl) {
    playMp3Url(neuralUrl, rate, token, options, runSystemFallback);
    return;
  }

  // Priority 3: System TTS fallback
  runSystemFallback();
}

export function speakWord(word: string): void {
  if (!word.trim()) return;
  speakText(word.trim(), { lang: 'en', rate: 0.95 });
}

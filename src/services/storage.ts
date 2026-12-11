import { BUILTIN_LESSONS } from '../data/lessons';
import type { AiConfig, Lesson, StudyStats, VocabItem } from '../types';

const KEYS = {
  VOCAB: 'echo_vocab_list_v1',
  CUSTOM_LESSONS: 'echo_custom_lessons_v1',
  AI_CONFIG: 'echo_ai_config_v1',
  STATS: 'echo_study_stats_v1'
};

const DEFAULT_AI_CONFIG: AiConfig = {
  mode: 'demo',
  baseUrl: 'https://api.openai.com/v1',
  apiKey: '',
  model: 'gpt-4o-mini',
  voiceAccent: 'en-US'
};

const DEFAULT_STATS: StudyStats = {
  totalSentencesListened: 0,
  totalDictationsCompleted: 0,
  lastStudyDate: '',
  streakDays: 1
};

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getCustomLessons(): Lesson[] {
  try {
    const raw = uni.getStorageSync(KEYS.CUSTOM_LESSONS);
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveCustomLesson(lesson: Lesson): void {
  const list = getCustomLessons();
  const next = [lesson, ...list.filter((l) => l.id !== lesson.id)];
  uni.setStorageSync(KEYS.CUSTOM_LESSONS, next);
}

export function deleteCustomLesson(lessonId: string): void {
  const list = getCustomLessons().filter((l) => l.id !== lessonId);
  uni.setStorageSync(KEYS.CUSTOM_LESSONS, list);
}

export function importLessonsFromJson(rawText: string): {
  added: number;
  updated: number;
  total: number;
} {
  const parsed = JSON.parse(rawText.trim());
  const rawList: any[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.lessons)
    ? parsed.lessons
    : parsed && typeof parsed === 'object'
    ? [parsed]
    : [];

  if (!rawList.length) {
    throw new Error('未识别到有效课程数据，请检查 JSON 格式');
  }

  const existing = getCustomLessons();
  const map = new Map<string, Lesson>();
  existing.forEach((l) => map.set(l.id, l));

  let added = 0;
  let updated = 0;

  rawList.forEach((item, idx) => {
    if (!item || !Array.isArray(item.sentences) || item.sentences.length === 0) {
      return;
    }
    const id = String(item.id || `import-${Date.now()}-${idx}`);
    const track = ['CET6', 'KAOYAN', 'TED', 'AI'].includes(item.track) ? item.track : 'CET6';
    const level =
      item.level || (track === 'CET6' ? 'CET-6' : track === 'KAOYAN' ? '考研一' : track === 'TED' ? 'TED' : '自定义');

    const normalized: Lesson = {
      id,
      title: String(item.title || `导入课程 ${idx + 1}`),
      subtitle: String(item.subtitle || '手动导入精听课程'),
      sourceTag: String(item.sourceTag || `${level} · 导入课程`),
      track,
      level,
      category: String(item.category || '导入课程'),
      durationMin: Number(item.durationMin) || Math.max(4, item.sentences.length * 2),
      coverEmoji: String(item.coverEmoji || (track === 'CET6' ? '📘' : track === 'KAOYAN' ? '🎓' : '🎤')),
      themeGradient: String(
        item.themeGradient ||
          (track === 'CET6'
            ? 'linear-gradient(160deg, #1e3a8a 0%, #2563eb 55%, #3b82f6 100%)'
            : track === 'KAOYAN'
            ? 'linear-gradient(160deg, #312e81 0%, #4338ca 55%, #6366f1 100%)'
            : 'linear-gradient(160deg, #881337 0%, #be123c 55%, #e11d48 100%)')
      ),
      accentColor: String(item.accentColor || '#15803D'),
      audioUrl: item.audioUrl ? String(item.audioUrl) : undefined,
      isCustom: true,
      createdAt: Number(item.createdAt) || Date.now(),
      sentences: item.sentences.map((s: any, sIdx: number) => ({
        id: String(s.id || `${id}-s${sIdx + 1}`),
        speaker: s.speaker ? String(s.speaker) : undefined,
        en: String(s.en || ''),
        zh: String(s.zh || ''),
        chunks:
          Array.isArray(s.chunks) && s.chunks.length > 0
            ? s.chunks.map((c: any) => ({
                en: String(c.en || ''),
                zh: String(c.zh || ''),
                breakdown: String(c.breakdown || '')
              }))
            : [{ en: String(s.en || ''), zh: String(s.zh || ''), breakdown: '结合整句语境理解' }],
        grammarNote: String(s.grammarNote || '注意本句的意群停顿与核心词汇。'),
        linkingTip: String(s.linkingTip || '注意相邻辅音与元音之间的自然连读。'),
        keyWords: Array.isArray(s.keyWords)
          ? s.keyWords.map((k: any) => ({
              word: String(k.word || ''),
              phonetic: String(k.phonetic || ''),
              pos: String(k.pos || ''),
              meaning: String(k.meaning || '')
            }))
          : []
      }))
    };

    if (map.has(id)) {
      updated += 1;
    } else {
      added += 1;
    }
    map.set(id, normalized);
  });

  if (added === 0 && updated === 0) {
    throw new Error('JSON 中没有包含有效句子（sentences）的课程');
  }

  const next = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  uni.setStorageSync(KEYS.CUSTOM_LESSONS, next);
  return { added, updated, total: added + updated };
}

export function exportCustomLessonsJson(): string {
  return JSON.stringify({ lessons: getCustomLessons() }, null, 2);
}

export function getAllLessons(): Lesson[] {
  return [...getCustomLessons(), ...BUILTIN_LESSONS];
}

export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find((l) => l.id === id);
}

export function getVocabList(): VocabItem[] {
  try {
    const raw = uni.getStorageSync(KEYS.VOCAB);
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveVocabList(list: VocabItem[]): void {
  uni.setStorageSync(KEYS.VOCAB, list);
}

export function isWordSaved(word: string): boolean {
  const lower = word.toLowerCase();
  return getVocabList().some((v) => v.word.toLowerCase() === lower);
}

export function addVocabItem(
  item: Omit<VocabItem, 'addedAt' | 'reviewCount' | 'nextReviewAt' | 'mastery'>
): VocabItem[] {
  const list = getVocabList();
  const lower = item.word.toLowerCase();
  const existing = list.find((v) => v.word.toLowerCase() === lower);
  if (existing) {
    return list;
  }
  const now = Date.now();
  const next: VocabItem[] = [
    {
      ...item,
      addedAt: now,
      reviewCount: 0,
      nextReviewAt: now,
      mastery: 0
    },
    ...list
  ];
  saveVocabList(next);
  return next;
}

export function removeVocabItem(word: string): VocabItem[] {
  const lower = word.toLowerCase();
  const next = getVocabList().filter((v) => v.word.toLowerCase() !== lower);
  saveVocabList(next);
  return next;
}

export function markVocabReview(word: string, rating: 'again' | 'hard' | 'good'): VocabItem[] {
  const lower = word.toLowerCase();
  const now = Date.now();
  const hour = 3600 * 1000;
  const day = 24 * hour;

  const list = getVocabList().map((item) => {
    if (item.word.toLowerCase() !== lower) return item;
    let mastery = item.mastery;
    let interval = 0;

    if (rating === 'again') {
      mastery = 0;
      interval = 10 * 60 * 1000; // 10 min
    } else if (rating === 'hard') {
      mastery = Math.min(2, mastery + 1);
      interval = 12 * hour;
    } else {
      mastery = Math.min(3, mastery + 1);
      interval = mastery === 1 ? 1 * day : mastery === 2 ? 3 * day : 7 * day;
    }

    return {
      ...item,
      reviewCount: item.reviewCount + 1,
      mastery,
      nextReviewAt: now + interval
    };
  });

  saveVocabList(list);
  return list;
}

export function getAiConfig(): AiConfig {
  try {
    const raw = uni.getStorageSync(KEYS.AI_CONFIG);
    if (raw && typeof raw === 'object') {
      return { ...DEFAULT_AI_CONFIG, ...raw };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_AI_CONFIG };
}

export function saveAiConfig(config: AiConfig): void {
  uni.setStorageSync(KEYS.AI_CONFIG, config);
}

export function getStudyStats(): StudyStats {
  try {
    const raw = uni.getStorageSync(KEYS.STATS);
    if (raw && typeof raw === 'object') {
      return { ...DEFAULT_STATS, ...raw };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_STATS };
}

export function recordSentenceListened(): void {
  const stats = getStudyStats();
  const today = todayKey();
  if (stats.lastStudyDate !== today) {
    stats.streakDays = stats.lastStudyDate ? stats.streakDays + 1 : 1;
    stats.lastStudyDate = today;
  }
  stats.totalSentencesListened += 1;
  uni.setStorageSync(KEYS.STATS, stats);
}

export function recordDictationCompleted(): void {
  const stats = getStudyStats();
  const today = todayKey();
  if (stats.lastStudyDate !== today) {
    stats.streakDays = stats.lastStudyDate ? stats.streakDays + 1 : 1;
    stats.lastStudyDate = today;
  }
  stats.totalDictationsCompleted += 1;
  uni.setStorageSync(KEYS.STATS, stats);
}

export function clearAllLocalData(): void {
  uni.removeStorageSync(KEYS.VOCAB);
  uni.removeStorageSync(KEYS.CUSTOM_LESSONS);
  uni.removeStorageSync(KEYS.STATS);
}

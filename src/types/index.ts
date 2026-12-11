export type LessonTrack = 'CET6' | 'KAOYAN' | 'TED' | 'AI';

export interface WordEntry {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
}

/**
 * 意群拆解单元（复刻「快听」逐意群+熟词僻义讲解）
 */
export interface PhraseChunk {
  /** 英文意群片段，如 "With the use" */
  en: string;
  /** 意群在当前语境中的中文意思，如 "随着规模化运用" */
  zh: string;
  /** 逐词拆解与熟词僻义，如 "use一般表示使用，这里表示规模化运用" */
  breakdown: string;
}

export interface Sentence {
  id: string;
  speaker?: string;
  en: string;
  zh: string;
  /** 可选：挂载官方真题原声 MP3 时的起止秒数 */
  startSec?: number;
  endSec?: number;
  /** 意群逐词拆解列表（快听五步法核心） */
  chunks: PhraseChunk[];
  /** 考点 / 语法 / 同义替换提示 */
  grammarNote: string;
  /** 连读 / 弱读发音提示 */
  linkingTip: string;
  keyWords: WordEntry[];
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  /** 顶部考题出处标头，如 "六级 2021年6月第1套 Recording 2" */
  sourceTag: string;
  track: LessonTrack;
  level: 'CET-6' | '考研一' | '考研二' | 'TED' | '自定义';
  category: string;
  durationMin: number;
  coverEmoji: string;
  /** 左侧氛围主题渐变背景色 */
  themeGradient: string;
  accentColor: string;
  audioUrl?: string;
  isCustom?: boolean;
  createdAt?: number;
  sentences: Sentence[];
}

export interface VocabItem {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  exampleEn: string;
  exampleZh: string;
  lessonId?: string;
  lessonTitle?: string;
  addedAt: number;
  reviewCount: number;
  nextReviewAt: number;
  mastery: number;
}

export interface AiConfig {
  mode: 'demo' | 'api';
  baseUrl: string;
  apiKey: string;
  model: string;
  voiceAccent: 'en-US' | 'en-GB';
}

export interface StudyStats {
  totalSentencesListened: number;
  totalDictationsCompleted: number;
  lastStudyDate: string;
  streakDays: number;
}

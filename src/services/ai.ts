import type { Lesson, LessonTrack, PhraseChunk, Sentence, WordEntry } from '../types';
import { getAiConfig } from './storage';

export interface GenerateLessonParams {
  topic: string;
  track: LessonTrack;
  sentenceCount: number;
}

function trackMeta(track: LessonTrack) {
  if (track === 'CET6') {
    return {
      level: 'CET-6' as const,
      tag: '六级真题风格 · AI 定制精讲',
      emoji: '📘',
      gradient: 'linear-gradient(160deg, #1e3a8a 0%, #2563eb 55%, #3b82f6 100%)',
      color: '#2563EB'
    };
  }
  if (track === 'KAOYAN') {
    return {
      level: '考研一' as const,
      tag: '考研外刊同源 · AI 定制精讲',
      emoji: '🎓',
      gradient: 'linear-gradient(160deg, #312e81 0%, #4338ca 55%, #6366f1 100%)',
      color: '#4338CA'
    };
  }
  return {
    level: 'TED' as const,
    tag: 'TED 演讲拓展 · AI 定制精讲',
    emoji: '🎤',
    gradient: 'linear-gradient(160deg, #881337 0%, #be123c 55%, #e11d48 100%)',
    color: '#E11D48'
  };
}

function buildDemoLesson(params: GenerateLessonParams): Lesson {
  const topic = params.topic.trim() || 'Climate Innovation & Energy Transition';
  const id = `ai-${Date.now()}`;
  const meta = trackMeta(params.track);

  const sentences: Sentence[] = [
    {
      id: `${id}-1`,
      en: `Recent debates surrounding ${topic} have highlighted a striking shift in how institutions balance efficiency with long-term resilience.`,
      zh: `近期围绕「${topic}」的讨论，凸显了各机构在平衡效率与长期韧性方面发生的显著转变。`,
      chunks: [
        {
          en: `Recent debates surrounding ${topic}`,
          zh: `近期围绕「${topic}」的讨论`,
          breakdown: 'debates 表示讨论、辩论，surrounding 一般表示围绕，这里表示关于、围绕某主题'
        },
        {
          en: 'have highlighted a striking shift',
          zh: '凸显了一次显著的转变',
          breakdown: 'highlighted 表示凸显、强调，striking 表示引人注目的、显著的，shift 表示转变'
        },
        {
          en: 'balance efficiency with long-term resilience',
          zh: '在效率与长期韧性之间取得平衡',
          breakdown: 'efficiency 表示效率，resilience 表示韧性、抗压恢复能力'
        }
      ],
      grammarNote: 'surrounding... 为现在分词短语作后置定语；resilience 是六级与考研外刊高频核心词。',
      linkingTip: 'highlighted a 连读流畅，shift in 连读为 /ʃɪftɪn/。',
      keyWords: [
        { word: 'striking', phonetic: '/ˈstraɪkɪŋ/', pos: 'adj.', meaning: '显著的，引人注目的' },
        { word: 'resilience', phonetic: '/rɪˈzɪliəns/', pos: 'n.', meaning: '韧性，恢复力' }
      ]
    },
    {
      id: `${id}-2`,
      en: 'While early adopters praised the rapid gains in productivity, critics warned that overlooking hidden social costs could backfire.',
      zh: '尽管早期采用者盛赞生产力的快速提升，但批评者警告称，忽视隐性社会成本可能会适得其反。',
      chunks: [
        {
          en: 'While early adopters praised',
          zh: '尽管早期采用者称赞',
          breakdown: 'while 在句首表示“尽管”，adopters 表示采用者，praised 表示称赞'
        },
        {
          en: 'the rapid gains in productivity',
          zh: '生产力的快速提升',
          breakdown: 'gains 一般表示获得，这里表示增长、收益，productivity 表示生产力'
        },
        {
          en: 'critics warned that overlooking hidden social costs',
          zh: '批评者警告忽视隐性社会成本',
          breakdown: 'overlooking 表示忽视、忽略，hidden 表示隐性的，costs 表示代价、成本'
        },
        {
          en: 'could backfire',
          zh: '可能会适得其反',
          breakdown: 'backfire 原意指回火，这里表示产生事与愿违的后果、适得其反'
        }
      ],
      grammarNote: 'While 引导让步状语从句，构成六级/考研最经典的“正反观点对比”结构。',
      linkingTip: 'gains in 连读为 /ɡeɪnzɪn/。',
      keyWords: [
        { word: 'overlooking', phonetic: '/ˌoʊvərˈlʊkɪŋ/', pos: 'v.', meaning: '忽视，忽略' },
        { word: 'backfire', phonetic: '/ˌbækˈfaɪər/', pos: 'v.', meaning: '适得其反，产生反效果' }
      ]
    },
    {
      id: `${id}-3`,
      en: 'Ultimately, sustainable progress depends not on isolated breakthroughs, but on whether communities can translate ideas into everyday practice.',
      zh: '归根结底，可持续的进步不取决于孤立的技术突破，而在于社会能否将理念转化为日常实践。',
      chunks: [
        {
          en: 'Ultimately, sustainable progress',
          zh: '归根结底，可持续的进步',
          breakdown: 'ultimately 表示最终、归根结底，sustainable 表示可持续的'
        },
        {
          en: 'depends not on isolated breakthroughs',
          zh: '不取决于孤立的突破',
          breakdown: 'isolated 表示孤立的、单个的，breakthroughs 表示突破'
        },
        {
          en: 'translate ideas into everyday practice',
          zh: '把理念转化为日常实践',
          breakdown: 'translate 一般表示翻译，这里表示“转化为”，practice 表示实践'
        }
      ],
      grammarNote: 'translate A into B（将 A 转化为 B）是考研与六级高频熟词僻义搭配。',
      linkingTip: 'depends not on 中 not on 连读为 /nɑːtɑːn/。',
      keyWords: [
        { word: 'ultimately', phonetic: '/ˈʌltɪmətli/', pos: 'adv.', meaning: '最终，归根结底' },
        { word: 'isolated', phonetic: '/ˈaɪsəleɪtɪd/', pos: 'adj.', meaning: '孤立的，偏僻的' }
      ]
    },
    {
      id: `${id}-4`,
      en: 'Keeping this broader perspective in mind helps learners and professionals alike navigate an increasingly uncertain world.',
      zh: '牢记这一更广阔的视角，能帮助学习者和职场人士共同驾驭日益充满不确定性的世界。',
      chunks: [
        {
          en: 'Keeping this broader perspective in mind',
          zh: '牢记这一更广阔的视角',
          breakdown: 'keep in mind 表示牢记，perspective 表示视角、观点'
        },
        {
          en: 'helps learners and professionals alike',
          zh: '同样帮助学习者和专业人士',
          breakdown: 'alike 放在并列名词后表示“两者都、同样地”'
        },
        {
          en: 'navigate an increasingly uncertain world',
          zh: '驾驭日益充满不确定性的世界',
          breakdown: 'navigate 一般表示航行导航，这里表示应对、驾驭复杂局面'
        }
      ],
      grammarNote: 'navigate（导航→应对/驾驭）是外刊与 TED 演讲极高频熟词僻义。',
      linkingTip: 'keep in mind 连读自然，navigate an 连读为 /ˈnævɪɡeɪɾən/。',
      keyWords: [
        { word: 'perspective', phonetic: '/pərˈspektɪv/', pos: 'n.', meaning: '视角，观点' },
        { word: 'navigate', phonetic: '/ˈnævɪɡeɪt/', pos: 'v.', meaning: '驾驭，应对；导航' }
      ]
    }
  ];

  return {
    id,
    title: topic,
    subtitle: `${meta.tag}（演示模式）`,
    sourceTag: meta.tag,
    track: params.track,
    level: meta.level,
    category: 'AI 定制精听',
    durationMin: Math.max(4, params.sentenceCount * 2),
    coverEmoji: meta.emoji,
    themeGradient: meta.gradient,
    accentColor: meta.color,
    isCustom: true,
    createdAt: Date.now(),
    sentences: sentences.slice(0, Math.min(params.sentenceCount, sentences.length))
  };
}

export async function generateListeningLesson(params: GenerateLessonParams): Promise<Lesson> {
  const config = getAiConfig();
  const meta = trackMeta(params.track);

  if (config.mode !== 'api' || !config.apiKey.trim()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return buildDemoLesson(params);
  }

  const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
  const systemPrompt = `You are a top CET-6 / Kaoyan / TED English listening instructor (like 快听听力).
Generate a structured English listening breakdown lesson as STRICT JSON (NO markdown fences).
Schema:
{
  "title": "中文标题（英文短标题）",
  "subtitle": "简短副标题",
  "sentences": [
    {
      "en": "Natural academic/exam-grade English sentence",
      "zh": "准确流畅的中文翻译",
      "chunks": [
        {
          "en": "short English phrase chunk",
          "zh": "该意群在句中的中文意思",
          "breakdown": "逐词释义，遇到熟词僻义用'XX一般表示…，这里表示…'"
        }
      ],
      "grammarNote": "简洁考点与长难句解析",
      "linkingTip": "简洁连读弱读提示",
      "keyWords": [
        { "word": "inevitable", "phonetic": "/ɪnˈevɪtəbl/", "pos": "adj.", "meaning": "不可避免的" }
      ]
    }
  ]
}`;

  const trackDesc =
    params.track === 'CET6'
      ? 'CET-6 (大学英语六级听力讲座 Recording 难度)'
      : params.track === 'KAOYAN'
      ? 'Kaoyan English (考研英语一/二外刊学术长难句难度)'
      : 'TED Talk (自然有感染力的科普演讲风格)';

  const userPrompt = `Style: ${trackDesc}\nTopic or Source Text: ${params.topic}\nSentence count: ${params.sentenceCount}\nSplit every sentence into 3-4 clear phrase chunks with word-by-word Chinese breakdown.`;

  const res = await new Promise<any>((resolve, reject) => {
    uni.request({
      url: endpoint,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey.trim()}`
      },
      data: {
        model: config.model || 'gpt-4o-mini',
        temperature: 0.7,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      },
      timeout: 45000,
      success: (r) => resolve(r),
      fail: (err) => reject(err)
    });
  });

  if (res.statusCode < 200 || res.statusCode >= 300) {
    throw new Error(`AI 接口返回错误 (${res.statusCode})，请检查设置中的 Base URL 与 API Key`);
  }

  const content: string = res.data?.choices?.[0]?.message?.content || '';
  const cleaned = content.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
  const parsed = JSON.parse(cleaned);
  const id = `ai-${Date.now()}`;

  const sentences: Sentence[] = (parsed.sentences || []).map((s: any, idx: number) => ({
    id: `${id}-${idx + 1}`,
    en: String(s.en || ''),
    zh: String(s.zh || ''),
    chunks: Array.isArray(s.chunks)
      ? s.chunks.map((c: any): PhraseChunk => ({
          en: String(c.en || ''),
          zh: String(c.zh || ''),
          breakdown: String(c.breakdown || '')
        }))
      : [{ en: String(s.en || ''), zh: String(s.zh || ''), breakdown: '结合整句语境理解' }],
    grammarNote: String(s.grammarNote || '注意本句的意群停顿与核心词汇。'),
    linkingTip: String(s.linkingTip || '注意相邻辅音与元音的自然连读。'),
    keyWords: Array.isArray(s.keyWords)
      ? s.keyWords.map((k: any): WordEntry => ({
          word: String(k.word || ''),
          phonetic: String(k.phonetic || ''),
          pos: String(k.pos || ''),
          meaning: String(k.meaning || '')
        }))
      : []
  }));

  if (!sentences.length) {
    throw new Error('AI 返回内容为空，请重试');
  }

  return {
    id,
    title: parsed.title || params.topic.slice(0, 24),
    subtitle: parsed.subtitle || meta.tag,
    sourceTag: meta.tag,
    track: params.track,
    level: meta.level,
    category: 'AI 定制精听',
    durationMin: Math.max(4, sentences.length * 2),
    coverEmoji: meta.emoji,
    themeGradient: meta.gradient,
    accentColor: meta.color,
    isCustom: true,
    createdAt: Date.now(),
    sentences
  };
}

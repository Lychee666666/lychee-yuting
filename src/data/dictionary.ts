import type { WordEntry, Sentence } from '../types';

const BASE_DICTIONARY: Record<string, WordEntry> = {
  about: { word: 'about', phonetic: '/əˈbaʊt/', pos: 'prep.', meaning: '关于；大约' },
  action: { word: 'action', phonetic: '/ˈækʃn/', pos: 'n.', meaning: '行动，动作' },
  actually: { word: 'actually', phonetic: '/ˈæktʃuəli/', pos: 'adv.', meaning: '实际上，其实' },
  after: { word: 'after', phonetic: '/ˈæftər/', pos: 'prep.', meaning: '在……之后' },
  aim: { word: 'aim', phonetic: '/eɪm/', pos: 'v.', meaning: '瞄准；力求做到' },
  almost: { word: 'almost', phonetic: '/ˈɔːlmoʊst/', pos: 'adv.', meaning: '几乎，差不多' },
  alright: { word: 'alright', phonetic: '/ɔːlˈraɪt/', pos: 'int.', meaning: '好吧，没问题' },
  also: { word: 'also', phonetic: '/ˈɔːlsoʊ/', pos: 'adv.', meaning: '也，同样' },
  anything: { word: 'anything', phonetic: '/ˈeniθɪŋ/', pos: 'pron.', meaning: '任何事物' },
  awesome: { word: 'awesome', phonetic: '/ˈɔːsəm/', pos: 'adj.', meaning: '极好的，很棒的' },
  back: { word: 'back', phonetic: '/bæk/', pos: 'adv.', meaning: '向后；回到原处' },
  backend: { word: 'backend', phonetic: '/ˈbækend/', pos: 'n.', meaning: '后端（服务端）' },
  beats: { word: 'beats', phonetic: '/biːts/', pos: 'v.', meaning: '胜过，打败' },
  before: { word: 'before', phonetic: '/bɪˈfɔːr/', pos: 'prep.', meaning: '在……之前' },
  bit: { word: 'bit', phonetic: '/bɪt/', pos: 'n.', meaning: '一点儿，少量' },
  blocker: { word: 'blocker', phonetic: '/ˈblɑːkər/', pos: 'n.', meaning: '阻塞项，障碍' },
  block: { word: 'block', phonetic: '/blɑːk/', pos: 'n.', meaning: '街区；障碍物' },
  blue: { word: 'blue', phonetic: '/bluː/', pos: 'adj.', meaning: '蓝色的' },
  booking: { word: 'booking', phonetic: '/ˈbʊkɪŋ/', pos: 'n.', meaning: '预订' },
  bookstore: { word: 'bookstore', phonetic: '/ˈbʊkstɔːr/', pos: 'n.', meaning: '书店' },
  brain: { word: 'brain', phonetic: '/breɪn/', pos: 'n.', meaning: '大脑' },
  breakfast: { word: 'breakfast', phonetic: '/ˈbrekfəst/', pos: 'n.', meaning: '早餐' },
  build: { word: 'build', phonetic: '/bɪld/', pos: 'v.', meaning: '建立，建造' },
  burst: { word: 'burst', phonetic: '/bɜːrst/', pos: 'n.', meaning: '突发，爆发' },
  call: { word: 'call', phonetic: '/kɔːl/', pos: 'n.', meaning: '通话，会议电话' },
  card: { word: 'card', phonetic: '/kɑːrd/', pos: 'n.', meaning: '卡片；银行卡' },
  chasing: { word: 'chasing', phonetic: '/ˈtʃeɪsɪŋ/', pos: 'v.', meaning: '追逐，追求' },
  checkout: { word: 'checkout', phonetic: '/ˈtʃekaʊt/', pos: 'n.', meaning: '退房；结账' },
  class: { word: 'class', phonetic: '/klæs/', pos: 'n.', meaning: '课程，班级' },
  code: { word: 'code', phonetic: '/koʊd/', pos: 'n.', meaning: '代码' },
  coffee: { word: 'coffee', phonetic: '/ˈkɔːfi/', pos: 'n.', meaning: '咖啡' },
  compound: { word: 'compound', phonetic: '/kəmˈpaʊnd/', pos: 'v.', meaning: '复利增长；叠加' },
  consistency: { word: 'consistency', phonetic: '/kənˈsɪstənsi/', pos: 'n.', meaning: '持续性，一贯性' },
  cooking: { word: 'cooking', phonetic: '/ˈkʊkɪŋ/', pos: 'n.', meaning: '烹饪' },
  could: { word: 'could', phonetic: '/kʊd/', pos: 'modal v.', meaning: '可以，能够（更礼貌）' },
  credit: { word: 'credit', phonetic: '/ˈkredɪt/', pos: 'n.', meaning: '信用（credit card 信用卡）' },
  cue: { word: 'cue', phonetic: '/kjuː/', pos: 'n.', meaning: '提示，触发信号' },
  daily: { word: 'daily', phonetic: '/ˈdeɪli/', pos: 'adj.', meaning: '每日的' },
  day: { word: 'day', phonetic: '/deɪ/', pos: 'n.', meaning: '天，日子' },
  delicious: { word: 'delicious', phonetic: '/dɪˈlɪʃəs/', pos: 'adj.', meaning: '美味的' },
  deposit: { word: 'deposit', phonetic: '/dɪˈpɑːzɪt/', pos: 'n.', meaning: '押金，定金' },
  device: { word: 'device', phonetic: '/dɪˈvaɪs/', pos: 'n.', meaning: '设备，装置' },
  effortless: { word: 'effortless', phonetic: '/ˈefərtləs/', pos: 'adj.', meaning: '毫不费力的' },
  enough: { word: 'enough', phonetic: '/ɪˈnʌf/', pos: 'adv.', meaning: '足够地' },
  evening: { word: 'evening', phonetic: '/ˈiːvnɪŋ/', pos: 'n.', meaning: '傍晚，晚上' },
  every: { word: 'every', phonetic: '/ˈevri/', pos: 'det.', meaning: '每一个' },
  everyone: { word: 'everyone', phonetic: '/ˈevriwʌn/', pos: 'pron.', meaning: '每个人，大家' },
  excuse: { word: 'excuse', phonetic: '/ɪkˈskjuːz/', pos: 'v.', meaning: '原谅（excuse me 打扰一下）' },
  exhausting: { word: 'exhausting', phonetic: '/ɪɡˈzɔːstɪŋ/', pos: 'adj.', meaning: '令人筋疲力尽的' },
  extend: { word: 'extend', phonetic: '/ɪkˈstend/', pos: 'v.', meaning: '延长，扩展' },
  faster: { word: 'faster', phonetic: '/ˈfæstər/', pos: 'adj.', meaning: '更快的' },
  few: { word: 'few', phonetic: '/fjuː/', pos: 'det.', meaning: '几个，少数' },
  final: { word: 'final', phonetic: '/ˈfaɪnl/', pos: 'adj.', meaning: '最终的' },
  finally: { word: 'finally', phonetic: '/ˈfaɪnəli/', pos: 'adv.', meaning: '终于，最后' },
  first: { word: 'first', phonetic: '/fɜːrst/', pos: 'adj.', meaning: '第一的，起初的' },
  floor: { word: 'floor', phonetic: '/flɔːr/', pos: 'n.', meaning: '楼层；地板' },
  fluency: { word: 'fluency', phonetic: '/ˈfluːənsi/', pos: 'n.', meaning: '流利度' },
  focus: { word: 'focus', phonetic: '/ˈfoʊkəs/', pos: 'v.', meaning: '专注，集中' },
  focused: { word: 'focused', phonetic: '/ˈfoʊkəst/', pos: 'adj.', meaning: '专注的' },
  friday: { word: 'Friday', phonetic: '/ˈfraɪdeɪ/', pos: 'n.', meaning: '星期五' },
  friend: { word: 'friend', phonetic: '/frend/', pos: 'n.', meaning: '朋友' },
  fun: { word: 'fun', phonetic: '/fʌn/', pos: 'adj./n.', meaning: '有趣的；乐趣' },
  great: { word: 'great', phonetic: '/ɡreɪt/', pos: 'adj.', meaning: '极好的，很棒的' },
  habit: { word: 'habit', phonetic: '/ˈhæbɪt/', pos: 'n.', meaning: '习惯' },
  heavy: { word: 'heavy', phonetic: '/ˈhevi/', pos: 'adj.', meaning: '繁重的，沉重的' },
  help: { word: 'help', phonetic: '/help/', pos: 'n./v.', meaning: '帮助' },
  hiking: { word: 'hiking', phonetic: '/ˈhaɪkɪŋ/', pos: 'n.', meaning: '徒步旅行' },
  hold: { word: 'hold', phonetic: '/hoʊld/', pos: 'v.', meaning: '握住；阻碍（hold back）' },
  hour: { word: 'hour', phonetic: '/ˈaʊər/', pos: 'n.', meaning: '小时' },
  iced: { word: 'iced', phonetic: '/aɪst/', pos: 'adj.', meaning: '加冰的，冰镇的' },
  include: { word: 'include', phonetic: '/ɪnˈkluːd/', pos: 'v.', meaning: '包含，包括' },
  instead: { word: 'instead', phonetic: '/ɪnˈsted/', pos: 'adv.', meaning: '代替，反而' },
  investment: { word: 'investment', phonetic: '/ɪnˈvestmənt/', pos: 'n.', meaning: '投入，投资' },
  issue: { word: 'issue', phonetic: '/ˈɪʃuː/', pos: 'n.', meaning: '问题，议题' },
  kick: { word: 'kick', phonetic: '/kɪk/', pos: 'v.', meaning: '踢；开始（kick off）' },
  language: { word: 'language', phonetic: '/ˈlæŋɡwɪdʒ/', pos: 'n.', meaning: '语言' },
  late: { word: 'late', phonetic: '/leɪt/', pos: 'adj.', meaning: '晚的，延迟的' },
  latte: { word: 'latte', phonetic: '/ˈlɑːteɪ/', pos: 'n.', meaning: '拿铁咖啡' },
  learn: { word: 'learn', phonetic: '/lɜːrn/', pos: 'v.', meaning: '学习' },
  left: { word: 'left', phonetic: '/left/', pos: 'adv./adj.', meaning: '向左；左边的' },
  lifting: { word: 'lifting', phonetic: '/ˈlɪftɪŋ/', pos: 'n.', meaning: '举重；繁重工作' },
  light: { word: 'light', phonetic: '/laɪt/', pos: 'n.', meaning: '灯光，信号灯' },
  little: { word: 'little', phonetic: '/ˈlɪtl/', pos: 'adj.', meaning: '一点的，小的' },
  login: { word: 'login', phonetic: '/ˈlɔːɡɪn/', pos: 'n.', meaning: '登录' },
  lovely: { word: 'lovely', phonetic: '/ˈlʌvli/', pos: 'adj.', meaning: '美好的，愉快的' },
  matter: { word: 'matter', phonetic: '/ˈmætər/', pos: 'v.', meaning: '要紧，重要' },
  medium: { word: 'medium', phonetic: '/ˈmiːdiəm/', pos: 'adj.', meaning: '中杯的；中等的' },
  messy: { word: 'messy', phonetic: '/ˈmesi/', pos: 'adj.', meaning: '凌乱的，手忙脚乱的' },
  milk: { word: 'milk', phonetic: '/mɪlk/', pos: 'n.', meaning: '牛奶' },
  minor: { word: 'minor', phonetic: '/ˈmaɪnər/', pos: 'adj.', meaning: '较小的，次要的' },
  minute: { word: 'minute', phonetic: '/ˈmɪnɪt/', pos: 'n.', meaning: '分钟' },
  miss: { word: 'miss', phonetic: '/mɪs/', pos: 'v.', meaning: '错过；想念' },
  momentum: { word: 'momentum', phonetic: '/moʊˈmentəm/', pos: 'n.', meaning: '势头，惯性动力' },
  month: { word: 'month', phonetic: '/mʌnθ/', pos: 'n.', meaning: '月，月份' },
  morning: { word: 'morning', phonetic: '/ˈmɔːrnɪŋ/', pos: 'n.', meaning: '早晨，上午' },
  motivation: { word: 'motivation', phonetic: '/ˌmoʊtɪˈveɪʃn/', pos: 'n.', meaning: '动力，积极性' },
  nearest: { word: 'nearest', phonetic: '/ˈnɪrɪst/', pos: 'adj.', meaning: '最近的' },
  next: { word: 'next', phonetic: '/nekst/', pos: 'adj.', meaning: '下一个；紧挨着（next to）' },
  oat: { word: 'oat', phonetic: '/oʊt/', pos: 'n.', meaning: '燕麦' },
  occasional: { word: 'occasional', phonetic: '/əˈkeɪʒənl/', pos: 'adj.', meaning: '偶尔的' },
  older: { word: 'older', phonetic: '/ˈoʊldər/', pos: 'adj.', meaning: '更旧的，更老的' },
  outside: { word: 'outside', phonetic: '/ˌaʊtˈsaɪd/', pos: 'adv.', meaning: '在户外，在外面' },
  passport: { word: 'passport', phonetic: '/ˈpæspɔːrt/', pos: 'n.', meaning: '护照' },
  pasta: { word: 'pasta', phonetic: '/ˈpɑːstə/', pos: 'n.', meaning: '意大利面' },
  pathway: { word: 'pathway', phonetic: '/ˈpæθweɪ/', pos: 'n.', meaning: '通路，路径' },
  pay: { word: 'pay', phonetic: '/peɪ/', pos: 'v.', meaning: '支付，付款' },
  perfection: { word: 'perfection', phonetic: '/pərˈfekʃn/', pos: 'n.', meaning: '完美' },
  performance: { word: 'performance', phonetic: '/pərˈfɔːrməns/', pos: 'n.', meaning: '性能，表现' },
  pick: { word: 'pick', phonetic: '/pɪk/', pos: 'v.', meaning: '挑选，选择' },
  player: { word: 'player', phonetic: '/ˈpleɪər/', pos: 'n.', meaning: '播放器；选手' },
  please: { word: 'please', phonetic: '/pliːz/', pos: 'int.', meaning: '请，麻烦' },
  possible: { word: 'possible', phonetic: '/ˈpɑːsəbl/', pos: 'adj.', meaning: '可能的' },
  pretty: { word: 'pretty', phonetic: '/ˈprɪti/', pos: 'adv.', meaning: '相当，非常' },
  problem: { word: 'problem', phonetic: '/ˈprɑːbləm/', pos: 'n.', meaning: '问题' },
  push: { word: 'push', phonetic: '/pʊʃ/', pos: 'v.', meaning: '推送（代码）；推动' },
  quick: { word: 'quick', phonetic: '/kwɪk/', pos: 'adj.', meaning: '快速的' },
  recipe: { word: 'recipe', phonetic: '/ˈresəpi/', pos: 'n.', meaning: '食谱，做法' },
  redesign: { word: 'redesign', phonetic: '/ˌriːdɪˈzaɪn/', pos: 'n./v.', meaning: '重新设计，改版' },
  relaxing: { word: 'relaxing', phonetic: '/rɪˈlæksɪŋ/', pos: 'adj.', meaning: '令人放松的' },
  release: { word: 'release', phonetic: '/rɪˈliːs/', pos: 'n.', meaning: '发布，版本上线' },
  remarkable: { word: 'remarkable', phonetic: '/rɪˈmɑːrkəbl/', pos: 'adj.', meaning: '非凡的，显著的' },
  repeat: { word: 'repeat', phonetic: '/rɪˈpiːt/', pos: 'v.', meaning: '重复' },
  reservation: { word: 'reservation', phonetic: '/ˌrezərˈveɪʃn/', pos: 'n.', meaning: '预订，预约' },
  review: { word: 'review', phonetic: '/rɪˈvjuː/', pos: 'n.', meaning: '审查，评审' },
  saturday: { word: 'Saturday', phonetic: '/ˈsætərdeɪ/', pos: 'n.', meaning: '星期六' },
  schema: { word: 'schema', phonetic: '/ˈskiːmə/', pos: 'n.', meaning: '数据结构，模式' },
  second: { word: 'second', phonetic: '/ˈsekənd/', pos: 'adj.', meaning: '第二的' },
  serve: { word: 'serve', phonetic: '/sɜːrv/', pos: 'v.', meaning: '供应，提供服务' },
  share: { word: 'share', phonetic: '/ʃer/', pos: 'v.', meaning: '分享' },
  sign: { word: 'sign', phonetic: '/saɪn/', pos: 'n.', meaning: '标志，指示牌' },
  small: { word: 'small', phonetic: '/smɔːl/', pos: 'adj.', meaning: '小的' },
  sometime: { word: 'sometime', phonetic: '/ˈsʌmtaɪm/', pos: 'adv.', meaning: '改天，某个时候' },
  sound: { word: 'sound', phonetic: '/saʊnd/', pos: 'v.', meaning: '听起来' },
  start: { word: 'start', phonetic: '/stɑːrt/', pos: 'v.', meaning: '开始' },
  station: { word: 'station', phonetic: '/ˈsteɪʃn/', pos: 'n.', meaning: '车站' },
  still: { word: 'still', phonetic: '/stɪl/', pos: 'adv.', meaning: '仍然，还是' },
  straight: { word: 'straight', phonetic: '/streɪt/', pos: 'adv.', meaning: '笔直地' },
  street: { word: 'street', phonetic: '/striːt/', pos: 'n.', meaning: '街道' },
  subway: { word: 'subway', phonetic: '/ˈsʌbweɪ/', pos: 'n.', meaning: '地铁' },
  sugar: { word: 'sugar', phonetic: '/ˈʃʊɡər/', pos: 'n.', meaning: '糖' },
  sure: { word: 'sure', phonetic: '/ʃʊr/', pos: 'adj.', meaning: '当然，确信的' },
  sweet: { word: 'sweet', phonetic: '/swiːt/', pos: 'adj.', meaning: '甜的' },
  sync: { word: 'sync', phonetic: '/sɪŋk/', pos: 'v.', meaning: '同步，对齐进度' },
  syrup: { word: 'syrup', phonetic: '/ˈsɪrəp/', pos: 'n.', meaning: '糖浆' },
  take: { word: 'take', phonetic: '/teɪk/', pos: 'v.', meaning: '花费（时间）；拿' },
  thank: { word: 'thank', phonetic: '/θæŋk/', pos: 'v.', meaning: '感谢' },
  tiny: { word: 'tiny', phonetic: '/ˈtaɪni/', pos: 'adj.', meaning: '微小的' },
  today: { word: 'today', phonetic: '/təˈdeɪ/', pos: 'adv.', meaning: '今天' },
  together: { word: 'together', phonetic: '/təˈɡeðər/', pos: 'adv.', meaning: '一起' },
  tomorrow: { word: 'tomorrow', phonetic: '/təˈmɔːroʊ/', pos: 'adv.', meaning: '明天' },
  totally: { word: 'totally', phonetic: '/ˈtoʊtəli/', pos: 'adv.', meaning: '完全地；确实如此' },
  traffic: { word: 'traffic', phonetic: '/ˈtræfɪk/', pos: 'n.', meaning: '交通' },
  turn: { word: 'turn', phonetic: '/tɜːrn/', pos: 'v.', meaning: '转弯；结果是（turn out）' },
  unblock: { word: 'unblock', phonetic: '/ʌnˈblɑːk/', pos: 'v.', meaning: '解除阻塞' },
  under: { word: 'under', phonetic: '/ˈʌndər/', pos: 'prep.', meaning: '在……名下；在……下面' },
  update: { word: 'update', phonetic: '/ˈʌpdeɪt/', pos: 'n.', meaning: '进展，更新' },
  vanilla: { word: 'vanilla', phonetic: '/vəˈnɪlə/', pos: 'n.', meaning: '香草' },
  wait: { word: 'wait', phonetic: '/weɪt/', pos: 'v.', meaning: '等待' },
  walk: { word: 'walk', phonetic: '/wɔːk/', pos: 'v./n.', meaning: '步行，散步' },
  warm: { word: 'warm', phonetic: '/wɔːrm/', pos: 'adj.', meaning: '温暖的' },
  weather: { word: 'weather', phonetic: '/ˈweðər/', pos: 'n.', meaning: '天气' },
  week: { word: 'week', phonetic: '/wiːk/', pos: 'n.', meaning: '星期，周' },
  weekend: { word: 'weekend', phonetic: '/ˈwiːkend/', pos: 'n.', meaning: '周末' },
  welcome: { word: 'welcome', phonetic: '/ˈwelkəm/', pos: 'int.', meaning: '欢迎' },
  went: { word: 'went', phonetic: '/went/', pos: 'v.', meaning: '去（go 的过去式）' },
  wrap: { word: 'wrap', phonetic: '/ræp/', pos: 'v.', meaning: '收尾，完成（wrap up）' },
  yesterday: { word: 'yesterday', phonetic: '/ˈjestərdeɪ/', pos: 'adv.', meaning: '昨天' }
};

export function cleanWord(raw: string): string {
  return raw.replace(/^[^a-zA-Z]+|[^a-zA-Z'-]+$/g, '');
}

export function lookupWord(raw: string, sentence?: Sentence): WordEntry {
  const cleaned = cleanWord(raw);
  const lower = cleaned.toLowerCase();

  // 1. First check sentence-level annotated keywords (most context-accurate)
  if (sentence?.keyWords) {
    const exact = sentence.keyWords.find((k) => k.word.toLowerCase() === lower);
    if (exact) return exact;
  }

  // 2. Direct dictionary lookup
  if (BASE_DICTIONARY[lower]) {
    return { ...BASE_DICTIONARY[lower], word: cleaned || lower };
  }

  // 3. Simple English inflection stripping (-s, -es, -ed, -ing)
  const candidates: string[] = [];
  if (lower.endsWith('ies')) candidates.push(lower.slice(0, -3) + 'y');
  if (lower.endsWith('es')) candidates.push(lower.slice(0, -2));
  if (lower.endsWith('s')) candidates.push(lower.slice(0, -1));
  if (lower.endsWith('ed')) {
    candidates.push(lower.slice(0, -2));
    candidates.push(lower.slice(0, -1));
  }
  if (lower.endsWith('ing')) {
    candidates.push(lower.slice(0, -3));
    candidates.push(lower.slice(0, -3) + 'e');
  }

  for (const cand of candidates) {
    if (BASE_DICTIONARY[cand]) {
      return { ...BASE_DICTIONARY[cand], word: cleaned || lower };
    }
  }

  // 4. Fallback for words outside built-in dictionary
  return {
    word: cleaned || raw,
    phonetic: '',
    pos: 'word',
    meaning: '本地词库暂未收录，可收藏后结合原句记忆，或在设置中接入 AI 自动释义'
  };
}

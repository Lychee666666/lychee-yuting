import type { Lesson } from '../types';

export const BUILTIN_LESSONS: Lesson[] = [
  {
    id: 'cet6-2021-06-rec2',
    title: '自动化矿山（Automated Mining）',
    subtitle: '视频同款精讲 · 无人驾驶矿车如何重塑澳大利亚矿业与偏远社区',
    sourceTag: '六级 2021年6月第1套 Recording 2',
    track: 'CET6',
    level: 'CET-6',
    category: '六级讲座真题',
    durationMin: 12,
    coverEmoji: '🚛',
    themeGradient: 'linear-gradient(160deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)',
    accentColor: '#C2410C',
    sentences: [
      {
        id: 'mine-1',
        en: 'With the use of driverless vehicles seemingly inevitable, mining companies in the vast Australian desert state of Western Australia are definitely taking the lead.',
        zh: '随着无人驾驶车辆的普及似乎已不可避免，澳大利亚广袤沙漠州——西澳大利亚州的矿业公司，无疑走在了前列。',
        chunks: [
          {
            en: 'With the use',
            zh: '随着规模化运用',
            breakdown: 'use 一般表示使用，这里表示规模化运用'
          },
          {
            en: 'of driverless vehicles',
            zh: '关于无人驾驶车辆',
            breakdown: 'driverless 表示无人驾驶的，vehicles 表示车辆'
          },
          {
            en: 'seemingly inevitable',
            zh: '似乎不可避免的',
            breakdown: 'seemingly 表示似乎的，inevitable 表示不可避免的'
          },
          {
            en: 'mining companies in the vast Australian desert state',
            zh: '澳大利亚广袤沙漠州的矿业公司',
            breakdown: 'mining 表示采矿的，vast 表示广袤的，desert 表示沙漠，state 表示州'
          },
          {
            en: 'are definitely taking the lead',
            zh: '无疑处于领先地位',
            breakdown: 'definitely 表示肯定地，lead 一般表示引领，这里表示领先地位'
          }
        ],
        grammarNote: 'With + 名词 + 形容词短语（seemingly inevitable）构成 with 复合结构作伴随状语；take the lead 为六级高频短语“处于领先地位”。',
        linkingTip: 'use of 连读为 /juːsəv/，taking the lead 重音落在 lead 上。',
        keyWords: [
          { word: 'inevitable', phonetic: '/ɪnˈevɪtəbl/', pos: 'adj.', meaning: '不可避免的，必然的' },
          { word: 'seemingly', phonetic: '/ˈsiːmɪŋli/', pos: 'adv.', meaning: '表面上，似乎' },
          { word: 'vast', phonetic: '/væst/', pos: 'adj.', meaning: '广袤的，辽阔的' },
          { word: 'definitely', phonetic: '/ˈdefɪnətli/', pos: 'adv.', meaning: '无疑，肯定地' }
        ]
      },
      {
        id: 'mine-2',
        en: 'Iron ore is a key ingredient in steel-making, and the mining companies here produce almost 300 million tons of iron ore a year.',
        zh: '铁矿石是炼钢的关键原料，这里的矿业公司每年生产近三亿吨铁矿石。',
        chunks: [
          {
            en: 'Iron ore',
            zh: '铁矿石',
            breakdown: 'iron 表示铁，ore 表示矿石'
          },
          {
            en: 'is a key ingredient',
            zh: '是一种关键原料',
            breakdown: 'key 一般表示钥匙，这里表示关键的，ingredient 表示原料、成分'
          },
          {
            en: 'in steel-making',
            zh: '在炼钢中',
            breakdown: 'steel 表示钢，making 表示制造，合在一起 steel-making 表示炼钢'
          },
          {
            en: 'produce almost 300 million tons',
            zh: '生产近三亿吨',
            breakdown: 'produce 表示生产，almost 表示几乎，300 million 表示三亿，tons 表示吨'
          }
        ],
        grammarNote: '数字听力考点：300 million = 3 亿（英语以千进位，million 为百万，300 million 即 3 亿）。',
        linkingTip: 'is a 连读为 /ɪzə/，tons of 连读为 /tʌnzəv/。',
        keyWords: [
          { word: 'ingredient', phonetic: '/ɪnˈɡriːdiənt/', pos: 'n.', meaning: '原料，成分，要素' },
          { word: 'ore', phonetic: '/ɔːr/', pos: 'n.', meaning: '矿石' },
          { word: 'produce', phonetic: '/prəˈduːs/', pos: 'v.', meaning: '生产，制造' }
        ]
      },
      {
        id: 'mine-3',
        en: 'The 240 giant autonomous trucks in use in the Western Australian mines can weigh 400 tons fully loaded and travel at speeds of up to 60 kilometers per hour.',
        zh: '正在西澳大利亚矿区投入使用的240辆巨型自动驾驶卡车，满载时重量可达400吨，行驶速度最高可达每小时60公里。',
        chunks: [
          {
            en: 'giant autonomous trucks',
            zh: '巨型自动驾驶卡车',
            breakdown: 'giant 表示巨型的，autonomous 表示自主的、自动驾驶的，trucks 表示卡车'
          },
          {
            en: 'in use in the mines',
            zh: '在矿山投入使用中',
            breakdown: 'in use 表示在使用中，mines 表示矿山、矿区'
          },
          {
            en: 'can weigh 400 tons fully loaded',
            zh: '满载时重量可达四百吨',
            breakdown: 'weigh 表示称重，fully 表示完全的，loaded 表示装载的'
          },
          {
            en: 'and travel at speeds of up to 60 kilometers per hour',
            zh: '并以高达每小时六十公里的速度行驶',
            breakdown: 'travel 一般表示旅行，这里表示行驶，up to 表示高达，per 表示每'
          }
        ],
        grammarNote: 'in use 作后置定语修饰 trucks；fully loaded 为过去分词短语作条件/伴随状语。',
        linkingTip: 'speeds of up to 快速连读，注意 up to 的弱读 /ʌptə/。',
        keyWords: [
          { word: 'autonomous', phonetic: '/ɔːˈtɑːnəməs/', pos: 'adj.', meaning: '自主的；自动驾驶的' },
          { word: 'weigh', phonetic: '/weɪ/', pos: 'v.', meaning: '重达；称重' },
          { word: 'loaded', phonetic: '/ˈloʊdɪd/', pos: 'adj.', meaning: '满载的，装载的' }
        ]
      },
      {
        id: 'mine-4',
        en: 'They are a technological leap, transporting iron ore along routes which run for hundreds of kilometers from mines to their destinations.',
        zh: '它们是一次技术飞跃，沿着长达数百公里的路线，将铁矿石从矿场运往目的地。',
        chunks: [
          {
            en: 'a technological leap',
            zh: '一次技术飞跃',
            breakdown: 'technological 表示技术的，leap 一般表示跳跃，这里表示飞跃'
          },
          {
            en: 'transporting iron ore along routes',
            zh: '沿着路线运输铁矿石',
            breakdown: 'transporting 表示运输，along 表示沿着，routes 表示路线'
          },
          {
            en: 'which run for hundreds of kilometers',
            zh: '延伸长达数百公里',
            breakdown: 'run 一般表示跑，这里表示路线延伸，hundreds of 表示数百的'
          },
          {
            en: 'from mines to their destinations',
            zh: '从矿山到它们的目的地',
            breakdown: 'destinations 表示目的地'
          }
        ],
        grammarNote: 'transporting... 为现在分词作伴随状语；run for + 距离 表示“延伸多长”，是六级典型熟词僻义。',
        linkingTip: 'hundreds of 连读为 /ˈhʌndrədzəv/。',
        keyWords: [
          { word: 'leap', phonetic: '/liːp/', pos: 'n.', meaning: '飞跃，剧增' },
          { word: 'transporting', phonetic: '/trænˈspɔːrtɪŋ/', pos: 'v.', meaning: '运输，运送' },
          { word: 'destinations', phonetic: '/ˌdestɪˈneɪʃnz/', pos: 'n.', meaning: '目的地' }
        ]
      },
      {
        id: 'mine-5',
        en: 'Advocates argue these automated vehicles will change mining forever, and it may only be five years before automation technology leads to a fully robotic mine.',
        zh: '支持者认为这些自动化车辆将彻底改变采矿业，可能只需五年，自动化技术的应用就会催生出一个完全自动化的矿山。',
        chunks: [
          {
            en: 'Advocates argue',
            zh: '支持者认为',
            breakdown: 'advocates 表示支持者、倡导者，argue 一般表示争论，这里表示主张、认为'
          },
          {
            en: 'will change mining forever',
            zh: '将彻底改变采矿业',
            breakdown: 'forever 一般表示永远的，这里表示彻底地、永久地'
          },
          {
            en: 'it may only be five years before',
            zh: '可能只需五年就会……',
            breakdown: 'before 引导时间状语从句，it may be + 时间 + before 表示“过多久就会”'
          },
          {
            en: 'leads to a fully robotic mine',
            zh: '导致/催生出完全自动化的矿山',
            breakdown: 'leads to 表示导致、带来，robotic 一般表示机器人的，这里表示完全自动化的'
          }
        ],
        grammarNote: 'advocate（支持者）与 argue（主张/认为）是六级和考研听力、阅读的超高频观点词。',
        linkingTip: 'leads to 中 d 与 t 合并停顿；leads to a 连读流畅。',
        keyWords: [
          { word: 'advocates', phonetic: '/ˈædvəkəts/', pos: 'n.', meaning: '支持者，倡导者' },
          { word: 'automated', phonetic: '/ˈɔːtəmeɪtɪd/', pos: 'adj.', meaning: '自动化的' },
          { word: 'automation', phonetic: '/ˌɔːtəˈmeɪʃn/', pos: 'n.', meaning: '自动化' }
        ]
      },
      {
        id: 'mine-6',
        en: 'There are also the financial imperatives: the ongoing push by mining corporations to be more productive and more efficient is another powerful driver.',
        zh: '还有财务层面上的迫切需求：矿业公司持续推动提高生产力和效率，是拥抱自动化技术的另一个强大驱动力。',
        chunks: [
          {
            en: 'the financial imperatives',
            zh: '财务上的迫切需求/必要性',
            breakdown: 'financial 表示财务的，imperatives 一般表示必须做的事，这里表示迫切需求'
          },
          {
            en: 'the ongoing push',
            zh: '持续的推动',
            breakdown: 'ongoing 表示持续进行的，push 一般表示推，这里表示推动力'
          },
          {
            en: 'to be more productive and more efficient',
            zh: '为了更具生产力和更高效',
            breakdown: 'productive 表示有生产力的，efficient 表示高效的'
          },
          {
            en: 'is another powerful driver',
            zh: '是另一个强大的驱动力',
            breakdown: 'driver 一般表示司机，这里表示驱动力、推动因素'
          }
        ],
        grammarNote: '本句包含两个高频熟词僻义：imperative（迫切需求）和 driver（驱动力），务必结合语境记忆。',
        linkingTip: 'another powerful driver 重音落在 powerful 和 driver 上。',
        keyWords: [
          { word: 'imperatives', phonetic: '/ɪmˈperətɪvz/', pos: 'n.', meaning: '迫切需要，必要的事' },
          { word: 'ongoing', phonetic: '/ˈɑːnɡoʊɪŋ/', pos: 'adj.', meaning: '持续进行的' },
          { word: 'productive', phonetic: '/prəˈdʌktɪv/', pos: 'adj.', meaning: '高产的，富有成效的' },
          { word: 'efficient', phonetic: '/ɪˈfɪʃnt/', pos: 'adj.', meaning: '高效的' }
        ]
      },
      {
        id: 'mine-7',
        en: 'Workers unions have accepted the inevitability of new technology, but they still have reservations about its potential impact on remote communities.',
        zh: '工会已经接受了引入新技术的必然性，但他们仍然对自动化兴起给偏远社区带来的潜在影响持保留态度。',
        chunks: [
          {
            en: 'Workers unions have accepted',
            zh: '工会已经接受了',
            breakdown: 'unions 表示工会，accepted 表示接受'
          },
          {
            en: 'the inevitability of new technology',
            zh: '新技术的必然性',
            breakdown: 'inevitability 表示必然性，是 inevitable 的名词形式'
          },
          {
            en: 'still have reservations about',
            zh: '仍然对……持保留意见',
            breakdown: 'reservations 一般表示预订，这里表示保留意见、疑虑'
          },
          {
            en: 'its potential impact on remote communities',
            zh: '它对偏远社区的潜在影响',
            breakdown: 'potential 表示潜在的，impact 表示影响，remote 表示偏远的，communities 表示社区'
          }
        ],
        grammarNote: 'have reservations about 是六级和考研必背熟词僻义短语“对……持保留态度”，千万别听成“预订”！',
        linkingTip: 'impact on 连读为 /ˈɪmpæktɑːn/。',
        keyWords: [
          { word: 'inevitability', phonetic: '/ɪnˌevɪtəˈbɪləti/', pos: 'n.', meaning: '必然性' },
          { word: 'reservations', phonetic: '/ˌrezərˈveɪʃnz/', pos: 'n.', meaning: '保留意见，疑虑' },
          { word: 'potential', phonetic: '/pəˈtenʃl/', pos: 'adj.', meaning: '潜在的' },
          { word: 'remote', phonetic: '/rɪˈmoʊt/', pos: 'adj.', meaning: '偏远的' }
        ]
      }
    ]
  },
  {
    id: 'cet6-procrastination',
    title: '拖延症并非懒惰，而是情绪管理',
    subtitle: '六级心理学讲座 · 为什么越焦虑越想刷手机？',
    sourceTag: '六级 心理学高频讲座精讲',
    track: 'CET6',
    level: 'CET-6',
    category: '六级讲座真题',
    durationMin: 9,
    coverEmoji: '⏳',
    themeGradient: 'linear-gradient(160deg, #1e3a8a 0%, #2563eb 55%, #3b82f6 100%)',
    accentColor: '#2563EB',
    sentences: [
      {
        id: 'proc-1',
        en: 'Contrary to popular belief, procrastination is not a time-management issue, but a way of coping with challenging emotions.',
        zh: '与普遍认知相反，拖延症并不是时间管理问题，而是一种应对负面情绪的方式。',
        chunks: [
          {
            en: 'Contrary to popular belief',
            zh: '与普遍认知相反',
            breakdown: 'contrary 表示相反的，popular belief 表示大众普遍的看法'
          },
          {
            en: 'procrastination is not a time-management issue',
            zh: '拖延症不是时间管理问题',
            breakdown: 'procrastination 表示拖延症，issue 表示问题'
          },
          {
            en: 'but a way of coping with',
            zh: '而是一种应对……的方式',
            breakdown: 'coping with 表示处理、应对（困难或情绪）'
          },
          {
            en: 'challenging emotions',
            zh: '令人困扰的情绪',
            breakdown: 'challenging 一般表示有挑战性的，这里委婉表示棘手的、负面的'
          }
        ],
        grammarNote: 'not A but B（不是 A 而是 B）是六级听力出题人最爱的转折考点结构，答案常落在 but 后面。',
        linkingTip: 'not a 连读为 /nɑːɾə/，coping with 节奏紧凑。',
        keyWords: [
          { word: 'contrary', phonetic: '/ˈkɑːntreri/', pos: 'adj.', meaning: '相反的' },
          { word: 'procrastination', phonetic: '/prəˌkræstɪˈneɪʃn/', pos: 'n.', meaning: '拖延，拖延症' },
          { word: 'coping', phonetic: '/ˈkoʊpɪŋ/', pos: 'v.', meaning: '应对，处理（cope with）' }
        ]
      },
      {
        id: 'proc-2',
        en: 'When a task triggers anxiety or self-doubt, our brain instinctively seeks immediate mood repair rather than long-term rewards.',
        zh: '当一项任务引发焦虑或自我怀疑时，我们的大脑会本能地寻求即时的情绪修复，而非长远的回报。',
        chunks: [
          {
            en: 'When a task triggers anxiety',
            zh: '当一项任务引发焦虑时',
            breakdown: 'triggers 一般表示扳机，作动词表示触发、引发，anxiety 表示焦虑'
          },
          {
            en: 'or self-doubt',
            zh: '或自我怀疑',
            breakdown: 'doubt 表示怀疑，注意字母 b 不发音'
          },
          {
            en: 'our brain instinctively seeks',
            zh: '我们的大脑本能地寻求',
            breakdown: 'instinctively 表示本能地，seeks 表示寻找、追求'
          },
          {
            en: 'immediate mood repair rather than long-term rewards',
            zh: '即时的情绪修复而非长期回报',
            breakdown: 'immediate 表示即时的，repair 表示修复，rather than 表示而不是，rewards 表示回报'
          }
        ],
        grammarNote: 'rather than 连接并列比较对象，常在听力选项中作同义替换。',
        linkingTip: 'When a 连读为 /wenə/，mood repair 中 d 不完全爆破。',
        keyWords: [
          { word: 'triggers', phonetic: '/ˈtrɪɡərz/', pos: 'v.', meaning: '触发，引起' },
          { word: 'anxiety', phonetic: '/æŋˈzaɪəti/', pos: 'n.', meaning: '焦虑，忧虑' },
          { word: 'instinctively', phonetic: '/ɪnˈstɪŋktɪvli/', pos: 'adv.', meaning: '本能地' }
        ]
      },
      {
        id: 'proc-3',
        en: 'Ironically, putting off the assignment only intensifies the guilt, trapping us in a vicious cycle.',
        zh: '具有讽刺意味的是，推迟任务只会加剧内疚感，让我们陷入恶性循环。',
        chunks: [
          {
            en: 'Ironically',
            zh: '讽刺的是',
            breakdown: 'ironically 表示具有讽刺意味地，听力中常提示反常识结果'
          },
          {
            en: 'putting off the assignment',
            zh: '推迟作业/任务',
            breakdown: 'put off 表示推迟、拖延，assignment 表示分配的任务'
          },
          {
            en: 'only intensifies the guilt',
            zh: '只会加剧内疚感',
            breakdown: 'intensifies 表示加剧、增强，guilt 表示内疚、愧疚'
          },
          {
            en: 'trapping us in a vicious cycle',
            zh: '把我们困在恶性循环中',
            breakdown: 'trapping 表示困住，vicious cycle 是固定搭配“恶性循环”'
          }
        ],
        grammarNote: 'trapping us... 为现在分词作结果状语；vicious cycle（恶性循环）为六级写作与听力高频词组。',
        linkingTip: 'putting off 连读为 /ˈpʊɾɪŋɔːf/，trapping us 连读为 /ˈtræpɪŋʌs/。',
        keyWords: [
          { word: 'ironically', phonetic: '/aɪˈrɑːnɪkli/', pos: 'adv.', meaning: '讽刺地' },
          { word: 'intensifies', phonetic: '/ɪnˈtensɪfaɪz/', pos: 'v.', meaning: '加剧，增强' },
          { word: 'vicious', phonetic: '/ˈvɪʃəs/', pos: 'adj.', meaning: '恶性的，恶毒的' }
        ]
      },
      {
        id: 'proc-4',
        en: 'Research indicates that practicing self-compassion and shrinking the first step down to five minutes can effectively break the deadlock.',
        zh: '研究表明，学会自我宽容并把第一步缩小到五分钟，就能有效打破这种僵局。',
        chunks: [
          {
            en: 'Research indicates that',
            zh: '研究表明',
            breakdown: 'indicates 表示表明、指出，是听力中引出结论的高频信号词'
          },
          {
            en: 'practicing self-compassion',
            zh: '练习自我宽容/自我关怀',
            breakdown: 'compassion 表示同情心、宽容'
          },
          {
            en: 'shrinking the first step down to five minutes',
            zh: '把第一步缩小到五分钟',
            breakdown: 'shrinking 表示缩小、缩减'
          },
          {
            en: 'can effectively break the deadlock',
            zh: '能够有效打破僵局',
            breakdown: 'effectively 表示有效地，deadlock 表示僵局、停滞不前'
          }
        ],
        grammarNote: '动名词并列（practicing... and shrinking...）作宾语从句主语。',
        linkingTip: 'step down 中 p 失去爆破，直接过渡到 down。',
        keyWords: [
          { word: 'indicates', phonetic: '/ˈɪndɪkeɪts/', pos: 'v.', meaning: '表明，指出' },
          { word: 'compassion', phonetic: '/kəmˈpæʃn/', pos: 'n.', meaning: '同情，怜悯，宽容' },
          { word: 'deadlock', phonetic: '/ˈdedlɑːk/', pos: 'n.', meaning: '僵局，死锁' }
        ]
      }
    ]
  },
  {
    id: 'kaoyan1-ai-labor',
    title: '人工智能与劳动力市场转型',
    subtitle: '考研英语一外刊同源 · 攻克学术长难句与高频熟词僻义',
    sourceTag: '考研英语一 · 经济学人同源精听',
    track: 'KAOYAN',
    level: '考研一',
    category: '考研外刊精听',
    durationMin: 10,
    coverEmoji: '🎓',
    themeGradient: 'linear-gradient(160deg, #312e81 0%, #4338ca 55%, #6366f1 100%)',
    accentColor: '#4338CA',
    sentences: [
      {
        id: 'ky1-1',
        en: 'While previous waves of automation mainly displaced routine manual labor, generative AI is now reshaping cognitive professions once thought immune.',
        zh: '尽管以往的自动化浪潮主要取代了重复性体力劳动，但生成式人工智能如今正在重塑曾被认为不受影响的脑力职业。',
        chunks: [
          {
            en: 'While previous waves of automation',
            zh: '尽管此前的自动化浪潮',
            breakdown: 'while 在句首常表示“尽管、虽然”，previous 表示先前的'
          },
          {
            en: 'mainly displaced routine manual labor',
            zh: '主要取代了常规体力劳动',
            breakdown: 'displaced 表示取代、置换，routine 表示常规的，manual 表示手工的、体力的'
          },
          {
            en: 'generative AI is now reshaping',
            zh: '生成式人工智能如今正在重塑',
            breakdown: 'generative 表示生成的，reshaping 表示重塑'
          },
          {
            en: 'cognitive professions once thought immune',
            zh: '曾被认为能幸免的脑力职业',
            breakdown: 'cognitive 表示认知的、脑力的，immune 一般表示免疫的，这里表示不受影响的'
          }
        ],
        grammarNote: 'once thought immune 是过去分词短语作后置定语，相当于 which were once thought to be immune，是考研英语一最典型的精简修饰结构。',
        linkingTip: 'waves of 连读为 /weɪvzəv/，thought immune 连读自然。',
        keyWords: [
          { word: 'displaced', phonetic: '/dɪsˈpleɪst/', pos: 'v.', meaning: '取代，置换，迫使离开' },
          { word: 'cognitive', phonetic: '/ˈkɑːɡnətɪv/', pos: 'adj.', meaning: '认知的，脑力的' },
          { word: 'immune', phonetic: '/ɪˈmjuːn/', pos: 'adj.', meaning: '免疫的；不受影响的' }
        ]
      },
      {
        id: 'ky1-2',
        en: 'Economists contend that the decisive factor is not whether algorithms outperform humans, but how swiftly institutions adapt their training systems.',
        zh: '经济学家主张，决定性因素不在于算法是否胜过人类，而在于机构能否迅速调整其培训体系。',
        chunks: [
          {
            en: 'Economists contend that',
            zh: '经济学家主张/认为',
            breakdown: 'contend 一般表示竞争，考研中极常表示“主张、声称”'
          },
          {
            en: 'the decisive factor',
            zh: '决定性因素',
            breakdown: 'decisive 表示决定性的，factor 表示因素'
          },
          {
            en: 'whether algorithms outperform humans',
            zh: '算法是否胜过人类',
            breakdown: 'algorithms 表示算法，outperform 表示表现优于、胜过'
          },
          {
            en: 'how swiftly institutions adapt their training systems',
            zh: '机构多快调整其培训体系',
            breakdown: 'swiftly 表示迅速地，institutions 表示机构，adapt 表示调整、适应'
          }
        ],
        grammarNote: 'contend = argue/claim，属于考研阅读和听力中的核心高频观点动词。',
        linkingTip: 'adapt their 中 t 弱化，迅速过渡到 their。',
        keyWords: [
          { word: 'contend', phonetic: '/kənˈtend/', pos: 'v.', meaning: '主张，声称；竞争' },
          { word: 'decisive', phonetic: '/dɪˈsaɪsɪv/', pos: 'adj.', meaning: '决定性的，关键的' },
          { word: 'outperform', phonetic: '/ˌaʊtpərˈfɔːrm/', pos: 'v.', meaning: '胜过，表现优于' }
        ]
      },
      {
        id: 'ky1-3',
        en: 'To address this widening gap, policymakers must strike a delicate balance between fostering innovation and safeguarding vulnerable workers.',
        zh: '为解决这一不断扩大的鸿沟，政策制定者必须在鼓励创新与保护弱势劳动者之间取得微妙的平衡。',
        chunks: [
          {
            en: 'To address this widening gap',
            zh: '为了解决这一不断扩大的差距',
            breakdown: 'address 一般表示地址，作动词在考研中极常表示“解决、处理”'
          },
          {
            en: 'policymakers must strike a delicate balance',
            zh: '政策制定者必须取得微妙的平衡',
            breakdown: 'strike a balance 表示达成平衡，delicate 表示微妙的、精细的'
          },
          {
            en: 'between fostering innovation',
            zh: '在鼓励创新之间',
            breakdown: 'fostering 表示培养、促进，innovation 表示创新'
          },
          {
            en: 'and safeguarding vulnerable workers',
            zh: '以及保护弱势劳动者',
            breakdown: 'safeguarding 表示保护、捍卫，vulnerable 表示脆弱的、易受伤害的'
          }
        ],
        grammarNote: 'address（解决）、strike a balance（取得平衡）、vulnerable（脆弱的）全都是考研英语核心高频词。',
        linkingTip: 'strike a 连读为 /straɪkə/。',
        keyWords: [
          { word: 'address', phonetic: '/əˈdres/', pos: 'v.', meaning: '解决，处理（问题）；发表演说' },
          { word: 'delicate', phonetic: '/ˈdelɪkət/', pos: 'adj.', meaning: '微妙的，棘手的，精致的' },
          { word: 'fostering', phonetic: '/ˈfɔːstərɪŋ/', pos: 'v.', meaning: '促进，培养' },
          { word: 'vulnerable', phonetic: '/ˈvʌlnərəbl/', pos: 'adj.', meaning: '脆弱的，易受影响的' }
        ]
      }
    ]
  },
  {
    id: 'kaoyan2-deep-reading',
    title: '数字时代深度阅读的回归',
    subtitle: '考研英语二真题风 · 纸质阅读与注意力恢复',
    sourceTag: '考研英语二 · 社会文化精听',
    track: 'KAOYAN',
    level: '考研二',
    category: '考研真题风格',
    durationMin: 8,
    coverEmoji: '📖',
    themeGradient: 'linear-gradient(160deg, #065f46 0%, #059669 55%, #10b981 100%)',
    accentColor: '#059669',
    sentences: [
      {
        id: 'ky2-1',
        en: 'Constant scrolling through fragmented updates has gradually eroded our capacity for sustained, uninterrupted concentration.',
        zh: '持续浏览碎片化信息，已经逐渐削弱了我们保持持久、不间断专注的能力。',
        chunks: [
          {
            en: 'Constant scrolling through fragmented updates',
            zh: '持续刷碎片化的动态',
            breakdown: 'constant 表示持续不断的，scrolling 表示滚动浏览，fragmented 表示碎片化的'
          },
          {
            en: 'has gradually eroded',
            zh: '已经逐渐侵蚀/削弱了',
            breakdown: 'gradually 表示逐渐地，eroded 原意指土壤侵蚀，这里表示削弱'
          },
          {
            en: 'our capacity for sustained concentration',
            zh: '我们保持持久专注的能力',
            breakdown: 'capacity 表示能力、容量，sustained 表示持续的，concentration 表示专注力'
          }
        ],
        grammarNote: 'erode（侵蚀→削弱）是考研英语二阅读和翻译常考的比喻义动词。',
        linkingTip: 'gradually eroded 注意元音自然过渡。',
        keyWords: [
          { word: 'fragmented', phonetic: '/ˈfræɡmentɪd/', pos: 'adj.', meaning: '碎片化的，支离破碎的' },
          { word: 'eroded', phonetic: '/ɪˈroʊdɪd/', pos: 'v.', meaning: '削弱，侵蚀' },
          { word: 'sustained', phonetic: '/səˈsteɪnd/', pos: 'adj.', meaning: '持续的，持久的' }
        ]
      },
      {
        id: 'ky2-2',
        en: 'Surprisingly, a growing number of young adults are turning back to printed books as a deliberate refuge from digital fatigue.',
        zh: '令人惊讶的是，越来越多的年轻人正重新回归纸质书，将其作为逃离数字疲劳的有意避风港。',
        chunks: [
          {
            en: 'a growing number of young adults',
            zh: '越来越多的年轻人',
            breakdown: 'a growing number of 表示越来越多的'
          },
          {
            en: 'are turning back to printed books',
            zh: '正在回归纸质书',
            breakdown: 'turning back to 表示重新转向、回归'
          },
          {
            en: 'as a deliberate refuge',
            zh: '作为一个有意选择的避风港',
            breakdown: 'deliberate 表示刻意的、深思熟虑的，refuge 表示避难所、避风港'
          },
          {
            en: 'from digital fatigue',
            zh: '远离数字疲劳',
            breakdown: 'fatigue 表示疲劳、倦怠'
          }
        ],
        grammarNote: 'deliberate（刻意的/有意识的）与 fatigue（疲劳）是考研英语二高频核心词。',
        linkingTip: 'number of 连读为 /ˈnʌmbərəv/，as a 连读为 /æzə/。',
        keyWords: [
          { word: 'deliberate', phonetic: '/dɪˈlɪbərət/', pos: 'adj.', meaning: '故意的，有意识的，审慎的' },
          { word: 'refuge', phonetic: '/ˈrefjuːdʒ/', pos: 'n.', meaning: '避难所，庇护，避风港' },
          { word: 'fatigue', phonetic: '/fəˈtiːɡ/', pos: 'n.', meaning: '疲劳，疲惫' }
        ]
      }
    ]
  },
  {
    id: 'ted-tiny-habits',
    title: '微习惯如何重塑大脑神经回路',
    subtitle: 'TED 演讲拓展 · 为什么每天10分钟远胜于周末突击3小时',
    sourceTag: 'TED Talk 精选 · 认知科学',
    track: 'TED',
    level: 'TED',
    category: 'TED 演讲拓展',
    durationMin: 8,
    coverEmoji: '🎤',
    themeGradient: 'linear-gradient(160deg, #881337 0%, #be123c 55%, #e11d48 100%)',
    accentColor: '#E11D48',
    sentences: [
      {
        id: 'ted-1',
        en: 'Every time you repeat a tiny behavior, your brain reinforces a neural pathway, making the next repetition noticeably easier.',
        zh: '每当你重复一个微小的行为，你的大脑就会强化一条神经通路，让下一次重复明显变得更容易。',
        chunks: [
          {
            en: 'Every time you repeat a tiny behavior',
            zh: '每当你重复一个微小行为',
            breakdown: 'repeat 表示重复，tiny 表示微小的，behavior 表示行为'
          },
          {
            en: 'your brain reinforces a neural pathway',
            zh: '你的大脑强化一条神经通路',
            breakdown: 'reinforces 表示加强、强化，neural 表示神经的，pathway 表示通路'
          },
          {
            en: 'making the next repetition noticeably easier',
            zh: '让下一次重复明显更容易',
            breakdown: 'repetition 表示重复，noticeably 表示明显地、显著地'
          }
        ],
        grammarNote: 'making + 宾语 + 形容词（easier）作结果状语，是英文演讲中极其流畅的表达。',
        linkingTip: 'reinforces a 连读为 /ˌriːɪnˈfɔːrsɪzə/。',
        keyWords: [
          { word: 'reinforces', phonetic: '/ˌriːɪnˈfɔːrsɪz/', pos: 'v.', meaning: '强化，加强' },
          { word: 'neural', phonetic: '/ˈnʊrəl/', pos: 'adj.', meaning: '神经的' },
          { word: 'repetition', phonetic: '/ˌrepəˈtɪʃn/', pos: 'n.', meaning: '重复，反复' }
        ]
      },
      {
        id: 'ted-2',
        en: 'That is why daily consistency compounds into remarkable fluency, whereas occasional bursts of willpower quickly fade away.',
        zh: '这就是为什么每日坚持会复利增长为令人惊叹的流利度，而偶尔爆发的意志力很快就会消退。',
        chunks: [
          {
            en: 'daily consistency compounds into',
            zh: '每日持续性复利累积成为',
            breakdown: 'consistency 表示一贯性、坚持，compounds 原意指混合，这里表示复利增长'
          },
          {
            en: 'remarkable fluency',
            zh: '令人惊叹的流利度',
            breakdown: 'remarkable 表示非凡的、显著的，fluency 表示流利度'
          },
          {
            en: 'whereas occasional bursts of willpower',
            zh: '而偶尔爆发的意志力',
            breakdown: 'whereas 表示然而（对比），occasional 表示偶尔的，willpower 表示意志力'
          },
          {
            en: 'quickly fade away',
            zh: '很快消退',
            breakdown: 'fade away 表示逐渐消失、消退'
          }
        ],
        grammarNote: 'whereas 引导前后强烈对比，是 TED 演讲和考研作文里的加分连接词。',
        linkingTip: 'fade away 连读为 /feɪdəˈweɪ/，bursts of 连读为 /bɜːrstsəv/。',
        keyWords: [
          { word: 'consistency', phonetic: '/kənˈsɪstənsi/', pos: 'n.', meaning: '持续性，一贯性' },
          { word: 'whereas', phonetic: '/werˈæz/', pos: 'conj.', meaning: '然而，鉴于' },
          { word: 'willpower', phonetic: '/ˈwɪlpaʊər/', pos: 'n.', meaning: '意志力' }
        ]
      }
    ]
  }
];

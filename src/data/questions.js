// 奶茶人格测试题库
export const personalityQuestions = [
  {
    id: 1,
    question: '你通常什么时候喝奶茶？',
    answers: [
      { text: '工作/学习累了，需要打精神', personality: 'bitter' },
      { text: '心情好的时候，庆祝一下', personality: 'sweet' },
      { text: '随便，什么时候都行', personality: 'classic' },
      { text: '下午三四点，给自己充电', personality: 'fresh' }
    ]
  },
  {
    id: 2,
    question: '奶茶甜度的选择？',
    answers: [
      { text: '超甜，要快乐', personality: 'sweet' },
      { text: '正常甜，平衡就好', personality: 'classic' },
      { text: '少糖，要清爽', personality: 'calm' },
      { text: '无糖，要健康', personality: 'sharp' }
    ]
  },
  {
    id: 3,
    question: '你的性格最接近以下哪个？',
    answers: [
      { text: '稳定踏实，可以依靠', personality: 'classic' },
      { text: '热情开朗，谁都能玩', personality: 'sweet' },
      { text: '高冷神秘，有自己世界', personality: 'calm' },
      { text: '活力十足，爱冒险', personality: 'fresh' }
    ]
  },
  {
    id: 4,
    question: '面对困难时，你通常会？',
    answers: [
      { text: '冷静分析，找到解决方案', personality: 'sharp' },
      { text: '用行动去解决', personality: 'strong' },
      { text: '寻求朋友帮助', personality: 'romantic' },
      { text: '暂时逃避，等等再说', personality: 'calm' }
    ]
  },
  {
    id: 5,
    question: '周末最想做什么？',
    answers: [
      { text: '宅在家里放松', personality: 'calm' },
      { text: '出去玩，越疯越好', personality: 'fresh' },
      { text: '和朋友聚餐', personality: 'romantic' },
      { text: '学习或工作', personality: 'sharp' }
    ]
  }
];

// 奶茶侦探题库 (等餐小游戏)
export const teaDetectiveQuestions = [
  {
    id: 1,
    question: 'Brendon 其实是几年前做的一个试验吗？',
    options: [
      { text: '是的', isCorrect: false },
      { text: '不是，我一直都在', isCorrect: true },
      { text: '可能吧？', isCorrect: false },
      { text: '老板说不能透露', isCorrect: false }
    ],
    hint: '我还没老到回忆往事呢！'
  },
  {
    id: 2,
    question: '老板最喜欢的奶茶是？',
    options: [
      { text: '珍珠奶茶', isCorrect: true },
      { text: '抹茶拿铁', isCorrect: false },
      { text: '柠檬茶', isCorrect: false },
      { text: '什么都行，只要有糖', isCorrect: false }
    ],
    hint: '老板一天要喝3杯...'
  },
  {
    id: 3,
    question: '这家店最火的饮品是？',
    options: [
      { text: '杨枝甘露', isCorrect: true },
      { text: '芋泥波波奶茶', isCorrect: false },
      { text: '黑糖珍珠鲜奶', isCorrect: false },
      { text: '美式咖啡', isCorrect: false }
    ],
    hint: '很多回头客就是为了它'
  },
  {
    id: 4,
    question: '老板最烦哪种顾客？',
    options: [
      { text: '经常改单的', isCorrect: true },
      { text: '要求多的', isCorrect: false },
      { text: '付钱特别快的', isCorrect: false },
      { text: '都喜欢', isCorrect: false }
    ],
    hint: '那会直接影响出杯速度...'
  },
  {
    id: 5,
    question: 'Brendon 最讨厌的事情是什么？',
    options: [
      { text: '被打断说话', isCorrect: true },
      { text: '没有人来玩', isCorrect: false },
      { text: '奶茶卖完了', isCorrect: false },
      { text: '手机没电', isCorrect: false }
    ],
    hint: '我喜欢把话说完！'
  }
];

export const teaDetectiveRewards = [
  {
    level: 1,
    minScore: 0,
    title: '奶茶小白',
    emoji: '👶',
    unlocks: '解锁Brendon的2个秘密'
  },
  {
    level: 2,
    minScore: 2,
    title: '奶茶侦探',
    emoji: '🕵️',
    unlocks: '解锁Brendon的5个秘密'
  },
  {
    level: 3,
    minScore: 4,
    title: '情报员',
    emoji: '🕶️',
    unlocks: '可以问Brendon任何关于老板的八卦'
  }
];

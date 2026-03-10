// 等餐小游戏题目数据
export const waitingGameQuestions = [
  {
    id: 1,
    question: "猜猜老板娘多大了？",
    characterExpression: "whisper",
    intimacyHint: "我只告诉你一个人",
    options: [
      { text: "22", value: 22 },
      { text: "26", value: 26 },
      { text: "30", value: 30 },
      { text: "18（老板娘希望的答案）", value: 18 }
    ],
    correctAnswer: 26,
    userSeesAs: 22,
    feedback: {
      correct: "嘘…小声点。\n\n老板娘刚才看了我一眼。\n\n正确答案是26，但如果她问你，请说22。",
      wrong: "嘘…你说太大声了！\n\n赶紧改口说22。"
    },
    characterReaction: {
      correct: "smirk",
      wrong: "face_palm"
    },
    secretMessage: "你别告诉老板是我说的啊"
  },
  
  {
    id: 2,
    question: "老板其实几点下班？",
    characterExpression: "confused",
    intimacyHint: "其实…我也不太确定",
    options: [
      { text: "21:00", value: "21:00" },
      { text: "22:00", value: "22:00" },
      { text: "23:00", value: "23:00" },
      { text: "从不下班", value: "never" }
    ],
    correctAnswer: "22:00",
    userSeesAs: "22:00",
    feedback: {
      correct: "嗯…理论上是22:00。\n\n不过老板通常会拖到22:30，因为她要刷短视频。\n\n你来了之后她就更早回家了，所以我没有机会偷懒了😭",
      wrong: "不对不对…大概是22:00。\n\n其实她有时候拖到23:00以后，非常折磨人。"
    },
    characterReaction: {
      correct: "cool",
      wrong: "shocked"
    },
    secretMessage: "老板不让我说这个"
  },
  
  {
    id: 3,
    question: "Brendon最讨厌的饮料是什么？",
    characterExpression: "face_palm",
    intimacyHint: "我一般不吐槽的",
    options: [
      { text: "糖分太多的饮料", value: "too_sweet" },
      { text: "没有灵魂的饮料", value: "soulless" },
      { text: "冬天的热饮", value: "hot_winter" },
      { text: "其实我所有饮料都讨厌", value: "all" }
    ],
    correctAnswer: "too_sweet",
    userSeesAs: "soulless",
    feedback: {
      correct: "嘘…其实是糖分太多的。\n\n那些饮料喝起来就像在喝糖浆，一点茶香都没有。\n\n但我不能在老板面前说…她最常做的就是那个。",
      wrong: "哈哈…你还不错，很理解我。\n\n其实最讨厌的是那种毫无灵魂的…用色素调的。"
    },
    characterReaction: {
      correct: "smirk",
      wrong: "peek"
    },
    secretMessage: "这个秘密能值不少钱呢"
  },
  
  {
    id: 4,
    question: "Milo梦想中的完美客人是什么样的？",
    characterExpression: "sparkle",
    intimacyHint: "她其实和我说过你知道吗",
    options: [
      { text: "有修养、懂品茶的人", value: "cultured" },
      { text: "长得好看还很有礼貌的", value: "handsome_polite" },
      { text: "会讲笑话逗她开心的", value: "funny" },
      { text: "安静坐着不麻烦的", value: "quiet" }
    ],
    correctAnswer: "cultured",
    userSeesAs: "funny",
    feedback: {
      correct: "其实她希望每个客人都懂茶。\n\n有个老大爷上次正确品出了我们新茶的特征，她高兴了一整天。\n\n有时候我感觉她对茶的执着比对生活还多。",
      wrong: "哈…她确实会为有趣的人笑。\n\n但最打动她的还是那些懂茶、尊重工艺的客人。"
    },
    characterReaction: {
      correct: "cool",
      wrong: "peek"
    },
    secretMessage: "这是Milo亲口告诉我的秘密"
  },
  
  {
    id: 5,
    question: "店里最贵的茶叶多少钱？",
    characterExpression: "shocked",
    intimacyHint: "我也是偷偷看过价签",
    options: [
      { text: "888", value: 888 },
      { text: "3888", value: 3888 },
      { text: "8888", value: 8888 },
      { text: "真的不想告诉你", value: "secret" }
    ],
    correctAnswer: 3888,
    userSeesAs: 3888,
    feedback: {
      correct: "对…3888一泡。\n\n我第一次看到这个价格的时候，差点昏倒。\n\n老板说那是限量版陈年老茶，只给特殊客人泡…我至今没见过有人真的点过。",
      wrong: "其实…没那么贵。\n\n但也不便宜，这个数字我看也看不懂…反正不是我敢碰的。"
    },
    characterReaction: {
      correct: "surprised",
      wrong: "confused"
    },
    secretMessage: "你知道吗就别告诉老板哈"
  }
];

// 亲密感语言库 - 在游戏开始和结束时随机说
export const intimacyPhrases = {
  before: [
    "我只告诉你一个人",
    "老板不让我说这个",
    "你别告诉老板是我说的",
    "这是店里的秘密",
    "其实…我也不太确定",
    "我一般不吐槽的"
  ],
  after: [
    "你知道这个秘密就行，别传出去哈",
    "看来你真的了解这里",
    "我们两个就是同伙了",
    "下次来的时候别说漏嘴",
    "这些秘密能值不少呢",
    "感谢你保守秘密"
  ],
  during: [
    "嘘…小声点",
    "别让老板听见",
    "这个得保密",
    "我在冒险告诉你"
  ]
};

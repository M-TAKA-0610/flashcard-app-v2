// ゲームの数値（バランス調整はこのファイルだけで行えます）
window.App = window.App || {};

window.App.BALANCE = {
  // 獲得XP
  xp: {
    meaning: 10,     // 意味当てに正解
    reverse: 15,     // 逆引きに正解
    comboBonus: 5,   // コンボボーナス
    comboEvery: 3,   // 何コンボごとにボーナスを付けるか
    finish: 20       // 業務を最後まで終えたとき
  },

  // 肩書き（必要な累計XP）
  titles: [
    { xp: 0,    name: "新人エンジニア" },
    { xp: 150,  name: "ジュニアエンジニア" },
    { xp: 400,  name: "ミドルエンジニア" },
    { xp: 800,  name: "シニアエンジニア" },
    { xp: 1500, name: "テックリード" },
    { xp: 2500, name: "CTO" }
  ],

  // 間隔反復：習得段階（box 0〜5）ごとの、次に出題するまでの日数
  intervals: [0, 1, 3, 7, 14, 30],
  maxBox: 5,
  masteredBox: 4,       // この段階以上で「習得」

  // 1回の業務で出す問題数
  maxReview: 10,        // 復習の上限
  maxNew: 5,            // 新しい用語の上限
  practiceCount: 5,     // 出す問題がない日の「自主練」の問題数

  // 逆引き問題
  reverseMinBox: 2,     // この段階以上で逆引きが出る
  reverseRate: 0.5,     // 逆引きになる確率

  // 間違えた問題を同じ業務の中で出し直す回数
  maxRetry: 2
};

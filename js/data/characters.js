// 登場人物・部署・チャンネル（すべて架空です）
window.App = window.App || {};

window.App.COMPANY = "ことのはテック株式会社";

window.App.CHARACTERS = {
  sato:      { name: "佐藤さん",   role: "メンター",               icon: "🧑‍💻", color: "#2563eb" },
  takahashi: { name: "高橋さん",   role: "プロジェクトマネージャー", icon: "📋", color: "#d97706" },
  suzuki:    { name: "鈴木さん",   role: "インフラ担当",           icon: "🛠️", color: "#059669" },
  yamamoto:  { name: "山本さん",   role: "セキュリティ担当",       icon: "🔐", color: "#7c3aed" },
  ito:       { name: "伊藤さん",   role: "データサイエンティスト", icon: "📊", color: "#db2777" },
  nakamura:  { name: "中村さま",   role: "お客様",                 icon: "🏢", color: "#0891b2" },
  me:        { name: "あなた",     role: "新人エンジニア",         icon: "🐣", color: "#ca8a04" }
};

// カテゴリ = 部署
window.App.CATEGORIES = [
  { id: "hardware",    name: "ハードウェア",     dept: "情報システム部", icon: "🖥️", channel: "pc-support" },
  { id: "software",    name: "OS・ソフトウェア", dept: "基盤開発チーム", icon: "💽", channel: "dev-general" },
  { id: "programming", name: "プログラミング",   dept: "開発チーム",     icon: "⌨️", channel: "dev-review" },
  { id: "algorithm",   name: "アルゴリズム",     dept: "技術勉強会",     icon: "🧮", channel: "study-session" },
  { id: "network",     name: "ネットワーク",     dept: "インフラチーム", icon: "🌐", channel: "infra-team" },
  { id: "web",         name: "Web",              dept: "Webチーム",      icon: "🕸️", channel: "web-team" },
  { id: "security",    name: "セキュリティ",     dept: "セキュリティ室", icon: "🛡️", channel: "security" },
  { id: "database",    name: "データベース",     dept: "DBチーム",       icon: "🗄️", channel: "db-team" },
  { id: "ai",          name: "AI",               dept: "AI推進室",       icon: "🤖", channel: "data-ai" },
  { id: "cloud",       name: "クラウド・開発",   dept: "SREチーム",      icon: "☁️", channel: "release" }
];

// 肩書き（必要XP）
window.App.TITLES = [
  { xp: 0,    name: "新人エンジニア" },
  { xp: 150,  name: "ジュニアエンジニア" },
  { xp: 400,  name: "ミドルエンジニア" },
  { xp: 800,  name: "シニアエンジニア" },
  { xp: 1500, name: "テックリード" },
  { xp: 2500, name: "CTO" }
];

// 連続正解数に応じた先輩のリアクション
window.App.COMBO_REACTIONS = [
  { min: 10, texts: ["次の勉強会の講師、お願いしようかな？", "もう教えることないかも……！"] },
  { min: 5,  texts: ["頼りになる！", "もう新人じゃないね 😎"] },
  { min: 3,  texts: ["やるじゃん！", "覚えるの早いね！"] },
  { min: 0,  texts: ["そうそう！", "正解 👍"] }
];

// 不正解のときの最初のひとこと
window.App.MISS_LEADS = ["惜しい！", "それは別の用語だね。", "大丈夫、ここで覚えちゃおう。"];

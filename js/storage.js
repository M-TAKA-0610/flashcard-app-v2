// localStorage の読み書き
// 壊れたデータや保存できない環境（プライベートモードなど）でも動き続けるよう、すべて try/catch で守る
(function (App) {
  "use strict";

  var PREFIX = "itSurvival.v1.";

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(PREFIX + key);
      if (!raw) return fallback;
      var value = JSON.parse(raw);
      return value && typeof value === "object" ? value : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
      // 保存できなくても、その場のプレイは続けられる
    }
  }

  function num(v, fallback) {
    return typeof v === "number" && isFinite(v) && v >= 0 ? v : fallback;
  }

  function loadPlayer() {
    var p = load("player", {});
    var st = p.stats && typeof p.stats === "object" ? p.stats : {};
    return {
      name: typeof p.name === "string" && p.name ? p.name : "新人",
      xp: num(p.xp, 0),
      streak: num(p.streak, 0),
      // 最後に業務を終えた日（日単位の通し番号）
      lastDay: typeof p.lastDay === "number" ? p.lastDay : null,
      achievements: p.achievements && typeof p.achievements === "object" ? p.achievements : {},
      stats: {
        sessions: num(st.sessions, 0),
        totalCorrect: num(st.totalCorrect, 0),
        reverseCorrect: num(st.reverseCorrect, 0),
        bestCombo: num(st.bestCombo, 0)
      }
    };
  }

  function loadSettings() {
    var s = load("settings", {});
    return {
      theme: s.theme === "light" || s.theme === "dark" || s.theme === "deep" ? s.theme : "auto",
      speed: s.speed === "slow" || s.speed === "instant" ? s.speed : "normal",
      creatures: s.creatures !== false
    };
  }

  var KEYS = ["player", "progress", "terms", "settings"];

  // バックアップ用：保存されているデータをそのまま集める
  function exportAll() {
    var data = {};
    KEYS.forEach(function (k) {
      try {
        var raw = localStorage.getItem(PREFIX + k);
        data[k] = raw ? JSON.parse(raw) : null;
      } catch (e) {
        data[k] = null;
      }
    });
    return { app: "itSurvival", version: 1, exportedAt: new Date().toISOString(), data: data };
  }

  // 検証済みのデータを書き込む（null の項目は削除）
  function importAll(data) {
    try {
      KEYS.forEach(function (k) {
        if (data[k] === null || data[k] === undefined) {
          localStorage.removeItem(PREFIX + k);
        } else {
          localStorage.setItem(PREFIX + k, JSON.stringify(data[k]));
        }
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  App.storage = {
    loadTerms: function () { return load("terms", null); },
    saveTerms: function (t) {
      try {
        if (t === null) localStorage.removeItem(PREFIX + "terms");
        else save("terms", t);
      } catch (e) {}
    },
    exportAll: exportAll,
    importAll: importAll,
    loadPlayer: loadPlayer,
    savePlayer: function (p) { save("player", p); },
    loadProgress: function () { return load("progress", {}); },
    saveProgress: function (p) { save("progress", p); },
    loadSettings: loadSettings,
    saveSettings: function (s) { save("settings", s); }
  };
})(window.App);

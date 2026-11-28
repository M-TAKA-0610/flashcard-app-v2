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

  function loadPlayer() {
    var p = load("player", {});
    return {
      name: typeof p.name === "string" ? p.name : "新人",
      xp: typeof p.xp === "number" && p.xp >= 0 ? p.xp : 0,
      streak: typeof p.streak === "number" ? p.streak : 0,
      lastDay: typeof p.lastDay === "string" ? p.lastDay : null
    };
  }

  function loadSettings() {
    var s = load("settings", {});
    return {
      theme: s.theme === "light" || s.theme === "dark" ? s.theme : "auto",
      speed: s.speed === "slow" || s.speed === "instant" ? s.speed : "normal"
    };
  }

  App.storage = {
    loadPlayer: loadPlayer,
    savePlayer: function (p) { save("player", p); },
    loadSettings: loadSettings,
    saveSettings: function (s) { save("settings", s); }
  };
})(window.App);

// XP・肩書き・連続出社・実績
(function (App) {
  "use strict";

  var B = App.BALANCE;
  var player = App.storage.loadPlayer();

  function save() {
    App.storage.savePlayer(player);
  }

  // ===== 肩書き =====
  function titleIndex(xp) {
    var idx = 0;
    B.titles.forEach(function (t, i) { if (xp >= t.xp) idx = i; });
    return idx;
  }

  function titleInfo() {
    var idx = titleIndex(player.xp);
    return { index: idx, current: B.titles[idx], next: B.titles[idx + 1] || null };
  }

  // ===== 連続出社 =====
  // 前回の出社が昨日より前なら、連続記録は途切れている
  function currentStreak() {
    if (player.lastDay === null) return 0;
    var diff = App.srs.today() - player.lastDay;
    return diff <= 1 ? player.streak : 0;
  }

  // ===== 実績 =====
  function allCategoriesStats() {
    return App.CATEGORIES.map(function (c) { return App.srs.categoryStats(c.id); });
  }

  var ACHIEVEMENTS = [
    { id: "first_day", icon: "🐣", name: "初出社", desc: "はじめて業務を終える",
      check: function (c) { return c.player.stats.sessions >= 1; } },
    { id: "combo5", icon: "🔥", name: "波に乗ってきた", desc: "5連続で正解する",
      check: function (c) { return c.player.stats.bestCombo >= 5; } },
    { id: "combo10", icon: "⚡", name: "止まらない新人", desc: "10連続で正解する",
      check: function (c) { return c.player.stats.bestCombo >= 10; } },
    { id: "perfect", icon: "💯", name: "パーフェクト業務", desc: "5問以上の業務を全問正解で終える",
      check: function (c) { return c.session && c.session.answered >= 5 && c.session.correct === c.session.answered; } },
    { id: "streak3", icon: "📅", name: "三日坊主卒業", desc: "3日連続で出社する",
      check: function (c) { return c.player.streak >= 3; } },
    { id: "streak7", icon: "🗓️", name: "皆勤賞", desc: "7日連続で出社する",
      check: function (c) { return c.player.streak >= 7; } },
    { id: "sessions10", icon: "☕", name: "すっかり職場の一員", desc: "業務を10回終える",
      check: function (c) { return c.player.stats.sessions >= 10; } },
    { id: "reverse10", icon: "🔄", name: "逆引きマスター", desc: "逆引き問題に10回正解する",
      check: function (c) { return c.player.stats.reverseCorrect >= 10; } },
    { id: "dept_ace", icon: "🏅", name: "部署のエース", desc: "1つの部署の用語をすべて習得する",
      check: function () { return allCategoriesStats().some(function (s) { return s.total > 0 && s.mastered === s.total; }); } },
    { id: "meet_all", icon: "📖", name: "社内の有名人", desc: "すべての用語と出会う（図鑑コンプリート）",
      check: function () { return allCategoriesStats().every(function (s) { return s.seen === s.total; }); } },
    { id: "senior", icon: "🎖️", name: "シニアの風格", desc: "シニアエンジニアに昇進する",
      check: function (c) { return titleIndex(c.player.xp) >= 3; } },
    { id: "cto", icon: "👑", name: "CTO就任", desc: "CTOに就任する",
      check: function (c) { return titleIndex(c.player.xp) >= B.titles.length - 1; } }
  ];

  function checkAchievements(session) {
    var ctx = { player: player, session: session };
    var unlocked = [];
    ACHIEVEMENTS.forEach(function (a) {
      if (!player.achievements[a.id] && a.check(ctx)) {
        player.achievements[a.id] = App.srs.today();
        unlocked.push(a);
      }
    });
    return unlocked;
  }

  // ===== 業務の終了 =====
  // result: { answered, correct, xp, maxCombo, reverseCorrect }
  function finishSession(result) {
    var before = titleIndex(player.xp);
    var gained = result.xp + B.xp.finish;
    player.xp += gained;

    var day = App.srs.today();
    if (player.lastDay !== day) {
      player.streak = player.lastDay === day - 1 ? player.streak + 1 : 1;
      player.lastDay = day;
    }

    player.stats.sessions += 1;
    player.stats.totalCorrect += result.correct;
    player.stats.reverseCorrect += result.reverseCorrect;
    player.stats.bestCombo = Math.max(player.stats.bestCombo, result.maxCombo);

    var unlocked = checkAchievements(result);
    save();

    var after = titleIndex(player.xp);
    return {
      gained: gained,
      promotedTo: after > before ? B.titles[after].name : null,
      unlocked: unlocked
    };
  }

  function reset() {
    player.xp = 0;
    player.streak = 0;
    player.lastDay = null;
    player.achievements = {};
    player.stats = { sessions: 0, totalCorrect: 0, reverseCorrect: 0, bestCombo: 0 };
    save();
  }

  function setName(name) {
    player.name = name;
    save();
  }

  App.game = {
    player: function () { return player; },
    setName: setName,
    titleInfo: titleInfo,
    currentStreak: currentStreak,
    finishSession: finishSession,
    achievements: ACHIEVEMENTS,
    reset: reset
  };
})(window.App);

// 画面切り替え・ホーム・結果画面
(function (App) {
  "use strict";

  function $(id) { return document.getElementById(id); }

  var player = App.storage.loadPlayer();
  var settings = App.storage.loadSettings();

  // ===== データ参照 =====
  App.terms = function () {
    return App.DEFAULT_TERMS;
  };

  App.categoryById = function (id) {
    for (var i = 0; i < App.CATEGORIES.length; i++) {
      if (App.CATEGORIES[i].id === id) return App.CATEGORIES[i];
    }
    return null;
  };

  function titleIndex(xp) {
    var idx = 0;
    App.TITLES.forEach(function (t, i) { if (xp >= t.xp) idx = i; });
    return idx;
  }

  // ===== 日付（連続出社） =====
  function dayKey(date) {
    var d = date || new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function yesterdayKey() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  }

  // 前回の出社が昨日より前なら、連続記録は途切れている
  function currentStreak() {
    if (!player.lastDay) return 0;
    return player.lastDay === dayKey() || player.lastDay === yesterdayKey() ? player.streak : 0;
  }

  // ===== 画面切り替え =====
  var screens = { home: $("screenHome"), quiz: $("screenQuiz"), result: $("screenResult") };

  function show(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.toggle("is-active", k === name);
    });
    window.scrollTo(0, 0);
  }

  // ===== テーマ =====
  function applyTheme() {
    var root = document.documentElement;
    if (settings.theme === "auto") {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = settings.theme;
    }
  }

  function isDark() {
    if (settings.theme !== "auto") return settings.theme === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  $("themeBtn").addEventListener("click", function () {
    settings.theme = isDark() ? "light" : "dark";
    applyTheme();
    App.storage.saveSettings(settings);
  });

  // ===== 会話の速さ =====
  function renderSpeed() {
    Array.prototype.forEach.call($("speedGroup").children, function (b) {
      var on = b.dataset.speed === settings.speed;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  $("speedGroup").addEventListener("click", function (e) {
    var b = e.target.closest("[data-speed]");
    if (!b) return;
    settings.speed = b.dataset.speed;
    renderSpeed();
    App.storage.saveSettings(settings);
  });

  // ===== ホーム =====
  function renderHome() {
    $("companyName").textContent = App.COMPANY;

    var idx = titleIndex(player.xp);
    var cur = App.TITLES[idx];
    var next = App.TITLES[idx + 1];
    $("playerTitle").textContent = cur.name;
    if (next) {
      var pct = (player.xp - cur.xp) / (next.xp - cur.xp) * 100;
      $("xpFill").style.width = Math.max(2, pct) + "%";
      $("xpText").textContent = player.xp + " / " + next.xp + " XP";
    } else {
      $("xpFill").style.width = "100%";
      $("xpText").textContent = player.xp + " XP（最高位）";
    }
    $("streakNum").textContent = currentStreak();
    $("startSub").textContent = "サンプル5件 ・ 約3分";

    var list = $("deptList");
    list.textContent = "";
    App.CATEGORIES.forEach(function (cat) {
      var total = App.terms().filter(function (t) { return t.category === cat.id; }).length;
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dept";
      btn.dataset.soon = "";

      var icon = document.createElement("span");
      icon.className = "dept-icon";
      icon.textContent = cat.icon;
      icon.setAttribute("aria-hidden", "true");

      var text = document.createElement("span");
      text.className = "dept-text";
      var name = document.createElement("span");
      name.className = "dept-name";
      name.textContent = cat.name;
      var sub = document.createElement("span");
      sub.className = "dept-sub";
      sub.textContent = cat.dept + " ・ #" + cat.channel;
      text.appendChild(name);
      text.appendChild(sub);

      var meter = document.createElement("span");
      meter.className = "dept-meter";
      var bar = document.createElement("span");
      bar.className = "dept-bar";
      var fill = document.createElement("span");
      fill.className = "dept-fill";
      fill.style.width = "0%";
      bar.appendChild(fill);
      var count = document.createElement("span");
      count.className = "dept-count";
      count.textContent = "0/" + total;
      meter.appendChild(bar);
      meter.appendChild(count);

      btn.appendChild(icon);
      btn.appendChild(text);
      btn.appendChild(meter);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  // 試作版でまだ使えない機能
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-soon]")) {
      toast("この機能はチェックポイント3・4で作ります");
    }
  });

  // ===== 業務 =====
  // 試作版：会話シーンがある5語を出題。最後の1問は逆引きの例として出す
  function buildDemo() {
    var withScene = App.terms().filter(function (t) { return !!t.scene; });
    return withScene.map(function (t) {
      return { term: t, type: t.term === "過学習" ? "reverse" : "meaning" };
    }).sort(function (a, b) {
      return (a.type === "reverse") - (b.type === "reverse");
    });
  }

  var lastQuestions = null;

  function startWork(questions) {
    lastQuestions = questions;
    show("quiz");
    App.quiz.start(questions, { speed: settings.speed, onFinish: showResult });
  }

  $("startBtn").addEventListener("click", function () { startWork(buildDemo()); });

  $("quitBtn").addEventListener("click", function () {
    if (!confirm("業務を中断してホームに戻りますか？\n（この業務のXPは加算されません）")) return;
    App.quiz.stop();
    renderHome();
    show("home");
  });

  // ===== 結果 =====
  function showResult(r) {
    var beforeIdx = titleIndex(player.xp);
    player.xp += r.xp;

    var today = dayKey();
    if (player.lastDay !== today) {
      player.streak = player.lastDay === yesterdayKey() ? player.streak + 1 : 1;
      player.lastDay = today;
    }
    App.storage.savePlayer(player);

    var acc = r.answered ? Math.round(r.correct / r.answered * 100) : 0;
    $("resAccuracy").textContent = acc + "%";
    $("resXp").textContent = "+" + r.xp;
    $("resCombo").textContent = r.maxCombo;

    var afterIdx = titleIndex(player.xp);
    var promo = $("promotion");
    if (afterIdx > beforeIdx) {
      promo.hidden = false;
      $("promoText").textContent = App.TITLES[afterIdx].name + "に昇進！";
    } else {
      promo.hidden = true;
    }

    $("resComment").textContent =
      acc === 100 ? "完璧！ 今日の会議、全部ついていけてたね。この調子！" :
      acc >= 70 ? "いい感じ！ 間違えたところは、明日もう一回出すね。" :
      acc >= 40 ? "おつかれさま。分からない用語が出るのは当たり前。少しずつ慣れていこう！" :
      "今日は覚えることが多かったね。解説をもう一度読んでおくと、明日ぐっと楽になるよ。";

    show("result");
  }

  $("homeBtn").addEventListener("click", function () {
    renderHome();
    show("home");
  });
  $("retryBtn").addEventListener("click", function () {
    if (lastQuestions) startWork(lastQuestions);
  });

  // ===== トースト =====
  var toastTimer = null;
  function toast(message) {
    var t = $("toast");
    t.textContent = message;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 2200);
  }
  App.toast = toast;

  // ===== 起動 =====
  App.quiz.init();
  applyTheme();
  renderSpeed();
  renderHome();
})(window.App);

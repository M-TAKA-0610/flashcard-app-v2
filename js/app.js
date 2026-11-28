// 画面切り替え・ホーム・業務報告・用語図鑑・実績
(function (App) {
  "use strict";

  function $(id) { return document.getElementById(id); }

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

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function stars(box) {
    var max = App.BALANCE.maxBox;
    return "★".repeat(box) + "☆".repeat(max - box);
  }

  function formatDay(day) {
    var d = App.srs.dayToDate(day);
    return (d.getUTCMonth() + 1) + "/" + d.getUTCDate();
  }

  // ===== 画面切り替え =====
  var screens = {
    home: $("screenHome"), quiz: $("screenQuiz"), result: $("screenResult"),
    zukan: $("screenZukan"), achv: $("screenAchv")
  };

  function show(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.toggle("is-active", k === name);
    });
    window.scrollTo(0, 0);
  }

  function goHome() {
    renderHome();
    show("home");
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-back]")) goHome();
    if (e.target.closest("[data-soon]")) toast("設定画面はチェックポイント4で作ります");
  });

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
  function previewText(p) {
    if (p.practice) return "復習の予定なし ・ 自主練 " + p.practice + "件";
    var parts = [];
    if (p.review) parts.push("復習 " + p.review + "件");
    if (p.fresh) parts.push("新規 " + p.fresh + "件");
    return parts.join(" ・ ");
  }

  function renderHome() {
    $("companyName").textContent = App.COMPANY;

    var player = App.game.player();
    var t = App.game.titleInfo();
    $("playerTitle").textContent = t.current.name;
    if (t.next) {
      var pct = (player.xp - t.current.xp) / (t.next.xp - t.current.xp) * 100;
      $("xpFill").style.width = Math.max(2, pct) + "%";
      $("xpText").textContent = player.xp + " / " + t.next.xp + " XP";
    } else {
      $("xpFill").style.width = "100%";
      $("xpText").textContent = player.xp + " XP（最高位）";
    }
    $("streakNum").textContent = App.game.currentStreak();

    var p = App.srs.preview(null);
    $("startSub").textContent = previewText(p);
    $("startHint").textContent = p.practice
      ? "今日の復習は完了です。自主練や部署ごとの学習もできます。"
      : "";

    // 部署
    var list = $("deptList");
    list.textContent = "";
    App.CATEGORIES.forEach(function (cat) {
      var st = App.srs.categoryStats(cat.id);
      var li = document.createElement("li");
      var btn = el("button", "dept");
      btn.type = "button";
      btn.setAttribute("aria-label", cat.name + "の業務を始める（習得 " + st.mastered + "/" + st.total + "）");

      var icon = el("span", "dept-icon", cat.icon);
      icon.setAttribute("aria-hidden", "true");
      var text = el("span", "dept-text");
      text.appendChild(el("span", "dept-name", cat.name));
      text.appendChild(el("span", "dept-sub", cat.dept + " ・ #" + cat.channel));

      var meter = el("span", "dept-meter");
      var bar = el("span", "dept-bar");
      var fill = el("span", "dept-fill");
      fill.style.width = (st.total ? st.mastered / st.total * 100 : 0) + "%";
      var seenFill = el("span", "dept-seen");
      seenFill.style.width = (st.total ? st.seen / st.total * 100 : 0) + "%";
      bar.appendChild(seenFill);
      bar.appendChild(fill);
      meter.appendChild(bar);
      meter.appendChild(el("span", "dept-count", "習得 " + st.mastered + "/" + st.total));

      btn.appendChild(icon);
      btn.appendChild(text);
      btn.appendChild(meter);
      btn.addEventListener("click", function () { startWork(cat.id); });
      li.appendChild(btn);
      list.appendChild(li);
    });

    // 図鑑・実績の件数
    var all = App.terms();
    var seen = all.filter(function (x) { return App.srs.get(x.id).seen; }).length;
    $("zukanCount").textContent = seen + "/" + all.length;
    var got = App.game.achievements.filter(function (a) { return player.achievements[a.id] !== undefined; }).length;
    $("achvCount").textContent = got + "/" + App.game.achievements.length;
  }

  // ===== 業務 =====
  var lastCategory = null;

  function startWork(categoryId) {
    var session = App.srs.buildSession(categoryId);
    if (!session.questions.length) {
      toast("出題できる用語がありません");
      return;
    }
    lastCategory = categoryId;
    if (session.mode === "practice") {
      toast("今日の復習は完了！ 自主練モードです");
    }
    show("quiz");
    App.quiz.start(session.questions, {
      speed: settings.speed,
      onAnswer: function (term, correct, isFirstTry) {
        // その業務で最初に答えたときだけ、習得段階を更新する
        if (isFirstTry) App.srs.record(term, correct);
      },
      onFinish: showResult
    });
  }

  $("startBtn").addEventListener("click", function () { startWork(null); });

  $("quitBtn").addEventListener("click", function () {
    if (!confirm("業務を中断してホームに戻りますか？\n（回答済みの記録は残りますが、この業務のXPは加算されません）")) return;
    App.quiz.stop();
    goHome();
  });

  // ===== 業務報告 =====
  function showResult(r) {
    var out = App.game.finishSession(r);

    var acc = r.answered ? Math.round(r.correct / r.answered * 100) : 0;
    $("resAccuracy").textContent = acc + "%";
    $("resXp").textContent = "+" + out.gained;
    $("resCombo").textContent = r.maxCombo;

    var promo = $("promotion");
    promo.hidden = !out.promotedTo;
    if (out.promotedTo) $("promoText").textContent = out.promotedTo + "に昇進！";

    var unlockedList = $("unlockedList");
    unlockedList.textContent = "";
    out.unlocked.forEach(function (a) {
      var li = el("li", "unlocked-item");
      li.appendChild(el("span", "unlocked-icon", a.icon));
      var txt = el("span");
      txt.appendChild(el("strong", "", a.name));
      txt.appendChild(el("small", "", a.desc));
      li.appendChild(txt);
      unlockedList.appendChild(li);
    });
    $("unlocked").hidden = out.unlocked.length === 0;

    $("resComment").textContent =
      acc === 100 ? "完璧！ 今日の会議、全部ついていけてたね。この調子！" :
      acc >= 70 ? "いい感じ！ 間違えたところは、明日もう一回出すね。" :
      acc >= 40 ? "おつかれさま。分からない用語が出るのは当たり前。少しずつ慣れていこう！" :
      "今日は覚えることが多かったね。図鑑で解説を読み直しておくと、明日ぐっと楽になるよ。";

    show("result");
  }

  $("homeBtn").addEventListener("click", goHome);
  $("retryBtn").addEventListener("click", function () { startWork(lastCategory); });
  $("retryBtn").textContent = "続けて業務";

  // ===== 用語図鑑 =====
  function renderZukan() {
    var q = $("zukanSearch").value.trim().toLowerCase();
    var all = App.terms();
    var seenCount = all.filter(function (t) { return App.srs.get(t.id).seen; }).length;
    var mastered = all.filter(function (t) { return App.srs.isMastered(t.id); }).length;
    $("zukanSummary").textContent = "出会った用語 " + seenCount + "/" + all.length + " ・ 習得 " + mastered + "/" + all.length;

    var wrap = $("zukanList");
    wrap.textContent = "";
    App.CATEGORIES.forEach(function (cat) {
      var terms = all.filter(function (t) { return t.category === cat.id; });
      if (q) {
        terms = terms.filter(function (t) {
          return App.srs.get(t.id).seen &&
            (t.term + " " + (t.reading || "") + " " + t.desc).toLowerCase().indexOf(q) !== -1;
        });
        if (!terms.length) return;
      }
      var section = el("section", "zukan-section");
      var st = App.srs.categoryStats(cat.id);
      var h = el("h3", "zukan-h", cat.icon + " " + cat.name);
      h.appendChild(el("span", "zukan-h-count", st.seen + "/" + st.total));
      section.appendChild(h);

      var grid = el("ul", "zukan-grid");
      terms.forEach(function (t) {
        var rec = App.srs.get(t.id);
        var li = document.createElement("li");
        var card = el("button", "zukan-card" + (rec.seen ? "" : " is-locked") + (App.srs.isMastered(t.id) ? " is-mastered" : ""));
        card.type = "button";
        if (rec.seen) {
          card.appendChild(el("span", "zc-term", t.term));
          card.appendChild(el("span", "zc-stars", stars(rec.box)));
          card.setAttribute("aria-label", t.term + "（習得度 " + rec.box + "/" + App.BALANCE.maxBox + "）");
          card.addEventListener("click", function () { openDetail(t); });
        } else {
          card.appendChild(el("span", "zc-term", "？？？"));
          card.appendChild(el("span", "zc-stars", "未出会い"));
          card.setAttribute("aria-label", "まだ出会っていない用語");
          card.addEventListener("click", function () { toast("業務でこの用語に出会うと解放されます"); });
        }
        li.appendChild(card);
        grid.appendChild(li);
      });
      section.appendChild(grid);
      wrap.appendChild(section);
    });
    if (!wrap.children.length) {
      wrap.appendChild(el("p", "zukan-empty", "該当する用語がありません（検索できるのは出会った用語だけです）"));
    }
  }

  $("openZukanBtn").addEventListener("click", function () {
    $("zukanSearch").value = "";
    renderZukan();
    show("zukan");
  });
  $("zukanSearch").addEventListener("input", renderZukan);

  // ===== 用語の詳細 =====
  var lastFocus = null;

  function openDetail(t) {
    var rec = App.srs.get(t.id);
    var cat = App.categoryById(t.category);
    $("detailCat").textContent = cat ? cat.icon + " " + cat.name : "";
    $("detailTerm").textContent = t.term;
    $("detailReading").textContent = t.reading || "";
    $("detailDesc").textContent = t.desc;
    $("detailAnalogy").textContent = t.analogy || "—";

    var stats = $("detailStats");
    stats.textContent = "";
    [
      ["習得度", stars(rec.box)],
      ["正解", rec.correct + "回"],
      ["不正解", rec.wrong + "回"],
      ["次の復習", rec.due === null ? "—" : rec.due <= App.srs.today() ? "今日" : formatDay(rec.due)]
    ].forEach(function (pair) {
      var d = el("div", "ds");
      d.appendChild(el("span", "ds-label", pair[0]));
      d.appendChild(el("span", "ds-value", pair[1]));
      stats.appendChild(d);
    });

    var scene = $("detailScene");
    scene.textContent = "";
    $("detailSceneTitle").textContent = "出会った場面：#" + t.scene.channel + "（" + t.scene.title + "）";
    var words = App.srs.keywordsOf(t);
    t.scene.lines.forEach(function (l) {
      scene.appendChild(App.chat.buildMessage(l.who, l.text, { words: words, mode: "hl" }, scene.lastElementChild));
    });
    $("detailRole").textContent = "この場面では、" + t.scene.role;

    lastFocus = document.activeElement;
    var sheet = $("detailSheet");
    sheet.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(function () {
      sheet.classList.add("is-open");
      sheet.querySelector("[data-close]").focus();
    });
  }

  function closeDetail() {
    var sheet = $("detailSheet");
    sheet.classList.remove("is-open");
    sheet.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  $("detailSheet").addEventListener("click", function (e) {
    if (e.target === e.currentTarget || e.target.closest("[data-close]")) closeDetail();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("detailSheet").hidden) closeDetail();
  });

  // ===== 実績 =====
  function renderAchv() {
    var player = App.game.player();
    var list = $("achvList");
    list.textContent = "";
    var got = 0;
    App.game.achievements.forEach(function (a) {
      var earned = player.achievements[a.id] !== undefined;
      if (earned) got += 1;
      var li = el("li", "achv" + (earned ? " is-earned" : ""));
      li.appendChild(el("span", "achv-icon", earned ? a.icon : "🔒"));
      var txt = el("span", "achv-text");
      txt.appendChild(el("strong", "achv-name", a.name));
      txt.appendChild(el("span", "achv-desc", a.desc));
      li.appendChild(txt);
      li.appendChild(el("span", "achv-date", earned ? formatDay(player.achievements[a.id]) : ""));
      list.appendChild(li);
    });
    $("achvSummary").textContent = "獲得 " + got + "/" + App.game.achievements.length;
  }

  $("openAchvBtn").addEventListener("click", function () {
    renderAchv();
    show("achv");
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

// 画面切り替え・ホーム・業務報告・用語図鑑・実績
(function (App) {
  "use strict";

  function $(id) { return document.getElementById(id); }

  var settings = App.storage.loadSettings();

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
    zukan: $("screenZukan"), achv: $("screenAchv"), settings: $("screenSettings")
  };

  function show(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.toggle("is-active", k === name);
    });
    App.fx.setScreen(name);
    window.scrollTo(0, 0);
  }

  function goHome() {
    App.fx.setGlow(0);
    renderHome();
    show("home");
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-back]")) goHome();
  });

  // ===== テーマ =====
  var THEME_COLOR = { light: "#4f46e5", dark: "#0f1117", deep: "#0d4f63" };

  function applyTheme() {
    var root = document.documentElement;
    if (settings.theme === "auto") {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = settings.theme;
    }
    // 深海テーマのときだけ背景の演出を動かす
    App.fx.setCreatures(settings.creatures);
    App.fx.setActive(settings.theme === "deep");
    App.fx.setGlow(0);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[effectiveTheme()]);
  }

  // 「端末に合わせる」を、実際に表示しているテーマに置き換える
  function effectiveTheme() {
    if (settings.theme !== "auto") return settings.theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(theme) {
    settings.theme = theme;
    applyTheme();
    $("creaturesRow").hidden = theme !== "deep";
    renderThemeGroup();
    App.storage.saveSettings(settings);
  }

  function renderThemeGroup() {
    Array.prototype.forEach.call($("themeGroup").children, function (b) {
      var on = b.dataset.themeOpt === settings.theme;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  $("themeBtn").addEventListener("click", function () {
    // ライト → ダーク → 深海 → ライト の順に切り替える
    var next = { light: "dark", dark: "deep", deep: "light" };
    var t = next[effectiveTheme()];
    setTheme(t);
    toast({ light: "ライトテーマ", dark: "ダークテーマ", deep: "深海テーマ 🌊" }[t] + "にしました");
  });

  $("themeGroup").addEventListener("click", function (e) {
    var b = e.target.closest("[data-theme-opt]");
    if (b) setTheme(b.dataset.themeOpt);
  });

  // ===== 会話の速さ（ホームと設定画面の両方にある） =====
  function renderSpeed() {
    Array.prototype.forEach.call(document.querySelectorAll(".speed-group [data-speed]"), function (b) {
      var on = b.dataset.speed === settings.speed;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".speed-group"), function (group) {
    group.addEventListener("click", function (e) {
      var b = e.target.closest("[data-speed]");
      if (!b) return;
      settings.speed = b.dataset.speed;
      renderSpeed();
      App.storage.saveSettings(settings);
    });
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
    $("playerName").textContent = player.name + " さん";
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
  function isVisible(t) {
    var rec = App.srs.get(t.id);
    return rec.seen || rec.manualKnown || !!t.custom;
  }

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
          return isVisible(t) &&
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
        var visible = isVisible(t);
        var mastered = App.srs.isMastered(t.id);
        var card = el("button", "zukan-card" + (visible ? "" : " is-locked") + (mastered ? " is-mastered" : ""));
        card.type = "button";
        if (visible) {
          card.appendChild(el("span", "zc-term", t.term));
          card.appendChild(el("span", "zc-stars", rec.manualKnown ? "✓ 覚えた" : stars(rec.box)));
          if (t.custom) card.appendChild(el("span", "zc-badge", "自作"));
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

  // ===== オーバーレイ（詳細シート・フォーム）の開閉 =====
  var focusStack = [];

  function openOverlay(node, focusTarget) {
    focusStack.push(document.activeElement);
    node.hidden = false;
    document.body.classList.add("no-scroll");
    // フォーカスはすぐに移す（遅らせると、入力し始めた欄からフォーカスを奪うことがある）
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    requestAnimationFrame(function () {
      node.classList.add("is-open");
    });
  }

  function closeOverlay(node) {
    if (node.hidden) return;
    node.classList.remove("is-open");
    node.hidden = true;
    if ($("detailSheet").hidden && $("formModal").hidden) {
      document.body.classList.remove("no-scroll");
    }
    var f = focusStack.pop();
    if (f && document.contains(f)) f.focus();
  }

  ["detailSheet", "formModal"].forEach(function (id) {
    var node = $(id);
    node.addEventListener("click", function (e) {
      if (e.target === node || e.target.closest("[data-close]")) closeOverlay(node);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!$("formModal").hidden) closeOverlay($("formModal"));
    else if (!$("detailSheet").hidden) closeOverlay($("detailSheet"));
  });

  // ===== 用語の詳細 =====
  var detailId = null;

  function openDetail(t) {
    detailId = t.id;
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
      ["習得度", rec.manualKnown ? "✓ 覚えた" : stars(rec.box)],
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
    $("detailSceneTitle").textContent = "会話の場面：#" + t.scene.channel + "（" + t.scene.title + "）";
    var words = App.srs.keywordsOf(t);
    t.scene.lines.forEach(function (l) {
      scene.appendChild(App.chat.buildMessage(l.who, l.text, { words: words, mode: "hl" }, scene.lastElementChild));
    });
    $("detailRole").textContent = "この場面では、" + t.scene.role;

    var knownBtn = $("detailKnownBtn");
    knownBtn.textContent = rec.manualKnown ? "✓ 覚えた（出題しない）" : "覚えたことにする";
    knownBtn.classList.toggle("is-on", rec.manualKnown);
    knownBtn.setAttribute("aria-pressed", rec.manualKnown ? "true" : "false");

    if ($("detailSheet").hidden) openOverlay($("detailSheet"), $("detailSheet").querySelector("[data-close]"));
  }

  $("detailKnownBtn").addEventListener("click", function () {
    var t = App.termStore.findById(detailId);
    if (!t) return;
    var on = !App.srs.get(t.id).manualKnown;
    App.srs.setManualKnown(t.id, on);
    toast(on ? "「" + t.term + "」を覚えた用語にしました（出題しません）" : "「" + t.term + "」をまた出題するようにしました");
    openDetail(t);
    renderZukan();
  });

  $("detailEditBtn").addEventListener("click", function () {
    var t = App.termStore.findById(detailId);
    if (t) openForm(t);
  });

  $("detailDeleteBtn").addEventListener("click", function () {
    var t = App.termStore.findById(detailId);
    if (!t) return;
    if (App.terms().length <= 4) {
      toast("4択を作るため、用語は4つ以上必要です");
      return;
    }
    if (!confirm("「" + t.term + "」を削除しますか？\nこの用語の学習記録も消えます。")) return;
    App.termStore.remove(t.id);
    App.srs.removeRecord(t.id);
    closeOverlay($("detailSheet"));
    renderZukan();
    toast("「" + t.term + "」を削除しました");
  });

  // ===== 用語の追加・編集フォーム =====
  var editingId = null;

  function buildCategoryOptions() {
    var select = $("formCategory");
    select.textContent = "";
    App.CATEGORIES.forEach(function (c) {
      var o = el("option", "", c.icon + " " + c.name);
      o.value = c.id;
      select.appendChild(o);
    });
  }

  function buildLineRows(lines) {
    var wrap = $("formLines");
    wrap.textContent = "";
    for (var i = 0; i < App.termStore.MAX_LINES; i++) {
      var line = lines[i] || { who: i % 2 === 0 ? "takahashi" : "sato", text: "" };
      var row = el("div", "line-row");
      var who = el("select", "input line-who");
      who.setAttribute("aria-label", (i + 1) + "行目の話す人");
      App.termStore.SPEAKERS.forEach(function (id) {
        var ch = App.CHARACTERS[id];
        var o = el("option", "", ch.icon + " " + ch.name);
        o.value = id;
        who.appendChild(o);
      });
      who.value = line.who;
      var text = el("input", "input line-text");
      text.type = "text";
      text.maxLength = 120;
      text.placeholder = (i + 1) + "行目のセリフ";
      text.setAttribute("aria-label", (i + 1) + "行目のセリフ");
      text.value = line.text;
      row.appendChild(who);
      row.appendChild(text);
      wrap.appendChild(row);
    }
  }

  function openForm(t) {
    editingId = t ? t.id : null;
    var f = $("termForm").elements;
    $("formTitle").textContent = t ? "用語を編集" : "用語を追加";
    $("formError").textContent = "";
    buildCategoryOptions();
    f.term.value = t ? t.term : "";
    f.reading.value = t ? t.reading || "" : "";
    f.category.value = t ? t.category : App.CATEGORIES[0].id;
    f.desc.value = t ? t.desc : "";
    f.analogy.value = t ? t.analogy || "" : "";
    // 自動で作った会話は、編集時には空欄として見せる
    var auto = t && t.scene.title === "自分で登録した用語";
    buildLineRows(t && !auto ? t.scene.lines : []);
    f.role.value = t && !auto ? t.scene.role || "" : "";
    openOverlay($("formModal"), f.term);
  }

  $("addTermBtn").addEventListener("click", function () { openForm(null); });

  $("termForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = $("termForm").elements;
    var rows = $("formLines").querySelectorAll(".line-row");
    var input = {
      term: f.term.value,
      reading: f.reading.value,
      category: f.category.value,
      desc: f.desc.value,
      analogy: f.analogy.value,
      role: f.role.value,
      lines: Array.prototype.map.call(rows, function (r) {
        return { who: r.querySelector(".line-who").value, text: r.querySelector(".line-text").value };
      })
    };
    var existing = editingId ? App.termStore.findById(editingId) : null;
    var res = App.termStore.build(input, existing);
    if (res.error) {
      $("formError").textContent = res.error;
      var target = res.field === "lines" ? rows[0].querySelector(".line-text") : f[res.field];
      if (target) target.focus();
      return;
    }
    if (existing) {
      App.termStore.update(res.term);
      toast("「" + res.term.term + "」を更新しました");
    } else {
      App.termStore.add(res.term);
      toast("「" + res.term.term + "」を追加しました。次の業務で出題されます");
    }
    closeOverlay($("formModal"));
    renderZukan();
    if (!$("detailSheet").hidden) openDetail(res.term);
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

  // ===== 設定 =====
  function openSettings() {
    $("nameInput").value = App.game.player().name;
    $("creaturesToggle").checked = settings.creatures;
    $("creaturesRow").hidden = settings.theme !== "deep";
    renderThemeGroup();
    renderSpeed();
    show("settings");
  }

  $("openSettingsBtn").addEventListener("click", openSettings);

  $("creaturesToggle").addEventListener("change", function () {
    settings.creatures = $("creaturesToggle").checked;
    App.fx.setCreatures(settings.creatures);
    App.storage.saveSettings(settings);
  });

  $("nameInput").addEventListener("change", function () {
    var name = $("nameInput").value.trim().slice(0, 20) || "新人";
    $("nameInput").value = name;
    App.game.setName(name);
    toast("名前を「" + name + "」にしました");
  });

  $("exportBtn").addEventListener("click", function () {
    var data = App.storage.exportAll();
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var d = new Date();
    var name = "it-survival-backup-" + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + ".json";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
    toast("バックアップを書き出しました");
  });

  $("importBtn").addEventListener("click", function () {
    $("importFile").value = "";
    $("importFile").click();
  });

  // 読み込むファイルの形を確認する（不正なものは反映しない）
  function validateBackup(obj) {
    if (!obj || obj.app !== "itSurvival" || !obj.data || typeof obj.data !== "object") return "このアプリのバックアップファイルではありません。";
    var d = obj.data;
    var isObj = function (v) { return v === null || v === undefined || (typeof v === "object" && !Array.isArray(v)); };
    if (!isObj(d.player) || !isObj(d.progress) || !isObj(d.settings)) return "ファイルの中身が壊れています。";
    if (d.terms !== null && d.terms !== undefined && !App.termStore.isValidList(d.terms)) return "用語データが壊れています。";
    return null;
  }

  $("importFile").addEventListener("change", function () {
    var file = $("importFile").files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var obj;
      try {
        obj = JSON.parse(reader.result);
      } catch (e) {
        alert("読み込めませんでした：JSON 形式のファイルではありません。");
        return;
      }
      var err = validateBackup(obj);
      if (err) {
        alert("読み込めませんでした：" + err);
        return;
      }
      if (!confirm("バックアップ（" + String(obj.exportedAt || "日時不明").slice(0, 10) + "）を読み込みますか？\n今の学習記録と用語は上書きされます。")) return;
      if (App.storage.importAll(obj.data)) {
        location.reload();
      } else {
        alert("保存できませんでした。ブラウザの設定を確認してください。");
      }
    };
    reader.readAsText(file);
  });

  $("resetProgressBtn").addEventListener("click", function () {
    if (!confirm("学習記録をリセットしますか？\nXP・肩書き・実績・連続出社・すべての用語の習得状況が消えます。")) return;
    App.srs.reset();
    App.game.reset();
    toast("学習記録をリセットしました");
  });

  $("resetTermsBtn").addEventListener("click", function () {
    if (!confirm("用語を初期状態（60語）に戻しますか？\n自分で追加・編集した用語は消えます。")) return;
    var defaults = {};
    App.DEFAULT_TERMS.forEach(function (t) { defaults[t.id] = true; });
    App.terms().forEach(function (t) {
      if (!defaults[t.id]) App.srs.removeRecord(t.id);
    });
    App.termStore.resetToDefault();
    toast("用語を初期状態に戻しました");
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
  renderThemeGroup();
  renderHome();
})(window.App);

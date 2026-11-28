// 業務（クイズ）画面：会話の演出、4択、解説、再出題
(function (App) {
  "use strict";

  var XP = App.BALANCE.xp;
  var MAX_RETRY = App.BALANCE.maxRetry; // 間違えた問題を同じ業務の中で出し直す回数
  var SPEED = { slow: 1.6, normal: 1, instant: 0 };

  var el = {};
  var state = null;

  function $(id) { return document.getElementById(id); }

  function init() {
    ["messages", "choices", "nextBtn", "skipBtn", "channelName", "channelSub",
      "qCount", "qProgress", "comboBadge", "xpPop", "quitBtn"].forEach(function (id) {
      el[id] = $(id);
    });
    el.nextBtn.addEventListener("click", nextQuestion);
    el.skipBtn.addEventListener("click", skipTyping);
    el.messages.addEventListener("click", skipTyping);
  }

  // ===== ユーティリティ =====
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // 選択肢には説明の最初の1文を使う（長すぎると選びにくいため）
  var shortDesc = App.srs.shortDesc;

  function wait(ms) {
    return new Promise(function (resolve) {
      if (ms <= 0 || state.skipping) return resolve();
      var t = setTimeout(resolve, ms);
      state.timers.push({ t: t, resolve: resolve });
    });
  }

  function skipTyping() {
    if (!state || !state.typing) return;
    state.skipping = true;
    state.timers.forEach(function (x) { clearTimeout(x.t); x.resolve(); });
    state.timers = [];
  }

  // ===== メッセージの描画 =====
  function scrollToBottom() {
    el.messages.scrollTop = el.messages.scrollHeight;
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // テキスト中の用語（複数可）をハイライト、または「？？？」に伏せる。すべて textContent で組み立てる
  function appendRich(parent, text, words, mode) {
    words = (words || []).filter(Boolean);
    if (!words.length) {
      parent.appendChild(document.createTextNode(text));
      return;
    }
    // 長い語から先に照合する（例：HTTPS を HTTP より先に）
    var sorted = words.slice().sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp("(" + sorted.map(escapeRegExp).join("|") + ")", "g");
    text.split(re).forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 0) {
        parent.appendChild(document.createTextNode(part));
        return;
      }
      var mark = document.createElement("mark");
      if (mode === "blank") {
        mark.className = "term-blank";
        mark.textContent = "？？？";
      } else {
        mark.className = "term-hl";
        mark.textContent = part;
      }
      parent.appendChild(mark);
    });
  }

  // チャットの1発言を作る（図鑑の会話の再表示でも使う）
  function buildMessage(who, text, opts, prev) {
    opts = opts || {};
    var ch = App.CHARACTERS[who] || App.CHARACTERS.sato;
    var row = document.createElement("div");
    row.className = "msg" + (who === "me" ? " msg-me" : "") + (opts.kind ? " msg-" + opts.kind : "");
    // 同じ人の連続した発言は、名前とアイコンを省略する（Slack風）
    if (prev && prev.classList.contains("msg") && prev.dataset.who === who) {
      row.className += " msg-cont";
    }
    row.dataset.who = who;

    var avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = ch.icon;
    avatar.setAttribute("aria-hidden", "true");

    var body = document.createElement("div");
    body.className = "msg-body";
    var name = document.createElement("p");
    name.className = "msg-name";
    name.style.color = ch.color;
    name.textContent = who === "me" ? "あなた（心の声）" : ch.name;
    var bubble = document.createElement("p");
    bubble.className = "msg-text";
    appendRich(bubble, text, opts.words, opts.mode);

    body.appendChild(name);
    body.appendChild(bubble);
    row.appendChild(avatar);
    row.appendChild(body);
    return row;
  }

  function addMessage(who, text, opts) {
    var row = buildMessage(who, text, opts, el.messages.lastElementChild);
    el.messages.appendChild(row);
    scrollToBottom();
    return row;
  }

  function addDivider(text) {
    var d = document.createElement("p");
    d.className = "divider";
    d.textContent = text;
    el.messages.appendChild(d);
  }

  function showTyping(who) {
    var ch = App.CHARACTERS[who] || App.CHARACTERS.sato;
    var row = document.createElement("div");
    row.className = "msg msg-typing";
    var avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = ch.icon;
    var dots = document.createElement("span");
    dots.className = "typing";
    dots.setAttribute("aria-label", ch.name + "が入力中");
    dots.innerHTML = "<i></i><i></i><i></i>";
    row.appendChild(avatar);
    row.appendChild(dots);
    el.messages.appendChild(row);
    scrollToBottom();
    return row;
  }

  // 「入力中…」を挟んでメッセージを1つずつ流す
  function say(who, text, opts) {
    var factor = SPEED[state.speed];
    var delay = factor === 0 ? 0 : Math.min(400 + text.length * 22, 1800) * factor;
    if (delay <= 0 || state.skipping) {
      addMessage(who, text, opts);
      return Promise.resolve();
    }
    var typing = showTyping(who);
    return wait(delay).then(function () {
      typing.remove();
      addMessage(who, text, opts);
      return wait(180 * factor);
    });
  }

  function sayAll(list) {
    return list.reduce(function (p, m) {
      return p.then(function () { return say(m.who, m.text, m.opts); });
    }, Promise.resolve());
  }

  // ===== 出題 =====
  function buildChoices(q) {
    var all = App.terms();
    var same = shuffle(all.filter(function (t) { return t.id !== q.term.id && t.category === q.term.category; }));
    var other = shuffle(all.filter(function (t) { return t.id !== q.term.id && t.category !== q.term.category; }));
    // 紛らわしくするため同じカテゴリから優先して選び、足りない分は他カテゴリで補う
    var distractors = same.concat(other).slice(0, 3);
    return shuffle([q.term].concat(distractors));
  }

  function renderHeader(q) {
    var cat = App.categoryById(q.term.category);
    var scene = q.term.scene;
    el.channelName.textContent = scene.channel || (cat && cat.channel) || "general";
    el.channelSub.textContent = (scene.title || "") + (cat ? "・" + cat.name : "");
    el.qCount.textContent = (state.answered + 1) + " / " + state.total;
    el.qProgress.style.width = (state.answered / state.total * 100) + "%";
    renderCombo();
  }

  function renderCombo() {
    if (state.combo >= 2) {
      el.comboBadge.hidden = false;
      el.comboBadge.textContent = "🔥 " + state.combo + "コンボ";
    } else {
      el.comboBadge.hidden = true;
    }
  }

  function showQuestion() {
    var q = state.queue[0];
    var scene = q.term.scene;
    state.skipping = false;
    state.typing = true;
    el.messages.textContent = "";
    el.choices.textContent = "";
    el.nextBtn.hidden = true;
    el.skipBtn.hidden = SPEED[state.speed] === 0;
    renderHeader(q);

    addDivider(scene.title + (q.retry ? "（もう一度）" : ""));
    var mode = q.type === "reverse" ? "blank" : "hl";
    var words = App.srs.keywordsOf(q.term);
    var lines = scene.lines.map(function (l) {
      return { who: l.who, text: l.text, opts: { words: words, mode: mode } };
    });
    lines.push(q.type === "reverse"
      ? { who: "me", text: "「" + shortDesc(q.term.desc) + "」……これ、なんて言うんだっけ？", opts: { kind: "think" } }
      : { who: "me", text: "……" + q.term.term + " って何だっけ？", opts: { words: [q.term.term], mode: "hl", kind: "think" } });

    sayAll(lines).then(function () {
      state.typing = false;
      state.skipping = false;
      el.skipBtn.hidden = true;
      renderChoices(q);
    });
  }

  function renderChoices(q) {
    var options = buildChoices(q);
    var labels = ["A", "B", "C", "D"];
    el.choices.textContent = "";
    options.forEach(function (t, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.id = t.id;
      var label = document.createElement("span");
      label.className = "choice-label";
      label.textContent = labels[i];
      var text = document.createElement("span");
      text.className = "choice-text";
      text.textContent = q.type === "reverse" ? t.term : shortDesc(t.desc);
      btn.appendChild(label);
      btn.appendChild(text);
      btn.addEventListener("click", function () { answer(q, t, btn); });
      el.choices.appendChild(btn);
    });
    el.choices.classList.add("is-in");
    scrollToBottom();
  }

  function answer(q, chosen, btn) {
    if (state.locked) return;
    state.locked = true;
    var correct = chosen.id === q.term.id;

    Array.prototype.forEach.call(el.choices.children, function (b) {
      b.disabled = true;
    });
    btn.classList.add(correct ? "is-correct" : "is-wrong");
    if (!correct) {
      // 正解の選択肢を示す
      Array.prototype.forEach.call(el.choices.children, function (b) {
        if (b.dataset.id === q.term.id) b.classList.add("is-answer");
      });
    }

    state.answered += 1;
    if (state.onAnswer) state.onAnswer(q.term, correct, !q.retry, q.type);
    state.typing = true;
    state.skipping = false;
    el.skipBtn.hidden = SPEED[state.speed] === 0;

    var msgs;
    if (correct) {
      state.correct += 1;
      if (q.type === "reverse") state.reverseCorrect += 1;
      state.combo += 1;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      var gain = XP[q.type] + (state.combo % XP.comboEvery === 0 ? XP.comboBonus : 0);
      state.xp += gain;
      popXp("+" + gain + " XP");

      var reaction = q.term.scene.reaction && !q.retry
        ? q.term.scene.reaction
        : { who: "sato", text: comboReaction(state.combo) };
      msgs = [{ who: reaction.who, text: reaction.text }];
      if (state.combo >= 3) msgs.push({ who: "sato", text: comboReaction(state.combo) });
    } else {
      state.combo = 0;
      if (q.retryCount < MAX_RETRY) {
        state.queue.push({ term: q.term, type: "meaning", retry: true, retryCount: q.retryCount + 1 });
        state.total += 1;
      }
      msgs = [
        { who: "sato", text: pick(App.MISS_LEADS) },
        { who: "sato", text: q.term.term + " は、" + q.term.desc, opts: { words: [q.term.term], mode: "hl", kind: "explain" } }
      ];
      if (q.term.analogy) msgs.push({ who: "sato", text: "たとえるなら、" + q.term.analogy, opts: { kind: "explain" } });
      if (q.term.scene.role) msgs.push({ who: "sato", text: "この場面では、" + q.term.scene.role, opts: { kind: "explain" } });
      msgs.push({ who: "sato", text: "あとでもう一回出すから、覚えておいてね！" });
    }
    renderCombo();

    // 選んだ結果を一瞬見せてから、選択肢を閉じて「自分の回答」としてチャットに残す
    var chosenText = q.type === "reverse" ? chosen.term : shortDesc(chosen.desc);
    var answerText = q.type === "reverse" ? q.term.term : shortDesc(q.term.desc);
    wait(SPEED[state.speed] === 0 ? 450 : 650).then(function () {
      el.choices.textContent = "";
      el.choices.classList.remove("is-in");
      var answerRow = addMessage("me", (correct ? "✅ " : "❌ ") + chosenText, { kind: correct ? "ok" : "ng" });
      if (App.fx) {
        App.fx.setGlow(App.fx.comboToGlow(state.combo));
        if (correct) {
          var rect = answerRow.querySelector(".msg-text").getBoundingClientRect();
          App.fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, state.combo);
        }
      }
      if (!correct) {
        addMessage("me", "正解は… " + answerText, { kind: "answer" });
      }
      return sayAll(msgs);
    }).then(function () {
      state.typing = false;
      state.skipping = false;
      el.skipBtn.hidden = true;
      el.nextBtn.hidden = false;
      el.nextBtn.textContent = state.queue.length > 1 ? "次へ" : "業務を終える";
      el.nextBtn.focus({ preventScroll: true });
      scrollToBottom();
    });
  }

  function comboReaction(combo) {
    for (var i = 0; i < App.COMBO_REACTIONS.length; i++) {
      if (combo >= App.COMBO_REACTIONS[i].min) return pick(App.COMBO_REACTIONS[i].texts);
    }
    return "正解！";
  }

  function popXp(text) {
    el.xpPop.textContent = text;
    el.xpPop.classList.remove("is-show");
    void el.xpPop.offsetWidth;
    el.xpPop.classList.add("is-show");
  }

  function nextQuestion() {
    if (!state || state.typing) return;
    state.queue.shift();
    state.locked = false;
    el.choices.classList.remove("is-in");
    if (state.queue.length === 0) {
      finish();
    } else {
      showQuestion();
    }
  }

  function finish() {
    el.qProgress.style.width = "100%";
    // 業務完了のボーナスXPは App.game.finishSession で加算する
    var result = {
      answered: state.answered,
      correct: state.correct,
      reverseCorrect: state.reverseCorrect,
      xp: state.xp,
      maxCombo: state.maxCombo
    };
    var cb = state.onFinish;
    state = null;
    cb(result);
  }

  function stop() {
    if (App.fx) App.fx.setGlow(0);
    if (state) {
      state.timers.forEach(function (x) { clearTimeout(x.t); });
    }
    state = null;
  }

  // questions: [{ term, type: "meaning" | "reverse" }]
  function start(questions, options) {
    stop();
    state = {
      queue: questions.map(function (q) {
        return { term: q.term, type: q.type, retry: false, retryCount: 0 };
      }),
      total: questions.length,
      answered: 0,
      correct: 0,
      reverseCorrect: 0,
      combo: 0,
      maxCombo: 0,
      xp: 0,
      speed: options.speed || "normal",
      onFinish: options.onFinish,
      onAnswer: options.onAnswer,
      timers: [],
      typing: false,
      skipping: false,
      locked: false
    };
    if (App.fx) App.fx.setGlow(0);
    showQuestion();
  }

  // キーボード操作（PC）：1〜4 / A〜D で回答、Enter で次へ
  document.addEventListener("keydown", function (e) {
    if (!state || e.altKey || e.ctrlKey || e.metaKey) return;
    var key = e.key.toLowerCase();
    var map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    if (key in map && !state.locked && el.choices.children[map[key]]) {
      el.choices.children[map[key]].click();
    } else if ((key === "enter" || key === " ") && state.typing) {
      e.preventDefault();
      skipTyping();
    }
  });

  App.quiz = { init: init, start: start, stop: stop };
  App.chat = { buildMessage: buildMessage, appendRich: appendRich };
})(window.App);

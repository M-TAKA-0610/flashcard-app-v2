// 用語の管理（初期データ＋自分で追加・編集した用語）
// 一度でも追加・編集・削除すると、一覧全体を localStorage に保存する（v1 と同じ方式）
(function (App) {
  "use strict";

  var MAX_LINES = 4;
  var SPEAKERS = ["sato", "takahashi", "suzuki", "yamamoto", "ito", "nakamura"];

  function isStr(v) {
    return typeof v === "string";
  }

  // 用語1件の形をチェックする（読み込み時・バックアップの読み込み時に使う）
  function isValidTerm(t) {
    if (!t || typeof t !== "object") return false;
    if (!isStr(t.id) || !t.id || !isStr(t.term) || !t.term.trim() || !isStr(t.desc) || !t.desc.trim()) return false;
    if (!App.categoryById(t.category)) return false;
    if (t.keywords !== undefined && !(Array.isArray(t.keywords) && t.keywords.every(isStr))) return false;
    var s = t.scene;
    if (!s || typeof s !== "object" || !Array.isArray(s.lines) || !s.lines.length) return false;
    return s.lines.every(function (l) {
      return l && isStr(l.text) && isStr(l.who) && !!App.CHARACTERS[l.who];
    });
  }

  function isValidList(list) {
    if (!Array.isArray(list) || !list.length) return false;
    var ids = {};
    return list.every(function (t) {
      if (!isValidTerm(t) || ids[t.id]) return false;
      ids[t.id] = true;
      return true;
    });
  }

  var stored = App.storage.loadTerms();
  var terms = isValidList(stored) ? stored : null; // null = 初期データのまま

  function list() {
    return terms || App.DEFAULT_TERMS;
  }

  function save() {
    App.storage.saveTerms(terms);
  }

  // 初期データを編集するときは、まず複製してから書き換える
  function editable() {
    if (!terms) terms = JSON.parse(JSON.stringify(App.DEFAULT_TERMS));
    return terms;
  }

  function findById(id) {
    var all = list();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function findByName(name, exceptId) {
    var key = name.trim().toLowerCase();
    return list().filter(function (t) {
      return t.id !== exceptId && t.term.trim().toLowerCase() === key;
    })[0] || null;
  }

  // 会話シーンが入力されなかったときの、汎用の会話
  function autoScene(term, category) {
    var cat = App.categoryById(category);
    return {
      channel: cat ? cat.channel : "general",
      title: "自分で登録した用語",
      lines: [
        { who: "takahashi", text: "次の打ち合わせで、" + term + " の話が出そうです。" },
        { who: "sato", text: term + " について、事前に調べておいてもらえる？" }
      ],
      role: "打ち合わせの前に、" + term + " について確認しておこう、という話をしていたんだ。",
      reaction: { who: "sato", text: "正解！ 自分で登録した用語、しっかり覚えてるね" }
    };
  }

  // フォームの入力値 → 用語データ。エラーがあれば { error } を返す
  // input: { term, reading, category, desc, analogy, role, lines: [{ who, text }] }
  function build(input, existing) {
    var term = (input.term || "").trim();
    var desc = (input.desc || "").trim();
    var category = input.category;
    if (!term) return { error: "用語を入力してください。", field: "term" };
    if (!desc) return { error: "説明を入力してください。", field: "desc" };
    if (!App.categoryById(category)) return { error: "部署を選んでください。", field: "category" };
    if (findByName(term, existing && existing.id)) {
      return { error: "「" + term + "」はすでに登録されています。", field: "term" };
    }

    var lines = (input.lines || []).map(function (l) {
      return { who: SPEAKERS.indexOf(l.who) !== -1 ? l.who : "sato", text: (l.text || "").trim() };
    }).filter(function (l) { return l.text; }).slice(0, MAX_LINES);

    // 編集で用語名を変えた場合、元のキーワード（例：ビット・バイト）は使えないので外す
    var keywords = existing && existing.keywords && existing.term === term ? existing.keywords : null;
    var words = keywords || [term];

    var scene;
    if (lines.length) {
      var hasTerm = lines.some(function (l) {
        return words.some(function (w) { return l.text.indexOf(w) !== -1; });
      });
      if (!hasTerm) {
        return { error: "会話のどこかに「" + term + "」を入れてください（ハイライトや逆引き問題に使います）。", field: "lines" };
      }
      var cat = App.categoryById(category);
      var base = existing && existing.scene ? existing.scene : {};
      scene = {
        channel: base.channel && existing.category === category ? base.channel : cat.channel,
        title: base.title || "自分で書いた場面",
        lines: lines,
        role: (input.role || "").trim() || term + " について話していたんだ。",
        reaction: base.reaction || { who: "sato", text: "正解！ よく覚えてるね" }
      };
    } else {
      scene = autoScene(term, category);
      if ((input.role || "").trim()) scene.role = input.role.trim();
    }

    var t = {
      id: existing ? existing.id : "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      category: category,
      term: term,
      reading: (input.reading || "").trim(),
      desc: desc,
      analogy: (input.analogy || "").trim(),
      scene: scene
    };
    if (keywords) t.keywords = keywords;
    if (!existing || existing.custom) t.custom = true;
    return { term: t };
  }

  function add(t) {
    editable().push(t);
    save();
  }

  function update(t) {
    var all = editable();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === t.id) { all[i] = t; break; }
    }
    save();
  }

  function remove(id) {
    terms = editable().filter(function (t) { return t.id !== id; });
    save();
  }

  function resetToDefault() {
    terms = null;
    App.storage.saveTerms(null);
  }

  App.termStore = {
    MAX_LINES: MAX_LINES,
    SPEAKERS: SPEAKERS,
    list: list,
    findById: findById,
    build: build,
    add: add,
    update: update,
    remove: remove,
    resetToDefault: resetToDefault,
    isCustomized: function () { return terms !== null; },
    isValidList: isValidList
  };

  App.terms = list;
})(window.App);

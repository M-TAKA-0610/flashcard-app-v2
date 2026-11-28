// 間隔反復（出題する問題の選び方と、習得段階の更新）
(function (App) {
  "use strict";

  var B = App.BALANCE;
  var progress = App.storage.loadProgress();

  // ===== 日付（日単位の通し番号で扱う） =====
  function today() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  function dayToDate(day) {
    return new Date(day * 86400000);
  }

  // ===== 記録 =====
  function get(id) {
    var r = progress[id];
    return {
      box: r && typeof r.box === "number" ? r.box : 0,
      due: r && typeof r.due === "number" ? r.due : null,
      correct: r && r.correct || 0,
      wrong: r && r.wrong || 0,
      seen: !!(r && r.seen)
    };
  }

  function isMastered(id) {
    return get(id).box >= B.masteredBox;
  }

  // その業務で最初に答えたときだけ呼ぶ
  function record(term, correct) {
    var r = get(term.id);
    r.seen = true;
    if (correct) {
      r.box = Math.min(B.maxBox, r.box + 1);
      r.correct += 1;
      r.due = today() + B.intervals[r.box];
    } else {
      r.box = 0;
      r.wrong += 1;
      r.due = today();
    }
    progress[term.id] = r;
    App.storage.saveProgress(progress);
    return r;
  }

  function reset() {
    progress = {};
    App.storage.saveProgress(progress);
  }

  // ===== 出題 =====
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function shortDesc(desc) {
    var i = desc.indexOf("。");
    return i === -1 ? desc : desc.slice(0, i + 1);
  }

  function keywordsOf(term) {
    return term.keywords && term.keywords.length ? term.keywords : [term.term];
  }

  // 説明文の中に用語そのものが入っていると、逆引きで答えが分かってしまうので出さない
  function canReverse(term) {
    var d = shortDesc(term.desc);
    return keywordsOf(term).every(function (k) { return d.indexOf(k) === -1; });
  }

  function pool(categoryId) {
    return App.terms().filter(function (t) {
      return t.scene && (!categoryId || t.category === categoryId);
    });
  }

  function dueList(categoryId) {
    var now = today();
    return pool(categoryId).filter(function (t) {
      var r = get(t.id);
      return r.seen && r.due !== null && r.due <= now;
    }).sort(function (a, b) {
      var ra = get(a.id), rb = get(b.id);
      return ra.due - rb.due || ra.box - rb.box;
    });
  }

  // 新しい用語は、部署を順番に回りながら選ぶ（毎日いろいろな場面に出会えるように）
  function newList(categoryId) {
    var fresh = pool(categoryId).filter(function (t) { return !get(t.id).seen; });
    var byCat = {};
    var order = [];
    fresh.forEach(function (t) {
      if (!byCat[t.category]) { byCat[t.category] = []; order.push(t.category); }
      byCat[t.category].push(t);
    });
    var result = [];
    while (result.length < fresh.length) {
      order.forEach(function (c) {
        if (byCat[c].length) result.push(byCat[c].shift());
      });
    }
    return result;
  }

  // ホームに表示する件数
  function preview(categoryId) {
    var review = Math.min(dueList(categoryId).length, B.maxReview);
    var fresh = Math.min(newList(categoryId).length, B.maxNew);
    return {
      review: review,
      fresh: fresh,
      practice: review + fresh === 0 ? Math.min(B.practiceCount, pool(categoryId).length) : 0
    };
  }

  function questionType(term) {
    var r = get(term.id);
    if (r.box >= B.reverseMinBox && canReverse(term) && Math.random() < B.reverseRate) return "reverse";
    return "meaning";
  }

  // 1回の業務の問題を作る
  function buildSession(categoryId) {
    var review = dueList(categoryId).slice(0, B.maxReview);
    var fresh = newList(categoryId).slice(0, B.maxNew);
    var list = review.concat(fresh);
    var mode = "normal";

    if (!list.length) {
      // 出す問題がない日は、習得度の低い用語から自主練
      mode = "practice";
      list = shuffle(pool(categoryId)).sort(function (a, b) {
        return get(a.id).box - get(b.id).box;
      }).slice(0, B.practiceCount);
    }

    return {
      mode: mode,
      counts: { review: review.length, fresh: fresh.length },
      questions: shuffle(list).map(function (t) {
        return { term: t, type: questionType(t) };
      })
    };
  }

  // 部署ごとの集計
  function categoryStats(categoryId) {
    var list = pool(categoryId);
    return {
      total: list.length,
      seen: list.filter(function (t) { return get(t.id).seen; }).length,
      mastered: list.filter(function (t) { return isMastered(t.id); }).length
    };
  }

  App.srs = {
    today: today,
    dayToDate: dayToDate,
    get: get,
    isMastered: isMastered,
    record: record,
    reset: reset,
    preview: preview,
    buildSession: buildSession,
    categoryStats: categoryStats,
    canReverse: canReverse,
    keywordsOf: keywordsOf,
    shortDesc: shortDesc
  };
})(window.App);

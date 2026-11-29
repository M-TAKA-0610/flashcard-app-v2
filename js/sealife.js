// 深海テーマの生き物（クジラ・マンタ・小魚の群れ・ハダカイワシ風・アンコウ風・昆布）
// 画像は使わず、Canvas 2D のパスでシルエットを描く。学習の邪魔をしないよう、薄く・ゆっくり動かす。
(function (App) {
  "use strict";

  var W = 0, H = 0, S = 1;     // 画面サイズと、生き物の大きさの倍率
  var mobile = false;
  var whales = [], mantas = [], schools = [], lanterns = [], anglers = [], kelps = [];
  var next = { whale: 0, manta: 0, school: 0, lantern: 0 };

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ===== 準備 =====
  function resize(w, h, t) {
    W = w; H = h;
    mobile = W < 500;
    S = Math.max(0.55, Math.min(1.2, W / 900));
    makeKelp();
    if (!anglers.length) spawnAngler();
    // 最初は少し待ってから登場させる
    next.manta = t + 3000;
    next.whale = t + 9000;
    next.school = t + 6000;
    next.lantern = t + 12000;
  }

  function makeKelp() {
    kelps = [];
    var n = mobile ? 4 : 7;
    for (var i = 0; i < n; i++) {
      // 画面の左右に寄せて、中央の文字にかからないようにする
      var left = i % 2 === 0;
      var x = left ? rand(0, W * 0.16) : rand(W * 0.84, W);
      var segs = Math.round(rand(9, 13));
      kelps.push({
        x: x,
        height: H * rand(0.22, 0.42),
        segs: segs,
        phase: rand(0, 6.28),
        amp: rand(0.05, 0.09),
        hue: pick(["38,110,74", "46,128,82", "30,96,78"]),
        sparkles: [Math.floor(rand(4, segs)), Math.floor(rand(4, segs))]
      });
    }
  }

  function spawnWhale(t) {
    var dir = Math.random() < 0.5 ? 1 : -1;
    var len = 380 * S;
    whales.push({
      dir: dir,
      x: dir > 0 ? -len : W + len,
      y: H * rand(0.12, 0.26),
      vx: dir * (W + len * 2) / rand(38, 48),
      len: len,
      born: t
    });
  }

  function spawnManta(t) {
    var dir = Math.random() < 0.5 ? 1 : -1;
    var span = 150 * S * rand(0.85, 1.15);
    var y0 = H * rand(0.32, 0.5);
    mantas.push({
      dir: dir,
      x: dir > 0 ? -span : W + span,
      y: y0,
      vx: dir * (W + span * 2) / rand(22, 30),
      vy: rand(-6, 10) * S,
      span: span,
      phase: rand(0, 6.28)
    });
  }

  function spawnSchool(t) {
    var dir = Math.random() < 0.5 ? 1 : -1;
    var n = mobile ? Math.round(rand(7, 10)) : Math.round(rand(10, 16));
    var fish = [];
    for (var i = 0; i < n; i++) {
      fish.push({ dx: rand(-60, 60) * S, dy: rand(-28, 28) * S, phase: rand(0, 6.28), size: rand(0.8, 1.2) });
    }
    schools.push({
      dir: dir,
      x: dir > 0 ? -90 * S : W + 90 * S,
      y: H * rand(0.38, 0.66),
      vx: dir * rand(45, 70) * S,
      fish: fish
    });
  }

  function spawnLantern(t) {
    var dir = Math.random() < 0.5 ? 1 : -1;
    lanterns.push({
      dir: dir,
      x: dir > 0 ? -40 : W + 40,
      y: H * rand(0.6, 0.78),
      vx: dir * rand(30, 45) * S,
      phase: rand(0, 6.28)
    });
  }

  function spawnAngler() {
    anglers = [{
      x: rand(W * 0.2, W * 0.8),
      y: H * rand(0.8, 0.88),
      dir: Math.random() < 0.5 ? 1 : -1,
      target: rand(W * 0.1, W * 0.9),
      phase: rand(0, 6.28)
    }];
  }

  // ===== 更新 =====
  function update(t, dt) {
    if (t > next.whale) { spawnWhale(t); next.whale = t + rand(60000, 90000); }
    if (t > next.manta) { spawnManta(t); next.manta = t + rand(25000, 40000); }
    if (t > next.school) { spawnSchool(t); next.school = t + rand(15000, 25000); }
    if (t > next.lantern) { spawnLantern(t); next.lantern = t + rand(12000, 20000); }

    whales = whales.filter(function (w) { w.x += w.vx * dt; return w.x > -w.len * 1.5 && w.x < W + w.len * 1.5; });
    mantas = mantas.filter(function (m) { m.x += m.vx * dt; m.y += m.vy * dt; return m.x > -m.span * 1.5 && m.x < W + m.span * 1.5; });
    schools = schools.filter(function (s) { s.x += s.vx * dt; return s.x > -200 * S && s.x < W + 200 * S; });
    lanterns = lanterns.filter(function (l) { l.x += l.vx * dt; return l.x > -60 && l.x < W + 60; });

    // アンコウ風の魚は、海底近くをゆっくり行ったり来たりする
    anglers.forEach(function (a) {
      var d = a.target - a.x;
      if (Math.abs(d) < 10) a.target = rand(W * 0.1, W * 0.9);
      a.dir = d > 0 ? 1 : -1;
      a.x += Math.sign(d) * 9 * S * dt;
    });
  }

  // ===== 描画（それぞれ ctx.globalAlpha で全体の濃さを掛ける） =====
  function withAlpha(ctx, a, fn) {
    var prev = ctx.globalAlpha;
    ctx.globalAlpha = prev * a;
    fn();
    ctx.globalAlpha = prev;
  }

  // クジラ：横から見た大きなシルエット。尾びれをゆっくり上下させる
  function drawWhale(ctx, w, t) {
    var L = w.len;
    ctx.save();
    ctx.translate(w.x, w.y + Math.sin(t * 0.0004 + w.born) * 6 * S);
    ctx.scale(w.dir, 1);
    var tail = Math.sin(t * 0.0012) * 0.18;

    ctx.fillStyle = "rgb(6, 26, 42)";
    ctx.beginPath();
    // 頭（右）から背中、尾の付け根へ
    ctx.moveTo(L * 0.5, 0);
    ctx.bezierCurveTo(L * 0.5, -L * 0.1, L * 0.25, -L * 0.14, 0, -L * 0.12);
    ctx.bezierCurveTo(-L * 0.25, -L * 0.1, -L * 0.38, -L * 0.04, -L * 0.48, -L * 0.01);
    ctx.lineTo(-L * 0.48, L * 0.02);
    // 腹側
    ctx.bezierCurveTo(-L * 0.3, L * 0.07, -L * 0.05, L * 0.11, L * 0.2, L * 0.09);
    ctx.bezierCurveTo(L * 0.38, L * 0.08, L * 0.5, L * 0.05, L * 0.5, 0);
    ctx.fill();

    // 背中に差す光の縁取り（暗い海でも形が分かるように）
    ctx.strokeStyle = "rgba(160, 235, 245, 0.3)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(L * 0.5, 0);
    ctx.bezierCurveTo(L * 0.5, -L * 0.1, L * 0.25, -L * 0.14, 0, -L * 0.12);
    ctx.bezierCurveTo(-L * 0.25, -L * 0.1, -L * 0.38, -L * 0.04, -L * 0.48, -L * 0.01);
    ctx.stroke();

    // 胸びれ
    ctx.beginPath();
    ctx.moveTo(L * 0.18, L * 0.06);
    ctx.quadraticCurveTo(L * 0.1, L * 0.2, L * 0.02, L * 0.22);
    ctx.quadraticCurveTo(L * 0.08, L * 0.12, L * 0.1, L * 0.07);
    ctx.fill();

    // 尾びれ（付け根を中心に回す）
    ctx.save();
    ctx.translate(-L * 0.48, 0);
    ctx.rotate(tail);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-L * 0.08, -L * 0.04, -L * 0.16, -L * 0.1);
    ctx.quadraticCurveTo(-L * 0.1, 0, -L * 0.16, L * 0.1);
    ctx.quadraticCurveTo(-L * 0.08, L * 0.04, 0, 0);
    ctx.fill();
    ctx.restore();

    // 腹のうね（ほのかな線）
    ctx.strokeStyle = "rgba(150, 220, 235, 0.12)";
    ctx.lineWidth = 1;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(L * (0.42 - i * 0.04), L * (0.045 + i * 0.006));
      ctx.lineTo(L * (0.12 - i * 0.04), L * (0.085 + i * 0.004));
      ctx.stroke();
    }
    ctx.restore();
  }

  // マンタ：上から見たシルエット。翼をはばたかせて滑空する
  function drawManta(ctx, m, t) {
    var s = m.span / 2;
    var flap = Math.sin(t * 0.0021 + m.phase);
    var tip = s * (0.25 + 0.35 * flap); // 翼端の前後の動き
    ctx.save();
    ctx.translate(m.x, m.y + Math.sin(t * 0.0009 + m.phase) * 8 * S);
    ctx.scale(m.dir, 1);
    ctx.rotate(m.vy / 160);

    ctx.fillStyle = "rgb(8, 30, 50)";
    ctx.beginPath();
    ctx.moveTo(s * 0.42, 0);                                   // 頭
    ctx.quadraticCurveTo(s * 0.1, -s * 0.5, -tip * 0.3, -s * (0.92 + 0.08 * flap)); // 上の翼の前縁
    ctx.quadraticCurveTo(-s * 0.2, -s * 0.3, -s * 0.36, -s * 0.05);  // 翼の後縁
    ctx.lineTo(-s * 0.36, s * 0.05);
    ctx.quadraticCurveTo(-s * 0.2, s * 0.3, -tip * 0.3, s * (0.92 + 0.08 * flap));  // 下の翼
    ctx.quadraticCurveTo(s * 0.1, s * 0.5, s * 0.42, 0);
    ctx.fill();

    // 頭びれ（2本の角のようなひれ）
    ctx.beginPath();
    ctx.moveTo(s * 0.4, -s * 0.06);
    ctx.quadraticCurveTo(s * 0.56, -s * 0.12, s * 0.56, -s * 0.03);
    ctx.lineTo(s * 0.42, -s * 0.02);
    ctx.moveTo(s * 0.4, s * 0.06);
    ctx.quadraticCurveTo(s * 0.56, s * 0.12, s * 0.56, s * 0.03);
    ctx.lineTo(s * 0.42, s * 0.02);
    ctx.fill();

    // 細長いしっぽ
    ctx.strokeStyle = "rgb(8, 30, 50)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-s * 0.36, 0);
    ctx.quadraticCurveTo(-s * 0.6, Math.sin(t * 0.002) * s * 0.05, -s * 0.85, 0);
    ctx.stroke();

    // 翼の縁のほのかな光（立体感）
    ctx.strokeStyle = "rgba(160, 240, 255, 0.38)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(s * 0.42, 0);
    ctx.quadraticCurveTo(s * 0.1, -s * 0.5, -tip * 0.3, -s * (0.92 + 0.08 * flap));
    ctx.moveTo(s * 0.42, 0);
    ctx.quadraticCurveTo(s * 0.1, s * 0.5, -tip * 0.3, s * (0.92 + 0.08 * flap));
    ctx.stroke();
    ctx.restore();
  }

  function fishPath(ctx, len, wag) {
    ctx.beginPath();
    ctx.moveTo(len * 0.5, 0);
    ctx.quadraticCurveTo(len * 0.1, -len * 0.28, -len * 0.3, 0);
    ctx.quadraticCurveTo(len * 0.1, len * 0.28, len * 0.5, 0);
    ctx.moveTo(-len * 0.25, 0);
    ctx.lineTo(-len * 0.55, -len * 0.22 + wag);
    ctx.lineTo(-len * 0.55, len * 0.22 + wag);
    ctx.closePath();
  }

  // 小魚の群れ：群れの形を保ったまま、波打つように泳ぐ
  function drawSchool(ctx, sc, t) {
    ctx.fillStyle = "rgba(170, 225, 240, 0.55)";
    sc.fish.forEach(function (f) {
      var x = sc.x + f.dx + Math.sin(t * 0.0015 + f.phase) * 6 * S;
      var y = sc.y + f.dy + Math.sin(t * 0.002 + f.phase + f.dx * 0.02) * 8 * S;
      var len = 16 * S * f.size;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sc.dir, 1);
      fishPath(ctx, len, Math.sin(t * 0.012 + f.phase) * len * 0.12);
      ctx.fill();
      ctx.restore();
    });
  }

  // ハダカイワシ風：体の発光点が点々と光る小さな魚
  function drawLantern(ctx, l, t, glow) {
    var len = 26 * S;
    ctx.save();
    ctx.translate(l.x, l.y + Math.sin(t * 0.0013 + l.phase) * 10 * S);
    ctx.scale(l.dir, 1);
    ctx.fillStyle = "rgba(20, 50, 70, 0.9)";
    fishPath(ctx, len, Math.sin(t * 0.01 + l.phase) * len * 0.1);
    ctx.fill();
    var bright = 0.55 + 0.35 * Math.sin(t * 0.004 + l.phase) + glow * 0.15;
    ctx.fillStyle = "rgba(120, 255, 240, " + Math.min(1, bright).toFixed(2) + ")";
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(len * (0.32 - i * 0.13), len * 0.1, len * 0.035, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // アンコウ風：海底近くを漂う丸い魚。頭のちょうちんが発光する
  function drawAngler(ctx, a, t, glow) {
    var r = 22 * S;
    var bob = Math.sin(t * 0.0011 + a.phase) * 4 * S;
    ctx.save();
    ctx.translate(a.x, a.y + bob);
    ctx.scale(a.dir, 1);

    // ちょうちんの光（先に描いて、体の後ろからにじませる）
    var lx = r * 1.15, ly = -r * 1.45;
    var pulse = 0.6 + 0.4 * Math.sin(t * 0.0025 + a.phase);
    var lr = r * (1.4 + glow * 0.45) * (0.85 + 0.15 * pulse);
    var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
    g.addColorStop(0, "rgba(190, 255, 240, " + (0.55 + 0.25 * pulse).toFixed(2) + ")");
    g.addColorStop(0.25, "rgba(94, 234, 212, " + (0.28 + glow * 0.06).toFixed(2) + ")");
    g.addColorStop(1, "rgba(94, 234, 212, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    ctx.fill();

    // 体
    ctx.fillStyle = "rgb(10, 22, 40)";
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    // 尾
    ctx.beginPath();
    ctx.moveTo(-r * 0.85, 0);
    ctx.lineTo(-r * 1.45, -r * 0.45 + Math.sin(t * 0.004) * r * 0.1);
    ctx.lineTo(-r * 1.45, r * 0.45 + Math.sin(t * 0.004) * r * 0.1);
    ctx.closePath();
    ctx.fill();
    // 大きな口と小さな歯
    ctx.strokeStyle = "rgba(170, 230, 240, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(r * 0.95, r * 0.05);
    ctx.quadraticCurveTo(r * 0.55, r * 0.45, r * 0.15, r * 0.28);
    ctx.stroke();
    for (var i = 0; i < 4; i++) {
      var tx = r * (0.8 - i * 0.17);
      var ty = r * (0.16 + i * 0.07);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - r * 0.03, ty - r * 0.1);
      ctx.stroke();
    }
    // 目
    ctx.fillStyle = "rgba(200, 255, 250, 0.7)";
    ctx.beginPath();
    ctx.arc(r * 0.45, -r * 0.3, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
    // ちょうちんの竿
    ctx.strokeStyle = "rgb(10, 22, 40)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r * 0.3, -r * 0.7);
    ctx.quadraticCurveTo(r * 0.5, -r * 1.7, lx, ly);
    ctx.stroke();
    // ちょうちんの芯
    ctx.fillStyle = "rgba(235, 255, 250, 0.95)";
    ctx.beginPath();
    ctx.arc(lx, ly, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 昆布：下端から伸び、海流で揺れる。節ごとに葉をつける
  function drawKelp(ctx, k, t, sparkleAlpha) {
    var segLen = k.height / k.segs;
    var x = k.x, y = H + 4, ang = -Math.PI / 2;
    var pts = [{ x: x, y: y, ang: ang }];
    for (var i = 1; i <= k.segs; i++) {
      var sway = Math.sin(t * 0.0007 + k.phase + i * 0.45) * k.amp * (0.4 + i / k.segs);
      ang += sway;
      x += Math.cos(ang) * segLen;
      y += Math.sin(ang) * segLen;
      pts.push({ x: x, y: y, ang: ang });
    }

    // 茎
    ctx.strokeStyle = "rgba(" + k.hue + ", 0.9)";
    ctx.lineWidth = 3.2 * S;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j].x, pts[j].y);
    ctx.stroke();

    // 葉（節ごとに左右交互）
    ctx.fillStyle = "rgba(" + k.hue + ", 0.75)";
    for (var n = 2; n < pts.length; n++) {
      var p = pts[n];
      var side = n % 2 === 0 ? 1 : -1;
      var la = p.ang + side * (0.9 + 0.15 * Math.sin(t * 0.0012 + n + k.phase));
      var len = 34 * S * (1 - n / (pts.length * 1.6));
      var ex = p.x + Math.cos(la) * len, ey = p.y + Math.sin(la) * len;
      var nx = Math.cos(la + Math.PI / 2) * len * 0.18, ny = Math.sin(la + Math.PI / 2) * len * 0.18;
      var mx = (p.x + ex) / 2, my = (p.y + ey) / 2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.quadraticCurveTo(mx + nx, my + ny, ex, ey);
      ctx.quadraticCurveTo(mx - nx, my - ny, p.x, p.y);
      ctx.fill();

      // 葉先のきらめき（金と緑）
      if (k.sparkles.indexOf(n) !== -1) {
        var tw = 0.5 + 0.5 * Math.sin(t * 0.005 + n * 1.7 + k.phase);
        ctx.fillStyle = (n % 2 ? "rgba(255, 214, 120, " : "rgba(150, 255, 170, ") + (tw * sparkleAlpha).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(ex, ey, 1.6 * S, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(" + k.hue + ", 0.75)";
      }
    }
  }

  // layer: "far"（クジラ・光の筋より奥）, "mid"（マンタ・魚）, "near"（アンコウ・昆布）
  function draw(ctx, layer, t, opts) {
    var dim = opts.dim;
    var glow = opts.glow;
    if (layer === "far") {
      withAlpha(ctx, 0.55 * dim, function () { whales.forEach(function (w) { drawWhale(ctx, w, t); }); });
    } else if (layer === "mid") {
      withAlpha(ctx, 0.72 * dim, function () { mantas.forEach(function (m) { drawManta(ctx, m, t); }); });
      withAlpha(ctx, 0.6 * dim, function () { schools.forEach(function (s) { drawSchool(ctx, s, t); }); });
      withAlpha(ctx, 0.8 * dim, function () { lanterns.forEach(function (l) { drawLantern(ctx, l, t, glow); }); });
    } else {
      withAlpha(ctx, 0.85 * dim, function () { anglers.forEach(function (a) { drawAngler(ctx, a, t, glow); }); });
      withAlpha(ctx, 0.65 * dim, function () { kelps.forEach(function (k) { drawKelp(ctx, k, t, 1); }); });
    }
  }

  // 動きを減らす設定のときの静止画：画面内に生き物を置いた構図にする
  function arrangeStill() {
    whales = []; schools = []; lanterns = [];
    mantas = [{ dir: 1, x: W * 0.62, y: H * 0.42, vx: 0, vy: 0, span: 150 * S, phase: 1.2 }];
    if (!anglers.length) spawnAngler();
  }

  // テスト用：すべての生き物を画面内にすぐ出す
  function spawnAllNow(t) {
    spawnWhale(t); whales[whales.length - 1].x = W * 0.45;
    spawnManta(t); mantas[mantas.length - 1].x = W * 0.6;
    spawnSchool(t); schools[schools.length - 1].x = W * 0.35;
    spawnLantern(t); lanterns[lanterns.length - 1].x = W * 0.7;
  }

  function counts() {
    return {
      whale: whales.length, manta: mantas.length, school: schools.length,
      lantern: lanterns.length, angler: anglers.length, kelp: kelps.length
    };
  }

  App.seaLife = {
    resize: resize,
    update: update,
    draw: draw,
    arrangeStill: arrangeStill,
    spawnAllNow: spawnAllNow,
    counts: counts
  };
})(window.App);

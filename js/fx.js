// 深海テーマの背景演出（Canvas 2D）
// 光の筋・光のゆらめき・漂う粒子・泡を、画像を使わずにコードで描く。
// 着想元：Abyssal Garden（https://github.com/Noniv/abyssal-garden, MIT）。コードは流用していない。
(function (App) {
  "use strict";

  var canvas = document.getElementById("ocean");
  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var W = 0, H = 0, scale = 1;
  var active = false;
  var running = false;
  var rafId = 0;
  var lastFrame = 0;
  var startTime = 0;
  var FRAME_MS = 1000 / 40; // 背景なので 40fps で十分

  var creaturesOn = true; // 背景の生き物を描くか（設定で切り替え）
  var dim = 1;            // 業務画面では生き物を薄くする
  var dimShown = 1;
  var glow = 0;        // コンボに応じた光の強さ（0〜3）
  var glowShown = 0;   // 表示中の値（なめらかに近づける）
  var particles = [];
  var bubbles = [];
  var nextBubbleAt = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  // ===== 準備 =====
  function resize() {
    scale = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    makeParticles();
    if (App.seaLife) {
      App.seaLife.resize(W, H, startTime ? performance.now() - startTime : 0);
      if (reduceMotion) App.seaLife.arrangeStill();
    }
    if (active && !running) drawFrame(performance.now());
  }

  function makeParticles() {
    var n = W < 500 ? 36 : 60;
    particles = [];
    for (var i = 0; i < n; i++) {
      var sparkle = Math.random() < 0.18;
      particles.push({
        x: rand(0, W), y: rand(0, H),
        r: sparkle ? rand(0.8, 1.6) : rand(0.5, 1.8),
        vy: rand(4, 12),            // ゆっくり沈む（px/秒）
        sway: rand(6, 18), phase: rand(0, Math.PI * 2), freq: rand(0.2, 0.5),
        a: rand(0.18, 0.5),
        color: sparkle ? (Math.random() < 0.5 ? "255,214,120" : "150,255,170") : "200,240,255",
        twinkle: sparkle
      });
    }
  }

  function spawnBubble(x, y, big, burst) {
    bubbles.push({
      x: x, y: y,
      r: big ? rand(3, 7) : rand(1.5, 4),
      vy: burst ? rand(60, 140) : rand(25, 55),
      vx: burst ? rand(-40, 40) : 0,
      wob: rand(0.8, 2), phase: rand(0, 6.28),
      life: 0, maxLife: burst ? rand(1.2, 2.2) : 99
    });
  }

  // ===== 描画 =====
  function drawBackground() {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0d4f63");
    g.addColorStop(0.35, "#0a3049");
    g.addColorStop(0.75, "#0b1a38");
    g.addColorStop(1, "#160b30");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // 海底のほのかな紫の光
    var floor = ctx.createRadialGradient(W * 0.7, H * 1.05, 0, W * 0.7, H * 1.05, Math.max(W, H) * 0.6);
    floor.addColorStop(0, "rgba(190, 60, 200, 0.22)");
    floor.addColorStop(1, "rgba(190, 60, 200, 0)");
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, W, H);
  }

  // 水面から差し込む光の筋
  function drawRays(t) {
    var boost = 1 + glowShown * 0.35;
    var rays = 6;
    for (var i = 0; i < rays; i++) {
      var base = (i + 0.5) / rays;
      var sway = Math.sin(t * 0.00012 + i * 1.7) * 0.06 + Math.sin(t * 0.00031 + i) * 0.02;
      var x0 = (base + sway) * W;
      var topW = W * (0.04 + 0.03 * Math.sin(i * 2.3));
      var spread = W * (0.18 + 0.06 * Math.sin(i * 1.3 + t * 0.0001));
      var len = H * (0.7 + 0.25 * Math.sin(i * 3.1));
      var alpha = (0.05 + 0.035 * Math.sin(t * 0.0005 + i * 2)) * boost;

      var g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, "rgba(190, 255, 245, " + alpha.toFixed(3) + ")");
      g.addColorStop(1, "rgba(190, 255, 245, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x0 - topW / 2, 0);
      ctx.lineTo(x0 + topW / 2, 0);
      ctx.lineTo(x0 + topW / 2 + spread * 0.6, len);
      ctx.lineTo(x0 - topW / 2 - spread * 0.4, len);
      ctx.closePath();
      ctx.fill();
    }
  }

  // 水面のゆらぎと、海底の光の網目（コースティクス風）
  function drawCaustics(t) {
    var top = H * 0.72;
    var boost = 1 + glowShown * 0.3;
    ctx.lineWidth = 1.6;
    for (var k = 0; k < 2; k++) {
      var dir = k === 0 ? 1 : -1;
      for (var row = 0; row < 7; row++) {
        var y0 = top + (row / 7) * (H - top) + 6;
        var a = (0.045 + 0.02 * Math.sin(t * 0.0009 + row)) * boost * (0.5 + row / 10);
        ctx.strokeStyle = "rgba(120, 255, 230, " + a.toFixed(3) + ")";
        ctx.beginPath();
        for (var x = -20; x <= W + 20; x += 18) {
          var y = y0 + Math.sin(x * 0.03 * dir + t * 0.0011 * dir + row * 1.3) * 7 +
            Math.sin(x * 0.011 - t * 0.0007 + row) * 5;
          if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    // 水面のきらめき
    ctx.strokeStyle = "rgba(220, 255, 255, 0.10)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var sx = 0; sx <= W; sx += 14) {
      var sy = 6 + Math.sin(sx * 0.04 + t * 0.0016) * 3 + Math.sin(sx * 0.013 - t * 0.001) * 2;
      if (sx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }

  function drawParticles(t, dt) {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.y += p.vy * dt;
      if (p.y > H + 4) { p.y = -4; p.x = rand(0, W); }
      var x = p.x + Math.sin(t * 0.001 * p.freq + p.phase) * p.sway;
      var a = p.a;
      if (p.twinkle) a *= 0.5 + 0.5 * Math.sin(t * 0.004 + p.phase);
      ctx.fillStyle = "rgba(" + p.color + "," + a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawBubbles(t, dt) {
    if (!reduceMotion && t > nextBubbleAt) {
      spawnBubble(rand(W * 0.05, W * 0.95), H + 10, Math.random() < 0.3, false);
      nextBubbleAt = t + rand(1400, 3200);
    }
    for (var i = bubbles.length - 1; i >= 0; i--) {
      var b = bubbles[i];
      b.life += dt;
      b.y -= b.vy * dt;
      b.vx *= 0.97;
      b.x += b.vx * dt + Math.sin(t * 0.003 * b.wob + b.phase) * 0.4;
      var fade = b.maxLife < 99 ? Math.max(0, 1 - b.life / b.maxLife) : 1;
      if (b.y < -12 || fade <= 0) { bubbles.splice(i, 1); continue; }
      ctx.strokeStyle = "rgba(200, 255, 250, " + (0.55 * fade).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 255, 255, " + (0.5 * fade).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  var prevT = 0;
  function drawFrame(now) {
    var t = now - startTime;
    var dt = prevT ? Math.min((t - prevT) / 1000, 0.1) : 0;
    prevT = t;
    glowShown += (glow - glowShown) * Math.min(1, dt * 3);
    dimShown += (dim - dimShown) * Math.min(1, dt * 2);
    var life = creaturesOn && App.seaLife;
    var lifeOpts = { dim: dimShown, glow: glowShown };
    if (life && !reduceMotion) App.seaLife.update(t, dt);

    drawBackground();
    if (life) App.seaLife.draw(ctx, "far", t, lifeOpts);     // クジラ（いちばん奥）
    ctx.globalCompositeOperation = "lighter";
    drawRays(t);
    ctx.globalCompositeOperation = "source-over";
    if (life) App.seaLife.draw(ctx, "mid", t, lifeOpts);     // マンタ・魚
    ctx.globalCompositeOperation = "lighter";
    drawCaustics(t);
    ctx.globalCompositeOperation = "source-over";
    drawParticles(t, reduceMotion ? 0 : dt);
    if (life) App.seaLife.draw(ctx, "near", t, lifeOpts);    // アンコウ・昆布（手前）
    drawBubbles(t, dt);
  }

  function loop(now) {
    if (!running) return;
    rafId = requestAnimationFrame(loop);
    if (now - lastFrame < FRAME_MS) return;
    lastFrame = now;
    drawFrame(now);
  }

  function start() {
    if (running || !active || document.hidden) return;
    if (reduceMotion) {
      // 動きを減らす設定では、静止画を1枚だけ描く
      drawFrame(performance.now());
      return;
    }
    running = true;
    if (!startTime) startTime = performance.now();
    prevT = 0;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  // ===== 公開する操作 =====
  function setActive(on) {
    active = !!on;
    canvas.hidden = !active;
    if (active) {
      if (!W) resize();
      start();
    } else {
      stop();
      bubbles = [];
    }
  }

  // 正解したとき：指定した位置（画面座標）から泡をはじけさせる
  function burst(x, y, combo) {
    if (!active || reduceMotion) return;
    var n = 10 + Math.min(combo || 0, 10) * 2;
    for (var i = 0; i < n; i++) spawnBubble(x + rand(-30, 30), y + rand(-6, 6), Math.random() < 0.4, true);
  }

  // コンボに応じた光の段階（0〜3）
  function setGlow(level) {
    glow = Math.max(0, Math.min(3, level));
    document.documentElement.dataset.glow = String(glow);
  }

  function comboToGlow(combo) {
    return combo >= 10 ? 3 : combo >= 5 ? 2 : combo >= 3 ? 1 : 0;
  }

  window.addEventListener("resize", function () {
    if (active) resize(); else W = 0;
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  // 背景の生き物の表示（設定画面のスイッチ）
  function setCreatures(on) {
    creaturesOn = !!on;
    if (active && !running) drawFrame(performance.now());
  }

  // 業務画面では生き物を薄くして、会話に集中しやすくする
  function setScreen(name) {
    dim = name === "quiz" ? 0.6 : 1;
    if (reduceMotion) { dimShown = dim; if (active) drawFrame(performance.now()); }
  }

  App.fx = {
    setActive: setActive,
    setCreatures: setCreatures,
    setScreen: setScreen,
    // テスト用
    _dim: function () { return dim; },
    _spawnAll: function () { if (App.seaLife) App.seaLife.spawnAllNow(performance.now() - startTime); },
    isActive: function () { return active; },
    burst: burst,
    setGlow: setGlow,
    comboToGlow: comboToGlow,
    // テスト用：今の泡の数
    _bubbleCount: function () { return bubbles.length; }
  };
})(window.App);

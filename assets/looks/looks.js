/* 非常AI 风格库 · 24 种风格的代码样张。每个样张是时间 t（0–6 秒循环）的纯函数，画在 960×540 的画布上。 */
(function (g) {
  var W = 960, H = 540, C = 6, TAU = Math.PI * 2;
  function cl(x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, x)); }
  function P(t, a, b) { return cl((t - a) / (b - a)); }
  function eo(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function eio(x) { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function bk(x) { x = cl(x); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function lerp(a, b, x) { return a + (b - a) * x; }
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var r = Math.imul(s ^ s >>> 15, 1 | s); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  function arr(n, seed, f) { var R = rng(seed), o = []; for (var i = 0; i < n; i++) o.push(f(R, i)); return o; }
  function rr(k, x, y, w, h, r) { k.beginPath(); if (k.roundRect) k.roundRect(x, y, w, h, r); else k.rect(x, y, w, h); }
  function txt(k, s, x, y, font, col, align, base) { k.font = font; k.fillStyle = col; k.textAlign = align || 'left'; k.textBaseline = base || 'middle'; k.fillText(s, x, y); }
  var SERIF = '"Noto Serif SC","Songti SC","STSong","SimSun",Georgia,serif';
  var SANS = '-apple-system,"PingFang SC","Microsoft YaHei","Noto Sans SC",Helvetica,Arial,sans-serif';
  var MONO = 'ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace';
  var HAND = '"Kaiti SC","STKaiti","KaiTi","Comic Sans MS",cursive';
  var SPECK = arr(500, 3, function (R) { return [R() * W, R() * H, 1 + R() * 2]; });
  var DUST = arr(900, 9, function (R) { return [R() * W, R() * H, R()]; });

  var S = {};

  /* 1 浮世绘巨浪 */
  S['ukiyoe-wave'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#EFE3C8'; k.fillRect(0, 0, W, H);
    k.fillStyle = 'rgba(120,90,50,.10)'; SPECK.forEach(function (s) { k.fillRect(s[0], s[1], s[2], s[2]); });
    k.fillStyle = '#5B7B9A'; k.beginPath(); k.moveTo(560, 335); k.lineTo(645, 262); k.lineTo(730, 335); k.fill();
    k.fillStyle = '#F6F1E3'; k.beginPath(); k.moveTo(620, 284); k.lineTo(645, 262); k.lineTo(670, 284); k.lineTo(657, 291); k.lineTo(645, 283); k.lineTo(633, 291); k.fill();
    var cols = ['#8FB0CC', '#6A91B6', '#4A729D', '#2F5682', '#1F3F6B'];
    for (var i = 0; i < 5; i++) {
      var y = 335 + i * 42; k.fillStyle = cols[i]; k.beginPath(); k.moveTo(0, H);
      for (var x = 0; x <= W; x += 16) k.lineTo(x, y + Math.sin(x / 60 + ph * (i % 2 ? 1 : -1) + i) * (6 + i * 2));
      k.lineTo(W, H); k.fill();
      k.strokeStyle = 'rgba(246,241,227,.55)'; k.lineWidth = 2; k.beginPath();
      for (x = 0; x <= W; x += 16) { var yy = y + Math.sin(x / 60 + ph * (i % 2 ? 1 : -1) + i) * (6 + i * 2); if (x === 0) k.moveTo(x, yy); else k.lineTo(x, yy); }
      k.stroke();
    }
    var b = Math.sin(ph) * 8;
    k.save(); k.translate(0, b);
    k.fillStyle = '#1F3F6B'; k.strokeStyle = '#14294A'; k.lineWidth = 4;
    k.beginPath(); k.moveTo(30, 540); k.bezierCurveTo(50, 380, 120, 190, 330, 140); k.bezierCurveTo(470, 110, 540, 200, 480, 250);
    k.bezierCurveTo(440, 195, 365, 205, 335, 260); k.bezierCurveTo(305, 320, 335, 430, 430, 540); k.closePath(); k.fill(); k.stroke();
    k.strokeStyle = '#4E79A7'; k.lineWidth = 22; k.beginPath(); k.moveTo(85, 540); k.bezierCurveTo(105, 400, 160, 235, 330, 178); k.bezierCurveTo(430, 150, 480, 195, 470, 228); k.stroke();
    k.strokeStyle = '#F6F1E3'; k.lineWidth = 3;
    for (var j = 0; j < 5; j++) { k.beginPath(); k.moveTo(120 + j * 26, 540); k.bezierCurveTo(140 + j * 24, 420, 190 + j * 12, 270, 330 + j * 6, 196 + j * 13); k.stroke(); }
    for (i = 0; i < 16; i++) {
      var u = i / 15, ang = Math.PI * (1.05 - u * 1.15);
      var cx = 400 + Math.cos(ang) * 95, cy = 220 - Math.sin(ang) * 85;
      var r = 9 + 4 * Math.sin(ph * 2 + i * 1.3);
      k.fillStyle = '#F6F1E3'; k.strokeStyle = '#1F3F6B'; k.lineWidth = 2;
      k.beginPath(); k.arc(cx, cy, r, 0, TAU); k.fill(); k.stroke();
      k.beginPath(); k.arc(cx + 8, cy + 6, r * .55, 0, TAU); k.fill(); k.stroke();
    }
    k.restore();
    var bx = 700 + Math.sin(ph) * 30, by = 420 + Math.sin(ph + 1) * 8;
    k.fillStyle = '#E8D9B5'; k.strokeStyle = '#3A2A1A'; k.lineWidth = 3;
    k.beginPath(); k.moveTo(bx - 70, by); k.quadraticCurveTo(bx, by + 26, bx + 70, by - 6); k.lineTo(bx + 60, by + 10); k.quadraticCurveTo(bx, by + 36, bx - 62, by + 12); k.closePath(); k.fill(); k.stroke();
    k.fillStyle = '#F4ECD6'; k.strokeStyle = '#3A2A1A'; k.lineWidth = 3; k.fillRect(40, 36, 64, 190); k.strokeRect(40, 36, 64, 190);
    ['浪', '之', '图'].forEach(function (c, n) { txt(k, c, 72, 78 + n * 54, '700 40px ' + SERIF, '#1F2A3A', 'center'); });
    txt(k, 'THE GREAT WAVE · STUDY', 120, 52, 'italic 22px Georgia,serif', '#3A2A1A');
    var sp = eo(P(t, 1.2, 1.5)) * (1 - P(t, 5.6, 6));
    if (sp > 0) { k.globalAlpha = sp; k.fillStyle = '#B83A2E'; k.fillRect(856, 452, 60, 60); txt(k, '浪', 886, 483, '700 38px ' + SERIF, '#F6EBD6', 'center'); k.globalAlpha = 1; }
  };

  /* 2 16-bit 像素 RPG */
  var PC = null;
  S['pixel-rpg'] = function (k, t) {
    if (!PC) { PC = document.createElement('canvas'); PC.width = 240; PC.height = 135; }
    var p = PC.getContext('2d'), f = Math.floor(t * 8);
    p.fillStyle = '#17112B'; p.fillRect(0, 0, 240, 135);
    p.fillStyle = '#2A2150'; for (var y = 0; y < 80; y += 8) for (var x = (y / 8) % 2 * 8; x < 240; x += 16) p.fillRect(x, y, 14, 6);
    var glow = 0.6 + 0.4 * ((f % 6) < 3 ? 1 : 0.7);
    var dc = ['#FFF6C9', '#FFE27A', '#FFB84D', '#C9772E'];
    for (var i = 3; i >= 0; i--) { p.fillStyle = dc[i]; p.fillRect(100 - i * 4, 34 - i * 3, 40 + i * 8, 52 + i * 3); }
    p.globalAlpha = .25 * glow; p.fillStyle = '#FFF6C9'; p.fillRect(84, 22, 72, 70); p.globalAlpha = 1;
    for (y = 86; y < 135; y += 6) for (x = 0; x < 240; x += 12) { p.fillStyle = ((x / 12 + y / 6) % 2) ? '#4B4470' : '#3A3360'; p.fillRect(x, y, 12, 6); }
    p.fillStyle = 'rgba(255,230,140,.25)'; p.beginPath(); p.moveTo(104, 86); p.lineTo(136, 86); p.lineTo(170, 135); p.lineTo(70, 135); p.fill();
    [24, 64, 168, 208].forEach(function (cx) {
      p.fillStyle = '#7B7BA3'; p.fillRect(cx - 7, 14, 14, 72); p.fillStyle = '#5A5A82'; p.fillRect(cx + 3, 14, 4, 72);
      p.fillStyle = '#9C9CC4'; p.fillRect(cx - 9, 10, 18, 5); p.fillRect(cx - 9, 84, 18, 4);
      p.fillStyle = '#5A3A1E'; p.fillRect(cx - 2, 44, 4, 8);
      p.fillStyle = (f + cx) % 2 ? '#FFB84D' : '#FF7A2E'; p.fillRect(cx - 3, 38 - ((f + cx) % 3), 6, 7);
      p.fillStyle = '#FFF0A0'; p.fillRect(cx - 1, 41, 2, 3);
    });
    var walk = P(t, .4, 4.6), hx = Math.round(lerp(40, 114, walk)), hy = 100 - Math.round(lerp(0, 14, walk));
    var leg = (walk > 0 && walk < 1) ? f % 2 : 0;
    p.fillStyle = 'rgba(0,0,0,.35)'; p.fillRect(hx - 1, hy + 12, 10, 2);
    p.fillStyle = '#C0392B'; p.fillRect(hx, hy + 3, 8, 6);
    p.fillStyle = '#F3C79A'; p.fillRect(hx + 1, hy - 2, 6, 5);
    p.fillStyle = '#5A3A1E'; p.fillRect(hx + 1, hy - 3, 6, 2);
    p.fillStyle = '#2C3E50'; p.fillRect(hx + 1 + leg, hy + 9, 2, 3); p.fillRect(hx + 5 - leg, hy + 9, 2, 3);
    p.fillStyle = '#BDC3C7'; p.fillRect(hx + 8, hy + 2, 1, 7);
    k.imageSmoothingEnabled = false; k.drawImage(PC, 0, 0, W, H); k.imageSmoothingEnabled = true;
    k.fillStyle = '#1F2E8F'; k.fillRect(250, 18, 460, 64); k.strokeStyle = '#F5C542'; k.lineWidth = 6; k.strokeRect(253, 21, 454, 58);
    k.fillStyle = '#B23A3A'; k.fillRect(226, 18, 24, 70); k.fillRect(710, 18, 24, 70);
    txt(k, 'SAVE · LOAD · CONTINUE?', 480, 51, 'bold 34px ' + MONO, '#FFFFFF', 'center');
    var d = P(t, 1.2, 1.4);
    if (d > 0) {
      k.fillStyle = 'rgba(8,8,20,.92)'; k.fillRect(60, 400, 840, 110);
      k.strokeStyle = '#FFFFFF'; k.lineWidth = 4; k.strokeRect(68, 408, 824, 94); k.lineWidth = 2; k.strokeRect(76, 416, 808, 78);
      var line = '勇者，存档点就在前方。要继续冒险吗？', n = Math.floor(cl((t - 1.4) / 2.2) * line.length);
      txt(k, line.slice(0, n), 104, 456, 'bold 30px ' + MONO, '#FFFFFF');
      if (n >= line.length && f % 2) { k.fillStyle = '#FFFFFF'; k.beginPath(); k.moveTo(850, 470); k.lineTo(866, 470); k.lineTo(858, 480); k.fill(); }
    }
  };

  /* 3 水墨山水 */
  var RIDGE = [0, 1, 2].map(function (L) { var R = rng(20 + L), a = []; var y = 0; for (var x = 0; x <= 1300; x += 10) { y += (R() - .5) * 18; y *= .96; a.push(y + Math.sin(x / (160 - L * 30)) * (60 - L * 12)); } return a; });
  S['ink-wash'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#F3EEE2'; k.fillRect(0, 0, W, H);
    k.fillStyle = 'rgba(90,80,60,.06)'; SPECK.forEach(function (s) { k.fillRect(s[0], s[1], s[2] * .7, s[2] * .7); });
    var base = [260, 320, 380], ink = [.22, .4, .7];
    for (var L = 0; L < 3; L++) {
      var off = Math.sin(ph) * (8 + L * 10) - 100;
      var gr = k.createLinearGradient(0, base[L] - 120, 0, base[L] + 140);
      gr.addColorStop(0, 'rgba(30,30,30,' + ink[L] + ')'); gr.addColorStop(1, 'rgba(30,30,30,0)');
      k.fillStyle = gr; k.beginPath(); k.moveTo(0, H);
      for (var i = 0; i < RIDGE[L].length; i++) { var x = i * 10 + off; k.lineTo(x, base[L] + RIDGE[L][i] - (L === 2 ? Math.max(0, 120 - Math.abs(x - 240) * .6) : 0)); }
      k.lineTo(W, H); k.fill();
      for (var m = 0; m < 2; m++) {
        var mx = ((t * (12 + L * 6) + m * 520 + L * 200) % 1400) - 300, my = base[L] + 40;
        var mg = k.createLinearGradient(mx, 0, mx + 380, 0);
        mg.addColorStop(0, 'rgba(243,238,226,0)'); mg.addColorStop(.5, 'rgba(243,238,226,.85)'); mg.addColorStop(1, 'rgba(243,238,226,0)');
        k.fillStyle = mg; k.fillRect(mx, my, 380, 46);
      }
    }
    var fade = 1 - P(t, 5.5, 6), pe = eio(P(t, .4, 2.4));
    if (pe > 0 && fade > 0) {
      k.globalAlpha = fade; k.lineCap = 'round';
      for (i = 0; i < 80 * pe; i++) {
        var a0 = -1.3 + i / 80 * TAU * .92, a1 = a0 + TAU * .92 / 80;
        k.strokeStyle = 'rgba(20,20,20,' + (.85 - i / 160) + ')'; k.lineWidth = 16 - i / 80 * 12;
        k.beginPath(); k.arc(170, 400, 80, a0, a1 + .02); k.stroke();
      }
      k.globalAlpha = 1;
    }
    ['山', '水', '有', '清', '音'].forEach(function (c, n) { var a = eo(P(t, 1.6 + n * .2, 2.0 + n * .2)) * fade; if (a > 0) { k.globalAlpha = a; txt(k, c, 880, 80 + n * 58, '700 44px ' + SERIF, '#1E1E1E', 'center'); k.globalAlpha = 1; } });
    var sa = eo(P(t, 3.0, 3.3)) * fade;
    if (sa > 0) { k.globalAlpha = sa; k.fillStyle = '#B5362B'; k.fillRect(856, 378, 48, 48); txt(k, '印', 880, 403, '700 30px ' + SERIF, '#F3EEE2', 'center'); k.globalAlpha = 1; }
    k.strokeStyle = '#222'; k.lineWidth = 2.4;
    for (i = 0; i < 4; i++) {
      var bx = ((t * 60 + i * 50) % 1100) - 100, by = 120 + i * 14 + Math.sin(t * 2 + i) * 6, fl = Math.sin(t * 10 + i) * 6;
      k.beginPath(); k.moveTo(bx - 10, by - fl); k.quadraticCurveTo(bx - 4, by - 2, bx, by); k.quadraticCurveTo(bx + 4, by - 2, bx + 10, by - fl); k.stroke();
    }
  };

  /* 4 霓虹合成器 */
  S['neon-synth'] = function (k, t) {
    var g1 = k.createLinearGradient(0, 0, 0, 300); g1.addColorStop(0, '#0B0322'); g1.addColorStop(1, '#4A0E5C');
    k.fillStyle = g1; k.fillRect(0, 0, W, 300);
    k.fillStyle = 'rgba(255,255,255,.7)'; SPECK.slice(0, 60).forEach(function (s) { if (s[1] < 240) k.fillRect(s[0], s[1] * .9, 1.5, 1.5); });
    var sg = k.createLinearGradient(0, 150, 0, 300); sg.addColorStop(0, '#FFD319'); sg.addColorStop(1, '#FF2975');
    k.fillStyle = sg; k.beginPath(); k.arc(480, 300, 130, Math.PI, 0); k.fill();
    k.fillStyle = '#4A0E5C';
    for (var i = 0; i < 6; i++) { var y = 222 + i * 14 + (t * 8) % 14, h = 2 + i * 1.4; if (y < 300) k.fillRect(340, y, 280, h); }
    k.fillStyle = '#1A0630'; k.beginPath(); k.moveTo(0, 300);
    [[0, 250], [90, 210], [170, 260], [260, 225], [330, 300]].forEach(function (p) { k.lineTo(p[0], p[1]); }); k.lineTo(330, 300); k.fill();
    k.beginPath(); k.moveTo(630, 300); [[700, 240], [780, 270], [860, 205], [960, 255], [960, 300]].forEach(function (p) { k.lineTo(p[0], p[1]); }); k.fill();
    k.fillStyle = '#0B0322'; k.fillRect(0, 300, W, 240);
    k.save(); k.shadowColor = '#FF2BD6'; k.shadowBlur = 12; k.strokeStyle = '#FF2BD6'; k.lineWidth = 2;
    for (i = -14; i <= 14; i++) { k.beginPath(); k.moveTo(480 + i * 18, 300); k.lineTo(480 + i * 140, 540); k.stroke(); }
    for (i = 0; i < 12; i++) { var d = ((i + t * 1.2) % 12) / 12, yy = 300 + 240 * Math.pow(d, 2.2); k.globalAlpha = cl(d * 3); k.beginPath(); k.moveTo(0, yy); k.lineTo(W, yy); k.stroke(); }
    k.restore();
    var gl = (t > 2.0 && t < 2.18) || (t > 4.3 && t < 4.4) ? 1 : 0;
    k.save(); k.font = 'italic 900 92px ' + SANS; k.textAlign = 'center'; k.textBaseline = 'middle';
    if (gl) { k.fillStyle = 'rgba(255,0,80,.8)'; k.fillText('NEON 2077', 470, 96); k.fillStyle = 'rgba(0,240,255,.8)'; k.fillText('NEON 2077', 492, 104); }
    k.shadowColor = '#00F0FF'; k.shadowBlur = 24; k.lineWidth = 3; k.strokeStyle = '#00F0FF'; k.strokeText('NEON 2077', 480, 100);
    k.shadowBlur = 0; k.fillStyle = 'rgba(255,255,255,.9)'; k.fillText('NEON 2077', 480, 100);
    k.restore();
    txt(k, '— RETROWAVE · 霓虹合成器 —', 480, 160, '600 22px ' + SANS, '#FFB3F0', 'center');
  };

  /* 5 复古录像带 */
  S['vhs-tape'] = function (k, t) {
    var f = Math.floor(t * 30);
    var g1 = k.createLinearGradient(0, 0, 0, H); g1.addColorStop(0, '#0C1B3D'); g1.addColorStop(1, '#06102A');
    k.fillStyle = g1; k.fillRect(0, 0, W, H);
    var jit = Math.sin(f * 1.7) * 1.5;
    k.save(); k.font = '900 120px ' + MONO; k.textAlign = 'center'; k.textBaseline = 'middle';
    k.globalCompositeOperation = 'lighter';
    k.fillStyle = 'rgba(255,40,60,.85)'; k.fillText('PLAY ▶', 474 + jit, 260);
    k.fillStyle = 'rgba(40,220,255,.85)'; k.fillText('PLAY ▶', 486 - jit, 262);
    k.fillStyle = 'rgba(255,255,255,.75)'; k.fillText('PLAY ▶', 480, 261);
    k.restore();
    txt(k, '▶ PLAY', 50, 50, 'bold 32px ' + MONO, '#FFFFFF');
    txt(k, 'SP', 910, 50, 'bold 32px ' + MONO, '#FFFFFF', 'right');
    var sec = Math.floor(t + 754), tc = '00:' + String(Math.floor(sec / 60) % 60).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') + ':' + String(f % 30).padStart(2, '0');
    txt(k, tc, 50, 490, 'bold 30px ' + MONO, '#FFFFFF');
    txt(k, 'DEC. 05 2026', 910, 490, 'bold 30px ' + MONO, '#FF9F2E', 'right');
    if (Math.floor(t * 2) % 2 === 0) { k.fillStyle = '#FF2E2E'; k.beginPath(); k.arc(70, 100, 9, 0, TAU); k.fill(); txt(k, 'REC', 88, 101, 'bold 24px ' + MONO, '#FF6B6B'); }
    k.fillStyle = 'rgba(0,0,0,.22)'; for (var y = 0; y < H; y += 3) k.fillRect(0, y, W, 1);
    var by = ((t / C) * 760) % 760 - 100, R = rng(f);
    k.fillStyle = 'rgba(255,255,255,.08)'; k.fillRect(0, by, W, 36);
    for (var i = 0; i < 70; i++) { k.fillStyle = 'rgba(255,255,255,' + (R() * .5) + ')'; k.fillRect(R() * W, by + R() * 36, 10 + R() * 60, 1 + R() * 2); }
    var v = k.createRadialGradient(480, 270, 200, 480, 270, 620); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)');
    k.fillStyle = v; k.fillRect(0, 0, W, H);
  };

  /* 6 瑞士网格 */
  S['swiss-grid'] = function (k, t) {
    k.fillStyle = '#F2F0EB'; k.fillRect(0, 0, W, H);
    k.strokeStyle = '#DCD8CF'; k.lineWidth = 1;
    for (var x = 0; x <= W; x += 80) { k.beginPath(); k.moveTo(x + .5, 0); k.lineTo(x + .5, H); k.stroke(); }
    for (var y = 0; y <= H; y += 60) { k.beginPath(); k.moveTo(0, y + .5); k.lineTo(W, y + .5); k.stroke(); }
    var pin = eo(P(t, .1, .7)), pout = eio(P(t, 5.4, 5.95)), pw = 360 * pin * (1 - pout);
    k.fillStyle = '#E30613'; k.fillRect(0, 0, pw, H);
    k.save(); k.beginPath(); k.rect(0, 0, pw, H); k.clip();
    txt(k, 'GRID', 40, 120, '900 70px Helvetica,Arial,' + SANS, '#FFFFFF');
    txt(k, 'SYSTEM', 40, 200, '900 70px Helvetica,Arial,' + SANS, '#FFFFFF');
    txt(k, '网格 · 秩序 · 留白', 40, 280, '700 26px ' + SANS, '#FFFFFF');
    k.restore();
    var idx = Math.min(2, Math.floor(t / 2)), lt = t - idx * 2, num = ['01', '02', '03'][idx];
    var rise = eo(P(lt, .25, .7)), fall = eio(P(lt, 1.7, 2.0));
    k.save(); k.beginPath(); k.rect(420, 70, 520, 300); k.clip();
    txt(k, num, 420, 220 + (1 - rise) * 300 - fall * 300, '900 300px Helvetica,Arial,' + SANS, '#111111', 'left', 'middle');
    k.restore();
    var lw = 500 * eo(P(t, .6, 1.4)) * (1 - pout);
    k.fillStyle = '#111'; k.fillRect(420, 392, lw, 8);
    var cap = ['形式追随功能', '字体就是图形', '网格先于内容'][idx];
    k.globalAlpha = eo(P(lt, .5, .9)) * (1 - fall); txt(k, cap, 420, 440, '700 34px ' + SANS, '#111'); k.globalAlpha = 1;
    txt(k, 'FIG.' + num + ' / INTERNATIONAL TYPOGRAPHIC STYLE', 420, 500, '600 16px ' + MONO, '#E30613');
    k.strokeStyle = '#111'; k.lineWidth = 6; k.beginPath(); k.arc(880, 470, 34, -Math.PI / 2, -Math.PI / 2 + TAU * eio(P(t, .8, 2.4))); k.stroke();
  };

  /* 7 孟菲斯波普 */
  var CONF = arr(26, 7, function (R) { return [R() * W, R() * H, R() * TAU, ['#FF5DA2', '#2EC4B6', '#FFD23F', '#7B5CFF'][Math.floor(R() * 4)], R()]; });
  S['memphis-pop'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#FFF2DC'; k.fillRect(0, 0, W, H);
    k.fillStyle = '#1C1C1C'; for (var y = 30; y < 180; y += 22) for (var x = 620; x < 900; x += 22) k.fillRect(x, y, 4, 4);
    CONF.forEach(function (c) { k.save(); k.translate(c[0], c[1] + Math.sin(ph + c[4] * 6) * 10); k.rotate(c[2] + ph * (c[4] > .5 ? 1 : -1)); k.fillStyle = c[3]; k.fillRect(-10, -4, 20, 8); k.restore(); });
    k.lineWidth = 5; k.strokeStyle = '#1C1C1C';
    var by = 360 - Math.abs(Math.sin(ph * 2)) * 120, sq = 1 + (1 - Math.abs(Math.sin(ph * 2))) * .25;
    k.save(); k.translate(180, by); k.scale(sq, 1 / sq); k.fillStyle = '#FF5DA2'; k.beginPath(); k.arc(0, 0, 70, 0, TAU); k.fill(); k.stroke(); k.restore();
    k.fillStyle = 'rgba(0,0,0,.15)'; k.beginPath(); k.ellipse(180, 445, 70 * (1.2 - (360 - by) / 300), 12, 0, 0, TAU); k.fill();
    k.save(); k.translate(780, 370); k.rotate(ph); k.fillStyle = '#2EC4B6'; k.beginPath(); k.moveTo(0, -80); k.lineTo(70, 50); k.lineTo(-70, 50); k.closePath(); k.fill(); k.stroke(); k.restore();
    k.strokeStyle = '#FFD23F'; k.lineWidth = 14; k.lineCap = 'round'; k.beginPath();
    for (x = 300; x <= 620; x += 8) { var yy = 470 + Math.sin(x / 26 + ph * 2) * 18; if (x === 300) k.moveTo(x, yy); else k.lineTo(x, yy); } k.stroke();
    k.strokeStyle = '#7B5CFF'; k.lineWidth = 8; k.beginPath(); for (var i = 0; i < 8; i++) k.lineTo(60 + i * 30, 70 + (i % 2) * 30 + Math.sin(ph) * 6); k.stroke();
    var s = 1 + Math.sin(ph * 2) * .05;
    k.save(); k.translate(480, 250); k.scale(s, s); k.rotate(-.06);
    k.font = '900 150px ' + SANS; k.textAlign = 'center'; k.textBaseline = 'middle';
    k.fillStyle = '#FF5DA2'; k.fillText('POP!', 10, 10); k.fillStyle = '#1C1C1C'; k.fillText('POP!', 0, 0);
    k.restore();
    txt(k, 'MEMPHIS · 1981', 480, 345, '800 24px ' + SANS, '#1C1C1C', 'center');
  };

  /* 8 玻璃拟态 */
  S['glass-ui'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#14142E'; k.fillRect(0, 0, W, H);
    [['#FF6EC7', 260, 200, 200], ['#5B8CFF', 700, 330, 230], ['#3BE8B0', 520, 120, 160]].forEach(function (b, n) {
      var x = b[1] + Math.cos(ph + n * 2) * 70, y = b[2] + Math.sin(ph + n * 2) * 50;
      var g1 = k.createRadialGradient(x, y, 0, x, y, b[3]); g1.addColorStop(0, b[0]); g1.addColorStop(1, 'rgba(20,20,46,0)');
      k.fillStyle = g1; k.fillRect(0, 0, W, H);
    });
    var cx = 220, cy = 120, cw = 520, ch = 300;
    rr(k, cx, cy, cw, ch, 28); k.fillStyle = 'rgba(255,255,255,.14)'; k.fill(); k.strokeStyle = 'rgba(255,255,255,.45)'; k.lineWidth = 1.5; k.stroke();
    var sh = k.createLinearGradient(cx, cy, cx + cw, cy + ch); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(.5, 'rgba(255,255,255,0)');
    rr(k, cx, cy, cw, ch, 28); k.fillStyle = sh; k.fill();
    k.fillStyle = 'rgba(255,255,255,.9)'; k.beginPath(); k.arc(cx + 56, cy + 58, 26, 0, TAU); k.fill();
    txt(k, 'Glass Studio', cx + 98, cy + 48, '700 26px ' + SANS, '#FFFFFF');
    txt(k, '毛玻璃 · 半透明 · 柔光', cx + 98, cy + 76, '500 18px ' + SANS, 'rgba(255,255,255,.75)');
    var on = eio(P(t % 3, .8, 1.2)) * (1 - eio(P(t % 3, 2.3, 2.7)));
    rr(k, cx + cw - 110, cy + 40, 76, 40, 20); k.fillStyle = 'rgba(255,255,255,' + (.2 + on * .5) + ')'; k.fill();
    k.fillStyle = '#FFFFFF'; k.beginPath(); k.arc(cx + cw - 90 + on * 36, cy + 60, 15, 0, TAU); k.fill();
    k.strokeStyle = '#FFFFFF'; k.lineWidth = 4; k.lineJoin = 'round'; k.beginPath();
    var pts = [0, .35, .25, .6, .45, .8, .7, .95], dp = eio(P(t, .3, 2.6)) * (1 - P(t, 5.5, 6));
    for (var i = 0; i < pts.length; i++) { var x = cx + 40 + i * 62, y = cy + 250 - pts[i] * 120; if (i / (pts.length - 1) > dp) break; if (i === 0) k.moveTo(x, y); else k.lineTo(x, y); }
    k.stroke();
    rr(k, cx + 40, cy + 120, 200, 12, 6); k.fillStyle = 'rgba(255,255,255,.35)'; k.fill();
  };

  /* 9 暗色终端 */
  var TERM = ['$ ai-video init --style neon', '> 读取素材 ............ ok', '> 语音转文字 .......... ok', '> 剪掉停顿 ............ 37 处', '> 生成动画 ............ 12 段', '> 渲染中'];
  S['dark-terminal'] = function (k, t) {
    k.fillStyle = '#0A0F0C'; k.fillRect(0, 0, W, H);
    k.fillStyle = '#101A14'; k.fillRect(0, 0, W, 44); [['#FF5F56', 30], ['#FFBD2E', 56], ['#27C93F', 82]].forEach(function (c) { k.fillStyle = c[0]; k.beginPath(); k.arc(c[1], 22, 8, 0, TAU); k.fill(); });
    txt(k, 'zsh — 120×36', 480, 23, '500 16px ' + MONO, '#5F7A68', 'center');
    var tt = t, y = 100, cursor = null;
    for (var i = 0; i < TERM.length; i++) {
      var st = .2 + i * .55, n = Math.floor(cl((tt - st) / .4) * TERM[i].length); if (tt < st) break;
      var s = TERM[i].slice(0, n), col = i === 0 ? '#E6FFE9' : '#39FF88';
      txt(k, s, 50, y, '500 26px ' + MONO, col); k.font = '500 26px ' + MONO; cursor = [50 + k.measureText(s).width + 4, y]; y += 46;
    }
    var pr = eio(P(t, 3.6, 5.2));
    if (t > 3.5) {
      var bars = 30, fill = Math.round(bars * pr), bar = '[' + '#'.repeat(fill) + '-'.repeat(bars - fill) + '] ' + Math.round(pr * 100) + '%';
      txt(k, bar, 50, y, '500 26px ' + MONO, '#39FF88'); k.font = '500 26px ' + MONO; cursor = [50 + k.measureText(bar).width + 4, y]; y += 46;
    }
    if (t > 5.25) { txt(k, '✓ 完成  output/final.mp4', 50, y, '700 26px ' + MONO, '#E6FFE9'); k.font = '700 26px ' + MONO; cursor = [50 + k.measureText('✓ 完成  output/final.mp4').width + 4, y]; }
    if (cursor && Math.floor(t * 3) % 2 === 0) { k.fillStyle = '#39FF88'; k.fillRect(cursor[0], cursor[1] - 14, 14, 28); }
    k.fillStyle = 'rgba(57,255,136,.03)'; for (var yy = 44; yy < H; yy += 4) k.fillRect(0, yy, W, 1);
  };

  /* 10 剪影落日 */
  S['silhouette-sunset'] = function (k, t) {
    var ph = t / C * TAU;
    var g1 = k.createLinearGradient(0, 0, 0, 330); g1.addColorStop(0, '#2B1A4A'); g1.addColorStop(.55, '#FF6B6B'); g1.addColorStop(1, '#FFB36B');
    k.fillStyle = g1; k.fillRect(0, 0, W, 330);
    var sy = 330 + Math.sin(ph) * 6;
    k.fillStyle = '#FFE08A'; k.beginPath(); k.arc(600, sy, 92, Math.PI, 0); k.fill();
    var g2 = k.createLinearGradient(0, 330, 0, H); g2.addColorStop(0, '#E8576B'); g2.addColorStop(1, '#3A1E45');
    k.fillStyle = g2; k.fillRect(0, 330, W, 210);
    for (var i = 0; i < 14; i++) { var w = (160 - i * 9) * (1 + .15 * Math.sin(ph * 2 + i)); k.fillStyle = 'rgba(255,224,138,' + (.7 - i * .045) + ')'; k.fillRect(600 - w / 2 + Math.sin(ph + i) * 6, 340 + i * 13, w, 4); }
    k.fillStyle = '#1A0F1F';
    k.beginPath(); k.moveTo(0, 330); k.quadraticCurveTo(120, 280, 260, 330); k.fill();
    k.lineWidth = 7; k.strokeStyle = '#1A0F1F'; k.beginPath(); k.moveTo(130, 320); k.quadraticCurveTo(150, 240, 128, 160); k.stroke();
    for (i = 0; i < 6; i++) { var a = -2.6 + i * .5 + Math.sin(ph + i) * .06; k.beginPath(); k.moveTo(128, 160); k.quadraticCurveTo(128 + Math.cos(a) * 50, 150 + Math.sin(a) * 30, 128 + Math.cos(a) * 90, 175 + Math.sin(a) * 40); k.lineWidth = 6; k.stroke(); }
    var bx = 380 + t * 18, by = 352 + Math.sin(ph * 2) * 3;
    k.beginPath(); k.moveTo(bx - 60, by); k.lineTo(bx + 60, by); k.lineTo(bx + 44, by + 14); k.lineTo(bx - 46, by + 14); k.fill();
    k.fillRect(bx - 4, by - 40, 8, 40); k.beginPath(); k.arc(bx, by - 48, 9, 0, TAU); k.fill();
    k.lineWidth = 3; k.beginPath(); k.moveTo(bx + 2, by - 30); k.lineTo(bx + 46, by + 22); k.stroke();
    for (i = 0; i < 6; i++) {
      var fx = ((t * 70 + 200) % 1200) - 200 - i * 34, fy = 120 + Math.abs(i - 2.5) * 16, fl = Math.sin(t * 9 + i) * 8;
      k.lineWidth = 3; k.beginPath(); k.moveTo(fx - 12, fy - fl); k.quadraticCurveTo(fx - 5, fy - 2, fx, fy); k.quadraticCurveTo(fx + 5, fy - 2, fx + 12, fy - fl); k.stroke();
    }
  };

  /* 11 朱墙落梅 */
  var PET = arr(34, 11, function (R) { return [R() * W, R(), .6 + R() * .8, R() * TAU, R()]; });
  S['vermilion-wall'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#F4EEE3'; k.fillRect(0, 0, W, 110);
    k.fillStyle = '#9E2A22'; k.fillRect(0, 150, W, 390);
    k.fillStyle = 'rgba(0,0,0,.06)'; for (var x = 0; x < W; x += 6) { var R = rng(x); k.fillRect(x, 150, 2, 390 * (.3 + R() * .7)); }
    k.fillStyle = '#4A2A1A'; k.fillRect(0, 140, W, 14);
    for (x = -20; x < W + 40; x += 40) {
      k.fillStyle = '#E8B52E'; k.beginPath(); k.ellipse(x, 120, 22, 30, 0, Math.PI, 0); k.lineTo(x + 22, 142); k.lineTo(x - 22, 142); k.fill();
      k.strokeStyle = '#B58712'; k.lineWidth = 3; k.beginPath(); k.moveTo(x + 20, 96); k.lineTo(x + 20, 142); k.stroke();
      k.fillStyle = '#C99418'; k.beginPath(); k.arc(x, 142, 10, 0, Math.PI); k.fill();
    }
    k.save(); k.translate(0, 0); k.rotate(Math.sin(ph) * .015);
    k.strokeStyle = 'rgba(40,10,10,.28)'; k.lineCap = 'round';
    [[[-20, 230], [180, 290], [330, 270], [430, 330]], [[180, 290], [230, 380], [210, 450]], [[330, 270], [380, 210]]].forEach(function (br, n) {
      k.lineWidth = 16 - n * 4; k.beginPath(); k.moveTo(br[0][0], br[0][1]); for (var i = 1; i < br.length; i++) k.lineTo(br[i][0], br[i][1]); k.stroke();
    });
    k.restore();
    PET.forEach(function (p) {
      var yy = ((p[1] * 600 + t * 60 * p[2]) % 620) - 40, xx = p[0] + Math.sin(t * 1.3 + p[3]) * 30;
      k.save(); k.translate(xx, yy); k.rotate(p[3] + t * p[2]);
      for (var i = 0; i < 5; i++) { k.fillStyle = p[4] > .3 ? '#F7C6CF' : '#FFFFFF'; k.beginPath(); k.ellipse(Math.cos(i * TAU / 5) * 6, Math.sin(i * TAU / 5) * 6, 6, 4, i * TAU / 5, 0, TAU); k.fill(); }
      k.fillStyle = '#E8B52E'; k.beginPath(); k.arc(0, 0, 2.5, 0, TAU); k.fill(); k.restore();
    });
    ['朱', '墙', '落', '梅'].forEach(function (c, n) { var a = eo(P(t, .5 + n * .25, 1.0 + n * .25)); k.globalAlpha = a; txt(k, c, 860, 230 + n * 64, '700 50px ' + SERIF, '#F8EBD8', 'center'); k.globalAlpha = 1; });
    k.strokeStyle = 'rgba(248,235,216,.5)'; k.lineWidth = 2; k.beginPath(); k.moveTo(812, 196); k.lineTo(812, 196 + 260 * eo(P(t, .4, 1.6))); k.stroke();
  };

  /* 12 等距小镇 */
  var BLD = [[1, 1, 2.2, '#F28C8C'], [2, 1, 1.3, '#FFD07A'], [1, 2, 1.0, '#8FD1C1'], [3, 3, 2.8, '#9DB4F2'], [4, 3, 1.4, '#F7A96B'], [3, 4, 1.1, '#C9A0F2'], [0, 4, 1.6, '#FFD07A'], [4, 0, 1.2, '#8FD1C1']];
  S['isometric-town'] = function (k, t) {
    k.fillStyle = '#E8F1E4'; k.fillRect(0, 0, W, H);
    var ox = 480, oy = 130, s = 46;
    function iso(x, y, z) { return [ox + (x - y) * s, oy + (x + y) * s * .5 - z * s]; }
    function quad(a, b, c, d, col) { k.fillStyle = col; k.beginPath(); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.lineTo(c[0], c[1]); k.lineTo(d[0], d[1]); k.closePath(); k.fill(); }
    for (var x = -1; x < 6; x++) for (var y = -1; y < 6; y++) { var road = (x === 2 || y === 2); quad(iso(x, y, 0), iso(x + 1, y, 0), iso(x + 1, y + 1, 0), iso(x, y + 1, 0), road ? '#B9BFC9' : ((x + y) % 2 ? '#BFE3B4' : '#B2DBA6')); }
    k.strokeStyle = '#FFFFFF'; k.lineWidth = 2; k.setLineDash([8, 8]);
    k.beginPath(); var a = iso(-1, 2.5, 0), b = iso(6, 2.5, 0); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); a = iso(2.5, -1, 0); b = iso(2.5, 6, 0); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.stroke(); k.setLineDash([]);
    var items = BLD.map(function (b, i) { return { x: b[0], y: b[1], h: b[2] * bk(P(t, .2 + i * .15, .8 + i * .15)) * (1 - eio(P(t, 5.4, 5.9))), c: b[3] }; });
    var cp = (t / C) % 1, car = { x: -1 + cp * 7, y: 2.15, car: 1 };
    items.push(car);
    items.sort(function (p, q) { return (p.x + p.y) - (q.x + q.y); });
    items.forEach(function (o) {
      if (o.car) {
        var c0 = iso(o.x, o.y, 0); k.fillStyle = '#E74C3C'; k.beginPath(); k.ellipse(c0[0], c0[1] + 8, 16, 9, 0, 0, TAU); k.fill();
        k.fillStyle = '#FFFFFF'; k.beginPath(); k.ellipse(c0[0] + 2, c0[1] + 4, 8, 5, 0, 0, TAU); k.fill(); return;
      }
      if (o.h <= 0.01) return;
      var X = o.x + .15, Y = o.y + .15, Wd = .7, h = o.h;
      quad(iso(X, Y + Wd, 0), iso(X + Wd, Y + Wd, 0), iso(X + Wd, Y + Wd, h), iso(X, Y + Wd, h), shade(o.c, -.18));
      quad(iso(X + Wd, Y, 0), iso(X + Wd, Y + Wd, 0), iso(X + Wd, Y + Wd, h), iso(X + Wd, Y, h), shade(o.c, -.32));
      quad(iso(X, Y, h), iso(X + Wd, Y, h), iso(X + Wd, Y + Wd, h), iso(X, Y + Wd, h), shade(o.c, .12));
      k.fillStyle = 'rgba(255,255,255,.75)';
      for (var z = .35; z < h - .2; z += .45) { var p0 = iso(X + .2, Y + Wd, z); k.fillRect(p0[0] - 10, p0[1] - 8, 8, 10); var p1 = iso(X + Wd, Y + .45, z); k.fillRect(p1[0] + 8, p1[1] - 10, 8, 10); }
    });
    [[0.5, 0.2], [4.4, 1.6], [0.3, 3.2]].forEach(function (tr) { var c = iso(tr[0], tr[1], 0); k.fillStyle = '#7A5230'; k.fillRect(c[0] - 3, c[1] - 18, 6, 18); k.fillStyle = '#4FAE6A'; k.beginPath(); k.arc(c[0], c[1] - 30, 18, 0, TAU); k.fill(); });
    txt(k, 'TINY TOWN · 等距小镇', 40, 500, '800 26px ' + SANS, '#3E5C47');
  };
  function shade(hex, a) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g2 = n >> 8 & 255, b = n & 255; function f(c) { return Math.round(a > 0 ? c + (255 - c) * a : c * (1 + a)); } return 'rgb(' + f(r) + ',' + f(g2) + ',' + f(b) + ')'; }

  /* 13 手绘笔记 */
  function wob(k, pts, boil, amp) { var R = rng(boil); k.beginPath(); pts.forEach(function (p, i) { var x = p[0] + (R() - .5) * amp, y = p[1] + (R() - .5) * amp; if (i === 0) k.moveTo(x, y); else k.lineTo(x, y); }); }
  function boxPts(x, y, w, h) { var o = []; for (var i = 0; i <= 10; i++) o.push([x + w * i / 10, y]); for (i = 0; i <= 6; i++) o.push([x + w, y + h * i / 6]); for (i = 10; i >= 0; i--) o.push([x + w * i / 10, y + h]); for (i = 6; i >= 0; i--) o.push([x, y + h * i / 6]); return o; }
  S['sketch-notes'] = function (k, t) {
    var boil = Math.floor(t * 8);
    k.fillStyle = '#FBF8F0'; k.fillRect(0, 0, W, H);
    k.strokeStyle = '#C9DCEF'; k.lineWidth = 1.5; for (var y = 60; y < H; y += 36) { k.beginPath(); k.moveTo(0, y); k.lineTo(W, y); k.stroke(); }
    k.strokeStyle = '#F2A3A3'; k.beginPath(); k.moveTo(70, 0); k.lineTo(70, H); k.stroke();
    txt(k, '做视频的三步', 110, 70, '700 40px ' + HAND, '#2B2B2B');
    k.strokeStyle = '#F2C14E'; k.lineWidth = 10; k.globalAlpha = .7; wob(k, [[106, 92], [210, 90], [330, 93]].slice(0, 1 + Math.ceil(2 * eo(P(t, .3, .8)))), boil, 3); k.stroke(); k.globalAlpha = 1;
    var boxes = [['想法', 110], ['原型', 390], ['发布', 670]];
    k.lineWidth = 3.5; k.strokeStyle = '#2B2B2B'; k.lineCap = 'round'; k.lineJoin = 'round';
    boxes.forEach(function (b, i) {
      var a = P(t, .6 + i * 1.1, 1.2 + i * 1.1); if (a <= 0) return;
      var pts = boxPts(b[1], 200, 180, 110); pts = pts.slice(0, Math.max(2, Math.ceil(pts.length * eo(a))));
      wob(k, pts, boil + i * 9, 4); k.stroke();
      if (a > .7) txt(k, b[0], b[1] + 90, 256, '700 40px ' + HAND, '#2B2B2B', 'center');
      if (i < 2) { var aa = eo(P(t, 1.2 + i * 1.1, 1.6 + i * 1.1)); if (aa > 0) { var x0 = b[1] + 192, x1 = x0 + 80 * aa; wob(k, [[x0, 255], [(x0 + x1) / 2, 250], [x1, 255]], boil + i, 3); k.stroke(); if (aa > .95) { wob(k, [[x1 - 14, 243], [x1, 255], [x1 - 14, 267]], boil + 5, 3); k.stroke(); } } }
    });
    var st = eo(P(t, 3.8, 4.3));
    if (st > 0) {
      k.save(); k.translate(860, 160); k.rotate(Math.sin(t * 2) * .1); k.strokeStyle = '#E25555'; k.lineWidth = 3.5;
      var sp = []; for (var i = 0; i <= 10; i++) { var r = i % 2 ? 16 : 36, an = -Math.PI / 2 + i * Math.PI / 5; sp.push([Math.cos(an) * r * st, Math.sin(an) * r * st]); } wob(k, sp, boil, 3); k.stroke(); k.restore();
    }
    if (t > 4.3) { txt(k, '先做出来，再慢慢改！', 110, 410, '700 36px ' + HAND, '#3A6EA5'); k.strokeStyle = '#3A6EA5'; k.lineWidth = 3; var w = 340 * eo(P(t, 4.5, 5.0)); wob(k, [[110, 440], [110 + w / 2, 446], [110 + w, 438]], boil, 3); k.stroke(); }
  };

  /* 14 黑板粉笔 */
  S['chalkboard'] = function (k, t) {
    k.fillStyle = '#7A4F2A'; k.fillRect(0, 0, W, H);
    k.fillStyle = '#2E4A3B'; k.fillRect(24, 24, W - 48, H - 48);
    DUST.forEach(function (d) { k.fillStyle = 'rgba(255,255,255,' + d[2] * .06 + ')'; k.fillRect(d[0], d[1], 2, 2); });
    function chalk(s, x, y, font, col, a0, a1) {
      var p = P(t, a0, a1); if (p <= 0) return; k.font = font; var w = k.measureText(s).width;
      k.save(); k.beginPath(); k.rect(x - 4, y - 60, (w + 8) * p, 120); k.clip(); txt(k, s, x, y, font, col); k.restore();
    }
    chalk('今天学什么？', 80, 100, '700 52px ' + HAND, '#F5F5EE', .2, 1.2);
    chalk('E = mc²', 80, 210, '700 64px ' + SERIF, '#FFE9A8', 1.3, 2.1);
    chalk('a² + b² = c²', 80, 310, '600 48px ' + SERIF, '#BFE8FF', 2.1, 2.9);
    var tp = eio(P(t, 2.8, 3.8));
    if (tp > 0) {
      k.strokeStyle = 'rgba(245,245,238,.9)'; k.lineWidth = 4; k.lineCap = 'round';
      var pts = [[600, 380], [840, 380], [600, 180], [600, 380]], segs = 3 * tp; k.beginPath(); k.moveTo(600, 380);
      for (var i = 0; i < 3; i++) { var f = cl(segs - i); if (f <= 0) break; k.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); } k.stroke();
      if (tp > .99) { txt(k, 'a', 575, 280, '600 34px ' + SERIF, '#BFE8FF'); txt(k, 'b', 715, 412, '600 34px ' + SERIF, '#BFE8FF'); txt(k, 'c', 735, 270, '600 34px ' + SERIF, '#BFE8FF'); k.strokeRect(600, 356, 24, 24); }
    }
    var ep = P(t, 4.9, 5.8);
    if (ep > 0) {
      var ex = lerp(-100, 1000, eio(ep));
      k.fillStyle = '#2E4A3B'; k.fillRect(24, 24, Math.max(0, ex - 24), H - 48);
      k.fillStyle = 'rgba(255,255,255,.06)'; k.fillRect(Math.max(24, ex - 160), 24, 160, H - 48);
      k.fillStyle = '#D9C7A3'; k.fillRect(ex, 220, 70, 120); k.fillStyle = '#5A5A5A'; k.fillRect(ex, 300, 70, 40);
    }
    k.fillStyle = '#F5F5EE'; k.fillRect(820, 492, 44, 10); k.fillStyle = '#F7B6B6'; k.fillRect(870, 492, 44, 10);
  };

  /* 15 报纸半调 */
  S['halftone-paper'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = '#ECE4D2'; k.fillRect(0, 0, W, H);
    txt(k, 'THE DAILY STYLE', 480, 58, '900 54px "Old English Text MT",Georgia,' + SERIF, '#151515', 'center');
    k.fillStyle = '#151515'; k.fillRect(40, 96, 880, 4); k.fillRect(40, 104, 880, 1.5);
    txt(k, 'VOL. 18 · 2026年12月5日 · 定价 1 元', 480, 124, '600 16px ' + SERIF, '#333', 'center');
    k.fillRect(40, 140, 880, 1.5);
    var cx = 220, cy = 330, R = 150;
    for (var y = cy - R; y <= cy + R; y += 12) for (var x = cx - R; x <= cx + R; x += 12) {
      var dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy); if (d > R) continue;
      var l = .5 + .5 * ((-dx * .5 - dy * .7) / R), w2 = .5 + .5 * Math.sin(d / 18 - ph * 2);
      var r = 5.6 * cl(1 - l * .85) * (.6 + .4 * w2); if (r < .4) continue;
      k.fillStyle = '#151515'; k.beginPath(); k.arc(x, y, r, 0, TAU); k.fill();
    }
    txt(k, '风格的力量', 420, 200, '900 58px ' + SERIF, '#151515');
    txt(k, '同样的模型，做出来为什么不一样', 420, 255, '600 22px ' + SERIF, '#333');
    k.fillStyle = '#9A917F';
    for (var c = 0; c < 2; c++) for (var i = 0; i < 8; i++) k.fillRect(420 + c * 250, 300 + i * 26, i === 7 ? 110 : 220, 8);
    var sp = P(t, 1.5, 1.8), so = 1 - P(t, 5.5, 6);
    if (sp > 0) {
      var sc = 1.6 - .6 * bk(sp);
      k.save(); k.globalAlpha = cl(sp * 2) * so * .9; k.translate(780, 450); k.rotate(-.18); k.scale(sc, sc);
      k.strokeStyle = '#C62828'; k.lineWidth = 6; k.strokeRect(-110, -40, 220, 80); k.strokeRect(-100, -30, 200, 60);
      txt(k, 'EXTRA!', 0, 2, '900 46px ' + SERIF, '#C62828', 'center'); k.restore();
    }
  };

  /* 16 卡通闯关 */
  var CLOUD = arr(5, 16, function (R, i) { return [R() * W, 50 + R() * 120, .6 + R() * .6]; });
  S['game-stage'] = function (k, t) {
    var g1 = k.createLinearGradient(0, 0, 0, H); g1.addColorStop(0, '#7FD3FF'); g1.addColorStop(1, '#D8F3FF');
    k.fillStyle = g1; k.fillRect(0, 0, W, H);
    CLOUD.forEach(function (c) { var x = ((c[0] - t * 30 * c[2]) % 1100 + 1100) % 1100 - 100; k.fillStyle = '#FFFFFF'; [[0, 0, 30], [30, -10, 38], [64, 0, 28]].forEach(function (b) { k.beginPath(); k.arc(x + b[0] * c[2], c[1] + b[1] * c[2], b[2] * c[2], 0, TAU); k.fill(); }); });
    function plat(x, y, w) { k.fillStyle = '#8B5A2B'; rr(k, x, y, w, 60, 12); k.fill(); k.fillStyle = '#5DBB46'; rr(k, x, y - 6, w, 24, 12); k.fill(); k.fillStyle = '#4AA036'; for (var i = 10; i < w - 10; i += 24) k.fillRect(x + i, y + 12, 12, 6); }
    plat(60, 430, 300); plat(420, 330, 200); plat(680, 230, 220);
    var cyc = t % 2, jp = cyc / 2, seg = Math.floor(t / 2), from = [[210, 430], [520, 330], [790, 230]][seg % 3], to = [[520, 330], [790, 230], [210, 430]][seg % 3];
    var hx = lerp(from[0], to[0], eio(P(jp, .1, .7))), base = lerp(from[1], to[1], eio(P(jp, .1, .7))), arc = Math.sin(Math.PI * P(jp, .1, .7)) * 110;
    var hy = base - arc - 36, land = P(jp, .7, .85), sqz = land > 0 && land < 1 ? Math.sin(land * Math.PI) * .25 : 0, pre = P(jp, 0, .1) < 1 ? Math.sin(P(jp, 0, .1) * Math.PI) * .2 : 0;
    var sx = 1 + sqz + pre, sy = 1 - sqz - pre + (arc > 20 ? .12 : 0);
    k.fillStyle = 'rgba(0,0,0,.15)'; k.beginPath(); k.ellipse(hx, base - 2, 28, 7, 0, 0, TAU); k.fill();
    k.save(); k.translate(hx, base); k.scale(sx, sy); k.translate(0, -36 - arc / sy);
    k.fillStyle = '#FF6B4A'; k.strokeStyle = '#2B1B12'; k.lineWidth = 4; rr(k, -30, -32, 60, 66, 22); k.fill(); k.stroke();
    k.fillStyle = '#FFFFFF'; k.beginPath(); k.arc(-10, -8, 9, 0, TAU); k.arc(12, -8, 9, 0, TAU); k.fill();
    k.fillStyle = '#2B1B12'; k.beginPath(); k.arc(-8, -7, 4, 0, TAU); k.arc(14, -7, 4, 0, TAU); k.fill(); k.restore();
    [[365, 250], [650, 150], [500, 200]].forEach(function (c, i) { var sw = Math.abs(Math.cos(t * 3 + i)); k.fillStyle = '#FFD23F'; k.strokeStyle = '#B8860B'; k.lineWidth = 4; k.beginPath(); k.ellipse(c[0], c[1] + Math.sin(t * 3 + i) * 6, 18 * sw + 3, 20, 0, 0, TAU); k.fill(); k.stroke(); });
    rr(k, 30, 26, 220, 54, 14); k.fillStyle = '#2B1B12'; k.fill(); txt(k, 'STAGE 1-1', 140, 54, '900 30px ' + SANS, '#FFD23F', 'center');
    var score = 100 * (Math.floor(t / 2) + 1) + Math.floor(eo(P(t % 2, .6, .9)) * 100);
    txt(k, 'SCORE ' + String(score).padStart(6, '0'), 930, 54, '900 30px ' + MONO, '#2B1B12', 'right');
  };

  /* 17 包豪斯构成 */
  var BH = { cr: '#F0E9DA', r: '#D7372B', b: '#1F4E9C', y: '#F2B705', k: '#1A1A1A' };
  var BTILE = [
    ['r', 'cr', 0, 0], ['k', 'y', 1, 1], ['b', 'cr', 2, 2], ['y', 'r', 0, 3],
    ['cr', 'b', 1, 2], ['y', 'k', 3, 0], ['r', 'y', 2, 1], ['cr', 'k', 0, 3],
    ['b', 'y', 2, 0], ['cr', 'r', 3, 3], ['k', 'cr', 1, 2], ['r', 'b', 0, 1]
  ];
  S['bauhaus-shapes'] = function (k, t) {
    var ph = t / C * TAU;
    k.fillStyle = BH.cr; k.fillRect(0, 0, W, H);
    k.fillStyle = 'rgba(60,40,20,.06)'; SPECK.forEach(function (s) { k.fillRect(s[0], s[1], s[2], s[2]); });
    txt(k, '包豪斯 · 几何构成', 60, 58, '900 30px ' + SANS, BH.k);
    txt(k, 'NO.17', 540, 58, '700 18px ' + MONO, BH.r, 'right');
    var T = 120, ox = 60, oy = 92;
    BTILE.forEach(function (d, i) {
      var c = i % 4, r = Math.floor(i / 4), x = ox + c * T, y = oy + r * T, dl = (c + r) * .08, turns = 0;
      for (var n = 0; n < 4; n++) turns += eio(P(t, .6 + n * 1.5 + dl, 1.1 + n * 1.5 + dl));
      k.fillStyle = BH[d[0]]; k.fillRect(x, y, T, T);
      k.save(); k.beginPath(); k.rect(x, y, T, T); k.clip();
      k.translate(x + T / 2, y + T / 2); k.rotate((d[3] + turns) * Math.PI / 2);
      k.fillStyle = BH[d[1]]; k.beginPath();
      if (d[2] === 0) { k.moveTo(-60, -60); k.arc(-60, -60, 120, 0, Math.PI / 2); k.closePath(); }
      else if (d[2] === 1) { k.arc(0, -60, 60, 0, Math.PI); k.closePath(); }
      else if (d[2] === 2) { k.arc(0, 0, 38 + 6 * Math.sin(ph * 2 + i), 0, TAU); }
      else { k.moveTo(-60, -60); k.lineTo(60, -60); k.lineTo(-60, 60); k.closePath(); }
      k.fill(); k.restore();
    });
    k.strokeStyle = BH.k; k.lineWidth = 4; k.strokeRect(ox, oy, T * 4, T * 3);
    var sx = 590;
    txt(k, 'BAUHAUS', sx, 120, '900 66px Futura,"Century Gothic",Helvetica,Arial,' + SANS, BH.k);
    var bw = 320 * eo(P(t, .2, .9)) * (1 - eio(P(t, 5.5, 5.95)));
    k.fillStyle = BH.k; k.fillRect(sx, 162, bw, 12);
    k.fillRect(sx + 18, 174, 4, 280);
    var cxr = 690 + Math.sin(ph) * 40;
    k.fillStyle = BH.r; k.beginPath(); k.arc(cxr, 262, 66, 0, TAU); k.fill();
    k.save(); k.translate(838, 270); k.rotate(ph / 4); k.fillStyle = BH.b; k.fillRect(-48, -48, 96, 96); k.restore();
    k.save(); k.translate(770, 392); k.rotate(-ph / 3); k.fillStyle = BH.y; k.beginPath();
    for (var v = 0; v < 3; v++) { var a = -Math.PI / 2 + v * TAU / 3; k[v ? 'lineTo' : 'moveTo'](Math.cos(a) * 62, Math.sin(a) * 62); }
    k.closePath(); k.fill(); k.restore();
    k.strokeStyle = BH.k; k.lineWidth = 3; k.beginPath(); k.moveTo(sx + 20, 454); k.lineTo(sx + 20 + 300 * eio(P(t, .8, 1.8)), 454); k.stroke();
    var lab = ['圆', '方', '三角'], li = Math.floor(t / 2);
    txt(k, '红 · 黄 · 蓝', sx + 40, 486, '700 26px ' + SANS, BH.k);
    k.globalAlpha = eo(P(t % 2, .1, .4)) * (1 - P(t % 2, 1.7, 1.95));
    rr(k, sx + 210, 470, 100, 34, 0); k.fillStyle = [BH.r, BH.b, BH.y][li]; k.fill();
    txt(k, lab[li], sx + 260, 488, '900 22px ' + SANS, li === 2 ? BH.k : BH.cr, 'center'); k.globalAlpha = 1;
    txt(k, 'FORM · COLOUR · GRID — 1919', 60, 498, '600 16px ' + MONO, BH.k);
  };

  /* 18 蜡笔童画 */
  var GRAIN = arr(2600, 18, function (R) { return [R() * W, R() * H, .8 + R() * 1.6]; });
  function cray(k, pts, col, w, seed, prog) {
    var n = Math.max(2, Math.ceil(pts.length * (prog === undefined ? 1 : cl(prog)))); if (prog !== undefined && prog <= 0) return;
    k.save(); k.strokeStyle = col; k.lineCap = 'round'; k.lineJoin = 'round';
    for (var j = 0; j < 4; j++) {
      var R = rng(seed * 13 + j); k.globalAlpha = .45 + R() * .3; k.lineWidth = w * (.35 + R() * .3);
      k.setLineDash([3 + R() * 9, 1 + R() * 2.5]); k.beginPath();
      for (var i = 0; i < n; i++) { var x = pts[i][0] + (R() - .5) * w * .7, y = pts[i][1] + (R() - .5) * w * .7; if (i) k.lineTo(x, y); else k.moveTo(x, y); }
      k.stroke();
    }
    k.restore();
  }
  function scrib(k, path, col, x0, y0, x1, y1, seed, prog, step) {
    if (prog <= 0) return; step = step || 9;
    k.save(); path(); k.clip(); var R = rng(seed), pts = [], rows = Math.ceil((y1 - y0) / step);
    var m = Math.ceil(rows * cl(prog));
    for (var i = 0; i <= m; i++) { var yy = y0 + i * step; pts.push([i % 2 ? x1 + 10 : x0 - 10, yy + (R() - .5) * 6]); }
    cray(k, pts, col, 10, seed); k.restore();
  }
  function ring(cx, cy, rx, ry, n) { var o = []; for (var i = 0; i <= n; i++) { var a = i / n * TAU; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }
  S['crayon-doodle'] = function (k, t) {
    var ph = t / C * TAU, boil = Math.floor(t * 8), out = 1 - eio(P(t, 5.45, 5.95));
    var CR = { p: '#FFFDF5', r: '#E8443A', y: '#FFC83D', b: '#4FA3E0', g: '#5DB84C', br: '#8A5A3B' };
    k.fillStyle = CR.p; k.fillRect(0, 0, W, H);
    scrib(k, function () { k.beginPath(); k.moveTo(0, 0); k.lineTo(W, 0); k.lineTo(W, 44); for (var x = W; x >= 0; x -= 40) k.lineTo(x, 44 + Math.sin(x / 50) * 8); k.closePath(); }, CR.b, 0, -4, W, 56, 3 + boil % 3, 1, 8);
    scrib(k, function () { k.beginPath(); k.moveTo(0, H); for (var x = 0; x <= W; x += 40) k.lineTo(x, 446 + Math.sin(x / 90) * 10); k.lineTo(W, H); k.closePath(); }, CR.g, 0, 430, W, H + 6, 5 + boil % 3, 1, 9);
    var sr = 52;
    k.save(); k.translate(840, 112); k.rotate(ph / 12);
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12, l = 78 + (i % 2) * 16 + Math.sin(ph * 2 + i) * 6; cray(k, [[Math.cos(a) * 64, Math.sin(a) * 64], [Math.cos(a) * l, Math.sin(a) * l]], i % 2 ? CR.r : CR.y, 9, i + boil * 3); }
    k.restore();
    scrib(k, function () { k.beginPath(); k.arc(840, 112, sr, 0, TAU); }, CR.y, 780, 56, 900, 168, 7 + boil % 2, 1, 7);
    cray(k, ring(840, 112, sr, sr, 24), CR.r, 8, 11 + boil);
    cray(k, [[822, 104], [826, 104]], CR.br, 8, 12 + boil); cray(k, [[852, 104], [856, 104]], CR.br, 8, 13 + boil);
    cray(k, [[822, 124], [839, 134], [858, 124]], CR.br, 7, 14 + boil);
    [[580, 88, 1], [690, 222, -1]].forEach(function (c, n) {
      var cx = c[0] + Math.sin(ph + n * 2) * 28 * c[2];
      var pts = []; for (var j = 0; j <= 30; j++) { var a = j / 30 * TAU; pts.push([cx + Math.cos(a) * (62 + Math.sin(a * 5) * 10), c[1] + Math.sin(a) * (26 + Math.sin(a * 5) * 6)]); }
      cray(k, pts, CR.b, 8, 20 + n + boil);
    });
    scrib(k, function () { k.beginPath(); k.rect(150, 300, 190, 146); }, CR.y, 150, 300, 340, 446, 31 + boil % 2, 1, 10);
    cray(k, [[150, 300], [340, 300], [340, 446], [150, 446], [150, 300]], CR.br, 9, 32 + boil);
    scrib(k, function () { k.beginPath(); k.moveTo(128, 302); k.lineTo(245, 206); k.lineTo(362, 302); k.closePath(); }, CR.r, 120, 200, 370, 304, 33 + boil % 2, 1, 8);
    cray(k, [[124, 302], [245, 204], [366, 302], [124, 302]], CR.br, 9, 34 + boil);
    scrib(k, function () { k.beginPath(); k.rect(220, 370, 50, 76); }, CR.br, 220, 370, 270, 446, 35 + boil % 2, 1, 7);
    scrib(k, function () { k.beginPath(); k.rect(176, 326, 46, 42); }, CR.b, 176, 326, 222, 368, 36 + boil % 2, 1, 7);
    cray(k, [[199, 326], [199, 368]], CR.br, 6, 37 + boil); cray(k, [[176, 347], [222, 347]], CR.br, 6, 38 + boil);
    scrib(k, function () { k.beginPath(); k.rect(426, 330, 26, 116); }, CR.br, 426, 330, 452, 446, 41 + boil % 2, 1, 7);
    var tp = []; for (var j = 0; j <= 36; j++) { var a2 = j / 36 * TAU; tp.push([439 + Math.cos(a2) * (66 + Math.sin(a2 * 6) * 9), 286 + Math.sin(a2) * (60 + Math.sin(a2 * 6) * 8)]); }
    scrib(k, function () { k.beginPath(); tp.forEach(function (p, i) { k[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); k.closePath(); }, CR.g, 370, 222, 510, 350, 42 + boil % 2, 1, 9);
    cray(k, tp, CR.g, 7, 43 + boil);
    var kx = 640, ky = 300, wave = Math.sin(ph * 3) * .5;
    cray(k, ring(kx, ky, 28, 28, 20), CR.br, 7, 50 + boil);
    cray(k, [[kx - 10, ky - 4], [kx - 8, ky - 4]], CR.br, 7, 51 + boil); cray(k, [[kx + 8, ky - 4], [kx + 10, ky - 4]], CR.br, 7, 52 + boil);
    cray(k, [[kx - 10, ky + 9], [kx, ky + 15], [kx + 10, ky + 9]], CR.r, 6, 53 + boil);
    cray(k, [[kx - 26, ky + 34], [kx + 26, ky + 34], [kx + 34, ky + 104], [kx - 34, ky + 104], [kx - 26, ky + 34]], CR.r, 9, 54 + boil);
    cray(k, [[kx - 14, ky + 104], [kx - 18, ky + 148]], CR.br, 8, 55 + boil); cray(k, [[kx + 14, ky + 104], [kx + 18, ky + 148]], CR.br, 8, 56 + boil);
    cray(k, [[kx - 26, ky + 44], [kx - 66, ky + 74]], CR.br, 8, 57 + boil);
    var ax = kx + 26 + Math.cos(-.9 + wave) * 50, ay = ky + 44 + Math.sin(-.9 + wave) * 50;
    cray(k, [[kx + 26, ky + 44], [ax, ay]], CR.br, 8, 58 + boil);
    cray(k, ring(ax + 4, ay - 8, 8, 8, 10), CR.br, 6, 59 + boil);
    [[560, 432, CR.r], [740, 440, CR.b], [820, 430, CR.y], [890, 446, CR.r]].forEach(function (f, n) {
      var gp = bk(P(t, 1.6 + n * .3, 2.2 + n * .3)) * out; if (gp <= .02) return;
      var top = f[1] - 54 * gp; cray(k, [[f[0], f[1]], [f[0] + Math.sin(ph + n) * 4, top]], CR.g, 6, 60 + n + boil);
      for (var p = 0; p < 5; p++) { var a3 = p * TAU / 5 + ph * .5; cray(k, ring(f[0] + Math.cos(a3) * 11 * gp, top + Math.sin(a3) * 11 * gp, 8 * gp, 8 * gp, 10), f[2], 7, 70 + p + n * 5 + boil); }
      cray(k, ring(f[0], top, 4 * gp, 4 * gp, 8), CR.y, 6, 90 + n + boil);
    });
    [[300, 178], [360, 160]].forEach(function (b, n) {
      var bx = b[0] + Math.sin(ph + n) * 20, by = b[1] + Math.cos(ph * 2 + n) * 8, fl = Math.sin(ph * 6 + n) * 8;
      cray(k, [[bx - 18, by - 4 - fl], [bx, by], [bx + 18, by - 4 - fl]], CR.br, 5, 95 + n + boil);
    });
    var title = '今天天气真好！', tn = Math.floor(title.length * P(t, .3, 1.8) + .001);
    if (tn > 0 && out > 0) {
      var s = title.slice(0, tn); k.save(); k.globalAlpha = out;
      k.font = '700 56px ' + HAND; k.textAlign = 'left'; k.textBaseline = 'middle';
      var R = rng(200 + boil % 3);
      for (var q = 0; q < 3; q++) { k.fillStyle = q === 2 ? CR.r : 'rgba(232,68,58,.45)'; k.fillText(s, 60 + (R() - .5) * 3, 102 + (R() - .5) * 3); }
      k.restore();
      if (tn === title.length) { var uw = 330 * eo(P(t, 1.8, 2.3)); if (out > .35) cray(k, [[62, 148], [62 + uw / 2, 154], [62 + uw, 146]], CR.b, 8, 210 + boil); }
    }
    k.fillStyle = CR.p; GRAIN.forEach(function (d) { k.fillRect(d[0], d[1], d[2], d[2]); });
    rr(k, 700, 492, 240, 40, 8); k.fillStyle = CR.p; k.fill(); cray(k, [[700, 492], [940, 492], [940, 532], [700, 532], [700, 492]], CR.br, 5, 300 + boil);
    txt(k, '我的画 · 小班美术课', 820, 513, '700 22px ' + HAND, CR.br, 'center');
  };

  /* 19 剪纸窗花 */
  var PCK = { bg: '#F6EDDC', r: '#C8161D', dr: '#8E0E14', gd: '#E2B33C', pk: '#F29B8F' };
  var PCF = null, PCC = null;
  var PLUM = arr(16, 27, function (R) { return [R() * W, R(), R() < .5 ? 1 : 2, R() * TAU, 7 + R() * 7, R() < .7 ? PCK.r : PCK.pk]; });
  function pcPetal(x, r0, len, wid) { x.beginPath(); x.moveTo(r0, 0); x.quadraticCurveTo(r0 + len * .5, wid, r0 + len, 0); x.quadraticCurveTo(r0 + len * .5, -wid, r0, 0); x.closePath(); x.fill(); }
  function pcCorner() {
    var c = document.createElement('canvas'); c.width = 130; c.height = 130; var x = c.getContext('2d');
    x.fillStyle = PCK.r; x.beginPath(); x.moveTo(0, 0); x.lineTo(130, 0); x.lineTo(0, 130); x.closePath(); x.fill();
    x.globalCompositeOperation = 'destination-out';
    for (var i = 0; i < 10; i++) { x.beginPath(); x.moveTo(130 - 13 * i, 13 * i); x.lineTo(130 - 13 * (i + 1), 13 * (i + 1)); x.lineTo(130 - 13 * i - 6.5 - 7, 13 * i + 6.5 - 7); x.closePath(); x.fill(); }
    x.beginPath(); x.arc(0, 0, 58, 0, Math.PI / 2); x.arc(0, 0, 50, Math.PI / 2, 0, true); x.closePath(); x.fill();
    [15, 30, 60, 75].forEach(function (d) { var a = d / 180 * Math.PI; x.beginPath(); x.arc(Math.cos(a) * 80, Math.sin(a) * 80, 5, 0, TAU); x.fill(); });
    x.save(); x.rotate(Math.PI / 4); pcPetal(x, 66, 26, 9); x.restore();
    x.beginPath(); x.arc(0, 0, 22, 0, Math.PI / 2); x.arc(0, 0, 16, Math.PI / 2, 0, true); x.closePath(); x.fill();
    return c;
  }
  S['paper-cut'] = function (k, t) {
    var ph = t / C * TAU, sin = eo(P(t, 0, .35)), out = 1 - eio(P(t, 5.5, 5.95)), sa = sin * out, cp = eio(P(t, .4, 2.6));
    k.fillStyle = PCK.bg; k.fillRect(0, 0, W, H);
    k.strokeStyle = 'rgba(142,14,20,.06)'; k.lineWidth = 2;
    for (var d = -540; d < W; d += 48) { k.beginPath(); k.moveTo(d, 0); k.lineTo(d + 540, 540); k.moveTo(d, 540); k.lineTo(d + 540, 0); k.stroke(); }
    k.fillStyle = 'rgba(120,60,30,.08)'; SPECK.forEach(function (s) { k.fillRect(s[0], s[1], s[2], s[2]); });
    if (!PCC) PCC = pcCorner();
    [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].forEach(function (c) { k.save(); k.translate(c[0], c[1]); k.scale(c[2], c[3]); k.drawImage(PCC, 0, 0); k.restore(); });
    PLUM.forEach(function (p) {
      var yy = ((p[1] * 620 + t * 620 / C * p[2]) % 620) - 40, xx = p[0] + Math.sin(ph + p[3]) * 26;
      var dx = Math.max(0, 580 - xx, xx - 940), dy = Math.max(0, 270 - yy, yy - 485), fa = cl(Math.sqrt(dx * dx + dy * dy) / 30);
      if (fa <= 0) return;
      k.save(); k.globalAlpha = fa; k.translate(xx, yy); k.rotate(p[3] + ph * (p[2] === 1 ? 1 : -1)); k.fillStyle = p[5];
      for (var i = 0; i < 5; i++) { k.beginPath(); k.arc(Math.cos(i * TAU / 5) * p[4] * .55, Math.sin(i * TAU / 5) * p[4] * .55, p[4] * .5, 0, TAU); k.fill(); }
      k.fillStyle = PCK.bg; k.beginPath(); k.arc(0, 0, p[4] * .22, 0, TAU); k.fill(); k.restore();
    });
    if (!PCF) { PCF = document.createElement('canvas'); PCF.width = 440; PCF.height = 440; }
    var x = PCF.getContext('2d');
    function on(a) { var dd = ((a + Math.PI / 2) % TAU + TAU) % TAU; return dd <= cp * TAU + 1e-6; }
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 440, 440); x.globalCompositeOperation = 'source-over';
    x.translate(220, 220); x.fillStyle = PCK.r; x.beginPath(); x.arc(0, 0, 206, 0, TAU); x.fill();
    var i, a;
    for (i = 0; i < 32; i++) { a = i * TAU / 32; if (!on(a)) continue; x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(Math.cos(a) * 206, Math.sin(a) * 206, 11, 0, TAU); x.fill(); }
    for (i = 0; i < 24; i++) { a = i * TAU / 24 + TAU / 48; if (!on(a)) continue; x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(Math.cos(a) * 180, Math.sin(a) * 180, 5.5, 0, TAU); x.fill(); }
    for (i = 0; i < 32; i++) {
      a = i * TAU / 32; if (!on(a)) continue; var st = TAU / 32; x.globalCompositeOperation = 'destination-out'; x.beginPath();
      x.moveTo(Math.cos(a) * 58, Math.sin(a) * 58); x.lineTo(Math.cos(a + st / 2) * 74, Math.sin(a + st / 2) * 74); x.lineTo(Math.cos(a + st) * 58, Math.sin(a + st) * 58); x.closePath(); x.fill();
    }
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4; if (on(a)) { x.save(); x.rotate(a); x.globalCompositeOperation = 'destination-out'; pcPetal(x, 82, 76, 28); x.globalCompositeOperation = 'source-over'; x.fillStyle = PCK.r; pcPetal(x, 100, 42, 9); x.restore(); }
      var b = a + Math.PI / 8; if (on(b)) {
        x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(Math.cos(b) * 146, Math.sin(b) * 146, 17, 0, TAU); x.fill();
        x.globalCompositeOperation = 'source-over'; x.fillStyle = PCK.r; x.beginPath(); x.arc(Math.cos(b) * 153, Math.sin(b) * 153, 14, 0, TAU); x.fill();
      }
    }
    x.globalCompositeOperation = 'source-over';
    var cx = 300, cy = 285, sc = .9 + .1 * sin, rot = ph / 8;
    if (sa > 0) {
      k.save(); k.globalAlpha = sa; k.translate(cx, cy); k.scale(sc, sc);
      k.shadowColor = 'rgba(110,40,10,.25)'; k.shadowBlur = 6; k.shadowOffsetY = 3;
      k.fillStyle = PCK.gd; k.beginPath(); k.arc(0, 0, 194, 0, TAU); k.fill();
      k.shadowColor = 'rgba(110,20,20,.38)'; k.shadowBlur = 14; k.shadowOffsetX = 6; k.shadowOffsetY = 8;
      k.rotate(rot); k.drawImage(PCF, -220, -220); k.rotate(-rot);
      k.shadowColor = 'rgba(0,0,0,0)';
      k.fillStyle = PCK.r; k.beginPath(); k.arc(0, 0, 50, 0, TAU); k.fill();
      k.strokeStyle = PCK.gd; k.lineWidth = 3; k.beginPath(); k.arc(0, 0, 43, 0, TAU); k.stroke();
      txt(k, '春', 0, 3, '900 52px ' + SERIF, PCK.gd, 'center');
      k.restore();
    }
    var so = P(t, .3, .45) * (1 - P(t, 2.6, 2.9));
    if (so > 0) {
      var sa2 = cp * TAU - Math.PI / 2 + rot, sx = cx + Math.cos(sa2) * 226 * sc, sy = cy + Math.sin(sa2) * 226 * sc, op = .28 * Math.abs(Math.sin(t * 14));
      k.save(); k.globalAlpha = so; k.translate(sx, sy); k.rotate(sa2 + Math.PI / 2);
      [-1, 1].forEach(function (s) {
        k.save(); k.rotate(s * op);
        k.fillStyle = PCK.dr; k.beginPath(); k.moveTo(-4, s * 3); k.lineTo(40, 0); k.lineTo(-4, -s * 2); k.closePath(); k.fill();
        k.strokeStyle = PCK.gd; k.lineWidth = 4; k.beginPath(); k.ellipse(-16, s * 9, 9, 6, 0, 0, TAU); k.stroke(); k.restore();
      });
      k.fillStyle = PCK.gd; k.beginPath(); k.arc(0, 0, 3, 0, TAU); k.fill(); k.restore();
    }
    var sw = Math.sin(ph * 2) * .06, fx = 760, fy = 34;
    k.strokeStyle = PCK.dr; k.lineWidth = 2; k.beginPath(); k.moveTo(fx, 0); k.lineTo(fx, fy); k.stroke();
    k.save(); k.translate(fx, fy); k.rotate(sw);
    k.shadowColor = 'rgba(110,20,20,.3)'; k.shadowBlur = 10; k.shadowOffsetX = 4; k.shadowOffsetY = 6;
    k.fillStyle = PCK.r; k.beginPath(); k.moveTo(0, 0); k.lineTo(96, 96); k.lineTo(0, 192); k.lineTo(-96, 96); k.closePath(); k.fill();
    k.shadowColor = 'rgba(0,0,0,0)';
    k.strokeStyle = PCK.gd; k.lineWidth = 2.5; k.beginPath(); k.moveTo(0, 18); k.lineTo(78, 96); k.lineTo(0, 174); k.lineTo(-78, 96); k.closePath(); k.stroke();
    k.fillStyle = PCK.bg;
    for (i = 1; i < 8; i++) { var q = i / 8; [[q * 96, q * 96], [96 - q * 96, 96 + q * 96], [-q * 96 + 0, 192 - q * 96], [-96 + q * 96, 96 - q * 96]].forEach(function (p) { var mx = p[0] * .86, my = 96 + (p[1] - 96) * .86; k.beginPath(); k.arc(mx, my, 3, 0, TAU); k.fill(); }); }
    txt(k, '福', 0, 100, '900 84px ' + SERIF, PCK.gd, 'center');
    k.strokeStyle = PCK.gd; k.lineWidth = 2; k.beginPath(); k.moveTo(0, 192); k.lineTo(0, 210); k.stroke();
    k.fillStyle = PCK.r; k.beginPath(); k.moveTo(-6, 210); k.lineTo(6, 210); k.lineTo(9, 244); k.lineTo(-9, 244); k.closePath(); k.fill();
    k.restore();
    var title = '剪纸窗花';
    for (i = 0; i < 4; i++) {
      var tp = bk(P(t, .7 + i * .22, 1.1 + i * .22)) * out; if (tp <= 0) continue;
      k.save(); k.globalAlpha = cl(tp); k.translate(652 + i * 72, 330); k.scale(tp, tp); txt(k, title[i], 0, 0, '900 68px ' + SERIF, PCK.r, 'center'); k.restore();
    }
    var lw = 300 * eo(P(t, 1.5, 2.3)) * out;
    k.fillStyle = PCK.gd; k.fillRect(760 - lw / 2, 376, lw, 3); k.fillRect(760 - lw / 2, 382, lw, 1.5);
    k.globalAlpha = eo(P(t, 2.0, 2.6)) * out; txt(k, '一把剪刀 · 一张红纸 · 满窗春意', 760, 412, '600 21px ' + SERIF, PCK.dr, 'center'); k.globalAlpha = 1;
    var sp = bk(P(t, 2.6, 3.0)) * out;
    if (sp > 0) { k.save(); k.globalAlpha = cl(sp); k.translate(868, 458); k.scale(sp, sp); k.rotate(-.06); k.fillStyle = PCK.r; k.fillRect(-22, -22, 44, 44); txt(k, '剪', 0, 2, '700 28px ' + SERIF, PCK.bg, 'center'); k.restore(); }
  };

  /* 20 蓝图图纸 */
  var BPK = { bg: '#1B4F8C', dk: '#123A6B', w: '#F2F7FF', c: '#8FD3FF', o: '#FFB347' };
  function bpGear(k, cx, cy, z, r, ang, holes) {
    var s = TAU / z, ri = r - 9, ro = r + 9;
    k.beginPath();
    for (var i = 0; i < z; i++) {
      var a = ang + i * s, pts = [[ri, a - s * .5], [ri, a - s * .27], [ro, a - s * .14], [ro, a + s * .14], [ri, a + s * .27]];
      pts.forEach(function (p, j) { var x = cx + Math.cos(p[1]) * p[0], y = cy + Math.sin(p[1]) * p[0]; if (i === 0 && j === 0) k.moveTo(x, y); else k.lineTo(x, y); });
    }
    k.closePath(); k.fillStyle = 'rgba(143,211,255,.08)'; k.fill(); k.strokeStyle = BPK.w; k.lineWidth = 2.4; k.stroke();
    k.beginPath(); k.arc(cx, cy, r * .3, 0, TAU); k.stroke();
    k.beginPath(); k.arc(cx, cy, r * .14, 0, TAU); k.stroke();
    k.save(); k.translate(cx, cy); k.rotate(ang); k.strokeRect(r * .1, -r * .05, r * .08, r * .1); k.restore();
    k.lineWidth = 1.6;
    for (i = 0; i < holes; i++) { var b = ang + i * TAU / holes + s / 2; k.beginPath(); k.arc(cx + Math.cos(b) * r * .6, cy + Math.sin(b) * r * .6, r * .14, 0, TAU); k.stroke(); }
    k.save(); k.setLineDash([12, 4, 2, 4]); k.strokeStyle = BPK.c; k.lineWidth = 1;
    k.beginPath(); k.arc(cx, cy, r, 0, TAU); k.stroke();
    k.beginPath(); k.moveTo(cx - r - 26, cy); k.lineTo(cx + r + 26, cy); k.moveTo(cx, cy - r - 26); k.lineTo(cx, cy + r + 26); k.stroke(); k.restore();
  }
  function bpArrow(k, x, y, dir) { k.beginPath(); k.moveTo(x, y); k.lineTo(x - dir * 10, y - 4); k.lineTo(x - dir * 10, y + 4); k.closePath(); k.fill(); }
  S['blueprint'] = function (k, t) {
    var ph = t / C * TAU;
    var bg = k.createRadialGradient(480, 270, 80, 480, 270, 620); bg.addColorStop(0, BPK.bg); bg.addColorStop(1, BPK.dk);
    k.fillStyle = bg; k.fillRect(0, 0, W, H);
    k.lineWidth = 1;
    for (var x = 0; x <= W; x += 20) { k.strokeStyle = x % 100 ? 'rgba(242,247,255,.06)' : 'rgba(242,247,255,.14)'; k.beginPath(); k.moveTo(x + .5, 0); k.lineTo(x + .5, H); k.stroke(); }
    for (var y = 0; y <= H; y += 20) { k.strokeStyle = y % 100 ? 'rgba(242,247,255,.06)' : 'rgba(242,247,255,.14)'; k.beginPath(); k.moveTo(0, y + .5); k.lineTo(W, y + .5); k.stroke(); }
    k.strokeStyle = BPK.w; k.lineWidth = 2; k.strokeRect(20, 20, 920, 500); k.globalAlpha = .5; k.lineWidth = 1; k.strokeRect(28, 28, 904, 484); k.globalAlpha = 1;
    txt(k, '传动装置设计图', 50, 64, '700 34px ' + SANS, BPK.w);
    txt(k, 'BLUEPRINT · DWG NO. FC-19 · UNIT: mm', 50, 100, '500 15px ' + MONO, BPK.c);
    var th = -0.6109, w = (TAU / 3) / C, ax = 250, ay = 330, bx = ax + Math.cos(th) * 180, by = ay + Math.sin(th) * 180;
    bpGear(k, ax, ay, 18, 108, th + w * t, 6);
    bpGear(k, bx, by, 12, 72, th + Math.PI - Math.PI / 12 - w * 1.5 * t, 4);
    k.strokeStyle = BPK.o; k.fillStyle = BPK.o; k.lineWidth = 1.5;
    k.beginPath(); k.moveTo(ax + Math.cos(3.49) * 118, ay + Math.sin(3.49) * 118); k.lineTo(110, 250); k.lineTo(50, 250); k.stroke();
    txt(k, 'Ø216 · Z18', 50, 238, '600 15px ' + MONO, BPK.o);
    k.beginPath(); k.moveTo(bx + Math.cos(-1.05) * 82, by + Math.sin(-1.05) * 82); k.lineTo(470, 128); k.lineTo(560, 128); k.stroke();
    txt(k, 'Z12 · i=1.5', 472, 116, '600 15px ' + MONO, BPK.o);
    k.save(); k.setLineDash([6, 6]); k.lineDashOffset = -t * 20; k.beginPath(); k.arc(ax, ay, 140, 2.2, 2.9); k.stroke(); k.restore();
    var ea = 2.9; k.save(); k.translate(ax + Math.cos(ea) * 140, ay + Math.sin(ea) * 140); k.rotate(ea + Math.PI / 2); bpArrow(k, 0, 0, 1); k.restore();
    var hx = 300 + 150 * Math.sin(ph), hy = 330 + 90 * Math.sin(ph * 2);
    k.strokeStyle = BPK.o; k.lineWidth = 1.5; k.beginPath(); k.moveTo(hx - 16, hy); k.lineTo(hx - 5, hy); k.moveTo(hx + 5, hy); k.lineTo(hx + 16, hy); k.moveTo(hx, hy - 16); k.lineTo(hx, hy - 5); k.moveTo(hx, hy + 5); k.lineTo(hx, hy + 16); k.stroke();
    k.beginPath(); k.arc(hx, hy, 5, 0, TAU); k.stroke();
    rr(k, 40, 474, 232, 32, 4); k.fillStyle = 'rgba(18,58,107,.85)'; k.fill(); k.strokeStyle = BPK.c; k.lineWidth = 1; k.stroke();
    txt(k, 'X ' + ((hx - 40) * .5).toFixed(2).padStart(6, ' ') + '  Y ' + ((540 - hy) * .5).toFixed(2), 54, 491, '500 15px ' + MONO, BPK.c);
    var dp = eio(P(t, .3, 2.4)), out = 1 - eio(P(t, 5.4, 5.9)), y0 = 250;
    var SEG = [[560, 60, 28], [620, 110, 46], [730, 40, 60], [770, 100, 40], [870, 50, 24]];
    if (dp > 0 && out > 0) {
      var ex = 545 + 395 * dp;
      k.save(); k.globalAlpha = out; k.beginPath(); k.rect(530, 140, ex - 530, 230); k.clip();
      k.save(); k.setLineDash([16, 4, 3, 4]); k.strokeStyle = BPK.c; k.lineWidth = 1; k.beginPath(); k.moveTo(545, y0); k.lineTo(935, y0); k.stroke(); k.restore();
      k.strokeStyle = BPK.w; k.lineWidth = 2.2;
      SEG.forEach(function (s) { k.strokeRect(s[0], y0 - s[2], s[1], s[2] * 2); });
      k.beginPath(); k.moveTo(560, y0 - 22); k.lineTo(566, y0 - 28); k.moveTo(560, y0 + 22); k.lineTo(566, y0 + 28); k.moveTo(920, y0 - 18); k.lineTo(914, y0 - 24); k.moveTo(920, y0 + 18); k.lineTo(914, y0 + 24); k.stroke();
      rr(k, 645, y0 - 12, 60, 24, 12); k.stroke();
      k.save(); k.beginPath(); k.rect(730, y0, 40, 60); k.clip(); k.strokeStyle = BPK.c; k.lineWidth = 1;
      for (var hh = -60; hh < 60; hh += 8) { k.beginPath(); k.moveTo(730 + hh, y0 + 60); k.lineTo(790 + hh, y0); k.stroke(); } k.restore();
      k.restore();
      if (dp < 1) { k.save(); k.shadowColor = BPK.c; k.shadowBlur = 14; k.fillStyle = BPK.c; k.fillRect(ex - 1.5, 150, 3, 210); k.restore(); }
    }
    var da = eo(P(t, 2.2, 2.9)) * out;
    if (da > 0) {
      k.save(); k.globalAlpha = da; k.strokeStyle = BPK.w; k.fillStyle = BPK.w; k.lineWidth = 1.2;
      k.beginPath(); k.moveTo(560, y0 + 32); k.lineTo(560, 352); k.moveTo(920, y0 + 28); k.lineTo(920, 352); k.moveTo(560, 345); k.lineTo(920, 345); k.stroke();
      bpArrow(k, 560, 345, -1); bpArrow(k, 920, 345, 1);
      k.fillStyle = BPK.dk; k.fillRect(714, 334, 52, 22);
      txt(k, String(Math.round(360 * eo(P(t, 2.3, 3.1)))), 740, 345, '600 17px ' + MONO, BPK.w, 'center');
      k.beginPath(); k.moveTo(750, y0 - 60); k.lineTo(790, 168); k.lineTo(880, 168); k.stroke();
      txt(k, 'Ø120 h7', 794, 157, '600 15px ' + MONO, BPK.w);
      k.strokeStyle = BPK.o; k.beginPath(); k.moveTo(675, y0 - 6); k.lineTo(640, 168); k.lineTo(548, 168); k.stroke();
      txt(k, '键槽 60×12', 548, 157, '600 15px ' + SANS, BPK.o);
      k.restore();
    }
    var tx = 600, ty = 400; k.strokeStyle = BPK.w; k.lineWidth = 1.5; k.strokeRect(tx, ty, 320, 100);
    k.beginPath(); k.moveTo(tx, ty + 40); k.lineTo(tx + 320, ty + 40); k.moveTo(tx, ty + 70); k.lineTo(tx + 320, ty + 70); k.moveTo(tx + 200, ty); k.lineTo(tx + 200, ty + 40); k.moveTo(tx + 160, ty + 40); k.lineTo(tx + 160, ty + 100); k.stroke();
    txt(k, '齿轮传动轴', tx + 14, ty + 21, '700 20px ' + SANS, BPK.w);
    txt(k, 'FC-19', tx + 260, ty + 21, '700 18px ' + MONO, BPK.c, 'center');
    txt(k, '比例 1:2', tx + 14, ty + 56, '500 15px ' + SANS, BPK.w); txt(k, '材料 45 钢', tx + 174, ty + 56, '500 15px ' + SANS, BPK.w);
    txt(k, '设计 非常AI', tx + 14, ty + 86, '500 15px ' + SANS, BPK.w); txt(k, '2026.12.13', tx + 174, ty + 86, '500 15px ' + MONO, BPK.w);
    var sp = bk(P(t, 3.2, 3.6)) * out;
    if (sp > 0) {
      k.save(); k.globalAlpha = cl(sp) * .9; k.translate(842, 392); k.rotate(-.18); k.scale(1.6 - .6 * sp, 1.6 - .6 * sp);
      k.strokeStyle = BPK.o; k.lineWidth = 3; k.strokeRect(-50, -18, 100, 36); k.lineWidth = 1; k.strokeRect(-45, -13, 90, 26);
      txt(k, '已审核', 0, 1, '900 20px ' + SANS, BPK.o, 'center'); k.restore();
    }
  };

  /* 21 复古科幻 */
  var AT = { bg: '#14414F', dk: '#0D2D38', o: '#E8622C', cr: '#F6E7C4', y: '#F2B134', m: '#7FBFB0' };
  var ATS = arr(46, 41, function (R, i) { return [40 + R() * 880, 40 + R() * 360, i < 9 ? 1 : 0, 1 + R() * 1.8, R() * TAU, 9 + R() * 10]; });
  var ATG = arr(700, 43, function (R) { return [R() * W, R() * H, .8 + R() * 1.6, R() < .5 ? 'rgba(246,231,196,.10)' : 'rgba(13,45,56,.14)']; });
  var ATC = arr(13, 47, function (R, i) { return [60 + i * 70 + R() * 30, 446 + R() * 22, 12 + R() * 18]; });
  function atStar(k, x, y, r, n, inr) { k.beginPath(); for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * inr : r; k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } k.closePath(); k.fill(); }
  function atGround(x) { return 428 + Math.sin(x / 150 + .6) * 12 + Math.sin(x / 61) * 4; }
  function atRocket(k, t) {
    for (var i = 0; i < 3; i++) {
      var fl = 1 + .22 * Math.sin(t * TAU * 4 + i * 1.7);
      k.fillStyle = [AT.o, AT.y, AT.cr][i]; k.beginPath(); k.moveTo(-42, -13 + i * 4); k.quadraticCurveTo(-64 + i * 7, -13 + i * 4, (-100 + i * 18) * fl, 0); k.quadraticCurveTo(-64 + i * 7, 13 - i * 4, -42, 13 - i * 4); k.fill();
    }
    k.fillStyle = AT.o;
    k.beginPath(); k.moveTo(-14, -15); k.quadraticCurveTo(-44, -22, -58, -42); k.quadraticCurveTo(-58, -18, -42, -9); k.closePath(); k.fill();
    k.beginPath(); k.moveTo(-14, 15); k.quadraticCurveTo(-44, 22, -58, 42); k.quadraticCurveTo(-58, 18, -42, 9); k.closePath(); k.fill();
    k.fillStyle = AT.cr; k.beginPath(); k.moveTo(66, 0); k.bezierCurveTo(34, -27, -18, -25, -46, -11); k.lineTo(-46, 11); k.bezierCurveTo(-18, 25, 34, 27, 66, 0); k.fill();
    k.save(); k.clip();
    k.fillStyle = AT.o; k.fillRect(38, -30, 40, 60); k.fillRect(-36, -30, 7, 60);
    k.fillStyle = 'rgba(13,45,56,.20)'; k.fillRect(-60, 7, 140, 30); k.restore();
    k.fillStyle = AT.dk; k.beginPath(); k.arc(16, -2, 10, 0, TAU); k.fill();
    k.fillStyle = AT.m; k.beginPath(); k.arc(16, -2, 7, 0, TAU); k.fill();
    k.fillStyle = AT.y; k.beginPath(); k.moveTo(-56, -2.5); k.lineTo(-10, -3); k.lineTo(-4, 0); k.lineTo(-10, 3); k.lineTo(-56, 2.5); k.closePath(); k.fill();
  }
  S['retro-space'] = function (k, t) {
    var ph = t / C * TAU, px = 668, py = 206, tilt = -.24, i, x, a;
    k.fillStyle = AT.cr; k.fillRect(0, 0, W, H);
    k.save(); rr(k, 18, 18, 924, 504, 22); k.clip();
    k.fillStyle = AT.bg; k.fillRect(0, 0, W, H);
    k.fillStyle = AT.dk; k.globalAlpha = .55;
    for (i = 0; i < 18; i++) { a = i * TAU / 18 + ph / 18; k.beginPath(); k.moveTo(px, py); k.lineTo(px + Math.cos(a) * 900, py + Math.sin(a) * 900); k.lineTo(px + Math.cos(a + TAU / 36) * 900, py + Math.sin(a + TAU / 36) * 900); k.closePath(); k.fill(); }
    k.globalAlpha = 1;
    ATS.forEach(function (s, n) {
      if (s[0] < 400 && s[1] > 80 && s[1] < 290) return;
      var tw = .5 + .5 * Math.sin(ph * 2 + s[4]);
      if (s[2]) { k.fillStyle = n % 3 ? AT.cr : AT.y; atStar(k, s[0], s[1], s[5] * (.65 + .5 * tw), 4, .16); }
      else { k.globalAlpha = .35 + .65 * tw; k.fillStyle = AT.cr; k.beginPath(); k.arc(s[0], s[1], s[3], 0, TAU); k.fill(); k.globalAlpha = 1; }
    });
    function at(u) { var X = Math.cos(u) * 226, Y = Math.sin(u) * 98; return [px + X * Math.cos(tilt) - Y * Math.sin(tilt), py + X * Math.sin(tilt) + Y * Math.cos(tilt)]; }
    function half(front) {
      k.save(); k.translate(px, py); k.rotate(tilt);
      var s = front ? 0 : Math.PI, e = front ? Math.PI : TAU;
      k.strokeStyle = AT.cr; k.lineWidth = 1.6; k.globalAlpha = .6; k.setLineDash([3, 9]); k.lineCap = 'round'; k.beginPath(); k.ellipse(0, 0, 226, 98, 0, s, e); k.stroke(); k.setLineDash([]); k.globalAlpha = 1; k.lineCap = 'butt';
      [[164, 33, 13, AT.y], [143, 28, 7, AT.cr], [128, 24, 4, AT.m]].forEach(function (q) { k.strokeStyle = q[3]; k.lineWidth = q[2]; k.beginPath(); k.ellipse(0, 0, q[0], q[1], 0, s, e); k.stroke(); });
      k.restore();
    }
    function rocket() {
      var u = ph + 2.2, p = at(u), q = at(u + .03), sc = .74 + .2 * Math.sin(u);
      for (var n = 1; n < 13; n++) { var tr = at(u - .26 - n * .055); k.globalAlpha = .5 * (1 - n / 13); k.fillStyle = AT.cr; k.beginPath(); k.arc(tr[0], tr[1], (3 + n * .75) * sc, 0, TAU); k.fill(); }
      k.globalAlpha = 1; k.save(); k.translate(p[0], p[1]); k.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); k.scale(sc, sc); atRocket(k, t); k.restore();
    }
    var front = Math.sin(ph + 2.2) > 0;
    half(false); if (!front) rocket();
    k.save(); k.beginPath(); k.arc(px, py, 100, 0, TAU); k.fillStyle = AT.o; k.fill(); k.clip();
    k.translate(px, py); k.rotate(tilt);
    [[-74, 16, AT.y], [-40, 22, AT.cr], [4, 12, AT.y], [34, 26, AT.cr], [76, 14, AT.y]].forEach(function (b, n) {
      k.fillStyle = b[2]; k.globalAlpha = .85; k.beginPath(); k.moveTo(-110, b[0]);
      for (x = -110; x <= 110; x += 10) k.lineTo(x, b[0] + Math.sin(x / 35 + ph * (n % 2 ? 1 : -1) + n) * 4);
      for (x = 110; x >= -110; x -= 10) k.lineTo(x, b[0] + b[1] + Math.sin(x / 28 + ph * (n % 2 ? 1 : -1) + n * 2) * 4);
      k.closePath(); k.fill();
    });
    k.globalAlpha = .34; k.fillStyle = AT.dk; k.beginPath(); k.arc(0, 0, 130, 0, TAU); k.arc(-34, -26, 112, 0, TAU, true); k.fill(); k.restore();
    half(true); if (front) rocket();
    /* 远处的月面城市 */
    k.fillStyle = AT.m; k.beginPath(); k.moveTo(0, H); for (x = 0; x <= W; x += 12) k.lineTo(x, 400 + Math.sin(x / 92) * 16 + Math.sin(x / 37 + 1) * 5); k.lineTo(W, H); k.fill();
    [[92, 54, 0], [150, 92, 1], [206, 64, 0], [420, 70, 1], [474, 48, 0], [826, 60, 0], [880, 88, 1]].forEach(function (b, n) {
      var g0 = 424, top = g0 - b[1]; k.fillStyle = AT.dk;
      k.beginPath(); k.moveTo(b[0] - 13, g0); k.quadraticCurveTo(b[0] - 5, g0 - b[1] * .5, b[0] - 6, top); k.lineTo(b[0] + 6, top); k.quadraticCurveTo(b[0] + 5, g0 - b[1] * .5, b[0] + 13, g0); k.fill();
      k.beginPath(); k.ellipse(b[0], top, 23, 7, 0, 0, TAU); k.fill(); k.beginPath(); k.arc(b[0], top - 2, 12, Math.PI, 0); k.fill(); k.fillRect(b[0] - 1, top - 30, 2, 20);
      for (var w = -2; w <= 2; w++) { k.fillStyle = (Math.floor(t * 2) + w + n + 4) % 3 ? AT.y : AT.cr; k.fillRect(b[0] + w * 7 - 2, top - 2, 4, 3); }
      k.fillStyle = AT.o; k.beginPath(); k.arc(b[0], top - 31, 2.6 + 1.6 * Math.max(0, Math.sin(ph * 3 + n)), 0, TAU); k.fill();
    });
    /* 近处的月面、玻璃穹顶和单轨车 */
    k.fillStyle = AT.y; k.beginPath(); k.moveTo(0, H); for (x = 0; x <= W; x += 12) k.lineTo(x, atGround(x)); k.lineTo(W, H); k.fill();
    ATC.forEach(function (c) { k.fillStyle = 'rgba(232,98,44,.55)'; k.beginPath(); k.ellipse(c[0], c[1], c[2], c[2] * .28, 0, 0, TAU); k.fill(); k.fillStyle = AT.y; k.beginPath(); k.ellipse(c[0] + 2, c[1] + 2.5, c[2] * .84, c[2] * .2, 0, 0, TAU); k.fill(); });
    [[300, 46], [700, 58]].forEach(function (d, n) {
      var gy = atGround(d[0]) + 8; k.fillStyle = AT.o; k.fillRect(d[0] - 12, gy - 26, 24, 26); k.beginPath(); k.moveTo(d[0] - 18, gy - 26); k.lineTo(d[0], gy - 42); k.lineTo(d[0] + 18, gy - 26); k.fill();
      k.fillStyle = AT.dk; k.fillRect(d[0] - 4, gy - 14, 8, 14);
      [-1, 1].forEach(function (s) { k.fillStyle = AT.bg; k.beginPath(); k.ellipse(d[0] + s * d[1] * .58, gy - 13, 7, 10 + Math.sin(ph + n) * 1, 0, 0, TAU); k.fill(); k.fillRect(d[0] + s * d[1] * .58 - 1, gy - 8, 2, 8); });
      k.fillStyle = 'rgba(246,231,196,.28)'; k.strokeStyle = AT.cr; k.lineWidth = 3; k.beginPath(); k.arc(d[0], gy, d[1], Math.PI, 0); k.closePath(); k.fill(); k.stroke();
      k.lineWidth = 4; k.lineCap = 'round'; k.beginPath(); k.arc(d[0], gy, d[1] * .78, Math.PI * 1.16, Math.PI * 1.36); k.stroke(); k.lineCap = 'butt';
    });
    k.fillStyle = AT.dk; for (x = 70; x < W; x += 136) { k.beginPath(); k.moveTo(x - 4, 474); k.lineTo(x + 4, 474); k.lineTo(x + 9, H); k.lineTo(x - 9, H); k.fill(); }
    k.fillRect(0, 468, W, 7); k.fillStyle = AT.o; k.fillRect(0, 466, W, 3);
    var cx = -190 + t / C * 1340;
    for (i = 0; i < 3; i++) {
      var qx = cx - i * 62; k.fillStyle = i ? AT.cr : AT.o; k.beginPath();
      if (i === 0) { k.moveTo(qx - 29, 464); k.lineTo(qx - 29, 436); k.quadraticCurveTo(qx + 30, 434, qx + 46, 464); } else k.rect(qx - 29, 436, 58, 28);
      k.closePath(); k.fill(); k.fillStyle = AT.dk; for (var v = 0; v < 3; v++) { rr(k, qx - 23 + v * 17, 442, 12, 10, 4); k.fill(); }
      k.fillStyle = i ? AT.o : AT.cr; k.fillRect(qx - 29, 456, i ? 58 : 62, 3);
    }
    k.fillStyle = AT.dk; k.fillRect(0, 492, W, 48);
    txt(k, '每日一班 · 六秒往返 · 请系好安全带', 44, 503, '700 15px ' + SANS, AT.cr);
    txt(k, 'PLATFORM 21 · GATE 06', 916, 503, '700 14px ' + MONO, AT.y, 'right');
    /* 标题 */
    var out = 1 - eio(P(t, 5.5, 5.95)), title = '星际航线';
    k.fillStyle = AT.o; a = 250 * eo(P(t, .1, .7)) * out; if (a > 1) { k.beginPath(); k.moveTo(50, 92); k.lineTo(50 + a, 92); k.lineTo(50 + a - Math.min(a, 14), 108); k.lineTo(50 + a, 124); k.lineTo(50, 124); k.closePath(); k.fill(); }
    k.globalAlpha = eo(P(t, .4, .8)) * out; txt(k, 'SPACE AGE TRAVEL', 64, 109, 'italic 800 19px ' + SANS, AT.cr); k.globalAlpha = 1;
    for (i = 0; i < 4; i++) {
      var tp = bk(P(t, .5 + i * .16, .95 + i * .16)) * out; if (tp <= 0) continue;
      k.save(); k.globalAlpha = cl(tp); k.translate(88 + i * 78, 180 + (1 - tp) * 40); k.transform(1, 0, -.12, 1, 0, 0);
      txt(k, title[i], 5, 5, '900 78px ' + SANS, AT.o, 'center'); txt(k, title[i], 0, 0, '900 78px ' + SANS, AT.cr, 'center'); k.restore();
    }
    k.globalAlpha = eo(P(t, 1.3, 1.8)) * out; txt(k, '下一站，土星环观景台', 52, 250, '700 25px ' + SANS, AT.y); k.globalAlpha = 1;
    ATG.forEach(function (d) { k.fillStyle = d[3]; k.fillRect(d[0], d[1], d[2], d[2]); });
    k.restore();
    k.strokeStyle = AT.o; k.lineWidth = 3; rr(k, 26, 26, 908, 488, 16); k.stroke();
    var bp = bk(P(t, 2, 2.4)) * out;
    if (bp > 0) { k.save(); k.translate(334, 326); k.scale(bp, bp); k.rotate(-.14 + Math.sin(ph * 2) * .05); k.fillStyle = AT.o; atStar(k, 0, 0, 50, 14, .8); txt(k, '窗口座', 0, -9, '900 20px ' + SANS, AT.cr, 'center'); txt(k, '有售', 0, 15, '900 20px ' + SANS, AT.y, 'center'); k.restore(); }
  };

  /* 22 低多边形 */
  var LP = { sky: [134, 201, 232], sun: [255, 199, 148], gr: [111, 182, 104], rk: [124, 124, 168], sn: [247, 250, 255], co: [242, 105, 92] };
  function lpMix(a, b, u) { return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  function lpCss(c, s) { return 'rgb(' + c.map(function (v) { return Math.round(cl(v * s, 0, 255)); }).join(',') + ')'; }
  function lpTri(k, a, b, c, col) { k.fillStyle = k.strokeStyle = col; k.beginPath(); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.lineTo(c[0], c[1]); k.closePath(); k.fill(); k.stroke(); }
  /* 天空：打散的三角网格 */
  var LPS = (function () {
    var R = rng(51), v = [], o = [], nx = 13, ny = 6, i, j;
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) v.push([i * W / nx + (i % nx ? (R() - .5) * 46 : 0), j * 66 + (j % ny ? (R() - .5) * 38 : 0)]);
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var a = v[j * (nx + 1) + i], b = v[j * (nx + 1) + i + 1], c = v[(j + 1) * (nx + 1) + i], d = v[(j + 1) * (nx + 1) + i + 1];
      (R() < .5 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]).forEach(function (q) { o.push([q, (q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3, R() * TAU, R()]); });
    }
    return o;
  })();
  /* 地形：高度图三角面，x 左右、z 远近 */
  var LPM = (function () {
    var R = rng(58), nx = 26, nz = 18, v = [], o = [], i, j;
    var PK = [[-9.5, 10.5, 4.6, 3.2], [-4.6, 12.5, 5.0, 2.9], [.6, 12.8, 3.6, 2.6], [5.2, 11.6, 6.3, 3.1], [10.4, 12, 5.0, 3.2], [-13, 6.5, 3.2, 3], [13, 7, 3.4, 3]];
    for (j = 0; j <= nz; j++) for (i = 0; i <= nx; i++) {
      var x = -15.6 + i * 1.2 + (R() - .5) * .7, z = -1.8 + j * .95 + (R() - .5) * .5, h = .25 + R() * .35;
      PK.forEach(function (p) { var d = Math.sqrt((x - p[0]) * (x - p[0]) + (z - p[1]) * (z - p[1])); h += p[2] * Math.max(0, 1 - d / p[3]) * (.8 + R() * .4); });
      var lk = Math.pow((x - 1.2) / 6.2, 2) + Math.pow((z - 4.3) / 3.2, 2); if (lk < 1) h = -.5; v.push([x, h, z]);
    }
    for (j = nz - 1; j >= 0; j--) for (i = 0; i < nx; i++) {
      var a = v[j * (nx + 1) + i], b = v[j * (nx + 1) + i + 1], c = v[(j + 1) * (nx + 1) + i], d = v[(j + 1) * (nx + 1) + i + 1];
      (R() < .5 ? [[c, d, a], [d, b, a]] : [[c, d, b], [c, b, a]]).forEach(function (q) {
        var wet = q.filter(function (p) { return p[1] < 0; }).length === 3, hy = (q[0][1] + q[1][1] + q[2][1]) / 3, mx = Math.max(q[0][1], q[1][1], q[2][1]);
        var p0 = q[0], p1 = q[1], p2 = q[2], ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2], wx = p2[0] - p0[0], wy = p2[1] - p0[1], wz = p2[2] - p0[2];
        var n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx], l = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) * (n[1] < 0 ? -1 : 1);
        var base = wet ? lpMix(LP.sky, LP.rk, .3) : hy > 2.5 || mx > 3.5 ? LP.sn : hy > 1.05 ? LP.rk : LP.gr;
        o.push({ q: q, n: [n[0] / l, n[1] / l, n[2] / l], c: base, wet: wet, s: R() * TAU, z: (p0[2] + p1[2] + p2[2]) / 3, j: .95 + R() * .1 });
      });
    }
    return o;
  })();
  var LPT = [[-9.6, 4.2, 1.1], [-8.1, 5.6, 1], [-7.3, 3.5, 1.25], [-6.3, 6.6, .9], [-5.7, 3.1, 1], [-10.6, 6.6, 1], [-4.9, 8.1, .8], [8.6, 5.2, 1.1], [9.7, 6.7, 1], [7.5, 3.4, 1.15], [10.3, 4.4, 1.2], [6.6, 8.1, .85], [8.1, 7.9, .85], [3.2, 8.7, .8], [-1.6, 8.8, .8], [9, 1.6, 1.05], [-8.8, 1.7, 1.1]].sort(function (a, b) { return b[1] - a[1]; });
  S['low-poly'] = function (k, t) {
    var ph = t / C * TAU, yaw = Math.sin(ph) * .07, cs = Math.cos(yaw), sn = Math.sin(yaw), i, j;
    var la = -.9 + Math.sin(ph) * .9, L = [Math.sin(la) * .72, .62, -Math.cos(la) * .5], ll = Math.sqrt(L[0] * L[0] + L[1] * L[1] + L[2] * L[2]);
    function lit(n) { return cl((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / ll, 0, 1); }
    function pr(p) { var X = p[0] * cs - (p[2] - 6) * sn, Z = p[0] * sn + (p[2] - 6) * cs + 6, d = Z + 7.5; return [480 + X * 640 / d, 262 - (p[1] - 3.1) * 640 / d]; }
    var HZ = lpMix(LP.sn, LP.sun, .4);
    k.lineWidth = 1; k.lineJoin = 'round';
    k.fillStyle = lpCss(LP.sun, 1); k.fillRect(0, 0, W, H); k.fillStyle = lpCss(LP.gr, 1); k.fillRect(0, 440, W, 100);
    LPS.forEach(function (s) { var u = cl(s[2] / 350 + (s[4] - .5) * .16 + .05 * Math.sin(ph + s[3])); lpTri(k, s[0][0], s[0][1], s[0][2], lpCss(u < .5 ? lpMix(LP.sky, HZ, cl(u * 2)) : lpMix(HZ, LP.sun, cl(u * 2 - 1)), .97 + .05 * s[4] + .025 * Math.sin(ph * 2 + s[3]))); });
    /* 太阳：十边形切面 */
    var sx = 520, sy = 128 + Math.sin(ph) * 6;
    for (i = 0; i < 10; i++) { var a0 = i * TAU / 10 + ph / 10, a1 = a0 + TAU / 10, p0 = [sx + Math.cos(a0) * 46, sy + Math.sin(a0) * 46], p1 = [sx + Math.cos(a1) * 46, sy + Math.sin(a1) * 46]; lpTri(k, [sx, sy], p0, p1, lpCss(lpMix(LP.sun, LP.sn, .45 + .3 * Math.sin(a0 + .8)), 1.02)); }
    /* 云：几块三角拼成，横着飘一圈 */
    [[0, 70, 1, 1], [520, 190, .75, 1], [820, 50, .6, 1]].forEach(function (c) {
      var cx = (c[0] + t / C * 1200) % 1200 - 120, cy = c[1], s = c[2], V = [[-70, 14], [-38, -16], [-4, -34], [34, -18], [72, 12], [26, 20], [-26, 20], [0, 0]].map(function (p) { return [cx + p[0] * s, cy + p[1] * s]; });
      for (var n = 0; n < 7; n++) lpTri(k, V[n], V[(n + 1) % 7], V[7], lpCss(lpMix(LP.sn, LP.rk, [.16, .05, 0, .07, .2, .32, .3][n]), 1));
    });
    LPM.forEach(function (m) {
      var s; if (m.wet) s = .93 + .13 * Math.sin(ph * 2 + m.s) + (m.q[0][0] > -1 && m.q[0][0] < 2.2 ? .12 : 0); else s = (.62 + (m.c === LP.sn ? .42 : .52) * lit(m.n)) * m.j;
      lpTri(k, pr(m.q[0]), pr(m.q[1]), pr(m.q[2]), lpCss(lpMix(m.c, LP.sun, cl((m.z - 9) * .035) + (m.wet ? .05 : 0)), s));
    });
    /* 小帆船 */
    var bx = 1.2 + Math.sin(ph) * 2.2, bz = 4.4, bo = pr([bx, -.5, bz]), dir = Math.cos(ph) >= 0 ? 1 : -1, tw = Math.max(.25, Math.abs(Math.cos(ph))) * dir, rk = Math.sin(ph * 3) * .04;
    k.save(); k.translate(bo[0], bo[1]); k.rotate(rk); k.scale(tw, 1);
    lpTri(k, [-30, -10], [30, -10], [-18, 4], lpCss(LP.co, .85)); lpTri(k, [30, -10], [18, 4], [-18, 4], lpCss(LP.co, .7));
    lpTri(k, [2, -14], [2, -66], [30, -14], lpCss(LP.sn, 1)); lpTri(k, [-2, -14], [-2, -58], [-22, -14], lpCss(LP.sn, .86)); k.restore();
    /* 松树：三层六棱锥 */
    LPT.forEach(function (T, n) {
      var sw = Math.sin(ph * 2 + n) * .05, s = T[2], g0 = .35;
      var b = pr([T[0], g0, T[1]]), b1 = pr([T[0], g0 + .5 * s, T[1]]), w0 = 5 * s; lpTri(k, [b[0] - w0, b[1]], [b[0] + w0, b[1]], [b1[0], b1[1] - 6], lpCss(LP.co, .5));
      for (j = 0; j < 3; j++) {
        var y0 = g0 + (.35 + j * .55) * s, y1 = y0 + (1.05 - j * .08) * s, r = (.72 - j * .17) * s, ap = pr([T[0] + sw * (j + 1), y1, T[1]]);
        for (i = 0; i < 6; i++) {
          var q0 = i * TAU / 6 + n, q1 = q0 + TAU / 6, am = (q0 + q1) / 2; if (Math.sin(am) > .35) continue;
          lpTri(k, pr([T[0] + Math.cos(q0) * r + sw * j, y0, T[1] + Math.sin(q0) * r]), pr([T[0] + Math.cos(q1) * r + sw * j, y0, T[1] + Math.sin(q1) * r]), ap, lpCss(LP.gr, .48 + .5 * lit([Math.cos(am) * .85, .45, Math.sin(am) * .85])));
        }
      }
    });
    /* 近处的石头和小花 */
    [[-3.6, -.2, .5], [-2.9, .1, .32], [3.3, -.3, .42], [1.1, -.75, .24]].forEach(function (q, n) {
      var r = q[2], tp = pr([q[0] - r * .2, .3 + r * 1.15, q[1]]);
      for (i = 0; i < 5; i++) { var m0 = Math.PI + i * Math.PI / 5, m1 = m0 + Math.PI / 5, mm = (m0 + m1) / 2; lpTri(k, pr([q[0] + Math.cos(m0) * r, .3, q[1] + Math.sin(m0) * r]), pr([q[0] + Math.cos(m1) * r, .3, q[1] + Math.sin(m1) * r]), tp, lpCss(LP.rk, .62 + .5 * lit([Math.cos(mm) * .8, .5, Math.sin(mm) * .8]))); }
    });
    [[-4.3, .4], [-2.1, -.5], [-1.2, -.1], [-.3, -.6], [2.2, -.5], [4.2, .1], [4.6, -.3]].forEach(function (q, n) {
      var fb = pr([q[0], .42, q[1]]), hx = fb[0] + Math.sin(ph * 2 + n) * 3, hy = fb[1] - 17;
      lpTri(k, [fb[0] - 1.5, fb[1]], [fb[0] + 1.5, fb[1]], [hx, hy], lpCss(LP.gr, .55));
      for (i = 0; i < 5; i++) { var b0 = i * TAU / 5 + n + ph / 5; lpTri(k, [hx, hy], [hx + Math.cos(b0) * 8, hy + Math.sin(b0) * 7], [hx + Math.cos(b0 + .9) * 8, hy + Math.sin(b0 + .9) * 7], lpCss([LP.co, LP.sn, LP.sun][n % 3], .88 + .06 * (i % 3))); }
    });
    /* 热气球 */
    var gx = 762 + Math.sin(ph) * 16, gy = 150 + Math.sin(ph * 2) * 9, PR = [[0, -82], [44, -68], [72, -32], [74, 4], [52, 44], [18, 78]], N = 12;
    k.strokeStyle = lpCss(LP.rk, .6); k.lineWidth = 1.5; [-13, 13].forEach(function (d) { k.beginPath(); k.moveTo(gx + d * 1.3, gy + 76); k.lineTo(gx + d, gy + 108); k.stroke(); }); k.lineWidth = 1;
    for (i = 0; i < N; i++) {
      var g0 = i * TAU / N + ph / 6 * 2, g1 = g0 + TAU / N, gm = (g0 + g1) / 2; if (Math.sin(gm) > .28) continue;
      for (j = 0; j < 5; j++) {
        var A = PR[j], B = PR[j + 1], f = function (p, g) { return [gx + Math.cos(g) * p[0], gy + p[1] - Math.sin(g) * p[0] * .1]; }, col = (i + (j === 2 ? 1 : 0)) % 2 ? LP.sn : LP.co;
        var ny = (B[0] - A[0]) / 50, nn = [Math.cos(gm) * .85, ny * .9, Math.sin(gm) * .85], sh = .64 + .46 * lit(nn);
        lpTri(k, f(A, g0), f(B, g0), f(B, g1), lpCss(col, sh)); if (j) lpTri(k, f(A, g0), f(A, g1), f(B, g1), lpCss(col, sh * 1.06));
      }
    }
    var kx = gx, ky = gy + 108; lpTri(k, [kx - 15, ky], [kx + 15, ky], [kx - 11, ky + 22], lpCss(LP.co, .68)); lpTri(k, [kx + 15, ky], [kx + 11, ky + 22], [kx - 11, ky + 22], lpCss(LP.co, .52));
    /* 飞鸟 */
    for (i = 0; i < 4; i++) {
      var fx = (t / C * 1160 + 560 - i * 44) % 1160 - 80, fy = 236 + Math.abs(i - 1) * 15 + Math.sin(ph + i) * 5, fl = Math.sin(ph * 8 + i) * 9;
      lpTri(k, [fx - 15, fy - fl], [fx + 4, fy], [fx - 4, fy + 3], lpCss(LP.sn, 1)); lpTri(k, [fx + 15, fy - fl], [fx - 4, fy], [fx + 5, fy + 3], lpCss(LP.rk, .9));
    }
    /* 标题：每个字由一块三角碎片带出来 */
    var out = 1 - eio(P(t, 5.5, 5.95)), title = '低多边形', ink = lpCss(LP.rk, .42);
    for (i = 0; i < 4; i++) {
      var tp = bk(P(t, .3 + i * .18, .8 + i * .18)) * out; if (tp <= 0) continue;
      k.save(); k.translate(92 + i * 82, 98); k.scale(tp, tp); k.rotate((1 - tp) * -.6); k.globalAlpha = cl(tp);
      txt(k, title[i], 3, 4, '900 78px ' + SANS, lpCss(LP.sn, 1), 'center'); txt(k, title[i], 0, 0, '900 78px ' + SANS, ink, 'center'); k.restore();
    }
    k.globalAlpha = eo(P(t, 1.2, 1.7)) * out; txt(k, 'LOW POLY · 用三角面搭一个世界', 54, 160, '700 21px ' + SANS, ink); k.globalAlpha = 1;
    for (i = 0; i < 9; i++) { var bp = bk(P(t, 1.4 + i * .08, 1.8 + i * .08)) * out; if (bp <= 0) continue; var ux = 56 + i * 24, up = i % 2 ? -1 : 1, hh = 9 * bp; lpTri(k, [ux, 192 + up * hh], [ux + 12, 192 - up * hh], [ux + 24, 192 + up * hh], lpCss([LP.co, LP.sun, LP.gr][i % 3], i % 3 === 1 ? 1 : .95)); }
  };

  /* 23 杂志拼贴 */
  var MC = { pk: '#F3B4BC', rd: '#E4432F', bl: '#2C4BD8', y: '#F7C934', w: '#FAF6EC', k: '#1B1A1D' };
  /* 撕纸边：把多边形每条边切碎再抖一抖；o 是彩色面，w 是露出来的白纸毛边 */
  function mcTear(pts, seed, j) {
    var R = rng(seed), o = [], w = [], n = pts.length, cx = 0, cy = 0;
    pts.forEach(function (p) { cx += p[0] / n; cy += p[1] / n; });
    for (var i = 0; i < n; i++) {
      var a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), m = Math.max(1, Math.round(l / 9));
      for (var s = 0; s < m; s++) {
        var x = a[0] + dx * s / m, y = a[1] + dy * s / m, d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) || 1, q = (R() - .5) * j, e = 2.5 + R() * j * 1.1;
        x += (x - cx) / d * q; y += (y - cy) / d * q; o.push([x, y]); w.push([x + (x - cx) / d * e, y + (y - cy) / d * e]);
      }
    }
    return { o: o, w: w };
  }
  function mcBox(x, y, w, h, seed, j) { return mcTear([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], seed, j === undefined ? 5 : j); }
  function mcRound(cx, cy, rx, ry, seed, j) { var p = []; for (var i = 0; i < 20; i++) p.push([cx + Math.cos(i / 20 * TAU) * rx, cy + Math.sin(i / 20 * TAU) * ry]); return mcTear(p, seed, j); }
  function mcPath(k, p) { k.beginPath(); p.forEach(function (q, i) { if (i) k.lineTo(q[0], q[1]); else k.moveTo(q[0], q[1]); }); k.closePath(); }
  function mcPaper(k, p, col, edge) {
    k.save(); k.translate(5, 7); k.fillStyle = 'rgba(27,26,29,.24)'; mcPath(k, edge === false ? p.o : p.w); k.fill(); k.restore();
    if (edge !== false) { k.fillStyle = MC.w; mcPath(k, p.w); k.fill(); }
    k.fillStyle = col; mcPath(k, p.o); k.fill();
  }
  function mcTape(k, x, y, w, a) {
    k.save(); k.translate(x, y); k.rotate(a); k.fillStyle = 'rgba(247,201,52,.78)'; k.beginPath(); k.moveTo(-w / 2, -12);
    k.lineTo(w / 2, -12); for (var i = 0; i < 6; i++) k.lineTo(w / 2 + (i % 2 ? 0 : 4), -12 + (i + .5) * 4); k.lineTo(w / 2, 12); k.lineTo(-w / 2, 12); for (i = 5; i >= 0; i--) k.lineTo(-w / 2 - (i % 2 ? 0 : 4), -12 + (i + .5) * 4);
    k.closePath(); k.fill(); k.fillStyle = 'rgba(255,255,255,.3)'; k.fillRect(-w / 2 + 3, -8, w - 6, 5); k.restore();
  }
  /* 网点印刷的眼睛：每个网点的大小由明暗函数决定 */
  function mcEye(k, x0, y0, w, h, open, gaze, cell) {
    k.fillStyle = MC.k; k.beginPath();
    var a = w * .36, up = h * .33 * open, lo = h * .22, ir = h * .235, cy = h * .1;
    for (var r = 0, y = -h / 2; y <= h / 2; y += cell * .5, r++) for (var x = -w / 2 + (r % 2 ? cell / 2 : 0); x <= w / 2; x += cell) {
      var q = 1 - (x / a) * (x / a), yy = y - cy, d = .13 + .16 * Math.abs(x / w * 2), yu = q > 0 ? -up * q + lo * q * (1 - open) * .8 : 0, yl = lo * q;
      if (q > 0 && yy > yu && yy < yl) {
        var dx = x - gaze, dy = yy + h * .03, dd = Math.sqrt(dx * dx + dy * dy);
        d = .02 + .2 * cl(1 - (yy - yu) / 14);
        if (dd < ir) d = dd < ir * .46 ? 1 : dd > ir * .84 ? .95 : .5;
        if ((dx + ir * .34) * (dx + ir * .34) + (dy + ir * .36) * (dy + ir * .36) < ir * ir * .06) d = 0;
      } else if (q > -.12) {
        var g = yu - yy; if (g >= 0 && g < h * .075) d = 1; else if (g > h * .13 && g < h * .17) d = .62; else if (g >= 0 && g < h * .13) d = .34;
        if (yy >= yl && yy - yl < 5) d = .6;
      }
      var br = -h * .37 - Math.cos(x / a * 1.25) * h * .07 + (1 - open) * h * .03;
      if (Math.abs(x) < a * 1.12 && Math.abs(yy - br - h * .02) < h * .06 * (1.15 - x / a * .5)) d = .95;
      if (d < .03) continue; var rad = Math.sqrt(d) * cell * .5; k.moveTo(x0 + x + rad, y0 + y); k.arc(x0 + x, y0 + y, rad, 0, TAU);
    }
    k.fill();
  }
  function mcDaisy(k, x, y, r, rot, col, mid, n) {
    k.save(); k.translate(x, y); k.rotate(rot);
    [[4, 6, 'rgba(27,26,29,.22)', 3], [0, 0, MC.w, 4], [0, 0, col, 0]].forEach(function (q) {
      k.fillStyle = q[2]; k.save(); k.rotate(-rot); k.translate(q[0], q[1]); k.rotate(rot);
      for (var i = 0; i < n; i++) { k.save(); k.rotate(i / n * TAU); k.beginPath(); k.ellipse(r * .6, 0, r * .42 + q[3], r * .2 + q[3], 0, 0, TAU); k.fill(); k.restore(); }
      k.restore();
    });
    k.strokeStyle = MC.k; k.lineWidth = 1.5; for (var i = 0; i < n; i++) { var a = i / n * TAU; k.beginPath(); k.moveTo(Math.cos(a) * r * .34, Math.sin(a) * r * .34); k.lineTo(Math.cos(a) * r * .72, Math.sin(a) * r * .72); k.stroke(); }
    k.fillStyle = mid; k.beginPath(); k.arc(0, 0, r * .3, 0, TAU); k.fill(); k.restore();
  }
  var MCP = {
    bgA: mcTear([[-20, -20], [330, -20], [250, 190], [-20, 270]], 71, 9), bgB: mcTear([[520, 560], [600, 400], [980, 330], [980, 560]], 72, 9), sun: mcRound(262, 236, 206, 206, 73, 5),
    neck: mcTear([[212, 400], [318, 392], [332, 560], [196, 560]], 74, 5), body: mcTear([[54, 560], [92, 486], [206, 446], [266, 488], [330, 440], [440, 482], [474, 560]], 75, 6),
    face: mcTear([[142, 150], [204, 110], [300, 104], [372, 140], [396, 230], [378, 340], [318, 424], [256, 446], [196, 420], [146, 334], [128, 230]], 76, 5),
    hair: [mcTear([[106, 210], [122, 110], [196, 62], [262, 78], [214, 134], [160, 170], [150, 260]], 77, 6), mcTear([[232, 74], [330, 56], [404, 108], [428, 220], [400, 262], [374, 172], [290, 128]], 78, 6)],
    eL: mcBox(-92, -56, 184, 112, 79, 6), eR: mcBox(-78, -62, 156, 124, 80, 6), nose: mcTear([[-18, -46], [16, -48], [34, 40], [-34, 44]], 81, 4), lip: mcBox(-84, -44, 168, 88, 82, 6),
    tag: mcBox(0, 0, 300, 42, 83, 3), date: mcBox(0, 0, 176, 66, 84, 3)
  };
  var MCT = [['把', 'bl', 'w', 0, -.06], ['灵', 'w', 'k', 1, .05], ['感', 'y', 'rd', 0, -.03], ['剪', 'k', 'y', 0, .05], ['下', 'rd', 'w', 1, -.05], ['来', 'w', 'bl', 0, .04]].map(function (q, i) {
    var R = rng(90 + i), z = 57; return { c: q[0], bg: q[1], fg: q[2], sf: q[3], a: q[4], x: 566 + (i % 3) * 134, y: i < 3 ? 150 : 292, p: { o: [[-z - R() * 5, -z - R() * 7], [z + R() * 6, -z + R() * 8], [z - R() * 6, z + R() * 6], [-z + R() * 8, z - R() * 5]] } };
  });
  S['magazine-collage'] = function (k, t) {
    var ph = t / C * TAU, f = Math.floor(t * 8), out = 1 - eio(P(t, 5.45, 5.9)), i, x, y;
    /* 定格感：每 1/8 秒换一次位置 */
    function jt(n, s) { return Math.sin(f * 2.4 + n * 1.7) * s; }
    var sph = f / 48 * TAU;
    k.lineCap = 'butt'; k.lineJoin = 'round'; k.fillStyle = MC.pk; k.fillRect(0, 0, W, H);
    mcPaper(k, MCP.bgA, MC.bl); k.save(); mcPath(k, MCP.bgA.o); k.clip(); k.fillStyle = 'rgba(250,246,236,.34)'; for (y = 8; y < 280; y += 17) for (x = 8 + (y % 2) * 8; x < 340; x += 17) { k.beginPath(); k.arc(x, y, 2.6, 0, TAU); k.fill(); } k.restore();
    mcPaper(k, MCP.bgB, MC.w); k.save(); mcPath(k, MCP.bgB.o); k.clip(); k.strokeStyle = 'rgba(44,75,216,.26)'; k.lineWidth = 1.5; k.beginPath(); for (x = 520; x < 980; x += 20) { k.moveTo(x, 320); k.lineTo(x, H); } for (y = 330; y < H; y += 20) { k.moveTo(510, y); k.lineTo(W, y); } k.stroke(); k.restore();
    /* 人像：太阳、肩膀、脸、头发 */
    k.save(); k.translate(262, 236); k.rotate(sph / 12); k.translate(-262, -236); mcPaper(k, MCP.sun, MC.y); k.save(); mcPath(k, MCP.sun.o); k.clip(); k.strokeStyle = 'rgba(228,67,47,.85)'; k.lineWidth = 7; for (i = 0; i < 24; i++) { var a = i / 24 * TAU; k.beginPath(); k.moveTo(262 + Math.cos(a) * 176, 236 + Math.sin(a) * 176); k.lineTo(262 + Math.cos(a) * 230, 236 + Math.sin(a) * 230); k.stroke(); } k.restore(); k.restore();
    mcPaper(k, MCP.neck, '#D9D4C8');
    mcPaper(k, MCP.body, MC.rd); k.save(); mcPath(k, MCP.body.o); k.clip(); k.strokeStyle = MC.w; k.lineWidth = 9; for (i = -2; i < 16; i++) { k.beginPath(); k.moveTo(30 + i * 36, 430); k.lineTo(-10 + i * 36, 560); k.stroke(); } k.restore();
    k.save(); k.translate(262, 430); k.rotate(Math.sin(sph) * .035); k.translate(-262, -430);
    mcPaper(k, MCP.face, MC.w); k.save(); mcPath(k, MCP.face.o); k.clip(); k.fillStyle = 'rgba(27,26,29,.34)';
    for (y = 100; y < 450; y += 8) for (x = 126 + (y / 8 % 2) * 4; x < 400; x += 8) { var sh = cl((x - 262) / 150) * 2.7 + cl((y - 350) / 110) * 1.6; if (sh > .4) { k.beginPath(); k.arc(x, y, Math.min(sh, 3.4), 0, TAU); k.fill(); } } k.restore();
    MCP.hair.forEach(function (h, n) {
      mcPaper(k, h, n ? MC.k : MC.w); k.save(); mcPath(k, h.o); k.clip(); k.translate(260, 150); k.rotate(n ? .5 : -.55); k.fillStyle = n ? MC.w : MC.k;
      for (y = -190; y < 190; y += 13) for (x = -220; x < 220; x += 0) { var ln = 14 + ((x * 7 + y * 13 + 9999) % 31); k.globalAlpha = .8; k.fillRect(x, y, ln, 4.5); x += ln + 6; } k.restore();
    });
    /* 两只不一样的眼睛 */
    var bl = t % 2.6 > 2.35 ? .08 : 1, bl2 = t > 3.55 && t < 3.8 ? .08 : 1, gz = Math.round(Math.sin(ph) * 2.4) * 6;
    k.save(); k.translate(186 + jt(1, 1.2), 226 + jt(2, 1.2)); k.rotate(-.07 + jt(3, .008)); mcPaper(k, MCP.eL, MC.w); k.save(); mcPath(k, MCP.eL.o); k.clip(); mcEye(k, 0, 0, 190, 116, bl, gz, 6); k.restore(); k.restore();
    k.save(); k.translate(346 + jt(4, 1.2), 218 + jt(5, 1.2)); k.rotate(.08 + jt(6, .008)); mcPaper(k, MCP.eR, MC.pk); k.save(); mcPath(k, MCP.eR.o); k.clip(); mcEye(k, 0, 0, 162, 128, bl2, gz, 7); k.restore(); k.restore();
    k.save(); k.translate(268 + jt(7, 1), 306); k.rotate(jt(8, .01)); mcPaper(k, MCP.nose, MC.bl); k.strokeStyle = MC.w; k.lineWidth = 4; k.lineCap = 'round'; k.beginPath(); k.moveTo(-2, -34); k.lineTo(-16, 20); k.quadraticCurveTo(-6, 32, 10, 24); k.stroke(); k.restore();
    /* 嘴巴一张一合 */
    var mo = [0, 9, 17, 6, 13, 0, 0, 0][f % 8]; k.save(); k.translate(258 + jt(9, 1), 384 + jt(10, 1)); k.rotate(-.05); mcPaper(k, MCP.lip, MC.y);
    k.fillStyle = MC.k; k.beginPath(); k.ellipse(0, 1, 52, 5 + mo, 0, 0, TAU); k.fill(); if (mo > 5) { k.fillStyle = MC.w; k.beginPath(); k.ellipse(0, -mo * .55 + 1, 34, 5, 0, 0, TAU); k.fill(); }
    k.fillStyle = MC.rd; k.beginPath(); k.moveTo(-64, 0); k.quadraticCurveTo(-34, -22 - mo * .6, -12, -21 - mo * .6); k.quadraticCurveTo(0, -13 - mo * .6, 12, -21 - mo * .6); k.quadraticCurveTo(34, -22 - mo * .6, 64, 0); k.quadraticCurveTo(0, -5 - mo * 1.1, -64, 0); k.fill();
    k.beginPath(); k.moveTo(-64, 0); k.quadraticCurveTo(0, 7 + mo * 1.2, 64, 0); k.quadraticCurveTo(30, 28 + mo * .8, 0, 28 + mo * .8); k.quadraticCurveTo(-30, 28 + mo * .8, -64, 0); k.fill(); k.strokeStyle = MC.w; k.lineWidth = 4; k.beginPath(); k.moveTo(-20, 17 + mo * .8); k.quadraticCurveTo(-4, 21 + mo * .8, 10, 19 + mo * .8); k.stroke(); k.restore();
    mcDaisy(k, 148, 104, 56, sph / 5 * 5, MC.rd, MC.y, 10); mcDaisy(k, 234, 62, 42, -sph, MC.w, MC.bl, 9); mcDaisy(k, 392, 104, 48, sph, MC.y, MC.rd, 10);
    k.restore();
    /* 剪字标题：一张一张拍上去 */
    MCT.forEach(function (q, n) {
      var s = .3 + n * .2, p = P(t, s, s + .22); if (p <= 0 || out <= 0) return; var sc = (1.7 - .7 * bk(p)), lv = (1 - out) * (90 + n * 26);
      k.save(); k.globalAlpha = cl(p * 3) * cl(out * 1.6); k.translate(q.x + jt(n + 12, 1.1), q.y + jt(n + 20, 1.1) + lv); k.rotate(q.a + (1 - p) * .3 + (1 - out) * (n % 2 ? .5 : -.5)); k.scale(sc, sc); mcPaper(k, q.p, MC[q.bg], false);
      if (n === 1) { k.strokeStyle = MC.rd; k.lineWidth = 3; k.strokeRect(-49, -49, 98, 98); } if (n === 5) { k.fillStyle = 'rgba(44,75,216,.2)'; for (y = -46; y < 52; y += 12) k.fillRect(-53, y, 106, 4); }
      txt(k, q.c, 0, 3, '900 84px ' + (q.sf ? SERIF : SANS), MC[q.fg], 'center'); k.restore();
    });
    [[566, 88, 64, -.28, .56], [836, 90, 66, .32, .96], [700, 222, 58, -.1, 1.36]].forEach(function (q, n) { var p = eo(P(t, q[4], q[4] + .2)) * cl(out * 2 - 1); if (p > 0) { k.globalAlpha = p; mcTape(k, q[0], q[1] - (1 - p) * 24, q[2], q[3] + jt(30 + n, .01)); k.globalAlpha = 1; } });
    var tg = eo(P(t, 1.6, 2)) * out;
    if (tg > 0) {
      k.save(); k.globalAlpha = cl(tg * 2); k.translate(504 + (1 - tg) * 120, 372); k.rotate(-.025); mcPaper(k, MCP.tag, MC.k); txt(k, 'CUT · PASTE · REPEAT', 150, 22, '800 20px ' + SANS, MC.w, 'center'); k.restore();
      k.save(); k.globalAlpha = cl(tg * 2); k.translate(812 - 0, 366 + (1 - tg) * 80); k.rotate(.06); mcPaper(k, { o: [[0, 0], [108, 0], [108, 60], [0, 60]] }, MC.w, false); k.fillStyle = MC.k; for (i = 0, x = 10; x < 96; i++) { var bw = 1.5 + (i * 7 % 4) * 1.3; k.fillRect(x, 8, bw, 32); x += bw + 2.4; } txt(k, 'NO.23  ¥0', 54, 50, '700 11px ' + MONO, MC.k, 'center'); k.restore();
    }
    /* 剪刀沿虚线剪过去 */
    var sx = -70 + t / C * 1110, sy = 464, op = .12 + .3 * Math.abs(Math.sin(t * Math.PI * 2)); k.strokeStyle = MC.k; k.lineWidth = 3; k.setLineDash([13, 9]); k.beginPath(); k.moveTo(Math.max(500, sx), sy); k.lineTo(W, sy); k.stroke(); k.setLineDash([]);
    if (sx > 500) { k.fillStyle = MC.k; k.beginPath(); k.moveTo(500, sy); k.lineTo(sx, sy - 1); k.lineTo(sx, sy + 1); k.lineTo(500, sy + 9); k.fill(); }
    txt(k, '沿虚线剪开，贴到哪儿都行', 936, 517, '800 18px ' + SANS, MC.k, 'right');
    k.save(); k.translate(sx, sy); [1, -1].forEach(function (s) {
      k.save(); k.rotate(s * op); k.fillStyle = s > 0 ? '#D9D4C8' : MC.w; k.strokeStyle = MC.k; k.lineWidth = 3; k.beginPath(); k.moveTo(-6, -6 * s); k.lineTo(66, 0); k.lineTo(-6, 6 * s); k.closePath(); k.fill(); k.stroke();
      k.strokeStyle = MC.k; k.lineWidth = 15; k.beginPath(); k.ellipse(-36, s * -9, 21, 12, s * .3, 0, TAU); k.stroke(); k.strokeStyle = MC.bl; k.lineWidth = 9; k.beginPath(); k.ellipse(-36, s * -9, 21, 12, s * .3, 0, TAU); k.stroke(); k.restore();
    }); k.fillStyle = MC.k; k.beginPath(); k.arc(0, 0, 4.5, 0, TAU); k.fill(); k.restore();
  };

  /* 24 水彩绘本 */
  var WC = { p: '#FBF7EE', in: '#2F4B8C', bl: '#5FA8CF', vi: '#9C86C6', y: '#F6C65B', co: '#EE8A78', pc: '#4E4B5C' }, WCC = null;
  function wcRgba(h, a) { return 'rgba(' + parseInt(h.slice(1, 3), 16) + ',' + parseInt(h.slice(3, 5), 16) + ',' + parseInt(h.slice(5, 7), 16) + ',' + a + ')'; }
  function wcRough(p, R, v, n) {
    for (; n > 0; n--) { var o = []; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) * v; o.push(a, [(a[0] + b[0]) / 2 + (R() - .5) * l, (a[1] + b[1]) / 2 + (R() - .5) * l]); } p = o; }
    return p;
  }
  function wcOval(cx, cy, rx, ry, R) { var p = []; for (var i = 0; i < 10; i++) { var a = i / 10 * TAU, r = .82 + R() * .36; p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return p; }
  /* 一块水彩：同一形状抖动着叠很多层淡色，边缘再压一圈深色水痕 */
  function wcWash(c, p, col, seed, al, v, ly) {
    var R = rng(seed), b = wcRough(p, R, v, 2); ly = ly || 14;
    c.fillStyle = wcRgba(col, al / ly * 1.9); for (var i = 0; i < ly; i++) { mcPath(c, wcRough(b, R, v * 1.2, 2)); c.fill(); }
    c.strokeStyle = wcRgba(col, al * .4); c.lineWidth = 1.6; c.lineJoin = 'round'; mcPath(c, wcRough(b, R, v * .5, 2)); c.stroke();
  }
  var WCH = [[52, 86, 70, 'co', 'y', 0], [140, 70, 104, 'vi', 'p', 1], [214, 96, 62, 'bl', 'y', 0], [314, 78, 88, 'co', 'p', 1], [396, 104, 58, 'vi', 'y', 0], [504, 74, 96, 'bl', 'p', 1], [582, 92, 66, 'co', 'y', 0], [678, 80, 92, 'vi', 'y', 1], [762, 98, 60, 'co', 'p', 0], [864, 66, 84, 'bl', 'y', 1]];
  function wcCache() {
    function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
    var o = {}, R = rng(240), c, i, x, y;
    /* 天空两层颜料 */
    o.a = mk(1080, 640); c = o.a.getContext('2d');
    [[200, 120, 300, 130, 'bl', .26], [560, 130, 330, 170, 'bl', .5], [900, 200, 260, 240, 'in', .46], [660, 330, 380, 150, 'vi', .44], [260, 360, 330, 130, 'vi', .36], [420, 500, 480, 120, 'co', .36], [860, 480, 260, 120, 'co', .3]].forEach(function (q, n) { wcWash(c, wcOval(q[0] + 30, q[1] + 30, q[2], q[3], R), WC[q[4]], 300 + n, q[5], .55, 26); });
    o.b = mk(1080, 640); c = o.b.getContext('2d');
    [[760, 90, 190, 90, 'in', .34], [480, 300, 210, 90, 'bl', .36], [920, 370, 160, 110, 'vi', .4], [130, 270, 140, 90, 'bl', .3], [620, 440, 220, 60, 'vi', .26]].forEach(function (q, n) { wcWash(c, wcOval(q[0] + 30, q[1] + 30, q[2], q[3], R), WC[q[4]], 330 + n, q[5], .7, 22); });
    /* 云：洗掉颜料露出纸 */
    o.c = [0, 1, 2].map(function (n) { var q = mk(300, 130), d = q.getContext('2d'); [[90, 74, 62, 26], [150, 56, 60, 34], [212, 76, 58, 24]].forEach(function (e, m) { wcWash(d, wcOval(e[0], e[1], e[2], e[3], R), WC.p, 350 + n * 5 + m, .62, .5, 14); }); return q; });
    /* 鲸鱼身上的水痕 */
    o.w = mk(560, 300); c = o.w.getContext('2d'); c.fillStyle = wcRgba(WC.in, .8); c.fillRect(0, 0, 560, 300);
    for (i = 0; i < 24; i++) wcWash(c, wcOval(R() * 560, R() * 200, 30 + R() * 66, 18 + R() * 40, R), i % 3 === 0 ? WC.vi : i % 3 === 1 ? WC.bl : WC.in, 370 + i, .4, .6, 10);
    for (i = 0; i < 46; i++) { c.fillStyle = wcRgba(WC.p, .4 + R() * .5); c.beginPath(); c.arc(40 + R() * 480, 40 + R() * 120, .9 + R() * 2.4, 0, TAU); c.fill(); }
    /* 小镇 */
    o.t = mk(W, H); c = o.t.getContext('2d');
    wcWash(c, [[-20, 440], [160, 424], [380, 446], [600, 420], [800, 442], [980, 424], [980, 560], [-20, 560]], WC.vi, 400, .5, .2, 16);
    WCH.forEach(function (h, n) {
      var l = h[0] - h[1] / 2, r = h[0] + h[1] / 2, tp = 500 - h[2], ov = 8;
      c.fillStyle = WC.p; c.fillRect(l, tp, h[1], h[2] + 10); wcWash(c, [[l, tp], [r, tp], [r, 520], [l, 520]], h[4] === 'p' ? WC.bl : WC[h[4]], 410 + n, h[4] === 'p' ? .22 : .5, .06, 12);
      var rf = h[5] ? [[l - ov, tp + 3], [h[0], tp - 44], [r + ov, tp + 3]] : [[l - ov, tp + 3], [l + 10, tp - 28], [r - 10, tp - 28], [r + ov, tp + 3]]; c.fillStyle = WC.p; mcPath(c, rf); c.fill(); wcWash(c, rf, WC[h[3]], 430 + n, .85, .08, 12);
    });
    [[96, 490, 20], [264, 486, 24], [448, 488, 22], [628, 490, 19], [812, 486, 24], [922, 490, 22]].forEach(function (q, n) { wcWash(c, wcOval(q[0], q[1], q[2], q[2] * 1.2, R), WC.in, 450 + n, .55, .5, 12); });
    c.strokeStyle = wcRgba(WC.pc, .75); c.lineWidth = 1.5; WCH.forEach(function (h) {
      var l = h[0] - h[1] / 2, r = h[0] + h[1] / 2, tp = 500 - h[2]; c.beginPath(); c.moveTo(l + 1, tp + 4); c.lineTo(l - 1, 512); c.moveTo(r, tp + 2); c.lineTo(r + 1, 512);
      if (h[5]) { c.moveTo(l - 10, tp + 5); c.lineTo(h[0] + 2, tp - 46); c.moveTo(h[0] - 3, tp - 45); c.lineTo(r + 10, tp + 5); } else { c.moveTo(l - 9, tp + 4); c.lineTo(l + 10, tp - 29); c.lineTo(r - 9, tp - 28); c.lineTo(r + 9, tp + 5); } c.moveTo(l - 9, tp + 3); c.lineTo(r + 9, tp + 4); c.stroke();
    });
    /* 月亮、标题底色 */
    o.m = mk(240, 240); c = o.m.getContext('2d'); wcWash(c, wcOval(120, 120, 92, 92, R), WC.p, 469, .75, .4, 18); wcWash(c, wcOval(120, 120, 76, 76, R), WC.y, 470, .42, .45, 18); c.fillStyle = WC.p; c.beginPath(); c.arc(120, 120, 43, 0, TAU); c.fill(); var ring = []; for (i = 0; i < 18; i++) ring.push([120 + Math.cos(i / 18 * TAU) * 44, 120 + Math.sin(i / 18 * TAU) * 44]); wcWash(c, ring, WC.y, 471, .8, .12, 14); wcWash(c, wcOval(108, 130, 16, 12, R), WC.co, 472, .4, .5, 10);
    o.s = mk(380, 240); c = o.s.getContext('2d'); [[180, 78, 150, 48], [170, 146, 142, 46]].forEach(function (q, n) { wcWash(c, wcOval(q[0], q[1], q[2], q[3], R), WC.p, 480 + n, .7, .45, 16); });
    /* 毛边画框：四周留白纸 */
    o.f = mk(W, H); c = o.f.getContext('2d'); c.fillStyle = WC.p; c.fillRect(0, 0, W, H); var fr = []; for (x = 24; x < 936; x += 38) fr.push([x, 24 + (R() - .5) * 9]); for (y = 24; y < 512; y += 38) fr.push([936 + (R() - .5) * 9, y]); for (x = 936; x > 24; x -= 38) fr.push([x, 514 + (R() - .5) * 9]); for (y = 514; y > 24; y -= 38) fr.push([24 + (R() - .5) * 9, y]);
    fr = wcRough(fr, R, .2, 2); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; mcPath(c, fr); c.fill(); c.globalCompositeOperation = 'source-over'; c.strokeStyle = wcRgba(WC.in, .28); c.lineWidth = 2; mcPath(c, fr); c.stroke();
    /* 纸纹颗粒 */
    o.g = mk(480, 270); c = o.g.getContext('2d'); var im = c.createImageData(480, 270), d = im.data; for (i = 0; i < d.length; i += 4) { var v = R(), up = i >= 1920 ? d[i - 1917] : 0; d[i] = d[i + 1] = d[i + 2] = v > .5 ? 255 : 60; d[i + 3] = Math.round(Math.abs(v - .5) * 26 + up * .25); } c.putImageData(im, 0, 0);
    return o;
  }
  var WCD = arr(22, 25, function (R, i) { return [R(), (R() - .5) * 150, 62 + R() * 66, 2.4 + R() * 3.6, i % 4]; }), WCSP = arr(46, 26, function (R) { return [40 + R() * 880, 36 + R() * 330, .8 + R() * 2.4, R() * TAU]; });
  S['watercolor-tale'] = function (k, t) {
    if (!WCC) WCC = wcCache(); var ph = t / C * TAU, i, u, x, fade = 1 - eio(P(t, 5.4, 5.95)), boil = Math.floor(t * 6);
    k.fillStyle = WC.p; k.fillRect(0, 0, W, H); k.lineCap = k.lineJoin = 'round';
    k.drawImage(WCC.a, -40 + Math.sin(ph) * 12, -40 + Math.cos(ph) * 8); k.globalAlpha = .62 + .38 * Math.sin(ph + 1); k.drawImage(WCC.b, -40 - Math.sin(ph) * 26, -40 + Math.sin(ph) * 10); k.globalAlpha = 1;
    WCSP.forEach(function (s) { k.globalAlpha = .35 + .6 * Math.abs(Math.sin(ph + s[3])); k.fillStyle = WC.p; k.beginPath(); k.arc(s[0], s[1], s[2], 0, TAU); k.fill(); }); k.globalAlpha = 1;
    var ms = 1 + Math.sin(ph) * .04; k.save(); k.translate(858, 108); k.scale(ms, ms); k.drawImage(WCC.m, -120, -120); k.restore();
    [[430, 40, 26, 0], [690, 318, -34, 1], [90, 300, 30, 2]].forEach(function (c) { k.drawImage(WCC.c[c[3]], c[0] + Math.sin(ph + c[3] * 2) * c[2] - 40, c[1]); });
    /* 鲸鱼：身体随波浪摆动，先是铅笔稿，再被颜料漫满 */
    function sway(v) { return Math.sin(ph * 2 - v * 3) * 26 * v * v - v * v * 44; }
    var top = [], bot = [], bel = [];
    for (i = 0; i <= 48; i++) { u = Math.pow(i / 48, 1.9); x = -215 + u * 405; var s = sway(u), th = Math.pow(Math.sin(Math.PI * Math.pow(u * .985 + .008, .56)), .72); top.push([x, s - 72 * th - 5]); bot.push([x, s + 74 * Math.pow(Math.sin(Math.PI * Math.pow(u * .985 + .008, .5)), .8) + 5]); if (u < .8) bel.push([x, s + 20 + 20 * u + (u < .1 ? (.1 - u) * -120 : 0)]); }
    function body() { k.beginPath(); top.forEach(function (p, n) { if (n) k.lineTo(p[0], p[1]); else k.moveTo(p[0], p[1]); }); for (var n = 48; n >= 0; n--) k.lineTo(bot[n][0], bot[n][1]); k.closePath(); }
    function belly() { k.beginPath(); bel.forEach(function (p, n) { if (n) k.lineTo(p[0], p[1]); else k.moveTo(p[0], p[1]); }); for (var n = bel.length - 1; n >= 0; n--) k.lineTo(bot[n][0], bot[n][1] + 2); k.closePath(); }
    var ta = Math.cos(ph * 2 - 3) * -.34 - .32, tx = top[48][0], ty = (top[48][1] + bot[48][1]) / 2;
    function tail() { k.save(); k.translate(tx - 8, ty); k.rotate(ta); k.beginPath(); k.moveTo(-6, -7); k.bezierCurveTo(18, -22, 26, -62, 78, -70); k.bezierCurveTo(72, -34, 62, -12, 44, 0); k.bezierCurveTo(64, 10, 76, 28, 84, 58); k.bezierCurveTo(36, 54, 16, 24, -6, 7); k.restore(); }
    var fa = .5 + Math.sin(ph * 2) * .3; function fin() { k.save(); k.translate(-62, 34 + sway(.38)); k.rotate(fa); k.scale(.84, .84); k.beginPath(); k.moveTo(-20, -4); k.bezierCurveTo(-8, 44, 26, 84, 74, 96); k.bezierCurveTo(66, 58, 48, 16, 22, -8); k.restore(); }
    var wy = 226 + Math.sin(ph) * 12, fl = eio(P(t, .25, 1.9)) * 520;
    k.save(); k.translate(586, wy); k.rotate(Math.sin(ph + .6) * .035);
    if (fl > 2 && fade > 0) {
      k.save(); k.beginPath(); for (i = 0; i <= 48; i++) { u = i / 48 * TAU; var rr0 = fl * (1 + .05 * Math.sin(u * 7 + 1) + .035 * Math.sin(u * 13 + t * 2)); k.lineTo(-215 + Math.cos(u) * rr0, Math.sin(u) * rr0); } k.clip();
      [[tail, 1], [body, 1]].forEach(function (q) { q[0](); k.globalAlpha = fade; k.fillStyle = WC.p; k.fill(); k.save(); k.clip(); k.drawImage(WCC.w, -240, -150); k.restore(); });
      k.save(); body(); k.clip(); belly(); k.fillStyle = wcRgba(WC.p, .86); k.fill(); k.strokeStyle = wcRgba(WC.bl, .7); k.lineWidth = 3; for (i = 1; i < 6; i++) { k.beginPath(); for (var j = 9; j < bel.length - i; j++) { var yb = bel[j][1] + i * 11; if (j === 9) k.moveTo(bel[j][0], yb); else k.lineTo(bel[j][0], yb); } k.stroke(); }
      k.fillStyle = wcRgba(WC.co, .55); k.beginPath(); k.ellipse(-140, 24 + sway(.2), 17, 10, 0, 0, TAU); k.fill(); k.restore();
      body(); k.strokeStyle = wcRgba(WC.in, .55); k.lineWidth = 3; k.stroke(); fin(); k.fillStyle = WC.p; k.fill(); k.save(); k.clip(); k.drawImage(WCC.w, -200, -60); k.restore(); fin(); k.stroke(); k.restore(); k.globalAlpha = 1;
    }
    k.strokeStyle = wcRgba(WC.pc, .85); k.lineWidth = 1.6; [tail, body, fin].forEach(function (q, n) { for (var m = 0; m < 2; m++) { k.save(); k.translate(Math.sin(boil * 1.9 + n + m * 2) * 1.1, Math.cos(boil * 2.3 + n + m) * 1.1); q(); k.stroke(); k.restore(); } });
    k.beginPath(); bel.forEach(function (p, n) { if (n > 28) return; if (n) k.lineTo(p[0], p[1]); else k.moveTo(p[0], p[1]); }); k.stroke();
    k.fillStyle = WC.pc; var ey = 2 + sway(.2); if (t % 3 > 2.8) { k.lineWidth = 3; k.beginPath(); k.arc(-134, ey - 3, 7, .2, Math.PI - .2); k.stroke(); } else { k.fillStyle = WC.p; k.beginPath(); k.arc(-134, ey, 9.5, 0, TAU); k.fill(); k.fillStyle = WC.pc; k.beginPath(); k.arc(-135, ey, 7, 0, TAU); k.fill(); k.fillStyle = WC.p; k.beginPath(); k.arc(-137, ey - 3, 2.4, 0, TAU); k.fill(); }
    /* 喷出来的是水滴和星星 */
    WCD.forEach(function (d) { u = (t / 2 + d[0]) % 1; var dx = -92 + d[1] * u * .8, dy = sway(.3) - 70 - d[2] * 3.1 * u * (1 - u * .78); k.globalAlpha = Math.min(1, u * 9, (1 - u) * 2.6); k.fillStyle = [WC.y, WC.p, WC.bl, WC.p][d[4]]; k.beginPath(); if (d[4] === 0) { for (var m = 0; m < 10; m++) { var ra = m % 2 ? d[3] * .8 : d[3] * 2, an = m / 10 * TAU - Math.PI / 2; k.lineTo(dx + Math.cos(an) * ra, dy + Math.sin(an) * ra); } k.closePath(); } else k.arc(dx, dy, d[3], 0, TAU); k.fill(); }); k.globalAlpha = 1; k.restore();
    /* 小镇和一盏盏亮起来的窗 */
    k.drawImage(WCC.t, 0, 0);
    WCH.forEach(function (h, n) { var cl2 = h[1] > 76 ? 3 : 2, rw = Math.max(1, Math.floor((h[2] - 34) / 26)); for (var a = 0; a < cl2; a++) for (var b = 0; b < rw; b++) { var wx = h[0] + (a - (cl2 - 1) / 2) * 24, yy = 500 - h[2] + 14 + b * 27, on = .5 + .5 * Math.sin(ph * (1 + (n + a) % 2) + n * 2.1 + a * 1.4 + b * 2.6); k.fillStyle = wcRgba(WC.pc, .5); k.fillRect(wx - 6, yy, 12, 15); k.fillStyle = wcRgba(WC.y, .15 + .85 * on); k.fillRect(wx - 6, yy, 12, 15); k.strokeStyle = wcRgba(WC.pc, .8); k.lineWidth = 1.2; k.strokeRect(wx - 6, yy, 12, 15); } });
    /* 屋顶上挥手的小孩和气球 */
    var kx = 396, ky = 412, wv = Math.sin(ph * 3) * .45; k.strokeStyle = WC.pc; k.lineWidth = 3; k.beginPath(); k.moveTo(kx - 4, ky); k.lineTo(kx - 4, ky - 12); k.moveTo(kx + 4, ky); k.lineTo(kx + 4, ky - 12); k.moveTo(kx + 7, ky - 27); k.lineTo(kx + 7 + Math.sin(.5 + wv) * 19, ky - 27 - Math.cos(.5 + wv) * 19); k.moveTo(kx - 7, ky - 26); k.lineTo(kx - 17, ky - 32); k.stroke();
    k.fillStyle = WC.co; k.beginPath(); k.moveTo(kx - 6, ky - 32); k.lineTo(kx + 6, ky - 32); k.lineTo(kx + 12, ky - 10); k.lineTo(kx - 12, ky - 10); k.fill(); k.fillStyle = WC.p; k.beginPath(); k.arc(kx, ky - 40, 9, 0, TAU); k.fill(); k.lineWidth = 1.5; k.stroke(); k.fillStyle = WC.pc; k.beginPath(); k.arc(kx, ky - 42, 9.5, Math.PI * .95, TAU * 1.02); k.fill();
    var gx = kx - 34 + Math.sin(ph * 2) * 6, gy = ky - 84 + Math.sin(ph) * 4; k.lineWidth = 1.2; k.beginPath(); k.moveTo(kx - 17, ky - 32); k.quadraticCurveTo(kx - 18, ky - 54, gx, gy + 19); k.stroke(); k.fillStyle = wcRgba(WC.y, .92); k.beginPath(); k.ellipse(gx, gy, 15, 19, 0, 0, TAU); k.fill(); k.strokeStyle = wcRgba(WC.pc, .7); k.stroke(); k.fillStyle = wcRgba(WC.p, .8); k.beginPath(); k.ellipse(gx - 5, gy - 7, 3, 5, .4, 0, TAU); k.fill();
    /* 标题：一个字一个字洇出来 */
    k.globalAlpha = eo(P(t, .1, .9)) * fade; k.drawImage(WCC.s, 34, 24); k.globalAlpha = 1;
    ['鲸鱼路过', '小镇上空'].forEach(function (s, r) { for (var n = 0; n < 4; n++) { var st = .5 + (r * 4 + n) * .16, q = eo(P(t, st, st + .5)) * fade; if (q <= 0) continue; var X = 104 + n * 62 + r * 14, Y = 98 + r * 68; k.globalAlpha = (1 - P(t, st, st + .7)) * .5; k.fillStyle = WC.bl; k.beginPath(); k.arc(X, Y, 14 + q * 26, 0, TAU); k.fill(); k.globalAlpha = q; txt(k, s[n], X, Y, '700 56px ' + HAND, WC.in, 'center'); } });
    k.globalAlpha = eo(P(t, 1.9, 2.4)) * fade; txt(k, '水彩绘本 · 睡前故事', 80, 222, '700 21px ' + HAND, WC.in); k.globalAlpha = 1;
    k.drawImage(WCC.g, 0, 0, W, H); k.drawImage(WCC.f, 0, 0);
  };

  g.LOOKS = S; g.LOOKS_SIZE = [W, H, C];
})(window);

/* 第 17 章 光的衍射：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin, tan = Math.tan;
function rect(s, x, y, w, h, cls, st){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body', style:st || null}, s.g); }
function ray(s, pts, cls, head){ return mk('polyline', {points:pts.map(function(p){ return (+p[0]).toFixed(1) + ',' + (+p[1]).toFixed(1); }).join(' '), class:cls || 'ray', 'marker-end':head ? s.mk[cls === 'ray2' ? 'blue' : (cls === 'w' ? 'ink' : 'red')] : null}, s.g); }
/* biconvex lens centred at (x, cy), height h */
function lens(s, x, cy, h, w){ w = w || 8; return mk('path', {d:'M ' + x + ' ' + (cy - h / 2) + ' Q ' + (x + 2 * w) + ' ' + cy + ' ' + x + ' ' + (cy + h / 2) + ' Q ' + (x - 2 * w) + ' ' + cy + ' ' + x + ' ' + (cy - h / 2) + ' Z', class:'glass'}, s.g); }
/* opaque screen along x = const from y0 to y3, with openings [[y1, y2], ...] */
function wall(s, x, y0, y3, gaps){ var y = y0; gaps.forEach(function(g){ if (g[0] > y) s.line(x, y, x, g[0], 'w2'); y = g[1]; }); if (y3 > y) s.line(x, y, x, y3, 'w2'); }
function sinc2(b){ return Math.abs(b) < 1e-9 ? 1 : Math.pow(sin(b) / b, 2); }
function multi(N, g){ var t = sin(g); if (Math.abs(t) < 1e-9) return 1; return Math.pow(sin(N * g) / (N * t), 2); }
function J1(x){ var n = 64, s = 0; for (var i = 0; i <= n; i++){ var t = PI * i / n, w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2); s += w * cos(t - x * sin(t)); } return s / (3 * n); }
function airy(x){ return Math.abs(x) < 1e-9 ? 1 : Math.pow(2 * J1(x) / x, 2); }
/* colour of a wavelength in nm: 400 → violet, 700 → red */
function lamHue(nm){ return Math.max(0, Math.min(270, 270 * (700 - nm) / 300)); }
function lamCol(nm){ return 'hsl(' + lamHue(nm).toFixed(0) + ',85%,55%)'; }
/* fringe strip: f(t) = intensity 0..1 for t in [0,1] from left to right */
function fringes(s, x0, y0, w, h, f, n, hue){
  n = n || 160;
  for (var i = 0; i < n; i++){ var t = (i + 0.5) / n, I = Math.max(0, Math.min(1, f(t)));
    mk('rect', {x:(x0 + t * w - w / n / 2).toFixed(2), y:y0, width:(w / n + 0.6).toFixed(2), height:h, style:'fill:hsl(' + (hue === undefined ? 45 : hue) + ',' + Math.round(90 * Math.min(1, I * 1.5)) + '%,' + Math.round(8 + 62 * Math.sqrt(I)) + '%)'}, s.g); }
  mk('rect', {x:x0, y:y0, width:w, height:h, class:'w', style:'fill:none;stroke-width:1'}, s.g);
}
/* direction of a ray at angle a (degrees, counter-clockwise from +x, screen y down) */
function dir(a){ return [cos(a * D), -sin(a * D)]; }
function add(p, u, t){ return [p[0] + u[0] * t, p[1] + u[1] * t]; }

/* ---------- 17.1 slit width ---------- */
(function(){
  var s = new Sch('diffF');
  s.text(170, 20, 'a ≫ λ：近似直线传播', 'ts', 'middle'); s.text(490, 20, 'a 接近 λ：衍射显著', 'ts', 'middle');
  mk('polygon', {points:'112,94 112,130 290,133 290,91', class:'zone'}, s.g);
  [100, 112, 124].forEach(function(y){ ray(s, [[30, y], [106, y]], 'ray', true); });
  wall(s, 110, 40, 190, [[94, 130]]); s.line(292, 40, 292, 190, 'w2');
  s.dim(124, 94, 124, 130, 'a', 8, 5, 'start');
  mk('polygon', {points:'432,109 432,115 612,196 612,28', class:'zone'}, s.g);
  [100, 112, 124].forEach(function(y){ ray(s, [[350, y], [426, y]], 'ray', true); });
  wall(s, 430, 40, 190, [[109, 115]]); s.line(614, 28, 614, 196, 'w2');
  [-25, -12, 0, 12, 25].forEach(function(a){ var u = dir(a), L = (612 - 434) / cos(a * D); s.line(434, 112, 434 + L * u[0], 112 + L * u[1], 'cvthin'); });
  s.text(300, 112, '屏', 'ts'); s.text(622, 116, '屏', 'ts');
  rows(s, 40, 214, ['a = 1 mm：λ/a = 6×10^{−4} rad', '屏上亮带宽约 2.2 mm'], ['t', 'tval'], 'start', 20);
  rows(s, 360, 214, ['a = 0.02 mm：λ/a = 0.03 rad', '中央亮区宽 60 mm'], ['t', 'tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 244');
})();

/* ---------- Fresnel vs Fraunhofer ---------- */
(function(){
  var s = new Sch('typesF');
  s.text(160, 20, '菲涅耳衍射', 'tb', 'middle'); s.text(490, 20, '夫琅禾费衍射', 'tb', 'middle');
  s.circ(40, 100, 5, 'dot'); wall(s, 140, 45, 155, [[90, 110]]); s.line(280, 40, 280, 160, 'w2');
  ray(s, [[40, 100], [140, 91], [280, 64]], 'ray'); ray(s, [[40, 100], [140, 109], [280, 136]], 'ray');
  s.text(40, 128, '光源', 'ts', 'middle'); s.text(140, 175, '衍射屏', 'ts', 'middle'); s.text(280, 178, '接收屏', 'ts', 'middle');
  s.circ(350, 100, 5, 'dot'); lens(s, 400, 100, 84); wall(s, 460, 40, 160, [[80, 120]]); lens(s, 530, 100, 100); s.line(614, 36, 614, 164, 'w2');
  [82, 100, 118].forEach(function(y){ ray(s, [[350, 100], [400, y], [458, y]], 'ray'); });
  var t = tan(20 * D), P = [614, 100 + 84 * t];
  [84, 100, 116].forEach(function(y){ var yl = y + 70 * t; ray(s, [[460, y], [530, yl], P], 'ray2'); });
  s.line(530, 100, 614, 100, 'cvdash'); s.circ(P[0], P[1], 3.5, 'node');
  s.text(620, 122, 'P', 't'); s.text(620, 98, 'O', 't');
  s.text(400, 52, 'L_1', 't', 'middle'); s.text(530, 44, 'L_2', 't', 'middle');
  s.line(460, 116, 512, 116, 'cvthin'); s.angle(460, 116, 48, 0, -20, 'θ');
  s.dim(530, 176, 614, 176, 'f', 0, 16);
  rows(s, 30, 210, ['光源、接收屏离衍射屏有限远'], ['ts'], 'start', 20);
  rows(s, 340, 210, ['入射光、衍射光都是平行光', 'f = 0.50 m，θ = 0.010 rad：x = 5.0 mm'], ['ts', 'tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 240');
})();

/* ---------- Huygens–Fresnel, inclination factor ---------- */
(function(){
  var s = new Sch('hfF'), C = [-100, 115], R = 200;
  var a0 = 28, a1 = -28, P0 = [C[0] + R * cos(a0 * D), C[1] - R * sin(a0 * D)], P1 = [C[0] + R * cos(a1 * D), C[1] - R * sin(a1 * D)];
  mk('path', {d:'M ' + P0[0].toFixed(1) + ' ' + P0[1].toFixed(1) + ' A ' + R + ' ' + R + ' 0 0 1 ' + P1[0].toFixed(1) + ' ' + P1[1].toFixed(1), class:'w2'}, s.g);
  s.text(P0[0] - 6, P0[1] + 4, 'S', 't', 'end');
  var Q = [C[0] + R * cos(5 * D), C[1] - R * sin(5 * D)], Pp = [270, 160];
  s.circ(Q[0], Q[1], 4, 'node'); s.text(Q[0] - 8, Q[1] - 4, 'dS', 't', 'end');
  s.vec(Q[0], Q[1], Q[0] + 70 * cos(5 * D), Q[1] - 70 * sin(5 * D), 'ink', 'e_n', Q[0] + 74, Q[1] - 16);
  s.vec(Q[0], Q[1], Pp[0] - 4, Pp[1] - 1.3, 'red', '', 0, 0); s.circ(Pp[0], Pp[1], 3.5, 'node'); s.text(Pp[0] + 6, Pp[1] + 4, 'P', 't');
  var ar = -Math.atan2(Pp[1] - Q[1], Pp[0] - Q[0]) / D;
  s.angle(Q[0], Q[1], 34, ar, 5, 'θ'); s.text((Q[0] + Pp[0]) / 2 + 4, (Q[1] + Pp[1]) / 2 + 20, 'r', 'tred');
  var p = new Plot(s.svg, {x:380, y:34, w:220, h:130}, [0, 180], [0, 1.1]);
  p.axes({xt:[0, 90, 180], yt:[0, 0.5, 1], xl:'θ/°', yl:'K(θ)', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return (1 + cos(x * D)) / 2; }, 'cv');
  [[0, 1, 'K = 1', 8, 0.72, 'start'], [90, 0.5, 'K = 0.5', 96, 0.58, 'start'], [180, 0, 'K = 0', 180, 0.2, 'end']].forEach(function(v){ mk('circle', {cx:p.X(v[0]), cy:p.Y(v[1]), r:4, class:'node'}, p.g); p.text(v[3], v[4], v[2], 'tval', v[5]); });
  s.text(490, 212, 'K(θ) = (1 + cosθ)/2', 't', 'middle');
})();

/* ---------- single slit geometry ---------- */
(function(){
  var s = new Sch('slitF'), xw = 150, A = [xw, 90], M = [xw, 130], B = [xw, 170], xl = 320, xs = 560, th = 20, u = dir(th), t = tan(th * D);
  [105, 150].forEach(function(y){ ray(s, [[30, y], [xw - 4, y]], 'ray', true); });
  wall(s, xw, 30, 230, [[90, 170]]);
  lens(s, xl, 130, 224); s.line(xs, 10, xs, 250, 'w2');
  var P = [xs, 130 - (xs - xl) * t];
  s.line(xw, 130, xs, 130, 'cvdash');
  [A, M, B].forEach(function(p){ var yl = p[1] - (xl - xw) * t; ray(s, [p, [xl, yl], P], 'ray'); });
  var C = add(B, u, 80 * sin(th * D));
  s.line(A[0], A[1], C[0], C[1], 'cvdash');
  mk('line', {x1:B[0], y1:B[1], x2:C[0], y2:C[1], class:'arr-amber', style:'stroke-width:3.5'}, s.g);
  s.line(xw, 170, xw + 26, 170, 'cvthin'); s.angle(xw, 170, 52, 0, th, 'θ');
  s.text(xw - 8, 94, 'A', 't', 'end'); s.text(xw - 8, 182, 'B', 't', 'end'); s.text(C[0] + 4, C[1] + 16, 'C', 't');
  s.dim(118, 90, 118, 170, 'a', -6, 5, 'end');
  s.text(xw + 4, 198, 'BC = a sinθ', 'tamber');
  s.text(xl, 12, 'L_2', 't', 'middle'); s.text(xs + 6, 250, 'E', 't');
  s.circ(P[0], P[1], 3.5, 'node'); s.text(xs + 8, P[1] + 4, 'P', 't'); s.text(xs + 8, 146, 'P_0', 't');
  s.dim(xs + 28, P[1], xs + 28, 130, 'x', 6, 5, 'start');
  s.dim(xl, 238, xs, 238, 'f', 0, -6);
  s.text(320, 266, 'a = 0.10 mm，λ = 600 nm，f = 0.50 m：BC = λ 时 sinθ = 6×10^{−3}，x = 3.0 mm', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 276');
})();

/* ---------- half-period zones ---------- */
function zonePanel(s, xA, n, txt){
  var yA = 60, yB = 210, a = yB - yA, h = 26, st = n * h / a, th = Math.asin(st) / D, u = dir(th);
  for (var j = 0; j < n; j++){ var y = yA + j * a / n; rect(s, xA - 7, y, 14, a / n, j % 2 ? 'zone-blue' : 'zone'); s.text(xA - 14, y + a / n / 2 + 5, String(j + 1), 't', 'end'); }
  s.line(xA, 30, xA, yA, 'w2'); s.line(xA, yB, xA, 236, 'w2');
  for (var k = 0; k <= n; k++){ var p = [xA, yB - k * a / n]; ray(s, [p, add(p, u, 96)], 'ray', true); }
  var B = [xA, yB], C = add(B, u, n * h);
  s.line(xA, yA, C[0], C[1], 'cvdash');
  for (var k2 = 1; k2 < n; k2++){ var Q = add(B, u, k2 * h); s.line(Q[0], Q[1], xA, yB - k2 * a / n, 'cvthin'); mk('circle', {cx:Q[0], cy:Q[1], r:2.4, class:'node'}, s.g); }
  mk('line', {x1:B[0], y1:B[1], x2:C[0], y2:C[1], class:'arr-amber', style:'stroke-width:3'}, s.g);
  s.text(xA - 14, yA + 4, 'A', 't', 'end'); s.text(xA + 8, yB + 18, 'B', 't'); s.text(C[0] + 6, C[1] + 6, 'C', 't');
  rows(s, xA + 120, 92, txt[0], txt[1], 'start', 28);
}
(function(){
  var s = new Sch('zoneF');
  zonePanel(s, 70, 2, [['BC = 2 · λ/2', '带 1 与带 2 抵消', '→ 暗纹（k = 1）'], ['tamber', 'ts', 'tval']]);
  zonePanel(s, 390, 3, [['BC = 3 · λ/2', '1、2 抵消，剩带 3', '→ 明纹（k = 1）'], ['tamber', 'ts', 'tval']]);
  s.text(320, 262, 'a = 0.10 mm，λ = 600 nm：左图 sinθ = 6×10^{−3}，右图 sinθ = 9×10^{−3}（角度已放大）', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 270');
})();

/* ---------- phasor arcs of a single slit ---------- */
(function(){
  var s = new Sch('phasorF'), L = 130, yb = 150;
  s.text(320, 20, '每张图的弧长都是 E_0（N 个小矢量首尾相接），合振幅是弦长', 'ts', 'middle');
  // straight
  var cx = 80; s.line(cx - L / 2, yb, cx + L / 2, yb, 'cv');
  for (var i = 0; i <= 8; i++) mk('circle', {cx:cx - L / 2 + i * L / 8, cy:yb, r:2, class:'node'}, s.g);
  s.vec(cx - L / 2, yb + 10, cx + L / 2, yb + 10, 'red', '', 0, 0);
  function arcFig(cx, turns, lab){
    var R = L / (2 * PI * turns), O = [cx, yb - R], m = Math.round(48 * turns), d = '';
    for (var k = 0; k <= m; k++){ var a = -PI / 2 + 2 * PI * turns * k / m; d += (k ? 'L' : 'M') + (O[0] + R * cos(a)).toFixed(1) + ',' + (O[1] - R * sin(a)).toFixed(1); }
    s.path(d, 'cv');
    var e = -PI / 2 + 2 * PI * turns, E = [O[0] + R * cos(e), O[1] - R * sin(e)];
    if (Math.hypot(E[0] - cx, E[1] - yb) > 3) s.vec(cx, yb, E[0], E[1] + 3, 'red', '', 0, 0); else mk('circle', {cx:cx, cy:yb, r:4.5, class:'dot'}, s.g);
    if (lab) s.text(cx - (turns > 1 ? R + 8 : 8), (yb + E[1]) / 2 + 5, lab, 'tred', 'end');
  }
  arcFig(240, 0.5, 'E'); arcFig(400, 1); arcFig(560, 1.5, 'E');
  s.text(560 + 24, 116, '绕 1.5 圈', 'ts');
  rows(s, 80, 190, ['θ = 0', 'E = E_0'], ['t', 'tval'], 'middle', 20);
  rows(s, 240, 190, ['a sinθ = λ/2', 'E = 0.64E_0', 'I = 0.41I_0'], ['t', 'tval', 'tval'], 'middle', 20);
  rows(s, 400, 190, ['a sinθ = λ', 'E = 0（暗纹）'], ['t', 'tval'], 'middle', 20);
  rows(s, 560, 190, ['a sinθ = 1.5λ', 'E = 0.21E_0', 'I = 0.045I_0'], ['t', 'tval', 'tval'], 'middle', 20);
  s.svg.setAttribute('viewBox', '0 0 640 240');
})();

/* ---------- zone bars for the examples ---------- */
function zbar(s, x, y, h, n, side){
  for (var j = 0; j < n; j++){ rect(s, x, y + j * h / n, 24, h / n, j % 2 ? 'zone-blue' : 'zone'); s.text(x + 12, y + (j + 0.5) * h / n + 5, String(j + 1), 'ts', 'middle'); }
  mk('rect', {x:x, y:y, width:24, height:h, class:'w', style:'fill:none;stroke-width:1.2'}, s.g);
  if (side) s.text(x + 32, y + h / 2 + 5, side, 'ts');
}
(function(){
  var s = new Sch('ex1F');
  zbar(s, 70, 30, 150, 6, '3 对抵消'); zbar(s, 290, 30, 75, 3, '剩 1 带'); zbar(s, 500, 30, 150, 4, '2 对抵消');
  rows(s, 82, 206, ['原缝宽 a', 'a sinθ = 6 · λ/2', '第 3 级暗纹'], ['ts', 't', 'tval'], 'middle', 20);
  rows(s, 302, 206, ['缝宽 a/2', 'a_1 sinθ = 3 · λ/2', '第 1 级明纹'], ['ts', 't', 'tval'], 'middle', 20);
  rows(s, 512, 206, ['波长 λ_2 = 1.5λ', 'a sinθ = 4 · λ_2/2', '第 2 级暗纹'], ['ts', 't', 'tval'], 'middle', 20);
  s.text(320, 278, 'λ = 500 nm，a = 0.15 mm，f = 0.50 m：P 在 x = 5.0 mm 处', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 288');
})();
(function(){
  var s = new Sch('ex2F');
  zbar(s, 140, 20, 140, 4, '2 对抵消'); zbar(s, 420, 20, 70, 2, '1 对抵消');
  rows(s, 152, 186, ['原缝宽：a sinθ = 2λ = 4 · λ/2', '第 2 级暗纹'], ['t', 'tval'], 'middle', 20);
  rows(s, 432, 186, ['缝宽减半：a′sinθ = λ = 2 · λ/2', '第 1 级暗纹'], ['t', 'tval'], 'middle', 20);
  s.text(320, 238, 'λ = 600 nm，a = 0.12 mm，f = 0.50 m：P 在 x = 5.0 mm；a′ = 0.06 mm 时第 1 级暗纹也在 5.0 mm', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 248');
})();
(function(){
  var s = new Sch('ex3F');
  zbar(s, 80, 30, 150, 3);
  s.text(114, 85, '带 1、2：对应点光程差 λ/2，', 'ts'); s.text(114, 105, '两两抵消', 'ts'); s.text(114, 160, '带 3：剩下，贡献明纹', 'tval');
  var O = [470, 105], R = 40;
  mk('path', {d:'M ' + O[0] + ' ' + (O[1] + R) + ' A ' + R + ' ' + R + ' 0 0 0 ' + O[0] + ' ' + (O[1] - R), class:'cv'}, s.g);
  mk('path', {d:'M ' + O[0] + ' ' + (O[1] - R) + ' A ' + R + ' ' + R + ' 0 0 0 ' + O[0] + ' ' + (O[1] + R), class:'cv2'}, s.g);
  var R3 = R + 9; mk('path', {d:'M ' + O[0] + ' ' + (O[1] + R3) + ' A ' + R3 + ' ' + R3 + ' 0 0 0 ' + O[0] + ' ' + (O[1] - R3), class:'cv4'}, s.g);
  s.vec(O[0], O[1] + R, O[0], O[1] - R + 3, 'red', '', 0, 0);
  s.text(O[0] + R - 4, O[1] + 4, '1', 'tval', 'end'); s.text(O[0] - R - 6, O[1] + 4, '2', 'tblue', 'end'); s.text(O[0] + R3 + 6, O[1] + 4, '3', 'tamber');
  s.text(O[0] - 6, O[1] + 4, 'E', 'tred', 'end');
  rows(s, 380, 186, ['1、2 两段合成一整圈：合振幅 0', '3：半圈，弦长 E = (2/π)(E_0/3) = 0.21E_0', 'I = 4.5% I_0：第 1 级明纹'], ['ts', 't', 'tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 240');
})();

/* ---------- single-slit intensity ---------- */
(function(){
  var s = new Sch('patF');
  var p = new Plot(s.svg, {x:60, y:120, w:520, h:120}, [-12, 12], [0, 1.05]);
  s.text(320, 26, '屏上的条纹（a = 0.10 mm，λ = 600 nm，f = 0.50 m）', 'ts', 'middle');
  fringes(s, p.X(-12), 36, p.X(12) - p.X(-12), 40, function(t){ return sinc2(PI * (-12 + 24 * t) / 3); }, 240);
  s.dim(p.X(-3), 98, p.X(3), 98, 'Δx_0 = 6 mm', 0, -6); s.dim(p.X(3), 98, p.X(6), 98, 'Δx = 3 mm', 0, -6);
  p.axes({xt:[-9, -6, -3, 0, 3, 6, 9], yt:[0, 0.5, 1], xl:'x/mm', yl:'I/I_0', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return sinc2(PI * x / 3); }, 'cv', -12, 12, 600);
  p.fn(function(x){ return 10 * sinc2(PI * x / 3); }, 'cvdash', 3, 12, 300); p.fn(function(x){ return 10 * sinc2(PI * x / 3); }, 'cvdash', -12, -3, 300);
  p.text(4.3, 0.56, '4.7%', 'tval', 'middle'); p.text(7.4, 0.25, '1.6%', 'tval', 'middle'); p.text(-5.8, 0.62, '虚线：×10', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 276');
})();

/* ---------- demo: slit width and wavelength ---------- */
(function(){
  var svg = document.getElementById('slitDemo'), out = document.getElementById('slitDemoOut');
  if (!svg) return;
  bindSliders(['sa', 'sl'], {sa:function(v){ return v.toFixed(2) + '\\,\\mathrm{mm}'; }, sl:function(v){ return v.toFixed(0) + '\\,\\mathrm{nm}'; }}, function(v){
    svg.innerHTML = ''; svg.__mk = null;
    var s = new Sch(svg), a = v.sa, lam = v.sl, k = PI * a / (5e-4 * lam);
    var p = new Plot(svg, {x:60, y:80, w:520, h:110}, [-40, 40], [0, 1.05]);
    fringes(s, p.X(-40), 24, p.X(40) - p.X(-40), 36, function(t){ return sinc2(k * (-40 + 80 * t)); }, 260, lamHue(lam));
    p.axes({xt:[-40, -20, 0, 20, 40], yt:[0, 1], xl:'x/mm', yl:'I/I_0', xAtBottom:true, yAtLeft:true});
    p.fn(function(x){ return sinc2(k * x); }, 'cv', -40, 40, 800);
    var w = lam * 1e-3 / a;
    if (w / 2 < 38) s.dim(p.X(-w / 2), 70, p.X(w / 2), 70, '', 0, 0);
    s.text(320, 226, 'f = 0.50 m；第 1 级暗纹 x_1 = fλ/a = ' + (w / 2).toFixed(2) + ' mm', 'tval', 'middle');
    setTex(out, '中央明纹宽 \\(\\Delta x_0=2f\\lambda/a=' + w.toFixed(1) + '\\,\\mathrm{mm}\\)；缝宽减半或波长加倍，条纹都变宽一倍');
  });
})();

/* ---------- white light through a single slit ---------- */
function bands(s, X, rowsY, kList, rng, lab){
  kList.forEach(function(k, r){
    var y = rowsY[r], lo = rng(k, 400), hi = rng(k, 760), step = 4;
    for (var l = 400; l < 760; l += step){ var v0 = rng(k, l), v1 = rng(k, l + step); if (X(v0) === null) continue; var x0 = X(v0), x1 = X(Math.min(v1, lab.cut || 1e9)); if (x1 <= x0) continue; mk('rect', {x:x0.toFixed(1), y:y, width:(x1 - x0 + 0.6).toFixed(1), height:22, style:'fill:' + lamCol(l)}, s.g); }
    s.text(52, y + 16, 'k = ' + k, 't', 'end');
    s.text(X(lo) - 4, y + 16, lab.f(lo), 'ts', 'end');
    if (!lab.cut || hi <= lab.cut) s.text(X(hi) + 4, y + 16, lab.f(hi), 'ts');
  });
}
(function(){
  var s = new Sch('whiteF'), x0 = 60, W = 540, V = 2800, X = function(v){ return x0 + v / V * W; };
  rect(s, X(1000), 46, X(1140) - X(1000), 70, 'zone-red'); rect(s, X(1400), 86, X(1900) - X(1400), 70, 'zone-red');
  s.text(X(1070), 40, '重叠', 'tred', 'middle');
  bands(s, X, [50, 90, 130], [1, 2, 3], function(k, l){ return (2 * k + 1) * l / 2; }, {f:function(v){ return String(Math.round(v)); }});
  mk('rect', {x:X(0) - 3, y:46, width:6, height:110, style:'fill:#fff;stroke:var(--ink);stroke-width:1'}, s.g);
  s.line(x0, 170, x0 + W + 10, 170, 'axis');
  [0, 500, 1000, 1500, 2000, 2500].forEach(function(v){ s.line(X(v), 170, X(v), 175, 'axis'); s.text(X(v), 190, String(v), 'ts', 'middle'); });
  s.text(x0 + W + 14, 174, 'a sinθ/nm', 't');
  s.text(X(0) + 6, 22, '0 级：白色', 'ts');
  s.svg.setAttribute('viewBox', '0 0 640 200');
})();

/* ---------- circular aperture, Airy disc ---------- */
(function(){
  var s = new Sch('airyF');
  [97, 123].forEach(function(y){ ray(s, [[20, y], [66, y]], 'ray', true); });
  wall(s, 70, 40, 180, [[85, 135]]); lens(s, 112, 110, 118); s.line(222, 40, 222, 180, 'w2');
  s.line(112, 110, 222, 70, 'cvdash'); s.line(112, 110, 222, 110, 'cvthin');
  s.angle(112, 110, 50, 0, 20, 'θ_1');
  s.dim(234, 70, 234, 110, 'R', 6, 5, 'start');
  s.dim(52, 85, 52, 135, 'd', -6, 5, 'end');
  s.dim(112, 196, 222, 196, 'f', 0, -6);
  var C = [318, 110], sc = 18;
  mk('rect', {x:C[0] - 64, y:C[1] - 64, width:128, height:128, rx:6, style:'fill:hsl(45,40%,6%)'}, s.g);
  for (var r = 63; r >= 0.5; r -= 0.8){ var I = airy(PI * r / sc); mk('circle', {cx:C[0], cy:C[1], r:r.toFixed(1), style:'fill:hsl(45,' + Math.round(90 * Math.min(1, I * 3)) + '%,' + Math.round(6 + 70 * Math.pow(I, 0.35)) + '%)'}, s.g); }
  s.text(C[0], 34, '屏上：艾里斑与圆环', 'ts', 'middle'); s.text(C[0], 196, 'R = 0.37 mm', 'tval', 'middle');
  var p = new Plot(s.svg, {x:420, y:40, w:190, h:130}, [0, 3.6], [0, 1.05]);
  p.axes({xt:[0, 1.22, 2.23, 3.24], xf:function(v){ return String(v); }, yt:[0, 0.5, 1], yl:'I/I_0', xAtBottom:true, yAtLeft:true});
  p.fn(function(u){ return airy(PI * u); }, 'cv', 0, 3.6, 300);
  p.fn(function(u){ return 10 * airy(PI * u); }, 'cvdash', 1.24, 3.6, 200);
  p.text(1.68, 0.3, '1.7%', 'tval', 'middle');
  s.text(515, 210, 'sinθ（单位 λ/d）', 'ts', 'middle');
  rows(s, 20, 228, ['λ = 600 nm，d = 2.0 mm，f = 1.0 m：θ_1 = 1.22λ/d = 3.66×10^{−4} rad'], ['tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 240');
})();

/* ---------- Rayleigh criterion ---------- */
(function(){
  var s = new Sch('rayF'), K = 3.8317;
  [[1.5, '能分辨', 30], [1.0, '恰能分辨', 240], [0.7, '不能分辨', 450]].forEach(function(c){
    var sep = c[0], p = new Plot(s.svg, {x:c[2], y:40, w:165, h:120}, [-1.6, 2.6], [0, 1.45]);
    var I1 = function(u){ return airy(K * u); }, I2 = function(u){ return airy(K * (u - sep)); };
    s.line(c[2], p.Y(0), c[2] + 165, p.Y(0), 'axis');
    p.fn(I1, 'cv3', -1.6, 2.6, 300); p.fn(I2, 'cv2', -1.6, 2.6, 300); p.fn(function(u){ return I1(u) + I2(u); }, 'cvdash', -1.6, 2.6, 300);
    s.text(c[2] + 82, 24, c[1], 'tb', 'middle');
    s.text(c[2] + 82, 182, 'Δθ = ' + (sep === 1 ? '' : sep) + 'θ_R', 't', 'middle');
    if (sep === 1){ var m = I1(0.5) + I2(0.5); mk('circle', {cx:p.X(0.5), cy:p.Y(m), r:3.5, class:'node'}, s.g); p.text(0.5, m + 0.36, (m * 100).toFixed(1) + '%', 'tval', 'middle'); }
  });
  s.text(320, 214, 'λ = 550 nm，d = 3.0 mm：θ_R = 1.22λ/d = 2.24×10^{−4} rad；红、蓝为两个艾里斑，虚线为合成光强', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 226');
})();

/* ---------- example 17-2, the eye ---------- */
(function(){
  var s = new Sch('ex4F'), E = [520, 100];
  s.line(110, 20, 110, 180, 'w2'); s.circ(110, 40, 4, 'node'); s.circ(110, 160, 4, 'node');
  ray(s, [[110, 40], E, [600, 100 + 80 * 60 / 410]], 'ray'); ray(s, [[110, 160], E, [600, 100 - 80 * 60 / 410]], 'ray2');
  lens(s, E[0], E[1], 46, 6); s.text(E[0] + 14, 66, 'd = 3 mm', 'ts');
  s.angle(E[0], E[1], 44, 180 - Math.atan(60 / 410) / D, 180 + Math.atan(60 / 410) / D);
  s.text(476, 82, 'θ_R', 'ts', 'middle');
  s.dim(96, 40, 96, 160, 'l = 2 mm', -6, 5, 'end');
  s.dim(110, 196, E[0], 196, 'x = l/θ_R = 8.9 m', 0, -6);
  s.text(320, 20, 'θ_R = 1.22λ/d = 1.22×550 nm/3 mm = 2.24×10^{−4} rad', 'tval', 'middle');
  s.text(120, 186, '黑板', 'ts');
  s.svg.setAttribute('viewBox', '0 0 640 206');
})();

/* ---------- grating ---------- */
(function(){
  var s = new Sch('gratF'), xg = 200, d = 24, a = 8, y0 = 94, N = 6, th = 25, u = dir(th), t = tan(th * D), xl = 320, xs = 560;
  var gaps = []; for (var j = 0; j < N; j++) gaps.push([y0 + j * d, y0 + j * d + a]);
  wall(s, xg, 20, 250, gaps);
  [170, 194, 218].forEach(function(y){ ray(s, [[40, y + 4], [xg - 4, y + 4]], 'ray', true); });
  lens(s, xl, 130, 220); s.line(xs, 6, xs, 254, 'w2');
  var P = [xs, 130 - (xs - xl) * t];
  for (var k = 0; k < N; k++){ var p = [xg, y0 + k * d + a / 2]; ray(s, [p, [xl, p[1] - (xl - xg) * t], P], 'ray'); }
  s.line(xl, 130, xs, 130, 'cvdash');
  var S1 = [xg, y0 + a / 2], S2 = [xg, y0 + d + a / 2], F = add(S2, u, d * sin(th * D));
  s.line(S1[0], S1[1], F[0], F[1], 'cvdash'); mk('line', {x1:S2[0], y1:S2[1], x2:F[0], y2:F[1], class:'arr-amber', style:'stroke-width:3.5'}, s.g);
  s.text(xg - 10, 116, 'δ = d sinθ', 'tamber', 'end');
  s.text(xg - 10, 146, 'N 条缝', 'ts', 'end');
  var yb = y0 + (N - 1) * d + a / 2; s.line(xg, yb, xg + 70, yb, 'cvthin'); s.angle(xg, yb, 50, 0, th, 'θ');
  s.text(xl, 14, 'L', 't', 'middle'); s.circ(P[0], P[1], 3.5, 'node'); s.text(xs + 8, P[1] + 4, 'P', 't'); s.text(xs + 8, 134, 'P_0', 't');
  s.dim(xl, 250, xs, 250, 'f', 0, -6);
  rows(s, 30, 276, ['每毫米 500 条：d = a + b = 2.0 μm', 'λ = 589.3 nm：sinθ_1 = λ/d = 0.295，θ_1 = 17.1°'], ['t', 'tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 300');
})();

/* ---------- fans of diffraction orders ---------- */
function fan(s, C, R, list, inc){
  s.line(C[0], C[1] - 70, C[0], C[1] + 70, 'w2');
  if (inc === undefined) ray(s, [[C[0] - 90, C[1]], [C[0] - 4, C[1]]], 'w', true);
  else { var ui = dir(inc); ray(s, [[C[0] - 90 * ui[0], C[1] - 90 * ui[1]], [C[0] - 4 * ui[0], C[1] - 4 * ui[1]]], 'w', true); }
  s.line(C[0], C[1], C[0] + R - 8, C[1], 'cvthin');
  list.forEach(function(o){ var u = dir(o.a), E = add(C, u, R);
    if (o.miss) mk('line', {x1:C[0], y1:C[1], x2:E[0], y2:E[1], class:'cvdash'}, s.g); else ray(s, [C, E], o.cls || 'ray', true);
    var L = add(C, u, R + 10); s.text(L[0] + 2, L[1] + 5, o.lab, o.miss ? 'ts' : (o.tc || 't'), o.an || 'start'); });
}
function orders(lamOverD, kmin, kmax, sinI, miss){
  var l = []; for (var k = kmax; k >= kmin; k--){ var sv = (sinI || 0) + k * lamOverD; if (Math.abs(sv) >= 1) continue; var a = Math.asin(sv) / D, m = miss && miss(k);
    l.push({a:a, miss:m, lab:(k > 0 ? '+' : (k < 0 ? '−' : '')) + Math.abs(k) + (m ? ' 缺级' : '：' + nf(a, 1) + '°')}); }
  return l;
}
(function(){
  var s = new Sch('ex5F');
  fan(s, [180, 115], 92, orders(550 / 2000, -3, 3));
  rows(s, 380, 50, ['λ = 550 nm，d = 2.0 μm', 'k < d/λ = 3.64', '最高为第 3 级', '第 4 级：sinθ = 1.10 > 1', '不存在'], ['t', 't', 'tval', 'ts', 'ts'], 'start', 28);
  s.svg.setAttribute('viewBox', '0 0 640 236');
})();
(function(){
  var s = new Sch('ex6F');
  fan(s, [180, 115], 92, orders(589.3 / 2000, -3, 3));
  rows(s, 380, 50, ['λ = 589.3 nm，d = 2.0 μm', 'k < d/λ = 3.4', '0、±1、±2、±3', '共 7 条'], ['t', 't', 't', 'tval'], 'start', 28);
  s.svg.setAttribute('viewBox', '0 0 640 236');
})();

/* ---------- N = 4: dark fringes and phasor polygons ---------- */
(function(){
  var s = new Sch('nF');
  var p = new Plot(s.svg, {x:70, y:30, w:500, h:120}, [-0.12, 1.12], [0, 1.05]);
  p.axes({xt:[0, 0.25, 0.5, 0.75, 1], xf:function(v){ return ['0', 'λ/4', '2λ/4', '3λ/4', 'λ'][Math.round(v * 4)]; }, yt:[0, 0.5, 1], xl:'d sinθ', yl:'I/I_0', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return multi(4, PI * x); }, 'cv', -0.12, 1.12, 600);
  p.text(0.05, 0.95, '主极大 k = 0', 'ts'); p.text(0.95, 0.95, 'k = 1', 'ts', 'end');
  p.text(0.367, 0.16, '7.4%', 'tval', 'middle'); p.text(0.634, 0.16, '7.4%', 'tval', 'middle');
  s.text(320, 196, '4 个振幅矢量首尾相接（相邻相位差 Δφ = 2πd sinθ/λ）', 'ts', 'middle');
  [[0, 'Δφ = 0：主极大'], [0.25, 'π/2：闭合'], [0.5, 'π：闭合'], [0.75, '3π/2：闭合'], [1, '2π：主极大']].forEach(function(c){
    var dphi = 2 * PI * c[0], L = 20, pts = [[0, 0]];
    for (var i = 0; i < 4; i++){ var a = i * dphi, q = pts[pts.length - 1]; pts.push([q[0] + L * cos(a), q[1] - L * sin(a) + (Math.abs(c[0] - 0.5) < 1e-6 ? 5 : 0)]); }
    var xs = pts.map(function(q){ return q[0]; }), ys = pts.map(function(q){ return q[1]; });
    var ox = p.X(c[0]) - (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, oy = 232 - (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
    for (var j = 0; j < 4; j++) s.arrow(pts[j][0] + ox, pts[j][1] + oy, pts[j + 1][0] + ox, pts[j + 1][1] + oy, '', 'acc');
    s.text(p.X(c[0]), 280, c[1], 'ts', 'middle');
  });
  s.svg.setAttribute('viewBox', '0 0 640 290');
})();

/* ---------- grating = single slit × multi slit ---------- */
function prodPlot(svg, box, N, r, xr, o){
  o = o || {};
  var p = new Plot(svg, box, xr, [0, 1.1]);
  var env = function(u){ return sinc2(PI * u / r); }, f = function(u){ return env(u) * multi(N, PI * u); };
  var ticks = []; for (var k = Math.ceil(xr[0]); k <= Math.floor(xr[1]); k++) ticks.push(k);
  if (o.ticks !== false) p.axes({xt:ticks, xf:function(v){ return v > 0 ? '+' + v : (v < 0 ? '−' + (-v) : '0'); }, yt:[], xAtBottom:true, yAtLeft:true, grid:false});
  else mk('line', {x1:box.x, y1:p.Y(0), x2:box.x + box.w, y2:p.Y(0), class:'axis'}, p.g);
  if (o.env !== false) p.fn(env, 'cvdash', xr[0], xr[1], 400);
  p.fn(o.only === 'env' ? env : (o.only === 'multi' ? function(u){ return multi(N, PI * u); } : f), o.cls || 'cv', xr[0], xr[1], 1400);
  return p;
}
(function(){
  var s = new Sch('prodF'), xr = [-4.4, 4.4];
  prodPlot(s.svg, {x:70, y:24, w:500, h:58}, 5, 3, xr, {ticks:false, env:false, only:'multi', cls:'cv2'});
  prodPlot(s.svg, {x:70, y:110, w:500, h:58}, 5, 3, xr, {ticks:false, env:false, only:'env', cls:'cv3'});
  var p = prodPlot(s.svg, {x:70, y:196, w:500, h:72}, 5, 3, xr, {});
  s.text(578, 56, '多缝干涉', 'tblue'); s.text(578, 142, '单缝衍射', 'tred'); s.text(578, 236, '光栅', 'tb');
  [-3, 3].forEach(function(k){ p.vline(k, 'cvthin'); p.text(k + (k > 0 ? 0.12 : -0.12), 0.55, '缺级', 'tred', k > 0 ? 'start' : 'end'); });
  s.text(320, 302, '横轴 d sinθ/λ（主极大处等于 k）；N = 5，d = 3a', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 312');
})();

/* ---------- demo: grating N and d/a ---------- */
(function(){
  var svg = document.getElementById('gratDemo'), out = document.getElementById('gratDemoOut');
  if (!svg) return;
  bindSliders(['gN', 'gR'], {gN:function(v){ return String(v); }, gR:function(v){ return v.toFixed(1); }}, function(v){
    svg.innerHTML = ''; svg.__mk = null;
    var N = Math.round(v.gN), r = v.gR, s = new Sch(svg);
    prodPlot(svg, {x:60, y:30, w:520, h:150}, N, r, [-7.2, 7.2], {});
    s.text(320, 222, '横轴 d sinθ/λ；虚线是单缝衍射包络', 'ts', 'middle');
    var miss = []; for (var k = 1; k <= 7; k++){ var kk = k / r; if (Math.abs(kk - Math.round(kk)) < 1e-6) miss.push(k); }
    var inside = Math.abs(r - Math.round(r)) < 1e-6 ? 2 * Math.round(r) - 1 : 2 * Math.floor(r) + 1;
    setTex(out, '中央包络内的主极大 \\(' + inside + '\\) 条；缺级 ' + (miss.length ? '\\(k=' + miss.map(function(k){ return '\\pm' + k; }).join(',') + '\\)' : '（图中范围内没有）') + '；相邻主极大之间 \\(N-1=' + (N - 1) + '\\) 条暗纹');
  });
})();
(function(){
  var s = new Sch('ex7F'), p = prodPlot(s.svg, {x:70, y:30, w:500, h:120}, 6, 2, [-5.4, 5.4], {});
  [-4, -2, 2, 4].forEach(function(k){ p.text(k, 0.32, '缺', 'tred', 'middle'); });
  s.text(320, 196, 'd = 2a（即 a = b），N = 6：k = 2k′，偶数级全部缺级；横轴 d sinθ/λ', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 206');
})();
(function(){
  var s = new Sch('ex8F'), p = prodPlot(s.svg, {x:70, y:30, w:500, h:120}, 8, 3, [-3.6, 3.6], {});
  [-3, 3].forEach(function(k){ p.text(k, 0.32, '缺级', 'tred', 'middle'); });
  p.text(0, 1.02, '0、±1、±2：5 条', 'tval', 'middle');
  s.text(320, 196, 'd = 3 μm，a = 1 μm：中央包络内 |k| < d/a = 3；横轴 d sinθ/λ', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 206');
})();

/* ---------- oblique incidence ---------- */
(function(){
  var s = new Sch('oblF'), xg = 210, A = [xg, 95], B = [xg, 175], d = 80, i0 = 30, th = 50, ui = dir(i0), ud = dir(th);
  wall(s, xg, 20, 226, [[90, 100], [170, 180]]);
  s.line(xg - 50, 95, xg + 80, 95, 'cvthin'); s.line(xg - 60, 175, xg + 60, 175, 'cvthin');
  ray(s, [add(A, ui, -90), A], 'ray', true); ray(s, [add(B, ui, -90), B], 'ray', true);
  var C = add(A, ui, -d * sin(i0 * D)); s.line(B[0], B[1], C[0], C[1], 'cvdash');
  mk('line', {x1:C[0], y1:C[1], x2:A[0], y2:A[1], class:'arr-amber', style:'stroke-width:3.5'}, s.g);
  ray(s, [A, add(A, ud, 100)], 'ray2', true); ray(s, [B, add(B, ud, 100)], 'ray2', true);
  var Dp = add(B, ud, d * sin(th * D)); s.line(A[0], A[1], Dp[0], Dp[1], 'cvdash');
  mk('line', {x1:B[0], y1:B[1], x2:Dp[0], y2:Dp[1], class:'arr-amber', style:'stroke-width:3.5'}, s.g);
  s.angle(xg, 175, 30, 180, 210, 'i'); s.angle(xg, 95, 30, 0, th, 'θ');
  s.text(xg + 8, 90, 'A', 't'); s.text(xg + 8, 194, 'B', 't'); s.text(C[0] - 6, C[1] - 4, 'C', 't', 'end'); s.text(Dp[0] + 6, Dp[1] + 12, 'D', 't');
  s.dim(xg + 30, 95, xg + 30, 175, '', 0, 0); s.text(xg + 36, 166, 'd', 't');
  rows(s, 20, 246, ['AC = d sin i（光栅前），BD = d sinθ（光栅后）', 'δ = BD − AC = d(sinθ − sin i) = kλ'], ['tamber', 't'], 'start', 20);
  var Cf = [470, 130], list = orders(589.3 / 2000, -5, 1, 0.5).map(function(o){ o.cls = 'ray2'; return o; });
  fan(s, Cf, 96, list, i0);
  s.text(500, 16, 'd = 2 μm，λ = 589.3 nm，i = 30°', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 276');
})();
(function(){
  var s = new Sch('ex9F');
  fan(s, [130, 120], 82, orders(589.3 / 2000, -3, 3));
  fan(s, [430, 120], 82, orders(589.3 / 2000, -5, 1, 0.5).map(function(o){ o.cls = 'ray2'; return o; }), 30);
  s.text(130, 226, '垂直入射：−3 ~ +3，共 7 条', 'tval', 'middle'); s.text(430, 236, 'i = 30°：−5 ~ +1，共 7 条，最高 5 级', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 246');
})();
(function(){
  var s = new Sch('ex10F'), even = function(k){ return k !== 0 && k % 2 === 0; };
  fan(s, [130, 120], 82, orders(589 / 2000, -3, 3, 0, even));
  fan(s, [430, 120], 82, orders(589 / 2000, -5, 1, 0.5, even).map(function(o){ o.cls = 'ray2'; return o; }), 30);
  s.text(130, 226, '垂直入射：0、±1、±3，共 5 条', 'tval', 'middle'); s.text(430, 236, 'i = 30°：+1、0、−1、−3、−5，共 5 条', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 246');
})();

/* ---------- grating spectra ---------- */
(function(){
  var s = new Sch('specF'), x0 = 70, W = 520, X = function(v){ return x0 + v / 1.05 * W; };
  rect(s, X(0.6), 76, X(0.76) - X(0.6), 70, 'zone-red');
  bands(s, X, [40, 80, 120], [1, 2, 3], function(k, l){ return k * l / 2000; }, {f:function(v){ return v.toFixed(2); }, cut:1});
  s.text(X(1) + 4, 136, '1（第 3 级只到 667 nm）', 'ts');
  mk('rect', {x:X(0), y:36, width:6, height:110, style:'fill:#fff;stroke:var(--ink);stroke-width:1'}, s.g);
  s.line(x0, 166, x0 + W + 10, 166, 'axis');
  [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function(v){ s.line(X(v), 166, X(v), 171, 'axis'); s.text(X(v), 186, String(v), 'ts', 'middle'); });
  s.text(x0 + W + 14, 170, 'sinθ', 't');
  s.text(X(0.68), 30, '2、3 级重叠', 'tred', 'middle');
  s.text(320, 210, 'd = 2.0 μm，白光 400 ~ 760 nm；0 级为白色', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 220');
})();
(function(){
  var s = new Sch('ex11F'), x0 = 70, W = 500, X = function(v){ return x0 + v / 2400 * W; };
  rect(s, X(1200), 76, X(1520) - X(1200), 70, 'zone-red');
  bands(s, X, [40, 80, 120], [1, 2, 3], function(k, l){ return k * l; }, {f:function(v){ return String(Math.round(v)); }});
  s.text(X(1360), 30, '重叠', 'tred', 'middle'); s.text(X(780), 30, '间隙 760 ~ 800', 'tval', 'middle');
  s.line(x0, 166, x0 + W + 10, 166, 'axis');
  [0, 400, 800, 1200, 1600, 2000, 2400].forEach(function(v){ s.line(X(v), 166, X(v), 171, 'axis'); s.text(X(v), 186, String(v), 'ts', 'middle'); });
  s.text(x0 + W + 14, 170, 'kλ/nm', 't');
  s.svg.setAttribute('viewBox', '0 0 640 196');
})();

/* ---------- resolving power ---------- */
(function(){
  var s = new Sch('resF'), N = 10, d = 2000;
  var p = new Plot(s.svg, {x:70, y:30, w:500, h:130}, [0.585, 0.645], [0, 1.15]);
  p.axes({xt:[0.59, 0.6, 0.61, 0.62, 0.63, 0.64], xf:function(v){ return v.toFixed(2); }, yt:[0, 0.5, 1], xl:'sinθ', yl:'I/I_0', xAtBottom:true, yAtLeft:true});
  var Ib = function(x){ return multi(N, PI * d * x / 600); }, Ir = function(x){ return multi(N, PI * d * x / 630); };
  p.fn(Ib, 'cv2', 0.585, 0.645, 600); p.fn(Ir, 'cv3', 0.585, 0.645, 600); p.fn(function(x){ return Ib(x) + Ir(x); }, 'cvdash', 0.585, 0.645, 600);
  p.text(0.598, 1.06, '600 nm', 'tblue', 'end'); p.text(0.632, 1.06, '630 nm', 'tred');
  var mn = 9; for (var x = 0.605; x < 0.625; x += 2e-5) mn = Math.min(mn, Ib(x) + Ir(x));
  p.text(0.615, mn + 0.08, '凹处 ' + Math.round(mn * 100) + '%', 'ts', 'middle');
  s.text(320, 206, 'N = 10，k = 2：R = kN = 20，Δλ = λ/R = 30 nm；红峰落在蓝峰旁的第一个极小 sinθ = 0.630 处', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 216');
})();
(function(){
  var s = new Sch('ex12F'), d = 2000;
  [[500, 30, 'N = 500：恰能分辨'], [250, 340, 'N = 250：分不开']].forEach(function(c){
    var N = c[0], p = new Plot(s.svg, {x:c[1] + 20, y:36, w:240, h:110}, [0.5884, 0.5902], [0, 1.6]);
    p.axes({xt:[0.589, 0.590], xf:function(v){ return v.toFixed(3); }, yt:[], xl:'', xAtBottom:true, yAtLeft:true, grid:false});
    var I1 = function(x){ return multi(N, PI * d * x / 589.00); }, I2 = function(x){ return multi(N, PI * d * x / 589.59); };
    p.fn(I1, 'cv2', 0.5884, 0.5902, 500); p.fn(I2, 'cv3', 0.5884, 0.5902, 500); p.fn(function(x){ return I1(x) + I2(x); }, 'cvdash', 0.5884, 0.5902, 500);
    s.text(c[1] + 140, 22, c[2], 'tb', 'middle');
  });
  s.text(320, 182, 'sinθ（d = 2 μm，第 2 级）；蓝 589.00 nm，红 589.59 nm，虚线为合成', 'ts', 'middle');
  s.text(320, 206, 'N = λ/(kΔλ) = 589.3/(2×0.59) = 499.4 → 至少 500 条', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 216');
})();
(function(){
  var s = new Sch('ex13F');
  rows(s, 20, 40, ['λ_1 = 600 nm：d sin30° = 2λ_1', 'd = 2.4 μm', 'R = λ_1/Δλ = kN：N = 6×10^{4}', 'λ_2 = 400 nm：d sin30° = 3λ_2，却缺级', 'a sin30° = k′λ_2：a = k′d/3', 'a = 0.8 μm 或 1.6 μm'], ['t', 'tval', 'tval', 't', 't', 'tval'], 'start', 30);
  var p = new Plot(s.svg, {x:360, y:34, w:250, h:130}, [0, 1.02], [0, 1.1]);
  p.axes({xt:[0, 0.5, 1], yt:[], xl:'sinθ', xAtBottom:true, yAtLeft:true, grid:false});
  var env = function(x){ return sinc2(PI * 800 * x / 400); };
  p.fn(env, 'cvdash', 0, 1.02, 300); p.fn(function(x){ return env(x) * multi(6, PI * 2400 * x / 400); }, 'cv', 0, 1.02, 1200);
  p.vline(0.5, 'cvthin'); p.text(0.52, 0.5, 'k = 3 缺级（30°）', 'tred');
  s.text(485, 204, 'λ_2 = 400 nm，a = 0.8 μm（N 取 6 画图）', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 216');
})();

initPage(17);
})();

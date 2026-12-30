/* 第 12 章 电磁感应：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin;
function P(x, y, r, a){ return [x + r * cos(a * D), y - r * sin(a * D)]; }
function ell(s, cx, cy, rx, ry, cls, rot){ return mk('ellipse', {cx:cx, cy:cy, rx:rx, ry:ry, class:cls || 'w', transform:rot ? 'rotate(' + rot + ' ' + cx + ' ' + cy + ')' : null}, s.g); }
function rect(s, x, y, w, h, cls, style){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body', style:style || null}, s.g); }
function circ(s, cx, cy, r, cls){ return mk('circle', {cx:cx, cy:cy, r:r, class:cls || 'w'}, s.g); }
function frame(s, pts, cls){ return mk('polygon', {points:pts.map(function(p){ return p.join(','); }).join(' '), class:cls || 'w', style:'fill:none'}, s.g); }
function segDist(px, py, a, b){ var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy); }
/* marks inside a circular region */
function cfield(s, cx, cy, R, dir, step, skip){
  mk('circle', {cx:cx, cy:cy, r:R, class:'freg'}, s.g);
  for (var y = cy - R + step / 2; y < cy + R; y += step) for (var x = cx - R + step / 2; x < cx + R; x += step)
    if (Math.hypot(x - cx, y - cy) < R - 8 && !(skip && skip(x, y))) s.bmark(x, y, dir, 5);
  circ(s, cx, cy, R, 'fl');
}
function eArc(s, cx, cy, r, a0, a1){ s.arc(cx, cy, r, a0, a1, 'green'); }
function solenoidRows(s, x0, x1, yT, yB, step, r){ for (var x = x0; x <= x1; x += step){ s.imark(x, yT, 'out', r || 5); s.imark(x, yB, 'in', r || 5); } }

/* ---------- Faraday sign ---------- */
(function(){
  var s = new Sch('farF');
  [[160, '增大', 300, 240, 'ε < 0：顺时针'], [480, '减小', 60, 120, 'ε > 0：逆时针']].forEach(function(k){
    var cx = k[0], cy = 120;
    circ(s, cx, cy, 70, 'w');
    [[-28, -28], [28, -28], [-28, 28], [28, 28], [0, 0]].forEach(function(o){ s.bmark(cx + o[0], cy + o[1], 'out', 6); });
    s.arc(cx, cy, 86, 110, 160, 'ink'); s.text(cx - 64, cy - 92, '正绕向', 'ts', 'middle');
    s.arc(cx, cy, 70, k[2], k[3], 'red'); s.text(cx + 66, cy + 88, k[4], 'tred', 'middle');
    s.text(cx, cy + 112, 'B 向外且' + k[1], 'tblue', 'middle');
  });
  rows(s, 20, 252, ['S = 0.01 m^{2}，R = 0.5 Ω；左：B 由 0.2 T 增到 0.5 T，右：由 0.5 T 减到 0.2 T，都用 0.1 s', '|ε| = 0.3 T × 0.01 m^{2} / 0.1 s = 0.03 V，I = 0.06 A'], ['ts', 'tval'], 'start', 20);
  s.svg.setAttribute('viewBox', '0 0 640 290');
})();
(function(){
  var p = new Plot('dvQ', {x:60, y:20, w:360, h:150}, [0, 0.25], [0, 0.25]);
  p.axes({xt:[0, 0.1, 0.2], yt:[0, 0.1, 0.2], xl:'t/`s`', yl:'i/`A`'});
  p.rect(0, 0, 0.1, 0.2, 'zone'); p.poly([[0, 0.2], [0.1, 0.2], [0.1, 0]], 'cv');
  p.rect(0.1, 0, 0.2, 0.1, 'zone-blue'); p.poly([[0, 0.1], [0.2, 0.1], [0.2, 0]], 'cv2');
  p.text(0.012, 0.215, '0.1 s 完成', 'tval'); p.text(0.13, 0.115, '0.2 s 完成', 'tblue');
  rows(new Sch(p.svg), 460, 50, ['ΔΦ = 0.01 Wb，R = 0.5 Ω', 'q = ΔΦ/R = 0.02 C', '两块面积相等'], ['t', 'tval', 'ts'], 'start', 28);
})();

/* ---------- example 12-1 ---------- */
(function(){
  var s = new Sch('ex1F');
  s.wireI(60, 230, 60, 20, 'i', 14, 0.75);
  frame(s, [[130, 50], [230, 50], [230, 200], [130, 200]]);
  rect(s, 172, 50, 8, 150, 'zone');
  [[150, 80], [210, 80], [150, 170], [210, 170]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.arc(180, 125, 26, 150, 30, 'ink'); s.text(180, 132, '正', 'ts', 'middle');
  s.text(122, 46, 'b', 't', 'end'); s.text(238, 46, 'c', 't'); s.text(238, 212, 'd', 't'); s.text(122, 212, 'a', 't', 'end');
  s.dim(60, 226, 130, 226, 'd', 0, 16); s.dim(130, 30, 230, 30, 'l_2', 0, -6); s.dim(250, 50, 250, 200, 'l_1', 6, 5, 'start'); s.text(176, 44, 'dx', 'ts', 'middle');
  rows(s, 300, 40, ['I_0 = 10 A，ω = 100π rad/s', 'l_1 = 0.2 m，l_2 = d = 0.1 m', 'Φ = (μ_0l_1i/2π) ln[(d+l_2)/d]', 'ε = −(μ_0l_1ωI_0/2π) ln2 · cosωt', '振幅 8.7×10^{−5} V'], ['t', 't', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- motional emf ---------- */
(function(){
  var s = new Sch('motF');
  s.bfield(70, 60, 340, 120, 'in', {step:40, ox:20, oy:20, skip:function(x, y){ return Math.abs(x - 250) < 40 || avoid([[270, 76, 372, 94]])(x, y); }});
  s.line(40, 50, 420, 50); s.line(40, 190, 420, 190);
  s.R(40, 50, 40, 190, {lab:'R', side:'l'});
  s.line(250, 50, 250, 190, 'w2'); s.text(256, 44, 'a', 't'); s.text(256, 208, 'b', 't');
  s.vec(250, 120, 300, 120, 'violet', 'v', 306, 125);
  s.circ(236, 160, 5, 'elec'); s.vec(236, 166, 236, 186, 'amber', '', 0, 0); s.text(228, 180, '电子受力', 'ts', 'end');
  s.vec(268, 170, 268, 80, 'green', 'E_k = v×B', 274, 90);
  s.arrow(180, 38, 120, 38, '', 'red'); s.text(150, 30, 'I', 'tred', 'middle');
  rows(s, 440, 50, ['B = 0.5 T，l = 0.2 m', 'v = 2 m/s', 'ε = Blv = 0.2 V', 'b → a，a 端为正极'], ['t', 't', 'tval', 'ts'], 'start', 28);
})();

/* ---------- example 12-2 ---------- */
(function(){
  var s = new Sch('ex2F'), O = [170, 160], A = P(170, 160, 120, 40), E = P(170, 160, 75, 40), M = [(O[0] + A[0]) / 2, (O[1] + A[1]) / 2];
  s.bfield(20, 20, 320, 220, 'in', {step:40, skip:function(x, y){ return segDist(x, y, O, A) < 16 || Math.hypot(x - M[0], y - M[1]) < 70 && Math.hypot(x - M[0], y - M[1]) > 50 || avoid([[60, 120, 150, 150], [150, 170, 200, 200], [210, 70, 280, 100]])(x, y); }});
  mk('path', {d:'M ' + O[0] + ' ' + O[1] + ' A 60 60 0 0 0 ' + A[0].toFixed(1) + ' ' + A[1].toFixed(1), class:'lp'}, s.g);
  s.line(O[0], O[1], A[0], A[1], 'w2');
  s.pt(O[0], O[1]); s.text(O[0] - 4, O[1] + 20, 'O', 't', 'end'); s.text(A[0] + 8, A[1] - 4, 'A', 't');
  var Cp = P(M[0], M[1], 60, -50); s.text(Cp[0] + 8, Cp[1] + 8, 'C', 't');
  var v = P(E[0], E[1], 40, 130); s.vec(E[0], E[1], v[0], v[1], 'violet', 'v = ωl', v[0] - 6, v[1] - 4, 'end');
  s.arc(O[0], O[1], 30, 0, 60, 'ink'); s.text(O[0] + 40, O[1] - 6, 'ω', 't');
  s.text(206, 146, 'l', 'ts');
  rows(s, 360, 40, ['B = 0.5 T（向里），ω = 100 rad/s', 'L = 0.2 m', 'dε = Bωl dl', 'ε = BωL^{2}/2 = 1.0 V', '方向 A → O，O 端电势高', '半圆 OCA：同样 1.0 V'], ['t', 't', 't', 'tval', 'ts', 'tval'], 'start', 28);
})();

/* ---------- example 12-3 ---------- */
(function(){
  var s = new Sch('ex3F');
  s.wireI(60, 220, 60, 20, 'I', 14, 0.75);
  s.line(120, 120, 240, 120, 'w2'); s.text(116, 112, 'a', 't', 'end'); s.text(246, 112, 'b', 't');
  rect(s, 166, 115, 12, 10, 'zone'); s.text(172, 142, 'dx', 'ts', 'middle');
  s.vec(200, 116, 200, 70, 'violet', 'v', 208, 76);
  [[140, 70], [240, 70], [140, 170], [200, 170], [240, 170]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.vec(150, 100, 126, 100, 'green', '', 0, 0); s.text(94, 96, 'v×B', 'tgreen', 'end');
  s.dim(60, 200, 120, 200, 'd', 0, 16); s.dim(120, 200, 240, 200, 'l', 0, 16);
  rows(s, 290, 40, ['I = 10 A，v = 2.0 m/s', 'd = 0.1 m，l = 0.2 m', 'dε = v·μ_0I/(2πx)·dx', 'ε = (μ_0Iv/2π) ln3', '= 4.4×10^{−6} V（b → a）'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- generator ---------- */
(function(){
  var s = new Sch('genF');
  [40, 80, 160, 200].forEach(function(y){ s.fline(20, y, 260, y); }); s.text(266, 44, 'B', 'tblue');
  var C = [140, 120], a = P(C[0], C[1], 60, 120), b = P(C[0], C[1], 60, -60);
  s.line(a[0], a[1], b[0], b[1], 'w2'); s.imark(a[0], a[1], 'out', 6); s.imark(b[0], b[1], 'in', 6);
  var n = P(C[0], C[1], 54, 30); s.vec(C[0], C[1], n[0], n[1], 'ink', 'e_n', n[0] + 6, n[1] + 4);
  s.angle(C[0], C[1], 28, 0, 30, ''); s.text(C[0] + 38, C[1] + 6, 'ωt', 'ts');
  var p = new Plot(s.svg, {x:330, y:24, w:280, h:170}, [0, 0.04], [-180, 180]);
  p.axes({xt:[0.01, 0.02, 0.03, 0.04], yt:[-157, 0, 157], xl:'t/`s`', yl:'ε/`V`', grid:true, xAtBottom:true}); p.hline(0);
  p.fn(function(t){ return 157 * sin(100 * PI * t); }, 'cv');
  p.dot(0.005, 157); p.text(0.006, 168, 'ε_m = NBSω = 157 V', 'tval');
})();

/* ---------- example 12-4 ---------- */
(function(){
  var s = new Sch('ex4F'), C = [140, 125];
  cfield(s, C[0], C[1], 80, 'in', 36, function(x, y){ return Math.abs(Math.hypot(x - C[0], y - C[1]) - 40) < 10; });
  circ(s, C[0], C[1], 40, 'el'); eArc(s, C[0], C[1], 40, 80, 100);
  circ(s, C[0], C[1], 110, 'el'); eArc(s, C[0], C[1], 110, 80, 100);
  s.text(C[0] + 82, C[1] - 82, 'E_i', 'tgreen'); s.text(C[0], 250, 'B 向里，dB/dt > 0：E_i 逆时针', 'ts', 'middle');
  s.line(C[0], C[1], C[0] + 80, C[1], 'dim'); s.text(C[0] + 58, C[1] + 16, 'R', 'ts');
  var p = new Plot(s.svg, {x:330, y:24, w:280, h:180}, [0, 0.3], [0, 6]);
  p.axes({xt:[0, 0.1, 0.2, 0.3], yt:[0, 2.5, 5], xl:'r/`m`', yl:'E_i/(`mV/m`)'});
  p.fn(function(r){ return r < 0.1 ? 50 * r : 0.5 / r; }, 'cv', 0, 0.3); p.vline(0.1);
  p.dot(0.1, 5); p.dot(0.2, 2.5); p.text(0.105, 5.4, '5.0', 'tval'); p.text(0.205, 2.9, '2.5', 'tval');
  p.text(0.15, 5.5, 'R = 0.1 m，dB/dt = 0.1 T/s', 'ts');
  s.svg.setAttribute('viewBox', '0 0 640 260');
})();

/* ---------- example 12-5 ---------- */
(function(){
  var s = new Sch('ex5F'), C = [150, 120], a = [90, 200], b = [210, 200];
  cfield(s, C[0], C[1], 100, 'in', 40, function(x, y){ return (y > 150 && y < 215 && x > 70 && x < 230) || segDist(x, y, C, a) < 12 || segDist(x, y, C, b) < 12; });
  frame(s, [C, a, b], 'w').setAttribute('style', 'fill:var(--accent-soft)');
  s.line(a[0], a[1], b[0], b[1], 'w2');
  s.text(a[0] - 6, a[1] + 16, 'a', 't', 'end'); s.text(b[0] + 6, b[1] + 16, 'b', 't');
  s.pt(C[0], C[1]); s.text(C[0] + 8, C[1] - 6, 'O', 't');
  s.line(C[0], C[1], C[0], 200, 'cvdash'); s.text(C[0] + 6, 172, 'h', 'ts');
  var e = [190, 200], t = [-(200 - C[1]), (190 - C[0])], L = Math.hypot(t[0], t[1]);
  s.vec(e[0], e[1], e[0] + 40 * t[0] / L * -1, e[1] + 40 * t[1] / L * -1, 'green', 'E_i', 234, 196);
  rows(s, 300, 40, ['R = 0.1 m，L = 0.12 m', 'dB/dt = 0.5 T/s', 'h = √(R^{2} − L^{2}/4) = 0.08 m', 'S_{△Oab} = Lh/2 = 4.8×10^{−3} m^{2}', 'ε_{ab} = S dB/dt = 2.4×10^{−3} V', 'a → b，b 端电势高'], ['t', 't', 't', 't', 'tval', 'ts'], 'start', 28);
})();

/* ---------- RL circuit ---------- */
(function(){
  var s = new Sch('rlF');
  s.bat(40, 60, 40, 180, {lab:'ε', val:'6 V', side:'l'});
  s.sw(40, 60, 110, 60, true); s.R(110, 60, 200, 60, {lab:'R', val:'3Ω'});
  s.wire(200, 60, 250, 60); s.L(250, 60, 250, 180, {lab:'L', val:'0.6 H'}); s.wire(250, 180, 40, 180);
  s.arrow(130, 196, 170, 196, '', 'red'); s.text(150, 214, 'i', 'tred', 'middle');
  var p = new Plot(s.svg, {x:340, y:24, w:270, h:170}, [0, 1], [0, 2.3]);
  p.axes({xt:[0, 0.2, 0.4, 0.6, 0.8, 1], yt:[0, 1, 2], xl:'t/`s`', yl:'i/`A`'});
  p.hline(2); p.fn(function(t){ return 2 * (1 - Math.exp(-t / 0.2)); }, 'cv'); p.vline(0.2);
  p.dot(0.2, 1.264); p.text(0.23, 1.0, 'τ = L/R = 0.2 s，1.26 A', 'tval'); p.text(0.6, 2.08, '2 A', 'ts');
})();

/* ---------- solenoid L ---------- */
(function(){
  var s = new Sch('dvL');
  solenoidRows(s, 40, 360, 50, 150, 16, 5);
  [80, 100, 120].forEach(function(y){ s.fline(50, y, 350, y); }); s.text(356, 104, 'B', 'tblue');
  s.dim(40, 180, 360, 180, 'l = 0.5 m', 0, 16);
  rows(s, 400, 40, ['N = 1000，r = 2 cm', 'B = μ_0nI，Ψ = NBS', 'L = Ψ/I = μ_0N^{2}S/l', '= 3.2×10^{−3} H'], ['t', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- example 12-6 coax ---------- */
(function(){
  var s = new Sch('ex6F');
  rect(s, 60, 50, 260, 10, 'cond'); rect(s, 60, 180, 260, 10, 'cond'); rect(s, 60, 108, 260, 24, 'cond');
  s.line(40, 120, 340, 120, 'cvdash');
  s.arrow(130, 120, 190, 120, '', 'red'); s.text(210, 126, 'I', 'tred');
  s.arrow(190, 40, 130, 40, '', 'red'); s.text(206, 44, 'I', 'tred');
  rect(s, 100, 80, 200, 7, 'zone'); s.text(306, 88, 'dr', 'ts');
  [[120, 98], [270, 98]].forEach(function(p){ s.bmark(p[0], p[1], 'out', 5); }); [[120, 158], [270, 158]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 5); });
  s.dim(50, 120, 50, 108, '', 0, 0); s.text(46, 112, 'R_1', 'ts', 'end'); s.dim(30, 120, 30, 55, 'R_2', -4, 0, 'end');
  s.dim(100, 210, 300, 210, 'l', 0, 16);
  rows(s, 370, 40, ['R_1 < r < R_2：B = μI/(2πr)', 'Φ = (μIl/2π) ln(R_2/R_1)', 'L/l = (μ/2π) ln(R_2/R_1)', 'μ = μ_0，R_2/R_1 = 4：', '2.8×10^{−7} H/m'], ['t', 't', 't', 'ts', 'tval'], 'start', 30);
})();

/* ---------- two layer coil ---------- */
(function(){
  var s = new Sch('dvM');
  for (var x = 40; x <= 360; x += 16){ s.imark(x, 64, 'out', 5); s.imark(x, 156, 'in', 5); }
  for (var x2 = 48; x2 <= 352; x2 += 32){ s.omark(x2, 44, 'out', 5); s.omark(x2, 176, 'in', 5); }
  [92, 110, 128].forEach(function(y){ s.fline(50, y, 350, y); }); s.text(356, 114, 'B_1', 'tblue');
  s.text(20, 68, '1', 'tred', 'middle'); s.text(20, 48, '2', 't', 'middle');
  rows(s, 400, 40, ['N_1 = 1000（红），N_2 = 500（黑）', 'l = 0.5 m，S = 1.26×10^{−3} m^{2}', 'M = μ_0N_1N_2S/l = 1.6 mH', 'L_1 = 3.2 mH，L_2 = 0.79 mH', 'M = √(L_1L_2)：k = 1'], ['t', 't', 'tval', 't', 'tval'], 'start', 30);
})();

/* ---------- example 12-7 ---------- */
(function(){
  var s = new Sch('ex7F');
  s.wireI(60, 210, 60, 20, 'I', 14, 0.8);
  frame(s, [[110, 60], [160, 60], [160, 160], [110, 160]]); rect(s, 132, 60, 6, 100, 'zone');
  s.bmark(135, 40, 'in', 5);
  s.dim(60, 180, 110, 180, 'b', 0, 16); s.dim(110, 180, 160, 180, 'b', 0, 16); s.dim(176, 60, 176, 160, 'a', 6, 5, 'start');
  s.text(110, 236, '(a) M = Nμ_0a ln2/(2π) = 2.8×10^{−6} H', 'tval', 'middle');
  frame(s, [[400, 60], [500, 60], [500, 160], [400, 160]]);
  s.wireI(450, 210, 450, 20, 'I', 14, 0.9);
  s.bmark(425, 110, 'out', 6); s.bmark(475, 110, 'in', 6);
  s.dim(400, 180, 450, 180, 'b/2', 0, 16); s.dim(450, 180, 500, 180, 'b/2', 0, 16);
  s.text(450, 236, '(b) 两侧磁通量抵消：M = 0', 'tval', 'middle');
  rows(s, 200, 70, ['N = 100', 'a = 0.2 m', 'b = 0.1 m'], 'ts', 'start', 24);
  s.svg.setAttribute('viewBox', '0 0 640 250');
})();

/* ---------- example 12-8 ---------- */
(function(){
  var s = new Sch('ex8F');
  solenoidRows(s, 40, 360, 50, 160, 16, 5);
  [80, 130].forEach(function(y){ s.fline(50, y, 350, y); }); s.text(356, 84, 'B_2', 'tblue');
  ell(s, 200, 105, 8, 26, 'w2'); s.text(214, 112, '圆环 1', 't');
  s.dim(40, 190, 360, 190, 'L = 0.5 m，N = 1000', 0, 16);
  rows(s, 400, 40, ['让螺线管通电流 I_2', 'B_2 = μ_0NI_2/L', 'Φ_{12} = B_2πr^{2}', 'M = μ_0Nπr^{2}/L', 'r = 2 cm：3.2×10^{−6} H'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- series connection ---------- */
(function(){
  var s = new Sch('serF');
  function coilPair(x0, same){
    s.L(x0, 110, x0 + 100, 110, {lab:'L_1'}); s.line(x0 + 100, 110, x0 + 140, 110); s.L(x0 + 140, 110, x0 + 240, 110, {lab:'L_2'});
    s.text(x0, 134, '1', 'ts', 'middle'); s.text(x0 + 100, 134, '1′', 'ts', 'middle');
    s.text(x0 + 140, 134, same ? '2' : '2′', 'ts', 'middle'); s.text(x0 + 240, 134, same ? '2′' : '2', 'ts', 'middle');
    s.vec(x0 + 20, 60, x0 + 80, 60, 'blue', 'Φ_1', x0 + 50, 50, 'middle');
    if (same) s.vec(x0 + 160, 60, x0 + 220, 60, 'blue', 'Φ_2', x0 + 190, 50, 'middle'); else s.vec(x0 + 220, 60, x0 + 160, 60, 'blue', 'Φ_2', x0 + 190, 50, 'middle');
    s.arrow(x0 + 30, 152, x0 + 70, 152, '', 'red'); s.text(x0 + 50, 172, 'I', 'tred', 'middle');
  }
  coilPair(30, true); coilPair(370, false);
  s.text(150, 204, '顺接：L = L_1 + L_2 + 2M', 't', 'middle'); s.text(490, 204, '反接：L = L_1 + L_2 − 2M', 't', 'middle');
  s.text(320, 232, 'L_1 = L_2 = M = 0.05 H（全耦合）：顺接 0.2 H，反接 0', 'tval', 'middle');
})();

/* ---------- magnetic energy ---------- */
(function(){
  var p = new Plot('dvW', {x:60, y:24, w:280, h:170}, [0, 2.4], [0, 1.5]);
  p.axes({xt:[0, 1, 2], yt:[0, 0.6, 1.2], xl:'i/`A`', yl:'Li/Wb'});
  p.svg.querySelector('g');
  mk('polygon', {points:[[p.X(0), p.Y(0)], [p.X(2), p.Y(1.2)], [p.X(2), p.Y(0)]].map(function(q){ return q.join(','); }).join(' '), class:'zone'}, p.g);
  p.fn(function(i){ return 0.6 * i; }, 'cv', 0, 2.2); p.vline(2);
  p.text(1.3, 0.25, '面积 = LI^{2}/2', 'tval', 'middle');
  rows(new Sch(p.svg), 380, 40, ['εi dt = i^{2}R dt + Li di', 'W = ∫Li di = LI^{2}/2', 'L = 0.6 H，I = 2 A', 'W = 1.2 J'], ['t', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- example 12-9 ---------- */
(function(){
  var s = new Sch('ex9F'), C = [130, 120];
  s.circ(C[0], C[1], 92, 'cond'); s.circ(C[0], C[1], 86, 'body'); s.circ(C[0], C[1], 22, 'cond');
  mk('circle', {cx:C[0], cy:C[1], r:55, style:'fill:none;stroke:var(--accent-soft);stroke-width:8'}, s.g);
  s.imark(C[0], C[1], 'out', 7);
  [[C[0] - 89, C[1]], [C[0] + 89, C[1]], [C[0], C[1] - 89]].forEach(function(p){ s.imark(p[0], p[1], 'in', 4); });
  s.line(C[0], C[1], C[0] + 55, C[1] - 4, 'dim'); s.text(C[0] + 32, C[1] - 10, 'r', 'ts');
  s.text(C[0] + 64, C[1] + 28, 'dr', 'ts'); s.line(C[0], C[1], C[0] - 60, C[1] + 63, 'dim'); s.text(C[0] - 70, C[1] + 70, 'R_2', 'ts', 'end');
  s.text(C[0], C[1] + 38, 'R_1', 'ts', 'middle');
  rows(s, 260, 40, ['w_m = B^{2}/(2μ) = μI^{2}/(8π^{2}r^{2})', 'dV = 2πrl dr', 'W_m = (μI^{2}l/4π) ln(R_2/R_1)', 'L = 2W_m/I^{2} = (μl/2π) ln(R_2/R_1)', 'μ_0，I = 10 A，l = 1 m，R_2/R_1 = 4：', 'W_m = 1.4×10^{−5} J，L = 2.8×10^{−7} H'], ['t', 't', 't', 't', 'ts', 'tval'], 'start', 28);
})();

/* ---------- displacement current ---------- */
(function(){
  var s = new Sch('dispF');
  s.line(40, 125, 300, 125); s.line(340, 125, 600, 125);
  s.line(300, 60, 300, 190, 'w2'); s.line(340, 60, 340, 190, 'w2');
  s.wire(40, 125, 40, 225, 300, 225); s.bat(300, 225, 340, 225); s.wire(340, 225, 600, 225, 600, 125);
  [90, 125, 160].forEach(function(y){ mk('line', {x1:304, y1:y, x2:334, y2:y, class:'arr-green', 'marker-end':s.mk.green}, s.g); });
  s.text(320, 52, 'E 增强', 'tgreen', 'middle');
  ell(s, 180, 125, 10, 40, 'film'); s.text(180, 76, 'L', 't', 'middle');
  s.path('M 180 85 C 260 70, 322 80, 322 125 C 322 170, 260 180, 180 165', 'lp');
  s.text(166, 182, 'S_1', 't', 'end'); s.text(262, 72, 'S_2', 't');
  s.arrow(70, 112, 110, 112, '', 'red'); s.text(90, 104, 'I', 'tred', 'middle'); s.arrow(530, 112, 570, 112, '', 'red');
  s.text(360, 104, 'I_d = dΦ_D/dt = I', 'tval');
  s.text(320, 270, '例：C = 20 μF，dU/dt = 1.5×10^{5} V/s → I = I_d = 3 A', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 280');
})();
(function(){
  var p = new Plot('exDisp', {x:60, y:24, w:300, h:180}, [0, 0.3], [0, 6.5]);
  p.axes({xt:[0, 0.1, 0.2, 0.3], yt:[0, 2, 4, 6], xl:'r/`m`', yl:'B/10^{−6} T'});
  p.fn(function(r){ return r < 0.1 ? 55.6 * r : 0.556 / r; }, 'cv', 0, 0.3); p.vline(0.1);
  p.dot(0.1, 5.56); p.text(0.105, 5.95, '5.6（板边缘）', 'tval'); p.text(0.005, 4.2, 'B ∝ r', 'ts'); p.text(0.2, 3.4, 'B ∝ 1/r', 'ts');
  rows(new Sch(p.svg), 400, 40, ['R = 0.1 m', 'dE/dt = 10^{13} V/(m·s)', 'I_d = πR^{2}ε_0 dE/dt = 2.8 A', 'B_r = (μ_0ε_0r/2) dE/dt', 'B_R = μ_0I_d/(2πR) = 5.6×10^{−6} T'], ['t', 't', 'tval', 't', 'tval'], 'start', 28);
})();

/* ================= homework 3 ================= */
(function(){ /* 3-1 */
  var s = new Sch('h3_1');
  s.line(30, 100, 400, 100, 'cvdash');
  ell(s, 140, 100, 10, 32, 'w2'); s.text(140, 150, '1：S，I', 't', 'middle'); mk('path', {d:'M 132 80 A 10 32 0 0 1 140 68', class:'arr-red', 'marker-end':s.mk.red}, s.g);
  ell(s, 300, 100, 18, 64, 'w2'); s.text(300, 186, '2：2S，2I', 't', 'middle'); mk('path', {d:'M 285 64 A 18 64 0 0 1 300 36', class:'arr-red', 'marker-end':s.mk.red}, s.g);
  rows(s, 420, 40, ['M_{12} = M_{21} = M', 'Φ_{21} = MI', 'Φ_{12} = M·2I', 'M = 1 mH，I = 1 A：', '1×10^{−3} Wb 与 2×10^{−3} Wb'], ['t', 't', 't', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 3-2 */
  var p = new Plot('h3_2', {x:60, y:14, w:440, h:80}, [0, 0.03], [-1.3, 1.3]);
  p.axes({xt:[], yt:[-1, 0, 1], xl:'t', yl:'I/`A`', grid:false});
  p.poly([[0, 0], [0.005, 1], [0.015, -1], [0.025, 1], [0.03, 0]], 'cv');
  var q = new Plot(p.svg, {x:60, y:140, w:440, h:80}, [0, 0.03], [-26, 26]);
  q.axes({xt:[0.005, 0.015, 0.025], yt:[-20, 0, 20], xl:'t/`s`', yl:'ε/`V`', grid:false, xtShift:true, xf:function(v){ return String(v * 1000) + ' ms'; }});
  q.poly([[0, -20], [0.005, -20], [0.005, 20], [0.015, 20], [0.015, -20], [0.025, -20], [0.025, 20], [0.03, 20]], 'cv3');
  rows(new Sch(p.svg), 550, 60, ['L = 0.1 H', '斜率 ±200 A/s', 'ε = ∓20 V', '先负后正：D'], ['t', 't', 'tval', 'tval'], 'start', 28);
})();
(function(){ /* 3-3 */
  var s = new Sch('h3_3'), C = [150, 110], A = P(150, 110, 100, 210), B = P(150, 110, 100, 330);
  cfield(s, C[0], C[1], 100, 'in', 40, function(x, y){ return y > 140 || segDist(x, y, C, A) < 12 || segDist(x, y, C, B) < 12; });
  frame(s, [C, A, B], 'w').setAttribute('style', 'fill:var(--accent-soft)');
  mk('path', {d:'M ' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' A 100 100 0 0 0 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1), class:'w2', style:'stroke:var(--red)'}, s.g);
  s.line(A[0], A[1], B[0], B[1], 'w2');
  s.text(A[0] - 6, A[1] + 4, 'A', 't', 'end'); s.text(B[0] + 6, B[1] + 4, 'B', 't'); s.pt(C[0], C[1]); s.text(C[0] + 8, C[1] - 6, 'O', 't');
  s.text(150, 234, '红色：弯导线（沿圆弧）', 'tred', 'middle');
  rows(s, 300, 40, ['R = 0.1 m，∠AOB = 120°，dB/dt = 1 T/s', '直：S_{△} = ½R^{2}sin120° = 4.33×10^{−3} m^{2}', '弯：S_{扇} = πR^{2}/3 = 1.05×10^{−2} m^{2}', 'ε_{直} = 4.3 mV < ε_{弯} = 10.5 mV'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 3-4 */
  var s = new Sch('h3_4');
  [60, 300].forEach(function(x){ s.fline(x, 230, x, 20); }); s.text(306, 26, 'B', 'tblue');
  frame(s, [[120, 50], [240, 50], [120, 210]], 'w2');
  s.text(112, 46, 'b', 't', 'end'); s.text(246, 46, 'c', 't'); s.text(112, 220, 'a', 't', 'end');
  s.line(120, 20, 120, 236, 'cvdash'); s.arc(120, 130, 18, 200, 340, 'ink'); s.text(98, 158, 'ω', 't', 'end');
  s.dim(120, 32, 240, 32, 'l', 0, -6);
  rows(s, 340, 40, ['回路：Φ 恒为 0 → ε = 0', 'bc：|ε| = Bωl^{2}/2', 'U_a = U_b', 'U_a − U_c = −Bωl^{2}/2', 'B = 0.5 T，ω = 100 rad/s，l = 0.1 m：', '−0.25 V'], ['t', 't', 't', 'tval', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 3-5 */
  var s = new Sch('h3_5'), C = [150, 110];
  cfield(s, C[0], C[1], 100, 'in', 200);
  circ(s, C[0], C[1], 40, 'w2'); circ(s, C[0], C[1], 80, 'w2');
  s.arc(C[0], C[1], 40, 120, 60, 'red'); s.arc(C[0], C[1], 80, 120, 80, 'red');
  s.bmark(C[0], C[1], 'in', 6); s.bmark(C[0] - 60, C[1], 'in', 6); s.bmark(C[0], C[1] + 60, 'in', 6);
  s.line(C[0] + 40, C[1], C[0] + 80, C[1], 'w2'); s.text(C[0] + 108, C[1] + 5, '径向导线：无电动势', 'ts');
  rows(s, 400, 40, ['B 向里且减小', 'E_i 顺时针（补偿减少）', '两个圆上都是顺时针 → B 图', 'dB/dt = −0.1 T/s：', 'r = 5 cm 处 E_i = 2.5 mV/m', 'r = 10 cm 处 E_i = 5 mV/m'], ['t', 't', 'tval', 'ts', 'ts', 'ts'], 'start', 28);
})();
(function(){ /* 3-6 */
  var s = new Sch('h3_6'), C = [150, 110];
  cfield(s, C[0], C[1], 100, 'in', 40, function(x, y){ return y > 125 || Math.abs(x - C[0]) < 14; });
  frame(s, [C, [100, 150], [200, 150]], 'w').setAttribute('style', 'fill:var(--accent-soft)');
  frame(s, [C, [100, 190], [200, 190]], 'lp');
  s.line(100, 150, 200, 150, 'w2'); s.line(100, 190, 200, 190, 'w2');
  s.text(94, 154, 'a', 't', 'end'); s.text(206, 154, 'b', 't'); s.text(100, 216, 'a′', 't', 'middle'); s.text(200, 216, 'b′', 't', 'middle');
  s.pt(C[0], C[1]); s.text(C[0] + 8, C[1] - 6, 'O', 't');
  rows(s, 290, 40, ['|ε| = ½ l_0 h dB/dt', 'l_0 = 0.1 m，dB/dt = 1 T/s', 'h_1 = 4 cm：ε_1 = 2 mV', 'h_2 = 8 cm：ε_2 = 4 mV', 'ε_2 > ε_1'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 3-7 */
  var p = new Plot('h3_7', {x:60, y:20, w:300, h:150}, [0, 3], [0, 13]);
  p.axes({xt:[0, 0.5, 2.5, 3], yt:[0, 10, 12], xl:'t/ms', yl:'I/`A`'});
  p.poly([[0, 10], [0.5, 10], [2.5, 12], [3, 12]], 'cv');
  p.text(1.5, 8.5, '2 A / 2 ms = 1000 A/s', 'tval', 'middle');
  rows(new Sch(p.svg), 400, 50, ['|ε_L| = L dI/dt', '400 = L × 1000', 'L = 0.4 H'], ['t', 't', 'tval'], 'start', 30);
})();
(function(){ /* 3-8 */
  var s = new Sch('h3_8'), W = [70, 150], O = [270, 150], R = 60;
  s.line(40, 150, 360, 150, 'cvdash');
  [105, 175].forEach(function(r){ mk('path', {d:'M ' + (W[0] + r * cos(28 * D)).toFixed(1) + ' ' + (W[1] - r * sin(28 * D)).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 0 ' + (W[0] + r * cos(-8 * D)).toFixed(1) + ' ' + (W[1] + r * sin(8 * D)).toFixed(1), class:'fl'}, s.g); });
  s.imark(W[0], W[1], 'out', 8); s.text(W[0], W[1] + 26, 'I', 'tred', 'middle');
  s.path('M 210 150 A 60 60 0 0 1 330 150', 'w2');
  s.text(210, 170, 'c', 't', 'middle'); s.text(330, 170, 'd', 't', 'middle'); s.line(O[0], O[1], O[0] + 42, O[1] - 42, 'dim'); s.text(O[0] + 30, O[1] - 16, 'R', 'ts');
  s.omark(270, 50, 'out', 7, 'arr-violet'); s.text(282, 55, 'v（沿导线方向）', 'tviolet');
  s.dim(W[0], 196, O[0], 196, 'a', 0, 16);
  rows(s, 390, 50, ['ε_{半圆} = ε_{直径 cd}', 'ε = ∫ v·μ_0I/(2πr) dr', '= (μ_0Iv/2π) ln[(a+R)/(a−R)]', 'I = 10 A，v = 2 m/s，a = 0.2 m，R = 0.1 m', '= 4.4×10^{−6} V'], ['t', 't', 't', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 3-9 */
  var s = new Sch('h3_9');
  s.wireI(60, 220, 60, 20, 'I', 14, 0.8); s.vec(60, 120, 300, 120, 'ink', 'x', 306, 125);
  s.line(120, 90, 240, 90, 'w2'); s.text(120, 80, 'M', 't', 'middle'); s.text(240, 80, 'N', 't', 'middle');
  s.vec(180, 94, 180, 140, 'violet', 'v = gt', 188, 138);
  [[140, 50], [220, 50], [140, 180], [220, 180]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.vec(200, 104, 236, 104, 'green', '', 0, 0); s.text(244, 108, 'v×B', 'tgreen');
  s.dim(60, 206, 120, 206, 'a', 0, 16); s.dim(120, 206, 240, 206, 'l', 0, 16);
  rows(s, 320, 40, ['ε_{MN} = (μ_0Igt/2π) ln[(a+l)/a]，N 端高', 'U_M − U_N = −(μ_0Igt/2π) ln[(a+l)/a]', 'I = 10 A，a = 0.1 m，l = 0.2 m，t = 0.5 s', '= −1.1×10^{−5} V'], ['t', 't', 'ts', 'tval'], 'start', 30);
})();
(function(){ /* 3-10 */
  var s = new Sch('h3_10');
  rect(s, 40, 85, 120, 30, 'cond'); s.text(60, 105, 'S', 't', 'middle'); s.text(140, 105, 'N', 't', 'middle');
  s.vec(170, 100, 200, 100, 'ink', '', 0, 0);
  ell(s, 240, 100, 14, 50, 'w2');
  s.wire(240, 50, 240, 30, 360, 30, 360, 84); s.wire(240, 150, 240, 170, 360, 170, 360, 116);
  s.circ(360, 100, 16, 'body'); s.text(360, 105, 'G', 'tb', 'middle');
  rows(s, 410, 50, ['q = 2.0×10^{−5} C，R = 25 Ω', 'q = ΔΦ/R', 'ΔΦ = 5.0×10^{−4} Wb'], ['t', 't', 'tval'], 'start', 30);
})();
(function(){ /* 3-11 */
  var s = new Sch('h3_11'), C = [120, 110];
  circ(s, C[0], C[1], 90, 'w2'); s.arc(C[0], C[1], 90, 330, 300, 'red'); s.text(C[0] + 92, C[1] + 64, 'I', 'tred');
  ell(s, C[0], C[1], 7, 18, 'w2'); s.line(C[0], C[1] - 34, C[0], C[1] + 34, 'cvdash'); s.arc(C[0], C[1] - 24, 10, 200, 340, 'ink'); s.text(C[0] + 14, C[1] - 30, 'ω', 't');
  s.line(C[0], C[1], C[0] - 64, C[1] + 64, 'dim'); s.text(C[0] - 50, C[1] + 40, 'a', 'ts', 'end');
  var p = new Plot(s.svg, {x:280, y:20, w:320, h:150}, [0, 0.126], [-1.25, 1.25]);
  p.axes({xt:[], yt:[-1, 0, 1], xl:'t', grid:false});
  p.fn(function(t){ return cos(100 * t); }, 'cv'); p.fn(function(t){ return sin(100 * t); }, 'cv3');
  p.text(0.003, 1.12, 'Φ/Φ_m', 'tval'); p.text(0.04, 1.12, 'i/i_m', 'tred');
  s.text(280, 210, 'I = 10 A，a = 0.5 m，r = 1 cm，ω = 100 rad/s，R = 0.01 Ω：Φ_m = 3.9×10^{−9} Wb，i_m = 3.9×10^{−5} A', 'tval');
  s.svg.setAttribute('viewBox', '0 0 640 230');
})();
(function(){ /* 3-12 */
  var s = new Sch('h3_12');
  s.line(30, 110, 400, 110, 'cvdash'); s.arrow(392, 110, 408, 110, '', 'ink'); s.text(412, 115, 'x', 't');
  ell(s, 80, 110, 14, 60, 'w2'); s.text(80, 192, 'R，I', 't', 'middle'); mk('path', {d:'M 67 85 A 14 60 0 0 1 80 50', class:'arr-red', 'marker-end':s.mk.red}, s.g);
  ell(s, 320, 110, 4, 12, 'w2'); s.text(320, 140, 'r', 't', 'middle');
  s.vec(330, 90, 370, 90, 'violet', 'v', 376, 95);
  s.dim(80, 200, 320, 200, 'x = NR', 0, 16);
  rows(s, 440, 40, ['B ≈ μ_0IR^{2}/(2x^{3})', 'Φ = Bπr^{2}', 'ε = 3μ_0IπR^{2}r^{2}v/(2x^{4})', 'I = 10 A，R = 0.1 m', 'r = 1 cm，v = 1 m/s，N = 5', 'ε = 9.5×10^{−10} V'], ['t', 't', 't', 'ts', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 3-13 */
  var s = new Sch('h3_13');
  s.wireI(50, 230, 50, 20, 'I', 14, 0.8);
  frame(s, [[110, 50], [190, 50], [190, 170], [110, 170]]);
  s.text(104, 46, 'A', 't', 'end'); s.text(196, 46, 'B', 't'); s.text(196, 186, 'C', 't'); s.text(104, 186, 'D', 't', 'end');
  [[150, 90], [150, 140], [230, 90], [230, 150]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.vec(196, 110, 236, 110, 'violet', 'v', 242, 115);
  s.arc(150, 115, 18, 150, 30, 'red');
  s.dim(50, 200, 110, 200, 'd', 0, 16); s.dim(110, 200, 190, 200, 'a', 0, 16); s.dim(92, 50, 92, 170, 'l', -6, 5, 'end');
  rows(s, 270, 40, ['(1) ε = Nμ_0Ilav/[2πd(d+a)]，顺时针', 'N = 100，I = 5 A，l = 0.2 m，a = d = 0.1 m，v = 2 m/s', '= 2.0×10^{−4} V', '(2) ε = −250Nμ_0l ln[(d+a)/d] cos100πt', '振幅 4.4×10^{−3} V'], ['t', 'ts', 'tval', 't', 'tval'], 'start', 30);
})();
(function(){ /* 3-14 */
  var s = new Sch('h3_14'), O = [150, 110], R = 90, a = P(150, 110, 90, 240), b = P(150, 110, 90, 300), c = [b[0] + (b[0] - a[0]), b[1]], d = P(150, 110, 90, -30);
  cfield(s, O[0], O[1], R, 'in', 36, function(x, y){ return y > 120 && x > 90; });
  mk('path', {d:'M ' + O[0] + ' ' + O[1] + ' L ' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' L ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + ' A 90 90 0 0 0 ' + d[0].toFixed(1) + ' ' + d[1].toFixed(1) + ' Z', class:'zone'}, s.g);
  s.line(a[0], a[1], c[0], c[1], 'w2'); s.line(O[0], O[1], a[0], a[1], 'cvdash'); s.line(O[0], O[1], c[0], c[1], 'cvdash'); s.line(O[0], O[1], b[0], b[1], 'cvdash');
  s.text(a[0] - 6, a[1] + 16, 'a', 't', 'end'); s.text(b[0], b[1] + 18, 'b', 't', 'middle'); s.text(c[0] + 6, c[1] + 16, 'c', 't'); s.text(d[0] + 8, d[1] - 6, 'd', 't');
  s.pt(O[0], O[1]); s.text(O[0] - 6, O[1] - 8, 'O', 't', 'end');
  rows(s, 320, 40, ['S = S_{△Oab} + S_{扇Obd}', '= √3R^{2}/4 + πR^{2}/12', 'ε_{ac} = S·dB/dt，a → c', 'R = 0.1 m，dB/dt = 1 T/s：', '4.33 + 2.62 = 6.9 mV'], ['t', 't', 't', 'ts', 'tval'], 'start', 30);
})();
(function(){ /* 3-15 */
  var s = new Sch('h3_15');
  s.wireI(50, 230, 50, 20, 'I', 14, 0.8);
  frame(s, [[120, 200], [280, 200], [280, 120]], 'w2');
  s.text(114, 204, 'B', 't', 'end'); s.text(286, 214, 'C', 't'); s.text(286, 116, 'A', 't');
  rect(s, 216, 152, 8, 48, 'zone'); s.text(220, 218, 'dr', 'ts', 'middle');
  s.vec(306, 212, 346, 212, 'violet', 'v', 352, 217);
  s.bmark(250, 180, 'in', 5); s.bmark(180, 214, 'in', 5);
  s.dim(50, 236, 120, 236, 'd', 0, -6); s.dim(120, 236, 280, 236, 'a', 0, -6); s.dim(296, 120, 296, 200, 'b', 6, 5, 'start');
  rows(s, 350, 30, ['ε = (μ_0Ibv/2πa) ln[(d+a)/d] − μ_0Ibv/[2π(d+a)]', 'I = 10 A，v = 2 m/s，a = 0.2 m，b = d = 0.1 m', '= 2.20×10^{−6} − 1.33×10^{−6}', '= 8.6×10^{−7} V，顺时针 A→C→B→A'], ['t', 'ts', 't', 'tval'], 'start', 30);
})();
(function(){ /* 3-16 */
  var s = new Sch('h3_16'), th = 30, base = [60, 220], top = [60 + 260, 220 - 260 * Math.tan(th * D)];
  s.poly([base, top, [top[0], 220]], 'cond');
  [350, 380].forEach(function(x){ s.fline(x, 230, x, 30); }); s.text(388, 36, 'B', 'tblue');
  var c = [200, 220 - 140 * Math.tan(th * D) - 10];
  s.imark(c[0], c[1], 'in', 8);
  s.vec(c[0], c[1] + 10, c[0], c[1] + 52, 'amber', 'mg', c[0] + 8, c[1] + 50);
  s.vec(c[0] + 10, c[1], c[0] + 56, c[1], 'amber', 'F_B', c[0] + 60, c[1] - 8);
  var n = [sin(th * D), -cos(th * D)]; s.vec(c[0] + 6, c[1] - 6, c[0] + 6 + n[0] * -44, c[1] - 6 + n[1] * 44, 'amber', 'N', c[0] - 20, c[1] - 46, 'end');
  var dn = [-cos(th * D), sin(th * D)], v0 = [c[0] - 14, c[1] + 16]; s.vec(v0[0], v0[1], v0[0] + 40 * dn[0], v0[1] + 40 * dn[1], 'violet', 'v', v0[0] + 40 * dn[0] - 6, v0[1] + 40 * dn[1] + 12, 'end');
  s.angle(base[0], base[1], 50, 0, th, 'θ');
  rows(s, 420, 40, ['ε = Blv cosθ，i = ε/R', 'mg sinθ = F_B cosθ', 'v_m = mgR sinθ/(Bl cosθ)^{2}', 'm = 0.02 kg，R = 0.5 Ω', 'θ = 30°，B = 0.5 T，l = 0.2 m', 'v_m = 6.5 m/s'], ['t', 't', 't', 'ts', 'ts', 'tval'], 'start', 28);
})();

/* ================= homework 4 ================= */
(function(){ /* 4-1 */
  var s = new Sch('h4_1');
  s.wireI(150, 20, 150, 200, 'I', -14, 0.5); s.wireI(210, 200, 210, 20, 'I', -14, 0.5);
  s.line(290, 20, 290, 200, 'lp'); s.vec(214, 176, 280, 176, 'ink', '', 0, 0); s.text(250, 166, '拉开', 'ts', 'middle');
  s.dim(150, 214, 210, 214, 'a', 0, -6);
  rows(s, 340, 40, ['L ≈ (μ_0/π) ln(a/r_0)（每米）', 'r_0 = 1 mm：a = 1 cm → 2 cm', 'L：0.92 → 1.20 μH', 'I = 10 A：W = LI^{2}/2', '4.6×10^{−5} → 6.0×10^{−5} J（增大）'], ['t', 'ts', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 4-2 */
  var s = new Sch('h4_2');
  s.line(30, 110, 160, 110); s.line(240, 110, 360, 110);
  ell(s, 170, 110, 12, 60, 'glass'); ell(s, 230, 110, 12, 60, 'glass');
  circ(s, 200, 110, 22, 'lp'); s.text(200, 74, 'L_1', 't', 'middle');
  ell(s, 300, 110, 6, 22, 'lp'); s.text(300, 152, 'L_2', 't', 'middle');
  s.arrow(60, 98, 100, 98, '', 'red'); s.text(80, 90, 'I = 1 A', 'tred', 'middle');
  rows(s, 390, 40, ['极板半径 5 cm，L_1 半径 2 cm', '∮_{L2} H·dl = I = 1 A', '∮_{L1} H·dl = I(2/5)^{2} = 0.16 A', '∮_{L1} < ∮_{L2}'], ['ts', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 4-3 */
  var s = new Sch('h4_3');
  s.imark(100, 100, 'out', 9); circ(s, 100, 100, 70, 'fl'); s.arc(100, 100, 70, 80, 100, 'blue');
  s.pt(170, 100); s.line(109, 100, 166, 100, 'dim'); s.text(138, 94, 'a', 'ts', 'middle'); s.text(178, 104, 'P', 't');
  rows(s, 260, 40, ['B = μ_0I/(2πa)', 'w = B^{2}/(2μ_0)', 'I = 10 A，a = 0.1 m', 'B = 2×10^{−5} T，w = 1.6×10^{−4} J/m^{3}'], ['t', 't', 'ts', 'tval'], 'start', 30);
})();
(function(){ /* 4-4 */
  var s = new Sch('h4_4');
  rect(s, 40, 70, 200, 30, 'film'); s.text(140, 90, 'μ_1，r_1', 't', 'middle');
  rect(s, 40, 130, 200, 60, 'glass'); s.text(140, 166, 'μ_2，r_2 = 2r_1', 't', 'middle');
  s.text(140, 56, '长度、匝数相同；串联，I 相同', 'ts', 'middle');
  rows(s, 280, 40, ['L = μn^{2}V ∝ μr^{2}', 'L_1 : L_2 = 2×1 : 1×4 = 1 : 2', 'W = LI^{2}/2 ∝ L：1 : 2', 'L_1 = 1 mH，L_2 = 2 mH，I = 1 A：', 'W_1 = 0.5 mJ，W_2 = 1 mJ'], ['t', 'tval', 'tval', 'ts', 'ts'], 'start', 30);
})();
(function(){ /* 4-5 */
  var s = new Sch('h4_5');
  rect(s, 60, 60, 240, 100, 'glass'); ell(s, 60, 110, 14, 50, 'glass');
  [100, 150, 200, 250].forEach(function(x){ mk('path', {d:'M ' + x + ' 160 A 14 50 0 0 1 ' + x + ' 60', class:'arr-red', 'marker-end':s.mk.red}, s.g); });
  s.text(180, 50, 'i(t)', 'tred', 'middle');
  [90, 110, 130].forEach(function(y){ s.fline(80, y, 290, y); }); s.text(298, 114, 'B', 'tblue');
  rows(s, 340, 40, ['筒内：B 均匀、随 t 变化', 'E_i ∝ r，不均匀：A 错', '筒外 B = 0：C 错', 'E_i 环流 ≠ 0：D 错', '闭合面通量都为 0：B 对'], ['t', 't', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 4-6 */
  var s = new Sch('h4_6'), C = [110, 100];
  s.circ(C[0], C[1], 82, 'film'); s.circ(C[0], C[1], 52, 'body');
  for (var k = 0; k < 16; k++){ var a = k * 22.5, pi = P(C[0], C[1], 52, a), po = P(C[0], C[1], 82, a); s.line(pi[0], pi[1], po[0], po[1], 'w'); }
  circ(s, C[0], C[1], 67, 'fl-d'); s.arc(C[0], C[1], 67, 82, 98, 'blue');
  rows(s, 240, 40, ['n = 20 匝/cm = 2000 匝/m，I = 3 A', 'B = μ_0nI = 7.54×10^{−3} T', 'w = B^{2}/(2μ_0) = μ_0n^{2}I^{2}/2', '= 22.6 J/m^{3}'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 4-7 */
  var s = new Sch('h4_7');
  [['①', '电荷 → 电场', '(3)'], ['②', '变化的 B → 电场', '(1)'], ['③', '磁感应线闭合', '(2)'], ['④', '电流和变化的 E', '→ 磁场']].forEach(function(k, i){
    var x = 20 + i * 155; mk('rect', {x:x, y:40, width:140, height:90, rx:8, class:'body'}, s.g);
    s.text(x + 70, 70, k[0], 'tb', 'middle'); s.text(x + 70, 96, k[1], 'ts', 'middle'); if (k[2]) s.text(x + 70, 120, k[2].charAt(0) === '(' ? '对应 ' + k[2] : k[2], k[2].charAt(0) === '(' ? 'tval' : 'ts', 'middle'); });
  s.text(320, 170, '(1) ②　(2) ③　(3) ①', 'tval', 'middle');
})();
(function(){ /* 4-8 */
  var p = new Plot('h4_8', {x:60, y:20, w:260, h:140}, [0, 1], [0, 1.6]);
  p.axes({xt:[], yt:[], xl:'t/ms', yl:'U/(100 V)', grid:false});
  p.fn(function(t){ return 1.5 * t; }, 'cv'); p.text(0.58, 1.20, '斜率 1.5×10^{5} V/s', 'tval', 'end');
  rows(new Sch(p.svg), 380, 40, ['C = 20.0 μF', 'Φ_D = DS = q = CU', 'I_d = C dU/dt', '= 3 A'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 4-9 */
  var s = new Sch('h4_9'), C = [130, 110];
  circ(s, C[0], C[1], 90, 'w');
  [[90, 70], [170, 70], [90, 150], [170, 150]].forEach(function(p){ s.omark(p[0], p[1], 'in', 7, 'arr-green'); });
  s.text(C[0] - 74, C[1] - 74, 'E（向里，增大）', 'tgreen', 'end');
  circ(s, C[0], C[1], 56, 'fl-d'); s.arc(C[0], C[1], 56, 100, 80, 'blue');
  s.pt(C[0], C[1]); s.text(C[0] - 6, C[1] + 18, 'O', 't', 'end');
  s.line(C[0], C[1], C[0] + 56, C[1], 'dim'); s.text(C[0] + 28, C[1] - 6, 'r', 'ts', 'middle');
  s.vec(C[0] + 56, C[1], C[0] + 56, C[1] + 40, 'blue', 'B', C[0] + 64, C[1] + 40); s.text(C[0] + 62, C[1] - 4, 'P', 't');
  rows(s, 270, 40, ['j_d = ε_0 dE/dt：垂直纸面向里', 'B 顺时针：P 处垂直 OP 向下', 'dE/dt = 10^{12} V/(m·s)，r = 5 cm：', 'B = μ_0ε_0r/2 · dE/dt = 2.8×10^{−7} T'], ['tval', 'tval', 'ts', 't'], 'start', 30);
})();
(function(){ /* 4-10 */
  var p = new Plot('h4_10', {x:60, y:20, w:300, h:150}, [0, 5], [0, 1.15]);
  p.axes({xt:[0, 1, 2, 3, 4, 5], yt:[0, 0.5, 1], xl:'t/ms', yl:'E/E_0'});
  p.fn(function(t){ return Math.exp(-t); }, 'cv'); p.dot(1, Math.exp(-1)); p.text(1.1, 0.45, 't = RC：0.37', 'tval');
  rows(new Sch(p.svg), 420, 40, ['I_d = ε_0S dE/dt', '= −(ε_0E_0πr^{2}/RC) e^{−t/RC}', '方向与 E 相反', 'E_0 = 10^{5} V/m，r = 0.1 m，RC = 1 ms：', 'I_d(0) = 2.8×10^{−5} A'], ['t', 't', 'tval', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 4-11 */
  var s = new Sch('h4_11');
  s.line(160, 50, 160, 170, 'w2'); s.line(240, 50, 240, 170, 'w2');
  s.wire(160, 110, 60, 110, 60, 200, 180, 200); s.bat(180, 200, 220, 200); s.wire(220, 200, 340, 200, 340, 110, 240, 110);
  s.vec(156, 70, 126, 70, 'violet', 'v', 120, 74, 'end'); s.vec(244, 70, 274, 70, 'violet', 'v', 280, 74);
  [90, 130].forEach(function(y){ mk('line', {x1:166, y1:y, x2:234, y2:y, class:'arr-green', 'marker-end':s.mk.green}, s.g); }); s.text(200, 82, 'E', 'tgreen', 'middle');
  s.vec(234, 150, 166, 150, 'red', '', 0, 0); s.text(200, 166, 'j_d', 'tred', 'middle');
  s.dim(160, 34, 240, 34, 'x', 0, -6);
  rows(s, 380, 40, ['U = Ex 不变，E = U/x', 'j_d = |dD/dt| = ε_0Uv/x^{2}', '方向与 E 相反', 'U = 100 V，v = 1 mm/s，x = 1 mm：', 'j_d = 8.9×10^{−4} A/m^{2}'], ['t', 't', 'tval', 'ts', 'tval'], 'start', 30);
})();
(function(){ /* 4-12 */
  var s = new Sch('h4_12'), C = [120, 115];
  circ(s, C[0], C[1], 88, 'w2'); s.circ(C[0], C[1], 86, 'film'); s.circ(C[0], C[1], 24, 'body'); circ(s, C[0], C[1], 24, 'w2');
  s.text(C[0], C[1] - 36, 'μ_r', 't', 'middle');
  s.line(C[0], C[1], C[0] + 24, C[1], 'dim'); s.text(C[0] + 38, C[1] + 16, 'R_1', 'ts', 'middle');
  s.line(C[0], C[1], C[0] - 62, C[1] + 62, 'dim'); s.text(C[0] - 70, C[1] + 78, 'R_2', 'ts', 'end');
  circ(s, C[0], C[1], 55, 'fl-d'); s.arc(C[0], C[1], 55, 30, 50, 'blue');
  rows(s, 260, 40, ['R_1 < r < R_2：B = μ_0μ_rI/(2πr)', 'w_m = μ_0μ_rI^{2}/(8π^{2}r^{2})', 'W_m = (μ_0μ_rI^{2}l/4π) ln(R_2/R_1)', 'μ_r = 4，I = 1 A，l = 1 m，R_2/R_1 = 4：', 'W_m = 5.5×10^{−7} J'], ['t', 't', 't', 'ts', 'tval'], 'start', 30);
})();

(function(){
  var s = new Sch('foldWire');
  s.text(107,21,'① 对折一根金属丝','tb','middle');
  s.text(379,21,'② 两股并排绕在圆柱上','tb','middle');
  s.line(23,73,176,73,'arr-red');s.line(23,118,176,118,'arr-red');
  mk('path',{d:'M176 73 A22.5 22.5 0 0 1 176 118',class:'arr-red',style:'fill:none'},s.g);
  s.arrow(61,73,130,73,'','red');s.arrow(130,118,61,118,'','red');
  s.text(24,59,'入','t');s.text(24,144,'出','t');s.text(113,174,'折弯处保持连通','ts','middle');
  rect(s,273,56,212,80,'glass','stroke:none');
  [56,136].forEach(function(y){s.line(273,y,485,y,'w');});
  [273,485].forEach(function(x){ell(s,x,96,12,40,'w');});
  [0,10].forEach(function(off){
    var x=299+off;
    s.line(243,42+off,x,42+off,'arr-red');s.line(x,42+off,x,56,'arr-red');
    for(var i=0;i<4;i++){
      var left=x+43*i, right=left+19;
      s.line(left,56,right,136,'arr-red');
      var sign=off?-1:1;
      s.arrow(left+9.5-sign*4,96-sign*17,left+9.5+sign*4,96+sign*17,'','red');
      if(i<3) mk('line',{x1:right,y1:136,x2:left+43,y2:56,class:'arr-red',style:'stroke-dasharray:4 4;opacity:.55'},s.g);
    }
  });
  mk('path',{d:'M447 136 Q452 158 457 136',class:'arr-red',style:'fill:none'},s.g);
  s.text(380,174,'相邻两股电流反向，磁通相消','ts','middle');
})();
initPage(12);
})();

/* 第 11 章 稳恒电流的磁场：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin;
function P(x, y, r, a){ return [x + r * cos(a * D), y - r * sin(a * D)]; }   /* polar point, math angle in degrees */
function ell(s, cx, cy, rx, ry, cls, rot){ return mk('ellipse', {cx:cx, cy:cy, rx:rx, ry:ry, class:cls || 'w', transform:rot ? 'rotate(' + rot + ' ' + cx + ' ' + cy + ')' : null}, s.g); }
function rect(s, x, y, w, h, cls){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body'}, s.g); }
function circLine(s, cx, cy, r, cls){ return mk('circle', {cx:cx, cy:cy, r:r, class:cls || 'fl'}, s.g); }
/* field circle around a wire with an arrow: dir +1 counter-clockwise, -1 clockwise (screen) */
function fcircle(s, cx, cy, r, dir, at){
  circLine(s, cx, cy, r, 'fl'); at = at === undefined ? 90 : at;
  s.arc(cx, cy, r, at - 8 * dir, at + 8 * dir, 'blue');
}
function forceRing(s, x, y, dir){ s.omark(x, y, dir, 11, 'arr-amber'); }

/* ---------- 11.1 current density / equivalent current ---------- */
(function(){
  var s = new Sch('jF');
  rect(s, 30, 60, 250, 80, 'cond');
  ell(s, 150, 100, 14, 40, 'film');
  s.arrow(50, 100, 128, 100, '', 'red'); s.arrow(172, 100, 262, 100, '', 'red');
  s.text(222, 92, 'j', 'tred'); s.text(150, 50, 'dS_⊥', 'ts', 'middle');
  s.text(30, 172, 'I = ∫ j · dS = jS = 2.0 A', 't');
  s.text(30, 196, 'j = 2.0×10^{6} A/m^{2}，S = 1.0 mm^{2}', 'tval');
  circLine(s, 480, 92, 55, 'cvdash');
  s.circ(480, 92, 3, 'node'); s.text(472, 108, 'O', 'ts', 'end');
  var q = P(480, 92, 55, 40); s.circ(q[0], q[1], 6, 'dot'); s.text(q[0] - 8, q[1] + 20, '+q', 't', 'end');
  s.arc(480, 92, 74, 20, 75, 'ink'); s.text(556, 38, 'ω', 't');
  s.arc(480, 92, 55, 200, 290, 'red'); s.text(430, 160, 'I', 'tred', 'middle');
  s.text(340, 178, 'I = q/T = qω/(2π) = 1.0×10^{−4} A', 't');
  s.text(340, 200, 'q = 2.0×10^{−6} C，ω = 100π rad/s', 'tval');
})();

/* ---------- 11.2 definition of B ---------- */
(function(){
  var s = new Sch('defB');
  s.bfield(20, 20, 300, 200, 'in', {step:40, skip:function(x, y){ return Math.hypot(x - 100, y - 140) < 36; }});
  s.circ(100, 140, 6, 'dot'); s.text(80, 168, '+q', 't', 'end');
  s.vec(100, 140, 182, 140, 'violet', 'v', 186, 146);
  s.vec(100, 140, 100, 70, 'amber', 'F', 108, 64);
  s.text(20, 242, 'B：垂直纸面向里', 'tblue');
  s.text(20, 268, 'F = qvB = 1.6×10^{−19} × 1.0×10^{6} × 0.50', 'ts');
  s.text(20, 290, '= 8.0×10^{−14} N（向上，最大）', 'tval');
  [40, 80, 190, 230].forEach(function(y){ s.fline(350, y, 616, y); });
  s.text(622, 45, 'B', 'tblue');
  forceRing(s, 420, 140, 'in'); s.text(404, 128, '+q', 't', 'end');
  s.line(431, 140, 486, 140, 'cvdash');
  s.vec(430, 134.5, 502, 92.5, 'violet', 'v', 508, 94);
  s.angle(420, 140, 36, 0, 30, 'θ');
  s.text(360, 172, 'F：垂直纸面向里', 'tamber');
  s.text(350, 268, 'θ = 30°：F = qvB sinθ', 'ts');
  s.text(350, 290, '= 4.0×10^{−14} N（只有最大值的一半）', 'tval');
})();

/* ---------- field lines ---------- */
(function(){
  var s = new Sch('linesF');
  [35, 60, 90].forEach(function(r){ fcircle(s, 160, 112, r, 1); });
  s.imark(160, 112, 'out', 10); s.text(178, 104, 'I', 'tred');
  s.text(172, 16, 'B', 'tblue');
  s.text(20, 230, 'I = 10 A：r = 2 cm 处 1.0×10^{−4} T', 'tval'); s.text(20, 250, 'r = 4 cm 处减半', 'tval');
  ell(s, 500, 112, 108, 88, 'fl');
  s.arrow(392, 104, 392, 122, '', 'blue'); s.arrow(608, 104, 608, 122, '', 'blue');
  circLine(s, 440, 112, 22); circLine(s, 560, 112, 22);
  s.arc(440, 112, 22, 100, 120, 'blue'); s.arc(560, 112, 22, 80, 60, 'blue');
  s.fline(500, 196, 500, 50, {mid:true}); s.text(508, 44, 'B', 'tblue');
  s.imark(440, 112, 'out', 9); s.imark(560, 112, 'in', 9);
  s.text(440, 158, 'I 向外', 'ts', 'middle'); s.text(560, 158, 'I 向里', 'ts', 'middle');
  s.text(360, 230, 'R = 5 cm，I = 2 A：', 'tval'); s.text(360, 250, '中心 B = μ_0I/(2R) = 2.5×10^{−5} T', 'tval');
})();

/* ---------- flux ---------- */
(function(){
  var s = new Sch('fluxF');
  [40, 75, 110, 145, 180].forEach(function(y){ s.fline(120, y, 420, y); });
  s.text(426, 44, 'B', 'tblue');
  s.line(222, 75, 378, 165, 'w2');
  s.vec(300, 120, 330, 68, 'ink', 'e_n', 336, 64);
  s.angle(300, 120, 26, 0, 60, '');
  s.text(332, 104, 'θ', 'ts');
  s.text(214, 94, 'S', 't', 'end');
  s.line(222, 75, 446, 75, 'cvdash'); s.line(378, 165, 446, 165, 'cvdash');
  mk('line', {x1:446, y1:75, x2:446, y2:165, class:'dim'}, s.g);
  s.text(452, 124, 'S cosθ', 'ts');
  rows(s, 528, 50, ['B = 0.20 T', 'S = 0.050 m^{2}', 'θ = 60°', 'Φ = BS cosθ', '= 5.0×10^{−3} Wb'], ['t', 't', 't', 't', 'tval'], 'start', 24);
})();

/* ---------- Biot-Savart ---------- */
(function(){
  var s = new Sch('bsF');
  s.line(120, 235, 120, 15, 'w');
  s.arrow(106, 70, 106, 40, '', 'red'); s.text(96, 60, 'I', 'tred', 'end');
  mk('line', {x1:120, y1:166, x2:120, y2:136, class:'arr-red', 'marker-end':s.mk.red, style:'stroke-width:3.5'}, s.g);
  s.text(110, 160, 'Idl', 'tred', 'end');
  s.vec(120, 150, 290, 52, 'ink', 'r', 196, 92, 'end');
  s.angle(120, 150, 30, 30, 90, 'θ');
  s.bmark(293, 50, 'in', 9); s.text(308, 46, 'P', 't'); s.text(308, 70, 'dB（向里）', 'tblue');
  rows(s, 394, 40, ['I = 2.0 A，dl = 1.0 mm', 'r = 5.0 cm，θ = 60°', 'dB = (μ_0/4π)·I dl sinθ / r^{2}', '= 10^{−7}×2.0×10^{−3}×0.866 / 0.05^{2}', '= 6.9×10^{−8} T'], ['t', 't', 't', 'ts', 'tval'], 'start', 26);
})();

/* ---------- moving charge ---------- */
(function(){
  var s = new Sch('dvQ');
  circLine(s, 160, 110, 70, 'cvdash');
  s.bmark(160, 110, 'in', 11); s.text(178, 132, '核处 B', 'tblue');
  s.circ(160, 40, 6, 'elec'); s.text(172, 34, '电子 −e', 't');
  s.vec(154, 40, 96, 40, 'violet', 'v', 90, 45, 'end');
  s.line(160, 99, 160, 47, 'dim'); s.text(152, 78, 'r', 'ts', 'end');
  rows(s, 290, 50, ['v = 2.19×10^{6} m/s，r = 5.29×10^{−11} m', 'B = (μ_0/4π)·ev / r^{2}', '= 10^{−7} × 3.50×10^{−13} / 2.80×10^{−21}', '≈ 12.5 T（垂直纸面向里）'], ['t', 't', 'ts', 'tval'], 'start', 28);
})();

/* ---------- finite straight wire (symbolic + numeric) ---------- */
function wireFig(id, num){
  var s = new Sch(id), X = 150, Y = 170, Px = 300, top = 20, bot = 256.6;
  s.line(X, bot, X, top, 'w');
  s.arrow(136, 140, 136, 100, '', 'red'); s.text(126, 126, num ? 'I = 10 A' : 'I', 'tred', 'end');
  s.text(140, top + 6, '终点', 'ts', 'end'); s.text(140, bot + 6, '起点', 'ts', 'end');
  s.line(Px, Y, X, Y, 'cvdash'); s.text(140, Y + 5, 'O', 't', 'end');
  s.line(Px, Y, X, top, 'cvdash'); s.line(Px, Y, X, bot, 'cvdash');
  mk('line', {x1:X, y1:72, x2:X, y2:48, class:'arr-red', 'marker-end':s.mk.red, style:'stroke-width:3.5'}, s.g);
  s.text(158, 44, 'dl', 'tred');
  s.vec(X, 60, Px - 8, Y - 5, 'ink', 'r', 224, 100);
  s.angle(X, 60, 22, -36.7, 90, 'α', 'ts');
  s.angle(Px, Y, 40, 135, 180, ''); s.text(246, 153, num ? '45°' : 'β_2', 'ts', 'middle');
  s.angle(Px, Y, 40, 180, 210, ''); s.text(244, 190, num ? '−30°' : 'β_1', 'ts', 'middle');
  s.bmark(Px, Y, 'in', 9); s.text(Px + 14, Y - 6, 'P', 't'); s.text(Px + 14, Y + 18, 'B', 'tblue');
  s.dim(X, 278, Px, 278, num ? 'a = 10 cm' : 'a', 0, -6);
  if (num){
    s.svg.classList.add('numon');
    rows(s, 380, 50, ['μ_0I/(4πa) = 10^{−7}×10/0.1', '= 1.0×10^{−5} T', 'sin45° − sin(−30°)', '= 0.707 + 0.5 = 1.207', 'B = 1.21×10^{−5} T', '（垂直纸面向里）'], ['t', 'tval', 't', 'tval', 'tval', 'ts'], 'start', 26);
  } else {
    rows(s, 380, 50, ['β 从垂线 PO 量起，', '向电流方向偏为正：', '起点 β_1 < 0，终点 β_2 > 0', 'B = μ_0I/(4πa)·(sinβ_2 − sinβ_1)', '所有 dB 都垂直纸面向里'], 't', 'start', 26);
  }
}
wireFig('wireF', false);
NUMFIG.dvWire = function(id){ wireFig(id, true); };

/* ---------- three limiting cases ---------- */
(function(){
  var s = new Sch('wireCases');
  function panel(x0, kind){
    var X = x0 + 50, Px = x0 + 140, Py = 100;
    if (kind === 0){ s.line(X, 18, X, 182, 'w'); s.line(X, 4, X, 18, 'cvdash'); s.line(X, 182, X, 196, 'cvdash'); }
    if (kind === 1){ s.line(X, 18, X, Py, 'w'); s.line(X, 4, X, 18, 'cvdash'); }
    if (kind === 2){ s.line(X, 18, X, 120, 'w'); s.line(X, 4, X, 18, 'cvdash'); Px = X; Py = 160; }
    s.arrow(X - 14, 80, X - 14, 50, '', 'red'); s.text(X - 22, 70, 'I', 'tred', 'end');
    if (kind < 2){ s.line(X, Py, Px, Py, 'cvdash'); s.bmark(Px, Py, 'in', 8); s.text(Px + 12, Py + 5, 'P', 't'); s.text(X + 45, Py + 20, 'a', 'ts', 'middle'); }
    else { s.pt(Px, Py, 'P', 10, 5); s.text(X + 14, 145, 'a', 'ts'); s.line(X, 120, X, 160, 'cvdash'); }
  }
  panel(0, 0); panel(215, 1); panel(430, 2);
  rows(s, 10, 208, ['无限长：β_1→−90°，β_2→90°', 'B = μ_0I/(2πa) = 2.0×10^{−5} T'], ['ts', 'tval'], 'start', 20);
  rows(s, 225, 208, ['半无限长：β_1 = 0，β_2→90°', 'B = μ_0I/(4πa) = 1.0×10^{−5} T'], ['ts', 'tval'], 'start', 20);
  rows(s, 440, 208, ['延长线上：sinα = 0', 'B = 0'], ['ts', 'tval'], 'start', 20);
})();

/* ---------- circular loop on its axis ---------- */
function loopFig(id, num){
  var s = new Sch(id), O = [150, 130], R = 90, Px = 285;
  s.line(30, 130, 600, 130, 'cvdash'); s.arrow(596, 130, 612, 130, '', 'ink'); s.text(616, 135, 'x', 't');
  ell(s, 150, 130, 26, 90, 'w2');
  mk('path', {d:'M 128 172 A 26 90 0 0 0 150 220', class:'arr-red', 'marker-end':s.mk.red}, s.g);
  s.imark(150, 40, 'out', 7); s.imark(150, 220, 'in', 7);
  s.text(164, 30, 'Idl', 'tred'); s.text(118, 196, 'I', 'tred', 'end');
  s.line(150, 130, 150, 47, 'dim'); s.text(142, 92, num ? 'R = 10 cm' : 'R', 'ts', 'end');
  s.text(142, 148, 'O', 't', 'end');
  s.line(157, 44, Px, 130, 'w'); s.text(226, 78, 'r', 't');
  s.angle(Px, 130, 34, 146.3, 180, 'θ');
  s.vec(Px, 130, 324, 72, 'blue', 'dB', 330, 68);
  s.line(324, 72, 324, 130, 'cvdash'); s.line(324, 72, Px, 72, 'cvdash');
  s.vec(Px, 130, 324, 130, 'blue', 'dB_∥', 330, 152);
  s.vec(Px, 130, Px, 72, 'blue', 'dB_⊥', Px - 6, 84, 'end');
  s.pt(Px, 130); s.text(Px - 4, 152, 'P', 't', 'end');
  s.dim(150, 252, Px, 252, num ? 'x = 15 cm' : 'x', 0, -6);
  if (num){ s.svg.classList.add('numon');
    rows(s, 380, 40, ['R = 10 cm，I = 5 A，x = 15 cm', 'B_0 = μ_0I/(2R) = 3.14×10^{−5} T', 'B/B_0 = (1 + 1.5^{2})^{−3/2} = 0.171', 'B = 5.36×10^{−6} T（沿 +x）'], ['t', 'tval', 't', 'tval'], 'start', 26);
  } else rows(s, 380, 40, ['每个 dB 都垂直于 r', 'dB_⊥ 绕一圈两两抵消', '只剩沿轴线的 dB_∥', 'B 沿 +x（右手螺旋）'], 't', 'start', 26);
}
loopFig('loopF', false);
NUMFIG.dvLoop = function(id){ loopFig(id, true); };
(function(){
  var p = new Plot('loopPlot', {x:50, y:22, w:310, h:160}, [-3, 3], [0, 1.1]);
  p.axes({xt:[-3, -2, -1, 0, 1, 2, 3], yt:[0, 0.5, 1], xl:'x/R', yl:'B/B_0'});
  p.fn(function(x){ return Math.pow(1 + x * x, -1.5); }, 'cv');
  p.vline(1.5); p.dot(1.5, 0.171); p.text(1.6, 0.3, '0.171', 'tval');
})();

/* ---------- solenoid ---------- */
function solFig(id, num){
  var s = new Sch(id), y1 = 55, y2 = 175, ax = 115, L = 80, Rr = 560, Px = 300;
  for (var x = 80; x <= 560; x += 16){ s.imark(x, y1, 'out', 5.5); s.imark(x, y2, 'in', 5.5); }
  s.line(40, ax, 600, ax, 'cvdash');
  s.text(70, ax + 5, 'A_1', 't', 'end'); s.text(570, ax + 5, 'A_2', 't');
  s.line(Px, ax, L, y1, 'cvdash'); s.line(Px, ax, Rr, y1, 'cvdash');
  s.angle(Px, ax, 22, 0, 164.7, '');
  s.text(Px, 84, num ? 'β_1 = 164.7°' : 'β_1', 'ts', 'middle');
  s.angle(Px, ax, 52, 0, 13, '');
  s.text(Px + 60, 104, num ? 'β_2 = 13.0°' : 'β_2', 'ts');
  s.vec(Px, ax, Px + 40, ax, 'blue', 'B', Px + 22, ax + 22, 'middle');
  s.pt(Px, ax); s.text(Px - 8, ax + 20, 'P', 't', 'end');
  s.text(320, 34, num ? 'n = 1000 匝/m，I = 2 A' : 'n 匝/m，电流 I', 'tred', 'middle');
  if (num){ s.svg.classList.add('numon');
    rows(s, 40, 206, ['L = 24 cm，R = 3 cm，P 距左端 11 cm：cosβ_2 = 0.974，cosβ_1 = −0.965', 'B = (μ_0nI/2)(cosβ_2 − cosβ_1) = 0.97 μ_0nI = 2.44×10^{−3} T'], ['ts', 'tval'], 'start', 22);
  } else s.text(40, 206, 'β 从轴线（B 的方向）量到 P 与端点的连线：B = (μ_0nI/2)(cosβ_2 − cosβ_1)', 'ts');
}
solFig('solF', false);
NUMFIG.dvSol = function(id){ solFig(id, true); };
(function(){
  var p = new Plot('solPlot', {x:50, y:22, w:330, h:150}, [-4, 28], [0, 1.15]);
  p.axes({xt:[0, 6, 12, 18, 24], yt:[0, 0.5, 1], xl:'x/cm', yl:'B/μ_0nI', xAtBottom:true, yAtLeft:true});
  function f(x){ var a = 24 - x; return 0.5 * (a / Math.hypot(a, 3) + x / Math.hypot(x, 3)); }
  p.fn(f, 'cv'); p.vline(0); p.vline(24); p.dot(11, f(11)); p.text(11, 0.78, 'P：0.97', 'tval', 'middle'); p.text(24.6, 0.68, '端点 0.5', 'ts');
})();

/* ---------- example 11-1 rotating disk ---------- */
(function(){
  var s = new Sch('exDisk');
  ell(s, 180, 180, 140, 46, 'film');
  ell(s, 180, 180, 92, 30, 'ring');
  s.line(180, 250, 180, 30, 'w'); s.arrow(180, 40, 180, 22, '', 'ink');
  s.vec(180, 72, 180, 36, 'blue', 'B', 190, 46);
  s.pt(180, 72); s.text(170, 80, 'P', 't', 'end');
  s.dim(196, 176, 196, 76, 'x', 10, 0, 'start');
  s.pt(180, 180); s.text(170, 198, 'O', 't', 'end');
  s.line(180, 180, 272, 180, 'dim'); s.text(232, 174, 'r', 'ts', 'middle');
  s.text(276, 200, 'dr', 'ts');
  s.line(180, 180, 216, 223, 'dim'); s.text(212, 242, 'R', 'ts');
  s.arc(345, 172, 22, -60, 60, 'ink'); s.text(372, 176, 'ω', 't');
  rows(s, 400, 40, ['σ = q/(πR^{2})，dq = σ·2πr dr', 'dI = ωq r dr/(πR^{2})', 'q = 1.0×10^{−5} C，ω = 200 rad/s', 'R = x = 0.10 m', 'B = 4.0×10^{−8}×0.0121', '= 4.9×10^{−10} T（向上）'], ['t', 't', 'ts', 'ts', 't', 'tval'], 'start', 28);
})();

/* ---------- Gauss law ---------- */
(function(){
  var s = new Sch('gaussF');
  ell(s, 160, 110, 90, 66, 'film');
  [74, 110, 146].forEach(function(y){ s.fline(20, y, 300, y, {mid:true}); });
  s.text(304, 78, 'B', 'tblue');
  s.text(40, 34, '穿入 3 条', 'ts'); s.text(212, 34, '穿出 3 条', 'ts');
  s.text(160, 210, '净通量 Φ = −3 + 3 = 0', 'tval', 'middle');
  ell(s, 480, 110, 70, 60, 'film');
  for (var k = 0; k < 8; k++){ var a = k * 45, p1 = P(480, 110, 12, a), p2 = P(480, 110, 84, a);
    mk('line', {x1:p1[0], y1:p1[1], x2:p2[0], y2:p2[1], class:'arr-green', 'marker-end':s.mk.green}, s.g); }
  s.circ(480, 110, 7, 'dot'); s.text(566, 52, 'E', 'tgreen');
  s.text(480, 214, 'Φ_E = q/ε_0 ≠ 0', 'tval', 'middle');
})();

/* ---------- Ampere loop ---------- */
(function(){
  var s = new Sch('ampF');
  function hit(cx, cy, rx, ry, px, py, phi){ /* ray from (px,py) at math angle phi hits ellipse */
    var dx = cos(phi * D), dy = -sin(phi * D), a = dx * dx / (rx * rx) + dy * dy / (ry * ry), b = 2 * ((px - cx) * dx / (rx * rx) + (py - cy) * dy / (ry * ry)),
      c = (px - cx) * (px - cx) / (rx * rx) + (py - cy) * (py - cy) / (ry * ry) - 1, t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
    return [px + dx * t, py + dy * t]; }
  ell(s, 180, 130, 112, 88, 'w');
  s.arrow(68, 122, 68, 142, '', 'ink'); s.text(56, 112, 'L', 't', 'end');
  var W = [165, 135], p1 = hit(180, 130, 112, 88, W[0], W[1], 40), p2 = hit(180, 130, 112, 88, W[0], W[1], 58);
  s.line(W[0], W[1], p1[0], p1[1], 'cvdash'); s.line(W[0], W[1], p2[0], p2[1], 'cvdash');
  s.angle(W[0], W[1], 34, 40, 58, '');
  s.text(198, 106, 'dφ', 'ts', 'middle');
  s.vec(p1[0], p1[1], p2[0] + 2, p2[1] + 2, 'ink', 'dl', p2[0] + 10, p2[1] - 2);
  var p3 = hit(180, 130, 112, 88, W[0], W[1], 220), t = [-sin(220 * D), -cos(220 * D)];
  s.vec(p3[0], p3[1], p3[0] + t[0] * 40, p3[1] + t[1] * 40, 'blue', 'B', p3[0] + t[0] * 40 + 8, p3[1] + t[1] * 40 + 4);
  s.text(182, 96, 'r', 'ts', 'end');
  s.imark(W[0], W[1], 'out', 9); s.text(W[0] - 14, W[1] + 22, 'I = 5 A', 'tred', 'middle');
  s.text(20, 248, '包围：∮B·dl = μ_0I = 6.28×10^{−6} T·m', 'tval');
  ell(s, 545, 120, 66, 58, 'w');
  s.arrow(479, 112, 479, 132, '', 'ink'); s.text(600, 66, 'L', 't');
  var Wr = [400, 130];
  s.line(Wr[0], Wr[1], 545, 62, 'cvdash'); s.line(Wr[0], Wr[1], 545, 178, 'cvdash');
  s.imark(Wr[0], Wr[1], 'out', 9); s.text(Wr[0], Wr[1] + 30, 'I = 5 A', 'tred', 'middle');
  s.text(420, 210, 'φ 先增后减，绕一圈 ∮dφ = 0', 'ts');
  s.text(400, 248, '不包围：∮B·dl = 0', 'tval');
})();

/* ---------- cylinder ---------- */
(function(){
  var s = new Sch('cylF');
  s.circ(130, 125, 60, 'cond');
  circLine(s, 130, 125, 35, 'fl-d'); s.arc(130, 125, 35, 82, 98, 'blue');
  circLine(s, 130, 125, 95, 'fl-d'); s.arc(130, 125, 95, 84, 96, 'blue');
  s.imark(130, 125, 'out', 8); s.text(144, 120, 'I', 'tred');
  s.line(130, 125, 190, 125, 'dim'); s.text(178, 142, 'R', 'ts', 'middle');
  s.text(130, 84, 'r < R', 'ts', 'middle'); s.text(130, 22, 'r > R', 'ts', 'middle');
  s.text(10, 242, 'R = 2 cm，I = 20 A', 'tval');
})();
(function(){
  var p = new Plot('cylPlot', {x:50, y:25, w:240, h:170}, [0, 6], [0, 2.3]);
  p.axes({xt:[0, 2, 4, 6], yt:[0, 1, 2], xl:'r/cm', yl:'B/10^{−4} T'});
  p.fn(function(r){ return r < 2 ? r : 4 / r; }, 'cv', 0, 6);
  p.vline(2); p.dot(1, 1); p.dot(2, 2); p.dot(4, 1);
  p.text(2.15, 2.12, '2.0（表面）', 'tval'); p.text(0.15, 1.18, 'B ∝ r', 'ts'); p.text(4.2, 1.18, 'B ∝ 1/r', 'ts');
})();

/* ---------- cavity ---------- */
(function(){
  var s = new Sch('cavF'), O1 = [170, 140], O2 = [225, 140], Pp = [236, 118];
  s.circ(O1[0], O1[1], 110, 'cond'); s.circ(O2[0], O2[1], 44, 'body');
  [[100, 92], [100, 190], [170, 60], [170, 222], [80, 140]].forEach(function(p){ s.imark(p[0], p[1], 'out', 6); });
  s.text(70, 30, 'I（垂直纸面向外，均匀分布）', 'tred');
  s.vec(O1[0], O1[1], O2[0] - 2, O2[1], 'ink', '', 0, 0); s.text(196, 160, 'd', 't', 'middle');
  s.vec(O1[0], O1[1], Pp[0] - 3, Pp[1] + 1, 'ink', 'r_1', 176, 128, 'end');
  s.vec(O2[0], O2[1], Pp[0] - 1, Pp[1] + 3, 'ink', 'r_2', 240, 144);
  s.pt(O1[0], O1[1]); s.text(O1[0] - 6, O1[1] + 18, 'O_1', 't', 'end');
  s.pt(O2[0], O2[1]); s.text(O2[0] + 2, O2[1] + 20, 'O_2', 't', 'middle');
  s.vec(Pp[0], Pp[1], Pp[0], Pp[1] - 46, 'blue', 'B_P', Pp[0] - 6, Pp[1] - 34, 'end');
  s.pt(Pp[0], Pp[1]); s.text(Pp[0] + 8, Pp[1] + 6, 'P', 't');
  rows(s, 330, 50, ['R = 5 cm，r = 2 cm，d = 2.5 cm，I = 21 A', 'j = I/[π(R^{2} − r^{2})] = 3.18×10^{3} A/m^{2}', 'B_P = (μ_0/2) j × (r_1 − r_2) = (μ_0/2) j × d', '= 5.0×10^{−5} T', '空腔内处处相同，方向 ⊥ d'], ['t', 't', 't', 'tval', 'ts'], 'start', 28);
})();

/* ---------- solenoid / toroid by Ampere ---------- */
(function(){
  var s = new Sch('solAmp');
  for (var x = 30; x <= 290; x += 20){ s.imark(x, 60, 'out', 5.5); s.imark(x, 160, 'in', 5.5); }
  [88, 110, 132].forEach(function(y){ s.fline(36, y, 284, y); });
  s.text(290, 114, 'B', 'tblue');
  mk('polyline', {points:'100,121 220,121 220,28 100,28 100,121', class:'box-dash'}, s.g);
  s.text(94, 126, 'a', 't', 'end'); s.text(226, 126, 'b', 't'); s.text(226, 30, 'c', 't'); s.text(94, 30, 'd', 't', 'end');
  s.text(160, 150, 'l', 'ts', 'middle');
  s.text(20, 200, 'n = 2000 匝/m，I = 1 A', 'ts'); s.text(20, 222, 'B = μ_0nI = 2.51×10^{−3} T', 'tval');
})();
(function(){
  var s = new Sch('torF'), C = [160, 100];
  s.circ(C[0], C[1], 92, 'film'); s.circ(C[0], C[1], 56, 'body');
  circLine(s, C[0], C[1], 74, 'fl-d'); s.arc(C[0], C[1], 74, 82, 98, 'blue'); s.text(C[0], C[1] - 80, 'B', 'tblue', 'middle');
  for (var k = 0; k < 12; k++){ var a = k * 30 + 15, pi = P(C[0], C[1], 56, a), po = P(C[0], C[1], 92, a); s.imark(pi[0], pi[1], 'out', 5); s.imark(po[0], po[1], 'in', 5); }
  s.line(C[0], C[1], C[0] + 52, C[1] + 52, 'dim'); s.text(C[0] + 30, C[1] + 22, 'r', 'ts');
  s.text(10, 214, 'N = 500，I = 2 A，r = 12 cm：', 'ts'); s.text(10, 234, 'B = μ_0NI/(2πr) = 1.67×10^{−3} T', 'tval');
})();

/* ---------- example 11-2 plane current ---------- */
(function(){
  var s = new Sch('exPlane');
  rect(s, 30, 120, 590, 20, 'cond');
  for (var x = 48; x <= 610; x += 26) s.imark(x, 130, 'out', 5);
  var Pp = [220, 46], a = [160, 130], b = [280, 130];
  s.line(a[0], a[1], Pp[0], Pp[1], 'cvdash'); s.line(b[0], b[1], Pp[0], Pp[1], 'cvdash');
  s.text(a[0], 160, 'dI_1', 'ts', 'middle'); s.text(b[0], 160, 'dI_2', 'ts', 'middle');
  s.vec(Pp[0], Pp[1], Pp[0] - 40, Pp[1] - 30, 'blue', 'dB_1', Pp[0] - 46, Pp[1] - 28, 'end');
  s.vec(Pp[0], Pp[1], Pp[0] - 40, Pp[1] + 30, 'blue', 'dB_2', Pp[0] - 46, Pp[1] + 40, 'end');
  s.vec(Pp[0], Pp[1], Pp[0] - 80, Pp[1], 'blue', 'dB', Pp[0] - 86, Pp[1] + 5, 'end');
  s.pt(Pp[0], Pp[1]); s.text(Pp[0] + 8, Pp[1] - 6, 'P', 't');
  mk('polyline', {points:'440,200 580,200 580,60 440,60 440,200', class:'box-dash'}, s.g);
  s.text(434, 214, 'a', 't', 'end'); s.text(586, 214, 'b', 't'); s.text(586, 56, 'c', 't'); s.text(434, 56, 'd', 't', 'end');
  s.vec(540, 60, 480, 60, 'blue', 'B', 470, 52, 'end'); s.vec(480, 200, 540, 200, 'blue', 'B', 550, 196);
  s.text(510, 222, 'l', 'ts', 'middle');
  s.text(600, 112, 'j', 'tred');
  s.text(20, 252, 'j = 100 A/m：B = μ_0j/2 = 6.3×10^{−5} T（上方向左，下方向右，与距离无关）', 'tval');
})();

/* ---------- charged particles ---------- */
(function(){
  var s = new Sch('circF'), C = [150, 110];
  s.bfield(10, 10, 300, 200, 'in', {step:40, skip:function(x, y){ var d = Math.hypot(x - C[0], y - C[1]); return Math.abs(d - 70) < 14 || d < 12 || (x > 60 && x < 135 && y < 60) || (x > 140 && y > 60 && y < 122 && x < 232); }});
  circLine(s, C[0], C[1], 70, 'cv');
  s.circ(C[0], C[1] - 70, 6, 'dot');
  s.vec(C[0] - 6, C[1] - 70, C[0] - 62, C[1] - 70, 'violet', 'v', C[0] - 68, C[1] - 76, 'end');
  s.vec(C[0], C[1] - 64, C[0], C[1] - 26, 'amber', 'F', C[0] + 8, C[1] - 34);
  s.pt(C[0], C[1]); s.line(C[0], C[1], C[0] + 70, C[1], 'dim'); s.text(C[0] + 36, C[1] - 6, 'R', 'ts', 'middle');
  rows(s, 10, 234, ['质子 v = 1.0×10^{6} m/s，B = 0.50 T', 'R = 2.09 cm，T = 1.31×10^{−7} s'], ['ts', 'tval'], 'start', 20);
})();
(function(){
  var s = new Sch('helixF');
  s.fline(10, 20, 300, 20); s.fline(10, 228, 300, 228); s.text(306, 24, 'B', 'tblue');
  var d = '';
  for (var i = 0; i <= 260; i += 2){ var x = 30 + i, y = 115 - 55 * cos(i / 90 * 2 * PI); d += (i ? 'L' : 'M') + x + ',' + y.toFixed(1); }
  s.path(d, 'cv');
  s.circ(30, 60, 5, 'dot');
  s.vec(30, 60, 72, 128, 'violet', 'v', 78, 132);
  s.line(30, 60, 90, 60, 'cvdash'); s.angle(30, 60, 26, -58, 0, 'θ');
  s.dim(30, 190, 120, 190, 'h', 0, 16); s.line(30, 60, 30, 190, 'cvdash'); s.line(120, 60, 120, 190, 'cvdash');
  rows(s, 10, 254, ['θ = 60°：R = mv sinθ/(qB) = 1.81 cm', 'h = v cosθ·T = 6.6 cm'], ['ts', 'tval'], 'start', 20);
})();

/* ---------- cyclotron ---------- */
(function(){
  var s = new Sch('cycF'), cx = 170, cy = 130;
  s.path('M 164 30 A 100 100 0 0 0 164 230 Z', 'film'); s.path('M 176 30 A 100 100 0 0 1 176 230 Z', 'film');
  var d = 'M ' + cx + ' ' + (cy - 8), y = cy - 8, r = 8, k = 0;
  while (r <= 86){ var ny = (k % 2 === 0) ? y + 2 * r : y - 2 * r; d += ' A ' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + ny; y = ny; r += 6; k++; }
  d += ' L 330 ' + y; s.path(d, 'cv', 'acc');
  [60, 200].forEach(function(yy){ mk('line', {x1:166, y1:yy, x2:176, y2:yy, class:'arr-green', 'marker-end':s.mk.green}, s.g); });
  s.text(170, 20, '交变电场（缝隙）', 'tgreen', 'middle');
  s.text(110, 250, 'D 形盒内：B 垂直纸面向里', 'tblue', 'middle');
  s.text(336, y + 5, '引出', 'ts');
  rows(s, 380, 40, ['质子，B = 1.5 T，R = 0.50 m', 'f = qB/(2πm) = 22.9 MHz', 'v_{max} = qBR/m = 7.2×10^{7} m/s', 'E_k = q^{2}B^{2}R^{2}/(2m)', '= 4.3×10^{−12} J ≈ 27 MeV'], ['t', 'tval', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- Hall effect ---------- */
(function(){
  var s = new Sch('hallF');
  s.line(20, 140, 80, 140, 'w'); s.line(400, 140, 470, 140, 'w');
  s.arrow(30, 128, 66, 128, '', 'red'); s.text(48, 118, 'I', 'tred', 'middle');
  s.arrow(420, 128, 456, 128, '', 'red'); s.text(438, 118, 'I', 'tred', 'middle');
  rect(s, 80, 80, 320, 120, 'cond');
  [[112, 108], [112, 172], [270, 108], [270, 172]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.text(240, 66, 'B 垂直纸面向里', 'tblue', 'middle');
  s.text(240, 96, '+ + + + + + + + + +', 'tred', 'middle'); s.text(240, 194, '− − − − − − − − − −', 'tblue', 'middle');
  s.circ(190, 140, 6, 'dot');
  s.vec(196, 140, 246, 140, 'violet', 'v', 250, 145);
  s.vec(190, 134, 190, 108, 'amber', 'qvB', 198, 116);
  s.vec(190, 146, 190, 172, 'green', 'qE_H', 198, 172);
  [330, 360].forEach(function(x){ mk('line', {x1:x, y1:104, x2:x, y2:178, class:'arr-green', 'marker-end':s.mk.green}, s.g); });
  s.text(368, 146, 'E_H', 'tgreen');
  s.dim(64, 80, 64, 200, 'b', -6, -26, 'end');
  s.wire(380, 80, 380, 46, 540, 46, 540, 124); s.wire(380, 200, 380, 234, 540, 234, 540, 156);
  s.circ(540, 140, 16, 'body'); s.text(540, 145, 'V', 'tb', 'middle'); s.text(564, 145, 'U_H', 't');
  rows(s, 20, 262, ['铜：n = 8.5×10^{28} m^{−3}，I = 2.0 A，B = 0.50 T，d = 1.0 mm（沿 B 方向）', 'U_H = IB/(nqd) = 7.4×10^{−5} V'], ['ts', 'tval'], 'start', 22);
})();

/* ---------- Ampere force microscopic ---------- */
(function(){
  var s = new Sch('dvAmp');
  s.bfield(20, 20, 300, 160, 'in', {step:40, skip:avoid([[150, 36, 236, 52], [100, 84, 140, 98]])});
  s.line(30, 100, 310, 100, 'w2');
  s.arrow(60, 100, 110, 100, '', 'red'); s.text(118, 96, 'I', 'tred');
  s.vec(200, 98, 200, 50, 'amber', 'F = BIL', 208, 48);
  s.dim(30, 196, 310, 196, 'L', 0, -6);
  rows(s, 340, 40, ['L = 0.20 m，I = 3.0 A，B = 0.50 T', '每个载流子 f = qvB（向上）', 'F = nSL·qvB = BIL', '= 0.5 × 3.0 × 0.20 = 0.30 N'], ['t', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- example 11-3 semicircle ---------- */
(function(){
  var s = new Sch('exSemi'), O = [230, 210], R = 150, th = 120, e = P(O[0], O[1], R, th), f = P(e[0], e[1], 50, th);
  s.bfield(30, 20, 400, 220, 'in', {step:40, skip:function(x, y){ var d = Math.hypot(x - O[0], y - O[1]); return Math.abs(d - R) < 14 || avoid([[90, 22, 150, 60], [236, 140, 320, 172], [150, 160, 225, 200], [330, 210, 420, 240], [180, 225, 280, 240]])(x, y); }});
  s.line(60, 210, 410, 210, 'cvdash');
  s.path('M 80 210 A 150 150 0 0 1 380 210', 'w2');
  s.arc(O[0], O[1], R, 160, 140, 'red'); s.text(60, 150, 'I', 'tred');
  s.line(O[0], O[1], e[0], e[1], 'cvdash'); s.text(186, 156, 'R', 'ts');
  s.angle(O[0], O[1], 34, 0, th, 'θ');
  s.vec(e[0], e[1], f[0], f[1], 'amber', 'dF', f[0] - 6, f[1] - 4, 'end');
  s.text(e[0] + 8, e[1] + 16, 'Idl', 'tred');
  s.vec(O[0], O[1] - 6, O[0], O[1] - 66, 'amber', 'F = 2BIR', O[0] + 8, O[1] - 54);
  s.pt(O[0], O[1]); s.text(O[0], O[1] + 20, 'O', 't', 'middle'); s.text(310, 232, '2R', 'ts', 'middle');
  rows(s, 450, 50, ['R = 0.10 m，I = 2 A', 'B = 0.50 T（向里）', 'F_x = 0（左右抵消）', 'F_y = ∫BIR sinθ dθ', '= 2BIR = 0.20 N'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- example 11-4 ---------- */
(function(){
  var s = new Sch('exPerp');
  s.wireI(80, 220, 80, 10, 'I_1', 14, 0.7);
  s.wireI(130, 130, 280, 130, 'I_2', -14, 0.25);
  [[160, 70], [220, 70], [160, 180], [220, 180], [270, 70]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.text(110, 40, 'B = μ_0I_1/(2πr)，向里', 'tblue');
  mk('rect', {x:226, y:126, width:12, height:8, class:'zone'}, s.g);
  s.vec(232, 124, 232, 88, 'amber', 'dF', 240, 96);
  s.dim(80, 205, 130, 205, 'd', 0, 16); s.dim(130, 205, 280, 205, 'l', 0, 16);
  rows(s, 330, 50, ['I_1 = I_2 = 10 A', 'd = 5 cm，l = 15 cm', 'F = (μ_0I_1I_2/2π) ln[(d+l)/d]', '= 2×10^{−7}×100×ln4', '= 2.8×10^{−5} N（向上）'], ['t', 't', 't', 'ts', 'tval'], 'start', 28);
})();

/* ---------- torque on a loop ---------- */
(function(){
  var s = new Sch('torqueF'), C = [220, 130], a = P(C[0], C[1], 70, 120), b = P(C[0], C[1], 70, -60);
  [80, 130, 180].forEach(function(y){ s.fline(30, y, 128, y); }); s.text(30, 66, 'B', 'tblue');
  s.line(a[0], a[1], b[0], b[1], 'w2');
  s.imark(a[0], a[1], 'out', 7); s.imark(b[0], b[1], 'in', 7);
  s.text(a[0] - 14, a[1] + 4, 'ab', 't', 'end'); s.text(b[0] + 14, b[1] + 4, 'cd', 't');
  s.vec(a[0], a[1] - 8, a[0], a[1] - 48, 'amber', 'F', a[0] + 8, a[1] - 36);
  s.vec(b[0], b[1] + 8, b[0], b[1] + 48, 'amber', 'F', b[0] + 8, b[1] + 42);
  var m = P(C[0], C[1], 62, 30);
  s.vec(C[0], C[1], m[0], m[1], 'ink', 'm', m[0] + 6, m[1] - 2);
  s.line(C[0], C[1], C[0] + 70, C[1], 'cvdash'); s.angle(C[0], C[1], 30, 0, 30, 'θ');
  s.dim(a[0], 224, C[0], 224, '(l_2/2) sinθ', 0, 16); s.line(a[0], a[1] + 8, a[0], 230, 'cvdash');
  s.arc(C[0], C[1], 100, 52, 18, 'amber'); s.text(C[0] + 96, C[1] - 60, 'M', 'tamber');
  rows(s, 380, 40, ['N = 50，I = 0.5 A', 'S = 4 cm × 5 cm', 'B = 0.4 T，θ = 30°', 'm = NIS = 0.05 A·m^{2}', 'M = mB sinθ = 0.01 N·m', '（使 m 转向 B）'], ['t', 't', 't', 't', 'tval', 'ts'], 'start', 28);
})();

/* ---------- example 11-5 disk in field ---------- */
(function(){
  var s = new Sch('exDiskM'), C = [170, 125];
  [28, 70, 180, 222].forEach(function(y){ s.fline(20, y, 320, y); }); s.text(326, 32, 'B', 'tblue');
  s.circ(C[0], C[1], 100, 'glass'); s.circ(C[0], C[1], 60, 'ring');
  s.arc(C[0], C[1], 112, 105, 150, 'ink'); s.text(C[0] - 92, C[1] - 80, 'ω', 't');
  s.omark(C[0], C[1], 'out', 8); s.text(C[0] + 14, C[1] - 8, 'm', 't');
  s.line(C[0], C[1], C[0] + 60, C[1], 'dim'); s.text(C[0] + 30, C[1] + 18, 'r', 'ts', 'middle');
  s.vec(300, 150, 300, 96, 'amber', 'M', 308, 104);
  rows(s, 350, 40, ['σ = kr，k = 1.0×10^{−3} C/m^{3}', 'ω = 100 rad/s，R = 0.20 m', 'B = 0.50 T（向右）', 'm = πkωR^{5}/5 = 2.0×10^{−5} A·m^{2}（向外）', 'M = mB = 1.0×10^{−5} N·m', '方向：纸面内竖直向上'], ['t', 't', 't', 'tval', 'tval', 'ts'], 'start', 28);
})();

/* ---------- example 11-6 cylinder on incline ---------- */
function cylFig(id){
  var s = new Sch(id); s.svg.setAttribute('viewBox', '0 0 640 280');
  s.poly([[40, 72], [400, 240], [40, 240]], 'cond');
  var th = Math.atan2(168, 360) / D, n = [sin(th * D), -cos(th * D)], tdir = [cos(th * D), sin(th * D)];
  var cp = [220, 156], R = 50, C = [cp[0] + n[0] * R, cp[1] + n[1] * R];
  s.circ(C[0], C[1], R, 'body');
  var e1 = [C[0] - tdir[0] * R, C[1] - tdir[1] * R], e2 = [C[0] + tdir[0] * R, C[1] + tdir[1] * R];
  s.line(e1[0], e1[1], e2[0], e2[1], 'w2'); s.imark(e1[0], e1[1], 'out', 6); s.imark(e2[0], e2[1], 'in', 6);
  s.vec(C[0], C[1], C[0] + n[0] * 56, C[1] + n[1] * 56, 'ink', 'm', C[0] + n[0] * 56 + 6, C[1] + n[1] * 56);
  s.vec(C[0], C[1] + 4, C[0], C[1] + 70, 'amber', 'mg', C[0] + 8, C[1] + 66);
  s.vec(cp[0], cp[1], cp[0] - tdir[0] * 50, cp[1] - tdir[1] * 50, 'amber', 'f', cp[0] - tdir[0] * 50 - 6, cp[1] - tdir[1] * 50 + 4, 'end');
  s.angle(400, 240, 44, 180 - th, 180, 'θ');
  [410, 426].forEach(function(x){ s.fline(x, 220, x, 60); }); s.text(418, 50, 'B', 'tblue', 'middle');
  s.text(292, 42, 'm 与 B 夹角 = θ', 'ts');
  rows(s, 450, 90, ['m = 0.25 kg，N = 10', 'l = 0.10 m，B = 0.50 T', 'Rf = Rmg sinθ', 'Rf = NI·2Rl·B sinθ', 'I = mg/(2NlB) = 2.45 A'], ['t', 't', 't', 't', 'tval'], 'start', 26);
  return s;
}
cylFig('exCyl'); cylFig('h2_7');

/* ---------- parallel currents ---------- */
(function(){
  var s = new Sch('parF');
  function pair(x0, same, title){
    s.wireI(x0, 190, x0, 20, 'I_1', 14, 0.75);
    if (same) s.wireI(x0 + 140, 190, x0 + 140, 20, 'I_2', -14, 0.75); else s.wireI(x0 + 140, 20, x0 + 140, 190, 'I_2', 14, 0.25);
    s.bmark(x0 + 140, 140, 'in', 7); s.text(x0 + 128, 145, 'B_1', 'tblue', 'end');
    var k = same ? -1 : 1;
    s.vec(x0 + 140, 100, x0 + 140 + 44 * k, 100, 'amber', 'F', x0 + 140 + 50 * k, 105, same ? 'end' : 'start');
    s.vec(x0, 100, x0 - 44 * k, 100, 'amber', 'F', x0 - 50 * k, 105, same ? 'start' : 'end');
    s.dim(x0, 205, x0 + 140, 205, 'a', 0, -6); s.text(x0 + 70, 20, title, 'tb', 'middle');
  }
  pair(80, true, '同向相吸'); pair(420, false, '反向相斥');
})();

/* ---------- work ---------- */
(function(){
  var s = new Sch('workF');
  mk('rect', {x:260, y:50, width:100, height:120, class:'zone'}, s.g);
  s.line(60, 50, 460, 50); s.line(60, 170, 460, 170);
  s.bat(60, 50, 60, 170, {lab:'ℰ', side:'l'});
  s.line(260, 50, 260, 170, 'w2'); s.line(360, 50, 360, 170, 'cvdash');
  s.text(266, 44, 'a', 't'); s.text(266, 186, 'b', 't');
  s.arrow(248, 80, 248, 120, '', 'red'); s.text(240, 104, 'I', 'tred', 'end');
  s.vec(262, 140, 312, 140, 'amber', 'F = BIl', 318, 145);
  [[150, 90], [150, 130], [200, 90], [200, 130], [410, 90], [410, 130]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.text(310, 96, 'ΔS', 'tval', 'middle');
  s.dim(260, 200, 360, 200, 'Δx', 0, 16);
  rows(s, 480, 40, ['l = 0.2 m，I = 2 A', 'B = 0.5 T，Δx = 0.1 m', 'ΔΦ = BlΔx = 0.01 Wb', 'A = IΔΦ = 0.02 J'], ['t', 't', 't', 'tval'], 'start', 28);
})();

/* ---------- example 11-7 ---------- */
(function(){
  var s = new Sch('exWork');
  s.wireI(80, 235, 80, 15, 'I_1', 14, 0.8);
  s.poly([[160, 55], [240, 55], [240, 195], [160, 195]], 'w'); s.line(160, 55, 160, 195, 'w');
  mk('polyline', {points:'240,55 320,55 320,195 240,195', class:'lp'}, s.g);
  s.arrow(148, 150, 148, 100, '', 'red'); s.text(140, 128, 'I_2', 'tred', 'end');
  mk('rect', {x:196, y:55, width:8, height:140, class:'zone'}, s.g); s.text(200, 48, 'dr', 'ts', 'middle');
  [[178, 90], [222, 90], [178, 160], [222, 160]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 5.5); });
  s.text(280, 128, '移到 x = 2a', 'ts', 'middle');
  s.dim(80, 215, 160, 215, 'x = a', 0, 16); s.dim(160, 30, 240, 30, 'a', 0, -6); s.dim(246, 55, 246, 195, '', 0, 0);
  s.text(252, 86, 'b', 'ts');
  rows(s, 360, 50, ['I_1 = I_2 = 10 A，b = 0.2 m', 'Φ(x) = (μ_0I_1b/2π) ln[(x+a)/x]', 'ΔΦ = (μ_0I_1b/2π)(ln1.5 − ln2)', 'A = I_2ΔΦ = −1.15×10^{−6} J'], ['t', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- media ---------- */
(function(){
  var s = new Sch('magF');
  function arrowsBox(x0, ang){
    for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++){
      var a = ang(i, j), cx = x0 + 40 + i * 52, cy = 50 + j * 44, dx = 13 * cos(a * D), dy = -13 * sin(a * D);
      s.vec(cx - dx, cy - dy, cx + dx, cy + dy, 'ink'); }
  }
  arrowsBox(20, function(i, j){ return (i * 137 + j * 71 + i * j * 53) % 360; });
  s.fline(340, 22, 620, 22); s.text(626, 27, 'B_0', 'tblue');
  arrowsBox(340, function(i, j){ return ((i * 37 + j * 23) % 50) - 25; });
  rows(s, 30, 226, ['无外场：取向杂乱，Σm = 0'], 'ts');
  rows(s, 350, 226, ['有外场：大致沿 B_0，Σm ≠ 0', '铝 μ_r = 1 + 2.2×10^{−5}'], ['ts', 'tval'], 'start', 20);
})();
(function(){
  var s = new Sch('surfF');
  rect(s, 40, 30, 176, 176, 'glass');
  for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++){ var cx = 62 + i * 44, cy = 52 + j * 44; circLine(s, cx, cy, 18, 'w'); s.arc(cx, cy, 18, 100, 160, 'red'); }
  s.text(128, 226, '内部相邻处电流相反、抵消', 'ts', 'middle');
  rect(s, 360, 30, 176, 176, 'glass');
  mk('rect', {x:360, y:30, width:176, height:176, class:'w2', style:'fill:none'}, s.g);
  s.arrow(450, 206, 500, 206, '', 'red'); s.arrow(536, 140, 536, 90, '', 'red'); s.arrow(450, 30, 400, 30, '', 'red'); s.arrow(360, 90, 360, 140, '', 'red');
  [[410, 80], [486, 80], [410, 156], [486, 156]].forEach(function(p){ s.omark(p[0], p[1], 'out', 7); });
  s.text(448, 124, 'M', 't', 'middle'); s.text(560, 120, 'j_s', 'tred');
  s.text(448, 226, '只剩表面的磁化电流 j_s = M', 'ts', 'middle');
  s.text(250, 120, '⇒', 'tb', 'middle');
})();

/* ---------- example 11-8 H-r and B-r ---------- */
(function(){
  var p = new Plot('exHB', {x:50, y:24, w:230, h:180}, [0, 4], [0, 180]);
  p.axes({xt:[0, 1, 2, 3, 4], yt:[0, 80, 160], xl:'r/cm', yl:'H/(`A/m`)'});
  p.fn(function(r){ return r < 1 ? 159 * r : 159 / r; }, 'cv', 0, 4); p.vline(1); p.vline(2);
  p.dot(1, 159); p.dot(2, 79.6); p.text(1.08, 168, '159', 'tval'); p.text(2.08, 92, '79.6', 'tval');
  var q = new Plot(p.svg, {x:380, y:24, w:230, h:180}, [0, 4], [0, 9]);
  q.axes({xt:[0, 1, 2, 3, 4], yt:[0, 2, 4, 6, 8], xl:'r/cm', yl:'B/10^{−4} T'});
  q.fn(function(r){ return 2 * r; }, 'cv', 0, 1); q.fn(function(r){ return 8 / r; }, 'cv', 1, 2); q.fn(function(r){ return 2 / r; }, 'cv', 2, 4);
  q.poly([[1, 2], [1, 8]], 'cvdash'); q.poly([[2, 4], [2, 1]], 'cvdash');
  q.dot(1, 8); q.dot(2, 4); q.dot(1, 2); q.dot(2, 1);
  q.text(1.1, 8.3, '8.0', 'tval'); q.text(2.1, 4.3, '4.0', 'tval'); q.text(0.45, 2.3, '2.0', 'tval'); q.text(2.1, 1.3, '1.0', 'tval');
  rows(new Sch(p.svg), 50, 258, ['I = 10 A，R_1 = 1 cm，R_2 = 2 cm，μ_r = 4：H 连续，B 在介质两表面各跳变一次'], 'ts');
})();

/* ================= homework 1 ================= */
(function(){ /* 1-1 */
  var s = new Sch('h1_1');
  circLine(s, 110, 120, 70, 'w'); s.arc(110, 120, 70, 230, 270, 'red'); s.text(74, 206, 'I', 'tred');
  s.pt(110, 120); s.text(102, 138, 'O_1', 't', 'end'); s.line(110, 120, 160, 70, 'dim'); s.text(136, 86, 'a_1', 'ts', 'end');
  mk('rect', {x:290, y:50, width:140, height:140, class:'w', style:'fill:none'}, s.g);
  s.line(430, 50, 430, 190, 'arr-red');
  s.arrow(444, 140, 444, 100, '', 'red'); s.text(452, 124, 'I', 'tred');
  s.pt(360, 120); s.text(352, 138, 'O_2', 't', 'end');
  s.line(360, 120, 430, 50, 'cvdash'); s.line(360, 120, 430, 190, 'cvdash'); s.line(360, 120, 430, 120, 'dim');
  s.angle(360, 120, 24, 0, 45, '45°'); s.angle(360, 120, 24, -45, 0, '');
  s.text(398, 138, 'a_2/2', 'ts', 'middle');
  rows(s, 480, 50, ['I = 1 A', 'a_2 = 10 cm', 'a_1 = (√2π/8)a_2', '= 5.55 cm', 'B_{O1} = B_{O2}', '= 1.13×10^{−5} T'], ['t', 't', 't', 'tval', 't', 'tval'], 'start', 26);
})();
(function(){ /* 1-2 */
  var s = new Sch('h1_2');
  rect(s, 60, 40, 120, 140, 'cond');
  mk('rect', {x:96, y:40, width:8, height:140, class:'zone'}, s.g);
  [80, 140, 165].forEach(function(x){ s.arrow(x, 150, x, 110, '', 'red'); }); s.text(70, 106, 'I', 'tred', 'end');
  s.bmark(240, 110, 'in', 8); s.text(252, 106, 'P', 't');
  s.dim(60, 200, 180, 200, 'a', 0, -6); s.dim(180, 200, 240, 200, 'b', 0, -6);
  s.dim(100, 24, 240, 24, 'r', 0, -6); s.text(92, 62, 'dr', 'ts', 'end');
  rows(s, 300, 40, ['I = 3 A，a = 2 cm，b = 1 cm', 'dI = (I/a)dr，dB = μ_0dI/(2πr)', 'B = (μ_0I/2πa) ln[(a+b)/b]', '= 3.0×10^{−5}×ln3', '= 3.3×10^{−5} T（向里）'], ['t', 't', 't', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 1-3 */
  var s = new Sch('h1_3'), C = [180, 120];
  mk('path', {d:'M 180 30 A 90 90 0 1 0 258 165', class:'ring'}, s.g);
  mk('path', {d:'M 180 30 A 90 90 0 0 1 258 165', class:'ring', style:'stroke:var(--red);opacity:.75'}, s.g);
  s.line(180, 4, 180, 30); s.line(258, 165, 300, 190);
  s.arrow(168, 6, 168, 26, '', 'red'); s.text(160, 18, 'I', 'tred', 'end');
  s.text(186, 18, 'a', 't'); s.text(304, 198, 'd', 't');
  s.arc(C[0], C[1], 104, 80, 60, 'red'); s.text(260, 40, 'I_1 = 2I/3', 'tred');
  s.arc(C[0], C[1], 104, 200, 220, 'red'); s.text(60, 220, 'I_2 = I/3', 'tred', 'end');
  var q = P(C[0], C[1], 90, 30); ell(s, q[0], q[1], 9, 20, 'lp', -60); s.text(q[0] + 18, q[1] + 14, 'L', 't');
  s.line(C[0], C[1], 180, 34, 'dim'); s.line(C[0], C[1], 255, 163, 'dim'); s.angle(C[0], C[1], 30, -30, 90, '120°');
  rows(s, 360, 50, ['I = 3 A', 'R_1 : R_2 = 120° : 240° = 1 : 2', 'I_1 = 2 A，I_2 = 1 A', '∮B·dl = μ_0I_1', '= 2.5×10^{−6} T·m'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 1-4 */
  var s = new Sch('h1_4');
  s.circ(120, 120, 60, 'cond'); s.circ(120, 120, 30, 'body');
  s.line(120, 120, 150, 120, 'dim'); s.text(136, 114, 'a', 'ts', 'middle');
  s.line(120, 120, 162, 162, 'dim'); s.text(166, 176, 'b', 'ts');
  s.text(120, 204, 'a = 1 cm，b = 2 cm，I = 10 A', 'ts', 'middle');
  var p = new Plot('h1_4', {x:300, y:24, w:300, h:170}, [0, 4], [0, 1.15]);
  p.axes({xt:[0, 1, 2, 3, 4], yt:[0, 0.5, 1], xl:'r/cm', yl:'B/10^{−4} T'});
  p.fn(function(r){ return r < 1 ? 0 : (r < 2 ? 0.6667 * (r - 1 / r) : 2 / r); }, 'cv', 0, 4);
  p.vline(1); p.vline(2); p.dot(2, 1); p.text(2.1, 1.06, '1.0', 'tval'); p.text(1.12, 0.86, '上凸', 'ts');
})();
(function(){ /* 1-5 */
  var s = new Sch('h1_5');
  function sq(cx, both){
    var h = 60, pts = [[cx - h, 60], [cx + h, 60], [cx + h, 180], [cx - h, 180]];
    s.poly(pts.map(function(p){ return p; }), 'w').setAttribute('style', 'fill:none');
    pts.forEach(function(p){ s.circ(p[0], p[1], 5, 'dot'); });
    s.pt(cx, 120);
    return pts;
  }
  var a = sq(150); s.line(a[0][0] - 20, a[0][1] - 20, a[2][0] + 20, a[2][1] + 20, 'cvdash');
  s.text(a[0][0] - 10, a[0][1] - 8, 'A（不动）', 't', 'end'); s.text(a[2][0] + 10, a[2][1] + 18, 'C（不动）', 't');
  ell(s, 150, 120, 85, 16, 'lp', -45);
  s.text(150, 236, '绕 AC：B_1 = 2·μ_0I/(2b)', 't', 'middle');
  var b = sq(470); circLine(s, 470, 120, 84.85, 'lp'); s.arc(470, 120, 98, 60, 100, 'ink'); s.text(470, 16, 'ω', 't', 'middle');
  s.text(470, 236, '绕垂直轴：B_2 = 4·μ_0I/(2b) = 2B_1', 't', 'middle');
  s.text(20, 262, 'q = 1 μC，ω = 100 rad/s，a = 10 cm：I = qω/2π = 1.59×10^{−5} A，B_1 = 2.8×10^{−10} T，B_2 = 5.7×10^{−10} T', 'tval');
})();
(function(){ /* 1-6 */
  var s = new Sch('h1_6');
  circLine(s, 130, 100, 80, 'w'); s.arc(130, 100, 80, 230, 260, 'red'); s.pt(130, 100); s.line(130, 100, 210, 100, 'dim'); s.text(170, 94, 'R', 'ts', 'middle');
  circLine(s, 380, 100, 40, 'w'); circLine(s, 380, 100, 44, 'w'); s.pt(380, 100); s.line(380, 100, 420, 100, 'dim'); s.text(400, 94, 'r', 'ts', 'middle');
  rows(s, 40, 204, ['N = 1，R = 10 cm，I = 1 A', 'B_1 = 6.3×10^{−6} T，m_1 = 0.0314 A·m^{2}'], ['ts', 'tval'], 'start', 20);
  rows(s, 460, 60, ['N = 2，r = R/2 = 5 cm', 'B_2 = Nμ_0I/(2r) = 4B_1', '= 2.5×10^{−5} T', 'm_2 = NIπr^{2} = m_1/2', '= 0.0157 A·m^{2}'], ['t', 't', 'tval', 't', 'tval'], 'start', 26);
})();
(function(){ /* 1-7 */
  var s = new Sch('h1_7');
  s.path('M 80 90 A 100 100 0 0 0 280 90', 'film');
  ell(s, 180, 90, 100, 24, 'film');
  [130, 180, 230].forEach(function(x){ s.fline(x, 196, x, 26); });
  s.text(238, 30, 'B_z = c', 'tblue'); s.line(180, 90, 280, 90, 'dim'); s.text(256, 84, 'R', 'ts');
  s.text(60, 150, '半球面', 'ts', 'end'); s.text(296, 100, '圆面（补上）', 'ts');
  rows(s, 400, 50, ['B = ai + bj + ck', '半球面 + 圆面 = 闭合面', 'Φ_{半球} = −Φ_{圆面}', '|Φ| = cπR^{2}', 'c = 0.5 T，R = 0.1 m：1.57×10^{−2} Wb'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 1-8 */
  var s = new Sch('h1_8');
  s.wireI(60, 210, 60, 20, 'I', 14, 0.8);
  mk('rect', {x:110, y:60, width:50, height:100, class:'w', style:'fill:none'}, s.g);
  mk('rect', {x:160, y:60, width:100, height:100, class:'w', style:'fill:none'}, s.g);
  s.text(135, 115, 'S_1', 't', 'middle'); s.text(210, 115, 'S_2', 't', 'middle');
  s.dim(60, 185, 110, 185, 'a', 0, 16); s.dim(110, 185, 160, 185, 'a', 0, 16); s.dim(160, 185, 260, 185, '2a', 0, 16);
  s.text(110, 44, 'B = μ_0I/(2πr)，向里', 'tblue');
  rows(s, 300, 50, ['Φ_1 = (μ_0Il/2π) ln(2a/a)', 'Φ_2 = (μ_0Il/2π) ln(4a/2a)', 'Φ_1 : Φ_2 = 1 : 1', 'I = 10 A，l = 0.1 m：', '各 1.39×10^{−7} Wb'], ['t', 't', 'tval', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 1-9 */
  var s = new Sch('h1_9');
  circLine(s, 140, 110, 70, 'cvdash');
  s.circ(210, 110, 6, 'dot'); s.vec(210, 104, 210, 56, 'violet', 'v', 218, 62);
  s.arc(140, 110, 70, 200, 250, 'red'); s.text(84, 182, 'I', 'tred');
  s.bmark(140, 110, 'out', 9); s.text(130, 134, 'B', 'tblue', 'end');
  s.line(150, 110, 204, 110, 'dim'); s.text(178, 126, 'R', 'ts', 'middle');
  rows(s, 280, 40, ['q = 8.0×10^{−10} C，v = 3.0×10^{5} m/s', 'R = 6.0×10^{−3} m', 'I = qv/(2πR) = 6.37×10^{−3} A', 'B = μ_0I/(2R) = 6.67×10^{−7} T', 'p_m = qvR/2 = 7.2×10^{−7} A·m^{2}'], ['t', 't', 't', 'tval', 'tval'], 'start', 30);
})();
(function(){ /* 1-10 */
  var s = new Sch('h1_10'), C = [150, 120], W = [204, 120];
  circLine(s, C[0], C[1], 90, 'w'); s.text(30, 24, 'S（截面）', 'ts');
  [36, 62].forEach(function(r){ fcircle(s, W[0], W[1], r, 1); });
  s.circ(W[0], W[1], 18, 'cond'); s.imark(W[0], W[1], 'out', 7);
  s.pt(C[0], C[1]); s.line(C[0], C[1], W[0] - 18, W[1], 'dim'); s.text(160, 112, '3a', 'ts', 'middle');
  s.text(150, 230, '俯视：R = 5a，导线偏心 3a', 'ts', 'middle');
  rect(s, 340, 60, 120, 120, 'glass'); ell(s, 400, 60, 60, 12, 'glass'); ell(s, 400, 180, 60, 12, 'film');
  s.line(410, 30, 410, 210, 'w2'); s.arrow(424, 140, 424, 100, '', 'red'); s.text(432, 124, 'I', 'tred');
  s.fline(352, 182, 392, 182); s.text(330, 200, 'B ∥ 底面', 'tblue', 'end');
  rows(s, 480, 70, ['侧面 + 两底 = 闭合面', '底面：B ∥ 底面，Φ = 0', '∴ 侧面 Φ = 0'], ['t', 't', 'tval'], 'start', 28);
})();
(function(){ /* 1-11 */
  var s = new Sch('h1_11'), O = [260, 170], R = 100;
  s.line(40, 170, 160, 170, 'w'); s.path('M 160 170 A 100 100 0 0 1 260 70', 'w'); s.line(260, 70, 360, 170, 'w'); s.line(360, 170, 600, 170, 'w');
  s.arrow(80, 158, 120, 158, '', 'red'); s.text(60, 154, 'I', 'tred');
  s.arc(O[0], O[1], 112, 150, 120, 'red'); s.arrow(318, 112, 333, 127, '', 'red'); s.arrow(440, 158, 480, 158, '', 'red');
  [['1', 100, 190], ['2', 214, 132], ['3', 330, 100], ['4', 480, 190]].forEach(function(k){ s.text(k[1], k[2], k[0], 'tb', 'middle'); });
  s.bmark(O[0], O[1], 'in', 8); s.text(O[0] - 4, O[1] + 24, 'O', 't', 'end');
  s.line(O[0], O[1], 310, 120, 'cvdash'); s.text(296, 154, 'R/√2', 'ts');
  s.line(O[0], O[1], 260, 80, 'dim'); s.text(252, 124, 'R', 'ts', 'end');
  rows(s, 20, 222, ['I = 2 A，R = 0.1 m：B_2 = μ_0I/(8R) = 3.14×10^{−6} T，B_3 = μ_0I/(2πR) = 4.0×10^{−6} T，B_1 = B_4 = 0', 'B = 7.1×10^{−6} T（垂直纸面向里）'], ['ts', 'tval'], 'start', 22);
})();
(function(){ /* 1-12 */
  var s = new Sch('h1_12'), X = 200;
  s.line(X, 30, X, 200, 'cvdash');
  [[X - 120, X - 100], [X + 100, X + 120]].forEach(function(r){ mk('rect', {x:r[0], y:90, width:20, height:40, class:'film'}, s.g); });
  [X - 120, X - 100, X + 100, X + 120].forEach(function(x, i){ s.imark(x, 82, i % 3 === 0 ? 'in' : 'out', 5); s.imark(x, 138, i % 3 === 0 ? 'out' : 'in', 5); });
  mk('rect', {x:X + 109, y:90, width:3, height:40, class:'zone'}, s.g);
  s.dim(X, 165, X + 100, 165, 'R_1', 0, -6); s.dim(X, 190, X + 120, 190, 'R_2', 0, 16);
  s.dim(X + 136, 90, X + 136, 130, 'b', 6, 5, 'start');
  s.text(X - 110, 60, 'N 匝密绕', 'ts', 'middle');
  rows(s, 380, 40, ['N = 1000，I = 1 A，μ = 500μ_0', 'R_1 = 10 cm，R_2 = 12 cm，b = 2 cm', 'B = μNI/(2πr)：r = 11 cm 处 0.91 T', 'Φ = (μNIb/2π) ln(R_2/R_1)', '= 3.6×10^{−4} Wb', '环外 B = 0'], ['t', 't', 'tval', 't', 'tval', 'tval'], 'start', 28);
})();
(function(){ /* 1-13 */
  var s = new Sch('h1_13');
  ell(s, 170, 160, 110, 34, 'w2');
  s.line(170, 160, 170, 20, 'w'); s.arrow(170, 30, 170, 14, '', 'ink'); s.text(180, 22, 'y', 't');
  s.vec(170, 76, 170, 40, 'blue', 'B', 180, 50); s.pt(170, 76); s.text(160, 84, 'P', 't', 'end');
  s.line(170, 160, 280, 160, 'dim'); s.text(230, 154, 'R', 'ts', 'middle'); s.pt(170, 160); s.text(160, 176, 'O', 't', 'end');
  s.dim(150, 156, 150, 80, 'y', -6, 0, 'end');
  mk('path', {d:'M 220 191 A 110 34 0 0 0 260 180', class:'arr-ink', 'marker-end':s.mk.ink}, s.g); s.text(270, 196, 'ω', 't');
  rows(s, 330, 40, ['λ = 1×10^{−6} C/m，R = 0.1 m', 'ω = 100 rad/s：I = Rλω = 1×10^{−5} A', 'y = 0.1 m', 'B = μ_0R^{3}λω/[2(R^{2}+y^{2})^{3/2}]', '= 2.2×10^{−11} T（+y）'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 1-14 */
  var s = new Sch('h1_14'), C = [120, 125];
  s.circ(C[0], C[1], 100, 'cond'); s.circ(C[0], C[1], 75, 'body'); s.circ(C[0], C[1], 25, 'cond');
  s.imark(C[0], C[1], 'out', 7);
  [45, 135, 225, 315].forEach(function(a){ var q = P(C[0], C[1], 87.5, a); s.imark(q[0], q[1], 'in', 5.5); });
  s.line(C[0], C[1], C[0] + 25, C[1], 'dim'); s.text(C[0] + 14, C[1] + 16, 'a', 'ts', 'middle');
  s.line(C[0], C[1], C[0], C[1] - 75, 'dim'); s.text(C[0] + 6, C[1] - 50, 'b', 'ts');
  s.line(C[0], C[1], C[0] - 100, C[1], 'dim'); s.text(C[0] - 70, C[1] - 6, 'c', 'ts');
  s.text(10, 246, 'a = 1 cm，b = 3 cm，c = 4 cm，I = 10 A', 'ts');
  var p = new Plot('h1_14', {x:300, y:24, w:300, h:180}, [0, 5], [0, 2.2]);
  p.axes({xt:[0, 1, 2, 3, 4, 5], yt:[0, 1, 2], xl:'r/cm', yl:'B/10^{−4} T'});
  p.fn(function(r){ return r < 1 ? 2 * r : (r < 3 ? 2 / r : (r < 4 ? 2 / r * (16 - r * r) / 7 : 0)); }, 'cv', 0, 5);
  p.vline(1); p.vline(3); p.vline(4); p.dot(1, 2); p.dot(3, 0.667);
  p.text(1.1, 2.08, '2.0', 'tval'); p.text(3.1, 0.8, '0.67', 'tval'); p.text(4.15, 0.2, '0', 'tval');
})();
(function(){ /* 1-15 */
  var s = new Sch('h1_15'), O = [60, 110];
  s.line(O[0], O[1], 210, 110, 'cvdash'); s.line(210, 110, 360, 110, 'w2');
  s.pt(O[0], O[1]); s.text(O[0] - 8, O[1] + 5, 'O', 't', 'end'); s.text(206, 130, 'A', 't', 'middle'); s.text(364, 130, 'B', 't', 'middle');
  mk('rect', {x:296, y:104, width:8, height:12, class:'zone'}, s.g); s.text(300, 98, 'dr', 'ts', 'middle');
  s.arc(O[0], O[1], 34, 40, -40, 'ink'); s.text(O[0] + 30, O[1] - 30, 'ω', 't');
  s.bmark(O[0], O[1] + 30, 'in', 7); s.text(O[0] + 12, O[1] + 35, 'B_0', 'tblue');
  s.dim(O[0], 64, 210, 64, 'a', 0, -6); s.dim(210, 64, 360, 64, 'b', 0, -6);
  rows(s, 400, 50, ['λ = 1×10^{−6} C/m，ω = 100 rad/s', 'a = b', 'dI = ωλdr/(2π)', 'dB = μ_0dI/(2r)', 'B_0 = (μ_0ωλ/4π) ln2', '= 6.9×10^{−12} T'], ['t', 't', 't', 't', 't', 'tval'], 'start', 26);
})();

/* ================= homework 2 ================= */
(function(){ /* 2-1 */
  var s = new Sch('h2_1'), xs = [140, 250, 360];
  xs.forEach(function(x, i){ s.wireI(x, 210, x, 30, '', 12, 0.85); s.text(x, 20, ['Ⅰ 1 A', 'Ⅱ 2 A', 'Ⅲ 3 A'][i], 'tb', 'middle'); });
  s.vec(140, 120, 140 + 49, 120, 'amber', 'F_1', 196, 125);
  s.vec(250, 150, 250 + 56, 150, 'amber', 'F_2', 312, 155);
  s.vec(360, 180, 360 - 100, 180, 'amber', 'F_3', 300, 172, 'middle');
  s.dim(140, 222, 250, 222, 'a', 0, -6); s.dim(250, 222, 360, 222, 'a', 0, -6);
  rows(s, 410, 50, ['a = 0.1 m', 'F_1 = 7.0×10^{−6} N/m（向右）', 'F_2 = 8.0×10^{−6} N/m（向右）', 'F_3 = 1.5×10^{−5} N/m（向左）', 'F_1 / F_2 = 7/8'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 2-2 */
  var s = new Sch('h2_2');
  circLine(s, 150, 115, 100, 'w'); s.arc(150, 115, 100, 200, 230, 'red'); s.text(50, 196, 'I_1', 'tred', 'end');
  circLine(s, 150, 115, 28, 'w'); s.arc(150, 115, 28, 200, 260, 'red'); s.text(108, 146, 'I_2', 'tred', 'end');
  s.bmark(150, 115, 'out', 8); s.text(150, 170, 'B_1、p_{m2} 都向外', 'tblue', 'middle');
  rows(s, 300, 50, ['I_1 = 2 A，R = 0.5 m：B_1 = 2.5×10^{−6} T', 'I_2 = 1 A，r = 2 cm：p_{m2} = 1.26×10^{−3} A·m^{2}', '两者都垂直纸面向外，θ = 0', 'M = p_{m2}B_1 sin0° = 0'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 2-3 */
  var s = new Sch('h2_3'), O = [200, 150];
  s.vec(O[0], O[1], O[0], 20, 'ink', 'y', O[0] + 8, 26); s.vec(O[0], O[1], 440, O[1], 'ink', 'x', 446, O[1] + 5); s.vec(O[0], O[1], 120, 230, 'ink', 'z', 112, 236, 'end');
  s.text(210, 168, 'O', 't');
  s.arrow(186, 110, 186, 60, '', 'red'); s.text(178, 90, 'I_1', 'tred', 'end');
  s.line(290, 210, 380, 120, 'w2'); s.arrow(342, 146, 362, 126, '', 'red'); s.text(392, 176, 'I_2（沿 −z）', 'tred');
  s.vec(370, 130, 370, 80, 'amber', 'dF', 378, 90); s.vec(300, 200, 300, 248, 'amber', 'dF', 308, 244);
  s.text(386, 72, 'z < 0 段向上', 'ts'); s.text(316, 226, 'z > 0 段向下', 'ts');
  rows(s, 470, 70, ['dF = I_2dl × B_1', '一对等大反向、不共线', '→ 绕 x 轴转动', '转到与 I_1 平行同向'], ['t', 't', 'tval', 'ts'], 'start', 28);
})();
(function(){ /* 2-4 */
  var s = new Sch('h2_4'), C = [160, 112];
  s.bfield(20, 20, 290, 190, 'in', {step:38, skip:function(x, y){ var d = Math.hypot(x - C[0], y - C[1]); return Math.abs(d - 65) < 13 || avoid([[160, 22, 230, 40], [120, 84, 200, 104], [178, 112, 214, 132]])(x, y); }});
  circLine(s, C[0], C[1], 65, 'cv');
  s.circ(C[0], C[1] - 65, 6, 'elec'); s.text(C[0] - 10, C[1] - 74, '−e', 't', 'end');
  s.vec(C[0] + 6, C[1] - 65, C[0] + 56, C[1] - 65, 'violet', 'v', C[0] + 62, C[1] - 60);
  s.vec(C[0], C[1] - 59, C[0], C[1] - 26, 'amber', 'F', C[0] + 8, C[1] - 30);
  s.line(C[0], C[1], C[0] + 65, C[1], 'dim'); s.text(C[0] + 34, C[1] + 16, 'R', 'ts', 'middle');
  rows(s, 340, 40, ['v = 1.0×10^{6} m/s，B = 1.0 mT', 'R = mv/(eB) = 5.7 mm', 'Φ = πR^{2}B = πm^{2}v^{2}/(e^{2}B)', '= 1.0×10^{−7} Wb', '∝ v^{2}/B'], ['t', 't', 't', 'tval', 'tval'], 'start', 28);
})();
(function(){ /* 2-5 */
  var s = new Sch('h2_5');
  s.line(40, 115, 560, 115, 'cvdash');
  ell(s, 150, 115, 24, 70, 'w2'); mk('path', {d:'M 132 70 A 24 70 0 0 1 150 45', class:'arr-red', 'marker-end':s.mk.red}, s.g); s.text(124, 52, 'I', 'tred', 'end'); s.text(150, 206, 'A', 'tb', 'middle');
  s.vec(240, 115, 320, 115, 'blue', 'B_A', 280, 104, 'middle');
  circLine(s, 430, 115, 70, 'w'); s.arc(430, 115, 70, 120, 80, 'red'); s.text(440, 34, 'I', 'tred'); s.text(430, 206, 'B', 'tb', 'middle');
  s.omark(430, 115, 'in', 9); s.text(446, 140, 'p_m', 't');
  rows(s, 20, 232, ['M = p_m × B_A ≠ 0：B 环转向 p_m ∥ B_A；电流转为同向后相吸、靠拢。R = 5 cm，I = 1 A：p_m = 7.9×10^{−3} A·m^{2}'], 'ts');
})();
(function(){ /* 2-6 */
  var s = new Sch('h2_6'), C = [130, 110];
  s.circ(C[0], C[1], 86, 'film'); s.circ(C[0], C[1], 56, 'body');
  for (var k = 0; k < 16; k++){ var a = k * 22.5, pi = P(C[0], C[1], 56, a), po = P(C[0], C[1], 86, a); s.line(pi[0], pi[1], po[0], po[1], 'w'); }
  circLine(s, C[0], C[1], 71, 'fl-d'); s.arc(C[0], C[1], 71, 82, 98, 'blue'); s.text(C[0], C[1] + 6, 'H，B', 'tblue', 'middle');
  rows(s, 260, 40, ['n = 10 匝/cm = 1000 匝/m，I = 2.0 A', 'H = nI = 2000 A/m', 'B = 1.0 T', 'μ_r = B/(μ_0H) = 398', '无铁芯时 μ_0H = 2.5×10^{−3} T'], ['t', 't', 't', 'tval', 'ts'], 'start', 28);
})();
(function(){ /* 2-8 */
  var s = new Sch('h2_8'), C = [150, 110];
  [30, 70, 150, 190].forEach(function(y){ s.fline(20, y, 300, y); }); s.text(306, 34, 'B', 'tblue');
  circLine(s, C[0], C[1], 66, 'ring');
  s.arc(C[0], C[1], 66, 200, 250, 'red'); s.arc(C[0], C[1], 82, 110, 150, 'ink'); s.text(C[0] - 78, C[1] - 56, 'ω', 't');
  s.omark(C[0], C[1], 'out', 8); s.text(C[0] + 14, C[1] + 5, 'p_m', 't');
  s.vec(330, 150, 330, 90, 'amber', 'M', 338, 98);
  rows(s, 370, 40, ['I = Rλω，p_m = πR^{3}λω（向外）', 'M = p_mB，纸面内向上', 'R = 0.1 m，λ = 10^{−6} C/m', 'ω = 100 rad/s，B = 0.5 T', 'M = 1.6×10^{−7} N·m'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 2-9 */
  var s = new Sch('h2_9'), O = [200, 200];
  [[90, 60], [310, 60], [80, 150], [320, 150], [150, 220], [250, 220]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.vec(O[0], O[1], 420, O[1], 'ink', 'x', 426, O[1] + 5); s.vec(O[0], O[1], O[0], 16, 'ink', 'y', O[0] + 8, 22);
  s.path('M 108 108 A 130 130 0 0 1 292 108', 'w2'); s.arc(O[0], O[1], 130, 125, 110, 'red'); s.text(110, 80, 'I', 'tred', 'end');
  s.line(108, 108, 292, 108, 'cvdash'); s.text(100, 112, 'a', 't', 'end'); s.text(300, 112, 'b', 't');
  s.line(O[0], O[1], 108, 108, 'dim'); s.line(O[0], O[1], 292, 108, 'dim');
  s.angle(O[0], O[1], 30, 90, 135, '45°'); s.angle(O[0], O[1], 30, 45, 90, '45°');
  s.text(O[0] - 8, O[1] + 18, 'O', 't', 'end');
  s.vec(O[0] + 30, 108, O[0] + 30, 60, 'amber', 'F', O[0] + 38, 66);
  rows(s, 440, 50, ['R = 0.1 m，I = 2 A', 'B = 0.5 T（向里）', '弦 ab = √2R', 'F = √2RIB = 0.14 N', '沿 +y'], ['t', 't', 't', 'tval', 'tval'], 'start', 28);
})();
(function(){ /* 2-10 */
  var s = new Sch('h2_10'), O = [170, 150];
  s.vec(O[0] - 120, O[1], O[0] + 130, O[1], 'ink', 'x', O[0] + 136, O[1] + 5); s.vec(O[0], O[1] + 70, O[0], 20, 'ink', 'y', O[0] + 8, 26);
  s.vec(O[0], O[1], O[0] + 50, O[1] - 100, 'violet', 'v', O[0] + 56, O[1] - 96);
  s.vec(O[0], O[1], O[0] + 80, O[1] + 40, 'blue', 'B', O[0] + 86, O[1] + 46);
  s.omark(O[0] - 30, O[1] - 30, 'out', 10, 'arr-amber'); s.text(O[0] - 46, O[1] - 26, 'F', 'tamber', 'end');
  rows(s, 340, 50, ['v = (0.5i + 1.0j)×10^{6} m/s', 'B = 0.40i − 0.20j T', 'v × B = −5.0×10^{5} k', 'F = −e v×B = 8.0×10^{−14} k N', '（垂直纸面向外）'], ['t', 't', 't', 'tval', 'ts'], 'start', 28);
})();
(function(){ /* 2-11 */
  var s = new Sch('h2_11');
  for (var x = 30; x <= 290; x += 20){ s.imark(x, 60, 'out', 5); s.imark(x, 180, 'in', 5); }
  s.line(20, 120, 300, 120, 'cvdash'); s.vec(250, 120, 296, 120, 'blue', 'B', 274, 140, 'middle');
  s.circ(140, 120, 5, 'dot'); s.vec(145, 117, 200, 85, 'violet', 'v', 206, 84); s.angle(140, 120, 30, 0, 30, 'α');
  s.dim(312, 60, 312, 120, 'R', 6, 5, 'start');
  s.circ(470, 120, 90, 'glass'); circLine(s, 515, 120, 45, 'cv'); s.pt(470, 120);
  s.text(470, 186, '2R′ ≤ R', 'tval', 'middle'); s.text(515, 112, 'R′', 'ts', 'middle');
  s.text(470, 22, '沿轴线看：投影圆过轴线', 'ts', 'middle');
  rows(s, 20, 222, ['质子，n = 1000 匝/m，I = 10 A：B = 0.0126 T；R = 5 cm，α = 30°', 'v ≤ μ_0nIqR/(2m sinα) = 6.0×10^{4} m/s'], ['ts', 'tval'], 'start', 22);
})();
(function(){ /* 2-12 */
  var p = new Plot('h2_12', {x:60, y:24, w:300, h:180}, [0, 1], [0, 1]);
  p.axes({xt:[], yt:[], xl:'H', yl:'B', grid:false});
  p.fn(function(x){ return 0.3 * x; }, 'cvdash');
  p.fn(function(x){ return 0.92 * (1 - Math.exp(-5 * x)); }, 'cv3');
  p.fn(function(x){ return 0.42 * x; }, 'cv2');
  p.fn(function(x){ return 0.2 * x; }, 'cv4');
  p.text(1.02, 0.9, 'a', 'tred'); p.text(1.02, 0.44, 'b', 'tblue'); p.text(1.02, 0.18, 'c', 'tamber'); p.text(1.02, 0.31, 'μ_0H', 'ts');
  rows(new Sch(p.svg), 400, 50, ['a：铁磁质（μ_r ≫ 1，非线性）', 'b：顺磁质（μ_r 略大于 1）', 'c：抗磁质（μ_r 略小于 1）', '虚线：真空 B = μ_0H', '（b、c 与虚线的差别已夸大）'], ['tred', 'tblue', 'tamber', 'ts', 'ts'], 'start', 28);
})();
(function(){ /* 2-13 */
  var s = new Sch('h2_13');
  s.wireI(60, 220, 60, 20, 'I_1', 14, 0.85);
  s.poly([[130, 85], [200, 85], [200, 155], [130, 155]], 'w').setAttribute('style', 'fill:none');
  mk('polyline', {points:'200,85 270,85 270,155 200,155 200,85', class:'lp'}, s.g);
  s.arrow(118, 100, 118, 140, '', 'red'); s.arrow(188, 140, 188, 100, '', 'red'); s.text(110, 124, 'I_2', 'tred', 'end');
  s.dim(60, 185, 165, 185, '3a/2', 0, 16); s.dim(60, 60, 235, 60, '5a/2', 0, -6);
  s.text(250, 180, '移动后', 'ts', 'middle');
  rows(s, 320, 40, ['I_1 = I_2 = 10 A，a = 0.1 m', 'Φ_1 = −(μ_0I_1a/2π) ln2', 'Φ_2 = −(μ_0I_1a/2π) ln(3/2)', 'A = I_2(Φ_2 − Φ_1)', '= (μ_0I_1I_2a/2π) ln(4/3)', '= 5.8×10^{−7} J'], ['t', 't', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 2-14 */
  var s = new Sch('h2_14'), O = [60, 220], E = [120, 220], C2 = [265, 220], R = 145, F = [162.5, 117.5];
  s.line(O[0], O[1], 610, O[1], 'w'); s.line(O[0], O[1], 262, 18, 'w');
  [[600, 140], [560, 200], [470, 200], [350, 190], [210, 200]].forEach(function(p){ s.bmark(p[0], p[1], 'in', 6); });
  s.path('M 120 220 A 145 145 0 0 1 410 220', 'cv');
  s.vec(E[0], E[1], E[0], E[1] - 44, 'violet', 'v', E[0] - 8, E[1] - 30, 'end');
  s.line(C2[0], C2[1], F[0], F[1], 'cvdash'); s.text(222, 176, 'R', 'ts');
  s.pt(C2[0], C2[1]); s.text(C2[0], C2[1] + 20, 'O′', 't', 'middle');
  s.pt(O[0], O[1]); s.text(O[0] - 6, O[1] + 18, 'O', 't', 'end'); s.angle(O[0], O[1], 36, 0, 45, '45°');
  s.dim(O[0], 238, E[0], 238, 'l', 0, 16);
  rows(s, 420, 34, ['临界：轨迹圆与斜边相切', '(l + R) sin45° = R → R = (√2+1)l', 'l = 1 cm，B = 1 mT：R = 2.41 cm', 'v_{max} = eBR/m = 4.2×10^{6} m/s'], ['t', 't', 't', 'tval'], 'start', 26);
})();
(function(){ /* 2-15 */
  var s = new Sch('h2_15'), C = [170, 120];
  ell(s, C[0], C[1], 110, 36, 'cvdash');
  s.circ(C[0], C[1], 5, 'dot'); s.circ(C[0], C[1] + 36, 6, 'elec'); s.text(C[0] + 12, C[1] + 58, '−e', 't');
  s.vec(C[0] + 6, C[1] + 36, C[0] + 56, C[1] + 36, 'violet', 'v', C[0] + 62, C[1] + 41);
  s.vec(C[0], C[1] - 4, C[0], C[1] - 90, 'ink', 'L', C[0] + 8, C[1] - 80);
  s.vec(C[0] - 14, C[1] + 4, C[0] - 14, C[1] + 90, 'ink', 'p_m', C[0] - 22, C[1] + 92, 'end');
  rows(s, 330, 50, ['p_m = evR/2，L = mvR', 'p_m/L = e/(2m) = 8.8×10^{10} C/kg', '等效电流与 v 反向 → p_m 与 L 反向', '玻尔轨道：p_m = 9.27×10^{−24} A·m^{2}'], ['t', 'tval', 't', 'ts'], 'start', 30);
})();
(function(){ /* 2-16 */
  var s = new Sch('h2_16'), C = [200, 130], R = 100, th = 50, e = P(C[0], C[1], R, 90 - th), dirs = [sin(th * D), -cos(th * D)];
  s.wireI(200, 250, 200, 10, 'I_1', 14, 0.6);
  s.path('M 200 30 A 100 100 0 0 1 200 230', 'w2'); s.line(206, 30, 206, 230, 'w');
  s.arc(C[0], C[1], R, 20, -20, 'red'); s.text(312, 130, 'I_2', 'tred');
  s.text(188, 30, 'A', 't', 'end'); s.text(306, 154, 'C', 't'); s.text(188, 240, 'D', 't', 'end');
  s.line(C[0], C[1], e[0], e[1], 'cvdash'); s.angle(C[0], C[1], 28, 90 - th, 90, 'θ');
  s.line(C[0], e[1], e[0], e[1], 'dim'); s.text(232, e[1] + 16, 'r', 'ts', 'middle');
  var f = [e[0] + dirs[0] * 48, e[1] + dirs[1] * 48];
  s.vec(e[0], e[1], f[0], f[1], 'amber', 'dF', f[0] + 6, f[1]);
  s.vec(216, 252, 276, 252, 'amber', 'F', 282, 257);
  rows(s, 360, 50, ['I_1 = I_2 = 10 A，r = R sinθ', 'dF = μ_0I_1I_2dθ/(2π sinθ)', 'F_y = 0（上下抵消）', 'F_x = μ_0I_1I_2/2', '= 6.3×10^{−5} N（向右）'], ['t', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 2-17 */
  var s = new Sch('h2_17'), O = [200, 190];
  [60, 120].forEach(function(x){ s.fline(x, 230, x, 30); }); s.text(128, 34, 'B（+y）', 'tblue');
  s.omark(O[0], O[1], 'out', 6); s.text(188, 194, 'OO′ 轴', 'ts', 'end');
  var e = P(O[0], O[1], 120, 60); s.line(O[0], O[1], e[0], e[1], 'w2');
  var m = P((O[0] + e[0]) / 2, (O[1] + e[1]) / 2, 50, 150); s.vec((O[0] + e[0]) / 2, (O[1] + e[1]) / 2, m[0], m[1], 'ink', 'e_n', m[0] - 6, m[1] - 2, 'end');
  s.line(O[0], O[1], O[0], 70, 'cvdash'); s.angle(O[0], O[1], 40, 60, 90, '30°');
  s.line(O[0], O[1], 320, 190, 'lp'); s.text(326, 195, 'x', 't'); s.text(316, 212, '终态：线圈平面 ⊥ B', 'ts', 'end');
  rows(s, 380, 40, ['S = ab = 5×10^{−3} m^{2}', 'p_m = IS = 0.01 A·m^{2}', 'B 与法线夹角 60°', 'M = p_mB sin60° = 4.33×10^{−3} N·m', 'J = M/β = 2.16×10^{−3} kg·m^{2}', 'A = IBS(1 − cos60°) = 2.5×10^{−3} J'], ['t', 't', 't', 't', 'tval', 'tval'], 'start', 28);
})();

initPage(11);
})();

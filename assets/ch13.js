/* 第 13 章 机械振动：全部配图与演示 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin;
function P(x, y, r, a){ return [x + r * cos(a * D), y - r * sin(a * D)]; }
function circ(s, cx, cy, r, cls){ return mk('circle', {cx:cx, cy:cy, r:r, class:cls || 'w'}, s.g); }
function rect(s, x, y, w, h, cls){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body'}, s.g); }
/* phasor frame: horizontal x axis through the centre, dashed reference circle */
function frame(s, cx, cy, R, lab, oPos){
  circ(s, cx, cy, R, 'cvdash');
  s.line(cx - R - 18, cy, cx + R + 20, cy, 'axis'); s.arrow(cx + R + 14, cy, cx + R + 26, cy, '', 'ink'); s.text(cx + R + 30, cy + 5, lab || 'x', 't');
  s.pt(cx, cy); if (oPos === 'br') s.text(cx + 6, cy + 16, 'O', 'ts'); else if (oPos === 'tl') s.text(cx - 6, cy - 8, 'O', 'ts', 'end'); else s.text(cx - 6, cy + 16, 'O', 'ts', 'end');
}
/* phasor at angle a (degrees) with projection; o.thin draws the end state */
function vecAt(s, cx, cy, R, a, o){
  o = o || {}; var p = P(cx, cy, R, a), c = o.c || 'acc';
  mk('line', {x1:cx, y1:cy, x2:p[0], y2:p[1], class:'arr-' + c, 'marker-end':s.mk[c], style:o.thin ? 'stroke-width:1.4;stroke-dasharray:5 3' : 'stroke-width:2.6'}, s.g);
  if (o.proj !== false){ s.line(p[0], p[1], p[0], cy, 'cvdash'); mk('circle', {cx:p[0], cy:cy, r:3.5, class:'dot'}, s.g); }
  if (o.lab) s.text(p[0] + (o.lx || 8), p[1] + (o.ly || 0), o.lab, o.lc || 'tval', o.an);
  return p;
}
function spring(s, x1, y1, x2, y2, n){
  n = n || 8; var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, pts = [[x1, y1], [x1 + ux * 8, y1 + uy * 8]];
  for (var i = 0; i < n; i++){ var t = 8 + (L - 16) * (i + 0.5) / n, k = i % 2 ? -7 : 7; pts.push([x1 + ux * t + nx * k, y1 + uy * t + ny * k]); }
  pts.push([x2 - ux * 8, y2 - uy * 8]); pts.push([x2, y2]);
  mk('polyline', {points:pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), class:'w'}, s.g);
}
var PH = ['0', '\\pi/6', '\\pi/3', '\\pi/2', '2\\pi/3', '5\\pi/6', '\\pi', '7\\pi/6', '4\\pi/3', '3\\pi/2', '5\\pi/3', '11\\pi/6', '2\\pi'];   /* TeX, for slider readouts */

/* ---------- spring oscillator ---------- */
(function(){
  var s = new Sch('springF');
  s.line(20, 30, 20, 120, 'w2'); s.line(20, 120, 300, 120, 'w2');
  spring(s, 20, 90, 170, 90, 10); rect(s, 170, 70, 40, 40, 'cond'); s.text(190, 95, 'm', 't', 'middle');
  s.line(130, 40, 130, 130, 'cvdash'); s.text(130, 148, 'O（平衡位置）', 'ts', 'middle');
  s.vec(130, 56, 170, 56, 'ink', 'x', 150, 48, 'middle');
  s.vec(176, 62, 140, 62, 'amber', '', 0, 0); s.text(220, 66, 'F = −kx', 'tamber');
  rows(s, 20, 176, ['k = 20 N/m，m = 0.2 kg', 'ω = √(k/m) = 10 rad/s，T = 0.628 s'], ['ts', 'tval'], 'start', 20);
})();
(function(){
  var p = new Plot('xvaF', {x:40, y:20, w:250, h:150}, [0, 0.63], [-1.25, 1.25]);
  p.axes({xt:[], yt:[-1, 0, 1], xl:'t', grid:false});
  p.fn(function(t){ return cos(10 * t); }, 'cv'); p.fn(function(t){ return -sin(10 * t); }, 'cv2'); p.fn(function(t){ return -cos(10 * t); }, 'cv3');
  p.text(0.005, 1.12, 'x/A', 'tval'); p.text(0.40, -1.12, 'v/ωA', 'tblue'); p.text(0.33, 1.12, 'a/ω^{2}A', 'tred');
  rows(new Sch(p.svg), 40, 200, ['A = 5 cm：v_m = 0.5 m/s，a_m = 5 m/s^{2}'], 'ts');
})();

/* ---------- initial conditions ---------- */
(function(){
  var s = new Sch('dvInit'), C = [150, 120], R = 80;
  frame(s, C[0], C[1], R);
  var p = vecAt(s, C[0], C[1], R, 53.13, {lab:'A = 5 cm', lx:6, ly:-4});
  s.angle(C[0], C[1], 28, 0, 53.13, 'φ');
  s.vec(p[0] - 4, C[1] + 36, p[0] - 40, C[1] + 36, 'violet', 'v_0 < 0', p[0] - 46, C[1] + 41, 'end');
  s.text(p[0], C[1] - 8, 'x_0 = 3', 'ts', 'start');
  rows(s, 300, 50, ['ω = 10 rad/s，x_0 = 3 cm，v_0 = −40 cm/s', 'A = √(x_0^{2} + v_0^{2}/ω^{2}) = √(9 + 16) = 5 cm', 'cosφ = 0.6，v_0 < 0 → sinφ > 0（上半圆）', 'φ = 0.927 rad = 53.1°'], ['t', 't', 't', 'tval'], 'start', 32);
})();

/* ---------- rotating vector with x-t curve below ---------- */
function rotDraw(svg, A, phi, tNow, show){
  var s = new Sch(svg), C = [150, 90], k = 15, R = A * k, w = PI;
  frame(s, C[0], C[1], 60);
  if (R !== 60) circ(s, C[0], C[1], R, 'cvthin');
  var a0 = phi / D, a = (phi + w * tNow) / D;
  if (show !== false && tNow > 0) vecAt(s, C[0], C[1], R, a0, {thin:true, proj:false});
  var p = vecAt(s, C[0], C[1], R, a, {lab:'', lx:6});
  s.arc(C[0], C[1], R + 14, a + 10, a + 40, 'ink'); var q = P(C[0], C[1], R + 26, a + 30); s.text(q[0], q[1] + 4, 'ω', 'ts', 'middle');
  s.angle(C[0], C[1], 22, 0, a0 % 360, a0 ? 'φ' : '');
  /* x-t curve below: t grows downward */
  var y0 = 175, ty = 70; s.line(C[0] - 70, y0, C[0] + 70, y0, 'cvthin'); s.line(C[0], y0 - 4, C[0], y0 + 2 * ty + 10, 'axis'); s.arrow(C[0], y0 + 2 * ty + 4, C[0], y0 + 2 * ty + 16, '', 'ink'); s.text(C[0] + 8, y0 + 2 * ty + 16, 't', 't');
  var d = ''; for (var i = 0; i <= 200; i++){ var t = 2 * i / 200; d += (i ? 'L' : 'M') + (C[0] + R * cos(w * t + phi)).toFixed(1) + ',' + (y0 + t * ty).toFixed(1); }
  s.path(d, 'cv');
  if (tNow > 0) s.line(p[0], C[1], p[0], y0 + tNow * ty, 'cvdash');
  mk('circle', {cx:C[0] + R * cos(w * tNow + phi), cy:y0 + tNow * ty, r:5, class:'dot'}, s.g);
  s.text(C[0] + 82, y0 + 4, 't = 0', 'ts'); s.text(C[0] + 82, y0 + ty + 4, '1 s', 'ts'); s.text(C[0] + 82, y0 + 2 * ty + 4, '2 s', 'ts');
  return s;
}
(function(){
  var s = rotDraw('rotF', 4, PI / 3, 0);
  rows(s, 300, 40, ['A = 4 cm，ω = π rad/s，φ = π/3', 'x = A cos(ωt + φ)：矢量端点在 x 轴上的投影', 't = 0：x_0 = 4cos60° = 2 cm', '矢量在上半圆 → 投影向左，v_0 < 0', '下方：投影位置随时间（t 向下）', '画出的就是振动曲线 x–t'], ['t', 't', 'tval', 't', 'ts', 'ts'], 'start', 30);
  s.svg.setAttribute('viewBox', '0 0 640 340');
})();
(function(){
  var svg = document.getElementById('demoRot'); svg.setAttribute('viewBox', '0 0 640 340');
  bindSliders(['dA', 'dPhi', 'dT'], {dA:function(v){ return v + '\\,\\mathrm{cm}'; }, dPhi:function(v){ return PH[v]; }, dT:function(v){ return v.toFixed(2) + '\\,\\mathrm s'; }}, function(v){
    svg.innerHTML = ''; svg.__mk = null;
    var phi = v.dPhi * PI / 6, s = rotDraw(svg, v.dA, phi, v.dT), ph = (phi + PI * v.dT) % (2 * PI);
    var x = v.dA * cos(PI * v.dT + phi), vel = -PI * v.dA * sin(PI * v.dT + phi);
    rows(s, 300, 50, ['ω = π rad/s（T = 2 s）', '相位 ωt + φ = ' + (ph / D).toFixed(0) + '°', 'x = ' + nf(x, 2) + ' cm', 'v = ' + nf(vel, 2) + ' cm/s'], ['ts', 't', 'tval', 'tblue'], 'start', 30);
    setTex(document.getElementById('demoRotOut'), (ph / D < 180 ? '矢量在上半圆，投影向左运动（\\(v<0\\)）' : '矢量在下半圆，投影向右运动（\\(v>0\\)）') + (Math.abs(x) < 0.05 ? '；正在通过平衡位置，速率最大' : ''));
  });
})();

/* ---------- example 13-1 vertical spring ---------- */
(function(){
  var s = new Sch('ex1F');
  s.line(40, 20, 340, 20, 'w2');
  spring(s, 80, 20, 80, 100, 8); s.text(80, 118, '原长', 'ts', 'middle');
  spring(s, 180, 20, 180, 130, 8); rect(s, 165, 130, 30, 26, 'cond'); s.text(180, 148, 'm', 't', 'middle');
  s.line(60, 100, 330, 100, 'cvdash'); s.line(150, 143, 330, 143, 'cvdash'); s.text(334, 104, '原长处', 'ts'); s.text(334, 147, 'O：平衡位置', 'ts');
  s.dim(220, 100, 220, 143, 'Δl', 6, 5, 'start');
  spring(s, 280, 20, 280, 175, 9); rect(s, 265, 175, 30, 26, 'cond');
  s.vec(250, 143, 250, 188, 'ink', 'x', 240, 172, 'end');
  s.vec(280, 168, 280, 128, 'amber', 'k(Δl+x)', 290, 122); s.vec(280, 205, 280, 236, 'amber', 'mg', 290, 232);
  rows(s, 420, 60, ['mg = kΔl', 'F = mg − k(Δl + x) = −kx', 'm = 0.5 kg，k = 50 N/m', 'Δl = 9.8 cm，ω = 10 rad/s', 'T = 0.63 s'], ['t', 'tval', 'ts', 't', 'tval'], 'start', 30);
})();

/* ---------- example 13-2 ---------- */
(function(){
  var p = new Plot('ex2F', {x:50, y:24, w:300, h:180}, [-0.1, 2.2], [-5, 5]);
  p.axes({xt:[1, 2], yt:[-4, -2, 0, 2, 4], xl:'t/`s`', yl:'x/cm'});
  p.fn(function(t){ return 4 * cos(PI * t + 2 * PI / 3); }, 'cv', 0, 2.2);
  p.dot(0, -2); p.dot(1, 2); p.text(0.78, 2.6, 'P', 't'); p.text(0.06, -0.9, 't = 0', 'ts');
  var s = new Sch(p.svg), C = [510, 120], R = 70;
  frame(s, C[0], C[1], R);
  vecAt(s, C[0], C[1], R, 120, {lab:'t = 0：120°', lx:-6, ly:-6, an:'end'});
  vecAt(s, C[0], C[1], R, 300, {thin:true, lab:'P：300°', lx:6, ly:14});
  s.arc(C[0], C[1], 30, 120, 300, 'ink'); s.text(C[0] - 34, C[1] + 44, '转过 π，用时 1 s', 'ts', 'end');
  s.text(400, 236, 'x = 4cos(πt + 2π/3) cm', 'tval');
})();

/* ---------- pendulums ---------- */
(function(){
  var s = new Sch('pendF'), O = [150, 30], L = 130, th = 14, B = [O[0] + L * sin(th * D), O[1] + L * cos(th * D)];
  s.line(90, 30, 210, 30, 'w2'); s.line(O[0], O[1], O[0], O[1] + L + 20, 'cvdash');
  s.line(O[0], O[1], B[0], B[1], 'w'); s.circ(B[0], B[1], 9, 'cond');
  s.angle(O[0], O[1], 40, -90, -90 + th, 'θ'); s.text(O[0] - 6, O[1] + 80, 'l', 't', 'end');
  s.vec(B[0], B[1] + 10, B[0], B[1] + 56, 'amber', 'mg', B[0] + 8, B[1] + 52);
  var t = [-cos(th * D), sin(th * D)];
  s.vec(B[0] - 9, B[1], B[0] - 9 + 40 * t[0], B[1] + 40 * t[1], 'amber', 'mg sinθ', B[0] - 52, B[1] + 18, 'end');
  rows(s, 10, 236, ['l = 1 m：T = 2π√(l/g) = 2.01 s'], 'tval');
})();
(function(){
  var s = new Sch('compF'), O = [150, 40], th = 18, L = 160, E = [O[0] + L * sin(th * D), O[1] + L * cos(th * D)], C = [O[0] + L / 2 * sin(th * D), O[1] + L / 2 * cos(th * D)];
  s.line(110, 40, 190, 40, 'w2'); s.line(O[0], O[1], O[0], O[1] + L + 10, 'cvdash');
  mk('line', {x1:O[0], y1:O[1], x2:E[0], y2:E[1], style:'stroke:var(--ink);stroke-width:9;stroke-linecap:round;opacity:.75'}, s.g);
  s.circ(O[0], O[1], 5, 'body'); s.text(O[0] - 10, O[1] + 20, 'O', 't', 'end');
  s.circ(C[0], C[1], 4, 'dot'); s.text(C[0] + 10, C[1] - 2, 'C（质心）', 'ts');
  s.angle(O[0], O[1], 46, -90, -90 + th, 'θ');
  s.vec(C[0], C[1] + 6, C[0], C[1] + 50, 'amber', 'mg', C[0] - 6, C[1] + 46, 'end');
  s.text(O[0] - 6, O[1] + 64, 'h = l/2', 'ts', 'end');
  rows(s, 10, 236, ['细棒 l = 1 m：T = 2π√(2l/3g) = 1.64 s'], 'tval');
})();

/* ---------- example 13-3 ---------- */
(function(){
  var s = new Sch('ex3F'), th = 30, A = [150, 80], Bp = [450, 80 + 300 * Math.tan(th * D)];
  s.poly([[150, Bp[1]], A, Bp], 'cond');
  var Pc = [138, 66]; s.circ(Pc[0], Pc[1], 14, 'body'); s.circ(Pc[0], Pc[1], 3, 'node'); s.text(Pc[0] - 18, Pc[1] - 16, 'M，R', 't', 'end');
  spring(s, 124, 66, 124, Bp[1], 10); s.text(112, 190, 'k', 't', 'end');
  var u = [cos(th * D), sin(th * D)], blk = [A[0] + u[0] * 150, A[1] + u[1] * 150];
  s.line(Pc[0] + 7, Pc[1] - 12, blk[0] - 14 * u[0] - 0, blk[1] - 14 * u[1] - 16, 'w');
  mk('rect', {x:-14, y:-28, width:28, height:28, class:'body', transform:'translate(' + blk[0] + ',' + blk[1] + ') rotate(' + th + ')'}, s.g);
  s.text(blk[0] + 16, blk[1] - 30, 'm', 't');
  s.vec(blk[0] + 4, blk[1] - 8, blk[0] + 4, blk[1] + 44, 'amber', 'mg', blk[0] + 12, blk[1] + 40);
  var O2 = [blk[0] + u[0] * 40, blk[1] + u[1] * 40]; s.pt(O2[0], O2[1]); s.text(O2[0] + 8, O2[1] - 8, 'O', 't');
  s.vec(O2[0], O2[1] + 14, O2[0] + u[0] * 60, O2[1] + 14 + u[1] * 60, 'ink', 'x', O2[0] + u[0] * 60 + 6, O2[1] + u[1] * 60 + 24);
  s.angle(Bp[0], Bp[1], 44, 180 - th, 180, 'θ = 30°');
  s.text(Pc[0] + 30, Pc[1] - 16, 'T_1', 'tamber'); s.text(Pc[0] - 22, Pc[1] + 34, 'T_2', 'tamber', 'end');
  rows(s, 480, 40, ['M = m = 2 kg，k = 98 N/m', 'Δx_0 = mg sinθ/k = 0.1 m', '(m + M/2)ẍ + kx = 0', 'ω = √(k/(m+M/2)) = 5.7 rad/s', 'x = 0.1cos(5.7t + π) m'], ['t', 't', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- energy ---------- */
(function(){
  var p = new Plot('energyF', {x:60, y:24, w:340, h:170}, [-6, 6], [0, 0.03]);
  p.axes({xt:[-5, -3.54, 0, 3.54, 5], yt:[0, 0.0125, 0.025], xl:'x/cm', yl:'E/`J`', xf:function(v){ return String(v); }, yf:function(v){ return String(v); }});
  p.fn(function(x){ return 0.001 * x * x; }, 'cv3', -5.4, 5.4); p.fn(function(x){ return 0.025 - 0.001 * x * x; }, 'cv2', -5, 5);
  p.hline(0.025); p.dot(3.54, 0.0125); p.dot(-3.54, 0.0125);
  p.text(-1.5, 0.0275, 'E = 0.025 J', 'tval', 'middle'); p.text(-5.7, 0.016, 'E_p', 'tred'); p.text(0.3, 0.019, 'E_k', 'tblue');
  rows(new Sch(p.svg), 440, 50, ['k = 20 N/m，A = 5 cm', 'E = kA^{2}/2 = 0.025 J', 'E_k = E_p 处：', 'x = ±A/√2 = ±3.54 cm', '平均 E_k = 平均 E_p = E/2'], ['t', 'tval', 't', 'tval', 'ts'], 'start', 30);
})();

/* ---------- example 13-4 ---------- */
(function(){
  var s = new Sch('ex4F'), C = [180, 170], k = 60;
  frame(s, C[0], C[1], 130);
  var a1 = P(C[0], C[1], k, 45), a2 = P(C[0], C[1], k * Math.sqrt(3), 135), a = P(C[0], C[1], 2 * k, 105);
  s.line(a1[0], a1[1], a[0], a[1], 'cvdash'); s.line(a2[0], a2[1], a[0], a[1], 'cvdash');
  vecAt(s, C[0], C[1], k, 45, {c:'blue', proj:false, lab:'A_1 = A', lc:'tblue'});
  vecAt(s, C[0], C[1], k * Math.sqrt(3), 135, {c:'red', proj:false, lab:'A_2 = √3A', lc:'tred', lx:-8, an:'end'});
  vecAt(s, C[0], C[1], 2 * k, 105, {proj:false, lab:'A_0 = 2A', lx:8, ly:-2});
  s.angle(C[0], C[1], 30, 0, 45, '45°'); s.angle(C[0], C[1], 46, 45, 105, '60°');
  rows(s, 360, 50, ['Δφ = 3π/4 − π/4 = π/2（垂直）', 'A_0 = √(A^{2} + 3A^{2}) = 2A', 'tanφ_0 = (1+√3)/(1−√3)：第二象限', 'φ_0 = π/4 + π/3 = 7π/12（105°）', 'x = 2A cos(ωt + 7π/12)'], ['t', 'tval', 't', 'tval', 'tval'], 'start', 30);
})();

/* ---------- N vibrations ---------- */
(function(){
  var s = new Sch('dvN'), O = [80, 200], a = 60, dl = 30, cur = O.slice(), pts = [O.slice()];
  for (var i = 0; i < 5; i++){ var n = P(cur[0], cur[1], a, i * dl); s.vec(cur[0], cur[1], n[0], n[1], 'blue', '', 0, 0); cur = n; pts.push(n); }
  s.vec(O[0], O[1], cur[0], cur[1], 'acc', 'A = 3.73a', (O[0] + cur[0]) / 2 - 14, (O[1] + cur[1]) / 2 - 4, 'end');
  var Rc = a / (2 * sin(dl / 2 * D)), mid = [(O[0] + pts[1][0]) / 2, (O[1] + pts[1][1]) / 2], Cc = [mid[0], mid[1] - Math.sqrt(Rc * Rc - a * a / 4)];
  circ(s, Cc[0], Cc[1], Rc, 'cvdash');
  s.text(110, 222, 'a', 'tblue', 'middle'); s.angle(pts[1][0], pts[1][1], 26, 0, 30, 'δ');
  rows(s, 380, 50, ['N = 5，a = 1，δ = 30°', 'a = 2R sin(δ/2)', 'A = 2R sin(Nδ/2)', 'A = a·sin75°/sin15° = 3.73', '（同相时为 5）'], ['t', 't', 't', 'tval', 'ts'], 'start', 30);
})();

/* ---------- beats ---------- */
(function(){
  var p = new Plot('beatF', {x:50, y:20, w:470, h:170}, [0, 2], [-2.3, 2.3]);
  p.axes({xt:[0.5, 1, 1.5, 2], yt:[-2, 0, 2], xl:'t/`s`', grid:false, xAtBottom:true});
  p.fn(function(t){ return cos(2 * PI * 10 * t) + cos(2 * PI * 11 * t); }, 'cvthin', 0, 2, 2400);
  p.fn(function(t){ return 2 * Math.abs(cos(PI * t)); }, 'cv', 0, 2, 400); p.fn(function(t){ return -2 * Math.abs(cos(PI * t)); }, 'cv', 0, 2, 400);
  rows(new Sch(p.svg), 540, 50, ['ν_1 = 10 Hz', 'ν_2 = 11 Hz', '拍频 1 Hz', '每秒强一次'], ['t', 't', 'tval', 'ts'], 'start', 28);
})();

/* ---------- perpendicular, same frequency ---------- */
(function(){
  var s = new Sch('perpF');
  [[0, '0：直线'], [90, 'π/2：顺时针'], [180, 'π：直线'], [270, '3π/2：逆时针']].forEach(function(k, i){
    var cx = 85 + i * 157, cy = 95, A1 = 50, A2 = 25, dp = k[0] * D, d = '';
    s.line(cx - 64, cy, cx + 64, cy, 'cvthin'); s.line(cx, cy - 40, cx, cy + 40, 'cvthin');
    for (var j = 0; j <= 120; j++){ var t = 2 * PI * j / 120; d += (j ? 'L' : 'M') + (cx + A1 * cos(t)).toFixed(1) + ',' + (cy - A2 * cos(t + dp)).toFixed(1); }
    s.path(d, 'cv');
    var t0 = 0.6, x0 = cx + A1 * cos(t0), y0 = cy - A2 * cos(t0 + dp), x1 = cx + A1 * cos(t0 + 0.25), y1 = cy - A2 * cos(t0 + 0.25 + dp);
    s.arrow(x0, y0, x1, y1, '', 'red');
    s.text(cx, 160, 'Δφ = ' + k[1], 'ts', 'middle');
  });
  s.text(320, 200, 'A_1 = 2，A_2 = 1：直线斜率 ±A_2/A_1 = ±0.5；椭圆半轴 2 和 1', 'tval', 'middle');
})();

/* ---------- Lissajous ---------- */
function lissPath(s, cx, cy, R, a, b, dp, cls){
  var d = '', pts = [];
  for (var j = 0; j <= 720; j++){ var t = 2 * PI * j / 720, x = cx + R * sin(a * t + dp), y = cy - R * sin(b * t); pts.push([x, y]); d += (j ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }
  s.path(d, cls || 'cv'); return pts;
}
function crossings(pts, axis, v){ var out = []; for (var i = 1; i < pts.length; i++){ var p = pts[i - 1], q = pts[i], k = axis === 'x' ? 0 : 1; if ((p[k] - v) * (q[k] - v) < 0){ var f = (v - p[k]) / (q[k] - p[k]); out.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]); } } return out; }
(function(){
  var s = new Sch('lissF'), C = [130, 120], R = 90, pts = lissPath(s, C[0], C[1], R, 3, 2, PI / 6);
  mk('rect', {x:C[0] - R, y:C[1] - R, width:2 * R, height:2 * R, class:'box-dash'}, s.g);
  var hy = C[1] - 22, vx = C[0] + 17;
  s.line(C[0] - R - 14, hy, C[0] + R + 14, hy, 'arr-red'); s.line(vx, C[1] - R - 14, vx, C[1] + R + 14, 'arr-blue');
  crossings(pts, 'y', hy).forEach(function(p){ mk('circle', {cx:p[0], cy:p[1], r:4, class:'dot'}, s.g); });
  crossings(pts, 'x', vx).forEach(function(p){ mk('circle', {cx:p[0], cy:p[1], r:4, style:'fill:var(--blue);stroke:var(--surface);stroke-width:2'}, s.g); });
  s.text(C[0] + R + 18, hy + 5, 'N_x = 4', 'tred'); s.text(vx + 6, C[1] - R - 16, 'N_y = 6', 'tblue');
  s.text(C[0], 248, 'ν_x : ν_y = N_y : N_x = 6 : 4 = 3 : 2', 'tval', 'middle');
  [[1, 1, '1 : 1'], [1, 2, '1 : 2'], [3, 4, '3 : 4']].forEach(function(k, i){ var cx = 400 + i * 85, cy = 110; lissPath(s, cx, cy, 34, k[0], k[1], PI / 4, 'cv2'); s.text(cx, 168, k[2], 'ts', 'middle'); });
  s.text(485, 30, 'ν_x : ν_y', 'ts', 'middle');
})();
(function(){
  var svg = document.getElementById('demoLis'), ratio = [3, 2], dp = 2;
  function draw(){
    svg.innerHTML = ''; svg.__mk = null;
    var s = new Sch(svg), C = [160, 120], R = 95, ph = dp * PI / 6;
    mk('rect', {x:C[0] - R, y:C[1] - R, width:2 * R, height:2 * R, class:'box-dash'}, s.g);
    lissPath(s, C[0], C[1], R, ratio[0], ratio[1], ph);
    rows(s, 330, 60, ['x = A sin(' + ratio[0] + 'ωt + Δφ)', 'y = A sin(' + ratio[1] + 'ωt)', 'ν_x : ν_y = ' + ratio[0] + ' : ' + ratio[1], '竖直线最多交 ' + 2 * ratio[0] + ' 点，水平线最多交 ' + 2 * ratio[1] + ' 点'], ['t', 't', 'tval', 'ts'], 'start', 30);
    setTex(document.getElementById('demoLisOut'), '改变 \\(\\Delta\\varphi\\) 只改变图形的形状，交点数（频率比）不变；\\(1:1\\) 时退化为椭圆或直线。');
  }
  document.querySelectorAll('#lisBtns button').forEach(function(b){ b.onclick = function(){ ratio = b.dataset.r.split(',').map(Number); draw(); }; });
  bindSliders(['lisP'], {lisP:function(v){ return PH[v]; }}, function(v){ dp = v.lisP; draw(); });
})();

/* ================= homework 5 ================= */
function phasorFig(id, items, txt, o){
  o = o || {}; var s = new Sch(id), C = o.C || [150, 115], R = o.R || 80;
  frame(s, C[0], C[1], R, 'x', o.oPos);
  items.forEach(function(it){ vecAt(s, C[0], C[1], it.r || R, it.a, it); });
  if (o.arc) s.arc(C[0], C[1], o.arc[2] || 30, o.arc[0], o.arc[1], 'ink');
  if (txt) rows(s, o.tx || 320, 40, txt[0], txt[1], 'start', 30);
  return s;
}
(function(){ /* 5-1 */
  var s = new Sch('h5_1'), O = [80, 30], L = 140, th = 12, B = [O[0] + L * sin(th * D), O[1] + L * cos(th * D)];
  s.line(40, 30, 120, 30, 'w2'); s.line(O[0], O[1], O[0], O[1] + L + 14, 'cvdash'); s.line(O[0], O[1], B[0], B[1], 'w'); s.circ(B[0], B[1], 8, 'cond');
  s.angle(O[0], O[1], 40, -90, -90 + th, 'θ');
  var C = [300, 110]; frame(s, C[0], C[1], 60); vecAt(s, C[0], C[1], 60, 0, {lab:'φ = 0', ly:-8});
  rows(s, 420, 60, ['t = 0：α = θ（正最大），v = 0', 'cosφ = 1 → φ = 0', 'θ = 5°，l = 1 m：', 'α = 5°·cos(3.13t)'], ['t', 'tval', 'ts', 'ts'], 'start', 30);
})();
(function(){ /* 5-2 */
  var s = new Sch('h5_2'), O = [90, 30], L = 160, th = 14, E = [O[0] + L * sin(th * D), O[1] + L * cos(th * D)], C = [O[0] + L / 2 * sin(th * D), O[1] + L / 2 * cos(th * D)];
  s.line(O[0], O[1], O[0], O[1] + L + 8, 'cvdash');
  mk('line', {x1:O[0], y1:O[1], x2:E[0], y2:E[1], style:'stroke:var(--ink);stroke-width:9;stroke-linecap:round;opacity:.75'}, s.g);
  s.circ(O[0], O[1], 5, 'body'); s.text(O[0] - 10, O[1] + 4, 'O', 't', 'end'); s.circ(C[0], C[1], 4, 'dot'); s.text(C[0] + 10, C[1], 'C', 't');
  s.text(E[0] + 10, E[1], 'l', 't');
  rows(s, 260, 50, ['J = ml^{2}/3，h = l/2', 'T = 2π√(J/(mgh)) = 2π√(2l/(3g))', 'l = 1 m：T = 1.64 s', '（同长单摆 2.01 s）'], ['t', 'tval', 't', 'ts'], 'start', 30);
})();
phasorFig('h5_3', [{a:-60, lab:'x = A/2，v > 0', ly:18}, {a:0, thin:true, lab:'x = A', ly:-8}], [['转过 Δφ = π/3', 'Δt = (π/3)/(2π)·T = T/6', 'T = 1.2 s 时：0.2 s', '越靠近端点越慢，不是 T/8'], ['t', 'tval', 'ts', 'ts']], {arc:[-60, 0, 34]});
(function(){ /* 5-4 */
  var p = new Plot('h5_4', {x:50, y:24, w:380, h:150}, [0, 2], [-1.2, 1.2]);
  p.axes({xt:[0.5, 1, 1.5, 2], yt:[-1, 0, 1], xl:'t/`s`', grid:false});
  p.fn(function(t){ return cos(2 * PI * t); }, 'cv'); p.fn(function(t){ return Math.pow(sin(2 * PI * t), 2); }, 'cv3');
  p.text(0.02, 1.08, 'x/A（ν = 1 Hz）', 'tval'); p.text(0.74, 1.08, 'E_k/E（2 Hz）', 'tred');
  rows(new Sch(p.svg), 500, 60, ['E_k ∝ sin^{2}ωt', '= (1 − cos2ωt)/2', '频率 2ν'], ['t', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-5 */
  var p = new Plot('h5_5', {x:50, y:24, w:280, h:170}, [0, 3], [-5, 5]);
  p.axes({xt:[2.4], yt:[-4, 0, 2, 4], xl:'t/`s`', yl:'x/cm', xtShift:true}); p.text(1.08, 1.2, '1 s', 'ts');
  p.fn(function(t){ return 4 * cos(5 * PI / 6 * t - PI / 3); }, 'cv'); p.dot(0, 2); p.dot(1, 0); p.dot(2.4, 2);
  var s = new Sch(p.svg), C = [500, 120], R = 70; frame(s, C[0], C[1], R);
  vecAt(s, C[0], C[1], R, -60, {lab:'t = 0：−60°', ly:16}); vecAt(s, C[0], C[1], R, 90, {thin:true, lab:'t = 1 s：90°', lx:6});
  s.arc(C[0], C[1], 30, -60, 90, 'ink');
  s.text(400, 232, '转过 5π/6 用 1 s：ω = 5π/6，T = 2.40 s', 'tval');
})();
phasorFig('h5_6', [{a:120, lab:'t = 0：x = −2，v < 0', lx:-8, ly:-6, an:'end'}, {a:240, thin:true, lab:'第二次：x = −2，v > 0', lx:-8, ly:16, an:'end'}], [['A = 4 cm，T = 2 s', 'Δφ = 4π/3 − 2π/3 = 2π/3', 'Δt = (2π/3)/(2π) × 2 s = 2/3 s'], ['t', 't', 'tval']], {C:[190, 115], arc:[120, 240, 30], tx:360, oPos:'br'});
(function(){ /* 5-7 */
  var p = new Plot('h5_7', {x:50, y:24, w:380, h:160}, [0, 16], [-12, 12]);
  p.axes({xt:[1, 4, 7, 10], yt:[-10, 0, 5, 10], xl:'t/`s`', yl:'x/cm', grid:false});
  p.fn(function(t){ return 10 * cos(PI / 6 * t + PI / 3); }, 'cv'); p.dot(0, 5); p.dot(4, -10); p.dot(10, 10);
  rows(new Sch(p.svg), 470, 50, ['A = 10 cm', 'x_0 = A/2，v_0 < 0：φ = π/3', 't = 1 s 与 13 s 同向过零：T = 12 s', 'ω = π/6 rad/s'], ['tval', 'tval', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-8 */
  var p = new Plot('h5_8', {x:50, y:24, w:380, h:160}, [0, 4.4], [-2.4, 2.4]);
  p.axes({xt:[1, 2, 3, 4], yt:[-2, -1, 0, 1, 2], xl:'t/`s`', yl:'x/cm', grid:false});
  p.fn(function(t){ return sin(PI * t); }, 'cv'); p.fn(function(t){ return 2 * sin(PI / 2 * t); }, 'cv2');
  p.text(2.62, 1.32, 'x_1', 'tval'); p.text(1.3, 2.25, 'x_2', 'tblue');
  rows(new Sch(p.svg), 470, 50, ['x_1：A = 1 cm，T = 2 s', 'x_2：A = 2 cm，T = 4 s', 'v_m = 2πA/T = π cm/s', '两者 1 : 1'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-9 */
  var s = new Sch('h5_9');
  s.line(40, 20, 300, 20, 'w2');
  spring(s, 90, 20, 90, 110, 8); rect(s, 70, 110, 40, 30, 'cond'); s.text(90, 130, 'M', 't', 'middle');
  spring(s, 230, 20, 230, 110, 8); rect(s, 210, 110, 40, 30, 'cond'); rect(s, 215, 140, 30, 22, 'glass'); s.text(230, 130, 'M', 't', 'middle'); s.text(230, 156, 'm', 't', 'middle');
  s.text(90, 186, 'T_0 = 45/90 = 0.5 s', 'ts', 'middle'); s.text(230, 186, 'T = ?', 'ts', 'middle');
  rows(s, 340, 50, ['T ∝ √m', 'T = 0.5 × √(1.8/1.2)', '= 0.612 s'], ['t', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-10 */
  var p = new Plot('h5_10', {x:50, y:20, w:300, h:150}, [-0.12, 0.12], [0, 1.2]);
  p.axes({xt:[-0.1, 0, 0.1], yt:[0, 1], xl:'x/`m`', yl:'E/`J`'});
  p.fn(function(x){ return 100 * x * x; }, 'cv3', -0.105, 0.105); p.hline(1);
  p.text(0.02, 1.08, 'E = 1.0 J', 'tval'); p.dot(0.1, 1);
  rows(new Sch(p.svg), 400, 50, ['k = 2E/A^{2} = 200 N/m', 'ω = v_m/A = 10 rad/s', 'ν = ω/2π = 1.6 Hz'], ['tval', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-11 */
  var s = new Sch('h5_11'), C = [130, 115], R = 70; frame(s, C[0], C[1], R);
  [[60, 'x_1', 6, 0, 'start'], [180, 'x_3', -4, -10, 'end'], [300, 'x_2', 6, 8, 'start']].forEach(function(k){ vecAt(s, C[0], C[1], R, k[0], {proj:false, lab:k[1], lx:k[2], ly:k[3], an:k[4], lc:'tval'}); });
  var st = [340, 170], cur = st.slice();
  [60, 300, 180].forEach(function(a){ var n = P(cur[0], cur[1], 90, a); s.vec(cur[0], cur[1], n[0], n[1], 'blue', '', 0, 0); cur = n; });
  s.text(385, 200, '首尾相接：正三角形，闭合', 'ts', 'middle');
  rows(s, 470, 70, ['相位 π/3、5π/3、π', '依次相差 2π/3', '矢量和 = 0', 'x = 0'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 5-12 */
  var s = phasorFig('h5_12', [{a:60, lab:'t = 1 s：相位 π/3', lx:4, ly:-6}], null, {C:[140, 115], R:80});
  s.text(140 + 40, 140, 'x = 0.25 cm', 'tval', 'middle');
  var x0 = 300, w = 200; rect(s, x0, 60, w, 24, 'glass'); rect(s, x0, 60, w * 0.75, 24, 'film'); s.text(x0 + w * 0.375, 77, 'E_k = 3E/4', 'ts', 'middle'); s.text(x0 + w * 0.875, 77, 'E_p', 'ts', 'middle');
  rows(s, 300, 120, ['ω = 8π，T = 0.25 s，A = 0.5 cm，φ = π/3', 'v_m = 4π cm/s，a_m = 32π^{2} cm/s^{2}', 'E = mω^{2}A^{2}/2 = 7.9×10^{−5} J', 'E_p = 2.0×10^{−5} J，E_k = 5.9×10^{−5} J'], ['t', 't', 'tval', 'tval'], 'start', 28);
})();
(function(){ /* 5-13 */
  var p = new Plot('h5_13', {x:50, y:24, w:280, h:170}, [0, 4], [-12, 12]);
  p.axes({xt:[1, 3], yt:[-10, 0, 5, 10], xl:'t/`s`', yl:'x/cm', grid:false});
  p.fn(function(t){ return 10 * cos(7 * PI / 12 * t + PI / 3); }, 'cv'); p.dot(0, 5); p.dot(2, 0); p.text(1.75, 3.2, 't = 2 s', 'ts', 'end');
  var s = new Sch(p.svg), C = [500, 120], R = 70; frame(s, C[0], C[1], R);
  vecAt(s, C[0], C[1], R, 60, {lab:'t = 0：60°', lx:4, ly:-6}); vecAt(s, C[0], C[1], R, 270, {thin:true, lab:'t = 2 s：270°', lx:6, ly:6});
  s.arc(C[0], C[1], 30, 60, 270, 'ink');
  s.text(380, 236, '转过 7π/6 用 2 s：ω = 7π/12，T = 24/7 s = 3.43 s', 'tval');
})();
phasorFig('h5_14', [{a:-90, lab:'平衡位置，v > 0', ly:16, lx:6}, {a:-45, thin:true, lab:'x = +0.042 m', lx:6}], [['A = 0.06 m，ω = π/3', 'E_p = E/2：x = ±√2A/2 = ±0.042 m', '最少转过 π/4', 'Δt = (π/4)/(π/3) = 0.75 s'], ['t', 'tval', 't', 'tval']], {C:[150, 110], arc:[-90, -45, 30]});
(function(){ /* 5-15 */
  var s = new Sch('h5_15'), C = [190, 170], k = 1500; frame(s, C[0], C[1], 130);
  var a1 = P(C[0], C[1], 0.05 * k, 135), a2 = P(C[0], C[1], 0.06 * k, 45), a = P(C[0], C[1], 0.078 * k, 84.8);
  s.line(a1[0], a1[1], a[0], a[1], 'cvdash'); s.line(a2[0], a2[1], a[0], a[1], 'cvdash');
  vecAt(s, C[0], C[1], 0.05 * k, 135, {c:'blue', proj:false, lab:'A_1 = 0.05', lc:'tblue', lx:-6, an:'end'});
  vecAt(s, C[0], C[1], 0.06 * k, 45, {c:'red', proj:false, lab:'A_2 = 0.06', lc:'tred'});
  vecAt(s, C[0], C[1], 0.078 * k, 84.8, {proj:false, lab:'A = 0.078 m', lx:8});
  s.angle(C[0], C[1], 26, 0, 84.8, ''); var lq = P(C[0], C[1], 46, 66); s.text(lq[0], lq[1] + 4, '84.8°', 'ts', 'middle');
  rows(s, 380, 50, ['Δφ = −π/2：A = √(0.05^{2} + 0.06^{2}) = 0.078 m', 'tanφ_0 = 11，第一象限：φ_0 = 1.48 rad', 'x_1 + x_3 最大：φ = 3π/4（同相）', 'x_2 + x_3 最小：φ = 5π/4（反相）'], ['t', 't', 'tval', 'tval'], 'start', 30);
  s.svg.setAttribute('viewBox', '0 0 640 250');
})();
phasorFig('h5_16', [{a:45, lab:'1：π/4，向平衡位置', lx:4, ly:-6}, {a:-45, c:'blue', lab:'2：−π/4，远离', lc:'tblue', lx:4, ly:16}], [['两者投影都是 A/√2', '1 在上半圆：投影向左', '2 在下半圆：投影向右', '相位差 Δφ = π/2（1 超前 2）'], ['t', 't', 't', 'tval']], {C:[150, 115], arc:[-45, 45, 30], tx:430});
(function(){ /* 5-17 */
  var p = new Plot('h5_17', {x:60, y:24, w:340, h:170}, [0, 1], [0, 36]);
  p.axes({xt:[0.25, 0.5, 0.75, 1], yt:[0, 7, 19.6, 32.2], xl:'t/`s`', yl:'N/`N`', yf:function(v){ return String(v); }});
  p.fn(function(t){ return 19.6 - 12.63 * cos(4 * PI * t); }, 'cv'); p.hline(19.6);
  p.dot(0, 7); p.dot(0.25, 32.2); p.text(0.03, 4, '最高点 7.0 N', 'ts'); p.text(0.28, 33.5, '最低点 32.2 N', 'ts');
  rows(new Sch(p.svg), 430, 50, ['m = 2 kg，T = 0.5 s，A = 4 cm', 'N = mg − mω^{2}A cos(4πt + φ_0)', '= 19.6 − 12.6cos(4πt + φ_0) N', '（图中取 φ_0 = 0）'], ['t', 't', 'tval', 'ts'], 'start', 30);
})();

initPage(13);
})();

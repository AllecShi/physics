/* 第 14 章 机械波：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin;
function P(x, y, r, a){ return [x + r * cos(a * D), y - r * sin(a * D)]; }
function circ(s, cx, cy, r, cls){ return mk('circle', {cx:cx, cy:cy, r:r, class:cls || 'w'}, s.g); }
function rect(s, x, y, w, h, cls){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body'}, s.g); }
/* small particle-velocity arrow at plot point (x,y) pointing up (+1) or down (-1) */
function vArrow(p, x, y, dir, len){ var X = p.X(x), Y = p.Y(y); len = len || 18; mk('line', {x1:X, y1:Y - dir * 4, x2:X, y2:Y - dir * (4 + len), class:'arr-violet', 'marker-end':p.mk.violet}, p.g); }
function uArrow(s, x1, y, x2, lab){ s.vec(x1, y, x2, y, 'acc', lab || 'u', x2 + (x2 > x1 ? 6 : -6), y + 5, x2 > x1 ? 'start' : 'end'); }
function wall(s, x, y1, y2, left){ s.line(x, y1, x, y2, 'w2'); for (var y = y1 + 4; y < y2; y += 10) s.line(x, y, x + (left ? -7 : 7), y + 7, 'w'); }

/* ---------- transverse & longitudinal ---------- */
(function(){
  var p = new Plot('transF', {x:40, y:24, w:380, h:90}, [0, 8], [-0.14, 0.14]);
  p.axes({xt:[2, 4, 6, 8], yt:[-0.1, 0, 0.1], xl:'x/`m`', yl:'y/`m`', grid:false});
  p.fn(function(x){ return 0.1 * cos(PI * x / 2); }, 'cv'); p.fn(function(x){ return 0.1 * cos(PI * (x - 0.35) / 2); }, 'cvdash');
  [0.5, 1.5, 2.5, 3.5, 4.5, 5.5].forEach(function(x){ var y = 0.1 * cos(PI * x / 2), v = sin(PI * x / 2); p.dot(x, y); vArrow(p, x, y, v > 0 ? 1 : -1, 16); });
  var s = new Sch(p.svg);
  s.dim(p.X(0), 132, p.X(4), 132, 'λ = 4 m', 0, 16); uArrow(s, p.X(6.3), 132, p.X(7.6), 'u');
  var y0 = 200, x0 = 40, sc = 380 / 8;
  for (var i = 0; i <= 64; i++){ var xe = i * 0.125, xd = xe + 0.35 * sin(PI * xe / 2); if (xd < 0 || xd > 8) continue; s.line(x0 + xd * sc, y0 - 22, x0 + xd * sc, y0 + 22, 'w'); }
  s.text(x0 + 1 * sc, y0 + 42, '密部', 'ts', 'middle'); s.text(x0 + 3 * sc, y0 + 42, '疏部', 'ts', 'middle'); s.text(x0 + 5 * sc, y0 + 42, '密部', 'ts', 'middle');
  s.dim(x0 + 1 * sc, y0 - 34, x0 + 5 * sc, y0 - 34, 'λ', 0, -6);
  rows(s, 480, 40, ['横波（上）', 'A = 0.1 m，λ = 4 m', 'u = 20 m/s，T = 0.2 s', '实线 t，虚线 t + Δt', '紫色箭头：质元速度', '', '纵波（下）：疏密相间'], ['tb', 't', 't', 'ts', 'tviolet', 'ts', 'tb'], 'start', 26);
})();

/* ---------- derivation of the wave function ---------- */
(function(){
  var p = new Plot('derivF', {x:50, y:30, w:440, h:110}, [-1, 24], [-0.16, 0.13]);
  p.axes({xt:[5, 10, 15, 20], yt:[-0.1, 0, 0.1], xl:'x/`m`', yl:'y/`m`', grid:false});
  p.fn(function(x){ return 0.1 * cos(PI * x / 10); }, 'cv', 0, 24);
  p.dot(0, 0.1); p.dot(10, -0.1); p.text(-0.4, 0.1, 'O', 't', 'end'); p.text(11, -0.15, 'P（x = 10 m）', 't');
  var s = new Sch(p.svg); uArrow(s, p.X(15), 22, p.X(21), 'u = 25 m/s');
  rows(s, 50, 186, ['O：y_O = 0.1cos(5πt/2)', 'P 晚 x/u = 0.4 s，相位落后 ω × 0.4 = π', 'y_P = 0.1cos[5π/2 · (t − 0.4)] = 0.1cos(5πt/2 − π)'], ['t', 't', 'tval'], 'start', 22);
})();

/* ---------- meaning: y-t and y-x ---------- */
(function(){
  var p = new Plot('meanF', {x:44, y:24, w:240, h:140}, [0, 1.7], [-0.13, 0.13]);
  p.axes({xt:[0.4, 0.8, 1.2, 1.6], yt:[-0.1, 0, 0.1], xl:'t/`s`', yl:'y/`m`', grid:false});
  p.fn(function(t){ return 0.1 * cos(2.5 * PI * t); }, 'cv'); p.text(0.83, 0.117, 'T = 0.8 s', 'tval');
  var q = new Plot(p.svg, {x:350, y:24, w:250, h:140}, [0, 25], [-0.13, 0.13]);
  q.axes({xt:[5, 10, 15, 20], yt:[-0.1, 0, 0.1], xl:'x/`m`', yl:'y/`m`', grid:false, xAtBottom:true}); q.hline(0, 'cvthin');
  q.fn(function(x){ return 0.1 * cos(PI * x / 10); }, 'cv'); q.fn(function(x){ return 0.1 * cos(PI * (x - 5) / 10); }, 'cvdash');
  var s = new Sch(p.svg); s.vec(q.X(20), q.Y(0.118), q.X(25), q.Y(0.118), 'acc', '5 m', q.X(22.5), q.Y(0.118) - 8, 'middle');
  s.text(164, 214, 'x = 0 处的振动曲线', 'ts', 'middle'); s.text(475, 214, 't = 0（实线）与 t = 0.2 s（虚线）的波形', 'ts', 'middle');
})();

/* ---------- example 14-1 ---------- */
(function(){
  var p = new Plot('ex1F', {x:50, y:30, w:380, h:140}, [0, 24], [-0.16, 0.13]);
  p.axes({xt:[4, 8, 12, 16, 20], yt:[-0.1, 0, 0.1], xl:'x/`m`', yl:'y/`m`', grid:false});
  p.fn(function(x){ return 0.1 * cos(PI * x / 10); }, 'cv');
  p.dot(8, 0.1 * cos(0.8 * PI)); p.dot(10, -0.1); p.text(8, -0.15, 'x = 8', 'ts', 'middle'); p.text(10.6, -0.15, 'x = 10', 'ts');
  var s = new Sch(p.svg); s.dim(p.X(0), 196, p.X(20), 196, 'λ = 20 m', 0, 16);
  rows(s, 480, 40, ['A = 0.1 m，u = 25 m/s', 'T = 0.8 s，λ = 20 m', 'Δx = 2 m：Δφ = −π/5', 'Δt = 0.2 s：Δφ = π/2'], ['t', 't', 'tval', 'tval'], 'start', 30);
})();

/* ---------- energy distribution ---------- */
(function(){
  var p = new Plot('enF', {x:50, y:20, w:440, h:80}, [0, 2], [-1.3, 1.3]);
  p.axes({xt:[], yt:[-1, 0, 1], xl:'x', yl:'y', grid:false});
  p.fn(function(x){ return cos(2 * PI * x); }, 'cv'); p.dot(1, 1); p.dot(1.25, 0); p.text(1.04, 1.12, 'P', 't'); p.text(1.29, 0.24, 'Q', 't');
  var q = new Plot(p.svg, {x:50, y:130, w:440, h:80}, [0, 2], [0, 1.2]);
  q.axes({xt:[0.5, 1, 1.5], yt:[0, 1], xl:'x/λ', yl:'w/w_m', grid:false});
  q.fn(function(x){ return Math.pow(sin(2 * PI * x), 2); }, 'cv3'); q.dot(1, 0); q.dot(1.25, 1);
  rows(new Sch(p.svg), 520, 40, ['P：波峰', '形变 0、速度 0', 'w = 0', 'Q：平衡位置', '形变、速度都最大', 'w 最大'], ['t', 'ts', 'tval', 't', 'ts', 'tval'], 'start', 26);
})();

/* ---------- EM wave example ---------- */
(function(){
  var s = new Sch('emF'), O = [200, 140];
  s.vec(O[0], O[1], O[0] + 160, O[1], 'ink', 'z', O[0] + 166, O[1] + 5); s.vec(O[0], O[1], O[0], O[1] - 110, 'ink', 'x', O[0] + 8, O[1] - 104);
  s.vec(O[0], O[1], O[0] - 70, O[1] + 70, 'ink', 'y', O[0] - 76, O[1] + 80, 'end');
  s.text(O[0] + 8, O[1] + 18, 'O', 't');
  s.vec(O[0] - 4, O[1], O[0] - 4, O[1] - 70, 'green', 'E（+x）', O[0] - 10, O[1] - 60, 'end');
  s.vec(O[0], O[1], O[0] + 48, O[1] - 48, 'blue', 'H（−y）', O[0] + 54, O[1] - 46);
  s.vec(O[0] - 10, O[1] + 6, O[0] - 110, O[1] + 6, 'violet', 'c（−z）', O[0] - 116, O[1] + 11, 'end');
  rows(s, 380, 50, ['E_0 = 300 V/m', 'H_0 = √(ε_0/μ_0) E_0 = 300/377', '= 0.796 A/m', 'E × H 沿 −z：x̂ × (−ŷ) = −ẑ', 'H_y = −0.796cos(2πνt + π/3) A/m'], ['t', 't', 'tval', 't', 'tval'], 'start', 30);
})();

/* ---------- Huygens: slit diffraction and refraction ---------- */
(function(){
  var s = new Sch('huyF');
  [40, 70, 100].forEach(function(x){ s.line(x, 30, x, 210, 'cv'); });
  s.arrow(110, 120, 140, 120, '', 'acc');
  rect(s, 150, 20, 8, 78, 'cond'); rect(s, 150, 142, 8, 78, 'cond');
  [102, 120, 138].forEach(function(y){ s.pt(158, y); });
  [30, 60].forEach(function(r){ mk('path', {d:'M 158 ' + (102 - r) + ' A ' + r + ' ' + r + ' 0 0 1 158 ' + (138 + r), class:'cvthin'}, s.g); });
  [30, 60].forEach(function(r){ mk('path', {d:'M 158 ' + (102 - r) + ' A ' + r + ' ' + (r + 18) + ' 0 0 1 ' + (158 + r) + ' 120 A ' + r + ' ' + (r + 18) + ' 0 0 1 158 ' + (138 + r), class:'cv'}, s.g); });
  s.text(154, 12, '缝宽 a ≈ 2λ', 'ts', 'middle');
  s.text(130, 236, '缝上各点都是子波源', 'ts', 'middle');
  var A = [420, 150], C = [580, 150], B = [540, 80.7], u = [0.5, 0.866], r = Math.asin(0.25), Dp = [A[0] + 40 * sin(r), A[1] + 40 * cos(r)];
  mk('rect', {x:340, y:150, width:290, height:80, class:'zone'}, s.g); s.line(340, 150, 630, 150, 'w');
  s.text(630, 60, '介质 1：u_1', 'ts', 'end'); s.text(625, 224, '介质 2：u_2 = u_1/2', 'ts', 'end');
  s.line(A[0] - 60 * u[0], A[1] - 60 * u[1], A[0], A[1], 'ray'); s.line(B[0] - 30 * u[0], B[1] - 30 * u[1], C[0], C[1], 'ray');
  s.line(A[0], A[1], B[0], B[1], 'cvdash'); s.text(B[0] + 6, B[1] - 4, 'B', 't'); s.text(A[0] - 4, A[1] + 16, 'A', 't', 'end'); s.text(C[0] + 6, C[1] - 6, 'C', 't');
  mk('path', {d:'M 380 150 A 40 40 0 0 0 460 150', class:'cvthin'}, s.g);
  s.line(C[0], C[1], Dp[0], Dp[1], 'cvdash'); s.text(Dp[0] + 8, Dp[1] + 14, 'D', 't');
  s.line(A[0], A[1], A[0] + 80 * sin(r), A[1] + 80 * cos(r), 'ray');
  s.line(A[0], 90, A[0], 222, 'cvthin'); s.angle(A[0], A[1], 30, 90, 120, 'i'); s.angle(A[0], A[1], 46, -90 + r / D, -90, 'r');
  rows(s, 470, 24, ['i = 30°，sin r = 0.25', 'r = 14.5°'], ['t', 'tval'], 'start', 20);
})();

/* ---------- interference pattern ---------- */
(function(){
  var s = new Sch('interF'), S1 = [200, 130], S2 = [280, 130], L = 40;
  [S1, S2].forEach(function(c){ [1, 2, 3].forEach(function(k){ circ(s, c[0], c[1], k * L, 'cvthin'); }); [0.5, 1.5, 2.5].forEach(function(k){ circ(s, c[0], c[1], k * L, 'cvdash'); }); });
  s.circ(S1[0], S1[1], 4, 'node'); s.circ(S2[0], S2[1], 4, 'node'); s.text(S1[0] - 6, S1[1] + 18, 'S_1', 't', 'end'); s.text(S2[0] + 6, S2[1] + 18, 'S_2', 't');
  var Pp = [190, 50.6], Q = [217.5, 208];
  s.line(S1[0], S1[1], Pp[0], Pp[1], 'ray2'); s.line(S2[0], S2[1], Pp[0], Pp[1], 'ray2');
  s.circ(Pp[0], Pp[1], 6, 'dot'); s.text(Pp[0] - 10, Pp[1] - 6, 'P', 'tred', 'end');
  mk('circle', {cx:Q[0], cy:Q[1], r:6, style:'fill:var(--blue);stroke:var(--surface);stroke-width:2'}, s.g); s.line(Q[0], Q[1] + 6, Q[0], 256, 'cvdash'); s.text(Q[0], 270, 'Q', 'tblue', 'middle');
  rows(s, 420, 40, ['同相波源，S_1S_2 = 2λ', '实线：波峰；虚线：波谷', 'P：r_1 = 2λ，r_2 = 3λ', 'δ = λ → 加强（2A）', 'Q：r_1 = 2λ，r_2 = 2.5λ', 'δ = λ/2 → 减弱（0）'], ['t', 'ts', 't', 'tred', 't', 'tblue'], 'start', 30);
})();

/* ---------- example 14-4 ---------- */
(function(){
  var p = new Plot('ex4F', {x:40, y:30, w:560, h:120}, [-6, 36], [0, 2.4]);
  p.axes({xt:[0, 5, 10, 15, 20, 25, 30], yt:[0, 1, 2], xl:'r_B/`m`', yl:'振幅/A', grid:false, yAtLeft:true});
  p.fn(function(x){ return x < 0 || x > 30 ? 2 : 2 * Math.abs(cos(PI * x / 2)); }, 'cv', -6, 36, 1200);
  for (var r = 1; r <= 29; r += 2) mk('circle', {cx:p.X(r), cy:p.Y(0), r:3.5, class:'dot'}, p.g);
  p.vline(0); p.vline(30);
  var s = new Sch(p.svg); s.text(p.X(0), 22, 'B', 'tb', 'middle'); s.text(p.X(30), 22, 'C', 'tb', 'middle');
  s.text(p.X(-3), p.Y(2.15), '加强', 'ts', 'middle'); s.text(p.X(33), p.Y(2.15), '加强', 'ts', 'middle');
  s.text(40, 200, 'λ = 4 m，B、C 反相：B、C 之间 r_B = 1, 3, …, 29 m 处静止（红点），相邻静止点相距 2 m；两侧振幅 2A', 'tval');
})();

/* ---------- standing wave ---------- */
(function(){
  var p = new Plot('swF', {x:40, y:24, w:430, h:170}, [0, 6.5], [-2.4, 2.4]);
  p.axes({xt:[1, 2, 3, 4, 5, 6], yt:[-2, 0, 2], xl:'x/`m`', yl:'y/cm', grid:false});
  p.fn(function(x){ return 2 * Math.abs(cos(PI * x / 2)); }, 'cvdash'); p.fn(function(x){ return -2 * Math.abs(cos(PI * x / 2)); }, 'cvdash');
  p.fn(function(x){ return 2 * cos(PI * x / 2); }, 'cv'); p.fn(function(x){ return 2 * cos(PI * x / 2) * 0.707; }, 'cv2'); p.fn(function(x){ return -2 * cos(PI * x / 2) * 0.707; }, 'cv3');
  [1, 3, 5].forEach(function(x){ mk('circle', {cx:p.X(x), cy:p.Y(0), r:4, class:'dot'}, p.g); });
  var s = new Sch(p.svg);
  rows(s, 520, 40, ['A = 1 cm，λ = 4 m', '波腹：0, 2, 4, 6 m', '波节：1, 3, 5 m（红点）', 't = 0（绿）', 't = T/8（蓝）', 't = 3T/8（红）'], ['t', 'tval', 'tval', 'tval', 'tblue', 'tred'], 'start', 28);
})();

/* ---------- fixed and free end ---------- */
(function(){
  var p = new Plot('halfF', {x:30, y:30, w:250, h:130}, [0, 6], [-2.4, 2.4]);
  p.axes({xt:[2, 4, 6], yt:[], xl:'x/`m`', grid:false, yAtLeft:true});
  p.fn(function(x){ return 2 * Math.abs(sin(PI * (6 - x) / 2)); }, 'cvdash'); p.fn(function(x){ return -2 * Math.abs(sin(PI * (6 - x) / 2)); }, 'cvdash');
  p.fn(function(x){ return 2 * sin(PI * (6 - x) / 2); }, 'cv');
  var s = new Sch(p.svg); wall(s, p.X(6) + 4, 40, 160, false); s.text(p.X(3), 22, '固定端（波密）：波节', 'tb', 'middle');
  var q = new Plot(p.svg, {x:350, y:30, w:250, h:130}, [0, 6], [-2.4, 2.4]);
  q.axes({xt:[2, 4, 6], yt:[], xl:'x/`m`', grid:false, yAtLeft:true});
  q.fn(function(x){ return 2 * Math.abs(cos(PI * (6 - x) / 2)); }, 'cvdash'); q.fn(function(x){ return -2 * Math.abs(cos(PI * (6 - x) / 2)); }, 'cvdash');
  q.fn(function(x){ return 2 * cos(PI * (6 - x) / 2); }, 'cv');
  s.text(q.X(3), 22, '自由端（波疏）：波腹', 'tb', 'middle');
  s.text(320, 214, 'λ = 4 m：固定端反射有 π 的相位突变（半波损失），自由端没有', 'tval', 'middle');
})();

/* ---------- normal modes ---------- */
(function(){
  var s = new Sch('modeF');
  [1, 2, 3].forEach(function(n, i){
    var p = new Plot(s.svg, {x:40, y:20 + i * 70, w:220, h:50}, [0, 0.6], [-1.2, 1.2]);
    p.fn(function(x){ return sin(n * PI * x / 0.6); }, 'cv'); p.fn(function(x){ return -sin(n * PI * x / 0.6); }, 'cvdash');
    p.poly([[0, 0], [0.6, 0]], 'cvthin');
    s.circ(p.X(0), p.Y(0), 3, 'node'); s.circ(p.X(0.6), p.Y(0), 3, 'node');
    s.text(270, 20 + i * 70 + 30, 'n = ' + n + '：' + 200 * n + ' Hz', 'tval');
    var q = new Plot(s.svg, {x:380, y:20 + i * 70, w:150, h:50}, [0, 0.6], [-1.2, 1.2]);
    var m = 2 * n - 1; q.fn(function(x){ return sin(m * PI * x / 1.2); }, 'cv'); q.fn(function(x){ return -sin(m * PI * x / 1.2); }, 'cvdash');
    q.poly([[0, 0], [0.6, 0]], 'cvthin'); s.circ(q.X(0), q.Y(0), 3, 'node');
    s.text(540, 20 + i * 70 + 30, 100 * m + ' Hz', 'tval');
  });
  s.text(150, 238, '两端固定：L = nλ/2', 'ts', 'middle'); s.text(455, 238, '一端固定：L = (2n−1)λ/4', 'ts', 'middle');
})();

/* ---------- example 14-5 ---------- */
(function(){
  var p = new Plot('ex5F', {x:50, y:30, w:470, h:150}, [-0.2, 6.4], [-0.48, 0.48]);
  p.axes({xt:[1, 2, 3, 4, 5, 6], yt:[-0.4, 0, 0.4], xl:'x/`m`', yl:'y/`m`', grid:false, xAtBottom:true}); p.hline(0, 'cvthin');
  p.fn(function(x){ return 0.4 * Math.abs(sin(PI * x)); }, 'cvdash', 0, 6); p.fn(function(x){ return -0.4 * Math.abs(sin(PI * x)); }, 'cvdash', 0, 6);
  p.fn(function(x){ return 0.4 * sin(PI * x); }, 'cv', 0, 6);
  for (var k = 0; k <= 6; k++) mk('circle', {cx:p.X(k), cy:p.Y(0), r:3.5, class:'dot'}, p.g);
  var s = new Sch(p.svg); wall(s, p.X(6) + 4, 36, 174, false); s.text(p.X(6) + 16, 30, 'P（固定端）', 't');
  s.text(p.X(0) - 6, p.Y(0) + 20, 'O', 't', 'end');
  rows(s, 50, 214, ['λ = 2 m：波节 x = 0, 1, …, 6 m（红点），波腹 x = 0.5, 1.5, …, 5.5 m，振幅 0.4 m'], 'tval');
})();

/* ---------- Doppler and shock ---------- */
(function(){
  var s = new Sch('dopF'), S = [240, 125];
  for (var k = 1; k <= 4; k++) circ(s, S[0] - 7.5 * k, S[1], 25 * k, 'cvdash');
  s.circ(S[0], S[1], 5, 'dot'); s.vec(S[0] - 20, 14, S[0] + 20, 14, 'violet', 'v_S', S[0] + 26, 19);
  s.text(S[0] + 84, S[1] - 84, '前方 1429 Hz', 'tval'); s.text(S[0] - 92, S[1] - 84, '后方 769 Hz', 'tval', 'end');
  s.text(150, 244, 'u = 340 m/s，v_S = 102 m/s，ν_S = 1000 Hz', 'ts', 'middle');
  var T = [610, 125];
  for (var j = 1; j <= 4; j++) circ(s, T[0] - 40 * j, T[1], 20 * j, 'cvdash');
  s.line(T[0], T[1], T[0] - 170, T[1] - 98, 'cv'); s.line(T[0], T[1], T[0] - 170, T[1] + 98, 'cv');
  s.circ(T[0], T[1], 5, 'dot'); s.angle(T[0], T[1], 70, 180, 210, 'α'); s.text(500, 244, 'v_S = 2u：sinα = u/v_S，α = 30°', 'ts', 'middle');
})();

/* ---------- example 14-9 ---------- */
(function(){
  var s = new Sch('ex9F');
  rect(s, 30, 70, 30, 24, 'cond'); s.text(45, 62, '发射', 'ts', 'middle'); rect(s, 30, 120, 30, 24, 'cond'); s.text(45, 162, '接收', 'ts', 'middle');
  [40, 80, 120].forEach(function(r){ mk('path', {d:'M ' + (60 + r * cos(30 * D)).toFixed(1) + ' ' + (82 - r * sin(30 * D)).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + (60 + r * cos(30 * D)).toFixed(1) + ' ' + (82 + r * sin(30 * D)).toFixed(1), class:'cvthin'}, s.g); });
  rect(s, 300, 90, 70, 34, 'glass'); s.circ(315, 128, 7, 'body'); s.circ(355, 128, 7, 'body'); s.vec(296, 100, 250, 100, 'violet', 'v', 244, 104, 'end');
  s.text(150, 200, 'ν = 100 kHz → 汽车收到 ν_1 = (u+v)ν/u → 反射回 ν′ = (u+v)ν/(u−v) = 110 kHz', 'ts', 'middle');
  rows(s, 410, 60, ['u = 330 m/s', 'v = (ν′ − ν)u/(ν′ + ν)', '= 10/210 × 330', '= 15.7 m/s'], ['t', 't', 't', 'tval'], 'start', 30);
})();

/* ================= homework 6 ================= */
(function(){ /* 6-1 */
  var p = new Plot('h6_1', {x:50, y:30, w:360, h:140}, [0, 250], [-0.013, 0.013]);
  p.axes({xt:[50, 100, 150, 200], yt:[-0.01, 0, 0.005, 0.01], xl:'x/`m`', yl:'y/`m`', grid:false});
  p.fn(function(x){ return 0.01 * cos(2 * PI * (x - 50) / 200 + PI / 3); }, 'cv');
  p.dot(50, 0.005); vArrow(p, 50, 0.005, -1, 16); p.text(54, 0.0088, 'P', 't');
  var s = new Sch(p.svg); uArrow(s, p.X(230), 18, p.X(160), 'u = 200 m/s');
  var C = [530, 100]; circ(s, C[0], C[1], 50, 'cvdash'); s.line(C[0] - 62, C[1], C[0] + 66, C[1], 'axis'); s.pt(C[0], C[1]);
  var q = P(C[0], C[1], 50, 60); s.vec(C[0], C[1], q[0], q[1], 'acc', 'π/3', q[0] + 6, q[1]);
  s.text(450, 200, 'ω = 2πu/λ = 2π：y_P = 0.01cos[2π(t−2) + π/3]', 'tval', 'middle');
})();
(function(){ /* 6-2 */
  var p = new Plot('h6_2', {x:50, y:20, w:380, h:70}, [0, 1.5], [-1.3, 1.3]);
  p.axes({xt:[], yt:[], xl:'x', yl:'y', grid:false}); p.fn(function(x){ return sin(2 * PI * x); }, 'cv'); p.dot(0.5, 0); p.text(0.53, 0.28, '平衡位置', 'ts');
  var q = new Plot(p.svg, {x:50, y:120, w:380, h:60}, [0, 1.5], [0, 1.2]);
  q.axes({xt:[], yt:[], xl:'x', yl:'w', grid:false}); q.fn(function(x){ return Math.pow(cos(2 * PI * x), 2); }, 'cv3'); q.dot(0.5, 1);
  rows(new Sch(p.svg), 460, 50, ['平衡位置：', '速度最大 → 动能最大', '形变最大 → 势能最大', '选 C'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-3 */
  var p = new Plot('h6_3', {x:60, y:30, w:320, h:110}, [0, 0.6], [-1.2, 1.2]);
  p.fn(function(x){ return sin(PI * x / 1.2); }, 'cv'); p.fn(function(x){ return -sin(PI * x / 1.2); }, 'cvdash'); p.poly([[0, 0], [0.6, 0]], 'cvthin');
  var s = new Sch(p.svg); wall(s, p.X(0) - 4, 40, 130, true); s.text(p.X(0), 160, '固定：波节', 'ts', 'middle'); s.text(p.X(0.6), 160, '自由：波腹', 'ts', 'middle');
  s.dim(p.X(0), 22, p.X(0.6), 22, 'L = λ/4', 0, -6);
  rows(s, 420, 50, ['最长波长 λ = 4L', 'L = 0.6 m：λ = 2.4 m'], ['tval', 'ts'], 'start', 30);
})();
(function(){ /* 6-4 */
  var s = new Sch('h6_4');
  s.line(40, 100, 420, 100, 'cvthin');
  [[120, 'P'], [260, 'S_1'], [340, 'S_2']].forEach(function(k){ s.circ(k[0], 100, 4, 'node'); s.text(k[0], 126, k[1], 't', 'middle'); });
  s.dim(260, 70, 340, 70, 'λ/4', 0, -6);
  rows(s, 440, 50, ['φ_{20} − φ_{10} = −π/2', 'r_2 − r_1 = λ/4', 'Δφ = −π/2 − π/2 = −π', '处处相消'], ['t', 't', 'tval', 'ts'], 'start', 30);
})();
(function(){ /* 6-5 */
  var p = new Plot('h6_5', {x:50, y:30, w:380, h:140}, [0, 1.6], [-1.3, 1.3]);
  p.axes({xt:[], yt:[], xl:'x', yl:'y', grid:false}); p.fn(function(x){ return sin(2 * PI * x); }, 'cv');
  var yA = sin(2 * PI * 0.85), yB = sin(2 * PI * 1.35);
  p.dot(0.85, yA); vArrow(p, 0.85, yA, 1, 16); p.text(0.89, yA - 0.1, 'A', 't');
  p.dot(1.35, yB); vArrow(p, 1.35, yB, -1, 16); p.text(1.39, yB + 0.1, 'B', 't');
  var s = new Sch(p.svg); uArrow(s, p.X(1.5), 18, p.X(1.1), 'u');
  rows(s, 460, 40, ['A：y < 0，向上 → 回平衡位置', '动能增大 → 波向 −x 传播', 'B：y > 0，向下 → 回平衡位置', '选 B'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-6 */
  var s = new Sch('h6_6'), S1 = [80, 50], S2 = [80, 170], Pp = [380, 110];
  s.line(S1[0], S1[1], Pp[0], Pp[1], 'cvdash'); s.line(S2[0], S2[1], Pp[0], Pp[1], 'cvdash');
  [S1, S2, Pp].forEach(function(q){ s.circ(q[0], q[1], 4, 'node'); });
  s.text(S1[0] - 8, S1[1] + 4, 'S_1', 't', 'end'); s.text(S2[0] - 8, S2[1] + 4, 'S_2', 't', 'end'); s.text(Pp[0] + 8, Pp[1] + 4, 'P', 't');
  s.text(230, 66, '2λ', 'ts', 'middle'); s.text(230, 160, '2.2λ', 'ts', 'middle');
  rows(s, 420, 40, ['φ_1 = π/2', 'φ_2 − π/2 − 0.4π = (2k+1)π', 'k = −1：φ_2 = −0.1π', 'y_2 = A cos(2πt − 0.1π)'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-7 */
  var p = new Plot('h6_7', {x:50, y:30, w:380, h:140}, [0, 5], [-0.13, 0.13]);
  p.axes({xt:[1, 2, 3, 4], yt:[-0.1, 0, 0.1], xl:'x/`m`', yl:'y/`m`', grid:false});
  p.fn(function(x){ return 0.1 * cos(1.5 * PI - PI * x / 2); }, 'cv'); p.fn(function(x){ return 0.1 * cos(PI - PI * x / 2); }, 'cvdash');
  p.dot(0, 0); vArrow(p, 0, 0, 1, 16);
  var s = new Sch(p.svg); uArrow(s, p.X(3.6), 18, p.X(4.8), 'u = 330 m/s');
  rows(s, 480, 40, ['实线 t = T/4，虚线 t = 0', 'λ = 4 m，ω = 165π rad/s', '原点 t = T/4：y = 0，v > 0', '相位 3π/2 → φ = π', 'y = 0.10cos(165πt − πx/2 + π)'], ['ts', 't', 't', 't', 'tval'], 'start', 28);
})();
(function(){ /* 6-8 */
  var p = new Plot('h6_8', {x:50, y:30, w:380, h:140}, [0, 1.3], [-2.3, 2.3]);
  p.axes({xt:[0.25, 0.5, 0.75, 1], yt:[-2, -1, 0, 1, 2], xl:'x/λ', yl:'y/A', grid:false, xAtBottom:true}); p.hline(0, 'cvthin');
  p.fn(function(x){ return 2 * Math.abs(cos(2 * PI * x)); }, 'cvdash'); p.fn(function(x){ return -2 * Math.abs(cos(2 * PI * x)); }, 'cvdash');
  p.fn(function(x){ return 2 * cos(2 * PI * x); }, 'cv'); p.vline(2 / 3); p.dot(2 / 3, 1); p.text(0.64, 1.25, 'x = 2λ/3：A', 'tval', 'end');
  rows(new Sch(p.svg), 460, 50, ['反射点 x = 0 为波腹', 'y_2 = A cos2π(t/T − x/λ)', '振幅 |2A cos(2πx/λ)|', 'x = 2λ/3：A'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-9 */
  var s = new Sch('h6_9');
  s.line(40, 100, 420, 100, 'cvthin'); s.circ(240, 100, 4, 'node'); s.circ(330, 100, 4, 'node'); s.text(240, 126, 'S_1', 't', 'middle'); s.text(330, 126, 'S_2', 't', 'middle');
  s.dim(240, 70, 330, 70, '3λ/4', 0, -6); s.vec(220, 100, 80, 100, 'acc', '', 0, 0); s.text(150, 90, 'I = 4I_1（加强）', 'tval', 'middle');
  rows(s, 440, 50, ['r_2 − r_1 = 3λ/4', 'φ_2 − φ_1 − 3π/2 = 2kπ', 'φ_2 = φ_1 + 3π/2'], ['t', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-10 */
  var p = new Plot('h6_10', {x:50, y:30, w:380, h:140}, [0, 8], [-2.6, 2.6]);
  p.axes({xt:[2, 4, 6, 8], yt:[-2, 0, 2], xl:'x/`m`', yl:'y/mm', grid:false});
  p.fn(function(x){ return 2 * cos(-PI * x / 2 - PI / 2); }, 'cv'); p.dot(0, 0); vArrow(p, 0, 0, 1, 18);
  var s = new Sch(p.svg); uArrow(s, p.X(6), 18, p.X(7.8), 'u');
  rows(s, 480, 40, ['ω = 200π，λ = 4 m', '原点：平衡位置，v > 0', 'φ = −π/2', 'y = 2×10^{−3}cos(200πt − πx/2 − π/2)'], ['t', 't', 'tval', 'tval'], 'start', 30);
})();
(function(){ /* 6-11 */
  var s = new Sch('h6_11'), S1 = [80, 50], S2 = [80, 170], Pp = [380, 120];
  s.line(S1[0], S1[1], Pp[0], Pp[1], 'cvdash'); s.line(S2[0], S2[1], Pp[0], Pp[1], 'cvdash');
  [S1, S2, Pp].forEach(function(q){ s.circ(q[0], q[1], 4, 'node'); });
  s.text(S1[0] - 8, S1[1] + 4, 'S_1', 't', 'end'); s.text(S2[0] - 8, S2[1] + 4, 'S_2', 't', 'end'); s.text(Pp[0] + 8, Pp[1] + 4, 'P', 't');
  s.text(230, 70, 'r_1 = 3λ', 'ts', 'middle'); s.text(230, 168, 'r_2 = 10λ/3', 'ts', 'middle');
  rows(s, 420, 50, ['频率相同', 'φ_1 − φ_2 − 2π(r_1 − r_2)/λ = 2kπ', 'φ_1 − φ_2 = −2π/3 + 2kπ', '取 4π/3'], ['tval', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-12 */
  var p = new Plot('h6_12', {x:50, y:30, w:380, h:140}, [0, 250], [-1.3, 1.3]);
  p.axes({xt:[50, 100, 150, 200], yt:[-1, 0, 0.707, 1], xl:'x/`m`', yl:'y/A', grid:false, yf:function(v){ return v === 0.707 ? '√2/2' : String(v); }});
  p.fn(function(x){ return cos(-2 * PI * x / 200 - PI / 4); }, 'cv');
  p.dot(0, 0.707); vArrow(p, 0, 0.707, 1, 16);
  var xp = 200 * (1 + 1 / 24); var yp = cos(-2 * PI * xp / 200 - PI / 4); p.dot(xp, yp); vArrow(p, xp, yp, 1, 16); p.text(xp + 6, yp - 0.18, 'P', 't');
  p.dot(100, cos(-PI - PI / 4)); p.text(104, cos(-PI - PI / 4) - 0.2, 'x = 100 m', 'ts');
  var s = new Sch(p.svg); uArrow(s, p.X(170), 18, p.X(240), 'u');
  rows(s, 480, 40, ['ν = 250 Hz，λ = 200 m', 'O：x_0 = √2A/2，v_0 > 0', 'φ = −π/4', 'x = 100 m 处与 O 反相'], ['t', 't', 'tval', 'ts'], 'start', 30);
})();
(function(){ /* 6-13 */
  var s = new Sch('h6_13');
  s.vec(40, 100, 440, 100, 'ink', 'x', 446, 105);
  s.circ(180, 100, 4, 'node'); s.circ(330, 100, 4, 'node'); s.text(180, 126, 'B', 't', 'middle'); s.text(330, 126, 'A', 't', 'middle');
  s.dim(180, 70, 330, 70, '5 m = λ/2', 0, -6); uArrow(s, 300, 44, 220, 'u = 20 m/s');
  rows(s, 460, 40, ['ω = 4π，λ = 10 m', 'A 为原点：', 'y = 0.03cos4π(t + x/20)', 'B 为原点：', 'y = 0.03cos[4π(t + x/20) − π]'], ['t', 'ts', 'tval', 'ts', 'tval'], 'start', 28);
})();
(function(){ /* 6-14 */
  var s = new Sch('h6_14'), C = [140, 120], k = 300;
  circ(s, C[0], C[1], 100, 'cvdash'); s.line(C[0] - 110, C[1], C[0] + 116, C[1], 'axis'); s.pt(C[0], C[1]);
  var a1 = [C[0] + 0.3 * k, C[1]], a2 = P(C[0], C[1], 0.2 * k, -135), sum = [a1[0] + (a2[0] - C[0]), a1[1] + (a2[1] - C[1])];
  s.vec(C[0], C[1], a1[0], a1[1], 'blue', 'A_1 = 0.30', a1[0] - 10, a1[1] - 10, 'end');
  s.vec(C[0], C[1], a2[0], a2[1], 'red', 'A_2 = 0.20', a2[0] - 6, a2[1] + 16, 'end');
  s.line(a1[0], a1[1], sum[0], sum[1], 'cvdash'); s.vec(C[0], C[1], sum[0], sum[1], 'acc', 'A = 0.212', sum[0] + 8, sum[1] + 12);
  s.angle(C[0], C[1], 24, -135, 0, '');
  rows(s, 300, 40, ['λ = 8 m，r_1 = 12 m，r_2 = 14 m', 'φ_2 − φ_1 = −π/4', 'Δφ = −π/4 − 2π·2/8 = −3π/4', 'A = √(0.09 + 0.04 − 0.085) = 0.212 m'], ['t', 't', 't', 'tval'], 'start', 30);
})();
(function(){ /* 6-15 */
  var s = new Sch('h6_15');
  rect(s, 40, 70, 300, 60, 'glass'); mk('ellipse', {cx:160, cy:100, rx:10, ry:30, class:'film'}, s.g); mk('ellipse', {cx:300, cy:100, rx:10, ry:30, class:'film'}, s.g);
  s.text(160, 60, 'S = 3.00×10^{−2} m^{2}', 'ts', 'middle'); s.vec(180, 150, 280, 150, 'acc', 'u = 340 m/s', 230, 172, 'middle');
  s.dim(160, 186, 300, 186, 'uΔt', 0, 16);
  rows(s, 380, 40, ['P = W/t = 2.70×10^{−3} W', 'I = P/S = 9.00×10^{−2} W/m^{2}', 'w = I/u = 2.65×10^{−4} J/m^{3}'], ['tval', 'tval', 'tval'], 'start', 32);
})();
(function(){ /* 6-16 */
  var p = new Plot('h6_16', {x:50, y:30, w:420, h:150}, [0, 1.85], [-2.4, 2.4]);
  p.axes({xt:[0.25, 0.75, 1.25, 1.5], yt:[-2, 0, 2], xl:'x/λ', yl:'y/A', grid:false, xAtBottom:true}); p.hline(0, 'cvthin');
  p.fn(function(x){ return 2 * Math.abs(cos(2 * PI * x)); }, 'cvdash', 0, 1.75); p.fn(function(x){ return -2 * Math.abs(cos(2 * PI * x)); }, 'cvdash', 0, 1.75);
  p.fn(function(x){ return 2 * cos(2 * PI * x); }, 'cv', 0, 1.75);
  var s = new Sch(p.svg); wall(s, p.X(1.75) + 4, 36, 174, false); s.text(p.X(1.75) + 14, 30, 'M（波密）', 't');
  p.dot(1.5, -2); p.text(1.42, -2.2, 'P：波腹', 'tval', 'end'); p.text(0.03, -2.25, 'O', 't');
  rows(s, 520, 50, ['O′ 处为波节', 'y = 2A cos(2πx/λ)·', '　cos(ωt + π/2)', 'y_P = 2A cos(ωt − π/2)'], ['t', 't', 't', 'tval'], 'start', 30);
})();

(function(){
  var s = new Sch('cancelAtP');
  [0,1,2].forEach(function(i){
    var x=90+180*i,amp=[-36,36,0][i],points=[];
    s.text(x,19,['第一列波','第二列波','合振动'][i],'tb','middle');
    s.line(x-70,78,x+70,78,'cvdash');
    for(var j=0;j<=100;j++) points.push([x-70+j*1.4,78+amp*Math.cos(2*PI*j/100)].join(','));
    mk('polyline',{points:points.join(' '),class:['arr-blue','arr-red','arr-green'][i],style:'fill:none'},s.g);
    s.text(x,141,['y_1 = cos ωt','y_2 = −cos ωt','y_1 + y_2 = 0'][i],'tval','middle');
  });
})();
initPage(14);
})();

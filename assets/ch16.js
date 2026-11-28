/* 第 16 章 光的干涉：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin;
function rect(s, x, y, w, h, cls){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body'}, s.g); }
function circ(s, cx, cy, r, cls, st){ return mk('circle', {cx:cx, cy:cy, r:r, class:cls || 'w', style:st || null}, s.g); }
function ray(s, pts, cls, head){ var el = mk('polyline', {points:pts.map(function(p){ return p.join(','); }).join(' '), class:cls || 'ray', 'marker-end':head ? s.mk[cls === 'ray2' ? 'blue' : 'red'] : null}, s.g); return el; }
/* bright/dark fringe strip: f(x) gives intensity 0..1 */
function fringes(s, x0, y0, w, h, f, n, vertical){
  n = n || 120;
  for (var i = 0; i < n; i++){ var t = (i + 0.5) / n, I = f(t), g = Math.round(255 - 215 * I);
    if (vertical) mk('rect', {x:x0, y:y0 + t * h - h / n / 2, width:w, height:h / n + 0.6, style:'fill:rgb(' + (255 - Math.round(60 * I)) + ',' + (255 - Math.round(150 * (1 - I)) - Math.round(40 * I)) + ',' + g + ');fill:hsl(45,' + Math.round(90 * I) + '%,' + Math.round(18 + 62 * I) + '%)'}, s.g);
    else mk('rect', {x:x0 + t * w - w / n / 2, y:y0, width:w / n + 0.6, height:h, style:'fill:hsl(45,' + Math.round(90 * I) + '%,' + Math.round(18 + 62 * I) + '%)'}, s.g); }
  mk('rect', {x:x0, y:y0, width:w, height:h, class:'w', style:'fill:none;stroke-width:1'}, s.g);
}

/* ---------- coherent vs incoherent ---------- */
(function(){
  var p = new Plot('cohF', {x:50, y:24, w:470, h:150}, [-3, 3], [0, 5.2]);
  p.axes({xt:[-2, -1, 0, 1, 2], yt:[0, 2, 4], xl:'x/Δx', yl:'I/I_0', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return 4 * Math.pow(cos(PI * x), 2); }, 'cv'); p.hline(2); p.fn(function(){ return 2; }, 'cv3');
  p.text(-2.9, 4.75, '相干：0 ~ 4I_0（绿）', 'tval'); p.text(0.4, 4.75, '非相干：2I_0（红）', 'tred');
  rows(new Sch(p.svg), 540, 60, ['I_1 = I_2 = I_0', '平均都是 2I_0', '能量守恒'], ['t', 't', 'ts'], 'start', 28);
})();

/* ---------- Young ---------- */
(function(){
  var s = new Sch('youngF'), S1 = [110, 100], S2 = [110, 160], O = [380, 130], Pp = [380, 72];
  s.line(110, 20, 110, 92, 'w2'); s.line(110, 108, 110, 152, 'w2'); s.line(110, 168, 110, 240, 'w2');
  s.text(102, 104, 'S_1', 't', 'end'); s.text(102, 164, 'S_2', 't', 'end');
  s.text(50, 134, 'S', 't', 'end'); s.circ(56, 130, 3, 'dot');
  s.line(380, 20, 380, 240, 'w2'); s.line(110, 130, 380, 130, 'cvdash'); s.text(372, 148, 'O', 't', 'end');
  ray(s, [S1, Pp], 'ray'); ray(s, [S2, Pp], 'ray2'); s.circ(Pp[0], Pp[1], 3.5, 'node'); s.text(384, 70, 'P', 't');
  var f = [S1[0] + 3.2, S1[1] + 59.9 - 60 + 3.2 * 58 / 270]; s.line(S1[0], S1[1], 113.8, 159.7, 'cvdash');
  s.text(118, 178, 'δ = d sinθ', 'ts');
  s.text(240, 74, 'r_1', 'tred', 'middle'); s.text(220, 142, 'r_2', 'tblue', 'middle');
  s.dim(88, 100, 88, 160, 'd', -6, 5, 'end'); s.dim(110, 230, 380, 230, 'D', 0, -6); s.dim(398, 72, 398, 130, 'x', 6, 5, 'start');
  var p = new Plot(s.svg, {x:450, y:20, w:120, h:220}, [0, 4.4], [-10, 10]);
  for (var k = -2; k <= 2; k++) s.text(p.X(4.3) + 6, p.Y(k * 3) + 4, (k ? (k > 0 ? '+' : '') + k : '0') + ' 级', 'ts');
  var d = ''; for (var i = 0; i <= 300; i++){ var y = -10 + 20 * i / 300, I = 4 * Math.pow(cos(PI * y / 3), 2); d += (i ? 'L' : 'M') + p.X(I).toFixed(1) + ',' + p.Y(y).toFixed(1); }
  s.path(d, 'cv'); s.line(p.X(0), p.Y(-10), p.X(0), p.Y(10), 'axis');
  s.text(500, 254, 'Δx = 3 mm', 'tval');
  s.text(320, 254, 'λ = 600 nm，d = 0.20 mm，D = 1.0 m', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 264');
})();

/* ---------- Lloyd mirror ---------- */
(function(){
  var s = new Sch('lloydF'), S1 = [60, 70], S2 = [60, 150], L = [520, 110];
  rect(s, 200, 110, 320, 8, 'glass'); s.text(360, 136, '平面镜', 'ts', 'middle');
  s.circ(S1[0], S1[1], 4, 'dot'); s.text(S1[0] - 8, S1[1] + 4, 'S_1', 't', 'end');
  mk('circle', {cx:S2[0], cy:S2[1], r:4, style:'fill:none;stroke:var(--red);stroke-width:1.5'}, s.g); s.text(S2[0] - 8, S2[1] + 4, 'S_2（虚）', 'ts', 'end');
  s.line(60, 110, 200, 110, 'cvdash');
  s.line(520, 20, 520, 200, 'w2');
  ray(s, [S1, [520, 40]], 'ray'); ray(s, [S1, [330, 110], [520, 70]], 'ray2'); s.line(330, 110, S2[0], S2[1], 'cvdash');
  ray(s, [S1, [520, 100]], 'ray'); ray(s, [S1, [480, 110], [520, 102]], 'ray2');
  s.circ(L[0], L[1], 4, 'node'); s.text(L[0] + 8, L[1] + 18, 'L：暗纹', 'tval');
  rows(s, 540, 50, ['几何路程相等', '反射光多 λ/2', '→ 暗纹'], ['ts', 'ts', 'tval'], 'start', 24);
})();

/* ---------- example 16-1 ---------- */
(function(){
  var s = new Sch('ex1F'), S0 = [40, 150], S1 = [160, 100], S2 = [160, 160], O = [420, 130], Z = [420, 70];
  s.line(160, 20, 160, 92, 'w2'); s.line(160, 108, 160, 152, 'w2'); s.line(160, 168, 160, 230, 'w2'); s.line(420, 20, 420, 230, 'w2');
  s.circ(S0[0], S0[1], 4, 'dot'); s.text(S0[0] - 6, S0[1] + 18, 'S_0', 't', 'end');
  ray(s, [S0, S1, Z], 'ray'); ray(s, [S0, S2, Z], 'ray2');
  s.text(96, 116, 'l_1', 'tred', 'middle'); s.text(96, 168, 'l_2', 'tblue', 'middle'); s.text(300, 72, 'r_1', 'tred'); s.text(300, 132, 'r_2', 'tblue');
  s.text(166, 90, 'S_1', 't'); s.text(166, 180, 'S_2', 't');
  s.line(160, 130, 420, 130, 'cvdash'); s.text(428, 134, 'O', 't'); s.circ(Z[0], Z[1], 4, 'node'); s.text(428, 74, '零级明纹', 'tval');
  s.dim(408, 70, 408, 130, 'x_0', -6, 5, 'end');
  rows(s, 480, 110, ['l_1 − l_2 = 3λ', 'δ = xd/D − 3λ', 'x_0 = 3λD/d', 'λ = 600 nm，d = 0.2 mm，D = 1 m：', 'x_0 = 9 mm，Δx = 3 mm'], ['t', 't', 't', 'ts', 'tval'], 'start', 28);
})();

/* ---------- optical path ---------- */
(function(){
  var s = new Sch('opF');
  ray(s, [[40, 60], [340, 60]], 'ray', true); ray(s, [[40, 130], [340, 130]], 'ray2', true);
  rect(s, 140, 105, 100, 50, 'glass'); s.text(190, 175, 't = 1 mm，n = 1.5', 'ts', 'middle');
  s.dim(40, 30, 340, 30, '几何路程都是 3 mm', 0, -6);
  rows(s, 380, 50, ['光程：上 3.0 mm，下 3.5 mm', 'δ = (n − 1)t = 0.5 mm', 'λ = 600 nm：', 'δ/λ = 833'], ['t', 'tval', 'ts', 'tval'], 'start', 30);
})();

/* ---------- thin film ---------- */
(function(){
  var s = new Sch('filmF'), y1 = 110, y2 = 190, i = 32 * D, n = 1.33, g = Math.asin(sin(i) / n);
  rect(s, 40, y1, 360, y2 - y1, 'film');
  s.text(300, y1 - 8, 'n_1 = 1（空气）', 'ts'); s.text(50, y2 - 10, 'n = 1.33', 't'); s.text(50, y2 + 20, 'n_2 = 1（空气）', 'ts');
  var A = [140, y1], C = [A[0] + (y2 - y1) * Math.tan(g), y2], B = [C[0] + (y2 - y1) * Math.tan(g), y1];
  var inc = [A[0] - 100 * sin(i), A[1] - 100 * cos(i)];
  ray(s, [inc, A], 'ray', false);
  ray(s, [A, [A[0] + 110 * sin(i), A[1] - 110 * cos(i)]], 'ray', true); s.text(A[0] + 110 * sin(i) + 4, A[1] - 110 * cos(i) + 2, '1', 'tred');
  ray(s, [A, C, B, [B[0] + 110 * sin(i), B[1] - 110 * cos(i)]], 'ray2', true); s.text(B[0] + 110 * sin(i) + 4, B[1] - 110 * cos(i) + 2, '2', 'tblue');
  var Dp = [B[0] - (B[0] - A[0]) * Math.pow(sin(i), 2), 0]; Dp[1] = A[1] - (Dp[0] - A[0]) / Math.tan(i);
  s.line(B[0], B[1], Dp[0], Dp[1], 'cvdash');
  s.text(A[0] - 6, A[1] + 16, 'A', 't', 'end'); s.text(C[0], C[1] + 16, 'C', 't', 'middle'); s.text(B[0] + 6, B[1] + 16, 'B', 't'); s.text(Dp[0] - 6, Dp[1], 'D', 't', 'end');
  s.line(A[0], A[1] - 60, A[0], A[1] + 30, 'cvthin'); s.angle(A[0], A[1], 30, 90, 90 + i / D, 'i');
  s.dim(380, y1, 380, y2, 'd', 6, 5, 'start');
  rows(s, 430, 40, ['上表面反射：有半波损失', '下表面反射：没有', 'δ = 2d√(n^{2} − n_1^{2}sin^{2}i) + λ/2', '正入射，d = 320 nm：', 'δ = 851 nm + λ/2 = kλ', 'k = 2：λ = 567 nm（黄绿）'], ['ts', 'ts', 't', 'ts', 't', 'tval'], 'start', 28);
})();

/* ---------- example 16-2 ---------- */
(function(){
  var s = new Sch('ex2F'), S1 = [120, 100], S2 = [120, 160], Z0 = [400, 130], Z1 = [400, 186];
  s.line(120, 20, 120, 92, 'w2'); s.line(120, 108, 120, 152, 'w2'); s.line(120, 168, 120, 230, 'w2'); s.line(400, 20, 400, 230, 'w2');
  rect(s, 124, 150, 14, 20, 'glass'); s.text(148, 186, 'd，n', 'ts');
  s.text(112, 104, 'S_1', 't', 'end'); s.text(112, 164, 'S_2', 't', 'end');
  ray(s, [S1, Z1], 'ray'); ray(s, [S2, Z1], 'ray2');
  s.circ(Z0[0], Z0[1], 4, 'body'); s.text(408, 134, '原零级', 'ts');
  s.circ(Z1[0], Z1[1], 4, 'node'); s.text(408, 190, '新零级（原 −k 级）', 'tval');
  s.vec(414, 142, 414, 176, 'acc', '', 0, 0);
  rows(s, 470, 30, ['δ = r_2 − r_1 + (n − 1)d', '零级：r_2 − r_1 = −(n − 1)d', '条纹向 S_2 一侧移 k 条', 'd = kλ/(n − 1)', 'n = 1.5，λ = 600 nm，k = 5：', 'd = 6 μm'], ['t', 't', 't', 'tval', 'ts', 'tval'], 'start', 26);
  s.svg.setAttribute('viewBox', '0 0 640 240');
})();

/* ---------- equal-inclination rings ---------- */
(function(){
  var s = new Sch('eqiF'), C = [130, 115];
  mk('rect', {x:C[0] - 105, y:C[1] - 105, width:210, height:210, rx:8, style:'fill:hsl(45,40%,18%)'}, s.g);
  /* bright rings: 2d sqrt(n^2 - sin^2 i) + λ/2 = kλ ; radius ∝ sin i (lens) */
  var dd = 6000, nn = 1.33, lam = 600;
  for (var k = 27; k >= 1; k--){ var c = (k * lam - lam / 2) / (2 * dd); if (c > nn) continue; var si2 = nn * nn - c * c; if (si2 < 0 || si2 > 1) continue; var r = Math.sqrt(si2) * 100;
    circ(s, C[0], C[1], r, null, 'fill:none;stroke:hsl(45,95%,70%);stroke-width:3'); }
  s.text(C[0], 236, '内疏外密，中心级次最高', 'ts', 'middle');
  var p = new Plot(s.svg, {x:330, y:30, w:270, h:150}, [0, 1], [18, 28]);
  p.axes({xt:[0, 0.25, 0.5, 0.75, 1], yt:[19, 22, 25, 27], xl:'sin i', yl:'δ/λ', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return (2 * dd * Math.sqrt(nn * nn - x * x) + lam / 2) / lam; }, 'cv');
  [27, 26, 25, 24, 23, 22, 21, 20, 19].forEach(function(k){ p.hline(k); });
  p.text(0.12, 27.45, '中心 27.1λ', 'tval');
})();

/* ---------- example 16-3 ---------- */
(function(){
  var s = new Sch('ex3F');
  rect(s, 40, 90, 360, 60, 'film'); rect(s, 40, 150, 360, 50, 'glass');
  s.text(50, 80, '空气 n_1 = 1.0', 'ts'); s.text(60, 126, 'MgF_2 n_2 = 1.38', 't'); s.text(60, 182, '玻璃 n_3 = 1.50', 't');
  ray(s, [[200, 30], [200, 90]], 'ray', true); ray(s, [[214, 90], [214, 30]], 'ray', true); ray(s, [[200, 90], [200, 150], [228, 150], [228, 30]], 'ray2', true);
  s.text(196, 26, 'λ', 't', 'end'); s.text(214, 22, 'Ⅰ', 'tred', 'middle'); s.text(232, 22, 'Ⅱ', 'tblue');
  s.text(240, 86, '有 λ/2', 'tred'); s.text(240, 166, '有 λ/2', 'tblue'); s.dim(380, 90, 380, 150, 'd', 6, 5, 'start');
  rows(s, 430, 50, ['两次都有半波损失，抵消', 'δ = 2n_2d = (2k + 1)λ/2', 'd_{min} = λ/(4n_2)', '= 550/(4×1.38) = 100 nm'], ['ts', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- wedge ---------- */
(function(){
  var s = new Sch('wedgeF'), x0 = 40, x1 = 380, y = 170, H = 70;
  mk('polygon', {points:[[x0, y], [x1, y], [x1, y - H]].map(function(p){ return p.join(','); }).join(' '), class:'zone'}, s.g);
  s.line(x0 - 10, y, x1 + 20, y, 'w2'); s.line(x0, y, x1 + 10, y - H - 2, 'w2'); s.line(x1, y, x1, y - H, 'w'); s.text(x1 + 6, y - 20, '细丝', 'ts');
  var l = 60; for (var k = 0; k <= 5; k++){ var x = x0 + k * l; s.line(x, y, x, y - H * (x - x0) / (x1 - x0), 'cvdash'); }
  s.angle(x0, y, 40, 0, 11.6, 'θ'); s.text(x0 - 4, y + 18, '棱边（暗纹）', 'ts');
  s.dim(x0 + 2 * l, y + 16, x0 + 3 * l, y + 16, 'l = 3.0 mm', 0, 16);
  s.text(x0 + 3 * l + 6, y - H * 3 * l / (x1 - x0) / 2 + 4, 'Δd', 'ts');
  fringes(s, 430, 40, 180, 60, function(t){ return Math.pow(sin(PI * t * 3), 2); });
  s.text(520, 120, '反射光：平行于棱边的等距直条纹', 'ts', 'middle');
  rows(s, 430, 150, ['空气，λ = 600 nm', 'θ = 1.0×10^{−4} rad', 'Δd = λ/2 = 300 nm', 'l = λ/(2θ) = 3.0 mm'], ['t', 't', 'tval', 'tval'], 'start', 24);
})();

/* ---------- example 16-4 ---------- */
(function(){
  var s = new Sch('ex4F'), x0 = 40, y = 170;
  mk('polygon', {points:[[x0, y], [380, y], [380, 70]].map(function(p){ return p.join(','); }).join(' '), class:'film'}, s.g);
  s.text(320, 140, 'n = 1.4', 't'); s.text(120, 120, '空气', 'ts'); s.text(320, 190, '空气', 'ts');
  var xa = 200, xb = 280, ya = y - 100 * (xa - x0) / 340, yb = y - 100 * (xb - x0) / 340;
  s.line(xa, y, xa, ya, 'cvdash'); s.line(xb, y, xb, yb, 'cvdash'); s.text(xa - 4, y - 10, 'd_k', 'ts', 'end'); s.text(xb + 4, y - 10, 'd_{k+1}', 'ts');
  s.dim(xa, ya - 14, xb, yb - 14, 'l = 0.25 cm', -10, -8, 'end'); s.angle(x0, y, 40, 0, 16.4, 'θ');
  rows(s, 420, 50, ['d_{k+1} − d_k = λ/(2n)', 'l sinθ = λ/(2n)', 'sinθ = 700 nm/(2×1.4×0.25 cm)', 'θ = 1.0×10^{−4} rad'], ['t', 't', 't', 'tval'], 'start', 30);
})();

/* ---------- flatness test ---------- */
(function(){
  var s = new Sch('flatF');
  var d = ''; for (var k = 0; k < 5; k++){ var x = 70 + k * 50; d = 'M ' + x + ' 30'; for (var y = 30; y <= 190; y += 4){ var dip = Math.exp(-Math.pow((y - 110) / 18, 2)) * 12.5; d += ' L ' + (x - dip).toFixed(1) + ' ' + y; } s.path(d, 'cv'); }
  s.dim(220 - 12.5, 205, 220, 205, 'a', 0, 16); s.dim(220, 222, 270, 222, 'b', 0, 16);
  s.text(40, 110, '棱边 ←', 'ts', 'end');
  s.line(380, 150, 620, 150, 'w2'); s.path('M 470 150 Q 500 168 530 150', 'w'); s.text(500, 184, '下凹 Δh', 'ts', 'middle');
  s.line(380, 150, 620, 110, 'w'); s.text(400, 120, '标准平板', 'ts');
  rows(s, 380, 30, ['条纹弯向棱边 → 工件下凹', 'Δh = (a/b)·λ/2', 'a/b = 1/4，λ = 600 nm：Δh = 75 nm'], ['t', 't', 'tval'], 'start', 22);
})();

/* ---------- Newton's rings ---------- */
(function(){
  var s = new Sch('newtonF'), cx = 160, yb = 190, R = 400, r0 = 120, yl = yb - (R - Math.sqrt(R * R - r0 * r0));
  rect(s, 30, yb, 260, 20, 'glass');
  mk('path', {d:'M ' + (cx - r0) + ' ' + yl.toFixed(1) + ' A ' + R + ' ' + R + ' 0 0 0 ' + (cx + r0) + ' ' + yl.toFixed(1) + ' L ' + (cx + r0) + ' ' + (yl - 26).toFixed(1) + ' L ' + (cx - r0) + ' ' + (yl - 26).toFixed(1) + ' Z', class:'glass'}, s.g);
  s.line(cx, yb, cx, 20, 'cvdash'); s.text(cx + 6, 30, 'R', 't');
  var rr = 90, dd = R - Math.sqrt(R * R - rr * rr); s.line(cx, yb - R + 230 > 20 ? 20 : 20, cx + rr, yb - dd, 'dim');
  s.line(cx, yb - 6, cx + rr, yb - 6, 'cvdash'); s.text(cx + rr / 2, yb - 10, 'r', 'ts', 'middle');
  s.dim(cx + rr + 16, yb - dd, cx + rr + 16, yb, 'd', 6, 5, 'start');
  s.text(40, 236, 'r^{2} = 2Rd − d^{2} ≈ 2Rd', 'tval');
  var C = [470, 120]; mk('rect', {x:C[0] - 110, y:C[1] - 110, width:220, height:220, rx:8, style:'fill:hsl(45,85%,72%)'}, s.g);
  for (var k = 0; k <= 8; k++){ var r = Math.sqrt(k * 589e-9 * 1) * 1000 * 45; if (k === 0) circ(s, C[0], C[1], 9, null, 'fill:hsl(45,40%,18%)'); else circ(s, C[0], C[1], r, null, 'fill:none;stroke:hsl(45,40%,18%);stroke-width:' + Math.max(2, 7 - k * 0.6)); }
  s.text(C[0], 248, '暗环半径（mm）：0、0.77、1.09、1.33、1.53…', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 256');
})();

/* ---------- lens raised ---------- */
(function(){
  var s = new Sch('exNF'), cx = 160, yb = 190, R = 400, r0 = 120, d0 = 22, yl = yb - d0 - (R - Math.sqrt(R * R - r0 * r0));
  rect(s, 30, yb, 260, 20, 'glass');
  mk('path', {d:'M ' + (cx - r0) + ' ' + yl.toFixed(1) + ' A ' + R + ' ' + R + ' 0 0 0 ' + (cx + r0) + ' ' + yl.toFixed(1) + ' L ' + (cx + r0) + ' ' + (yl - 26).toFixed(1) + ' L ' + (cx - r0) + ' ' + (yl - 26).toFixed(1) + ' Z', class:'glass'}, s.g);
  s.dim(cx - 10, yb - d0, cx - 10, yb, 'd_0', -6, 5, 'end');
  var rr = 90, dd = R - Math.sqrt(R * R - rr * rr); s.dim(cx + rr + 16, yb - d0 - dd, cx + rr + 16, yb - d0, 'd′', 6, 5, 'start');
  s.line(cx + rr, yb - d0 - dd, cx + rr, yb, 'cvdash'); s.text(cx + rr + 4, yb + 34, 'd = d_0 + d′', 'ts');
  s.vec(cx - 70, yl - 40, cx - 70, yl - 70, 'violet', '上移', cx - 64, yl - 56);
  rows(s, 320, 40, ['d′ = r^{2}/(2R)', '暗环：2d_0 + r^{2}/R = kλ', 'r = √[R(kλ − 2d_0)]，k > 2d_0/λ', '明环：r = √[R((2k−1)λ/2 − 2d_0)]', 'R = 1 m，λ = 589 nm，d_0 = λ/2：', '最内暗环 k = 2，r = 0.77 mm'], ['t', 't', 'tval', 't', 'ts', 'tval'], 'start', 28);
})();

/* ---------- Michelson ---------- */
(function(){
  var s = new Sch('michF'), G = [200, 150];
  mk('line', {x1:G[0] - 22, y1:G[1] + 22, x2:G[0] + 22, y2:G[1] - 22, style:'stroke:var(--ink);stroke-width:4;opacity:.6'}, s.g); s.text(G[0] + 16, G[1] + 30, 'G_1', 't');
  mk('line', {x1:G[0] - 16, y1:G[1] - 62, x2:G[0] + 16, y2:G[1] - 94, style:'stroke:var(--muted);stroke-width:4;opacity:.6'}, s.g); s.text(G[0] + 22, G[1] - 80, 'G_2', 'ts');
  s.line(G[0] - 25, 22, G[0] + 25, 22, 'w2'); s.text(G[0] + 30, 26, 'M_2（固定）', 't');
  s.line(380, G[1] - 25, 380, G[1] + 25, 'w2'); s.text(380, G[1] - 32, 'M_1（可动）', 't', 'middle');
  s.line(410, G[1] - 25, 410, G[1] + 25, 'lp'); s.dim(380, G[1] + 40, 410, G[1] + 40, 'Δd', 0, 16);
  s.circ(40, G[1], 6, 'dot'); s.text(40, G[1] + 22, 'S', 't', 'middle');
  ray(s, [[46, G[1]], G], 'ray', true); ray(s, [G, [376, G[1]]], 'ray', true); ray(s, [[G[0] + 6, G[1] - 4], [G[0] + 6, 26]], 'ray2', true);
  ray(s, [[G[0] - 6, 26], [G[0] - 6, 240]], 'ray2', true); ray(s, [[376, G[1] + 6], [G[0] + 6, G[1] + 6], [G[0] + 6, 240]], 'ray', true);
  s.text(G[0], 254, 'E（观察）', 't', 'middle');
  rows(s, 450, 50, ['M_1 移 Δd：', '光程差变 2Δd = Nλ', 'λ = 628.9 nm，N = 2048', 'Δd = Nλ/2 = 0.644 mm'], ['t', 't', 't', 'tval'], 'start', 30);
  s.svg.setAttribute('viewBox', '0 0 640 264');
})();

initPage(16);
})();

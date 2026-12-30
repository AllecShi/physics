/* 第 18 章 光的偏振：全部配图 */
(function(){
var PI = Math.PI, D = PI / 180, cos = Math.cos, sin = Math.sin, tan = Math.tan;
function rect(s, x, y, w, h, cls, st){ return mk('rect', {x:x, y:y, width:w, height:h, class:cls || 'body', style:st || null}, s.g); }
function ray(s, A, B, head, cls){ return mk('line', {x1:A[0], y1:A[1], x2:B[0], y2:B[1], class:cls || 'w', 'marker-end':head === false ? null : s.mk.ink}, s.g); }
/* vibration marks along A→B: '|' = in the page (short green bar across the ray), 'd' = out of the page (green dot), '/' = tilted bar */
function pm(s, A, B, pat, o){
  o = o || {}; var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, wx = -uy, wy = ux, n = pat.length, a0 = o.a0 === undefined ? 0.12 : o.a0, a1 = o.a1 === undefined ? 0.82 : o.a1, h = o.h || 7;
  for (var j = 0; j < n; j++){ var t = a0 + (a1 - a0) * (n === 1 ? 0.5 : j / (n - 1)), x = A[0] + dx * t, y = A[1] + dy * t, c = pat[j];
    if (c === '|') mk('line', {x1:x - wx * h, y1:y - wy * h, x2:x + wx * h, y2:y + wy * h, class:'arr-green'}, s.g);
    else if (c === 'd') mk('circle', {cx:x, cy:y, r:3, class:'mk-green'}, s.g);
    else if (c === '/'){ var ta = o.tilt || 60; mk('line', {x1:x - h * sin(ta * D), y1:y + h * cos(ta * D), x2:x + h * sin(ta * D), y2:y - h * cos(ta * D), class:'arr-green'}, s.g); } }
}
/* double-headed arrow (a direction of vibration or a polariser axis) */
function dbl(s, x1, y1, x2, y2, col){ mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'arr-' + (col || 'green'), 'marker-start':s.mk[col || 'green'], 'marker-end':s.mk[col || 'green']}, s.g); }
/* a polariser seen face-on, its axis at angle a (degrees from vertical, clockwise positive) */
function polar(s, x, y, r, a, lab){
  mk('circle', {cx:x, cy:y, r:r, class:'glass', style:'fill-opacity:.55'}, s.g);
  var k = r - 6; dbl(s, x - k * sin(a * D), y + k * cos(a * D), x + k * sin(a * D), y - k * cos(a * D), 'ink');
  if (lab) s.text(x, y - r - 8, lab, 't', 'middle');
}
/* interface with normal, rays from I; angles in degrees from the normal */
function iface(s, I, x0, x1, yb){ rect(s, x0, I[1], x1 - x0, yb - I[1], 'glass', 'fill-opacity:.5;stroke:none'); s.line(x0, I[1], x1, I[1], 'w'); }
function from(I, a, L, down){ return down ? [I[0] + L * sin(a * D), I[1] + L * cos(a * D)] : [I[0] + L * sin(a * D), I[1] - L * cos(a * D)]; }
function incPt(I, a, L){ return [I[0] - L * sin(a * D), I[1] - L * cos(a * D)]; }
function rightMark(s, I, u, v, k){ k = k || 11; mk('polyline', {points:[[I[0] + k * u[0], I[1] + k * u[1]], [I[0] + k * u[0] + k * v[0], I[1] + k * u[1] + k * v[1]], [I[0] + k * v[0], I[1] + k * v[1]]].map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), class:'w', style:'stroke-width:1.2'}, s.g); }
function fres(i, n){ var g = Math.asin(sin(i) / n), ci = cos(i), cg = cos(g), rs = (ci - n * cg) / (ci + n * cg), rp = (n * ci - cg) / (n * ci + cg); return [rs * rs, rp * rp]; }

/* ---------- transverse wave through slits ---------- */
(function(){
  var s = new Sch('transF'), y0 = 70, A = 22;
  function frame(x, y, h, vert){ rect(s, x - 14, y - h / 2, 28, h, 'body'); if (vert) rect(s, x - 3, y - h / 2 + 8, 6, h - 16, 'zone'); else rect(s, x - 11, y - 3, 22, 6, 'zone'); }
  frame(150, y0, 86, true); frame(330, y0, 86, false);
  var d = ''; for (var x = 20; x <= 330; x += 2) d += (x === 20 ? 'M' : 'L') + x + ',' + (y0 - A * sin((x - 20) / 24)).toFixed(1); s.path(d, 'cv');
  s.line(344, y0, 450, y0, 'cvthin');
  s.text(80, 14, '振幅 A，竖直振动', 'ts', 'middle'); s.text(240, 14, '通过竖缝：振幅仍为 A', 'tval', 'middle'); s.text(400, 54, '横缝后：0', 'tred', 'middle');
  frame(150, 170, 60, true); frame(330, 170, 60, false);
  var xs = [], x2 = 20; while (x2 < 450){ xs.push(x2); x2 += 7 + 5 * sin(x2 / 14); }
  xs.forEach(function(x){ s.line(x, 162, x, 178, 'w'); });
  s.text(240, 212, '纵波：沿传播方向振动，两种狭缝都能通过', 'ts', 'middle');
  rows(s, 476, 70, ['横波有偏振性', '纵波没有偏振性', '光能被转过 90° 的', '偏振片挡住', '→ 光是横波'], ['t', 't', 'ts', 'ts', 'tval'], 'start', 26);
  s.svg.setAttribute('viewBox', '0 0 640 224');
})();

/* ---------- notation ---------- */
(function(){
  var s = new Sch('notationF'), y0 = 46;
  ray(s, [30, y0], [330, y0]);
  var d = ''; for (var x = 40; x <= 300; x += 2) d += (x === 40 ? 'M' : 'L') + x + ',' + (y0 - 26 * sin((x - 40) / 260 * 4 * PI)).toFixed(1); s.path(d, 'cvthin');
  for (var x2 = 50; x2 <= 296; x2 += 16){ var v = -26 * sin((x2 - 40) / 260 * 4 * PI); if (Math.abs(v) > 6) s.arrow(x2, y0, x2, y0 + v, '', 'green'); }
  s.text(102, y0 - 32, 'E', 'tgreen', 'middle'); s.text(350, y0 + 5, '纸面内振动的线偏振光（振动面即纸面）', 'ts');
  [['||||||||', '线偏振光：振动在纸面内'], ['dddddddd', '线偏振光：振动垂直纸面'], ['|d|d|d|d', '自然光：两个方向一样强'], ['|||d|||d', '部分偏振光：纸面内占优（6 : 2）']].forEach(function(r, i){
    var y = 110 + i * 32; ray(s, [40, y], [330, y]); pm(s, [40, y], [330, y], r[0], {a0:0.1, a1:0.85}); s.text(350, y + 5, r[1], 'ts'); });
  s.svg.setAttribute('viewBox', '0 0 640 230');
})();

/* ---------- natural light ---------- */
(function(){
  var s = new Sch('natF'), C = [110, 95], R = 58;
  mk('circle', {cx:C[0], cy:C[1], r:R + 6, class:'cvthin', style:'stroke-dasharray:4 4'}, s.g);
  for (var k = 0; k < 6; k++){ var a = k * 30 * D; dbl(s, C[0] - R * cos(a), C[1] - R * sin(a), C[0] + R * cos(a), C[1] + R * sin(a)); }
  s.text(C[0], 182, '迎着光看：各方向均等', 'ts', 'middle');
  s.text(250, 100, '分解为', 'ts', 'middle'); s.arrow(222, 108, 280, 108, '', 'ink');
  dbl(s, 360, 40, 360, 150); s.text(360, 172, 'I_y = 50 W/m^{2}', 'tval', 'middle');
  s.text(440, 100, '+', 't', 'middle');
  dbl(s, 470, 95, 590, 95); s.text(530, 172, 'I_x = 50 W/m^{2}', 'tval', 'middle');
  s.text(475, 30, '互相垂直、等强度、无固定相位关系', 'ts', 'middle');
  s.text(320, 198, 'I_0 = I_x + I_y = 100 W/m^{2}', 't', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 208');
})();

/* ---------- degree of polarisation ---------- */
(function(){
  var s = new Sch('degF'), p = new Plot('degF', {x:60, y:30, w:360, h:150}, [0, 360], [0, 105]);
  p.axes({xt:[0, 90, 180, 270, 360], yt:[0, 20, 50, 80, 100], xl:'α/°', yl:'I/(`W·m`^{−2})', xAtBottom:true, yAtLeft:true});
  p.fn(function(){ return 50; }, 'cv2'); p.fn(function(a){ return 20 + 60 * Math.pow(cos(a * D), 2); }, 'cv'); p.fn(function(a){ return 100 * Math.pow(cos(a * D), 2); }, 'cv3');
  rows(s, 450, 50, ['自然光：P = 0', '部分偏振光（80、20）：', 'P = (80 − 20)/(80 + 20) = 0.6', '线偏振光：P = 1'], ['tblue', 'tval', 'tval', 'tred'], 'start', 30);
  s.text(240, 220, 'α：检偏片的偏振化方向与纸面内方向的夹角', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 230');
})();

/* ---------- circular and elliptical ---------- */
(function(){
  var s = new Sch('ellF'), K = 55, cy = 95;
  s.text(320, 16, '迎着光看（光朝观察者射来），x 向右、y 向上', 'ts', 'middle');
  [[85, 1, 0.6, 0, 'φ = 0', '线偏振'], [245, 1, 0.6, PI / 2, 'φ = π/2', '右旋（顺时针）'], [405, 1, 0.6, -PI / 2, 'φ = −π/2', '左旋（逆时针）'], [565, 1, 1, PI / 2, 'A_x = A_y，φ = π/2', '右旋圆偏振']].forEach(function(c){
    var cx = c[0], ax = c[1], ay = c[2], ph = c[3];
    s.line(cx - 68, cy, cx + 68, cy, 'axis'); s.line(cx, cy + 66, cx, cy - 66, 'axis');
    s.text(cx + 70, cy + 14, 'x', 'ts'); s.text(cx + 6, cy - 60, 'y', 'ts');
    var P = function(t){ return [cx + K * ax * cos(t), cy - K * ay * cos(t + ph)]; };
    if (ph === 0){ var a = P(0), b = P(PI); dbl(s, b[0], b[1], a[0], a[1]); }
    else { var d = ''; for (var i = 0; i <= 72; i++){ var q = P(2 * PI * i / 72); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1); } s.path(d + 'Z', 'arr-green');
      var q1 = P(PI / 4), q2 = P(PI / 4 + 0.2); s.arrow(q1[0], q1[1], q2[0], q2[1], '', 'green'); }
    var o = P(0); mk('circle', {cx:o[0], cy:o[1], r:4, class:'dot'}, s.g);
    s.text(cx, 186, c[4], 't', 'middle'); s.text(cx, 206, c[5], 'tval', 'middle');
  });
  s.svg.setAttribute('viewBox', '0 0 640 216');
})();

/* ---------- polariser and analyser ---------- */
(function(){
  var s = new Sch('polF'), y = 100;
  ray(s, [20, y], [620, y]);
  pm(s, [24, y], [146, y], '|d|d|d|d', {a0:0.08, a1:0.92});
  polar(s, 180, y, 38, 0, 'P_1');
  pm(s, [220, y], [326, y], '||||||', {a0:0.1, a1:0.9});
  polar(s, 370, y, 38, 60, 'P_2'); s.line(370, y - 34, 370, y + 34, 'cvdash');
  s.angle(370, y, 26, 90, 30); s.text(392, 60, 'α = 60°', 'ts');
  pm(s, [414, y], [600, y], '//////', {a0:0.08, a1:0.85, tilt:60});
  s.text(85, 150, '自然光', 'ts', 'middle'); s.text(85, 170, 'I_0 = 100 W/m^{2}', 'tval', 'middle');
  s.text(273, 150, '线偏振光', 'ts', 'middle'); s.text(273, 170, 'I_1 = I_0/2 = 50 W/m^{2}', 'tval', 'middle');
  s.text(510, 150, '振动方向沿 P_2', 'ts', 'middle'); s.text(510, 170, 'I_2 = 50 cos^{2}60° = 12.5 W/m^{2}', 'tval', 'middle');
  s.text(320, 200, '双箭头：偏振片的偏振化方向', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 210');
})();

/* ---------- Malus: projection of the amplitude ---------- */
(function(){
  var s = new Sch('malusF'), O = [200, 190], L = 140, a = 60;
  s.line(O[0], O[1], O[0], 30, 'cvdash'); s.text(O[0] + 6, 30, 'P_2 的偏振化方向', 'ts');
  var E = [O[0] - L * sin(a * D), O[1] - L * cos(a * D)], Pj = [O[0], O[1] - L * cos(a * D)];
  s.vec(O[0], O[1], E[0], E[1], 'green', 'E_1', E[0] - 6, E[1] - 6, 'end');
  s.line(E[0], E[1], Pj[0], Pj[1], 'cvdash');
  mk('line', {x1:O[0] + 3, y1:O[1], x2:O[0] + 3, y2:Pj[1] + 4, class:'arr-acc', 'marker-end':s.mk.acc, style:'stroke-width:3'}, s.g);
  s.text(O[0] + 12, (O[1] + Pj[1]) / 2 + 4, 'E_1 cosα = 0.5E_1（透过）', 'tval');
  s.text((E[0] + Pj[0]) / 2, E[1] - 10, 'E_1 sinα（挡住）', 'ts', 'middle');
  s.angle(O[0], O[1], 40, 90, 90 + a, 'α');
  s.text(O[0], 212, 'α = 60°：I_2 = I_1cos^{2}α = 0.25I_1', 't', 'middle');
  var p = new Plot(s.svg, {x:400, y:40, w:200, h:130}, [0, 180], [0, 1.05]);
  p.axes({xt:[0, 60, 90, 180], yt:[0, 0.25, 0.5, 1], xl:'α/°', xAtBottom:true, yAtLeft:true});
  p.fn(function(x){ return Math.pow(cos(x * D), 2); }, 'cv'); p.fn(function(x){ return Math.abs(cos(x * D)); }, 'cvdash');
  [[60, 0.25], [60, 0.5]].forEach(function(v){ mk('circle', {cx:p.X(v[0]), cy:p.Y(v[1]), r:3.5, class:'node'}, p.g); });
  p.text(140, 0.42, 'cos^{2}α', 'tval'); s.text(500, 212, '实线 cos^{2}α；虚线 |cosα|（不是它）', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 222');
})();

/* ---------- example: two sources ---------- */
(function(){
  var s = new Sch('ex1F');
  [[60, 30, '光源 1：I_1 = 100', '50', '50cos^{2}30° = 37.5'], [160, 60, '光源 2：I_2 = 300', '150', '150cos^{2}60° = 37.5']].forEach(function(r){
    var y = r[0]; ray(s, [150, y], [620, y]);
    s.text(20, y + 5, r[2], 't');
    pm(s, [152, y], [212, y], '|d|d', {a0:0.1, a1:0.9}); polar(s, 240, y, 26, 0);
    pm(s, [268, y], [372, y], '||||', {a0:0.1, a1:0.9}); s.text(320, y - 14, r[3], 'tval', 'middle');
    polar(s, 400, y, 26, r[1]); s.text(400, y + 42, (r[1] === 30 ? '夹角 30°' : '夹角 60°'), 'ts', 'middle');
    pm(s, [430, y], [520, y], '////', {a0:0.1, a1:0.9, tilt:r[1]}); s.text(520, y - 14, r[4], 'tval', 'middle');
  });
  s.text(320, 228, '单位 `W/m`^{2}；两次透射光强相等 → I_1/I_2 = cos^{2}60°/cos^{2}30° = 1/3', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 238');
})();

/* ---------- example: mixed light ---------- */
(function(){
  var s = new Sch('ex2F'), p = new Plot('ex2F', {x:60, y:30, w:380, h:150}, [0, 360], [0, 27]);
  p.axes({xt:[0, 90, 180, 270, 360], yt:[0, 5, 15, 25], xl:'α/°', yl:'I/(`W·m`^{−2})', xAtBottom:true, yAtLeft:true});
  p.fn(function(){ return 5; }, 'cv2'); p.fn(function(a){ return 5 + 20 * Math.pow(cos(a * D), 2); }, 'cv');
  p.text(250, 2.2, '自然光：I_0/2 = 5', 'tblue', 'middle'); p.text(90, 2.2, 'I_{min} = 5', 'tval', 'middle');
  rows(s, 484, 40, ['取 I_0 = 10，I_1 = 20', 'I = I_0/2 + I_1cos^{2}α', 'I_{max} = 5 + 20 = 25', 'I_{min} = 5', 'I_{max}/I_{min} = 5', 'I_0/I_1 = 1/2'], ['ts', 't', 't', 't', 't', 'tval'], 'start', 24);
  s.svg.setAttribute('viewBox', '0 0 640 220');
})();

/* ---------- reflection and refraction, i = 30° ---------- */
(function(){
  var s = new Sch('reflF'), I = [250, 120], i = 30, n = 1.5, g = Math.asin(sin(i * D) / n) / D;
  iface(s, I, 40, 460, 220); s.line(I[0], 20, I[0], 220, 'cvdash');
  var A = incPt(I, i, 110), R = from(I, i, 110), T = from(I, g, 110, true);
  ray(s, A, I); ray(s, I, R); ray(s, I, T);
  pm(s, A, I, '|d|d|d'); pm(s, I, R, 'dd|dd', {a0:0.18, a1:0.85}); pm(s, I, T, '||d||', {a0:0.18, a1:0.85});
  s.angle(I[0], I[1], 34, 90, 90 + i, 'i'); s.angle(I[0], I[1], 34, 90 - i, 90, 'i'); s.angle(I[0], I[1], 44, -90, -90 + g, 'γ');
  s.text(60, 112, 'n_1 = 1.00（空气）', 'ts'); s.text(60, 140, 'n_2 = 1.50（玻璃）', 'ts');
  s.text(A[0] - 6, A[1] + 4, '自然光', 'ts', 'end'); s.text(R[0] + 6, R[1] + 4, '点多线少', 'ts'); s.text(T[0] + 8, T[1] - 4, '线多点少', 'ts');
  rows(s, 480, 50, ['i = 30°，γ = 19.5°', 'R_{⊥} = 5.8%（垂直振动）', 'R_{∥} = 2.5%（平行振动）', '反射光：垂直振动占优', '折射光：平行振动占优'], ['t', 'tval', 'tval', 'ts', 'ts'], 'start', 28);
  s.svg.setAttribute('viewBox', '0 0 640 230');
})();

/* ---------- Brewster angle ---------- */
function brewDraw(s, I, iB, gm, L, x0, x1, yb, tag){
  iface(s, I, x0, x1, yb); s.line(I[0], I[1] - L, I[0], yb, 'cvdash');
  var A = incPt(I, iB, L), R = from(I, iB, L), T = from(I, gm, L, true);
  ray(s, A, I); ray(s, I, R); ray(s, I, T);
  pm(s, A, I, '|d|d|d'); pm(s, I, R, 'dddd', {a0:0.2, a1:0.85}); pm(s, I, T, '|d|d|d|', {a0:0.18, a1:0.88});
  var r = [sin(iB * D), -cos(iB * D)], t = [sin(gm * D), cos(gm * D)]; rightMark(s, I, r, t, 12);
  s.angle(I[0], I[1], 30, 90, 90 + iB, tag); s.angle(I[0], I[1], 30, 90 - iB, 90, tag); s.angle(I[0], I[1], 42, -90, -90 + gm, 'γ');
  return {A:A, R:R, T:T};
}
(function(){
  var s = new Sch('brewF'), I = [230, 125], iB = Math.atan(1.5) / D, gm = 90 - iB;
  var o = brewDraw(s, I, iB, gm, 120, 30, 420, 240, 'i_B');
  s.text(40, 117, 'n_1 = 1.00', 'ts'); s.text(40, 147, 'n_2 = 1.50', 'ts');
  s.text(o.A[0] - 4, o.A[1] - 8, '自然光', 'ts', 'middle'); s.text(o.R[0] + 6, o.R[1] + 4, '线偏振光', 'tval'); s.text(o.T[0] + 8, o.T[1] - 2, '部分偏振光', 'ts');
  rows(s, 440, 50, ['tan i_B = n_2/n_1 = 1.50', 'i_B = 56.3°，γ = 33.7°', 'i_B + γ = 90°', '反射光：只有垂直振动', 'R_{⊥} = 14.8% ≈ 15%', '折射光：部分偏振光'], ['t', 'tval', 't', 'ts', 'tval', 'ts'], 'start', 28);
  s.svg.setAttribute('viewBox', '0 0 640 250');
})();

/* ---------- reflectance of glass ---------- */
(function(){
  var s = new Sch('fresF'), p = new Plot('fresF', {x:60, y:30, w:400, h:150}, [0, 80], [0, 0.62]);
  p.axes({xt:[0, 20, 40, 56.3, 80], yt:[0, 0.15, 0.3, 0.45, 0.6], xl:'i/°', yl:'R', xAtBottom:true, yAtLeft:true});
  p.fn(function(a){ return fres(a * D, 1.5)[0]; }, 'cv2', 0.01, 80); p.fn(function(a){ return fres(a * D, 1.5)[1]; }, 'cv3', 0.01, 80);
  var b = Math.atan(1.5) / D; mk('circle', {cx:p.X(b), cy:p.Y(0.148), r:4, class:'node'}, p.g); mk('circle', {cx:p.X(b), cy:p.Y(0), r:4, class:'node'}, p.g);
  p.text(68, 0.46, 'R_{⊥}', 'tblue'); p.text(79, 0.22, 'R_{∥}', 'tred', 'end');
  p.text(b - 2, 0.2, '14.8%', 'tval', 'end');
  rows(s, 500, 46, ['n = 1.50', 'i_B = 56.3°：', 'R_{∥} = 0', 'R_{⊥} = 14.8%', 'R_{⊥} > R_{∥}：反射光', '垂直振动占优'], ['t', 't', 'tred', 'tblue', 'ts', 'ts'], 'start', 24);
  s.svg.setAttribute('viewBox', '0 0 640 222');
})();

/* ---------- pile of plates ---------- */
(function(){
  var s = new Sch('pileF'), iB = Math.atan(1.5) / D, gm = 90 - iB, ta = tan(iB * D), tg = tan(gm * D);
  var tops = [44, 84, 124, 164], th = 16, x = 60, y = 10, pts = [[60, 10]];
  tops.forEach(function(t){ rect(s, 30, t, 300, th, 'glass', 'fill-opacity:.6'); });
  tops.forEach(function(t){ x += (t - y) * ta; y = t; pts.push([x, y]);
    var R = from([x, y], iB, 40); ray(s, [x, y], R, true); pm(s, [x, y], R, 'dd', {a0:0.35, a1:0.8});
    x += th * tg; y = t + th; pts.push([x, y]); });
  var end = [x + 30 * ta, y + 30]; pts.push(end);
  mk('polyline', {points:pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), class:'w', 'marker-end':s.mk.ink}, s.g);
  pm(s, [60, 10], pts[1], '|d|d', {a0:0.15, a1:0.85}); pm(s, pts[pts.length - 2], end, '||', {a0:0.3, a1:0.8});
  s.text(54, 16, '自然光', 'ts', 'end'); s.text(end[0] + 4, end[1] + 22, '透射：近乎线偏振（短线）', 'ts', 'middle');
  s.text(250, 30, '反射光：只有点', 'tval');
  var p = new Plot(s.svg, {x:400, y:34, w:200, h:130}, [0, 20], [0, 1.05]);
  p.axes({xt:[0, 5, 10, 15, 20], yt:[0, 0.5, 1], xl:'m', yl:'I_{⊥}/I_{⊥0}', xAtBottom:true, yAtLeft:true});
  for (var m = 0; m <= 20; m++) mk('circle', {cx:p.X(m), cy:p.Y(Math.pow(0.85, m)), r:2.8, class:'node'}, p.g);
  p.text(20, 0.14, '3.9%', 'tval', 'end');
  s.text(500, 206, 'm：经过的表面数，每面透过 85%', 'ts', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 220');
})();

/* ---------- example: n from Brewster angle ---------- */
(function(){
  var s = new Sch('ex3F'), I = [230, 115];
  var o = brewDraw(s, I, 58, 32, 105, 30, 420, 215, 'i_B');
  s.text(40, 107, '空气', 'ts'); s.text(40, 137, '珐琅 n_2 = ?', 'ts');
  s.text(o.R[0] + 6, o.R[1] + 4, '线偏振光', 'tval');
  rows(s, 440, 50, ['i_B = 58°：反射光是线偏振光', 'n_2 = n_1 tan i_B', '= tan58° = 1.60', 'γ = 90° − 58° = 32°', 'sin58°/sin32° = 1.60'], ['t', 't', 'tval', 't', 'ts'], 'start', 28);
  s.svg.setAttribute('viewBox', '0 0 640 222');
})();

/* ---------- example: five cases ---------- */
(function(){
  var s = new Sch('ex4F'), yI = 104, L = 62, iB = Math.atan(1.5) / D, g0 = 90 - iB, g30 = Math.asin(0.5 / 1.5) / D;
  [[70, 30, g30, 'dd', 'dd', 'dd', '1：i ≠ i_0', '都是点', 'i'], [190, 30, g30, '||', '||', '||', '2：i ≠ i_0', '都是短线', 'i'], [310, iB, g0, 'dd', 'dd', 'dd', '3：i_0', '都是点', 'i_0'],
   [430, iB, g0, '||', '', '||', '4：i_0', '无反射光', 'i_0'], [550, iB, g0, '|d|d', 'dd', '|d||', '5：i_0，自然光', '反射全是点', 'i_0']].forEach(function(c){
    var I = [c[0], yI]; iface(s, I, c[0] - 56, c[0] + 56, 170); s.line(c[0], yI - 70, c[0], 170, 'cvdash');
    var A = incPt(I, c[1], L), R = from(I, c[1], L), T = from(I, c[2], L, true);
    ray(s, A, I); pm(s, A, I, c[3], {a0:0.2, a1:0.8});
    if (c[4]){ ray(s, I, R); pm(s, I, R, c[4], {a0:0.35, a1:0.8}); }
    ray(s, I, T); pm(s, I, T, c[5], {a0:0.35, a1:0.8});
    s.angle(I[0], I[1], 22, 90, 90 + c[1]); s.text(I[0] - 6, yI - 34, c[8], 'ts', 'end');
    s.text(c[0], 196, c[6], 't', 'middle'); s.text(c[0], 216, c[7], 'tval', 'middle');
  });
  s.text(22, yI - 8, 'n_1', 'ts'); s.text(22, yI + 22, 'n_2', 'ts');
  s.text(320, 18, 'n_1 = 1.00，n_2 = 1.50：i_0 = 56.3°，γ_0 = 33.7°；图 1、2 取 i = 30°，γ = 19.5°', 'tval', 'middle');
  s.svg.setAttribute('viewBox', '0 0 640 226');
})();

// 同一套几何参数绘制作答前的五幅入射图，避免必须先展开答案才能看题。
(function(){
  var s = new Sch('rayTask'), iB = Math.atan(1.5) / D;
  ['dd','||','dd','||','|d|d'].forEach(function(pattern,j){
    var x = 70 + 120 * j, I = [x,87], A = incPt(I,j < 2 ? 30 : iB,62);
    iface(s,I,x-56,x+56,146);
    s.line(x,15,x,146,'cvdash');
    ray(s,A,I); pm(s,A,I,pattern,{a0:0.2,a1:0.8});
    s.text(x,167,(j+1)+(j < 2 ? '：i ≠ i_0' : '：i_0'),'t','middle');
  });
  s.text(21,78,'n_1','ts'); s.text(21,108,'n_2','ts');
})();
initPage(18);
})();

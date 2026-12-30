/* 大学物理讲义 — shared runtime: nav, KaTeX, slide lightbox, widgets, SVG drawing + plot helpers.
   Plain script (no modules, no fetch) so pages work when opened from file://  */

/* ===== Chapter registry: add new chapters here ===== */
var CHAPTERS = [
  {n:11, file:'ch11.html', title:'稳恒电流的磁场', slides:127, desc:'磁感应强度、毕奥-萨伐尔定律、高斯定理与安培环路定理、洛伦兹力与霍尔效应、安培力与磁力矩、磁介质'},
  {n:12, file:'ch12.html', title:'电磁感应',       slides:106, desc:'楞次定律与法拉第定律、动生与感生电动势、自感与互感、磁场能量、位移电流与麦克斯韦方程组'},
  {n:13, file:'ch13.html', title:'机械振动',       slides:64,  desc:'简谐振动三要素与旋转矢量、单摆与复摆、振动能量、振动的合成、拍与李萨如图形'},
  {n:14, file:'ch14.html', title:'机械波',         slides:112, desc:'波的基本物理量、平面简谐波波函数、波的能量、电磁波、惠更斯原理、干涉与驻波、多普勒效应'},
  {n:16, file:'ch16.html', title:'光的干涉',       slides:65,  desc:'相干光、杨氏双缝、光程与光程差、薄膜等倾干涉、劈尖与牛顿环、迈克耳孙干涉仪'},
  {n:17, file:'ch17.html', title:'光的衍射',       slides:61,  desc:'惠更斯-菲涅耳原理、单缝衍射与半波带法、圆孔衍射与分辨率、光栅方程、缺级、斜入射、光栅光谱与分辨本领'},
  {n:18, file:'ch18.html', title:'光的偏振',       slides:23,  desc:'线偏振光、自然光与部分偏振光、圆和椭圆偏振光、偏振片与马吕斯定律、布儒斯特定律'},
  {n:19, file:'ch19.html', title:'早期量子论和量子力学基础', slides:134, desc:'黑体辐射、光电效应、康普顿散射、氢光谱、物质波、不确定性原理、波函数、薛定谔方程、势阱、量子数与自旋'},
  {n:20, file:'ch20.html', title:'激光', slides:15, desc:'受激吸收、自发辐射与受激辐射、粒子数反转、三能级和四能级系统、光学谐振腔、激光特性与测距'}
];

var SVGNS = 'http://www.w3.org/2000/svg';
/* numeric versions of main figures, drawn while the matching derivation is open: NUMFIG[id] = function(svgId){...} */
var NUMFIG = {};
function mk(tag, attrs, parent){
  var e = document.createElementNS(SVGNS, tag);
  for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
/* text with simple sub/superscripts: "V_{CC}", "R_b", "x^{2}" */
/* a prime outside any {…} group is written as a superscript, the way TeX sets k′, d′, O′ */
function primeSup(str){ var o = '', dep = 0; for (var i = 0; i < str.length; i++){ var c = str[i]; if (c === '{') dep++; else if (c === '}') dep--; o += (c === '′' && dep === 0) ? '^{′}' : c; } return o; }
function rtext(parent, x, y, str, cls, anchor){
  str = primeSup(String(str));
  var t = mk('text', {x:x, y:y, class:cls||'t', 'text-anchor':anchor||'start'}, parent);
  var re = /_\{([^}]*)\}|_([A-Za-z0-9'+−])|\^\{([^}]*)\}|\^([A-Za-z0-9])|([^_^]+)/g, m, off = 0, st = {num:false, unit:false};
  while ((m = re.exec(String(str))) !== null){
    var sub = m[1] !== undefined ? m[1] : m[2];
    var sup = m[3] !== undefined ? m[3] : m[4];
    if (sub !== undefined){ var s = mk('tspan', {dy: 4 - off, 'font-size':'0.74em'}, t); mathRun(s, sub, st, true); off = 4; }
    else if (sup !== undefined){ var s2 = mk('tspan', {dy: -6 - off, 'font-size':'0.74em'}, t); mathRun(s2, sup, st, false); off = -6; }
    else { var n = mk('tspan', {dy: -off}, t); mathRun(n, m[5], st, false); off = 0; }
  }
  return t;
}
/* typeset a label the way TeX would, with KaTeX's own fonts: variables in math italic (KaTeX_Math),
   numbers, operators, units and sin/cos/ln upright (KaTeX_Main); Chinese stays in the body font.
   st carries context across sub/superscripts: a word after "number + space" is a unit ("2.5×10^{−5} T") */
var MFN = /^(arctan|arcsin|arccos|sin|cos|tan|cot|ln|lg|exp|max|min)/;
/* after "/" only unambiguous units count as units; a single letter (x/m, q/T, k/m) stays a variable unless written `m` */
var MUNIT = /^(cm|mm|km|nm|μm|ms|mA|mT|mV|Hz|kHz|MHz|rad|kg|Wb|Gs)$/;
function mathRun(parent, str, st, isSub){
  var re = /`([^`]*)`|([⺀-鿿＀-￯　-〿]+)|([A-Za-zα-ωΑ-Ωϕϑ]+)|([0-9]+(?:\.[0-9]+)?)|(\s+)|([\s\S])/g, m, segs = [];
  function push(txt, c){ var l = segs[segs.length - 1]; if (l && l.c === c) l.t += txt; else segs.push({t:txt, c:c}); }
  while ((m = re.exec(str)) !== null){
    if (m[1] !== undefined){ push(m[1], 'mn'); st.unit = true; st.num = st.slash = st.cjk = false; continue; }   // `A/m`: written upright on purpose
    m = [m[0], m[2], m[3], m[4], m[5], m[6]];
    var cjk = st.cjk; st.cjk = false;
    if (m[1]){ push(m[1], ''); st.num = st.unit = st.slash = false; st.cjk = true; }
    else if (m[3]){ push(m[3], 'mn'); st.num = true; st.unit = st.sp = st.slash = false; }
    else if (m[4]){ push(m[4], ''); if (st.num) st.sp = true; st.unit = st.slash = false; }
    else if (m[5]){ var ch = m[5];
      push(ch, 'mn');
      st.slash = ch === '/';
      if (ch === '/' && cjk) st.unit = true;   // 匝/m
      if (!(ch === '/' && st.unit)){ st.unit = false; if (!/[×.·−\-°′']/.test(ch)) st.num = false; }   // "×10^{…}" keeps the number going; "A/m" keeps the unit going
      st.sp = false; continue; }
    else { var w = m[2], sl = st.slash; st.slash = false;
      if (/^Id[lS]$/.test(w)){ push('I', 'mi'); push('d', 'mn'); push(w[2], 'mi'); st.num = false; continue; }      // current element I dl
      if ((((st.num && st.sp) || st.unit) && /^[A-Za-zμΩ]+$/.test(w) && !MFN.test(w)) || (sl && MUNIT.test(w))){ push(w, 'mn'); st.unit = true; st.num = false; st.sp = false; continue; }   // unit after "number " or in "x/cm"
      if (st.num && w === 'π'){ push(w, 'mi'); continue; }                                                           // "100π rad/s"
      st.num = false;
      var f = w.match(MFN);
      if (f){ push(f[1], 'mn'); w = w.slice(f[1].length); }
      else if (isSub && w.length > 1 && /^[A-Za-z]+$/.test(w)){ push(w, 'mn'); continue; }                             // R_{max}, V_{CC}: word subscripts upright
      else if (w.length > 1 && w[0] === 'd' && /^d[A-Za-zΑ-Ωα-ω]$/.test(w)){ push('d', 'mn'); w = w.slice(1); }        // dl, dB, dΦ: upright d
      for (var i = 0; i < w.length; i++){ var c = w[i]; push(c, /[Α-Ω]/.test(c) ? 'mn' : 'mi'); }
    }
  }
  segs.forEach(function(sg){ if (!sg.c){ parent.appendChild(document.createTextNode(sg.t)); return; } var e = mk('tspan', {class:sg.c}, parent); e.textContent = sg.t; });
}
function addMarkers(svg){
  if (svg.__mk) return svg.__mk;
  var id = svg.id || ('s' + Math.random().toString(36).slice(2, 8));
  svg.id = id;
  var defs = mk('defs', {}, svg), names = {};
  ['ink', 'red', 'blue', 'acc', 'amber', 'green', 'violet'].forEach(function(c){
    /* slim notched head; the line ends inside the head so its square end never shows at the tip */
    var m = mk('marker', {id: id + '-' + c, viewBox:'0 0 12 8', refX:8, refY:4, markerWidth:7, markerHeight:4.67, orient:'auto-start-reverse'}, defs);
    mk('path', {d:'M0,0.4 L12,4 L0,7.6 L3,4 z', class:'mk-' + c}, m);
    names[c] = 'url(#' + id + '-' + c + ')';
  });
  svg.__mk = names;
  return names;
}

/* ===== Schematic drawing ===== */
function Sch(svgOrId){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.g = mk('g', {}, this.svg);
}
Sch.prototype = {
  line: function(x1, y1, x2, y2, cls){ return mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:cls||'w'}, this.g); },
  wire: function(){ var a = arguments, pts = []; for (var i = 0; i < a.length; i += 2) pts.push(a[i] + ',' + a[i+1]);
    return mk('polyline', {points:pts.join(' '), class:'w'}, this.g); },
  hl: function(pts, cls){ return mk('polyline', {points:pts.map(function(p){return p.join(',');}).join(' '), class:cls||'path-hl'}, this.g); },
  text: function(x, y, s, cls, anchor){ return rtext(this.g, x, y, s, cls, anchor); },
  node: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.2, class:'node'}, this.g); },
  term: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.8, class:'term'}, this.g); },
  pm: function(x, y, s){ var t = mk('text', {x:x, y:y + 5, class:'pm', 'text-anchor':'middle'}, this.g); t.textContent = s === '-' ? '−' : s; return t; },
  gnd: function(x, y){ this.line(x, y, x, y + 8); this.line(x - 11, y + 8, x + 11, y + 8); this.line(x - 7, y + 12, x + 7, y + 12); this.line(x - 3, y + 16, x + 3, y + 16); },
  arrow: function(x1, y1, x2, y2, lab, color, lx, ly){
    color = color || 'red';
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'arr-' + color, 'marker-end':this.mk[color === 'acc' ? 'acc' : color]}, this.g);
    if (lab) rtext(this.g, lx !== undefined ? lx : (x1 + x2) / 2 + 6, ly !== undefined ? ly : (y1 + y2) / 2 - 6, lab, 't' + (color === 'acc' ? 'val' : color));
  },
  box: function(x, y, w, h){ return mk('rect', {x:x, y:y, width:w, height:h, class:'box-dash', rx:4}, this.g); },
  /* generic two-terminal element: body drawn in local coords along +x, centered */
  _two: function(x1, y1, x2, y2, L, body, o, hw){
    hw = hw || 7;
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    this.line(x1, y1, mx - ux * L / 2, my - uy * L / 2);
    this.line(mx + ux * L / 2, my + uy * L / 2, x2, y2);
    var g = mk('g', {transform:'translate(' + mx + ',' + my + ') rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI) + ')'}, this.g);
    body(g);
    o = o || {};
    var vert = Math.abs(uy) > 0.5, side = o.side || (vert ? 'r' : 't'), off = o.off || 0;
    var lab = o.lab, val = o.val;
    if (vert){
      var xx = side === 'r' ? mx + hw + 7 + off : mx - hw - 7 - off, an = side === 'r' ? 'start' : 'end';
      if (lab && val){ rtext(this.g, xx, my - 3, lab, 't', an); rtext(this.g, xx, my + 15, val, 'tval', an); }
      else if (lab) rtext(this.g, xx, my + 5, lab, 't', an);
      else if (val) rtext(this.g, xx, my + 5, val, 'tval', an);
    } else {
      var yy = side === 't' ? my - hw - 7 - off : my + hw + 17 + off;
      var txt = [lab, val].filter(Boolean);
      if (lab) rtext(this.g, mx - (val ? 4 : 0), yy, lab, 't', val ? 'end' : 'middle');
      if (val) rtext(this.g, mx + (lab ? 4 : 0), yy, val, 'tval', lab ? 'start' : 'middle');
    }
    return {mx:mx, my:my, ux:ux, uy:uy, vert:vert, side:side};
  },
  R: function(x1, y1, x2, y2, o){ return this._two(x1, y1, x2, y2, 34, function(g){ mk('rect', {x:-17, y:-7, width:34, height:14, class:'body'}, g); }, o); },
  C: function(x1, y1, x2, y2, o){ return this._two(x1, y1, x2, y2, 9, function(g){ mk('line', {x1:-4.5, y1:-12, x2:-4.5, y2:12, class:'w2'}, g); mk('line', {x1:4.5, y1:-12, x2:4.5, y2:12, class:'w2'}, g); }, o, 12); },
  /* battery: first point is the + terminal (long plate) */
  bat: function(x1, y1, x2, y2, o){
    o = o || {};
    var r = this._two(x1, y1, x2, y2, 10, function(g){ mk('line', {x1:-5, y1:-14, x2:-5, y2:14, class:'w'}, g); mk('line', {x1:5, y1:-7, x2:5, y2:7, class:'w2'}, g); }, o, 14);
    if (!o.nopm){
      /* +/- go on the side opposite the label, so they never collide with it */
      var dx, dy;
      if (o.lab || o.val){ if (r.vert){ dx = r.side === 'r' ? -1 : 1; dy = 0; } else { dx = 0; dy = r.side === 't' ? 1 : -1; } }
      else { dx = -r.uy; dy = r.ux; }
      if (o.pmSide === 'l'){ dx = -dx; dy = -dy; }
      this.pm(r.mx - r.ux * 15 + dx * 15, r.my - r.uy * 15 + dy * 15, '+');
      this.pm(r.mx + r.ux * 15 + dx * 15, r.my + r.uy * 15 + dy * 15, '-'); }
    return r;
  },
  /* AC / signal source: first point is + */
  vs: function(x1, y1, x2, y2, o){
    var r = this._two(x1, y1, x2, y2, 30, function(g){ mk('circle', {cx:0, cy:0, r:15, class:'body'}, g); mk('path', {d:'M-8,0 C-5,-9 -1,-9 0,0 S5,9 8,0', class:'w', transform:'rotate(-90)'}, g); }, o, 16);
    var px = -r.uy, py = r.ux;
    this.pm(r.mx - r.ux * 22 + px * 12, r.my - r.uy * 22 + py * 12, '+');
    this.pm(r.mx + r.ux * 22 + px * 12, r.my + r.uy * 22 + py * 12, '-');
    return r;
  },
  /* DC source drawn as circle with +/- (first point +) */
  vdc: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 30, function(g){ mk('circle', {cx:0, cy:0, r:15, class:'body'}, g);
      var a = mk('text', {x:-8, y:5, class:'pm', 'text-anchor':'middle', transform:'rotate(90 -8 0)'}, g); a.textContent = '+';
      var b = mk('text', {x:8, y:5, class:'pm', 'text-anchor':'middle', transform:'rotate(90 8 0)'}, g); b.textContent = '−'; }, o, 16);
  },
  /* dependent current source: diamond, arrow from first point toward second */
  ccs: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 30, function(g){ mk('path', {d:'M-15,0 L0,-13 L15,0 L0,13 Z', class:'body'}, g); mk('line', {x1:-8, y1:0, x2:8, y2:0, class:'w', 'marker-end':''}, g); mk('path', {d:'M8,0 L2,-4 L2,4 Z', class:'solid'}, g); }, o, 14);
  },
  /* dependent voltage source: diamond with + toward first point */
  ccvs: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 30, function(g){ mk('path', {d:'M-15,0 L0,-13 L15,0 L0,13 Z', class:'body'}, g);
      var a = mk('text', {x:-6, y:5, class:'pm', 'text-anchor':'middle', transform:'rotate(90 -6 0)'}, g); a.textContent = '+';
      var b = mk('text', {x:7, y:5, class:'pm', 'text-anchor':'middle', transform:'rotate(90 7 0)'}, g); b.textContent = '−'; }, o, 14);
  },
  isrc: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 30, function(g){ mk('circle', {cx:0, cy:0, r:15, class:'body'}, g); mk('line', {x1:-8, y1:0, x2:5, y2:0, class:'w'}, g); mk('path', {d:'M9,0 L2,-4.5 L2,4.5 Z', class:'solid'}, g); }, o, 16);
  },
  /* diode: first point = anode */
  D: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 22, function(g){ mk('path', {d:'M-10,-10 L-10,10 L8,0 Z', class:(o && o.open) ? 'body' : 'solid'}, g); mk('line', {x1:9, y1:-11, x2:9, y2:11, class:'w2'}, g); }, o, 11);
  },
  Z: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 22, function(g){ mk('path', {d:'M-10,-10 L-10,10 L8,0 Z', class:'solid'}, g); mk('polyline', {points:'4,-14 9,-11 9,11 14,14', class:'w2'}, g); }, o, 14);
  },
  sw: function(x1, y1, x2, y2, closed, o){
    return this._two(x1, y1, x2, y2, 30, function(g){ mk('circle', {cx:-15, cy:0, r:2.5, class:'node'}, g); mk('circle', {cx:15, cy:0, r:2.5, class:'node'}, g);
      mk('line', {x1:-15, y1:0, x2:closed ? 15 : 12, y2:closed ? 0 : -12, class:'w'}, g); }, o);
  },
  /* inductor: four humps */
  L: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 40, function(g){ mk('path', {d:'M-20,0 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0', class:'w', transform:'scale(1,-1)'}, g); }, o, 9);
  },
  /* lamp: circle with a cross */
  lamp: function(x1, y1, x2, y2, o){
    return this._two(x1, y1, x2, y2, 24, function(g){ mk('circle', {cx:0, cy:0, r:12, class:'body'}, g);
      mk('line', {x1:-8.5, y1:-8.5, x2:8.5, y2:8.5, class:'w'}, g); mk('line', {x1:-8.5, y1:8.5, x2:8.5, y2:-8.5, class:'w'}, g); }, o, 13);
  },
  /* ---- physics helpers ---- */
  /* magnetic field through the page: 'out' = circle with dot, 'in' = circle with cross (shapes, not glyphs) */
  bmark: function(x, y, dir, r){
    r = r || 6; var g = this.g;
    mk('circle', {cx:x, cy:y, r:r, class:'fm'}, g);
    if (dir === 'out') mk('circle', {cx:x, cy:y, r:Math.max(1.4, r * 0.28), class:'fmd'}, g);
    else { var k = r * 0.6; mk('line', {x1:x - k, y1:y - k, x2:x + k, y2:y + k, class:'fm'}, g); mk('line', {x1:x - k, y1:y + k, x2:x + k, y2:y - k, class:'fm'}, g); }
  },
  /* current through the page (a wire seen end-on): bigger, red */
  imark: function(x, y, dir, r){
    r = r || 9; var g = this.g;
    mk('circle', {cx:x, cy:y, r:r, class:'wire-end'}, g);
    if (dir === 'out') mk('circle', {cx:x, cy:y, r:r * 0.3, class:'mk-red'}, g);
    else { var k = r * 0.58; mk('line', {x1:x - k, y1:y - k, x2:x + k, y2:y + k, class:'arr-red'}, g); mk('line', {x1:x - k, y1:y + k, x2:x + k, y2:y - k, class:'arr-red'}, g); }
  },
  /* uniform field region (x,y,w,h) filled with marks; o.step spacing, o.skip(x,y) leaves room for labels */
  bfield: function(x, y, w, h, dir, o){
    o = o || {}; var st = o.step || 40, r = o.r || 5;
    if (o.circle) mk('circle', {cx:x + w / 2, cy:y + h / 2, r:w / 2, class:'freg'}, this.g);
    else mk('rect', {x:x, y:y, width:w, height:h, rx:6, class:'freg'}, this.g);
    for (var yy = y + (o.oy !== undefined ? o.oy : st / 2); yy < y + h; yy += st)
      for (var xx = x + (o.ox !== undefined ? o.ox : st / 2); xx < x + w; xx += st){
        if (o.circle && Math.hypot(xx - x - w / 2, yy - y - h / 2) > w / 2 - r - 2) continue;
        if (!o.skip || !o.skip(xx, yy)) this.bmark(xx, yy, dir, r); }
  },
  /* arc with arrow head: centre, radius, start/end angle in degrees (math convention, counter-clockwise positive) */
  arc: function(cx, cy, r, a0, a1, color, head){
    var p = function(a){ return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; };
    var s = p(a0), e = p(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return mk('path', {d:'M' + s[0].toFixed(1) + ',' + s[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ' ' + sweep + ' ' + e[0].toFixed(1) + ',' + e[1].toFixed(1),
      class:color ? 'arr-' + color : 'w', 'marker-end':head === false ? null : this.mk[color || 'ink']}, this.g);
  },
  /* angle mark between two directions (degrees), label at the bisector */
  angle: function(cx, cy, r, a0, a1, lab, cls){
    var p = function(a){ return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; };
    var s = p(a0), e = p(a1);
    mk('path', {d:'M' + s[0].toFixed(1) + ',' + s[1].toFixed(1) + ' A' + r + ',' + r + ' 0 0 ' + (a1 > a0 ? 0 : 1) + ' ' + e[0].toFixed(1) + ',' + e[1].toFixed(1), class:'ang'}, this.g);
    if (lab){ var m = (a0 + a1) / 2 * Math.PI / 180, R = r + 11; rtext(this.g, cx + R * Math.cos(m), cy - R * Math.sin(m) + 5, lab, cls || 'ts', 'middle'); }
  },
  /* dimension line with end ticks; label offset (dx,dy) from the middle */
  dim: function(x1, y1, x2, y2, lab, dx, dy, anchor){
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'dim', 'marker-start':this.mk.ink, 'marker-end':this.mk.ink}, this.g);
    if (lab) rtext(this.g, (x1 + x2) / 2 + (dx || 0), (y1 + y2) / 2 + (dy === undefined ? -6 : dy), lab, 'ts', anchor || 'middle');
  },
  /* filled polygon / circle helpers */
  poly: function(pts, cls){ return mk('polygon', {points:pts.map(function(p){ return p.join(','); }).join(' '), class:cls || 'body'}, this.g); },
  circ: function(x, y, r, cls){ return mk('circle', {cx:x, cy:y, r:r, class:cls || 'body'}, this.g); },
  path: function(d, cls, mkEnd){ return mk('path', {d:d, class:cls || 'w', 'marker-end':mkEnd ? this.mk[mkEnd] : null}, this.g); },
  /* small dot (particle / point) */
  pt: function(x, y, lab, dx, dy, cls){ mk('circle', {cx:x, cy:y, r:3.4, class:'node'}, this.g); if (lab) rtext(this.g, x + (dx === undefined ? 7 : dx), y + (dy === undefined ? -6 : dy), lab, cls || 't', (dx || 7) < 0 ? 'end' : 'start'); }
};

/* ===== physics utilities shared by all chapters ===== */
var MU0 = 4e-7 * Math.PI;
/* fixed decimals with a real minus sign */
function nf(v, d){ d = d === undefined ? 2 : d; var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
/* scientific notation for figure labels: 1.21e-5 -> "1.21×10^{−5}" (rtext turns ^{} into a superscript) */
function sci(v, d){
  if (!v) return '0'; d = d === undefined ? 2 : d;
  var neg = v < 0; v = Math.abs(v);
  var e = Math.floor(Math.log10(v) + 1e-12), m = v / Math.pow(10, e), ms = m.toFixed(d);
  if (+ms >= 10){ e++; ms = (m / 10).toFixed(d); }
  return (neg ? '−' : '') + (e === 0 ? ms : ms + '×10^{' + (e < 0 ? '−' + (-e) : e) + '}');
}
/* several lines of text */
function rows(s, x, y, arr, cls, an, dy){ arr.forEach(function(t, i){ if (t) s.text(x, y + i * (dy || 21), t, (typeof cls === 'object' ? cls[i] : cls) || 'ts', an); }); }
/* skip-function for bfield: leave marks out of the given label boxes [x1,y1,x2,y2] */
function avoid(boxes){ return function(x, y){ return boxes.some(function(b){ return x > b[0] - 8 && x < b[2] + 8 && y > b[1] - 8 && y < b[3] + 8; }); }; }
/* vector with its own label: colours ink / red / blue / amber / violet / green / acc */
Sch.prototype.vec = function(x1, y1, x2, y2, c, lab, lx, ly, an){
  this.arrow(x1, y1, x2, y2, '', c);
  if (lab) this.text(lx === undefined ? x2 + 6 : lx, ly === undefined ? y2 + 5 : ly, lab, c === 'acc' ? 'tval' : 't' + c, an);
};
/* a conductor (ink) carrying current: red arrow drawn alongside, on the left of the travel direction (o<0: right side) */
Sch.prototype.wireI = function(x1, y1, x2, y2, lab, o, frac, cls){
  this.line(x1, y1, x2, y2, cls || 'w');
  var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = uy, ny = -ux;
  o = o === undefined ? 12 : o; frac = frac === undefined ? 0.5 : frac;
  var mx = x1 + (x2 - x1) * frac + nx * o, my = y1 + (y2 - y1) * frac + ny * o;
  this.arrow(mx - ux * 14, my - uy * 14, mx + ux * 14, my + uy * 14, '', 'red');
  if (lab){ var k = o >= 0 ? 1 : -1; this.text(mx + nx * 13 * k, my + ny * 13 * k + 5, lab, 'tred', 'middle'); }
};
/* field line (blue) with an arrow head at the end; o.mid puts the head in the middle instead */
Sch.prototype.fline = function(x1, y1, x2, y2, o){
  o = o || {};
  if (o.mid){ mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:o.cls || 'fl'}, this.g); var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1);
    mk('line', {x1:mx - (x2 - x1) / L * 6, y1:my - (y2 - y1) / L * 6, x2:mx + (x2 - x1) / L * 6, y2:my + (y2 - y1) / L * 6, class:'fl', 'marker-end':this.mk.blue}, this.g); }
  else mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:o.cls || 'fl', 'marker-end':this.mk.blue}, this.g);
};
/* a magnetic moment / generic out-of-page or into-page mark in ink (not a field) */
Sch.prototype.omark = function(x, y, dir, r, cls){
  r = r || 7; var g = this.g, c = cls || 'w';
  mk('circle', {cx:x, cy:y, r:r, class:c}, g);
  if (dir === 'out') mk('circle', {cx:x, cy:y, r:Math.max(1.5, r * 0.28), class:c === 'arr-amber' ? 'mk-amber' : 'node'}, g);
  else { var k = r * 0.6; mk('line', {x1:x - k, y1:y - k, x2:x + k, y2:y + k, class:c}, g); mk('line', {x1:x - k, y1:y + k, x2:x + k, y2:y - k, class:c}, g); }
};

/* ===== Plot helper ===== */
function Plot(svgOrId, box, xr, yr){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.b = box; this.xr = xr; this.yr = yr;
  this.g = mk('g', {}, this.svg);
  this.d = mk('g', {}, this.svg);
}
Plot.prototype = {
  X: function(v){ var b = this.b; return b.x + (v - this.xr[0]) / (this.xr[1] - this.xr[0]) * b.w; },
  Y: function(v){ var b = this.b; return b.y + b.h - (v - this.yr[0]) / (this.yr[1] - this.yr[0]) * b.h; },
  axes: function(o){
    o = o || {}; var b = this.b, self = this, g = this.g;
    var ax = (this.yr[0] <= 0 && this.yr[1] >= 0 && !o.xAtBottom) ? this.Y(0) : b.y + b.h;
    var ay = (this.xr[0] <= 0 && this.xr[1] >= 0 && !o.yAtLeft) ? this.X(0) : b.x;
    (o.xt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:self.X(v), y1:b.y, x2:self.X(v), y2:b.y + b.h, class:'grid'}, g);
      /* o.xtShift: label just right of its tick, for plots whose vertical segments sit exactly on the ticks */
      var sh = o.xtShift; rtext(g, self.X(v) + (sh ? 4 : 0), ax + 16, o.xf ? o.xf(v) : String(v), 'ts', sh ? 'start' : 'middle'); });
    (o.yt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:b.x, y1:self.Y(v), x2:b.x + b.w, y2:self.Y(v), class:'grid'}, g);
      /* y axis through the middle: labels go to the left edge of the plot, clear of the curves */
      rtext(g, (ay > b.x + 1 ? b.x : ay) - 6, self.Y(v) + 4, o.yf ? o.yf(v) : String(v), 'ts', 'end'); });
    mk('line', {x1:b.x - 4, y1:ax, x2:b.x + b.w + 10, y2:ax, class:'axis', 'marker-end':this.mk.ink}, g);
    mk('line', {x1:ay, y1:b.y + b.h + 4, x2:ay, y2:b.y - 10, class:'axis', 'marker-end':this.mk.ink}, g);
    if (o.xl) rtext(g, b.x + b.w + 16, ax - 4, o.xl, 't');
    if (o.yl) rtext(g, ay + 8, b.y - 2, o.yl, 't');
    return this;
  },
  /* sample f over [a,b]; values outside y-range break the path */
  fn: function(f, cls, a, bnd, n, layer){
    a = a === undefined ? this.xr[0] : a; bnd = bnd === undefined ? this.xr[1] : bnd; n = n || 400;
    var d = '', pen = false, lo = this.yr[0] - (this.yr[1] - this.yr[0]) * 0.02, hi = this.yr[1] + (this.yr[1] - this.yr[0]) * 0.02;
    for (var i = 0; i <= n; i++){ var x = a + (bnd - a) * i / n, y = f(x);
      if (!isFinite(y) || y < lo || y > hi){ pen = false; continue; }
      d += (pen ? 'L' : 'M') + this.X(x).toFixed(1) + ',' + this.Y(y).toFixed(1); pen = true; }
    return mk('path', {d:d, class:cls || 'cv'}, layer || this.g);
  },
  poly: function(pts, cls, layer){ var self = this;
    return mk('polyline', {points:pts.map(function(p){ return self.X(p[0]).toFixed(1) + ',' + self.Y(p[1]).toFixed(1); }).join(' '), class:cls || 'cv'}, layer || this.g); },
  text: function(x, y, s, cls, anchor, layer){ return rtext(layer || this.g, this.X(x), this.Y(y), s, cls || 'ts', anchor); },
  dot: function(x, y, layer){ return mk('circle', {cx:this.X(x), cy:this.Y(y), r:6, class:'dot'}, layer || this.d); },
  rect: function(x1, y1, x2, y2, cls, layer){ return mk('rect', {x:this.X(Math.min(x1, x2)), y:this.Y(Math.max(y1, y2)), width:Math.abs(this.X(x2) - this.X(x1)), height:Math.abs(this.Y(y2) - this.Y(y1)), class:cls || 'zone'}, layer || this.g); },
  vline: function(x, cls, layer){ return mk('line', {x1:this.X(x), y1:this.b.y, x2:this.X(x), y2:this.b.y + this.b.h, class:cls || 'cvdash'}, layer || this.g); },
  hline: function(y, cls, layer){ return mk('line', {x1:this.b.x, y1:this.Y(y), x2:this.b.x + this.b.w, y2:this.Y(y), class:cls || 'cvdash'}, layer || this.g); },
  clear: function(){ this.d.innerHTML = ''; return this.d; }
};

/* ===== Slider binding: <input type=range id=..> + <output for=..> ===== */
/* text written by scripts that contains \( … \): typeset it like the rest of the page */
var TEXOPT = {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false};
function setTex(el, str){ el.textContent = str; if (window.renderMathInElement) renderMathInElement(el, TEXOPT); }
/* slider readouts: fmt[id](value) returns TeX (without delimiters) */
function bindSliders(ids, fmt, cb){
  function run(){ var v = {}; ids.forEach(function(id){ var el = document.getElementById(id); v[id] = parseFloat(el.value);
      var out = document.querySelector('output[for="' + id + '"]'); if (out) setTex(out, '\\(' + (fmt && fmt[id] ? fmt[id](v[id]) : el.value) + '\\)'); });
    cb(v); }
  ids.forEach(function(id){ document.getElementById(id).addEventListener('input', run); });
  run();
  return run;
}

/* ===== Page init: nav, toc, widgets, KaTeX ===== */
function initPage(chNum){
  // loose text / inline tags directly inside a figure panel -> one block, so the wide two-column grid keeps them together
  document.querySelectorAll('article .panel').forEach(function(p){
    var INL = /^(B|I|EM|STRONG|SPAN|A|SUB|SUP|CODE|BR)$/, run = [];
    function flush(){ if (!run.length) return; if (run.some(function(n){ return n.nodeType === 1 || n.textContent.trim(); })){
      var w = document.createElement('div'); w.className = 'ptext'; run[0].before(w); run.forEach(function(n){ w.appendChild(n); }); } run = []; }
    Array.prototype.slice.call(p.childNodes).forEach(function(n){ if (n.nodeType === 3 || (n.nodeType === 1 && INL.test(n.tagName))) run.push(n); else flush(); });
    flush();
  });
  var here = CHAPTERS.filter(function(c){ return c.n === chNum; })[0];
  var idx = CHAPTERS.indexOf(here), prev = idx > 0 ? CHAPTERS[idx - 1] : null, next = here && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
  // sidebar (desktop: fixed on the left, no top bar; phones: slides in from a slim top bar)
  try { var th = localStorage.getItem('physics-theme'); if (th) document.documentElement.setAttribute('data-theme', th); } catch(e){}
  var layout = document.querySelector('.layout');
  var side = document.querySelector('nav.toc');
  if (!side){ side = document.createElement('nav'); layout.insertBefore(side, layout.firstChild); }
  side.className = 'sidebar'; side.setAttribute('aria-label', '目录');
  var hs = document.querySelectorAll('article h2[id]');
  var html = '<div class="sb-book">大学物理 A(2) · 图解自学讲义</div><a class="sb-title" href="index.html">大学物理讲义</a>' +
    '<a class="sb-home' + (chNum === 0 ? ' on' : '') + '" href="index.html">首页 · 学习路线</a><div class="sb-group-t">章节</div><ol>';
  CHAPTERS.forEach(function(c){
    var cur = c.n === chNum;
    html += '<li' + (cur ? ' class="cur"' : '') + '><a class="sb-ch" href="' + c.file + '"><span>第 ' + c.n + ' 章　' + c.title + '</span><span class="r">' + c.slides + ' 页</span></a>';
    if (cur){ html += '<div class="sb-secs">' + Array.prototype.map.call(hs, function(h){
        var n = h.querySelector('.n'), t = h.innerHTML.replace(/<span class="n">[^<]*<\/span>/, '').replace(/<a [^>]*class="src"[^>]*>[^<]*<\/a>/g, '').trim();
        return '<a href="#' + h.id + '">' + (n ? '<span class="sn">' + n.textContent + '</span>' : '') + '<span>' + t + '</span></a>'; }).join('') + '</div>'; }
    html += '</li>';
  });
  html += '</ol>';
  html += '<div class="sb-tools"><div>外观：<button type="button" id="themeBtn"></button></div>' +
    '<div class="sb-cols" id="sbCols" hidden>栏数：<button type="button" data-c="1">1</button><button type="button" data-c="2">2</button><button type="button" data-c="3">3</button>' +
    '<button type="button" class="lock" title="锁定栏数（缩放时也保持）" aria-pressed="false"></button></div></div>';
  side.innerHTML = html;
  var themeBtn = document.getElementById('themeBtn');
  function thGet(){ try { return localStorage.getItem('physics-theme'); } catch(e){ return null; } }
  function thLabel(){ var t = thGet(); themeBtn.textContent = t === 'dark' ? '深色' : t === 'light' ? '浅色' : '跟随系统'; }
  themeBtn.addEventListener('click', function(){
    var t = thGet(), nt = t === null ? 'light' : t === 'light' ? 'dark' : null;
    if (nt) document.documentElement.setAttribute('data-theme', nt); else document.documentElement.removeAttribute('data-theme');
    try { nt ? localStorage.setItem('physics-theme', nt) : localStorage.removeItem('physics-theme'); } catch(e){}
    thLabel(); });
  thLabel();
  var links = side.querySelectorAll('.sb-secs a');
  if (links.length){
    var io = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if (en.isIntersecting){
      links.forEach(function(a){ var on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('on', on);
        if (on && side.scrollHeight > side.clientHeight){ var r = a.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) a.scrollIntoView({block:'nearest'}); } }); } }); }, {rootMargin:'-10% 0px -80% 0px'});
    hs.forEach(function(h){ io.observe(h); });
  }
  // phone top bar
  var bar = document.createElement('div'); bar.className = 'topbar';
  bar.innerHTML = '<button type="button" class="menu" aria-expanded="false">目录</button><span>' + (here ? '第 ' + here.n + ' 章　' + here.title : '大学物理讲义') + '</span>';
  document.body.insertBefore(bar, document.body.firstChild);
  var mask = document.createElement('div'); mask.className = 'sb-mask'; document.body.appendChild(mask);
  var menu = bar.querySelector('.menu');
  function setOpen(v){ document.body.classList.toggle('sb-open', v); menu.setAttribute('aria-expanded', v ? 'true' : 'false'); }
  menu.addEventListener('click', function(){ setOpen(!document.body.classList.contains('sb-open')); });
  mask.addEventListener('click', function(){ setOpen(false); });
  side.addEventListener('click', function(e){ if (e.target.closest('a')) setOpen(false); });

  // prev / next at the bottom of the article
  var art = document.querySelector('article');
  if (art && here){
    var pn = document.createElement('nav'); pn.className = 'page-nav'; pn.setAttribute('aria-label', '上一章 / 下一章');
    pn.innerHTML = (prev ? '<a class="pv" href="' + prev.file + '"><small>上一章</small>第 ' + prev.n + ' 章　' + prev.title + '</a>' : '<a class="pv" href="index.html"><small>返回</small>首页 · 学习路线</a>') +
      (next ? '<a class="nx" href="' + next.file + '"><small>下一章</small>第 ' + next.n + ' 章　' + next.title + '</a>' : '<span></span>');
    art.appendChild(pn);
  }
  // very wide screens (or a page zoomed far out): each numbered section (h2) becomes a card and the
  // cards are laid out in 2-3 columns, every next card going into the currently shortest column.
  // Done before KaTeX so moving the sections touches a light DOM and forces no extra layout.
  document.body.dataset.cols = '1';
  if (art && chNum > 0) masonry(art);

  // slide refs: <a class="src" data-s="48">S48</a> (chapter = this page) or data-s="2:48"
  function slideUrl(spec){ var p = String(spec).split(':'); var ch = p.length > 1 ? p[0] : chNum, s = p.length > 1 ? p[1] : p[0]; return {ch:+ch, s:+s, url:'img/ch' + ch + '/s' + s + '.jpg'}; }
  var lb = null, cur = null;
  /* prev / next step through the slides this page cites (a range S31–S33 counts every page in it);
     chapters that publish only the cited slides rely on this, the older ones keep their full set */
  var REFS = [], seen = {};
  function addRef(ch, s){ var k = ch + ':' + s; if (!seen[k]){ seen[k] = 1; REFS.push({ch:ch, s:s}); } }
  document.querySelectorAll('.src[data-s], figure.sl[data-s]').forEach(function(a){ var u = slideUrl(a.dataset.s); addRef(u.ch, u.s);
    var t = a.nextSibling, b = t && t.nextSibling;
    if (t && t.nodeType === 3 && t.nodeValue === '–' && b && b.nodeType === 1 && b.classList.contains('src')){ var v = slideUrl(b.dataset.s); if (v.ch === u.ch) for (var i = u.s + 1; i < v.s; i++) addRef(u.ch, i); } });
  REFS.sort(function(a, b){ return a.ch - b.ch || a.s - b.s; });
  function refIdx(){ for (var i = 0; i < REFS.length; i++) if (REFS[i].ch === cur.ch && REFS[i].s === cur.s) return i; return -1; }
  function openLB(spec){
    cur = slideUrl(spec);
    if (refIdx() < 0){ addRef(cur.ch, cur.s); REFS.sort(function(a, b){ return a.ch - b.ch || a.s - b.s; }); }   // a page opened from the full gallery
    if (!lb){ lb = document.createElement('div'); lb.className = 'lightbox'; lb.hidden = true;
      lb.innerHTML = '<img alt="课件页"><div class="bar"><button type="button" data-d="-1">上一页</button><span class="lbn"></span><button type="button" data-d="1">下一页</button><button type="button" data-x="1">关闭 (Esc)</button></div>';
      document.body.appendChild(lb);
      lb.addEventListener('click', function(e){ var t = e.target;
        if (t.dataset.d){ var i = Math.min(REFS.length - 1, Math.max(0, refIdx() + (+t.dataset.d))); if (REFS[i]) openLB(REFS[i].ch + ':' + REFS[i].s); }
        else if (t.dataset.x || t === lb) lb.hidden = true; });
      document.addEventListener('keydown', function(e){ if (lb.hidden) return; if (e.key === 'Escape') lb.hidden = true;
        if (e.key === 'ArrowRight') lb.querySelector('[data-d="1"]').click(); if (e.key === 'ArrowLeft') lb.querySelector('[data-d="-1"]').click(); });
    }
    var ri = refIdx(); lb.querySelector('img').src = cur.url; lb.querySelector('.lbn').textContent = '第' + cur.ch + '章 课件 第' + cur.s + '页（本页引用 ' + (ri + 1) + ' / ' + REFS.length + '）'; lb.hidden = false;
    lb.querySelector('[data-d="-1"]').disabled = ri <= 0; lb.querySelector('[data-d="1"]').disabled = ri >= REFS.length - 1;
  }
  document.querySelectorAll('.src[data-s]').forEach(function(a){ if (!a.textContent.trim()) a.textContent = '课件 S' + String(a.dataset.s).split(':').pop();
    a.setAttribute('role', 'button'); a.tabIndex = 0;
    a.addEventListener('click', function(e){ e.preventDefault(); openLB(a.dataset.s); });
    a.addEventListener('keydown', function(e){ if (e.key === 'Enter') openLB(a.dataset.s); }); });
  // inline slide figures: <figure class="sl" data-s="48">caption</figure>
  document.querySelectorAll('figure.sl[data-s]').forEach(function(f){ var u = slideUrl(f.dataset.s), cap = f.innerHTML;
    f.innerHTML = '<img loading="lazy" src="' + u.url + '" alt="课件第' + u.s + '页"><figcaption>课件 S' + u.s + (cap ? '：' + cap : '') + '</figcaption>';
    f.querySelector('img').addEventListener('click', function(){ openLB(f.dataset.s); }); });
  // full gallery
  document.querySelectorAll('details.gallery').forEach(function(d){
    d.addEventListener('toggle', function(){ if (!d.open || d.__done) return; d.__done = true; var c = here, h = '';
      for (var i = 1; i <= c.slides; i++) h += '<div><img loading="lazy" src="img/ch' + c.n + '/s' + i + '.jpg" data-s="' + i + '" alt="S' + i + '"><span>S' + i + '</span></div>';
      var box = document.createElement('div'); box.className = 'gal'; box.innerHTML = h; d.appendChild(box);
      box.addEventListener('click', function(e){ if (e.target.dataset.s) openLB(e.target.dataset.s); }); }); });

  // reveal steps
  document.querySelectorAll('.reveal').forEach(function(r){
    var steps = r.querySelectorAll('.rs'), k = 0;
    steps.forEach(function(s, i){ s.hidden = true; var sn = document.createElement('span'); sn.className = 'sn'; sn.textContent = '第' + (i + 1) + '步'; s.insertBefore(sn, s.firstChild); });
    var c = document.createElement('div'); c.className = 'rctl';
    c.innerHTML = '<button type="button" class="nx">先自己想，再看第 1 步</button><button type="button" class="al">显示全部</button><button type="button" class="rz">收起</button>';
    r.appendChild(c);
    function upd(){ steps.forEach(function(s, i){ s.hidden = i >= k; });
      var nx = c.querySelector('.nx'); nx.disabled = k >= steps.length; nx.textContent = k >= steps.length ? '已全部显示' : (k === 0 ? '先自己想，再看第 1 步' : '下一步（第 ' + (k + 1) + ' / ' + steps.length + ' 步）');
      setTimeout(function(){ fitSvgs(r); wideMath(r); }, 0); }
    c.querySelector('.nx').onclick = function(){ k = Math.min(steps.length, k + 1); upd(); };
    c.querySelector('.al').onclick = function(){ k = steps.length; upd(); };
    c.querySelector('.rz').onclick = function(){ k = 0; upd(); };
    upd();
  });
  // tabs
  document.querySelectorAll('.tabs').forEach(function(t){
    var btns = t.querySelectorAll(':scope > .tabbar > button'), pans = t.querySelectorAll(':scope > .tab');
    function show(i){ btns.forEach(function(b, j){ b.classList.toggle('on', i === j); }); pans.forEach(function(p, j){ p.hidden = i !== j; }); if (t.__on) t.__on(i); }
    btns.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ show(i); }; });
    show(0);
  });
  // quiz
  document.querySelectorAll('.q[data-a]').forEach(function(q){
    var a = +q.dataset.a, ex = q.querySelector('.qex'), bs = q.querySelectorAll('.opts button');
    var hint = document.createElement('div'); hint.className = 'qhint'; hint.hidden = true; q.appendChild(hint);
    if (ex) ex.hidden = true;
    bs.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ bs.forEach(function(x){ x.classList.remove('right', 'wrong'); });
      if (i === a){ b.classList.add('right'); if (ex){ ex.hidden = false; setTimeout(function(){ wideMath(ex); }, 0); } hint.hidden = true; }
      else { b.classList.add('wrong'); hint.hidden = false; hint.textContent = '✗ 不对，再想想。' + (q.dataset.hint || '回到上面对应的图看看。'); if (ex) ex.hidden = true; } }; });
  });
  // KaTeX
  if (window.renderMathInElement){
    renderMathInElement(document.body, {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false,
      ignoredTags:['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg']});
  }
  // subscripts in text written by scripts (readouts, buttons): U_BE -> U<sub>BE</sub>
  fixSubs(document.body);
  // phones: figures always fit the screen width; tap one to see it large (scrollable)
  document.querySelectorAll('.fig').forEach(function(f){
    var svgs = f.querySelectorAll(':scope > svg'); if (!svgs.length) return;
    var h = document.createElement('div'); h.className = 'zoomhint'; h.textContent = '点图放大查看'; svgs[svgs.length - 1].after(h);
    svgs.forEach(function(sv){ sv.addEventListener('click', function(e){
      if (!matchMedia('(max-width:700px)').matches) return;
      var z = document.createElement('div'); z.className = 'figzoom';
      z.innerHTML = '<div class="fzbar"><span>左右滑动查看全图</span><button type="button">关闭</button></div>';
      var c = sv.cloneNode(true); c.removeAttribute('id'); c.style.cursor = 'zoom-out'; z.appendChild(c);
      document.body.appendChild(z); document.body.style.overflow = 'hidden';
      function close(){ z.remove(); document.body.style.overflow = ''; }
      z.querySelector('button').onclick = close; c.onclick = close; }); });
  });
  // grow each figure's viewBox so no label is cut off at the edge (lazily: only figures near the screen)
  fitLazy();
  if (art && art.__relay) art.__relay();
  // a derivation tagged data-fig/data-draw relabels the main figure with numbers while it is open
  document.querySelectorAll('details[data-fig][data-draw]').forEach(function(d){
    var svg = document.getElementById(d.dataset.fig), f = NUMFIG[d.dataset.draw], saved = null;
    if (!svg || !f) return;
    d.addEventListener('toggle', function(){
      if (d.open){
        if (!saved) saved = {html:svg.innerHTML, vb:svg.getAttribute('viewBox'), mk:svg.__mk};
        svg.innerHTML = ''; svg.__mk = null; svg.setAttribute('viewBox', d.dataset.vb); f(svg.id); svg.classList.add('numon');
      } else if (saved){
        svg.innerHTML = saved.html; svg.__mk = saved.mk; svg.setAttribute('viewBox', saved.vb); svg.classList.remove('numon');
      }
      setTimeout(function(){ fitSvgs(svg.parentNode); }, 0);
    });
  });
  /* opening a fold / switching a tab: re-fit only the figures inside it */
  document.querySelectorAll('.tabs > .tabbar > button, details').forEach(function(b){ var scope = b.tagName === 'DETAILS' ? b : b.closest('.tabs');
    b.addEventListener(b.tagName === 'DETAILS' ? 'toggle' : 'click', function(){ setTimeout(function(){ fitSvgs(scope); wideMath(scope); }, 0); }); });
  /* text written later by scripts (readouts, buttons): fix subscripts in what was added / changed only.
     Attached after masonry so moving the sections around is not re-scanned. */
  new MutationObserver(function(ms){
    var set = new Set();
    ms.forEach(function(m){
      if (m.type === 'characterData'){ if (m.target.parentNode) set.add(m.target.parentNode); return; }
      m.addedNodes.forEach(function(n){
        if (n.nodeType === 3){ if (n.parentNode) set.add(n.parentNode); }
        else if (n.nodeType === 1 && !(n.classList && (n.classList.contains('sec') || n.classList.contains('mcol') || n.classList.contains('mason')))) set.add(n);
      });
    });
    set.forEach(function(el){ fixSubs(el); });
  }).observe(document.body, {childList:true, subtree:true, characterData:true});
  /* formulas too wide for their line (phones): checked once the page has been laid out, and again when the width changes */
  var wmW = 0; function wmAll(){ if (window.innerWidth === wmW) return; wmW = window.innerWidth; wideMath(document); }
  if (document.readyState === 'complete') setTimeout(wmAll, 0); else addEventListener('load', function(){ setTimeout(wmAll, 0); });
  var wmT; addEventListener('resize', function(){ clearTimeout(wmT); wmT = setTimeout(wmAll, 200); });
  if (location.hash){ var t0 = document.getElementById(location.hash.slice(1)); if (t0) setTimeout(function(){ t0.scrollIntoView(); }, 50); }
}

function masonry(art){
  var h2s = Array.prototype.slice.call(art.querySelectorAll(':scope > h2'));
  if (h2s.length < 3) return;
  var box = document.createElement('div'); box.className = 'mason'; h2s[0].before(box);
  var secs = h2s.map(function(h){
    var sec = document.createElement('section'); sec.className = 'sec'; box.appendChild(sec);
    var n = h;
    while (n){ var nx = n.nextSibling; sec.appendChild(n); n = nx;
      if (n && n.nodeType === 1 && (n.tagName === 'H2' || n.classList.contains('page-nav'))) break; }
    return sec;
  });
  var cur = 0, KEY = 'physics-cols', locked = null, manual = 0;
  try { locked = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  /* recommended: one column until the page is really wide; phones always one */
  /* matchMedia instead of innerWidth: reading innerWidth on a phone forces a full layout of the page mid-script */
  function mq(w){ return matchMedia('(min-width:' + w + 'px)').matches; }
  function rec(){ return mq(3600) ? 3 : (mq(2400) ? 2 : 1); }
  function want(){ if (!mq(900)) return 1; return locked ? locked : (manual || rec()); }
  var ui = document.getElementById('sbCols'), LOCK = '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0' + '%' + '" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  function sync(){
    if (!ui) return; ui.hidden = false;
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.classList.toggle('on', +b.dataset.c === cur); });
    var lk = ui.querySelector('.lock'); lk.classList.toggle('on', !!locked); lk.setAttribute('aria-pressed', locked ? 'true' : 'false');
    lk.innerHTML = LOCK.replace('%', locked ? 'v2' : 'v0'); lk.title = locked ? '已锁定为 ' + locked + ' 栏，点击解锁' : '锁定栏数（缩放时也保持）';
  }
  function save(){ try { if (locked) localStorage.setItem(KEY, JSON.stringify(locked)); else localStorage.removeItem(KEY); } catch(e){} }
  if (ui){
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.addEventListener('click', function(){
      var n = +b.dataset.c; if (locked){ locked = n; save(); } else manual = n; lay(); }); });
    ui.querySelector('.lock').addEventListener('click', function(){
      if (locked){ manual = locked; locked = null; } else { locked = cur; manual = 0; } save(); sync(); });
  }
  function lay(){
    var n = want(); document.body.dataset.cols = String(n); if (n === cur){ sync(); return; } cur = n;
    box.innerHTML = ''; box.className = 'mason' + (n > 1 ? ' on' : '');
    if (n === 1){ secs.forEach(function(sec){ box.appendChild(sec); }); }
    else {
      var cols = []; for (var i = 0; i < n; i++){ var c = document.createElement('div'); c.className = 'mcol'; box.appendChild(c); cols.push(c); }
      secs.forEach(function(sec){ var c = cols.reduce(function(a, b){ return b.offsetHeight < a.offsetHeight ? b : a; }); c.appendChild(sec); });
    }
    if (n > 1 || secs.__laid) fitLazy(); secs.__laid = true; sync();
  }
  lay();
  /* multi-column: balance the columns again once formulas are typeset (heights change) */
  art.__relay = function(){ if (cur > 1){ cur = 0; lay(); } };
  /* zooming / resizing drops a choice that was not locked and goes back to the recommended count */
  var tm, lastW = null; addEventListener('load', function(){ lastW = window.innerWidth; });
  window.addEventListener('resize', function(){ clearTimeout(tm); tm = setTimeout(function(){
    if (window.innerWidth === lastW) return; lastW = window.innerWidth; manual = 0; lay(); }, 150); });
}


/* ===== text subscripts written at runtime ===== */
var SUB_RE = /([A-Za-z0-9)α-ωΑ-Ω'])(?:_\{([^}]*)\}|_([A-Za-z0-9']+)|\^\{([^}]*)\})/;
var SUB_SKIP = 'svg,script,style,.katex,textarea,option,sub,sup';
function fixSubs(root){
  if (!root || root.nodeType !== 1 || !root.isConnected || root.closest(SUB_SKIP)) return;
  /* skip whole KaTeX / SVG subtrees at once instead of testing every text node with closest() */
  var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode: function(n){
    if (n.nodeType === 1) return n.matches(SUB_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    return SUB_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }}), n, todo = [];
  while ((n = w.nextNode())) todo.push(n);
  todo.forEach(function(n){
    var f = document.createDocumentFragment(), s = n.nodeValue, m;
    while ((m = SUB_RE.exec(s))){
      f.appendChild(document.createTextNode(s.slice(0, m.index + 1)));
      var sub = m[2] !== undefined ? m[2] : m[3], e = document.createElement(sub !== undefined ? 'sub' : 'sup');
      e.textContent = sub !== undefined ? sub : m[4]; f.appendChild(e);
      s = s.slice(m.index + m[0].length);
    }
    f.appendChild(document.createTextNode(s));
    n.parentNode.replaceChild(f, n);
  });
}
/* ===== make the viewBox big enough for everything drawn ===== */
/* batched: all style writes, then all measurements, then all viewBox writes, so the page is laid out once, not once per figure */
function fitList(svgs){
  svgs = svgs.filter(function(svg){ return !svg.closest('.katex'); });
  /* --vw = drawing width: CSS caps the on-screen scale so small and wide figures read at a similar size */
  svgs.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  var todo = [];
  svgs.forEach(function(svg){
    if (!svg.getBoundingClientRect().width) return;
    var vb = svg.viewBox.baseVal, b; try { b = svg.getBBox(); } catch(e){ return; }
    if (!b.width) return;
    var x0 = Math.min(vb.x, b.x - 4), y0 = Math.min(vb.y, b.y - 4), x1 = Math.max(vb.x + vb.width, b.x + b.width + 4), y1 = Math.max(vb.y + vb.height, b.y + b.height + 4);
    if (x0 < vb.x || y0 < vb.y || x1 > vb.x + vb.width || y1 > vb.y + vb.height) todo.push([svg, [x0, y0, x1 - x0, y1 - y0]]);
  });
  todo.forEach(function(t){ var svg = t[0];
    svg.setAttribute('viewBox', t[1].map(function(v){ return +v.toFixed(1); }).join(' '));
    svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
}
function fitSvgs(root){
  if (!root) return;
  var list = Array.prototype.slice.call(root.querySelectorAll('article svg[viewBox]'));
  if (root.matches && root.matches('article svg[viewBox]')) list.push(root);
  fitList(list);
}
/* load time: set the size variables on every figure (cheap), measure each one only when it comes near the screen */
var FIT_IO = null;
function fitLazy(){
  var all = Array.prototype.slice.call(document.querySelectorAll('article svg[viewBox]')).filter(function(s){ return !s.closest('.katex'); });
  all.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  if (!window.IntersectionObserver){ fitList(all); return; }
  /* measure only after the math fonts used in labels have loaded, otherwise widths are those of the fallback font */
  if (!fitLazy.fonts) fitLazy.fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('italic 14px KaTeX_Math'), document.fonts.load('14px KaTeX_Main')]).catch(function(){}) : Promise.resolve();
  fitLazy.fonts.then(function(){ observeFit(all); });
}
function observeFit(all){
  if (FIT_IO) FIT_IO.disconnect();
  FIT_IO = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.forEach(function(s){ FIT_IO.unobserve(s); });
    if (vis.length) fitList(vis);
  }, {rootMargin:'800px 0px'});
  all.forEach(function(s){ FIT_IO.observe(s); });
}

/* ===== an inline formula wider than its line: give it a line of its own that scrolls sideways (formulas never wrap) ===== */
function wideMath(root){
  var ks = Array.prototype.filter.call(root.querySelectorAll('.katex'), function(k){ return !k.parentNode.closest('.katex-display, svg, .tbl, .sidebar'); });
  ks.forEach(function(k){ k.classList.remove('kwide'); });
  var hit = ks.filter(function(k){
    var w = k.offsetWidth; if (!w) return false;
    var box = k.parentNode.closest('p, li, dd, summary, button, .cap, .ptext, .qt, .qex, .rs, .step, h1, h2, h3, h4, div');
    return box && w > box.clientWidth - 4;
  });
  hit.forEach(function(k){ k.classList.add('kwide'); });
}

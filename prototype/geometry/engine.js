'use strict';
/* Geometry sheets: one layout, one short recipe per shape (shapes/*.js). Recipe format: README.md */
const GEO = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const H = Math.sqrt(3) / 2;
  const ORDER = ['triangle', 'square', 'rectangle', 'circle', 'rhombus', 'parallelogram', 'trapezium', 'pentagon', 'hexagon', 'octagon'];
  const recipes = {};
  // Small wobble so lines look hand drawn; seeded, so a page is the same every time.
  let seed = 1;
  const wob = a => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647 - .5) * a; };

  function el(parent, tag, attrs, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    parent.appendChild(n);
    return n;
  }
  function line(g, x1, y1, x2, y2, o = {}) {
    const w = o.dash || o.straight ? 0 : 2.4;
    return el(g, 'path', {
      d: `M${x1 + wob(w)} ${y1 + wob(w)} Q${(x1 + x2) / 2 + wob(w * 2)} ${(y1 + y2) / 2 + wob(w * 2)} ${x2 + wob(w)} ${y2 + wob(w)}`,
      fill: 'none', stroke: o.stroke || '#000', 'stroke-width': o.width || 2, 'stroke-linecap': 'round', 'stroke-dasharray': o.dash || 'none'
    });
  }
  function poly(g, pts, o = {}) {
    if (o.fill) el(g, 'polygon', { points: pts.join(' '), fill: o.fill });
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; line(g, p[0], p[1], q[0], q[1], o); });
  }
  const circle = (g, x, y, r, o = {}) => el(g, 'circle', { cx: x, cy: y, r, fill: o.fill || 'none', stroke: o.stroke || '#000', 'stroke-width': o.width || 2, 'stroke-dasharray': o.dash || 'none', 'stroke-linecap': 'round' });
  const text = (g, x, y, s, size = 18, extra = {}) => el(g, 'text', Object.assign({ x, y, 'font-size': size }, extra), s);
  const box = (g, x, y, w, h) => el(g, 'rect', { x, y, width: w, height: h, rx: 14, fill: 'none', stroke: '#777', 'stroke-width': 1.4, 'stroke-dasharray': '6 5' });
  function writeLine(g, x, y, label) {
    const n = text(g, x, y, label, 17);
    const w = n.getComputedTextLength();
    line(g, x + w + 8, y + 3, x + w + 66, y + 3, { width: 1.5 });
  }
  // Corners of a regular shape with k sides; the default has a corner at the top. turn is in radians.
  const regular = (cx, cy, r, k, turn = 0) => Array.from({ length: k }, (_, j) => { const a = -Math.PI / 2 + turn + j * 2 * Math.PI / k; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

  /* ---------- answers, worked out from the drawing ---------- */
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.6;
  // Number of mirror lines of a polygon (points in order round the edge).
  function mirrorCount(pts) {
    const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
    const axes = [];
    const through = pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length]; return [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]]; });
    through.forEach(p => {
      const a = Math.atan2(p[1] - c[1], p[0] - c[0]), cos = Math.cos(2 * a), sin = Math.sin(2 * a);
      const ok = pts.every(q => { const x = q[0] - c[0], y = q[1] - c[1]; const r = [c[0] + x * cos + y * sin, c[1] + x * sin - y * cos]; return pts.some(s => near(r, s)); });
      const deg = ((a * 180 / Math.PI) % 180 + 180) % 180;
      if (ok && !axes.some(d => Math.min(Math.abs(d - deg), 180 - Math.abs(d - deg)) < 2)) axes.push(deg);
    });
    return axes.length;
  }
  // Number of pairs of sides that never meet (parallel).
  function parallelPairs(pts) {
    const dirs = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 360) % 180; });
    let n = 0;
    dirs.forEach((a, i) => dirs.slice(i + 1).forEach(b => { if (Math.min(Math.abs(a - b), 180 - Math.abs(a - b)) < 1.5) n++; }));
    return n;
  }
  function countTriangles(n) {
    let c = 0;
    for (let k = 1; k <= n; k++) {
      c += (n - k + 1) * (n - k + 2) / 2;
      if (n - 2 * k >= 0) c += (n - 2 * k + 1) * (n - 2 * k + 2) / 2;
    }
    return c;
  }
  // A grid of cols x rows cells, w by h, leaning by `skew` px per row. Returns how many squares and four-sided shapes are in it.
  function gridPuzzle(g, x, y, cols, rows, w, h, skew = 0) {
    for (let r = 0; r <= rows; r++) line(g, x + (rows - r) * skew, y + r * h, x + cols * w + (rows - r) * skew, y + r * h, { width: 2.4 });
    for (let c = 0; c <= cols; c++) line(g, x + c * w + rows * skew, y, x + c * w, y + rows * h, { width: 2.4 });
    let squares = 0;
    for (let k = 1; k <= Math.min(cols, rows); k++) squares += (cols - k + 1) * (rows - k + 1);
    return { squares, all: cols * (cols + 1) / 2 * (rows * (rows + 1) / 2) };
  }
  // "Find every ..." puzzle: `target` copies of drawTarget mixed with `others` distractors, on a grid of cells.
  function hunt(g, { x, y, w, h, target, others, drawTarget, drawOther }) {
    const n = target + others, cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols);
    const cw = w / cols, ch = h / rows, r = Math.min(cw, ch) * .4;
    const cells = Array.from({ length: cols * rows }, (_, i) => i);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor((wob(1) + .5) * (i + 1)) % (i + 1); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    cells.slice(0, n).forEach((c, i) => {
      const cx = x + (c % cols + .5) * cw, cy = y + (Math.floor(c / cols) + .5) * ch;
      if (i < target) drawTarget(g, cx, cy, r, i); else drawOther(g, cx, cy, r, i - target);
    });
    return target;
  }
  /* A net of six rectangles that may fold into a box with sides [a, b, c] (a cube when all equal).
     cells: six [col,row] squares of the net, joined edge to edge. Returns true when it folds up. */
  function net(g, cx, cy, cells, size = [30, 30, 30]) {
    const key = p => p.join(',');
    const want = new Set(cells.map(key)), seen = new Map();
    // Axes of the face in 3-D: u (across), v (down), n (out). dims maps axis index to length.
    const start = { c: cells[0], u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, 1] };
    const len = a => size[a.findIndex(q => q !== 0)];
    const neg = a => a.map(q => q ? -q : 0);
    const queue = [start];
    seen.set(key(start.c), start);
    while (queue.length) {
      const f = queue.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => {
        const c = [f.c[0] + dc, f.c[1] + dr];
        if (!want.has(key(c)) || seen.has(key(c))) return;
        const next = { c, u: f.u, v: f.v, n: f.n };
        if (dc === 1) { next.u = neg(f.n); next.n = f.u; }
        if (dc === -1) { next.u = f.n; next.n = neg(f.u); }
        if (dr === 1) { next.v = neg(f.n); next.n = f.v; }
        if (dr === -1) { next.v = f.n; next.n = neg(f.v); }
        seen.set(key(c), next); queue.push(next);
      });
    }
    const faces = [...seen.values()];
    const folds = faces.length === 6 && new Set(faces.map(f => key(f.n))).size === 6;
    const widths = {}, heights = {};
    faces.forEach(f => { widths[f.c[0]] = widths[f.c[0]] || len(f.u); heights[f.c[1]] = heights[f.c[1]] || len(f.v); });
    if (folds && faces.some(f => widths[f.c[0]] !== len(f.u) || heights[f.c[1]] !== len(f.v))) throw new Error('net drawn with sides that do not match');
    const offs = m => { let at = 0; const o = {}; Object.keys(m).map(Number).sort((a, b) => a - b).forEach(k => { o[k] = at; at += m[k]; }); return { o, total: at }; };
    const X = offs(widths), Y = offs(heights);
    faces.forEach(f => {
      const x = cx - X.total / 2 + X.o[f.c[0]], y = cy - Y.total / 2 + Y.o[f.c[1]], w = widths[f.c[0]], h = heights[f.c[1]];
      poly(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { width: 2, straight: true });
    });
    return folds;
  }

  /* ---------- the page ---------- */
  function task(g, n, y, words) {
    el(g, 'circle', { cx: 62, cy: y - 7, r: 16, fill: 'none', stroke: '#000', 'stroke-width': 2 });
    text(g, 62, y - 1, n, 18, { 'text-anchor': 'middle' });
    text(g, 88, y, words, 21);
  }
  // Everything a recipe draws goes in a band; tools/check_geometry.js fails if it spills out.
  const band = (g, name, x0, y0, x1, y1) => el(g, 'g', { 'data-band': [x0, y0, x1, y1].join(' '), 'data-name': name });
  function newPage(side, t, r, root) {
    const g = el(root, 'svg', { viewBox: '0 0 816 1056', class: 'page', role: 'img', 'aria-label': `${t.name} ${r.id} sheet, ${side}` });
    text(g, 46, 52, `Learning Kangaroo #LK-GEO${ORDER.indexOf(r.id) + 1}`, 22, { 'font-weight': 700 });
    text(g, 770, 52, `${t.name} · ${r.plural} · ${side}`, 18, { 'text-anchor': 'end' });
    line(g, 46, 66, 770, 66);
    return g;
  }
  const h = { el, line, poly, circle, text, box, writeLine, regular, mirrorCount, parallelPairs, countTriangles, gridPuzzle, hunt, net, H };

  function front(t, r, root, key) {
    const g = newPage('front', t, r, root);
    task(g, 1, 104, `Find ${r.a} at home. Draw it.`);
    box(g, 88, 118, 682, 150);

    task(g, 2, 306, r.trace.words(t));
    r.trace.draw(band(g, 'task2', 80, 318, 778, 470), t, h);

    task(g, 3, 500, 'Draw the other half, like a mirror.');
    const b3 = band(g, 'task3', 100, 510, 750, 720);
    for (let row = 0; row < 7; row++) for (let c = 0; c < 17; c++) el(b3, 'circle', { cx: 120 + c * 38, cy: 524 + row * 30, r: 2, fill: '#666' });
    line(b3, 424, 512, 424, 716, { dash: '10 8', width: 1.6 });
    const half = r.mirrorHalf(t).map(([c, row]) => [120 + c * 38, 524 + row * 30]);
    half.slice(0, -1).forEach((p, i) => line(b3, p[0], p[1], half[i + 1][0], half[i + 1][1], { width: 3 }));

    task(g, 4, 760, 'Draw every mirror line. Write how many.');
    const b4 = band(g, 'task4', 80, 776, 778, 980);
    const shapes = r.mirrors(t);
    const step = 682 / shapes.length;
    const answers = shapes.map((s, i) => {
      const x = 88 + i * step + (step - 120) / 2;
      writeLine(b4, x + 8, 956, 'lines:');
      if (s.circle) { circle(b4, x + 60, 855, s.circle, { width: 2.6 }); return `${s.name}: too many to count`; }
      const pts = s.pts.map(p => [x + p[0], 790 + p[1]]);
      poly(b4, pts, { width: 2.6 });
      return `${s.name}: ${mirrorCount(pts)}`;
    });
    key.push(`4: ${answers.join(', ')}.`);
  }

  // Task 5: a shape on an 18 x 7 grid, to slide, flip or turn. Recipes may give their own draw instead.
  function moveTask(g, t, r, key) {
    const m = r.move(t), u = 34, gx = 102, gy = 122;
    task(g, 5, 104, m.words);
    const b = band(g, 'task5', 80, 114, 778, 372);
    for (let c = 0; c <= 18; c++) line(b, gx + c * u, gy, gx + c * u, gy + 7 * u, { width: .7, stroke: '#999', straight: true });
    for (let row = 0; row <= 7; row++) line(b, gx, gy + row * u, gx + 18 * u, gy + row * u, { width: .7, stroke: '#999', straight: true });
    const P = ([c, row]) => [gx + c * u, gy + row * u];
    if (m.draw) { m.draw(b, t, h, P, u); if (m.key) key.push(`5: ${m.key}`); return; }
    poly(b, m.pts.map(P), { width: 3.2, fill: '#ddd' });
    let image;
    if (m.kind === 'slide') image = m.pts.map(([c, row]) => [c + m.by[0], row + m.by[1]]);
    if (m.kind === 'flip') { image = m.pts.map(([c, row]) => [2 * m.at - c, row]); line(b, ...P([m.at, 0]), ...P([m.at, 7]), { dash: '10 8', width: 2.2 }); }
    if (m.kind === 'turn') {
      const [a, z] = m.about;
      image = m.pts.map(([c, row]) => m.deg === 180 ? [2 * a - c, 2 * z - row] : [a - (row - z), z + (c - a)]);
      circle(b, ...P(m.about), 6, { fill: '#000' });
    }
    if (!image || image.some(([c, row]) => c < 0 || c > 18 || row < 0 || row > 7)) throw new Error(`${r.id}: task 5 answer is off the grid`);
  }

  function back(t, r, root, key) {
    const g = newPage('back', t, r, root);
    moveTask(g, t, r, key);

    task(g, 6, 408, r.count.words(t));
    const left = band(g, 'task6-count', 80, 420, 348, 660);
    const answer = r.count.draw(left, t, h);
    writeLine(left, 110, 646, 'I see:');
    key.push(`6: ${answer}.`);
    box(g, 356, 426, 414, 232);
    const right = band(g, 'task6-lines', 356, 426, 770, 658);
    const lines = r.lines.draw(right, t, h);
    if (lines) key.push(lines);

    task(g, 7, 704, r.make.words(t));
    const b7 = band(g, 'task7', 80, 716, 778, 878);
    const made = r.make.draw(b7, t, h);
    if (made) key.push(`7: ${made}`);
    const fill = r.make.fill(t);
    if (fill.lead) {
      const b8 = band(g, 'task7-fill', 80, 878, 778, 912);
      text(b8, 88, 896, fill.lead, 17);
      fill.blanks.forEach((w, i) => writeLine(b8, 226 + i * 182, 896, w + ':'));
    }

    line(g, 46, 920, 770, 920);
    const at = ORDER.indexOf(r.id);
    text(g, 46, 948, at < ORDER.length - 1 ? `My shape path: today, ${r.id}. Next, ${ORDER[at + 1]}.` : `My shape path: today, ${r.id}. That is all ten!`, 17);
    ORDER.forEach((id, i) => pathIcon(g, id, 80 + i * 73, 992, { width: 2, fill: i === at ? '#bbb' : null }));
  }
  function pathIcon(g, id, x, y, o) {
    const P = pts => poly(g, pts.map(([a, b]) => [x + a, y + b]), o);
    if (id === 'circle') circle(g, x, y, 22, o);
    else if (id === 'square') P([[-19, -19], [19, -19], [19, 19], [-19, 19]]);
    else if (id === 'rectangle') P([[-28, -15], [28, -15], [28, 15], [-28, 15]]);
    else if (id === 'rhombus') P([[0, -25], [18, 0], [0, 25], [-18, 0]]);
    else if (id === 'parallelogram') P([[-14, -16], [30, -16], [14, 16], [-30, 16]]);
    else if (id === 'trapezium') P([[-14, -16], [14, -16], [28, 16], [-28, 16]]);
    else {
      const k = { triangle: 3, pentagon: 5, hexagon: 6, octagon: 8 }[id];
      poly(g, regular(x, y, k === 3 ? 27 : 23, k, k === 8 ? Math.PI / 8 : 0), o);
    }
  }

  // Draws the two pages of one shape into `root`; returns the grown-up key lines.
  function sheet(id, track, root) {
    const r = recipes[id], t = Object.assign({ name: track === 'roo' ? 'Roo' : 'Joey', roo: track === 'roo' });
    const key = [];
    seed = 7;
    root.textContent = '';
    front(t, r, root, key);
    back(t, r, root, key);
    return key;
  }
  return { ORDER, recipes, add: r => { recipes[r.id] = r; }, sheet, h };
})();

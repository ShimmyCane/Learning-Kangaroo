'use strict';
/* Shape play: 40 picture pages (20 sheets, two-sided). Pages 1-28 are for exploring alone, 29-40 are done together.
   Uses the drawing helpers in ../geometry/engine.js. Page is 816 x 1056; content stays inside x 46-770, y 92-1012. */
const PLAY = (() => {
  const h = GEO.h, TAU = Math.PI * 2;
  const P = (g, pts, o = {}) => h.poly(g, pts, Object.assign({ width: 3 }, o));
  const L = (g, a, b, o = {}) => h.line(g, a[0], a[1], b[0], b[1], Object.assign({ width: 3 }, o));
  const C = (g, x, y, r, o = {}) => h.circle(g, x, y, r, Object.assign({ width: 3 }, o));
  const T = (g, x, y, s, size = 18, anchor = 'middle') => h.text(g, x, y, s, size, { 'text-anchor': anchor });
  const DOT = { dash: '3 9', width: 2.6 };
  const reg = (x, y, r, n, turn = 0) => h.regular(x, y, r, n, turn);
  const rect = (x, y, w, ht) => [[x, y], [x + w, y], [x + w, y + ht], [x, y + ht]];
  const turnPts = (pts, x, y, a) => pts.map(([px, py]) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)]);
  const SH = {
    circle: (g, x, y, r, o) => C(g, x, y, r, o),
    square: (g, x, y, r, o, a = 0) => P(g, reg(x, y, r * 1.15, 4, Math.PI / 4 + a), o),
    triangle: (g, x, y, r, o, a = 0) => P(g, reg(x, y, r * 1.2, 3, a), o),
    rectangle: (g, x, y, r, o, a = 0) => P(g, turnPts(rect(-r * 1.3, -r * .7, r * 2.6, r * 1.4), x, y, a), o),
    rhombus: (g, x, y, r, o, a = 0) => P(g, turnPts([[0, -r * 1.3], [r * .75, 0], [0, r * 1.3], [-r * .75, 0]], x, y, a), o),
    hexagon: (g, x, y, r, o, a = 0) => P(g, reg(x, y, r * 1.1, 6, a), o),
    star: (g, x, y, r, o) => P(g, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .55 : r * 1.3; return [x + q * Math.cos(a), y + q * Math.sin(a)]; }), o)
  };
  // Fill patterns for colour keys, so a key works in black and white.
  const swatch = (g, x, y) => h.circle(g, x, y, 17, { width: 2, dash: '4 5' });
  const key = (g, names) => names.forEach((n, i) => { const x = 408 + (i - (names.length - 1) / 2) * 150; SH[n](g, x - 30, 128, 26); L(g, [x + 5, 128], [x + 18, 128], { width: 2 }); swatch(g, x + 40, 128); });
  const grid = (g, x, y, n, m, s) => { for (let c = 0; c < n; c++) for (let r = 0; r < m; r++) h.circle(g, x + c * s, y + r * s, 3.5, { fill: '#666', stroke: '#666', width: 1 }); };
  const path = (g, x, y, s, pts, o) => pts.slice(1).forEach((p, i) => L(g, [x + pts[i][0] * s, y + pts[i][1] * s], [x + p[0] * s, y + p[1] * s], o));
  const shuffle = (n, start) => { let v = start; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { v = (v * 48271) % 2147483647; const j = v % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---- alone ---- */
  function scene(g) {
    key(g, ['circle', 'square', 'triangle', 'rectangle']);
    C(g, 660, 260, 60);
    P(g, rect(180, 560, 300, 300)); P(g, [[150, 560], [330, 370], [510, 560]]);
    P(g, rect(290, 710, 80, 150)); P(g, rect(215, 610, 80, 80)); P(g, rect(365, 610, 80, 80)); C(g, 330, 490, 34); C(g, 352, 790, 7);
    P(g, rect(410, 410, 40, 90));
    P(g, rect(610, 700, 50, 160)); P(g, [[545, 700], [635, 540], [725, 700]]); P(g, [[570, 610], [635, 490], [700, 610]]);
    P(g, rect(60, 860, 696, 70)); [130, 250, 560, 690].forEach(x => C(g, x, 895, 22));
    [[120, 260], [250, 230], [420, 270]].forEach(([x, y]) => P(g, rect(x, y, 90, 42)));
  }
  function robot(g) {
    key(g, ['circle', 'square', 'triangle', 'rectangle']);
    P(g, rect(308, 250, 200, 200)); C(g, 362, 320, 30); C(g, 454, 320, 30); P(g, rect(358, 385, 100, 30));
    L(g, [408, 250], [408, 205]); C(g, 408, 188, 17);
    P(g, rect(268, 470, 280, 270));
    [[318, 530], [408, 530], [498, 530]].forEach(([x, y]) => C(g, x, y, 28));
    P(g, [[408, 600], [330, 710], [486, 710]]);
    P(g, rect(160, 490, 100, 50)); P(g, rect(556, 490, 100, 50)); P(g, [[160, 540], [120, 620], [200, 620]]); P(g, [[656, 540], [616, 620], [696, 620]]);
    P(g, rect(300, 750, 70, 160)); P(g, rect(446, 750, 70, 160)); P(g, rect(280, 910, 90, 90)); P(g, rect(446, 910, 90, 90));
  }
  function shadows(g) {
    const items = [['triangle', .5], ['star', 0], ['rhombus', 1.2], ['hexagon', .3], ['rectangle', -.6]];
    const order = [3, 0, 4, 2, 1];
    items.forEach(([n, a], i) => {
      const y = 180 + i * 180;
      SH[n](g, 170, y, 55, { width: 3 }, a); h.circle(g, 290, y, 7, { fill: '#000' });
      const [m, b] = items[order[i]];
      SH[m](g, 646, y, 55, { fill: '#333', width: 3 }, b); h.circle(g, 526, y, 7, { fill: '#000' });
    });
  }
  function halves(g) {
    // Each pair is [left half, right half] around a vertical cut at x = 0.
    const H = [
      [[[0, -60], [-55, 40], [0, 40]], [[0, -60], [55, 40], [0, 40]]],
      [[[0, -55], [-55, -55], [-55, 55], [0, 55]], [[0, -55], [55, -55], [55, 55], [0, 55]]],
      [[[0, -65], [-45, 0], [0, 65]], [[0, -65], [45, 0], [0, 65]]],
      [[[0, -55], [-35, -55], [-65, 0], [-35, 55], [0, 55]], [[0, -55], [35, -55], [65, 0], [35, 55], [0, 55]]],
      [Array.from({ length: 13 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 12; return [60 * Math.cos(a), 60 * Math.sin(a)]; }), Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [60 * Math.cos(a), 60 * Math.sin(a)]; })]
    ];
    const order = [2, 4, 0, 1, 3];
    H.forEach(([left], i) => {
      const y = 180 + i * 180;
      P(g, left.map(([x, q]) => [200 + x, y + q])); h.circle(g, 270, y, 7, { fill: '#000' });
      P(g, H[order[i]][1].map(([x, q]) => [586 + x, y + q])); h.circle(g, 526, y, 7, { fill: '#000' });
    });
  }
  // A crowd of shapes: circle every one that matches the one at the top.
  function hunt(target, seed) {
    return g => {
      SH[target](g, 408, 140, 34); C(g, 408, 140, 58, { dash: '8 7', width: 2.5 });
      const odd = [[[-48, 30], [52, 30], [30, -12]], [[-10, -50], [14, 40], [-26, 40]], [[-44, -30], [44, -6], [-20, 34]]];
      const others = ['circle', 'square', 'triangle', 'rectangle', 'rhombus'].filter(n => n !== target && !(target === 'rectangle' && n === 'square'));
      shuffle(20, seed).forEach((slot, i) => {
        const x = 140 + (slot % 4) * 180, y = 290 + Math.floor(slot / 4) * 160, a = (i * 1.1) % TAU;
        if (i < 8) {
          if (target === 'triangle' && i % 2) P(g, turnPts(odd[(i >> 1) % 3], x, y, a));
          else SH[target](g, x, y, 30 + (i % 3) * 12, {}, a);
        } else SH[others[i % others.length]](g, x, y, 34 + (i % 3) * 8, {}, a);
      });
    };
  }
  function tangle(g) {
    SH.triangle(g, 408, 140, 34); C(g, 408, 140, 58, { dash: '8 7', width: 2.5 });
    P(g, rect(130, 280, 330, 330)); C(g, 500, 430, 180); P(g, [[180, 850], [440, 380], [700, 850]]);
    P(g, rect(380, 640, 340, 200)); C(g, 250, 760, 150); P(g, [[520, 250], [740, 300], [560, 620]]); P(g, [[90, 560], [300, 470], [260, 690]]);
  }
  // Path of one shape from the start (top left) to the home (bottom right).
  function maze(sequence) {
    return g => {
      const N = 6, M = 7, x = c => 148 + c * 100, y = r => 270 + r * 105;
      sequence.forEach((n, i) => SH[n](g, 408 + (i - (sequence.length - 1) / 2) * 90, 130, 24));
      const way = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [3, 3], [3, 2], [4, 2], [5, 2], [5, 3], [5, 4], [4, 4], [4, 5], [4, 6], [5, 6]];
      const names = ['circle', 'square', 'triangle'];
      for (let c = 0; c < N; c++) for (let r = 0; r < M; r++) {
        const at = way.findIndex(p => p[0] === c && p[1] === r);
        let n;
        if (at >= 0) n = sequence[at % sequence.length];
        else if (sequence.length === 1) n = names[1 + (c + r * 2) % 2];
        else n = names[(c * 2 + r + 1) % 3];
        SH[n](g, x(c), y(r), 28);
      }
      L(g, [66, y(0)], [112, y(0)]); P(g, [[112, y(0) - 10], [130, y(0)], [112, y(0) + 10]], { fill: '#000' });
      P(g, rect(700, y(6) - 20, 52, 44)); P(g, [[692, y(6) - 20], [726, y(6) - 55], [760, y(6) - 20]]);
    };
  }
  function patterns(rows) {
    return g => rows.forEach((unit, i) => {
      const y = 170 + i * 170;
      for (let k = 0; k < 8; k++) {
        const x = 95 + k * 90;
        if (k >= 6) { h.box(g, x - 40, y - 45, 80, 90); continue; }
        const [n, a = 0] = unit[k % unit.length].split(':');
        SH[n](g, x, y, 30, {}, +a);
      }
    });
  }
  function mirror(shapes) {
    return g => shapes.forEach((pts, i) => {
      const y = 120 + i * 450;
      grid(g, 168, y, 11, 9, 48);
      L(g, [408, y - 20], [408, y + 404], { dash: '12 9', width: 2.2 });
      path(g, 408, y, 48, pts);
    });
  }
  function copy(figures, n) {
    return g => figures.forEach((pts, i) => {
      const s = 220 / (n - 1), y = 110 + i * (figures.length === 3 ? 305 : 450), x = 100;
      grid(g, x, y, n, n, s); grid(g, x + 396, y, n, n, s);
      path(g, x, y, s, pts);
      L(g, [378, y + 110], [430, y + 110]); P(g, [[430, y + 100], [448, y + 110], [430, y + 120]], { fill: '#000' });
    });
  }
  function dots(figs) {
    return g => figs.forEach(({ pts, at }) => pts.forEach(([x, y], i) => {
      h.circle(g, at[0] + x, at[1] + y, 6, { fill: '#000' });
      const d = Math.hypot(x, y) || 1;
      T(g, at[0] + x + x / d * 22, at[1] + y + y / d * 22 + 7, String(i + 1), 21);
    }));
  }
  function roads(g) {
    [30, 0].forEach(off => { C(g, 250, 280, 130 - off); P(g, reg(566, 310, 170 - off * 1.6, 3)); P(g, rect(110 + off, 500 + off, 260 - off * 2, 260 - off * 2)); P(g, rect(430 + off, 540 + off, 300 - off * 2, 180 - off * 1.4)); P(g, reg(408, 900, 112 - off, 6, Math.PI / 6)); });
    C(g, 250, 280, 115, DOT); P(g, reg(566, 310, 146, 3), DOT); P(g, rect(125, 515, 230, 230), DOT); P(g, rect(445, 555, 270, 159), DOT); P(g, reg(408, 900, 97, 6, Math.PI / 6), DOT);
  }
  function nest(g) {
    [['circle', 220, 280], ['square', 596, 280], ['triangle', 220, 750], ['hexagon', 596, 750]].forEach(([n, x, y]) => {
      SH[n](g, x, y, 24); SH[n](g, x, y, 48); SH[n](g, x, y, 74, DOT); SH[n](g, x, y, 112, { dash: '2 16', width: 2 });
    });
  }
  function grow(g) {
    [180, 480, 780].forEach((y, row) => {
      for (let i = 0; i < 3; i++) {
        const x = 90 + i * 130, s = 30 + i * 30;
        if (row === 0) P(g, rect(x, y + 90 - s, s, s));
        if (row === 1) P(g, [[x, y + 90], [x + s, y + 90], [x + s / 2, y + 90 - s * .87]]);
        if (row === 2) C(g, x + 30, y + 40, s / 2);
      }
      h.box(g, 500, y - 60, 250, 180);
    });
  }
  function doodle(g) {
    ['circle', 'triangle', 'square', 'rectangle', 'rhombus', 'hexagon'].forEach((n, i) => {
      const x = 58 + (i % 2) * 362, y = 100 + Math.floor(i / 2) * 305;
      h.box(g, x, y, 338, 285); SH[n](g, x + 169, y + 142, 50);
    });
  }
  function faces(g) {
    [['circle', 230, 290], ['triangle', 586, 310], ['square', 230, 750], ['hexagon', 586, 750]].forEach(([n, x, y], i) => {
      SH[n](g, x, y, 140);
      if (i === 0) { C(g, x - 40, y - 30, 14, { fill: '#000' }); C(g, x + 40, y - 30, 14, { fill: '#000' }); path(g, x, y + 40, 1, [[-50, 0], [-20, 25], [20, 25], [50, 0]]); }
      if (i === 1) { C(g, x - 30, y, 14, { fill: '#000' }); C(g, x + 30, y, 14, { fill: '#000' }); }
      if (i === 2) C(g, x - 40, y - 30, 14, { fill: '#000' });
    });
  }
  // Colour one box in the column for every shape in the pile.
  function graph(g) {
    const kinds = ['circle', 'triangle', 'square', 'star'], howMany = [5, 3, 6, 4];
    const pile = howMany.flatMap((n, k) => Array(n).fill(kinds[k]));
    shuffle(18, 77).forEach((from, slot) => SH[pile[from]](g, 130 + (slot % 6) * 112, 150 + Math.floor(slot / 6) * 115, 32, {}, from * .4));
    kinds.forEach((n, k) => {
      const x = 184 + k * 120;
      for (let r = 0; r < 7; r++) P(g, rect(x, 480 + r * 66, 90, 66), { width: 2 });
      SH[n](g, x + 45, 985, 22);
    });
  }
  function oddOne(g) {
    const rows = [['circle', 'circle', 'square', 'circle'], ['square:.78', 'triangle', 'triangle:1', 'triangle:2.3'], ['square', 'square:.5', 'rectangle', 'square:1'], ['rhombus', 'hexagon', 'rhombus:1', 'rhombus:2'], ['triangle', 'triangle', 'triangle:3.14', 'circle']];
    rows.forEach((row, i) => {
      const y = 175 + i * 178;
      h.box(g, 58, y - 80, 700, 160);
      row.forEach((s, k) => { const [n, a = 0] = s.split(':'); SH[n](g, 160 + k * 165, y, 40, {}, +a); });
    });
  }
  function corners(g) {
    const items = [['square', .4], ['triangle', 2], ['circle', 0], ['rectangle', -.3], ['triangle', .9], ['square', 0], ['circle', 0], ['rhombus', .6]];
    items.forEach(([n, a], i) => { const x = 130 + (i % 4) * 185, y = 190 + Math.floor(i / 4) * 190; SH[n](g, x, y, 45, {}, a); h.circle(g, x, y + 82, 6, { fill: '#000' }); });
    [[0, 164], [3, 408], [4, 652]].forEach(([n, x]) => {
      P(g, rect(x - 100, 730, 200, 230)); P(g, [[x - 115, 730], [x, 640], [x + 115, 730]]);
      for (let i = 0; i < n; i++) h.circle(g, x + (i - (n - 1) / 2) * 34, 706, 11, { fill: '#000' });
      if (!n) C(g, x, 706, 15, { width: 2 });
    });
  }
  const TS = 80, TH = TS * h.H;
  function triangles(g, sample) {
    const x0 = 88, y0 = 120, rows = 12, cols = 8;
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      const shift = r % 2 ? TS / 2 : 0, x = x0 + i * TS + shift, y = y0 + r * TH;
      P(g, [[x, y], [x + TS, y], [x + TS / 2, y + TH]], { width: 1.2, straight: true });
      if (i < cols - 1) P(g, [[x + TS / 2, y + TH], [x + TS * 1.5, y + TH], [x + TS, y]], { width: 1.2, straight: true });
    }
    if (sample) {
      // One hexagon already coloured, as a start.
      const cx = x0 + 2 * TS, cy = y0 + 2 * TH;
      h.el(g, 'polygon', { points: reg(cx, cy, TS, 6, Math.PI / 2).join(' '), fill: '#bbb', 'fill-opacity': .7 });
      P(g, reg(cx, cy, TS, 6, Math.PI / 2), { width: 4 });
    }
  }
  function quiltCopy(g) {
    const s = 72;
    const block = [[0, 0, 0], [1, 0, 1], [2, 0, 0], [3, 0, 1], [1, 1, 2], [2, 1, 3], [1, 2, 1], [2, 2, 0], [0, 3, 1], [1, 3, 0], [2, 3, 1], [3, 3, 0]];
    [120, 560].forEach((y, k) => {
      const x = 264;
      for (let i = 0; i <= 4; i++) { L(g, [x + i * s, y], [x + i * s, y + 4 * s], { width: 1.5 }); L(g, [x, y + i * s], [x + 4 * s, y + i * s], { width: 1.5 }); }
      if (k === 0) block.forEach(([c, r, q]) => {
        const corner = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => [x + (c + a) * s, y + (r + b) * s]);
        P(g, [corner[q], corner[(q + 1) % 4], corner[(q + 3) % 4]], { fill: '#555', width: 2, straight: true });
      });
    });
    L(g, [408, 432], [408, 530]); P(g, [[398, 530], [408, 548], [418, 530]], { fill: '#000' });
  }
  function quiltOwn(g) {
    const s = 110, x = 78, y = 170;
    for (let c = 0; c < 6; c++) for (let r = 0; r < 7; r++) { P(g, rect(x + c * s, y + r * s, s, s), { width: 2 }); L(g, (c + r) % 2 ? [x + c * s, y + r * s] : [x + (c + 1) * s, y + r * s], (c + r) % 2 ? [x + (c + 1) * s, y + (r + 1) * s] : [x + c * s, y + (r + 1) * s], { dash: '3 8', width: 1.6 }); }
  }

  /* ---- together ---- */
  // Tangram in a 4 x 4 square, y down. The seven pieces fill it exactly.
  const TAN = [[[0, 0], [4, 0], [2, 2]], [[0, 0], [2, 2], [0, 4]], [[4, 2], [4, 4], [2, 4]], [[4, 0], [4, 2], [3, 3], [3, 1]], [[3, 1], [3, 3], [2, 2]], [[2, 2], [3, 3], [2, 4], [1, 3]], [[1, 3], [2, 4], [0, 4]]];
  const U = 130;
  const tanCut = g => TAN.forEach(p => P(g, p.map(([x, y]) => [148 + x * U, 240 + y * U]), { straight: true }));
  const decorate = g => { for (let i = 0; i < 9; i++) for (let j = 0; j < 12; j++) SH[['circle', 'triangle', 'square', 'star'][(i + j) % 4]](g, 88 + i * 80, 130 + j * 76, 24, { width: 2 }); };
  // Silhouettes at the same size as the cut pieces. Each is a known arrangement, so it is certain to fit:
  // big square = 2 big triangles; square = middle + 2 small; small square = the square piece or 2 small;
  // house = the square piece + 1 small triangle; corner triangle = middle piece or 2 small.
  function tanMats(g) {
    const u = U, d = u * Math.SQRT2, grey = { fill: '#ccc', straight: true };
    P(g, rect(70, 100, 2 * d, 2 * d), grey);
    P(g, rect(486, 100, 2 * u, 2 * u), grey);
    P(g, rect(530, 420, d, d), grey);
    P(g, [[90, 720], [220, 590], [350, 720], [220 + d / 2, 720], [220 + d / 2, 720 + d], [220 - d / 2, 720 + d], [220 - d / 2, 720]], grey);
    P(g, [[440, 660], [440 + 2 * u, 660], [440, 660 + 2 * u]], grey);
  }
  const S = 92, Sh = S * h.H;
  const BLOCK = {
    tri: [[0, 0], [S, 0], [S / 2, -Sh]], rh: [[0, 0], [S, 0], [S * 1.5, -Sh], [S / 2, -Sh]],
    trap: [[0, 0], [S * 2, 0], [S * 1.5, -Sh], [S / 2, -Sh]], hex: [[S / 2, 0], [S * 1.5, 0], [S * 2, -Sh], [S * 1.5, -2 * Sh], [S / 2, -2 * Sh], [0, -Sh]]
  };
  function blockCut(g) {
    const put = (n, x, y) => P(g, BLOCK[n].map(([a, b]) => [x + a, y + b]), { straight: true });
    put('hex', 100, 270); put('hex', 320, 270); put('hex', 540, 270);
    [0, 1, 2].forEach(i => put('trap', 90 + i * 225, 400));
    [0, 1, 2, 3].forEach(i => put('trap', 70 + (i % 2) * 350 + 60, 530 + Math.floor(i / 2) * 120));
    [0, 1, 2, 3].forEach(i => put('rh', 70 + i * 180, 760));
    [0, 1, 2, 3, 4, 5].forEach(i => put('tri', 90 + i * 112, 890));
  }
  function blockMats(g) {
    P(g, reg(408, 290, S * 2, 6, Math.PI / 2), { fill: '#ccc', straight: true });
    P(g, [[80, 700], [80 + 3 * S, 700], [80 + 1.5 * S, 700 - 3 * Sh]], { fill: '#ccc', straight: true });
    const fx = 560, fy = 800, r = S;
    P(g, reg(fx, fy, r, 6, Math.PI / 2), { fill: '#ccc', straight: true });
    [0, 1, 2, 3, 4, 5].forEach(k => { const a = k * Math.PI / 3, b = a + Math.PI / 3, v = t => [fx + r * Math.cos(t), fy + r * Math.sin(t)]; const m = (a + b) / 2; P(g, [v(a), [fx + r * Math.sqrt(3) * Math.cos(m), fy + r * Math.sqrt(3) * Math.sin(m)], v(b)], { fill: '#ccc', straight: true }); });
  }
  // Two squares to cut out, fold in half twice along the dashes, then cut once along the solid line.
  function oneCut(g) {
    [[408, 300, [[0, -110], [110, 0]]], [408, 780, [[0, -100], [60, 0]]]].forEach(([x, y, c]) => {
      P(g, rect(x - 200, y - 200, 400, 400), { straight: true });
      L(g, [x, y - 200], [x, y + 200], DOT); L(g, [x - 200, y], [x + 200, y], DOT);
      L(g, [x + c[0][0], y + c[0][1]], [x + c[1][0], y + c[1][1]], { width: 4, straight: true });
      T(g, x + 120, y - 130, '✂', 44);
    });
  }
  function middles(g) {
    [[[90, 150], [380, 130], [330, 450], [130, 370]], [[470, 180], [740, 130], [690, 470], [450, 420]], [[100, 560], [720, 610], [440, 700], [260, 940]]].forEach(q => {
      P(g, q);
      q.forEach((p, i) => { const n = q[(i + 1) % 4]; h.circle(g, (p[0] + n[0]) / 2, (p[1] + n[1]) / 2, 8, { fill: '#000' }); });
    });
  }
  function stitch(g) {
    const corner = (o, a, b, n) => {
      const out = a[0] < b[0] ? -18 : 18;
      L(g, o, a, { width: 2 }); L(g, o, b, { width: 2 });
      const at = (p, k) => [o[0] + (p[0] - o[0]) * k / n, o[1] + (p[1] - o[1]) * k / n];
      for (let k = 1; k <= n; k++) [[at(a, k), k], [at(b, k), n + 1 - k]].forEach(([p, label], side) => {
        h.circle(g, p[0], p[1], 4, { fill: '#000' });
        T(g, p[0] + (side ? 0 : out), p[1] + (side ? 24 : 6), String(label), 16);
      });
      L(g, at(a, 1), at(b, n), { width: 1.5 });
    };
    corner([180, 440], [180, 120], [500, 440], 8);
    corner([630, 960], [630, 600], [270, 960], 9);
  }
  // Which print does each solid make in playdough?
  function stamps(g) {
    const ell = (x, y) => h.el(g, 'ellipse', { cx: x, cy: y, rx: 55, ry: 18, fill: 'none', stroke: '#000', 'stroke-width': 3 });
    const solids = [
      y => { ell(190, y - 55); L(g, [135, y - 55], [135, y + 50]); L(g, [245, y - 55], [245, y + 50]); h.el(g, 'path', { d: `M135 ${y + 50} A55 18 0 0 0 245 ${y + 50}`, fill: 'none', stroke: '#000', 'stroke-width': 3 }); },
      y => { P(g, rect(135, y - 40, 90, 90)); path(g, 0, 0, 1, [[135, y - 40], [165, y - 70], [255, y - 70], [255, y + 20], [225, y + 50]]); L(g, [225, y - 40], [255, y - 70]); },
      y => { P(g, [[130, y + 45], [220, y + 45], [175, y - 50]]); path(g, 0, 0, 1, [[175, y - 50], [225, y - 68], [270, y + 27], [220, y + 45]]); },
      y => { P(g, rect(110, y - 15, 140, 60)); path(g, 0, 0, 1, [[110, y - 15], [140, y - 45], [280, y - 45], [280, y + 15], [250, y + 45]]); L(g, [250, y - 15], [280, y - 45]); }
    ];
    const prints = [y => P(g, rect(575, y - 45, 90, 90)), y => P(g, reg(620, y + 8, 62, 3)), y => P(g, rect(550, y - 30, 140, 60)), y => C(g, 620, y, 52)];
    solids.forEach((draw, i) => { const y = 210 + i * 210; draw(y); h.circle(g, 340, y, 7, { fill: '#000' }); prints[i](y); h.circle(g, 490, y, 7, { fill: '#000' }); });
  }
  function homeHunt(g) {
    ['circle', 'square', 'triangle', 'rectangle', 'rhombus', 'hexagon'].forEach((n, i) => {
      const x = 58 + (i % 2) * 362, y = 100 + Math.floor(i / 2) * 305;
      h.box(g, x, y, 338, 285); SH[n](g, x + 45, y + 45, 24);
    });
  }

  const pattern1 = [['circle', 'square'], ['triangle', 'circle'], ['star', 'star', 'square'], ['circle', 'triangle', 'square'], ['square', 'circle', 'circle']];
  const pattern2 = [['triangle', 'triangle:3.14'], ['rectangle', 'rectangle:1.57'], ['triangle', 'triangle:1.57', 'triangle:3.14', 'triangle:4.71'], ['square', 'square:.78'], ['rhombus', 'rhombus:1.57', 'circle']];
  const P2 = (act, draw, adult) => ({ act, draw, adult });
  const pages = [
    P2('crayon', scene), P2('crayon', robot),
    P2('line', shadows), P2('line', halves),
    P2('circle', hunt('triangle', 11)), P2('circle', hunt('rectangle', 29)),
    P2('pencil', tangle), P2('crayon', graph),
    P2('pencil', maze(['circle'])), P2('pencil', maze(['circle', 'square', 'triangle'])),
    P2('pencil', patterns(pattern1)), P2('pencil', patterns(pattern2)),
    P2('pencil', mirror([[[0, 0], [-4, 3], [-1, 3], [-4, 6], [-1, 6], [-1, 8], [0, 8]], [[0, 1], [-4, 0], [-5, 3], [-2, 4], [-4, 6], [-2, 8], [0, 6]]])),
    P2('pencil', mirror([[[0, 0], [-3, 2], [-3, 8], [-1, 8], [-1, 5], [0, 5]], [[0, 0], [-2, 3], [-2, 5], [-4, 8], [-2, 7], [-1, 8], [0, 7]]])),
    P2('pencil', copy([[[0, 2], [1, 0], [2, 2], [0, 2]], [[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]], [[1, 0], [2, 1], [1, 2], [0, 1], [1, 0]]], 3)),
    P2('pencil', copy([[[0, 1], [2, 0], [4, 1], [4, 4], [0, 4], [0, 1], [4, 1]], [[1, 0], [3, 0], [4, 2], [3, 4], [1, 4], [0, 2], [1, 0]]], 5)),
    P2('pencil', dots([{ at: [408, 330], pts: [[0, -200], [118, 162], [-190, -62], [190, -62], [-118, 162]] }, { at: [408, 780], pts: [[0, -170], [150, -85], [150, 85], [0, 170], [-150, 85], [-150, -85]] }])),
    P2('pencil', dots([{ at: [408, 560], pts: [[0, -430], [110, -250], [110, 120], [230, 290], [110, 240], [50, 340], [-50, 340], [-110, 240], [-230, 290], [-110, 120], [-110, -250]] }])),
    P2('pencil', roads), P2('pencil', nest),
    P2('pencil', grow), P2('pencil', doodle),
    P2('pencil', faces), P2('circle', oddOne),
    P2('line', corners), P2('crayon', g => triangles(g, true)),
    P2('crayon', quiltCopy), P2('crayon', quiltOwn),
    P2('scissors', tanCut, 'Colour the back first, then cut along the lines: seven pieces. Keep them in an envelope.'),
    P2('crayon', decorate, 'Back of the tangram pieces. Colour before cutting.'),
    P2('hands', tanMats, 'Fill each grey shape with tangram pieces. Turning and flipping allowed; many answers.'),
    P2('hands', blockMats, 'Fill each grey shape with the cut shapes from the next sheet. Then find another way.'),
    P2('scissors', blockCut, 'Colour the back first, then cut out. Use with the grey shapes.'),
    P2('crayon', decorate, 'Back of the pattern pieces. Colour before cutting.'),
    P2('scissors', oneCut, 'Cut out a square. Fold on both dashed lines, solid line outside. Cut it once. Guess, then open.'),
    P2('crayon', decorate, 'Back of the folding squares. Colour before cutting.'),
    P2('line', middles, 'Join the dots round each shape with a ruler. What appears? (The same kind every time.)'),
    P2('line', stitch, 'Rule a line from each number to the same number. The first is done. A curve appears.'),
    P2('line', stamps, 'Press a box, tin or block into playdough, then match each solid to its print.'),
    P2('pencil', homeHunt, 'Find one at home for each shape, and draw it or stick in a picture.')
  ];

  // Small picture at the top right saying what to do, for a child who does not read yet.
  function icon(g, act) {
    const x = 735, y = 48;
    if (act === 'pencil') { P(g, [[x - 20, y + 14], [x - 14, y], [x + 16, y - 30], [x + 26, y - 20], [x - 4, y + 9]], { width: 2 }); L(g, [x - 14, y], [x - 4, y + 9], { width: 2 }); }
    if (act === 'crayon') { P(g, [[x - 18, y + 12], [x - 14, y - 4], [x + 14, y - 32], [x + 28, y - 18], [x, y + 10]], { width: 2, fill: '#999' }); }
    if (act === 'circle') { C(g, x, y - 10, 20, { dash: '7 5', width: 2.5 }); h.circle(g, x, y - 10, 6, { fill: '#000' }); }
    if (act === 'line') { h.circle(g, x - 18, y, 6, { fill: '#000' }); h.circle(g, x + 20, y - 24, 6, { fill: '#000' }); L(g, [x - 18, y], [x + 20, y - 24], { width: 2.5 }); }
    if (act === 'scissors') T(g, x, y + 4, '✂', 46);
    if (act === 'hands') { P(g, [[x - 26, y + 10], [x - 6, y - 26], [x + 2, y + 10]], { width: 2, fill: '#999' }); P(g, rect(x + 6, y - 12, 22, 22), { width: 2 }); }
  }
  function render(root, which) {
    root.textContent = '';
    pages.forEach((p, i) => {
      const together = i >= 28;
      if ((which === 'alone' && together) || (which === 'together' && !together)) return;
      const g = h.el(root, 'svg', { viewBox: '0 0 816 1056', class: 'page', role: 'img', 'aria-label': `Shape play page ${i + 1}` });
      h.text(g, 46, 48, `Learning Kangaroo #LK-SP${String(Math.floor(i / 2) + 1).padStart(2, '0')}`, 22, { 'font-weight': 700 });
      T(g, 408, 48, i % 2 ? 'back' : 'front', 14);
      icon(g, p.act);
      L(g, [46, 66], [770, 66], { width: 2 });
      const body = h.el(g, 'g', { class: 'body' });
      p.draw(body);
      if (p.adult) T(g, 408, 1036, p.adult, 14);
    });
  }
  return { pages, render };
})();

'use strict';
/* Spatial missions: a few hard puzzles spoken to the child. Every answer is worked out here, not typed. */
const MISSIONS = (() => {
  const h = GEO.h, S = SOLVE;
  const L = (g, a, b, o = {}) => h.line(g, a[0], a[1], b[0], b[1], Object.assign({ width: 3 }, o));
  const P = (g, pts, o = {}) => h.poly(g, pts, Object.assign({ width: 3 }, o));
  const R = (g, x, y, w, ht, o) => P(g, [[x, y], [x + w, y], [x + w, y + ht], [x, y + ht]], o);
  const T = (g, x, y, s, size = 18, anchor = 'start', extra = {}) => h.text(g, x, y, s, size, Object.assign({ 'text-anchor': anchor }, extra));
  const fill = (g, pts, colour) => h.el(g, 'polygon', { points: pts.join(' '), fill: colour });
  const star = (g, x, y, r, colour = 'none') => { const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; }); fill(g, pts, colour); P(g, pts, { width: 2.2, straight: true }); };
  // A shape made of squares: faint inner lines, thick outline.
  function cellShape(g, cells, x, y, s, o = {}) {
    const has = (c, r) => cells.some(p => p[0] === c && p[1] === r);
    cells.forEach(([c, r]) => {
      const q = [x + c * s, y + r * s];
      if (o.fill) fill(g, [q, [q[0] + s, q[1]], [q[0] + s, q[1] + s], [q[0], q[1] + s]], o.fill);
      if (o.inner !== false) R(g, q[0], q[1], s, s, { width: 1, dash: '2 6' });
      [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]].forEach(([dc, dr, a, b, c2, d]) => {
        if (!has(c + dc, r + dr)) L(g, [q[0] + a * s, q[1] + b * s], [q[0] + c2 * s, q[1] + d * s], { width: o.width || 4, straight: true });
      });
    });
  }

  /* 1. Fit the pieces */
  const CELL = 58;
  const FIT = [
    { name: 'the tree', x: 60, shape: ['..XX..', '.XXXX.', 'XXXXXX', '..XX..', '..XX..'], pieces: [['X.', 'XX'], ['XXXX'], ['XX', 'XX'], ['X..', 'XX.', '.XX']] },
    { name: 'the cat', x: 450, shape: ['X...X', 'XXXXX', 'XXXXX', '.XXX.', 'XXXXX'], pieces: [['XXX'], ['X.', 'XX'], ['XXX', '.X.'], ['XX', 'XX', 'X.'], ['.X', 'XX', 'X.', 'X.']] }
  ];
  function fit(g) {
    FIT.forEach((f, i) => {
      T(g, f.x + 6, 214, `${i + 1}. Fill ${f.name} with its ${f.pieces.length} pieces.`, 18);
      cellShape(g, S.parse(f.shape), f.x, 250, CELL, { inner: false, width: 5 });
    });
    T(g, 60, 610, 'Turn them. Flip them. No gaps, no piece on top of another.', 19);
    T(g, 60, 672, 'Did it? Now find a DIFFERENT way. There is more than one!', 21, 'start', { 'font-weight': 700 });
    T(g, 60, 706, 'Draw your two ways here:', 17);
    [0, 1].forEach(i => h.box(g, 60 + i * 356, 724, 336, 146));
  }
  function cutOuts(g) {
    const at = { 0: [[60, 190], [230, 190], [520, 190], [60, 390]], 1: [[320, 390], [560, 390], [60, 640], [320, 640], [580, 640]] };
    FIT.forEach((f, k) => f.pieces.forEach((p, i) => {
      const [x, y] = at[k][i];
      cellShape(g, S.parse(p), x, y, CELL, { inner: false, fill: k === 0 ? '#ccc' : null, width: 3 });
    }));
    T(g, 60, 920, 'Grey pieces fill the tree. White pieces fill the cat. Cut along the thick lines.', 16);
  }

  /* 2. Fold and punch */
  const reflect = { right: ([x, y]) => [1 - x, y], up: ([x, y]) => [x, 1 - y], diag: ([x, y]) => [y, x] };
  const unfold = (folds, holes) => folds.slice().reverse().reduce((all, f) => all.concat(all.map(reflect[f])), holes);
  const PUNCH = [
    { folds: ['right'], holes: [[.22, .3]] },
    { folds: ['up'], holes: [[.25, .2], [.75, .36]] },
    { folds: ['diag'], holes: [[.66, .14], [.84, .56]] },
    { folds: ['right', 'up'], holes: [[.14, .14], [.36, .34]] }
  ];
  const BACKWARDS = { folds: ['right', 'up'], holes: [[.36, .12], [.14, .36]] };
  function folded(folds) {
    if (folds.includes('diag')) return [[0, 0], [1, 0], [1, 1]];
    const w = folds.includes('right') ? .5 : 1, ht = folds.includes('up') ? .5 : 1;
    return [[0, 0], [w, 0], [w, ht], [0, ht]];
  }
  const SIDE = 108;
  const place = (x, y) => ([a, b]) => [x + a * SIDE, y + b * SIDE];
  function paper(g, x, y, pts, holes = [], ghost = false) {
    if (ghost) R(g, x, y, SIDE, SIDE, { width: 1.2, dash: '3 7' });
    P(g, pts.map(place(x, y)), { width: 2.8, straight: true });
    holes.map(place(x, y)).forEach(([a, b]) => h.circle(g, a, b, 7, { fill: '#000' }));
  }
  function foldSteps(g, x, y, folds) {
    R(g, x, y, SIDE, SIDE, { width: 2.8, straight: true });
    folds.forEach((f, i) => {
      if (f === 'right') L(g, [x + SIDE / 2, y], [x + SIDE / 2, y + SIDE], { dash: '8 6', width: 2 });
      if (f === 'up') L(g, [x, y + SIDE / 2], [x + SIDE, y + SIDE / 2], { dash: '8 6', width: 2 });
      if (f === 'diag') L(g, [x, y], [x + SIDE, y + SIDE], { dash: '8 6', width: 2 });
      const arrow = { right: [[82, 38], [54, 16], [26, 38]], up: [[70, 84], [92, 56], [70, 28]], diag: [[24, 80], [30, 40], [72, 30]] }[f].map(([a, b]) => [x + a, y + b]);
      h.el(g, 'path', { d: `M${arrow[0]} Q${arrow[1]} ${arrow[2]}`, fill: 'none', stroke: '#000', 'stroke-width': 2.5 });
      const [ex, ey] = arrow[2], ang = Math.atan2(ey - arrow[1][1], ex - arrow[1][0]);
      fill(g, [[ex + 7 * Math.cos(ang), ey + 7 * Math.sin(ang)], [ex + 8 * Math.cos(ang + 2.4), ey + 8 * Math.sin(ang + 2.4)], [ex + 8 * Math.cos(ang - 2.4), ey + 8 * Math.sin(ang - 2.4)]], '#000');
      if (folds.length > 1) T(g, arrow[1][0] + (i ? 11 : -14), arrow[1][1] + (i ? -6 : 4), String(i + 1), 15, 'middle');
    });
  }
  function punch(g) {
    T(g, 60, 190, 'fold', 16); T(g, 270, 190, 'punch', 16); T(g, 500, 190, 'open it: draw the holes', 16);
    PUNCH.forEach((p, i) => {
      const y = 202 + i * 128;
      star(g, 62, y + 54, 9 + i * 2, '#999');
      foldSteps(g, 96, y, p.folds);
      T(g, 232, y + 62, '→', 30, 'middle');
      paper(g, 268, y, folded(p.folds), p.holes, true);
      T(g, 440, y + 62, '→', 30, 'middle');
      R(g, 500, y, SIDE, SIDE, { width: 2.8, straight: true });
    });
    const y = 752;
    T(g, 60, 736, 'BACKWARDS! The paper is open. Where did the 2 punches go?', 20, 'start', { 'font-weight': 700 });
    foldSteps(g, 96, y, BACKWARDS.folds);
    T(g, 232, y + 62, '←', 30, 'middle');
    paper(g, 268, y, folded(BACKWARDS.folds), [], true);
    T(g, 440, y + 62, '←', 30, 'middle');
    paper(g, 500, y, folded([]), unfold(BACKWARDS.folds, BACKWARDS.holes));
  }

  /* 3. Twin shares */
  const SHARE = [
    { shape: ['.XXX', 'XXXX', 'XXX.'], k: 2, x: 80, y: 222 },
    { shape: ['XX..', 'XX..', 'XXXX', 'XXXX'], k: 3, x: 490, y: 222 },
    { shape: ['XX..', 'XXX.', 'XXXX', '.XXX'], k: 4, x: 80, y: 480 }
  ];
  const SQUARE = ['XXXX', 'XXXX', 'XXXX', 'XXXX'];
  function share(g) {
    SHARE.forEach((q, i) => {
      T(g, q.x, q.y - 16, `${'★'.repeat(i + 1)}  ${q.k} twins`, 20);
      cellShape(g, S.parse(q.shape), q.x, q.y, q.k === 2 ? 56 : 50);
    });
    T(g, 420, 520, 'Twins are the SAME shape', 19);
    T(g, 420, 548, 'and the same size.', 19);
    T(g, 420, 576, 'They may be turned or', 19);
    T(g, 420, 604, 'flipped over.', 19);
    T(g, 60, 724, 'TREASURE HUNT: cut the square into 4 twins. How many ways?', 20, 'start', { 'font-weight': 700 });
    for (let i = 0; i < 10; i++) cellShape(g, S.parse(SQUARE), 72 + (i % 5) * 142, 740 + Math.floor(i / 5) * 72, 16, { width: 2.5 });
  }

  /* 4. Secret block towers. Numbers are heights; first row is the back. */
  const TOWERS = [[[2, 1], [1, 1]], [[3, 3, 2], [3, 2, 1], [1, 1, 1]], [[4, 3, 4, 2], [3, 2, 2, 1], [2, 1, 1, 1]]];
  const total = t => t.flat().reduce((a, b) => a + b, 0);
  function cubes(g, heights, ox, oy, s) {
    const w = s * Math.sqrt(3) / 2, d = s / 2;
    heights.forEach((row, r) => row.forEach((n, c) => {
      for (let k = 1; heights[r + k] && heights[r + k][c + k] !== undefined; k++) if (heights[r + k][c + k] >= n + k) throw new Error('a tower is completely hidden, so it cannot be counted');
    }));
    heights.forEach((row, r) => row.forEach((n, c) => {
      for (let z = 0; z < n; z++) {
        const x = ox + (c - r) * w, y = oy + (c + r) * d - (z + 1) * s;
        const top = [[x, y - d], [x + w, y], [x, y + d], [x - w, y]];
        const left = [[x - w, y], [x, y + d], [x, y + d + s], [x - w, y + s]];
        const right = [[x, y + d], [x + w, y], [x + w, y + s], [x, y + d + s]];
        [[top, '#fff'], [left, '#d6d6d6'], [right, '#a8a8a8']].forEach(([pts, colour]) => { fill(g, pts, colour); P(g, pts, { width: 2, straight: true }); });
      }
    }));
  }
  function towers(g) {
    const spots = [{ x: 180, y: 290, s: 40, label: 214 }, { x: 520, y: 320, s: 36, label: 214 }, { x: 250, y: 590, s: 40, label: 462 }];
    TOWERS.forEach((t, i) => {
      const at = spots[i];
      T(g, [60, 400, 60][i], at.label - 16, '★'.repeat(i + 1), 22);
      cubes(g, t, at.x, at.y, at.s);
    });
    T(g, 60, 402, 'blocks: ______', 19); T(g, 400, 438, 'blocks: ______', 19); T(g, 60, 760, 'blocks: ______', 19);
    T(g, 470, 480, 'SECRET MAP of ★★★', 19, 'start', { 'font-weight': 700 });
    T(g, 470, 506, 'Looking from the top, write', 16); T(g, 470, 528, 'how tall each spot is.', 16);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) R(g, 470 + c * 62, 548 + r * 62, 62, 62, { width: 2, straight: true });
    T(g, 470, 756, 'front', 15);
    T(g, 60, 806, 'CHAMPION: fill ★★★ up into one big box, 4 blocks tall.', 20, 'start', { 'font-weight': 700 });
    T(g, 60, 842, 'How many MORE blocks do you need?  ______', 19);
  }

  const PAGES = [
    { code: 1, ask: 'can you fit every piece in?', sub: 'The tree and the cat have come apart!', draw: fit },
    { code: 1, plain: true, ask: 'cut out your pieces', sub: 'Keep them in an envelope.', draw: cutOuts },
    { code: 2, ask: 'can you see through the fold?', sub: 'Guess first. Then try it with real paper and check yourself.', draw: punch },
    { code: 3, ask: 'can you make fair twins?', sub: 'Draw thick lines to cut each shape into twins.', draw: share },
    { code: 4, ask: 'how many blocks are hiding?', sub: 'Every block sits on the floor or on another block.', draw: towers }
  ];
  function reward(g) {
    R(g, 46, 896, 724, 126, { width: 3 });
    star(g, 108, 948, 44, '#ddd');
    T(g, 108, 1012, 'colour me!', 13, 'middle');
    T(g, 168, 924, 'I figured it out! Here is how:', 19, 'start', { 'font-weight': 700 });
    [956, 988].forEach(y => L(g, [168, y], [540, y], { width: 1, dash: '2 7' }));
    ['I solved it', 'I tried again', 'I explained it'].forEach((s, i) => { star(g, 576, 926 + i * 34, 13); T(g, 598, 932 + i * 34, s, 16); });
  }
  function render(root, name) {
    root.textContent = '';
    PAGES.forEach(p => {
      const g = h.el(root, 'svg', { viewBox: '0 0 816 1056', class: 'page', role: 'img', 'aria-label': `Mission ${p.code}` });
      T(g, 46, 46, `Learning Kangaroo #LK-M${p.code}`, 20, 'start', { 'font-weight': 700 });
      T(g, 770, 46, `Mission ${p.code}`, 16, 'end');
      L(g, [46, 60], [770, 60], { width: 2 });
      const who = name ? `${name},` : '__________,';
      T(g, 46, 112, `${who} ${p.ask}`, 30, 'start', { 'font-weight': 700 });
      T(g, 46, 146, p.sub, 19);
      p.draw(h.el(g, 'g', { class: 'body' }));
      if (!p.plain) reward(g);
    });
  }
  // For the grown-up: one answer to each, drawn, to give hints from.
  function answers(root) {
    root.textContent = '';
    const g = h.el(root, 'svg', { viewBox: '0 0 816 640', class: 'page', role: 'img', 'aria-label': 'Answers' });
    const shades = ['#eee', '#bbb', '#888', '#ddd', '#aaa'];
    let ways = [];
    FIT.forEach((f, i) => {
      const all = S.solve(f.shape, f.pieces); ways.push(all.length);
      all[0].forEach((part, k) => cellShape(g, part, 30 + i * 180, 40, 24, { inner: false, fill: shades[k], width: 3 }));
    });
    SHARE.forEach((q, i) => S.twins(q.shape, q.k)[0].forEach((part, k) => cellShape(g, part, 410 + i * 130, 40, 24, { inner: false, fill: shades[k], width: 3 })));
    T(g, 30, 24, `Pieces (${ways.join(' and ')} ways)`, 16); T(g, 410, 24, 'Twins', 16);
    T(g, 30, 232, 'Holes, rows 1 to 4, then where to punch backwards', 16);
    PUNCH.forEach((p, i) => paper(g, 30 + i * 140, 250, folded([]), unfold(p.folds, p.holes)));
    paper(g, 590, 250, folded(BACKWARDS.folds), BACKWARDS.holes, true);
    const box = 4 * TOWERS[2].length * TOWERS[2][0].length;
    T(g, 30, 420, `Blocks: ${TOWERS.map(total).join(', ')}. To fill the box: ${box - total(TOWERS[2])} more.`, 18);
    T(g, 30, 450, 'Map, back row first:', 16);
    TOWERS[2].forEach((row, r) => T(g, 30, 476 + r * 24, row.join('   '), 18));
    T(g, 30, 580, `The square can be cut into 4 twins in ${S.twins(SQUARE, 4).length} ways (turned copies count).`, 18);
  }
  return { render, answers, data: { FIT, PUNCH, BACKWARDS, SHARE, SQUARE, TOWERS, unfold } };
})();

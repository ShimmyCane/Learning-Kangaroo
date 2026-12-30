'use strict';
/* Octagon sheet. Format: ../README.md */
GEO.add({
  id: 'octagon', plural: 'octagons', a: 'an octagon',
  before: 'find a stop sign: it is an octagon. Count its sides with a finger.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different octagons.`,
    draw(g, t, h) {
      h.poly(g, h.regular(150, 380, 46, 8, Math.PI / 8), { dash: '3 8', width: 2.4 });
      h.poly(g, h.regular(290, 380, 40, 8), { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. Joey: flat top. Roo: pointed top, with its corners on the line.
  mirrorHalf: t => t.roo ? [[8, 0], [5, 1], [2, 3], [5, 5], [8, 6]] : [[8, 0], [5, 0], [2, 2], [2, 4], [5, 6], [8, 6]],

  // Each in a cell 120 wide: x 0-120, y 0-135.
  mirrors(t) {
    const reg = GEO.h.regular(60, 67, 55, 8, Math.PI / 8);
    const sx = (pts, k) => pts.map(([x, y]) => [60 + (x - 60) * k, y]);
    const regular = { name: 'regular one', pts: reg };
    const stretched = { name: 'stretched one', pts: sx(reg, 0.7) };
    const cut = { name: 'cut-square one', pts: [[30, 10], [90, 10], [110, 30], [110, 90], [90, 110], [30, 110], [10, 90], [10, 30]] };
    const lop = { name: 'lopsided one', pts: [[30, 5], [85, 15], [115, 50], [105, 95], [70, 128], [25, 118], [5, 80], [12, 35]] };
    return t.roo ? [regular, cut, stretched, lop] : [regular, stretched];
  },

  // Cut the corners off a square on the grid: the dots are the cut points, and the kid joins them.
  move(t) {
    const c0 = t.roo ? 4 : 5, side = t.roo ? 7 : 6, cut = t.roo ? 3 : 2, r0 = 0;
    const corners = [[c0, r0], [c0 + side, r0], [c0 + side, r0 + side], [c0, r0 + side]];
    const dots = [[c0 + cut, r0], [c0 + side - cut, r0], [c0 + side, r0 + cut], [c0 + side, r0 + side - cut],
      [c0 + side - cut, r0 + side], [c0 + cut, r0 + side], [c0, r0 + side - cut], [c0, r0 + cut]];
    return {
      words: t.roo ? 'Join the dots to cut 3 squares off each corner.' : 'Join the dots to cut the corners off.',
      key: `${dots.length} sides, so an octagon.`,
      draw(b, t2, h, P) {
        h.poly(b, corners.map(P), { dash: '8 6', width: 2.2 });
        dots.forEach(p => h.circle(b, ...P(p), 4.5, { fill: '#000' }));
      }
    };
  },

  count: {
    words: () => 'Count every octagon. Eight sides each!',
    draw(g, t, h) {
      const n = h.hunt(g, {
        x: 84, y: 424, w: 260, h: 200, target: t.roo ? 6 : 4, others: t.roo ? 5 : 3,
        drawTarget: (g2, cx, cy, r, i) => h.poly(g2, h.regular(cx, cy, r, 8, Math.PI / 8), { width: 2.6 }),
        drawOther: (g2, cx, cy, r, i) => i % 2
          ? h.poly(g2, h.regular(cx, cy, r, 3, 0), { width: 2.6 })
          : h.poly(g2, h.regular(cx, cy, r, 4, Math.PI / 4), { width: 2.6 })
      });
      return `${n} octagons`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, 'Sides that never meet: count the pairs.', 17);
      const cy = 545, cutPts = [[-30, -40], [30, -40], [40, -30], [40, 30], [30, 40], [-30, 40], [-40, 30], [-40, -30]];
      const lopPts = [[-20, -35], [20, -30], [35, -5], [30, 25], [5, 38], [-25, 30], [-38, 5], [-30, -20]];
      const items = t.roo
        ? [['A', h.regular(0, 0, 42, 8, Math.PI / 8), 418], ['B', cutPts, 552], ['C', lopPts, 690]]
        : [['A', h.regular(0, 0, 42, 8, Math.PI / 8), 450], ['B', lopPts, 640]];
      const word = n => `${n} ${n === 1 ? 'pair' : 'pairs'}`;
      const counts = items.map(([k, pts, x]) => {
        h.poly(g, pts.map(([px, py]) => [x + px, cy + py]), { width: 2.6 });
        h.text(g, x, 625, k, 18, { 'text-anchor': 'middle' });
        return `${k} has ${word(h.parallelPairs(pts))}`;
      });
      return `Lines: ${counts.join(', ')}.`;
    }
  },

  make: {
    words: () => 'Four octagons leave a gap. Colour it.',
    draw(g, t, h) {
      // Side s. Octagons with a flat top sit at spacing 2a (a = apothem), touching edge to edge.
      // The hole where four meet is a square, turned 45 degrees: its corners are octagon corners.
      const s = 28, a = s / (2 * Math.tan(Math.PI / 8)), R = s / (2 * Math.sin(Math.PI / 8)), D = 2 * a, cx = 430, cy = 797;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => h.poly(g, h.regular(cx + i * D / 2, cy + j * D / 2, R, 8, Math.PI / 8), { width: 2.6 }));
      return 'the gap is a square: 4 sides, all the same length';
    },
    fill: () => ({ lead: 'The gap has', blanks: ['sides'] })
  }
});

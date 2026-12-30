'use strict';
/* Hexagon sheet. Format: ../README.md */
GEO.add({
  id: 'hexagon', plural: 'hexagons', a: 'a hexagon',
  before: 'cut a six-sided shape from card, or find one: a pencil seen from the end, a nut, a honeycomb in a picture.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different hexagons.`,
    draw(g, t, h) {
      h.poly(g, h.regular(150, 382, 46, 6), { dash: '3 8', width: 2.4 });
      h.poly(g, [[260, 330], [330, 345], [345, 405], [300, 430], [225, 420], [210, 350]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. Joey: a pointed hexagon. Roo: a flat-top one, with more dots.
  mirrorHalf: t => t.roo ? [[8, 0], [5, 0], [2, 3], [5, 6], [8, 6]] : [[8, 0], [4, 2], [4, 4], [8, 6]],

  // Each in a cell 120 wide: x 0-120, y 0-135.
  mirrors(t) {
    const reg = GEO.h.regular(60, 67, 55, 6);
    const sx = (pts, k) => pts.map(([x, y]) => [60 + (x - 60) * k, y]);
    const squash = pts => pts.map(([x, y]) => [x, 67 + (y - 67) * 0.6]);
    const regular = { name: 'regular one', pts: reg };
    const stretched = { name: 'stretched one', pts: sx(reg, 0.7) };
    const lop = { name: 'lopsided one', pts: [[30, 12], [90, 20], [112, 70], [95, 125], [40, 118], [10, 60]] };
    const flat = { name: 'flat squashed one', pts: squash(GEO.h.regular(60, 67, 55, 6, Math.PI / 6)) };
    return t.roo ? [regular, stretched, lop, flat] : [regular, stretched];
  },

  // A slide on the grid: Joey 6 squares right, Roo 8 right and 3 down.
  move(t) {
    const by = t.roo ? [8, 3] : [6, 0];
    return { kind: 'slide', by, pts: [[1, 2], [3, 0], [6, 0], [8, 2], [6, 4], [3, 4]], words: `Slide it ${by[0]} squares right${by[1] ? ` and ${by[1]} down` : ''}.` };
  },

  count: {
    words: () => 'Count every hexagon. Six sides each!',
    draw(g, t, h) {
      const n = h.hunt(g, {
        x: 84, y: 424, w: 260, h: 200, target: t.roo ? 6 : 4, others: t.roo ? 6 : 3,
        drawTarget: (g2, cx, cy, r, i) => h.poly(g2, h.regular(cx, cy, r, 6, i % 2 ? 0 : Math.PI / 6), { width: 2.6 }),
        drawOther: (g2, cx, cy, r, i) => i % 2
          ? h.poly(g2, h.regular(cx, cy, r, 3, 0), { width: 2.6 })
          : h.poly(g2, h.regular(cx, cy, r, 4, Math.PI / 4), { width: 2.6 })
      });
      return `${n} hexagons`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, 'Sides that never meet: count the pairs.', 17);
      const cy = 545, lopPts = [[-20, -40], [25, -36], [42, -5], [30, 38], [-22, 40], [-42, 8]];
      const items = t.roo
        ? [['A', h.regular(0, 0, 36, 6), 418], ['B', h.regular(0, 0, 36, 6).map(([x, y]) => [x * 0.7, y]), 552], ['C', lopPts.map(([x, y]) => [x * 0.8, y * 0.8]), 690]]
        : [['A', h.regular(0, 0, 44, 6), 450], ['B', lopPts, 640]];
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
    words: () => 'Trace the dotted hexagons. Are there gaps?',
    draw(g, t, h) {
      // Pointed-top hexagons share a side: neighbours sit sqrt(3) x r away, at every 60 degrees.
      const r = 28, cx = 430, cy = 797, d = Math.sqrt(3) * r, inner = (6 - 2) * 180 / 6;
      h.poly(g, h.regular(cx, cy, r, 6), { width: 2.6 });
      for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3;
        h.poly(g, h.regular(cx + d * Math.cos(a), cy + d * Math.sin(a), r, 6), { dash: '3 8', width: 2.4 });
      }
      return `no gaps: three hexagons meet at each corner, 3 x ${inner} = ${3 * inner} degrees`;
    },
    fill: () => ({ lead: 'Gaps?\u00a0\u00a0\u00a0\u00a0yes\u00a0\u00a0\u00a0\u00a0\u00a0no', blanks: [] })
  }
});

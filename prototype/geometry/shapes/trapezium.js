'use strict';
/* Trapezium: exactly one pair of parallel sides. Format: ../README.md */
GEO.add({
  id: 'trapezium', plural: 'trapeziums', a: 'a trapezium',
  before: 'a bucket, a lampshade seen from the side, or a slice of cake. Check: one pair of sides runs parallel, the other two slant.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different trapeziums.`,
    draw(g, t, h) {
      h.poly(g, [[130, 330], [200, 330], [240, 400], [90, 400]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[260, 340], [340, 340], [330, 410], [260, 410]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'Make one with a square corner:', 16);
      if (t.roo) { h.line(g, 646, 440, 646, 460); h.line(g, 646, 460, 668, 460); }
    }
  },

  // The mirror runs down col 8. The top and bottom sides cross it; the legs are mirror images.
  mirrorHalf: t => t.roo ? [[8, 0], [7, 0], [4, 6], [8, 6]] : [[8, 1], [6, 1], [4, 5], [8, 5]],

  // Each in a cell 120 wide, 135 high. Answers are worked out from the points.
  mirrors(t) {
    const iso = { name: 'isosceles one', pts: [[30, 20], [90, 20], [120, 120], [0, 120]] };
    const upside = { name: 'upside-down one', pts: [[0, 20], [120, 20], [90, 120], [30, 120]] };
    const corner = { name: 'square-corner one', pts: [[0, 20], [90, 20], [120, 120], [0, 120]] };
    const lop = { name: 'lopsided one', pts: [[5, 20], [55, 20], [120, 120], [0, 120]] };
    return t.roo ? [iso, upside, corner, lop] : [iso, lop];
  },

  // Flip over the dashed line.
  move(t) {
    return t.roo
      ? { kind: 'flip', at: 9, pts: [[1, 1], [5, 1], [7, 4], [1, 4]], words: 'Flip it over the dashed line.' }
      : { kind: 'flip', at: 9, pts: [[2, 2], [6, 2], [5, 5], [2, 5]], words: 'Flip it over the dashed line.' };
  },

  // Find every trapezium among triangles and parallelograms (both wrong for this sheet).
  count: {
    words: () => 'Count the trapeziums. Only one pair is parallel.',
    draw(g, t, h) {
      const base = [[-1, -0.5], [1, -0.5], [0.6, 0.5], [-0.6, 0.5]];
      const para = [[-1, -0.5], [0.5, -0.5], [1, 0.5], [-0.5, 0.5]];
      const turn = (pts, cx, cy, r, i) => pts.map(([x, y]) => (i % 2 ? [cx - y * r, cy + x * r] : [cx + x * r, cy + y * r]));
      const found = h.hunt(g, {
        x: 90, y: 432, w: 250, h: 190, target: t.roo ? 5 : 3, others: t.roo ? 4 : 3,
        drawTarget: (g2, cx, cy, r, i) => h.poly(g2, turn(base, cx, cy, r, i), { width: 2.4 }),
        drawOther: (g2, cx, cy, r, i) => (i % 2 ? h.poly(g2, h.regular(cx, cy, r, 3), { width: 2.4 })
          : h.poly(g2, para.map(([x, y]) => [cx + x * r, cy + y * r]), { width: 2.4 }))
      });
      return `${found} trapeziums`;
    }
  },

  lines: {
    draw(g, t, h) {
      if (!t.roo) {
        const one = [[400, 490], [540, 490], [570, 560], [370, 560]];
        h.text(g, 372, 454, 'Colour the one pair that never meets.', 17);
        h.poly(g, one, { width: 2.6 });
        return `6 lines: ${h.parallelPairs(one)} pair of sides never meets.`;
      }
      const para = [[394, 500], [494, 500], [474, 560], [374, 560]];
      const trap = [[560, 500], [690, 500], [680, 560], [600, 560]];
      h.text(g, 372, 454, 'Left and right: how many pairs never meet?', 17);
      h.poly(g, para, { width: 2.6 });
      h.poly(g, trap, { width: 2.6 });
      return `6 lines: left ${h.parallelPairs(para)} pairs, right ${h.parallelPairs(trap)} pair.`;
    }
  },

  // Two copies. Turn one half way round the middle of a slanted side and the two make a parallelogram.
  make: {
    words: () => 'Two trapeziums fit together. What do they make?',
    draw(g, t, h) {
      const k = 30, X1 = 110, X2 = 270, Y = 830;
      const piece = [[0, 0], [4, 0], [3, 2], [1, 2]];
      const turned = [[4, 2], [0, 2], [1, 0], [3, 0]];
      h.poly(g, piece.map(([x, y]) => [X1 + x * k, Y - (2 - y) * k]), { width: 2.6 });
      h.poly(g, turned.map(([x, y]) => [X2 + x * k, Y - (2 - y) * k]), { width: 2.6 });
      h.text(g, 240, 800, '+', 30, { 'text-anchor': 'middle' });
      h.text(g, 414, 800, '=', 30, { 'text-anchor': 'middle' });
      h.box(g, 440, 762, 200, 76);
      return 'turn one piece half way round the middle of a slanted side: the two make a parallelogram.';
    },
    fill: t => ({ lead: 'It has:', blanks: t.roo ? ['sides', 'pairs of parallel sides'] : ['sides'] })
  }
});

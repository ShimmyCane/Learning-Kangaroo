'use strict';
/* Pentagon sheet. Format: ../README.md */
GEO.add({
  id: 'pentagon', plural: 'pentagons', a: 'a pentagon',
  before: 'cut a five-sided shape from card, or find one: a house drawn with a roof, or home plate on a ball field. On the grid, the first number is across and the second is down.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different pentagons.`,
    draw(g, t, h) {
      h.poly(g, h.regular(150, 380, 46, 5), { dash: '3 8', width: 2.4 });
      h.poly(g, [[280, 332], [320, 362], [320, 412], [240, 412], [240, 362]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. Joey: a house. Roo: a pentagon with a slanted roof.
  mirrorHalf: t => t.roo ? [[8, 0], [3, 2], [5, 6], [8, 6]] : [[8, 0], [4, 2], [4, 6], [8, 6]],

  // Each in a cell 120 wide: x 0-120, y 0-135. The answers are worked out from the points.
  mirrors(t) {
    const reg = { name: 'regular one', pts: GEO.h.regular(60, 60, 55, 5) };
    const house = { name: 'house one', pts: [[60, 5], [110, 50], [110, 120], [10, 120], [10, 50]] };
    const lop = { name: 'lopsided one', pts: [[20, 10], [100, 30], [110, 100], [45, 130], [5, 70]] };
    const side = { name: 'sideways house', pts: [[5, 60], [50, 15], [115, 15], [115, 105], [50, 105]] };
    return t.roo ? [reg, house, lop, side] : [reg, house];
  },

  // Corners on the grid (across, down). The engine draws the axis numbers, so the kid joins the dots.
  move(t) {
    const dots = t.roo ? [[2, 2], [6, 1], [8, 4], [5, 6], [1, 5]] : [[5, 1], [7, 3], [7, 6], [3, 6], [3, 3]];
    return {
      words: `Across, down: ${dots.map(([c, r]) => `(${c},${r})`).join(' ')}. Join.`,
      key: `${dots.length} sides, so a pentagon.`,
      draw(b, t2, h, P) {
        for (let c = 0; c <= 18; c++) h.text(b, P([c, 7])[0], 371, String(c), 12, { 'text-anchor': 'middle' });
        for (let r = 0; r <= 7; r++) h.text(b, P([0, r])[0] - 7, P([0, r])[1] + 4, String(r), 12, { 'text-anchor': 'end' });
      }
    };
  },

  count: {
    words: () => 'Count every pentagon. Five corners each!',
    draw(g, t, h) {
      const n = h.hunt(g, {
        x: 84, y: 424, w: 260, h: 200, target: t.roo ? 6 : 4, others: t.roo ? 5 : 3,
        drawTarget: (g2, cx, cy, r, i) => h.poly(g2, h.regular(cx, cy, r, 5, i * 0.61), { width: 2.6 }),
        drawOther: (g2, cx, cy, r, i) => i % 2
          ? h.poly(g2, h.regular(cx, cy, r, 6, 0), { width: 2.6 })
          : h.poly(g2, [[cx - r, cy - r * .6], [cx + r, cy - r * .6], [cx + r, cy + r * .6], [cx - r, cy + r * .6]], { width: 2.6 })
      });
      return `${n} pentagons`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, 'Sides that never meet: count the pairs.', 17);
      const cy = 545, items = t.roo
        ? [['A', h.regular(0, 0, 40, 5), 418], ['B', [[0, -40], [34, -12], [34, 36], [-34, 36], [-34, -12]], 552], ['C', [[-30, -25], [35, -18], [42, 22], [-10, 40], [-38, 10]], 690]]
        : [['A', h.regular(0, 0, 42, 5), 450], ['B', [[0, -40], [40, -10], [40, 50], [-40, 50], [-40, -10]], 640]];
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
    words: () => 'Three pentagons meet at a point. Is there a gap?',
    draw(g, t, h) {
      // Each pentagon has a corner at P; its bisector points at angle th (y down). Bisectors 108 degrees apart leave one gap.
      const r = 50, P = [430, 815], inner = (5 - 2) * 180 / 5, gap = 360 - 3 * inner;
      [162, 270, 18].forEach(deg => {
        const th = deg * Math.PI / 180;
        const cx = P[0] + r * Math.cos(th), cy = P[1] + r * Math.sin(th);
        h.poly(g, h.regular(cx, cy, r, 5, th + 3 * Math.PI / 2), { width: 2.6 });
      });
      return `yes, a ${gap} degree gap (3 x ${inner} = ${3 * inner}, and 360 - ${3 * inner} = ${gap})`;
    },
    fill: t => t.roo ? { lead: 'How big is it?', blanks: ['degrees'] } : { lead: 'Circle one:\u00a0\u00a0\u00a0yes\u00a0\u00a0\u00a0\u00a0\u00a0no', blanks: [] }
  }
});

'use strict';
/* Circle sheet. Format: ../README.md */
GEO.add({
  id: 'circle', plural: 'circles', a: 'a circle',
  before: 'find a coin, a plate, a jar lid. A circle has no corners and no sides, just one middle (the centre). Roll a ball and a can to see it go.',

  trace: {
    words: t => (t.roo ? 'Trace. Then draw 3 circles, one big.' : 'Trace. Then draw 2 circles.'),
    draw(g, t, h) {
      h.circle(g, 170, 390, 50, { dash: '3 8', width: 2.4 });
      h.circle(g, 290, 384, 34, { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'Put a dot in the middle of one.', 16);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. An open path from the mirror line back to it.
  mirrorHalf: t => (t.roo
    ? [[8, 0], [3, 0], [0, 2], [1, 4], [3, 6], [8, 6]]
    : [[8, 0], [4, 0], [1, 2], [1, 4], [4, 6], [8, 6]]),

  // Each in a cell 120 wide: x 0-120, y 0-135. The answers are worked out from the points.
  mirrors(t) {
    const round = { name: 'round one', circle: 50 };
    const tall = { name: 'tall rectangle', pts: [[30, 10], [90, 10], [90, 125], [30, 125]] };
    const lop = { name: 'lopsided one', pts: [[10, 20], [110, 40], [60, 130], [25, 100]] };
    const wide = { name: 'wide rectangle', pts: [[10, 40], [110, 40], [110, 95], [10, 95]] };
    return t.roo ? [round, tall, lop, wide] : [round, tall];
  },

  move(t) {
    // Centres sit on grid crossings. The key lists them (across, then down), worked out from the same list.
    const dots = t.roo ? [[2, 5], [9, 2], [15, 6]] : [[4, 3], [13, 4]];
    const r = t.roo ? 0.8 : 1;
    return {
      words: 'Where is each middle? Say across, then down.',
      key: `middles at ${dots.map(([c, row]) => `(${c}, ${row})`).join(' and ')}, across then down.`,
      draw(g, t2, h, P, u) {
        dots.forEach(([c, row]) => h.circle(g, ...P([c, row]), r * u, { width: 2.4 }));
        // Number the grid lines: across along the bottom, down the left.
        for (let c = 0; c <= 18; c++) h.text(g, P([c, 0])[0], 371, String(c), 11, { 'text-anchor': 'middle' });
        for (let row = 0; row <= 7; row++) h.text(g, 96, P([0, row])[1] + 4, String(row), 11, { 'text-anchor': 'end' });
      }
    };
  },

  count: {
    words: () => 'Count every circle. Ovals are not circles.',
    draw(g, t, h) {
      const oval = (x, y, rx, ry) => h.poly(g, Array.from({ length: 28 }, (_, k) => {
        const a = k * 2 * Math.PI / 28; return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
      }), { width: 2.4, straight: true });
      const n = h.hunt(g, {
        x: 88, y: 434, w: 252, h: 190,
        target: t.roo ? 6 : 3, others: t.roo ? 7 : 4,
        drawTarget: (g2, cx, cy, r, i) => h.circle(g2, cx, cy, r * (i % 2 ? 0.8 : 1), { width: 2.4 }),
        drawOther: (g2, cx, cy, r, i) => {
          if (i % 2) oval(cx, cy, r, r * 0.6);
          else h.poly(g, h.regular(cx, cy, r * 0.9, i % 4 === 0 ? 4 : 3, i % 4 === 0 ? Math.PI / 4 : 0), { width: 2.4 });
        }
      });
      return `${n} circles`;
    }
  },

  lines: {
    draw(g, t, h) {
      const cx = 563, cy = 572, r = 64;
      h.circle(g, cx, cy, r, { width: 2.6 });
      if (t.roo) {
        h.text(g, 372, 454, 'Draw 3 lines through the middle.', 17);
        h.text(g, 372, 478, 'Are they all the same length?', 17);
        return 'Lines: yes, all the same. Each one goes edge to edge through the middle, two radii long.';
      }
      h.text(g, 372, 454, 'Draw a line from edge to edge', 17);
      h.text(g, 372, 478, 'through the middle.', 17);
      return 'Lines: a line through the middle is the longest, two radii long.';
    }
  },

  make: {
    words: t => (t.roo ? 'Circle the ones that roll straight.' : 'Circle the ones that roll.'),
    draw(g, t, h) {
      const oval = (x, y, rx, ry) => h.poly(g, Array.from({ length: 28 }, (_, k) => {
        const a = k * 2 * Math.PI / 28; return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
      }), { width: 2.2, straight: true });
      const cx = [154, 408, 630], cy = 796;
      // A: a ball.
      h.circle(g, cx[0], cy, 36, { width: 2.4 });
      // B: a can lying on its side (the open end is the ellipse on the right).
      h.poly(g, [[cx[1] - 50, cy - 30], [cx[1] + 30, cy - 30], [cx[1] + 30, cy + 30], [cx[1] - 50, cy + 30]], { width: 2.4 });
      oval(cx[1] + 30, cy, 12, 30);
      // C: a cube (Joey) or a cone lying on its side (Roo).
      if (t.roo) {
        h.poly(g, [[cx[2] - 45, cy], [cx[2] + 28, cy - 34], [cx[2] + 28, cy + 34]], { width: 2.4 });
        oval(cx[2] + 28, cy, 10, 34);
      } else {
        const f = [[602, 784], [646, 784], [646, 828], [602, 828]], b = f.map(([x, y]) => [x + 18, y - 18]);
        h.poly(g, f, { width: 2.4 });
        h.poly(g, b, { width: 2.4 });
        f.forEach((p, i) => h.line(g, p[0], p[1], b[i][0], b[i][1], { straight: true }));
      }
      ['A', 'B', 'C'].forEach((l, i) => h.text(g, cx[i], 856, l, 22, { 'text-anchor': 'middle' }));
      return t.roo ? 'A and B roll straight. C rolls in a circle, not a straight line.' : 'A and B roll. C, the cube, does not: its faces are flat.';
    },
    fill: () => ({})
  }
});

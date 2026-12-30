'use strict';
/* The worked example: copy this shape of file. Format: ../README.md */
GEO.add({
  id: 'triangle', plural: 'triangles', a: 'a triangle',
  before: 'cut a few triangles from a cereal box, and find one real triangle together (a slice of pizza, a sandwich half, a roof).',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different triangles.`,
    draw(g, t, h) {
      h.poly(g, [[140, 326], [96, 420], [186, 420]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[214, 344], [322, 368], [232, 424]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) {
        h.text(g, 362, 456, 'Make one with a square corner:', 16);
        h.line(g, 646, 440, 646, 460); h.line(g, 646, 460, 668, 460);
      }
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. An open path from the mirror line back to it.
  mirrorHalf: t => t.roo ? [[8, 0], [6, 3], [3, 3], [5, 6], [8, 5]] : [[8, 0], [4, 6], [8, 6]],

  // Each in a cell 120 wide: x 0-120, y 0-135. The answers are worked out from the points.
  mirrors(t) {
    const iso = { name: 'tall one', pts: [[50, 0], [15, 120], [85, 120]] };
    const equal = { name: 'all-sides-equal one', pts: [[60, 17], [0, 120.92], [120, 120.92]] };
    const lop = { name: 'lopsided one', pts: [[20, 20], [120, 100], [0, 120]] };
    const corner = { name: 'square-corner one', pts: [[15, 25], [15, 121], [111, 121]] };
    return t.roo ? [iso, equal, lop, corner] : [iso, equal];
  },

  move(t) {
    const by = t.roo ? [8, 3] : [6, 0];
    return { kind: 'slide', by, pts: [[1, 3], [5, 3], [2, 0]], words: `Slide it ${by[0]} squares right${by[1] ? ` and ${by[1]} down` : ''}.` };
  },

  count: {
    words: () => 'Count every triangle. Big ones too!',
    draw(g, t, h) {
      const rows = t.roo ? 3 : 2, side = 210, s = side / rows, ax = 205, ay = 428;
      const pt = (r, i) => [ax - r * s / 2 + i * s, ay + r * s * h.H];
      for (let r = 1; r <= rows; r++) h.line(g, ...pt(r, 0), ...pt(r, r));
      for (let k = 0; k < rows; k++) { h.line(g, ...pt(k, 0), ...pt(rows, rows - k)); h.line(g, ...pt(k, k), ...pt(rows, k)); }
      return `${h.countTriangles(rows)} triangles`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, t.roo ? 'Lines that never meet: same colour.' : 'Colour the flat lines. Do they meet?', 17);
      if (t.roo) h.text(g, 372, 478, 'Use three colours.', 17);
      const ts = 58, tx = 388, ty = 496, th = ts * h.H;
      for (let r = 0; r <= 3; r++) h.line(g, tx, ty + r * th, tx + ts * 6, ty + r * th, { straight: true });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
        const even = r % 2 === 0, y0 = ty + r * th, y1 = y0 + th, x = tx + i * ts;
        const a = even ? x : x + ts / 2, b = even ? x + ts / 2 : x;
        h.line(g, a, y0, b, y1, { straight: true });
        h.line(g, a + (even ? ts : 0), y0, b + (even ? 0 : ts), y1, { straight: true });
      }
    }
  },

  make: {
    words: () => 'Circle the ones that fold into a pointed box.',
    draw(g, t, h) {
      const n = 56, nh = n * h.H;
      const tri = (x, y, up) => h.poly(g, up ? [[x, y + nh], [x + n, y + nh], [x + n / 2, y]] : [[x, y], [x + n, y], [x + n / 2, y + nh]], { width: 2, straight: true });
      tri(126, 732, true); tri(98, 732 + nh, true); tri(126, 732 + nh, false); tri(154, 732 + nh, true);
      const cx = 408, cy = 781;
      [0, 1, 2, 3].forEach(k => {
        const a = k * Math.PI / 3 + Math.PI, b = a + Math.PI / 3;
        h.poly(g, [[cx, cy], [cx + n * Math.cos(a), cy + n * Math.sin(a)], [cx + n * Math.cos(b), cy + n * Math.sin(b)]], { width: 2, straight: true });
      });
      [0, 1, 2, 3].forEach(k => tri(585 + k * n / 2, 757, k % 2 === 0));
      ['A', 'B', 'C'].forEach((l, i) => h.text(g, [154, 408, 655][i], 856, l, 22, { 'text-anchor': 'middle' }));
      return 'A and C fold up; B does not. A pointed box has 4 faces, 4 corners and 6 edges.';
    },
    fill: t => ({ lead: 'On your box:', blanks: t.roo ? ['faces', 'corners', 'edges'] : ['faces', 'corners'] })
  }
});

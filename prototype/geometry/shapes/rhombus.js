'use strict';
/* Rhombus: four equal sides, opposite sides parallel. Format: ../README.md */
GEO.add({
  id: 'rhombus', plural: 'rhombuses', a: 'a rhombus',
  before: 'a playing-card diamond or a kite shape. Check: all four sides the same length. A square is a rhombus too.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different rhombuses.`,
    draw(g, t, h) {
      h.poly(g, [[150, 330], [200, 370], [150, 410], [100, 370]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[275, 332], [300, 380], [275, 428], [250, 380]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'Make one that is not a square.', 16);
    }
  },

  // The mirror runs down col 8. A rhombus is symmetric across both diagonals, so its half is a triangle.
  mirrorHalf: t => t.roo ? [[8, 1], [2, 3], [8, 5]] : [[8, 0], [4, 3], [8, 6]],

  // Each in a cell 120 wide, 135 high. Answers are worked out from the points.
  mirrors(t) {
    const tall = { name: 'tall rhombus', pts: [[60, 0], [90, 67.5], [60, 135], [30, 67.5]] };
    const kite = { name: 'kite', pts: [[60, 0], [95, 50], [60, 135], [25, 50]] };
    const tilt = { name: 'tilted rhombus', pts: [[10, 10], [80, 40], [98, 114], [28, 84]] };
    const square = { name: 'square', pts: [[60, 7.5], [112.5, 60], [60, 112.5], [7.5, 60]] };
    return t.roo ? [tall, kite, tilt, square] : [tall, kite];
  },

  // Flip over the dashed line. Points are on the grid; the image must stay on it (checked by the engine).
  move(t) {
    return t.roo
      ? { kind: 'flip', at: 9, pts: [[2, 1], [6, 2], [7, 6], [3, 5]], words: 'Flip it over the dashed line.' }
      : { kind: 'flip', at: 10, pts: [[3, 2], [6, 3], [7, 6], [4, 5]], words: 'Flip it over the dashed line.' };
  },

  // Grid of rhombus cells: side 50 along, 50 slanted (30 across, 40 down). 'squares' counts the rhombuses of every size.
  count: {
    words: () => 'Count every rhombus. Big ones too!',
    draw(g, t, h) {
      const n = t.roo ? 3 : 2, w = 50, skew = 30, cellH = 40;
      const width = n * w + n * skew, x = 80 + (268 - width) / 2, y = 420 + (205 - n * cellH) / 2;
      const got = h.gridPuzzle(g, x, y, n, n, w, cellH, skew);
      return `${got.squares} rhombuses`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, t.roo ? 'Colour each pair that never meets.' : 'Colour the sides that never meet.', 17);
      if (t.roo) h.text(g, 372, 478, 'One colour for each pair.', 17);
      const pts = [[440, 520], [530, 550], [560, 640], [470, 610]];
      h.poly(g, pts, { width: 2.6 });
      return `6 lines: ${h.parallelPairs(pts)} pairs of sides never meet.`;
    }
  },

  // A cube seen from the corner: three rhombuses share the middle point C.
  make: {
    words: () => 'Three rhombuses look like a cube. Colour each.',
    draw(g, t, h) {
      const s = 70, cx = 430, cy = 797, c = s * Math.sqrt(3) / 2, d = s / 2;
      const C = [cx, cy];
      const P = [[cx, cy - s], [cx + c, cy - d], [cx + c, cy + d], [cx, cy + s], [cx - c, cy + d], [cx - c, cy - d]];
      h.poly(g, [C, P[1], P[0], P[5]], { width: 2.4 });
      h.poly(g, [C, P[1], P[2], P[3]], { width: 2.4 });
      h.poly(g, [C, P[3], P[4], P[5]], { width: 2.4 });
      return 'a cube has 6 faces, 8 corners and 12 edges. This picture shows its 3 visible faces.';
    },
    fill: t => ({ lead: 'A cube has:', blanks: t.roo ? ['faces', 'corners', 'edges'] : ['faces'] })
  }
});

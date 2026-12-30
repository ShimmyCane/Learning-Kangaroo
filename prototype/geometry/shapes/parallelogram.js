'use strict';
/* Parallelogram: two pairs of parallel sides, no mirror line unless it is a rectangle, square or rhombus. Format: ../README.md */
GEO.add({
  id: 'parallelogram', plural: 'parallelograms', a: 'a parallelogram',
  before: 'a box pushed over to one side, or a slanted shelf. Check: two pairs of parallel sides, and it leans.',

  trace: {
    words: t => `Trace. Then draw ${t.roo ? 3 : 2} different parallelograms.`,
    draw(g, t, h) {
      h.poly(g, [[120, 330], [240, 330], [210, 400], [90, 400]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[270, 350], [340, 350], [320, 420], [250, 420]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'Make one that leans the other way.', 16);
    }
  },

  // The mirror runs down col 8. A parallelogram has no mirror line, so this half does not finish as a parallelogram.
  mirrorHalf: t => t.roo ? [[8, 0], [3, 1], [5, 4], [1, 6], [8, 6]] : [[8, 0], [4, 2], [6, 6], [8, 6]],

  // Each in a cell 120 wide, 135 high. The answers are worked out from the points.
  mirrors(t) {
    const lean = { name: 'leaning one', pts: [[30, 20], [120, 20], [90, 120], [0, 120]] };
    const box = { name: 'rectangle', pts: [[10, 35], [110, 35], [110, 105], [10, 105]] };
    const tilt = { name: 'tilted rhombus', pts: [[10, 10], [80, 40], [98, 114], [28, 84]] };
    const square = { name: 'square', pts: [[10, 10], [110, 10], [110, 110], [10, 110]] };
    return t.roo ? [lean, box, tilt, square] : [lean, box];
  },

  // Half turn: turn it 180 degrees round the dot. Every point maps to 2 x dot minus the point.
  move(t) {
    return t.roo
      ? { kind: 'turn', deg: 180, about: [9, 3], pts: [[1, 1], [5, 1], [4, 4], [0, 4]], words: 'Turn it half way round the dot.' }
      : { kind: 'turn', deg: 180, about: [9, 4], pts: [[2, 2], [6, 2], [5, 5], [1, 5]], words: 'Turn it half way round the dot.' };
  },

  // Grid of parallelogram cells that lean but are not rhombuses. Every part is a parallelogram, so 'all' is the count.
  count: {
    words: () => 'Count every parallelogram. Big ones too!',
    draw(g, t, h) {
      const cols = t.roo ? 3 : 2, rows = 2, w = 60, cellH = 40, skew = 20;
      const width = cols * w + rows * skew, x = 80 + (268 - width) / 2, y = 420 + (205 - rows * cellH) / 2;
      const got = h.gridPuzzle(g, x, y, cols, rows, w, cellH, skew);
      return `${got.all} parallelograms`;
    }
  },

  lines: {
    draw(g, t, h) {
      const para = [[394, 500], [494, 500], [474, 560], [374, 560]];
      if (!t.roo) {
        const one = [[420, 500], [540, 500], [516, 560], [396, 560]];
        h.text(g, 372, 454, 'Colour the sides that never meet.', 17);
        h.poly(g, one, { width: 2.6 });
        return `6 lines: ${h.parallelPairs(one)} pairs of sides never meet.`;
      }
      const trap = [[560, 500], [690, 500], [680, 560], [600, 560]];
      h.text(g, 372, 454, 'Left and right: how many pairs never meet?', 17);
      h.poly(g, para, { width: 2.6 });
      h.poly(g, trap, { width: 2.6 });
      const n = k => `${k} pair${k === 1 ? '' : 's'}`;
      return `6 lines: left ${n(h.parallelPairs(para))}, right ${n(h.parallelPairs(trap))}.`;
    }
  },

  // Cut the left triangle off along the dashed line, then slide it to the right: a rectangle with the same area.
  make: {
    words: () => 'Cut off one end. Move it to make a rectangle.',
    draw(g, t, h) {
      const k = 1.2, X = 110, Y = 750, RX = 400;
      const Pt = ([x, y]) => [X + x * k, Y + y * k];
      h.poly(g, [[0, 80], [120, 80], [160, 0], [40, 0]].map(Pt), { width: 2.6 });
      h.line(g, ...Pt([40, 0]), ...Pt([40, 80]), { dash: '8 6', width: 2 });
      h.line(g, 332, 798, 376, 798, { width: 2.4 });
      h.line(g, 366, 790, 376, 798, { width: 2.4 });
      h.line(g, 366, 806, 376, 798, { width: 2.4 });
      h.poly(g, [[RX, Y], [RX + 144, Y], [RX + 144, Y + 96], [RX, Y + 96]], { dash: '6 6', width: 2 });
      return 'the rectangle has the same area as the parallelogram.';
    },
    fill: t => ({ lead: 'Rectangle has:', blanks: t.roo ? ['corners', 'parallel pairs'] : ['corners'] })
  }
});

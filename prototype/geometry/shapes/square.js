'use strict';
/* Square sheet. Format: ../README.md */
GEO.add({
  id: 'square', plural: 'squares', a: 'a square',
  before: 'cut a few squares from paper, and find real ones together: a tile, a sticky note, a window pane. Four equal sides and four square corners.',

  trace: {
    words: t => (t.roo ? 'Trace. Then draw 3 squares. Tilt one.' : 'Trace. Then draw 2 squares.'),
    draw(g, t, h) {
      h.poly(g, [[110, 344], [190, 344], [190, 424], [110, 424]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[270, 340], [314, 384], [270, 428], [226, 384]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'A tilted square is still a square.', 16);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. An open path from the mirror line back to it.
  mirrorHalf: t => (t.roo
    ? [[8, 0], [6, 0], [6, 2], [5, 2], [5, 4], [6, 4], [6, 6], [8, 6]]
    : [[8, 0], [5, 0], [5, 6], [8, 6]]),

  // Each in a cell 120 wide: x 0-120, y 0-135. The answers are worked out from the points.
  mirrors(t) {
    const sq = { name: 'square', pts: [[20, 20], [100, 20], [100, 100], [20, 100]] };
    const rect = { name: 'rectangle', pts: [[10, 30], [110, 30], [110, 90], [10, 90]] };
    const tilt = { name: 'tilted square', pts: [[60, 15], [112, 67], [60, 119], [8, 67]] };
    const lop = { name: 'lopsided one', pts: [[10, 20], [100, 30], [70, 125], [20, 95]] };
    return t.roo ? [sq, rect, tilt, lop] : [sq, rect];
  },

  move(t) {
    if (t.roo) return { kind: 'flip', at: 10, pts: [[3, 2], [6, 2], [6, 5], [3, 5]], words: 'Flip it over the dashed line.' };
    return { kind: 'flip', at: 9, pts: [[2, 1], [4, 1], [4, 3], [2, 3]], words: 'Flip it over the dashed line.' };
  },

  count: {
    words: () => 'Count every square. Big ones too!',
    draw(g, t, h) {
      const cols = t.roo ? 3 : 2, cell = t.roo ? 56 : 70, x = t.roo ? 96 : 104, y = t.roo ? 440 : 448;
      const res = h.gridPuzzle(g, x, y, cols, cols, cell, cell);
      return `${res.squares} squares`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, t.roo ? 'Mark the square corners only.' : 'Mark the square corners.', 17);
      h.text(g, 372, 478, 'Count the pairs of sides that never meet.', 17);
      const s = t.roo ? 84 : 120, x0 = t.roo ? 370 : 503, y0 = t.roo ? 504 : 496;
      const sq = [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]];
      h.poly(g, sq, { width: 2.6 });
      if (!t.roo) return `Lines: 4 square corners; ${h.parallelPairs(sq)} pairs of sides that never meet.`;
      const slant = [[500, 540], [650, 540], [622, 620], [472, 620]];
      h.poly(g, slant, { width: 2.6 });
      return `Lines: 4 square corners, none on the slanted shape; ${h.parallelPairs(sq)} pairs on the square and ${h.parallelPairs(slant)} on the slanted one.`;
    }
  },

  make: {
    words: () => 'Circle the nets that fold into a cube.',
    draw(g, t, h) {
      const nets = [
        [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], // A: cross, folds
        [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], // B: two faces land on the top, does not fold
        [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]]  // C: staircase, folds
      ];
      const labels = ['A', 'B', 'C'], cx = [170, 400, 630];
      const folds = nets.map((cells, i) => h.net(g, cx[i], 790, cells, [30, 30, 30]));
      labels.forEach((l, i) => h.text(g, cx[i], 870, l, 22, { 'text-anchor': 'middle' }));
      const yes = labels.filter((_, i) => folds[i]), no = labels.filter((_, i) => !folds[i]);
      return `${yes.join(' and ')} fold${yes.length === 1 ? 's' : ''} up. ${no.join(' and ')} does${no.length === 1 ? '' : ' not'} not. A cube has 6 faces, 8 corners and 12 edges.`;
    },
    fill: t => ({ lead: 'On your cube:', blanks: t.roo ? ['faces', 'corners', 'edges'] : ['faces', 'corners'] })
  }
});

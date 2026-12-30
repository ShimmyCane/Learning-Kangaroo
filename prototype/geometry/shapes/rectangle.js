'use strict';
/* Rectangle sheet. Format: ../README.md */
GEO.add({
  id: 'rectangle', plural: 'rectangles', a: 'a rectangle',
  before: 'find a door, a book cover, a phone screen. Long sides and short sides; four square corners. A square is a rectangle too.',

  trace: {
    words: t => (t.roo ? 'Trace. Then draw 3 rectangles, one tall.' : 'Trace. Then draw 2 rectangles.'),
    draw(g, t, h) {
      h.poly(g, [[110, 350], [230, 350], [230, 400], [110, 400]], { dash: '3 8', width: 2.4 });
      h.poly(g, [[270, 340], [310, 340], [310, 420], [270, 420]], { dash: '3 8', width: 2.4 });
      h.box(g, 352, 320, 418, 116);
      if (t.roo) h.text(g, 362, 456, 'Long sides meet short sides at square corners.', 16);
    }
  },

  // Dots: column 0-8 (8 is the mirror line), row 0-6. An open path from the mirror line back to it.
  mirrorHalf: t => (t.roo
    ? [[8, 0], [6, 0], [6, 2], [3, 2], [3, 5], [8, 5]]
    : [[8, 1], [3, 1], [3, 5], [8, 5]]),

  // Each in a cell 120 wide: x 0-120, y 0-135. The answers are worked out from the points.
  mirrors(t) {
    const tall = { name: 'tall rectangle', pts: [[30, 10], [90, 10], [90, 125], [30, 125]] };
    const slant = { name: 'slanted one', pts: [[25, 20], [110, 20], [95, 115], [10, 115]] };
    const sq = { name: 'square', pts: [[20, 20], [100, 20], [100, 100], [20, 100]] };
    const wide = { name: 'wide rectangle', pts: [[10, 40], [110, 40], [110, 95], [10, 95]] };
    return t.roo ? [tall, sq, wide, slant] : [tall, slant];
  },

  move(t) {
    if (t.roo) return { kind: 'turn', deg: 90, about: [8, 5], pts: [[4, 1], [10, 1], [10, 3], [4, 3]], words: 'Turn it a quarter turn clockwise around the dot.' };
    return { kind: 'turn', deg: 90, about: [2, 1], pts: [[2, 1], [7, 1], [7, 3], [2, 3]], words: 'Turn it a quarter turn clockwise around the dot.' };
  },

  count: {
    words: () => 'Count every rectangle. A square counts too!',
    draw(g, t, h) {
      const res = t.roo
        ? h.gridPuzzle(g, 112, 462, 2, 2, 60, 60)
        : h.gridPuzzle(g, 94, 500, 3, 1, 80, 56);
      return `${res.all} rectangles`;
    }
  },

  lines: {
    draw(g, t, h) {
      h.text(g, 372, 454, t.roo ? 'Mark every square corner.' : 'Mark the square corners.', 17);
      h.text(g, 372, 478, 'Count the pairs of sides that never meet.', 17);
      const rect = [[488, 515], [638, 515], [638, 605], [488, 605]];
      if (!t.roo) {
        h.poly(g, rect, { width: 2.6 });
        return `Lines: 4 square corners; ${h.parallelPairs(rect)} pairs of sides that never meet.`;
      }
      const left = [[376, 530], [506, 530], [506, 610], [376, 610]];
      const tri = [[560, 610], [690, 610], [560, 530]];
      h.poly(g, left, { width: 2.6 });
      h.poly(g, tri, { width: 2.6 });
      return `Lines: 5 square corners in all (4 on the rectangle, 1 on the triangle); ${h.parallelPairs(left)} pairs of sides that never meet, on the rectangle only.`;
    }
  },

  make: {
    words: () => 'Circle the nets that fold into a box.',
    draw(g, t, h) {
      const nets = [
        [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], // A: cross, folds
        [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], // B: two faces land on the top, does not fold
        [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]  // C: 3 and 3, folds
      ];
      const labels = ['A', 'B', 'C'], cx = [170, 400, 630];
      // Three different side lengths: 44 across, 30 down, 22 deep.
      const folds = nets.map((cells, i) => h.net(g, cx[i], 796, cells, [44, 30, 22]));
      labels.forEach((l, i) => h.text(g, cx[i], 870, l, 22, { 'text-anchor': 'middle' }));
      const yes = labels.filter((_, i) => folds[i]), no = labels.filter((_, i) => !folds[i]);
      return `${yes.join(' and ')} fold${yes.length === 1 ? 's' : ''} up. ${no.join(' and ')} does${no.length === 1 ? '' : ' not'} not. A box has 6 faces, 8 corners and 12 edges.`;
    },
    fill: t => ({ lead: 'On your box:', blanks: t.roo ? ['faces', 'corners', 'edges'] : ['faces', 'corners'] })
  }
});

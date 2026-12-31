'use strict';
/* Stretch: what is true about a shape whose corners sit on grid dots, and the levels. No drawing here, so it can be tested. */
(function (root) {
  const SIZE = 7; // dots along each side, unless a level says otherwise
  const FIRST_SET = 12;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const d2 = (a, b) => dot(sub(a, b), sub(a, b));
  const area = p => Math.abs(p.reduce((s, a, i) => s + cross(a, p[(i + 1) % p.length]), 0)) / 2;
  const onSegment = (p, a, b) => cross(sub(b, a), sub(p, a)) === 0 && dot(sub(p, a), sub(p, b)) <= 0;
  const hit = (a, b, c, d) => {
    const s = (p, q, r) => Math.sign(cross(sub(q, p), sub(r, p)));
    return (s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0) || onSegment(c, a, b) || onSegment(d, a, b) || onSegment(a, c, d) || onSegment(b, c, d);
  };
  // A real shape: every corner is a real corner and no side touches another one.
  function proper(p) {
    const n = p.length;
    for (let i = 0; i < n; i++) {
      if (cross(sub(p[(i + 1) % n], p[i]), sub(p[(i + 2) % n], p[(i + 1) % n])) === 0) return false;
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        if (hit(p[i], p[(i + 1) % n], p[j], p[(j + 1) % n])) return false;
      }
    }
    return true;
  }
  const sides = p => p.map((a, i) => d2(a, p[(i + 1) % p.length]));
  const squareCorners = p => p.map((b, i) => dot(sub(p[(i + p.length - 1) % p.length], b), sub(p[(i + 1) % p.length], b)) === 0);
  function parallel(p) {
    const e = p.map((a, i) => sub(p[(i + 1) % p.length], a)), out = [];
    for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) if (cross(e[i], e[j]) === 0) out.push([i, j]);
    return out;
  }
  const dented = p => { const turns = p.map((a, i) => Math.sign(cross(sub(p[(i + 1) % p.length], a), sub(p[(i + 2) % p.length], p[(i + 1) % p.length])))); return turns.some(t => t !== turns[0]); };
  // Mirror lines as [point, direction].
  function mirrors(p) {
    const n = p.length, c = p.reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n], [0, 0]);
    const found = [];
    p.flatMap((a, i) => [a, [(a[0] + p[(i + 1) % n][0]) / 2, (a[1] + p[(i + 1) % n][1]) / 2]]).forEach(q => {
      const v = sub(q, c), len = Math.hypot(v[0], v[1]);
      if (len < 1e-9) return;
      const u = [v[0] / len, v[1] / len];
      if (found.some(f => Math.abs(cross(f[1], u)) < 1e-6)) return;
      const ok = p.every(a => { const w = sub(a, c), t = 2 * dot(w, u), r = [c[0] + t * u[0] - w[0], c[1] + t * u[1] - w[1]]; return p.some(b => Math.hypot(b[0] - r[0], b[1] - r[1]) < 1e-6); });
      if (ok) found.push([c, u]);
    });
    return found;
  }
  const allSame = s => s.every(x => x === s[0]);
  const isSquare = p => allSame(sides(p)) && squareCorners(p).every(Boolean);
  const isRect = p => squareCorners(p).every(Boolean);
  const kite = p => { const s = sides(p); return p.length === 4 && !dented(p) && !allSame(s) && ((s[0] === s[1] && s[2] === s[3]) || (s[1] === s[2] && s[3] === s[0])); };
  const flat = p => p.some((a, i) => { const b = p[(i + 1) % p.length]; return a[0] === b[0] || a[1] === b[1]; });

  // `say` is read aloud. `start` is where the corners begin. `answer` proves the level can be done.
  const LEVELS = [
    { say: 'Make a triangle with a square corner.', start: [[1, 5], [5, 5], [2, 1]], answer: [[1, 5], [5, 5], [1, 1]], test: p => squareCorners(p).some(Boolean) },
    { say: 'Make a triangle with two sides the same.', start: [[0, 5], [5, 4], [1, 1]], answer: [[1, 5], [5, 5], [3, 1]], test: p => new Set(sides(p)).size < 3 },
    { say: 'Make a square.', start: [[1, 1], [5, 2], [4, 5], [0, 4]], answer: [[1, 1], [4, 1], [4, 4], [1, 4]], test: isSquare },
    { say: 'Make a square that is leaning over.', start: [[1, 1], [5, 1], [5, 5], [1, 5]], answer: [[3, 1], [5, 3], [3, 5], [1, 3]], test: p => isSquare(p) && !flat(p) },
    { say: 'Make a long box. Not a square!', start: [[1, 1], [4, 1], [4, 4], [1, 4]], answer: [[1, 2], [5, 2], [5, 4], [1, 4]], test: p => isRect(p) && !isSquare(p) },
    { say: 'All four sides the same, but no square corners.', start: [[1, 1], [4, 1], [4, 4], [1, 4]], answer: [[3, 0], [5, 3], [3, 6], [1, 3]], test: p => allSame(sides(p)) && !squareCorners(p).some(Boolean) },
    { say: 'Make a shape with only one mirror line.', start: [[0, 1], [4, 0], [6, 4], [1, 5]], answer: [[3, 0], [5, 2], [3, 6], [1, 2]], test: p => mirrors(p).length === 1 },
    { say: 'Two pairs of sides that never meet, and no mirror line.', start: [[1, 1], [4, 1], [4, 4], [1, 4]], answer: [[2, 1], [6, 1], [4, 4], [0, 4]], test: p => parallel(p).length === 2 && mirrors(p).length === 0 },
    { say: 'Make an arrow: push one corner inside.', start: [[1, 1], [5, 1], [5, 5], [1, 5]], answer: [[3, 0], [6, 6], [3, 4], [0, 6]], test: p => dented(p) && mirrors(p).length === 1 },
    { say: 'Make a triangle that covers exactly 8 little squares.', start: [[1, 4], [4, 4], [2, 2]], answer: [[1, 5], [5, 5], [2, 1]], test: p => area(p) === 8, count: true },
    { say: 'Make a shape with six corners, all of them square.', start: [[1, 1], [3, 0], [5, 1], [5, 4], [3, 5], [1, 4]], answer: [[1, 1], [3, 1], [3, 3], [5, 3], [5, 5], [1, 5]], test: p => squareCorners(p).every(Boolean) },
    { say: 'Champion! Make a square that covers exactly 5 little squares.', start: [[1, 1], [4, 1], [4, 4], [1, 4]], answer: [[2, 1], [4, 2], [3, 4], [1, 3]], test: p => isSquare(p) && area(p) === 5, count: true, one: true, champion: true },
    // Second set: more dots, new shapes.
    { say: 'Make a table top: only one pair of sides never meet.', size: 10, start: [[2, 2], [6, 2], [6, 6], [2, 6]], answer: [[3, 2], [6, 2], [8, 6], [1, 6]], test: p => p.length === 4 && parallel(p).length === 1 },
    { say: 'Make a kite. Two short sides next to each other, two long sides next to each other.', size: 10, start: [[2, 2], [6, 2], [6, 6], [2, 6]], answer: [[4, 1], [6, 3], [4, 8], [2, 3]], test: p => kite(p) },
    { say: 'Make a house: five corners and one mirror line.', size: 10, start: [[1, 2], [5, 1], [8, 4], [6, 8], [2, 6]], answer: [[4, 1], [7, 4], [7, 8], [1, 8], [1, 4]], test: p => !dented(p) && mirrors(p).length === 1 },
    { say: 'Five corners, and three of them square.', size: 10, start: [[1, 2], [5, 1], [8, 4], [6, 8], [2, 6]], answer: [[1, 1], [6, 1], [8, 3], [8, 7], [1, 7]], test: p => squareCorners(p).filter(Boolean).length === 3 },
    { say: 'Six corners and two mirror lines.', size: 10, start: [[1, 2], [4, 1], [8, 2], [8, 6], [5, 8], [2, 6]], answer: [[3, 1], [6, 1], [8, 4], [6, 7], [3, 7], [1, 4]], test: p => !dented(p) && mirrors(p).length === 2 },
    { say: 'Six corners. Every side has a partner it never meets, but there is no mirror line.', size: 10, start: [[3, 1], [6, 1], [8, 4], [6, 7], [3, 7], [1, 4]], answer: [[2, 1], [5, 1], [8, 3], [7, 7], [4, 7], [1, 5]], test: p => parallel(p).length >= 3 && mirrors(p).length === 0 && !dented(p) },
    { say: 'Make a stop sign: eight corners and four mirror lines.', size: 10, start: [[2, 1], [5, 1], [8, 2], [8, 5], [7, 8], [4, 8], [1, 7], [1, 4]], answer: [[3, 1], [6, 1], [8, 3], [8, 6], [6, 8], [3, 8], [1, 6], [1, 3]], test: p => !dented(p) && mirrors(p).length === 4 },
    { say: 'Make a star with four points.', size: 10, start: [[3, 1], [6, 1], [8, 3], [8, 6], [6, 8], [3, 8], [1, 6], [1, 3]], answer: [[4, 0], [5, 3], [8, 4], [5, 5], [4, 8], [3, 5], [0, 4], [3, 3]], test: p => dented(p) && mirrors(p).length === 4 },
    { say: 'Make a big arrow with seven corners.', size: 10, start: [[2, 1], [6, 1], [8, 4], [7, 7], [5, 8], [2, 7], [1, 4]], answer: [[5, 1], [8, 4], [6, 4], [6, 8], [4, 8], [4, 4], [2, 4]], test: p => dented(p) && mirrors(p).length === 1 },
    { say: 'Make a triangle that covers exactly 12 little squares.', size: 10, start: [[2, 7], [5, 7], [3, 4]], answer: [[1, 7], [7, 7], [3, 3]], test: p => area(p) === 12, count: true },
    { say: 'Make a long box that is leaning over.', size: 10, start: [[2, 2], [6, 2], [6, 6], [2, 6]], answer: [[1, 3], [3, 1], [7, 5], [5, 7]], test: p => isRect(p) && !isSquare(p) && !flat(p) },
    { say: 'Champion! Make a leaning square that covers exactly 25 little squares.', size: 10, start: [[2, 2], [6, 2], [6, 6], [2, 6]], answer: [[3, 0], [7, 3], [4, 7], [0, 4]], test: p => isSquare(p) && !flat(p) && area(p) === 25, count: true, one: true, champion: true }
  ];
  const solved = (level, p) => proper(p) && LEVELS[level].test(p);
  // Two answers count as the same if one is the other moved, turned or flipped.
  const fingerprint = p => p.flatMap((a, i) => p.slice(i + 1).map(b => d2(a, b))).sort((x, y) => x - y).join(',');
  const api = { SIZE, FIRST_SET, LEVELS, solved, proper, sides, squareCorners, parallel, mirrors, area, fingerprint };
  if (typeof module !== 'undefined') module.exports = api; else root.STRETCH = api;
})(this);

'use strict';
/* Small puzzle solver: which ways do pieces made of squares fill a shape? Used to prove each puzzle can be done. */
(function (root) {
  const parse = rows => rows.flatMap((row, r) => [...row].map((ch, c) => ch === 'X' ? [c, r] : null).filter(Boolean));
  const norm = cells => { const x = Math.min(...cells.map(c => c[0])), y = Math.min(...cells.map(c => c[1])); return cells.map(([a, b]) => [a - x, b - y]).sort((p, q) => p[1] - q[1] || p[0] - q[0]); };
  // Every way a piece can be turned and flipped over.
  function turns(cells) {
    const seen = new Map();
    let cur = cells;
    for (let flip = 0; flip < 2; flip++) {
      for (let i = 0; i < 4; i++) { const n = norm(cur); seen.set(JSON.stringify(n), n); cur = cur.map(([x, y]) => [-y, x]); }
      cur = cur.map(([x, y]) => [-x, y]);
    }
    return [...seen.values()];
  }
  // All different ways to cut `target` into these pieces. Two pieces of the same shape count once.
  function solve(target, pieces, limit = 500) {
    const want = parse(target).sort((p, q) => p[1] - q[1] || p[0] - q[0]);
    const inside = new Set(want.map(c => c.join()));
    if (pieces.reduce((n, p) => n + parse(p).length, 0) !== want.length) return [];
    const forms = pieces.map(p => turns(parse(p)));
    const used = pieces.map(() => false), filled = new Map(), found = new Map();
    (function place() {
      if (found.size >= limit) return;
      const next = want.find(c => !filled.has(c.join()));
      if (!next) {
        const groups = new Map();
        filled.forEach((id, cell) => { if (!groups.has(id)) groups.set(id, []); groups.get(id).push(cell); });
        const parts = [...groups.values()].map(g => g.sort().join(';')).sort().join('|');
        found.set(parts, [...groups.values()].map(g => g.map(s => s.split(',').map(Number))));
        return;
      }
      const tried = new Set();
      forms.forEach((list, i) => {
        const same = JSON.stringify(list.map(f => JSON.stringify(f)).sort());
        if (used[i] || tried.has(same)) return;
        tried.add(same);
        list.forEach(form => {
          const [ax, ay] = form[0];
          const cells = form.map(([x, y]) => [x - ax + next[0], y - ay + next[1]].join());
          if (!cells.every(c => inside.has(c) && !filled.has(c))) return;
          cells.forEach(c => filled.set(c, i)); used[i] = true;
          place();
          cells.forEach(c => filled.delete(c)); used[i] = false;
        });
      });
    })();
    return [...found.values()];
  }
  // All shapes made of n squares (turned or flipped copies counted once).
  function shapes(n) {
    let list = [[[0, 0]]];
    for (let size = 2; size <= n; size++) {
      const next = new Map();
      list.forEach(s => s.forEach(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const c = [x + dx, y + dy];
        if (s.some(p => p[0] === c[0] && p[1] === c[1])) return;
        const key = turns([...s, c]).map(f => JSON.stringify(f)).sort()[0];
        next.set(key, JSON.parse(key));
      })));
      list = [...next.values()];
    }
    return list;
  }
  const draw = cells => { const n = norm(cells), w = Math.max(...n.map(c => c[0])) + 1, h = Math.max(...n.map(c => c[1])) + 1; return Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => n.some(p => p[0] === c && p[1] === r) ? 'X' : '.').join('')); };
  // Ways to cut `target` into k pieces that are all the same shape.
  function twins(target, k) {
    const size = parse(target).length / k, out = [];
    shapes(size).forEach(s => solve(target, Array(k).fill(draw(s))).forEach(way => out.push(way)));
    return out;
  }
  const api = { parse, solve, twins, turns, shapes, draw };
  if (typeof module !== 'undefined') module.exports = api; else root.SOLVE = api;
})(this);

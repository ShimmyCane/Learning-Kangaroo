/* Learning Kangaroo: the skill chest. One picture per skill, drawn from numbers, plus the
   plain-words idea behind it. See schedule/chest.md. Works in the browser (window.LKChest)
   and in Node (module.exports), so the pictures can be checked by script. */
(function (root) {
  'use strict';

  const INK = '#2b2433', ONE = '#ffd54a', TEN = '#c9c2d2';

  // A ten is a rod of ten cells; a one is a small square. "Gone" pieces are dashed and faint.
  function rod(x, y, gone) {
    const lines = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="${x}" x2="${x + 16}" y1="${y + 8.4 * i}" y2="${y + 8.4 * i}" stroke="${INK}" stroke-width="1"/>`).join('');
    return `<g opacity="${gone ? 0.35 : 1}"><rect x="${x}" y="${y}" width="16" height="84" rx="3" fill="${gone ? 'none' : TEN}" stroke="${INK}" stroke-width="2" stroke-dasharray="${gone ? '4 3' : '0'}"/>${gone ? '' : lines}</g>`;
  }
  function one(x, y, gone) {
    return `<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="${gone ? 'none' : ONE}" stroke="${INK}" stroke-width="2" stroke-dasharray="${gone ? '3 3' : '0'}" opacity="${gone ? 0.4 : 1}"/>`;
  }
  // tens and ones in one panel; the last `takeT` tens and `takeO` ones are drawn as taken away.
  function blocks(t, o, takeT, takeO, x0, y0) {
    let s = '';
    for (let i = 0; i < t; i++) s += rod(x0 + i * 16, y0, i >= t - takeT);
    const ox = x0 + t * 16 + 8;
    for (let i = 0; i < o; i++) s += one(ox + (i % 4) * 15, y0 + Math.floor(i / 4) * 15, i >= o - takeO);
    return s;
  }
  function panel(i, title, body, caption) {
    const x = 10 + i * 205;
    return `<g><rect x="${x}" y="6" width="195" height="176" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
      `<text x="${x + 12}" y="30" font-size="15" font-weight="700" fill="${INK}">${title}</text>` +
      body(x + 12, 44) +
      `<text x="${x + 12}" y="170" font-size="14" fill="${INK}">${caption}</text></g>`;
  }
  const svg = (w, inner) => `<svg viewBox="0 0 ${w} 190" width="100%" role="img" font-family="Playpen Sans, system-ui, sans-serif">${inner}</svg>`;

  // Borrowing from ten: a − b where the ones on top are fewer than the ones below.
  function borrow(a, b) {
    const t1 = Math.floor(a / 10), o1 = a % 10, t2 = Math.floor(b / 10), o2 = b % 10;
    if (o1 >= o2) throw new Error('no borrowing needed for ' + a + ' - ' + b);
    const ans = a - b;
    return svg(830, [
      panel(0, `Start: ${a}`, (x, y) => blocks(t1, o1, 0, 0, x, y), `${t1} tens, ${o1} ones`),
      panel(1, 'Break one ten', (x, y) => blocks(t1 - 1, o1 + 10, 0, 0, x, y), `${t1 - 1} tens, ${o1 + 10} ones`),
      panel(2, `Take away ${b}`, (x, y) => blocks(t1 - 1, o1 + 10, t2, o2, x, y), `take ${t2} tens, ${o2} ones`),
      panel(3, `Left: ${ans}`, (x, y) => blocks(Math.floor(ans / 10), ans % 10, 0, 0, x, y), `${Math.floor(ans / 10)} tens, ${ans % 10} ones`),
    ].join(''));
  }

  // Carrying a ten: a + b where the ones add up to ten or more.
  function carry(a, b) {
    const t1 = Math.floor(a / 10), o1 = a % 10, t2 = Math.floor(b / 10), o2 = b % 10;
    if (o1 + o2 < 10) throw new Error('no carrying needed for ' + a + ' + ' + b);
    const ans = a + b;
    return svg(830, [
      panel(0, `Start: ${a}`, (x, y) => blocks(t1, o1, 0, 0, x, y), `${t1} tens, ${o1} ones`),
      panel(1, `Add ${b}`, (x, y) => blocks(t1 + t2, o1 + o2, 0, 0, x, y), `${t1 + t2} tens, ${o1 + o2} ones`),
      panel(2, 'Bundle ten ones', (x, y) => blocks(t1 + t2, o1 + o2, 0, 10, x, y), 'ten ones become a ten'),
      panel(3, `Total: ${ans}`, (x, y) => blocks(Math.floor(ans / 10), ans % 10, 0, 0, x, y), `${Math.floor(ans / 10)} tens, ${ans % 10} ones`),
    ].join(''));
  }

  // Equal groups: rows × cols dots, one row per group.
  function groups(rows, cols) {
    let dots = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dots += `<circle cx="${40 + c * 34}" cy="${40 + r * 32}" r="11" fill="${ONE}" stroke="${INK}" stroke-width="2"/>`;
    return svg(420, `<rect x="10" y="6" width="400" height="176" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/>${dots}` +
      `<text x="${50 + cols * 34}" y="${30 + rows * 16}" font-size="22" fill="${INK}">${rows} groups of ${cols} = ${rows * cols}</text>`);
  }

  // Sharing equally: total shared into n plates.
  function share(total, n) {
    const each = total / n;
    let s = `<rect x="10" y="6" width="${40 + n * 130}" height="176" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    for (let p = 0; p < n; p++) {
      const cx = 80 + p * 130;
      s += `<ellipse cx="${cx}" cy="100" rx="55" ry="40" fill="none" stroke="${INK}" stroke-width="2"/>`;
      for (let i = 0; i < each; i++) s += `<circle cx="${cx - 30 + (i % 4) * 20}" cy="${88 + Math.floor(i / 4) * 22}" r="8" fill="${ONE}" stroke="${INK}" stroke-width="2"/>`;
      s += `<text x="${cx - 18}" y="160" font-size="15" fill="${INK}">${each} each</text>`;
    }
    s += `<text x="24" y="34" font-size="17" fill="${INK}">${total} shared into ${n} = ${each}</text>`;
    return svg(60 + n * 130, s);
  }

  // A box is a number, then an apple is a number.
  function unknowns(a, total) {
    const box = `<rect x="30" y="40" width="44" height="44" rx="6" fill="none" stroke="${INK}" stroke-width="3"/>`;
    return svg(640, `<rect x="10" y="6" width="620" height="176" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/>` + box +
      `<text x="86" y="74" font-size="30" fill="${INK}">+ ${a} = ${total}</text>` +
      `<text x="300" y="74" font-size="30" fill="${INK}">🍎 + 🍎 = ${2 * a}</text>` +
      `<text x="30" y="130" font-size="18" fill="${INK}">The box and the apple are numbers we have not found yet.</text>` +
      `<text x="30" y="158" font-size="18" fill="${INK}">Later the box becomes a letter: x + ${a} = ${total}.</text>`);
  }

  // Growing pattern: terms of 1, 3, 5 … squares.
  function growing(terms) {
    let s = `<rect x="10" y="6" width="${40 + terms * 150}" height="176" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    for (let t = 0; t < terms; t++) {
      const n = 2 * t + 1, x0 = 30 + t * 150;
      for (let i = 0; i < n; i++) s += `<rect x="${x0 + (i % 5) * 22}" y="${60 + Math.floor(i / 5) * 22}" width="18" height="18" fill="${TEN}" stroke="${INK}" stroke-width="2"/>`;
      s += `<text x="${x0}" y="160" font-size="16" fill="${INK}">step ${t + 1}: ${n}</text>`;
    }
    s += `<text x="24" y="34" font-size="17" fill="${INK}">What comes next, and how many squares in step 10?</text>`;
    return svg(60 + terms * 150, s);
  }

  // The chest. `id` matches the planner's topic id where there is one, so the effort can be shown.
  const SKILLS = [
    { id: 'sub2_borrow', title: 'Borrowing from ten', words: 'When the ones on top are too few, break one ten into ten ones. Then take away.', draw: () => borrow(52, 27) },
    { id: 'add2_carry', title: 'Carrying a ten', words: 'When the ones add up to ten or more, bundle ten ones into one ten and carry it.', draw: () => carry(38, 27) },
    { id: 'mult_facts', title: 'Equal groups (multiplication)', words: 'Times means equal groups. Four groups of three is twelve.', draw: () => groups(4, 3) },
    { id: 'div_share', title: 'Sharing equally (division)', words: 'Divide means share fairly. Twelve shared into three groups is four each.', draw: () => share(12, 3) },
    { id: 'symbols_box', title: 'A box is a number (symbols)', words: 'A box, an apple or a letter stands for a number we have not found yet.', draw: () => unknowns(4, 9) },
    { id: 'patterns_grow', title: 'Growing patterns', words: 'Each step adds the same amount. Find the rule, then use it to jump ahead.', draw: () => growing(3) },
  ];

  // Effort for a skill from the progress log: marks and minutes.
  function effort(entries, id) {
    const mine = (entries || []).filter(e => e.topic === id);
    return { marks: mine.length, minutes: mine.reduce((m, e) => m + (Number(e.minutes) || 0), 0) };
  }

  const api = { SKILLS, effort, borrow, carry, groups, share, unknowns, growing };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKChest = api;
})(typeof self !== 'undefined' ? self : this);

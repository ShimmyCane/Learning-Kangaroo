/* Learning Kangaroo: subtraction drill sets.
   One set = nine lessons (0–8). Each lesson has a front (24 vertical sums, one lesson, answer families per column)
   and a back (13 review sums, 4 of them with a picture, a challenge heading, 10 challenge questions).
   The same seed always gives the same set. Works in the browser and in Node (module.exports). */
(function (root) {
  'use strict';

  function mulberry(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const T = n => Math.floor(n / 10), O = n => n % 10;

  // a = top number, b = bottom number. Lesson rules.
  const RULES = {
    0: (a, b) => a < 10 && b >= 1 && b < a,
    1: (a, b) => a >= 20 && b >= 10 && b < a && O(b) <= O(a) && T(b) <= T(a),
    2: (a, b) => a >= 30 && b >= 10 && O(b) === 0 && a - b >= 10,
    3: (a, b) => b >= 10 && b < a && O(b) > O(a) && T(b) < T(a),
    4: (a, b) => (O(a) === 8 || O(a) === 9) && b >= 10 && O(b) > 0 && a - b >= 10,
    5: (a, b) => b >= 16 && O(b) >= 6 && b < a,
    6: (a, b) => (a === 80 || a === 90 || a === 100) && b >= 10 && O(b) > 0 && b < a,
    7: (a, b) => b >= 10 && b < a && a >= 40 && (O(b) > O(a) || T(b) === T(a)),
    8: (a, b) => b >= 10 && b < a - 9 && a >= 30,
  };
  const NAMES = ['One-digit facts', 'Ones with ones, tens with tens', 'Only the tens change', 'Borrow once',
    'Nines and eights: nudge both', 'Round the bottom, then fix', 'Count up to 100', 'Mixed borrowing', 'Mixed, then check'];

  function makeGen(seed) {
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const pick = arr => arr[Math.floor(R() * arr.length)];
    const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

    function pairFor(L, t) {
      const opts = [];
      for (let b = 1; b <= 99; b++) { const a = b + t; if (a > 99 || a < 1) continue; if (RULES[L](a, b)) opts.push([a, b]); }
      return opts.length ? pick(opts) : null;
    }
    const FAMILIES = {
      twenties: () => shuffle([...Array(10).keys()].map(k => 20 + k)),
      thirties: () => shuffle([...Array(10).keys()].map(k => 30 + k)),
      evensRising: () => { const s = pick([10, 12, 14, 16, 18, 20]); return [...Array(10).keys()].map(k => s + 2 * k); },
      sameEnding: () => { const d = pick([2, 4, 7, 8]); return shuffle([1, 2, 3, 4, 5, 6, 7].map(k => 10 * k + d)); },
      mixed: () => [...Array(10)].map(() => ri(3, 58)),
    };
    const FAMILY_NAMES = Object.keys(FAMILIES);

    function front(L) {
      const fams = shuffle(FAMILY_NAMES.slice()).slice(0, 4);
      const maxT = L === 0 ? 8 : 60;
      const cols = [];
      for (let c = 0; c < 4; c++) {
        const answers = L === 0 ? shuffle([1, 2, 3, 4, 5, 6, 7, 8]) : FAMILIES[fams[c]]().filter(t => t <= maxT);
        const col = [];
        let k = 0, guard = 0;
        while (col.length < 6 && guard++ < 500) {
          const t = k < answers.length ? answers[k] : ri(1, maxT);
          k++;
          const pr = pairFor(L, t);
          if (!pr || col.some(q => q.a === pr[0] && q.b === pr[1])) continue;
          col.push({ a: pr[0], b: pr[1], answer: t });
        }
        cols.push(col);
      }
      const flat = [];
      for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) flat.push(cols[c][r]);
      return flat;
    }

    function review(L, count) {
      const out = [];
      let guard = 0;
      while (out.length < count && guard++ < 5000) {
        const Lr = ri(0, L);
        const t = Lr === 0 ? ri(1, 8) : ri(3, 60);
        const pr = pairFor(Lr, t);
        if (!pr || out.some(q => q.a === pr[0] && q.b === pr[1])) continue;
        out.push({ a: pr[0], b: pr[1], answer: t, lesson: Lr });
      }
      return out;
    }

    function bonus() {
      const items = [];
      for (let i = 0; i < 4; i++) { const x = ri(30, 80), c = ri(10, x - 10); items.push(`□ − ${c} = ${x - c}`); }
      for (let i = 0; i < 3; i++) { const a = ri(3, 30), b = a + ri(5, 30); items.push(`${a} − ${b} = ?`); }
      const d = ri(15, 35) | 1, s = ri(40, 99), big = (s + d) % 2 === 0 ? s : s + 1;
      items.push(`Two numbers differ by ${d} and add to ${big}. What are they?`);
      const ds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
      items.push(`Use the digits ${ds.join(', ')} once each. Make the biggest answer you can.`);
      const k = ri(15, 40);
      items.push(`Write three different subtractions that each give ${k}.`);
      return items;
    }

    return { front, review, bonus, pairFor };
  }

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const vsum = q => `<div class="cell"><div class="sum"><div>${q.a}</div><div class="bot"><span class="op">−</span>${q.b}</div><div class="rule"></div></div></div>`;
  function pic(q) {
    const W = 130, unit = W / q.a, Wb = q.a * unit, P = q.b * unit, h = 16;
    return `<svg class="bar" width="${Wb}" height="${h}" viewBox="0 0 ${Wb} ${h}"><rect x="1" y="1" width="${P - 2}" height="${h - 2}" rx="6" fill="#c9c2d2"/><rect x="${P}" y="1" width="${Wb - P - 1}" height="${h - 2}" rx="6" fill="none" stroke="#2b2433" stroke-width="2" stroke-dasharray="5 4"/></svg>`;
  }

  // Build one whole set. Returns { seed, lessons: [{ L, name, front, back }], problems, checks }.
  function buildSet(seed) {
    const g = makeGen(seed);
    const lessons = [];
    const checks = [];
    let problems = 0;
    for (let L = 0; L <= 8; L++) {
      const fr = g.front(L);
      for (const q of fr) {
        if (!q || q.a - q.b !== q.answer || !RULES[L](q.a, q.b)) checks.push(`lesson ${L} front`);
      }
      const rev = g.review(L, 13);
      for (const q of rev) if (q.a - q.b !== q.answer || !RULES[q.lesson](q.a, q.b)) checks.push(`lesson ${L} review`);
      const bon = g.bonus();
      const backCells = [
        ...rev.map((q, i) => (i < 4 ? vsum(q).replace(/<\/div>$/, pic(q) + '</div>') : vsum(q))),
        `<div class="cell hz"><div class="text"><b>🌶️ Challenge</b></div></div>`,
        ...bon.map(t => `<div class="cell hz"><div class="text">${esc(t)}</div></div>`),
      ];
      problems += fr.length + rev.length + bon.length;
      lessons.push({
        L, name: NAMES[L],
        front: `<div class="page"><div class="grid">${fr.map(vsum).join('')}</div></div>`,
        back: `<div class="page"><div class="grid">${backCells.join('')}</div></div>`,
      });
    }
    return { seed, lessons, problems, checks };
  }

  const CSS = `@page{size:letter portrait;margin:0}
.page{width:8.5in;height:11in;padding:.5in .5in .45in;display:flex;flex-direction:column;break-after:page;background:#fff;color:#2b2433;font-family:"Playpen Sans",system-ui,sans-serif}
.grid{flex:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));column-gap:12px;row-gap:6px}
.cell{display:flex;flex-direction:column;justify-content:center}
.sum{width:1.05in;font-size:34px;line-height:1.05;text-align:right}
.bot{position:relative}.op{position:absolute;left:0}
.rule{border-bottom:2.2px solid #2b2433;margin-top:2px}
.bar{margin-top:6px;display:block}
.hz{justify-content:center}.text{font-size:19px;line-height:1.2}
.sum.wide{width:1.45in}
.page.roomy{padding:.55in .85in .45in}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;padding-bottom:8px;border-bottom:2.2px solid #2b2433;margin-bottom:14px}
.title{font-size:30px;line-height:1.1}
.sub{font-size:20px;margin-top:4px}
.name{font-size:22px;white-space:nowrap}.name .line{display:inline-block;width:2.9in;border-bottom:2px solid #2b2433;margin-left:6px}
.foot{display:flex;justify-content:flex-end;margin-top:10px}
.blurb{width:50%;text-align:right;font-size:19px;line-height:1.25;font-style:italic}
.two{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));column-gap:24px;row-gap:6px}
.prob{font-size:30px;line-height:1.1}
.ans{display:inline-block;width:1.2in;border-bottom:2px solid #2b2433;vertical-align:bottom}`;

  // One worksheet for one ones digit d (0–9): every sum, front and back, has an answer ending in d.
  // The sums vary from sheet to sheet; the challenge block is the same kind as in the sets.
  function buildOnesSheet(d) {
    const seed = 20270100 + d;
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const used = {};
    const checks = [];
    function sum() {
      for (let guard = 0; guard < 10000; guard++) {
        const a = ri(20, 99);
        const t = 10 * ri(1, 8) + d;
        const b = a - t;
        if (b < 10 || t > 89) continue;
        const key = a + '-' + b;
        if (used[key]) continue;
        used[key] = true;
        return { a, b, answer: t };
      }
      throw new Error('no sum for ' + d);
    }
    const front = [];
    for (let i = 0; i < 24; i++) front.push(sum());
    const back = [];
    for (let i = 0; i < 13; i++) back.push(sum());
    for (const q of front.concat(back)) {
      if (q.a - q.b !== q.answer || q.answer % 10 !== d || q.b < 10) checks.push(q.a + '-' + q.b);
    }
    const bon = makeGen(seed).bonus();
    const frontHtml = '<div class="page"><div class="grid">' + front.map(vsum).join('') + '</div></div>';
    const backCells = [
      ...back.map((q, i) => (i < 4 ? vsum(q).replace(/<\/div>$/, pic(q) + '</div>') : vsum(q))),
      '<div class="cell hz"><div class="text"><b>🌶️ Challenge</b></div></div>',
      ...bon.map(t => '<div class="cell hz"><div class="text">' + esc(t) + '</div></div>'),
    ];
    const backHtml = '<div class="page"><div class="grid">' + backCells.join('') + '</div></div>';
    return { d, front: frontHtml, back: backHtml, checks };
  }

  // ---- Addition worksheets, numbered 1–10 (two-sided, no answer key) ----
  // Front: 24 two-digit sums. Sheets 1–3 never carry; sheets 4–10 carry on exactly 12 of the 24.
  // Back: 13 vertical sums with three- and four-digit numbers. Multi-step problems are a separate
  // worksheet (buildMultiSheet), kept to two-digit numbers.
  const addVsum = (q, wide) => `<div class="cell"><div class="sum${wide ? ' wide' : ''}"><div>${q.a}</div><div class="bot"><span class="op">+</span>${q.b}</div><div class="rule"></div></div></div>`;
  const RANGE = { '43': [[1000, 8999], [100, 999]], '33': [[100, 999], [100, 999]], '44': [[1000, 4999], [1000, 4999]] };

  function buildAddSheet(n, opts) {
    opts = opts || {};
    const seed = 20270300 + n;
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    const ones = x => x % 10;
    const checks = [];
    const used = new Set();

    // Front: two-digit sums, with the carry pattern set by the sheet number.
    const carrySlots = shuffle([...Array(24).keys()].map(k => n >= 4 && k < 12));
    const front = [];
    carrySlots.forEach((carry, i) => {
      for (let guard = 0; guard < 20000; guard++) {
        const a = ri(10, 89), b = ri(10, 99 - a);
        const key = a + ',' + b;
        if (used.has(key) || (ones(a) + ones(b) >= 10) !== carry) continue;
        used.add(key);
        front.push({ a, b, answer: a + b });
        return;
      }
      checks.push(`front ${i}`);
    });

    // Back: 13 vertical sums, 6 of 4-digit + 3-digit, 4 of 3-digit + 3-digit, 3 of 4-digit + 4-digit.
    const kinds = shuffle([...Array(6).fill('43'), ...Array(4).fill('33'), ...Array(3).fill('44')]);
    const back = [];
    kinds.forEach((kind, i) => {
      const [ra, rb] = RANGE[kind];
      for (let guard = 0; guard < 20000; guard++) {
        const a = ri(ra[0], ra[1]), b = ri(rb[0], rb[1]);
        const key = a + ',' + b;
        if (used.has(key)) continue;
        used.add(key);
        back.push({ a, b, answer: a + b });
        return;
      }
      checks.push(`back ${i}`);
    });

    // Checks: every answer is right and carry counts are as set.
    for (const q of front) {
      if (q.a + q.b !== q.answer || q.a < 10 || q.b < 10) checks.push(`front ${q.a}+${q.b}`);
      if (n <= 3 && ones(q.a) + ones(q.b) >= 10) checks.push(`front no-carry ${q.a}+${q.b}`);
    }
    if (n >= 4 && front.filter(q => ones(q.a) + ones(q.b) >= 10).length !== 12) checks.push('front carry count');
    for (const q of back) if (q.a + q.b !== q.answer) checks.push(`back ${q.a}+${q.b}`);

    const frontGrid = front.map(q => addVsum(q)).join('');
    const backGrid = back.map(q => addVsum(q, true)).join('');
    if (opts.framed) {
      // Cover-style frame: title and name slot on the front, title on the back, a blurb at the bottom right,
      // and wider side margins for scratch work.
      const blurb = ADD_BLURBS[(n - 1) % ADD_BLURBS.length];
      const frontHtml = frame(`Two-digit addition · sheet ${n}`, frontGrid, blurb, true);
      const backHtml = frame(`Three- and four-digit addition · sheet ${n}`, backGrid, blurb, false);
      return { n, front: frontHtml, back: backHtml, checks };
    }
    const frontHtml = '<div class="page"><div class="grid">' + frontGrid + '</div></div>';
    const backHtml = '<div class="page"><div class="grid">' + backGrid + '</div></div>';
    return { n, front: frontHtml, back: backHtml, checks };
  }

  // Positive, fun lines for the bottom-right corner of framed sheets. Each sheet gets its own line,
  // and no line is used twice across the two families.
  const ADD_BLURBS = [
    'Good news: every sum you finish is one more hop toward the top.',
    'Kangaroos never race the clock. They just keep bouncing.',
    'Two digits, four digits, it does not matter. You can handle them all.',
    'Lost your place? Put a finger on the sum and start again. Champions do it too.',
    'A careful kangaroo checks the ones column twice.',
    'Pip thinks you are doing brilliantly. Keep going!',
    'Bo says the best part of a worksheet is the margin doodles. Go on, draw something.',
    'Every hop counts, even the tiny ones.',
    'Your pencil is a superpower. Use it boldly.',
    'Finished? Turn it over and show what you can do!',
  ];
  const MULTI_BLURBS = [
    'Math sets are kangaroos in disguise: one hop at a time, and you still get there.',
    'Even the best kangaroo once landed in the wrong paddock. Try again, champ!',
    'Numbers do not bite. Well, most of them do not.',
    'Your brain is a bouncy castle: the more you use it, the higher it goes.',
    'Calculators are fine, but nobody ever cheered for one. You are doing the thinking!',
    'Stuck? Shake it off, look at the problem from a new angle, and hop back in.',
    'Pip says a wrong answer is just a clue wearing a funny hat.',
    'Every expert was once a beginner who kept hopping.',
    'You are sharper than you think. Keep going!',
    'Spotted the pattern? Good. Now tell your brain it is a champion.',
  ];
  function frame(title, gridHtml, blurb, withName, gridClass, puzzle) {
    const name = withName ? '<div class="name">Name <span class="line"></span></div>' : '';
    return `<div class="page roomy"><div class="head"><div><div class="title">${esc(title)}</div>${puzzle ? `<div class="sub">${esc(puzzle)}</div>` : ""}</div>${name}</div>` +
      `<div class="${gridClass || 'grid'}">${gridHtml}</div>` +
      `<div class="foot"><div class="blurb">${esc(blurb)}</div></div></div>`;
  }

  // ---- Multi-step + and − worksheets, numbered 1–10 (two-sided, no answer key) ----
  // Mostly one-digit numbers, about one in four two-digit (10–99); every step stays between 0 and 99. The purpose is to learn the
  // process: work the steps in order, not to do bulk sums. Front: 12 problems, no brackets.
  // Back: 12 problems with brackets, which change the order of the steps.
  // Each pattern gives its text and the value after each step; the last step is the answer.
  const MULTI_PLAIN = [
    (a, b, c, d) => ({ t: `${a} + ${b} − ${c} + ${d}`, steps: [a + b, a + b - c, a + b - c + d] }),
    (a, b, c, d) => ({ t: `${a} − ${b} + ${c} − ${d}`, steps: [a - b, a - b + c, a - b + c - d] }),
    (a, b, c, d) => ({ t: `${a} + ${b} + ${c} − ${d}`, steps: [a + b, a + b + c, a + b + c - d] }),
    (a, b, c, d) => ({ t: `${a} − ${b} − ${c} + ${d}`, steps: [a - b, a - b - c, a - b - c + d] }),
  ];
  const MULTI_BRACKETS = [
    (a, b, c, d) => ({ t: `(${a} + ${b}) − ${c} + ${d}`, steps: [a + b, a + b - c, a + b - c + d] }),
    (a, b, c, d) => ({ t: `${a} + (${b} − ${c}) + ${d}`, steps: [b - c, a + (b - c), a + (b - c) + d] }),
    (a, b, c, d) => ({ t: `(${a} − ${b}) + (${c} + ${d})`, steps: [a - b, c + d, a - b + c + d] }),
    (a, b, c, d) => ({ t: `${a} − (${b} + ${c}) + ${d}`, steps: [b + c, a - (b + c), a - (b + c) + d] }),
  ];

  // The rule behind each multi-step sheet. Every answer on the sheet (front and back) satisfies it.
  // The sheet only asks the child to find it: the rule itself is never printed.
  const MULTI_RULES = [
    v => v % 2 === 0,      // 1: every answer is even
    v => v % 10 === 5,     // 2: every answer ends in 5
    v => v < 50,           // 3: every answer is under 50
    v => v % 10 === 0,     // 4: every answer is a multiple of 10
    v => v % 10 === 7,     // 5: every answer ends in 7
    v => v > 50,           // 6: every answer is over 50
    v => v % 2 === 1,      // 7: every answer is odd
    v => v % 10 === 9,     // 8: every answer ends in 9
    v => v >= 20 && v <= 40, // 9: every answer is from 20 to 40
    v => v % 10 === 3,     // 10: every answer ends in 3
  ];

  function buildMultiSheet(n) {
    const seed = 20270500 + n;
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    // About one number in four is two-digit (10–99); the rest are one-digit (1–9).
    const num = () => (R() < 0.25 ? ri(10, 99) : ri(1, 9));
    const checks = [];

    const ruleOk = MULTI_RULES[(n - 1) % MULTI_RULES.length];
    function make(list) {
      const out = [];
      for (let guard = 0; out.length < 12 && guard < 20000; guard++) {
        const q = list[ri(0, list.length - 1)](num(), num(), num(), num());
        if (q.steps.some(s => s < 0 || s > 99) || out.some(x => x.t === q.t)) continue;
        q.v = q.steps[q.steps.length - 1];
        if (!ruleOk(q.v)) continue;
        out.push(q);
      }
      if (out.length < 12) checks.push('count');
      return out;
    }
    const plain = make(MULTI_PLAIN);
    const brackets = make(MULTI_BRACKETS);

    // Checks: each problem evaluates to its last step, and every number is two-digit.
    for (const q of plain.concat(brackets)) {
      const v = Function('return ' + q.t.replace(/−/g, '-'))();
      if (v !== q.v) checks.push(`multi ${q.t}`);
      if (q.v < 0 || q.v > 99) checks.push(`range ${q.t}`);
    }

    const cell = q => `<div class="cell hz"><div class="prob">${esc(q.t)} = <span class="ans"></span></div></div>`;
    const blurb = MULTI_BLURBS[(n - 1) % MULTI_BLURBS.length];
    const puzzle = 'Puzzle: what do all the answers share?';
    const frontHtml = frame(`Multi-step + and − · sheet ${n}`, plain.map(cell).join(''), blurb, true, 'two', puzzle);
    const backHtml = frame(`Multi-step with brackets · sheet ${n}`, brackets.map(cell).join(''), blurb, false, 'two', puzzle);
    return { n, front: frontHtml, back: backHtml, checks };
  }

  // ---- Subtraction sheets, numbered 1–10, in the same style as addition and multi-step ----
  // Plan (written once, built by script): front = 24 two-digit subtractions. Sheets 1–3 never borrow;
  // sheets 4–10 borrow on exactly 12 of the 24. Back = 12 subtractions of three-digit numbers whose
  // difference is two-digit, so the work stays on the process, not on bulk. One hidden rule per sheet:
  // every answer (front and back) follows the sheet's rule in MULTI_RULES, and the sheet only asks
  // the child to find it.
  const SUB_BLURBS = [
    'Kangaroos cannot walk backwards, so every subtraction you finish is a rare and impressive move.',
    'Taking away is a skill, and Pip thinks you are very good at it.',
    'Borrowing is not cheating. Every mathematician has borrowed at some point.',
    'Subtraction is what is left after the hard work. Look how much you have done!',
    "Bo says a kangaroo's favourite words are left over. Go and find what is left.",
    'Hop back, check your work, and hop forward again. That is how the pros do it.',
    'Break a big take-away into small steps, and it shrinks in front of you.',
    'Nobody became brilliant by skipping the hard hops.',
    'Take away the worry and keep the thinking. You have got this!',
    'Every answer you get right is one more thing that is yours for good.',
  ];
  // Subtraction rules: the multi-step list, except sheet 4. "Multiple of 10" cannot be met with borrowing
  // (the ones digits match, so nothing borrows), so sheet 4 asks for answers that end in 1 instead.
  const SUB_RULES = MULTI_RULES.slice();
  SUB_RULES[3] = v => v % 10 === 1;
  const SUB_PUZZLE = 'Puzzle: what do all the answers share?';
  const subVsum = (q, wide) => `<div class="cell"${wide ? ' style="align-items:center"' : ''}><div class="sum${wide ? ' wide' : ''}"><div>${q.a}</div><div class="bot"><span class="op">−</span>${q.b}</div><div class="rule"></div></div></div>`;

  function buildSubSheet(n) {
    const seed = 20270600 + n;
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    const ruleOk = SUB_RULES[(n - 1) % SUB_RULES.length];
    const checks = [];
    const used = new Set();

    // Front: 24 two-digit subtractions. Borrowing means the ones digit of the top is smaller than the bottom's.
    const borrowSlots = shuffle([...Array(24).keys()].map(k => n >= 4 && k < 12));
    const front = [];
    borrowSlots.forEach((wantBorrow, i) => {
      for (let guard = 0; guard < 20000; guard++) {
        const b = ri(10, 89), a = ri(b + 1, 99), ans = a - b;
        const key = a + ',' + b;
        if (used.has(key) || !ruleOk(ans) || ((a % 10) < (b % 10)) !== wantBorrow) continue;
        used.add(key);
        front.push({ a, b, answer: ans });
        return;
      }
      checks.push(`front ${i}`);
    });

    // Back: 12 three-digit subtractions with a two-digit difference.
    const back = [];
    Array.from({ length: 12 }, (_, i) => i).forEach(i => {
      for (let guard = 0; guard < 20000; guard++) {
        const b = ri(100, 899), a = b + ri(1, 99), ans = a - b;
        const key = a + ',' + b;
        if (used.has(key) || !ruleOk(ans)) continue;
        used.add(key);
        back.push({ a, b, answer: ans });
        return;
      }
      checks.push(`back ${i}`);
    });

    for (const q of front) if (q.a - q.b !== q.answer || q.a < 10 || q.b < 10) checks.push(`front ${q.a}-${q.b}`);
    if (n >= 4 && front.filter(q => (q.a % 10) < (q.b % 10)).length !== 12) checks.push('borrow count');
    for (const q of back) if (q.a - q.b !== q.answer) checks.push(`back ${q.a}-${q.b}`);

    const blurb = SUB_BLURBS[(n - 1) % SUB_BLURBS.length];
    const frontHtml = frame(`Two-digit subtraction · sheet ${n}`, front.map(q => subVsum(q)).join(''), blurb, true, 'grid', SUB_PUZZLE);
    const backHtml = frame(`Three-digit subtraction · sheet ${n}`, back.map(q => subVsum(q, true)).join(''), blurb, false, 'two', SUB_PUZZLE);
    return { n, front: frontHtml, back: backHtml, checks };
  }

  const api = { buildSet, buildOnesSheet, buildAddSheet, buildMultiSheet, buildSubSheet, CSS, NAMES, RULES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKDrills = api;
})(typeof self !== 'undefined' ? self : this);

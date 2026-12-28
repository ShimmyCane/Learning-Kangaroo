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
      // Plain subtractions with a positive answer only: negative numbers are a later idea, not for these sheets.
      for (let i = 0; i < 3; i++) { const a = ri(20, 80), b = ri(3, a - 5); items.push(`${a} − ${b} = ?`); }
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
  // A printed set: nine lessons, each with a front (24 sums) and a back. The back has the 13 review sums (the first four
  // with a picture), then one challenge item (an introductory idea, beyond synthesis), then the bonus items (broad
  // synthesis). Challenge is one item a lesson; bonus and challenge together are about a quarter of the questions.
  // Every page has a header (code, set, lesson) and a footer (page and the date the set was made).
  const SET_MADE = '2026-12-14';
  function buildSet(seed, letter) {
    const set = letter || 'B';
    const g = makeGen(seed);
    const lessons = [];
    const checks = [];
    let problems = 0;
    const head = (code, L, side) => `<div class="setHead"><div><b>${code}</b> · Subtraction set ${set} · Lesson ${L + 1}: ${esc(NAMES[L])}</div><div>${side}</div></div>`;
    const foot = n => `<div class="setFoot"><span>Page ${n} of 2 · made ${SET_MADE}</span><span>Keep going. Mistakes help you learn.</span></div>`;
    for (let L = 0; L <= 8; L++) {
      const code = `S${set}${L + 1}`;
      const fr = g.front(L);
      for (const q of fr) {
        if (!q || q.a - q.b !== q.answer || !RULES[L](q.a, q.b)) checks.push(`lesson ${L} front`);
      }
      const rev = g.review(L, 13);
      for (const q of rev) if (q.a - q.b !== q.answer || !RULES[q.lesson](q.a, q.b)) checks.push(`lesson ${L} review`);
      const bon = g.bonus();
      const challenge = bon[0];          // the missing-number item: an introductory idea
      const bonusItems = bon.slice(4);   // the plain subtractions and the open questions: broad synthesis
      const backCells = [
        ...rev.map((q, i) => (i < 4 ? vsum(q).replace(/<\/div>$/, pic(q) + '</div>') : vsum(q))),
        `<div class="cell hz"><div class="text"><b>🌶️ Challenge</b></div></div>`,
        `<div class="cell hz"><div class="text">${esc(challenge)}</div></div>`,
        `<div class="cell hz"><div class="text"><b>◆ Bonus</b></div></div>`,
        ...bonusItems.map(t => `<div class="cell hz"><div class="text">${esc(t)}</div></div>`),
      ];
      problems += fr.length + rev.length + bon.length;
      lessons.push({
        L, name: NAMES[L], code,
        front: `<div class="page">${head(code, L, 'front')}<div class="grid">${fr.map(vsum).join('')}</div>${foot(1)}</div>`,
        back: `<div class="page">${head(code, L, 'back')}<div class="grid">${backCells.join('')}</div>${foot(2)}</div>`,
      });
    }
    return { seed, letter: set, lessons, problems, checks };
  }

  const CSS = `@page{size:letter portrait;margin:0}
.page{width:8.5in;height:11in;padding:.5in .5in .45in;display:flex;flex-direction:column;break-after:page;background:#fff;color:#2b2433;font-family:"Playpen Sans",system-ui,sans-serif}
.grid{flex:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));column-gap:12px;row-gap:6px}
.cell{display:flex;flex-direction:column;justify-content:center}
.setHead{display:flex;justify-content:space-between;font:16px "Playpen Sans",system-ui,sans-serif;border-bottom:1.5px solid #2b2433;padding-bottom:6px;margin-bottom:8px}.setFoot{display:flex;justify-content:space-between;font:13px "Playpen Sans",system-ui,sans-serif;margin-top:auto;border-top:1px solid #2b2433;padding-top:4px}
.sum{width:1.05in;font-size:34px;line-height:1.05;text-align:right}
.bot{position:relative}.op{position:absolute;left:0}
.rule{border-bottom:2.2px solid #2b2433;margin-top:2px}
.bar{margin-top:6px;display:block}
.hz{justify-content:center}.text{font-size:19px;line-height:1.2}
.sum.wide{width:1.45in}
.page.roomy{padding:.55in .85in .3in}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;padding-bottom:6px;margin-bottom:14px}
.title{font-size:30px;line-height:1.1}
.sub{font-size:20px;margin-top:4px}
.name{font-size:22px;white-space:nowrap}.name .line{display:inline-block;width:2.9in;border-bottom:2px solid #2b2433;margin-left:6px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-top:10px}
.flags{width:50%;font-size:16px;line-height:1.5}.flag{white-space:nowrap;margin-right:6px}
.card{justify-content:center;text-align:center}
.cardno{font-size:20px;letter-spacing:.08em;text-transform:uppercase}
.cardtitle{font-size:72px;line-height:1.05;margin:26px 0 12px}
.cardsub{font-size:26px}
.cardbody{font-size:26px;line-height:1.35;max-width:6.2in;margin:34px auto 0}
.blurb{width:60%;text-align:right;font-size:15px;line-height:1.3;font-style:italic;opacity:.8}
.two{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));column-gap:24px;row-gap:6px}
.prob{font-size:30px;line-height:1.1}
.ans{display:inline-block;width:1.2in;border-bottom:2px solid #2b2433;vertical-align:bottom}
.extras{flex:none;display:flex;gap:12px;margin-top:10px}
.xbox{border:1.6px solid #2b2433;border-radius:6px;padding:5px 8px;font-size:14px;line-height:1.22}
.xbox.bonus{flex:1}.xbox.challenge{flex:1.5}
.xlabel{font-size:16px;margin-bottom:2px}
.slots{display:flex;flex-wrap:wrap;gap:5px}.slot{border:1.2px dashed #2b2433;border-radius:4px;width:34px;height:34px}.slot.challenge{width:90px;height:60px}
.xnote{font-style:italic;margin-top:3px}
.xsrc{font-size:11px;margin-top:3px;word-break:break-all}`;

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
    const frontHtml = '<div class="page"><div class="grid">' + front.map(vsum).join('') + '</div></div>';
    const backCells = [
      ...back.map((q, i) => (i < 4 ? vsum(q).replace(/<\/div>$/, pic(q) + '</div>') : vsum(q))),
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
      const blurb = blurbFor('add', n, opts);
      const frontHtml = frame(`LK-DA${n} · Two-digit addition · sheet ${n}`, frontGrid, blurb, true, undefined, undefined, flagRow(n));
      const backHtml = frame(`LK-DA${n} · Three- and four-digit addition · sheet ${n}`, backGrid, blurb, false, undefined, undefined, undefined, opts.extras ? extrasBlock(n) : undefined);
      return { n, front: frontHtml, back: backHtml, checks };
    }
    const frontHtml = '<div class="page"><div class="grid">' + frontGrid + '</div></div>';
    const backHtml = '<div class="page"><div class="grid">' + backGrid + '</div></div>';
    return { n, front: frontHtml, back: backHtml, checks };
  }

  // Make tens (cards): the child draws cards, groups them to make tens, then writes the total.
  // Two problems on the front, one on the back. Each card is 1–9; a problem has 2–10 cards and always makes at least one ten.
  function buildTensSheet(n, opts) {
    opts = opts || {};
    const R = mulberry(20270700 + n);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const checks = [];
    const problems = [];
    const makeProblem = (count) => {
      for (let guard = 0; guard < 20000; guard++) {
        const cards = [];
        for (let i = 0; i < count; i++) cards.push(ri(1, 9));
        const total = cards.reduce((s, c) => s + c, 0);
        if (total < 10) continue;
        return { cards, total, tens: Math.floor(total / 10), left: total % 10 };
      }
      checks.push('tens ' + count);
      return null;
    };
    // Counts: front 4 and 6 cards on early sheets; later sheets use 2–10.
    const counts = n <= 3 ? [4, 6, 5] : [ri(2, 10), ri(2, 10), ri(2, 10)];
    counts.forEach(c => { const p = makeProblem(c); if (p) problems.push(p); });

    for (const p of problems) {
      const sum = p.cards.reduce((s, c) => s + c, 0);
      if (sum !== p.total || p.tens * 10 + p.left !== p.total || p.cards.length < 2 || p.cards.length > 10) checks.push('tens sum ' + p.cards.join(','));
    }

    const cell = (p, i) => `<div class="cell tens-cell"><div class="tens-q">${i + 1}. Cards: ${p.cards.map(c => `<b>${c}</b>`).join(' &nbsp; ')}</div>` +
      `<div class="tens-q">Make tens. Tens: <span class="line"></span> &nbsp; Left over: <span class="line"></span> &nbsp; Total: <span class="line"></span></div></div>`;
    const frontGrid = problems.slice(0, 2).map(cell).join('');
    const backGrid = problems.slice(2).map((p, i) => cell(p, i + 2)).join('');
    const css = '<style>.tens-cell{padding:14px 0;border-bottom:1px dashed #bbb}.tens-q{font-size:20px;margin:6px 0}.tens-q b{font-size:24px}</style>';
    const blurb = opts.blurb || '';
    const front = css + frame(`LK-DT${n} · Make tens · sheet ${n}`, frontGrid, blurb, true, undefined, undefined, undefined);
    const back = frame(`LK-DT${n} · Make tens · sheet ${n}, back`, backGrid, blurb, false);
    return { n, front, back, checks };
  }

  // ---- Blurb bank and story arcs (data/blurbs.js) ----
  // A sheet takes its line from the bank by default. A worksheet can be given its own line (the `blurb`
  // option, e.g. one the LLM wrote while planning the sheet); that line is used as it is.
  // Default lines are dealt out by sheet slot, so the first 60 sheets of each family never repeat a line.
  const BANK = root.LKBlurbs || (typeof module !== 'undefined' && module.exports ? require('../data/blurbs.js') : null);
  // ---- Extras on a back page (data/extras.js): one bonus (◆) and one challenge (★) per sheet number ----
  // Only the bonus text and the challenge's intro, text, note and source are printed. The bonus note and answers stay off the page.
  const EXTRAS = root.LKExtras || (typeof module !== 'undefined' && module.exports ? require('../data/extras.js') : null);
  // The hidden rules come from data/templates.js: window.LK_TEMPLATES in the browser, read from the file in Node.
  const TEMPLATES = root.LK_TEMPLATES || (typeof module !== 'undefined' && module.exports ? loadTemplates() : null);
  function loadTemplates() {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'data', 'templates.js'), 'utf8'), ctx);
    return ctx.window.LK_TEMPLATES;
  }
  // The hidden-rule functions for a template, one per sheet, in order.
  function rulesFor(id) {
    const t = TEMPLATES.templates.find(x => x.id === id);
    return t.hidden_rules.map(rid => { const r = TEMPLATES.rules.find(x => x.id === rid); return new Function('v', 'return (' + r.test + ');'); });
  }
  // ---- Pattern lessons (framework, convo v0.4): a short pattern on the back of at least half the sheets.
  // Each pattern has a kind (fun, obvious or obscure), a question with no hint, and an answer for the grown-up.
  // Sheet n gets a pattern unless n is a multiple of 3 (two sheets in three). Nothing is shown as the answer.
  const PATTERNS = [
    { id: 'seq-plus3', kind: 'obvious', make: n => { const a = (n % 5) + 1, s = [a, a + 3, a + 6, a + 9]; return { text: `What comes next?  ${s[0]}, ${s[1]}, ${s[2]}, ___`, answer: s[3] }; } },
    { id: 'doubles', kind: 'fun', make: n => { const a = (n % 2) + 1, s = [a, a * 2, a * 4, a * 8]; return { text: `The kangaroo doubles each hop: ${s[0]}, ${s[1]}, ${s[2]}, ___`, answer: s[3] }; } },
    { id: 'grow-by-one', kind: 'obscure', make: n => { const a = (n % 4) + 1, s = [a]; s.push(s[0] + 1); s.push(s[1] + 2); s.push(s[2] + 3); return { text: `Each jump is one bigger than the last: ${s[0]}, ${s[1]}, ${s[2]}, ___`, answer: s[3] }; } },
    { id: 'ten-pairs', kind: 'fun', make: n => { const a = (n % 4) + 1; return { text: `Pip makes ten every time: ${a} and ${10 - a}, ${a + 1} and ${9 - a}, ___ and ___. What is the total of the last pair?`, answer: 10 }; } },
    { id: 'odd-count', kind: 'obvious', make: n => { const a = (n % 5) * 2 + 1, s = [a, a + 2, a + 4, a + 6]; return { text: `Bo counts the odd numbers: ${s[0]}, ${s[1]}, ${s[2]}, ___`, answer: s[3] }; } },
    { id: 'tens-up', kind: 'obvious', make: n => { const a = (n % 6) + 1, s = [a * 11, (a + 1) * 11, (a + 2) * 11, (a + 3) * 11]; return { text: `Kip sees a pattern: ${s[0]}, ${s[1]}, ${s[2]}, ___`, answer: s[3] }; } },
  ];
  function buildPatternBlock(n) {
    if (n % 3 === 0) return null;
    const p = PATTERNS[n % PATTERNS.length];
    const r = p.make(n);
    return { id: p.id, kind: p.kind, text: r.text, answer: r.answer, html: `<div class="xbox pattern"><div class="xlabel">✦ Pattern</div>${esc(r.text)}</div>` };
  }

  // The back of a sheet has space for bonus and challenge questions, which are supplied elsewhere.
  // Bonus: 25% of the sheet's 24 problems (6). Challenge: 5% (1). The space is blank; no text is printed here.
  // Bonus and challenge together are a quarter of the 24 questions (6); challenge is 5% (1); bonus is the rest (5).
  const SHEET_QUESTIONS = 24;
  const EXTRA_TOTAL = Math.round(SHEET_QUESTIONS * 0.25);
  const CHALLENGE_SLOTS = Math.max(1, Math.round(SHEET_QUESTIONS * 0.05));
  const BONUS_SLOTS = EXTRA_TOTAL - CHALLENGE_SLOTS;
  function extrasBlock(n) {
    const slot = (cls, i) => `<div class="slot ${cls}" aria-label="space ${i + 1}"></div>`;
    const bonus = Array.from({ length: BONUS_SLOTS }, (_, i) => slot('bonus', i)).join('');
    const challenge = Array.from({ length: CHALLENGE_SLOTS }, (_, i) => slot('challenge', i)).join('');
    const pat = buildPatternBlock(n);
    return `<div class="extras"><div class="xbox bonus"><div class="xlabel">◆ Bonus: a mix of what you know <small>(${BONUS_SLOTS})</small></div><div class="slots">${bonus}</div></div>` +
      `<div class="xbox challenge"><div class="xlabel">★ Challenge: a new idea <small>(${CHALLENGE_SLOTS})</small></div><div class="slots">${challenge}</div></div>` +
      (pat ? pat.html : '') + `</div>`;
  }
  const FAMILY = { add: 0, multi: 1, sub: 2 };
  function blurbFor(family, n, opts) {
    opts = opts || {};
    if (typeof opts.blurb === 'string' && opts.blurb.trim()) return opts.blurb.trim();
    if (opts.arc) {
      const arc = arcBy(opts.arc);
      return arc.beats[(n - 1) % arc.beats.length];
    }
    const pool = BANK.fresh.concat(BANK.sayings);
    // Review sheets count back from the end of the pool, so they never share a line with the family sheets.
    if (family === 'review') return pool[(pool.length - n) % pool.length];
    return pool[((n - 1) * 3 + FAMILY[family]) % pool.length];
  }
  function arcBy(id) {
    const arc = BANK.arcs.find(a => a.id === id);
    if (!arc) throw new Error('unknown story arc ' + id);
    return arc;
  }
  // The title card that opens a story package: numbered by arc, with the arc's opening line.
  function titleCard(arcId) {
    const k = BANK.arcs.findIndex(a => a.id === arcId);
    const arc = arcBy(arcId);
    return `<div class="page roomy card"><div class="cardno">Title card ${k + 1} of ${BANK.arcs.length}</div>` +
      `<div class="cardtitle">${esc(arc.title)}</div><div class="cardsub">Kip, Bo and Pip · Story ${k + 1}</div>` +
      `<p class="cardbody">${esc(arc.opener)}</p></div>`;
  }

  // Flag row for the front of a framed sheet: unclear, too easy, too hard, and an awesome-saying flag.
  function flagRow(n) {
    const box = t => `<span class="flag">☐ ${t}</span>`;
    const awesome = BANK.flag[(n - 1) % BANK.flag.length];
    // Digital only: feedback is given in the maker, so the printed sheet carries no flag row.
    return '';
  }
  function frame(title, gridHtml, blurb, withName, gridClass, puzzle, flagHtml, extrasHtml) {
    const name = withName ? '<div class="name">Name <span class="line"></span></div>' : '';
    return `<div class="page roomy"><div class="head"><div><div class="title">${esc(title)}</div>${puzzle ? `<div class="sub">${esc(puzzle)}</div>` : ""}</div>${name}</div>` +
      `<div class="${gridClass || 'grid'}">${gridHtml}</div>${extrasHtml || ''}` +
      `<div class="foot">${flagHtml || '<div class="pagemade">' + (withName ? 'Page 1 of 2' : 'Page 2 of 2') + ' · made ' + new Date().toISOString().slice(0, 10) + '</div>'}<div class="blurb">${esc(blurb)}</div></div></div>`;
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
  const MULTI_RULES = rulesFor('multi-step'); // one per sheet, from data/templates.js

  function buildMultiSheet(n, opts) {
    opts = opts || {};
    const seed = 20270500 + n;
    const R = mulberry(seed);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    // About one number in four is two-digit (10–99); the rest are one-digit (1–9).
    const num = () => (R() < 0.25 ? ri(10, 99) : ri(1, 9));
    const checks = [];

    const ruleOk = MULTI_RULES[(n - 1) % MULTI_RULES.length];
    // One problem in four has brackets: each side has 9 plain and 3 with brackets (6 of the 24), in a mixed order.
    const PLAIN_PER_SIDE = 9, BRACKET_PER_SIDE = 3;
    function make(list, count) {
      const out = [];
      for (let guard = 0; out.length < count && guard < 20000; guard++) {
        const q = list[ri(0, list.length - 1)](num(), num(), num(), num());
        if (q.steps.some(s => s < 0 || s > 99) || out.some(x => x.t === q.t)) continue;
        q.v = q.steps[q.steps.length - 1];
        if (!ruleOk(q.v)) continue;
        out.push(q);
      }
      if (out.length < count) checks.push('count');
      return out;
    }
    const shuffleMulti = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    const frontQs = shuffleMulti(make(MULTI_PLAIN, PLAIN_PER_SIDE).concat(make(MULTI_BRACKETS, BRACKET_PER_SIDE)));
    const backQs = shuffleMulti(make(MULTI_PLAIN, PLAIN_PER_SIDE).concat(make(MULTI_BRACKETS, BRACKET_PER_SIDE)));

    // Checks: each problem evaluates to its last step, every number is two-digit, and one in four has brackets.
    const bracketCount = frontQs.concat(backQs).filter(q => /[()]/.test(q.t)).length;
    if (bracketCount !== 6) checks.push(`brackets ${bracketCount} of 24`);
    for (const q of frontQs.concat(backQs)) {
      const v = Function('return ' + q.t.replace(/−/g, '-'))();
      if (v !== q.v) checks.push(`multi ${q.t}`);
      if (q.v < 0 || q.v > 99) checks.push(`range ${q.t}`);
    }

    const cell = q => `<div class="cell hz"><div class="prob">${esc(q.t)} = <span class="ans"></span></div></div>`;
    const blurb = blurbFor('multi', n, opts);
    const puzzle = 'Puzzle: what do all the answers share?';
    const frontHtml = frame(`LK-DM${n} · Multi-step + and − · sheet ${n}`, frontQs.map(cell).join(''), blurb, true, 'two', puzzle, flagRow(n));
    const backHtml = frame(`LK-DM${n} · Multi-step + and − · sheet ${n}, back`, backQs.map(cell).join(''), blurb, false, 'two', puzzle, undefined, opts.extras ? extrasBlock(n) : undefined);
    return { n, front: frontHtml, back: backHtml, checks };
  }

  // ---- Subtraction sheets, numbered 1–10, in the same style as addition and multi-step ----
  // Plan (written once, built by script): front = 24 two-digit subtractions. Sheets 1–3 never borrow;
  // sheets 4–10 borrow on exactly 12 of the 24. Back = 12 subtractions of three-digit numbers whose
  // difference is two-digit, so the work stays on the process, not on bulk. One hidden rule per sheet:
  // every answer (front and back) follows the sheet's rule in MULTI_RULES, and the sheet only asks
  // the child to find it.
  // Subtraction rules: the multi-step list, except sheet 4. "Multiple of 10" cannot be met with borrowing
  // (the ones digits match, so nothing borrows), so sheet 4 asks for answers that end in 1 instead.
  const SUB_RULES = rulesFor('subtraction'); // sheet 4 is "ends in 1" (see data/templates.js)
  const SUB_PUZZLE = 'Puzzle: what do all the answers share?';
  const subVsum = (q, wide) => `<div class="cell"${wide ? ' style="align-items:center"' : ''}><div class="sum${wide ? ' wide' : ''}"><div>${q.a}</div><div class="bot"><span class="op">−</span>${q.b}</div><div class="rule"></div></div></div>`;

  function buildSubSheet(n, opts) {
    opts = opts || {};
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

    const blurb = blurbFor('sub', n, opts);
    const frontHtml = frame(`LK-DS${n} · Two-digit subtraction · sheet ${n}`, front.map(q => subVsum(q)).join(''), blurb, true, 'grid', SUB_PUZZLE, flagRow(n));
    const backHtml = frame(`LK-DS${n} · Three-digit subtraction · sheet ${n}`, back.map(q => subVsum(q, true)).join(''), blurb, false, 'two', SUB_PUZZLE, undefined, opts.extras ? extrasBlock(n) : undefined);
    return { n, front: frontHtml, back: backHtml, checks };
  }

  // ---- Review worksheets: one sheet per week, built from the counts in schedule/plan.js ----
  // Front: vertical addition and subtraction items from the reviewed topics. Back: multi-step items,
  // or a scratch page when the week has none. Each topic's items come from its own maker below.
  const REVIEW_KIND = {
    add2_nocarry: 'add', add2_carry: 'add', add34: 'add',
    sub2_noborrow: 'sub', sub2_borrow: 'sub', sub3: 'sub',
    multi_plain: 'multi', multi_brackets: 'multi', multi_four_step: 'multi',
  };
  const reviewVsum = q => `<div class="cell"><div class="sum${q.wide ? ' wide' : ''}"><div>${q.a}</div><div class="bot"><span class="op">${q.op}</span>${q.b}</div><div class="rule"></div></div></div>`;

  function buildReviewSheet(week, counts, opts) {
    opts = opts || {};
    const R = mulberry(20280000 + week);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
    const checks = [];
    const used = new Set();
    const num25 = () => (R() < 0.25 ? ri(10, 99) : ri(1, 9));

    // One maker per topic. Each returns one item, or null if it could not find one.
    const make = {
      add2_nocarry: () => { const a = ri(10, 89), b = ri(10, 99 - a); return (a % 10) + (b % 10) <= 9 ? { op: '+', a, b, answer: a + b } : null; },
      add2_carry: () => { const a = ri(10, 89), b = ri(10, 99 - a); return (a % 10) + (b % 10) >= 10 ? { op: '+', a, b, answer: a + b } : null; },
      add34: () => {
        const kind = ['43', '33', '44'][ri(0, 2)];
        const RG = { '43': [[1000, 8999], [100, 999]], '33': [[100, 999], [100, 999]], '44': [[1000, 4999], [1000, 4999]] }[kind];
        const a = ri(RG[0][0], RG[0][1]), b = ri(RG[1][0], RG[1][1]);
        return { op: '+', a, b, answer: a + b, wide: true };
      },
      sub2_noborrow: () => { const b = ri(10, 89), a = ri(b + 1, 99); return (a % 10) >= (b % 10) ? { op: '−', a, b, answer: a - b } : null; },
      sub2_borrow: () => { const b = ri(10, 89), a = ri(b + 1, 99); return (a % 10) < (b % 10) ? { op: '−', a, b, answer: a - b } : null; },
      sub3: () => { const b = ri(100, 899), a = b + ri(1, 99); return { op: '−', a, b, answer: a - b, wide: true }; },
      multi_plain: () => { const P = MULTI_PLAIN[ri(0, MULTI_PLAIN.length - 1)](num25(), num25(), num25(), num25()); return P.steps.every(s => s >= 0 && s <= 99) ? { t: P.t, v: P.steps[P.steps.length - 1] } : null; },
      // Four numbers, three steps: the same problems as multi_plain, tracked separately for the older track.
      multi_four_step: () => make.multi_plain(),
      multi_brackets: () => { const P = MULTI_BRACKETS[ri(0, MULTI_BRACKETS.length - 1)](num25(), num25(), num25(), num25()); return P.steps.every(s => s >= 0 && s <= 99) ? { t: P.t, v: P.steps[P.steps.length - 1] } : null; },
    };

    // Collect items per topic (no duplicates on the sheet).
    const vertical = [], multi = [];
    for (const e of [...(counts.vertical || []), ...(counts.multi || [])]) {
      const kind = REVIEW_KIND[e.topic];
      if (!make[e.topic]) throw new Error('no maker for ' + e.topic);
      let got = 0;
      for (let guard = 0; got < e.count && guard < 20000; guard++) {
        const q = make[e.topic]();
        if (!q) continue;
        const key = q.t ? q.t : `${q.a}${q.op}${q.b}`;
        if (used.has(key)) continue;
        used.add(key);
        q.topic = e.topic;
        if (kind === 'multi') multi.push(q); else vertical.push(q);
        got++;
      }
      if (got < e.count) checks.push(`${e.topic}: ${e.count - got} short`);
    }
    shuffle(vertical);
    shuffle(multi);

    // Checks: every vertical answer is right; every multi-step value matches its text.
    for (const q of vertical) if ((q.op === '+' ? q.a + q.b : q.a - q.b) !== q.answer || q.a < 10 || q.b < 10) checks.push(`vertical ${q.a}${q.op}${q.b}`);
    for (const q of multi) if (Function('return ' + q.t.replace(/−/g, '-'))() !== q.v) checks.push(`multi ${q.t}`);
    if (vertical.length > CAP_VERTICAL || multi.length > CAP_MULTI) checks.push('over capacity');

    const blurb = blurbFor('review', week, opts);
    const frontGrid = vertical.map(q => reviewVsum(q)).join('');
    const frontHtml = frame(`LK-DR${week} · Review · week ${week}`, frontGrid, blurb, true, 'grid', undefined, flagRow(week));
    let backHtml;
    if (multi.length) {
      const cells = multi.map(q => `<div class="cell hz"><div class="prob">${esc(q.t)} = <span class="ans"></span></div></div>`).join('');
      backHtml = frame(`LK-DR${week} · Review · week ${week} · multi-step`, cells, blurb, false, 'two');
    } else {
      backHtml = frame(`LK-DR${week} · Scratch work · week ${week}`, '', blurb, false, 'grid');
    }
    // The key: each item with its answer, so an on-screen sheet can check the child's answers.
    var items = { vertical: vertical.map(function (q) { return { label: q.a + ' ' + q.op + ' ' + q.b, answer: q.answer, topic: q.topic }; }), multi: multi.map(function (q) { return { label: q.t, answer: q.v, topic: q.topic }; }) };
    return { week, front: frontHtml, back: backHtml, checks, sizes: { vertical: vertical.length, multi: multi.length }, items: items };
  }
  const CAP_VERTICAL = 24, CAP_MULTI = 12;

  // ---- Early-stage test sheet: 8 easy sums per side, a thick divider after each pair of rows, and room to work ----
  // Built to test the density proposal in research/worksheet-design.md. Numbers are two-digit, no carrying.
  const EARLY_CSS = `.early-front{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));column-gap:40px;row-gap:0}
.early-cell{display:flex;flex-direction:column;justify-content:center;padding:14px 0}
.early-sum{width:2.2in;font-size:46px;line-height:1.1;text-align:right}
.early-sum .bot{position:relative}.early-sum .op{position:absolute;left:0}
.early-sum .rule{border-bottom:2.5px solid #2b2433;margin-top:4px}
.early-work{flex:1;border:2px dashed #9b92a8;border-radius:10px;margin-top:14px;padding:10px;font-size:18px;color:#7a7289}`;
  function buildEarlySheet(n) {
    const R = mulberry(20270900 + n);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const used = new Set(), sums = [], checks = [];
    for (let i = 0; i < 8; i++) {
      let got = null;
      for (let g = 0; g < 5000 && !got; g++) {
        const a = ri(10, 49), b = ri(10, 49);
        if (a % 10 + b % 10 > 9 || used.has(a + ',' + b)) continue;
        used.add(a + ',' + b); got = { a, b, answer: a + b };
      }
      if (!got) checks.push('early ' + i); else sums.push(got);
    }
    for (const q of sums) if (q.a + q.b !== q.answer || (q.a % 10) + (q.b % 10) > 9) checks.push('early ' + q.a + '+' + q.b);
    const cells = sums.map(q => `<div class="early-cell"><div class="early-sum"><div>${q.a}</div><div class="bot"><span class="op">+</span>${q.b}</div><div class="rule"></div></div></div>`).join('');
    const front = frame(`LK-DE${n} · Addition, early · sheet ${n}`, cells, blurbFor('add', n, {}), true, 'early-front', undefined, flagRow(n));
    const back = frame(`LK-DE${n} · Show your working · sheet ${n}`, '<div class="early-work">Use this space to show how you got each answer. Draw, count, or write it out.</div>', blurbFor('add', n + 1, {}), false, 'early-front');
    return { n, front, back, checks, sums };
  }
  // ---- Weekly sheets (one two-sided sheet a week, mixed to order) ----
  // Week 4 goal: more practice carrying in two-digit addition, noticing the sign, then stretching the same steps to
  // four digits. Front: 22 two-digit additions that carry, with 2 subtractions that borrow mixed in.
  // Back: bonus, 6 sums of two four-digit numbers; challenge, 3 sums of three four-digit numbers. All carry twice or more.
  function buildWeekSheet(week) {
    const R = mulberry(20270100 + 1000 * week);
    const ri = (lo, hi) => lo + Math.floor(R() * (hi - lo + 1));
    const used = new Set(), checks = [];
    const draw = (make, ok) => {
      for (let guard = 0; guard < 20000; guard++) {
        const q = make(), key = q.op + q.nums.join(',');
        if (used.has(key) || !ok(q)) continue;
        used.add(key);
        return q;
      }
      checks.push('no sum');
      return make();
    };
    const carries = nums => {
      let carry = 0, count = 0;
      for (let p = 1; p <= 1000; p *= 10) {
        carry = Math.floor((nums.reduce((t, x) => t + Math.floor(x / p) % 10, 0) + carry) / 10);
        if (carry) count++;
      }
      return count;
    };
    const plus = nums => ({ op: '+', nums, answer: nums.reduce((t, x) => t + x, 0) });
    const add2 = () => draw(() => plus([ri(15, 89), ri(15, 89)]), q => q.answer <= 99 && (q.nums[0] % 10) + (q.nums[1] % 10) >= 10);
    const sub2 = () => draw(() => { const b = ri(15, 69), a = ri(b + 11, 98); return { op: '−', nums: [a, b], answer: a - b }; }, q => q.nums[0] % 10 < q.nums[1] % 10);
    // One subtraction in the top half and one in the bottom half, so they turn up as a surprise.
    const subAt = [ri(4, 11), ri(14, 22)];
    const front = Array.from({ length: 24 }, (_, i) => (subAt.includes(i) ? sub2() : add2()));
    const four = count => draw(() => plus(Array.from({ length: count }, () => ri(1000, count === 2 ? 4999 : 3299))), q => q.answer <= 9999 && carries(q.nums) >= 2);
    const bonus = Array.from({ length: 6 }, () => four(2));
    const challenge = Array.from({ length: 3 }, () => four(3));

    const cell = (q, wide) => `<div class="cell"><div class="sum${wide ? ' wide' : ''}">${q.nums.slice(0, -1).map(x => `<div>${x}</div>`).join('')}<div class="bot"><span class="op">${q.op}</span>${q.nums[q.nums.length - 1]}</div><div class="rule"></div></div></div>`;
    const row = list => `<div class="wkRow">${list.map(q => cell(q, true)).join('')}</div>`;
    const backHtml = `<div class="wkLabel">◆ Bonus: two big numbers</div>${row(bonus.slice(0, 3))}${row(bonus.slice(3))}` +
      `<div class="wkLabel">★ Challenge: three big numbers</div>${row(challenge)}`;
    const css = '<style>.title{font-size:25px}.pagemade{white-space:nowrap}.title{white-space:nowrap}.name .line{width:1.9in}.wkBack{flex:1;display:flex;flex-direction:column}.wkLabel{font-size:22px;margin-top:10px}' +
      '.wkRow{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.wkRow .cell{align-items:center;justify-content:flex-start;padding-top:22px}</style>';
    const blurb = blurbFor('review', week, {});
    const title = `LK-DW${week} · Week ${week}: carry the ten`;
    return {
      week, checks, items: { front, bonus, challenge },
      front: css + frame(title, front.map(q => cell(q)).join(''), blurb, true),
      back: frame(`${title}, back`, backHtml, blurb, false, 'wkBack'),
    };
  }

  const api = { buildWeekSheet, PATTERNS, buildPatternBlock, MULTI_RULES, SUB_RULES, buildEarlySheet, EARLY_CSS, buildSet, buildOnesSheet, buildAddSheet, buildMultiSheet, buildSubSheet, buildTensSheet, blurbFor, titleCard, buildReviewSheet, frame, flagRow, extrasBlock, CSS, NAMES, RULES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKDrills = api;
})(typeof self !== 'undefined' ? self : this);

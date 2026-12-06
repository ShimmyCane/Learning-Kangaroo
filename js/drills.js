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
.hz{justify-content:center}.text{font-size:19px;line-height:1.2}`;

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

  const api = { buildSet, buildOnesSheet, CSS, NAMES, RULES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKDrills = api;
})(typeof self !== 'undefined' ? self : this);

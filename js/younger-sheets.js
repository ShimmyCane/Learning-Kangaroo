/* Learning Kangaroo: younger-track sheets, addition and subtraction.
   One sheet = two letter pages (two sides).
   Front: nine one-digit sums in a 3 by 3 grid, big numerals, a line for the answer.
   Back: nine bonus sums, every one needing a carry (addition) or a broken ten (subtraction).
   The top row of the back is worked out in grey: the carried 1 or the broken ten is marked,
   and the answer sits under the ones column. No problem numbers are printed.
   The same n always gives the same sheet. Works in the browser (window.LKYoung) and in Node (module.exports).
   Picture approved in prototype/younger-sheets.html; the checks are in tools/check_younger.js. */
(function (root) {
  'use strict';

  // Seeded random numbers (mulberry32), so each sheet is reproducible from its number.
  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeGen(seed) {
    const R = rng(seed);
    return {
      pick: (lo, hi) => lo + Math.floor(R() * (hi - lo + 1)),
    };
  }

  const carries = q => (q.a % 10) + (q.b % 10) >= 10;    // addition: the ones add to ten or more
  const borrows = q => (q.b % 10) > (q.a % 10);           // subtraction: the bottom ones are bigger

  // Front, addition: both numbers 1 to 9. Between 3 and 6 of the sums reach ten.
  function frontAdd(g) {
    for (let tries = 0; tries < 5000; tries++) {
      const seen = new Set(), items = [];
      while (items.length < 9) {
        const a = g.pick(1, 9), b = g.pick(1, 9), k = a + "," + b;
        if (seen.has(k)) continue;
        seen.add(k); items.push({ a, b, op: "+", ans: a + b });
      }
      const tens = items.filter(q => q.ans >= 10).length;
      if (tens >= 3 && tens <= 6) return items;
    }
    throw new Error("no one-digit addition front for this seed");
  }

  // Front, subtraction: top 2 to 10, bottom 1 to top minus 1, so the answer is 1 to 9.
  function frontSub(g) {
    const seen = new Set(), items = [];
    while (items.length < 9) {
      const a = g.pick(2, 10), b = g.pick(1, a - 1), k = a + "," + b;
      if (seen.has(k)) continue;
      seen.add(k); items.push({ a, b, op: "−", ans: a - b });
    }
    return items;
  }

  // Bonus, addition: a two-digit number (10 to 19) plus a one-digit number (1 to 9), sum 25 or under.
  // Every sum carries. Two two-digit numbers cannot carry and stay at 25 or under (the smallest such sum is 30).
  function bonusAdd(g) {
    for (let tries = 0; tries < 20000; tries++) {
      const seen = new Set(), items = [];
      let guard = 0;
      while (items.length < 9 && guard++ < 2000) {
        const a = g.pick(10, 19), b = g.pick(1, 9), k = a + "," + b;
        if (seen.has(k) || a + b > 25 || !carries({ a, b })) continue;
        seen.add(k); items.push({ a, b, op: "+", ans: a + b });
      }
      if (items.length === 9) return items;
    }
    throw new Error("no bonus addition for this seed");
  }

  // Bonus, subtraction: top 11 to 25, bottom 10 up to top minus 1. Every sum breaks a ten.
  function bonusSub(g) {
    for (let tries = 0; tries < 20000; tries++) {
      const seen = new Set(), items = [];
      let guard = 0;
      while (items.length < 9 && guard++ < 2000) {
        const a = g.pick(11, 25), b = g.pick(10, a - 1), k = a + "," + b;
        if (seen.has(k) || !borrows({ a, b })) continue;
        seen.add(k); items.push({ a, b, op: "−", ans: a - b });
      }
      if (items.length === 9) return items;
    }
    throw new Error("no bonus subtraction for this seed");
  }

  // Sheet numbers: addition sheet n uses seed 100 + n; subtraction sheet n uses seed 200 + n.
  function buildSheet(kind, n) {
    const isAdd = kind === "add";
    const g = makeGen((isAdd ? 100 : 200) + n);
    const front = isAdd ? frontAdd(g) : frontSub(g);
    const back = isAdd ? bonusAdd(g) : bonusSub(g);
    const code = (isAdd ? "LK-ADD" : "LK-SUB") + n;
    return {
      kind, n, code, front, back,
      title: isAdd ? "Adding up to 18" : "Taking away, up to 10",
      subFront: "Write each answer on the line under the sum.",
      bTitle: isAdd ? "Bonus · carry a ten" : "Bonus · break a ten",
      bSub: "Every number and " + (isAdd ? "sum" : "answer") + " is 25 or under. The top row shows you how: do the rest the same way.",
    };
  }

  // The checks: nine sums per side, no repeats, every calc right, every range and method right.
  function checkSheet(sheet) {
    const bad = [];
    const add = sheet.kind === "add";
    const frontRule = add
      ? q => q.a >= 1 && q.a <= 9 && q.b >= 1 && q.b <= 9
      : q => q.a >= 2 && q.a <= 10 && q.ans >= 1 && q.ans <= 9;
    const backRule = add
      ? q => q.a >= 10 && q.a <= 19 && q.b >= 1 && q.b <= 9 && q.ans <= 25 && carries(q)
      : q => q.a >= 11 && q.a <= 25 && q.b >= 10 && q.b < q.a && q.ans <= 25 && borrows(q);
    const sides = [["front", sheet.front, frontRule], ["back", sheet.back, backRule]];
    for (const [side, items, rule] of sides) {
      if (items.length !== 9) bad.push(side + ": not 9 sums");
      if (new Set(items.map(q => q.a + q.op + q.b)).size !== 9) bad.push(side + ": a sum repeats");
      items.forEach((q, i) => {
        const calc = q.op === "+" ? q.a + q.b : q.a - q.b;
        if (calc !== q.ans) bad.push(side + " " + (i + 1) + ": calc does not match");
        if (!rule(q)) bad.push(side + " " + (i + 1) + ": outside its range or method");
      });
    }
    return bad;
  }

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));

  // One sum cell. Worked cells (first three of the back) carry grey marks, a struck tens digit (subtraction),
  // and the answer under the ones column.
  function cellHtml(q, big, worked) {
    const sub = q.op === "−";
    const tens = Math.floor(q.a / 10), ones = q.a % 10;
    const col = t => `<span class="c">${t}</span>`;
    if (!worked) {
      return `<div class="cell"><div class="sum ${big ? "big" : "bonus"}">` +
        `<div class="row"><span class="n">${q.a}</span></div>` +
        `<div class="row"><span class="op">${q.op}</span><span class="n">${q.b}</span></div>` +
        `<div class="rule"></div><div class="space"></div></div></div>`;
    }
    const mt = sub ? tens - 1 : 1, mo = sub ? ones + 10 : "";
    const topTens = sub ? `<span class="struck">${tens}</span>` : `${tens}`;
    const aTens = Math.floor(q.ans / 10) > 0 ? Math.floor(q.ans / 10) : "";
    return `<div class="cell example"><div class="sum bonus">` +
      `<div class="wgrid marks">${col(mt)}${col(mo)}</div>` +
      `<div class="wgrid top">${col(topTens)}${col(ones)}</div>` +
      `<div class="row"><span class="op">${q.op}</span><span class="n">${q.b}</span></div>` +
      `<div class="rule"></div>` +
      `<div class="space"><div class="wrow"><div class="wgrid ans">${col(aTens)}${col(q.ans % 10)}</div></div></div>` +
      `</div></div>`;
  }

  function pageHtml(sheet, items, big, side) {
    const title = side === 1 ? sheet.title : sheet.bTitle;
    const sub = side === 1 ? sheet.subFront : sheet.bSub;
    const foot = side === 1 ? "Side 1 of 2 · turn over for the bonus" : "Side 2 of 2 · bonus, harder";
    const cells = items.map((q, i) => cellHtml(q, big, !big && i < 3)).join("");
    return `<article class="page">
  <header class="head">
    <div><div class="code">Learning Kangaroo #${esc(sheet.code)}</div><div class="title">${esc(title)}</div><div class="sub">${esc(sub)}</div></div>
    <div class="name">Name <span class="line"></span></div>
  </header>
  <section class="grid">${cells}</section>
  <footer class="foot"><span>${esc(sheet.code)}</span><span>${foot}</span></footer>
</article>`;
  }

  // The print styles: letter portrait, no screen-only parts.
  const CSS = `@page { size: letter portrait; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; color: #2b2433; font-family: "Playpen Sans", system-ui, sans-serif; }
.page { width: 8.5in; height: 11in; padding: .5in .6in .4in; display: flex; flex-direction: column; background: #fff; break-after: page; overflow: hidden; }
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 18px; border-bottom: 2px solid #2b2433; padding-bottom: 8px; margin-bottom: 16px; }
.code { font-size: 18px; letter-spacing: .04em; }
.title { font-size: 40px; line-height: 1.05; margin-top: 2px; }
.sub { font-size: 20px; margin-top: 4px; line-height: 1.25; }
.name { font-size: 22px; white-space: nowrap; }
.name .line { display: inline-block; width: 2.1in; border-bottom: 2px solid #2b2433; margin-left: 6px; }
.grid { flex: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); column-gap: 14px; row-gap: 10px; }
.cell { position: relative; display: flex; align-items: center; justify-content: center; border: 1.5px dashed #b9b2c4; border-radius: 10px; }
.sum { position: relative; width: 1.75in; }
.sum.bonus { width: 1.9in; }
.row { display: flex; justify-content: flex-end; line-height: 1.02; font-variant-numeric: tabular-nums; }
.big .row { font-size: 72px; }
.bonus .row { font-size: 54px; }
.op { position: absolute; left: 0; }
.rule { border-bottom: 3px solid #2b2433; margin-top: 4px; }
.space { height: .62in; }
.example .sum { margin-top: .08in; }
.example .space { display: block; height: auto; min-height: .62in; }
.wgrid { display: flex; justify-content: flex-end; font-variant-numeric: tabular-nums; color: #6b6b6b; }
.wgrid .c { width: 32px; display: flex; justify-content: center; white-space: nowrap; }
.wgrid.top { font-size: 54px; line-height: 1.02; }
.wgrid.marks { font-size: 30px; line-height: 1; color: #7a7a7a; height: .42in; align-items: flex-end; }
.wgrid.ans { font-size: 40px; line-height: 1; }
.wrow { display: flex; justify-content: flex-end; align-items: flex-end; color: #6b6b6b; margin-top: .14in; }
.example .rule { border-bottom-color: #6b6b6b; }
.example .row .n, .example .op { color: #6b6b6b; }
.struck { text-decoration: line-through; text-decoration-thickness: 2px; }
.foot { display: flex; justify-content: space-between; font-size: 16px; border-top: 1px solid #2b2433; padding-top: 5px; margin-top: 12px; }`;

  // A whole sheet as one document: the front page, then the back page.
  function sheetDocument(sheet) {
    const front = pageHtml(sheet, sheet.front, true, 1);
    const back = pageHtml(sheet, sheet.back, false, 2);
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(sheet.code)}</title>` +
      `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">` +
      `<style>${CSS}</style></head><body>${front}${back}</body></html>`;
  }

  // A set of sheets as one document: every front and back, in order, for one print (ten sheets, twenty sides).
  function setDocument(sheets) {
    const pages = sheets.map(sh => pageHtml(sh, sh.front, true, 1) + pageHtml(sh, sh.back, false, 2)).join("");
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(sheets[0].kind === "add" ? "Addition set" : "Subtraction set")}</title>` +
      `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">` +
      `<style>${CSS}</style></head><body>${pages}</body></html>`;
  }

  const api = { rng, makeGen, buildSheet, checkSheet, pageHtml, sheetDocument, setDocument, CSS };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LKYoung = api;
})(typeof window !== "undefined" ? window : globalThis);

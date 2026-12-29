#!/usr/bin/env node
/* Learning Kangaroo: bake the younger-track sheets (addition LK-ADD1 to LK-ADD10, subtraction LK-SUB1 to LK-SUB10)
   into two-sided letter PDFs in younger-sheets/. Every sheet must pass tools/check_younger.js and fit its boxes.
   Usage: node tools/make_younger.js  (run node tools/check_younger.js first; this script checks again) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const younger = require('../js/younger-sheets.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'younger-sheets');

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  let made = 0;
  const list = [];
  try {
    for (const kind of ['add', 'sub']) {
      for (let n = 1; n <= 10; n++) {
        const sheet = younger.buildSheet(kind, n);
        const problems = younger.checkSheet(sheet);
        if (problems.length) throw new Error(`${sheet.code}: ${problems.join('; ')}`);

        const page = await browser.newPage();
        await page.setContent(younger.sheetDocument(sheet), { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Fit: no sum may spill out of its box, and no page may overflow.
        const fit = await page.evaluate(() => {
          const bad = [];
          document.querySelectorAll('.page').forEach((pg, i) => {
            if (pg.scrollHeight > pg.clientHeight + 1) bad.push(`page ${i + 1} overflows`);
            pg.querySelectorAll('.cell').forEach((c, j) => {
              const s = c.querySelector('.sum');
              if (s.scrollWidth > c.clientWidth || s.scrollHeight > c.clientHeight) bad.push(`page ${i + 1} cell ${j + 1} spills`);
            });
          });
          return bad;
        });
        if (fit.length) throw new Error(`${sheet.code}: ${fit.join('; ')}`);

        const file = path.join(OUT, `${sheet.code}.pdf`);
        await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
        await page.close();

        const pdf = fs.readFileSync(file);
        const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
        if (pages !== 2) throw new Error(`${sheet.code}: PDF has ${pages} pages, not 2`);
        made++;
        list.push({ code: sheet.code, kind, n, title: kind === 'add' ? 'Addition' : 'Subtraction', pdf: `younger-sheets/${sheet.code}.pdf` });
        console.log(`wrote ${path.relative(ROOT, file)} (2 sides)`);
      }
    }
  } finally {
    await browser.close();
  }
  // The two sets, each ten sheets as one print (twenty sides): addition and subtraction.
  const sets = {};
  const setBrowser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (const kind of ['add', 'sub']) {
      const built = [];
      for (let n = 1; n <= 10; n++) built.push(younger.buildSheet(kind, n));
      const page = await setBrowser.newPage();
      await page.setContent(younger.setDocument(built), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const name = kind === 'add' ? 'LK-ADD-set.pdf' : 'LK-SUB-set.pdf';
      const file = path.join(OUT, name);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      await page.close();
      const pages = (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
      if (pages !== 20) throw new Error(`${name}: ${pages} pages, not 20`);
      sets[kind] = `younger-sheets/${name}`;
      console.log(`wrote ${path.relative(ROOT, file)} (20 sides)`);
    }
  } finally {
    await setBrowser.close();
  }
  // The grown-up key: every sum with its answer, from the same generator as the sheets.
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
  const keyRows = [];
  for (const kind of ['add', 'sub']) {
    for (let n = 1; n <= 10; n++) {
      const sh = younger.buildSheet(kind, n);
      const sum = q => `${q.a} ${q.op} ${q.b} = ${q.ans}`;
      keyRows.push(`<section class="sheet"><h2>Learning Kangaroo #${esc(sh.code)} · ${kind === 'add' ? 'Addition' : 'Subtraction'} ${n}</h2>` +
        `<p><b>Front:</b> ${sh.front.map(sum).map(esc).join(' · ')}</p>` +
        `<p><b>Bonus:</b> ${sh.back.map(sum).map(esc).join(' · ')}</p></section>`);
    }
  }
  const keyPage = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Answers · younger sheets</title><link rel="stylesheet" href="../css/look.css"></head><body><main class="wrap"><p><a href="../child.html?track=younger">Back to Joey</a></p><h1>Answers: younger sheets</h1><p class="muted">For the grown-up. Every sum with its answer. Each sheet's bonus top row is worked on the sheet itself.</p>${keyRows.join('')}</main></body></html>\n`;
  fs.writeFileSync(path.join(ROOT, 'past', 'younger-answers.html'), keyPage);
  fs.writeFileSync(path.join(ROOT, 'data', 'younger-sheets.js'), '// Written by tools/make_younger.js from js/younger-sheets.js. Do not edit by hand.\nwindow.LK_YOUNGER_SHEETS = ' + JSON.stringify(list, null, 1) + ';\nwindow.LK_YOUNGER_SETS = ' + JSON.stringify(sets, null, 1) + ';\n');
  console.log(`\n${made} sheets written to ${path.relative(ROOT, OUT)}/`);
}

main().catch(e => { console.error('❌', e.message); process.exit(1); });

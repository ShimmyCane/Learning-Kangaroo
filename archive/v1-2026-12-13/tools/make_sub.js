#!/usr/bin/env node
/* Learning Kangaroo: bake the ten subtraction-sheet worksheets into printable PDFs in drills/.
   Front: 24 two-digit subtractions. Back: 12 three-digit subtractions with two-digit differences.
   No answer key on the pages apart from the answer lines.
   Usage: node tools/make_sub.js  (writes subtraction-sheet-01.pdf … subtraction-sheet-10.pdf) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'drills');

function docFor(sheet) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Subtraction worksheet ${sheet.n}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${drills.CSS}</style></head><body>${sheet.front}${sheet.back}</body></html>`;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (let n = 1; n <= 10; n++) {
      const sheet = drills.buildSubSheet(n);
      if (sheet.checks.length) throw new Error(`subtraction-sheet ${n}: ${sheet.checks.length} check failures (${sheet.checks.slice(0, 3).join('; ')})`);
      const page = await browser.newPage();
      await page.setContent(docFor(sheet), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, `subtraction-sheet-${String(n).padStart(2, '0')}.pdf`);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      await page.close();
      console.log(`subtraction-sheet sheet ${n}: 2 pages -> ${path.relative(ROOT, file)}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });

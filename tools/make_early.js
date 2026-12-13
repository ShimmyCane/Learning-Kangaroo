#!/usr/bin/env node
/* Learning Kangaroo: the early-stage test sheets (eight easy sums per side, room to work).
   Built to test the density proposal in research/worksheet-design.md. Writes drills/test-early-addition-NN.pdf.
   Usage: node tools/make_early.js */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'drills');
async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (const n of [1, 2]) {
      const s = drills.buildEarlySheet(n);
      if (s.checks.length) throw new Error('early ' + n + ': ' + s.checks.join('; '));
      const page = await browser.newPage();
      await page.setContent(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Early test ${n}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${drills.CSS}${drills.EARLY_CSS}</style></head><body>${s.front}${s.back}</body></html>`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, `test-early-addition-${String(n).padStart(2, '0')}.pdf`);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      await page.close();
      console.log(`early test ${n}: 2 pages -> ${path.relative(ROOT, file)}`);
    }
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e.message || e); process.exit(1); });

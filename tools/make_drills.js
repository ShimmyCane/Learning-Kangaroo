#!/usr/bin/env node
/* Learning Kangaroo: bake the subtraction drill sets into printable PDFs in drills/.
   Usage: node tools/make_drills.js            (writes the three baked sets)
          node tools/make_drills.js 20261230 D (writes one more set, letter D)
   Needs Playwright with Chromium (the same setup as the other tools). */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'archive', 'printed-2026-12-14');
const SETS = [
  { letter: 'A', seed: 20261206 },
  { letter: 'B', seed: 20261209 },
  { letter: 'C', seed: 20261212 },
];

function docFor(set) {
  const pages = set.lessons.flatMap(l => [l.front, l.back]).join('\n');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Subtraction drill set ${set.letter}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${drills.CSS}</style></head><body>${pages}</body></html>`;
}

async function main() {
  const args = process.argv.slice(2);
  const list = args.length >= 2 ? [{ seed: Number(args[0]), letter: args[1] }] : SETS;
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (const item of list) {
      const set = drills.buildSet(item.seed, item.letter);
      if (set.checks.length) throw new Error(`set ${item.letter}: ${set.checks.length} check failures`);
      const page = await browser.newPage();
      await page.setContent(docFor({ ...set, letter: item.letter }), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, `subtraction-set-${item.letter}.pdf`);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      await page.close();
      console.log(`set ${item.letter}: seed ${item.seed}, ${set.lessons.length * 2} pages, ${set.problems} problems -> ${path.relative(ROOT, file)}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });

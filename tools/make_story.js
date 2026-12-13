#!/usr/bin/env node
/* Learning Kangaroo: bake the two story packages into printable PDFs in drills/.
   Each package is ten two-sided sheets, one story beat per sheet. The title card is shown on drills.html
   for viewing only and is not printed.
   The sheets are the multi-step sheets 1–10; the beats come from data/blurbs.js.
   Usage: node tools/make_story.js  (writes story-arc1.pdf and story-arc2.pdf, 20 pages each) */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');
const bank = require('../data/blurbs.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'drills');

function docFor(arc) {
  const pages = [];
  for (let n = 1; n <= 10; n++) {
    const sheet = drills.buildMultiSheet(n, { arc: arc.id });
    if (sheet.checks.length) throw new Error(`${arc.id} sheet ${n}: ${sheet.checks.length} check failures`);
    pages.push(sheet.front, sheet.back);
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${arc.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${drills.CSS}</style></head><body>${pages.join('')}</body></html>`;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (let k = 0; k < bank.arcs.length; k++) {
      const arc = bank.arcs[k];
      const page = await browser.newPage();
      await page.setContent(docFor(arc), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, `story-arc${k + 1}.pdf`);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      await page.close();
      console.log(`story arc ${k + 1} (${arc.title}): 10 sheets, 20 pages -> ${path.relative(ROOT, file)}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });

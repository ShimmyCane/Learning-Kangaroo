#!/usr/bin/env node
/* Learning Kangaroo: bake the packages, one PDF per skill bundle, in drills/.
   A package is the ten sheets of one family, two-sided, in order. Also one review package
   (weeks 2 to 9 in order). Usage: node tools/make_packages.js */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');
const plan = require('../schedule/plan.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'archive', 'printed-2026-12-14');

const PACKAGES = {
  'package-addition.pdf': n => { const s = drills.buildAddSheet(n, { framed: true, extras: true }); return [s.front, s.back, s.checks]; },
  'package-subtraction.pdf': n => { const s = drills.buildSubSheet(n, { extras: true }); return [s.front, s.back, s.checks]; },
  'package-multi-step.pdf': n => { const s = drills.buildMultiSheet(n, { extras: true }); return [s.front, s.back, s.checks]; },
};

function review() {
  const pages = [], checks = [];
  for (const w of plan.buildPlan()) {
    if (w.week < plan.cfg.firstReviewWeek) continue;
    const s = drills.buildReviewSheet(w.week, plan.reviewCounts(w));
    pages.push(s.front, s.back);
    checks.push(...s.checks);
  }
  return [pages.join(''), '', checks];
}

async function bake(browser, name, body) {
  const page = await browser.newPage();
  await page.setContent(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${drills.CSS}</style></head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(OUT, name);
  await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  await page.close();
  return file;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  try {
    for (const [name, build] of Object.entries(PACKAGES)) {
      const pages = [], checks = [];
      for (let n = 1; n <= 10; n++) { const [f, b, c] = build(n); pages.push(f, b); checks.push(...c); }
      if (checks.length) throw new Error(`${name}: ${checks.length} check failures`);
      const file = await bake(browser, name, pages.join(''));
      console.log(`${name}: 10 sheets, 20 pages -> ${path.relative(ROOT, file)}`);
    }
    const [body, , checks] = review();
    if (checks.length) throw new Error(`review package: ${checks.length} check failures`);
    const file = await bake(browser, 'package-review.pdf', body);
    console.log(`package-review.pdf: weeks 2 to 9 in order -> ${path.relative(ROOT, file)}`);
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });

#!/usr/bin/env node
/* Learning Kangaroo: one weekly sheet, two-sided, to weekly/week-NN-older.pdf (no answers on the pages).
   Usage: node tools/make_week.js 4 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');

// data/weekly.js lists every sheet in weekly/, so each new one shows on the child's page without a hand edit.
function writeList() {
  const root = path.join(__dirname, '..');
  const older = fs.readdirSync(path.join(root, 'weekly')).map(f => /^week-(\d+)-older\.pdf$/.exec(f)).filter(Boolean)
    .map(m => ({ week: Number(m[1]), pdf: 'weekly/' + m[0] }));
  fs.writeFileSync(path.join(root, 'data', 'weekly.js'), '// Written by tools/make_week.js from the files in weekly/. Do not edit by hand.\nwindow.LK_WEEKLY = ' + JSON.stringify({ older }, null, 1) + ';\n');
}

async function main() {
  const week = Number(process.argv[2]);
  if (!week) throw new Error('give a week number, for example: node tools/make_week.js 4');
  const sheet = drills.buildWeekSheet(week);
  if (sheet.checks.length) throw new Error(sheet.checks.join('; '));
  const out = path.join(__dirname, '..', 'weekly', `week-${String(week).padStart(2, '0')}-older.pdf`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const doc = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Week ${week}</title>
<link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>body{margin:0}*{box-sizing:border-box}${drills.CSS}</style></head><body>${sheet.front}${sheet.back}</body></html>`;
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'], proxy });
  try {
    const page = await browser.newPage();
    await page.setContent(doc, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.evaluate(() => [...document.fonts].some(f => f.family.includes('Playpen') && f.status === 'loaded')))) console.warn('warning: Playpen Sans did not load');
    await page.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
  writeList();
  console.log(path.relative(process.cwd(), out));
}
main().catch(e => { console.error(e.message || e); process.exit(1); });

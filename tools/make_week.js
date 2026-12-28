#!/usr/bin/env node
/* Learning Kangaroo: one weekly sheet, two-sided, to weekly/week-NN-older.pdf (no answers on the pages).
   Usage: node tools/make_week.js 4            add --key <file.txt> for the grown-up's answers */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const drills = require('../js/drills.js');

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
  const k = process.argv.indexOf('--key');
  if (k > 0) {
    const line = (q, i) => `${i + 1}. ${q.nums.join(` ${q.op} `)} = ${q.answer}`;
    fs.writeFileSync(process.argv[k + 1], `Week ${week} answers (grown-ups)\n\n` + Object.entries(sheet.items).map(([name, list]) => `${name}\n${list.map(line).join('\n')}`).join('\n\n') + '\n');
  }
  console.log(path.relative(process.cwd(), out));
}
main().catch(e => { console.error(e.message || e); process.exit(1); });

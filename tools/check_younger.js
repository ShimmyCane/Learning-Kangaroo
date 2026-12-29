#!/usr/bin/env node
/* Learning Kangaroo: check the younger-track sheets (addition and subtraction, numbers 1 to 10).
   Each sheet: nine sums on each side, no repeats, every calc right, every range and method right,
   two sides, and no problem numbers printed. Usage: node tools/check_younger.js */
const path = require('path');
const younger = require(path.join(__dirname, '..', 'js', 'younger-sheets.js'));

let failures = 0;
const codes = new Set();
for (const kind of ['add', 'sub']) {
  for (let n = 1; n <= 10; n++) {
    const sheet = younger.buildSheet(kind, n);
    const problems = younger.checkSheet(sheet);
    const doc = younger.sheetDocument(sheet);
    const pages = (doc.match(/<article class="page">/g) || []).length;
    const numbered = /class="qn"/.test(doc);
    if (codes.has(sheet.code)) problems.push('code reused');
    codes.add(sheet.code);
    if (pages !== 2) problems.push(`has ${pages} pages, not 2`);
    if (numbered) problems.push('problem numbers are printed');
    if (problems.length) {
      failures++;
      console.log(`❌ ${sheet.code}: ${problems.join('; ')}`);
    } else {
      console.log(`✅ ${sheet.code}: 9 + 9 sums, calcs, ranges and method pass`);
    }
  }
}
if (failures) {
  console.log(`\n${failures} sheet(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${codes.size} sheets pass.`);

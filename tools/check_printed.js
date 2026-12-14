// Checks every approved printed worksheet (archive/printed-2026-12-14/*.pdf) against its approved copy.
// tools/printed.json holds, for each approved file, its sha256 and any expected count of challenge items.
// A file that has changed since it was approved fails, so a rebuild can never quietly drop questions.
// Run: node tools/check_printed.js           (exit 1 on any change or missing item)
//      node tools/check_printed.js --approve (record the current files as approved; only after a person has checked them)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'archive', 'printed-2026-12-14');
const store = path.join(__dirname, 'printed.json');
const approve = process.argv.includes('--approve');
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const challengeCount = f => {
  try { return Number(execFileSync('pdftotext', [f, '-'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('Challenge').length - 1); }
  catch (e) { return null; }
};

const files = fs.readdirSync(dir).filter(f => f.endsWith('.pdf')).sort();
const current = {};
for (const f of files) {
  const rel = 'archive/printed-2026-12-14/' + f;
  const isSet = /^subtraction-set-[ABC]\.pdf$/.test(f);
  current[rel] = { sha256: sha(path.join(dir, f)), challenge: isSet ? challengeCount(path.join(dir, f)) : undefined };
}

if (approve) {
  fs.writeFileSync(store, JSON.stringify(current, null, 2) + '\n');
  console.log(`approved ${files.length} printed files -> tools/printed.json`);
  process.exit(0);
}

if (!fs.existsSync(store)) { console.log('❌ printed: no approved list (tools/printed.json). Check the files, then run with --approve.'); process.exit(1); }
const approved = JSON.parse(fs.readFileSync(store, 'utf8'));
const problems = [];
for (const [rel, want] of Object.entries(approved)) {
  if (!current[rel]) { problems.push(`${rel} is missing`); continue; }
  if (current[rel].sha256 !== want.sha256) problems.push(`${rel} changed since it was approved`);
  if (want.challenge !== undefined && current[rel].challenge !== want.challenge) problems.push(`${rel} has ${current[rel].challenge} challenge items, approved with ${want.challenge}`);
}
for (const rel of Object.keys(current)) if (!approved[rel]) problems.push(`${rel} is new and not approved yet`);
if (problems.length) { console.log(`❌ printed: ${problems.length} problem(s)`); problems.forEach(p => console.log('  ' + p)); process.exit(1); }
console.log(`✅ printed: ${Object.keys(approved).length} approved files match`);

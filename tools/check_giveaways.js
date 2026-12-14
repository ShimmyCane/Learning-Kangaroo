// Warns when a numeric answer appears in its own question text (a give-away, or a trap the child can pick).
// It does not fail the build: a person reads each warning and decides. Run: node tools/check_giveaways.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console }; ctx.window = ctx;
for (const f of ['data/questions.js', 'data/questions-english.js', 'data/questions-chinese.js', 'data/questions-english-2.js', 'data/questions-chinese-2.js', 'data/questions-japanese.js'])
  vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const warnings = [];
for (const s of ctx.LKG_SHEETS || []) {
  if (s.retired) continue;
  for (const q of s.questions) {
    const a = String(q.calc(q));
    if (!/^-?\d+(\.\d+)?$/.test(a)) continue; // words, names and Chinese characters are checked by reading
    const re = new RegExp('(^|[^0-9.])' + a.replace('.', '\\.') + '([^0-9]|$)');
    if (re.test(q.text)) warnings.push(`${q.id}: answer ${a} appears in the question text`);
  }
}
if (warnings.length) { console.log(`⚠️ ${warnings.length} to read (a person decides each):`); warnings.forEach(w => console.log('  ' + w)); }
else console.log('✅ no numeric answer appears in its own question text');

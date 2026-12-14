// Checks the templates against the sheet builders, sheet by sheet.
// 1. Every rule in data/templates.js parses, and each id is unique.
// 2. No template uses a rule listed under "cannot" for that sheet.
// 3. The builders (js/drills.js) build every sheet of the multi-step, subtraction, addition and make-tens kinds with no
//    build checks. The builders read their hidden rules from the data, so a rule that cannot be met shows up here.
// Run: node tools/check_templates.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data', 'templates.js'), 'utf8'), ctx);
const T = ctx.window.LK_TEMPLATES;
const drills = require(path.join(root, 'js', 'drills.js'));
const problems = [];

const ids = new Set();
for (const r of T.rules) {
  if (ids.has(r.id)) problems.push(`duplicate rule id ${r.id}`);
  ids.add(r.id);
  try { new Function('v', 'return (' + r.test + ');'); } catch (e) { problems.push(`rule ${r.id} does not parse`); }
}
for (const t of T.templates) {
  (t.hidden_rules || []).forEach((rid, i) => {
    if (!ids.has(rid)) problems.push(`${t.id} sheet ${i + 1}: unknown rule ${rid}`);
    for (const c of T.cannot || []) if (c.template === t.id && c.sheet === i + 1 && c.rule === rid) problems.push(`${t.id} sheet ${i + 1}: ${rid} cannot be built (${c.why})`);
  });
}
const build = (name, fn, n) => {
  const out = drills[fn](n, { extras: true });
  if (out.checks && out.checks.length) problems.push(`${name} sheet ${n}: build checks failed: ${out.checks.slice(0, 3).join('; ')}`);
};
for (let n = 1; n <= 10; n++) {
  build('multi-step', 'buildMultiSheet', n);
  build('subtraction', 'buildSubSheet', n);
  build('addition', 'buildAddSheet', n);
  build('make-tens', 'buildTensSheet', n);
}
// Multi-step: one problem in four has brackets (6 of the 24 on each sheet).
for (let n = 1; n <= 10; n++) {
  const sheet = drills.buildMultiSheet(n, { extras: true });
  const probs = ((sheet.front + sheet.back).match(/class="prob">[^<]*=/g) || []);
  const br = probs.filter(x => /[()]/.test(x)).length;
  if (probs.length !== 24 || br !== 6) problems.push(`multi-step sheet ${n}: ${br} of ${probs.length} with brackets (need 6 of 24)`);
}
// Back pages: room for 6 bonus and 1 challenge (25% and 5% of the 24 problems).
{
  for (const [name, sheet] of [['addition', drills.buildAddSheet(4, { framed: true, extras: true })], ['multi-step', drills.buildMultiSheet(4, { extras: true })], ['subtraction', drills.buildSubSheet(4, { extras: true })]]) {
    const b = (sheet.back.match(/slot bonus/g) || []).length, c = (sheet.back.match(/slot challenge/g) || []).length;
    if (b !== 5 || c !== 1) problems.push(`${name} back: ${b} bonus and ${c} challenge slots (need 5 and 1: bonus and challenge a quarter of 24, challenge 5%)`);
  }
}
// Saturday sessions: only for the older track; each is a Saturday, and its set and review files exist.
{
  const plan = require(path.join(root, 'schedule', 'plan.js'));
  if (plan.sessionsFor('younger').length) problems.push('younger track has Saturday sessions; only the older track has sets');
  for (const x of plan.sessionsFor('older')) {
    if (new Date(x.date + 'T12:00:00Z').getUTCDay() !== 6) problems.push(`session ${x.label} is not a Saturday`);
    for (const pr of x.prints) if (!fs.existsSync(path.join(root, pr.pdf))) problems.push(`missing file ${pr.pdf}`);
  }
}
// Subtraction sets B and C (as approved): 9 lessons, 423 problems each, and a challenge block on every lesson's back.
{
  for (const [name, seed] of [['B', 20261209], ['C', 20261212]]) {
    const set = drills.buildSet(seed, name);
    const challengeBlocks = set.lessons.filter(l => l.back.includes('Challenge')).length;
    const challengeItems = set.lessons.filter(l => (l.back.match(/class="cell/g) || []).length === 22).length;
    if (set.lessons.length !== 9) problems.push(`set ${name}: ${set.lessons.length} lessons (need 9)`);
    if (set.problems !== 423) problems.push(`set ${name}: ${set.problems} problems (approved: 423)`);
    if (challengeBlocks !== 9) problems.push(`set ${name}: ${challengeBlocks} challenge blocks (need 9)`);
    const negatives = set.lessons.flatMap(l => (l.back.match(/\d+ − \d+ = \?/g) || []).filter(t => { const [a, , b] = t.split(' '); return Number(a) < Number(b); }));
    if (negatives.length) problems.push(`set ${name}: ${negatives.length} plain subtraction(s) with a negative answer, e.g. ${negatives[0]}`);
    if (challengeItems !== 9) problems.push(`set ${name}: ${challengeItems} lessons with 22 back cells (need 9: 13 review, challenge, bonus)`);
  }
}
// Pattern lessons: on at least half the sheets, with an integer answer for the grown-up.
{
  let on = 0;
  for (let n = 1; n <= 60; n++) {
    const pat = drills.buildPatternBlock(n);
    if (!pat) continue;
    on++;
    if (!Number.isInteger(pat.answer)) problems.push(`pattern on sheet ${n} has no whole-number answer`);
  }
  if (on / 60 < 0.5) problems.push(`patterns on ${on} of 60 sheets (need at least half)`);
}
if (problems.length) { console.log('❌ ' + problems.length + ' problem(s):'); problems.forEach(p => console.log('  ' + p)); process.exit(1); }
console.log(`✅ templates build cleanly: ${T.rules.length} rules, ${T.templates.length} templates, 40 sheets built`);

// Checks that the generators (js/drills.js) use the hidden rules in data/templates.js, sheet by sheet.
// The generators read the rules from the data, so this guards against a rule being typed in again by hand.
// Run: node tools/check_templates.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data', 'templates.js'), 'utf8'), ctx);
const T = ctx.window.LK_TEMPLATES;
const drills = require(path.join(root, 'js', 'drills.js'));
const problems = [];
const byId = {};
for (const r of T.rules) {
  if (byId[r.id]) problems.push(`duplicate rule id ${r.id}`);
  byId[r.id] = r;
  try { r.fn = new Function('v', 'return (' + r.test + ');'); } catch (e) { problems.push(`rule ${r.id} does not parse`); }
}
// each rule's test must match the code's rule for the same sheet, over every answer 0–99
const same = (a, b) => { for (let v = 0; v <= 99; v++) if (!!a(v) !== !!b(v)) return false; return true; };
const expectTemplate = (id, list) => {
  const t = T.templates.find(x => x.id === id);
  if (!t) return problems.push(`template ${id} missing`);
  if (!t.hidden_rules) return;
  t.hidden_rules.forEach((rid, i) => {
    const r = byId[rid];
    if (!r) return problems.push(`${id} sheet ${i + 1}: unknown rule ${rid}`);
    if (!same(r.fn, list[i % list.length])) problems.push(`${id} sheet ${i + 1}: ${rid} does not match js/drills.js`);
  });
  if (t.hidden_rules.length !== list.length) problems.push(`${id}: ${t.hidden_rules.length} rules, code has ${list.length}`);
};
expectTemplate('multi-step', drills.MULTI_RULES);
expectTemplate('subtraction', drills.SUB_RULES);
if (!T.templates.find(x => x.id === 'addition')) problems.push('template addition missing');
if (problems.length) { console.log('❌ ' + problems.length + ' problem(s):'); problems.forEach(p => console.log('  ' + p)); process.exit(1); }
console.log(`✅ templates agree with js/drills.js: ${T.rules.length} rules, ${T.templates.length} templates`);

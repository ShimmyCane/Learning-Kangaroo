// Every page's inline script must parse. Catches a stray character that would stop a page from working,
// which the wiring check does not see. Run: node tools/check_syntax.js (exit 1 on a broken script).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const files = require('child_process').execSync('git ls-files "*.html" "*.js"', { cwd: root }).toString().trim().split('\n')
  .filter(f => !f.startsWith('archive/') && !f.startsWith('.claude/'));
const problems = [];
for (const f of files) {
  const text = fs.readFileSync(path.join(root, f), 'utf8');
  const blocks = f.endsWith('.html')
    ? [...text.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)].filter(m => !/\btype=["'](?!text\/javascript|module)/.test(m[1])).map(m => m[2])
    : [text];
  blocks.forEach((code, i) => {
    try { new Function(code.replace(/^#![^\n]*/, '')); }
    catch (e) { problems.push(`${f} (script ${i + 1}): ${e.message}`); }
  });
}
if (problems.length) { console.log(`❌ syntax: ${problems.length} broken script(s)`); problems.forEach(p => console.log('  ' + p)); process.exit(1); }
console.log(`✅ syntax: ${files.length} files parse`);

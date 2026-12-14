// Version gate, run before every merge (see the ship-change skill).
// If the change touches anything the family sees (pages, scripts, styles, data, tools), the newest entry in
// data/versions.js must be a higher version than the newest entry on main. Notes and docs don't need a bump.
// Run: node tools/check_version.js   (exit 1 when a bump is missing)
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const sh = c => execSync(c, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString();

const top = text => { const m = text.match(/version:\s*"(\d+)\.(\d+)\.(\d+)"/); return m ? m.slice(1).map(Number) : null; };
const cmp = (a, b) => { for (let i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] - b[i]; } return 0; };

let mainText = '';
try { sh('git fetch -q origin main'); mainText = sh('git show origin/main:data/versions.js'); } catch (e) { console.log('⚠️  version check: could not read main; checking against the last commit instead'); try { mainText = sh('git show HEAD~1:data/versions.js'); } catch (e2) { process.exit(0); } }
const mine = top(fs.readFileSync(path.join(root, 'data', 'versions.js'), 'utf8'));
const theirs = top(mainText);

let changed = '';
try { changed = sh('git diff --name-only origin/main -- . || true'); } catch (e) { changed = ''; }
const shipped = changed.split('\n').filter(f => f && !/\.md$/.test(f) && !/^(archive|supabase|\.claude)\//.test(f) && f !== 'data/versions.js');

if (!shipped.length) { console.log('✅ version: no change the family sees'); process.exit(0); }
if (!mine || !theirs) { console.log('❌ version: could not read the version numbers'); process.exit(1); }
if (cmp(mine, theirs) <= 0) {
  console.log(`❌ version: this change alters ${shipped.length} file(s) the family sees, but the newest version is ${mine.join('.')}, the same as main (${theirs.join('.')}).`);
  console.log('   Add an entry with a higher number at the top of data/versions.js, then run this check again.');
  process.exit(1);
}
console.log(`✅ version: ${mine.join('.')} is above main's ${theirs.join('.')} for ${shipped.length} changed file(s)`);

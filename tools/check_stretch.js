// Every Stretch level can be done, does not start done, and says whether a second, different answer exists.
const S = require('../lessons/stretch-logic.js');
const dots = [];
for (let x = 0; x < S.SIZE; x++) for (let y = 0; y < S.SIZE; y++) dots.push([x, y]);
// Counting every answer is only quick on the small grid.
const countable = l => !l.size && l.start.length <= 4;
let bad = 0;
S.LEVELS.forEach((l, i) => {
  const problems = [];
  if (!S.solved(i, l.answer)) problems.push('the stored answer does not solve it');
  if (!S.proper(l.start)) problems.push('start is not a proper shape');
  if (S.solved(i, l.start)) problems.push('already solved at the start');
  if ([...l.start, ...l.answer].some(p => p.some(v => v < 0 || v >= (l.size || S.SIZE)))) problems.push('off the board');
  const found = new Set();
  if (l.start.length !== l.answer.length) problems.push('start and answer have different corners');
  if (countable(l)) (function fill(p) {
    if (p.length === l.start.length) { if (S.solved(i, p)) found.add(S.fingerprint(p)); return; }
    dots.forEach(d => { if (!p.some(q => q[0] === d[0] && q[1] === d[1])) fill([...p, d]); });
  })([]);
  if (problems.length) bad++;
  console.log(`${problems.length ? 'FAIL' : 'ok'} level ${i + 1}: ${l.say} ${countable(l) ? `(${found.size} different answers)` : ''} ${problems.join('; ')}`);
});
process.exit(bad ? 1 : 0);

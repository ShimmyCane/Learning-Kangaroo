#!/usr/bin/env node
/* Learning Kangaroo: check every worksheet before printing.
   - every worksheet has 4 questions (2 a page, front and back), ids unique, 3–5 points
   - every question has a skill id listed in data/skills.json
   - every question has 5 different choices and an answer letter A–E
   - the worked-out answer (calc) matches the chosen letter, and matches exactly one choice
   - the question text fits in 3 lines; the picture kind exists; both pages draw
   - data/question-format.json parses and templates/format.html shows the same text
   - pages match tools/fingerprints.json (--update only when a change to a printed sheet is intended)
   Usage: node tools/check_sheets.js [--update] */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const dir = path.join(__dirname, "..");
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ["js/kangaroo.js", "data/questions.js", "data/questions-english.js", "data/questions-chinese.js", "data/questions-english-2.js", "data/questions-chinese-2.js", "data/questions-japanese.js", "data/hints.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const { LKG, LKG_SHEETS } = ctx;
const FP = path.join(__dirname, "fingerprints.json");
const fps = fs.existsSync(FP) ? JSON.parse(fs.readFileSync(FP, "utf8")) : {};
const update = process.argv.includes("--update");
const key = c => (c && typeof c === "object") ? String(c.shape || c.dots || c.see) : String(c);
const SKILLS = JSON.parse(fs.readFileSync(path.join(dir, "data/skills.json"), "utf8")).skills;
const problems = [], ids = new Set(), out = {}, letters = {}, noHints = [];
for (const s of LKG_SHEETS) {
  const say = m => problems.push("LK-" + s.code + ": " + m);
  const live = s.questions.filter(q => !q.retired);
  if (live.length !== 4) say("needs 4 questions (has " + live.length + ")");
  for (const q of live) {
    const sq = m => say(q.id + " " + m);
    if (ids.has(q.id)) sq("duplicate id"); ids.add(q.id);
    if (![3, 4, 5].includes(q.points)) sq("points must be 3, 4 or 5");
    if (!Object.prototype.hasOwnProperty.call(SKILLS, q.skill)) sq(q.skill ? "unknown skill " + q.skill + " (see data/skills.json)" : "no skill (see data/skills.json)");
    if (!Array.isArray(q.choices) || q.choices.length !== 5) { sq("needs 5 choices"); continue; }
    if (new Set(q.choices.map(key)).size !== 5) sq("two choices are the same");
    const i = "ABCDE".indexOf(q.answer);
    if (i < 0) { sq("answer must be A–E"); continue; }
    letters[q.answer] = (letters[q.answer] || 0) + 1;
    if (typeof q.calc !== "function") sq("no calc (worked-out answer)");
    else {
      const v = String(q.calc(q));
      if (key(q.choices[i]) !== v) sq(`answer ${q.answer} is "${key(q.choices[i])}" but the worked-out answer is "${v}"`);
      if (q.choices.filter(c => key(c) === v).length !== 1) sq("the worked-out answer is not exactly one of the choices");
    }
    if (!q.why) sq("no explanation for the answer key");
    if (q.text.length > (q.art ? 46 * 3 : 46 * 7)) sq("question text is too long (3 lines beside a picture, 7 without)");
    if (q.art && !LKG.ART[q.art.kind]) sq("unknown picture " + q.art.kind);
    // hints are a warning, not a failure: a question without them is flagged for the hint writer
    const hints = (ctx.LKG_HINTS || {})[q.id] || [];
    if (!s.retired && hints.length < 2) noHints.push(q.id + (hints.length ? " (one hint)" : ""));
  }
  try {
    LKG.pages(s).forEach((svg, n) => {
      if (!svg.includes(LKG.NAME + " #LK-" + s.code)) say("page " + (n + 1) + " has no code at the top");
      if (/NaN|undefined/.test(svg)) say("page " + (n + 1) + " has NaN or undefined in the drawing");
      if (/>[A-E] ?[✓✔]|answer:/i.test(svg)) say("page " + (n + 1) + " shows an answer");
      const fp = crypto.createHash("sha1").update(svg).digest("hex").slice(0, 12), k = "LK-" + s.code + "/" + (n + 1);
      out[k] = fp;
      if (fps[k] && fps[k] !== fp && !update) say("page " + (n + 1) + " changed since it was printed (run with --update if that is intended)");
    });
  } catch (e) { say("does not draw: " + e.message); }
}
// the question format: data/question-format.json must parse, and the settings page must show the same text
try {
  const fj = fs.readFileSync(path.join(dir, "data/question-format.json"), "utf8");
  JSON.parse(fj);
  const page = fs.readFileSync(path.join(dir, "templates", "format.html"), "utf8");
  const m = page.match(/<script type="application\/json" id="fmtJson">([\s\S]*?)<\/script>/);
  if (!m || m[1].trim() !== fj.trim()) problems.push("templates/format.html does not show the same JSON as data/question-format.json");
} catch (e) { problems.push("question format: " + e.message); }
if (!problems.length && (update || !fs.existsSync(FP))) { fs.writeFileSync(FP, JSON.stringify(Object.assign(fps, out), null, 1) + "\n"); console.log("fingerprints written"); }
if (noHints.length) console.log("⚠️  " + noHints.length + " question(s) without two hints in data/hints.js: " + noHints.join(", ") + "\n   Add them (see process.md, step 2b).");
if (problems.length) { console.log("❌ " + problems.length + " problem(s):\n" + problems.join("\n")); process.exit(1); }
console.log(`✅ ${LKG_SHEETS.length} worksheets, ${ids.size} questions pass. Answer letters: ${"ABCDE".split("").map(l => l + " " + (letters[l] || 0)).join(" · ")}`);

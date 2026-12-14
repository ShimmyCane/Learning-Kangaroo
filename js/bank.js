/* The worksheets: lookups, the levels, the review reasons and the two tracks' children.
   Levels: k = Level A (Joey), g2 = Level B (Roo). The home page, bulk print and answers show the current
   sheets (not retired) by default. Retired sheets are the archive: kept in the file, reached from ⚙️ Settings
   with ?level=archive, still printable and markable, never on the home page. */
(function (root) {
  "use strict";
  const LEVELS = { tk: "Starter (level 0)", k: "Level A", g2: "Level B", g3: "Level C", g4: "Level D", g5: "Level E", g6: "Level F" };
  const CURRENT = ["k", "g2", "g3", "g4", "g5", "g6"];
  const VIEWS = { current: CURRENT, all: Object.keys(LEVELS) };
  const every = () => root.LKG_SHEETS || [];
  // sheets(view): "current" (default), "archive" (retired sheets), "all", or one level such as "k"
  const sheets = (view = "current") => {
    if (view === "archive") return every().filter(s => s.retired);
    const ok = VIEWS[view] || (LEVELS[view] ? [view] : CURRENT);
    return every().filter(s => !s.retired && ok.includes(s.level));
  };
  const viewOf = param => (param === "archive" || VIEWS[param] || LEVELS[param]) ? param : "current";
  const find = code => every().find(s => s.code === String(code || "").toUpperCase().replace(/^LK-/, "")) || null;
  const REASONS = [["good", "👍 Good"], ["wrong", "❌ An answer is wrong"], ["hard", "😣 Too hard"], ["easy", "😴 Too easy"], ["unclear", "🤔 Hard to understand"], ["ugly", "🎨 Picture is unclear"], ["other", "📝 Something else"]];
  // who a worksheet counts for: Joey tracks are the younger child, all the others the older
  const WHO = { J: "younger", R: "older", W: "older", F: "older", B: "older", EJ: "younger", ER: "older", CJ: "younger", CR: "older", EW: "older", EF: "older", EB: "older", EU: "older", CW: "older", CF: "older", CB: "older", CU: "older", JJ: "younger", JR: "older", JW: "older", JF: "older", JB: "older", JU: "older" };
  const trackOf = s => root.LKG.trackOf(s);
  const trackName = s => root.LKG.TRACKS[trackOf(s)].name;
  const whoOf = s => WHO[trackOf(s)];
  const subjectOf = s => root.LKG.TRACKS[trackOf(s)].subject;
  // the subjects in the order they are shown, each with its worksheets (empty subjects left out)
  const bySubject = list => Object.keys(root.LKG.SUBJECTS).map(k => ({ key: k, info: root.LKG.SUBJECTS[k], sheets: list.filter(s => subjectOf(s) === k) })).filter(g => g.sheets.length);
  root.BANK = { sheets, find, viewOf, LEVELS, REASONS, WHO, trackOf, trackName, whoOf, subjectOf, bySubject };
})(window);

# Learning Kangaroo — brief (for Claude)

See also convo/convo v0.2.md (latest state).

**What it is:** Math Kangaroo-style worksheets (our own questions), two tracks (Joey younger, Roo older) in three subjects (Math, English, Chinese; the home page has a folder per subject), one sheet = two pages = four questions. Folder `learning-kangaroo/` inside the Felix-Maze repo, self-contained.

**State (2026-11-09, round 1):**
- 6 worksheets / 24 questions in `data/questions.js`; `tools/check_sheets.js` passes; answer letters A3 B5 C6 D6 E4.
- Pages: home, sheet, pack, answers (key + results). Smoke-tested offline at 390 and 1024 px.
- **Database applied** to Family (checked 2026-11-28; the earlier "not applied" note was stale). SQL and the rolled-back test are in `supabase/`; the migration isn't in `list_migrations`, so it is recorded here only.

**Decisions:**
- No answers on the kids' pages; `answers.html` holds the key.
- `calc` on every question; the checker compares it with the letter.
- Kip, Bo and Pip are our own kangaroos (the first drawing looked like a bird; redrawn with long ears, big foot, thick tail).

**Open questions:** `convo/convo v0.1.md`.

**State (2026-12-13, convo v0.2):** math worksheets built by script (addition, multi-step, subtraction, review, story, packages); blurb bank of 280 lines; spaced-review planner and log; planning guide; curriculum by five steps with strands; skill chest. Next: symbols and algebra early, then patterns, shapes, multiplication and division. Open items are in convo/convo v0.2.md.

> Superseded by `ai-brief.md` at the repo root. Kept for history.

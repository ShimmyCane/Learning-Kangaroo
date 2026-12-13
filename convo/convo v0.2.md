# Learning Kangaroo — convo v0.2

**Date:** 2026-12-13 (one long session, from the first subtraction request to the skill chest). Branch `claude/kind-cori-dp39l7`; merged to `main` as #13; pull request #14 open (home page and curriculum).

No child's name is written in the repo. Tracks are referred to by skill and by Kangaroo level only.

## What was asked, in order

1. **Worksheets for addition and subtraction.** Ten sheets of two-digit addition, some with no carrying, some mixed. Back: three- and four-digit sums. No answer key.
2. **A screenshot of the preview,** then the same layout with a title block, a name slot, a blurb at the bottom right, and wider margins for scratch work.
3. **Multi-step addition and subtraction as its own worksheet,** two-digit numbers at most, aimed at the process, not bulk sums.
4. **Flag the purpose:** the purpose is to learn, not to become a human calculator. This is now a standing rule.
5. **Blurbs that are all different,** written by the model and saved to a bank, with the family's own phrases.
6. **A planning layer:** plan the goal of each sheet before building it; build by script; make more from a sheet number.
7. **Spaced review** (3, 7, 14, 30, 60 days) with a weekly review worksheet, a tracker and a progress log, and "bake and prep" for the next four worksheets.
8. **A settings and planning guide,** so the plan can be reread and changed later.
9. **Curriculum by stage,** then by skill strands (arithmetic, patterns, symbols, shapes, reading to equations), with a forecast for each Kangaroo level.
10. **A visual skill chest:** each skill drawn as a picture, with the work logged for it. Symbols and algebra early, so the child can work with AI tools later.
11. **This log and a re-imagining** of the repository and the home page.

## What was built

- **Sheets (all built by script, with internal checks):** addition 1–10 (two-digit front, three- and four-digit back), multi-step 1–10 (hidden rule per sheet, brackets on the back), subtraction 1–10 (two-digit front, three-digit back, hidden rule per sheet), story packages 1–2, review worksheets for weeks 2–9, and four packages (one PDF each) for the sets.
- **Generators:** `js/drills.js` (all sheet builders, the blurb lookup, the review builder, title cards); `tools/make_add.js`, `make_multi.js`, `make_sub.js`, `make_story.js`, `make_review.js`, `make_packages.js`.
- **Bank:** `data/blurbs.js`, 280 unique lines (sayings, story beats, flag sayings, and the family's phrases).
- **Planner:** `schedule/topics.js` (tracker), `progress.js` (log, with optional minutes), `plan.js` (scheduler and status), `plan.md` (generated), `schematic.md`, `curriculum.md`, `forecast.md`, `chest.md`.
- **Pages:** `planning.html` (settings and planning guide), `chest.html` (skill chest), `drills.html` (drills page and sheet maker), and an updated home page.
- **Notes:** `README.md`, `process.md` (plan-first workflow, bake and prep), `04 AI/lessons.md`.

## Decisions

- Sheets are built by script. The model designs the rule once; the script produces the sheets. No problems are written by hand.
- Every sheet has a hidden rule that all its answers follow. The sheet prints only "what do all the answers share?"
- Review items come back at 3, 7, 14, 30 and 60 days (4, 3, 2, 2 and 1 items). A shaky or missed mark adds three items two days later.
- Title cards are for viewing on screen, not printing.
- Subtraction's intensive start is set to 7 December 2026 (the week before this log).
- The curriculum follows the family's path, not grade standards. Kangaroo levels set difficulty, not order.

## Open items

- Learned dates for the other topics are planned weeks, not real dates. Enter them in `schedule/topics.js`.
- Week 2's review is full; one subtraction item is deferred.
- The skill chest's effort lines read the progress log, which is empty.
- Not yet built: patterns, symbols and algebra, shapes and geometry, multiplication, division, four-digit subtraction, trigonometry.
- The sheets' fronts and backs have not been checked on paper by a child yet.

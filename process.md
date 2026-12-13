# Learning Kangaroo — Process

**Write → check → print → mark → evaluate → write more.**

**Working order (from December 2026): prototype first, then script.** Every new lesson, worksheet or tracker starts as a picture.
1. **Prototype.** Build the product visually first, as a page under `prototype/`: the objectives (as ticks), the lesson flow (as steps), a preview of the worksheet, and the tracker. See `prototype/lesson-numbers.html`.
2. **Review the picture.** The person who will use it marks what is right and what is not, in the page itself. Change the prototype until it is right.
3. **Rebuild by script.** Only once the picture is approved, write the generator and the baker, so the sheets can be made again quickly from a number.
4. **Research first, in a survey.** For any subject, collect the curricula from across the web into a survey file under `research/` with the sources linked. Mark the gaps and any disagreement between sources. The survey guides the lesson; it does not replace checking the language with a native speaker.
5. **Worksheets reinforce a lesson.** A sheet is only made once the lesson it reinforces is in a prototype.

**TAREA** is the name for the worksheet and homework side of this repo (Spanish for homework). The creation and tracking of worksheets lives here. The wider idea (the curiosities) lives in its own repo.

**Plan first (drill sheets: addition, multi-step, subtraction).** Before any build, write the goal of the sheet in one line, in the generator next to its seed: what the child should think about, the rule or pattern behind it (if any), the number range and mix. Then build it by script (`js/drills.js` plus a `tools/make_*.js` baker). The model designs the filter and the rule once; the script makes the sheets, so more can be made without spending model time on each one. Make more on the page with the sheet-number maker in `drills.html`. Never write the problems by hand.

1. **Write.** Add a worksheet to `data/questions.js` (English: `data/questions-english.js`, Chinese: `data/questions-chinese.js`) (`J4`, `R4` …): four questions, 3 / 4 / 5 points, five choices, the answer letter, `calc` (the answer worked out from the picture's numbers where possible), `why` (one line for the key). Spread the answer letters; the checker prints the count.
2. **Pictures.** Use a picture kind from `ART` in `js/kangaroo.js`, or add one. Pictures must not give the answer away (e.g. show one jump, not all three).
2b. **Hints.** For every new question, add two hints to `data/hints.js`, keyed by the question id (`"J21-1": [hint 1, hint 2]`). Hint 1 points at the method; hint 2 is more specific. Never give the letter or the final number. `node tools/check_sheets.js` lists any active question without hints; a question that has none is flagged, and the question-building skill (to be written) will add this step.
3. **Check.** `node tools/check_sheets.js` must pass (it lists any active question still without hints). Then look at both pages (`sheet.html?code=…`) and go through `qc.md`.
4. **Print.** `pack.html`: choose worksheets and copies, turn on two-sided in the print box. Portrait flips on the long edge; if your printer flips on the short edge, choose that and the backs are turned for you.
5. **Mark.** `answers.html`: ✅ ❌ ➖ for each question. Joey marks count for the younger child, Roo for the older. (Digital practice: `tools/overlay/README.md`. It has no wrong answers, only hints, and records completion per child.)
6. **Evaluate.** Look at which kinds were wrong or skipped. Flag a worksheet (🚩 on its page) if a question was unclear or a picture misleading. Write the next worksheets around what's just out of reach.

**Blurbs.** Each sheet's bottom-right line comes from the bank in `data/blurbs.js` (200 lines: 180 sayings and two ten-beat story arcs). When a worksheet is planned, the LLM may write its own line and pass it as the `blurb` option; otherwise the builder takes the next line from the bank. Story packages are built with `node tools/make_story.js`.

**Bake and prep (review plan).** When asked to bake and prep, run `node tools/make_review.js`. It preps the next four review worksheets from today, rewrites `schedule/plan.md`, and shows each topic's status. To adapt a worksheet, change its counts in `schedule/topics.js` (or log a result in `schedule/progress.js`), then rebuild with `node tools/make_review.js --from N --count M`. Log every mark in `schedule/progress.js`: `got it`, `shaky` or `missed`. A shaky or missed mark adds a short extra review two days later.

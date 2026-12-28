# Learning Kangaroo — Process

**Write → check → print → mark → evaluate → write more.**

**Working order (from December 2026): prototype first, then script.** Every new lesson, worksheet or tracker starts as a picture.
1. **Prototype.** Build the product visually first, as a page under `archive/prototype-2026-12-14/`: the objectives (as ticks), the lesson flow (as steps), a preview of the worksheet, and the tracker. See `archive/prototype-2026-12-14/lesson-numbers.html`.
2. **Review the picture.** The person who will use it marks what is right and what is not, in the page itself. Change the prototype until it is right.
3. **Rebuild by script.** Only once the picture is approved, write the generator and the baker, so the sheets can be made again quickly from a number.
4. **Research first, in a survey.** For any subject, collect the curricula from across the web into a survey file under `research/` with the sources linked. Mark the gaps and any disagreement between sources. The survey guides the lesson; it does not replace checking the language with a native speaker.
5. **Worksheets reinforce a lesson.** A sheet is only made once the lesson it reinforces is in a prototype.

The worksheet side of this repo is called Learning Kangaroo, with the tagline worksheet maker. The creation and tracking of worksheets lives here. The wider idea (the curiosities) lives in its own repo.

**Plan first (drill sheets: addition, multi-step, subtraction).** Before any build, write the goal of the sheet in one line, in the generator next to its seed: what the child should think about, the rule or pattern behind it (if any), the number range and mix. Then build it by script (`js/drills.js` plus a `tools/make_*.js` baker). The model designs the filter and the rule once; the script makes the sheets, so more can be made without spending model time on each one. Make more on the page with the sheet-number maker in `drills.html`. Never write the problems by hand.

1. **Write.** Add a worksheet to `data/questions.js` (English: `data/questions-english.js`, Chinese: `data/questions-chinese.js`) (`J4`, `R4` …): four questions, 3 / 4 / 5 points, five choices, the answer letter, `calc` (the answer worked out from the picture's numbers where possible), `why` (one line for the key). Spread the answer letters; the checker prints the count.
2. **Pictures.** Use a picture kind from `ART` in `js/kangaroo.js`, or add one. Pictures must not give the answer away (e.g. show one jump, not all three).
2b. **Hints.** For every new question, add two hints to `data/hints.js`, keyed by the question id (`"J21-1": [hint 1, hint 2]`). Hint 1 points at the method; hint 2 is more specific. Never give the letter or the final number. `node tools/check_sheets.js` lists any active question without hints; a question that has none is flagged, and the question-building skill (to be written) will add this step.
3. **Check.** `node tools/check_sheets.js` must pass (it lists any active question still without hints). Then look at both pages (`sheet.html?code=…`) and go through `qc.md`.
4. **Print.** `pack.html`: choose worksheets and copies, turn on two-sided in the print box. Portrait flips on the long edge; if your printer flips on the short edge, choose that and the backs are turned for you.
5. **Mark.** `past/answers.html`: ✅ ❌ ➖ for each question. Joey marks count for the younger child, Roo for the older. (Digital practice: `tools/overlay/README.md`. It has no wrong answers, only hints, and records completion per child.)
6. **Evaluate.** Look at which kinds were wrong or skipped. Flag a worksheet (🚩 on its page) if a question was unclear or a picture misleading. Write the next worksheets around what's just out of reach.

**Blurbs.** Each sheet's bottom-right line comes from the bank in `data/blurbs.js` (200 lines: 180 sayings and two ten-beat story arcs). When a worksheet is planned, the LLM may write its own line and pass it as the `blurb` option; otherwise the builder takes the next line from the bank. Story packages are built with `node tools/make_story.js`.

**Bake and prep (review plan).** When asked to bake and prep, run `node tools/make_review.js`. It preps the next four review worksheets from today, rewrites `schedule/plan.md`, and shows each topic's status. To adapt a worksheet, change its counts in `schedule/topics.js` (or log a result in `schedule/progress.js`), then rebuild with `node tools/make_review.js --from N --count M`. Log every mark in `schedule/progress.js`: `got it`, `shaky` or `missed`. A shaky or missed mark adds a short extra review two days later.

## Two processes, written down

**Building a worksheet (prototype → explore → rules → script).**
1. **Prototype.** Draw the sheet as a page under `archive/prototype-2026-12-14/`, with a sample of the questions, so the layout and the purpose can be seen before any rules exist.
2. **Explore how it works.** Try a few by hand in the page. Find what makes a question easy, hard, or ambiguous. Write those findings down next to the prototype, not in the head.
3. **Set the rules.** Turn the findings into rules the generator can follow: number ranges, the mix, the hidden rule (if any), what a picture may show, and what the answer must be. Every rule is one line in the sheet's seed, with its purpose.
4. **Script it.** Only then write the generator in `js/drills.js` plus a `tools/make_*.js` baker. The script makes every sheet from a number. The model does not write problems by hand.
5. **Check and retire.** Run the checker. A sheet that is replaced is retired (`retired: true`), never deleted, and its id is never reused.

**Tracking homework over time (goals → inputs → spacing → build).**
1. **Set review goals.** For each skill, one line: what the child should be able to do, and what counts as "got it".
2. **Take inputs as things change.** Every mark goes into `schedule/progress.js` as `got it`, `shaky` or `missed`. A changed rule, a new picture or a new skill is also an input, and is logged the same way.
3. **Space them out.** The review intervals are 3, 7, 14, 30 and 60 days (`schedule/topics.js`). A shaky or missed mark brings a short extra review two days later.
4. **Use the scripts to build the next questions.** `tools/make_review.js` prepares the next four weeks from the plan and the log. New questions for a topic come from its generator, using the rules that the log has shown to work.
5. **Look back.** Each month, read the log against the goals, and change the goal, the rule or the interval. Write the change in `lessons-learned.md`.

## Weekly sheets (from December 2026)

One two-sided sheet a week for the older track, set each week and due on Saturday. No answer list.

1. **Tutor writes the instructions**, one block a week: week number and Saturday date, the goal in one line, the front (how many of which sums), the bonus and the challenge.
2. **A Haiku agent builds it.** It adds that week's mix to `buildWeekSheet` in `js/drills.js`, then runs `node tools/make_week.js N`, which writes `weekly/week-NN-older.pdf`. An earlier week must still build the same sheet.
3. **Check it can be opened.** `make_week.js` adds the sheet to `data/weekly.js`, which the child page reads. Open the child page and click the new sheet's link; after merging, open it on the live site.
4. **Tutor looks at both pages** of every sheet: the mix matches the instructions, nothing wraps or crowds, and there is room to work.
5. **Ship** with the `ship-change` skill.

`buildWeekSheet` has only the week 4 mix so far (carrying, two subtractions, four-digit bonus and challenge). Another week number gives the same mix with new sums until its instructions are added.

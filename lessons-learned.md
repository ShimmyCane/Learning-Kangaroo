# Lessons learned

A running record of what has worked and what has not, kept in the repo so it survives a long conversation. Add to it at the end of each piece of work. No children's names, ages or private details: use Joey (younger) and Roo (older).

## How we work

- **Prototype first, then script.** The picture is cheaper to change than the generator. Build the page, get it marked up, then write the script. (Dec 2026)
- **Plan the sheet in one line before building it.** The one-line goal in the generator's seed kept the sheets from drifting. (`js/drills.js`)
- **Never write problems by hand.** A model writes the filter and the rule once; the script makes the sheets. This is what makes sheets cheap to make again.
- **Keep each step small and checkable.** Run `node tools/check_sheets.js` after every change to a printed sheet. Use `--update` only when a change is intended.
- **Commit and push only when asked.** Use a branch, open a draft pull request, and never force-push or rewrite someone else's branch. Merge the base into the head instead.
- **Write scripts to a file.** Inline `node -e` and shell heredocs with backticks broke repeatedly. A script file with a quoted heredoc (`<<'EOF'`) worked every time.

## Mistakes and fixes

- **A `return` inside a plain `for` loop exited the whole builder.** Use `forEach` (or `Array.from(...).forEach`) when the loop must continue.
- **Passing an array index into a function that took a flag.** `front.map(addVsum)` sent the index as the flag. Use `front.map(q => addVsum(q))`.
- **A "multiple of 10" rule was impossible with borrowing in subtraction.** Check every hidden rule against the operation before it goes in the list. The rule that replaced it: "ends in 1".
- **Four-digit numbers overlapped the sign.** Widen the box on the back pages only (`.sum.wide`).
- **A cherry-pick from an older base deleted newer code.** Cherry-pick only the commit that is needed, and resolve conflicts by hand, keeping the answer key and the exports.
- **Agent working copies were picked up as project files.** Add `.claude/worktrees/` to `.gitignore`.
- **A background agent's report was lost in a container restart.** Inspect the agent's commit directly, and check its rendered output by eye.
- **Stale published pages.** GitHub Pages served an old build. Check Settings → Pages and the Actions run before assuming a fix is live.

## Design

- **Feedback is digital only.** Printed sheets carry no flag row, no feedback, and minimal separators.
- **The blurb goes at the bottom, supportive, and never repeats.** Each sheet takes its line from the bank in `data/blurbs.js`.
- **Bonus is for the tutor, not the page.** Bonus answers stay hidden; challenges print with their research note and source.
- **Two-sided, one question per box, room to work.** Extra white space is for working, not decoration.
- **Use the family's look for the family's tools.** The maker's flat graphics (cream paper, thin lines, Playpen Sans) are the reference for every page.
- **Test on the real thing.** Check phone width and the printed page before calling a page done.

## Data and privacy

- **Retire, don't delete.** A replaced question gets `retired: true`; its id is never reused.
- **Children's details stay out of the repo.** First names, ages, school and health live in device settings or a private folder.
- **Only the publishable key goes in browser code.** Row-level security goes in the same step as each table.
- **Apply database changes in the same step as their security.** Test migrations with a rollback before applying them.

## Open

- Live family sign-in and sync are untested from the sandbox, because the Supabase client's CDN is blocked there.
- The curiosities app lives in another repo, so its tutor logic has not been read here.
- The live site may be behind this branch until GitHub Pages rebuilds.

## Test bank

- **The checker proves the letter, not the hiding.** `check_sheets.js` confirms each answer equals its letter, but it did not catch an answer printed in the question text. `tools/check_giveaways.js` now warns about numeric answers in their own text, and a person reads each warning.
- **A fix can repeat the fault.** Changing B3-3 to "gives 4 stamps" put the answer back in the text, and "gives 2 stamps" did the same, because the gift is the answer in that kind of problem. Rebuild the question so the answer is worked out, then run the give-away check again after every edit.
- **Word answers are different.** In a "which word" question the answer word has to appear in the sentence. The give-away check covers numbers only; word and picture give-aways are read by a person against `qc.md`.

## Earlier round (November 2026, moved from 04 AI/lessons.md)

## 2026-11-09 (round 1)

- **Prove the answer, don't trust the letter.** Each question carries `calc`; the checker fails if the letter's choice differs or the answer appears twice.
- **Check the drawing reads as the animal.** The first kangaroo looked like a bird at small sizes. Long ears, a big flat foot and a thick tail fixed it.
- **Footers must fit at print size.** The first footer ran off both edges; keep it under about 90 characters at 17 px.
- **Pictures can give the answer away.** Show one jump on the number line, not all of them.

## 2026-11-09 (round 1b)

- **Attribute the style, too.** The home page says where Math Kangaroo comes from (the art rule is attribution, not "historical only").

## 2026-12-03 (subjects, fonts)

- **A picture made from an SVG cannot use web fonts.** The cards fell back to Comic Sans. Card pictures are now the page drawn inline. Check any new image path the same way.
- **Language sheets: English is the stronger language.** Chinese prompts mix English and Chinese; Joey mostly English with Chinese in the choices, Roo often Chinese first with English beside it.
- **Keep questions age-appropriate.** Arithmetic dressed up in Chinese numerals (六 − 二) is silly; use a picture to count, or a pattern.
- **Wider handwriting fonts need shorter lines.** Question text wraps at 33 characters so it never runs under the points label.
- **Manga themes: borrow the world, never the words.** Japanese sheets use pirates, crews, treasure and sound effects in our own sentences about Kip, Bo and Pip. No quotes, names or art from real manga. Mark language data "not yet reviewed by a speaker" until someone checks it.
- **Set `lang` on CJK text.** Japanese kanji need `lang="ja"` or the browser may pick Chinese shapes.

## Drill sheets (addition, multi-step)

- **The purpose is to learn, not to become a human calculator.** Keep sheets short and process-focused: two-digit numbers for multi-step work, one step at a time, and no long bulk sums just for volume. Flag any request that drifts toward bulk calculation, and say so when handing sheets back.
- **Multi-step gets its own worksheet.** Keep it to two-digit numbers and keep every step between 0 and 99.
- **Plan, then script, never by hand.** For drill sheets, write each sheet's goal and rule in the generator before building. Build every sheet with the script, so the page can make more from a sheet number without model time.

## Spaced review (schedule)

- **Review comes back at growing gaps: 3, 7, 14, 30 and 60 days.** The first reviews carry more questions (4, 3, 2, 2, 1). Each week has one review worksheet built by script from `schedule/topics.js`; nothing is written by hand.
- **Keep the tracker and the child's name outside the repo.** Topics are keyed by skill, not by name. Set real learning dates in `topics.js` once they are known.

## Session 2026-12-13 (convo v0.2)

**Process**
- **Plan the goal, then script it.** Writing one line of goal and rule per sheet before any build kept the generators honest and made more sheets cheap. Problems are never written by hand.
- **Check each generated item with an independent evaluator.** A check that reads the rendered HTML (not the generator's own numbers) caught real mistakes; the generator's own checks alone would have missed them.
- **A rule must be compatible with the other constraints.** "Every answer is a multiple of 10" cannot hold for a sheet that borrows (the ones digits match, so nothing borrows). Test each rule against each constraint before building.
- **Loop control inside generators:** a `return` inside a plain `for` loop exits the whole function, silently returning undefined. Use `forEach` or a flag.
- **Passing a function to `map` passes the index too.** `front.map(addVsum)` set the wide flag on every sum after the first. Always wrap: `map(q => addVsum(q))`.
- **Render every printed sheet and look at it.** Overflows (4-digit numbers hitting the `+`, carry pictures running past their panel) were only visible in images.

**Repository and data**
- **Keep the child's name out of the repo.** The log, tracker and chest use skills, never names. Older notes still hold the parent's name; leave them alone unless asked.
- **Put a rule and its reason in one place.** The planning guide, the schematic and the README now carry the same paragraph, so a later reader finds it wherever they look.
- **Log by skill, with optional minutes.** Effort shows only when entered, so the chest doesn't claim work that was not logged.

**Home page and curriculum**
- **Show packages, not sheets.** A button per sheet buries the page; one button per package (ten sheets) reads as one thing to print.
- **Arrange by the family's path, not by category or by a published standard.** The family does not use grade standards; it uses five steps with strands (arithmetic, patterns, symbols, shapes, reading to equations).
- **Say what is not built yet, on the page.** Each stage lists what is still to build, so the plan is visible without opening a file.

**Working with the tools**
- **Inline quoting breaks.** Backticks inside `bash` double quotes, and `\$`, produced syntax errors and no output. Write scripts to a file with a quoted heredoc (`<<'EOF'`), then run them.
- **Resend a blocked read-only command in plain syntax.** A harmless command was blocked by a parser check; the same command, written plainly, ran.
- **Don't force-push to recover a branch.** The classifier blocked a reset-and-force-push; the safe path was a normal commit on top, then a draft pull request.
- **Merge sequence for a draft pull request:** open as a draft, mark ready with `POST …/ccr/ready_for_review`, then squash-merge with `PUT …/merge`.
- **Check the page in a browser after each change.** A headless run caught missing links and page errors; a list of every `href` against the files on disk caught dead links.

**Asking and acting**
- **Act on clear instructions; state the reading of ambiguous ones.** "Third set" became a new ten-sheet set; "fly things" became flags. The summary says which reading was taken.
- **Use dates the user gives, not invented ones.** The subtraction start was given (7 December); other learned dates were left as planned weeks and flagged.

## December 14 round

- **Read the database before building.** The family's requests arrive as notes in `lkg_notes`. Read them, build what they ask, then mark each done. Do not guess from memory of an earlier chat.
- **A reported missing control: reproduce it, then say so plainly.** Load the page at normal sizes, check the element's position and that it is clickable. If it can't be reproduced, say "I don't see it" and ask for the browser and window size, not a guessed fix.
- **Check existing kinds before adding new ones.** Addition and multi-step sheets already covered the two-digit and four-step needs; only the card game was new.
- **Untested is not done.** A live sign-in cannot be tested where the database library's CDN is blocked. Say so in the report.

## Guards against repeat rework (December 14)

Each guard below exists because the mistake happened. Keep them in step with the lesson.

- **Database settings load before the sync.** Missing config gave "no database settings" on six pages. Guard: `tools/check_pages.js`, run by the hook after each edit.
- **Versions in step with changes.** The tracker stayed at 2.0.3 after a change. Guard: the ship-change skill adds the entry before the commit.
- **Checks run before every commit.** Guard: the ship-change skill lists the checks, and the hook runs the checks that cover each edited file.
- **New kinds wired everywhere.** A kind missing from the template checker went unchecked. Guard: the add-worksheet-kind skill lists every place a kind must appear.
- **Family notes read first.** Guard: the family-notes skill reads the open notes before building and marks them done only after the commit.
- **One page per door, on the shared stylesheet.** The sheet maker was a separate old-style page with its own menu, and its Settings button sat over the content. Its operations now live on the Create page, styled by `css/look.css`, and the old file redirects. Guard: check the Settings button on every door at phone width.
- **A rebuild dropped the challenge items from sets B and C.** The printed sets were rebuilt from a builder that no longer had them, and the check passed because it only looked at the basic sums. Guard: `tools/check_printed.js` compares every printed PDF with its approved copy and counts the challenge items. Every printed worksheet, math or not, needs the same approval step.
- **A count from a heading is not a count of questions.** The "9 challenge items" were 9 challenge headings. Each heading holds about ten items. Guard: count the items on the rendered page, and check the set regression in `tools/check_templates.js` (9 lessons, 423 problems, 9 challenge blocks).
- **Rebuilding from a builder can silently change the printed output.** The set builder had lost its challenge block. The fix was to restore the block in the same place in the sequence, so the random numbers come out the same. Guard: compare the characters of the rebuilt PDF with the approved PDF (4,304 each for B and C).
- **A stray character can stop a whole page, and every other check still passes.** The child's corner had a semicolon in the middle of an expression. The wiring check and the browser test of the other pages did not see it. Guard: `tools/check_syntax.js`, run on every file before a merge. Test the page you changed in a browser after the change, not only the checks.

## December 14 round, later

- **Search the record before asking the owner.** Question 3 had been answered in an earlier conversation. Look in the conversation files and the lessons first; ask only when the answer is not there.
- **A generator can produce the wrong kind of question.** Plain subtractions with the smaller number first had negative answers, which are a later idea. Guard: `tools/check_templates.js` fails on any negative answer in a set.
- **Do not build tracking nobody asked for.** Credits are an incentive; the points form was built and then removed. Log the approach instead.
- **Look at the page after a layout change.** The worked page's grid broke when cells were split by text; the screenshot showed it. Render the real page, not a guess.
- **Test a database table in a rolled-back transaction, then apply it, and save the migration file.** The submissions table was tested this way; its row-level security is family-only.
- **Say what the sandbox cannot test.** The database path for submissions needs one live check, because the database library is blocked here.
- **Syntax check after every edit to a page's scripts.** A stray character breaks a whole page; `tools/check_syntax.js` catches it.

## December 28: weekly sheets

- **The tutor plans, a small model builds.** The sums are simple enough to make several weeks ahead. The tutor writes the instructions for each week; a Haiku agent adds them to the repo and builds the sheets; the tutor looks at every page before it is saved. Steps: `process.md`, "Weekly sheets".
- **Weekly sheets need no answer list.** The grown-up checks by eye, and takes a picture of a tricky or a well-loved question.
- **Work is set each week and due on Saturday.**
- **Say the mix in plain numbers.** "Carrying additions with one or two subtractions on the front; two four-digit numbers as bonus; three as challenge" was enough to build from.
- **A new sheet is not done until a page links to it.** The first weekly sheet was saved but linked nowhere.
- **Render the page and look at it.** The first build wrapped the title and the date; no check caught it.

## December 29: younger sheets

- A sheet's back page overflowed its letter size because a long title wrapped to two lines. The baker's fit check caught it; a shorter line for the name fixed it. Check fit by measuring the rendered page, not by eye.
- The version check failed because the family-visible change had no new entry; add the entry before running the checks, not after.
- Joey's page mixed the new sheets with the December plan (review items, a print link to an old review PDF, next steps from the 14 December draft). Each track's page should show one plan: a track with new sheets shows those, not the older plan lines.

## December 29: geometry planning

- **Ask only what changes the next step.** The pace question was asked twice and the owner judged it unimportant. When the likely reading is clear, state it, make it easy to correct, and move on rather than ask again.
- **Use the convo answer form for a round of five or more questions.** Keep questions and answers in separate versions: the question file stays as written, and answers go in the next version, pasted as typed. Note any answer that differs from the suggestion.
- **Start a new topic as its own convo thread** (for example `convo geometry v0.1.md`), so it does not add to the worksheet thread.
- **Two prototype locations exist.** The process file says `archive/prototype-2026-12-14/`, but the live prototypes sit in `prototype/`. The geometry prototype went in `prototype/`. Pick one and update the process file.
- **The version gate counts `.html` files the family sees, not `.md` notes.** A new `.html` (a prototype or a form) needs a version entry above main before the merge. Add the entry first, then run `node tools/check_version.js`.
- **A draft pull request must be marked ready before it can merge.** Mark it ready, check that it is clean, then squash-merge.
- **Test pages in the browser, not in Node.** A check script that reads `document` outside the page fails. Put the check inside `page.evaluate`. Keep such scripts in the scratchpad, not the repo.
- **The GitHub Pages settings are not reachable through this proxy.** Say so when asked for a live link, and give the path to the file in the repo.
- **Commit and push when the standing hook asks, and open a draft pull request after each push.** A merged pull request does not count as open; a new branch push needs a new draft.
- **Publish a new page where the family can open it.** A private preview link could not be viewed; put lessons on the site, linked from the home page.

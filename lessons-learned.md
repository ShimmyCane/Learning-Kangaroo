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

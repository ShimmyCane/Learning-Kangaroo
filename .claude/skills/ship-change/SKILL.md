---
name: ship-change
description: Use when a change to Learning Kangaroo is finished and the user asks to commit, push, open a PR or merge. Runs the checks, records the version, commits on the current branch, opens a draft PR, and merges only when the user asks.
---

# Ship a change

Work through these steps in order. Stop at the first failure and report it.

1. **Checks.** Run all of these; each must exit 0:
   - `node tools/check_pages.js`
   - `node tools/check_syntax.js` (every page's scripts parse; a stray character stops a whole page, and the wiring check does not see it)
   - `node tools/check_version.js`
   - `node tools/check_printed.js` (every printed PDF matches its approved copy; a change to a printed worksheet needs a person's check and `--approve`)
   - `node tools/check_templates.js`
   - `node tools/check_sheets.js` (only after a printed sheet changed; `--update` only when the change is intended)
   - `node tools/check_giveaways.js` (warnings are read by a person, not fixed by script)
2. **Version (required before any merge).** If the change touches anything the family sees, add one entry at the top of `data/versions.js`: a version higher than main's newest, today's date, the page, and a one-sentence summary in plain words. Never reuse a version. Then run `node tools/check_version.js`; it must exit 0. A patch bump (2.0.5 to 2.0.6) for fixes and small changes; a minor bump (2.0.x to 2.1.0) for a new feature a family member would notice.
3. **Child feedback.** Before merging, read the open family notes (see the family-notes skill). If a note is about a child's lessons or plan, update that child's lesson plan in the same change, or record it in `convo/` as an open question. Never put a child's name in the repo.
4. **Lessons.** If something went wrong or needed a second try, add one line to `lessons-learned.md` under the current round's heading.
5. **Commit.** Stage only the files you changed (`git add <paths>`, not `-A`). Message: a short summary line, a blank line, what and why. End with the two attribution lines the session requires. No model names in the message.
6. **Push.** `git push -u origin <current branch>`. Never force-push. If the branch's PR is already merged, pushing to it is still fine; open a new PR for the new commits.
7. **Draft PR.** Only if no open PR exists for the branch. Title in plain words, body with what changed and the checks run, ending with the Claude Code footer. Create it as a draft.
8. **Merge only when the user asks.** Then: mark ready (`POST repos/ShimmyCane/Learning-Kangaroo/pulls/<n>/ccr/ready_for_review`), then squash-merge with `PUT .../pulls/<n>/merge` using the head SHA. If it reports conflicts, merge main into the branch (no rebase), resolve, commit, push, and try again.
9. **Close the notes.** After the merge, every family note this change addressed is set to `done` in `lkg_notes` (see the family-notes skill). Notes that are only answered in `convo/`, or not built yet, stay open.
10. **Report.** Say what was merged or pushed, the commit or PR number, and what is still untested (for example a live sign-in, which cannot be checked from the sandbox).

Do not merge, push to main, or open a PR unless the user asked in this conversation.

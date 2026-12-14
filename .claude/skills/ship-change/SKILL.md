---
name: ship-change
description: Use when a change to Learning Kangaroo is finished and the user asks to commit, push, open a PR or merge. Runs the checks, records the version, commits on the current branch, opens a draft PR, and merges only when the user asks.
---

# Ship a change

Work through these steps in order. Stop at the first failure and report it.

1. **Checks.** Run all of these; each must exit 0:
   - `node tools/check_pages.js`
   - `node tools/check_templates.js`
   - `node tools/check_sheets.js` (only after a printed sheet changed; `--update` only when the change is intended)
   - `node tools/check_giveaways.js` (warnings are read by a person, not fixed by script)
2. **Version.** If the change is visible to the family, add one entry at the top of `data/versions.js` with the next version number, today's date, the page, and a one-sentence summary in plain words. Never reuse a version.
3. **Lessons.** If something went wrong or needed a second try, add one line to `lessons-learned.md` under the current round's heading.
4. **Commit.** Stage only the files you changed (`git add <paths>`, not `-A`). Message: a short summary line, a blank line, what and why. End with the two attribution lines the session requires. No model names in the message.
5. **Push.** `git push -u origin <current branch>`. Never force-push. If the branch's PR is already merged, pushing to it is still fine; open a new PR for the new commits.
6. **Draft PR.** Only if no open PR exists for the branch. Title in plain words, body with what changed and the checks run, ending with the Claude Code footer. Create it as a draft.
7. **Merge only when the user asks.** Then: mark ready (`POST repos/ShimmyCane/Learning-Kangaroo/pulls/<n>/ccr/ready_for_review`), then squash-merge with `PUT .../pulls/<n>/merge` using the head SHA. If it reports conflicts, merge main into the branch (no rebase), resolve, commit, push, and try again.
8. **Report.** Say what was merged or pushed, the commit or PR number, and what is still untested (for example a live sign-in, which cannot be checked from the sandbox).

Do not merge, push to main, or open a PR unless the user asked in this conversation.

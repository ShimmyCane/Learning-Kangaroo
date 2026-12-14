# Learning Kangaroo: brief for AI sessions

One place to start. Read this first; then `lessons-learned.md` (what has worked and what has not), `process.md` (how a sheet or review is built) and `qc.md` (the quality list for each sheet).

## What it is

Learning and family: printable worksheets, a review plan, and the record of how each child is doing. Two children, labelled by track: **Joey** (younger) and **Roo** (older). Worksheets are our own questions in a contest style, in four subjects: Math, English, Chinese and Japanese. Levels are letters: **A** (Joey), **B** (Roo), then **C** to **F** for the higher tiers. Expect more levels later; for now they are letters all the way through.

Four doors on the home page: **create** worksheets, **templates** and rules, **review** (the schedule and marks), and **past** worksheets (per child). Plus the library, research and feedback.

## Rules that do not bend

- **Privacy.** No child's name beyond the track labels, no ages, no school or grade in the repo. Children's details live on the device or in the family database.
- **No answers on the kids' pages.** The key is for the grown-up (the Answers link). Tapping a box on a sheet shows right or wrong, never the correct letter.
- **Every question has `calc`**, the answer worked out, and the checker proves the letter matches it.
- **Our own questions**, never copied from a real paper. The style is attributed on the home page.
- **Retire, don't delete.** A replaced question or sheet gets `retired: true`; ids are never reused.
- **Plain words for families.** Pages a parent or child reads say what to do, not how the code works.
- **Sketching, not typing, for the child.** Written answers are drawn on the worksheet; the grown-up taps right, wrong, or skipped.

## Checks to run

- `node tools/check_sheets.js`: every sheet, the answer letters, the fingerprints. `--update` only for an intended change to a printed sheet.
- `node tools/check_templates.js`: the templates build cleanly.
- `node tools/check_printed.js`: every printed PDF in `drills/` matches the copy approved in `tools/printed.json`. A rebuild that drops questions fails here. Run `--approve` only after a person has checked the printed pages.
- `node tools/check_version.js`: before any merge, a change the family sees needs a higher version at the top of `data/versions.js` than main's.
- `node tools/check_syntax.js`: every page's scripts parse. Run it after any change to a page's script; the wiring check does not catch a stray character.
- `node tools/check_pages.js`: every page's script and style paths exist, and the database settings load before the sync.
- `node tools/check_giveaways.js`: a person reads each warning (numeric answers printed in their own question).

## Where things live

- Questions: `data/questions*.js`. Templates (hidden rules): `data/templates.js`. Library status: `data/library-status.js`. Versions: `data/versions.js`.
- Settings panel sign-in (email and password form, sign-out, a confirmation read-and-write of the notes table) is in `js/settings.js`. Untested against live Supabase from the sandbox (the database library's CDN is blocked there).
- Scripts that draw and mark: `js/drills.js`, `js/kangaroo.js`, `js/ink.js` (drawing on a sheet), `js/settings.js` (the settings panel on every page), `js/family-sync.js` (the database).
- Database: the Family project, app `learning-kangaroo`, tables `lkg_*` (see `supabase/`). Access is family-only from migration 007.
- Notes from the Settings panel go to `lkg_notes` (status open, done or archived). Read them before building: they are the family's current requests. Mark a note done only once its work is committed.
- Sheet kinds for the sheet maker (`create/index.html`): Addition, Multi-step, Subtraction, and Make tens (cards, `buildTensSheet` in `js/drills.js`). Sheets are built on screen from a number, not stored as files.
- Archive: `archive/v1-2026-12-13/` (the previous site, read-only).

## Guards and skills

- Hook (`.claude/settings.json`, script `tools/hook_check.js`): after each edit it runs the checks that cover that file, and sends a failure back to the session.
- Skills in `.claude/skills/`: `ship-change` (checks, version, commit, draft PR, merge on request), `family-notes` (read the database notes, build, mark done after commit), `add-worksheet-kind` (the steps for a new kind).

## Git and PRs

Work on a `claude/...` branch. Commit and push only when asked. Open a draft pull request after pushing. Never force-push, rewrite, or amend someone else's branch; merge the base into the branch instead. End commit messages and pull-request descriptions with the attribution lines.

## Open decisions (do not act without the owner)

1. Apply the tap-to-answer overlay's database migration so it can save.
2. Add "needed help" to the sheet page's check, as the homework has.
3. Add a drawing space on printed sheets for questions where the child writes the answer.

## Older notes

`04 AI/brief.md` and `04 AI/lessons.md` are the November round. They are kept for history; their lessons are now in `lessons-learned.md`.

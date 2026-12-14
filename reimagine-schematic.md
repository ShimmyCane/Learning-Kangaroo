# Learning Kangaroo: reimagined repo

**Status:** built in one step on this branch (agreed: one step, and templates are for everyone). The previous site is archived in `archive/v1-2026-12-13/`. Links were checked (every local link resolves) and every page loads in the browser. Not merged yet.

## Who it is for

A parent or teacher who wants to:

1. **Create and reinforce worksheets.** Make a sheet for a skill, and make the sheets that reinforce a lesson.
2. **Set up templates and rules.** Define how a sheet is generated: the number range, the mix, the hidden rule, what a picture may show.
3. **Schedule review worksheets.** Set review goals, log each mark, space the reviews out, and print the next pack.
4. **View past worksheets.** See what was printed and done, per child, over time.

## The four jobs and the four doors

The home page has four doors, one per job, and a strip for this week's print.

```
+--------------------------------------------------------------+
| Learning Kangaroo                                             |
| [This week: print]                                            |
|   Joey: this week's exercises + any review due   [Print]      |
|   Roo:  this week's exercises + any review due   [Print]      |
+--------------------------------------------------------------+
| 1 CREATE            2 TEMPLATES          3 REVIEW         4 PAST |
| new sheet           rules and templates  schedule, marks  per child |
| reinforce a lesson  number range, mix    spacing, packs   timeline |
| run on screen       hidden rules         next four weeks  printed |
+--------------------------------------------------------------+
| Library (preview every sheet) · Research · Feedback · ⚙️      |
+--------------------------------------------------------------+
```

## Folders

| Folder | Holds | Job |
|---|---|---|
| `index.html` | Home: this week's print and the four doors | all |
| `create/` | Make a sheet from a template; reinforcement sheets for a lesson; run a sheet on screen | 1 |
| `templates/` | Template editor: the rules as data, one file per template (`data/templates/*.json`) | 2 |
| `review/` | Review planner: goals, marks, spacing, the next four packs | 3 |
| `past/` | Printed and done, per child, as a timeline | 4 |
| `library/` | Preview every sheet, filter by subject, level, printed, flagged | 1, 4 |
| `research/`, `process/` | Learning theory, references, the build process, lessons learned | reference |
| `feedback/` | Notes for improvement and sheet flags | all |
| `data/` | Questions, templates, marks and the schedule (data, not code) | all |
| `engine/` | Shared JS and CSS for the whole site, one look (the maker's) | all |
| `tools/` | Generators and checkers, run from the command line | 1, 2, 3 |
| `archive/` | Earlier versions, never deleted | — |

## The build process, in each door

**Create (1).** Prototype the sheet as a page first. Explore by hand, then write the rules into a template (door 2). Generate the sheet with a script; never write problems by hand. Check it with `tools/check_sheets.js`.

**Templates (2).** A template holds the rules: number range, mix, hidden rule, picture kinds, answer rule. Changing a template rebuilds the sheets that use it. A replaced sheet is retired (`retired: true`), never deleted.

**Review (3).** Each skill has a review goal in one line. Each mark (`got it`, `shaky`, `missed`) is an input. Reviews are spaced at 3, 7, 14, 30 and 60 days; a shaky or missed mark adds a short review two days later. The next four weeks are built from the log.

**Past (4).** Each printed sheet and each mark is kept with its date and child. The timeline shows what was done and how it went, and links to the sheet.

## The look

The maker's graphics everywhere: flat cream paper, thin warm lines, Playpen Sans headings, dark pill buttons. One stylesheet in `engine/`, not one per page.

## What is reused from the archive

Reuse the logic, not the layout:

- Print and packages: `archive/v1-2026-12-13/pack.html`, `drills/`, `tools/make_packages.js`.
- Generators: `tools/make_*.js`, `js/drills.js`.
- Review planner: `schedule/topics.js`, `schedule/progress.js`, `tools/make_review.js`.
- Diary and per-child record: `js/notebook.js`, `notebook.html`, `scrapbook.html`.
- Run and results: `sheet.html`, `answers.html`.
- Research and process: `research/`, `process.md`, `lessons-learned.md`.

The tutor section (rooms, capstones) is not part of this repo.

## Build order (after agreement)

1. Move the maker's look into `engine/`. Every page uses it.
2. Build the home and the four doors, with this week's print.
3. Build door 3 (review), reusing the planner. It is the one that makes the home useful every week.
4. Build door 1 (create), with the template editor (door 2) behind it.
5. Build door 4 (past), from the notebook and the marks.
6. Build the library and feedback.
7. Redirect the old root pages to their new doors, and keep the archive.
8. Check on a phone and on a printed page before the root changes.

## Decisions

- The root moves in one step.
- Templates are for everyone, parent and children.

## Open questions

- Should the root move into `engine/`, `create/`, `templates/`, `review/` and `past/` in one step, or one door at a time?
- Who uses door 2 (templates)? Only the parent, or the children too?

## Build log

- **Templates (door 2), first step:** `data/templates.js` holds the rules as data (11 rules, 4 templates). `templates/index.html` is an editor: change a sheet's rule (with examples of answers that follow it), add a rule, and download the updated file. `tools/check_templates.js` checks the data against the generators sheet by sheet.
- **Templates, second step:** the generators (`js/drills.js`) now read their hidden rules from `data/templates.js`. Thirty sheets (multi-step, subtraction, addition, families 1–10) were built before and after and are identical, so nothing printed changes. The review and story builders are not yet switched.

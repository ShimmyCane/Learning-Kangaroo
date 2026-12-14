# Learning Kangaroo: home schematic

**Status:** draft for review. No page is built from this yet.
**Goal:** one home. It starts with worksheets and printing, then goes into how sheets are built, the learning theory behind them, the libraries of existing worksheets, and the research.
**Look:** the worksheet maker's graphics (`maker.html`): flat cream paper, thin warm lines, Playpen Sans headings, dark pill buttons, the sun and mint accents only for status.
**Rule:** reuse what is built. Restyle it to the maker look; do not rebuild the behaviour.

## 1. The picture

```
+--------------------------------------------------------------+
| Learning Kangaroo                         Today 2026-12-13    |
| worksheets, practice and the record of how it went            |
| [Print] [Library] [Run a sheet] [Diary] [Research] [Build] [Feedback]
+--------------------------------------------------------------+
| 1 PRINT THIS WEEK (per child: Joey, Roo)                      |
|   Latest week: that week's exercises, plus any review sheet due|
|   ticked by default                                           |
|   [Print selected] [Print the review package] [Choose others] |
|   tick boxes per sheet · copies · two-sided · flip edge       |
+--------------------------------------------------------------+
| 2 RUN IT ON SCREEN                                            |
|   Sheet front and back, ◀ ▶, answer as you go, check, result  |
|   Saved to the child's record; flag with a reason             |
+--------------------------------------------------------------+
| 3 LIBRARY (preview every sheet)                               |
|   Filter: subject · track · level · printed · flagged         |
|   Thumbnail -> preview -> tick -> print                       |
+--------------------------------------------------------------+
| 4 DIARY (timeline per child)                                  |
|   Joey's timeline and Roo's timeline, each dated: what was    |
|   done, what was seen, how it went                            |
|   Results over time and skill chest pictures                  |
+--------------------------------------------------------------+
| 5 RESEARCH AND THE APPROACH                                   |
|   Learning theories behind the sheets, reference libraries,   |
|   the research folder (research/*.md), "Why we do it"          |
+--------------------------------------------------------------+
| 6 BUILD SHEETS                                                |
|   How a sheet is built (prototype -> rules -> script -> check)|
|   Templates, add or change a sheet, retire (never delete)     |
+--------------------------------------------------------------+
| 7 FEEDBACK                                                    |
|   Notes for improvement, filtered by status (open/done/archived)
|   Sheet flags with reasons, and what we would change          |
+--------------------------------------------------------------+
| ⚙️ (lower right on every page): settings, storage, export,     |
|    sign-in, errors (opt-in)                                   |
+--------------------------------------------------------------+
```

Order on the page: print first, then running sheets, the library, the diary, research, build and feedback. The tutor section (rooms, capstones) is not part of this repo. Sections 3 to 7 sit behind the top bar, so the home stays short.

## 2. What is already built, and what to reuse

| Need | Already built | Where | Decision |
|---|---|---|---|
| Print this week, selected sheets | Print in bulk with copies and flip edge | `pack.html`, `js/app.js` | Reuse the page logic; move the sheet picker into section 1 |
| Print the packages | Package PDFs (addition, subtraction, multi-step, review, story) | `drills/*.pdf`, `tools/make_packages.js` | Reuse as-is |
| Trackers and week timeline | Joey and Roo cards, print next week, flag as printed | `maker.html` (v-home) | Reuse; move into section 1 |
| Make homework for a week | Homework generator, one double-sided page | `maker.html` (v-homework) | Reuse under section 1 |
| Run a sheet on screen | Front/back view, ◀ ▶, flag with reason | `sheet.html` | Reuse; add the answer input and check |
| Check and results | ✅ ❌ ➖ marks, totals per sheet, printable key | `answers.html` | Reuse for section 3 results |
| Preview the library | Thumbnails, lazy loaded, flagged marker | `index.html` (question bank), `js/bank.js` | Reuse the cards and thumbnails in section 4 |
| Library of all printable sets | Printable sets list | `maker.html` (v-library), `drills.html` | Merge into section 4; one list |
| Diary over time | Session log, blind spots, revisit, notebook | `notebook.html`, `js/notebook.js` | Reuse for section 5 |
| Scrapbook pages | Dated pages, prompts, stickers, photos | `scrapbook.html` | Keep as a second layer of section 5 |
| Skill pictures | Skill chest per skill | `chest.html`, `js/chest.js` | Reuse under section 5 |
| Research and approach | Approach page, research folder | `approach.html`, `research/*.md` | Reuse under section 6 |
| Why we do it | Philosophy tab, with the "tell me what I missed" prompt | `maker.html` (v-philosophy), `philosophy.md` | Reuse under section 6 |
| How to build a sheet | Guide, templates, how a sheet is built | `maker.html` (v-guide), `format.html`, `schematic.md` | Reuse under section 7 |
| Generators | Scripts for each sheet family | `tools/make_*.js` | Reuse; keep script-first |
| Plan and settings | Plan, change the plan | `planning.html`, `schedule/plan.md` | Reuse under the ⚙️ drawer |
| Feedback | Improvement notes, saved on device and synced | `maker.html` (v-improve), `js/family-sync.js` | Reuse under section 8 |
| Tutor: prompts, rooms, capstones | Built in the curiosities app (separate repo) | Not in this repo | Not merged here (decided) |
| Latest week, with review | Homework generator and review planner | `maker.html` (v-homework), `tools/make_review.js` | Reuse; the latest week = that week's exercises plus any review sheet due |

## 3. Duplicates to merge

- **Four lists of worksheets** (question bank on the home, drill sets page, maker library, skill chest). Merge into one library (section 4).
- **Two bulk-print paths** (`pack.html`, and the maker's Print in bulk). Keep `pack.html` and link to it.
- **Two diary pages** (notebook and scrapbook). Keep both, but under one diary heading with a switch: "what I did" and "what we noticed". The timeline is per child.
- **Two trackers** (the index path of steps and the maker trackers). Keep the maker trackers; the path is dropped from the home.

## 4. Build order (after this schematic is agreed)

1. Shared look: move the maker's variables and components into `css/app.css`, so every page uses the same graphics.
2. Home shell: top bar, sections 1 and 4, using the existing print and library code.
3. Section 3: sheet run and result, reusing `sheet.html` and `answers.html`.
4. Sections 5 to 8: diary, research, build and feedback, each by linking the existing page first, then merging it in.
5. Redirect `maker.html` and archive the old `index.html` as `archive/index-v1.html`.
6. Check on a phone width and on a printed page before replacing anything.

## 5. Decisions

- **Tutor section:** not merged into this repo. Rooms and capstones stay in the curiosities app.
- **Default print:** the latest week for each child, which is that week's exercises plus any review sheet due. The review package stays available as its own button.
- **Diary:** one timeline per child (Joey and Roo), not a shared family timeline.

No open questions remain for the schematic.

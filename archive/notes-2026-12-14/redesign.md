# Re-imagining the repo and the home page

Proposal, not yet built. It keeps everything that works and moves the rest toward one path a child and a parent can both follow.

## What is there now (honest read)

- **Two systems in one repo.** The question bank (`data/questions*.js`, `sheet.html`, `answers.html`) is the Kangaroo contest style, with answers and marks. The drills (`js/drills.js`, `tools/make_*.js`) are generated sheets with no answer key. They share a CSS file but not a design.
- **Root clutter.** About fifteen HTML pages sit at the top level, next to the data, tools, research and notes. A new reader cannot tell where to start.
- **Binary churn.** Every rebake commits new PDFs. The history is now dominated by regenerated files, and the diffs cannot be reviewed.
- **Three navigation systems on the home page.** Subject folders, the math path, and a row of quick links each act like a home, and they do not agree.
- **The notes are right but scattered.** The planning guide is in three places, the curriculum in two, the design in `schematic.md`. The brief and lessons are in `04 AI/`.
- **The visual language is busy.** Many colour chips, sticker-like buttons, and a handwriting font on every label. It reads as a toy shop; a parent scanning for "what do I print next?" has to hunt.

## The structure, re-imagined

```
src/          data, generators, planner (what we edit)
  data/       questions, blurbs, topics, progress
  js/         drills, chest, bank, app
  tools/      bakers and checks
site/         what gets published (generated and hand-made pages)
  index.html  the path (the one home)
  print/      packages and sheets, ready to print
  practice/   the question bank (the contest-style sheets and answers)
  chest.html  skill chest
  plan.html   planner: the plan, status, forecast, how to change it
  css/
docs/         schematic, curriculum, forecast, lessons, convo log
```

- **Generated files are built, not committed.** A build step (`npm run build` or one script) writes `site/print/*.pdf` from `src/`. Commit the source and the built site only when publishing. Diffs show source changes.
- **One source of truth per fact.** A sheet's goal lives with its generator. A topic lives in `topics.js`. The plan and the forecast are generated from those, never typed twice.
- **One home.** `index.html` is the path. Subjects, the question bank, and quick links become sections of the path, not parallel menus.

## The home page, as a path

```
Where we are:  Step 1 of 5 · 3 of 6 strands ready · next: symbols

  ① Basics         ✓ addition   ✓ subtraction   ✓ multi-step   ◐ patterns
  ② Times & shares ○ multiplication  ○ division  ○ letters
  ③ Bigger & shapes ◐ three-digit (on the backs)  ○ perimeter, area
  ④ Algebra & angles ○ four-digit subtraction  ○ brackets  ○ angles
  ⑤ Trigonometry    ○ right triangles  ○ ratios

Print this week:  Review package (weeks 2–9)   ·   Addition package   ·   Subtraction package
Skill chest:      6 tools (borrowing, carrying, groups, sharing, boxes, patterns)
```

- A horizontal or vertical **path of five steps**. The current step is highlighted; each strand shows built (✓), partly built (◐) or to build (○).
- **Print cards** for packages and review weeks, each with a thumbnail of page one and the one-line goal from the plan ("borrow from ten").
- A **Question bank** section keeps the Kangaroo-style sheets, with answers, grouped by level (Joey to Level F), not by folder.
- Parents see the plan and forecast on `plan.html`. The child sees the chest.

## Visual presentation

- **Three colours.** Ink, paper, and one accent per step (the same accent appears on that step's cards). Drop the colour chips and the sticker shadows.
- **Two type voices.** The handwriting face for headings and the sheet title only; a plain, readable sans for body text and buttons. Worksheets keep the handwriting; the site around them does not have to.
- **Cards with purpose.** Each card states what the sheet is for, in a few words. "Borrow from ten" says more than "Subtraction package".
- **Empty states that say so.** A stage not yet built shows "to build" in a quiet grey, with the next step named. Nothing looks broken.
- **Print-first.** Each print card shows the sheet's preview and a two-sided note. The print stylesheet removes all chrome.
- **Child view.** The chest is the most visual page: large pictures, the plain-words line, and the effort underneath. It is the page to open when a skill comes up.
- **Accessibility.** Contrast of at least 4.5:1 for text, keyboard focus rings, no information carried by colour alone (the ✓ ◐ ○ marks carry it too), and text sizes that work on a tablet.

## How to move there (in small steps)

1. **Stop committing PDFs.** Add `site/print/` to a build script; keep the current PDFs until the build runs. (Smallest change, biggest reduction in churn.)
2. **Make the path the only home.** Turn the existing `index.html` math folder into the path above; move the question bank under it as a section.
3. **Move pages into `site/`.** Pages change only their paths, so links are updated once, by a checker that lists every `href` against the files on disk.
4. **Restyle with the three colours and two type voices.** One CSS file, one set of tokens.
5. **Add the print cards with thumbnails.** Generate thumbnails from the built PDFs.
6. **Add `plan.html` status from the same data** the planner writes.

Each step ends with the same checks as before: the generator checks, a headless browser load with no page errors, and every link resolving.

## What is not changed

- The sheet rules: hidden rule per sheet, no answers on the printed sheets, two-sided packages, title cards on screen only.
- The purpose rule: the purpose is to learn, not to become a human calculator.
- The spaced review plan and the tracker.
- The privacy rule: no child's name in the repo.

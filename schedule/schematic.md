# Spaced review: schematic

**Goal.** Make each skill automatic by coming back to it at growing gaps, instead of drilling it
until it is memorised by brute repetition. The purpose is to keep thinking about each sum, not to
become a human calculator. Each week has one new-topic worksheet and one review worksheet.

**Rule.** After a topic is first learned, it comes back at 3, 7, 14, 30 and 60 days. The sooner
the review, the more questions on it, because a new skill is fragile. The later reviews are short
checks. Items are dropped into the review worksheet of the week that contains the due date.

| Days after first learned | Questions on the review |
|---|---|
| 3 | 4 |
| 7 | 3 |
| 14 | 2 |
| 30 | 2 |
| 60 | 1 |

**Structure.**
- `schedule/topics.js`: the tracker. One entry per topic, with the week it is first learned.
  Edit `week`, or add `learned` (a date) once it is known, and rebuild the plan.
- `schedule/plan.js`: the scheduler. Works out, for each week, which topic is new and how many
  items each earlier topic contributes, and moves anything due in a week before the review starts
  into the first review week.
- `schedule/plan.md`: the plan written out, one row per week. Built by `node tools/make_review.js`.
- Review worksheets: one sheet per week (front: 24 vertical sums, mixed addition and subtraction;
  back: 12 multi-step problems). Built by script (`buildReviewSheet` in `js/drills.js`), not by hand.

**Capacity.** A review sheet has 24 vertical slots and 12 multi-step slots. If a week is over,
the extra items are listed as deferred in `plan.md` and the counts are tuned in `topics.js`.

**Tuning weekly.** After each week, change a topic's counts or intervals in `topics.js` and rebuild.
Mark a topic `mastered: true` to stop its reviews. Nothing is deleted: a mastered topic keeps its entry.

**Progress and adapting.** `schedule/progress.js` is the log: one entry per mark (`got it`, `shaky`, `missed`) per skill, never per name. A shaky or missed mark adds three items two days later, so the plan follows the child. `plan.md` shows each topic's status: learned, marks, last result, next review. Prep: `node tools/make_review.js` builds the next four review worksheets from today. To redo a week after an edit: `--from N --count M`.

## How to come back to the plan and change it

**Where things live**
- `schedule/topics.js`: the tracker. One entry per skill: label, the week or `learned` date it starts, `kind` (vertical or multi), and the worksheet it uses. Also the plan start date, review intervals and counts.
- `schedule/progress.js`: the log. One line per mark: date, skill, and `got it`, `shaky` or `missed`.
- `schedule/plan.md`: the plan, rewritten on every run. Week by week, then the status of each skill.
- `tools/make_review.js`: builds the review worksheets. With no options it preps the next four weeks from today.

**To add a skill:** add an entry to `topics.js` with a new id, a label, the week (or `learned` date) it starts, `kind`, and its worksheet. Then run `node tools/make_review.js`.

**To reschedule a skill:** change its `week` or `learned` date in `topics.js`. Rebuild the affected weeks with `node tools/make_review.js --from N --count M`.

**To change how often it comes back:** edit `intervals` or the counts in `topics.js`. Changes apply to the weeks after the edit, so rebuild those weeks.

**To log a result:** add a line to `progress.js`. A `shaky` or `missed` mark adds three items two days later.

**To finish a skill:** set `mastered: true` in `topics.js`. Its reviews stop. Keep the entry; never delete it.

**Keep it by skill.** Never put a child's name in the repo. The log and the tracker use skill names only.

**Where things stand:** intensive two-digit subtraction started the week of 7 December 2026, so its two topics are set to that date. Week 2 is full: one subtraction review item is deferred to the plan.

**The weekly check-in (teaching notebook):** open `notebook.html`, pick the profile, and log what you did and what you saw. Actions come back a week later to be judged: enough, overdone, not enough, or a missed opportunity. The blind spots list what has not happened in two weeks. The notes stay on this device; export them to back up.

## Goal and working order (updated December 2026)

**Goal: fast and accomplished.** Get a working prototype in front of the people who will use it, change it while it is still a picture, then build it by script. Every decision is made against this: does it get a usable thing into a child's hands sooner, and does it help that child reason rather than memorise?

**One lesson, one schematic.** Each lesson, worksheet or tracker gets a schematic page before any script is written. The schematic has five parts, and each one is shown as a picture first:

1. **Objectives**: what the child should be able to do, as ticks.
2. **Flow**: the steps of the lesson, as boxes in order (look, say, match, write, check, review).
3. **Worksheet preview**: the sheet as it will print, with the answers hidden.
4. **Tracker**: what gets recorded, and how it shows over time.
5. **Purpose**: the reason for the skill, in one line, on the page.

Start from `archive/prototype-2026-12-14/lesson-numbers.html` (a maths-free, picture-led lesson) or `archive/prototype-2026-12-14/chinese-letter-project.html` (a project). Copy the file, change the parts, and review it in the browser.

**Then build.** Once the picture is approved: write the generator, bake the sheets, add the tracker entry, and check the output (`node tools/check_sheets.js` for the question bank, the drill checks for generated sheets). Never write the problems by hand.

**Research feeds the flow, not the other way round.** Collect the curricula into a survey under `research/` with sources and gaps marked. A survey guides the flow; a native speaker checks any language content before it reaches a child.

**Done means.** A schematic is done when someone has used the printed sheet with a child and recorded what happened. A sheet that has not been used is still a prototype.

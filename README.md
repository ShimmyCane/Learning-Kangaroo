# Learning Kangaroo

**Learning Kangaroo · worksheet maker.** Worksheets are made, prototyped and tracked here for the family's learning.


Printable worksheets for two children, with a spaced-review plan.

- Open `index.html` (or the GitHub Pages copy) to start.
- Drills and printable sets: `create/sheet-maker.html`.
- Settings and planning: `review/plan.html`.
- The approach, in pictures for teachers, parents and students: `research/pages/approach.html`. The argument, its counterpoints and open questions: `philosophy.md`.
- The skill chest: `past/chest.html`.
- The teaching notebook, one per profile, with blind spots and a weekly revisit: `past/notebook.html` (kept on the device, not in the repo).
- The family scrapbook: pages in the children's own words, the parent's and the family's, bound by month: `past/scrapbook.html` (on the device, with export for years).
- The review plan: `schedule/plan.md`, rebuilt by `node tools/make_review.js`.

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

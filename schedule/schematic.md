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

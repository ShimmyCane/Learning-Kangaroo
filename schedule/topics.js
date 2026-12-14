/* Learning Kangaroo: the review tracker. One entry per topic.
   `week` is the plan week in which the topic is first learned (week 1 starts on `start`).
   Edit `week` or add `learned` (a date, YYYY-MM-DD) when the real date is known.
   Set `mastered: true` to stop its reviews. Do not delete an entry: keep the history.
   `track` (optional): 'older' or 'younger' when the topic is for one track only; left out means both. The names of the
   children are kept in the database (table lkg_children), never here.
   Works in Node (module.exports) and in the browser (window.LKTopics). */
(function (root) {
var TOPICS = {
  start: '2026-12-07',   // Monday of plan week 1
  weeks: 9,
  firstReviewWeek: 2,    // reviews due before this week are moved into it
  intervals: [           // days after first learned -> questions on the review sheet
    { days: 3, count: 4 },
    { days: 7, count: 3 },
    { days: 14, count: 2 },
    { days: 30, count: 2 },
    { days: 60, count: 1 },
  ],
  topics: [
    { id: 'add2_nocarry', label: 'Two-digit addition, no carrying', week: 1, kind: 'vertical', worksheet: 'addition-01' },
    { id: 'add2_carry', label: 'Two-digit addition, with carrying', week: 2, kind: 'vertical', worksheet: 'addition-04' },
    { id: 'add34', label: 'Three- and four-digit addition', week: 3, kind: 'vertical', worksheet: 'addition-05 (back)' },
    { id: 'sub2_noborrow', label: 'Two-digit subtraction, no borrowing', week: 1, learned: '2026-12-07', kind: 'vertical', worksheet: 'subtraction-sheet-01' },
    { id: 'sub2_borrow', label: 'Two-digit subtraction, borrowing', week: 1, learned: '2026-12-07', kind: 'vertical', worksheet: 'subtraction-sheet-04' },
    { id: 'multi_plain', label: 'Multi-step + and −, mostly one-digit', week: 6, kind: 'multi', worksheet: 'multi-step-01' },
    { id: 'multi_brackets', label: 'Multi-step with brackets', week: 7, kind: 'multi', worksheet: 'multi-step-01 (back)' },
    { id: 'sub3', label: 'Three-digit subtraction', week: 8, kind: 'vertical', worksheet: 'subtraction-sheet-01 (back)' },
    { id: 'multi_four_step', label: 'Four-step + and − (older track)', week: 2, track: 'older', kind: 'multi', worksheet: 'multi-step (sheets 1–10)' },
  ],
  // Saturday sessions: one printed subtraction set in a plan week, with that week's reviews for the same track.
  // A session is only made for the tracks listed here. Sets B and C both cover two-digit subtraction.
  sessions: {
    older: [
      { week: 2, set: 'B', covers: ['sub2_noborrow', 'sub2_borrow'] },
      { week: 3, set: 'C', covers: ['sub2_noborrow', 'sub2_borrow'] },
    ],
    younger: [],
  },
};
if (typeof module !== 'undefined' && module.exports) module.exports = TOPICS;
else root.LKTopics = TOPICS;
})(typeof self !== 'undefined' ? self : this);

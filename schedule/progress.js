/* Learning Kangaroo: the progress log. One entry each time a review is marked. Keep it by skill,
   never by name. Add entries as they happen; the planner reads them.
   result: 'got it' (the review counts; the normal schedule continues),
           'shaky' (came back right but slowly: a short extra review comes two days later),
           'missed' (wrong or skipped: same, and the topic is watched closely).
   Example: { date: '2026-12-14', topic: 'add2_nocarry', result: 'got it', note: '' } */
module.exports = {
  entries: [],
};

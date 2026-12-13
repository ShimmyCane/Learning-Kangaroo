/* Learning Kangaroo: the progress log. One entry each time a review is marked. Keep it by skill,
   never by name. Add entries as they happen; the planner and the skill chest read them.
   result: 'got it' (the review counts; the normal schedule continues),
           'shaky' (came back right but slowly: a short extra review comes two days later),
           'missed' (wrong or skipped: same, and the topic is watched closely).
   minutes (optional): time spent on that session, for the effort shown in the skill chest.
   Example: { date: '2026-12-14', topic: 'add2_nocarry', result: 'got it', minutes: 15, note: '' }
   Works in Node (module.exports) and in the browser (window.LKProgress). */
(function (root) {
  'use strict';
  var PROGRESS = { entries: [] };
  if (typeof module !== 'undefined' && module.exports) module.exports = PROGRESS;
  else root.LKProgress = PROGRESS;
})(typeof self !== 'undefined' ? self : this);

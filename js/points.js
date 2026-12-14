/* Learning Kangaroo: points and credits for a child's printed sets.
   Basic questions: each right answer is 1 point, and the basics total is capped at 15 for a set.
   Challenge questions: 5 points each, no cap. Bonus questions: none on these older sets.
   One credit for every 50 points, counted across all the sets entered. Works in Node and in the browser (window.LKPoints). */
(function (root) {
  'use strict';
  var RULES = { basicEach: 1, basicMax: 15, challengeEach: 5, pointsPerCredit: 50 };
  function score(entry) {
    var basic = Math.min(Math.max(0, Number(entry.basic) || 0) * RULES.basicEach, RULES.basicMax);
    var challenge = Math.max(0, Number(entry.challenge) || 0) * RULES.challengeEach;
    return basic + challenge;
  }
  function total(entries) { return (entries || []).reduce(function (sum, e) { return sum + score(e); }, 0); }
  function credits(points) { return Math.floor(Math.max(0, points) / RULES.pointsPerCredit); }
  var api = { RULES: RULES, score: score, total: total, credits: credits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKPoints = api;
})(typeof self !== 'undefined' ? self : this);

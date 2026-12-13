/* Learning Kangaroo: the spaced-review scheduler. Reads schedule/topics.js and works out, for each week,
   the new topic and the review items each earlier topic adds. Plain Node; no browser needed.
   Usage (through the tool): node tools/make_review.js */
const cfg = require('./topics.js');

function addDays(iso, n) {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const weekStart = k => addDays(cfg.start, 7 * (k - 1));

// Which plan week a date falls in (weeks start on Monday).
function weekOf(date) {
  const days = Math.floor((new Date(date + 'T12:00:00Z') - new Date(cfg.start + 'T12:00:00Z')) / 86400000);
  return Math.floor(days / 7) + 1;
}

function buildPlan() {
  const weeks = [];
  for (let k = 1; k <= cfg.weeks; k++) weeks.push({ week: k, start: weekStart(k), newTopics: [], reviews: {}, deferred: [] });
  const bump = (k, topic, count, from, days) => {
    const w = weeks[k - 1];
    w.reviews[topic.id] = w.reviews[topic.id] || { topic, items: 0, from: [] };
    w.reviews[topic.id].items += count;
    w.reviews[topic.id].from.push(`${from} +${days}d`);
  };
  for (const t of cfg.topics) {
    if (t.mastered) continue;
    const firstWeek = t.learned ? weekOf(t.learned) : t.week;
    const learnedDate = t.learned || weekStart(t.week);
    if (firstWeek >= 1 && firstWeek <= cfg.weeks) weeks[firstWeek - 1].newTopics.push(t);
    for (const iv of cfg.intervals) {
      const due = addDays(learnedDate, iv.days);
      let k = weekOf(due);
      if (k < cfg.firstReviewWeek) k = cfg.firstReviewWeek;
      if (k > cfg.weeks) continue;
      bump(k, t, iv.count, weekStart(firstWeek), iv.days);
    }
  }
  return weeks;
}

// Capacity: 24 vertical slots and 12 multi-step slots on the review worksheet.
const CAP = { vertical: 24, multi: 12 };
function reviewCounts(week) {
  const out = { vertical: [], multi: [] };
  for (const r of Object.values(week.reviews)) {
    const bucket = r.topic.kind === 'multi' ? 'multi' : 'vertical';
    out[bucket].push({ topic: r.topic.id, count: r.items });
  }
  // Trim to capacity and record what is deferred.
  for (const b of ['vertical', 'multi']) {
    let room = CAP[b];
    for (const e of out[b]) {
      const take = Math.min(e.count, room);
      if (take < e.count) week.deferred.push(`${e.topic}: ${e.count - take} item(s) do not fit`);
      e.count = take;
      room -= take;
    }
    out[b] = out[b].filter(e => e.count > 0);
  }
  return out;
}

module.exports = { buildPlan, reviewCounts, weekStart, addDays, cfg, CAP };

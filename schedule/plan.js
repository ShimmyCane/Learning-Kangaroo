/* Learning Kangaroo: the spaced-review scheduler. Reads schedule/topics.js and works out, for each week,
   the new topic and the review items each earlier topic adds. Plain Node; no browser needed.
   Usage (through the tool): node tools/make_review.js */
const cfg = require('./topics.js');
const progress = require('./progress.js');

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

// The topics one child follows: the shared ones (no track) and the ones tagged for that track.
// With no track given, every topic (used by the make-packages tool).
function forTrack(track) {
  return cfg.topics.filter(t => !track || !t.track || t.track === track);
}

function buildPlan(track) {
  const weeks = [];
  for (let k = 1; k <= cfg.weeks; k++) weeks.push({ week: k, start: weekStart(k), newTopics: [], reviews: {}, deferred: [] });
  const bump = (k, topic, count, from, days) => {
    const w = weeks[k - 1];
    w.reviews[topic.id] = w.reviews[topic.id] || { topic, items: 0, from: [] };
    w.reviews[topic.id].items += count;
    w.reviews[topic.id].from.push(`${from} +${days}d`);
  };
  const log = progress.entries || [];
  for (const t of forTrack(track)) {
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
    // Shaky or missed: a short extra review two days after the mark. The planner adapts to the log.
    for (const e of log.filter(x => x.topic === t.id && (x.result === 'shaky' || x.result === 'missed'))) {
      const k = Math.max(cfg.firstReviewWeek, weekOf(addDays(e.date, 2)));
      if (k <= cfg.weeks) bump(k, t, 3, e.date, 2);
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

// Status per topic: when first learned, marks logged, the last result, and the next scheduled review.
function status(today, track) {
  const log = progress.entries || [];
  return forTrack(track).map(t => {
    const learned = t.learned || weekStart(t.week);
    const marks = log.filter(x => x.topic === t.id).sort((a, b) => a.date.localeCompare(b.date));
    const last = marks[marks.length - 1];
    const dues = cfg.intervals.map(iv => addDays(learned, iv.days)).filter(d => d >= today).sort();
    return { topic: t, learned, marks: marks.length, last: last ? last.result + ' (' + last.date + ')' : '-', next: t.mastered ? 'mastered' : (dues[0] || '-') };
  });
}

// The Saturdays for one track: the Saturday of each plan week that has a set, with the set and that week's reviews.
// Saturday is the sixth day of the plan week (weeks start on Monday).
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function sessionsFor(track) {
  const list = (cfg.sessions && cfg.sessions[track]) || [];
  return list.map(x => {
    const date = addDays(weekStart(x.week), 5);
    const d = new Date(date + 'T12:00:00Z');
    const label = `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
    const nn = String(x.week).padStart(2, '0');
    return {
      week: x.week, date, label, set: x.set, covers: x.covers || [],
      prints: [
        { text: `Subtraction set ${x.set}`, pdf: `archive/printed-2026-12-14/subtraction-set-${x.set}.pdf` },
        { text: `Reviews (week ${x.week})`, pdf: `archive/printed-2026-12-14/review-week-${nn}-${track}.pdf` },
      ],
    };
  });
}

module.exports = { sessionsFor, buildPlan, forTrack, reviewCounts, weekStart, weekOf, addDays, status, cfg, CAP };

/* Learning Kangaroo: the teaching notebook. One notebook per profile (Joey = younger, Roo = older).
   Each entry is something the parent did and what they saw. A week later each action comes back to be
   judged: enough, overdone, not enough, or a missed opportunity. The blind-spot rules read the
   notebook and point at what has not been happening. They turn the counterpoints in philosophy.md
   into checks on real entries.
   The entries live on this device (the notebook page stores them), never in the repo.
   Works in the browser (window.LKNotebook) and in Node (module.exports), so the rules can be tested. */
(function (root) {
  'use strict';

  const PROFILES = [
    { id: 'joey', label: 'Joey (younger)' },
    { id: 'roo', label: 'Roo (older)' },
  ];

  // What the parent did.
  const KINDS = [
    { id: 'sheet', label: 'Gave a sheet or package' },
    { id: 'review', label: 'Did a review sheet' },
    { id: 'picture', label: 'Showed a picture or model' },
    { id: 'explain', label: 'Asked the child to explain' },
    { id: 'why', label: 'Talked about why it works' },
    { id: 'handpicked', label: 'Gave a hand-chosen problem' },
    { id: 'struggle', label: 'Let the child stay stuck' },
    { id: 'hint', label: 'Gave a hint' },
    { id: 'choice', label: 'Let the child choose' },
    { id: 'other', label: 'Something else' },
  ];

  // What the parent saw.
  const RESULTS = ['got it', 'shaky', 'missed'];
  const ERRORS = ['borrowing', 'carrying', 'lining up digits', 'reading the problem', 'wrong operation', 'careless slip', 'other'];
  const MOODS = ['keen', 'ok', 'tired', 'upset'];

  // The later judgement of an action.
  const VERDICTS = [
    { id: 'enough', label: 'Enough' },
    { id: 'over', label: 'Overdone' },
    { id: 'under', label: 'Not enough' },
    { id: 'missed', label: 'Missed opportunity' },
  ];

  // Scrapbook pages: who writes, the prompts, the stickers. Pages have type 'page'; actions have no type.
  const AUTHORS = [
    { id: 'joey', label: 'Joey' }, { id: 'roo', label: 'Roo' },
    { id: 'parent', label: 'Parent' }, { id: 'family', label: 'Family' },
  ];
  const PROMPTS = {
    child: ['Today I learned…', 'This was tricky…', 'I\'m proud of…', 'A question I have…', 'I want to learn next…'],
    parent: ['What I learned as a teacher…', 'A moment to remember…'],
    family: ['Something we figured out together…'],
  };
  const STICKERS = ['⭐', '🦘', '💡', '🧩', '🎉', '🔥', '🌈', '😅', '🤔', '💪'];
  const isAction = e => !e.type || e.type === 'action';
  const isPage = e => e.type === 'page';

  // Group everything by month, newest month first: { key: '2026-12', label: 'December 2026', pages, actions }.
  // Deleted entries stay in storage (so the deletion syncs) but count for nothing.
  const live = list => list.filter(e => !e.deleted);

  function months(entries) {
    entries = live(entries);
    const by = {};
    for (const e of entries) {
      const key = (e.date || '').slice(0, 7);
      if (!key) continue;
      (by[key] = by[key] || { key, pages: [], actions: [] })[isPage(e) ? 'pages' : 'actions'].push(e);
    }
    const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return Object.values(by).sort((a, b) => b.key.localeCompare(a.key)).map(m => {
      m.label = names[Number(m.key.slice(5, 7)) - 1] + ' ' + m.key.slice(0, 4);
      m.pages.sort((a, b) => a.date.localeCompare(b.date));
      m.actions.sort((a, b) => a.date.localeCompare(b.date));
      return m;
    });
  }

  const REVISIT_AFTER = 7;  // days before an action comes back to be judged
  const WINDOW = 14;        // days the blind-spot rules look back over
  const MIN_ENTRIES = 3;    // fewer entries than this in the window: no blind spots yet

  function days(from, to) {
    return Math.round((new Date(to + 'T12:00:00Z') - new Date(from + 'T12:00:00Z')) / 86400000);
  }
  const labelOf = (list, id) => (list.find(x => x.id === id) || { label: id }).label;

  // Actions old enough to judge and not judged yet, oldest first.
  function revisitQueue(entries, profile, today) {
    entries = live(entries);
    return entries
      .filter(e => isAction(e) && e.profile === profile && !e.verdict && days(e.date, today) >= REVISIT_AFTER)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  // Blind spots: each rule names what is missing and why it matters.
  function blindSpots(entries, profile, today) {
    entries = live(entries);
    const inWindow = e => days(e.date, today) >= 0 && days(e.date, today) < WINDOW;
    const recent = entries.filter(e => isAction(e) && e.profile === profile && inWindow(e));
    if (recent.length < MIN_ENTRIES) return [];
    const has = k => recent.some(e => e.kind === k);
    const count = k => recent.filter(e => e.kind === k).length;
    const out = [];
    const add = (id, text, why) => out.push({ id, text, why });

    if (!has('explain')) add('explain', 'No explaining aloud in the last two weeks.',
      'Explaining is how you can tell understanding from a correct procedure, and it is the skill most needed to work with people and AI.');
    if (!has('why')) add('why', 'No "why does it work?" talk in the last two weeks.',
      'Fluency can hide misunderstanding until the numbers change shape.');
    const drills = count('sheet') + count('review');
    if (drills >= 4 && drills / recent.length >= 0.8) add('drill-heavy', 'Almost everything was sheets or reviews.',
      'Generated sheets build practice, not insight. Add a picture, a hand-chosen problem, or a talk about why.');
    if (!has('choice')) add('choice', 'The child has not chosen anything in two weeks.',
      'The plan is the parent\'s. Choice keeps curiosity in it.');
    if (!has('handpicked')) add('handpicked', 'No hand-chosen problem in two weeks.',
      'The best Kangaroo problems need a new idea; generated sets rarely do.');
    if (count('hint') > 0 && count('hint') > 2 * count('struggle')) add('hints', 'Hints outnumber times the child was left to struggle.',
      'Productive struggle is where the learning happens; a quick hint can take it away.');

    const withResult = recent.filter(e => e.result === 'shaky' || e.result === 'missed');
    if (withResult.length && withResult.every(e => !e.error)) add('error-kind', 'Mistakes are logged without their kind.',
      'A wrong answer has a pattern (borrowing, lining up, reading). The pattern tells you what to teach next.');
    for (const e of withResult) {
      const followed = entries.some(f => f.profile === profile && f !== e && f.topic && f.topic === e.topic &&
        days(e.date, f.date) > 0 && days(e.date, f.date) <= 3);
      if (e.topic && !followed && days(e.date, today) > 3) add('follow-' + e.topic + e.date, `"${e.topic}" was ${e.result} on ${e.date} with no follow-up within three days.`,
        'A shaky skill left alone is usually the one that slips. The planner adds a short review; log it here.');
    }
    if (!entries.some(e => isPage(e) && e.author === profile && inWindow(e))) add('kid-voice', 'No page in the child\'s own words in two weeks.',
      'The scrapbook is where the child says what they learned, found hard, or want next. Their words show understanding that marks cannot.');
    const low = recent.filter(e => e.mood === 'tired' || e.mood === 'upset').length;
    if (low >= 2) add('mood', `The child was tired or upset in ${low} sessions.`,
      'Check the load and the timing before the content. Timed or long sessions can build anxiety.');
    const judged = entries.filter(e => isAction(e) && e.profile === profile && e.verdict);
    for (const k of KINDS) {
      const mine = judged.filter(e => e.kind === k.id);
      const over = mine.filter(e => e.verdict === 'over').length;
      if (mine.length >= 3 && over / mine.length >= 0.5) add('over-' + k.id, `"${k.label}" is often judged overdone (${over} of ${mine.length}).`,
        'A pattern in your own verdicts is the clearest blind spot: do less of this.');
    }
    const missed = judged.filter(e => e.verdict === 'missed').length;
    if (missed >= 2) add('missed', `${missed} actions were judged missed opportunities.`,
      'Read their notes together: missed chances often share a cause (no time, no plan, the wrong moment).');
    return out;
  }

  // What the actions have done: counts by kind, verdicts, minutes, results.
  function summary(entries, profile) {
    entries = live(entries);
    const mine = entries.filter(e => isAction(e) && e.profile === profile);
    const byKind = KINDS.map(k => {
      const list = mine.filter(e => e.kind === k.id);
      const v = {};
      VERDICTS.forEach(x => { v[x.id] = list.filter(e => e.verdict === x.id).length; });
      return { id: k.id, label: k.label, count: list.length, minutes: list.reduce((m, e) => m + (Number(e.minutes) || 0), 0), verdicts: v };
    }).filter(k => k.count);
    const results = {};
    RESULTS.forEach(r => { results[r] = mine.filter(e => e.result === r).length; });
    return { total: mine.length, judged: mine.filter(e => e.verdict).length, byKind, results };
  }

  // Marks for the planner's log (schedule/progress.js): entries that have a topic and a result.
  function toProgress(entries, profile) {
    entries = live(entries);
    return entries.filter(e => isAction(e) && e.profile === profile && e.topic && e.result)
      .map(e => ({ date: e.date, topic: e.topic, result: e.result, minutes: Number(e.minutes) || undefined, note: e.note || '' }));
  }

  const api = { AUTHORS, PROMPTS, STICKERS, isAction, isPage, months, PROFILES, KINDS, RESULTS, ERRORS, MOODS, VERDICTS, REVISIT_AFTER, WINDOW, days, labelOf, revisitQueue, blindSpots, summary, toProgress };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKNotebook = api;
})(typeof self !== 'undefined' ? self : this);

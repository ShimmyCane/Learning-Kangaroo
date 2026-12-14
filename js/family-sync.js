/* Learning Kangaroo: the family database for the teaching notebook and the scrapbook.
   Offline first, like the reviews: everything is kept on the device, and when a family member is signed
   in it merges with the Family database (tables lkg_notebook, lkg_diary, lkg_profiles, lkg_checkins,
   see supabase/003_notebook_scrapbook.sql). Newest updated_at wins. Children are 'younger' and 'older';
   the pages map Joey and Roo to those tracks. No names are sent.
   Photos and drawings stay on the device (the image store); only the text and the page go to the database.
   Works in the browser (window.LKFamily). Needs the Supabase client, loaded from the CDN on first use. */
(function (root) {
  'use strict';

  var CFG = root.APP_CONFIG || {};
  var sb = null, session = null;
  var state = { state: 'device', message: 'Only on this device. Sign in to share it with the family.' };
  var listeners = [];

  function setState(st, msg) { state = { state: st, message: msg }; listeners.forEach(function (f) { f(state); }); }
  function onState(f) { listeners.push(f); f(state); }
  function withTimeout(p, ms) { ms = ms || CFG.timeoutMs || 8000; return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timed out')); }, ms); })]); }

  function loadClient() {
    if (sb) return Promise.resolve(sb);
    if (!CFG.url || !CFG.key) return Promise.reject(new Error('no database settings'));
    var ready = root.supabase ? Promise.resolve() : new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
      s.onload = res; s.onerror = function () { rej(new Error('could not load the database library (offline?)')); };
      document.head.appendChild(s);
    });
    return ready.then(function () { sb = root.supabase.createClient(CFG.url, CFG.key); return sb; });
  }

  // Local ids are not UUIDs when older; the database needs UUIDs.
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function uuid() {
    if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  }
  function ensureId(e) { if (!UUID.test(e.id || '')) e.id = uuid(); return e; }

  // Map a notebook action (device shape) to a lkg_notebook row, and back.
  var WHO = { joey: 'younger', roo: 'older' }, PROFILE = { younger: 'joey', older: 'roo' };
  function actionToRow(e) {
    return { id: ensureId(e).id, who: WHO[e.profile] || 'younger', entry_date: e.date, kind: e.kind, topic: e.topic || '',
      minutes: e.minutes == null || e.minutes === '' ? null : Number(e.minutes), result: e.result || '', error: e.error || '', mood: e.mood || '',
      note: e.note || '', verdict: e.verdict || '', verdict_note: e.verdictNote || '', verdict_date: e.verdictDate || null,
      deleted: !!e.deleted, updated_at: e.updatedAt || new Date().toISOString() };
  }
  function rowToAction(r) {
    return { id: r.id, profile: PROFILE[r.who] || 'joey', date: r.entry_date, kind: r.kind, topic: r.topic || '', minutes: r.minutes == null ? undefined : r.minutes,
      result: r.result || '', error: r.error || '', mood: r.mood || '', note: r.note || '', verdict: r.verdict || '', verdictNote: r.verdict_note || '',
      verdictDate: r.verdict_date || undefined, deleted: !!r.deleted, updatedAt: r.updated_at };
  }
  // Scrapbook text entry (device shape: type 'page') to lkg_diary, and back.
  function pageToRow(p) {
    return { id: ensureId(p).id, author: p.author === 'joey' || p.author === 'roo' ? 'child' : p.author, who: WHO[p.author] || '',
      entry_date: p.date, prompt: p.prompt || '', body: p.text || '', sticker: p.sticker || '', deleted: !!p.deleted, updated_at: p.updatedAt || new Date().toISOString() };
  }
  function rowToPage(r) {
    var author = r.author === 'child' ? (PROFILE[r.who] || 'joey') : r.author;
    return { id: r.id, type: 'page', author: author, date: r.entry_date, prompt: r.prompt || '', text: r.body || '', sticker: r.sticker || '', profile: r.author === 'child' ? PROFILE[r.who] : undefined, deleted: !!r.deleted, updatedAt: r.updated_at };
  }

  // Merge local and remote by id; newest updated_at wins; send what is only here or newer here.
  function mergeTable(sbTable, local, toRow, fromRow, onConflict) {
    return sbTable.select('*').then(function (res) {
      if (res.error) throw new Error(res.error.message);
      var remote = res.data || [], byId = {};
      local.forEach(function (x) { byId[ensureId(x).id] = x; });
      var upload = [];
      remote.forEach(function (r) {
        var l = byId[r.id];
        if (!l || (r.updated_at > (l.updatedAt || ''))) byId[r.id] = fromRow(r);
      });
      Object.keys(byId).forEach(function (id) {
        var l = byId[id], r = remote.find(function (x) { return x.id === id; });
        if (!r || (l.updatedAt || '') >= (r.updated_at || '')) upload.push(toRow(l));
      });
      var merged = Object.keys(byId).map(function (id) { return byId[id]; });
      if (!upload.length) return merged;
      return sbTable.upsert(upload, { onConflict: onConflict || 'id' }).then(function (u) {
        if (u.error) throw new Error(u.error.message);
        return merged;
      });
    });
  }

  function syncAll(stores) {
    if (!session) return Promise.reject(new Error('not signed in'));
    setState('busy', 'Syncing…');
    return loadClient().then(function (c) {
      return withTimeout(Promise.all([
        mergeTable(c.from('lkg_notebook'), stores.actions, actionToRow, rowToAction),
        mergeTable(c.from('lkg_diary'), stores.pages, pageToRow, rowToPage),
      ]));
    }).then(function (res) {
      setState('ok', 'Synced ' + new Date().toLocaleTimeString() + '.');
      return { actions: res[0], pages: res[1] };
    }).catch(function (e) { setState('error', 'Database: ' + e.message + '. Kept on this device.'); throw e; });
  }

  // Profiles and monthly check-ins: one row each.
  function saveProfile(who, p) {
    if (!session) return Promise.resolve(false);
    return loadClient().then(function (c) {
      return c.from('lkg_profiles').upsert({ who: who, pace: p.pace || '', learning_notes: p.learning_notes || '', next_focus: p.next_focus || '', updated_at: new Date().toISOString() }, { onConflict: 'who' });
    }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  function getProfiles() {
    if (!session) return Promise.resolve([]);
    return loadClient().then(function (c) { return c.from('lkg_profiles').select('*'); }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
  }
  function saveCheckin(who, month, c2) {
    if (!session) return Promise.resolve(false);
    return loadClient().then(function (c) {
      return c.from('lkg_checkins').upsert({ who: who, month: month, flags: c2.flags || [], noticed: c2.noticed || '', change_next: c2.change_next || '', updated_at: new Date().toISOString() }, { onConflict: 'who,month' });
    }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }

  // On-screen homework answers (maker): one row per child, week and item. Kid ids 'joey' and 'roo' map to
  // 'younger' and 'older'. answers: [{ id, correct, given }]. Upserts by who, week_no and item_id.
  function homeworkWho(kid) {
    var who = WHO[kid] || kid;
    return who === 'younger' || who === 'older' ? who : null;
  }
  function saveHomeworkAnswers(kid, week, answers) {
    if (!session) return Promise.resolve(false);
    var who = homeworkWho(kid), now = new Date().toISOString(), today = now.slice(0, 10);
    if (!who) return Promise.reject(new Error('unknown child'));
    var rows = (answers || []).map(function (a) {
      return { who: who, week_no: Number(week), item_id: String(a.id), correct: !!a.correct, given: String(a.given == null ? '' : a.given), entry_date: today, updated_at: now };
    });
    if (!rows.length) return Promise.resolve(true);
    return loadClient().then(function (c) {
      return c.from('lkg_homework_answers').upsert(rows, { onConflict: 'who,week_no,item_id' });
    }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  function getHomeworkAnswers(kid) {
    if (!session) return Promise.resolve([]);
    var who = homeworkWho(kid);
    if (!who) return Promise.reject(new Error('unknown child'));
    return loadClient().then(function (c) { return c.from('lkg_homework_answers').select('*').eq('who', who); }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
  }

  // Sign in with the family account (the same one the reviews use). Nothing is sent until then.
  // Notes for improvement (lkg_notes). Local notes and remote notes are merged by local_id; the newest updated_at wins.
  function syncNotes(local) {
    if (!session) return Promise.reject(new Error('not signed in'));
    var toRow = function (n) { return { local_id: n.id, note_text: n.text || '', page: n.page || '', version: n.version || '', note_date: n.date || null, status: n.status || 'open', updated_at: n.updated_at || new Date().toISOString() }; };
    var fromRow = function (r) { return { id: r.local_id, text: r.note_text || '', page: r.page || '', version: r.version || '', date: r.note_date || '', status: r.status || 'open', updated_at: r.updated_at }; };
    return loadClient().then(function (c) {
      return withTimeout(c.from('lkg_notes').select('*')).then(function (res) {
        if (res.error) throw new Error(res.error.message);
        var byId = {};
        (local || []).forEach(function (n) { byId[n.id] = Object.assign({ updated_at: new Date(0).toISOString() }, n); });
        (res.data || []).forEach(function (r) {
          var rn = fromRow(r), ln = byId[rn.id];
          if (!ln || (rn.updated_at || "") > (ln.updated_at || "")) byId[rn.id] = rn;
        });
        var merged = Object.keys(byId).map(function (k) { return byId[k]; });
        var upload = merged.filter(function (n) { var r = (res.data || []).find(function (x) { return x.local_id === n.id; }); return !r || (n.updated_at || "") > (r.updated_at || ""); }).map(toRow);
        if (!upload.length) return merged;
        return withTimeout(c.from('lkg_notes').upsert(upload, { onConflict: 'local_id' })).then(function (u) {
          if (u.error) throw new Error(u.error.message);
          return merged;
        });
      });
    });
  }
  function connect() {
    return loadClient().then(function (c) { return c.auth.getSession(); }).then(function (r) {
      session = r.data && r.data.session;
      setState(session ? 'ok' : 'device', session ? 'Signed in. Syncing…' : 'Only on this device. Sign in to share it with the family.');
      return !!session;
    }).catch(function (e) { setState('device', 'Database not reachable (' + e.message + '). Kept on this device.'); return false; });
  }
  function signIn(email, password) {
    return loadClient().then(function (c) { return c.auth.signInWithPassword({ email: email, password: password }); }).then(function (r) {
      if (r.error) throw new Error(r.error.message);
      session = r.data.session; setState('ok', 'Signed in.'); return true;
    });
  }
  // Sends a reset link. The same answer comes back whether or not the address has a login, so this cannot be used to check who is in the family.
  function resetPassword(email) {
    return loadClient().then(function (c) { return c.auth.resetPasswordForEmail(email); }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  // The display name for each track (table lkg_children). Only signed-in family accounts can read it.
  function getChildren() {
    return loadClient().then(function (c) { return c.from('lkg_children').select('who, display_name'); }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
  }
  // A submitted sheet: the answers and the pen strokes. Family accounts only (RLS).
  function saveSubmission(row) {
    return loadClient().then(function (c) { return c.from('lkg_submissions').insert(row); }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  function getSubmissions(who) {
    return loadClient().then(function (c) { return c.from('lkg_submissions').select('*').eq('who', who).order('created_at', { ascending: false }); }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
  }
  // A made sheet's version (the creator page): one row per version, in lkg_sheet_versions (supabase/010). Family accounts only (RLS).
  // Resolves false when not signed in, so the page keeps its device copy.
  function saveSheetVersion(row) {
    if (!session) return Promise.resolve(false);
    return loadClient().then(function (c) { return c.from('lkg_sheet_versions').insert(row); }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  // Feedback on a made sheet, kept against its code and version, in lkg_feedback (supabase/010). Family accounts only (RLS).
  function saveFeedback(row) {
    if (!session) return Promise.resolve(false);
    return loadClient().then(function (c) { return c.from('lkg_feedback').insert(row); }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  // Drawn scenes (pen strokes with a title). Family accounts only (RLS).
  function saveScene(row) {
    return loadClient().then(function (c) { return c.from('lkg_scenes').insert(row); }).then(function (r) { if (r.error) throw new Error(r.error.message); return true; });
  }
  function getScenes(who) {
    return loadClient().then(function (c) { return c.from('lkg_scenes').select('*').eq('who', who).order('created_at', { ascending: false }); }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
  }
  function signOut() {
    return loadClient().then(function (c) { return c.auth.signOut(); }).then(function () { session = null; setState('device', 'Only on this device.'); });
  }

  var api = { onState: onState, connect: connect, signIn: signIn, signOut: signOut, resetPassword: resetPassword, getChildren: getChildren, saveSubmission: saveSubmission, getSubmissions: getSubmissions, saveScene: saveScene, getScenes: getScenes, signedIn: function () { return !!session; },
    syncAll: syncAll, saveProfile: saveProfile, getProfiles: getProfiles, saveCheckin: saveCheckin,
    syncNotes: syncNotes, saveHomeworkAnswers: saveHomeworkAnswers, getHomeworkAnswers: getHomeworkAnswers,
    saveSheetVersion: saveSheetVersion, saveFeedback: saveFeedback,
    actionToRow: actionToRow, rowToAction: rowToAction, pageToRow: pageToRow, rowToPage: rowToPage, WHO: WHO, PROFILE: PROFILE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKFamily = api;
})(typeof self !== 'undefined' ? self : this);

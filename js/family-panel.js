/* Learning Kangaroo: the family panel shared by the teaching notebook and the scrapbook.
   Shows the sync status, sign-in for the family account, the profile for each child (pace and the
   parent's own words), and the monthly check-in with the blind spots read from the notebook.
   Everything is saved on the device first; sign in to share it with the family database.
   Children are Joey (younger) and Roo (older); the database only ever sees 'younger' and 'older'. */
(function (root) {
  'use strict';

  var N = root.LKNotebook, F = root.LKFamily;
  var NB = 'lkg.notebook.v1', PROF = 'lkg.profiles.v1', CHECK = 'lkg.checkins.v1';
  var KIDS = [{ who: 'younger', profile: 'joey', label: 'Joey (younger)' }, { who: 'older', profile: 'roo', label: 'Roo (older)' }];
  var PACES = [['', 'Not set'], ['quicker', 'Quicker: picks things up fast'], ['steady', 'Steady'], ['deliberate', 'Deliberate: wants to get it right']];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function read(key, dflt) { try { return JSON.parse(localStorage.getItem(key)) || dflt; } catch (e) { return dflt; } }
  function write(key, v) { localStorage.setItem(key, JSON.stringify(v)); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function monthOf(d) { return (d || today()).slice(0, 7); }
  var timer = 0;

  // Notebook and scrapbook share one list on this device; a change is kept and synced soon after.
  root.lkgSaved = function () {
    var entries = read(NB, { entries: [] }).entries;
    entries.forEach(function (e) { if (!e.updatedAt) e.updatedAt = new Date().toISOString(); });
    write(NB, { entries: entries });
    if (F.signedIn()) { clearTimeout(timer); timer = setTimeout(sync, 800); }
  };

  function panelHtml() {
    return '<section class="sec" style="margin:18px 0">' +
      '<h2>Family and sharing</h2>' +
      '<p id="fpState" style="margin:0 0 8px"></p>' +
      '<div id="fpSignin" class="row" hidden><input id="fpEmail" type="email" autocomplete="username" placeholder="Family email" style="font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px 8px">' +
        '<input id="fpPass" type="password" autocomplete="current-password" placeholder="Password" style="font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px 8px">' +
        '<button class="btn go" type="button" id="fpIn">Sign in</button></div>' +
      '<div class="row"><button class="btn" type="button" id="fpSync" hidden>Sync now</button><button class="btn" type="button" id="fpOut" hidden>Sign out</button></div>' +
      '<h3 style="font:24px var(--hand);margin:14px 0 4px">Profiles: how each child learns</h3>' +
      '<p class="muted" style="margin:0 0 6px">Your own words. Used to set the pace and what to try next; never shared outside the family.</p>' +
      KIDS.map(function (k) {
        return '<div class="prof" data-who="' + k.who + '" style="border:2px dashed #d9cdb0;border-radius:12px;padding:8px 10px;margin:8px 0"><b>' + esc(k.label) + '</b>' +
          '<label style="display:block;margin-top:4px">Pace <select class="pace" style="font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:4px 8px">' +
          PACES.map(function (p) { return '<option value="' + p[0] + '">' + esc(p[1]) + '</option>'; }).join('') + '</select></label>' +
          '<label style="display:block;margin-top:6px">How they learn <textarea class="notes" rows="2" style="width:100%;font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px"></textarea></label>' +
          '<label style="display:block;margin-top:6px">Next focus <textarea class="focus" rows="1" style="width:100%;font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px"></textarea></label>' +
          '<button class="btn" type="button" data-saveprof="' + k.who + '" style="margin-top:6px">Save profile</button></div>';
      }).join('') +
      '<h3 style="font:24px var(--hand);margin:14px 0 4px">Monthly check-in</h3>' +
      '<p class="muted" style="margin:0 0 6px">Once a month: the blind spots from the notebook, and what to change. A few lines is enough.</p>' +
      '<div class="row"><label>Child <select id="fpWho" style="font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:4px 8px">' + KIDS.map(function (k) { return '<option value="' + k.who + '">' + esc(k.label) + '</option>'; }).join('') + '</select></label>' +
        '<label>Month <input id="fpMonth" type="month" value="' + monthOf() + '" style="font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:4px 8px"></label></div>' +
      '<div id="fpSpots"></div>' +
      '<label style="display:block;margin-top:6px">What I noticed <textarea id="fpNoticed" rows="2" style="width:100%;font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px"></textarea></label>' +
      '<label style="display:block;margin-top:6px">What I will change next <textarea id="fpChange" rows="2" style="width:100%;font:16px system-ui;border:2px solid var(--ink);border-radius:10px;padding:6px"></textarea></label>' +
      '<div class="row"><button class="btn go" type="button" id="fpSaveCheck">Save check-in</button><span class="muted" id="fpCheckMsg"></span></div>' +
      '</section>';
  }

  function status(st) { $('fpState').textContent = st.message; }
  function showAuth() {
    var on = F.signedIn();
    $('fpSignin').hidden = on; $('fpSync').hidden = !on; $('fpOut').hidden = !on;
  }

  function sync() {
    var store = read(NB, { entries: [] });
    var actions = store.entries.filter(function (e) { return !e.type || e.type === 'action'; });
    var pages = store.entries.filter(function (e) { return e.type === 'page'; });
    var before = store.entries.length;
    var legacy = store.entries.filter(function (e) { return !/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(e.id || ''); }).length;
    return F.syncAll({ actions: actions, pages: pages }).then(function (res) {
      var merged = res.actions.concat(res.pages);
      write(NB, { entries: merged });
      if (merged.length !== before || legacy) { $('fpState').textContent = 'New entries from the family. Reloading…'; setTimeout(function () { location.reload(); }, 600); }
    }).catch(function () { /* the database message is shown by the sync state */ });
  }

  // Profiles: the device keeps them too, so the page works without signing in.
  function loadProfiles() {
    var local = read(PROF, {});
    document.querySelectorAll('.prof').forEach(function (box) {
      var p = local[box.dataset.who] || {};
      box.querySelector('.pace').value = p.pace || '';
      box.querySelector('.notes').value = p.learning_notes || '';
      box.querySelector('.focus').value = p.next_focus || '';
    });
    if (F.signedIn()) F.getProfiles().then(function (rows) {
      rows.forEach(function (r) {
        var box = document.querySelector('.prof[data-who="' + r.who + '"]'); if (!box) return;
        box.querySelector('.pace').value = r.pace || ''; box.querySelector('.notes').value = r.learning_notes || ''; box.querySelector('.focus').value = r.next_focus || '';
      });
    }).catch(function () {});
  }
  function saveProfile(who) {
    var box = document.querySelector('.prof[data-who="' + who + '"]');
    var p = { pace: box.querySelector('.pace').value, learning_notes: box.querySelector('.notes').value.trim(), next_focus: box.querySelector('.focus').value.trim(), updated_at: new Date().toISOString() };
    var local = read(PROF, {}); local[who] = p; write(PROF, local);
    if (F.signedIn()) F.saveProfile(who, p).then(function () { box.querySelector('[data-saveprof]').textContent = 'Saved to the family'; setTimeout(function () { box.querySelector('[data-saveprof]').textContent = 'Save profile'; }, 1500); })
      .catch(function (e) { box.querySelector('[data-saveprof]').textContent = 'Saved on this device (' + e.message + ')'; });
    else box.querySelector('[data-saveprof]').textContent = 'Saved on this device';
  }

  // Monthly check-in: the blind spots read from the notebook, plus what the parent noticed and will change.
  function spots() {
    var who = $('fpWho').value, kid = KIDS.find(function (k) { return k.who === who; });
    var entries = read(NB, { entries: [] }).entries;
    var list = N.blindSpots(entries, kid.profile, today());
    $('fpSpots').innerHTML = list.length ? list.map(function (s) { return '<div style="border-left:6px solid var(--coral-dark);background:var(--paper);border-radius:8px;padding:6px 10px;margin:6px 0"><b>' + esc(s.text) + '</b><br><small>' + esc(s.why) + '</small></div>'; }).join('')
      : '<p class="muted">No blind spots read for this child in the last two weeks.</p>';
    var saved = read(CHECK, {})[who + '|' + $('fpMonth').value] || {};
    $('fpNoticed').value = saved.noticed || ''; $('fpChange').value = saved.change_next || '';
  }
  function saveCheck() {
    var who = $('fpWho').value, month = $('fpMonth').value + '-01';
    var c = { noticed: $('fpNoticed').value.trim(), change_next: $('fpChange').value.trim(), flags: [], month: month };
    var kid = KIDS.find(function (k) { return k.who === who; });
    c.flags = N.blindSpots(read(NB, { entries: [] }).entries, kid.profile, today()).map(function (s) { return s.id; });
    var local = read(CHECK, {}); local[who + '|' + $('fpMonth').value] = c; write(CHECK, local);
    if (F.signedIn()) F.saveCheckin(who, month, c).then(function () { $('fpCheckMsg').textContent = 'Saved to the family.'; })
      .catch(function (e) { $('fpCheckMsg').textContent = 'Saved on this device (' + e.message + ')'; });
    else $('fpCheckMsg').textContent = 'Saved on this device.';
  }

  // Mount: after the page's own content, before its script ends.
  var mount = $('familyPanel'); if (!mount) return;
  mount.innerHTML = panelHtml();
  F.onState(status); showAuth(); loadProfiles(); spots();
  $('fpIn').addEventListener('click', function () {
    F.signIn($('fpEmail').value.trim(), $('fpPass').value).then(function () { showAuth(); $('fpPass').value = ''; return sync(); })
      .catch(function (e) { $('fpState').textContent = 'Could not sign in: ' + e.message; });
  });
  $('fpSync').addEventListener('click', sync);
  $('fpOut').addEventListener('click', function () { F.signOut().then(showAuth); });
  mount.addEventListener('click', function (e) { var b = e.target.closest('[data-saveprof]'); if (b) saveProfile(b.dataset.saveprof); });
  $('fpWho').addEventListener('change', spots); $('fpMonth').addEventListener('change', spots);
  $('fpSaveCheck').addEventListener('click', saveCheck);
  F.connect().then(function (on) { showAuth(); if (on) sync().then(loadProfiles); });
})(typeof self !== 'undefined' ? self : this);

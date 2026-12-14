/* Learning Kangaroo: the settings sections every page shares.
   Basic info · options (the page's own) · notes for improvement (with the page and a status) · version tracker.
   The database log-in stays in the drawer that app.js builds. Pages without that drawer get one from mount().
   Notes are kept on this device (localStorage) until the database step. Works in the browser (window.LKSettings). */
(function (root) {
  // Where the site's folder is, from this script's own address (so links work from any folder).
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/js\/settings\.js.*$/, '');
  "use strict";
  const KEY = "lk.notes.v1";
  const STATUSES = [["open", "Open"], ["done", "Done"], ["archived", "Archived"]];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage full or blocked: the note is shown but not kept */ } };
  const versions = () => root.LK_VERSIONS || [];
  const current = () => versions()[0] || { version: "unknown", date: "" };
  const pageName = () => decodeURIComponent(location.pathname.split("/").slice(-2).join("/") || "index.html");
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // The sections, as HTML. `options` is the page's own options (HTML), if any.
  function html(options) {
    const v = current();
    const notes = load();
    const open = notes.filter(n => n.status === "open").length;
    const closed = notes.filter(n => n.status === "done").length;
    return `
      <h3>Basic info</h3>
      <ul class="plain">
        <li><b>Page</b> ${esc(document.title)} <small>(${esc(pageName())})</small></li>
        <li><b>Version</b> ${esc(v.version)} · ${esc(v.date)}</li>
        <li><b>Stored</b> on this device</li>
      </ul>
      ${options ? `<h3>Options</h3><div class="lk-options">${options}</div>` : ""}
      <h3>Notes for improvement <small data-lk="counts">${open} open · ${closed} closed</small></h3>
      <form class="lk-note" data-lk="note-form">
        <textarea id="lkNoteText" rows="3" placeholder="What would make this page better?" aria-label="Note"></textarea>
        <button class="btn" type="submit">Save note</button>
      </form>
      <div class="lk-filter">
        <label>Show <select data-lk="filter"><option value="all">all</option>${STATUSES.map(([s, t]) => `<option value="${s}"${s === "open" ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      </div>
      <div class="lk-sync"><button type="button" class="btn quiet" data-lk="sync">Sync notes</button> <small data-lk="sync-msg"></small></div>
      <ul class="plain lk-notes" data-lk="notes"></ul>
      <details class="lk-closed"><summary>Closed notes <small data-lk="closed-count">${closed}</small></summary><ul class="plain" data-lk="closed"></ul></details>
      <h3>Version tracker</h3>
      <ul class="plain">${versions().slice(0, 8).map(x => `<li><b>${esc(x.version)}</b> · ${esc(x.date)} · ${esc(x.page)}<br><small>${esc(x.summary)}</small></li>`).join("")}</ul>
      <h3>Earlier versions and retired worksheets</h3>
      <ul class="plain">
        <li><a href="${BASE}archive/v1-2026-12-13/index.html">Version 1 · the site before the reimagining (13 Dec)</a></li>
        <li><a href="${BASE}archive/README.md">Retired worksheets and earlier versions</a></li>
        <li><a href="${BASE}archive/prototype-2026-12-14/">Prototypes (14 Dec)</a></li>
        <li><a href="${BASE}archive/notes-2026-12-14/">Older design notes (14 Dec)</a></li>
      </ul>`;
  }

  // Sends the notes to the database and takes back the merged list. Only when signed in; otherwise the notes stay on this device.
  function syncIfSigned(scope, explicit) {
    const msg = scope && scope.querySelector('[data-lk="sync-msg"]');
    const say = t => { if (msg) msg.textContent = t; };
    if (!root.LKFamily || !root.LKFamily.signedIn || !root.LKFamily.signedIn()) { if (explicit) say("Sign in first (the database section). Kept on this device."); return; }
    say("Syncing…");
    root.LKFamily.syncNotes(load()).then(merged => { save(merged); if (scope._lkDraw) scope._lkDraw(); const m2 = scope.querySelector('[data-lk="sync-msg"]'); if (m2) m2.textContent = "Synced " + new Date().toLocaleTimeString() + "."; })
      .catch(err => say("Not synced: " + err.message + ". Kept on this device."));
  }

  // Makes the notes list and wires the form, the filter and the status buttons inside `scope`.
  function wire(scope) {
    if (!scope) return;
    const list = scope.querySelector('[data-lk="notes"]');
    const filter = scope.querySelector('[data-lk="filter"]');
    const counts = scope.querySelector('[data-lk="counts"]');
    const closedList = scope.querySelector('[data-lk="closed"]');
    const closedCount = scope.querySelector('[data-lk="closed-count"]');
    const draw = () => {
      const want = filter ? filter.value : "all";
      const all = load();
      const openN = all.filter(n => n.status === "open").length, doneN = all.filter(n => n.status === "done").length;
      if (counts) counts.textContent = openN + " open · " + doneN + " closed";
      if (closedCount) closedCount.textContent = String(doneN);
      if (closedList) closedList.innerHTML = all.filter(n => n.status === "done").map(n => `
        <li class="lk-note-item" data-id="${esc(n.id)}"><div><b>${esc(n.page)}</b> <small>closed · ${esc(n.date)}</small></div><div>${esc(n.text)}</div><div class="links"><button type="button" class="btn quiet" data-status="open" data-id="${esc(n.id)}">Reopen</button></div></li>`).join("") || "<li><small>No closed notes yet.</small></li>";
      const notes = all.filter(n => want === "all" || n.status === want);
      list.innerHTML = notes.length ? notes.map(n => `
        <li class="lk-note-item" data-id="${esc(n.id)}">
          <div><b>${esc(n.page)}</b> <small>${esc(n.date)} · v${esc(n.version)}</small></div>
          <div>${esc(n.text)}</div>
          <div class="links">${STATUSES.map(([s, t]) => `<button type="button" class="btn${n.status === s ? " ok" : " quiet"}" data-status="${s}" data-id="${esc(n.id)}">${t}</button>`).join("")}</div>
        </li>`).join("") : "<li><small>No notes here yet.</small></li>";
    };
    scope.querySelector('[data-lk="note-form"]').addEventListener("submit", e => {
      e.preventDefault();
      const ta = scope.querySelector("#lkNoteText"), text = ta.value.trim();
      if (!text) return;
      const notes = load();
      const now = new Date().toISOString();
      notes.unshift({ id: uid(), text, page: pageName(), version: current().version, date: now.slice(0, 10), status: "open", updated_at: now });
      save(notes); ta.value = ""; draw(); syncIfSigned(scope);
      const count = scope.querySelector(".lk-notes-count"); if (count) count.textContent = "";
    });
    if (filter) filter.addEventListener("change", draw);
    const msg = scope.querySelector('[data-lk="sync-msg"]');
    const say = t => { if (msg) msg.textContent = t; };
    const syncBtn = scope.querySelector('[data-lk="sync"]');
    if (syncBtn) syncBtn.addEventListener("click", () => syncIfSigned(scope, true));
    list.addEventListener("click", e => {
      const b = e.target.closest("button[data-status]"); if (!b) return;
      const now = new Date().toISOString();
      const notes = load().map(n => n.id === b.dataset.id ? Object.assign({}, n, { status: b.dataset.status, updated_at: now }) : n);
      save(notes); draw(); syncIfSigned(scope);
    });
    draw();
    scope._lkDraw = draw;
    if (closedList) closedList.addEventListener("click", e => {
      const b = e.target.closest("button[data-status]"); if (!b) return;
      const now = new Date().toISOString();
      const notes = load().map(n => n.id === b.dataset.id ? Object.assign({}, n, { status: b.dataset.status, updated_at: now }) : n);
      save(notes); draw(); syncIfSigned(scope);
    });
  }

  // For pages with no settings drawer yet: a gear and a drawer with the same sections.
  function mount(options) {
    if (document.getElementById("gear")) return;
    document.body.insertAdjacentHTML("beforeend", `
      <button class="gear noprint" id="gear" aria-label="Settings">⚙️</button>
      <div class="drawer noprint" id="drawer" hidden>
        <h2>Settings</h2>
        <div id="lkSettingsBody">${html(options)}</div>
        <h3>Database</h3>
        <p><small id="lkDbState">Checking the login…</small></p>
        <p><small>One login for every page. Sign in once here and every page uses it.</small></p>
        <form id="lkSignForm" class="lkSignForm" autocomplete="on">
          <label><small>Email</small><br><input type="email" id="lkSignEmail" autocomplete="username" required style="width:100%"></label>
          <label><small>Password</small><br><input type="password" id="lkSignPass" autocomplete="current-password" required style="width:100%"></label>
          <p><button class="btn mint" type="submit" id="lkSignIn">Sign in</button> <button class="btn quiet" type="button" id="lkReset">Forgot password</button></p>
        </form>
        <p><button class="btn" type="button" id="lkSignOut" hidden>Sign out</button></p>
        <p><small id="lkSignMsg" role="status"></small></p>
      </div>`);
    const drawer = document.getElementById("drawer");
    document.getElementById("gear").addEventListener("click", () => { drawer.hidden = !drawer.hidden; if (!drawer.hidden) refresh(drawer); });
    const dbState = document.getElementById("lkDbState");
    const form = document.getElementById("lkSignForm");
    const outBtn = document.getElementById("lkSignOut");
    const msg = document.getElementById("lkSignMsg");
    const signedIn = () => !!(root.LKFamily && root.LKFamily.signedIn && root.LKFamily.signedIn());
    const showState = () => {
      const on = signedIn();
      if (dbState) dbState.textContent = on ? "Signed in: the same login as the other pages." : "Not signed in. Notes stay on this device until you sign in.";
      if (form) form.hidden = on;
      if (outBtn) outBtn.hidden = !on;
    };
    if (root.LKFamily && root.LKFamily.connect) root.LKFamily.connect().then(showState, () => { if (dbState) dbState.textContent = "Database not reachable. Notes stay on this device."; }); else showState();
    if (form) form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("lkSignEmail").value.trim();
      const pass = document.getElementById("lkSignPass").value;
      if (msg) msg.textContent = "Signing in…";
      try {
        await root.LKFamily.signIn(email, pass);
        // Confirmation check: a real read and write of the notes table, so we know the database answers for this login.
        await root.LKFamily.syncNotes(load());
        document.getElementById("lkSignPass").value = "";
        if (msg) msg.textContent = "Signed in and checked: the database answered and your notes are saved there.";
      } catch (err) {
        const m = String(err.message || "");
        if (/invalid login/i.test(m)) { if (msg) msg.textContent = "That email or password is not right. Check both. If you have forgotten the password, press Forgot password."; }
        else if (/no database settings/i.test(m)) { if (msg) msg.textContent = "This page has no database settings, so it cannot sign in. Try the home page, or ask for the page to be updated."; }
        else if (/fetch|network|timed out|could not load/i.test(m)) { if (msg) msg.textContent = "Could not reach the database. Check the connection and try again."; }
        else { if (msg) msg.textContent = "Could not sign in: " + m + "."; }
      }
      showState();
    });
    const resetBtn = document.getElementById("lkReset");
    if (resetBtn) resetBtn.addEventListener("click", async () => {
      const email = document.getElementById("lkSignEmail").value.trim();
      if (!email) { if (msg) msg.textContent = "Type the email first, then press Forgot password."; return; }
      try {
        await root.LKFamily.resetPassword(email);
        if (msg) msg.textContent = "If that email has a login, a reset link is on its way. Check the inbox and spam.";
      } catch (err) {
        if (msg) msg.textContent = "Could not send the reset link right now. Try again later.";
      }
    });
    if (outBtn) outBtn.addEventListener("click", async () => {
      try { await root.LKFamily.signOut(); if (msg) msg.textContent = "Signed out. Notes stay on this device."; }
      catch (err) { if (msg) msg.textContent = "Could not sign out: " + err.message; }
      showState();
    });
    wire(drawer);
  }

  // Called when a drawer opens: when signed in, pull the notes (and their closed status) from the database. Silent otherwise.
  function refresh(scope) { if (scope) syncIfSigned(scope, false); }
  root.LKSettings = { html, wire, mount, load, save, STATUSES, refresh };
})(typeof self !== "undefined" ? self : this);

/* Learning Kangaroo: the settings sections every page shares.
   Basic info · options (the page's own) · notes for improvement (with the page and a status) · version tracker.
   The database log-in stays in the drawer that app.js builds. Pages without that drawer get one from mount().
   Notes are kept on this device (localStorage) until the database step. Works in the browser (window.LKSettings). */
(function (root) {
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
    return `
      <h3>Basic info</h3>
      <ul class="plain">
        <li><b>Page</b> ${esc(document.title)} <small>(${esc(pageName())})</small></li>
        <li><b>Version</b> ${esc(v.version)} · ${esc(v.date)}</li>
        <li><b>Stored</b> on this device</li>
      </ul>
      ${options ? `<h3>Options</h3><div class="lk-options">${options}</div>` : ""}
      <h3>Notes for improvement <small>${open} open</small></h3>
      <form class="lk-note" data-lk="note-form">
        <textarea id="lkNoteText" rows="3" placeholder="What would make this page better?" aria-label="Note"></textarea>
        <button class="btn" type="submit">Save note</button>
      </form>
      <div class="lk-filter">
        <label>Show <select data-lk="filter"><option value="all">all</option>${STATUSES.map(([s, t]) => `<option value="${s}">${t}</option>`).join("")}</select></label>
      </div>
      <div class="lk-sync"><button type="button" class="btn quiet" data-lk="sync">Sync notes</button> <small data-lk="sync-msg"></small></div>
      <ul class="plain lk-notes" data-lk="notes"></ul>
      <h3>Version tracker</h3>
      <ul class="plain">${versions().slice(0, 8).map(x => `<li><b>${esc(x.version)}</b> · ${esc(x.date)} · ${esc(x.page)}<br><small>${esc(x.summary)}</small></li>`).join("")}</ul>`;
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
    const draw = () => {
      const want = filter ? filter.value : "all";
      const notes = load().filter(n => want === "all" || n.status === want);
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
        <p><small>One login for every page. To sign in, use the settings on the sheet, notebook or past pages.</small></p>
      </div>`);
    const drawer = document.getElementById("drawer");
    document.getElementById("gear").addEventListener("click", () => { drawer.hidden = !drawer.hidden; });
    const dbState = document.getElementById("lkDbState");
    const showState = () => { if (dbState) dbState.textContent = root.LKFamily && root.LKFamily.signedIn() ? "Signed in: the same login as the other pages." : "Not signed in. Notes stay on this device until you sign in."; };
    if (root.LKFamily && root.LKFamily.connect) root.LKFamily.connect().then(showState, () => { if (dbState) dbState.textContent = "Database not reachable. Notes stay on this device."; }); else showState();
    wire(drawer);
  }

  root.LKSettings = { html, wire, mount, load, save, STATUSES };
})(typeof self !== "undefined" ? self : this);

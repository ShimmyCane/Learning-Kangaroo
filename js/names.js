/* Learning Kangaroo: shows each child's name where a page marks it with data-child="younger" or data-child="older".
   The names are in the family database (table lkg_children), never in the repo. When not signed in, the page keeps
   the track labels that are written in the markup (Joey for younger, Roo for older). Works in the browser. */
(function (root) {
  "use strict";
  function apply(names) {
    document.querySelectorAll("[data-child]").forEach(function (el) {
      var who = el.getAttribute("data-child");
      if (names[who]) el.textContent = names[who];
    });
  }
  async function run() {
    if (!root.LKFamily) return;
    try {
      await LKFamily.connect();
      if (!LKFamily.signedIn()) return;
      var rows = await LKFamily.getChildren();
      var names = {};
      rows.forEach(function (r) { if (r.display_name) names[r.who] = r.display_name; });
      apply(names);
      root.LKNames = names;
    } catch (e) { /* offline or not signed in: keep the track labels */ }
  }
  root.LKNames = root.LKNames || {};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})(typeof self !== "undefined" ? self : this);

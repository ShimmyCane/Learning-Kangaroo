/* Learning Kangaroo: a drawing layer for a worksheet page. The child sketches and marks up on the sheet itself,
   with a finger or a pen. Off by default, so taps reach the question. Strokes are kept as shape only:
   nothing is stored or sent. Works in the browser (window.LKInk). */
(function (root) {
  "use strict";
  function attach(host) {
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const c = document.createElement("canvas");
    c.className = "ink";
    c.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;z-index:5;touch-action:none;pointer-events:none;";
    host.appendChild(c);
    const strokes = [];
    let cur = null, active = false;
    function redraw() {
      const g = c.getContext("2d");
      g.clearRect(0, 0, c.width, c.height);
      g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#3b3248"; g.lineWidth = 6;
      strokes.forEach(function (s) {
        g.beginPath();
        s.forEach(function (p, i) { const x = p.x * c.width, y = p.y * c.height; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
        g.stroke();
      });
    }
    function resize() {
      const r = host.getBoundingClientRect();
      c.width = Math.max(1, Math.round(r.width * 2)); c.height = Math.max(1, Math.round(r.height * 2));
      redraw();
    }
    function norm(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; }
    c.addEventListener("pointerdown", function (e) { if (!active) return; cur = [norm(e)]; strokes.push(cur); c.setPointerCapture(e.pointerId); e.preventDefault(); });
    c.addEventListener("pointermove", function (e) { if (!cur) return; cur.push(norm(e)); redraw(); });
    const end = function () { cur = null; };
    c.addEventListener("pointerup", end);
    c.addEventListener("pointercancel", end);
    window.addEventListener("resize", resize);
    resize();
    return {
      setActive: function (on) { active = !!on; c.style.pointerEvents = active ? "auto" : "none"; },
      clear: function () { strokes.length = 0; redraw(); }
    };
  }
  root.LKInk = { attach: attach };
})(typeof self !== "undefined" ? self : this);

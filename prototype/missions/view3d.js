'use strict';
/* The missions as things you can turn over: blocks, folded paper, puzzle pieces and twins. Data comes from missions.js. */
(() => {
  const D = MISSIONS.data, S = SOLVE, $ = id => document.getElementById(id);
  const COLOURS = [0xf2a7a0, 0x9fc6ec, 0xa9dab0, 0xf6d37a, 0xc9b5ea];
  const INK = 0x3a3048;
  const holder = $('view');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }
  catch (e) { holder.textContent = 'This device cannot show 3D.'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  holder.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfffdf7);
  const camera = new THREE.PerspectiveCamera(22, 1, .1, 500);
  scene.add(new THREE.AmbientLight(0xffffff, .62));
  const sun = new THREE.DirectionalLight(0xffffff, .5); sun.position.set(2, 5, 3); scene.add(sun);
  const world = new THREE.Group(); scene.add(world);

  /* Turning: one finger or the mouse turns, two fingers or the wheel zoom. */
  const look = { turn: Math.PI / 4, tilt: .615, far: 20, at: new THREE.Vector3() };
  let goal = null, span = 8;
  const fingers = new Map();
  let pinch = 0;
  const el = renderer.domElement;
  el.addEventListener('pointerdown', e => { fingers.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); goal = null; pinch = 0; });
  el.addEventListener('pointermove', e => {
    const was = fingers.get(e.pointerId);
    if (!was) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 1) {
      look.turn -= (e.clientX - was[0]) * .01;
      look.tilt = Math.max(-1.55, Math.min(1.5695, look.tilt + (e.clientY - was[1]) * .01));
    } else {
      const [a, b] = [...fingers.values()], now = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoom(pinch / now);
      pinch = now;
    }
  });
  ['pointerup', 'pointercancel'].forEach(k => el.addEventListener(k, e => { fingers.delete(e.pointerId); pinch = 0; }));
  el.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.08 : .93); }, { passive: false });
  const zoom = k => { look.far = Math.max(span * 1.2, Math.min(span * 8, look.far * k)); };
  function frame(width, centre) {
    span = width;
    look.at.set(...centre);
    const narrow = Math.min(1, camera.aspect || 1);
    look.far = width / (2 * Math.tan(camera.fov * Math.PI / 360)) / narrow * 1.15;
  }

  /* Building blocks of the pictures. */
  const flat = (colour, more) => new THREE.MeshLambertMaterial(Object.assign({ color: colour, side: THREE.DoubleSide }, more));
  const inkLine = new THREE.LineBasicMaterial({ color: INK });
  function block(x, y, z, colour, more, w = 1, h = 1, d = 1) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, flat(colour, more));
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), more && more.transparent ? new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: .25 }) : inkLine));
    m.position.set(x, y, z);
    return m;
  }
  // A piece made of squares, centred on its own middle.
  function piece(cells, colour) {
    const g = new THREE.Group();
    const cx = cells.reduce((s, c) => s + c[0], 0) / cells.length, cz = cells.reduce((s, c) => s + c[1], 0) / cells.length;
    const has = (c, r) => cells.some(p => p[0] === c && p[1] === r);
    const edges = [];
    cells.forEach(([c, r]) => {
      const x = c - cx, z = r - cz;
      const cube = new THREE.Mesh(new THREE.BoxGeometry(1, .45, 1), flat(colour));
      cube.position.set(x, 0, z); g.add(cube);
      [.226, -.226].forEach(y => [[0, -1, -.5, -.5, .5, -.5], [0, 1, -.5, .5, .5, .5], [-1, 0, -.5, -.5, -.5, .5], [1, 0, .5, -.5, .5, .5]].forEach(([dc, dr, a, b, c2, d]) => {
        if (!has(c + dc, r + dr)) edges.push(x + a, y, z + b, x + c2, y, z + d);
      }));
    });
    const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.Float32BufferAttribute(edges, 3));
    g.add(new THREE.LineSegments(eg, inkLine));
    g.userData.home = new THREE.Vector3(cx, 0, cz);
    return g;
  }

  /* One scene per tab: build(choice) returns { choices, steps, set(t), extras, say }. */
  const ease = t => t * t * (3 - 2 * t);
  const clamp = t => Math.max(0, Math.min(1, t));

  function blocks(which) {
    const map = D.TOWERS[which], rows = map.length, cols = map[0].length, top = Math.max(...map.flat());
    const all = [];
    map.forEach((row, r) => row.forEach((n, c) => { for (let z = 0; z < n; z++) all.push([c, z, r]); }));
    all.sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]);
    const cubes = all.map(([c, z, r]) => { const m = block(c, z + .5, r, [0xf2a7a0, 0x9fc6ec, 0xa9dab0, 0xc9b5ea][z]); world.add(m); return m; });
    const ghosts = new THREE.Group(); ghosts.visible = false; world.add(ghosts);
    map.forEach((row, r) => row.forEach((n, c) => { for (let z = n; z < top; z++) ghosts.add(block(c, z + .5, r, 0xffd866, { transparent: true, opacity: .35, depthWrite: false })); }));
    frame(Math.max(cols, rows, top) * 1.9, [(cols - 1) / 2, top / 2, (rows - 1) / 2]);
    return {
      choices: ['★', '★★', '★★★'], steps: all.length, start: all.length,
      set(t) {
        const n = t * all.length;
        cubes.forEach((m, i) => { const k = clamp(n - i); m.visible = k > 0; m.position.y = all[i][1] + .5 + (1 - ease(k)) * 3; });
        const count = Math.round(clamp(t) * all.length);
        $('say').textContent = t >= 1 ? `${all.length} blocks${ghosts.visible ? `, and ${ghosts.children.length} more to fill the box` : ''}.` : `${count} …`;
      },
      extras: [['Missing blocks', () => { ghosts.visible = !ghosts.visible; }]]
    };
  }

  const reflect = { right: ([x, y]) => [1 - x, y], up: ([x, y]) => [x, 1 - y], diag: ([x, y]) => [y, x] };
  const moving = { right: p => p[0] > .5, up: p => p[1] > .5, diag: p => p[1] > p[0] };
  const PAPERS = D.PUNCH.concat([D.BACKWARDS]);
  function paper(which) {
    const job = PAPERS[which], folds = job.folds, side = 6;
    const bits = folds[0] === 'diag' ? [[[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 1], [0, 1]]]
      : (folds.length === 2 ? [[0, 0], [.5, 0], [0, .5], [.5, .5]] : folds[0] === 'right' ? [[0, 0], [.5, 0]] : [[0, 0], [0, .5]]).map(([x, y]) => {
        const w = folds.includes('right') ? .5 : 1, h = folds.includes('up') ? .5 : 1;
        return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      });
    const open = D.unfold(folds, job.holes);
    const middle = poly => poly.reduce((s, p) => [s[0] + p[0] / poly.length, s[1] + p[1] / poly.length], [0, 0]);
    const inside = (p, poly) => { let yes = false; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) yes = !yes; }); return yes; };
    const parts = bits.map(poly => {
      const holes = open.filter(p => inside(p, poly));
      const rings = holes.map(([x, y]) => Array.from({ length: 20 }, (_, i) => [x + .035 * Math.cos(i * Math.PI / 10), y + .035 * Math.sin(i * Math.PI / 10)]));
      const make = (count, colour, fan) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
        g.setIndex(fan);
        const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: colour, side: THREE.DoubleSide }));
        m.frustumCulled = false; world.add(m); return m;
      };
      const fan = n => Array.from({ length: n - 2 }, (_, i) => [0, i + 1, i + 2]).flat();
      const sheet = make(poly.length, 0xfff3c4, fan(poly.length));
      const edge = new THREE.LineLoop(sheet.geometry.clone(), inkLine); edge.geometry.setIndex(null); edge.frustumCulled = false; world.add(edge);
      const dots = rings.map(r => [make(r.length, INK, fan(r.length)), make(r.length, INK, fan(r.length))]);
      return { poly, rings, sheet, edge, dots };
    });
    const write = (mesh, pts, lift) => {
      const a = mesh.geometry.attributes.position;
      pts.forEach((p, i) => a.setXYZ(i, (p[0] - .5) * side, p[2] * side + lift, (p[1] - .5) * side));
      a.needsUpdate = true;
    };
    // Where every point is, after `done` folds (a part fold is part way through its turn).
    function pose(done) {
      const state = parts.map(part => ({ h: 0, mid: middle(part.poly), pts: part.poly.map(p => [p[0], p[1], 0]), rings: part.rings.map(r => r.map(p => [p[0], p[1], 0])), up: 0 }));
      folds.forEach((f, i) => {
        const part = clamp(done - i), top = Math.max(...state.map(s => s.h)) + .006, a = ease(part) * Math.PI;
        state.forEach(s => {
          if (!moving[f](s.mid)) return;
          const bend = p => {
            const r = reflect[f]([p[0], p[1]]), hinge = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2], d = [p[0] - hinge[0], p[1] - hinge[1]], len = Math.hypot(d[0], d[1]), rel = p[2] - top;
            const nd = len * Math.cos(a) - rel * Math.sin(a), u = len ? [d[0] / len, d[1] / len] : [0, 0];
            const fallback = f === 'right' ? [1, 0] : f === 'up' ? [0, 1] : [-Math.SQRT1_2, Math.SQRT1_2];
            const v = len ? u : fallback;
            return [hinge[0] + v[0] * nd, hinge[1] + v[1] * nd, top + len * Math.sin(a) + rel * Math.cos(a)];
          };
          s.pts = s.pts.map(bend); s.rings = s.rings.map(r => r.map(bend));
          if (part > 0) { s.h = 2 * top - s.h; s.mid = reflect[f](s.mid); }
        });
      });
      return state;
    }
    look.turn = 0; look.tilt = 1.0;
    frame(side * 1.5, [0, .3, 0]);
    const n = folds.length;
    return {
      choices: ['Fold 1', 'Fold 2', 'Fold 3', 'Fold 4', 'Backwards'], steps: 2 * n + 1, start: 0, seconds: 1.5,
      set(t) {
        const s = t * (2 * n + 1), done = s <= n ? s : s <= n + 1 ? n : Math.max(0, 2 * n + 1 - s), punched = s >= n + .5;
        pose(done).forEach((p, i) => {
          const part = parts[i];
          write(part.sheet, p.pts, 0); write(part.edge, p.pts, .004);
          part.dots.forEach(([over, under], k) => { write(over, p.rings[k], .012); write(under, p.rings[k], -.012); over.visible = under.visible = punched; });
        });
        $('say').textContent = s < n ? 'Folding…' : s < n + 1 ? 'Punch!' : s < 2 * n + 1 ? 'Opening…' : `Open: ${open.length} holes.`;
      },
      extras: []
    };
  }

  const solutions = D.FIT.map(f => S.solve(f.shape, f.pieces));
  function pieces(which, way) {
    const f = D.FIT[which], target = S.parse(f.shape), found = solutions[which], answer = found[way % found.length];
    const cx = (Math.max(...target.map(c => c[0]))) / 2, cz = (Math.max(...target.map(c => c[1]))) / 2;
    target.forEach(([c, r]) => world.add(block(c - cx, -.36, r - cz, 0xe9e4f0, null, 1, .2, 1)));
    const made = answer.map((cells, i) => {
      const g = piece(cells, COLOURS[i]); world.add(g);
      const a = i / answer.length * Math.PI * 2 + .6, home = g.userData.home;
      return { g, end: new THREE.Vector3(home.x - cx, 0, home.z - cz), from: new THREE.Vector3(Math.cos(a) * 5.2, 0, Math.sin(a) * 5.2), spin: (i % 3 + 1) * Math.PI / 2 };
    });
    look.turn = 0; look.tilt = .95;
    frame(12, [0, 0, 0]);
    return {
      choices: ['Tree', 'Cat'], steps: made.length, start: 0,
      set(t) {
        const n = t * made.length;
        made.forEach((m, i) => {
          const k = ease(clamp(n - i));
          m.g.position.lerpVectors(m.from, m.end, k); m.g.position.y = Math.sin(k * Math.PI) * 2.4;
          m.g.rotation.y = (1 - k) * m.spin;
        });
        $('say').textContent = t >= 1 ? `Way ${way % found.length + 1} of ${found.length}.` : 'Watch each piece turn into place.';
      },
      extras: found.length > 1 ? [['Another way', () => show(which, way + 1)]] : []
    };
  }

  const SHARES = D.SHARE.concat([{ shape: D.SQUARE, k: 4 }]);
  const cuts = SHARES.map(q => S.twins(q.shape, q.k));
  function twins(which, way) {
    const found = cuts[which], parts = found[way % found.length];
    const target = S.parse(SHARES[which].shape);
    const cx = Math.max(...target.map(c => c[0])) / 2, cz = Math.max(...target.map(c => c[1])) / 2;
    const made = parts.map((cells, i) => {
      const g = piece(cells, COLOURS[i]); world.add(g);
      return { g, end: new THREE.Vector3(g.userData.home.x - cx, 0, g.userData.home.z - cz) };
    });
    look.turn = 0; look.tilt = 1.1;
    frame(9, [0, 0, 0]);
    return {
      choices: ['2 twins', '3 twins', '4 twins', 'Square'], steps: 2, start: 0,
      set(t) {
        made.forEach((m, i) => {
          const out = m.end.clone(); out.y = 0;
          if (out.lengthSq() < .01) out.set(i % 2 ? 1 : -1, 0, 0);
          m.g.position.copy(m.end).addScaledVector(out, ease(clamp(t * 2)) * 1.1);
          m.g.position.y = ease(clamp(t * 2 - 1)) * i * .7;
        });
        $('say').textContent = found.length > 1 ? `Way ${way % found.length + 1} of ${found.length}.` : 'Pull them apart and turn them: are they the same?';
      },
      extras: found.length > 1 ? [['Another way', () => show(which, way + 1)]] : []
    };
  }

  /* Tabs, choices, play and the slider. Animations play twice, then wait. */
  const TABS = { Blocks: blocks, Fold: paper, Pieces: pieces, Twins: twins };
  let tab = 'Blocks', now = null, t = 0, playing = false, rounds = 0, rest = 0;
  const button = (parent, label, run, on) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn' + (on ? ' on' : ''); b.textContent = label;
    b.addEventListener('click', run); parent.appendChild(b); return b;
  };
  function place(value) { t = value; $('time').value = Math.round(t * 1000); now.set(t); $('play').textContent = playing ? '❚❚' : '▶'; }
  function show(which = 0, way = 0, keepView = false) {
    world.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    world.clear();
    const view = { turn: look.turn, tilt: look.tilt, far: look.far };
    look.turn = Math.PI / 4; look.tilt = .615;
    now = TABS[tab](which, way);
    if (way && !keepView) Object.assign(look, view);
    goal = null;
    ['tabs', 'choices', 'extras', 'views'].forEach(id => { $(id).textContent = ''; });
    Object.keys(TABS).forEach(name => button($('tabs'), name, () => { tab = name; show(); }, name === tab));
    now.choices.forEach((label, i) => button($('choices'), label, () => show(i), i === which));
    now.extras.forEach(([label, run]) => button($('extras'), label, () => { run(); now && now.set(t); }));
    const home = { turn: look.turn, tilt: look.tilt };
    [['From the top', { turn: 0, tilt: 1.5695 }], ['From the front', { turn: 0, tilt: 0 }], ['Like the paper', home]].forEach(([label, to]) => button($('views'), label, () => { goal = to; }));
    playing = now.start < now.steps; rounds = 0; rest = 0;
    place(playing ? 0 : 1);
  }
  $('play').addEventListener('click', () => { playing = !playing; rounds = 0; rest = 0; place(t >= 1 ? 0 : t); });
  $('back').addEventListener('click', () => { playing = false; place(0); });
  $('time').addEventListener('input', () => { playing = false; place($('time').value / 1000); });

  function resize() {
    const w = holder.clientWidth, h = holder.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', () => { resize(); frame(span, look.at.toArray()); });
  let last = 0;
  function tick(ms) {
    const dt = Math.min(.05, (ms - last) / 1000); last = ms;
    if (playing) {
      if (t < 1) place(Math.min(1, t + dt / (now.steps * (now.seconds || .9) / (now.steps > 8 ? 2.5 : 1))));
      else if ((rest += dt) > 1.4) { rest = 0; if (++rounds < 2) place(0); else { playing = false; place(1); } }
    }
    if (goal) {
      look.turn += (goal.turn - look.turn) * .15; look.tilt += (goal.tilt - look.tilt) * .15;
      if (Math.abs(goal.turn - look.turn) + Math.abs(goal.tilt - look.tilt) < .002) { Object.assign(look, goal); goal = null; }
    }
    const c = Math.cos(look.tilt);
    camera.position.set(look.at.x + look.far * c * Math.sin(look.turn), look.at.y + look.far * Math.sin(look.tilt), look.at.z + look.far * c * Math.cos(look.turn));
    camera.lookAt(look.at);
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  resize(); show(); requestAnimationFrame(tick);
})();

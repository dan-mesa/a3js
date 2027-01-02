// The half of test.mjs that runs inside the page. Put there before the page's own code, it takes over the clock, so that a round of minutes is played in seconds and much the same way each time,
// and only the moments worth looking at are drawn: now and then, and whenever something is put out that has not been seen yet.
(() => {
  // ---- time and chance ----------------------------------------------------------------
  let now = 0, queue = new Map(), asked = 0, seed = 1; const STEP = 1000 / 60;
  performance.now = () => now; window.requestAnimationFrame = (f) => (queue.set(++asked, f), asked); window.cancelAnimationFrame = (i) => { queue.delete(i); };
  Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tick = () => { now += STEP; const due = queue; queue = new Map(); for (const f of due.values()) f(now); };

  // ---- what reached the screen ----------------------------------------------------------
  // The GPU says whether any part of a mesh got through to the picture: a shader that does not compile, or a thing left at the wrong place or behind the ground, gives nothing.
  const pieces = new Map(); let gl, looking = false;
  function watch(group, of) {
    let n = 0; group.traverse((m) => {
      if (!m.isMesh && !m.isPoints && !m.isLine) return; n++; if (pieces.has(m)) return;
      const p = { of, n, mesh: m, tries: 0, next: 0, kind: m.material.vertexShader + m.material.fragmentShader, own: Object.keys(m.material.uniforms ?? {}).slice(-6), drawn: 0, seen: 0, asked: [] }, before = m.onBeforeRender, after = m.onAfterRender; pieces.set(m, p);
      m.onBeforeRender = function (...a) { before.apply(this, a); if (!looking) return; p.now = gl.createQuery(); gl.beginQuery(gl.ANY_SAMPLES_PASSED, p.now); };
      m.onAfterRender = function (...a) { if (p.now) { gl.endQuery(gl.ANY_SAMPLES_PASSED); p.asked.push(p.now); p.now = null; } after.apply(this, a); };
    });
  }
  // Whether something is out now that nobody has seen so far. Each is given a few chances a little apart, as it may be behind him or out of view.
  const shown = (m) => { for (let o = m; o; o = o.parent) if (!o.visible) return false; return true; };
  function fresh(of, n) { const known = new Set(), due = []; for (const p of pieces.values()) if (p.of === of && p.seen) known.add(p.kind); for (const p of pieces.values()) if (p.of === of && !known.has(p.kind) && p.tries < 7 && n >= p.next && shown(p.mesh)) { p.tries++; p.next = n + 10 * p.tries ** 2; due.push(p); } return due.length > 0; }
  // Draws one frame and returns which pieces were in it. The answers come once the page has let go for a moment.
  async function look() {
    const { renderer } = dogScene; looking = true; delete renderer.render; renderer.render = drawn; tick(); looking = false; renderer.render = skip; const spread = contrast(renderer.domElement); gl.flush();
    const seen = []; for (const p of pieces.values()) {
      if (!p.asked.length) continue; let any = false; for (const q of p.asked) { for (let i = 0; !gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE) && i < 2000; i++) await new Promise((r) => setTimeout(r, 1)); any ||= !!gl.getQueryParameter(q, gl.QUERY_RESULT); gl.deleteQuery(q); }
      p.asked = []; p.drawn++; if (any) { p.seen++; seen.push(p); }
    }
    return { seen, spread };
  }
  // How much the picture varies from place to place: about 0 if it is all one colour.
  const small = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true });
  function contrast(canvas) { small.drawImage(canvas, 0, 0, 32, 18); const d = small.getImageData(0, 0, 32, 18).data, l = []; for (let i = 0; i < d.length; i += 4) l.push(d[i] * 0.3 + d[i + 1] * 0.6 + d[i + 2] * 0.1); const mid = l.reduce((a, b) => a + b) / l.length; return Math.sqrt(l.reduce((a, b) => a + (b - mid) ** 2, 0) / l.length); }
  // Between looks the picture is left out, and so is whatever is painted afresh for it every frame. What is painted only once in a while and then kept, such as the colours of the field or the shade of the trees, still has to be.
  let drawn; const painted = new WeakMap();
  function skip(scene, camera) { if (scene === dogScene.scene || scene === dogScene.post.quad) return; const p = painted.get(scene) ?? { times: 0, at: -9 }, every = now - p.at < STEP * 1.5; p.at = now; painted.set(scene, p); if (every && ++p.times > 2) return; if (!every) p.times = 0; drawn.call(this, scene, camera); }

  // ---- playing ---------------------------------------------------------------------------
  let game, before, play, bot, real, n, looks = 0, without = 0, best = -1, wake, film; const has = (c) => document.body.classList.contains(c), $ = (id) => document.getElementById(id);
  const GRASS = 0.4;                                                                  // the share of the grass that is drawn, which is what takes longest. Phones draw less too
  const VALE = ['crags', 'brook', 'spray', 'butterflies'];                            // what belongs to the land round the start, which has a visit of its own
  const WHERE = { menu: () => has('choosing') && !$('menu').hidden, film: () => !$('bar').hidden, meadow: () => has('playing') && !has('gaming'), game: () => has('gaming') };
  // One look, and whether it makes a better picture than the last. `broken` says what is wrong with it.
  async function peer(of) { const { seen, spread } = await look(), dog = seen.some((p) => p.of === 'the dog'), count = seen.filter((p) => p.of === of).length; looks++; if (!dog) without++; if (spread < 4) return { broken: 'the picture is all one colour' }; if (dog && count > best) { best = count; return { picture: true }; } }
  window.check = {
    tick, where: (at) => WHERE[at](), settled: () => !has('busy'),
    async start() { const s = window.dogScene; gl = s.renderer.getContext(); drawn = s.renderer.render; s.renderer.render = skip; const fur = s.dog.poseFur; s.dog.poseFur = (camera) => { if (looking) fur(camera); }; watch(s.dog, 'the dog'); const { GAMES } = await import('/src/games.js'); return { dog: s.who(), games: Object.entries(GAMES).map(([id, g]) => ({ id, name: g.name, tiers: g.rosettes.map(([t]) => t) })) }; },
    fresh() { for (const p of pieces.values()) p.drawn = p.seen = p.tries = p.next = 0; looks = without = 0; best = -1; },
    wait(seconds) { for (let i = 0; i < seconds * 60; i++) tick(); },
    // Time goes by until he is there and the page is no longer black. False if it never happens.
    until(at, most = 20) { for (let i = 0; i < most * 60; i++) { tick(); if (WHERE[at]() && !has('busy')) return true; } return false; },
    peer,

    // The opening screen, from all round him; then the film, in the middle of every shot.
    async opening() { for (let i = 0; i < 6; i++) { this.wait(5.4); const r = await peer('the dog'); if (r?.broken) return r; } return {}; },
    shots() { film = dogScene.getFilm(); return film.shots.map((s, i) => ({ name: s.name, middle: (s.start + (film.shots[i + 1]?.start ?? film.duration)) / 2 })); },
    async shot(from, to) { this.wait(to - from); const { seen, spread } = await look(); return { spread, dog: seen.some((p) => p.of === 'the dog') }; },

    // In the meadow: in front of a log that leads to this game, facing it.
    async stand(name) { const { nearest, spot, LOG } = await import('/src/hollow.js'), { him } = game = dogScene.getGame(), h = nearest(him.x, him.z, 1, name)[0]?.h; if (!h) return false; const p = spot(h, -LOG.half - 5); him.place(p.x, p.z, h.heading); game.view.yaw = h.heading; before = new Set(game.world.group.children); game.world.thin(GRASS); this.wait(0.1); return true; },
    async place() { const { GAMES } = await import('/src/games.js'); game = dogScene.getGame(); return { kind: Object.keys(GAMES).find((k) => GAMES[k] === game.kind) ?? null, x: game.him.x, z: game.him.z }; },
    // Gives him to the player in players.js.
    async hand(name, attempt) {
      const { PLAYERS } = await import('/tools/players.js'); if (!PLAYERS[name]) return false; seed = attempt * 7919 + 1; play = game.play; bot = PLAYERS[name](play); real ??= game.update; game.update = (dt) => real(dt, bot(game.him)); n = 0; wake = 180; for (const p of pieces.values()) p.tries = p.next = 0; $('brief').hidden = true;
      for (const c of game.world.group.children) if (!before.has(c) && c.visible) watch(c, name); return true;
    },
    // Plays on until there is a better picture to take, or the round is over. Looks every `every` seconds, and when something new is put out.
    async on(name, { every, most }) {
      while (n++ < most * 60) {
        tick(); const T = play.tally, { him } = game; if (n > 180 && fresh(name, n)) wake = n;
        const odd = Object.entries({ score: T.score, time: T.time, x: him.x, z: him.z, speed: him.v }).find(([, v]) => !Number.isFinite(v)); if (odd) { game.update = real; return { broken: `${odd[0]} became ${odd[1]}` }; }
        if (T.done) game.update = real; if (T.done || n >= wake) { wake = n + every * 60; const r = await peer(name); if (r) return r; } if (T.done) return { done: true };
      }
      game.update = real; return { stuck: true };
    },
    // Lets the player wander about the meadow. Returns as `on` does, and is done once everything there is to draw has been seen, but not before he has been about for a while.
    async roam(from, { every, least, most }) {
      const { PLAYERS } = await import('/tools/players.js'), { OPEN } = await import('/src/hollow.js'); game = dogScene.getGame(); real ??= game.update;
      if (from) { game.world.thin(GRASS); game.him.place(OPEN.x, OPEN.z, OPEN.heading); seed = 1; bot = PLAYERS.meadow(game); n = 0; wake = 120; for (const c of game.world.group.children) if (!VALE.includes(c.name)) watch(c, 'the meadow'); } game.update = (dt) => real(dt, bot(game.him));
      try { while (n++ < most * 60) {
        tick(); if (has('gaming') || has('busy') || game.passing) { if (has('gaming') && !has('busy')) $('roam').click(); continue; }       // he has strayed into a log: back out again
        if (!Number.isFinite(game.him.x + game.him.z + game.him.v)) return { broken: 'he is nowhere' };
        if (n >= wake || (n > 120 && fresh('the meadow', n))) { wake = n + every * 60; const r = await peer('the meadow'); if (r) return r; if (n > least * 60 && this.seen('the meadow').kinds.every((k) => k.seen)) break; }
      } } finally { game.update = real; } return { done: true };
    },
    // Round the land near the start, one stop at a time: to each named place, which has to be noticed; into the water; up on to a stone; and up to a butterfly. Returns what went wrong, or what was done there.
    async visit(i) {
      const [{ PLACES, MERE }, S, { found }] = await Promise.all([import('/src/vale.js'), import('/src/stones.js'), import('/src/finds.js')]); game = dogScene.getGame(); real ??= game.update; const { him } = game, set = (x, z, a) => { him.place(x, z, a); game.view.yaw = a; game.view.turn = 0; };
      if (!i) { game.world.thin(GRASS); for (const c of game.world.group.children) if (VALE.includes(c.name)) watch(c, 'the vale'); } const go = (seconds, ask) => { let n = 0; game.update = (dt) => real(dt, ask(n++ / 60)); this.wait(seconds); game.update = real; };
      const near = (x, z, r, ok) => { let b = null; S.around(x, z, r, (s) => { if (!s.soft && !s.small && !s.bare && ok(s) && (!b || Math.hypot(s.x - x, s.z - z) < Math.hypot(b.x - x, b.z - z))) b = s; }); return b; };
      const stops = [...PLACES.map((p) => async () => { const was = found('places').n; set(p.x + p.r * 0.6, p.z + p.r * 0.6, -2.36); go(1, () => ({})); return found('places').n > was || found('places').spots.includes(p.id) ? p.name : { broken: `${p.name} was not noticed` }; }),
        async () => { set(MERE.x + 8, MERE.z + MERE.r + 1, Math.PI); let swam = false; go(5, () => { swam ||= him.swim > 0.9; return { forward: 1 }; }); return swam && him.wet > 0 ? 'swam' : { broken: 'he did not swim in the mere' }; },
        async () => { const s = near(-150, 12, 12, (q) => { const up = S.floorAt(q.x, q.z, 99) - S.floorAt(q.x + Math.sign(q.x + 150) * 3, q.z, 99); return up > 0.3 && up < 0.8; }); if (!s) return { broken: 'there is nothing to climb' }; const a = Math.atan2(s.x + 150, s.z - 12); set(s.x + Math.sin(a) * 3.5, s.z + Math.cos(a) * 3.5, a + Math.PI); let up = false; go(3, () => { up ||= !!him.on; const d = Math.hypot(s.x - him.x, s.z - him.z); return { forward: up ? 0 : 1, jump: !up && !him.air && d < s.a + 0.95, hold: true }; }); return up ? 'climbed' : { broken: 'he could not get up on a stone' }; },
        async () => { set(-150, 12, 0); go(1, () => ({})); const f = game.flutter.flies.filter((q) => q.met < 0)[0]; if (!f) return { broken: 'there are no butterflies' }; set(f.x, f.z - 0.2, 0); const was = found('wings').n; go(3, (t) => ({ jump: t > 0.5 && !him.air && him.squat === 0, hold: true })); return found('wings').n > was ? 'met a butterfly' : { broken: 'he could not reach a butterfly' }; }];
      if (i >= stops.length) return { done: true }; const did = await stops[i](); if (did.broken) return did; const r = await peer('the vale'); if (r?.broken) return r; for (let k = 0; k < 3 && i >= PLACES.length; k++) { go(0.25, () => ({ forward: 1, jump: true })); await peer('the vale'); } return { did, picture: i === 0 || i === 3 || r?.picture };
    },
    result: () => ({ tally: structuredClone(play.tally), card: $('card').hidden ? null : { won: $('won').textContent, sum: $('sum').textContent.replace(/\D/g, '') } }),
    // How often each kind of thing was drawn and how often any of it reached the picture. Things with the same shader are one kind: one spare disc may lie hidden behind another.
    seen(of) { const kinds = new Map(); for (const p of pieces.values()) if (p.of === of) { const k = kinds.get(p.kind) ?? { first: p.n, own: p.own, many: 0, drawn: 0, seen: 0 }; kinds.set(p.kind, k); k.many++; k.drawn = Math.max(k.drawn, p.drawn); k.seen += p.seen; } return { looks, without, kinds: [...kinds.values()] }; },
  };
})();

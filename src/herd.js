// The game within the game: ten sheep have strayed, and he brings them home to the flags. He comes to it through a hollow log (hollow.js). This is the rules, the points and what goes on
// in a sheep's head. sheep.js draws them and tally.js keeps score on the screen. Nothing here draws, so tools/herd-check.mjs can play it too.
import * as THREE from 'three';
import { height, slope, deep } from './terrain.js';
import { DT } from './runner.js';
import { DOG } from './anatomy.js';
import { LOG, lay, walls, solid } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, PI } = Math;
const wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), ease = (rate, dt) => 1 - Math.exp(-rate * dt), toward = (x, to, up, down = up) => x + clamp(to - x, -down, up);

// ---- the rules ----------------------------------------------------------------
export const START = { x: 2840, z: 2360, heading: 2.29 };                     // a dip among woods, far from where the game opens. He sets out facing home
export const FOLD = { x: START.x + 16, z: START.z - 14, r: 5.2, posts: 10 };    // home: a ring of flagged posts in open meadow, in sight of the start
export const WAY = lay(START.x - sin(START.heading) * (LOG.half + 2.2), START.z - cos(START.heading) * (LOG.half + 2.2), START.heading, 'herd');   // the log he comes out of, and can leave by
// Points for bringing each home, how fast it can go, how easily it takes fright, and how big it is.
export const KINDS = {
  ewe: { points: 100, top: 5.0, nerve: 1, size: 1 },
  lamb: { points: 150, top: 5.3, nerve: 1.1, size: 0.60 },
  black: { points: 300, top: 5.7, nerve: 1.3, size: 1.07 },                     // the black sheep strays farthest and dodges
};
const FLOCK = ['ewe', 'ewe', 'ewe', 'ewe', 'ewe', 'ewe', 'ewe', 'lamb', 'lamb', 'black'];
export const COUNT = FLOCK.length;
export const TOGETHER = 10, MOST = 5;         // sheep that come home within this many seconds of one another multiply their points, up to this many times
const WOOF = 10, GROUND = 4;           // points for each sheep a bark sends on, once it has gained this many metres on home since the last
const PAR = 300, SECOND = 5;           // points for every second under this many
// Fetching them one at a time, briskly, earns about 2,600. The rest is for gathering them into a flock first.
export const ROSETTES = [['Gold', 4000], ['Silver', 2800], ['Bronze', 0]];
const FAR = 46;                        // metres from the start: as far as any of them strays. Chased well past it, they double back

// ---- a sheep ---------------------------------------------------------------------
const stride = (v) => 0.62 + 0.27 * v;   // metres it covers each time its feet go round
function sheep(kind, x, z, rand) {
  return { kind, ...KINDS[kind], x, z, y: height(x, z), heading: rand() * PI * 2, v: 0, spin: 0, fear: 0, drive: 0, up: 0, vy: 0, phase: rand(), home: false, far: 0, luck: rand(), mother: null,
    down: 1, graze: true, look: 0, call: 0, watch: 0, to: null, next: 1 + rand() * 5, bleat: 2 + rand() * 9, tilt: { x: 0, z: 0 }, since: 0 };
}

export class Herd {
  // block(x, z, r) says what a round thing has walked into, or null: the trees.
  constructor({ block = () => null } = {}) {
    this.trees = block; this.sheep = []; this.events = []; this.on = false; this.way = WAY; this.logs = [WAY];
    this.posts = Array.from({ length: FOLD.posts }, (_, i) => { const a = (i + 0.5) / FOLD.posts * PI * 2; return { x: FOLD.x + sin(a) * FOLD.r, z: FOLD.z + cos(a) * FOLD.r, r: 0.05 }; }); this.posts.push({ x: FOLD.x, z: FOLD.z, r: 0.08 });
  }

  // Scatters them. The first stands between him and the flags, so that walking forward shows how it all works.
  begin(rand = Math.random) {
    this.on = true; this.events.length = 0; this.sheep = []; this.quiet = 0.6; this.again = 0; this.line = []; this.time = 0; this.running = false;
    this.tally = { score: 0, home: 0, time: 0, times: 0, until: 0, best: 0, barks: 0, parts: { sheep: 0, together: 0, barks: 0, time: 0 }, done: false, rosette: null };
    const ax = sin(START.heading), az = cos(START.heading), side = (rand() - 0.5) * 1.6; let turn = rand() * PI * 2, n = 0;
    FLOCK.forEach((kind, i) => {
      if (i === 0) { const s = sheep(kind, START.x + ax * 8.5 + az * side, START.z + az * 8.5 - ax * side, rand); s.heading = START.heading + PI / 2 + (rand() - 0.5); return this.sheep.push(s); }
      if (kind === 'lamb') {                                                   // beside its mother
        const m = this.sheep[++n]; for (let k = 0; k < 40; k++) { const a = rand() * PI * 2, x = m.x + sin(a) * 1.5, z = m.z + cos(a) * 1.5; if (k < 39 && !this.#open(x, z)) continue; const s = sheep(kind, x, z, rand); s.mother = m; this.sheep.push(s); break; }
        return;
      }
      // All round him, each a good way from the last.
      turn += PI * 2 * 0.382; let at = null;
      for (let k = 0; k < 400 && !at; k++) {
        const loose = min(1, k / 200), a = turn + (rand() - 0.5) * (0.5 + 5.7 * loose), r = kind === 'black' ? FAR - rand() * 5 : lerp(15, FAR - 7, Math.sqrt(rand())), x = START.x + sin(a) * r, z = START.z + cos(a) * r;
        if (hypot(x - FOLD.x, z - FOLD.z) > FOLD.r + 9 && this.#open(x, z) && this.#way(x, z) && this.sheep.every((s) => hypot(s.x - x, s.z - z) > 9 * (1 - loose * 0.7))) at = [x, z];
      }
      this.sheep.push(sheep(kind, ...(at ?? [START.x + ax * 14 - az * i * 2, START.z + az * 14 + ax * i * 2]), rand));
    });
    for (const s of this.sheep) s.far = hypot(s.x - FOLD.x, s.z - FOLD.z);
  }
  get done() { return this.tally.done; }
  // Whether leaving now would throw something away. While it would, the log does not take him out.
  get busy() { return this.on && !this.tally.done && this.tally.score > 0; }
  // Where the grass is pressed down by something other than him.
  get lying() { return this.sheep.filter((s) => s.up < 0.1).map((s) => ({ x: s.x, z: s.z, wide: 0.20 * s.size, long: 0.42 * s.size, heading: s.heading })); }
  end() { this.on = false; this.sheep = []; this.events.length = 0; this.line = []; }

  // Somewhere to stand: short grass, and no tree.
  #open(x, z) { for (const [i, j] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) if (deep(x + i, z + j) > 0.03) return false; return !this.trees(x, z, 1.8) && !solid(WAY, x, z, 2.5); }
  // And a way home from there that is not all tall grass, and does not run into the log.
  #way(x, z) { let sum = 0; for (let i = 1; i < 24; i++) { const X = lerp(x, FOLD.x, i / 24), Z = lerp(z, FOLD.z, i / 24); if (solid(WAY, X, Z, 1.2)) return false; sum += deep(X, Z); } return sum / 23 < 0.14; }

  // What anything of radius r has walked into: trees, the log, the flagged posts and, for him, sheep.
  block(x, z, r, him = false) {
    let out = this.trees(x, z, r); if (!this.on) return out;
    const hit = (p, R) => { const dx = x - p.x, dz = z - p.z, d = hypot(dx, dz), gap = R + r - d; if (gap > 0 && (!out || gap > out.gap)) out = { gap, x: dx / (d || 1), z: dz / (d || 1) }; };
    if (hypot(x - FOLD.x, z - FOLD.z) < FOLD.r + 1) for (const p of this.posts) hit(p, p.r);
    const log = (him ? walls : solid)(WAY, x, z, r); if (log && (!out || log.gap > out.gap)) out = log;
    if (him) for (const s of this.sheep) if (s.up < 0.3) hit(s, 0.27 * s.size);
    return out;
  }

  // How fast he may go. Left alone he runs flat out, but with a sheep just ahead of him he settles in behind it, as a herding dog does, and does not run it down.
  pace(him) {
    let most = Infinity; if (!this.on) return most;
    for (const s of this.sheep) {
      if (s.home) continue; const dx = s.x - him.x, dz = s.z - him.z, d = hypot(dx, dz), off = abs(wrap(Math.atan2(dx, dz) - him.heading));
      if (d < 9 && off < 0.62) most = min(most, lerp(lerp(1.2, 3.5, smoothstep(d, 1, 3.2)), 7.2, smoothstep(d, 4.5, 9)) + 3.7 * smoothstep(off, 0.35, 0.62));
    }
    return most;
  }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.time += DT; const T = this.tally; if (this.running && !T.done) T.time += DT;
    if (this.time > 0.7 && this.time - DT <= 0.7) this.events.push({ type: 'whistle' });                    // the shepherd sends him off
    this.#work(him); for (const s of this.sheep) this.#think(s, him); for (const s of this.sheep) this.#move(s);
    if (T.times && T.time > T.until) T.times = 0;
  }

  // ---- barking -------------------------------------------------------------------------
  // The sheep that stand between him and home, with him facing them: those a bark will send the right way.
  #between(him) {
    const fx = FOLD.x - him.x, fz = FOLD.z - him.z, L = hypot(fx, fz), hx = sin(him.heading), hz = cos(him.heading); if (L < FOLD.r + 0.6) return [];
    return this.sheep.filter((s) => {
      if (s.home) return false; const x = s.x - him.x, z = s.z - him.z, d = hypot(x, z), along = (x * fx + z * fz) / L, off = abs(x * fz - z * fx) / L;
      return along > 0.7 && along < min(9.5 * Math.sqrt(DOG.skill.bark), L) && off < 0.6 + along * 0.26 && (x * hx + z * hz) / d > 0.6;
    });
  }
  #work(him) {
    const was = this.line.length; this.line = this.#between(him); this.quiet -= DT; if (this.line.length && !was) this.quiet = min(this.quiet, 0.12);
    if (this.again > 0 && (this.again -= DT) <= 0) him.bark(0.85);
    if (!this.line.length || this.quiet > 0 || him.air || !this.running) return;
    him.bark(); if (Math.random() < 0.4) this.again = 0.27; this.quiet = 1.7 + Math.random() * 0.9; const T = this.tally; let sent = 0;
    for (const s of this.sheep) {
      if (s.home) continue; const inLine = this.line.includes(s), near = !inLine && this.line.some((o) => hypot(o.x - s.x, o.z - s.z) < 3.5); if (!inLine && !near) continue;   // those beside it go along
      s.drive = inLine ? 1.5 : 1.0; s.to = null; if (s.up <= 0 && inLine) s.vy = (s.kind === 'lamb' ? 1.9 : 1.1) * (0.8 + Math.random() * 0.4);
      const d = hypot(s.x - FOLD.x, s.z - FOLD.z); if (inLine && s.far - d > GROUND) { s.far = d; sent++; }
    }
    if (sent) { T.barks += sent; this.#score('barks', sent * WOOF); this.events.push({ type: 'sent', points: sent * WOOF, x: this.line[0].x, z: this.line[0].z, y: this.line[0].y + 1.2 }); }
  }
  #score(part, points) { const T = this.tally; T.parts[part] += points; T.score += points; }

  // One has come home.
  #home(s) {
    const T = this.tally; s.home = true; s.since = this.time; s.drive = 0; s.to = null; s.next = 0.8 + Math.random(); T.home++;
    T.times = T.times && T.time <= T.until ? min(MOST, T.times + 1) : 1; T.until = T.time + TOGETHER; T.best = max(T.best, T.times);
    this.#score('sheep', s.points); this.#score('together', s.points * (T.times - 1));
    this.events.push({ type: 'home', kind: s.kind, points: s.points * T.times, times: T.times, left: COUNT - T.home, x: s.x, z: s.z, y: s.y + 1.2 });
    if (T.home < COUNT) return;
    T.done = true; this.#score('time', max(0, Math.ceil(PAR - T.time)) * SECOND); T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0]; this.events.push({ type: 'done' });
    for (const o of this.sheep) o.next = Math.random() * 0.6;
  }

  // ---- a sheep's mind --------------------------------------------------------------------------
  // For a dog who is good with them they notice him from a little farther off, keep together far more as they run, and the black one tries it on less.
  #think(s, him) {
    const dt = DT, { herd } = DOG.skill, close = herd ** 3.4, dx = s.x - him.x, dz = s.z - him.z, d = hypot(dx, dz) || 0.01, fast = clamp(abs(him.v) / 7, 0, 1), hx = FOLD.x - s.x, hz = FOLD.z - s.z, h = hypot(hx, hz) || 0.01;
    // It minds him more the faster he comes, less if he is going by, and less when tall grass hides him. At home it hardly minds him at all.
    const coming = (sin(him.heading) * dx + cos(him.heading) * dz) / d * Math.sign(him.v || 1), flight = lerp(4.2, 8.2, fast) * s.nerve * herd ** 0.65 * (1 - 0.35 * him.deep) * (s.home ? 0.42 : 1), press = (1 - smoothstep(d, flight * 0.26, flight)) * lerp(0.5, 1, smoothstep(coming, -0.4, 0.5));
    s.fear += (press - s.fear) * ease(press > s.fear ? 9 : 1.3, dt); s.drive = max(0, s.drive - dt); s.watch = !s.home && d < flight * 1.9 ? 1 : 0;
    let wx = 0, wz = 0; const add = (x, z, k) => { wx += x * k; wz += z * k; }; let want = 0;
    if (s.fear > 0.05 || s.drive > 0) {
      add(dx / d, dz / d, 1.5 * press + 0.2); s.to = null; s.next = 1.5 + Math.random() * 3;
      let cx = 0, cz = 0, ax = 0, az = 0, n = 0; for (const o of this.sheep) { if (o === s || o.home !== s.home) continue; const ex = o.x - s.x, ez = o.z - s.z; if (hypot(ex, ez) > 11 * herd) continue; cx += ex; cz += ez; ax += sin(o.heading) * o.v; az += cos(o.heading) * o.v; n++; }
      if (n) { const l = hypot(cx, cz) / n; if (l > 0.01) add(cx / n / l, cz / n / l, 0.55 * close * min(1, l / 3)); add(ax / n / 5, az / n / 5, 0.4 * close); }     // safety in numbers
      if (!s.home) add(hx / h, hz / h, s.drive > 0 ? 2.1 : (h < 13 ? 0.6 : 0.2) + 1.6 * smoothstep(hypot(s.x - START.x, s.z - START.z), FAR + 5, FAR + 20));                                                                    // a bark sends it straight home
      if (s.kind === 'black' && !s.home && s.drive <= 0) { const k = 0.75 / close * sin(this.time * 1.9 + s.luck * 9) * s.fear; add(dz / d, -dx / d, k); }              // it tries to slip round him
      want = lerp(0.6, s.top, s.fear ** 1.1); if (s.drive > 0) want = max(want, s.top * 0.76);
    } else this.#idle(s, d, add, (v) => { want = v; });
    if (s.home && h > FOLD.r - 1.5) { add(hx / h, hz / h, 3 * smoothstep(h, FOLD.r - 1.5, FOLD.r - 0.5)); }
    for (const o of this.sheep) { if (o === s) continue; const ex = s.x - o.x, ez = s.z - o.z, e = hypot(ex, ez) || 0.01, room = 0.62 * (s.size + o.size); if (e < room) { add(ex / e, ez / e, 1.7 * (1 - e / room)); } }
    // Go round trees and posts, and keep out of tall grass, unless a bark sends it through.
    let l = hypot(wx, wz);
    if (l > 0.01 && want > 0) {
      const ux = wx / l, uz = wz / l, hit = this.block(s.x + ux * 1.1, s.z + uz * 1.1, 0.4); if (hit) { const side = Math.sign(ux * hit.z - uz * hit.x) || 1; add(hit.x + hit.z * side * 0.8, hit.z - hit.x * side * 0.8, 1.6 * l); }
      const X = s.x + ux * 1.8, Z = s.z + uz * 1.8, g = deep(X, Z); if (g > 0.05) { const gx = deep(X + 0.8, Z) - deep(X - 0.8, Z), gz = deep(X, Z + 0.8) - deep(X, Z - 0.8), gl = hypot(gx, gz) || 1; add(-gx / gl, -gz / gl, (s.drive > 0 ? 0.15 : lerp(1.3, 0.5, s.fear)) * l * min(1, g * 2.5)); }
      l = hypot(wx, wz);
    }
    const err = l > 0.02 && want > 0 ? wrap(Math.atan2(wx, wz) - s.heading) : 0, most = lerp(1.6, 5.2, max(s.fear, s.drive > 0 ? 0.8 : 0)); if (abs(err) > 1) want *= 0.45;
    s.spin += (clamp(err * 5, -most, most) - s.spin) * ease(12, dt); s.want = want;
    // Head: down to graze, up to watch him, and round to look.
    const calm = s.v < 0.5 && s.fear < 0.05 && !s.watch && s.drive <= 0; s.call = max(0, s.call - dt / 0.8);
    s.down += ((calm && s.graze && !s.call ? 1 : 0) - s.down) * ease(calm ? 2.2 : 7, dt); const look = s.watch && s.v < 1 ? clamp(wrap(Math.atan2(-dx, -dz) - s.heading), -1.1, 1.1) : clamp(s.spin * 0.15, -0.4, 0.4); s.look += (look - s.look) * ease(5, dt);
    if ((s.bleat -= dt) < 0) { s.bleat = (s.kind === 'lamb' ? 5 : 8) + Math.random() * 13; s.call = 1; this.events.push({ type: s.kind === 'lamb' ? 'maa' : 'baa', x: s.x, z: s.z, rate: (s.kind === 'black' ? 0.84 : 0.93) + s.luck * 0.16 }); }
  }
  // Nobody is bothering it: it grazes, and now and then moves on a few steps. Lambs keep near their mothers, and all of them jump for joy when the last is home.
  #idle(s, d, add, go) {
    if ((s.next -= DT) < 0) {
      if (this.tally.done && s.up <= 0 && Math.random() < 0.7) { s.vy = 1.5 + Math.random() * (s.kind === 'lamb' ? 1.3 : 0.8); s.next = 0.5 + Math.random() * 1.6; s.graze = false; return; }
      s.next = 2.5 + Math.random() * 7; s.graze = Math.random() < 0.8; const a = Math.random() * PI * 2, r = 0.8 + Math.random() * 2.2, m = s.mother;
      s.to = s.home ? { x: FOLD.x + sin(a) * r * 1.35, z: FOLD.z + cos(a) * r * 1.35 } : m && !m.home ? { x: m.x + sin(a) * 1.3, z: m.z + cos(a) * 1.3 } : Math.random() < 0.6 && hypot(s.x + sin(a) * r - START.x, s.z + cos(a) * r - START.z) < FAR + 2 ? { x: s.x + sin(a) * r, z: s.z + cos(a) * r } : null;
    }
    if (!s.to) return; const x = s.to.x - s.x, z = s.to.z - s.z, l = hypot(x, z); if (l < 0.35) { s.to = null; return; }
    add(x / l, z / l, 1); go(s.home && this.time - s.since < 4 ? 1.3 : s.kind === 'lamb' ? 0.8 : 0.5);
  }
  #move(s) {
    const dt = DT; s.v = toward(s.v, s.want, (s.v < 2 ? 5 : 7) * dt, 5.5 * dt); if (s.up <= 0) s.heading += s.spin * dt; const k = 1 - 0.3 * deep(s.x, s.z); s.x += sin(s.heading) * s.v * k * dt; s.z += cos(s.heading) * s.v * k * dt;
    const hit = this.block(s.x, s.z, 0.26 * s.size); if (hit) { s.x += hit.x * hit.gap; s.z += hit.z * hit.gap; }
    for (const o of this.sheep) { if (o === s) continue; const ex = s.x - o.x, ez = s.z - o.z, e = hypot(ex, ez) || 0.01, gap = 0.30 * (s.size + o.size) - e; if (gap > 0) { const g = gap * 0.25; s.x += ex / e * g; s.z += ez / e * g; o.x -= ex / e * g; o.z -= ez / e * g; } }
    const hx = s.x - FOLD.x, hz = s.z - FOLD.z, h = hypot(hx, hz); if (s.home) { const r = FOLD.r - 0.45; if (h > r) { s.x -= hx / h * (h - r) * 0.2; s.z -= hz / h * (h - r) * 0.2; } } else if (h < FOLD.r - 0.1) this.#home(s);
    const was = s.phase; if (s.up <= 0) s.phase += s.v / stride(s.v) / s.size * dt; if (s.v > 1.2 && Math.floor(s.phase * 2) !== Math.floor(was * 2)) this.events.push({ type: 'hoof', x: s.x, z: s.z, gain: s.size * lerp(0.4, 1, s.v / 5) });
    if (s.vy || s.up > 0) { s.up += s.vy * dt; s.vy -= 9.8 * dt; if (s.up <= 0) { s.up = s.vy = 0; this.events.push({ type: 'hoof', x: s.x, z: s.z, gain: s.size }); } }
    s.y = height(s.x, s.z); const t = slope(s.x, s.z, 0.4); s.tilt.x = t.x; s.tilt.z = t.z;
  }
}

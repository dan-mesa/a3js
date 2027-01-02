// Rabbits in the open meadow, to be chased for the fun of it. They live in warrens, which lie all over like the hollow logs do: a patch of short grass where a few of them graze, with burrows some way off
// on every side. They sit up when he comes near, and bolt for a burrow when he comes nearer, sooner the faster he comes. Only a sprint is quicker than they are, and they turn far tighter than he can.
// Touching one with his nose is all there is to it: it leaps in the air, and is let go. Nothing here draws (rabbits.js does), so tools/rabbit-check.mjs can run it too.
import { height, slope, deep, woods, hash } from './terrain.js';
import { DT, PACE } from './runner.js';
import { SIZE } from './anatomy.js';
import { OPEN, nearest } from './hollow.js';
import { ROUND } from './terrain.js';
import { free, water } from './stones.js';

const { sin, cos, hypot, abs, max, min, exp, atan2, floor, sign, PI } = Math, TAU = PI * 2, clamp = (x, a, b) => min(b, max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ramp = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const wrap = (a) => a - TAU * Math.round(a / TAU), ease = (rate) => 1 - exp(-rate * DT), toward = (x, to, up, down = up) => x + clamp(to - x, -down, up);

// ---- the rabbits ------------------------------------------------------------------
// How many in a hundred are of each coat, how fast each runs in metres per second when fresh (he runs at 7.2 and sprints at 11.5), and what is said when he catches one.
export const COATS = { brown: { share: 76, top: 8.7, said: 'Got one!' }, black: { share: 17, top: 9.1, said: 'A black one!' }, white: { share: 7, top: 9.6, said: 'The white one!' } };
const KINDS = Object.keys(COATS);
const FLIGHT = { still: 2.4, walk: 3.1, sprint: 11.5 };                // metres: how near he can come before they bolt, by how fast he is going
const TIRES = [2, 5.5], TIRED = 0.80;                                // seconds into a chase when one starts to slow, and has slowed as far as it will: to this share of its speed
const JINK = { near: 3.3, rest: 0.9, most: 3 };                     // it throws itself aside when he is this near (metres), this many seconds apart, as many times as this before it is worn out
const TOUCH = 0.70, NOSE = 0.52;                                     // how near his nose must come, and how far ahead of him that is
const BELOW = [14, 30];                                              // seconds one stays down a burrow

// ---- where they live -----------------------------------------------------------------
// One warren in most squares of CELL metres, wherever there is room: short grass in the middle, and three burrows `OUT` metres off that can be reached without crossing tall grass.
const CELL = 95, OUT = [36, 47], GRAZE = 8.5, cells = new Map();
export const MOUTH = 0.50;                                           // metres from the middle of a burrow's mound to the way in
const open = (x, z) => deep(x, z) < 0.02 && woods(x, z) < 0.10, wet = (x, z) => water(x, z, height(x, z)) !== null;
function inCell(i, j) {
  const key = `${i},${j}`; let w = cells.get(key); if (w !== undefined) return w; w = null; const h = (k) => hash(i, j, 3000 + k);
  for (let k = 0; k < 120 && !w; k++) {
    const x = (i + 0.1 + 0.8 * h(k * 2)) * CELL, z = (j + 0.1 + 0.8 * h(k * 2 + 1)) * CELL; if (hypot(x - OPEN.x, z - OPEN.z) < ROUND.r + 17 || !open(x, z)) continue;
    let fits = nearest(x, z)[0]?.d > 20; for (let a = 0; a < 8 && fits; a++) fits = open(x + sin(a * PI / 4) * 6, z + cos(a * PI / 4) * 6) && (a % 2 || open(x + sin(a * PI / 4) * GRAZE, z + cos(a * PI / 4) * GRAZE)); if (!fits || !free(x, z, GRAZE)) continue;
    const holes = []; for (let n = 0; n < 3; n++) for (let t = 0; t < 14; t++) {
      const a = (n + h(300 + k * 50 + n * 15 + t) * 0.8) * TAU / 3, r = lerp(...OUT, h(9000 + k * 50 + n * 15 + t)) * (t < 8 ? 1 : 0.75), X = x + sin(a) * r, Z = z + cos(a) * r, g = slope(X, Z, 1); let thick = 0; for (let s = 1; s < 10; s++) thick += wet(lerp(x, X, s / 10), lerp(z, Z, s / 10)) ? 9 : open(lerp(x, X, s / 10), lerp(z, Z, s / 10)) ? 0 : 1;
      if (thick > 1 || woods(X, Z) > 0.03 || !open(X, Z) || !open(X - sin(a) * 2, Z - cos(a) * 2) || hypot(g.x, g.z) > 0.22 || hypot(X - OPEN.x, Z - OPEN.z) < ROUND.r + 7 || nearest(X, Z)[0]?.d < 9 || !free(X, Z, 1.6)) continue; holes.push({ x: X, z: Z, face: a + PI, key: `${key},${n}` }); break;      // each looks back to where they graze
    }
    if (holes.length > 1) w = { key, x, z, holes, count: 3 + floor(h(-7) * 2.99), i, j };
  }
  if (cells.size > 1500) cells.clear(); cells.set(key, w); return w;
}
// Every warren whose middle is within r metres.
export function warrens(x, z, r) { const out = []; for (let i = floor((x - r) / CELL); i <= floor((x + r) / CELL); i++) for (let j = floor((z - r) / CELL); j <= floor((z + r) / CELL); j++) { const w = inCell(i, j); if (w && hypot(w.x - x, w.z - z) < r) out.push(w); } return out; }

const LIVE = 130;                                                    // metres: farther off than this they are not there at all
const stride = (v) => 0.42 + 0.17 * v;                               // metres to a bound

export class Warren {
  // block(x, z, r) says what a round thing has walked into, or null.
  constructor({ block = () => null } = {}) { this.block = block; this.live = new Map(); this.events = []; this.rabbits = []; this.holes = []; this.time = 0; this.look = 0; this.caught = 0; }
  clear() { this.live.clear(); this.rabbits = []; this.holes = []; this.events.length = 0; this.look = 0; }
  // What presses the grass down.
  get lying() { return this.rabbits.filter((r) => r.state !== 'down' && r.up < 0.06).map((r) => ({ x: r.x, z: r.z, wide: 0.13, long: 0.24, heading: r.heading })); }

  #fill(him) {
    for (const [key, w] of this.live) if (hypot(w.at.x - him.x, w.at.z - him.z) > LIVE + 30 && !w.rabbits.some((r) => hypot(r.x - him.x, r.z - him.z) < 60)) this.live.delete(key);
    for (const at of warrens(him.x, him.z, LIVE)) {
      if (this.live.has(at.key)) continue;
      const rabbits = Array.from({ length: at.count }, (_, n) => { let pick = hash(at.i, at.j, 800 + n) * 100, coat = KINDS.find((k) => (pick -= COATS[k].share) < 0) ?? KINDS[0]; const a = (n + Math.random() * 0.6) / at.count * TAU, r = lerp(2.5, GRAZE - 1, Math.random()); return this.#rabbit(at, coat, at.x + sin(a) * r, at.z + cos(a) * r); });
      this.live.set(at.key, { at, rabbits });
    }
    this.rabbits = []; this.holes = []; for (const w of this.live.values()) { this.rabbits.push(...w.rabbits); this.holes.push(...w.at.holes); }
  }
  #rabbit(home, coat, x, z) {
    return { home, coat, top: COATS[coat].top, x, z, y: height(x, z), heading: Math.random() * TAU, v: 0, spin: 0, want: 0, up: 0, vy: 0, phase: 0, state: 'graze', next: Math.random() * 4, to: null, sit: 0, down: 1, look: 0, hop: 0, twist: 0, sunk: 0, hole: null, ran: 0, jinks: 0, rest: 0, side: 0, luck: Math.random(), nerve: 0.88 + Math.random() * 0.24, startle: -1, free: false, close: 99, tilt: { x: 0, z: 0 } };
  }

  // One step of DT seconds, after he has taken his.
  step(him) {
    this.time += DT; if ((this.look -= DT) < 0) { this.look = 0.5; this.#fill(him); }
    for (const r of this.rabbits) { this.#think(r, him); if (r.state !== 'down') this.#move(r); }
  }
  #say(type, r, more) { this.events.push({ type, x: r.x, y: r.y, z: r.z, ...more }); }

  #think(r, him) {
    const dx = r.x - him.x, dz = r.z - him.z, d = hypot(dx, dz) || 0.01, speed = abs(him.v);
    if (r.state === 'down') {                                          // it waits below until he has gone, then looks out before it comes
      if ((r.next -= DT) > 0) return; const m = mouth(r.hole, 0.02), off = hypot(m.x - him.x, m.z - him.z); if (off < 17) { r.next = 2 + Math.random() * 3; r.peek = 0; return; }
      if (!r.peek) { r.peek = 1; r.next = 1.5 + Math.random() * 2.5; Object.assign(r, { x: m.x, z: m.z, y: height(m.x, m.z), heading: r.hole.face, v: 0, sunk: 1, sit: 0, down: 0 }); return; }
      Object.assign(r, { state: 'graze', free: false, next: 0.4, peek: 0, ran: 0, jinks: 0, close: 99, to: this.#spot(r) }); return;
    }
    if (r.state === 'bolt') return this.#run(r, him, dx, dz, d);
    // Calm, or watching him. In tall grass he can get closer.
    const coming = (sin(him.heading) * dx + cos(him.heading) * dz) / d, flight = (speed < 0.3 ? FLIGHT.still : lerp(FLIGHT.walk, FLIGHT.sprint, ramp(PACE.walk, PACE.sprint, speed))) * r.nerve * (1 - 0.4 * him.deep) * (coming < -0.2 ? 0.75 : 1);
    if (r.startle > 0) { if ((r.startle -= DT) <= 0) return this.#bolt(r, him); } else if (d < flight) return this.#bolt(r, him);
    const wary = d < flight * 1.75 + 2 && speed > 0.3; if (wary && r.state !== 'watch') { r.state = 'watch'; r.to = null; r.next = 1.2; if (Math.random() < 0.45) this.#say('thump', r); } else if (!wary && r.state === 'watch' && (r.next -= DT) < 0) { r.state = 'graze'; r.next = 0.5 + Math.random() * 2; }
    const watch = r.state === 'watch'; r.want = 0; let turn = 0;
    if (!watch) {
      if ((r.next -= DT) < 0) { r.next = 1.6 + Math.random() * 5; r.up_ = Math.random() < 0.16; if (Math.random() < 0.62 || hypot(r.x - r.home.x, r.z - r.home.z) > GRAZE + 2) r.to = this.#spot(r); }
      if (r.to) { const x = r.to.x - r.x, z = r.to.z - r.z, l = hypot(x, z); if (l < 0.3) r.to = null; else { const err = wrap(atan2(x, z) - r.heading); turn = clamp(err * 5, -4, 4); r.want = abs(err) > 0.9 ? 0 : l > 6 ? 2.8 : 0.9; r.up_ = false; } }
    }
    r.spin += (turn - r.spin) * ease(12); r.sit += ((watch ? 1 : r.up_ ? 0.85 : 0) - r.sit) * ease(watch ? 9 : 4); r.down += ((!watch && !r.up_ && !r.to ? 1 : 0) - r.down) * ease(6);
    const face = watch ? clamp(wrap(atan2(-dx, -dz) - r.heading), -1.2, 1.2) : r.up_ ? 0.7 * sin(this.time * 0.9 + r.luck * 9) : 0; r.look += (face - r.look) * ease(6);
  }
  // Somewhere else to nibble: near by, or back to the middle from a burrow.
  #spot(r) { for (let k = 0; k < 8; k++) { const far = hypot(r.x - r.home.x, r.z - r.home.z) > GRAZE, a = Math.random() * TAU, l = far ? Math.random() * GRAZE * 0.8 : 0.5 + Math.random() * 2, x = (far ? r.home.x : r.x) + sin(a) * l, z = (far ? r.home.z : r.z) + cos(a) * l; if (open(x, z) && !this.block(x, z, 0.4)) return { x, z }; } return null; }

  #bolt(r, him) {
    if (r.state === 'watch' || r.state === 'graze') this.#say('bolt', r, { first: !this.ever }); this.ever = true; Object.assign(r, { state: 'bolt', startle: -1, to: null, ran: 0, jinks: 0, rest: 0.25, side: 0, close: 99, choose: 0, hole: null, sway: Math.random() * TAU });
    for (const o of this.rabbits) if (o !== r && o.startle < 0 && (o.state === 'graze' || o.state === 'watch') && hypot(o.x - r.x, o.z - r.z) < 14) o.startle = 0.08 + Math.random() * 0.5;       // the rest go when one does
  }
  // For a burrow, by a way that keeps clear of him, and aside when he is upon it.
  #run(r, him, dx, dz, d) {
    r.ran += DT; r.rest -= DT; r.sit += (0 - r.sit) * ease(14); r.down += (0 - r.down) * ease(14); r.look += (0 - r.look) * ease(10); r.close = min(r.close, d);
    if ((r.choose -= DT) < 0) {
      r.choose = 0.25; let best = null; for (const h of r.home.holes) { const x = h.x - r.x, z = h.z - r.z, l = hypot(x, z) || 0.01, at = -(x * dx + z * dz) / (l * d), cost = l + (r.free ? 0 : 55 * ramp(0.35, 0.95, at) * ramp(26, 8, d)) - (h === r.hole ? 7 : 0) + 3 * ((r.luck * 7 + r.home.holes.indexOf(h) * 0.37) % 1); if (!best || cost < best.cost) best = { h, cost }; }
      r.hole = best.h;
    }
    const m = mouth(r.hole, MOUTH + 0.1), tx = m.x - r.x, tz = m.z - r.z, l = hypot(tx, tz) || 0.01; if (l < 0.55) return this.#under(r, him);
    let wx = tx / l, wz = tz / l; const near = r.free ? 0 : ramp(9, 2.5, d), last = ramp(3, 7, l); wx += dx / d * near * 0.7 * last; wz += dz / d * near * 0.7 * last;
    { const w = 0.42 * sin(r.sway + this.time * 5.2) * ramp(14, 5, d) * last * (r.free ? 0 : 1); wx += tz / l * w; wz -= tx / l * w; }              // it never runs quite straight with him behind it
    const q = hypot(wx, wz) || 1, hit = this.block(r.x + wx / q * 1.6, r.z + wz / q * 1.6, 0.5); if (hit) { const s = sign(wx * hit.z - wz * hit.x) || 1; wx += (hit.x + hit.z * s) * 1.5; wz += (hit.z - hit.x * s) * 1.5; }
    let err = wrap(atan2(wx, wz) - r.heading), most = 6.5; const tired = ramp(...TIRES, r.ran), top = r.top * lerp(1, TIRED, r.free ? 0 : tired);
    if (!r.free && d < JINK.near && r.rest < 0 && r.jinks < JINK.most && l > 2.5 && him.v > 4) {
      const at = wrap(atan2(-dx, -dz) - r.heading), to = wrap(atan2(tx, tz) - r.heading); r.jinks++; r.rest = JINK.rest * (1 + 0.35 * r.jinks); r.side = 0.24; r.dodge = (abs(to) > 0.5 ? sign(to) : -sign(at) || 1) * (Math.random() < 0.8 ? 1 : -1); this.#say('jink', r);
    }
    if (r.side > 0) { r.side -= DT; err = r.dodge * 2; most = 8.5; }
    r.want = top * (r.side > 0 ? 0.80 : 1) * (abs(err) > 1.2 && r.v < 3 ? 0.5 : 1); r.spin += (clamp(err * 9, -most, most) - r.spin) * ease(20);
    if (r.free || him.air && him.Y - r.y > 0.9) return;
    const nx = him.x + sin(him.heading) * NOSE * SIZE - r.x, nz = him.z + cos(him.heading) * NOSE * SIZE - r.z; if (hypot(nx, nz) < TOUCH) this.#touched(r);
  }
  #touched(r) { r.free = true; r.vy = 3.5; r.up = max(r.up, 0.01); r.twist = 1; r.v *= 0.75; this.caught++; this.#say('caught', r, { coat: r.coat, text: COATS[r.coat].said }); }
  #under(r, him) { const close = r.close < 9 && !r.free; Object.assign(r, { state: 'down', v: 0, want: 0, up: 0, vy: 0, next: lerp(...BELOW, Math.random()), peek: 0, sunk: 0, twist: 0 }); this.#say('under', r, { close, near: hypot(r.x - him.x, r.z - him.z) }); }

  #move(r) {
    r.sunk = toward(r.sunk, 0, DT * 2); r.v = toward(r.v, r.want, (r.state === 'bolt' ? 17 : 5) * DT, (r.state === 'bolt' ? 14 : 5) * DT); if (r.up < 0.25) r.heading += r.spin * DT;
    const k = 1 - 0.25 * deep(r.x, r.z); r.x += sin(r.heading) * r.v * k * DT; r.z += cos(r.heading) * r.v * k * DT; const hit = this.block(r.x, r.z, 0.16); if (hit) { r.x += hit.x * hit.gap; r.z += hit.z * hit.gap; }
    const was = r.phase; if (r.v > 0.05) { r.phase += r.v / stride(r.v) * DT; if (floor(r.phase) !== floor(was) && r.v > 4) this.#say('patter', r, { gain: r.v / 10 }); } else if (r.phase % 1 > 0.02) { r.phase += DT * 2.2; if (floor(r.phase) !== floor(was)) r.phase = 0; }      // finishes the hop it is in
    if (r.up > 0) { r.up += r.vy * DT; r.vy -= 10.5 * DT; if (r.up <= 0) { r.up = r.vy = r.twist = 0; } }
    r.y = height(r.x, r.z); const t = slope(r.x, r.z, 0.25); r.tilt.x += (t.x - r.tilt.x) * 0.3; r.tilt.z += (t.z - r.tilt.z) * 0.3;
  }
}
// A place on the way out of a burrow, so far from the middle of its mound.
export const mouth = (h, far) => ({ x: h.x + sin(h.face) * far, z: h.z + cos(h.face) * far });

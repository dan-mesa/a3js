// The runaway kite: a kite with a snapped string, blown about the hills with five bows on its tail. He runs it down, leaps for the lowest bow, and it breaks free and is off
// again, lower each time, until the fifth brings it down. He comes to it through a hollow log (hollow.js). This is how the kite flies, the rules and the points.
// kite.js draws it and tally.js keeps score on the screen. Nothing here draws, so tools/chase-check.mjs can run it too.
import * as THREE from 'three';
import { onFace, SIZE, whenDog } from './anatomy.js';
import { BONE } from './skeleton.js';
import { height, woods, deep } from './terrain.js';
import { DT } from './runner.js';
import { LOG, lay, walls, spot } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, atan2, sqrt, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2));

// ---- where ------------------------------------------------------------------------
// It goes round LAND, over woods and tall grass that he has to find a way past. Every chase takes its own way.
export const WAY = { ...lay(3034.5, -625.6, 2.43, 'kite'), alone: true };   // the log he comes out of, and can leave by. No kite flies over it here, so that there is only one to chase
const LAND = { x: 3090, z: -690, from: 45, to: 105 };
const START = spot(WAY, LOG.half + 17);                             // where the kite is waiting

// ---- how it flies -------------------------------------------------------------------
export const BOWS = 5;
// For each bow in turn: how high the kite flies above the end of its tail and how far ahead of it, how fast it drifts when the wind drops, how far it swings from side to side, how long
// before the wind gets up again, and the seconds from one dip of the tail to the next.
const FLIGHT = [
  { up: 4.5, ahead: 6.2, drift: 4.0, swing: 0.00, lull: 12, dip: 2.1 },
  { up: 3.9, ahead: 5.5, drift: 4.3, swing: 0.16, lull: 11, dip: 2.0 },
  { up: 3.3, ahead: 4.8, drift: 4.6, swing: 0.28, lull: 11, dip: 1.9 },
  { up: 2.7, ahead: 4.1, drift: 4.9, swing: 0.40, lull: 10, dip: 1.8 },
  { up: 2.1, ahead: 3.4, drift: 5.2, swing: 0.50, lull: 10, dip: 1.7 },
];
const GUST = 9.4, LOW = 1.16, RISE = 1.15;                          // metres a second in a gust; how high the lowest bow hangs at the bottom of a dip, and how much higher at the top
const NEAR = 13;                                                     // the wind drops, and it waits for him to come this close
const REACH = { flat: 0.62, up: 0.30 }, LEAP = 0.44;                // how near his mouth must come to a bow, and the seconds from a press to the top of a leap

// ---- the rules ------------------------------------------------------------------------
const BOW = 200, NEAT = 100, TRUE = 1.3;                             // points for a bow, and extra for taking it at the top of a leap: he may be rising or falling this fast
const PAR = 100, SECOND = 40;                                        // points for every second under this many
export const ROSETTES = [['Gold', 4000], ['Silver', 2400], ['Bronze', 0]];
const MOUTH = new THREE.Vector3(), held = new THREE.Vector3(); whenDog(() => MOUTH.set(...onFace([0, -0.03, 0.10])));

const open = (x, z) => woods(x, z) < 0.03 && deep(x, z) < 0.05;
const inWood = (x, z) => woods(x, z) > 0.16;

export class Chase {
  constructor({ block = () => null } = {}) { this.trees = block; this.on = false; this.events = []; this.way = WAY; this.logs = [WAY]; this.tip = { x: 0, y: 0, z: 0 }; this.kite = { x: 0, y: 0, z: 0, size: 0.85, flat: 0 }; this.reset(); }
  // `mode` is what it is doing: wait (for him to set off), gust (away over the hills), hover (till he comes), lull (low enough to leap for), held (in his teeth) or down.
  reset() {
    this.mode = 'wait'; this.going = this.running = false; this.time = this.since = this.crack = this.look = this.climb = 0; this.heading = this.toward = WAY.heading; this.v = 0; this.sense = Math.random() < 0.5 ? 1 : -1; this.near = this.ripe = false; this.close = 0; this.leapt = null; this.side = 0; this.goal = null;
    this.high = 2.5; Object.assign(this.tip, { x: START.x, z: START.z, y: height(START.x, START.z) + this.high }); this.swell = 0;
    Object.assign(this.kite, { x: START.x + sin(this.heading) * 6.2, z: START.z + cos(this.heading) * 6.2, y: this.tip.y + 4.2, vx: 0, vy: 0, vz: 0, flat: 0 });
    this.tally = { score: 0, time: 0, bows: 0, times: 0, best: 0, missed: 0, parts: { bows: 0, row: 0, neat: 0, time: 0 }, done: false, rosette: null };
  }
  begin() { this.events.length = 0; this.reset(); this.on = true; }
  end() { this.on = false; this.events.length = 0; }
  get done() { return this.tally.done; }
  get busy() { return this.on && this.going && !this.done; }         // see herd.js
  get lying() { return []; }
  get left() { return BOWS - this.tally.bows; }
  // How far up the lens should look to keep the kite in the picture: 1 is enough for most of the chase, more when it climbs over trees close by.
  get sky() { const k = this.kite, h = this.him; return !h || this.done || this.mode === 'lull' || this.mode === 'held' ? 1 : 1 + clamp((atan2(k.y - h.Y, hypot(k.x - h.x, k.z - h.z) + 3.5) - 0.34) / 0.16, 0, 1.5); }
  get flight() { return FLIGHT[min(this.tally.bows, BOWS - 1)]; }

  block(x, z, r) { const out = this.trees(x, z, r), w = this.on ? walls(WAY, x, z, r) : null; return w && (!out || w.gap > out.gap) ? w : out; }
  // He runs flat out, but settles under the tail when he has caught it up, so that it is the leap that has to be judged.
  pace(him) {
    if (!this.on || this.mode !== 'lull') return Infinity; const e = this.tip, dx = e.x - him.x, dz = e.z - him.z, s = sin(him.heading), c = cos(him.heading), ahead = dx * s + dz * c - 0.50 * SIZE, across = abs(dx * c - dz * s);
    if (ahead > 7 || ahead < -2.5 || across > 3) return Infinity; return clamp(this.v + ahead * 1.3, 2.7, 7.2);
  }
  // The spot he should make for now: towards the tail, but round any wood that is in the way. Tall grass is left for him to weigh up.
  lead(him) {
    const e = this.tip, d = hypot(e.x - him.x, e.z - him.z), on = this.mode === 'lull' ? 2.6 : 0, to = { x: e.x + sin(this.heading) * on, z: e.z + cos(this.heading) * on };      // once under it, he runs with it if (d < 6) { this.side = 0; return to; }
    const want = atan2(to.x - him.x, to.z - him.z), far = min(d, 22); let found = null;
    for (let k = 0; k < 9 && !found; k++) for (const s of this.side < 0 ? [-1, 1] : [1, -1]) {
      const a = want + s * k * 0.24; let free = true; for (let q = 2; q < far && free; q += 2) for (const w of [-1.2, 1.2]) if (inWood(him.x + sin(a) * q + cos(a) * w, him.z + cos(a) * q - sin(a) * w)) free = false;
      if (free) { this.side = k ? s : 0; found = k ? { x: him.x + sin(a) * 10, z: him.z + cos(a) * 10 } : to; break; }
    }
    return found ?? to;
  }

  // Somewhere open to drop to next, farther round the land, with something in between for him to find a way past. It must have room to drift on from there.
  #choose() {
    const e = this.tip, round = atan2(e.x - LAND.x, e.z - LAND.z); let best = null;
    for (let i = 0; i < 60; i++) {
      const a = round + this.sense * lerp(0.5, 1.15, Math.random()), r = lerp(LAND.from, LAND.to, Math.random()), x = LAND.x + sin(a) * r, z = LAND.z + cos(a) * r, l = hypot(x - e.x, z - e.z), h = atan2(x - e.x, z - e.z); let shut = 0, between = 0;
      for (let k = 0; k < 8; k++) if (!open(x + sin(k * PI / 4) * 6, z + cos(k * PI / 4) * 6)) shut++; for (let k = 1; k < 9; k++) if (!open(x + sin(h) * k * 5, z + cos(h) * k * 5)) shut += 0.4;
      for (let k = 1; k < 12; k++) { const X = lerp(e.x, x, k / 12), Z = lerp(e.z, z, k / 12); between += max(min(1, woods(X, Z) * 2), deep(X, Z) * 0.8) / 11; }
      const score = -shut * 0.5 - abs(l - 68) / 22 + min(between, 0.5) * 2.4; if (!best || score > best.score) best = { x, z, score };
    }
    this.goal = best;
  }
  #turn(to, rate) { this.heading = wrap(this.heading + clamp(wrap(to - this.heading), -rate * DT, rate * DT)); }
  #become(mode) { this.mode = mode; this.since = 0; }
  #gust() { this.#choose(); this.#become('gust'); this.events.push({ type: 'gust', x: this.kite.x, y: this.kite.y, z: this.kite.z }); }
  // How high the lowest bow hangs over the ground `ahead` seconds from now, while the wind is down.
  #hang(ahead = 0) { const u = (this.since + ahead) / this.flight.dip; return LOW + RISE * (0.5 + 0.5 * cos(u * PI * 2)) * lerp(0.75, 1, min(1, this.tally.bows / 3)); }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.him = him; this.time += DT; this.since += DT; const T = this.tally, e = this.tip, F = this.flight; if (this.busy) T.time += DT;
    const mouth = him.pose.point(BONE.head, MOUTH, held), flat = hypot(mouth.x - e.x, mouth.z - e.z), off = hypot(him.x - e.x, him.z - e.z), t = this.time; let to = 2.5, rate = 3;
    if (this.mode === 'wait') { this.v = 0; to = 2.5 + 0.25 * sin(t * 2); if (this.running && off < 11) { this.going = true; this.events.push({ type: 'whistle' }); this.#gust(); } }
    else if (this.mode === 'gust') {
      const g = this.goal, l = hypot(g.x - e.x, g.z - e.z); this.#turn(atan2(g.x - e.x, g.z - e.z) + 0.30 * sin(t * 1.1) * smoothstep(l, 8, 30), 1.9); this.v += (GUST * lerp(0.5, 1, smoothstep(l, 2, 18)) - this.v) * DT * 1.8;
      let tree = 0; for (const a of [0, 6, 12, 18]) tree = max(tree, smoothstep(woods(e.x + sin(this.heading) * a, e.z + cos(this.heading) * a), 0, 0.25)); to = lerp(3.6, 10.5, tree); rate = tree ? 1.8 : 1.3;      // up and over the trees
      if (l < 4) { this.toward = this.heading; this.#become('hover'); }
    } else if (this.mode === 'hover') {
      this.v += (0.9 - this.v) * DT * 1.6; this.#turn(this.toward + 0.9 * sin(t * 0.9), 1.0); to = 2.6 + 0.25 * sin(t * 2); rate = 1.6;
      if (off < NEAR) { this.toward = atan2(e.x - him.x, e.z - him.z); this.#become('lull'); }
    } else if (this.mode === 'lull') {
      // Away from him, keeping to open ground.
      if (t > this.look) { this.look = t + 0.35; let least = Infinity, pick = this.toward; for (let k = -6; k <= 6; k++) { const a = this.toward + k * 0.22; let cost = abs(k) * 0.12; for (let q = 3; q <= 21; q += 3) { const x = e.x + sin(a) * q, z = e.z + cos(a) * q; cost += (open(x, z) ? 0 : 1) + (this.trees(x, z, 1.1) ? 1.5 : 0) + max(0, hypot(x - LAND.x, z - LAND.z) - LAND.to - 15) * 0.1; } if (cost < least) { least = cost; pick = a; } } this.toward = pick; }
      this.#turn(this.toward + F.swing * sin(t * 1.25), 0.9); this.v += (F.drift - this.v) * DT * 1.6; to = lerp(this.high, this.#hang(), min(1, this.since * 0.8)); rate = 14;
      if (this.since > F.lull && !him.air && !him.crouch) { T.times = 0; this.events.push({ type: 'away', x: e.x, y: e.y + 0.6, z: e.z }); this.#gust(); }
    } else if (this.mode === 'held') {
      this.v = him.v; this.heading = him.heading; if (T.done ? this.since > 1.3 : this.since > 0.34) { if (T.done) this.#become('down'); else this.#gust(); }
    }
    if (this.mode === 'held') { e.x = mouth.x; e.y = mouth.y; e.z = mouth.z; this.high = e.y - height(e.x, e.z); }
    else if (this.mode === 'down') { this.swell = 0; const g = height(e.x, e.z) + 0.05; e.y += (g - e.y) * DT * 6; this.v = 0; }
    else { e.x += sin(this.heading) * this.v * DT; e.z += cos(this.heading) * this.v * DT; this.high += clamp((to - this.high) * (1 - Math.exp(-rate * DT)), -5.5 * DT, 5.5 * DT); const was = e.y; e.y = height(e.x, e.z) + this.high; this.climb = (e.y - was) / DT; }
    this.#fly(him); if (t > this.crack && !this.done) { const gust = this.mode === 'gust'; this.crack = t + (gust ? 0.22 : 0.5) + Math.random() * (gust ? 0.25 : 0.7); this.events.push({ type: 'flap', gain: gust ? 1 : 0.55, x: this.kite.x, y: this.kite.y, z: this.kite.z }); }

    // ---- his leap. The ring round the bow closes as the dip comes that a leap now would meet, and a tail he has all but reached swings his way a little.
    this.near = this.mode === 'lull' && flat < 1.5; const soon = this.mode === 'lull' ? this.#hang(LEAP - 0.07) : 9, top = 0.50 * SIZE + lerp(0.42, 0.74, clamp(abs(him.v) / 7, 0, 1));
    const rx = mouth.x - e.x + (sin(him.heading) * him.v - sin(this.heading) * this.v) * LEAP, rz = mouth.z - e.z + (cos(him.heading) * him.v - cos(this.heading) * this.v) * LEAP;
    const X = e.x + sin(this.heading) * this.v * LEAP, Z = e.z + cos(this.heading) * this.v * LEAP, over = height(X, Z) + soon - him.Y - top;      // how far above his mouth it will be by then
    this.ripe = this.near && !him.air && hypot(rx, rz) < 0.60 && abs(over) < REACH.up - 0.04 && this.since > 0.9; this.close = this.mode === 'lull' ? clamp((soon - LOW) / RISE, 0, 1) : 1;
    if (this.mode === 'lull') {
      if (flat < (him.air ? 1.2 : 1.6) && flat > 0.1) { const k = min(flat, (him.air ? 1.3 : 0.5) * DT) / flat; e.x += (mouth.x - e.x) * k; e.z += (mouth.z - e.z) * k; }
      if (him.air) { this.leapt ??= { near: 9 }; this.leapt.near = min(this.leapt.near, flat); if (flat < REACH.flat && abs(mouth.y - e.y) < REACH.up) { this.leapt = null; this.#take(him, abs(him.air.vy) < TRUE); } }
      else if (this.leapt) { if (this.leapt.near < 1.8) { T.times = 0; T.missed++; this.events.push({ type: 'missed', x: e.x, y: e.y + 0.3, z: e.z }); } this.leapt = null; }
    } else this.leapt = null;
  }
  // The kite itself: pulled along ahead of the end of its tail, and tugged about by it.
  #fly(him) {
    const k = this.kite, e = this.tip, F = this.flight, { mode } = this;
    if (mode === 'down' || (mode === 'held' && this.done)) {          // it comes down in front of him and lies on the grass
      const at = this.fell ??= { x: e.x + sin(this.heading + 0.5) * 3.4, z: e.z + cos(this.heading + 0.5) * 3.4 }; if (mode === 'held') { at.x = e.x + sin(him.heading + 0.5) * 3.2; at.z = e.z + cos(him.heading + 0.5) * 3.2; }
      const f = 1 - Math.exp(-DT * 3); k.x += (at.x - k.x) * f; k.z += (at.z - k.z) * f; const g = height(k.x, k.z) + 0.16; k.y += clamp(g - k.y, -DT * 3.2, DT * 3); k.flat += (1 - smoothstep(k.y - g, 0, 0.9) - k.flat) * f; return;
    }
    this.fell = null; const gust = mode === 'gust' ? 1 : 0; this.swell += (gust - this.swell) * DT * 1.2; const a = this.heading, far = F.ahead * (1 + 0.35 * this.swell), up = F.up * (1 + 0.15 * this.swell) - (mode === 'held' ? 1.6 : 0), t = this.time, w = mode === 'held' ? 60 : 12;
    const x = e.x + sin(a) * far + cos(a) * 0.5 * sin(t * 1.3), z = e.z + cos(a) * far - sin(a) * 0.5 * sin(t * 1.3), y = e.y + up + 0.3 * sin(t * 1.7), damp = 2 * sqrt(w) * 0.75, s = sin(a) * this.v, c = cos(a) * this.v;
    k.vx += ((x - k.x) * w - (k.vx - s) * damp) * DT; k.vy += ((y - k.y) * w - (k.vy - (mode === 'gust' ? this.climb : 0)) * damp) * DT; k.vz += ((z - k.z) * w - (k.vz - c) * damp) * DT; k.x += k.vx * DT; k.y = max(k.y + k.vy * DT, height(k.x, k.z) + 1.4); k.z += k.vz * DT;
  }
  #take(him, neat) {
    const T = this.tally, e = this.tip; T.bows++; T.times++; T.best = max(T.best, T.times); this.#score('bows', BOW); this.#score('row', BOW * (T.times - 1)); if (neat) this.#score('neat', NEAT);
    this.events.push({ type: 'clear', points: BOW * T.times + (neat ? NEAT : 0), times: T.times, neat, n: T.bows * 2 - 1, x: e.x, y: e.y + 0.4, z: e.z }); this.#become('held'); if (T.bows === BOWS) this.#finish();
  }
  #score(part, points) { this.tally.parts[part] += points; this.tally.score += points; }
  #finish() {
    const T = this.tally, e = this.tip; T.done = true; this.#score('time', Math.round(max(0, PAR - T.time) * SECOND / 10) * 10); T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0];
    this.events.push({ type: 'done', x: e.x, y: e.y, z: e.z });
  }
}

// The long throw: two wooden throwers face each other down a mown field and send eight discs over his head, each farther than the last and bent by a wind that is never the same twice.
// He stands in the ring by one of them, a disc goes up, and he has to get under it and leap. Wherever he catches it he is nearer the other thrower, so he carries it on to there, and the
// next comes back the other way. He arrives through a hollow log (hollow.js). This is how discs fly, the rules and the points; disc.js draws it and tally.js keeps score on the screen.
// Nothing here draws, so tools/throw-check.mjs can run it too.
import * as THREE from 'three';
import { onFace, SIZE, whenDog } from './anatomy.js';
import { BONE } from './skeleton.js';
import { height, CUT } from './terrain.js';
import { DT, PACE } from './runner.js';
import { LOG, lay, walls } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, atan2, round, random, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2));

// ---- where ------------------------------------------------------------------------
// The field runs along `heading`. `at` gives a place on it: metres along from the middle, and across.
const HEADING = 0.10, S = sin(HEADING), C = cos(HEADING);
export const at = (along, across) => ({ x: CUT.x + S * along + C * across, z: CUT.z + C * along - S * across });
const APART = 24, FRONT = 6;                                         // each thrower is this far from the middle, and its ring this far in front of it
export const SPOT = 2.6;                                             // the radius of a ring
// The two throwers: where each stands, which way it throws, the ring in front, where he leaves the discs he brings, and the windsock off to one side.
export const ENDS = [-1, 1].map((e) => ({ ...at(e * APART, 0), heading: wrap(HEADING + (e > 0 ? PI : 0)), ring: at(e * (APART - FRONT), 0), pile: at(e * (APART - 0.4), 1.5), sock: at(e * (APART - 15), e * 13), masts: [-1.15, 1.15].map((a) => at(e * (APART + 0.3), a)) }));
export const WAY = (() => { const p = at(-APART - 13, 6), to = ENDS[0].ring; return { ...lay(p.x, p.z, atan2(to.x - p.x, to.z - p.z), 'throw'), alone: true }; })();   // the log he comes out of, and can leave by. Nothing flies over it, so that only discs are in the sky

// ---- how they fly -------------------------------------------------------------------
// For each throw: how far it goes, how far the wind carries it sideways by the end, how high it climbs, and how many seconds he has to spare if he runs straight to it.
const THROWS = [
  { long: 30, bend: 0, high: 3.0, spare: 1.2 }, { long: 34, bend: 6, high: 3.5, spare: 1.0 }, { long: 38, bend: 10, high: 4.0, spare: 0.8 }, { long: 42, bend: 14, high: 4.4, spare: 0.6 },
  { long: 46, bend: 17, high: 4.8, spare: 0.45 }, { long: 50, bend: 20, high: 5.2, spare: 0.3 }, { long: 54, bend: 23, high: 5.6, spare: 0.2 }, { long: 58, bend: 26, high: 6.0, spare: 0.1 },
];
export const COUNT = THROWS.length;
const FROM = 1.5, CLIMB = 0.36, SINK = 1.35;                          // the height it leaves the thrower at, the share of the flight spent climbing, and how it settles: more than 1 and it floats at the end
const SLOWS = 2.4, MEET = 1.2;                                       // how quickly it loses speed (it goes off far faster than he can, so that it stays ahead of him and in the picture), and the height at which a leap meets it
const LEAP = 0.44, REACH = { flat: 0.60, up: 0.30 }, LOW = { flat: 0.46, up: 0.22 };   // seconds from a press to the top of a leap, and how near his mouth must come: in the air, and with his feet on the ground

// ---- the rules ------------------------------------------------------------------------
const METRE = 5, HIGH = 150, MOST = 5;                                // points for each metre it flew, for the highest catch there is, and the most a row multiplies by
export const ROSETTES = [['Gold', 8000], ['Silver', 4000], ['Bronze', 0]];
const MOUTH = new THREE.Vector3(), held = new THREE.Vector3(); whenDog(() => MOUTH.set(...onFace([0, -0.03, 0.10])));

const gone = (u) => (1 - Math.exp(-SLOWS * u)) / (1 - Math.exp(-SLOWS)), blown = (u) => u ** 3;      // how much of the way, and of the wind's push, is behind it
// One flight, as a function of time. `wind` is in metres a second.
function flight(end, { long, bend, high, spare }, wind) {
  const meet = 1 - (1 - CLIMB) * (MEET / high) ** (1 / SINK), T = ((long - FRONT) / PACE.run + 0.9 + spare) / meet; let to = null;
  for (let i = 0; i < 40 && !to; i++) { const a = end.heading + (random() - 0.5) * 0.9, p = { x: end.x + sin(a) * long, z: end.z + cos(a) * long }; if (i === 39 || (hypot(p.x - CUT.x, p.z - CUT.z) < CUT.r - 9 && [...ENDS, ...ENDS.map((e) => e.sock), WAY].every((o) => hypot(p.x - o.x, p.z - o.z) > 6.5))) to = p; }
  const push = (bend ? T / 3 : 0), wx = wind.x * push, wz = wind.z * push, dx = to.x - end.x - wx, dz = to.z - end.z - wz;
  return { T, meet: meet * T, to, place(t, out) { const u = clamp(t / T, 0, 1), g = gone(u), b = blown(u); out.x = end.x + dx * g + wx * b; out.z = end.z + dz * g + wz * b; out.up = u < CLIMB ? lerp(FROM, high, sin(u / CLIMB * PI / 2)) : high * (1 - (u - CLIMB) / (1 - CLIMB)) ** SINK; return out; } };
}

export class Throw {
  constructor({ block = () => null } = {}) { this.trees = block; this.on = false; this.events = []; this.way = WAY; this.logs = [WAY]; this.disc = { x: 0, y: 0, z: 0, up: 0, vx: 0, vz: 0, n: 0 }; this.reset(); }
  // `mode` is what is going on: back (he is to go to the next ring), set (he is in it, and has to turn to the field), fly, or held (in his teeth, for a moment, or for good at the end).
  reset() {
    this.mode = 'back'; this.going = this.running = this.bites = false; this.time = this.since = 0; this.side = 0; this.left = []; this.leapt = null; this.ripe = false; this.close = 1; this.glow = 0; this.slip = { x: 0, z: 0 }; this.flight = null; this.him = null; this.swung = [-9, -9];
    this.tally = { score: 0, time: 0, n: 0, caught: 0, times: 0, best: 0, farthest: 0, parts: { long: 0, high: 0, row: 0 }, done: false, rosette: null }; this.wind = { x: 0, z: 0 }; this.air = { x: 0, z: 0 }; this.#weather();
  }
  begin() { this.events.length = 0; this.reset(); this.on = true; }
  end() { this.on = false; if (this.him) this.him.hold = 0; this.events.length = 0; }
  get done() { return this.tally.done; }
  get busy() { return this.on && this.going && !this.done; }         // see herd.js
  get lying() { return []; }
  get from() { return ENDS[this.side]; }
  get next() { return THROWS[min(this.tally.n, COUNT - 1)]; }
  // How far up the lens should look to keep the disc in the picture.
  get sky() { const d = this.disc, h = this.him; return !h || this.mode !== 'fly' ? 0 : clamp((atan2(d.y - h.Y, hypot(d.x - h.x, d.z - h.z) + 3.5) - 0.12) / 0.18, 0, 2.3); }

  block(x, z, r) {
    let out = this.trees(x, z, r); const take = (w) => { if (w && (!out || w.gap > out.gap)) out = w; }; if (!this.on) return out; take(walls(WAY, x, z, r));
    for (const e of ENDS) for (const [o, R] of [[e, 0.62], [e.sock, 0.06], ...e.masts.map((p) => [p, 0.07])]) { const dx = x - o.x, dz = z - o.z, d = hypot(dx, dz), gap = R + r - d; if (gap > 0) take({ gap, x: dx / (d || 1), z: dz / (d || 1) }); }
    return out;
  }
  // He slows down to turn round in the ring, and under a disc that is coming down he settles to its pace, so that it is the leap that has to be judged.
  pace(him) {
    if (!this.on || this.done) return Infinity; const ring = this.from.ring, off = hypot(him.x - ring.x, him.z - ring.z);
    if (this.mode === 'set') return 2.3; if (this.mode === 'back') return off < 8 ? 2.3 + max(0, off - 2) * 0.8 : Infinity; if (this.mode !== 'fly') return Infinity;
    const d = this.disc, p = this.spot(), left = this.flight.meet - this.since, s = sin(him.heading), c = cos(him.heading), to = (o) => ({ ahead: (o.x - him.x) * s + (o.z - him.z) * c - 0.50 * SIZE, across: abs((o.x - him.x) * c - (o.z - him.z) * s) });
    if (left > 0.5) { const { ahead, across } = to(p); return ahead > 14 || across > max(2.5, ahead) || ahead < -2 ? Infinity : clamp(ahead / (left - 0.1), 0, PACE.run); }       // there as it comes down to him, and not before
    const { ahead, across } = to(d); return ahead > 8 || ahead < -4 || across > 3 ? Infinity : clamp(d.vx * s + d.vz * c + ahead / 0.5, 0, PACE.run);
  }
  // Where the disc would come down if it held the way it is going now. The wind has not finished with it, so at first this is well out, and it slides towards the truth as the disc does.
  spot() {
    const d = this.disc, f = this.flight, v = hypot(d.vx, d.vz) || 1, m = f.place(f.meet, {}), far = this.since < f.meet ? hypot(m.x - d.x, m.z - d.z) : 0; return { x: d.x + d.vx / v * far, z: d.z + d.vz / v * far };
  }
  // The spot he should make for now.
  lead(him) {
    if (this.mode === 'set') { const a = this.from.heading, r = this.from.ring; return { x: r.x + sin(a) * 30, z: r.z + cos(a) * 30 }; }
    if (this.mode !== 'fly') return this.from.ring;
    const p = this.spot(), d = this.disc; if (hypot(p.x - him.x, p.z - him.z) > 3 && hypot(d.x - him.x, d.z - him.z) > 3) return p; return { x: d.x + d.vx * 1.2, z: d.z + d.vz * 1.2 };      // once under it, he runs with it
  }

  // The wind for the next throw: mostly across the field, from either side.
  #weather() {
    const { long, bend, high, spare } = this.next, T = flight(this.from, { long, bend, high, spare }, { x: 0, z: 0 }).T, side = (random() < 0.5 ? -1 : 1) * bend / (T / 3), along = (random() - 0.5) * 0.7 * abs(side), a = this.from.heading;
    this.wind.x = cos(a) * side + sin(a) * along; this.wind.z = -sin(a) * side + cos(a) * along;
  }
  #become(mode) { this.mode = mode; this.since = 0; }
  #throw(him) {
    const e = this.from, d = this.disc; this.flight = flight(e, this.next, this.wind); this.slip.x = this.slip.z = 0; d.n = this.tally.n; this.flight.place(0, d); d.y = height(d.x, d.z) + d.up; this.swung[this.side] = this.time; this.leapt = null; this.#become('fly');
    this.events.push({ type: 'fling', x: e.x, y: d.y, z: e.z }); him.bark?.(0.7); if (!this.going) { this.going = true; this.events.push({ type: 'whistle' }); }
  }
  // On to the other thrower.
  #turnOver() { this.side = 1 - this.side; if (++this.tally.n === COUNT) this.#finish(); else this.#weather(); }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.him = him; this.time += DT; this.since += DT; const T = this.tally, d = this.disc; if (this.busy) T.time += DT;
    for (const k of ['x', 'z']) this.air[k] += (this.wind[k] - this.air[k]) * DT * 1.4; const mouth = him.pose.point(BONE.head, MOUTH, held), ring = this.from.ring, off = hypot(him.x - ring.x, him.z - ring.z); this.glow *= Math.exp(-DT * 2); this.ripe = false;
    if (this.mode === 'back' && !this.done) { if (this.running && off < SPOT - 0.3) { this.#drop(him); this.#become('set'); this.glow = 1; this.events.push({ type: 'pole', n: 0, x: ring.x, z: ring.z }); } }
    else if (this.mode === 'set') { if (off > 7) this.#become('back'); else if (this.since > 0.45 && abs(wrap(him.heading - this.from.heading)) < 0.9) this.#throw(him); }
    else if (this.mode === 'fly') this.#fly(him, mouth);
    else if (this.mode === 'held' && !this.done && this.since > 0.5) this.#become('back');
    if (this.bites) { d.x = mouth.x; d.y = mouth.y; d.z = mouth.z; } him.hold = this.bites ? 1 : 0;
  }
  // He leaves what he has brought on the pile.
  #drop() { if (!this.bites) return; this.bites = false; const p = this.from.pile, n = this.left.filter((l) => l.end === this.side).length; this.left.push({ end: this.side, n: this.disc.n, x: p.x + 0.03 * sin(n * 2.4), z: p.z + 0.03 * cos(n * 2.4), y: height(p.x, p.z) + 0.05 + n * 0.035 }); }
  #fly(him, mouth) {
    if (him.held > 0) him.held = max(him.held, 3.2);                     // off like a shot: no walk and trot first
    const T = this.tally, d = this.disc, f = this.flight, t = this.since, { slip } = this, x0 = d.x, z0 = d.z, place = (s) => { const p = f.place(s, {}); p.x += slip.x; p.z += slip.z; p.y = height(p.x, p.z) + p.up; return p; };
    let flat = hypot(mouth.x - d.x, mouth.z - d.z); if (d.up < 2 && flat < 1.5 && flat > 0.1) { const k = min(flat, (him.air ? 1.3 : 0.5) * DT) / flat; slip.x += (mouth.x - d.x) * k; slip.z += (mouth.z - d.z) * k; }        // a disc he has all but reached comes his way a little
    const now = place(t), soon = place(t + 0.05); d.vx = (soon.x - now.x) / 0.05; d.vz = (soon.z - now.z) / 0.05; Object.assign(d, now); flat = hypot(mouth.x - d.x, mouth.z - d.z);
    // ---- his leap. The ring round the disc closes as the moment to press comes, and turns gold while a leap would meet it.
    const then = place(t + LEAP), top = 0.50 * SIZE + lerp(0.42, 0.74, clamp(abs(him.v) / 7, 0, 1)), over = place(t + LEAP - 0.04).y - him.Y - top, rx = mouth.x + sin(him.heading) * him.v * LEAP - then.x, rz = mouth.z + cos(him.heading) * him.v * LEAP - then.z;
    this.ripe = !him.air && hypot(rx, rz) < 0.62 && abs(over) < REACH.up - 0.05; this.close = clamp(over / 2.2, 0, 1);
    if (him.air) { this.leapt ??= { near: 9 }; this.leapt.near = min(this.leapt.near, flat); } else this.leapt = null; const up = abs(mouth.y - d.y), r = him.air ? REACH : LOW;
    if (flat < r.flat && up < r.up) return this.#take(him, mouth); if (t < f.T && d.up > 0.06) return;
    T.times = 0; this.events.push({ type: 'missed', x: d.x, y: d.y + 0.5, z: d.z }); this.left.push({ end: -1, n: d.n, x: x0, z: z0, y: height(x0, z0) + 0.05 }); this.#become('back'); this.#turnOver();
  }
  #take(him, mouth) {
    const T = this.tally, e = this.from, d = this.disc, metres = round(hypot(mouth.x - e.x, mouth.z - e.z)), high = him.air ? round(clamp((mouth.y - height(mouth.x, mouth.z) - 0.55) / 0.65, 0, 1) * HIGH / 10) * 10 : 0, worth = metres * METRE + high;
    T.caught++; T.times = him.air ? min(MOST, T.times + 1) : max(1, T.times); T.best = max(T.best, T.times); T.farthest = max(T.farthest, metres); this.#score('long', metres * METRE); this.#score('high', high); this.#score('row', worth * (T.times - 1));
    this.bites = true; this.events.push({ type: 'snap', x: d.x, y: d.y, z: d.z }, { type: 'clear', points: worth * T.times, times: T.times, metres, neat: high >= 130, leapt: high > 0, n: T.n, x: d.x, y: d.y + 0.5, z: d.z }); this.#become('held'); this.#turnOver();
  }
  #score(part, points) { this.tally.parts[part] += points; this.tally.score += points; }
  #finish() { const T = this.tally; T.done = true; T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0]; this.events.push({ type: 'done', x: this.him.x, y: this.him.Y, z: this.him.z }); }
}

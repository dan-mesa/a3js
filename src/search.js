// Lost Bramble: his toy ram is lost in deep grass, and he finds him by nose. Scent drifts from where a thing lies, down the wind, in a band that winds and widens. He has to come across
// that band and follow it up the wind. On the way are tufts of blue wool, each of which leads to the next, and Bramble lies at the end. He comes to it through a hollow log (hollow.js).
// This is how the scent lies, the rules and the points. wool.js draws it and tally.js keeps score on the screen. Nothing here draws, so tools/search-check.mjs can run it too.
import * as THREE from 'three';
import { DOG, onFace, whenDog } from './anatomy.js';
import { BONE } from './skeleton.js';
import { height, woods, GROWN, NEST } from './terrain.js';
import { DT } from './runner.js';
import { LOG, lay, walls } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, exp, atan2 } = Math, toward = (x, to, up, down = up) => x + clamp(to - x, -down, up);

// ---- where ------------------------------------------------------------------------
export const WIND = { x: 0.8, z: 0.6 };                              // the way it blows: the same as windAt in shared.js, so that grass and scent go together
// Metres up the wind from the middle of the tall grass, and across it.
const at = (up, across) => ({ x: GROWN.x - WIND.x * up - WIND.z * across, z: GROWN.z - WIND.z * up + WIND.x * across });
const EDGE = at(-GROWN.r - 5, 0);
export const WAY = lay(EDGE.x, EDGE.z, atan2(-WIND.x, -WIND.z), 'bramble');   // the log he comes out of, and can leave by. It points into the wind
// For each thing in turn, how far up the wind it lies from the last, and how far to one side: least and most. The first is straight ahead, so that he learns what scent looks like.
const LEGS = [{ up: [25, 29], side: [0, 4] }, { up: [22, 27], side: [11, 15] }, { up: [22, 27], side: [14, 20] }, { up: [26, 32], side: [18, 25] }];
export const THINGS = LEGS.length;

// ---- scent ---------------------------------------------------------------------------
export const FAR = 52;                                               // metres it carries
// How far to one side the middle of the band is, `d` metres down the wind, at time t. The same as winding() in wool.js.
export const winding = (d, t, luck) => min(1, d / 12) * (1.7 * sin(d * 0.19 - t * 0.35 + luck) + 1.1 * sin(d * 0.083 - t * 0.17 + luck * 2.3));
export const width = (d) => 0.9 + 0.095 * max(0, d);                  // half as wide as it is there
const least = () => 0.045 / DOG.skill.nose;                           // the faintest he can smell

// ---- the rules ------------------------------------------------------------------------
const TUFT = 200, RAM = 400, ROW = 200;                              // points for a tuft and for Bramble, and extra for each one before it that he kept the scent of
const COLD = 5;                                                      // seconds without scent, once he has it, before it counts as lost
const PAR = 200, SECOND = 15;                                        // points for every second under this many
export const ROSETTES = [['Gold', 3400], ['Silver', 2200], ['Bronze', 0]];
const SEEK = 2.6, CLOSE = 1.5;                                       // as fast as he goes with nothing to smell, and when the scent is strongest: a dog cannot sniff at a run
const MOUTH = new THREE.Vector3(), held = new THREE.Vector3(); whenDog(() => MOUTH.set(...onFace([0, -0.03, 0.10])));
const GRAB = 0.46, LIFT = 1.15;                                      // seconds from finding Bramble to having him in his teeth, and to having his head up again

export class Search {
  constructor({ block = () => null } = {}) { this.trees = block; this.on = false; this.events = []; this.way = WAY; this.logs = [WAY]; this.thing = { x: 0, z: 0, n: 0 }; this.reset(); }
  reset() {
    this.running = this.going = false; this.time = 0; this.scent = this.keen = 0; this.caught = false; this.without = 0; this.high = 0; this.next = 0.6; this.since = -1; this.trail = []; this.finds = []; this.nose = 0; this.squeaks = 0; this.apart = null;
    this.sense = Math.random() < 0.5 ? 1 : -1; this.up = -GROWN.r - 1; this.across = 0; this.tally = { score: 0, time: 0, found: 0, times: 0, best: 0, lost: 0, parts: { found: 0, row: 0, time: 0 }, done: false, rosette: null }; this.#hideNext();
  }
  begin() { this.events.length = 0; this.reset(); this.on = true; }
  end() { this.on = false; this.events.length = 0; NEST.r = 0; }
  get done() { return this.tally.done; }
  get busy() { return this.on && this.going && !this.done; }        // see herd.js
  get lying() { return this.ram && this.since < GRAB ? [{ x: this.thing.x, z: this.thing.z, wide: 0.22, long: 0.26, heading: this.thing.facing }] : []; }
  get ram() { return this.thing.n === THINGS - 1; }                // whether it is Bramble himself he is after
  get face() { return this.since > 0 ? 2.5 : 0; }                   // round to see what he has got
  block(x, z, r) { const out = this.trees(x, z, r), w = this.on ? walls(WAY, x, z, r) : null; return w && (!out || w.gap > out.gap) ? w : out; }
  pace() { return !this.on ? Infinity : this.since >= 0 && this.since < LIFT ? 0 : this.done ? 2.6 : lerp(SEEK, CLOSE, smoothstep(this.scent, 0, 0.85)); }
  // How far off he makes out the scent on the wind. His nose is over the grass when he leaps, and it carries farther there. If he has been without it for long, a little more each second. Some dogs have a better nose than others.
  get reach() { return (7 + 11 * smoothstep(this.high, 0, 1)) * DOG.skill.nose + clamp((this.without - 8) * 0.8, 0, 13); }

  #hideNext() {
    const n = this.tally.found, L = LEGS[n], pick = ([a, b]) => lerp(a, b, Math.random()); let best = null;
    for (let i = 0; i < 40; i++) {
      const s = Math.random() < 0.72 ? this.sense : -this.sense, up = this.up + pick(L.up), across = this.across + s * pick(L.side), p = at(up, across), off = hypot(up, across), tree = this.trees(p.x, p.z, 2.2) ? 1 : 0;
      const cost = max(0, off - GROWN.r + 9) + tree * 20 + (woods(p.x, p.z) > 0.04 ? 20 : 0) + Math.random() * 0.1; if (!best || cost < best.cost) best = { ...p, up, across, cost, s };
    }
    this.sense = -best.s; this.up = best.up; this.across = best.across; this.caught = false; this.keen = this.without = 0; this.apart = null;
    this.thing = { x: best.x, z: best.z, y: height(best.x, best.z), n, luck: Math.random() * 6.28, facing: Math.random() * 6.28 }; if (n === THINGS - 1) Object.assign(NEST, { x: best.x, z: best.z, r: 0.55 }); else NEST.r = 0;
  }
  // A place as the wind sees it: how far down the wind from the thing, and how far to one side of the middle of its scent.
  drift(x, z) { const o = this.thing, dx = x - o.x, dz = z - o.z, down = dx * WIND.x + dz * WIND.z; return { down, side: -dx * WIND.z + dz * WIND.x - (down > 0 ? winding(down, this.time, o.luck) : 0), off: hypot(dx, dz) }; }
  // How strong the scent is at a place, 0 to 1.
  smell(x, z) {
    const { down, side, off } = this.drift(x, z), near = exp(-((off / 1.5) ** 2)); if (down <= 0 || down > FAR) return near;
    return max(near, exp(-((side / width(down)) ** 2)) * (0.26 + 0.66 * exp(-down / 13)) * smoothstep(down, 0, 1) * smoothstep(FAR - down, 0, 8));
  }
  // What to say about it: how warm he is, and if he has lost it, what to do.
  get word() {
    if (this.since >= 0) return null; const s = this.keen, h = this.him; if (!h || !this.running) return null;
    if (s > 0.72) return 'Right here!'; if (s > 0.52) return 'Strong scent'; if (s > least()) return s > 0.36 ? 'Warmer' : 'Faint scent';
    if (hypot(h.x - GROWN.x, h.z - GROWN.z) > GROWN.r + 12) return 'Nothing out here. Back to the tall grass';
    if (this.caught && this.without < 1.2) return 'Faint scent';                 // it comes and goes at the edges
    const { down } = this.drift(h.x, h.z); if (this.without > 6 && down < -3) return 'Gone past it. Turn back'; if (this.without > 9 && this.worse) return 'Wrong way. Try the other side'; const over = abs(-sin(h.heading) * WIND.z + cos(h.heading) * WIND.x) > 0.7; return `${this.caught ? 'Lost it' : 'No scent'}. ${over ? 'Keep going across the wind' : 'Try left or right'}`;
  }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.him = him; this.time += DT; const T = this.tally, o = this.thing, t = this.time, mouth = him.pose.point(BONE.head, MOUTH, held);
    if (this.since >= 0) return this.#carry(him);
    if (!this.going && this.running && hypot(him.x - WAY.x, him.z - WAY.z) > LOG.half + 2.2) this.going = true; if (this.going) T.time += DT;
    const s = this.scent = this.smell(mouth.x, mouth.z); this.keen += ((s > least() ? s : 0) - this.keen) * (1 - exp(-DT * 5)); this.high = him.air ? 1.35 : max(0, this.high - DT / 2);
    // He breathes it in quicker as it gets stronger.
    const has = s > least(); him.keen = smoothstep(s, least(), 0.8); this.nose = toward(this.nose, has ? lerp(0.42, 0.66, s) : 0.30, DT * 1.4); him.nose = this.nose * (him.air ? 0 : 1);
    if (this.going && (this.next -= DT) < 0 && !him.air) { this.next = has ? lerp(0.52, 0.17, smoothstep(s, 0, 0.9)) : 1.3; him.sniff(has ? lerp(0.55, 1.1, s) : 0.35); }
    // Which way he has been heading, when he has nothing to go by: nearer to the band of scent, or farther from it.
    const { side } = this.drift(him.x, him.z); this.apart ??= abs(side); this.apart += (abs(side) - this.apart) * (1 - exp(-DT / 2.5)); this.worse = abs(side) > this.apart + 1.2;
    if (has) { this.caught = true; this.cold = false; this.without = 0; } else if (this.going) { this.without += DT; if (this.caught && !this.cold && this.without > COLD) { this.cold = true; this.caught = false; if (T.times) { T.times = 0; } T.lost++; this.events.push({ type: 'cold', x: him.x, y: him.Y + 1, z: him.z }); } }
    const last = this.trail.at(-1); if (!last || hypot(him.x - last.x, him.z - last.z) > 0.8) this.trail.push({ x: him.x, z: him.z, s: has ? s : 0 });
    if (this.going && hypot(mouth.x - o.x, mouth.z - o.z) < (this.ram ? 0.42 : 0.62) && !him.air) this.#find(him);
  }
  #find(him) {
    const T = this.tally, o = this.thing, ram = this.ram; T.found++; T.times++; T.best = max(T.best, T.times); const points = ram ? RAM : TUFT, row = ROW * (T.times - 1); this.#score('found', points); this.#score('row', row); this.finds.push({ x: o.x, z: o.z });
    this.events.push({ type: 'clear', points: points + row, times: T.times, ram, n: T.found * 2 - 1, x: o.x, y: o.y + 1.1, z: o.z }); if (!ram) return this.#hideNext();
    this.since = 0; him.keen = 1; this.#score('time', Math.round(max(0, PAR - T.time) * SECOND / 10) * 10);
  }
  // Down for him, up with him in his teeth, and two squeaks to be sure.
  #carry(him) {
    const t = (this.since += DT), T = this.tally; this.scent = this.keen = 0; him.keen = 1; NEST.r = lerp(0.55, 1.5, smoothstep(t, 0.3, 1.5));
    him.nose = t < GRAB ? toward(him.nose, 1, DT * 3) : toward(him.nose, 0, DT * 1.9); him.hold = smoothstep(t, 0, 0.2); him.bite = 0;
    [1.5, 2.05].forEach((at, i) => { if (t > at && t < at + 0.2) him.bite = smoothstep(t, at, at + 0.06); if (t > at && this.squeaks === i) { this.squeaks++; this.events.push({ type: 'squeak', x: him.x, z: him.z, rate: i ? 1.06 : 1 }); } });
    if (!T.done && t > LIFT) { T.done = true; T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0]; this.events.push({ type: 'done', x: him.x, y: him.Y, z: him.z }); }
  }
  #score(part, points) { this.tally.parts[part] += points; this.tally.score += points; }
}

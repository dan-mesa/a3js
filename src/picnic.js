// The picnic: five good things to eat on a rug in the middle of a lawn, and a gaggle of geese minding them. He creeps in from the tall grass, takes one in his teeth, and has to get it
// back into the tall grass to eat it. Geese cannot see into tall grass or over it. On the lawn they see what is in front of them, unless their heads are down to graze. Creeping is silent;
// running can be heard. If one stares at him he can freeze, as a collie does, and unless it is very near it loses interest. A goose that has made up its mind comes after him, and a peck makes him drop what he has. Each thing eaten wakes another goose. He comes here through a hollow log
// (hollow.js). This is the rules, the points and what goes on in a goose's head; geese.js draws it and tally.js keeps score on the screen. Nothing here draws, so tools/picnic-check.mjs can play it too.
import * as THREE from 'three';
import { onFace, whenDog } from './anatomy.js';
import { BONE } from './skeleton.js';
import { height, slope, deep, LAWN, VIEW } from './terrain.js';
import { DT } from './runner.js';
import { LOG, lay, walls } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, atan2, floor, random, PI } = Math;
const wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), ease = (rate) => 1 - Math.exp(-rate * DT), toward = (x, to, up, down = up) => x + clamp(to - x, -down, up), some = (a, b) => a + (b - a) * random();

// ---- where ------------------------------------------------------------------------
const INTO = 190 * PI / 180, OUT = LAWN.r + LAWN.band + 6;
export const WAY = lay(LAWN.x - sin(INTO) * OUT, LAWN.z - cos(INTO) * OUT, INTO, 'picnic');   // the log he comes out of, and can leave by. It points at the rug, with the sun behind him
// A place on the rug: metres across it and along it from the middle.
export const onRug = (a, b) => ({ x: LAWN.x + cos(LAWN.turn) * a + sin(LAWN.turn) * b, z: LAWN.z - sin(LAWN.turn) * a + cos(LAWN.turn) * b });
export const BASKET = { ...onRug(0, 0.05), r: 0.30 }, PARASOL = { ...onRug(-1.75, -0.9), r: 0.06 };

// ---- what there is to eat ---------------------------------------------------------------
// The sausages come last, out of the basket, once the rest is gone.
export const FOODS = [
  { kind: 'sandwich', name: 'sandwich', points: 200, at: [-0.95, 0.72] }, { kind: 'cheese', name: 'cheese', points: 200, at: [0.98, 0.70] },
  { kind: 'pie', name: 'pie', points: 200, at: [0.95, -0.74] }, { kind: 'melon', name: 'melon', points: 200, at: [-0.92, -0.70] }, { kind: 'sausages', name: 'sausages', points: 400, at: [0.30, 0.62] },
].map((f) => ({ ...f, ...onRug(...f.at) }));
export const COUNT = FOODS.length, LAST = COUNT - 1;

// ---- the rules ------------------------------------------------------------------------
const MOST = 5;                                                      // how many times over a thing can count, for taking this many in a row without being chased
const PAR = 300, SECOND = 2;                                        // points for every second under this many
export const ROSETTES = [['Gold', 3200], ['Silver', 1800], ['Bronze', 0]];
export const CREEP = 2.0;                                            // metres a second, unless he is told to run or is being chased
const LADEN = 4.7;                                                  // the most he can run with his mouth full. A goose is quicker
const HEARD = 12;                                                    // metres off that he can be heard at a flat run
const CHEW = 1.7, BITES = [0.3, 0.62, 0.94, 1.26];                   // seconds to eat a thing, and when he bites
const MOUTH = new THREE.Vector3(), held = new THREE.Vector3(); whenDog(() => MOUTH.set(...onFace([0, -0.03, 0.10])));

// ---- the geese -------------------------------------------------------------------------
export const GEESE = 5;
const AWAKE = 2;                                                     // at first. The rest are asleep by the rug
export const SIGHT = 9.5;                                             // metres they see
const WALK = 0.75, SEEK = 1.5, CHASE = 5.7;                          // metres a second
const PECK = 0.72;                                                   // how near one must come
export const RAYS = 16;                                              // its view is worked out in this many directions, and drawn from the same numbers, so that the light on the grass never lies
const NEAR = 2.3;                                                    // metres. Any nearer, and freezing does not fool it
const HIDDEN = 0.5;                                                  // grass this deep hides him, and stops a goose

export class Picnic {
  constructor({ block = () => null } = {}) { this.trees = block; this.on = false; this.events = []; this.way = WAY; this.logs = [WAY]; this.geese = []; this.foods = FOODS.map((f) => ({ ...f })); this.reset(); }
  reset() {
    this.running = this.going = this.dash = false; this.time = 0; this.carry = null; this.eating = -1; this.bitten = 0; this.safe = 0; this.clean = true; this.loud = this.hush = 0; this.look = 0; this.shelter = null; this.next = 0; this.him = null; this.cover = 1; this.hunted = false; this.fuss = -9; this.reached = this.frozen = false;
    this.tally = { score: 0, time: 0, eaten: 0, times: 0, best: 0, seen: 0, pecks: 0, parts: { food: 0, row: 0, time: 0 }, done: false, rosette: null };
    for (const f of this.foods) { f.eaten = false; f.size = 1; }
    const a0 = random() * PI * 2; this.geese = Array.from({ length: GEESE }, (_, i) => this.#goose(i, a0));
    for (const g of this.geese) this.#see(g);
  }
  begin() { this.events.length = 0; this.reset(); this.on = true; }
  end() { this.on = false; if (this.him) Object.assign(this.him, { hold: 0, low: 0, nose: 0, keen: 0, bite: 0 }); this.events.length = 0; }
  get done() { return this.tally.done; }
  get busy() { return this.on && this.going && !this.done; }         // see herd.js
  get lying() { return this.geese.filter((g) => g.nap > 0.5).map((g) => ({ x: g.x, z: g.z, wide: 0.17, long: 0.26, heading: g.heading })); }
  get peek() { return this.look > 0 ? 1 : 0; }                       // a jump lifts the lens over the grass for a moment
  get face() { return this.eating > 0.2 ? 2.2 : 0; }
  // What he could take now.
  get wanted() { return this.foods.filter((f, i) => !f.eaten && f !== this.carry && (i < LAST || this.tally.eaten === LAST)); }
  // How far the most curious of them is from making up its mind.
  get wary() { let w = 0; for (const g of this.geese) if (!g.nap) w = max(w, g.aware); return w; }

  // What anything of radius r has walked into: trees, the log, the basket, the parasol and, for him, geese.
  block(x, z, r, him = false) {
    let out = this.trees(x, z, r); if (!this.on) return out; const take = (w) => { if (w && (!out || w.gap > out.gap)) out = w; }, hit = (p, R) => { const dx = x - p.x, dz = z - p.z, d = hypot(dx, dz), gap = R + r - d; if (gap > 0) take({ gap, x: dx / (d || 1), z: dz / (d || 1) }); };
    take(walls(WAY, x, z, r)); hit(BASKET, BASKET.r); hit(PARASOL, PARASOL.r); if (him) for (const g of this.geese) hit(g, 0.15); return out;
  }
  // He creeps, so that he cannot be heard, unless he is told to run. Chased, he does not need telling. In the log and the grass outside there is nobody to hear him.
  pace(him) {
    if (!this.on || this.done) return Infinity; if (this.eating >= 0) return 0; if (!this.reached) return 2.9;
    if (this.hunted || this.dash) { if (him.held > 0) him.held = max(him.held, 3.2); return this.carry ? LADEN : Infinity; } return CREEP;
  }
  // The spot he should make for now: the nearest thing to eat, the nearest of the wall of grass with it, or, chased, the nearest grass of any kind.
  lead(him) {
    if (this.hunted && this.shelter) return this.shelter; if (this.carry) return this.#wall(him);
    let best = null, near = Infinity; for (const f of this.wanted) { const d = hypot(f.x - him.x, f.z - him.z); if (d < near) { near = d; best = f; } } return best ?? LAWN;
  }
  #wall(him) { const dx = him.x - LAWN.x, dz = him.z - LAWN.z, d = hypot(dx, dz) || 1, r = LAWN.r + 2.5; return { x: LAWN.x + dx / d * r, z: LAWN.z + dz / d * r }; }
  get word() {
    if (this.eating >= 0 || !this.running || !this.him) return null; const more = min(MOST, this.tally.times + 1), { carry } = this;
    if (this.hunted) return this.cover > 0.6 ? 'They have lost him. Keep still' : carry ? 'Seen! Run for the tall grass' : 'Seen! Into the tall grass';
    if (!this.reached) return null; if (this.wary > 0.33) return this.cover > 0.6 ? 'A goose is coming to look' : this.frozen ? 'Still as a stone' : 'A goose is staring. Freeze!';
    if (carry) return this.out > LAWN.r ? 'Deeper in, then eat it' : 'Take it out to the edge'; return `${this.cover > 0.6 ? 'Hidden' : 'Nobody has seen him'}${more > 1 && this.clean ? `. Next one ×${more}` : ''}`;
  }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.him = him; this.time += DT; const T = this.tally, mouth = him.pose.point(BONE.head, MOUTH, held), v = abs(him.v);
    this.out = hypot(him.x - LAWN.x, him.z - LAWN.z); if (!this.going && this.running && hypot(him.x - WAY.x, him.z - WAY.z) > LOG.half + 2.2) this.going = true; if (this.busy) T.time += DT;
    if (!this.reached && this.out < LAWN.r + 4) { this.reached = true; this.look = 1.6; for (const g of this.geese) g.known = 6; }
    this.cover = deep(him.x, him.z); this.high = him.high ?? 0; this.high = him.air ? max(0, him.Y - height(him.x, him.z)) : 0; this.safe = max(0, this.safe - DT); this.look = him.air && this.cover > 0.2 ? 0.9 : max(0, this.look - DT);
    // What can be heard of him.
    const noise = !this.reached || this.done ? 0 : max(HEARD * smoothstep(v, 2.2, 6.4), him.events.some((e) => e.type === 'land') ? 4.5 : 0); this.loud += (noise - this.loud) * ease(noise > this.loud ? 14 : 3);
    this.frozen = v < 0.35 && !him.air;
    const creeping = this.reached && !this.done && !this.hunted && !this.dash && this.eating < 0; him.low = toward(him.low, creeping ? 1 : 0, DT * 2.5, DT * 5);
    this.hunted = false; this.geese.forEach((g, i) => { this.#think(g, him); this.#move(g); if (g.mood === 'chase') { this.hunted = true; this.fuss = this.time; } if ((floor(this.time / DT) + i) % 3 === 0) this.#see(g); });
    const wary = this.hunted || this.wary > 0.33; if (wary && (this.next -= DT) < 0) { this.next = 0.2; this.shelter = this.#nearest(him); } else if (!wary) { this.shelter = null; this.next = 0; }
    if (this.done) { him.nose = toward(him.nose, 0, DT * 3); return; }
    if (this.eating >= 0) this.#eat(him);
    else if (this.carry) { him.hold = toward(him.hold, 1, DT * 8); if (this.out > LAWN.r + 1.1 && this.cover > 0.6 && !him.air && !this.geese.some((g) => hypot(g.x - him.x, g.z - him.z) < 1.2)) { this.eating = 0; this.bitten = 0; } }
    else { him.hold = toward(him.hold, 0, DT * 8); him.nose = toward(him.nose, 0, DT * 3); this.#grab(him, mouth); }
  }
  #grab(him, mouth) {
    if (him.air || this.safe > 2.6) return; let near = null; for (const f of this.wanted) { const d = min(hypot(mouth.x - f.x, mouth.z - f.z), hypot(him.x + sin(him.heading) * 0.35 - f.x, him.z + cos(him.heading) * 0.35 - f.z)); if (d < 0.42) near = f; }
    if (near) { this.carry = near; him.hold = 0.3; this.events.push({ type: 'take', name: near.name, x: near.x, y: him.Y + 1, z: near.z }); }
  }
  #eat(him) {
    const t = (this.eating += DT), f = this.carry, T = this.tally; him.nose = toward(him.nose, t < CHEW - 0.25 ? 0.62 : 0, DT * 4); him.keen = 1; him.hold = 1; him.bite = 0;
    BITES.forEach((at, i) => { if (t > at && t < at + 0.2) him.bite = 1 - (t - at) / 0.2; if (t > at && this.bitten === i) { this.bitten++; f.size = 1 - (i + 1) / BITES.length; this.events.push({ type: 'munch', x: him.x, z: him.z }); } });
    if (t < CHEW) return; f.eaten = true; this.carry = null; this.eating = -1; him.keen = 0; him.hold = 0; T.eaten++; T.times = this.clean ? min(MOST, T.times + 1) : 1; T.best = max(T.best, T.times); this.clean = true;
    const row = f.points * (T.times - 1); this.#score('food', f.points); this.#score('row', row); this.events.push({ type: 'clear', points: f.points + row, times: T.times, n: T.eaten * 2 - 1, x: him.x, y: him.Y + 1.1, z: him.z });
    if (T.eaten === COUNT) { this.#score('time', Math.round(max(0, PAR - T.time)) * SECOND); T.done = true; T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0]; this.events.push({ type: 'done', x: him.x, y: him.Y, z: him.z }); for (const g of this.geese) this.#become(g, 'gloat', 1.5 + random()); return; }
    const g = this.geese.find((o) => o.mood === 'nap'); if (g) this.#become(g, 'wake', 1.4);
  }
  #score(part, points) { this.tally.parts[part] += points; this.tally.score += points; }
  // The nearest tall grass to run to, rather not past a goose.
  #nearest(him) {
    let best = null, least = Infinity; for (let k = 0; k < 24; k++) { const a = k * PI / 12, s = sin(a), c = cos(a); for (let d = 0.6; d < 16; d += 0.7) { if (deep(him.x + s * (d + 0.7), him.z + c * (d + 0.7)) < 0.8) continue;
      let cost = d + 1.2 * abs(wrap(a - him.heading)); for (const g of this.geese) { if (g.nap) continue; const gx = g.x - him.x, gz = g.z - him.z, along = gx * s + gz * c; if (along > 0 && along < d + 1) cost += 7 * max(0, 1 - abs(gx * c - gz * s) / 2.5); } if (cost < least) { least = cost; best = { x: him.x + s * (d + 1.2), z: him.z + c * (d + 1.2) }; } break; } }
    return best;
  }

  // ---- a goose ---------------------------------------------------------------------------
  // Each has a beat: one goes round the rug, and the others share out the lawn. The sleepers lie about the rug until something wakes them.
  #goose(i, a0) {
    const nap = i >= AWAKE, guard = i === 0, a = a0 + (nap ? (i - AWAKE) * 2.1 + 0.6 : i * PI + PI / 2), g = { i, guard, beat: a, nap: nap ? 1 : 0, mood: nap ? 'nap' : 'walk', for: 0, to: null, heading: random() * PI * 2, v: 0, want: 0, spin: 0, look: 0, down: 0, wing: 0, neck: 0, aware: 0, known: 0, lost: 0, spot: null, phase: random(), luck: random(), call: 0, far: new Float32Array(RAYS), reach: 0, tilt: { x: 0, z: 0 }, x: 0, z: 0 };
    for (let k = 0; k < 60; k++) { const b = a + some(-0.7, 0.7), r = nap ? some(3.0, 5.0) : guard ? 3.4 : some(9, 15); g.x = LAWN.x + sin(b) * r; g.z = LAWN.z + cos(b) * r; if (this.#open(g.x, g.z)) break; } g.y = height(g.x, g.z); if (!nap) this.#stroll(g); return g;
  }
  #open(x, z) { for (const [i, j] of [[0, 0], [0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9]]) if (deep(x + i, z + j) > 0.05) return false; return hypot(x - LAWN.x, z - LAWN.z) > 2.1; }
  #clear(g, x, z) { const l = hypot(x - g.x, z - g.z), n = Math.ceil(l / 0.8); for (let i = 1; i <= n; i++) { const X = lerp(g.x, x, i / n), Z = lerp(g.z, z, i / n); if (deep(X, Z) > 0.2 || hypot(X - LAWN.x, Z - LAWN.z) < 1.9) return false; } return true; }
  #become(g, mood, long = 0) { g.mood = mood; g.for = long; g.want = 0; if (mood !== 'nap') g.nap = mood === 'wake' ? g.nap : 0; }
  // Off to somewhere else on its beat.
  #stroll(g) {
    this.#become(g, 'walk'); g.to = null; const here = atan2(g.x - LAWN.x, g.z - LAWN.z);
    for (let k = 0; k < 60 && !g.to; k++) { const loose = k / 60, lost = k > 30, a = lost ? random() * PI * 2 : g.guard ? here + (g.luck < 0.5 ? 1 : -1) * some(0.5, 1.2) : g.beat + some(-1.3, 1.3) * (1 + loose * 2), r = lost ? some(3, LAWN.r - 3) : g.guard ? some(2.9, 4.2) : g.i < AWAKE ? some(6, LAWN.r - 3) : some(3.5, 13), x = LAWN.x + sin(a) * r, z = LAWN.z + cos(a) * r; if (hypot(x - g.x, z - g.z) > (g.guard ? 1.2 : 3) && this.#open(x, z) && this.#clear(g, x, z)) g.to = { x, z }; }
    if (!g.to) this.#become(g, 'watch', some(1, 2));
  }
  // How far it can see each way: as far as `reach`, or to the first tall grass.
  #see(g) {
    const way = g.heading + g.look, reach = g.reach; if (reach < 0.3) { g.far.fill(0); return; }
    for (let k = 0; k < RAYS; k++) { const a = way + ((k + 0.5) / RAYS * 2 - 1) * VIEW, s = sin(a), c = cos(a); let d = 0.5; while (d < reach && deep(g.x + s * d, g.z + c * d) < HIDDEN) d += 0.45; g.far[k] = min(d, reach); }
  }
  // Whether it can see him now, 0 to 1. In tall grass he is hidden, unless he jumps, and then he can be seen over the top of it all.
  #sees(g, him, d, way) {
    const up = this.high > 0.22; if (!up && this.cover > HIDDEN) return 0; if (d < 1.7 && g.mood !== 'graze') return 1; if (d > g.reach) return 0;
    const u = (wrap(way - g.heading - g.look) / VIEW + 1) * RAYS / 2; if (u <= 0 || u >= RAYS) return 0; return up || d < g.far[floor(u)] ? 1 : 0;
  }
  #think(g, him) {
    const dx = him.x - g.x, dz = him.z - g.z, d = hypot(dx, dz) || 0.01, way = atan2(dx, dz), here = () => ({ x: him.x, z: him.z }); g.for -= DT; g.known = d < 13 || this.look > 0.6 ? 5 : max(0, g.known - DT);
    const at = (to) => wrap(atan2(to.x - g.x, to.z - g.z) - g.heading); let reach = 0, down = 0, wing = 0, neck = 0, look = 0, turn = null;
    if (g.mood === 'nap') { g.nap = 1; if (this.loud > 2 && d < this.loud * 0.8) { this.#become(g, 'wake', 1.0); g.spot = here(); } g.reach = 0; g.aware = 0; return; }
    if (g.mood === 'wake') { g.nap = clamp(g.for / 1.0, 0, 1); if (g.for <= 0) { g.nap = 0; if (g.spot) { g.aware = 0.4; this.#become(g, 'hark', 1.2); } else this.#stroll(g); } g.reach = 0; return; }

    // ---- what it notices -----------------------------------------------------------
    const calm = this.safe > 0 || this.done || !this.reached, sees = calm ? 0 : this.#sees(g, him, d, way), chasing = g.mood === 'chase'; let more = 0;
    if (sees) { more = (0.4 + 2.4 * clamp(1 - (d - 1.5) / (SIGHT - 1.5), 0, 1) ** 2) * (abs(him.v) > 3 || him.air ? 1.6 : 0.65); g.spot = here(); }
    const fooled = sees && this.frozen && d > NEAR && !chasing; if (fooled) more = 0;
    const hears = !calm && !chasing && this.loud > 2 && d < this.loud; if (hears) { more = max(more, 1.1); if (!sees) { more = g.aware < 0.72 ? 1.6 : 0; g.spot = here(); } }
    if (!chasing) g.aware = clamp(g.aware + (more ? more : fooled ? -0.32 : g.mood === 'hark' || g.mood === 'search' ? -0.12 : -0.5) * DT, 0, 1);
    if (!chasing && g.aware >= 1) {
      this.#become(g, 'chase', 9); g.lost = 0; g.spot = here(); g.known = 6; this.events.push({ type: 'honk', x: g.x, z: g.z, y: g.y, rate: some(0.95, 1.1), gain: 1.2 });
      this.hunted = true; this.tally.times = 0; this.clean = false; if (this.time - this.fuss > 6) { this.tally.seen++; this.events.push({ type: 'spotted', x: g.x, y: g.y + 1.3, z: g.z }); } this.fuss = this.time;
      for (const o of this.geese) if (o !== g && !o.nap && o.mood !== 'chase' && hypot(o.x - g.x, o.z - g.z) < 9) { o.aware = max(o.aware, 0.5); o.spot = here(); }      // the alarm is raised
    } else if (!chasing && g.aware > 0.33 && !['hark', 'search', 'gloat'].includes(g.mood)) { this.#become(g, 'hark', 1.1); this.events.push({ type: 'honk', x: g.x, z: g.z, rate: some(1.2, 1.35), gain: 0.35 }); }

    // ---- what it does about it -----------------------------------------------------------
    const go = (to, v, near) => { const e = at(to), l = hypot(to.x - g.x, to.z - g.z); turn = e; g.want = l < near ? 0 : v * clamp(1.3 - abs(e), 0.15, 1); return l < near; };
    g.want = 0; switch (g.mood) {
      case 'walk': reach = SIGHT; look = 0.32 * sin(this.time * 1.1 + g.luck * 9); if (!g.to || go(g.to, WALK, 0.4) || g.for < -16) { if (random() < (g.guard ? 0.5 : 0.58)) this.#become(g, 'graze', some(3.2, 5.6)); else this.#become(g, 'watch', some(2.4, 4)); } break;
      case 'graze': reach = 0; down = 1; if (g.for <= 0) { if (random() < 0.3) this.#become(g, 'watch', some(1.6, 2.6)); else this.#stroll(g); } break;
      case 'watch': reach = SIGHT; neck = 0.6; look = 0.95 * sin((g.for + g.luck) * 1.5); if (g.for <= 0) this.#stroll(g); break;
      // It has noticed something: it stands tall and stares, then goes to see, as far as the tall grass lets it.
      case 'hark': reach = SIGHT + 1.5; neck = 1; if (!g.spot) { this.#stroll(g); break; } turn = at(g.spot); if (g.aware < 0.15) this.#stroll(g); else if (g.for <= 0 && !fooled) this.#become(g, 'search', 7); break;
      case 'search': { reach = SIGHT + 1; neck = 0.8; if (fooled) { turn = at(g.spot); neck = 1; if (g.aware < 0.15) this.#stroll(g); break; } const l = g.spot ? hypot(g.spot.x - g.x, g.spot.z - g.z) : 0; if (g.for > 2.6 && g.spot && l > 1.2 && !this.#stopped(g, at(g.spot))) go(g.spot, SEEK, 1.2); else { g.for = min(g.for, 2.6); look = 1.0 * sin(g.for * 2.6); if (g.for <= 0) { g.aware = 0; this.#stroll(g); } } break; }
      case 'chase': {
        reach = SIGHT + 2; wing = 1; const plain = this.cover < HIDDEN || this.high > 0.22, open = plain && (d < 2.5 || this.#line(g, him, d, way)); if (open) { g.spot = here(); g.lost = 0; } else g.lost += DT; g.aware = 1;
        const stuck = this.#stopped(g, at(g.spot)); if (stuck && d > 1) g.lost += DT; go(g.spot, stuck ? 0 : CHASE, 0.3);
        if ((g.call -= DT) < 0) { g.call = some(0.5, 1.0); this.events.push(d < 3 ? { type: 'hiss', x: g.x, z: g.z } : { type: 'honk', x: g.x, z: g.z, rate: some(0.95, 1.15), gain: 1 }); }
        if (d < PECK && this.cover < HIDDEN && !him.air && this.safe <= 0 && abs(at(him)) < 1.1) this.#peck(g, him); else if (g.lost > 1.7 || g.for <= 0 || this.done) { g.aware = 0.6; this.#become(g, 'search', 4.4); } break; }
      case 'gloat': wing = 0.8; neck = 1; look = 0.3 * sin(this.time * 7); if ((g.call -= DT) < 0) { g.call = some(0.35, 0.6); this.events.push({ type: 'honk', x: g.x, z: g.z, rate: some(1.0, 1.2), gain: 0.8 }); } if (g.for <= 0) { g.aware = 0; this.#stroll(g); } break;
    }
    // Round the clumps of grass, the rug and each other.
    if (g.want > 0 && g.mood !== 'walk') turn = this.#round(g, turn); const most = g.mood === 'chase' ? 5.5 : g.mood === 'hark' ? 3.2 : 1.9; g.spin += ((turn === null ? 0 : clamp(turn * 4, -most, most)) - g.spin) * ease(12);
    g.reach += (reach - g.reach) * ease(reach < g.reach ? 7 : 4); g.look += (look - g.look) * ease(6); g.down += (down - g.down) * ease(down ? 3 : 5); g.wing += (wing - g.wing) * ease(wing ? 9 : 4); g.neck += (neck - g.neck) * ease(5);
  }
  // Whether nothing tall stands between it and him, whichever way it faces.
  #line(g, him, d, way) { if (this.high > 0.22) return true; const s = sin(way), c = cos(way); for (let a = 0.6; a < d; a += 0.6) if (deep(g.x + s * a, g.z + c * a) > HIDDEN) return false; return true; }
  // Whether the wall of grass is right in front of it that way. A goose does not go in.
  #stopped(g, e) { const a = g.heading + e, x = g.x + sin(a) * 0.8, z = g.z + cos(a) * 0.8; return deep(x, z) > 0.45 && (hypot(x - LAWN.x, z - LAWN.z) > LAWN.r - 1 || (g.spot && hypot(g.spot.x - g.x, g.spot.z - g.z) < 4)); }
  #round(g, e) { for (const k of [0, 0.5, -0.5, 1, -1, 1.5, -1.5]) { const a = g.heading + e + k; if (deep(g.x + sin(a) * 1.1, g.z + cos(a) * 1.1) < 0.3 && hypot(g.x + sin(a) * 0.7 - BASKET.x, g.z + cos(a) * 0.7 - BASKET.z) > 0.55) return wrap(e + k); } return e; }
  #move(g) {
    g.v = toward(g.v, g.want, (g.mood === 'chase' ? 7 : 2.5) * DT, 6 * DT); g.heading += g.spin * DT; g.x += sin(g.heading) * g.v * DT; g.z += cos(g.heading) * g.v * DT; g.phase += g.v / lerp(0.34, 0.9, smoothstep(g.v, 1, 5)) * DT + abs(g.spin) * 0.06 * DT;
    const hit = this.block(g.x, g.z, 0.17); if (hit) { g.x += hit.x * hit.gap; g.z += hit.z * hit.gap; }
    for (const o of this.geese) { if (o === g) continue; const ex = g.x - o.x, ez = g.z - o.z, e = hypot(ex, ez) || 0.01, gap = 0.55 - e; if (gap > 0) { const k = o.nap ? 1 : 0.4; g.x += ex / e * gap * k; g.z += ez / e * gap * k; } }
    const D = deep(g.x, g.z); if (D > 0.3) { const gx = deep(g.x + 0.4, g.z) - deep(g.x - 0.4, g.z), gz = deep(g.x, g.z + 0.4) - deep(g.x, g.z - 0.4), l = hypot(gx, gz) || 1, k = 3 * DT * (D - 0.3) * 2; g.x -= gx / l * k; g.z -= gz / l * k; }      // it keeps out of tall grass
    g.y = height(g.x, g.z); const t = slope(g.x, g.z, 0.4); g.tilt.x = t.x; g.tilt.z = t.z;
  }
  // A peck on the rump. What he had goes back on the rug, and while they crow about it he has a few seconds to get away.
  #peck(g, him) {
    this.tally.pecks++; this.safe = 3.6; const lost = this.carry; this.events.push({ type: 'yelp', x: him.x, z: him.z }, { type: 'pecked', name: lost?.name, x: him.x, y: him.Y + 1, z: him.z });
    if (lost) { lost.size = 1; this.carry = null; this.eating = -1; this.events.push({ type: 'back', x: lost.x, y: height(lost.x, lost.z) + 0.4, z: lost.z }); } him.v = max(him.v, 2.5);
    for (const o of this.geese) if (!o.nap) { o.aware = 0; if (o.mood === 'chase' || hypot(o.x - g.x, o.z - g.z) < 6) this.#become(o, 'gloat', some(2, 2.8)); }
  }
}

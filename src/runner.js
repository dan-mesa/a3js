// The dog, live. Where actor.js plays out a planned performance, this answers the keys sixty times a second: how fast he goes,
// which gait that calls for, where each foot comes down, and what his body does about it. Same bones, solver and springs.
// Places are world metres in ordinary JavaScript numbers; show() takes the drawing origin off, so he can run as far as he likes.
import * as THREE from 'three';
import { BONES, BONE, LEG_NAMES } from './skeleton.js';
import { DOG, SIZE, onFace, whenDog } from './anatomy.js';
import { Pose, RIG, FUR, SHUT } from './rig.js';
import { POSTURES, CONTROLS, solveBody, pawState } from './body.js';
import { Spring, Coat, trotness, strideLength, duty, landing, CARRY_JAW, BITE_JAW } from './actor.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, TAU = Math.PI * 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const ss = (a, b, x) => smoothstep(x, a, b), wrap = (a) => a - TAU * Math.round(a / TAU), frac = (x) => x - Math.floor(x);
const soft = (x) => x * x * x * (x * (x * 6 - 15) + 10), toward = (x, to, up, down = up) => x + clamp(to - x, -down, up);
export const DT = 1 / 60;
const LEVEL = { x: 0, z: 0 };

// ---- how fast ----------------------------------------------------------------
// Metres per second. Hold forward and he walks; keep holding and he trots, then runs. Told to sprint, he does not wait to be warmed up.
export const PACE = { walk: 1.05, trot: 2.6, run: 7.2, sprint: 11.5, back: -0.55 };
const TROT_AFTER = 1.3, RUN_AFTER = 3.1;                                     // seconds of holding forward
const GRAVITY = 10.5;
// Where there are things to climb: how long after running off an edge he can still jump; how long holding the key goes on lifting him, and how much of his weight it takes off; how far above his feet a ledge
// may be for him to catch it with his forepaws and haul himself up; the least speed of a leap from a standstill; and how deep he floats, as a share of his size.
const LATE = 0.13, LIFT = { long: 0.26, share: 0.55 }, CATCH = 0.37, SPRINGS = 2.5, FLOAT = 0.37;
const paceFor = (held) => (held < TROT_AFTER ? PACE.walk : held < RUN_AFTER ? PACE.trot : PACE.run);
const heldFor = (v) => (v > 3.2 ? RUN_AFTER : v > 1.5 ? TROT_AFTER : 0);      // let go and press again, and he picks up from the gait he is in

// ---- gaits ---------------------------------------------------------------------
// All of these are for a dog of Arlo's size. One larger by SIZE moves as Arlo would at a speed smaller by SIZE, in strides longer by SIZE, so the speeds
// above are the same for every dog and the games are as hard for each.
// The walk and trot are the film's. Above about 3.5 m/s they give way to a gallop: hind feet, a long reach, front feet, then everything gathered.
const runness = (v) => ss(3.3, 4.6, v);
const stride = (v) => lerp(strideLength(v), 0.55 + 0.245 * v, runness(v));
const share = (v) => lerp(duty(v), lerp(0.36, 0.25, ss(4, 7, v)) * Math.min(1, stride(PACE.run) / stride(v)), runness(v));      // past a run a planted foot passes under no more ground than at one, or his legs would not reach
const RUN_LAND = [0.48, 0.61, 0, 0.13];                                       // FL FR HL HR, as shares of a stride
function footfalls(v, out) { const w = landing(v), r = runness(v); LEG_NAMES.forEach((n, i) => { out[i] = lerp(w[n], RUN_LAND[i], r); }); return out; }

const S = POSTURES.stand, carry = (o) => ({ ...S, ...o });
const CARRIAGE = [S, carry({ np: 0.24, hdp: 0.08, tl: 0.75, tc: 0.1 }), carry({ np: 0.16, hdp: 0.02, tl: 1.25, tc: 0.15, cy: 0.432, hy: 0.424 }), carry({ np: 0.50, hdp: 0.06, nl: 1.03, tl: 1.30, tc: -0.05, cy: 0.412, hy: 0.408, cz: 0.055 })];

// In the air: [share of the jump, z from where the paw stands, height, curl, pitch], for front and hind feet.
const LEAP = [
  [[0, 0, 0, 0, 0.4], [0.2, 0.05, 0.15, 1.0, 0.5], [0.48, 0.14, 0.18, 0.95, 0.25], [0.78, 0.19, 0.07, 0.3, -0.05], [1, 0.16, 0, 0, -0.1]],
  [[0, -0.16, 0, 0, 0.7], [0.2, -0.27, 0.05, 0.15, 0.85], [0.5, -0.17, 0.14, 0.75, 0.6], [0.8, 0.06, 0.13, 0.7, 0.2], [1, 0.13, 0.05, 0.2, 0]],
];
function along(keys, u, k) {
  let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], o = keys[i - 1] ?? a, n = keys[i + 2] ?? b, d = b[0] - a[0], x = clamp((u - a[0]) / d, 0, 1), x2 = x * x, x3 = x2 * x;
  const ma = ((b[k] - o[k]) / (b[0] - o[0])) * d, mb = ((n[k] - a[k]) / (n[0] - a[0])) * d;
  return a[k] * (2 * x3 - 3 * x2 + 1) + ma * (x3 - 2 * x2 + x) + b[k] * (3 * x2 - 2 * x3) + mb * (x3 - x2);
}

const HEAD_AIM = V(); whenDog(() => HEAD_AIM.set(...onFace([0, 0.01, 0.06])));
const EXTRA = ['x', 'y', 'z', 'heading', 'ground', 'tiltX', 'tiltZ', 'speed', 'high', 'jaw', 'swing', 'tongue', 'lid', 'earL', 'earR', 'aimL', 'aimR', 'gazeX', 'gazeY', 'breath', 'seat', 'bend'];
const AT = Object.fromEntries(EXTRA.map((k, i) => [k, BONES.length * 10 + i])), LENGTH = BONES.length * 10 + EXTRA.length;

export class Runner {
  // ground(x, z, y) is the height of what he would stand on with his feet no higher than y; block(x, z, r, y) says what he has walked into, or null; deep(x, z) how tall the grass is, 0 to 1.
  // Where there are things to climb, stand(x, z, y) says which he would be standing on, or null, and water(x, z, ground) the level of the water, or null. Without them he is on plain ground, as in the games.
  constructor({ ground, slope, block = () => null, deep = () => 0, stand = null, water = null }) { this.deepAt = deep; this.stand = stand; this.water = water; this.ground = ground; this.slope = slope; this.block = block; this.pose = new Pose(); this.now = new Float64Array(LENGTH); this.was = new Float64Array(LENGTH); this.place(0, 0, 0); }
  place(x, z, heading) {
    Object.assign(this, { x, z, heading, v: 0, spin: 0, held: 0, phase: 0, going: false, air: null, squat: 0, crouch: 0, wish: 0, t: 0, idle: 0, seat: 0, heat: 0, airy: 0, wagging: 0.3, open: 0, turning: 0, woof: 9, deep: this.deepAt(x, z), Y: this.ground(x, z, 1e9), on: null, rise: 0, swim: 0, wade: 0, wet: 0, damp: 0, shake: 9, dry: 0, lip: 0, tilt: { x: 0, z: 0 }, eased: [], arc: { up: 0, tail: 0 }, side: 0, slid: 0 });
    // What a game may ask of him, each 0 to 1: his nose to the ground, how keen he is (it shows in his tail), something held in his mouth, and a bite on it; and how low he goes, to creep.
    Object.assign(this, { low: 0, dig: 0, nose: 0, keen: 0, hold: 0, bite: 0, whiff: 9 });
    this.prints = []; this.falls = footfalls(0, []); this.order = []; this.paws = LEG_NAMES.map(() => pawState()); this.events = [];
    this.smooth = new Spring(2.6, 1, CONTROLS.length); CONTROLS.forEach((k, i) => { this.smooth.x[i] = S[k]; });
    this.head = new Spring(1.4, 0.92, 2); this.tail = new Spring(1.9, 0.42, 2); this.push = new Spring(2.6, 1); this.dip = new Spring(2.7, 0.5, 2); this.ends = new Spring(5, 1, 2); this.coat = new Coat();
    this.clocks = { breath: 0, pant: 0, wag: 0, blink: 2, blinkAt: -9, look: 1.5 }; this.look = { yaw: 0, pitch: 0, eye: false };
    this.legs = LEG_NAMES.map((_, i) => { const r = this.#rest(i, 0, 0, 0), L = { down: true, pos: this.#world(r.x, r.z, V()), yaw: heading, x: r.x, z: r.z, u: 0, T: 0, dur: 0, fx: 0, fz: 0, y0: 0, curl0: 0, pitch0: 0, turn0: 0, lift: 0 }; this.#print(L); return L; });
    for (let i = 0; i < 60; i++) this.step({}); this.was.set(this.now); this.events.length = 0;
  }
  // One bark, on top of whatever else he is doing.
  bark(gain = 1) { this.woof = 0; this.loud = gain; this.idle = 0; this.#say('bark', gain * DOG.skill.bark, { x: this.x + Math.sin(this.heading) * 0.4, z: this.z + Math.cos(this.heading) * 0.4 }); }
  // One sniff.
  sniff(gain = 1) { this.whiff = 0; this.#say('sniff', gain, { x: this.x + Math.sin(this.heading) * 0.4, z: this.z + Math.cos(this.heading) * 0.4 }); }
  // Off the ground, by his own doing or not.
  #off() { this.legs.forEach((L) => { const o = this.#own(L.pos); L.fx = o.x; L.fz = o.z; L.y0 = Math.max(0, L.pos.y - this.Y); L.down = false; if (L.print) { L.print.left = this.t; L.print = null; } }); }
  #spring(vy, pushing) { if (this.stand && pushing && this.v < SPRINGS) this.v = SPRINGS; const v = Math.abs(this.v); this.rise = 0; this.air = { t: 0, vy, v0: v }; this.#say(this.swim > 0.5 ? 'splash' : 'leap', lerp(0.6, 1, clamp(v / 6, 0, 1))); this.#off(); }
  // Down again, at `hard` metres a second. Hay throws him back up, higher if he jumps as he lands.
  #land(hard, under, s, level, again) {
    const wet = level !== null && level - under > 0.06 * SIZE; this.Y = under; this.rise = 0;
    if (s?.spring && (again || hard > 2.4)) { const vy = again ? clamp(hard * 0.95 + 1.1, 5.0, 6.6) : hard * 0.62; this.air = { t: 0, vy, v0: Math.max(Math.abs(this.v), this.air.v0 ?? 0) }; this.wish = 0; this.#say('bounce', clamp(vy / 5, 0.4, 1.1)); this.#off(); return; }
    this.air = null; if (hard > 6.5) this.v *= 0.55; this.#say(wet ? 'splash' : 'land', clamp(hard / 3.9, 0.4, 1.4)); this.hard = hard;
  }
  // Something that can be heard, where and when it happened. See meadow.js.
  #say(type, gain = 1, p = this) { this.events.push({ type, gain, x: p.x, z: p.z, speed: Math.abs(this.v), deep: this.deep, at: this.t }); }
  // From his own frame (x to his left, z ahead) to the world, on the ground, and back.
  #world(x, z, out) { const c = Math.cos(this.heading), n = Math.sin(this.heading); out.set(this.x + c * x + n * z, 0, this.z - n * x + c * z); out.y = this.#footing(out.x, out.z); return out; }
  // What a paw finds under it. Past the edge of a ledge it hangs, rather than reach for the bottom, and in deep water it strokes no lower than his leg is long.
  #footing(x, z) { const g = this.ground(x, z, this.Y + lerp(0.26, 0.10, this.swim) * SIZE); return this.stand || this.swim ? Math.max(g, this.Y - lerp(0.18, -0.03, this.swim) * SIZE) : g; }
  #own(p) { const c = Math.cos(this.heading), n = Math.sin(this.heading), dx = p.x - this.x, dz = p.z - this.z; return { x: c * dx - n * dz, z: n * dx + c * dz }; }
  #print(L) { this.prints.push(L.print = { x: L.pos.x, z: L.pos.z, yaw: L.yaw, at: this.t, left: null }); }
  // Where a foot should come down: `stance` seconds later he will have passed over it, turning as he goes.
  #rest(i, v, spin, stance, pace = Math.abs(v)) {
    const front = i < 2, s = i % 2 ? -1 : 1, w = clamp(pace / 2, 0, 1), r = runness(pace / SIZE), sit = this.seat ? soft(this.seat) : 0, P = POSTURES.sit;
    const k = front ? 'f' : 'b', at = (c) => lerp(S[k + c], P[k + c], sit);
    const bx = SIZE * s * lerp(at('x'), lerp(front ? 0.052 : 0.058, front ? 0.050 : 0.074, r), w), bz = SIZE * (at('z') + (front ? 0 : DOG.hind) + s * at('s') * (1 - w) + lerp((front ? -0.035 : 0.015) * w, front ? -0.105 : 0.085, r));
    const a = spin * stance / 2, c = Math.cos(a), n = Math.sin(a), PIVOT = -0.09 * SIZE;                              // he turns about his middle
    return { x: c * bx + n * (bz - PIVOT), z: PIVOT - n * bx + c * (bz - PIVOT) + v * stance / 2 };
  }
  #lift(i, T, lift) {
    const L = this.legs[i], r = this.#own(L.pos), P = this.paws[i]; Object.assign(L, { down: false, u: 0, T, dur: T, fx: r.x, fz: r.z, y0: Math.max(0, L.pos.y - this.#footing(L.pos.x, L.pos.z)), curl0: P.curl, pitch0: P.pitch, turn0: wrap(L.yaw - this.heading), lift: lift * SIZE * (1 + 0.45 * this.deep) });
    if (L.print) { L.print.left = this.t; L.print = null; }
  }
  #plant(i) { const L = this.legs[i]; L.down = true; L.pos.y = this.#footing(L.pos.x, L.pos.z); this.#print(L); }

  // input: forward and turn (-1 to 1, left is positive), back, jump (true on the press), hold (while it is held: he goes higher), eye (where the camera is), sprint (flat out, while he goes forward), most (as fast as he may go).
  step({ forward = 0, turn = 0, back = false, jump = false, hold = false, eye = null, sprint = false, most = Infinity }) {
    const dt = DT; this.t += dt; this.was.set(this.now);
    // ---- what is asked of him ----------------------------------------------------
    const asked = forward > 0 || back || turn !== 0 || jump; this.idle = asked ? 0 : this.idle + dt;
    const sat = this.seat; this.seat = clamp(sat + (this.idle > 9 && !this.going ? dt / 1.0 : -dt / 0.42), 0, 1);
    if (sat < 0.8 && this.seat >= 0.8) this.#say('sit', 0.55); if (sat === 1 && this.seat < 1) this.#say('rise', 0.7);
    const free = this.seat < 0.4; let want = 0;
    if (forward > 0 && free) { this.held = sprint ? Math.max(this.held, RUN_AFTER) : this.held + dt; want = Math.min(most, (sprint ? PACE.sprint : paceFor(this.held)) * lerp(0.6, 1, forward)); }
    else { this.held = Math.min(this.held, heldFor(this.v)); if (back && this.v < 0.15) want = PACE.back; }
    // Tall grass slows him, makes him pick his feet up and carry his head clear of it.
    this.deep += (this.deepAt(this.x + Math.sin(this.heading) * 0.3, this.z + Math.cos(this.heading) * 0.3) - this.deep) * (1 - Math.exp(-dt * 4)); const D_ = this.deep; if (want > 0) want *= 1 - 0.15 * D_ * clamp(want / 4, 0.3, 1);
    // A steep climb slows him, and a cliff stops him. In water he can only paddle.
    const climb = this.stand && !this.on ? this.tilt.x * Math.sin(this.heading) + this.tilt.z * Math.cos(this.heading) : 0; if (climb > 0.5 && want > 0) want *= clamp(1 - (climb - 0.5) * 1.15, 0, 1);
    if (want > 0) want = Math.min(want, lerp(want, 4.2, this.wade)); if (this.swim > 0.5 && want > 0) want = sprint ? 2.5 : Math.min(want, 1.7);
    const before = this.v, sp = Math.abs(this.v);
    if (this.air && this.stand && forward > 0 && this.v < Math.max(this.air.v0 ?? 0, 2.2)) this.v = toward(this.v, Math.min(want, Math.max(this.air.v0 ?? 0, 2.2)), 5 * dt);      // a little say in the matter in mid-air
    if (!this.air) this.v = toward(this.v, want, (sprint ? 5.5 : this.v < 1.2 ? 2.6 : this.v < 2.7 ? 1.9 : 2.8) * dt, (sp > PACE.run && most < sp ? 14 : this.swim > 0.5 ? 9 : back ? 7 : lerp(2.4, 4.6, clamp(sp / 7, 0, 1))) * dt);      // held back at a sprint, as in a log, he pulls up hard
    const v = this.v, speed = Math.abs(v), easy = speed / SIZE, k = trotness(easy), r = runness(easy);
    const pivoting = turn !== 0 && speed < 0.2 && !want && free;
    const spin = (free ? turn : 0) * (pivoting ? 2.1 : lerp(2.1, 1.35 * DOG.skill.turn, clamp(speed / 7, 0, 1))) * (v < -0.1 ? -0.6 : 1) * (this.air ? (this.stand ? lerp(0.8, 0.35, clamp(speed / 7, 0, 1)) : 0.35) : 1);
    this.spin += (spin - this.spin) * (1 - Math.exp(-dt * 8)); this.turning += (turn - this.turning) * (1 - Math.exp(-dt * 6));
    // Turn about his middle rather than his chest, then go.
    const mid = -0.09 * SIZE, h0 = this.heading; this.heading += this.spin * dt;
    this.x += (Math.sin(h0) - Math.sin(this.heading)) * mid + Math.sin(this.heading) * v * dt; this.z += (Math.cos(h0) - Math.cos(this.heading)) * mid + Math.cos(this.heading) * v * dt;
    for (const reach of [0.42, -0.1]) {                                       // nose, then body
      const sx = Math.sin(this.heading), sz = Math.cos(this.heading), hit = this.block(this.x + sx * reach * SIZE, this.z + sz * reach * SIZE, (reach > 0 ? 0.10 : 0.17) * SIZE, this.air ? this.Y - 0.10 : this.Y); if (!hit) continue;
      const head = -(sx * hit.x + sz * hit.z) * Math.sign(v || 1), give = Math.min(hit.gap, 0.05 + speed * dt); this.x += hit.x * give; this.z += hit.z * give;
      // A ledge just out of reach of his feet, met in the air while he is pushing on: he gets his forepaws over it and scrambles up.
      if (this.air && hit.top !== undefined && forward > 0 && head > 0.25 && hit.top - this.Y < CATCH * SIZE && !this.air.caught) { const up = Math.max(0.05, hit.top - this.Y + 0.07); this.air.caught = true; this.air.vy = Math.max(this.air.vy, Math.sqrt(2 * GRAVITY * up)); this.lip = 1; this.v = Math.max(this.v * 0.55, 1.7); this.#say('scrabble', clamp(up * 3, 0.5, 1)); }
      if (this.air?.caught) this.v = Math.max(this.v, 1.5); else if (head > 0.2) { this.v *= 1 - Math.min(1, head * head * dt * 14); this.held = Math.min(this.held, heldFor(this.v)); }
    }

    // In the air a steep bank is as good as a wall: he slides down the face of it, and is not lifted to the top.
    if (this.stand && this.air) { const over = this.ground(this.x, this.z, -Infinity) - this.Y - 0.2; if (over > 0) { const q = this.slope(this.x, this.z), m = Math.max(0.5, Math.hypot(q.x, q.z)), give = Math.min(over / m, 0.05 + speed * dt) / m; this.x -= q.x * give; this.z -= q.z * give; if ((q.x * Math.sin(this.heading) + q.z * Math.cos(this.heading)) * v > 0) this.v *= 1 - dt * 6; } }

    // ---- jumping --------------------------------------------------------------------
    if (jump) this.wish = 0.14; else this.wish -= dt;                         // a press just before he lands still counts
    const late = this.air?.fell && this.air.t < LATE; if (this.wish > 0 && (!this.air || late) && !this.crouch && free) { this.wish = 0; this.crouch = late ? 1e-6 : speed > 1.5 ? 0.085 : 0.15; }
    if (this.crouch > 0 && (this.crouch -= dt) <= 0) {
      this.crouch = 0; if (!this.air || this.air.fell) this.#spring(Math.sqrt(2 * GRAVITY * (this.swim > 0.5 ? 0.68 : lerp(0.42, 0.74, clamp(speed / 7, 0, 1)))), forward > 0);
    }
    let leap = 0, landed = 0; const from = this.Y, top = this.air ? from + 0.14 : from - this.rise + 0.22;      // the highest thing he could be standing on
    const bed = this.ground(this.x, this.z, top), level = this.water ? this.water(this.x, this.z, bed) : null, deepness = level === null ? 0 : (level - bed) / SIZE, afloat = deepness > FLOAT; let under = afloat ? level - FLOAT * SIZE : bed, on = null;
    // Forepaws over the edge of a rock will hold him, and so will hindpaws still on it.
    if (this.stand) for (const reach of [0, 0.24, -0.20]) { const s = this.stand(this.x + Math.sin(this.heading) * reach * SIZE, this.z + Math.cos(this.heading) * reach * SIZE, top); if (s && s.y >= under - 1e-6 && (!on || s.y > under)) { under = s.y; on = s.s; } }
    if (this.air) {
      const A = this.air; A.t += dt; if (hold && A.vy > 0 && !A.fell && A.t < LIFT.long) A.vy += GRAVITY * dt * LIFT.share; A.vy -= GRAVITY * dt; this.Y += A.vy * dt;
      const left = (A.vy + Math.sqrt(Math.max(0, A.vy * A.vy + 2 * GRAVITY * Math.max(0, this.Y - under)))) / GRAVITY; leap = clamp(A.t / (A.t + left), 0, 1); if (A.fell) leap = Math.max(leap, 0.42 + 0.2 * Math.min(1, A.t * 3));
      if (this.stand) leap = A.at = clamp(leap, A.at ?? 0, (A.at ?? leap) + 6.5 * dt);      // what is under him can change in a moment, from the foot of a cliff to its brink; he never does
      if (this.Y <= under && A.vy < 0) this.#land(landed = -A.vy, under, on, level, hold || this.wish > 0);
      if (this.air) landed = 0;
    } else {
      // On hills the ground falls away under him no faster than he can follow it. Where it falls faster, he has run off the edge of something.
      const drop = from - this.rise - under; if (this.stand && drop > 0.11 * SIZE + speed * dt * 1.25 + this.slid && (!this.swim || drop > 0.3 * SIZE)) { this.air = { t: 0, vy: 0, v0: speed, fell: true }; this.Y = from; this.#off(); }
      else { if (this.stand && -drop > 0.04 + speed * dt * 1.2) this.rise += drop; this.rise *= Math.exp(-dt * 15); this.Y = under + this.rise; }      // up a step: his paws are on it at once, and the rest of him follows
    }
    this.on = this.air ? null : on;
    { const in_ = !this.air && level !== null ? deepness : 0; this.swim = toward(this.swim, in_ > FLOAT && !this.air ? 1 : 0, dt / 0.25, dt / 0.3); this.wade = clamp(in_ / FLOAT, 0, 1);
      // How wet he is: as high up him as the water has been, until he shakes it off or it dries.
      if (in_ > 0.03) { this.wet = Math.max(this.wet, Math.min(0.62, in_ > FLOAT ? 0.62 : in_ + 0.05)); this.damp = Math.min(1, this.damp + dt * 2.5); this.dry = 0; } else { this.dry += dt; this.damp = Math.max(0, this.damp - dt / 45); if (!this.damp) this.wet = 0; }
      if (this.wet > 0.25 && this.damp > 0.6 && this.dry > 0.7 && !asked && !this.air && this.shake > 3) this.shake = 0; const was = this.shake; this.shake += dt; if (was < 0.05 && this.shake >= 0.05) this.#say('shake'); if (this.shake < 1.35) { this.damp = Math.min(this.damp, lerp(1, 0.35, this.shake / 1.35)); this.idle = Math.min(this.idle, 2); } }
    this.slid = 0; if (this.stand && !this.air && !this.on && !this.swim) { const T = this.tilt, m = Math.hypot(T.x, T.z); if (m > 1) { const q = Math.min(4, (m - 1) * 4) * dt / m; this.x -= T.x * q; this.z -= T.z * q; if (m < 2.4) this.slid = q * m * m * 1.2; for (const { down, pos } of this.legs) if (down) { pos.x -= T.x * q; pos.z -= T.z * q; pos.y = this.#footing(pos.x, pos.z); } } }        // too steep to stand on: he slithers down it, and only from a cliff does he drop
    this.squat = toward(this.squat, this.crouch ? 1 : 0, dt / 0.09, dt / 0.12); this.airy = toward(this.airy, this.air ? 1 : 0, dt / 0.09, dt / 0.12);

    // ---- feet ---------------------------------------------------------------------------
    const moving = want !== 0 || speed > 0.07 || this.swim > 0.5; if (moving && !this.going) this.phase = v < 0 || want < 0 ? 0.6 : 0.10; this.going = moving;
    const rate = Math.max(speed, 0.30 + 1.1 * this.swim) / (SIZE * stride(easy)), stance = share(easy), falls = this.falls; if (this.going && !this.air) this.phase += rate * dt;
    // From one gait to the next the order of his feet shifts over a stride or two, never so fast that a planted foot is left behind.
    footfalls(easy, this.order).forEach((to, i) => { falls[i] = this.air || !this.going ? to : toward(falls[i], to, 0.22 * rate * dt, 0.9 * rate * dt); });
    if (landed) {
      this.phase = Math.floor(this.phase) + 1 + falls[0]; { const hit = Math.min(landed, 6.2) * (1 - 0.8 * this.swim); this.dip.v[0] -= hit * 0.62; this.dip.v[1] -= hit * 0.40; }        // forefeet first
      this.legs.forEach((L, i) => { const o = this.#own(L.pos); L.fx = o.x; L.fz = o.z; if (i === 0 || (i === 1 && !(r > 0.5))) this.#plant(i); else this.#lift(i, i < 2 ? 0.05 : 0.10, 0.02); });
    }
    if (this.air) this.legs.forEach((L, i) => this.#fly(L, i, leap)); else this.#tread(rate, stance, falls, pivoting, landed);

    // ---- body -------------------------------------------------------------------------------
    const c = {}, w = clamp(speed / 0.5, 0, 1), sit = soft(this.seat);
    CONTROLS.forEach((n, i) => { const [a, b, d, e] = CARRIAGE; c[n] = this.smooth.step(i, lerp(lerp(lerp(lerp(a[n], b[n], w), d[n], k), e[n], r), POSTURES.sit[n], sit), dt); });
    const g = w * (1 - this.airy) * (v < 0 ? 0.6 : 1), ph = this.phase * TAU, low = duty(easy) / 2 * TAU, beat = (at) => Math.cos(ph - at * TAU), mix = (a, b, d) => g * lerp(lerp(a, b, k), d, r);
    const hipsUp = mix(0.0055 * Math.cos(2 * (ph - 0.32 * TAU)), -0.0125 * Math.cos(2 * (ph - low) - 0.35), 0.030 * beat(0.70));
    c.cy += mix(0.0055 * Math.cos(2 * (ph - 0.07 * TAU)), -0.0135 * Math.cos(2 * (ph - low)), 0.032 * beat(0.14)); c.hy += hipsUp;
    c.pw += mix(0.075, 0.045, 0) * Math.cos(ph - low + Math.PI) + g * r * 0.03 * beat(0.1); c.cw += -mix(0.05, 0.035, 0) * Math.cos(ph - low + Math.PI + lerp(0.6, 0, k)) + g * r * 0.03 * beat(0.6);
    c.pr += mix(0.055, 0.025, 0.03) * Math.sin(ph - 0.1 * TAU); c.cr += -mix(0.04, 0.02, 0.02) * Math.sin(ph - 0.1 * TAU);
    c.hx += mix(0.010, 0.004, 0) * Math.sin(ph); c.cx += -mix(0.007, 0.003, 0) * Math.sin(ph);
    c.np += mix(0.045 * Math.cos(2 * (ph - 0.07 * TAU) + 0.6), 0.03 * Math.cos(2 * (ph - low) - 0.8), 0.075 * beat(0.60)); c.cp += mix(0, 0.016 * Math.cos(2 * (ph - low) + 0.9), 0.10 * beat(0.93));
    // At a run his back does much of the work: it rounds as his feet gather under him, and opens out as they reach.
    const fold = g * r * beat(0.93); c.arch += 0.030 * fold; c.len -= 0.040 * fold; c.pp -= 0.24 * fold; c.cz += 0.012 * fold;
    c.np -= D_ * lerp(0.10 * w, 0.30, r); c.hdp += D_ * lerp(0.03 * w, 0.12, r); c.cy += D_ * g * (0.004 + r * 0.014 * beat(0.14)); c.hy += D_ * g * (0.003 + r * 0.013 * beat(0.70));
    // Bend round corners, lean in, and tip with acceleration.
    const bend = clamp(speed > 0.3 ? this.spin / easy : this.spin * 0.9, -2.2, 2.2) * (pivoting ? 0.8 : w) * (v < 0 ? -1 : 1), lean = clamp((v * this.spin) / 9.8, -0.30, 0.30) * 0.8;
    c.cw += bend * 0.10; c.pw -= bend * 0.09; c.cr -= lean; c.pr -= lean; c.nw += bend * 0.16 + this.turning * 0.14; c.hdw += bend * 0.20 + this.turning * 0.24;
    const shove = this.push.step(0, clamp((v - before) / dt, -5, 5), dt); c.cz += shove * 0.006; c.cy -= Math.max(-shove, 0) * 0.005; c.hy -= Math.max(shove, 0) * 0.005;
    // Gathering to jump, stretched out in the air, and folding as he lands.
    const q = soft(this.squat); c.cy -= 0.035 * q; c.hy -= 0.075 * q; c.arch += 0.015 * q; c.np -= 0.15 * q;
    if (this.airy) { const e = this.airy, A = this.arc, ease = 1 - Math.exp(-dt * 18), up = A.up = lerp(A.up, this.air ? along([[0, 0.055], [0.3, 0.045], [0.62, -0.015], [1, -0.065]], leap, 1) : -0.03, ease); A.tail = lerp(A.tail, this.air ? lerp(-0.5, 1, leap) : 0, ease); c.cy += e * (up + 0.015); c.hy += e * (0.02 - up); c.np += e * (0.1 - up); c.hdp += e * 0.05; c.tl += e * 0.35 * A.tail; c.arch += e * 0.016 * Math.sin(Math.PI * leap); }
    const d0 = this.dip.step(0, 0, dt), d1 = this.dip.step(1, 0, dt); c.cy += Math.max(d0, -0.12); c.hy += Math.max(d1, -0.10); c.np -= d0 * 1.6;
    // Nose down to a scent, with a dab at each sniff, and working from side to side.
    this.whiff += dt; if (this.nose) { const n = this.nose, P = POSTURES.sniff; for (const q of ['cy', 'cz', 'cp', 'np', 'nl', 'hdp']) c[q] = lerp(c[q], P[q], n); const dab = Math.sin(Math.PI * clamp(this.whiff / 0.13, 0, 1)) * Math.min(1, n * 2); c.np -= 0.03 * dab; c.hdp -= 0.07 * dab; c.nw += 0.16 * n * Math.sin(this.t * 2.3) * (1 - this.hold); c.hdw += 0.10 * n * Math.sin(this.t * 2.3 - 0.5) * (1 - this.hold); }
    // Creeping: shoulders and hips sunk, head held out low and level, tail down.
    if (this.low) { const n = this.low * (1 - this.airy) * (1 - 0.7 * this.nose); c.cy -= 0.070 * n; c.hy -= 0.052 * n; c.np += 0.34 * n; c.nl += 0.05 * n; c.hdp -= 0.02 * n; c.tl -= 0.45 * n; c.cz += 0.012 * n; }
    // Digging: down in front and up behind, his head over the hole, and rocking with each stroke of his paws.
    if (this.dig) { const n = this.dig, r = Math.sin(this.t * TAU * 4.3); c.cy -= (0.085 + 0.010 * r) * n; c.cz += 0.020 * n; c.hy += 0.012 * n; c.cr += 0.07 * Math.sin(this.t * TAU * 2.15) * n; c.pr += 0.05 * Math.sin(this.t * TAU * 2.15 + 0.6) * n; c.hdp += 0.10 * n; c.hdw += 0.10 * n * Math.sin(this.t * TAU * 2.15); }
    // The land under each end of him.
    const sx = Math.sin(this.heading), sz = Math.cos(this.heading), held = 1 - this.airy, tilt = this.tilt = on ? LEVEL : this.slope(this.x + sx * mid, this.z + sz * mid);
    const fore = 0.10 * SIZE, aft = -0.27 * SIZE;
    const reach = (at) => { const d = this.ground(this.x + sx * at, this.z + sz * at, this.Y + 0.26 * SIZE) - under; return this.stand || this.swim ? clamp(d, -0.20 * SIZE, 0.22 * SIZE) : d; }, dry = held * (1 - this.swim);
    this.ends.w = TAU * 5; const e0 = reach(fore) * dry / SIZE, e1 = reach(aft) * dry / SIZE; if (this.stand) { c.cy += this.ends.step(0, e0, dt); c.hy += this.ends.step(1, e1, dt); } else { c.cy += e0; c.hy += e1; }
    const side = this.side = lerp(this.side, clamp(tilt.x * sz - tilt.z * sx, -0.8, 0.8) * held, this.stand ? 1 - Math.exp(-dt * 12) : 1);
    // Swimming: low in the water behind, his head held up out of it, and a slow bob.
    if (this.swim) { const n = soft(this.swim), bob = Math.sin(this.t * 3.1) * 0.012; c.cy += (bob - 0.01) * n; c.hy += (bob * 0.6 - 0.075) * n; c.np -= 0.30 * n; c.nl += 0.10 * n; c.hdp += 0.02 * n; c.tl += 0.5 * n; c.cz += 0.01 * n; }
    // Hauling himself up: chest over the edge, hips thrown up after it.
    if (this.lip > 0) { this.lip -= dt / 0.42; const n = Math.sin(Math.PI * clamp(1 - this.lip, 0, 1)); c.cy += 0.03 * n; c.hy -= 0.10 * n * Math.max(0, this.lip * 2 - 1); c.hy += 0.05 * n * Math.max(0, 1 - this.lip * 2); c.np -= 0.20 * n; c.arch += 0.03 * n; }
    // Shaking himself dry: it starts at his nose and runs down him to his tail, each part a little behind the last.
    if (this.shake < 1.35) { const u = this.shake / 1.35, n = ss(0, 0.16, u) * (1 - ss(0.72, 1, u)), a = this.shake * TAU * 4.7; c.hdr += 0.50 * n * Math.sin(a); c.np += 0.28 * n; c.hdp += 0.10 * n; c.cr += 0.34 * n * Math.sin(a - 0.9); c.pr += 0.30 * n * ss(0.1, 0.35, u) * Math.sin(a - 2.1); c.cw += 0.05 * n * Math.sin(a - 1.4); c.cy -= 0.022 * n; c.hy -= 0.018 * n; c.tl += 0.3 * n; } c.cr += side * 0.3; c.pr += side * 0.35;

    // ---- breath, face and attention -----------------------------------------------------------
    const K = this.clocks; this.heat = clamp(this.heat + dt * (r > 0.5 ? 1 / 9 : k > 0.5 ? 1 / 45 : -1 / 14), 0, 1);
    const hot = Math.max(this.heat, r * 0.55); this.open = toward(this.open, hot > 0.22 ? 1 : 0, dt * 2.4); const panting = ss(0.15, 0.7, this.heat) * (1 - 0.6 * r);
    // At a run each breath is squeezed out as his feet gather under him, so his panting falls into step with his stride. He holds it in the air.
    const puff = K.pant; K.breath += lerp(0.3, 0.7, this.heat) * dt; K.pant += (3.1 + (this.air ? 0 : r) * 1.4 * Math.sin(TAU * (this.phase - 0.82 - K.pant))) * dt;
    const half = Math.floor(K.pant * 2 + 0.5); if (!this.air && half > Math.floor(puff * 2 + 0.5)) { const blow = lerp(panting, ss(0.03, 0.4, this.heat), r); if (blow > 0.04) this.#say(half % 2 ? 'in' : 'out', blow, { x: this.x + Math.sin(this.heading) * 0.35, z: this.z + Math.cos(this.heading) * 0.35 }); }
    const breath = Math.sin(K.breath * TAU), pant = Math.sin(K.pant * TAU) * panting;
    c.np += breath * 0.007 + pant * 0.004; c.hdp += breath * 0.004; c.cy += breath * 0.0012;
    if (!this.going && !pivoting && (K.look -= dt) < 0) { const luck = Math.random(); K.look = 1.2 + Math.random() * 2.6; this.look = luck < 0.4 ? { yaw: 0, pitch: 0, eye: true } : luck < 0.65 ? { yaw: 0, pitch: 0 } : { yaw: (Math.random() - 0.5) * 1.8, pitch: (Math.random() - 0.6) * 0.3 }; }
    // The lens is nearly always right behind him, and "behind" is as far round one way as the other. He looks over one shoulder and keeps to it, or his head would
    // be thrown from side to side. It is measured from where he stands, not from his eyes: they move as he looks, and he would chase his own nose.
    let yaw = this.look.yaw, pitch = this.look.pitch;
    if (this.look.eye && eye) {
      const dx = eye.x - this.x, dz = eye.z - this.z, a = wrap(Math.atan2(dx, dz) - this.heading); if (!this.look.side || Math.abs(a) < 1.3) this.look.side = Math.abs(a) > 2.7 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(a) || 1;
      yaw = this.look.side * 1.7 + wrap(a - this.look.side * 1.7); pitch = -Math.atan2(eye.y - this.Y - 0.55 * SIZE, Math.hypot(dx, dz)) * 0.8;
    }
    const calm = 1 - clamp(w + (pivoting ? 1 : 0), 0, 1); yaw = clamp(yaw, -1.25, 1.25); pitch = clamp(pitch, -0.5, 0.5);
    this.head.w = lerp(1.1, 2.4, w) * TAU; const hw = this.head.step(0, c.hdw + yaw * calm, dt), hp = this.head.step(1, c.hdp + pitch * calm, dt), off = hw - c.hdw;
    c.nw += off * 0.52; c.cw += off * 0.06; c.np += (hp - c.hdp) * 0.30; c.hdw = hw; c.hdp = hp; c.hdr -= off * 0.06;
    // A bark: his head dips and is thrown up and forward, his mouth snaps open and shut, and his chest kicks. The sound comes as his jaw opens.
    const B = (this.woof += dt), woof = B < 0.4 ? this.loud * ss(0, 0.055, B) * (1 - ss(0.10, 0.27, B)) : 0, toss = B < 0.5 ? this.loud * ss(0.01, 0.09, B) * (1 - ss(0.13, 0.42, B)) : 0;
    c.np -= 0.24 * toss; c.hdp -= 0.13 * toss; c.cz += 0.014 * toss; c.cy += 0.010 * toss; c.hy -= 0.008 * toss;
    // Tail: carried, wagged, and dragged about by the body.
    this.wagging = toward(this.wagging, this.going ? 0.12 : this.look.eye || this.seat > 0.5 ? 1 : 0.25, dt * 1.2); this.wagging = Math.max(this.wagging, this.keen); K.wag += (lerp(2.1, 2.9, this.wagging) + 1.6 * this.keen) * dt; c.tl += 0.35 * this.keen * (1 - this.seat);
    const drag = this.tail.step(0, clamp(-this.spin * 0.14, -0.5, 0.5), dt), bob = this.tail.step(1, clamp(hipsUp * -7 - (this.air ? this.air.vy * 0.05 : 0), -0.3, 0.3), dt), wag = this.wagging;
    this.pose.tailWave = [0, 1, 2, 3, 4].map((i) => [0.20, 0.24, 0.26, 0.24, 0.20][i] * wag * Math.sin(K.wag * TAU - i * 0.55) + drag * [0.2, 0.25, 0.3, 0.3, 0.3][i] + w * 0.03 * Math.sin(ph - i * 0.5) + 0.012 * Math.sin(this.t * 0.9 + i));
    c.tl += bob; c.pw += wag * 0.075 * Math.sin(K.wag * TAU + 0.7) * (1 - w);
    // His hips swing with it, and his chest would be turned the other way about. He holds his head still through that, as any animal does: what the sway turns is taken out again in front.
    const sway = wag * 0.006 * Math.sin(K.wag * TAU + 0.7) * (1 - w), turned = sway / lerp(0.31, 0.23, sit); c.hx += sway; c.cw += turned;

    // His forepaws take turns to reach out, rake the earth back under him and come forward again.
    if (this.dig) for (let i = 0; i < 2; i++) { const P = this.paws[i], u = frac(this.t * 2.15 + i * 0.5), down = u < 0.45, k = down ? soft(u / 0.45) : soft((u - 0.45) / 0.55), ahead = (down ? lerp(0.13, -0.07, k) : lerp(-0.07, 0.13, k)) * SIZE * this.dig, up = (down ? -0.02 : 0.10 * Math.sin(Math.PI * k)) * SIZE * this.dig; P.pos.x += Math.sin(this.heading) * ahead; P.pos.z += Math.cos(this.heading) * ahead; P.pos.y += up; P.curl = lerp(P.curl, down ? 0.1 : 0.7 * Math.sin(Math.PI * k), this.dig); P.pitch = lerp(P.pitch, down ? lerp(-0.1, 0.5, k) : 0.5 * (1 - k), this.dig); }
    if (this.stand) this.#ease(speed);
    solveBody(c, { x: this.x, y: this.Y, z: this.z, heading: this.heading }, this.paws, this.pose);
    const perk = 0.08 * (1 - w) + 0.05 * k * (1 - r), aim = lerp(0.2 * (1 - w), -0.75, r); this.coat.step(this.pose, this.heading, [perk, perk], [aim, aim], dt);
    if ((K.blink -= dt) < 0) { K.blinkAt = this.t; K.blink = 1.6 + Math.random() * 3.2; }
    const b = (this.t - K.blinkAt) / 0.15, lid = b > 0 && b < 1.4 ? (b < 0.4 ? ss(0, 0.4, b) : 1 - ss(0.5, 1.4, b)) : 0;

    // ---- remember this moment ---------------------------------------------------------------------
    const D = this.now; for (let i = 0; i < BONES.length; i++) { const P = this.pose.pos[i], Q = this.pose.rot[i], o = i * 10; D[o] = P.x; D[o + 1] = P.y; D[o + 2] = P.z; D[o + 3] = Q.x; D[o + 4] = Q.y; D[o + 5] = Q.z; D[o + 6] = Q.w; for (let j = 0; j < 3; j++) D[o + 7 + j] = this.coat.sway[i * 3 + j]; }
    const open = soft(this.open), e = this.coat.ears, slant = 1 / Math.max(1, Math.hypot(tilt.x, tilt.z)), now = { x: this.x, y: this.Y, z: this.z, heading: this.heading, ground: under, tiltX: tilt.x * slant, tiltZ: tilt.z * slant, speed: v, high: this.Y - under,
      jaw: lerp(lerp(lerp(SHUT, 0, open), 0.10, woof) + pant * 0.03 * (1 - woof), lerp(CARRY_JAW, BITE_JAW, this.bite), this.hold), swing: pant * -0.05, tongue: ss(0.3, 1, open) * (1 - this.hold), lid: Math.max(lid, 0.12 * r), earL: e[0], earR: e[1], aimL: e[2], aimR: e[3],
      gazeX: clamp((c.hdw - hw + yaw * calm + (c.hdw + yaw * calm - hw)) * 0.5 + this.turning * 0.12, -0.34, 0.34) / 0.7, gazeY: 0, breath: breath * 0.026 + pant * 0.012, seat: this.seat, bend: this.turning };
    for (const n of EXTRA) D[AT[n]] = now[n];
    this.strain = this.pose.strain;
    if (this.prints.length > 240 || this.t - (this.prints[0]?.left ?? this.t) > 18) this.prints.shift();
  }

  // Feet on the ground, each either planted or swinging to its next place.
  #tread(rate, stance, falls, pivoting, landed) {
    const dt = DT, v = this.v, speed = Math.abs(v), k = trotness(speed / SIZE), r = runness(speed / SIZE), longest = lerp(0.36, 0.30, k), stood = stance / rate;
    const start = [];
    if (!this.going) {                                                        // standing: square up, or shuffle round, one diagonal pair at a time
      const off = this.legs.map((L, i) => { const g = this.#rest(i, 0, this.spin, 0.2), o = this.#own(L.pos); return L.down ? Math.hypot(g.x - o.x, g.z - o.z) : -1; });
      for (const i of [0, 1, 2, 3].sort((a, b) => off[b] - off[a])) if (off[i] > (pivoting ? 0.05 : 0.024) && this.legs.every((L, j) => L.down || j === 3 - i || j === i) && start.every((j) => j === 3 - i)) start.push(i);
    }
    this.legs.forEach((L, i) => {
      const P = this.paws[i], p = frac(this.phase - falls[i]), left = (1 - p) / rate; let wait = 1;
      if (this.going) {
        const lag = L.down && v > 0.2 ? this.#rest(i, 0, 0, 0, speed).z - this.#own(L.pos).z - speed * stood * 0.62 - 0.05 : 0, lost = this.stand && L.down && Math.abs(L.pos.y - this.Y) > 0.34 * SIZE;
        if (lag > 0 || lost) this.#lift(i, Math.max(0.13, Math.min(left, 0.2)), lerp(0.05, 0.10, r));               // left too far behind: catch up
        else if (L.down) { if (p >= stance && left <= longest && left > 0.05) this.#lift(i, left, lerp(lerp(0.042, 0.085, clamp(speed / 2, 0, 1)), i < 2 ? 0.115 : 0.10, r)); else wait = Math.max(0, stance - p) / rate + Math.max(0, (1 - Math.max(p, stance)) / rate - longest); }
        else if (!landed) L.T = p >= stance ? left : Math.min(L.T - dt, 0.10);
      } else if (L.down) { if (start.includes(i)) this.#lift(i, pivoting ? 0.17 : 0.21, 0.035); } else if (!landed) L.T = Math.min(L.T - dt, 0.22);
      const quick = clamp(speed / 1.5, 0, 1), heel = lerp(0.2, 0.42, quick);
      if (L.down) {
        const late = lerp(0.08, 0.13, quick) * lerp(1, 0.45, r); P.pos.copy(L.pos); P.yaw = L.yaw; P.curl = 0; P.down = 1; P.pitch = this.going ? heel * ss(late, 0, wait) : 0; if (landed) P.pitch = 0;
        return;
      }
      L.u += (1 - L.u) * Math.min(1, dt / Math.max(L.T, 1e-4)); const u = L.T <= dt * 0.5 ? 1 : L.u;
      const to = this.going ? this.#rest(i, v, this.spin, stood) : this.#rest(i, 0, this.spin, 0.2), m = -v * L.dur * lerp(0.2, 0.34, r), u2 = u * u, u3 = u2 * u, ease = soft(u);
      // In his own frame the foot leaves and arrives already moving backwards, so it meets the ground without a scuff.
      L.x = lerp(L.fx, to.x, ease); L.z = L.fz * (2 * u3 - 3 * u2 + 1) + m * (u3 - 2 * u2 + u) + to.z * (3 * u2 - 2 * u3) + m * (u3 - u2);
      this.#world(L.x, L.z, L.pos); L.yaw = this.heading + L.turn0 * (1 - ease);
      if (u >= 1) { this.#plant(i); this.#say('step', speed < 0.4 ? 0.22 : lerp(lerp(0.35, 0.6, clamp(speed / 2, 0, 1)), 1, r), L.pos); P.pos.copy(L.pos); P.yaw = L.yaw; P.curl = P.pitch = 0; P.down = 1; return; }
      const f = clamp(L.lift / (0.06 * SIZE), 0, 1.3) * clamp(Math.hypot(to.x - L.fx, to.z - L.fz) / 0.1, 0.4, 1), arc = Math.sin(Math.PI * Math.pow(u, 0.78)) ** 1.25;
      L.pos.y += L.lift * (i < 2 ? 1 : 1 - 0.6 * this.swim) * arc + L.y0 * (1 - ease); P.pos.copy(L.pos); P.yaw = L.yaw; P.down = 0;
      P.pitch = Math.max(L.pitch0 * (1 - ss(0, 0.25, u)), 0) + f * 0.75 * Math.sin(Math.PI * clamp(u / 0.72, 0, 1)) - 0.16 * f * ss(0.6, 0.86, u) * (1 - ss(0.93, 1, u));
      P.curl = L.curl0 * (1 - ss(0, 0.3, u)) + f * lerp(0.68, i < 2 ? 0.85 : 0.55, r) * Math.sin(Math.PI * clamp(u / 0.85, 0, 1)) ** 1.3;
    });
  }
  // Where one way of moving gives way to another, as when he leaps, lands or starts to swim, a paw may be asked to be somewhere else at once. The difference is carried over and
  // dies away in about a tenth of a second, so every change is smooth and none of them has to know about the others. A stride alone never asks for so much.
  #ease(speed) {
    this.paws.forEach((P, i) => {
      const to = [P.pos.x, P.pos.y, P.pos.z, P.curl, P.pitch], E = this.eased[i]; if (!E) { this.eased[i] = { to, by: [0, 0, 0, 0, 0], go: [0, 0, 0, 0, 0] }; return; }
      const next = E.to.map((q, k) => q + E.go[k]), off = Math.hypot(next[0] - to[0], next[1] - to[1], next[2] - to[2]), jolt = off > (0.06 + 0.032 * speed) * SIZE || Math.abs(next[1] - to[1]) > 0.045 * SIZE, fade = Math.exp(-DT * 20);
      for (let k = 0; k < 5; k++) { E.by[k] = (E.by[k] + (jolt ? next[k] - to[k] : 0)) * fade; E.go[k] = jolt ? 0 : to[k] - E.to[k]; } E.to = to;
      P.pos.x += E.by[0]; P.pos.y += E.by[1]; P.pos.z += E.by[2]; P.curl += E.by[3]; P.pitch += E.by[4];
    });
  }
  // Feet in the air during a jump.
  #fly(L, i, u) {
    const front = i < 2, keys = LEAP[front ? 0 : 1], P = this.paws[i], t = this.air.t, e = 1 - ss(0, front ? 0.10 : 0.16, t), s = i % 2 ? -1 : 1, lag = s * (front ? 0.02 : -0.02);
    const z = SIZE * ((front ? S.fz : S.bz + DOG.hind) + along(keys, u, 1) + lag), x = SIZE * s * (front ? 0.062 : 0.072);
    L.x = lerp(x, L.fx, e); L.z = lerp(z, Math.max(L.fz - this.v * t * 0.5, -0.62 * SIZE), e); this.#world(L.x, L.z, L.pos); const land = L.pos.y;
    L.pos.y = Math.max(land, this.Y + lerp(along(keys, u, 2) * SIZE, L.y0, e)); L.yaw = this.heading; P.pos.copy(L.pos); P.yaw = L.yaw; P.down = 0;
    P.curl = lerp(along(keys, u, 3), P.curl, e * 0.8); P.pitch = lerp(along(keys, u, 4), P.pitch, e * 0.8);
  }

  // ---- drawing ----------------------------------------------------------------------------
  // Puts him into the live rig, `u` of the way from the last step to this one, with `origin` taken off. Returns where he is, in world metres.
  show(u, pose, origin, out = this.shown ??= {}) {
    const A = this.was, B = this.now, mix = (k) => A[k] + (B[k] - A[k]) * u;
    for (let n = 0; n < BONES.length; n++) {
      const o = n * 10, s = A[o + 3] * B[o + 3] + A[o + 4] * B[o + 4] + A[o + 5] * B[o + 5] + A[o + 6] * B[o + 6] < 0 ? -1 : 1, w = (j) => A[o + j] * (1 - u) + B[o + j] * u * s;
      pose.pos[n].set(mix(o) - origin.x, mix(o + 1), mix(o + 2) - origin.z); pose.rot[n].set(w(3), w(4), w(5), w(6)).normalize(); FUR.uSway.value[n].set(mix(o + 7), mix(o + 8), mix(o + 9));
    }
    for (const n of EXTRA) out[n] = mix(AT[n]);
    RIG.uHeadRot.value.set(0, 0, 0); RIG.uWag.value.set(0, 0); RIG.uPant.value.set(out.jaw, out.swing); RIG.uTongue.value = out.tongue; RIG.uBlink.value = out.lid;
    RIG.uEar.value.set(out.earL, out.earR); RIG.uEarAim.value.set(out.aimL, out.aimR); RIG.uGaze.value.set(out.gazeX, out.gazeY); RIG.uBreath.value = out.breath;
    return out;
  }
}

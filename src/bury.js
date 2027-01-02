// Things buried in the meadow, for him to sniff out and dig up. Each lies under a small patch of bare earth. Its scent hangs round it and drifts off down the wind, and shows as the same blue wisps as in Lost Bramble.
// Brought near the spot and not at a sprint, he slows and digs by himself. Where each lies is a function of place, and what he has dug up is kept (finds.js), so a spot is only ever good once.
// Nothing here draws (treasure.js does), so tools/bone-check.mjs can run it too.
import { height, slope, deep, woods, hash } from './terrain.js';
import { DT } from './runner.js';
import { DOG, SIZE } from './anatomy.js';
import { OPEN, nearest, spot } from './hollow.js';
import { WIND, winding, width } from './search.js';
import { free } from './stones.js';
import { found, note, taken } from './finds.js';

const { sin, cos, hypot, abs, max, min, exp, atan2, floor, PI } = Math, clamp = (x, a, b) => min(b, max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ramp = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, toward = (x, to, by) => x + clamp(to - x, -by, by);

// What there is to find, how many in a hundred are of each kind, and what is said of it.
export const THINGS = { bone: { share: 52, said: 'A bone!' }, ball: { share: 15, said: 'A lost ball!' }, shoe: { share: 12, said: 'A horseshoe!' }, boot: { share: 10, said: 'An old boot!' }, key: { share: 7, said: 'A golden key!' }, crown: { share: 4, said: 'A crown!' } };
const KINDS = Object.keys(THINGS), NEW = 0.42;                       // the chance that it is something he has never had, if there is any such thing left
const ROUND_IT = 13, DOWN = 32, LEAST = 0.07;                        // metres the scent reaches on every side, and down the wind; and the faintest he notices. A keen nose makes each longer
const FROM = 9, BRAKE = 3.4, SLOW = 3.6;                              // metres from it at which he begins to pull up if he is heading for it, and how hard (metres a second, each second), and at which he does so whichever way he is passing
const REACH = 0.50, NOSE = 0.40;                                     // metres from it at which he starts to dig, measured from `NOSE` metres ahead of him
const DUG = 2.3, GRAB = 2.75, UP = 3.25, KEEP = 8.5;                 // seconds from starting to dig: to the bottom, to having it in his teeth, to having his head up, and to being done with it

// ---- where they lie --------------------------------------------------------------------
const CELL = 64, cells = new Map(), LIVE = 75;
const first = (() => { const { h } = nearest(OPEN.x + sin(OPEN.heading) * 50, OPEN.z + cos(OPEN.heading) * 50)[0]; return { ...spot(h, -1.5, 6.1), key: 'first' }; })();      // one lies beside the first log he comes to, so that he learns of them
const open = (x, z) => deep(x, z) < 0.01 && woods(x, z) < 0.03;
function inCell(i, j) {
  const key = `${i},${j}`; let b = cells.get(key); if (b !== undefined) return b; b = null;
  for (let k = 0; k < 12 && !b; k++) { const x = (i + 0.08 + 0.84 * hash(i, j, 7000 + k * 2)) * CELL, z = (j + 0.08 + 0.84 * hash(i, j, 7001 + k * 2)) * CELL, g = slope(x, z, 0.8); if (hypot(x - OPEN.x, z - OPEN.z) > 62 && open(x, z) && open(x + 1.5, z) && open(x - 1.5, z) && open(x, z + 1.5) && open(x, z - 1.5) && hypot(g.x, g.z) < 0.2 && nearest(x, z)[0]?.d > 9 && free(x, z, 1.2)) b = { x, z, key }; }
  if (cells.size > 1500) cells.clear(); cells.set(key, b); return b;
}
export function buried(x, z, r) { const out = hypot(first.x - x, first.z - z) < r ? [first] : []; for (let i = floor((x - r) / CELL); i <= floor((x + r) / CELL); i++) for (let j = floor((z - r) / CELL); j <= floor((z + r) / CELL); j++) { const b = inCell(i, j); if (b && hypot(b.x - x, b.z - z) < r) out.push(b); } return out; }

export class Bury {
  constructor() { this.events = []; this.spots = []; this.time = 0; this.clear(); }
  clear(him) { this.events.length = 0; this.look = 0; this.on = null; this.scent = 0; this.since = -1; this.thing = null; this.next = 0; this.at = null; this.told = null; this.nosing = false; if (him) this.#rest(him); }
  #rest(him) { him.nose = him.keen = him.hold = him.bite = him.dig = 0; }
  get busy() { return this.since >= 0 && this.since < UP; }          // while it is, he heeds nothing else
  get face() { return this.busy ? 2.3 : 0; }                         // round to watch him at it
  get lying() { return this.spots.filter((s) => s.near < 7).map((s) => ({ x: s.x, z: s.z, wide: 0.30 + 0.14 * s.open, long: 0.30 + 0.14 * s.open, heading: 0 })); }
  get reach() { return 15 * DOG.skill.nose; }               // how far off he makes out the wisps
  drift(x, z, o = this.on) { const dx = x - o.x, dz = z - o.z, down = dx * WIND.x + dz * WIND.z; return { down, side: -dx * WIND.z + dz * WIND.x - (down > 0 ? winding(down, this.time, o.luck) : 0), off: hypot(dx, dz) }; }
  // How strong the scent of one is at a place, 0 to 1.
  smell(x, z, o) { const k = DOG.skill.nose, { down, side, off } = this.drift(x, z, o), near = 1 - ramp(0, ROUND_IT * k, off); return down <= 0 || down > DOWN * k ? near : max(near, exp(-((side / width(down)) ** 2)) * 0.6 * (1 - down / (DOWN * k))); }

  // How far round he would have to turn to face it, if he is on his way to it: near by, or farther off and going almost straight there. Otherwise null.
  #bound(him) { const s = this.on; if (!s || this.busy || s.near > FROM) return null; const a = atan2(s.x - him.x, s.z - him.z) - him.heading, e = a - PI * 2 * Math.round(a / (PI * 2)); return abs(e) < 1.6 && (s.near < SLOW || s.near * sin(abs(e)) < 3) ? e : null; }
  // As fast as he may go: unless he is sprinting he pulls up in time, and so cannot run over one he is making for.
  pace(him, sprint) { return this.busy ? 0 : !sprint && abs(him.v) < 7.5 && this.#bound(him) !== null ? Math.sqrt(1.3 + 2 * BRAKE * max(0, this.on.near - 1.2)) : Infinity; }
  // Left to himself he turns towards it over the last few metres.
  steer(him) { const e = this.#bound(him); return e === null ? 0 : clamp(e * 2, -0.9, 0.9); }

  // One step of DT seconds, after he has taken his.
  step(him) {
    this.time += DT; if ((this.look -= DT) < 0) { this.look = 0.5; this.spots = buried(him.x, him.z, LIVE).map((b) => this.spots.find((s) => s.key === b.key) ?? { ...b, y: height(b.x, b.z), luck: hash(floor(b.x * 7), floor(b.z * 7), 3) * 6.28, open: taken('bones', b.key) ? 1 : 0, near: 99 }); }
    for (const s of this.spots) s.near = hypot(s.x - him.x, s.z - him.z); if (this.since >= 0) this.#dig(him); if (this.busy) return;
    let best = null, most = LEAST; for (const s of this.spots) if (!s.open) { const k = this.smell(him.x, him.z, s); if (k > most) { most = k; best = s; } }
    if (best && best !== this.on) this.next = 0; this.on = best; this.scent += ((best ? most : 0) - this.scent) * (1 - exp(-DT * 4)); if (this.since >= 0) return;       // he has his mouth full
    const calm = abs(him.v) < 4 && best; if (calm || this.nosing) { him.nose = toward(him.nose, calm ? lerp(0.25, 0.62, most) : 0, DT * 1.2); him.keen = toward(him.keen, calm ? ramp(0.1, 0.9, most) : 0, DT * 2); this.nosing = him.nose > 0 || him.keen > 0; }
    if (!best) return; if ((this.next -= DT) < 0 && !him.air && abs(him.v) < 5) { this.next = lerp(0.9, 0.2, most); him.sniff(lerp(0.45, 1, most)); }
    if (this.told !== best.key) { this.told = best.key; this.events.push({ type: 'scent', x: him.x, y: him.Y, z: him.z }); }
    const nx = him.x + sin(him.heading) * NOSE * SIZE - best.x, nz = him.z + cos(him.heading) * NOSE * SIZE - best.z; if (hypot(nx, nz) < REACH && abs(him.v) < 3.2 && !him.air && him.seat < 0.3) { this.since = 0; this.at = best; this.claws = 0; this.thing = this.#pick(); }
  }
  #pick() {
    const had = found('bones'); if (!had.n) return 'bone'; const left = KINDS.filter((k) => !had.kinds[k]), from = left.length && Math.random() < NEW ? left : KINDS; let p = Math.random() * from.reduce((s, k) => s + THINGS[k].share, 0); return from.find((k) => (p -= THINGS[k].share) < 0) ?? from[0];
  }
  // Down goes his head, and the earth flies; then up he comes with it in his teeth.
  #dig(him) {
    const was = this.since, t = (this.since += DT), s = this.at, ago = (a) => was < a && t >= a; this.on = null; this.scent *= 1 - DT * 4; him.keen = 1; this.nosing = true;
    him.dig = toward(him.dig, t < DUG ? 1 : 0, DT * 4); him.nose = toward(him.nose, t < DUG ? 0.55 : t < GRAB ? 1 : 0, DT * (t < GRAB ? 3 : 2.2)); him.hold = ramp(GRAB - 0.25, GRAB - 0.05, t) * (1 - ramp(KEEP - 0.3, KEEP, t)); s.open = max(s.open, ramp(0.1, DUG, t));
    if (t > 0.3 && t < DUG && (this.claws -= DT) < 0) { this.claws = 0.115; this.events.push({ type: 'claw', x: s.x, y: s.y, z: s.z, heading: him.heading }); }
    if (ago(UP - 0.1)) { const n = note('bones', this.thing, s.key), fresh = n.kinds[this.thing] === 1; this.events.push({ type: 'dug', thing: this.thing, fresh, text: `${THINGS[this.thing].said}`, x: s.x, y: s.y, z: s.z }); }
    if (t >= KEEP) { this.since = -1; this.thing = null; this.at = null; him.hold = 0; this.next = 1; }
  }
}

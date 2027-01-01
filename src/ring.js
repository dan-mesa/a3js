// The show ring: an agility course run against the clock. Hurdles to jump, a log to run through and poles to weave, in order. He comes to it through a hollow
// log (hollow.js). This is the course, the rules and the points. hurdles.js draws it and tally.js keeps score on the screen. Nothing here draws, so
// tools/ring-check.mjs can run it too.
import * as THREE from 'three';
import { height, MOWN } from './terrain.js';
import { DT } from './runner.js';
import { LOG, lay, walls, within, spot } from './hollow.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, min, PI } = Math;

// ---- the course ------------------------------------------------------------------
// Laid out in metres from the middle of the ring: across to the right, and up it, as he sees it coming in. Then the way he should be going, in degrees clockwise from straight up.
export const RING = { x: MOWN.x, z: MOWN.z, r: 31, heading: 4.3 };
const S = sin(RING.heading), C = cos(RING.heading);
const at = (right, up, turn = 0) => { const heading = RING.heading - turn * PI / 180, x = RING.x + S * up - C * right, z = RING.z + C * up + S * right; return { x, z, y: height(x, z), heading, s: sin(heading), c: cos(heading) }; };
const LOW = 0.42, HIGH = 0.50;                                      // metres up to a bar. At a run his feet clear about 0.9
export const OPENING = 1.1, WING = 1.65;                            // half the width between a hurdle's uprights, and out to the ends of its wings
export const POLES = { count: 6, apart: 3.0 };
const hurdle = (right, up, turn, ...bars) => ({ kind: 'hurdle', ...at(right, up, turn), bars: bars.map(([along, high]) => ({ along, high, down: null })), from: bars[0][0], to: bars.at(-1)[0] });
const COURSE = [
  hurdle(0, -14.5, 0, [0, LOW]),
  hurdle(0, -3.5, 0, [0, HIGH]),
  hurdle(14, 12, 90, [-0.4, LOW], [0.4, HIGH]),                    // two bars to clear in one
  hurdle(26, 1, 180, [0, HIGH]),
  { kind: 'tunnel', ...at(10, -12, 270), from: -LOG.half, to: LOG.half },
  hurdle(-9, -12, 270, [0, HIGH]),
  { kind: 'weave', ...at(-21, -1.5, 0), from: 0, to: POLES.apart * (POLES.count - 1) },
  hurdle(-10, 23, 90, [0, HIGH]),
  hurdle(0, 9.5, 180, [0, HIGH]),
  hurdle(13.5, -0.5, 90, [-0.4, HIGH], [0.4, HIGH]),
];
export const GATE = 2.1;                                             // half the width of the start and the finish
export const BEGIN = { kind: 'gate', ...at(0, -23.5, 0), from: 0, to: 0 }, FINISH = { kind: 'gate', ...at(22, -0.5, 90), from: 0, to: 0 };
export const COUNT = COURSE.length;
export const WAY = (() => { const p = at(0, -36.5, 0); return lay(p.x, p.z, p.heading, 'ring'); })();          // the log he comes out of, and can leave by
const TUNNEL = (() => { const o = COURSE.find((c) => c.kind === 'tunnel'); return lay(o.x, o.z, o.heading); })();
// Posts round the edge, with a gap where he comes in.
export const FENCE = Array.from({ length: 48 }, (_, i) => { const a = (i - 23.5) / 48 * PI * 2; return { ...at(sin(a) * RING.r, cos(a) * RING.r), gap: i === 47 }; });

// ---- the rules ------------------------------------------------------------------------
const CLEAR = 100, MOST = 5;             // points for anything done cleanly, and how far a run of them multiplies
const NEAT = 50, TRUE = 1.3;             // extra for a jump whose top is over the bar: he may be rising or falling this fast, in metres a second
export const FAULT = 5, MISSED = 10, SLIP = 2;  // seconds added for a bar knocked down, for anything left out, and for passing a pole on the wrong side
const PAR = 45, SECOND = 100;             // points for every second under this many
export const ROSETTES = [['Gold', 5000], ['Silver', 3400], ['Bronze', 0]];

export class Ring {
  constructor({ block = () => null } = {}) {
    this.trees = block; this.on = false; this.events = []; this.way = WAY; this.logs = [WAY, TUNNEL]; this.course = COURSE; this.line = [];
    this.posts = [BEGIN, FINISH].flatMap((g) => [-GATE, GATE].map((a) => ({ ...spot(g, 0, a), r: 0.06 })));
    for (const o of COURSE) if (o.kind === 'hurdle') for (const e of [-1, 1]) for (const a of [OPENING, (OPENING + WING) / 2, WING]) for (const b of new Set([o.from, o.to])) this.posts.push({ ...spot(o, b, e * a), r: 0.05 });
    this.poles = COURSE.filter((o) => o.kind === 'weave').flatMap((o) => Array.from({ length: POLES.count }, (_, k) => { const p = spot(o, k * POLES.apart); return { ...p, y: height(p.x, p.z), r: 0.03, sway: 0, kick: 0, way: 0 }; }));
  }
  begin() {
    this.on = true; this.running = false; this.going = false; this.events.length = 0; this.time = 0; this.was = null; this.over = null; this.weaving = null;
    this.tally = { score: 0, time: 0, next: 0, times: 0, best: 0, faults: 0, missed: 0, slips: 0, parts: { clear: 0, row: 0, neat: 0, time: 0 }, done: false, rosette: null }; this.#raise();
  }
  #raise() { for (const o of COURSE) { o.fault = false; for (const b of o.bars ?? []) b.down = null; } for (const p of this.poles) p.sway = p.kick = 0; }
  end() { this.on = false; this.events.length = 0; this.#raise(); }
  get done() { return this.tally.done; }
  get busy() { return this.on && this.going && !this.tally.done; }       // see herd.js
  get lying() { return []; }
  // What he has to take next: an obstacle, the start before he has crossed it, or the finish.
  get next() { return !this.going && !this.done ? BEGIN : COURSE[this.tally.next] ?? FINISH; }

  // How he should wind between the poles: 1 to pass the first on its left, -1 on its right. He may start on either side, and the rest follows from the last one he passed.
  get winding() { const W = this.weaving; return W ? -W.side * (W.pole % 2 ? -1 : 1) : 1; }
  // The spot he should make for now: in front of the next thing and square to it, then through it, or round to the near side if he has gone by.
  lead(him) {
    const o = this.next, { along, across } = within(o, him.x, him.z), back = o.from - along, side = Math.sign(across) || 1;
    if (o.kind === 'weave' && along > -6 && along < o.to + 0.5 && abs(across) < 2.5) { const a = max(along + 1.1, 0); return spot(o, a, 0.62 * this.winding * cos(PI * a / POLES.apart)); }
    if (back > 0) return spot(o, back < 3 ? o.to + 3 : o.from - min(back * 0.5, 8));
    if (along < o.to + 0.3 && abs(across) < OPENING) return spot(o, o.to + 3);
    return spot(o, min(along, o.from) - 3, side * max(3.2, abs(across) - 1));
  }

  // What a round thing has walked into: trees, logs, posts and poles. Bars do not stop him, they fall.
  block(x, z, r) {
    let out = this.trees(x, z, r); if (!this.on) return out; const worse = (w) => { if (w && (!out || w.gap > out.gap)) out = w; };
    const hit = (p) => { const dx = x - p.x, dz = z - p.z, d = hypot(dx, dz), gap = p.r + r - d; if (gap > 0) { worse({ gap, x: dx / (d || 1), z: dz / (d || 1) }); return true; } return false; };
    for (const p of this.posts) hit(p);
    for (const p of this.poles) if (hit(p) && p.sway < 0.05) { p.kick = 1; p.way = Math.atan2(p.x - x, p.z - z); }
    if (abs(hypot(x - RING.x, z - RING.z) - RING.r) < 1) for (const p of FENCE) hit({ ...p, r: 0.05 });
    for (const h of this.logs) worse(walls(h, x, z, r)); return out;
  }
  // He goes flat out, but steadies himself for the poles as he comes up to them.
  pace(him) {
    if (!this.on) return Infinity; const o = this.next; if (o.kind !== 'weave') return Infinity; const { along, across } = within(o, him.x, him.z);
    if (along < -8 || along > o.to || abs(across) > 2.6 || cos(him.heading - o.heading) < 0) return Infinity; return lerp(3.0, 7.2, smoothstep(-along, 1, 7));
  }

  // One step of DT seconds, after he has taken his.
  step(him) {
    if (!this.on) return; this.him = him; this.time += DT; const T = this.tally, now = [him, ...him.legs.map((L) => L.pos)].map((p) => ({ x: p.x, z: p.z, y: p.y ?? 0 })), was = this.was ?? now; this.was = now; if (this.busy) T.time += DT;
    for (const p of this.poles) { p.sway += p.kick * DT * 9; p.kick -= (p.sway * 260 + p.kick * 7) * DT; }
    // Whether he has gone forwards over a line across the way at `along`, and how far to the side.
    const crossed = (o, along, wide) => { const a = within(o, was[0].x, was[0].z), b = within(o, him.x, him.z); return a.along < along && b.along >= along && abs(b.across) < wide && hypot(him.x - was[0].x, him.z - was[0].z) < 1 ? b : null; };
    if (!this.going && !T.done && crossed(BEGIN, 0, GATE)) { this.going = true; this.#raise(); this.events.push({ type: 'whistle' }); }
    COURSE.forEach((o, i) => {
      if (hypot(o.x - him.x, o.z - him.z) > 20) return;
      if (o.kind === 'hurdle') {
        for (const b of o.bars) if (!b.down) for (let k = 1; k < 5; k++) {
          const p = within(o, was[k].x, was[k].z), q = within(o, now[k].x, now[k].z); if ((p.along - b.along) * (q.along - b.along) > 0 || p.along === q.along || abs(q.across) > OPENING) continue;
          const u = (b.along - p.along) / (q.along - p.along), foot = lerp(was[k].y, now[k].y, u) - o.y; if (foot < b.high - 0.02) { this.#knock(o, i, b, him, Math.sign(q.along - p.along), q.across); break; }
        }
        if (crossed(o, (o.from + o.to) / 2, OPENING)) this.neat = !!him.air && abs(him.air.vy) < TRUE;
        if (crossed(o, o.to, OPENING) && this.#due(i)) this.over = { o, i, neat: this.neat, left: 0.5 };
      } else if (o.kind === 'tunnel') { const q = within(o, him.x, him.z); if (abs(q.along) < 1 && abs(q.across) < LOG.hole) this.through = true; else if (abs(q.across) > LOG.hole) this.through = false; if (this.through && crossed(o, o.to, LOG.hole) && this.#due(i)) { this.through = false; this.#take(i, true); } }
      else this.#weave(o, i, crossed);
    });
    // A jump counts once his hind feet are over too.
    if (this.over) { const { o, i, neat } = this.over; if ((this.over.left -= DT) < 0 || now.slice(1).every((p) => within(o, p.x, p.z).along > o.to)) { this.over = null; if (this.#due(i)) this.#take(i, !o.fault, neat); } }
    if (this.busy && T.next >= COUNT - 2 && crossed(FINISH, 0, GATE)) this.#finish(him);
  }
  // Things are taken in order. One or two may be left out, at a price, so that a mistake never leaves him stuck.
  #due(i) { return this.busy && i >= this.tally.next && i <= this.tally.next + 2; }
  #weave(o, i, crossed) {
    for (let k = 0; k < POLES.count; k++) {
      const q = crossed(o, k * POLES.apart, 2.2); if (!q || !this.#due(i)) continue; const side = Math.sign(q.across) || 1; let W = this.weaving; if (!W || k < W.pole) W = k && W ? W : (this.weaving = { pole: 0, side: 0, slips: 0 }); if (k < W.pole) continue;
      const wrong = k - W.pole + (W.side && side === W.side ? 1 : 0); W.pole = k + 1; W.side = side; const p = spot(o, k * POLES.apart), y = height(p.x, p.z) + 1.2;
      if (wrong) { W.slips += wrong; this.tally.slips += wrong; this.tally.times = 0; this.#fine(wrong * SLIP, { type: 'slip', x: p.x, y, z: p.z }); } else this.events.push({ type: 'pole', n: k, x: p.x, y, z: p.z });
      if (k === POLES.count - 1) { const clean = !W.slips; this.weaving = null; this.#take(i, clean); }
    }
  }
  #fine(seconds, e) { this.tally.time += seconds; this.events.push({ ...e, seconds }); }
  #knock(o, i, bar, him, way, across) {
    bar.down = { at: this.time, way, push: abs(him.v), across: clamp(across / OPENING, -1, 1) }; const e = { type: 'knock', x: o.x, y: o.y + bar.high + 0.5, z: o.z };
    if (!this.busy || i < this.tally.next || o.fault) return void this.events.push(e); o.fault = true; this.tally.faults++; this.tally.times = 0; this.#fine(FAULT, e);
  }
  #skip(to) { const T = this.tally, n = to - T.next; if (n <= 0) return; T.missed += n; T.times = 0; const o = COURSE[to - 1]; this.#fine(n * MISSED, { type: 'missed', x: o.x, y: o.y + 1.2, z: o.z, n }); }
  #take(i, clean, neat = false) {
    const T = this.tally, o = COURSE[i], end = spot(o, o.to); this.#skip(i); T.next = i + 1; this.weaving = null; if (!clean) return;
    T.times = min(MOST, T.times + 1); T.best = max(T.best, T.times); this.#score('clear', CLEAR); this.#score('row', CLEAR * (T.times - 1)); if (neat) this.#score('neat', NEAT);
    this.events.push({ type: 'clear', points: CLEAR * T.times + (neat ? NEAT : 0), times: T.times, neat, n: i, x: end.x, y: height(end.x, end.z) + 1.0, z: end.z });
  }
  #score(part, points) { this.tally.parts[part] += points; this.tally.score += points; }
  #finish(him) {
    const T = this.tally; this.#skip(COUNT); T.next = COUNT; T.done = true; this.#score('time', Math.round(max(0, PAR - T.time) * SECOND / 10) * 10); T.rosette = ROSETTES.find(([, least]) => T.score >= least)[0];
    this.events.push({ type: 'done', x: FINISH.x, y: FINISH.y, z: FINISH.z }); him.bark?.();
  }
}
// The way round, for the map: a smooth line through everything in order.
export const ROUTE = [BEGIN, ...COURSE, FINISH].flatMap((o, i, all) => {
  const a = spot(o, o.to), out = [{ ...spot(o, o.from), at: i }], n = all[i + 1]; if (o.to > o.from) out.push({ ...a, at: i }); if (!n) return out;
  const b = spot(n, n.from), d = hypot(b.x - a.x, b.z - a.z) * 1.15; for (let k = 1; k < 12; k++) { const u = k / 12, u2 = u * u, u3 = u2 * u, p = (q, s, r, t) => q * (2 * u3 - 3 * u2 + 1) + s * d * (u3 - 2 * u2 + u) + r * (3 * u2 - 2 * u3) + t * d * (u3 - u2); out.push({ x: p(a.x, o.s, b.x, n.s), z: p(a.z, o.c, b.z, n.c), at: i + 0.5 }); }
  return out;
});

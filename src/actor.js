// The dog as an actor. Build a performance by calling actions in order (sleep, stand, trotTo, pickUp, sit, lookAt ...),
// then record() it. Recording plays the whole thing once through the leg solver and the springs, so afterwards any
// moment can be shown in any order: pausing, scrubbing and jumping always give the same frame.
import * as THREE from 'three';
import { BONES, BONE, LEG_NAMES } from './skeleton.js';
import { DOG, SIZE, onFace, whenDog } from './anatomy.js';
import { Pose, RIG, FUR, restPivot, SHUT } from './rig.js';
import { POSTURES, CONTROLS, REST_SOLE, solveBody, pawTarget, pawState } from './body.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const ss = (a, b, x) => smoothstep(x, a, b), TAU = Math.PI * 2;
const wrap = (a) => a - TAU * Math.round(a / TAU);
export const FPS = 60;

const EASE = {
  soft: (x) => x * x * x * (x * (x * 6 - 15) + 10),
  out: (x) => 1 - (1 - x) ** 3,
  in: (x) => x * x * x,
  drop: (x) => (x < 0.72 ? 1.06 * ss(-0.15, 0.72, x) - 0.06 * ss(-0.15, 0, 0) : 1 + 0.06 * (1 - ss(0.72, 1, x))),        // sinks past the mark, then settles back
  push: (x) => { const s = 1.1; return x < 1 ? 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2 : 1; },
};
// How he moves at a given speed: stride length, share of the stride each foot is down, and when each foot lands.
// The speed is for a dog of Arlo's size. One who is larger by SIZE moves as he would at a speed smaller by SIZE, in strides longer by SIZE.
export const trotness = (v) => ss(1.05, 1.65, v);
export const strideLength = (v) => 0.30 + 0.32 * v;
export const duty = (v) => lerp(0.62, 0.42, trotness(v));
export const landing = (v) => { const k = trotness(v); return { HL: 0, FL: lerp(0.25, 0.5, k), HR: 0.5, FR: lerp(0.75, 1, k) }; };

// Extra channels on top of the posture controls.
const FACE = { jaw: SHUT, tongue: 0, lid: 0, earL: 0, earR: 0, aimL: 0, aimR: 0, pant: 0, breath: 1, rate: 0.30, wag: 0, wagHz: 2.2, look: 0, tilt: 0, sniff: 0, bite: 0, gazeX: 0, gazeY: 0, shake: 0, dx: 0, dz: 0 };
const CHANNELS = [...CONTROLS, ...Object.keys(FACE)];

// His toy (toy.js): the height of its middle when it lies on the grass, and where his teeth take hold, the top of its back.
export const REST = 0.034, GRIP = V(0, 0.012, -0.010);
// Where it sits when he carries it, in the sculpted pose.
export const MOUTH = V();                                                      // between his front teeth: resting on the lower jaw, against the upper lip

const HEAD_AIM = V(); whenDog(() => { MOUTH.set(...onFace([0, -0.066, 0.102])); HEAD_AIM.set(...onFace([0, 0.01, 0.06])); });

export class Actor {
  constructor({ x = 0, z = 0, heading = 0, posture = 'stand', height = () => 0 } = {}) {
    this.t = 0; this.height = height; this.home = { x, z, heading }; this.travels = [];
    this.start = { ...POSTURES[posture], ...FACE };
    this.tracks = Object.fromEntries(CHANNELS.map((k) => [k, []]));
    this.steps = LEG_NAMES.map((_, i) => [{ t0: -1, t1: -0.5, lift: 0, pos: pawTarget(this.start, { y: 0, ...this.home }, i), yaw: heading }]);
    this.looks = []; this.events = []; this.bumps = []; this.blinks = []; this.toys = [];
  }

  // ---- building blocks -----------------------------------------------------
  value(k, t) {
    const list = this.tracks[k]; let v = this.start[k];
    for (const s of list) { if (t < s.t0) break; v = t >= s.t1 ? s.to : lerp(s.from, s.to, s.ease((t - s.t0) / (s.t1 - s.t0))); }
    return v;
  }
  // Moves channels to new values over `dur`, starting `at` seconds after now.
  to(values, at, dur, ease = 'soft') {
    const t0 = this.t + at, t1 = t0 + Math.max(dur, 1e-3);
    for (const k in values) {
      const list = this.tracks[k]; if (!list) throw new Error(`no such channel: ${k}`);
      const from = this.value(k, t0);
      while (list.length && list[list.length - 1].t0 >= t0) list.pop();
      list.push({ t0, t1, from, to: values[k], ease: EASE[ease] });
    }
    return this;
  }
  shape(name, keys, at, dur, ease) { const p = POSTURES[name]; return this.to(Object.fromEntries(keys.map((k) => [k, p[k]])), at, dur, ease); }
  bump(at, chest, hips) { this.bumps.push({ t: this.t + at, chest, hips }); return this; }         // weight landing: a quick dip that dies away
  event(type, at = 0, data = {}) { this.events.push({ type, t: this.t + at, ...data }); return this; }
  wait(d) { this.t += d; return this; }
  rootAt(t) {
    let r = this.home;
    for (const s of this.travels) if (t >= s.t0) r = s.at(t);
    const dx = this.value('dx', t) * SIZE, dz = this.value('dz', t) * SIZE, c = Math.cos(r.heading), n = Math.sin(r.heading);
    return { heading: r.heading, x: r.x + c * dx + n * dz, z: r.z - n * dx + c * dz, speed: r.speed ?? 0, phase: r.phase ?? 0, bend: r.bend ?? 0, push: r.push ?? 0 };
  }
  // One paw lifts, travels and is planted. Between steps a paw never moves.
  step(leg, at, dur, posture, lift = 0.05, shift) {
    const i = LEG_NAMES.indexOf(leg), t0 = this.t + at, r = this.rootAt(shift ?? t0 + dur);
    this.steps[i].push({ t0, t1: t0 + dur, lift, pos: pawTarget(posture, { y: 0, ...r }, i), yaw: r.heading });
    this.events.push({ type: 'step', t: t0 + dur, gain: 0.35, leg });
    return this;
  }

  // ---- face and attention ------------------------------------------------------
  // target: a point, a function of time returning one, or null to look ahead.
  lookAt(target, { at = 0, speed = 9, amount = 1 } = {}) { this.looks.push({ t: this.t + at, target, speed, amount }); return this; }
  blink(at = 0, dur = 0.16) { this.blinks.push({ t: this.t + at, dur }); return this; }
  tilt(angle, at = 0, dur = 0.42) { return this.to({ tilt: angle }, at, dur, 'push'); }
  ears(up, forward = 0, at = 0, dur = 0.18) { return this.to({ earL: up, earR: up, aimL: forward, aimR: forward }, at, dur, 'out'); }
  flick(side, at = 0, size = 0.42) { const k = side === 'L' ? 'earL' : 'earR', a = side === 'L' ? 'aimL' : 'aimR', v = this.value(k, this.t + at), w = this.value(a, this.t + at); this.event('flick', at); return this.to({ [k]: v + size, [a]: w - 0.5 }, at, 0.07, 'out').to({ [k]: v - 0.06, [a]: w }, at + 0.09, 0.10).to({ [k]: v }, at + 0.2, 0.16); }
  wag(amount, hz = 2.6, at = 0, dur = 0.6) { return this.to({ wag: amount, wagHz: hz }, at, dur); }
  mouth(open, tongue = 0, at = 0, dur = 0.3) { return this.to({ jaw: open, tongue }, at, dur); }
  pant(amount, at = 0) { return this.to({ pant: amount }, at, 0.8).to(amount ? { jaw: 0, tongue: 1 } : { jaw: SHUT, tongue: 0 }, at, 0.5); }

  // ---- moving between postures ------------------------------------------------------
  stand({ dur = 1.5 } = {}) {
    const S = POSTURES.stand, k = dur / 1.5;
    if (this.value('hy', this.t) > 0.35) { this.to(S, 0, 0.6 * k); return this.wait(0.6 * k); }
    const lying = this.value('cy', this.t) < 0.29;
    if (lying) {                                                                    // front end first: gather the forelegs, push up, then the hips
      this.to({ np: 0.15, cz: 0.075 }, 0, 0.35 * k);
      this.step('FR', 0.08 * k, 0.26 * k, S, 0.045).step('FL', 0.32 * k, 0.26 * k, S, 0.045);
      this.to({ fw: 0, fm: 0 }, 0.12 * k, 0.5 * k).shape('stand', ['cy', 'cp', 'cr', 'fo', 'sl'], 0.22 * k, 0.68 * k, 'soft');
      this.shape('stand', ['np', 'nw', 'nl', 'hdp', 'hdw', 'hdr'], 0.45 * k, 0.6 * k);
    } else this.to({ cz: 0.105, np: 0.10 }, 0, 0.4 * k).shape('stand', ['cy', 'cp', 'cr', 'fo', 'fw', 'fm'], 0.1 * k, 0.7 * k);
    const h = (lying ? 0.56 : 0.18) * k;                                           // weight rolls forward over the forelegs to free the hind ones
    this.to({ cz: 0.10 }, h - 0.05, 0.35 * k).to({ cz: S.cz }, h + 0.42 * k, 0.45 * k);
    this.shape('stand', ['hy', 'pp', 'pw', 'pr', 'arch', 'len', 'tl', 'tc', 'ts', 'cw', 'cx', 'hx'], h, 0.62 * k);
    this.to({ bw: 0, bm: 0 }, h + 0.02, 0.4 * k).shape('stand', ['bo', 'by', 'fy'], h, 0.5 * k);
    this.step('HL', h + 0.16 * k, 0.24 * k, S, 0.05).step('HR', h + 0.36 * k, 0.24 * k, S, 0.05);
    this.bump(h + 0.66 * k, 0.2, 0.5); this.event('rustle', 0.1, { gain: 0.6, dur: dur * 0.7 });
    if (!lying) this.shape('stand', ['np', 'nw', 'nl', 'hdp', 'hdw', 'hdr'], 0.5 * k, 0.5 * k);
    return this.wait(Math.max(dur, h + 0.9 * k));
  }
  sit({ dur = 1.15 } = {}) {
    const S = POSTURES.sit, k = dur / 1.15, lying = this.value('cy', this.t) < 0.29;
    if (lying) {
      this.step('FR', 0.05 * k, 0.26 * k, S, 0.045).step('FL', 0.28 * k, 0.26 * k, S, 0.045);
      this.to({ fw: 0, fm: 0 }, 0.1 * k, 0.45 * k).shape('sit', CONTROLS.filter((c) => !['fw', 'fm'].includes(c)), 0.2 * k, 0.75 * k);
      this.step('HL', 0.55 * k, 0.2 * k, S, 0.02).step('HR', 0.7 * k, 0.2 * k, S, 0.02);
      return this.wait(dur);
    }
    this.to({ cz: 0.062, np: -0.02, hdp: 0.03 }, 0, 0.22 * k);                         // a little lean forward, then down and back
    this.shape('sit', ['hy', 'pp', 'arch'], 0.12 * k, 0.78 * k, 'drop').shape('sit', ['cy', 'cp', 'cz'], 0.2 * k, 0.72 * k);
    this.step('HL', 0.06 * k, 0.24 * k, S, 0.045).step('HR', 0.27 * k, 0.24 * k, S, 0.045);
    this.shape('sit', ['bm', 'bw'], 0.36 * k, 0.44 * k).shape('sit', ['bo', 'by', 'fx', 'fz', 'fs'], 0.15 * k, 0.5 * k);
    this.shape('sit', ['np', 'nw', 'nl', 'hdp', 'hdw', 'hdr'], 0.45 * k, 0.5 * k).shape('sit', ['tl', 'tc', 'ts'], 0.2 * k, 0.7 * k);
    this.bump(0.72 * k, 0.35, 0.7); this.event('settle', 0.72 * k, { gain: 0.7 });
    return this.wait(dur);
  }
  lie({ dur = 1.7 } = {}) {
    const S = POSTURES.lie, k = dur / 1.7;
    if (this.value('hy', this.t) > 0.3) this.sit({ dur: 0.95 * k });
    this.step('FL', 0.02, 0.26 * k, S, 0.03).step('FR', 0.24 * k, 0.26 * k, S, 0.03);
    this.shape('lie', ['cy', 'cp', 'cz', 'arch', 'hy', 'pp'], 0.12 * k, 0.72 * k, 'drop').shape('lie', ['fm', 'fw', 'fo'], 0.18 * k, 0.5 * k).shape('lie', ['bm', 'bw', 'bo', 'by'], 0.2 * k, 0.5 * k);
    this.step('HL', 0.38 * k, 0.2 * k, S, 0.015).step('HR', 0.5 * k, 0.2 * k, S, 0.015);
    this.shape('lie', ['np', 'nw', 'nl', 'hdp', 'hdw', 'hdr', 'tl', 'tc', 'ts'], 0.25 * k, 0.6 * k);
    this.bump(0.66 * k, 0.7, 0.3); this.event('settle', 0.66 * k, { gain: 0.8 });
    return this.wait(0.95 * k);
  }
  // From lying: rump up, forelegs stretched out, a big yawn, then a long lean forward that ends on his feet.
  stretch({ hold = 1.2, yawn = true } = {}) {
    const B = POSTURES.bow;
    if (this.value('cy', this.t) < 0.29) {
      this.to({ cz: 0.065, np: -0.1 }, 0, 0.35);
      this.step('HL', 0.22, 0.26, B, 0.04).step('HR', 0.44, 0.26, B, 0.04);
      this.to({ bw: 0, bm: 0 }, 0.18, 0.5);
      this.shape('bow', ['hy', 'pp', 'pr', 'arch', 'len', 'cp', 'cr'], 0.12, 1.0).shape('bow', ['cy', 'cz'], 0.35, 0.9);
      this.shape('bow', ['fm', 'fw', 'fo', 'bo', 'by', 'tl', 'tc', 'ts'], 0.3, 0.9).shape('bow', ['np', 'nw', 'nl', 'hdp', 'hdw', 'hdr'], 0.5, 0.8);
      this.event('rustle', 0.2, { gain: 0.7, dur: 0.9 }); this.wait(1.15);
    } else {
      this.step('FL', 0.05, 0.26, B, 0.05).step('FR', 0.26, 0.26, B, 0.05);
      this.to(Object.fromEntries(CONTROLS.map((c) => [c, B[c]])), 0.12, 0.95); this.wait(1.05);
    }
    this.to({ cy: B.cy - 0.018, cz: B.cz - 0.025, hy: B.hy + 0.008, np: B.np - 0.12 }, 0, hold);          // sinks deeper into it
    if (yawn) {
      this.to({ jaw: 0.34, tongue: 0.45, hdp: -0.32, earL: -0.12, earR: -0.12, aimL: -0.6, aimR: -0.6 }, 0.05, 0.55).to({ lid: 0.93 }, 0.1, 0.35);
      this.to({ jaw: 0.40, tongue: 0.6 }, 0.6, 0.3).to({ jaw: SHUT, tongue: 0 }, hold - 0.18, 0.26, 'out').to({ lid: 0, hdp: B.hdp, earL: 0, earR: 0, aimL: 0, aimR: 0 }, hold - 0.05, 0.35);
      this.event('yawn', 0.1, { gain: 0.7, dur: hold - 0.1 });
    }
    this.wait(hold);
    // Lean forward over the planted forepaws; the hind legs trail out behind.
    const S = POSTURES.stand, shift = B.fz - S.fz, dz = this.value('dz', this.t) + shift;
    this.to({ dz }, 0, 0.95).shape('reach', CONTROLS.filter((c) => !['fx', 'fz', 'fs', 'bx', 'bz', 'bs', 'bw', 'bm'].includes(c)), 0, 0.85);
    this.step('HL', 0.72, 0.28, S, 0.05, this.t + 1.4).step('HR', 1.08, 0.26, S, 0.05, this.t + 1.4);
    this.wait(0.85); this.to(Object.fromEntries(CONTROLS.map((c) => [c, S[c]])), 0, 0.55); this.bump(0.45, 0.2, 0.35);
    return this.wait(0.5);
  }

  // ---- travelling -----------------------------------------------------------------
  // Walks or trots through points, ending at the last one. Feet are placed ahead of time along the path.
  travel(points, { gait = 'trot', speed = gait === 'trot' ? 2.1 : 0.95, endHeading, startUp = 0.55, slowDown = 0.7, tension = 0.5, carry } = {}) {
    const from = this.rootAt(this.t), t0 = this.t, P = [V(from.x, 0, from.z), ...points.map(([x, z]) => V(x, 0, z))], D0 = V(Math.sin(from.heading), 0, Math.cos(from.heading));
    // Hermite curve that leaves the way he faces and arrives the way he should end up facing.
    const T = P.map((p, i) => (i === 0 ? D0.clone().multiplyScalar(P[1].distanceTo(p)) : i === P.length - 1 ? (endHeading === undefined ? p.clone().sub(P[i - 1]) : V(Math.sin(endHeading), 0, Math.cos(endHeading)).multiplyScalar(p.distanceTo(P[i - 1]))) : P[i + 1].clone().sub(P[i - 1]).multiplyScalar(tension)));
    const pts = []; const N = 160;
    for (let i = 0; i < P.length - 1; i++) for (let j = i ? 1 : 0; j <= N; j++) { const u = j / N, a = u * u, b = a * u; pts.push(P[i].clone().multiplyScalar(2 * b - 3 * a + 1).addScaledVector(T[i], b - 2 * a + u).addScaledVector(P[i + 1], 3 * a - 2 * b).addScaledVector(T[i + 1], b - a)); }
    const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const total = S[S.length - 1];
    const along = (s) => { let i = 1; while (i < S.length - 1 && S[i] < s) i++; const f = clamp((s - S[i - 1]) / (S[i] - S[i - 1] || 1), 0, 1), d = pts[i].clone().sub(pts[i - 1]); return { x: lerp(pts[i - 1].x, pts[i].x, f), z: lerp(pts[i - 1].z, pts[i].z, f), heading: Math.atan2(d.x, d.z) }; };
    // Speed: gather, cruise, ease down.
    const dt = 1 / 240, rec = []; let s = 0, v = 0, phase = 0.10, h = from.heading;
    const accel = speed / startUp, brake = speed / slowDown;
    for (let t = 0; t < 60; t += dt) {
      const left = total - s, limit = Math.sqrt(Math.max(0, 2 * brake * 0.62 * left)), want = Math.min(speed, limit), pv = v;
      v += clamp(want - v, -brake * 2 * dt, accel * dt); v = Math.max(v, left > 0.004 ? 0.05 : 0);
      const q = along(s); h += wrap(q.heading - h) * (1 - Math.exp(-dt * 16));
      rec.push({ s, v, phase, x: q.x, z: q.z, h, a: (v - pv) / dt });
      s += v * dt; phase += (Math.max(v, 0.22) / (SIZE * strideLength(v / SIZE))) * dt;
      if (left <= 0.004) break;
    }
    const T1 = t0 + rec.length * dt, last = rec[rec.length - 1]; last.v = 0;
    for (let i = 0; i < rec.length; i++) { const a = rec[Math.max(0, i - 24)], b = rec[Math.min(rec.length - 1, i + 24)], d = Math.max(0.02, b.s - a.s); rec[i].k = wrap(b.h - a.h) / d * ss(0.02, 0.12, b.s - a.s); }
    const at = (t) => { const i = clamp((t - t0) / dt, 0, rec.length - 1), a = rec[Math.floor(i)], b = rec[Math.min(rec.length - 1, Math.floor(i) + 1)], f = i % 1; return { x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f), heading: a.h + (b.h - a.h) * f, speed: t > T1 ? 0 : lerp(a.v, b.v, f), phase: lerp(a.phase, b.phase, f), bend: a.k, push: t > T1 ? 0 : a.a }; };
    const drift = { dx: this.value('dx', t0), dz: this.value('dz', t0) };
    if (drift.dx || drift.dz) this.to({ dx: 0, dz: 0 }, 0, 0);
    this.travels.push({ t0, t1: T1, at });
    // Footfalls. Each foot lands where it will be under him halfway through its time on the ground.
    LEG_NAMES.forEach((name, li) => {
      const rest = REST_SOLE[li], front = li < 2, side = li % 2 ? -1 : 1, falls = []; let down = true, lifted = null;
      const share = (r) => { const p = r.phase - landing(r.v / SIZE)[name]; return p - Math.floor(p); };
      for (let i = 0; i < rec.length; i++) {
        const r = rec[i], on = share(r) < duty(r.v / SIZE);
        if (down && !on) { lifted = i; down = false; }
        else if (!down && on) { falls.push([lifted, i]); down = true; }
      }
      if (!down) falls.push([lifted, Math.min(rec.length + 10, Math.max(rec.length - 1, lifted + 60))]);
      const place = (r) => { const x = SIZE * side * lerp(Math.abs(rest.x), front ? 0.052 : 0.058, clamp(r.v / 2, 0, 1)), z = SIZE * (rest.z + (front ? -0.035 : 0.015) * clamp(r.v / 1.5, 0, 1)); const c = Math.cos(r.h), n = Math.sin(r.h); return V(r.x + c * x + n * z, 0, r.z - n * x + c * z); };
      let where = this.steps[li][this.steps[li].length - 1].pos;
      falls.forEach(([a, b], n) => {
        const up = falls[n + 1]?.[0] ?? rec.length + 1e4, mid = up > rec.length ? rec.length - 1 : Math.min(rec.length - 1, Math.round((b + up) / 2)), r = rec[mid], pos = place(r), v = rec[Math.min(b, rec.length - 1)].v;
        const t1 = t0 + b * dt, tA = Math.max(t0 + a * dt, t1 - lerp(0.36, 0.27, trotness(v / SIZE))), far = pos.distanceTo(where);
        if (far < 0.012) return;
        this.steps[li].push({ t0: tA, t1, pos, yaw: r.h, lift: lerp(0.045, 0.085, clamp(v / 2, 0, 1)) * clamp(far / 0.2, 0.35, 1), run: true });
        this.events.push({ type: 'step', t: t1, gain: lerp(0.35, 0.8, clamp(v / 2, 0, 1)), leg: name }); where = pos;
      });
      // Square up if the last stride left a foot out of place.
      const end = place(last);
      if (end.distanceTo(where) > 0.03) { const s0 = Math.max(T1 - 0.05, this.steps[li][this.steps[li].length - 1].t1 + 0.04) + li * 0.03; this.steps[li].push({ t0: s0, t1: s0 + 0.24, pos: end, yaw: last.h, lift: 0.035 }); this.events.push({ type: 'step', t: s0 + 0.24, gain: 0.3, leg: name }); }
    });
    // Carriage: head reaches out a little, tail comes up.
    const trot = gait === 'trot', dur = T1 - t0;
    this.to(carry ?? (trot ? { np: 0.16, hdp: 0.02, tl: 1.25, tc: 0.15, cy: 0.432, hy: 0.424 } : { np: 0.24, hdp: 0.08, tl: 0.75, tc: 0.1 }), 0, 0.5);
    this.to({ cy: 0.44, hy: 0.43 }, Math.max(0, dur - 0.45), 0.5);
    this.t = T1; return this;
  }
  trotTo(points, o = {}) { return this.travel(points, { gait: 'trot', ...o }); }
  walkTo(points, o = {}) { return this.travel(points, { gait: 'walk', ...o }); }

  // ---- his toy --------------------------------------------------------------------------
  // Where the root must stand, facing `heading`, for his mouth to come down on a toy.
  standFor(toy, heading) { const m = this.reachDown(); return [toy.x - Math.sin(heading) * m.z, toy.z - Math.cos(heading) * m.z]; }
  // Lowers his head until his mouth is at the toy's back; finds the pose once.
  reachDown() {
    if (this.grab) return this.grab;
    const pose = new Pose(), root = { x: 0, y: 0, z: 0, heading: 0 }, paws = LEG_NAMES.map((_, i) => ({ ...pawState(), pos: REST_SOLE[i].clone().multiplyScalar(SIZE) })), p = V();
    const at = (d) => { const c = { ...POSTURES.sniff, cy: POSTURES.sniff.cy - d, fz: 0.145 }; solveBody(c, root, paws, pose); pose.point(BONE.head, MOUTH, p); return c; };
    let lo = -0.06, hi = 0.14; while (at(hi) && p.y > REST + GRIP.y && hi < 0.3) hi += 0.04;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; at(m); if (p.y > REST + GRIP.y) lo = m; else hi = m; }
    const c = at((lo + hi) / 2);
    this.grab = { controls: c, z: p.z, y: p.y }; return this.grab;
  }
  sniff(dur = 1.2, { hover = 0.055 } = {}) {
    const g = this.reachDown().controls, k = ['cy', 'cz', 'cp', 'hy', 'np', 'nl', 'hdp', 'tl'], low = Object.fromEntries(k.map((c) => [c, g[c]]));
    this.to({ ...low, cy: g.cy + hover * 0.7, hdp: g.hdp - 0.12, cz: g.cz - 0.045 }, 0, 0.6).to({ sniff: 1 }, 0.4, 0.2).to({ sniff: 0 }, 0.6 + dur - 0.15, 0.15);
    this.to({ hdw: 0.10, cz: g.cz - 0.03 }, 0.6 + dur * 0.3, 0.22).to({ hdw: -0.06 }, 0.6 + dur * 0.62, 0.22).to({ hdw: 0 }, 0.6 + dur * 0.85, 0.15);
    this.event('sniff', 0.45, { dur: dur + 0.1, gain: 0.8 });
    return this.wait(0.6 + dur);
  }
  pickUp({ lift = 0.7 } = {}) {
    const g = this.reachDown().controls, k = ['cy', 'cz', 'cp', 'hy', 'np', 'nl', 'hdp'], low = Object.fromEntries(k.map((c) => [c, g[c]]));
    this.to({ jaw: 0.36, tongue: 0 }, 0, 0.24).to(low, 0.06, 0.34); this.wait(0.42);
    this.to({ jaw: CARRY_JAW }, 0, 0.12, 'out'); this.wait(0.12);
    this.toys.push({ t: this.t, held: true }); this.event('grab', -0.02, { gain: 0.8 });
    this.to({ np: g.np + 0.05 }, 0, 0.12); this.shape('stand', ['cp', 'cz', 'nl'], 0.10, lift).to({ cy: 0.445, hy: 0.43 }, 0.10, lift).to({ np: -0.05, hdp: -0.04, tl: 0.95 }, 0.12, lift + 0.08, 'push');
    return this.wait(lift + 0.15);
  }
  // One bite on the squeaker: jaws loosen, snap down, hold, and let it fill again.
  squeak({ hold = 0.1, gain = 0.8 } = {}) {
    const np = this.value('np', this.t), e = this.value('earL', this.t), up = 0.13, back = up + 0.07 + hold;
    this.to({ jaw: CARRY_JAW + 0.10, bite: -0.6, np: np - 0.05 }, 0, up).to({ jaw: BITE_JAW, bite: 1 }, up, 0.07, 'out').to({ np: np + 0.11 }, up, 0.10, 'out');
    this.to({ jaw: CARRY_JAW, bite: 0 }, back, 0.15).to({ np }, back, 0.24); this.ears(e + 0.16, 0.6, up, 0.09).ears(e, 0.2, back + 0.05, 0.25);
    this.event('squeak', up + 0.02, { gain, dur: 0.07 + hold }); return this.wait(back + 0.15);
  }
  drop() {
    const g = this.reachDown().controls, half = (k, f) => lerp(POSTURES.stand[k], g[k], f);
    this.to({ cy: half('cy', 0.35), cp: half('cp', 0.5), np: half('np', 0.62), hdp: 0.50, nl: half('nl', 0.6) }, 0, 0.42); this.wait(0.40);
    this.to({ jaw: 0.34 }, 0, 0.13, 'out'); this.wait(0.09); this.toys.push({ t: this.t, held: false }); this.wait(0.22);
    this.to({ jaw: -0.05 }, 0, 0.25);
    this.to({ cy: 0.44, hy: 0.43, cp: 0, nl: 1, np: -0.08, hdp: 0 }, 0.12, 0.55); return this.wait(0.5);
  }

  // ---- recording --------------------------------------------------------------------------
  // `toy`: where it lies before he finds it, and `facing`, which way it points. Returns a Performance.
  record(seconds, { toy = V(0, REST, 2), facing = 0 } = {}) { return new Performance(this, seconds, toy, facing); }
}
export const CARRY_JAW = 0.17, BITE_JAW = 0.02;

// How the toy ends up lying across his mouth, seen from his own head; how hard he tosses it down; and which way it faces once it lands.
export const UP = V(0, 1, 0), CARRY = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 1.05, 0, 'YXZ')), TOSS = 0.62, LANDS = 0.45;
export const pawAt = (list, t, out, trot) => {
  let i = list.length - 1; while (i > 0 && t < list[i].t0) i--;
  const s = list[i], prev = list[Math.max(0, i - 1)], next = list[i + 1];
  if (i > 0 && t < s.t1) {                                                        // in the air
    const u = (t - s.t0) / (s.t1 - s.t0), run = s.run, k = clamp(s.lift / 0.06, 0, 1.2);
    const go = lerp(u, EASE.soft(u), run ? 0.62 : 0.85), h = Math.sin(Math.PI * Math.pow(u, 0.78)) ** 1.25;
    out.pos.lerpVectors(prev.pos, s.pos, go); out.pos.y = s.lift * h * SIZE; out.yaw = lerp(prev.yaw, prev.yaw + wrap(s.yaw - prev.yaw), go);
    out.pitch = (run ? 0.42 : 0.2) * (1 - ss(0, 0.2, u)) + k * 0.75 * Math.sin(Math.PI * clamp(u / 0.72, 0, 1)) - 0.16 * k * ss(0.6, 0.86, u) * (1 - ss(0.93, 1, u));
    out.curl = k * (trot ? 0.75 : 0.62) * Math.sin(Math.PI * clamp(u / 0.85, 0, 1)) ** 1.3; out.down = 0;
  } else {
    out.pos.copy(s.pos); out.pos.y = 0; out.yaw = s.yaw; out.curl = 0; out.down = 1; out.pitch = 0;
    if (next) { const a = next.run ? 0.13 : 0.08; out.pitch = (next.run ? 0.42 : 0.2) * ss(next.t0 - a, next.t0, t); }              // heel comes up before the paw leaves
  }
  return out;
};

const POSE_SIZE = BONES.length * 7, SWAY = BONES.length * 3, EXTRA = 44, STRIDE = POSE_SIZE + SWAY + EXTRA;
export class Spring { constructor(hz, damp, n = 1) { this.w = hz * TAU; this.d = damp; this.x = new Float64Array(n); this.v = new Float64Array(n); }
  step(i, target, dt, push = 0) { const n = 3, h = dt / n; for (let k = 0; k < n; k++) { this.v[i] += ((target - this.x[i]) * this.w * this.w - 2 * this.d * this.w * this.v[i] + push) * h; this.x[i] += this.v[i] * h; } return this.x[i]; } }

// His ears and coat, each lagging behind the bone it grows from. Step it once a frame, straight after the pose is solved.
export class Coat {
  constructor() {
    const n = BONES.length; this.ear = new Spring(4.2, 0.28, 4); this.fur = new Spring(2.6, 0.34, n * 3); this.sway = new Float64Array(n * 3); this.ears = [0, 0, 0, 0]; this.fresh = true;
    this.was = Array.from({ length: n }, () => V()); this.vel = Array.from({ length: n }, () => V()); this.headVel = V(); this.headWas = V(); this.headAcc = V();
  }
  // up, aim: where his ears are held, left then right.
  step(pose, heading, up, aim, dt) {
    const { ear, fur, was, vel, headVel, headWas, headAcc } = this, first = this.fresh; this.fresh = false;
    pose.point(BONE.head, HEAD_AIM, p); a.copy(p).sub(headWas).divideScalar(dt); if (first) a.set(0, 0, 0); headAcc.copy(a).sub(headVel).divideScalar(dt).clampLength(0, 60); headVel.copy(a); headWas.copy(p);
    headAcc.multiplyScalar(DOG.ears.flop); const down = headAcc.y;
    for (const i of [0, 1]) this.ears[i] = ear.step(i, up[i], dt, clamp(-down * 13, -260, 260));
    for (const i of [0, 1]) this.ears[2 + i] = ear.step(2 + i, aim[i], dt, clamp((headAcc.x * Math.sin(heading) + headAcc.z * Math.cos(heading)) * -7, -160, 160));
    for (let i = 0; i < was.length; i++) {
      p.copy(restPivot[i]); p.y -= 0.05; pose.point(i, p, a);
      if (first) was[i].copy(a);
      const vx = (a.x - was[i].x) / dt, vy = (a.y - was[i].y) / dt, vz = (a.z - was[i].z) / dt, ax = clamp((vx - vel[i].x) / dt, -45, 45), ay = clamp((vy - vel[i].y) / dt, -45, 45), az = clamp((vz - vel[i].z) / dt, -45, 45);
      vel[i].set(vx, vy, vz); was[i].copy(a);
      const g = 16, air = 0.10;                                                          // inertia, and air drag when he runs
      const s0 = fur.step(i * 3, -vx * air, dt, -ax * g), s1 = fur.step(i * 3 + 1, -vy * air, dt, -ay * g), s2 = fur.step(i * 3 + 2, -vz * air, dt, -az * g), q = Math.min(1, 1.1 / (Math.hypot(s0, s1, s2) + 1e-6));
      this.sway[i * 3] = s0 * q; this.sway[i * 3 + 1] = s1 * q; this.sway[i * 3 + 2] = s2 * q;
    }
  }
}
const p = V(), a = V();

export class Performance {
  constructor(actor, seconds, toy, facing) {
    this.size = SIZE; this.seconds = seconds; this.frames = Math.ceil(seconds * FPS) + 2; this.data = new Float32Array(this.frames * STRIDE); this.events = actor.events.sort((a, b) => a.t - b.t); this.steps = actor.steps; this.strain = 0;
    this.#run(actor, toy, facing);
  }
  #run(A, toyStart, facing) {
    const dt = 1 / FPS, pose = new Pose(), c = {}, paws = LEG_NAMES.map(() => pawState()), n = BONES.length;
    const smooth = new Spring(7.5, 1, CONTROLS.length), head = new Spring(1.6, 0.92, 3), coat = new Coat(), tail = new Spring(1.9, 0.42, 2), push = new Spring(2.6, 1), lid = 0;
    const p = V();
    let wagPhase = 0, breathPhase = 0, pantPhase = 0, sniffPhase = 0, headingWas = null, nextBlink = 2.2, blinkSeed = 3;
    const rand = () => { blinkSeed = (blinkSeed * 16807) % 2147483647; return blinkSeed / 2147483647; }, blinks = [...A.blinks];
    const toy = { pos: toyStart.clone(), vel: V(), rot: new THREE.Quaternion().setFromAxisAngle(UP, facing), held: false, flop: new Spring(2.4, 0.26, 3), squeeze: new Spring(7, 0.55, 1), was: V() };
    CONTROLS.forEach((k, i) => { smooth.x[i] = A.value(k, 0); });
    head.x.set([A.value('hdw', 0), A.value('hdp', 0), 0]);
    const warm = 90;                                                          // let the springs settle before the first frame
    for (let f = -warm; f < this.frames; f++) {
      const t = Math.max(0, f * dt), F = Object.fromEntries(Object.keys(FACE).map((k) => [k, A.value(k, t)]));
      CONTROLS.forEach((k, i) => { c[k] = smooth.step(i, A.value(k, t), dt); });
      const r = A.rootAt(t), root = { x: r.x, y: 0, z: r.z, heading: r.heading }, v = r.speed, going = clamp(v / 0.5, 0, 1), k = trotness(v / SIZE), ph = r.phase * TAU;
      // Gait: a rocking walk, a springy trot, hips and shoulders swinging against each other.
      const low = duty(v / SIZE) / 2 * TAU;
      const chestUp = going * lerp(0.0055 * Math.cos(2 * (ph - 0.07 * TAU)), -0.0135 * Math.cos(2 * (ph - low)), k), hipsUp = going * lerp(0.0055 * Math.cos(2 * (ph - 0.32 * TAU)), -0.0125 * Math.cos(2 * (ph - low) - 0.35), k);
      c.cy += chestUp; c.hy += hipsUp;
      c.pw += going * lerp(0.075, 0.045, k) * Math.cos(ph - low + Math.PI) ; c.cw += -going * lerp(0.05, 0.035, k) * Math.cos(ph - low + Math.PI + lerp(0.6, 0, k));
      c.pr += going * lerp(0.055, 0.025, k) * Math.sin(ph - 0.1 * TAU); c.cr += -going * lerp(0.04, 0.02, k) * Math.sin(ph - 0.1 * TAU);
      c.hx += going * lerp(0.010, 0.004, k) * Math.sin(ph); c.cx += -going * lerp(0.007, 0.003, k) * Math.sin(ph);
      c.np += going * (lerp(0.045 * Math.cos(2 * (ph - 0.07 * TAU) + 0.6), 0.03 * Math.cos(2 * (ph - low) - 0.8), k)); c.cp += going * lerp(0.0, 0.016 * Math.cos(2 * (ph - low) + 0.9), k);
      // Bend round corners, lean in, and tip with acceleration.
      const bend = clamp(r.bend, -2.2, 2.2) * going, lean = clamp((v * v * r.bend) / 9.8, -0.22, 0.22) * 0.8;
      c.cw += bend * 0.10; c.pw -= bend * 0.09; c.cr -= lean; c.pr -= lean; c.nw += bend * 0.26; c.hdw += bend * 0.34;
      const shove = push.step(0, clamp(r.push, -5, 5), dt);                               // he speeds up and brakes all at once; his weight takes a moment to follow
      c.cz += shove * 0.006; c.cy -= Math.max(-shove, 0) * 0.004; c.hy -= Math.max(shove, 0) * 0.004;
      for (const b of A.bumps) { const u = t - b.t; if (u > 0 && u < 1.2) { const w = Math.exp(-u * 6.5) * Math.sin(u * 17) * 0.018; c.cy -= w * b.chest; c.hy -= w * b.hips; c.np += w * 1.6 * b.chest; } }
      // Breathing lifts the ribs and, faintly, everything on them.
      breathPhase += F.rate * dt; pantPhase += dt * 3.1; wagPhase += F.wagHz * dt; if (F.sniff > 0.01) sniffPhase += dt * 5.6;
      const breath = Math.sin(breathPhase * TAU), panting = Math.sin(pantPhase * TAU) * F.pant, sniffing = F.sniff * Math.max(0, Math.sin(sniffPhase * TAU)) ** 0.6;
      c.np += breath * 0.007 * F.breath + panting * 0.004 - sniffing * 0.010; c.hdp += breath * 0.004 * F.breath - sniffing * 0.028; c.cy += breath * 0.0012 * F.breath;
      if (F.shake > 0.001) c.hdr += Math.sin(t * TAU * 5.2) * 0.5 * F.shake;
      // Attention: eyes go first, then the head, then the neck follows part of the way.
      let L = null; for (const q of A.looks) if (t >= q.t) L = q;
      let wantW = c.hdw, wantP = c.hdp, eyeW = 0, eyeP = 0, hz = 1.4;
      if (L?.target) {
        const target = typeof L.target === 'function' ? L.target(t) : L.target, from = pose.point(BONE.head, HEAD_AIM, p);
        const dx = target.x - from.x, dy = target.y - from.y, dz = target.z - from.z, yaw = wrap(Math.atan2(dx, dz) - root.heading), pitch = -Math.atan2(dy, Math.hypot(dx, dz));
        wantW = lerp(c.hdw, clamp(yaw, -1.25, 1.25), L.amount); wantP = lerp(c.hdp, clamp(pitch, -0.7, 0.9) + 0.04, L.amount); hz = L.speed / TAU;
        eyeW = yaw - head.x[0]; eyeP = -(pitch - head.x[1]);
      }
      head.w = hz * TAU; const hw = head.step(0, wantW, dt), hp = head.step(1, wantP, dt), tilt = F.tilt;
      const off = hw - c.hdw; c.nw += off * 0.52; c.cw += off * 0.06; c.np += (hp - c.hdp) * 0.30; c.hdw = hw; c.hdp = hp; c.hdr += tilt; c.nw -= tilt * 0.12; c.hdw += tilt * 0.10;
      // Tail: carried, wagged, and dragged about by the body.
      const turnRate = headingWas === null ? 0 : wrap(root.heading - headingWas) / dt; headingWas = root.heading;
      const drag = tail.step(0, clamp(-turnRate * 0.10, -0.5, 0.5), dt), bob = tail.step(1, clamp((hipsUp) * -7, -0.3, 0.3), dt);
      pose.tailWave = [0, 1, 2, 3, 4].map((i) => [0.20, 0.24, 0.26, 0.24, 0.20][i] * F.wag * Math.sin(wagPhase * TAU - i * 0.55) + drag * [0.2, 0.25, 0.3, 0.3, 0.3][i] + going * 0.03 * Math.sin(ph - i * 0.5) + 0.012 * Math.sin(t * 0.9 + i));
      c.tl += bob; c.pw += F.wag * 0.075 * Math.sin(wagPhase * TAU + 0.7); c.hx += F.wag * 0.006 * Math.sin(wagPhase * TAU + 0.7);
      paws.forEach((w, i) => pawAt(A.steps[i], t, w, k > 0.5));
      const flying = k * going * 0;                                                     // (his trot keeps one pair down almost all the time)
      root.y = flying; solveBody(c, root, paws, pose);
      if (f >= 0 && pose.strain > this.strain) { this.strain = pose.strain; this.strainAt = t; }
      if (f >= 0 && pose.short > (this.short ?? 0)) { this.short = pose.short; this.shortAt = t; }
      // Springs: ears, then the coat, each driven by how its own bone is accelerating.
      coat.step(pose, root.heading, [F.earL, F.earR], [F.aimL, F.aimR], dt);
      const o = Math.max(0, f) * STRIDE, D = this.data, e = coat.ears;
      if (f >= 0) {
        for (let i = 0; i < n; i++) D.set([pose.pos[i].x, pose.pos[i].y, pose.pos[i].z, pose.rot[i].x, pose.rot[i].y, pose.rot[i].z, pose.rot[i].w], o + i * 7);
        D.set(coat.sway, o + POSE_SIZE);
      }
      this.#toy(A, toy, pose, t, f >= 0 ? dt : 0, F.bite);
      if (f < 0) continue;
      // Blinks: any that were asked for, plus his own when his eyes are open.
      if (t > nextBlink) { if (F.lid < 0.4) blinks.push({ t, dur: 0.15 }); nextBlink = t + 1.6 + rand() * 3.2; }
      let shut = F.lid; for (const b of blinks) { const u = (t - b.t) / b.dur; if (u > 0 && u < 1.4) shut = Math.max(shut, u < 0.4 ? ss(0, 0.4, u) : 1 - ss(0.5, 1.4, u)); }
      const x = o + POSE_SIZE + SWAY;
      D.set([root.x, root.z, root.heading, F.jaw + panting * 0.03, panting * -0.05, F.tongue, shut, e[0], e[1], e[2], e[3],
        clamp(eyeW + F.gazeX, -0.34, 0.34) / 0.7, clamp(eyeP + F.gazeY, -0.24, 0.18), breath * 0.026 * F.breath + panting * 0.012 + sniffing * 0.012,
        toy.pos.x, toy.pos.y, toy.pos.z, toy.rot.x, toy.rot.y, toy.rot.z, toy.rot.w, toy.held ? 1 : 0, v, c.cy, c.hy, ...paws.flatMap((w) => [w.pos.x, w.pos.y, w.pos.z]), breath * F.breath, F.pant, ...toy.flop.x, toy.squeeze.x[0]], x);
    }
    this.blinks = blinks;
  }
  #toy(A, b, pose, t, dt, bite) {
    let held = false, since = -1; for (const e of A.toys) if (t >= e.t) { held = e.held; since = e.t; }
    b.was.copy(b.vel);
    if (held) {
      const q = pose.rot[BONE.head];
      if (!b.held) { b.grip = q.clone().invert().multiply(b.rot); b.from = b.pos.clone(); b.held = true; }
      b.rot.copy(q).multiply(b.grip.clone().slerp(CARRY, ss(0.15, 0.75, t - since)));                       // he shifts it to a comfortable hold as his head comes up
      const next = pose.point(BONE.head, V(0, 0, -0.014 * ss(0.15, 0.75, t - since)).add(MOUTH)).sub(GRIP.clone().applyQuaternion(b.rot)); next.lerpVectors(b.from, next, ss(0, 0.12, t - since));
      if (dt) b.vel.copy(next).sub(b.pos).divideScalar(dt); b.pos.copy(next);
    } else if (b.held) {                                                                                      // let go, with a little toss forward
      const h = A.rootAt(t).heading; b.held = false; b.free = true; b.vel.multiplyScalar(0.4); b.vel.y = Math.min(b.vel.y, -0.1); b.vel.x += Math.sin(h) * TOSS; b.vel.z += Math.cos(h) * TOSS;
      b.lie = new THREE.Quaternion().setFromAxisAngle(UP, h + LANDS);
    }
    if (b.free && !b.held && dt) {
      b.vel.y -= 9.8 * dt; b.pos.addScaledVector(b.vel, dt); b.rot.slerp(b.lie, 1 - Math.exp(-dt * (b.pos.y < REST + 0.03 ? 16 : 5)));
      if (b.pos.y < REST) {                                                                                 // stuffing hardly bounces: it flops, and the grass holds it
        b.pos.y = REST; if (b.vel.y < -0.35) { A.events.push({ type: 'flop', t, gain: Math.min(1, -b.vel.y / 2.2) }); b.squeeze.v[0] += 2.5; for (const i of [0, 1, 2]) b.flop.v[i] += [0, -9, 0][i]; b.vel.y *= -0.16; } else b.vel.y = 0;
        b.vel.x *= 0.72; b.vel.z *= 0.72; if (Math.hypot(b.vel.x, b.vel.z) < 0.02) b.vel.set(0, b.vel.y, 0);
      }
    }
    // His limbs hang along whatever pull he feels: gravity, less the way he is being swung.
    if (dt) { const kick = Math.max(0, bite - (b.bite ?? 0)); b.flop.v[1] += kick * 9; b.flop.v[2] += kick * 3; b.bite = bite; }                 // a bite makes his legs jump
    const pull = V(0, 0, 0); if (b.held) { pull.set(0, -1, 0); if (dt) pull.addScaledVector(b.was.sub(b.vel).divideScalar(dt * 9.8).clampLength(0, 1.6), 0.8); pull.applyQuaternion(b.rot.clone().invert()); }
    [pull.x, pull.y, pull.z].forEach((v, i) => b.flop.step(i, v, dt || 1 / FPS)); b.squeeze.step(0, b.held ? 0.36 + 0.46 * bite : 0, dt || 1 / FPS);
  }

  root(t) { const x = Math.min(this.frames - 1, Math.round(t * FPS)) * STRIDE + POSE_SIZE + SWAY; return { x: this.data[x], z: this.data[x + 1], heading: this.data[x + 2] }; }
  // Where a point of his head is, averaged over a moment either side of t: what someone holding a camera would follow.
  headAround(t, rest, reach = 0.3, out = V()) {
    const p = V(), q = new THREE.Quaternion(), pivot = restPivot[BONE.head], D = this.data, last = this.frames - 1; let sum = 0; out.set(0, 0, 0);
    for (let f = Math.ceil((t - reach) * FPS); f <= (t + reach) * FPS; f++) {                 // weighed by how far each recorded frame is from t, so it glides
      const o = clamp(f, 0, last) * STRIDE + BONE.head * 7, w = 1 + Math.cos((Math.PI * (f / FPS - t)) / reach);
      out.addScaledVector(p.copy(rest).sub(pivot).applyQuaternion(q.fromArray(D, o + 3)).add(V(D[o], D[o + 1], D[o + 2])), w); sum += w;
    }
    return out.divideScalar(sum);
  }
  // How hard his chest and his hips press on the grass at time t, and where.
  low(t) {
    const f = Math.min(this.frames - 1, Math.round(t * FPS)) * STRIDE, D = this.data, x = f + POSE_SIZE + SWAY, h = D[x + 2];
    return [[BONE.chest, 0.27, 0.19], [BONE.pelvis, 0.25, 0.15]].map(([b, hi, lo]) => { const o = f + b * 7; return { x: D[o], z: D[o + 2], h, press: 1 - ss(lo, hi, D[o + 1] / SIZE) }; });
  }

  // What his breathing sounds like at time t: how full his ribs are, how hard he pants, how fast he travels.
  air(t) {
    const i = clamp(Math.round(t * FPS), 1, this.frames - 1), x = i * STRIDE + POSE_SIZE + SWAY, w = x - STRIDE, D = this.data;
    return { breath: D[x + 37], pant: D[x + 38], speed: D[x + 22], vx: (D[x] - D[w]) * FPS, vz: (D[x + 1] - D[w + 1]) * FPS };
  }
  // Where the last joints of his tail are, and how fast they sweep.
  tail(t) {
    const i = clamp(Math.round(t * FPS), 1, this.frames - 1), D = this.data;
    return [BONE.tail3, BONE.tail4].map((b) => { const a = i * STRIDE + b * 7, w = a - STRIDE; return { x: D[a], y: D[a + 1], z: D[a + 2], vx: (D[a] - D[w]) * FPS, vz: (D[a + 2] - D[w + 2]) * FPS }; });
  }

  // ---- playback ----------------------------------------------------------------------
  // Puts the moment t into the live rig, blending between recorded frames.
  show(t, pose, out = this.now ??= { root: {}, toy: { pos: V(), rot: new THREE.Quaternion(), flop: V() }, paws: LEG_NAMES.map(() => V()) }) {
    const f = clamp(t, 0, this.seconds) * FPS, i = Math.min(this.frames - 2, Math.floor(f)), u = f - i, D = this.data, a = i * STRIDE, b = a + STRIDE, mix = (k) => D[a + k] + (D[b + k] - D[a + k]) * u;
    const quat = (k, q) => { const s = D[a + k] * D[b + k] + D[a + k + 1] * D[b + k + 1] + D[a + k + 2] * D[b + k + 2] + D[a + k + 3] * D[b + k + 3] < 0 ? -1 : 1, w = (j) => D[a + k + j] * (1 - u) + D[b + k + j] * u * s; return q.set(w(0), w(1), w(2), w(3)).normalize(); };
    for (let n = 0; n < BONES.length; n++) { pose.pos[n].set(mix(n * 7), mix(n * 7 + 1), mix(n * 7 + 2)); quat(n * 7 + 3, pose.rot[n]); FUR.uSway.value[n].set(mix(POSE_SIZE + n * 3), mix(POSE_SIZE + n * 3 + 1), mix(POSE_SIZE + n * 3 + 2)); }
    const x = (k) => mix(POSE_SIZE + SWAY + k), y = POSE_SIZE + SWAY;
    out.root.x = x(0); out.root.z = x(1); out.root.heading = x(2);
    RIG.uHeadRot.value.set(0, 0, 0); RIG.uWag.value.set(0, 0); RIG.uPant.value.set(x(3), x(4)); RIG.uTongue.value = x(5); RIG.uBlink.value = x(6);
    RIG.uEar.value.set(x(7), x(8)); RIG.uEarAim.value.set(x(9), x(10)); RIG.uGaze.value.set(x(11), x(12)); RIG.uBreath.value = x(13);
    out.toy.pos.set(x(14), x(15), x(16)); quat(y + 17, out.toy.rot); out.toy.held = D[a + y + 21] > 0.5; out.toy.flop.set(x(39), x(40), x(41)); out.toy.squeeze = x(42); out.speed = x(22); out.chest = x(23); out.hips = x(24);
    out.paws.forEach((w, k) => w.set(x(25 + k * 3), x(26 + k * 3), x(27 + k * 3)));
    return out;
  }
}

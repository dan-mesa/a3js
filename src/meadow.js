// The game's sound, played live: wind, birds in the trees around him, his feet and his breath. No recordings: the film's
// synthesiser (synth.js) writes a set of short takes when the game opens, and these are placed as things happen.
import { synthesise, openAir, RATE } from './sound.js';
import { woods, origin } from './terrain.js';
import { murmur } from './vale.js';

const { min, max, sin, exp, sqrt, hypot, floor, random, PI } = Math, clamp = (x, a, b) => min(b, max(a, x)), ramp = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
// name: [how many different takes, seconds of each, seconds kept from before its moment, what to ask synth.js for]
const TAKES = {
  step: [10, 0.36, 0.016, {}], pound: [10, 0.40, 0.012, {}], brush: [9, 0.62, 0, {}], leap: [3, 0.50, 0.01, {}], land: [3, 0.85, 0.012, {}], sit: [2, 0.95, 0.09, { type: 'settle' }], rise: [2, 0.70, 0, { type: 'rustle', dur: 0.4 }],
  out: [8, 0.20, 0, {}], in: [8, 0.20, 0, {}],
  tit: [6, 1.25, 0, { type: 'bird', kind: 0 }], warbler: [7, 2.60, 0, { type: 'bird', kind: 1 }], blackbird: [6, 1.50, 0, { type: 'bird', kind: 2 }], pigeon: [2, 1.45, 0, { type: 'bird', kind: 3 }],
  bark: [6, 0.42, 0.01, {}], baa: [5, 1.05, 0, {}], maa: [4, 0.72, 0, {}], chime: [1, 1.9, 0, {}], whistle: [1, 1.2, 0, {}],                    // herding
  fling: [3, 1.0, 0.004, {}], snap: [3, 0.3, 0.003, {}],                                                                                           // the long throw
  knock: [3, 0.62, 0.004, {}], flap: [6, 0.5, 0.003, {}], sniff: [6, 0.24, 0, {}], squeak: [2, 0.42, 0.004, { dur: 0.15 }], honk: [6, 0.55, 0.004, {}], hiss: [3, 0.7, 0, {}], munch: [5, 0.26, 0.004, {}],
  plash: [8, 0.34, 0.004, {}], splash: [3, 1.15, 0.006, {}], shake: [2, 1.35, 0.01, {}], tap: [8, 0.12, 0.003, {}], scrabble: [3, 0.48, 0.003, {}], bounce: [3, 0.42, 0.01, {}], flit: [2, 0.5, 0.008, {}],                                                       // what he climbs and wades in
                                                                                           // the show ring, the runaway kite, Lost Bramble, and the picnic
};
const HIS = 0.8, BREATH = 1.9;                                     // how loud he is (the film's close shots are about 1.4), and his breath on top of that
// Seconds between phrases, and loudness at 42 m.
const BIRDS = [['tit', 3.2, 6, 0.026], ['warbler', 4.5, 8, 0.022], ['blackbird', 7, 12, 0.026], ['pigeon', 15, 24, 0.022]];
const LADDER = [0, 2, 4, 7, 9, 12, 14, 16, 19, 24], note = (n) => 2 ** (n / 12);            // semitones: each sheep home rings a step higher
const HEARD = 95, SHY = 9;                                          // metres: how far a bird carries, and how near he can come before it goes

export class Meadow {
  constructor(ctx, to) {
    this.ctx = ctx; this.to = to; this.on = false; this.last = {}; this.singing = [];
    this.birds = BIRDS.map(([name, least, most, gain], i) => ({ name, least, most, gain, next: 1.2 + i * 1.7 + random() * 2, left: 0, perch: null }));
    const n = RATE * 5, d = (this.noise = ctx.createBuffer(1, n, RATE)).getChannelData(0); for (let i = 0; i < n; i++) d[i] = random() * 2 - 1;
    // Crickets: short trills of a high note, a few to a second, with rests. Heard only by night.
    const c = (this.crickets = ctx.createBuffer(1, RATE * 6, RATE)).getChannelData(0); for (let t = 0.1, k = 0; t < 5.7; t += ++k % 7 ? 0.42 : 1.1) for (let p = 0; p < 4; p++) { const a = floor((t + p * 0.042) * RATE), m = floor(RATE * 0.026); for (let i = 0; i < m; i++) c[a + i] += sin(PI * i / m) ** 2 * sin(2 * PI * 4150 * i / RATE) * (0.6 + 0.13 * p); }
    // A brook: some hundreds of bubbles, each a short rising note, over a soft wash.
    const w = (this.babble = ctx.createBuffer(1, RATE * 7, RATE)).getChannelData(0); let wash = 0; for (let i = 0; i < w.length; i++) { wash += (d[i % n] - wash) * 0.09; w[i] = wash * 0.16; } for (let k = 0; k < 560; k++) { const f = 300 * 2 ** (random() * 2.3), m = floor(RATE * (0.014 + 9 / f + random() * 0.02)), a = floor(random() * (w.length - m)), up = 0.25 + random() * 0.5, g = (0.05 + 0.12 * random() ** 3) * sqrt(500 / f); let p = 0; for (let i = 0; i < m; i++) { const u = i / m; p += 2 * PI * f * (1 + up * u) / RATE; w[a + i] += sin(p) * g * min(1, u * 9) * (1 - u) ** 2; } } for (let i = 0; i < 2000; i++) { const u = i / 2000; w[i] = w[i] * u + w[w.length - 2000 + i] * (1 - u); }
    this.ready = this.#record().catch((e) => console.warn('Only the wind will be heard:', e));
  }
  // Asks for every take in one long strip, then cuts it up.
  async #record() {
    const events = [], cuts = []; let t = 0.2;
    for (const [name, [count, long, lead, what]] of Object.entries(TAKES)) for (let i = 0; i < count; i++) { events.push({ type: name, gain: 1, ...what, t: t + 0.1 }); cuts.push([name, t + 0.1 - lead, long + lead]); t += long + 0.35; }
    const { dry } = await synthesise({ duration: t + 1, events, track: new Float32Array([1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]), step: 8, takes: true }), takes = {};
    for (const [name, at, long] of cuts) {
      const a = floor(at * RATE), n = floor(long * RATE), b = this.ctx.createBuffer(1, n, RATE), d = b.getChannelData(0); d.set(dry[0].subarray(a, a + n));
      for (let i = 0; i < 90; i++) d[i] *= i / 90; for (let i = 0; i < 400; i++) d[n - 1 - i] *= i / 400;
      (takes[name] ??= []).push(b);
    }
    this.takes = takes;
  }

  start() {
    if (this.on) return; this.on = true; const { ctx } = this, now = ctx.currentTime;
    this.air = openAir(ctx, this.to); const g = this.air.out.gain; g.setValueAtTime(0, now); g.linearRampToValueAtTime(1.7, now + 1.6);
    // Wind low on either side and thin overhead, as in the film; then leaves when trees are near, air rushing past him, and grass against his legs.
    this.beds = [[-0.8, 0.45], [0.8, 0.45], [0.1, 0.45], [0.35, 0.6], [0, 0.5], [0, 0.6]].map(([pan, q], i) => {
      const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain(), side = ctx.createStereoPanner(); src.buffer = this.noise; src.loop = true; band.type = 'bandpass'; band.Q.value = q; gain.gain.value = 0; side.pan.value = pan;
      src.connect(band).connect(gain).connect(side).connect(this.air.out); src.start(now, i * 0.77); return { src, f: band.frequency, g: gain.gain };
    });
    for (const [i, pan] of [-0.7, 0.6].entries()) { const src = ctx.createBufferSource(), g = ctx.createGain(), side = ctx.createStereoPanner(); src.buffer = this.crickets; src.loop = true; src.playbackRate.value = 1 - i * 0.07; g.gain.value = 0; side.pan.value = pan; src.connect(g).connect(side).connect(this.air.out); src.start(now, i * 1.3); this.beds.push({ src, f: null, g: g.gain }); }
    { const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), g = ctx.createGain(), side = ctx.createStereoPanner(); src.buffer = this.babble; src.loop = true; src.loopEnd = this.babble.duration - 2000 / RATE; band.type = 'lowpass'; band.Q.value = 0; g.gain.value = 0; src.connect(band).connect(g).connect(side).connect(this.air.out); src.start(now); this.beds.push({ src, f: band.frequency, g: g.gain, pan: side.pan }); }
    this.steered = -1; this.wood = 0; for (const b of this.birds) { b.perch = null; b.next = now + 1 + random() * b.least; }
  }
  stop() {
    if (!this.on) return; this.on = false; const { ctx, air, beds } = this, now = ctx.currentTime, g = air.out.gain;
    g.cancelScheduledValues(now); g.setTargetAtTime(0, now, 0.05); for (const b of beds) b.src.stop(now + 0.4); this.singing.length = 0;
    setTimeout(() => air.end.disconnect(), 700);
  }

  // Which side of the picture a place is on, and how far off. World metres.
  #bearing(x, z, camera) { const m = camera.matrixWorld.elements, dx = x - origin.x - m[12], dz = z - origin.z - m[14], d = hypot(dx, dz) || 1; return { pan: clamp((dx * m[0] + dz * m[2]) / d, -1, 1) * 0.85, d, behind: dx * m[8] + dz * m[10] > 0 }; }
  // Inside the log everything he does rings a little.
  #play(name, { gain, pan = 0, echo = 0, when = 0, rate = 1, dull = 0 }) {
    const set = this.takes?.[name]; if (!set || gain < 0.004) return null;
    const { ctx, air } = this, i = this.last[name] = ((this.last[name] ?? 0) + 1 + floor(random() * (set.length - 1))) % set.length;                        // never the same one twice running
    const src = ctx.createBufferSource(), g = ctx.createGain(), side = ctx.createStereoPanner(); src.buffer = set[i]; src.playbackRate.value = rate; g.gain.value = gain; side.pan.value = pan;
    let from = src; if (dull) { from = ctx.createBiquadFilter(); from.type = 'lowpass'; from.frequency.value = dull; from.Q.value = 0; src.connect(from); }
    from.connect(g).connect(side).connect(air.out); if (echo) { const e = ctx.createGain(); e.gain.value = echo / gain; g.connect(e).connect(air.echo); }
    src.start(ctx.currentTime + when); return side.pan;
  }

  // Once a frame, after the picture is drawn, with what he has just done (`him.events`) and where the camera is.
  update({ him, world, events, play, hollow = 0, night = 0 }, camera) {
    this.night = night;
    this.hollow = hollow; if (!this.on) return; const now = this.ctx.currentTime, first = him.events[0]?.at ?? 0;
    for (const e of him.events) this.#his(e, e.at - first, camera);
    for (const e of events) this.#theirs(e, camera);
    for (const s of this.singing) s.pan.setTargetAtTime(this.#bearing(s.x, s.z, camera).pan, now, 0.05);
    if (this.singing.length && this.singing[0].until < now) this.singing.shift();
    if (this.takes) for (const b of this.birds) if (now > b.next) { if (night > 0.5) b.next = now + 2 + random() * 6; else this.#sing(b, him, world, camera, now); }
    if (now - this.steered > 0.05) { this.steered = now; this.#steer(him, now, camera, !!play); }
  }
  #his(e, when, camera) {
    const { pan, d } = this.#bearing(e.x, e.z, camera), k = HIS * clamp(2.7 / d, 0.5, 1.3), v = 0.9 + random() * 0.2, o = { pan: clamp(pan * 1.6, -0.5, 0.5), when, rate: 0.94 + random() * 0.12 }, ring = this.hollow * 0.55;
    if (e.type === 'step' && e.wet) return void this.#play('plash', { ...o, gain: k * v * e.wet * (0.35 + 0.65 * min(1, e.speed / 5)), echo: 0.03 + ring });
    if (e.type === 'step' && e.stone) this.#play('tap', { ...o, gain: k * v * e.gain * 0.9, echo: 0.04 });
    if (e.type === 'step') { const hard = ramp(3.2, 4.8, e.speed), g = k * v * e.gain * (1 + 0.15 * hard) * (1 - 0.35 * e.deep) * (e.stone ? 0.45 : 1); if (hard < 1) this.#play('step', { ...o, gain: g * (1 - hard), echo: g * (0.05 + ring) }); if (hard > 0) this.#play('pound', { ...o, gain: g * hard, echo: g * (0.07 + ring) });
      if (e.deep > 0.05) this.#play('brush', { ...o, gain: k * v * e.deep * (0.25 + 0.55 * min(1, e.speed / 5)) * (hard > 0.5 ? 0.75 : 1), echo: 0 }); }
    else if (TAKES[e.type]) {
      if (e.deep > 0.05 && (e.type === 'leap' || e.type === 'land')) this.#play('brush', { ...o, gain: k * v * e.deep * 0.8 * e.gain, echo: 0 });
      const g = k * e.gain * (e.type === 'in' || e.type === 'out' ? BREATH : 1); this.#play(e.type, { ...o, gain: g * v, echo: g * (e.type === 'bark' ? 0.30 : 0.05 + ring) }); }
  }
  // The flock, the show ring, the kite, and what the games have to say.
  #theirs(e, camera) {
    if (e.type === 'through') return (e.into ? [0, 4, 7, 11, 14] : [14, 11, 7, 4, 0]).forEach((n, i) => this.#play('chime', { gain: 0.34, echo: 0.45, rate: note(n - 5), when: 0.05 + i * 0.11, pan: (i - 2) * 0.12 }));
    if (e.type === 'whistle') return this.#play('whistle', { gain: 0.55, pan: -0.25, echo: 0.5 });
    if (e.type === 'done') return [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => this.#play('chime', { gain: 0.7, echo: 0.3, rate: note(n), when: 0.55 + i * 0.12, pan: (i - 3) * 0.1 }));
    if (e.x === undefined) return; const { pan, d, behind } = this.#bearing(e.x, e.z, camera), dull = clamp(15000 * exp(-d / 45), 1500, 14000) * (behind ? 0.75 : 1);
    if (e.type === 'baa' || e.type === 'maa') this.#play(e.type, { gain: 0.62 * clamp(5 / d, 0.05, 1), echo: 0.10 * clamp(12 / d, 0.25, 1), pan, dull, rate: e.rate });
    else if (e.type === 'yap') this.#play('bark', { gain: 0.5 * clamp(5 / d, 0.05, 1), echo: 0.14 * clamp(12 / d, 0.25, 1), pan, dull: min(dull, 2600), rate: e.rate });
    else if (e.type === 'knock') this.#play('knock', { gain: 0.8 * clamp(4 / d, 0.1, 1), echo: 0.12, pan, dull });
    else if (e.type === 'flap') this.#play('flap', { gain: 0.6 * (e.gain ?? 1) * clamp(6 / d, 0.05, 1), echo: 0.04, pan, dull, rate: (e.rate ?? 1) * (0.85 + random() * 0.3) });
    else if (e.type === 'fling') this.#play('fling', { gain: 0.9 * clamp(7 / d, 0.15, 1), echo: 0.16, pan, dull });
    else if (e.type === 'snap') this.#play('snap', { gain: 0.8, echo: 0.08, pan: pan * 0.5 });
    else if (e.type === 'squeak') this.#play('squeak', { gain: 1.1 * (e.gain ?? 1) * clamp(5 / d, 0.05, 1), echo: 0.10 * clamp(12 / d, 0.25, 1), pan, dull, rate: e.rate ?? 1 });
    else if (e.type === 'honk') this.#play('honk', { gain: 0.75 * (e.gain ?? 1) * clamp(5 / d, 0.06, 1), echo: 0.12 * (e.gain ?? 1) * clamp(12 / d, 0.25, 1), pan, dull, rate: e.rate ?? 1 });
    else if (e.type === 'hiss') this.#play('hiss', { gain: 0.6 * clamp(3 / d, 0.1, 1), pan, dull });
    else if (e.type === 'munch') this.#play('munch', { gain: 0.8, echo: 0.04, pan: pan * 0.5 });
    else if (e.type === 'take') this.#play('snap', { gain: 0.55, echo: 0.06, pan: pan * 0.5, rate: 0.8 });
    else if (e.type === 'yelp') this.#play('bark', { gain: 0.6, echo: 0.12, pan, rate: 1.7 });
    else if (e.type === 'gust') { this.#play('flap', { gain: 0.9, echo: 0.1, pan, rate: 0.8 }); this.#play('brush', { gain: 0.5, echo: 0.1, pan, rate: 0.7 }); }
    else if (e.type === 'slip' || e.type === 'missed' || e.type === 'away' || e.type === 'cold' || e.type === 'pecked') [3, 0].forEach((n, i) => this.#play('chime', { gain: 0.5, echo: 0.2, pan: pan * 0.4, rate: note(n - 12), when: i * 0.13 }));
    else if (e.type === 'pole') this.#play('chime', { gain: 0.34, echo: 0.15, pan, rate: note(LADDER[e.n] + 12) });
    else if (e.type === 'clear') { const n = LADDER[e.n] ?? 0; this.#play('chime', { gain: 0.8, echo: 0.35, pan: pan * 0.4, rate: note(n) }); if (e.neat) [7, 12].forEach((k, i) => this.#play('chime', { gain: 0.42, echo: 0.3, pan: pan * 0.4, rate: note(n + k), when: 0.07 * (i + 1) })); }
    else if (e.type === 'thump') { this.#play('pound', { gain: 0.5 * clamp(5 / d, 0.08, 1), echo: 0.05, pan, dull, rate: 0.72 }); this.#play('pound', { gain: 0.38 * clamp(5 / d, 0.08, 1), echo: 0.05, pan, dull, rate: 0.78, when: 0.13 }); }                  // rabbits
    else if (e.type === 'patter' && d < 22) this.#play('step', { gain: 0.5 * e.gain * clamp(3.5 / d, 0, 1), pan, dull, rate: 1.25 + random() * 0.3 });
    else if (e.type === 'bolt' || e.type === 'jink' || e.type === 'under') { if (d < 30) this.#play('brush', { gain: 0.45 * clamp(5 / d, 0.05, 1), pan, dull, rate: e.type === 'under' ? 0.8 : 1.2 }); }
    else if (e.type === 'caught') (e.coat === 'brown' ? [7, 12] : [7, 12, 16, 19]).forEach((n, i) => this.#play('chime', { gain: 0.6, echo: 0.35, pan: pan * 0.4, rate: note(n), when: i * 0.09 }));
    else if (e.type === 'claw') this.#play('brush', { gain: 0.55, echo: 0.03, pan: pan * 0.5, rate: 1.5 + random() * 0.3 });                                                              // digging, and what he dug up
    else if (e.type === 'met') { this.#play('flit', { gain: 0.8, pan: pan * 0.5, echo: 0.1 }); (e.fresh ? [7, 11, 14, 19, 23] : [7, 14, 19]).forEach((n, i) => this.#play('chime', { gain: 0.45, echo: 0.4, pan: pan * 0.4 + (i - 2) * 0.1, rate: note(n + 5), when: 0.05 + i * 0.07 })); }
    else if (e.type === 'place') [0, 7, 12, 16, 19].forEach((n, i) => this.#play('chime', { gain: 0.5, echo: 0.55, pan: (i - 2) * 0.15, rate: note(n - 3), when: 0.1 + i * 0.16 }));
    else if (e.type === 'dug') (e.fresh ? [0, 4, 7, 12, 16] : [4, 7, 12]).forEach((n, i) => this.#play('chime', { gain: 0.65, echo: 0.35, pan: pan * 0.4, rate: note(n), when: i * 0.10 }));
    else if (e.type === 'hoof' && d < 18) this.#play('pound', { gain: 0.34 * e.gain * clamp(3.2 / d, 0, 1), pan, dull, rate: 0.86 + random() * 0.2 });
    else if (e.type === 'home') { const n = LADDER[LADDER.length - 1 - e.left] ?? 0; this.#play('chime', { gain: 0.85, echo: 0.35, pan: pan * 0.4, rate: note(n) }); if (e.times > 1) this.#play('chime', { gain: 0.5, echo: 0.3, pan: pan * 0.4, rate: note(n + 7), when: 0.10 }); }
  }
  // A bird sings a few phrases from a real tree, then moves to another. If he comes too close it goes quiet and moves.
  #sing(b, him, world, camera, now) {
    if (b.perch && (b.left <= 0 || hypot(b.perch.x - him.x, b.perch.z - him.z) > HEARD * 1.3)) b.perch = null;
    if (b.perch && hypot(b.perch.x - him.x, b.perch.z - him.z) < SHY) { b.perch = null; b.next = now + 2 + random() * 3; return; }
    if (!b.perch) {
      const near = []; world.trees.around(him.x, him.z, HEARD, (c) => { for (const t of c.trees) { const d = hypot(t.x - him.x, t.z - him.z); if (t.kind < 4 && d > SHY * 1.6 && d < HEARD) near.push(t); } });
      const a = random() * PI * 2; b.left = 2 + floor(random() * 4);
      b.perch = near.length ? near[floor(random() * near.length)] : { x: him.x + sin(a) * HEARD, z: him.z + Math.cos(a) * HEARD };                          // no tree in earshot: somewhere far off
    }
    const { x, z } = b.perch, { pan, d, behind } = this.#bearing(x, z, camera), far = clamp(42 / d, 0.45, 2) * (behind ? 0.8 : 1), pans = this.#play(b.name, { gain: b.gain * 1.3 * far, echo: b.gain * 1.8 * Math.sqrt(far), pan, rate: 0.96 + random() * 0.08, dull: clamp(16000 * exp(-d / 90), 3500, 14000) * (behind ? 0.75 : 1) });
    if (pans) { this.singing.push({ pan: pans, x, z, until: now + 3 }); this.singing.sort((p, q) => p.until - q.until); }
    b.left--; b.next = now + b.least + random() * (b.most - b.least);
  }
  #steer(him, t, camera, playing) {
    const near = playing ? null : murmur(him.x, him.z), brook = this.beds[8]; brook.g.setTargetAtTime(near ? 0.62 * sqrt(near.loud * near.fall) * (1 - 0.6 * this.hollow) : 0, t, 0.25); if (near) { brook.f.setTargetAtTime(900 + 5200 * near.loud, t, 0.2); const b = this.#bearing(near.x, near.z, camera); brook.pan.setTargetAtTime(b.pan * min(1, near.d / 5), t, 0.15); }
    const fast = clamp(Math.abs(him.v) / 7.2, 0, 1), set = (i, gain, f) => { const b = this.beds[i]; b.g.setTargetAtTime(gain, t, 0.07); b.f.setTargetAtTime(f, t, 0.07); };
    const gust = (pan, f) => max(0.12, 0.55 + 0.3 * sin(t * 0.42 + pan * 3) + 0.2 * sin(t * 1.13 + f));                // the film's breeze
    [[-0.8, 320, 0.085], [0.8, 390, 0.085], [0.1, 2600, 0.013]].forEach(([pan, f, gain], i) => { const k = gust(pan, f); set(i, gain * 1.3 * k, f * (0.8 + 0.4 * k)); });
    this.wood += (woods(him.x, him.z) - this.wood) * 0.06; const g = gust(0.4, 5); set(3, this.wood * 0.030 * g * g * 1.6, 3300 + 1200 * g);
    for (const i of [6, 7]) this.beds[i].g.setTargetAtTime(0.011 * ramp(0.4, 0.9, this.night), t, 0.5);
    const rush = fast * fast; set(4, 0.075 * rush * (0.8 + 0.2 * sin(t * 5.1)), 420 + 420 * fast);
    set(5, 0.020 * fast * (him.air ? 0.15 : 1) + 0.050 * him.deep * min(1, fast * 1.5) * (him.air ? 0.6 : 1) + 0.012 * him.deep * g * g, 2600 + 1500 * fast);        // long stems hiss as he goes through, even in mid-jump, and a little in the wind
  }
}

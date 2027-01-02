// The soundtrack: a breeze, dawn birds, and every sound he makes. Nothing is recorded; it is synthesised from the performance,
// so each step, sniff and swish lands on its frame. Written once in a worker (synth.js), then played from anywhere.
export const RATE = 44100;

// Has the worker write what `message` describes. Resolves to stereo pairs: `dry`, and what should go to the `echo`.
export function synthesise(message) {
  const worker = new Worker(new URL('./synth.js', import.meta.url), { type: 'module' });
  return new Promise((done, fail) => { worker.onmessage = (e) => done(e.data); worker.onerror = (e) => fail(new Error(e.message)); worker.postMessage(message); }).finally(() => worker.terminate());
}
// Open air: a soft, dark echo off the trees, then a gentle limiter. Connect sounds to `out` and `echo`; `end` is the last node.
export function openAir(ctx, to) {
  const R = ctx.sampleRate, out = ctx.createGain(), limit = ctx.createDynamicsCompressor(), level = ctx.createGain(), air = ctx.createConvolver(), wet = ctx.createGain(), tail = ctx.createBuffer(2, R * 1.8, R); let seed = 5; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let c = 0; c < 2; c++) { const d = tail.getChannelData(c); let low = 0; for (let i = 0; i < d.length; i++) { const t = i / R; low += (rand() * 2 - 1 - low) * (0.35 * Math.exp(-t * 2.2) + 0.03); d[i] = t < 0.03 ? 0 : low * Math.exp(-t * 3.6); } }
  air.buffer = tail; wet.gain.value = 0.55; limit.threshold.value = -9; limit.ratio.value = 6; limit.attack.value = 0.004; limit.release.value = 0.2; level.gain.value = 1.44;                 // the film: to -23 LUFS, peaks under -1 dB
  air.connect(wet).connect(out); out.connect(limit).connect(level).connect(to);
  return { out, echo: air, end: level };
}

// hear(t) tells how near the camera is to him (`near`, 1 is close) and where he is across the frame (`pan`, -1 to 1).
export async function renderSound({ perf, duration }, hear) {
  const step = 8, frames = Math.ceil(duration * 60) + 1, track = new Float32Array(frames * step);
  for (let i = 0; i < frames; i++) {
    const t = Math.min(i / 60, duration - 0.02), h = hear(t), m = perf.air(t), n = perf.air(t - 1 / 60), q = perf.tail(t)[1];
    track.set([h.near, h.pan, m.breath, (m.breath - n.breath) * 60, m.pant, m.speed, Math.hypot(q.vx - m.vx, q.vz - m.vz), q.y], i * step);
  }
  const { dry, echo } = await synthesise({ duration, events: perf.events.map((e) => ({ gain: 0.7, ...e })), track, step });
  const ctx = new OfflineAudioContext(2, dry[0].length, RATE), play = (pair) => { const b = ctx.createBuffer(2, pair[0].length, RATE), s = ctx.createBufferSource(); pair.forEach((d, c) => b.copyToChannel(d, c)); s.buffer = b; s.start(0); return s; };
  const air = openAir(ctx, ctx.destination), g = air.out.gain; g.setValueAtTime(0, 0); g.linearRampToValueAtTime(1.7, 1.8); g.setValueAtTime(1.7, duration - 1.8); g.linearRampToValueAtTime(0, duration - 0.05);
  play(dry).connect(air.out); play(echo).connect(air.echo);
  return ctx.startRendering();
}

// Plays the rendered track in step with the film's own clock.
export class Player {
  constructor() { this.muted = false; this.level = 1; }
  // Must be called from a click or key press, or the browser keeps it silent.
  wake() { this.ctx ??= new AudioContext(); if (!this.gain) { this.gain = this.ctx.createGain(); this.gain.gain.value = this.muted ? 0 : this.level ** 2; this.gain.connect(this.ctx.destination); } return this.ctx.resume(); }
  mute(on) { this.muted = on; this.loud(this.level); }
  // How loud everything is, 0 to 1. The ear hears halves as steps, so the dial is squared.
  loud(level) { this.level = level; if (this.gain) this.gain.gain.setTargetAtTime(this.muted ? 0 : level * level, this.ctx.currentTime, 0.03); }
  stop() { if (!this.src) return; const { src, fade } = this; fade.gain.setTargetAtTime(0, this.ctx.currentTime, 0.012); src.stop(this.ctx.currentTime + 0.08); this.src = null; }
  // Call every frame while playing; it restarts itself if the picture has jumped or drifted.
  follow(t) {
    if (!this.buffer || this.ctx?.state !== 'running') return;
    if (this.src && Math.abs(this.ctx.currentTime - this.from - t) < 0.07) return;
    this.stop(); if (t >= this.buffer.duration) return;
    this.src = this.ctx.createBufferSource(); this.src.buffer = this.buffer; this.fade = this.ctx.createGain(); this.fade.gain.value = 0; this.fade.gain.setTargetAtTime(1, this.ctx.currentTime, 0.012);
    this.src.connect(this.fade).connect(this.gain); this.src.start(0, t); this.from = this.ctx.currentTime - t;
  }
}

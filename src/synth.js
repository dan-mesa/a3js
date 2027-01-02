// Worker: writes sound sample by sample from noise and sine waves. See sound.js for what goes in.
// With `takes` it leaves out everything continuous (wind, birds, breathing) and writes only the events: the game's short takes (meadow.js).
const RATE = 44100, { min, max, sin, cos, tan, PI, exp, abs, hypot, floor, sqrt } = Math, TAU = PI * 2;
const clamp = (x, a, b) => min(b, max(a, x));

onmessage = ({ data: { duration, events, track, step, takes = false } }) => {
  const N = Math.ceil(duration * RATE), dry = [new Float32Array(N), new Float32Array(N)], echo = [new Float32Array(N), new Float32Array(N)];
  let seed = 11; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const NOISE = new Float32Array(1 << 17); for (let i = 0; i < NOISE.length; i++) NOISE[i] = rand() * 2 - 1;
  // The recorded motion, `step` numbers per frame at 60 fps: near, pan, breath, breath speed, pant, speed, tail speed, tail height.
  const frames = track.length / step, at = (t, k) => { const f = clamp(t * 60, 0, frames - 1.001), i = floor(f); return track[i * step + k] + (track[(i + 1) * step + k] - track[i * step + k]) * (f - i); };

  // A place in the stereo field: how loud straight to the ear, and how much goes to the echo.
  const place = (pan, direct, far) => { const a = (clamp(pan, -1, 1) + 1) * PI / 4; return [cos(a) * direct * 1.3, sin(a) * direct * 1.3, cos(a) * far, sin(a) * far]; };
  const his = (t, far = 0.05) => place(at(t, 1) * 0.6, clamp(at(t, 0), 0.22, 1.25), far);
  const put = (to, i, v) => { dry[0][i] += v * to[0]; dry[1][i] += v * to[1]; if (to[2]) { echo[0][i] += v * to[2]; echo[1][i] += v * to[3]; } };
  const shape = (u, a, d) => (u < a ? u / a : exp(-(u - a) * 3.2 / d));
  // A burst of noise in one band, which may slide from f to f2.
  const hiss = (to, t, { a = 0.004, d = 0.08, gain = 1, f = 2000, f2 = f, q = 0.8 }) => {
    const i0 = floor(t * RATE), n = floor((a + d * 1.8) * RATE); if (i0 < 0 || i0 + n >= N) return; let lo = 0, bp = 0, g = 0, r = floor(rand() * 1e5); const k = 1 / q;
    for (let i = 0; i < n; i++) { if (!(i & 31)) g = tan(PI * f * (f2 / f) ** min(1, i / RATE / (a + d)) / RATE); const x = NOISE[(r + i) & 131071], h = (x - lo - (k + g) * bp) / (1 + g * (g + k)), b = bp + g * h; bp = b + g * h; const l = lo + g * b; lo = l + g * b; put(to, i0 + i, b * k * gain * shape(i / RATE, a, d)); }
  };
  const tone = (to, t, { f = 100, f2 = f, a = 0.003, d = 0.1, gain = 1, soft = 0 }) => {
    const i0 = floor(t * RATE), n = floor((a + d * 2) * RATE); if (i0 < 0 || i0 + n >= N) return; let p = 0;
    for (let i = 0; i < n; i++) { const u = i / RATE; p += TAU * f * (f2 / f) ** min(1, u / (a + d)) / RATE; put(to, i0 + i, (sin(p) + soft * sin(p * 2)) * gain * shape(u, a, d) * min(1, (n - i) / 200)); }
  };
  // Noise that runs the whole film, its loudness and pitch steered by a function of time.
  const bed = (to, q, steer) => { let lo = 0, bp = 0, g = 0, v = 0, dv = 0, r = floor(rand() * 1e5); const k = 1 / q, out = [0, 0];
    for (let i = 0; i < N; i++) { if (!(i & 255)) { steer(i / RATE, out); dv = (out[0] - v) / 256; g = tan(PI * out[1] / RATE); } v += dv; const x = NOISE[(r + i + (i >> 17) * 7919) & 131071], h = (x - lo - (k + g) * bp) / (1 + g * (g + k)), b = bp + g * h; bp = b + g * h; const l = lo + g * b; lo = l + g * b; const s = b * k * v; dry[0][i] += s * to[0]; dry[1][i] += s * to[1]; } };

  // ---- the field ----------------------------------------------------------------
  if (!takes) for (const [pan, f, gain] of [[-0.8, 320, 0.085], [0.8, 390, 0.085], [0.1, 2600, 0.013]]) bed(place(pan, 1, 0), 0.45, (t, o) => { const k = max(0.12, 0.55 + 0.3 * sin(t * 0.42 + pan * 3) + 0.2 * sin(t * 1.13 + f)); o[0] = gain * k; o[1] = f * (0.8 + 0.4 * k); });
  // Birds: a few voices, each with its own phrase, spaced out and far off.
  const birds = [
    { pan: -0.75, gain: 0.026, every: [3.2, 6], sing: (to, t) => { const n = 3 + floor(rand() * 3), f = 3300 + rand() * 500; for (let i = 0; i < n; i++) tone(to, t + i * 0.17, { f: f * (i % 2 ? 1.14 : 1), f2: f * (i % 2 ? 1.02 : 1.2), a: 0.02, d: 0.085 }); } },             // a tit's two notes
    { pan: 0.65, gain: 0.022, every: [4.5, 8], sing: (to, t) => { let u = t; for (let i = 0, n = 5 + floor(rand() * 5); i < n; i++) { const f = 2300 + rand() * 2100, d = 0.05 + rand() * 0.12; tone(to, u, { f, f2: f * (0.75 + rand() * 0.6), a: 0.015, d }); u += d + 0.03 + rand() * 0.05; } } },            // a warbler, quick and thin
    { pan: 0.25, gain: 0.026, every: [7, 12], sing: (to, t) => { for (let i = 0; i < 3; i++) { const f = 1650 + rand() * 500; tone(to, t + i * 0.42, { f, f2: f * (1 + (rand() - 0.35) * 0.4), a: 0.05, d: 0.26, soft: 0.12 }); } } },   // a blackbird, slow and round
    { pan: -0.35, gain: 0.022, every: [15, 22], sing: (to, t) => { for (const [k, d] of [[0, 0.18], [0.24, 0.34], [0.72, 0.16], [0.95, 0.16]]) tone(to, t + k, { f: 505, f2: 465, a: 0.05, d: d * 1.1 }); } },                               // a wood pigeon
  ];
  if (!takes) birds.forEach((b, i) => { const to = place(b.pan, b.gain, b.gain * 1.8); for (let t = 0.4 + i * 1.1 + rand(); t < duration - 2; t += b.every[0] + rand() * (b.every[1] - b.every[0])) b.sing(to, t); });

  // ---- him -----------------------------------------------------------------------------
  const grassy = (to, t, dur, gain) => { for (let u = 0; u < dur; u += 0.018 + rand() * 0.05) hiss(to, t + u, { a: 0.006, d: 0.03 + rand() * 0.07, f: 2200 + rand() * 4200, q: 1.1, gain: gain * (0.25 + rand() * 0.75) * sin(PI * clamp(u / dur, 0.08, 0.92)) }); };
  const squeaker = (to, t, hold, gain) => {
    const len = hold + 0.05, i0 = floor(t * RATE), n = floor(len * RATE); if (i0 < 0 || i0 + n >= N) return; let p = 0;
    for (let i = 0; i < n; i++) {
      const u = i / RATE, f = (1180 + 900 * (1 - exp(-u * 60)) + 55 * sin(TAU * 31 * u)) * (u > hold ? 1 - 0.45 * (u - hold) / 0.05 : 1); p += TAU * f / RATE;
      const reed = sin(p) + 0.55 * sin(2 * p + 0.4) + 0.38 * sin(3 * p) + 0.16 * sin(4 * p) + 0.10 * sin(5 * p); put(to, i0 + i, (reed + NOISE[(i0 + i) & 131071] * 0.22) * gain * min(1, u / 0.006) * min(1, (len - u) / 0.05));
    }
    hiss(to, t + len + 0.02, { a: 0.03, d: 0.09, f: 2300, f2: 3200, q: 2.2, gain: gain * 0.9 });
  };
  const MAKE = {
    // His toy's squeaker: a reed that jumps up to its note, wavers while it is held, and wheezes as it fills again.
    squeak: (e) => squeaker(his(e.t, 0.12), e.t, e.dur, 0.085 * e.gain),
    faint: (e) => { const to = place(-0.35, 0.30, 0.9); squeaker(to, e.t, 0.13, 0.060 * e.gain); squeaker(to, e.t + 0.30, 0.08, 0.040 * e.gain); },                              // the same, far across the field
    flick: (e) => { const to = his(e.t); for (const k of [0, 0.045, 0.09, 0.15]) hiss(to, e.t + k, { d: 0.026, f: 1500, f2: 800, q: 0.7, gain: 0.26 - k }); },
    step: (e) => { const to = his(e.t); tone(to, e.t - 0.005, { f: 120, f2: 62, d: 0.06, gain: 0.24 * e.gain }); hiss(to, e.t - 0.012, { a: 0.01, d: 0.07, f: 620, q: 0.6, gain: 0.30 * e.gain }); grassy(to, e.t - 0.03, 0.12, 0.17 * e.gain); },
    rustle: (e) => grassy(his(e.t), e.t, e.dur ?? 0.6, 0.17 * e.gain),
    settle: (e) => { const to = his(e.t); tone(to, e.t, { f: 105, f2: 52, d: 0.14, gain: 0.32 * e.gain }); hiss(to, e.t, { a: 0.02, d: 0.2, f: 460, q: 0.5, gain: 0.26 * e.gain }); grassy(to, e.t - 0.08, 0.45, 0.19 * e.gain); },
    grab: (e) => { const to = his(e.t); tone(to, e.t, { f: 190, f2: 110, d: 0.045, gain: 0.12 }); hiss(to, e.t, { f: 1000, f2: 520, d: 0.09, gain: 0.28 }); hiss(to, e.t + 0.09, { a: 0.02, d: 0.09, f: 900, gain: 0.12 }); },
    flop: (e) => { const to = his(e.t, 0.08); tone(to, e.t, { f: 130, f2: 62, d: 0.07, gain: 0.26 * e.gain }); hiss(to, e.t, { a: 0.008, d: 0.10, f: 520, q: 0.5, gain: 0.30 * e.gain }); grassy(to, e.t, 0.22, 0.16 * e.gain); },
    // In, in, in ... and one long breath out.
    sniff: (e) => { const to = his(e.t); for (let k = 0; k < e.dur - 0.08; k += 1 / 5.6) { hiss(to, e.t + k, { a: 0.03, d: 0.045, f: 1500, f2: 2700, q: 1.3, gain: 0.42 }); hiss(to, e.t + k + 0.09, { a: 0.02, d: 0.05, f: 800, f2: 500, q: 0.9, gain: 0.14 }); } hiss(to, e.t + e.dur + 0.08, { a: 0.03, d: 0.22, f: 700, f2: 420, q: 0.6, gain: 0.32 }); },
    // Breath drawn in, a small creak of a whine, breath let go.
    yawn: (e) => { const to = his(e.t, 0.08), d = e.dur, t = e.t + d * 0.42; hiss(to, e.t, { a: d * 0.5, d: d * 0.25, f: 700, f2: 1500, q: 0.9, gain: 0.16 }); hiss(to, e.t + d * 0.72, { a: 0.08, d: 0.5, f: 1100, f2: 380, q: 0.7, gain: 0.3 });
      const i0 = floor(t * RATE), n = floor(0.68 * RATE); let p = 0; for (let i = 0; i < n; i++) { const u = i / RATE, f = u < 0.28 ? 610 * (1080 / 610) ** (u / 0.28) : 1080 * (520 / 1080) ** ((u - 0.28) / 0.4); p += TAU * (f + 14 * sin(TAU * 17 * u)) / RATE; put(to, i0 + i, (sin(p) + 0.45 * sin(2 * p) + 0.18 * sin(3 * p)) * 0.045 * min(1, u / 0.15) * min(1, (0.68 - u) / 0.25)); } },
  };
  // For the game only.
  const breathe = (to, t, len, f, q, gain) => { const i0 = floor(t * RATE), n = floor(len * RATE), g = tan(PI * f / RATE), k = 1 / q, r = floor(rand() * 1e5); let lo = 0, bp = 0;
    for (let i = 0; i < n; i++) { const x = NOISE[(r + i) & 131071], h = (x - lo - (k + g) * bp) / (1 + g * (g + k)), b = bp + g * h; bp = b + g * h; const l = lo + g * b; lo = l + g * b; put(to, i0 + i, b * k * gain * sin(PI * i / n) ** 2.2); } };
  // A throat: a buzz at a pitch that moves, through the few bands a mouth lets out (`tract`: frequency, sharpness, loudness), which shift as it opens.
  const voice = (to, t, { long, gain, pitch, loud, open = () => 1, noise = 0.1, rough = 0, tract }) => {
    const i0 = floor(t * RATE), n = floor(long * RATE), r = floor(rand() * 1e5), bands = tract.map(([f, q, g]) => ({ f, k: 1 / q, g, lo: 0, bp: 0, w: 0 })); let p = 0, jit = 0, was = 0;
    for (let i = 0; i < n; i++) {
      const u = i / RATE; if (!(i & 31)) { const o = open(u); for (const b of bands) b.w = tan(PI * min(b.f * o, 15000) / RATE); }
      jit += (NOISE[(r + (i >> 3)) & 131071] - jit) * 0.02; p += pitch(u) * (1 + jit * rough) / RATE; const c = p - floor(p), buzz = (exp(-c * 5) - 0.2) * 1.2 * (1 - rough * 0.45 * (floor(p) & 1)), x = buzz + NOISE[(r + i) & 131071] * noise * (0.4 + 0.6 * exp(-c * 3)); let y = 0;
      for (const b of bands) { const h = (x - b.lo - (b.k + b.w) * b.bp) / (1 + b.w * (b.w + b.k)), a = b.bp + b.w * h; b.bp = a + b.w * h; const l = b.lo + b.w * a; b.lo = l + b.w * a; y += a * b.k * b.g; }
      was += (y - was) * 0.75; put(to, i0 + i, was * gain * loud(u) * min(1, (n - i) / 300));
    } };
  const bleat = (e, f, long, shake, small) => voice([1, 1, 0, 0], e.t, { long: long + 0.12, gain: 0.42 * e.gain, noise: 0.10, rough: 0.12, tract: [[610 * small, 5, 1], [1450 * small, 6, 0.8], [2500 * small, 6, 0.42], [280 * small, 2.5, 0.35]],
    pitch: (u) => f * (0.90 + 0.16 * sin(PI * clamp(u / long, 0, 1)) + 0.035 * sin(TAU * shake * u)), open: (u) => 0.70 + 0.34 * min(1, u / 0.11) - 0.12 * clamp((u - long * 0.75) / 0.2, 0, 1), loud: (u) => min(1, u / 0.045) * (0.62 + 0.38 * sin(TAU * shake * u - 1)) * (u < long * 0.7 ? 1 : exp(-(u - long * 0.7) * 11)) });
  Object.assign(MAKE, {
    // A running foot: quicker and rougher than a step, with more grass thrown about, and little of the thud: four of these come every third of a second.
    pound: (e) => { const to = his(e.t); tone(to, e.t - 0.004, { f: 128, f2: 66, d: 0.045, gain: 0.17 * e.gain }); hiss(to, e.t - 0.008, { a: 0.007, d: 0.06, f: 640, f2: 460, q: 0.6, gain: 0.30 * e.gain }); grassy(to, e.t - 0.01, 0.11, 0.18 * e.gain); },
    // Tall stems dragged along his sides and let go.
    brush: (e) => { const to = his(e.t); hiss(to, e.t, { a: 0.05, d: 0.13, f: 1700, f2: 3400, q: 0.5, gain: 0.16 * e.gain }); grassy(to, e.t, 0.30, 0.26 * e.gain); },
    leap: (e) => { const to = his(e.t); hiss(to, e.t, { a: 0.03, d: 0.10, f: 480, f2: 760, q: 0.6, gain: 0.30 * e.gain }); grassy(to, e.t, 0.22, 0.22 * e.gain); },
    land: (e) => { const to = his(e.t); for (const [at, g] of [[0, 1], [0.055 + rand() * 0.02, 0.7]]) { tone(to, e.t + at, { f: 108, f2: 46, d: 0.12, gain: 0.36 * g * e.gain }); hiss(to, e.t + at, { a: 0.006, d: 0.13, f: 480, q: 0.5, gain: 0.34 * g * e.gain }); } grassy(to, e.t, 0.34, 0.22 * e.gain); },
    // One pant out, and one in: the same breath as the film's, cut into halves.
    out: (e) => breathe([1, 1, 0, 0], e.t, 0.161, 1200 * (0.93 + rand() * 0.14), 0.8, 0.085 * e.gain),
    in: (e) => breathe([1, 1, 0, 0], e.t, 0.161, 1900 * (0.93 + rand() * 0.14), 0.8, 0.047 * e.gain),
    bird: (e) => birds[e.kind].sing([1, 1, 0, 0], e.t),
    // Herding. A bark is over in a fifth of a second: the pitch leaps up and falls away as his mouth opens and shuts, rough at the edges, and it ends in a puff.
    bark: (e) => { const top = 520 + rand() * 90, long = 0.15 + rand() * 0.035, to = [1, 1, 0, 0]; voice(to, e.t, { long: long + 0.05, gain: 0.95 * e.gain, noise: 0.35, rough: 0.35, tract: [[760, 3.2, 1], [1500, 4, 0.75], [2700, 4, 0.34], [390, 2, 0.45]],
      pitch: (u) => (u < 0.03 ? 300 + (top - 300) * u / 0.03 : top * (0.52 + 0.48 * exp(-(u - 0.03) * 9))), open: (u) => 0.72 + 0.40 * sin(PI * clamp(u / long, 0, 1)), loud: (u) => min(1, u / 0.008) * (u < long * 0.45 ? 1 : exp(-(u - long * 0.45) * 26)) });
      hiss(to, e.t, { a: 0.004, d: 0.035, f: 900, f2: 1700, q: 0.7, gain: 0.16 * e.gain }); hiss(to, e.t + long * 0.8, { a: 0.02, d: 0.05, f: 1100, f2: 600, q: 0.6, gain: 0.07 * e.gain }); },
    // Baa: a nasal voice that shakes. A lamb's is higher and shorter, and shakes faster.
    baa: (e) => bleat(e, 172 + rand() * 40, 0.62 + rand() * 0.24, 7.2 + rand() * 1.6, 1), maa: (e) => bleat(e, 385 + rand() * 80, 0.36 + rand() * 0.14, 9.5 + rand() * 2, 1.42),
    // A small bell for each one home: meadow.js plays it higher every time.
    chime: (e) => { const to = [1, 1, 0, 0]; for (const [k, g, d] of [[1, 1, 0.95], [2, 0.42, 0.62], [3.01, 0.22, 0.36], [4.17, 0.12, 0.22], [5.43, 0.07, 0.14]]) tone(to, e.t, { f: 523.25 * k, a: 0.003, d, gain: 0.115 * g * e.gain }); hiss(to, e.t, { a: 0.001, d: 0.012, f: 4200, gain: 0.05 }); },
    // One quick sniff: drawn in sharply, with a little let go.
    sniff: takes ? (e) => { const to = [1, 1, 0, 0]; hiss(to, e.t, { a: 0.025, d: 0.045, f: 1400 + rand() * 250, f2: 2700, q: 1.3, gain: 0.34 * e.gain }); hiss(to, e.t + 0.085, { a: 0.02, d: 0.045, f: 800, f2: 500, q: 0.9, gain: 0.11 * e.gain }); } : MAKE.sniff,
    // Cloth cracking in the wind: a few quick, uneven slaps.
    flap: (e) => { const to = [1, 1, 0, 0]; let t = e.t; for (let i = 0; i < 4; i++) { const g = (0.55 + rand() * 0.45) * (1 - i * 0.16); hiss(to, t, { a: 0.003, d: 0.030 + rand() * 0.02, f: 900 + rand() * 500, f2: 420, q: 0.7, gain: 0.34 * g * e.gain }); hiss(to, t + 0.004, { a: 0.002, d: 0.014, f: 3600, gain: 0.07 * g * e.gain }); t += 0.055 + rand() * 0.045; } },
    // Water. A paw put down in it: a slap, and drops falling back. The whole of him going in: a deep plunge, a wash, and a longer patter after.
    plash: (e) => { const to = [1, 1, 0, 0]; hiss(to, e.t, { a: 0.004, d: 0.055, f: 900 + rand() * 500, f2: 2100, q: 0.8, gain: 0.34 * e.gain }); for (let i = 0; i < 4; i++) { const f = 620 + rand() * 900; tone(to, e.t + 0.03 + rand() * 0.15, { f, f2: f * (1.35 + rand() * 0.5), a: 0.002, d: 0.022 + rand() * 0.03, gain: 0.050 * e.gain }); } hiss(to, e.t + 0.05, { a: 0.03, d: 0.12, f: 3200, f2: 2200, q: 0.7, gain: 0.10 * e.gain }); },
    splash: (e) => { const to = [1, 1, 0, 0]; tone(to, e.t, { f: 150, f2: 62, a: 0.004, d: 0.16, gain: 0.40 * e.gain }); hiss(to, e.t, { a: 0.008, d: 0.20, f: 700, f2: 1500, q: 0.5, gain: 0.52 * e.gain }); hiss(to, e.t + 0.07, { a: 0.07, d: 0.42, f: 2300, f2: 3600, q: 0.5, gain: 0.26 * e.gain }); for (let i = 0; i < 16; i++) { const f = 480 + rand() * 1500, u = 0.10 + rand() * 0.75; tone(to, e.t + u, { f, f2: f * (1.3 + rand() * 0.6), a: 0.002, d: 0.018 + rand() * 0.045, gain: 0.055 * (1 - u) * e.gain }); } },
    // Shaking himself dry: his coat slapping round and back, nine times a second, with the drops flung off it.
    shake: (e) => { const to = [1, 1, 0, 0]; for (let i = 0; i < 11; i++) { const u = i / 9.4, k = min(1, 0.3 + u * 3) * (u > 0.85 ? exp(-(u - 0.85) * 6) : 1); hiss(to, e.t + u + rand() * 0.008, { a: 0.018, d: 0.040, f: 820 + 260 * (i & 1), f2: 1500, q: 0.7, gain: 0.34 * k * e.gain }); hiss(to, e.t + u + 0.02, { a: 0.02, d: 0.035, f: 3900, q: 0.8, gain: 0.10 * k * e.gain }); } tone(to, e.t + 0.25, { f: 2500, f2: 2300, a: 0.01, d: 0.05, gain: 0.02 }); },
    // Claws on stone: a tap for a step, and a quick scrabble for a scramble up.
    tap: (e) => { const to = [1, 1, 0, 0]; for (let i = 0; i < 2; i++) hiss(to, e.t + i * (0.006 + rand() * 0.006), { a: 0.001, d: 0.012, f: 2600 + rand() * 1700, q: 1.6, gain: 0.22 * e.gain }); tone(to, e.t, { f: 205 + rand() * 40, f2: 130, a: 0.002, d: 0.032, gain: 0.19 * e.gain }); },
    scrabble: (e) => { const to = [1, 1, 0, 0]; for (let i = 0; i < 9; i++) { const u = i * 0.031 + rand() * 0.014; hiss(to, e.t + u, { a: 0.001, d: 0.014 + rand() * 0.012, f: 2100 + rand() * 2300, q: 1.4, gain: 0.24 * (1 - i * 0.07) * e.gain }); } hiss(to, e.t + 0.02, { a: 0.05, d: 0.16, f: 650, f2: 980, q: 0.6, gain: 0.20 * e.gain }); tone(to, e.t + 0.26, { f: 150, f2: 92, d: 0.05, gain: 0.18 * e.gain }); },
    // Hay, squashed and springing back.
    bounce: (e) => { const to = [1, 1, 0, 0]; tone(to, e.t, { f: 92, f2: 168, a: 0.012, d: 0.13, gain: 0.44 * e.gain, soft: 0.25 }); hiss(to, e.t, { a: 0.006, d: 0.12, f: 1700, f2: 1100, q: 0.5, gain: 0.34 * e.gain }); for (let i = 0; i < 9; i++) hiss(to, e.t + 0.04 + i * 0.022 + rand() * 0.02, { a: 0.002, d: 0.02, f: 3000 + rand() * 3000, q: 1.2, gain: 0.13 * (1 - i * 0.09) * e.gain }); },
    // Wings: a butterfly close to his ear, and a little rising run of glass for a friend made or a place found.
    flit: (e) => { const to = [1, 1, 0, 0]; for (let i = 0; i < 7; i++) hiss(to, e.t + i * 0.052 + rand() * 0.01, { a: 0.008, d: 0.016, f: 1500 + 500 * (i & 1), q: 1.0, gain: 0.07 * e.gain * (1 - i * 0.1) }); },
    // A disc thrown: the arm clacks against its stop, and the disc hums away, fluttering as it spins.
    fling: (e) => { const to = [1, 1, 0, 0]; tone(to, e.t, { f: 330, f2: 250, a: 0.001, d: 0.06, gain: 0.26 * e.gain, soft: 0.5 }); hiss(to, e.t, { a: 0.001, d: 0.02, f: 2100, gain: 0.26 }); hiss(to, e.t + 0.01, { a: 0.03, d: 0.16, f: 700, f2: 1900, q: 0.8, gain: 0.30 }); for (let i = 0; i < 9; i++) hiss(to, e.t + 0.08 + i * 0.062, { a: 0.018, d: 0.030, f: 1500 - i * 60, q: 2.2, gain: 0.15 * (1 - i / 10) }); },
    // A goose: a reed that jumps up and cracks as it falls back, hard and nasal.
    honk: (e) => { const f = 330 + rand() * 70, long = 0.16 + rand() * 0.12, jump = 1.32 + rand() * 0.2; voice([1, 1, 0, 0], e.t, { long: long + 0.1, gain: 0.55 * e.gain, noise: 0.16, rough: 0.22, tract: [[930, 5, 1], [1850, 6, 0.85], [2900, 6, 0.40], [480, 3, 0.35]],
      pitch: (u) => (u < 0.05 ? f : u < long * 0.72 ? f * jump : f * 0.86) * (1 + 0.012 * sin(TAU * 26 * u)), open: (u) => 0.80 + 0.28 * sin(PI * clamp(u / long, 0, 1)), loud: (u) => min(1, u / 0.012) * (u < long * 0.8 ? 1 : exp(-(u - long * 0.8) * 24)) }); },
    hiss: (e) => { const to = [1, 1, 0, 0]; hiss(to, e.t, { a: 0.09, d: 0.26, f: 3100, f2: 4300, q: 0.8, gain: 0.30 * e.gain }); hiss(to, e.t + 0.02, { a: 0.06, d: 0.22, f: 1500, q: 0.9, gain: 0.09 * e.gain }); },
    // A mouthful: teeth, and something wet.
    munch: (e) => { const to = [1, 1, 0, 0]; tone(to, e.t, { f: 210 + rand() * 50, f2: 120, a: 0.002, d: 0.035, gain: 0.16 * e.gain }); for (let i = 0; i < 4; i++) hiss(to, e.t + i * 0.024 + rand() * 0.01, { a: 0.003, d: 0.022, f: 1100 + rand() * 1300, f2: 700, q: 1.1, gain: 0.26 * (1 - i * 0.18) * e.gain }); hiss(to, e.t + 0.1, { a: 0.02, d: 0.05, f: 620, f2: 1100, q: 1.6, gain: 0.14 * e.gain }); },
    // Teeth closing on the rim.
    snap: (e) => { const to = [1, 1, 0, 0]; tone(to, e.t, { f: 430 + rand() * 60, f2: 300, a: 0.001, d: 0.045, gain: 0.26 * e.gain, soft: 0.35 }); hiss(to, e.t, { a: 0.001, d: 0.016, f: 3000, gain: 0.28 }); hiss(to, e.t + 0.03, { a: 0.004, d: 0.03, f: 1300, gain: 0.14 }); },
    // A wooden bar knocked out of its cups: two hollow clacks and a thud in the grass.
    knock: (e) => { const to = [1, 1, 0, 0]; for (const [at, f, g] of [[0, 620 + rand() * 90, 1], [0.045 + rand() * 0.02, 840 + rand() * 120, 0.7]]) { tone(to, e.t + at, { f, f2: f * 0.94, a: 0.001, d: 0.05, gain: 0.26 * g * e.gain, soft: 0.5 }); hiss(to, e.t + at, { a: 0.001, d: 0.018, f: 2400, gain: 0.30 * g }); } tone(to, e.t + 0.34, { f: 150, f2: 80, d: 0.06, gain: 0.20 }); hiss(to, e.t + 0.34, { a: 0.004, d: 0.07, f: 700, q: 0.6, gain: 0.20 }); },
    // The shepherd, two fingers in the mouth: "come by".
    whistle: (e) => { const to = [1, 1, 0, 0]; for (const [at, f, f2, d] of [[0, 1750, 2650, 0.16], [0.25, 2650, 1900, 0.20], [0.52, 1900, 2850, 0.24]]) { tone(to, e.t + at, { f, f2, a: 0.03, d, gain: 0.085, soft: 0.08 }); hiss(to, e.t + at, { a: 0.03, d: d * 0.8, f: f * 1.02, f2, q: 6, gain: 0.05 }); } },
  });
  for (const e of events) MAKE[e.type]?.(e);
  if (takes) return postMessage({ dry, echo }, [...dry, ...echo].map((x) => x.buffer));
  const near = (t) => clamp(at(t, 0), 0, 1.2), mid = place(0, 1, 0);
  // Slow breathing: a hush in, a longer sigh out. Panting: quick and light. Tail: swishing through the grass.
  bed(mid, 0.8, (t, o) => { const v = at(t, 3), still = clamp(1 - at(t, 5) * 2, 0, 1) * (1 - at(t, 4)); o[0] = clamp(v * v * 0.055, 0, 0.075) * near(t) ** 2 * still * (v < 0 ? 1 : 0.55); o[1] = v < 0 ? 470 : 900; });
  bed(mid, 0.8, (t, o) => { const p = sin((t + 1.5) * 3.1 * TAU + PI / 2); o[0] = at(t, 4) * near(t) * 0.085 * abs(p) ** 2.2 * (p > 0 ? 1 : 0.55); o[1] = p > 0 ? 1200 : 1900; });
  bed(mid, 0.6, (t, o) => { o[0] = clamp((at(t, 6) - 0.9) * 0.022, 0, 0.05) * (at(t, 7) < 0.2 ? 1.5 : 0.7) * near(t); o[1] = 2100; });
  postMessage({ dry, echo }, [...dry, ...echo].map((x) => x.buffer));
};

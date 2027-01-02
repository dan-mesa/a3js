// The hours of the day in the meadow: where the sun is, and what it does to everything. It rises through the morning, sinks to a golden evening and goes down; then the moon is up for a while, and it gets light again over the mist.
// Each of STOPS is one sky, and the light passes smoothly from each to the next (stage.js shines it). Nothing here draws.
import { DAY, MORNING } from './light.js';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);

// at: minutes from the start. sun: [which way, how high], in degrees: no more than about 12 from one stop to the next, or the glow round it is seen to jump. The moon takes over where there is no light left to cast a shadow, so nobody sees the change: `then` is where the light comes from after that stop.
const NOON = { col: [2.58, 2.36, 1.98], sky: [0.37, 0.47, 0.63], ground: [0.21, 0.24, 0.11], exposure: 1.14 };
const GOLD = { ...MORNING, col: [2.70, 1.66, 0.80], sky: [0.38, 0.40, 0.52], ground: [0.25, 0.20, 0.10], warm: 0.85, mist: [0.003, 1.7], haze: [0.56, 0.57, 0.64], hazeSun: [1.25, 0.74, 0.36], exposure: 1.30 };
const RED = { ...GOLD, col: [1.75, 0.72, 0.28], sky: [0.34, 0.33, 0.47], ground: [0.20, 0.15, 0.10], warm: 1, night: 0.12, mist: [0.006, 1.7], mistCol: [0.50, 0.40, 0.42], haze: [0.44, 0.40, 0.50], hazeSun: [1.05, 0.50, 0.24], disc: [1.0, 0.42, 0.16], dim: 0.8, exposure: 1.38 };
const DUSK = { ...RED, col: [0, 0, 0], sky: [0.29, 0.31, 0.48], ground: [0.14, 0.14, 0.13], night: 0.55, mist: [0.008, 1.7], mistCol: [0.24, 0.24, 0.34], haze: [0.22, 0.24, 0.36], hazeSun: [0.22, 0.24, 0.36], disc: [0, 0, 0], dim: 0.5, flies: 0.8, exposure: 1.62 };
const MOON = { ...DUSK, col: [0.50, 0.63, 0.90], sky: [0.125, 0.175, 0.30], ground: [0.060, 0.070, 0.088], warm: 0, night: 1, mist: [0.006, 1.7], mistCol: [0.10, 0.14, 0.23], haze: [0.085, 0.125, 0.215], hazeSun: [0.17, 0.23, 0.36], disc: [0.045, 0.052, 0.062], dim: 0.30, flies: 1, exposure: 1.68 };
const DAWN = { ...DUSK, sky: [0.33, 0.35, 0.49], ground: [0.17, 0.165, 0.15], night: 0.36, mist: [0.022, 1.8], mistCol: [0.30, 0.30, 0.38], haze: [0.29, 0.31, 0.41], hazeSun: [0.29, 0.31, 0.41], dim: 0.6, flies: 0 };
export const STOPS = [
  { at: 0, ...DAY, sun: [62, 19], name: 'morning' },
  { at: 1.4, ...DAY, ...NOON, sun: [72, 29] },
  { at: 2.8, ...DAY, ...NOON, sun: [86, 38] },
  { at: 4.2, ...DAY, ...NOON, sun: [102, 43], name: 'noon' },
  { at: 5.6, ...DAY, ...NOON, sun: [118, 42] },
  { at: 7.0, ...DAY, ...NOON, sun: [132, 35] },
  { at: 8.2, ...DAY, sun: [143, 26] },
  { at: 9.2, ...DAY, col: [2.62, 1.98, 1.30], warm: 0.4, haze: [0.50, 0.60, 0.74], hazeSun: [1.12, 0.80, 0.48], exposure: 1.25, sun: [151, 18] },
  { at: 10.2, ...GOLD, sun: [158, 11.5], name: 'evening' },
  { at: 11.0, ...GOLD, col: [2.35, 1.22, 0.52], warm: 1, sun: [162, 7.5] },
  { at: 11.7, ...RED, sun: [165, 4.6], name: 'sunset' },
  { at: 12.4, ...DUSK, sun: [167, 3], then: [20, 7], name: 'dusk' },
  { at: 13.1, ...MOON, sun: [23, 8.5], name: 'night' },
  { at: 14.6, ...MOON, sun: [32, 11] },
  { at: 15.3, ...DAWN, sun: [37, 12], then: [38, 3], name: 'dawn' },
  { at: 16.0, ...RED, mist: [0.030, 1.8], mistCol: [0.52, 0.43, 0.44], flies: 0, sun: [44, 5.5] },
  { at: 16.8, ...MORNING, sun: [54, 11.5], name: 'sunrise' },
];
export const LONG = 18;                                             // minutes from one morning to the next
export const NAMES = STOPS.map((s) => s.name).filter(Boolean);

// What the light is at a time of day: between which two stops, how far along, and everything about it there.
export function hour(minutes) {
  const t = ((minutes % LONG) + LONG) % LONG; let i = STOPS.length - 1; while (STOPS[i].at > t) i--; const a = STOPS[i], j = (i + 1) % STOPS.length, b = STOPS[j], k = clamp((t - a.at) / ((b.at || LONG) - a.at), 0, 1), out = { from: i, to: j, k };
  for (const key of Object.keys(DAY)) out[key] = key === 'sun' ? mix(a.then ?? a.sun, b.sun, k) : mix(a[key], b[key], k); return out;
}

// Wolfie's colours, read off his photos: cream white all over, a silver saddle, an apricot wash over his crown and ears,
// a beard stained with everything he has eaten, and black where there is no hair. Every function returns linear RGB.
import { mix, ss, clamp, fbm, lerp3, mul } from '../math.mjs';
import { eyeLocal } from '../sculpt.mjs';

const hex = (h) => [1, 3, 5].map((i) => {
  const c = parseInt(h.slice(i, i + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
export const C = {
  white: hex('#e4ddd2'), cream: hex('#dacdb8'), warm: hex('#d3bf9f'), apricot: hex('#ccaa80'), silver: hex('#b5aa9c'), grey: hex('#8c8277'), slate: hex('#5b534e'), stain: hex('#b9a173'),
  dark: hex('#2b2625'), pink: hex('#c9a7a0'), rim: hex('#1f1a19'), lid: hex('#2c2625'), nose: hex('#211f21'),
  throat: hex('#1c0d0d'), tongue: hex('#bd7987'), tongueTip: hex('#cd8f9b'), tongueDeep: hex('#86505a'), gum: hex('#8d5a61'), cheekIn: hex('#3c2528'), lipDark: hex('#1f1b1c'), tooth: hex('#e8dfca'), gold: hex('#97734f'),
};
// lock: what a lock of hair shares; streak: one hair's own.
const vary = (c, lock, streak) => mul(c, mix(0.90, 1.06, lock) * mix(0.93, 1.05, streak));

export function bodyColor(p, n, part, lock, streak, seen = p) {
  const [x, y, z] = seen, ax = Math.abs(x), wob = fbm(seen, 9, 3, 5), fleck = fbm(seen, 30, 2, 9);
  let c = lerp3(C.white, C.cream, clamp(0.55 + wob * 0.7));
  // Silver from his nape over his shoulders, thinning out behind them and down his sides.
  const top = ss(0.37, 0.475, y + wob * 0.05), fore = ss(-0.20, -0.02, z + wob * 0.09);
  let grey = top * fore * 0.95;
  if (z > 0.06) grey = Math.max(grey, ss(0.36, 0.47, y + wob * 0.05) * ss(0.02, 0.06, ax + wob * 0.02 + 0.9 * Math.max(0, n[1]) * 0.05)) * mix(1, 0.25, ss(0.45, 0.9, n[2]));
  grey = Math.max(grey, 0.55 * ss(-0.20, -0.27, z) * ss(0.455, 0.51, y + wob * 0.04));
  if (part === 'leg') grey *= 0.35;
  const silver = lerp3(C.silver, C.grey, clamp(0.28 + fleck * 0.9 + (lock - 0.5) * 0.7));
  c = lerp3(c, silver, clamp(grey * (0.72 + 0.5 * (lock - 0.35))));
  c = lerp3(c, C.warm, (1 - grey) * clamp(0.30 + wob * 0.9) * ss(0.08, -0.10, z) * 0.8);                      // warmer toward his loins and thighs
  if (part === 'leg' && z < -0.1) c = lerp3(c, C.apricot, 0.42 * ss(-0.24, -0.33, z) * ss(0.10, 0.17, y) * ss(0.36, 0.24, y));
  if (part === 'leg') c = lerp3(c, C.warm, 0.35 * ss(0.10, 0.02, y));
  return vary(c, lock, streak);
}
// t: how far along his tail; out: on the outside of its curve, where the long dark hairs are.
export function tailColor(t, out, lock, streak) {
  let c = lerp3(C.cream, C.warm, 0.35 + 0.3 * lock);
  c = lerp3(c, lerp3(C.silver, C.grey, lock), 0.75 * ss(0.35, 0.05, t));
  c = lerp3(c, lerp3(C.grey, C.slate, streak), 0.85 * ss(0.58, 0.80, lock + 0.28 * out) * ss(1.0, 0.6, t));
  return vary(lerp3(c, C.white, 0.5 * ss(0.7, 1, t)), lock, streak);
}
// h: on the measured face with his mouth shut; seen: where most of the hair hangs; near: how far its root is from his nose.
export function headColor(h, n, lock, streak, seen = h, lip = 1, near = 1) {
  const [x, y, z] = h, ax = Math.abs(x), eye = Math.hypot(...eyeLocal(x, y, z)), wob = fbm(h, 40, 3, 7);
  let c = lerp3(C.white, C.cream, clamp(0.40 + wob * 0.8));
  c = lerp3(c, lerp3(C.silver, C.white, 0.35), 0.55 * ss(0.016, 0.03, y) * ss(0.066, 0.046, y) * ss(0.02, 0.045, z));                     // silver curls above his eyes
  const crown = Math.max(ss(0.040, 0.054, y + wob * 0.012) * ss(0.045, 0.0, z), ss(0.036, 0.05, ax) * ss(0.005, 0.035, y));
  c = lerp3(c, lerp3(C.warm, C.apricot, clamp(0.35 + wob + (lock - 0.5) * 0.9)), crown * 0.85);
  c = lerp3(c, lerp3(C.silver, C.grey, lock), 0.7 * ss(0.0, -0.045, z) * ss(0.03, -0.01, y));                                            // grey behind his ears, into his neck
  const sock = Math.hypot((ax - 0.0335) / 0.017, (y - 0.0115) / 0.0125, (z - 0.055) / 0.02);
  c = lerp3(c, lerp3(C.grey, C.slate, streak), 0.55 * ss(1.75, 0.8, sock + wob * 0.3 + (streak - 0.5) * 0.4));                                                  // shaded round the eyes
  c = lerp3(c, lerp3(C.slate, C.dark, 0.8 + 0.2 * streak), 0.95 * ss(0.0195, 0.0165, eye + (streak - 0.5) * 0.004));
  c = lerp3(c, C.silver, 0.30 * ss(0.014, 0.004, ax) * ss(0.055, 0.075, z) * ss(-0.03, -0.01, y));
  // The beard, and the ends of his moustache.
  const wet = Math.max(ss(-0.050, -0.066, seen[1] + wob * 0.012) * ss(0.055, 0.085, z), ss(0.014, 0.003, lip) * ss(0.05, 0.08, z));
  c = lerp3(c, lerp3(C.warm, C.stain, clamp(0.15 + lock * 1.1)), wet * 0.72);
  c = lerp3(c, lerp3(C.slate, C.grey, streak), 0.85 * ss(0.010, 0.000, near + wob * 0.004 + (streak - 0.5) * 0.008) * ss(-0.024, -0.008, y) * ss(0.030, 0.016, ax));  // dark hair where his nose begins
  return vary(c, lock, streak);
}
export const UNDER = 0.95;                                                    // how light the skin of his body is beside the hair on it: pale wool all the way down
export const SOCKET = [0.0190, 0.0160];                                      // how far from the middle of his eye the dark skin round it reaches: to nothing, and in full
export function noseColor([x, y, z]) {
  const ax = Math.abs(x), hole = Math.min(Math.hypot((ax - 0.0088) / 0.005, (y + 0.0168) / 0.0044), Math.hypot((ax - 0.0142) / 0.0056, (y + 0.0192) / 0.002)), dark = ss(1.0, 0.75, hole);
  const c = mul(C.nose, mix(0.8, 1.35, ss(-0.012, -0.001, y)) * (1 + 0.3 * fbm([x, y, z], 420, 2, 3)));
  return { c: lerp3(c, mul(C.throat, 0.3), dark), dark };
}
// The leather of his ear, all but hidden; its hair is coloured by how far down the hair hangs (0 at the top, 1 at the ends).
export const earColor = (t, side, back) => mul(C.cream, back ? 0.9 : 0.8);
export function earHair(down, lock, streak) {
  let c = lerp3(C.apricot, C.cream, ss(0.15, 0.70, down + (lock - 0.5) * 0.4));
  c = lerp3(c, lerp3(C.silver, C.grey, streak), 0.9 * ss(0.42, 0.82, down + (lock - 0.5) * 0.5));
  return vary(lerp3(c, lerp3(C.grey, C.slate, 0.35 + 0.65 * streak), 0.85 * ss(0.66, 0.90, down * 0.6 + lock * 0.42)), lock, streak);
}

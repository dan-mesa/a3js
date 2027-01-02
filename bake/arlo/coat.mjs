// Arlo's red merle, painted from the reference photos.
// Every function returns linear RGB.
import { mix, ss, clamp, fbm, noise, lerp3, mul } from '../math.mjs';
import { TAIL, noseHull } from '../sculpt.mjs';
import { photoColor, bodyPhoto } from './coat-map.mjs';

const hex = (h) => [1, 3, 5].map((i) => {
  const c = parseInt(h.slice(i, i + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
export const C = {
  dark: hex('#33261f'), mid: hex('#54433a'), copper: hex('#6b5243'), taupe: hex('#8d7b70'),
  light: hex('#b7a79b'), cream: hex('#d0c3b5'), white: hex('#e3ded6'), tan: hex('#8a6f5a'),
  gold: hex('#97734f'), pink: hex('#d59f98'), lip: hex('#4a2a29'), rim: hex('#33221d'), nose: hex('#644944'), nosePink: hex('#c79391'),
  throat: hex('#26100f'), spot: hex('#46332c'), spotLight: hex('#5f4a40'), lid: hex('#4d362e'),
  tongue: hex('#b47b89'), tongueTip: hex('#c6929d'), tongueDeep: hex('#86505a'), gum: hex('#a0606a'), cheekIn: hex('#5c3034'), lipDark: hex('#38231f'), tooth: hex('#e6dcc6'),
};
function ramp(v) {
  const stops = [[-0.55, C.dark], [-0.12, C.mid], [0.2, C.taupe], [0.72, C.light]];
  if (v <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < 4; i++) if (v < stops[i][0])
    return lerp3(stops[i - 1][1], stops[i][1], (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  return C.light;
}
// Irregular freckles: jittered dots in a 3D grid.
function ticking(p, f, density, seed) {
  const n = noise(p[0] * f + seed, p[1] * f, p[2] * f + seed);
  return ss(1 - density, 1 - density + 0.12, n);
}
const blob = (p, c, r) => Math.hypot((p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]);

export function tailT(p) {
  let best = 1e9, t = 0;
  for (let i = 0; i < TAIL.length - 1; i++) {
    const a = TAIL[i], b = TAIL[i + 1];
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
    const h = clamp((d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2));
    const e = Math.hypot(q[0] - d[0] * h, q[1] - d[1] * h, q[2] - d[2] * h);
    if (e < best) { best = e; t = (i + h) / (TAIL.length - 1); }
  }
  return t;
}

// lock: random value shared by a clump of hair, streak: per-hair random.
export function bodyColor(p, n, part, lock, streak, seen = p) {
  const [x, y, z] = p;
  const wob = fbm(p, 22, 3, 1);
  // Merle mottling stretched along the hair flow.
  let v = -0.08 + fbm([x * 1.2, y * 0.6, z * 1.35], 12, 3, 2) * 1.05 + (lock - 0.5) * 0.5 + (streak - 0.5) * 0.3;
  v -= 0.5 * ss(0.075, 0.0, Math.abs(z - 0.075)) * ss(0.3, 0.38, y);               // dark shoulder
  v -= 0.3 * ss(0.12, 0.0, Math.abs(z + 0.2)) * ss(0.4, 0.5, y);                   // dark rump
  v += 0.32 * ss(0.4, 0.3, y);
  let c = ramp(v);
  const cop = ss(-0.05, 0.4, fbm(p, 9, 2, 5) + (lock - 0.5) * 0.7) * ss(0.12, 0.0, z) * (part === 'torso' ? 0.5 : 0.3);
  c = lerp3(c, C.copper, cop * ss(0.6, 0.1, Math.abs(v)));
  if (part === 'torso' || part === 'neck') c = lerp3(c, lerp3(C.mid, C.taupe, lock), 0.6 * ss(-0.55, -0.9, n[1]) * ss(0.42, 0.34, y));
  if (part === 'leg') {
    if (z < -0.1) {                                                                // hind legs
      const breech = ss(-0.275, -0.335, z + wob * 0.03) * ss(0.16, 0.22, y) * ss(0.37, 0.29, y + wob * 0.03);
      c = lerp3(c, lerp3(C.light, C.taupe, lock), breech * 0.8);
      c = lerp3(c, x > 0 ? lerp3(C.dark, C.copper, lock) : C.taupe, (x > 0 ? 0.8 : 0.5) * ss(0.24, 0.16, y)); // his left hind is dark to the hock
      c = lerp3(c, C.white, ss(0.092, 0.066, y + wob * 0.03 + (lock - 0.5) * 0.01));
    } else {                                                                       // front legs
      const drop = x > 0 ? 0.205 : 0.262;
      const w = ss(drop + 0.03, drop, y + wob * 0.05 - ss(0.1, 0.05, Math.abs(x)) * 0.05);
      c = lerp3(c, C.white, w);
      c = lerp3(c, C.mid, w * ticking(p, 62, 0.42, 3) * ss(0.03, 0.06, y) * 0.9);
    }
  }
  if (part === 'tail') {
    const t = tailT(p) + wob * 0.05 + (lock - 0.5) * 0.12;
    c = lerp3(c, lerp3(C.dark, C.mid, lock), 0.6 * ss(0.4, 0.1, t));
    c = lerp3(c, lerp3(C.light, C.cream, lock), ss(0.25, 0.5, t));
    c = lerp3(c, C.white, ss(0.5, 0.68, t));
  }
  // Full white collar, chest and brisket.
  if (part !== 'tail' && z > 0) {
    const plane = z + 0.5 * (y - 0.4) + wob * 0.022 + (lock - 0.5) * 0.012 - 0.04 * ss(0.05, 0.095, Math.abs(x)) * ss(0.5, 0.4, y);
    let w = ss(0.150, 0.166, plane) * (part === 'leg' ? ss(0.095, 0.06, Math.abs(x)) : 1);
    w = Math.max(w, ss(-0.5, -0.8, n[1]) * ss(0.06, 0.12, z) * ss(0.4, 0.36, y));
    c = lerp3(c, lerp3(mul(C.cream, 0.86), C.white, ss(0, 0.45, lock) * mix(0.8, 1, streak)), w);          // layered locks, cream in the depths
  }
  // Wherever the photos show his side clearly, his own markings win.
  if (part !== 'tail') {
    let hit = bodyPhoto(seen);
    if (hit[3] < 0.5 && part === 'torso' && z < 0.05 && y < 0.36) { const root = bodyPhoto(p); if (root[3] > hit[3]) hit = root; }                    // belly tips that hang past his outline match their roots
    const [r, g, b, sure] = hit;
    if (sure > 0) { const k = mix(0.86, 1.14, streak) * mix(0.94, 1.08, lock) * 1.06; c = lerp3(c, [r * k, g * k, b * k], ss(0.15, 0.7, sure)); }
  }
  if (part !== 'tail' && z > 0) {
    // Taupe hair from his cheeks and ears spills over the white ruff.
    const spill = ss(0.225, 0.272, z + wob * 0.03 + (lock - 0.5) * 0.02) * ss(0.485, 0.550, y + wob * 0.04 + (lock - 0.5) * 0.05) * ss(0.026, 0.046, Math.abs(x) + wob * 0.012);
    c = lerp3(c, lerp3(C.copper, C.light, lock * 0.55 + streak * 0.35), spill * 0.92);
  }
  return c;
}

// Where his cheeks are fluffy: from below the eye back to the ear, and down over the jaw. Not the white muzzle.
export const cheekFluff = ([x, y, z]) => ss(0.082, 0.050, z + 0.25 * (y + 0.02)) * ss(-0.045, -0.015, z) * ss(0.016, 0.034, Math.abs(x)) * ss(0.010, -0.014, y);

// seen: where on the head this hair is actually visible, if that is not its root.
// h and seen are where they would be with his mouth shut; lip is how far this is from the edge of his open lips.
export function headColor(h, n, lock, streak, seen = h, lip = 1) {
  const [x, y, z] = h, ax = Math.abs(x);
  const wob = fbm(h, 75, 3, 7), e = wob * 0.42 + (streak - 0.5) * 0.2;
  const at = (c, r, hard = 0.85) => ss(1.14, hard, blob(h, c, r) + e);
  // Ashy taupe forehead, browner mottled cheeks.
  let v = -0.06 + fbm(h, 46, 3, 8) * 0.5 + (lock - 0.5) * 0.2 + (streak - 0.5) * 0.26;
  v += 0.14 * ss(0.012, 0.045, y) - 0.2 * ss(0.006, -0.02, y);
  let c = ramp(v);
  c = lerp3(c, C.tan, (x < 0 ? 0.5 : 0.28) * ss(0.012, -0.02, y) * ss(-0.03, 0.03, z)); // warm cheeks, warmer on his right
  // His left: dark chocolate from the blaze right around the eye and back toward the ear.
  let k = at([0.034, 0.005, 0.052], [0.030, 0.0245, 0.036]);
  k = Math.max(k, at([0.0145, 0.014, 0.064], [0.0105, 0.022, 0.022]));
  k = Math.max(k, at([0.05, -0.004, 0.016], [0.024, 0.022, 0.034]) * 0.65);
  // His right: dark only between the blaze and the eye, with a broken smudge outside it.
  k = Math.max(k, at([-0.0145, 0.0185, 0.062], [0.0095, 0.0185, 0.021]) * 0.95);
  k = Math.max(k, at([-0.041, 0.004, 0.044], [0.012, 0.010, 0.014]) * 0.5);
  k = Math.max(k, at([-0.036, -0.02, 0.05], [0.009, 0.008, 0.012]) * 0.45);
  c = lerp3(c, lerp3(C.dark, C.mid, streak * 0.4), k);
  const eyePatch = k;
  // Golden brow marks, and the tan streak beside his right eye.
  c = lerp3(c, C.gold, 0.45 * at([0.0185, 0.0325, 0.054], [0.0095, 0.0065, 0.018], 0.5) * (0.4 + 0.6 * streak));
  c = lerp3(c, C.gold, 0.45 * at([-0.027, 0.0315, 0.05], [0.015, 0.009, 0.02], 0.4));
  c = lerp3(c, C.gold, 0.7 * at([-0.0235, 0.002, 0.066], [0.0055, 0.017, 0.012], 0.5));
  // Longer hair behind the jaw fades to pale taupe.
  c = lerp3(c, ramp(mix(0.0, 0.3, ss(-0.02, -0.055, y)) + (lock - 0.5) * 0.6), 0.85 * ss(0.01, -0.035, z) * ss(0.02, -0.03, y));
  c = lerp3(c, lerp3(C.taupe, C.cream, lock), 0.75 * ss(-0.058, -0.076, y + (lock - 0.5) * 0.016) * ss(0.075, 0.035, z));
  // Blaze: a narrow stripe over the skull, flaring at the stop to take in the whole muzzle.
  const half = 0.0062 + 0.024 * ss(0.080, 0.104, z);
  let w = ss(half + 0.0016, half - 0.0016, Math.abs(x - 0.0008 + wob * 0.0024)) * ss(-0.012, 0.006, y);
  w = Math.max(w, ss(0.086, 0.095, z + wob * 0.008 - 0.007 * ss(-0.024, 0.0, y)));
  w = Math.max(w, mix(ss(-0.066, -0.077, y + wob * 0.02), ss(-0.056, -0.064, y + wob * 0.01), ss(0.062, 0.098, z)) * ss(0.056, 0.036, ax + wob * 0.008 + (lock - 0.5) * 0.012));                                 // under the jaw
  c = lerp3(c, mul(C.white, mix(0.9, 1.04, lock)), w);
  if (z > 0.07) {
    // Freckled beside the nose; the lips and the front of the chin are brown.
    c = lerp3(c, C.tan, w * ticking(h, 215, 0.45, 11) * 0.5 * ss(0.008, 0.016, ax));
    const front = blob([ax, y, z], [0, -0.0455, 0.146], [0.0200, 0.0135, 0.0200]), beside = blob([ax, y, z], [0.0205, -0.0175, 0.113], [0.0075, 0.013, 0.012]);
    c = lerp3(c, lerp3(C.dark, C.copper, streak * 0.8), 0.68 * ss(1.35, 0.6, front + e));
    c = lerp3(c, C.tan, 0.7 * ss(1.25, 0.5, beside + e));
    c = lerp3(c, C.pink, 0.5 * ss(0.1, 0.118, z) * ss(0.013, 0.005, ax) * ss(-0.014, -0.002, y)); // pink bridge
  }
  // Wherever the photos show his face clearly, his own markings win.
  const [r, g, b, sure] = photoColor(seen);
  if (sure > 0) {
    const k = mix(0.9, 1.12, streak) * mix(0.95, 1.07, lock) * 1.06;
    c = lerp3(c, [r * k, g * k, b * k], sure);
    // Side-on photos smear the blaze across his forehead. Head-on it is a stripe barely wider than a finger with taupe on
    // either side, and chocolate from its edge to each eye.
    const brow = ss(0.010, 0.022, y) * ss(0.084, 0.074, z) * ss(0.0084, 0.0112, Math.abs(x - 0.0010 + wob * 0.0022));
    const lum = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1, soft = 0.17 + 0.07 * streak + 0.05 * lock;
    if (lum > soft) c = lerp3(c, lerp3(mul(c, (soft + (lum - soft) * 0.22) / lum), mul(C.taupe, 1.08), 0.35), brow);
    c = lerp3(c, lerp3(C.dark, C.mid, streak * 0.6), eyePatch * 0.62 * (1 - ss(0.45, 0.6, lum) * (1 - brow)));
  }
  // Merle cheeks: ashy taupe broken into dark and pale locks that run the way the hair falls. The photos are too soft
  // to carry this once they are wrapped round his head, so it is laid back over them.
  const fluff = cheekFluff(h) * ss(0.34, 0.20, c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1);
  if (fluff > 0) {
    const along = y * 0.5 + z * 0.87, across = y * 0.87 - z * 0.5;
    const m = fbm([x * 20, across * 78, along * 24], 1, 3, 61) * 1.15 + (lock - 0.5) * 0.85 + (streak - 0.5) * 0.3 + (x < 0 ? 0.06 : 0);
    const lum = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1, ash = mul(C.taupe, lum / (C.taupe[0] * 0.3 + C.taupe[1] * 0.6 + C.taupe[2] * 0.1));
    c = lerp3(c, ash, 0.5 * fluff);
    c = lerp3(c, lerp3(C.dark, C.mid, 0.3 + streak * 0.6), 0.70 * fluff * ss(-0.08, -0.46, m));
    c = lerp3(c, lerp3(C.taupe, C.light, 0.25 + streak * 0.6), 0.62 * fluff * ss(0.10, 0.52, m));
    c = lerp3(c, lerp3(C.taupe, C.cream, lock), 0.6 * fluff * ss(-0.062, -0.088, seen[1] + (lock - 0.5) * 0.026)); // the tips pale into the ruff
  }
  // The pigment of the nose bleeds a little way into the fur around it, unevenly.
  if (z > 0.1) {
    // The chocolate spot on the tip of his snout: from under the nose over both lips, a little further on his left,
    // and on to a darker round patch on the chin. White all round it. Outline traced from a photo with his mouth shut.
    const half = mix(0.0160, x < 0 ? 0.0178 : 0.0205, ss(-0.024, -0.038, y));
    const upper = ss(0.0026, -0.0026, ax - half + wob * 0.004 + (streak - 0.5) * 0.002) * ss(0.119, 0.131, z) * ss(-0.017, -0.026, y);
    const chin = ss(1.16, 0.88, Math.hypot((x - 0.0012) / 0.0142, (y + 0.0580) / 0.0150, (z - 0.1310) / 0.0190) + wob * 0.16 + (streak - 0.5) * 0.06);
    const brown = lerp3(C.spot, C.spotLight, 0.35 + 0.5 * streak + wob * 0.4);
    c = lerp3(c, brown, upper * mix(0.95, 0.72, ss(0.8, 0.95, streak)));                                     // a few paler hairs through it
    c = lerp3(c, mul(brown, 0.86), chin * 0.96);
    const lips = ss(0.0060, 0.0015, lip + wob * 0.0025) * mix(0.75, 0.25, Math.max(upper, chin));
    c = lerp3(c, lerp3(C.dark, C.copper, lock), lips);                                                      // dark lips
    const edge = ss(0.0062, 0.0005, noseHull(x, y, z) + wob * 0.004 + (streak - 0.5) * 0.002);
    c = lerp3(c, lerp3(lerp3(C.tan, C.copper, lock), C.pink, 0.55 * ss(-0.012, -0.002, y) * ss(0.012, 0.004, ax)), edge * mix(0.75, 0.15, upper));
  }
  return c;
}
export const UNDER = 0.5;                                                     // how light the skin of his body is beside the hair on it; over half, light also finds its way into the folds
export const SOCKET = [0.026, 0.018];                                        // how far from the middle of his eye the dark skin round it reaches: to nothing, and in full
// His nose, in the frame it was authored in: its colour, and how far inside a nostril a point is.
export function noseColor([x, y, z]) {
  const ax = Math.abs(x);
  const e = fbm([x, y, z], 260, 2, 3) * 0.18;
  // Pink patch inside his left nostril wing, a flush inside the right.
  const l = ss(1.15, 0.8, Math.hypot((x - 0.0165) / 0.0072, (y + 0.0165) / 0.0052, (z - 0.136) / 0.0105) + e);
  const r = 0.5 * ss(1.1, 0.7, Math.hypot((x + 0.0175) / 0.005, (y + 0.0165) / 0.0036, (z - 0.133) / 0.008) + e);
  let c = lerp3(C.nose, C.nosePink, Math.max(l, r));
  c = lerp3(c, C.pink, 0.26 * ss(0.134, 0.112, z + e * 0.03) * ss(-0.014, -0.003, y));                 // flushed on top, darker down the front
  c = mul(c, mix(0.72, 1.08, ss(-0.030, -0.006, y + e * 0.02)));
  const freckle = ss(0.12, 0.42, fbm([x, y, z], 700, 2, 9));
  c = mul(c, 1 - 0.22 * freckle);
  const hole = Math.min(Math.hypot((ax - 0.0088) / 0.005, (y + 0.0168) / 0.0044), Math.hypot((ax - 0.0142) / 0.0056, (y + 0.0192) / 0.002));
  const dark = ss(1.0, 0.75, hole);
  c = lerp3(c, mul(C.throat, x < 0 ? 0.7 : 0.4), dark);
  return { c, dark };
}
export function earColor(t, side, back, lock, streak, p) {
  // Short brown fur, a shade darker toward the rim and tip; his right ear is the darker one.
  const rim = Math.max(ss(0.7, 1, Math.abs(side)), ss(0.8, 1, t));
  let v = 0.0 + fbm(p, 42, 3, 21) * 0.5 + (lock - 0.5) * 0.16 + (streak - 0.5) * 0.24;
  v += (p[0] < 0 ? -0.14 : 0.04) - 0.2 * rim - (back ? 0 : 0.14 * ss(0.6, 0.1, t));
  return ramp(v);
}
export function featherColor(tone, streak) {
  return lerp3(ramp(-0.12 + tone * 0.8 + (streak - 0.5) * 0.35), C.gold, 0.08);
}

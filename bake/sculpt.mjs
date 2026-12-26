// The dog's skin surface as signed distance fields. Fur adds 2-8 cm on top.
import { smin, smax, ell, cone, clamp, ss, mix } from './math.mjs';
import { EYE, HEAD_SCALE, JAW, swing, worldToHead } from '../src/anatomy.js';

// ---- body -------------------------------------------------------------
export const TAIL = [
  // Hangs over his rear, then sweeps back and up at the tip.
  [0, 0.455, -0.3, 0.032], [0, 0.415, -0.37, 0.024], [0, 0.34, -0.412, 0.019], [0.004, 0.262, -0.445, 0.016],
  [0.01, 0.208, -0.498, 0.013], [0.016, 0.202, -0.558, 0.01], [0.022, 0.238, -0.604, 0.006],
];
// Each leg: joints from top to paw, with radii. The stance is slightly staggered.
const front = (s, dz) => ({ s, front: true, j: [
  [s * 0.07, 0.42, 0.13, 0.062], [s * 0.084, 0.29, 0.085 + dz * 0.4, 0.037],
  [s * 0.08, 0.13, 0.115 + dz, 0.0205], [s * 0.08, 0.045, 0.118 + dz, 0.0185]],
  paw: [s * 0.081, 0.021, 0.138 + dz] });
const hind = (s, dz) => ({ s, front: false, j: [
  [s * 0.055, 0.41, -0.245, 0.082], [s * 0.083, 0.285, -0.215 + dz * 0.3, 0.052],
  [s * 0.08, 0.15, -0.36 + dz, 0.0215], [s * 0.081, 0.045, -0.342 + dz, 0.0175]],
  paw: [s * 0.082, 0.02, -0.32 + dz] });
export const LEGS = [front(1, 0.035), front(-1, -0.02), hind(1, -0.032), hind(-1, 0.045)];

function legSdf(x, y, z, L) {
  const [a, b, c, d] = L.j;
  let r = cone(x, y, z, a, b, a[3], b[3]);
  r = smin(r, cone(x, y, z, b, c, b[3], c[3]), 0.03);
  r = smin(r, cone(x, y, z, c, d, c[3], d[3]), 0.012);
  if (y < 0.12) {
    const [px, py, pz] = L.paw;
    let paw = ell(x, y, z, px, py + 0.004, pz - 0.004, 0.026, 0.021, 0.032);
    for (let i = 0; i < 4; i++) {
      const u = i - 1.5;
      const inner = Math.abs(u) < 1 ? 0.007 : 0;
      paw = smin(paw, ell(x, y, z, px + u * 0.0125, py - 0.003, pz + 0.021 + inner, 0.0078, 0.0135, 0.016), 0.005);
    }
    r = smin(r, paw, 0.018);
  }
  return r;
}
export function tailSdf(x, y, z) {
  let r = 1e9;
  for (let i = 0; i < TAIL.length - 1; i++) {
    r = smin(r, cone(x, y, z, TAIL[i], TAIL[i + 1], TAIL[i][3], TAIL[i + 1][3]), 0.008);
  }
  return r;
}
export function neckSdf(x, y, z) {
  return cone(x * 0.95, y, z, [0, 0.435, 0.12], [0, 0.605, 0.275], 0.1, 0.07);
}
export function torsoSdf(x, y, z) {
  let r = ell(x, y, z, 0, 0.385, 0.075, 0.102, 0.138, 0.17);              // rib cage
  r = smin(r, ell(x, y, z, 0, 0.36, 0.165, 0.076, 0.098, 0.078), 0.06);   // breastbone
  r = smin(r, ell(x, y, z, 0, 0.41, -0.1, 0.088, 0.106, 0.17), 0.07);  // loin
  r = smin(r, ell(x, y, z, 0, 0.415, -0.24, 0.086, 0.094, 0.105), 0.05); // croup
  return r;
}
// Distance to each named part, so grooming can tell them apart.
export function parts(x, y, z) {
  return {
    torso: torsoSdf(x, y, z), neck: neckSdf(x, y, z), tail: tailSdf(x, y, z),
    legs: LEGS.map((L) => legSdf(x, y, z, L)),
  };
}
export function bodySdf(x, y, z) {
  let r = smin(torsoSdf(x, y, z), neckSdf(x, y, z), 0.07);
  if (y < 0.56) for (const L of LEGS) r = smin(r, legSdf(x, y, z, L), y > 0.2 ? 0.045 : 0.01);
  if (z < -0.2) r = smin(r, tailSdf(x, y, z), 0.025);
  return r;
}

// ---- head, in head space ----------------------------------------------
export function eyeLocal(x, y, z) {
  const ax = Math.abs(x) - EYE.x, dy = y - EYE.y, dz = z - EYE.z;
  const cy = Math.cos(EYE.yaw), sy = Math.sin(EYE.yaw), cp = Math.cos(EYE.pitch), sp = Math.sin(EYE.pitch);
  const u = cy * ax - sy * dz, w = sy * ax + cy * dz;
  const k = 1 / EYE.size;
  return [u * k, (cp * dy - sp * w) * k, (sp * dy + cp * w) * k]; // outward, up, forward, in units of a life-size eye
}
const T = 0.05; // eyelid tilt, outer corner higher
// Lids lifted into a round arch that peaks toward his nose, which is what makes him look hopeful. Measured from the photos.
export function almond(u, v) {
  const a = 0.0095, b = v > 0 ? 0.0074 : 0.0061;
  const c = Math.cos(T), s = Math.sin(T);
  const q = -s * u + c * v, p = c * u + s * v + 0.0009 + 0.20 * Math.max(0, q);
  const R = (a * a + b * b) / (2 * b);
  return Math.hypot(p, Math.abs(q) + (R - b)) - R;
}
// The open mouth. Lip lines as height against depth, traced from two photos of him panting: they curve up at the back,
// which is his smile. The lower one hangs less far than in those, for a gentler pant.
const UPPER = [[0.046, -0.0440], [0.058, -0.0405], [0.070, -0.0405], [0.085, -0.0430], [0.105, -0.0475], [0.125, -0.0470], [0.140, -0.0425], [0.150, -0.0385]];
const LOWER = [[0.046, -0.0462], [0.055, -0.0488], [0.070, -0.0555], [0.095, -0.0655], [0.115, -0.0720], [0.125, -0.0735]];
const along = (P, z) => {
  if (z <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++) if (z < P[i][0]) {
    const f = (z - P[i - 1][0]) / (P[i][0] - P[i - 1][0]), a = P[Math.max(0, i - 2)][1], b = P[i - 1][1], c = P[i][1], d = P[Math.min(P.length - 1, i + 1)][1];
    return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3);
  }
  return P[P.length - 1][1];
};
export const upperLip = (z) => along(UPPER, z), lowerLip = (z) => along(LOWER, z);
// Negative inside his open mouth: the gap between the lips, the arch of the palate, and the trough his tongue lies in.
export function mouthSdf(x, y, z) {
  if (y > 0 || z < -0.02) return 0.02;
  const ax = Math.abs(x);
  const gap = smax(smax(y - upperLip(z), lowerLip(z) - y, 0.003), UPPER[0][0] - z, 0.003);
  const roof = cone(x * 0.82, y, z, [0, -0.047, 0.012], [0, -0.0415, 0.122], 0.0150, 0.0130);
  const [, qy, qz] = swing([x, y, z], -JAW.open);
  const floor = cone(ax * mix(0.58, 0.84, ss(0.060, 0.112, qz)), qy, qz, [0.002, -0.0475, 0.012], [0.001, -0.0465, 0.113], 0.0125, 0.0120);   // wide at the back, leaving gum to see beside his teeth
  return Math.min(gap, smin(roof, floor, 0.008));
}
// The closed mouth: a crease hidden low under the flews, measured from the photos.
// Returns the distance to it across the surface of the muzzle.
const LIP = [[0.080, -0.0605], [0.107, -0.0600], [0.129, -0.0535], [0.145, -0.0440], [0.153, -0.0380]];
export const lipLine = (z) => {
  for (let i = 1; i < LIP.length; i++) if (z < LIP[i][0]) { const [a, b] = [LIP[i - 1], LIP[i]]; return mix(a[1], b[1], ss(a[0], b[0], z) * 0.5 + 0.5 * clamp((z - a[0]) / (b[0] - a[0]))); }
  return LIP[LIP.length - 1][1];
};
export function lipSdf(x, y, z) {
  const ax = Math.abs(x), line = lipLine(z);
  const mouth = Math.hypot(Math.max(0, LIP[0][0] - z), y - line);
  const philtrum = z > 0.135 && y < -0.025 ? Math.hypot(ax + 0.0004, Math.max(0, line - y)) : 1;
  return Math.min(mouth, philtrum);
}
// How far a point is from the edge of his lips, across the skin.
export function lipEdge(x, y, z) {
  const philtrum = z > 0.135 && y < -0.025 && y > -0.05 ? Math.hypot(Math.abs(x) + 0.0004, Math.max(0, upperLip(z) - y)) : 1;
  return Math.min(Math.max(0, mouthSdf(x, y, z)), philtrum);
}
function jawSdf(x, y, z) {                                                  // in its shut position
  const ax = Math.abs(x);
  let j = cone(ax, y, z, [0.022, -0.0550, 0.012], [0.0065, -0.0605, 0.108], 0.0195, 0.0120);
  return smin(j, ell(x, y, z, 0, -0.0605, 0.1185, 0.0150, 0.0125, 0.0165), 0.01);     // chin, deep enough to show below his lips
}
const RIM = [[0.0340, -0.0500, 0.048], [0.0275, -0.0500, 0.075], [0.0200, -0.0495, 0.098], [0.0130, -0.0490, 0.116], [0, -0.0490, 0.1245]];
function lowerLipSdf(x, y, z) {                                             // the soft rim that shows once his mouth is open
  let d = 1;
  for (let i = 1; i < RIM.length; i++) d = Math.min(d, cone(Math.abs(x), y, z, RIM[i - 1], RIM[i], 0.0052, 0.0050));
  return d;
}
// How far a point on the lower lip is inside its crest: wet and pink there, dark on the outside.
export function lipInside(x, y, z) {
  const [, , qz] = swing([x, y, z], -JAW.open);
  let i = 1; while (i < RIM.length - 1 && qz > RIM[i][2]) i++;
  const [a, b] = [RIM[i - 1], RIM[i]];
  return mix(a[0], b[0], clamp((qz - a[2]) / (b[2] - a[2]))) + 0.0030 - Math.abs(x);
}
export const headSdfLocal = (x, y, z) => headShape(x, y, z, true);
export const headShutSdf = (x, y, z) => headShape(x, y, z, false);          // as the photo map was made
// The skin before the mouth is cut into it, so the bake can tell lip from gum by depth.
export const headSolidSdf = (x, y, z) => { const [, qy, qz] = swing([x, y, z], -JAW.open); return smin(skullSdf(x, y, z), smin(jawSdf(x, qy, qz), lowerLipSdf(x, qy, qz), 0.008), 0.006); };
function skullSdf(x, y, z) {
  const ax = Math.abs(x);
  // Skull: long and fairly flat on top, with the eyes set high. Profile solved from the photos (tools/).
  let d = ell(x, y, z, 0, 0.005, -0.010, 0.056, 0.0495, 0.057);
  d = smin(d, ell(x, y, z, 0, 0.0135, 0.0235, 0.046, 0.0410, 0.0410), 0.026);      // forehead, high and full above the eyes
  d = smin(d, ell(ax, y, z, 0.036, 0.022, -0.030, 0.025, 0.024, 0.028), 0.03);     // where the ears grow
  d = smin(d, ell(x, y, z, 0, -0.014, 0.034, 0.045, 0.044, 0.044), 0.034);         // face
  d = smin(d, ell(ax, y, z, 0.0320, -0.034, 0.021, 0.0290, 0.040, 0.048), 0.034);    // cheeks
  d = smin(d, ell(ax, y, z, 0.0345, -0.027, 0.043, 0.0185, 0.026, 0.026), 0.014);  // and beside the muzzle, so his face runs straight down, not to a point
  d = smin(d, ell(ax, y, z, 0.0245, 0.0300, 0.0455, 0.0165, 0.0095, 0.0155), 0.02);  // brow, raised at the inner end
  // Muzzle: long, deep and blunt. The bridge slopes gently down to the nose.
  let m = cone(x, y, z, [0, -0.0215, 0.052], [0, -0.0270, 0.1215], 0.0335, 0.0245);
  m = smin(m, ell(ax, y, z, 0.0115, -0.0385, 0.1150, 0.0142, 0.0178, 0.0322), 0.014); // flews
  m = smin(m, ell(ax, y, z, 0.0165, -0.0405, 0.082, 0.0142, 0.0195, 0.036), 0.016);
  d = smin(d, m, 0.026);
  d = smax(d, -ell(x, y, z, 0, 0.034, 0.0755, 0.004, 0.012, 0.0125), 0.018);       // faint forehead furrow
  return d;
}
function headShape(x, y, z, open) {
  let d;
  if (open) {
    d = headSolidSdf(x, y, z);
    d = smax(d, -mouthSdf(x, y, z), 0.0024);
    if (z > 0.13 && y < -0.02) d += 0.0020 * Math.exp(-((lipEdge(x, y, z) / 0.0015) ** 2)) * ss(0, 0.002, mouthSdf(x, y, z));
  } else {
    d = smin(skullSdf(x, y, z), jawSdf(x, y, z), 0.006);
    d += 0.0020 * Math.exp(-((lipSdf(x, y, z) / 0.0015) ** 2));
  }
  // Eyelids: a shell over the eyeball with an almond opening.
  const [u, v, w] = eyeLocal(x, y, z);
  const er = Math.hypot(u, v, w);
  if (er < 0.04) {
    const k = EYE.size;
    d = smax(d, k * (0.0125 - Math.hypot(u + 0.0137, v * 0.8, w - 0.021)), 0.009);   // tear trough beside the inner corner
    d = smin(d, k * (er - 0.0131), 0.007);
    d = smax(d, -k * Math.max(almond(u, v), -w), 0.0018);
    d = Math.max(d, -k * (er - 0.012));
  }
  return d;
}
export function headSdf(x, y, z) {
  const h = worldToHead([x, y, z]);
  return headSdfLocal(h[0], h[1], h[2]) * HEAD_SCALE;
}
// Nose shape is authored in its own frame, then set to his measured position and size.
const NOSE = [0.99, 0.97, 1.0];
export const nosePoint = (x, y, z) => [x / NOSE[0], (y + 0.0178) / NOSE[1] - 0.0145, z - 0.0105];
// The nose without its nostrils: where fur must not grow.
export function noseHull(x, y, z) {
  [x, y, z] = nosePoint(x, y, z);
  return hull(x, y, z) * NOSE[1];
}
function hull(x, y, z) {
  const ax = Math.abs(x);
  let d = ell(x, y, z, 0, -0.0110, 0.1235, 0.0165, 0.0125, 0.0180);
  d = smin(d, ell(x, y, z, 0, -0.0085, 0.1300, 0.0115, 0.0080, 0.0125), 0.006);        // the top front corner leads
  d = smin(d, ell(ax, y, z, 0.0108, -0.0150, 0.1285, 0.0082, 0.0090, 0.0125), 0.006); // wings: broad above, tapering below
  d = smin(d, ell(x, y, z, 0, -0.0250, 0.1275, 0.0090, 0.0092, 0.0130), 0.009);        // blunt front
  return smax(d, 0.96 * (y - 0.0012) + 0.27 * (z - 0.1265) - 0.0022, 0.005);           // the bridge line carries over the top
}
// Teeth, seen between his lips. The lower ones are placed on the shut jaw and swing down with it.
export function teethSdf(x, y, z) {
  const ax = Math.abs(x), [, qy, qz] = swing([x, y, z], -JAW.open);
  let d = 1;
  const tooth = (px, py, pz, up, h, r, long = r) => {                       // a blunt peak: width across, length along the jaw
    const Y = up > 0 ? qy : y, Z = up > 0 ? qz : z, t = clamp(((Y - py) * up) / h), k = Math.sqrt(Math.max(0.004, 1 - t ** 1.35));
    if (Math.abs(Z - pz) > long * 2.5 || Math.abs(ax - px) > r * 3.5) return;
    d = Math.min(d, Math.max((Math.hypot((ax - px) / (r * k), (Z - pz - 0.0) / (long * k)) - 1) * r * k * 0.8, ((Y - py) * up - h), -(Y - py) * up - 0.007));
  };
  tooth(0.0150, -0.0520, 0.1105, 1, 0.0115, 0.0027, 0.0036);                       // lower canine
  for (const [px, pz] of [[0.0018, 0.1205], [0.0052, 0.1197], [0.0084, 0.1178]]) tooth(px, -0.0530, pz, 1, 0.0050, 0.0016, 0.0014);
  for (const [px, pz, h, l] of [[0.0166, 0.0990, 0.0040, 0.0028], [0.0177, 0.0910, 0.0056, 0.0042], [0.0188, 0.0810, 0.0070, 0.0050], [0.0200, 0.0690, 0.0092, 0.0066]]) tooth(px, -0.0472, pz, 1, h, 0.0027, l);   // low and broad, bigger towards the back
  tooth(0.0196, -0.0472, 0.0752, 1, 0.0052, 0.0024, 0.0034);
  for (const [px, pz, h, l] of [[0.0172, 0.1080, 0.0055, 0.0030], [0.0186, 0.0980, 0.0066, 0.0040], [0.0205, 0.0850, 0.0078, 0.0058]]) tooth(px, -0.0385, pz, -1, h, 0.0024, l);   // upper ones stay behind the lip
  return d;
}
export function noseSdf(px, py, pz) {
  const [x, y, z] = nosePoint(px, py, pz);
  const ax = Math.abs(x);
  let d = hull(x, y, z);
  d = smax(d, -ell(ax, y, z, 0.0088, -0.0165, 0.1430, 0.0048, 0.0044, 0.0080), 0.0025); // nostril
  d = smax(d, -ell(ax, y, z, 0.0148, -0.0192, 0.1360, 0.0058, 0.0016, 0.0085), 0.0018); // comma slit
  d = smax(d, -ell(x, y, z, 0, -0.0245, 0.1425, 0.0007, 0.0110, 0.0036), 0.0018);       // philtrum
  return d * NOSE[1];
}
export function fullSdf(x, y, z) {
  const b = bodySdf(x, y, z);
  return y > 0.5 && z > 0.12 ? smin(b, headSdf(x, y, z), 0.03) : b;
}
export function gradient(f, x, y, z, e = 0.0015) {
  const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
  const g = [a - b - c + d, -a - b + c + d, -a + b - c + d];
  const l = Math.hypot(g[0], g[1], g[2]) || 1;
  return [g[0] / l, g[1] / l, g[2] / l];
}
export { clamp };

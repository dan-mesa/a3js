// Sculpts one dog, grooms his coat, and writes public/dog/. Run by index.mjs, or: node bake/make.mjs wolfie
import './who.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import { mesh } from './surface.mjs';
import { bodySdf, headSdfLocal, noseSdf, noseHull, nosePoint, parts, lipEdge, mouthSdf, teethSdf, headSolidSdf, lipInside, eyeLocal, almond, onTail, HEAD_BOX, NOSE_BOX } from './sculpt.mjs';
import { occlusion, rand } from './groom.mjs';
import { tongueMesh, tongueColor } from './tongue.mjs';
import { weightsAt } from './skin.mjs';
import { DOG, headToWorld, headDirToWorld, jawWeight, shut, stretch, unstretch } from '../src/anatomy.js';
import { ss, mix, lerp3, mul, norm, fbm } from './math.mjs';

const { bodyColor, headColor, earColor, noseColor, SOCKET, UNDER, C } = await import(`./${DOG.id}/coat.mjs`), { groom, earMesh } = await import(`./${DOG.id}/groom.mjs`);
const SCALE = 1.0; // int16 covers +-1 m
const chunks = [], manifest = { scale: SCALE, buffers: {} };
if (DOG.segments) manifest.segments = DOG.segments;
let offset = 0;
function put(name, arr, size) {
  const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);
  manifest.buffers[name] = { offset, count: arr.length, type: arr.constructor.name, size };
  chunks.push(b); offset += b.length;
  const pad = (4 - (offset % 4)) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
}
const q16 = (v) => Math.max(-32767, Math.min(32767, Math.round((v / SCALE) * 32767)));
const u8 = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
const enc = (c) => u8(Math.sqrt(Math.max(0, c))); // gamma 2 keeps dark tones smooth

const RIGID = new Set(['nose', 'teeth', 'tongue', 'earL', 'earR']); // these follow the skull exactly
function putMesh(name, m, shade) {
  const n = m.pos.length / 3, pos = new Float32Array(m.pos), nrm = new Int8Array(n * 4), col = new Uint8Array(n * 4), bone = new Uint8Array(n * 4), wt = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const p = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], N = [m.nrm[i * 3], m.nrm[i * 3 + 1], m.nrm[i * 3 + 2]];
    const { c, ao, wet } = shade(p, N, i);
    for (let k = 0; k < 3; k++) { nrm[i * 4 + k] = Math.round(N[k] * 127); col[i * 4 + k] = enc(c[k]); }
    nrm[i * 4 + 3] = Math.round(ao * 127); col[i * 4 + 3] = u8(wet);
    const [b, w] = weightsAt(p, RIGID.has(name)); bone.set(b, i * 4); wt.set(w, i * 4);
  }
  put(`${name}.pos`, pos, 3); put(`${name}.nrm`, nrm, 4); put(`${name}.col`, col, 4); put(`${name}.bone`, bone, 4); put(`${name}.wt`, wt, 4);
  put(`${name}.idx`, new Uint32Array(m.idx), 1);
  console.log(name, n, 'vertices');
}
// How a point that moves with his ear says so, among the colours: 1 to 127 out of 255. 0 leaves it to where the point is.
const mark = (ear) => (ear === undefined ? 0 : (1 + Math.round(126 * ear)) / 255);
// Tongue and teeth are modelled on the measured face, then drawn out to the length of his own.
function toOwn(m) {
  if (DOG.muzzle[1] === 1) return m;
  for (let i = 0; i < m.pos.length; i += 3) {
    const p = [m.pos[i], m.pos[i + 1], m.pos[i + 2]], q = stretch(p), by = (stretch([p[0], p[1], p[2] + 0.001])[2] - q[2]) / 0.001, n = norm([m.nrm[i], m.nrm[i + 1], m.nrm[i + 2] / by]);
    for (let k = 0; k < 3; k++) { m.pos[i + k] = q[k]; m.nrm[i + k] = n[k]; }
  }
  return m;
}
function toWorld(m) {
  for (let i = 0; i < m.pos.length; i += 3) {
    const p = headToWorld([m.pos[i], m.pos[i + 1], m.pos[i + 2]]), n = headDirToWorld([m.nrm[i], m.nrm[i + 1], m.nrm[i + 2]]);
    for (let k = 0; k < 3; k++) { m.pos[i + k] = p[k]; m.nrm[i + k] = n[k]; }
  }
  return m;
}
console.time(DOG.id);
const body = mesh(bodySdf, [-0.2, -0.01, -0.64], [0.2, 0.82, 0.4], 0.0095);
const head = mesh(headSdfLocal, ...HEAD_BOX, 0.0023);
const nose = mesh(noseSdf, ...NOSE_BOX, 0.0011);

const hairs = groom(body, head);

putMesh('body', body, (p, n) => {
  const d = parts(...p), leg = Math.min(...d.legs);
  const part = d.tail < Math.min(d.torso, leg) && onTail(p) ? 'tail' : leg < Math.min(d.torso, d.neck) - 0.004 && p[1] < 0.4 ? 'leg' : 'torso';
  let c = mul(bodyColor(p, n, part, 0.5, 0.4), p[1] < 0.2 ? 0.75 : UNDER), wet = 0;
  if (p[1] < 0.012) c = C.nose;
  if (part === 'tail') wet = 1; // the body never shines, so this channel marks what wags
  return { c, ao: Math.max(occlusion(p, n) * 0.8, UNDER - 0.5), wet };
});
const hp = head.pos.slice(), hn = head.nrm.slice();
putMesh('head', toWorld(head), (p, n, i) => {
  const at = [hp[i * 3], hp[i * 3 + 1], hp[i * 3 + 2]], h = unstretch(at), N = [hn[i * 3], hn[i * 3 + 1], hn[i * 3 + 2]];
  const edge = lipEdge(...h), hs = shut(h), jaw = jawWeight(h[1], h[2]);
  let c = mul(headColor(hs, N, 0.5, 0.45, hs, edge), 0.72), wet = 0, ao = occlusion(p, n);
  const [u, v, w] = eyeLocal(...h), er = Math.hypot(u, v, w);
  if (er < 0.022 && w > 0) {
    c = lerp3(c, C.dark, 0.85 * ss(SOCKET[0], SOCKET[1], er));
    const rim = ss(0.0042, 0.0020, almond(u, v));
    c = lerp3(c, lerp3(lerp3(C.rim, C.lid, ss(0.0004, 0.0020, almond(u, v))), C.pink, 0.22 * ss(-0.006, -0.0095, u) * ss(0.0032, 0.0012, almond(u, v))), rim); wet = rim * 0.1; ao = Math.max(ao, 0.6);
  }
  c = lerp3(c, C.throat, ss(0.0015, -0.0005, noseHull(...at)));        // seen only through his nostrils
  // Dark lips, then wet pink gum with a few dark blotches, fading to black at the back of his throat.
  const lip = ss(mix(0.0030, 0.0046, jaw), mix(0.0010, 0.0026, jaw), edge);
  c = lerp3(c, C.lipDark, lip * 0.9); wet = Math.max(wet, lip * 0.16);
  if (h[1] < -0.022 && mouthSdf(...h) < 0.002) {
    const e = fbm(h, 120, 3, 51), inner = jaw * ss(-0.0005, 0.0030, lipInside(...h) + e * 0.0012);
    const gum = Math.max(inner, ss(0.0016, 0.0052, -headSolidSdf(...h) + e * 0.0016));
    c = lerp3(c, mul(lerp3(C.gum, C.lipDark, 0.55 * ss(0.18, 0.42, e)), 1 + 0.25 * e), gum);
    c = lerp3(c, C.cheekIn, 0.8 * ss(0.080, 0.056, h[2]) * mix(1, 0.35, jaw) * gum);                                    // the corners are dark, as in the photos
    c = lerp3(c, C.throat, ss(0.060, 0.022, h[2]) * gum);
    wet = Math.max(wet, 0.5 * gum); ao = mix(ao, Math.max(ao, mix(0.08, 0.58, ss(0.045, 0.095, h[2])) * mix(0.75, 1, jaw)), gum);
  }
  return { c, ao, wet };
});
const tongue = tongueMesh(), tuv = tongue.uv, tp = tongue.pos.slice();
putMesh('tongue', toWorld(toOwn(tongue)), (p, n, i) => {
  const [t, u, v] = [tuv[i * 3], tuv[i * 3 + 1], tuv[i * 3 + 2]];
  return { c: tongueColor([tp[i * 3], tp[i * 3 + 1], tp[i * 3 + 2]], t, u, v), ao: mix(0.30, 1, ss(0.18, 0.58, t)) * mix(occlusion(p, n), 1, 0.55), wet: t }; // this channel says how far along the tongue we are
});
const teeth = mesh(teethSdf, [-0.030, -0.092, 0.050], [0.030, -0.034, 0.130], 0.00085), tooth = teeth.pos.slice();
putMesh('teeth', toWorld(toOwn(teeth)), (p, n, i) => {
  const [x, y, z] = [tooth[i * 3], tooth[i * 3 + 1], tooth[i * 3 + 2]], e = fbm([x, y, z], 300, 2, 5);
  return { c: mul(lerp3(C.tooth, C.gold, 0.12 + 0.12 * e), mix(0.65, 1, ss(0.06, 0.11, z))), ao: mix(0.55, 0.85, ss(0.06, 0.12, z)), wet: 0.4 };
});
const np = nose.pos.slice();
putMesh('nose', toWorld(nose), (p, n, i) => {
  const { c, dark } = noseColor(nosePoint(np[i * 3], np[i * 3 + 1], np[i * 3 + 2]));
  return { c, ao: 1 - 0.75 * dark, wet: 0.24 * (1 - dark) };
});
for (const [name, s] of [['earL', 1], ['earR', -1]]) {
  const m = earMesh(s), uv = m.uv, raw = m.pos.slice();
  putMesh(name, toWorld(m), (p, n, i) => {
    const [t, side, f] = [uv[i * 3], uv[i * 3 + 1], uv[i * 3 + 2]];
    let c = mul(earColor(t, side, f > 0, 0.5, 0.4, [raw[i * 3], raw[i * 3 + 1], raw[i * 3 + 2]]), 0.85);
    if (f < 0) c = lerp3(c, mul(C.pink, 0.55), 0.35 * ss(0.6, 0.1, t));
    return { c, ao: 0.9, wet: mark(m.ear?.[i]) };
  });
}

// Hairs, shuffled so that any prefix is an even thinning of the coat.
function putHairs(name, list) {
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  const n = list.length, P = new Int16Array(n * 16), col = new Uint8Array(n * 4), nrm = new Int8Array(n * 4), skin = new Uint8Array(n * 8);
  list.forEach((h, i) => {
    const [a, b, c, d] = h.pts;
    // Bezier handles so the curve passes through the grown points.
    const b1 = [0, 1, 2].map((k) => (-5 * a[k] + 18 * b[k] - 9 * c[k] + 2 * d[k]) / 6);
    const b2 = [0, 1, 2].map((k) => (2 * a[k] - 9 * b[k] + 18 * c[k] - 5 * d[k]) / 6);
    const extra = [h.width * 100, h.rnd, h.L, h.soft];
    [a, b1, b2, d].forEach((v, k) => { for (let m = 0; m < 3; m++) P[(i * 4 + k) * 4 + m] = q16(v[m]); P[(i * 4 + k) * 4 + 3] = q16(extra[k]); });
    for (let m = 0; m < 3; m++) { col[i * 4 + m] = enc(h.col[m]); nrm[i * 4 + m] = Math.round(h.n[m] * 127); }
    col[i * 4 + 3] = h.tail ? 255 : u8(mark(h.ear)); nrm[i * 4 + 3] = Math.round(h.ao * 127);
    const [bones, share] = weightsAt(a, h.head); skin.set(bones, i * 8); skin.set(share, i * 8 + 4);
  });
  put(`${name}.pts`, P, 4); put(`${name}.col`, col, 4); put(`${name}.nrm`, nrm, 4); put(`${name}.skin`, skin, 4);
  console.log(name, n, 'hairs');
}
putHairs('long', hairs.filter((h) => h.L >= 0.024));
putHairs('short', hairs.filter((h) => h.L < 0.024));

mkdirSync('public/dog', { recursive: true });
writeFileSync(`public/dog/${DOG.id}.bin`, Buffer.concat(chunks));
writeFileSync(`public/dog/${DOG.id}.json`, JSON.stringify(manifest, null, 1));
console.timeEnd(DOG.id);
console.log(DOG.id, (offset / 1e6).toFixed(1), 'MB');

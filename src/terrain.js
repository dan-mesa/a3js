// The lie of the endless land: its height, where it is lush or dry, where flowers and trees grow. Everything is a function of
// place, so nothing is stored and the same spot always looks the same. The hills are sums of waves whose lengths never line up,
// worked out alike here (for his paws) and in the shaders (for the ground and grass).
import * as THREE from 'three';
import { lie, kept, uLand, uVale, centreVale, VALE_GLSL } from './vale.js';

const TAU = Math.PI * 2, rad = Math.PI / 180;
export const HUE_TILE = 200;   // metres the ground's colour map covers before it repeats
// The GPU only has 32-bit numbers, too coarse for his coat once he is a kilometre out. So the scene is drawn around an origin that
// jumps after him in steps of SHIFT, and everything that repeats (colours, gusts, matted stems) repeats a whole number of times in it.
export const SHIFT = 200;
export const origin = { x: 0, z: 0 };

// Length and compass direction (degrees) of each wave, how high it is, and where it starts. The first two bend the others.
const WAVES = [[337, 24, 4.4, 0.6], [211, 108, 2.9, 2.1], [127, 161, 1.25, 4.0], [83, 63, 0.72, 1.2], [47, 131, 0.27, 5.1], [23.3, 17, 0.085, 0.4], [14.1, 82, 0.036, 2.7],
  [283, 71, 0, 1.9], [167, 146, 0, 3.3], [127, 71, 0, 3.6], [83, 15, 0, 1.3], [53, 128, 0, 0.7], [31, 49, 0, 5.2], [17.3, 99, 0, 1.8]].map(([length, turn, high, start]) => ({ kx: Math.sin(turn * rad) * TAU / length, kz: Math.cos(turn * rad) * TAU / length, start, high }));
const HILLS = 7, sine = (w, x, z, bend = 0) => Math.sin(w.kx * x + w.kz * z + w.start + bend);

// The waves alone, and then with what was shaped by hand round the place he sets out from (vale.js).
export function waves(x, z) {
  const a = sine(WAVES[0], x, z), b = sine(WAVES[1], x, z), bend = a * 1.3 - b * 0.9;
  let h = a * WAVES[0].high + b * WAVES[1].high;
  for (let i = 2; i < HILLS; i++) h += sine(WAVES[i], x, z, bend) * WAVES[i].high;
  return h;
}
export const height = (x, z) => waves(x, z) + lie(x, z, waves);
export const slope = (x, z, e = 0.2) => ({ x: (height(x + e, z) - height(x - e, z)) / (2 * e), z: (height(x, z + e) - height(x, z - e)) / (2 * e) });

// How high the leafy tops of the deepest grass stand, in metres: over his head, and just under his eyes at the top of a jump
// (1.10 m from a standstill, 1.28 m at a run). A few seed heads stand taller.
export const TALL = 1.05;
// The show ring (ring.js) is mown out of it, as far as `r` metres from its middle.
export const MOWN = { x: 3708, z: 3988, r: 33 };
// So is the field where discs are thrown (throw.js).
export const CUT = { x: 5000, z: -2000, r: 54 };
// Lost Bramble (search.js) is played where it grows thick, as far as `r` metres from here, and its toy lies in a small gap in it, which moves (r is 0 for none).
export const GROWN = { x: -3000, z: -1375, r: 72 }, NEST = { x: 0, z: 0, r: 0 };
// The picnic (picnic.js): a lawn as far as `r` metres from here, walled in by tall grass `band` metres deep, with clumps of it to hide in: [across, along, radius], from the middle.
// Nothing grows under the rug, which is turned by `turn` and reaches `wide` and `long` metres from the middle.
export const LAWN = { x: -480, z: 3800, r: 21, band: 10, turn: 0.35, wide: 1.42, long: 1.18 };
export const CLUMPS = [[3.4, 7.6, 1.9], [-6.6, 4.4, 2.0], [-3.2, -7.4, 1.9], [7.4, -3.2, 2.0], [10.4, 6.5, 2.4], [0.9, 13.9, 2.5], [-9.5, 11.0, 2.3], [-13.9, 1.4, 2.5], [-10.3, -9.0, 2.4], [0.5, -14.2, 2.6], [10.8, -10.1, 2.4], [15.1, -1.3, 2.2]];
// How far to either side of straight ahead a goose sees, in radians (picnic.js, and its light on the grass in field.js).
export const VIEW = 0.56;
// He sets out from the middle of a circle of `n` hollow logs (hollow.js), `r` metres away and evenly spaced. `turn` is the heading of the first, chosen so that
// the logs lie along their slopes and not across them. All of it is tall grass but for a clearing round him (`start`) and round each log (`glade`), and a path to each,
// `path` metres from its middle to its edge, which snakes up to about `bend` metres to either side.
export const ROUND = { x: 9, z: 12, r: 50, n: 6, turn: 3.40, glade: 8, start: 5.5, path: 1.7, bend: 1.9 };
// How far to one side the middle of path `k` is, `along` metres out. No two snake alike, and each sets out and arrives straight.
export const snake = (along, k) => { const u = along / ROUND.r * Math.PI, w = k * 2.4 + 0.9; return ROUND.bend * (Math.sin(u * 2) * Math.cos(w) + Math.sin(u * 3) * Math.sin(w)) * THREE.MathUtils.smoothstep(along, 3, 14) * THREE.MathUtils.smoothstep(ROUND.r - along, 4, 12); };
// How many metres a place is outside the clearings and paths; 0 or less is within them.
export function beyond(x, z) {
  const dx = x - ROUND.x, dz = z - ROUND.z, d = Math.hypot(dx, dz); if (d > ROUND.r + ROUND.glade + 4) return 9;
  const step = TAU / ROUND.n, a = Math.atan2(dx, dz) - ROUND.turn, k = Math.floor(a / step + 0.5), b = a - step * k, along = d * Math.cos(b), across = d * Math.sin(b);
  return Math.min(d - ROUND.start, Math.hypot(along - ROUND.r, across) - ROUND.glade, along < ROUND.r ? Math.abs(across - snake(along, ((k % ROUND.n) + ROUND.n) % ROUND.n)) - ROUND.path : 9);
}
// How deep the grass is round the picnic, at a place so far from the middle of its lawn. Clumps and wall have ragged edges.
function laid(x, z) {
  const rag = 0.30 * Math.sin(1.7 * x + 0.9 * z) + 0.22 * Math.sin(2.9 * z - 1.3 * x + 2), q = Math.hypot(x, z); let out = q - LAWN.r; for (const [a, b, r] of CLUMPS) out = Math.max(out, r - Math.hypot(x - a, z - b));
  return THREE.MathUtils.smoothstep(out + rag, -0.35, 0.65) * THREE.MathUtils.clamp((LAWN.r + LAWN.band - q) / 3, 0, 1);
}
// How deep the grass is, 0 (cropped meadow) to 1 (TALL). Stands a few dozen metres across, with ragged edges.
export function deep(x, z) {
  const k = kept(x, z, waves); return k < 0 ? Math.max(-k, wilds(x, z)) : k >= 1 ? 0 : wilds(x, z) * (1 - k);
}
function wilds(x, z) {
  const far = Math.hypot(x - MOWN.x, z - MOWN.z) - MOWN.r; if (far <= 0) return 0;
  const cut = Math.hypot(x - CUT.x, z - CUT.z) - CUT.r; if (cut <= 0) return 0;
  const lx = x - LAWN.x, lz = z - LAWN.z, lawn = Math.hypot(lx, lz), walled = lawn < LAWN.r + LAWN.band ? laid(lx, lz) : 0; if (lawn < LAWN.r + 1) return walled;
  const w = (i, bend = 0) => sine(WAVES[i], x, z, bend), b = w(10), thick = THREE.MathUtils.clamp((GROWN.r - Math.hypot(x - GROWN.x, z - GROWN.z)) / 14, 0, 1), gap = NEST.r > 0 ? THREE.MathUtils.smoothstep(Math.hypot(x - NEST.x, z - NEST.z), NEST.r, NEST.r + 0.7) : 1;
  const round = THREE.MathUtils.smoothstep(ROUND.r + 1 + 2 * w(12) + 1.5 * w(13) - Math.hypot(x - ROUND.x, z - ROUND.z), 0, 4);      // the circle he sets out from, with a ragged edge
  return Math.max(walled, round, THREE.MathUtils.smoothstep(0.60 * w(9, 1.5 * b) + 0.36 * w(11, 1.2 * b) + 0.13 * w(12) + 0.10 * w(13) + thick, 0.10, 0.88)) * Math.min(1, far / 1.5) * Math.min(1, cut / 1.5) * THREE.MathUtils.clamp(beyond(x, z) / 1.5, 0, 1) * gap;
}

const uWave = { value: WAVES.map(() => new THREE.Vector4()) }, uGustPhase = { value: new THREE.Vector2() }, uMown = { value: new THREE.Vector3(0, 0, MOWN.r) }, uCut = { value: new THREE.Vector3(0, 0, CUT.r) }, uGrown = { value: new THREE.Vector3(0, 0, GROWN.r) }, uNest = { value: new THREE.Vector3() }, uCircle = { value: new THREE.Vector2() }, uLawn = { value: new THREE.Vector2() };
export const TERRAIN = { uLand, uVale, uWave, uGustPhase, uMown, uCut, uGrown, uNest, uCircle, uLawn };
// Call after moving NEST, so that the shaders know.
export const settleNest = () => uNest.value.set(NEST.x - origin.x, NEST.z - origin.z, NEST.r);
const turnsOf = (x) => x - TAU * Math.floor(x / TAU);
// Keeps the origin within reach of him. Returns true when it has moved.
export function centreOn(x, z, reach = 300, force = false) {
  if (!force && Math.abs(x - origin.x) < reach && Math.abs(z - origin.z) < reach) return false;
  origin.x = Math.round(x / SHIFT) * SHIFT; origin.z = Math.round(z / SHIFT) * SHIFT;
  WAVES.forEach((w, i) => uWave.value[i].set(w.kx, w.kz, turnsOf(w.start + w.kx * origin.x + w.kz * origin.z), w.high));
  uMown.value.x = MOWN.x - origin.x; uMown.value.y = MOWN.z - origin.z; uGrown.value.x = GROWN.x - origin.x; uGrown.value.y = GROWN.z - origin.z; settleNest();
  uCircle.value.set(ROUND.x - origin.x, ROUND.z - origin.z); uCut.value.x = CUT.x - origin.x; uCut.value.y = CUT.z - origin.z; uLawn.value.set(LAWN.x - origin.x, LAWN.z - origin.z);
  centreVale(origin); uGustPhase.value.set(turnsOf(origin.x * 1.7 + origin.z * 1.1), turnsOf(origin.x * 3.1 - origin.z * 2.3));
  return true;
}
centreOn(0, 0, 0, true);

export const TERRAIN_GLSL = /* glsl */ `
#ifndef HILLS
#define HILLS
${VALE_GLSL}uniform vec4 uWave[${WAVES.length}]; uniform vec3 uMown, uCut, uGrown, uNest; uniform vec2 uCircle, uLawn;
float wave(int i, vec2 p, float bend){ return sin(dot(uWave[i].xy,p)+uWave[i].z+bend); }
float height(vec2 p){ // the same hills as height() in terrain.js
  float a=wave(0,p,0.), b=wave(1,p,0.), bend=a*1.3-b*.9, h=a*uWave[0].w+b*uWave[1].w;
  for(int i=2;i<${HILLS};i++) h+=wave(i,p,bend)*uWave[i].w;
  return h+landAt(p).x; }
float wild(vec2 p){ return smoothstep(-.9,1.1,wave(7,p,1.7*wave(8,p,0.))); }      // 0 lush, 1 dry and golden
float bloom(vec2 p){ float a=wave(8,p,2.1*wave(3,p,0.)); return .07+.93*smoothstep(-.35,.85,a); } // share of the daisies that grow here
float beyond(vec2 p){ p-=uCircle; float d=length(p); if(d>${(ROUND.r + ROUND.glade + 4).toFixed(1)}) return 9.;   // the same as beyond() and snake() in terrain.js
  float s=${(TAU / ROUND.n).toFixed(6)}, a=atan(p.x,p.y)-${ROUND.turn.toFixed(4)}, k=floor(a/s+.5); a-=s*k; vec2 q=d*vec2(cos(a),sin(a));
  float u=q.x*${(Math.PI / ROUND.r).toFixed(6)}, w=mod(k+.5,${ROUND.n.toFixed(1)})*2.4-.3, side=${ROUND.bend.toFixed(2)}*(sin(u*2.)*cos(w)+sin(u*3.)*sin(w))*smoothstep(3.,14.,q.x)*smoothstep(4.,12.,${ROUND.r.toFixed(1)}-q.x);
  return min(min(d-${ROUND.start.toFixed(1)},length(q-vec2(${ROUND.r.toFixed(1)},0.))-${ROUND.glade.toFixed(1)}),q.x<${ROUND.r.toFixed(1)}?abs(q.y-side)-${ROUND.path.toFixed(2)}:9.); }
const vec3 CLUMP[${CLUMPS.length}]=vec3[${CLUMPS.length}](${CLUMPS.map((c) => `vec3(${c.map((n) => n.toFixed(2)).join(',')})`).join(',')});
float laid(vec2 p, float q){ float o=q-${LAWN.r.toFixed(1)}; for(int i=0;i<${CLUMPS.length};i++) o=max(o,CLUMP[i].z-distance(p,CLUMP[i].xy));      // the same as laid() in terrain.js
  return smoothstep(-.35,.65,o+.30*sin(1.7*p.x+.9*p.y)+.22*sin(2.9*p.y-1.3*p.x+2.))*clamp((${(LAWN.r + LAWN.band).toFixed(1)}-q)/3.,0.,1.); }
bool underRug(vec2 p){ p-=uLawn; if(dot(p,p)>4.) return false; p=abs(vec2(p.x*${Math.cos(LAWN.turn).toFixed(5)}-p.y*${Math.sin(LAWN.turn).toFixed(5)},p.x*${Math.sin(LAWN.turn).toFixed(5)}+p.y*${Math.cos(LAWN.turn).toFixed(5)})); return p.x<${LAWN.wide.toFixed(2)}&&p.y<${LAWN.long.toFixed(2)}; }
float meadowDeep(vec2 p){ float b=wave(10,p,0.); return clamp(beyond(p)/1.5,0.,1.)*clamp((distance(p,uMown.xy)-uMown.z)/1.5,0.,1.)*clamp((distance(p,uCut.xy)-uCut.z)/1.5,0.,1.)*max(smoothstep(0.,4.,${(ROUND.r + 1).toFixed(1)}+2.*wave(12,p,0.)+1.5*wave(13,p,0.)-distance(p,uCircle)),smoothstep(.10,.88,.60*wave(9,p,1.5*b)+.36*wave(11,p,1.2*b)+.13*wave(12,p,0.)+.10*wave(13,p,0.)+clamp((uGrown.z-distance(p,uGrown.xy))/14.,0.,1.)))*(uNest.z>0.?smoothstep(uNest.z,uNest.z+.7,distance(p,uNest.xy)):1.); } // the same as deep() in terrain.js
float wilds(vec2 p){ vec2 l=p-uLawn; float q=length(l); if(q>${(LAWN.r + LAWN.band).toFixed(1)}) return meadowDeep(p); float w=laid(l,q); return q<${(LAWN.r + 1).toFixed(1)}?w:max(w,meadowDeep(p)); }
float deep(vec2 p){ float k=landAt(p).z; return k<0.?max(-k,wilds(p)):k>=1.?0.:wilds(p)*(1.-k); }
#endif
`;

// ---- where things grow ---------------------------------------------------
export const hash = (i, j, k = 0) => { let h = Math.imul(i | 0, 374761393) ^ Math.imul(j | 0, 668265263) ^ Math.imul(k | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const smooth = (t) => t * t * (3 - 2 * t);
function noise(x, z, k) {
  const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j);
  return (hash(i, j, k) * (1 - u) + hash(i + 1, j, k) * u) * (1 - v) + (hash(i, j + 1, k) * (1 - u) + hash(i + 1, j + 1, k) * u) * v;
}
// How wooded a place is, 0 to 1. Mostly open meadow, with copses, and the odd larger wood.
export function woods(x, z) {
  const n = noise(x / 74, z / 74, 1) * 0.62 + noise(x / 31 + 9.3, z / 31, 2) * 0.38, big = noise(x / 390, z / 390, 3);
  return THREE.MathUtils.smoothstep(n + (big - 0.5) * 0.28, 0.60, 0.74);
}

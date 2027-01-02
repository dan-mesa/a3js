// Hollow logs, big enough to run through. Trotting into one in the meadow takes him to a game: the sheepfold (herd.js), the show ring (ring.js), the runaway kite (chase.js), the long throw (throw.js), Lost Bramble (search.js) or the picnic (picnic.js), and back again.
// This says where they lie, what their walls stop and what light gets in. log.js draws them. They are a function of place, like everything here,
// and lie all over the meadow, so there is always one within a few hundred metres. Where he sets out, there is one for each game in a circle around him.
import { SUN_DIR } from './shared.js';
import { ROUND, height, deep, slope, woods, hash } from './terrain.js';

const { sin, cos, hypot, abs, max, min, sqrt, exp, sign, PI } = Math, clamp = (x, a, b) => min(b, max(a, x)), ramp = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
// Metres: half its length, the radius of the hole and of the outside, and how high its middle is. The rest of it is sunk in the ground.
export const LOG = { half: 3.5, hole: 1.30, outer: 1.60, up: 0.80 };
const IN = sqrt(LOG.hole ** 2 - LOG.up ** 2), OUT = sqrt(LOG.outer ** 2 - LOG.up ** 2);          // half as wide as its floor, and as it is outside, at the ground
export const SIGN = { along: LOG.half + 0.75, aside: 1.85 };                                       // a signpost stands by each end, on the right as he comes up to it

// `game` is where it leads, by its name in games.js, and what its kite and signposts show. A log without one is only a tunnel: no kite, no signposts.
export function lay(x, z, heading, game = null) {
  const s = sin(heading), c = cos(heading), g = slope(x, z, LOG.half), tilt = g.x * s + g.z * c;
  return { x, z, heading, game, s, c, y: height(x, z), tilt, get sun() { const S = SUN_DIR, along = S.x * s + S.z * c; return { along, across: S.x * c - S.z * s, up: S.y - tilt * along }; } };         // `sun` is where the sun is now, from inside
}
// A place as seen from the log: how far along it from the middle, and how far across.
export const within = (h, x, z) => { const dx = x - h.x, dz = z - h.z; return { along: dx * h.s + dz * h.c, across: dx * h.c - dz * h.s }; };
export const spot = (h, along, across = 0) => ({ x: h.x + h.s * along + h.c * across, z: h.z + h.c * along - h.s * across });

// ---- where they lie -----------------------------------------------------------------
export const OPEN = { x: ROUND.x, z: ROUND.z, heading: ROUND.turn };            // where the game opens: facing down the first path and the longest view, the sun over his shoulder
// Around him as he sets out, one for each game, evenly spaced and end on to him (ROUND in terrain.js, whose `n` must be the number of games).
// Past FAR metres from there, one in every square of CELL metres, on gentle open ground. Neighbouring squares lead to different games.
const CELL = 300, FAR = 300, LEADS = ['herd', 'ring', 'kite', 'throw', 'bramble', 'picnic'], cells = new Map(), cellOf = (x) => Math.floor(x / CELL);
const CIRCLE = LEADS.map((game, i) => { const a = ROUND.turn + i * PI * 2 / ROUND.n; return lay(OPEN.x + sin(a) * ROUND.r, OPEN.z + cos(a) * ROUND.r, a, game); });
function fits(x, z, heading) {
  for (const r of [0, 4, 9]) for (let k = 0; k < (r ? 8 : 1); k++) { const X = x + sin(k * PI / 4) * r, Z = z + cos(k * PI / 4) * r; if (deep(X, Z) > 0.01 || woods(X, Z) > 0.02) return false; }
  const g = slope(x, z, 3); return abs(g.x * cos(heading) - g.z * sin(heading)) < 0.05 && abs(g.x * sin(heading) + g.z * cos(heading)) < 0.12;
}
const leads = (i, j) => { const n = LEADS.length, k = i + 2 * j; return LEADS[((k % n) + n) % n]; };
function inCell(i, j) {
  const key = `${i},${j}`; if (cells.has(key)) return cells.get(key); let found = null;
  for (let k = 0; k < 90 && !found; k++) { const x = (i + 0.14 + 0.72 * hash(i, j, 40 + k * 3)) * CELL, z = (j + 0.14 + 0.72 * hash(i, j, 41 + k * 3)) * CELL, a = hash(i, j, 42 + k * 3) * PI * 2; if (hypot(x - OPEN.x, z - OPEN.z) > FAR && fits(x, z, a)) found = lay(x, z, a, leads(i, j)); }
  if (cells.size > 900) cells.clear(); cells.set(key, found); return found;
}
// The nearest few to a place, nearest first, each with how far off it is. Given a game, only those that lead to it.
export function nearest(x, z, n = 1, game = null) {
  const out = CIRCLE.filter((h) => !game || h.game === game).map((h) => ({ h, d: hypot(h.x - x, h.z - z) })), i = cellOf(x), j = cellOf(z);
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) { const h = inCell(a, b); if (h && (!game || h.game === game)) out.push({ h, d: hypot(h.x - x, h.z - z) }); }
  return out.sort((p, q) => p.d - q.d).slice(0, n);
}

// ---- what it stops ----------------------------------------------------------------------
// Pushes a round thing out of its walls: { gap, x, z }, or null. He may go through the middle.
export function walls(h, x, z, r) {
  const { along, across } = within(h, x, z); if (abs(along) > LOG.half + 3 || abs(across) > 4) return null;
  const mid = (IN + OUT) / 2, thick = (OUT - IN) / 2, back = (gap, a, b) => ({ gap, x: a * h.s + b * h.c, z: a * h.c - b * h.s });
  const e = sign(along) || 1, pa = along - e * SIGN.along, pb = across - signSide(e), p = hypot(pa, pb); if (h.game && p < r + 0.05) return back(r + 0.05 - p, pa / (p || 1), pb / (p || 1));
  const a = along - clamp(along, -LOG.half, LOG.half), b = across - (across < 0 ? -mid : mid), d = hypot(a, b) || 1e-6, gap = thick + r - d; return gap > 0 ? back(gap, a / d, b / d) : null;
}
export const signSide = (end) => end * SIGN.aside;                                              // across, for the post at that end (1 or -1)
// For sheep it is solid. They have more sense than to go in with him behind them.
export function solid(h, x, z, r) {
  const { along, across } = within(h, x, z), a = abs(along) - LOG.half - 0.2, b = abs(across) - OUT; if (a > r || b > r) return null; let na = sign(along) || 1, nb = sign(across) || 1, gap;
  if (a > 0 && b > 0) { const d = hypot(a, b); gap = r - d; if (gap <= 0) return null; na *= a / d; nb *= b / d; } else if (a > b) { gap = r - a; nb = 0; } else { gap = r - b; na = 0; }
  return { gap, x: na * h.s + nb * h.c, z: na * h.c - nb * h.s };
}

// ---- the light inside ---------------------------------------------------------------------
// The share of the sun and of the sky that reaches a place `y` metres off the ground. The same as logLight() below.
export function light(h, x, z, y = 0.4) {
  const { along, across } = within(h, x, z); if (abs(along) > 18 || abs(across) > 12) return { sun: 1, sky: 1 };
  const { sun: s } = h, R = 1.45, v = y - LOG.up, A = s.across ** 2 + s.up ** 2, B = (across * s.across + v * s.up) / A, near = hypot(across - s.across * B, v - s.up * B), root = sqrt(max(0, R * R - near * near) / A);
  const hit = (t) => (t > 0.02 ? ramp(LOG.half + 0.15, LOG.half - 0.15, abs(along + s.along * t)) : 0), inside = ramp(1.45, 1.25, hypot(across, v));
  return { sun: 1 - ramp(R, R - 0.15, near) * max(hit(-B - root), hit(root - B)), sky: 1 - inside * (1 - 0.05 - 0.95 * exp(-max(0, LOG.half - abs(along) + 0.1) * 0.75)) };
}
const f = (x) => x.toFixed(3);
export const LOG_GLSL = /* glsl */ `
uniform vec4 uLog, uLogSun; // the nearest hollow log: x, z, sine and cosine of the way it points; then where the sun is as seen from inside it, and 1 if there is one
vec2 inLog(vec2 p){ p-=uLog.xy; return vec2(p.x*uLog.z+p.y*uLog.w, p.x*uLog.w-p.y*uLog.z); }   // along it and across
// Sun and sky left at q (along, across, up): the ray to the sun may meet the wall going in, or coming out.
vec2 logLight(vec3 q, vec3 s){
  if(abs(q.x)>18.||abs(q.y)>12.) return vec2(1.);
  vec2 o=vec2(q.y,q.z-${f(LOG.up)}); float A=dot(s.yz,s.yz), B=dot(o,s.yz)/A, near=length(o-s.yz*B), root=sqrt(max(0.,2.1025-near*near)/A);
  vec2 t=vec2(-B-root,root-B), hit=step(.02,t)*smoothstep(vec2(${f(LOG.half + 0.15)}),vec2(${f(LOG.half - 0.15)}),abs(q.x+s.x*t));
  float inside=smoothstep(1.45,1.25,length(o)), deepIn=${f(LOG.half)}-abs(q.x), base=smoothstep(1.2,.0,abs(q.y)-${f(OUT)})*smoothstep(-.6,.3,deepIn)*smoothstep(1.,.0,q.z);
  return vec2(1.-smoothstep(1.45,1.30,near)*max(hit.x,hit.y), (1.-inside*.95*(1.-exp(-max(0.,deepIn+.1)*.75)))*(1.-.45*base)); }
// Bare earth, 0 to 1: the floor inside, and the path trodden up to each end.
float worn(vec2 p){
  if(uLogSun.w<.5) return 0.; vec2 q=inLog(p); float a=abs(q.x)-${f(LOG.half)}; if(a>7.||abs(q.y)>2.4) return 0.;
  float n=vnoise(q*3.7+40.)*.6+vnoise(q*11.+7.)*.4; return a<0.?smoothstep(1.52,1.30,abs(q.y)):smoothstep(.12,-.30,abs(q.y+sin(a*.9)*.22*a*.2)-mix(1.15,.42,sat(a/4.5))+(n-.5)*.75)*smoothstep(6.5,2.,a+n*2.); }
`;

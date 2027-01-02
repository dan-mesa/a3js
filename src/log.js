// Draws the hollow logs of hollow.js: bark, moss, ivy and toadstools, a painted signpost at each end, and the kite that flies over each of
// them, to be seen from far off. Signposts and kite show what the log leads to: a sheep, a hurdle, a kite, a disc, a ram or a string of sausages. Everything is built from numbers when the game opens.
import * as THREE from 'three';
import { COMMON, U } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { height, origin, hash } from './terrain.js';
import { own, endless } from './world.js';
import { LOG, SIGN, signSide, nearest } from './hollow.js';

const { lerp, smoothstep, clamp } = THREE.MathUtils, { sin, cos, hypot, abs, min, max, PI } = Math, TAU = PI * 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4);
let seed = 77; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, some = (a, b) => a + (b - a) * rand();
const { half: HALF, hole: HOLE, outer: OUTER, up: UP } = LOG;
const soft = (t) => t * t * (3 - 2 * t);
function n3(x, y, z, k = 0) {
  const i = Math.floor(x), j = Math.floor(y), l = Math.floor(z), u = soft(x - i), v = soft(y - j), w = soft(z - l), h = (a, b, c) => hash(i + a, j + b, (l + c) * 57 + k);
  return lerp(lerp(lerp(h(0, 0, 0), h(1, 0, 0), u), lerp(h(0, 1, 0), h(1, 1, 0), u), v), lerp(lerp(h(0, 0, 1), h(1, 0, 1), u), lerp(h(0, 1, 1), h(1, 1, 1), u), v), w);
}

// ---- the log ---------------------------------------------------------------------------
// Built lying along z, its middle at ground level. aK: what a point is made of, and how far the wind moves it. aC: a colour, or for bark and boards where on it the point is.
const BARK = 0, ROT = 1, END = 2, PLAIN = 3, LEAF = 4, BOARD = 5, CAP = 6, ROSE = 7;
const jag = (a, e) => 0.02 + 0.11 * n3(cos(a) * 2.5, sin(a) * 2.5, e * 9, 5) + 0.16 * n3(cos(a) * 8, sin(a) * 8, e * 9 + 3, 6) ** 2 + 0.12 * n3(cos(a) * 21, sin(a) * 21, e * 9 + 5, 8) ** 3;                       // how far the broken edge runs out
const outside = (a, z) => { const c = cos(a), s = sin(a), foot = Math.exp(-(z + HALF) / 0.6); return OUTER + 0.07 * sin(2 * a + 0.8) + 0.10 * (n3(c * 1.6, s * 1.6, z * 0.55, 1) - 0.5) + 0.075 * (1 - abs(2 * n3(c * 7, s * 7, z * 0.8, 2) - 1)) + 0.03 * n3(c * 17, s * 17, z * 2.6, 3) + foot * (0.10 + 0.16 * max(0, sin(5 * a + 0.6))); };
const insideR = (a, z) => HOLE - 0.03 + 0.07 * (n3(cos(a) * 2.2, sin(a) * 2.2, z * 0.7, 4) - 0.5) + 0.035 * n3(cos(a) * 11, sin(a) * 11, z * 0.9, 7);
function buildLog({ round, long, leaves }) {
  const pos = [], nor = [], kind = [], col = [], idx = [];
  const put = (p, n, k, c, sway = 0) => { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); kind.push(k, sway); col.push(...c); return pos.length / 3 - 1; };
  // A sheet of points given by place(i / m, j / n), with normals taken from its shape.
  const sheet = (m, n, place, k, tint, flip = 1, sway = () => 0) => {
    const o = pos.length / 3, e = 1e-3; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const u = i / m, v = j / n, p = place(u, v), a = place(u + e, v).sub(place(u - e, v)), b = place(u, v + e).sub(place(u, v - e)), N = a.cross(b).multiplyScalar(flip).normalize(); put(p, N, k, tint(u, v, p), sway(u, v)); }
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = o + i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  };
  const wall = (radius, inset) => (u, v) => { const a = v * TAU, z = lerp(-HALF - jag(a, 0) + inset, HALF + jag(a, 1) - inset, u), r = radius(a, z); return V(cos(a) * r, UP + sin(a) * r, z); };
  const out = wall(outside, 0), inn = wall(insideR, 0.05);
  sheet(long, round, out, BARK, (u, v, p) => [v * 10, p.z, 0], -1);
  sheet(Math.round(long * 0.6), Math.round(round * 0.7), inn, ROT, (u, v, p) => [v * 8, p.z, 0], 1);
  for (const e of [0, 1]) sheet(4, round, (u, v) => { const p = out(e, v).lerp(inn(e, v), u); p.z += (e ? 1 : -1) * 0.045 * sin(PI * clamp(u, 0, 1)) * (n3(cos(v * TAU) * 6, sin(v * TAU) * 6, u * 3, 9) * 2.4 - 1); return p; }, END, (u, v, p) => [hypot(p.x, p.y - UP), v, 0], e ? -1 : 1);
  // Broken branches. The kite is tied to the first.
  const limb = (a, z, r, l, lean) => { const d = V(cos(a), sin(a), lean).normalize(), from = V(cos(a) * (OUTER - 0.15), UP + sin(a) * (OUTER - 0.15), z), x = V(0, 0, 1).cross(d).normalize(), y = d.clone().cross(x), n = round > 60 ? 14 : 7;
    const at = (u, v) => { const w = v * TAU, R = r * lerp(1.35, 0.72, min(1, u * 1.6)) * (1 + 0.16 * n3(cos(w) * 3, sin(w) * 3, u * 3, 11)), s = l * u + (u > 0.99 ? 0.10 * n3(cos(w) * 5, sin(w) * 5, 0, 12) : 0); return from.clone().addScaledVector(d, s).addScaledVector(x, cos(w) * R).addScaledVector(y, sin(w) * R).add(V(0, 0.10 * u * u, 0)); };
    sheet(6, n, at, BARK, (u, v) => [v * 1.2 + 30, u * l + a * 9, 0], 1); sheet(1, n, (u, v) => at(1, v).lerp(from.clone().addScaledVector(d, l * 0.97).add(V(0, 0.10, 0)), u), END, (u) => [(1 - u) * r, 0, 0], 1); };
  limb(1.25, 1.35, 0.15, 0.85, 0.35); limb(2.45, -1.2, 0.11, 0.50, -0.3); limb(0.35, -0.5, 0.09, 0.32, 0.2);
  // Toadstools by each end, and shelves of fungus up the sides.
  const dome = (c, r, h, k, tint, under) => { const n = round > 60 ? 12 : 7; sheet(5, n, (u, v) => V(c.x + cos(v * TAU) * r * sin(u * PI * 0.5), c.y + h * cos(u * PI * 0.5), c.z + sin(v * TAU) * r * sin(u * PI * 0.5)), k, (u, v) => [u, v, tint], -1); if (under) sheet(1, n, (u, v) => V(c.x + cos(v * TAU) * r * u, c.y + 0.012 * (1 - u), c.z + sin(v * TAU) * r * u), PLAIN, () => [0.62, 0.55, 0.42], 1); };
  const stool = (x, z, h, r) => { const y = 0.01, n = 8; sheet(3, n, (u, v) => { const R = r * lerp(0.34, 0.20, u); return V(x + cos(v * TAU) * R + 0.02 * u * u, y - 0.03 + (h + 0.03) * u, z + sin(v * TAU) * R); }, PLAIN, () => [0.74, 0.68, 0.55], -1); dome(V(x + 0.02, y + h, z), r, r * 0.72, CAP, hash(x * 99, z * 99, 1), true); };
  for (const [x, z, h, r] of [[1.72, 3.42, 0.17, 0.085], [1.90, 3.30, 0.11, 0.060], [1.80, 3.62, 0.075, 0.042], [-1.74, -3.35, 0.15, 0.080], [-1.92, -3.52, 0.10, 0.055], [-1.70, 1.10, 0.12, 0.062], [-1.84, 1.24, 0.08, 0.045]]) stool(x, z, h, r);
  for (const [a, z, r] of [[0.02, 2.2, 0.20], [0.16, 2.42, 0.15], [-0.10, 2.5, 0.13], [3.02, -2.0, 0.21], [3.18, -1.72, 0.15], [2.92, -2.35, 0.12]]) { const R = outside(a, z) - 0.03, c = V(cos(a) * R, UP + sin(a) * R, z), n = 9; const top = (u, v) => { const w = lerp(-PI / 2, PI / 2, v), s = cos(a) > 0 ? 1 : -1; return V(c.x + s * cos(w) * r * u, c.y + 0.045 * (1 - u * u) + 0.02 * u, c.z + sin(w) * r * 1.15 * u); }, s = cos(a) > 0 ? -1 : 1;
    sheet(5, n, top, PLAIN, (u) => { const k = 0.72 + 0.28 * sin(u * 16); return [lerp(0.30, 0.72, u ** 3) * k, lerp(0.17, 0.56, u ** 3) * k, lerp(0.08, 0.36, u ** 3) * k]; }, s); sheet(1, n, (u, v) => { const p = top(u, v); p.y = c.y - 0.03 * (1 - u) + 0.018 * u; return p; }, PLAIN, () => [0.55, 0.48, 0.36], -s); }
  // The signposts.
  const box = (c, size, turn, k, tint) => { const q = (x, y, z) => V(cos(turn) * x + sin(turn) * z, y, -sin(turn) * x + cos(turn) * z), [X, Y, Z] = size; for (const [n, u, v] of [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]]]) { const o = pos.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 1, 2].map((d) => (n[d] + u[d] * i + v[d] * j)); put(q(p[0] * X, p[1] * Y, p[2] * Z).add(c), q(...n), abs(n[2]) ? k : PLAIN, abs(n[2]) && k === BOARD ? [i * X / Y, j, 0] : tint); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); } };
  for (const e of [1, -1]) { const x = signSide(e), z = e * SIGN.along, turn = (e > 0 ? 0 : PI) + 0.16 * e; box(V(x, 0.42, z), [0.034, 0.62, 0.034], turn, PLAIN, [0.20, 0.145, 0.095]); box(V(x, 0.80, z).add(V(sin(turn) * 0.052, 0, cos(turn) * 0.052)), [0.33, 0.20, 0.018], turn, BOARD, [0.30, 0.215, 0.135]); }
  // A rosette hangs by a ribbon from each board, clear of the post, and is the same from both sides, so he sees it as he runs up and as he comes out. aC: how far out from its middle, how far round, and which part.
  for (const e of [1, -1]) {
    const turn = (e > 0 ? 0 : PI) + 0.16 * e, X = V(cos(turn), 0, -sin(turn)), Z = V(sin(turn), 0, cos(turn)), hub = V(signSide(e), 0.435, e * SIGN.along).addScaledVector(X, 0.20).addScaledVector(Z, 0.052), n = round > 100 ? 96 : round > 60 ? 64 : 32, at = (x, y, z) => hub.clone().addScaledVector(X, x).addScaledVector(Z, z).add(V(0, y, 0));
    for (const s of [1, -1]) for (const [part, r, pleats, deep, off] of [[0, 0.135, 16, 0.014, 0.008], [1, 0.096, 16, 0.010, 0.020], [2, 0.058, 0, 0, 0.032]])
      sheet(part < 2 ? 3 : 2, n, (u, v) => { const a = v * TAU, R = r * u; return at(cos(a) * R, sin(a) * R, s * (off + deep * u * cos(a * pleats + part * PI) - (part < 2 ? 0 : 0.008 * u * u))); }, ROSE, (u, v) => [u, v, part], s, () => 0.05);
    for (const s of [1, -1]) sheet(6, 2, (u, v) => at(s * (0.022 + 0.075 * u) + (v - 0.5) * 0.062, -0.05 - 0.215 * u + 0.022 * abs(v - 0.5) * 2 * u * -1, 0.006 * s * sin(u * 5)), ROSE, (u, v) => [u, v, 3], 1, (u) => 0.05 + 0.30 * u * u);
    sheet(1, 1, (u, v) => at((v - 0.5) * 0.030, 0.175 - 0.10 * u, 0), ROSE, (u, v) => [u, v, 3], 1, (u) => 0.05 * u);
  }
  // Ivy: strands that hang over each opening and creep along the top.
  const leaf = (p, n, size, sway) => { const spin = rand() * TAU, u = V(sin(spin), 0.4 * cos(spin * 1.7), cos(spin)).cross(n).normalize(), v = u.clone().cross(n).normalize(); if (v.y > 0) v.negate(); const g = some(0.7, 1.25), c = rand() < 0.10 ? [0.20 * g, 0.20 * g, 0.035] : [0.040 * g, 0.105 * g, 0.022 * g], o = pos.length / 3, N = n.clone().addScaledVector(u, some(-0.4, 0.4)).normalize();
    for (const [a, b, h] of [[0, 0, 0], [0.55, 0.35, 0.12], [0, 1, -0.06], [-0.55, 0.35, 0.12]]) put(p.clone().addScaledVector(u, a * size).addScaledVector(v, b * size).addScaledVector(n, h * size), N, LEAF, c, sway); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const e of [0, 1]) for (let k = 0; k < 34 * leaves; k++) {
    const a = PI / 2 + some(-1.25, 1.25), p = out(e, a / TAU).lerp(inn(e, a / TAU), some(0, 0.8)), long = some(0.12, 0.55) * (0.55 + 0.75 * abs(cos(a))), side = e ? 1 : -1, n = V(0, 0.15, side).normalize(), curl = some(0, 6);
    for (let s = 0; s < long; s += 0.042) leaf(p.clone().add(V(0.03 * sin(s * 13 + curl), -s, side * (0.05 + 0.02 * sin(s * 9 + curl)))), n.clone().add(V(some(-0.5, 0.5), some(-0.2, 0.5), 0)).normalize(), some(0.045, 0.075) * (1 - 0.35 * s / long), s);
  }
  for (let k = 0; k < 17 * leaves; k++) { let a = PI / 2 + some(-0.9, 0.9), z = (rand() < 0.5 ? -1 : 1) * some(1.4, HALF); const da = some(-0.05, 0.05), dz = -Math.sign(z) * some(0.03, 0.06); for (let i = 0; i < 36; i++) { a += da + some(-0.03, 0.03); z += dz; const R = outside(a, z) + 0.012, n = V(cos(a), sin(a), 0); for (let j = 0; j < 4; j++) leaf(V(cos(a) * R, UP + sin(a) * R, z).add(V(some(-0.11, 0.11) * abs(sin(a)), 0, some(-0.10, 0.10))), n.clone().add(V(some(-0.4, 0.4), some(-0.1, 0.5), some(-0.4, 0.4))).normalize(), some(0.05, 0.085), 0); } }
  const g = new THREE.BufferGeometry(); for (const [k, d, n] of [['position', pos, 3], ['normal', nor, 3], ['aK', kind, 2], ['aC', col, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(V(0, 1, 0), 5.5); return g;
}

// Outlines for the boards and the kite: p from about -1 to 1. Returns how much is the light part (wool, a hurdle's bars, or cloth), then the dark (face and legs, its uprights, or a kite's sticks and tail).
const MARKS = { herd: 0, ring: 1, kite: 2, throw: 3, bramble: 4, picnic: 5 };
const MARK_GLSL = /* glsl */ `uniform float uMark;
float oval(vec2 p, vec2 r){ return (length(p/r)-1.)*min(r.x,r.y); }
vec2 sheepMark(vec2 p, float e){
  vec2 q=p-vec2(.10,.08); float a=atan(q.y/.50,q.x/.68), w=length(q/vec2(.68,.50))-(.93+.10*abs(sin(a*4.5+.4)));
  float d=oval(mat2(.88,.47,-.47,.88)*(p-vec2(-.72,.20)),vec2(.17,.25)); d=min(d,oval(mat2(.80,-.6,.6,.80)*(p-vec2(-.53,.36)),vec2(.15,.055)));
  for(int i=0;i<4;i++){ float x=vec4(-.28,-.12,.32,.50)[i]; vec2 l=abs(p-vec2(x,-.56))-vec2(.045,.20); d=min(d,max(l.x,l.y)); }
  float face=smoothstep(e,-e,d), wool=smoothstep(e,-e,w*.5); face*=1.-wool*step(-.45,p.x); return vec2(wool*(1.-face),face); }
vec2 hurdleMark(vec2 p, float e, float fat){
  float bars=9.; for(int i=0;i<3;i++) bars=min(bars,abs(p.y-.36+float(i)*.40)-fat); bars=max(bars,abs(p.x)-.80);
  float posts=max(abs(abs(p.x)-.80)-.095,abs(p.y+.06)-.78); posts=min(posts,max(abs(abs(p.x)-.80)-.22,abs(p.y+.80)-.07)); float post=smoothstep(e,-e,posts); return vec2(smoothstep(e,-e,bars)*(1.-post),post); }
vec2 kiteMark(vec2 p, float e){
  vec2 q=mat2(.94,.34,-.34,.94)*(p-vec2(-.06,.16)); float w=.60*(q.y>.18?(.80-q.y)/.62:(q.y+.72)/.90), cloth=smoothstep(e,-e,max(abs(q.x)-w,-.72-q.y)*.8);
  float sticks=smoothstep(e,-e,min(abs(q.x),abs(q.y-.18))-.032)*cloth, t=clamp((-.52-p.y)/.42,0.,1.), tail=max(abs(p.x-.16-.62*t-.10*sin(t*9.))-.045,abs(p.y+.73)-.21);
  return vec2(cloth*(1.-sticks),max(sticks,smoothstep(e,-e,tail))); }
vec2 discMark(vec2 p, float e){
  vec2 q=mat2(.95,.31,-.31,.95)*(p-vec2(.12,.06)); float d=length(q/vec2(.80,.40))-1., lip=length((q+vec2(0.,.13))/vec2(.80,.40))-1., band=abs(length((q-vec2(0.,.02))/vec2(.50,.22))-1.)*.3-.05, top=smoothstep(e,-e,d*.5);
  vec2 w=p-vec2(-.72,-.52); float lines=9.; for(int i=0;i<3;i++){ float k=float(i); vec2 l=mat2(.95,.31,-.31,.95)*(w-vec2(.05,-.17)*k*.9); lines=min(lines,max(abs(l.y)-.035,abs(l.x-.10*k)-.20)); }
  float under_=smoothstep(e,-e,lip*.5)*(1.-top), ring=smoothstep(e,-e,band)*top; return vec2(top*(1.-ring),max(max(under_,ring),smoothstep(e,-e,lines))); }
float curl(vec2 p){ p.x=abs(p.x)-.56; p.y-=.10; float a=atan(p.y,-p.x), r=length(p), t=(a+3.1416)/6.2832; return abs(r-mix(.13,.40,t))-mix(.055,.12,t); }   // a ram's horn: a coil that thins towards its middle
vec2 ramMark(vec2 p, float e){
  float horn=smoothstep(e,-e,curl(p)), face=min(oval(p-vec2(0.,-.26),vec2(.27,.50)),length(p-vec2(0.,.26))-(.30+.035*abs(sin(atan(p.y-.26,p.x)*4.)))), light=smoothstep(e,-e,face)*(1.-horn);
  vec2 q=vec2(abs(p.x),p.y); float eye=smoothstep(e,-e,min(length(q-vec2(.125,-.14))-.045,oval(q-vec2(.0,-.60),vec2(.10,.06)))); return vec2(light*(1.-eye),max(horn,eye*light)); }
vec2 sausageMark(vec2 p, float e){       // three on a string, slung between two ends
  float d=9., s=9.; for(int i=0;i<3;i++){ float a=float(i-1)*.98; vec2 c=vec2(sin(a)*.72,.46-cos(a)*.82), t=vec2(cos(a),sin(a)), q=p-c; float l=clamp(dot(q,t),-.20,.20); d=min(d,length(q-t*l)-.215); }
  for(int i=-1;i<2;i+=2){ float k=float(i); vec2 a=vec2(k*.80,.22), b=vec2(k*.86,.66), q=p-a, r=b-a; s=min(s,length(q-r*clamp(dot(q,r)/dot(r,r),0.,1.))-.045); vec2 o=p-vec2(k*.40,-.28); s=min(s,length(o)-.075); s=min(s,abs(length(p-b-vec2(0.,.07))-.075)-.035); }
  float link=smoothstep(e,-e,d); return vec2(link*(1.-smoothstep(e,-e,s)),smoothstep(e,-e,s)); }
vec2 mark(vec2 p, float e, float fat){ return uMark>4.5?sausageMark(p,e):uMark>3.5?ramMark(p,e):uMark>2.5?discMark(p,e):uMark>1.5?kiteMark(p,e):uMark>.5?hurdleMark(p,e,fat):sheepMark(p,e); }
`;
const LOG_VERT = /* glsl */ `attribute vec2 aK; attribute vec3 aC; uniform vec3 uAt, uLie; uniform float uBare, uRose; varying vec3 vP, vN, vL, vC; varying float vK; ${COMMON}
vec3 turned(vec3 v){ return vec3(uLie.y*v.x+uLie.x*v.z, v.y, uLie.y*v.z-uLie.x*v.x); }
void main(){ vL=position; vC=aC; vK=aK.x; if(uBare>.5&&abs(position.z)>${f(SIGN.along - 0.25)}&&abs(position.x)>1.4){ gl_Position=vec4(2.,2.,2.,1.); return; }      // no signposts by a tunnel
  if(uRose<.5&&aK.x>6.5){ gl_Position=vec4(2.,2.,2.,1.); return; }      // nothing won there yet
  vP=uAt+turned(position); vP.y+=uLie.z*position.z; vN=turned(normal); if(aK.y>0.) vP+=windAt(vP.xz)*aK.y*.35+vec3(sin(uTime*2.1+position.x*4.+aK.y*3.),0.,cos(uTime*1.7+position.x*5.))*aK.y*.035;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const LOG_FRAG = /* glsl */ `varying vec3 vP, vN, vL, vC; varying float vK; uniform vec3 uSunIn; uniform vec2 uSee; uniform float uRose; ${COMMON}${FIELD_GLSL}${MARK_GLSL}
float n2(vec2 p){ return vnoise(p)*.6+vnoise(p*2.3+5.)*.4; }
float furrow(vec2 p){ float a=1.-abs(2.*vnoise(p*vec2(5.,1.1))-1.), b=1.-abs(2.*vnoise(p*vec2(11.,2.6)+3.)-1.); return a*.62+b*.38; }
float plates(vec2 p){ p.x+=.10*vnoise(p*vec2(3.,2.)); float a=abs(2.*vnoise(p*vec2(7.5,.85))-1.), b=abs(2.*vnoise(p*vec2(13.,2.4)+3.)-1.), c=abs(2.*vnoise(p*vec2(5.,5.5)+11.)-1.); return smoothstep(.02,.42,a)*(.45+.55*smoothstep(.0,.40,b))*(.72+.28*smoothstep(.0,.22,c)); }  // long plates of bark with cracks between
void main(){
  vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.&&(vK>6.5||vK>3.5&&vK<4.5)) N=-N;
  // What stands between the lens and him, or right against the lens, dissolves.
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.70,.35,l), k<.88&&k>0.?smoothstep(.75,.38,o)*.93:0.);
    if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  float near=smoothstep(26.,5.,l), occ=1., gloss=0., soft=0.; vec3 alb;
  vec3 q=vec3(vL.z,vL.x,vL.y); vec2 lit=logLight(q,uSunIn);
  if(vK<1.5){
    vec2 p=vC.xy; bool rot=vK>.5; if(rot) p=p.yx*vec2(.55,1.)*vec2(1.,1.)+20.; else p=vec2(p.x,p.y*.9);
    float a=rot?furrow(p.yx*vec2(1.2,.55)):plates(p), e=.012; vec2 d=near>0.?vec2(rot?furrow((p+vec2(0.,e)).yx*vec2(1.2,.55))-a:plates(p+vec2(e,0.))-a, rot?furrow((p+vec2(e,0.)).yx*vec2(1.2,.55))-a:plates(p+vec2(0.,e))-a)/e:vec2(0.);
    vec3 A=normalize(cross(N,vec3(0.,1.,.001))), B=cross(A,N); N=normalize(N-(A*d.x+B*d.y)*(rot?.05:.045)*near); a=mix(.55,a,mix(.45,1.,near)); occ=mix(.35,1.,smoothstep(.15,.75,a));
    float fine=n2(p*vec2(60.,22.)); alb=rot?mix(vec3(.050,.028,.015),vec3(.24,.150,.080),a)*(.7+.6*fine):mix(vec3(.030,.022,.017),vec3(.245,.195,.150),a*(.62+.55*fine));
    if(rot) alb=mix(alb,vec3(.10,.115,.040),smoothstep(.55,.8,n2(p*1.7+9.))*.4*smoothstep(${f(HALF - 1.4)},${f(HALF)},abs(vL.z)));
    // Moss lies along the top and down the shady side, thickest in the furrows.
    float m=rot?0.:smoothstep(.40,.72,vN.y*.62+.22*sat(-dot(vN,uSunDir))+n2(vL.xz*2.3+vL.y)*.55-a*.10); if(m>0.){ float fz=n2(vL.xz*90.+vL.y*70.), t=n2(vL.xz*9.+vL.y*6.); alb=mix(alb,mix(vec3(.050,.085,.014),vec3(.215,.270,.045),t*.6+fz*.5)*(.65+.7*fz),m); occ=mix(occ,.72+.4*fz,m); N=normalize(mix(N,vN+(vec3(fz,t,n2(vL.zx*80.))-.5)*.8*near,m)); soft=m*.6; }
    if(!rot) alb*=mix(.62,1.,smoothstep(.0,.5,vL.y)); }
  else if(vK<2.5){ float r=vC.x, g=.5+.5*sin(r*135.+n2(vL.xy*2.2)*5.), s=n2(vL.xy*vec2(26.,30.)), crack=smoothstep(.0,.10,abs(vnoise(vec2(vC.y*46.,r*1.6))*2.-1.)+.05*s); alb=mix(vec3(.150,.092,.048),vec3(.44,.315,.190),g*.38+s*.45+.15)*mix(1.,.62,smoothstep(1.50,1.62,r)); occ=mix(.45,1.,crack)*mix(.75,1.,s); }
  else if(vK<3.5) alb=vC*(.72+.5*n2(vL.xy*vec2(40.,8.)+vL.z*30.));
  else if(vK<4.5){ alb=vC; soft=1.; gloss=.35; }
  else if(vK<5.5){ float g=n2(vec2(vC.x*1.5+3.,vC.y*13.)); alb=mix(vec3(.24,.165,.098),vec3(.42,.305,.185),g); vec2 b=vec2(1.65,1.)-abs(vC.xy); alb*=.55+.45*smoothstep(0.,.10,min(b.x,b.y)); float wear=.82+.18*step(.30,g);
    vec2 s=mark((vC.xy-vec2(.38,.02))/.86,.02,.085); alb=mix(alb,vec3(.86,.82,.72)*wear,s.x*.96); alb=mix(alb,vec3(.045,.035,.030),s.y*.95);
    vec2 w=vC.xy-vec2(-1.02,0.); float shaft=max(abs(w.x-.10)-.22,abs(w.y)-.075), tip=max(abs(w.y)*.95+(-w.x-.36),w.x+.10); alb=mix(alb,vec3(.92,.62,.16)*wear,smoothstep(.02,-.02,min(shaft,tip))); }
  else if(vK>6.5){                                                                                                 // satin, in the colours of the card (ui.css)
    vec3 frill=uRose>2.5?vec3(.80,.43,.030):uRose>1.5?vec3(.50,.53,.57):vec3(.46,.175,.060), a=vec3(vC.y*6.2832,vC.x,0.); alb=frill;
    if(vC.z<1.5) alb*=(.62+.38*smoothstep(.25,.95,vC.x))*(.80+.20*cos(a.x*16.+vC.z*3.1416));
    else if(vC.z<2.5){ vec2 p=vec2(cos(a.x),sin(a.x))*vC.x; p.x=abs(p.x); alb=vec3(.86,.82,.72);                     // a paw on the button
      float d=min(oval(p-vec2(0.,-.22),vec2(.34,.26)),min(oval(p-vec2(.17,.38),vec2(.13,.19)),oval(p-vec2(.47,.10),vec2(.12,.17)))); alb=mix(frill*.28,alb,smoothstep(-.03,.03,d)); alb=mix(alb,frill*.55,smoothstep(.86,.92,vC.x)); }
    else alb*=.78-.18*step(abs(vC.y-.5),.12); gloss=.8; soft=.5; }
  else { alb=vec3(.60,.050,.030); vec2 c=vec2(vC.y*7.,vC.x*2.6+vC.z*3.), i=floor(c), o=fract(c)-.5-(vec2(hash21(i),hash21(i+7.))-.5)*.45; alb=mix(alb,vec3(.88,.84,.74),smoothstep(.24,.17,length(o*vec2(max(vC.x,.15)*1.1,1.)))*step(.10,vC.x)); alb=mix(vec3(.88,.84,.74),alb,smoothstep(.02,.10,abs(vC.x-.06)+vC.x)); gloss=.5; }
  float s=dot(N,uSunDir), sun=lit.x*treeShade(vP.xz)*sunThrough(vP,34.,.01,.004); if(vK<.5||vK>1.5) sun=treeShade(vP.xz)*sunThrough(vP,34.,.01,.004)*mix(lit.x,1.,max(step(1.52,length(vec2(vL.x,vL.y-${f(UP)}))),step(${f(HALF - 0.05)},abs(vL.z))));
  vec3 c=alb*(uSunCol*sun*occ*(soft>0.?sat(s*mix(1.,.72,soft)+.28*soft):sat(s))+ambient(N)*occ*lit.y*1.05);
  if(vK>3.5&&vK<4.5) c+=alb*vec3(1.4,1.35,.4)*uSunCol*sun*(.10+.45*pow(sat(dot(-V,uSunDir)),3.));                 // light through the ivy
  if(vK>.5&&vK<1.5) c+=alb*vec3(.34,.40,.20)*uDim*lit.y*sat(-N.y*.6+.5)*.5;                                             // and off the grass outside
  if(gloss>0.) c+=uSunCol*sun*pow(sat(dot(N,normalize(V+uSunDir))),40.)*.10*gloss;
  gl_FragColor=vec4(haze(c,vP),1.); }`;

// ---- the kite --------------------------------------------------------------------------------
// It turns its face to whoever is looking, and flies higher and larger the farther off he is, so that it can always be picked out over the trees.
const TIE = V(cos(1.25) * 2.2, UP + sin(1.25) * 2.2 + 0.1, 1.62), KITE = 0, TAIL = 1, STRING = 2;
function buildKite() {
  const pos = [], idx = [], strip = (m, n, k, at) => { const o = pos.length / 4; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) pos.push(...at(i / m, j / n), k); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = o + i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  strip(12, 10, KITE, (u, v) => [u * 2.1 - 1.05, v * 1.75 - 0.9, 0]); for (const k of [0, 1, 2]) strip(26, 1, TAIL, (u, v) => [u, v - 0.5, k]); strip(30, 1, STRING, (u, v) => [u, v - 0.5, 0]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.filter((_, i) => i % 4 < 3), 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(pos.filter((_, i) => i % 4 === 3), 1)); g.setIndex(idx); return g;
}
const KITE_VERT = /* glsl */ `attribute float aK; uniform vec3 uKite, uTie; uniform float uSize; varying vec3 vP, vQ, vN; varying float vK; ${COMMON}
void main(){ vK=aK; vQ=position; vec3 to=normalize(vec3(cameraPosition.x-uKite.x,0.,cameraPosition.z-uKite.z)), R=normalize(cross(vec3(0.,1.,0.),to)); float roll=.13*sin(uTime*.9)+.06*sin(uTime*2.3); R=normalize(R+vec3(0.,roll,0.));
  vec3 U=normalize(cross(to,R)-to*.30), F=cross(R,U); vN=F;
  if(aK<.5){ vec2 p=position.xy; float bulge=.22*(1.-dot(p,p)*.7)+.03*sin(uTime*7.+p.x*4.)*length(p); vP=uKite+(R*p.x+U*p.y+F*bulge)*uSize; vN=normalize(F+(R*p.x+U*p.y)*.5); }
  else if(aK<1.5){ float u=position.x, i=position.z-1.; vec3 c=uKite+(R*(.42*i+.10)-U*.62)*uSize; float w=u*uSize*(2.3+.5*i*i); c+=normalize(vec3(.62,-.50+.12*i,.46))*w+(vec3(-.6,0.,.8)*sin(u*7.-uTime*4.2+i*2.)+vec3(0.,1.,0.)*sin(u*5.-uTime*3.1+i))*.13*w; float bow=.5+.5*cos(u*31.4159*1.); vP=c+U*position.y*uSize*(.045+.11*bow*bow); vN=F; }
  else { float u=position.x; vec3 a=uTie, b=uKite-U*.25*uSize; vP=mix(a,b,u); vP.y-=(b.y-a.y)*.22*4.*u*(1.-u)*(1.-u*.4); vec3 s=normalize(cross(b-a,vP-cameraPosition)); vP+=s*position.y*max(.008,uPixel*distance(vP,cameraPosition)*.8); vN=F; }
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const KITE_FRAG = /* glsl */ `varying vec3 vP, vQ, vN; varying float vK; ${COMMON}${FIELD_GLSL}${MARK_GLSL}
void main(){ vec3 N=normalize(vN), alb; float a=1.;
  if(vK<.5){ float e=max(fwidth(vQ.x),fwidth(vQ.y)); vec2 m=mark(vQ.xy,e*.8+.004,.135); if(m.x+m.y<.5) discard;
   if(uMark>4.5) alb=mix(mix(vec3(.80,.10,.045),vec3(.95,.46,.16),smoothstep(.05,.0,abs(fract(vQ.x*2.2+vQ.y*3.+.2)-.5)-.10)),vec3(.95,.86,.66),m.y);      // sausages
   else if(uMark>3.5) alb=mix(vQ.y>.02?vec3(.10,.27,.50):vec3(.93,.82,.62),vQ.y<-.02&&abs(vQ.x)<.3?vec3(.10,.07,.08):vec3(.95,.52,.05),m.y);      // Bramble: blue curls, an oatmeal face and mustard horns
   else if(uMark>2.5){ vec2 q=mat2(.95,.31,-.31,.95)*(vQ.xy-vec2(.12,.06)); alb=mix(vec3(.95,.56,.07),vec3(.80,.060,.035),step(1.,length((q-vec2(0.,.02))/vec2(.50,.22)))); alb=mix(alb,vec3(.10,.20,.36),m.y); }
   else if(uMark>1.5){ vec2 q=mat2(.94,.34,-.34,.94)*(vQ.xy-vec2(-.06,.16)); alb=(q.x>0.)==(q.y>.18)?vec3(.80,.060,.035):vec3(.95,.56,.07); alb=mix(alb,vec3(.10,.20,.36),m.y); }
   else if(uMark>.5){ alb=mod(floor(vQ.x*3.1+.5)+floor((vQ.y+.98)*2.5),2.)<.5?vec3(.80,.060,.035):vec3(.95,.56,.07); alb=mix(alb,vec3(.10,.20,.36),m.y); }
   else { vec2 q=vQ.xy-vec2(.10,.08); float seam=min(abs(q.x*.8+q.y*.35),abs(q.y-.02)); float half_=step(0.,q.x*.8+q.y*.35), up=step(.02,q.y); alb=half_==up?vec3(.80,.060,.035):vec3(.95,.56,.07);                 // patches of red and gold, to stand out against cloud
    alb=mix(alb,vec3(.93,.88,.76),max(smoothstep(e+.022,.012,seam),smoothstep(.80-e,.84,length(q/vec2(.68,.50))-.10*abs(sin(atan(q.y/.50,q.x/.68)*4.5+.4)))));   // with a curly white hem
    alb=mix(alb,vec3(.085,.060,.050),m.y);
    { vec2 w=vQ.xy-vec2(-.76,.24); alb=mix(alb,vec3(.95),smoothstep(e+.036,.030,length(w))*m.y); alb=mix(alb,vec3(.02),smoothstep(e+.016,.012,length(w+vec2(.010,0.)))); } } }
  else if(vK<1.5){ float s=mod(floor(vQ.x*10.+.5)+vQ.z,3.); alb=s<.5?vec3(.80,.075,.050):s<1.5?vec3(.90,.52,.06):vec3(.13,.32,.52); }
  else alb=vec3(.60,.56,.46);
  float s=dot(N,uSunDir); vec3 c=alb*(uSunCol*(max(sat(s),sat(-s)*.75)*.75+.22)+ambient(vec3(0.,.4,0.))); gl_FragColor=vec4(haze(c,cameraPosition+(vP-cameraPosition)*.35),1.); }`;   // let through less haze than the hills behind it

// ---- drawn where they are wanted ------------------------------------------------------------------
// `won` gives the rosette to hang on a game's signposts: 0 for none, then bronze, silver and gold.
export const SHOWN = 8;   // the most that are drawn at once
export function createLogs(phone = false, won = () => 0) {
  const group = new THREE.Group(), fine = buildLog({ round: 144, long: 76, leaves: 1 }), middle = buildLog({ round: 80, long: 32, leaves: 0.6 }), plain = buildLog({ round: 44, long: 16, leaves: 0.3 }), kite = buildKite();
  const slots = Array.from({ length: SHOWN }, () => {
    const u = { uAt: { value: V() }, uLie: { value: V() }, uSunIn: { value: V() }, uKite: { value: V() }, uTie: { value: V() }, uSize: { value: 1 }, uMark: { value: 0 }, uBare: { value: 0 }, uRose: { value: 0 } };
    const log = new THREE.Mesh(plain, endless({ side: THREE.DoubleSide, uniforms: u, vertexShader: LOG_VERT, fragmentShader: LOG_FRAG })), fly = new THREE.Mesh(kite, endless({ side: THREE.DoubleSide, uniforms: u, vertexShader: KITE_VERT, fragmentShader: KITE_FRAG }));
    log.renderOrder = 1; fly.renderOrder = 7; fly.frustumCulled = false; group.add(log, fly); return { u, log, fly, at: null };
  });
  // Shows these logs, nearest first, to someone at x, z.
  group.show = (logs, x, z, light = phone) => {
    const free = slots.filter((s) => !logs.includes(s.at)); for (const h of logs) if (!slots.some((s) => s.at === h) && free.length) free.shift().at = h;       // each keeps its place while it is in sight
    for (const s of slots) {
      const h = s.at; s.log.visible = s.fly.visible = !!h && logs.includes(h); if (!s.log.visible) { s.at = null; continue; }
      const { u, log } = s; s.fly.visible = !!h.game && !h.alone; u.uMark.value = MARKS[h.game] ?? 0; u.uBare.value = h.game ? 0 : 1; u.uRose.value = h.game ? won(h.game) : 0; const d = hypot(h.x - x, h.z - z); u.uAt.value.set(h.x - origin.x, h.y, h.z - origin.z); u.uLie.value.set(h.s, h.c, h.tilt); u.uSunIn.value.set(h.sun.along, h.sun.across, h.sun.up); log.position.copy(u.uAt.value); log.geometry = d < 11 && !light ? fine : d < (light ? 13 : 32) ? middle : plain;
      const w = (p) => V(u.uAt.value.x + h.c * p.x + h.s * p.z, h.y + p.y + h.tilt * p.z, u.uAt.value.z + h.c * p.z - h.s * p.x), tie = u.uTie.value.copy(w(TIE)), reach = 4 + 6 * smoothstep(d, 10, 60);
      const kx = tie.x + 0.8 * reach, kz = tie.z + 0.6 * reach, off = hypot(kx + origin.x - x, kz + origin.z - z); u.uSize.value = 1.05 * max(1, off / 32) ** 0.86; u.uKite.value.set(kx, max(h.y, height(x, z)) + 1.2 + clamp(off * 0.105, 3.2, 46) + 0.35 * sin(U.uTime.value * 0.8), kz);
    }
    const h = logs[0]; if (h && hypot(h.x - x, h.z - z) < 60) { own.uLog.value.set(h.x - origin.x, h.z - origin.z, h.s, h.c); own.uLogSun.value.set(h.sun.along, h.sun.across, h.sun.up, 1); } else own.uLogSun.value.w = 0;
  };
  group.shapes = [fine, middle, plain]; return group;
}

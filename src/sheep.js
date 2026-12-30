// How the flock and the fold look. A sheep is built once, at three levels of detail: a fleece of real lumps, a dark velvet face and thin legs. The
// vertex shader walks it, bows its head to graze and tips it to the land, from a few numbers for each sheep that herd.js works out.
// Their shadows, and those of the flagged posts, are the same shapes laid flat along the sun into a map that ground and grass read (`openTo` in field.js).
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { SUN_DIR, COMMON, material } from './shared.js';
import { FIELD_GLSL, PLAIN } from './field.js';
import { endless, own } from './world.js';
import { height, origin, hash } from './terrain.js';
import { FOLD, COUNT } from './herd.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, sqrt, abs, min, max, PI } = Math;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4), v3 = (p) => `vec3(${f(p.x)},${f(p.y)},${f(p.z)})`;

// ---- one sheep ---------------------------------------------------------------------
// Metres, facing +Z, feet at 0. A ewe is about 0.8 high at the back.
const NECK = V(0, 0.66, 0.30), POLL = V(0, 0.915, 0.535), KNEE = 0.235;        // where the neck leaves the body, and where the head sits on it
const HIPS = [V(0.105, 0.47, 0.24), V(-0.105, 0.47, 0.24), V(0.115, 0.48, -0.27), V(-0.115, 0.48, -0.27)];
const EARS = [V(0.050, 0.030, 0.000), V(-0.050, 0.030, 0.000)];
const PLAINER = [[9, 26], [3.4, 15]];                                              // metres at which a sheep is drawn more simply, and then more simply still; the second pair is for phones

// Rounded lumps set close together: 1 on top of a curl, 0 between them.
function curls(p, size, k) {
  const x = p.x / size, y = p.y / size, z = p.z / size, i = Math.floor(x), j = Math.floor(y), l = Math.floor(z); let best = 9, tone = 0;
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (let c = l - 1; c <= l + 1; c++) { const n = a * 57 + c * 131, dx = a + 0.15 + 0.7 * hash(n, b, k) - x, dy = b + 0.15 + 0.7 * hash(n, b, k + 1) - y, dz = c + 0.15 + 0.7 * hash(n, b, k + 2) - z, d = dx * dx + dy * dy + dz * dz; if (d < best) { best = d; tone = hash(n, b, k + 3); } }
  return { up: max(0, 1 - best / 0.62), tone };
}
// The body under the wool: soft shapes melted together. Returns how far outside it a point is.
const SHAPES = [[0, 0.60, -0.02, 0.205, 0.215, 0.41], [0, 0.615, -0.27, 0.195, 0.205, 0.20], [0, 0.60, 0.25, 0.185, 0.215, 0.20], [0, 0.71, 0.34, 0.115, 0.14, 0.13], [0.10, 0.49, -0.27, 0.095, 0.17, 0.14], [-0.10, 0.49, -0.27, 0.095, 0.17, 0.14], [0.10, 0.50, 0.24, 0.08, 0.15, 0.11], [-0.10, 0.50, 0.24, 0.08, 0.15, 0.11]];
function outside(p) { let s = 0; for (const [x, y, z, a, b, c] of SHAPES) { const q = hypot((p.x - x) / a, (p.y - y) / b, (p.z - z) / c); s += Math.exp(-(q - 1) * min(a, b, c) * 26); } return -Math.log(s) / 26; }

const WOOL = 0, SKIN = 1, EYE = 2, HOOF = 3;
function build({ body, sides, rings, wool }) {
  const out = { position: [], normal: [], aTint: [], aKind: [], aBone: [] }, index = [];
  // Adds a mesh. tint(p, i) gives [brightness, shade, blaze]; bone is [which part it moves with, how far].
  const add = (g, kind, tint, bone) => {
    const base = out.position.length / 3, P = g.attributes.position, p = V(); g.computeVertexNormals();
    for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); out.position.push(p.x, p.y, p.z); out.normal.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i)); out.aTint.push(...tint(p, i)); out.aKind.push(kind); out.aBone.push(...(typeof bone === 'function' ? bone(p, i) : bone)); }
    for (const i of g.index.array) index.push(base + i);
  };
  const ball = (detail) => { const g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('normal'); g.deleteAttribute('uv'); return mergeVertices(g, 1e-4); };
  // Wool over a smooth shape: every point is moved out along `way` by the curl it falls in.
  const fleece = (g, long, size, bone, way) => {
    const P = g.attributes.position, tint = [], p = V(), n = V(); g.computeVertexNormals();
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i); if (way) way(p, n); else n.fromBufferAttribute(g.attributes.normal, i);
      const a = curls(p, size, 11), b = curls(p, size * 3.1, 31), up = a.up ** 0.65; p.addScaledVector(n, long * (0.62 + 0.38 * up) * (0.9 + 0.2 * b.up)); p.y -= long * 0.25 * (1 - abs(n.y));
      P.setXYZ(i, p.x, p.y, p.z); tint.push([0.86 + 0.24 * a.tone, lerp(0.34, 1, wool ? up : 0.7), 0]);
    }
    add(g, WOOL, (q, i) => tint[i], bone);
  };
  // A round tube through [x, y, z, half-width, half-height] rings, closed at the ends.
  const tube = (at, n, m) => {
    const pos = [], idx = [];
    for (let i = 0; i <= n; i++) { const [x, y, z, a, b, dy = 0, dz = 1] = at(i / n); for (let j = 0; j < m; j++) { const t = (j / m) * PI * 2, w = cos(t) * a, h = sin(t) * b; pos.push(x + w, y + h * dz, z - h * dy); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * m + j, r = i * m + (j + 1) % m; idx.push(o, r, o + m, r, r + m, o + m); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
  };
  const keyed = (keys, u) => { let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], t = clamp((u - a[0]) / (b[0] - a[0]), 0, 1), s = t * t * (3 - 2 * t); return a.map((x, k) => lerp(x, b[k], s)); };

  { // the body: a ball, each point slid along its own ray until it meets the shape
    const g = ball(body), P = g.attributes.position, c = V(0, 0.60, -0.02), d = V(), p = V();
    for (let i = 0; i < P.count; i++) { d.fromBufferAttribute(P, i).multiply(V(0.23, 0.24, 0.48)); let a = 0.2, b = 1.8; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; if (outside(p.copy(d).multiplyScalar(m).add(c)) > 0) b = m; else a = m; } p.copy(d).multiplyScalar(a).add(c); P.setXYZ(i, p.x, p.y, p.z); }
    fleece(g, 0.060, wool ? 0.036 : 0.06, [0, 0]);
  }
  const along = V().subVectors(POLL, NECK), long = along.length(), dir = along.clone().normalize();
  fleece(tube((u) => { const r = lerp(0.128, 0.076, smoothstep(u, 0, 1)) * (u > 0.93 ? sqrt(max(0.02, 1 - ((u - 0.93) / 0.07) ** 2)) : 1), p = NECK.clone().addScaledVector(along, u * 1.02 - 0.12); return [p.x, p.y, p.z, r * 0.92, r, dir.y, dir.z]; }, rings * 3, sides * 3), 0.042, wool ? 0.034 : 0.05, (p) => [1, clamp(p.clone().sub(NECK).dot(dir) / long, 0, 1)]);
  { const g = ball(max(3, body >> 1)); g.scale(0.050, 0.036, 0.058); g.translate(POLL.x, POLL.y + 0.052, POLL.z - 0.012); fleece(g, 0.030, 0.028, [2, 1]); }                   // a mop between the ears
  { const g = ball(max(2, body >> 2)); g.scale(0.042, 0.10, 0.040); g.translate(0, 0.565, -0.505); fleece(g, 0.030, 0.032, [0, 0]); }                                    // tail
  // Face: from the back of the skull down to the nose. u runs along it; [u, forward, down, half-width, half-height].
  const FACE = [[0, -0.075, 0.000, 0.012, 0.014], [0.07, -0.062, 0.000, 0.040, 0.044], [0.22, -0.015, 0.002, 0.058, 0.064], [0.42, 0.055, 0.016, 0.054, 0.060], [0.62, 0.120, 0.040, 0.040, 0.047], [0.80, 0.172, 0.060, 0.035, 0.040], [0.92, 0.200, 0.072, 0.031, 0.034], [1, 0.214, 0.078, 0.010, 0.012]];
  const blaze = (p) => smoothstep(p.y - (POLL.y - (p.z - POLL.z) * 0.38), 0.012, 0.030) * smoothstep(0.024 - abs(p.x), 0, 0.008) * smoothstep(p.z - POLL.z, 0.03, 0.07);
  add(tube((u) => { const [, z, y, a, b] = keyed(FACE, u); return [POLL.x, POLL.y - y, POLL.z + z, a, b, -0.32, 0.947]; }, rings * 3, sides * 2), SKIN, (p) => { const nose = smoothstep(p.z - POLL.z, 0.185, 0.205); return [1 + 0.5 * smoothstep(p.z - POLL.z, 0.12, 0.17) - 0.9 * nose, 1, blaze(p)]; }, [2, 1]);
  for (const s of [1, -1]) {
    const e = ball(max(1, sides >> 2)); e.scale(0.0125, 0.0135, 0.0145); e.translate(POLL.x + s * 0.0485, POLL.y + 0.012, POLL.z + 0.050); add(e, EYE, () => [1, 1, 0], [2, 1]);
    const ear = ball(max(2, sides >> 1)); ear.scale(0.080, 0.0095, 0.036); { const P = ear.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), u = (x + 0.080) / 0.160; P.setXYZ(i, x * s, P.getY(i) - 0.026 * u * u - 0.10 * P.getZ(i) ** 2 * 40 * u, P.getZ(i) * lerp(1.1, 0.7, u) + 0.012 * u); } if (s < 0) for (let i = 0; i < ear.index.count; i += 3) { const a = ear.index.getX(i); ear.index.setX(i, ear.index.getX(i + 1)); ear.index.setX(i + 1, a); } }
    const at = EARS[s > 0 ? 0 : 1]; ear.translate(POLL.x + at.x + s * 0.070, POLL.y + at.y - 0.004, POLL.z + at.z - 0.012); add(ear, SKIN, (p) => [1.15, 1, 0], [s > 0 ? 3 : 4, 1]);
  }
  // Legs: [height, forward, half-width]. Hind ones have a hock that points back.
  const FORE = [[0, 0.47, 0, 0.062], [0.3, 0.33, 0, 0.040], [0.5, 0.235, 0.006, 0.0265], [0.62, 0.18, 0.003, 0.0185], [0.82, 0.075, 0, 0.0180], [0.90, 0.045, 0.004, 0.0225], [0.93, 0.036, 0.006, 0.0255], [0.99, 0.002, 0.014, 0.0275], [1, 0, 0.014, 0.001]], HIND = [[0, 0.48, 0.02, 0.080], [0.3, 0.34, 0.012, 0.048], [0.5, 0.235, -0.042, 0.0275], [0.62, 0.18, -0.036, 0.0200], [0.82, 0.075, -0.012, 0.0185], [0.90, 0.045, -0.004, 0.0225], [0.93, 0.036, 0, 0.0255], [0.99, 0.002, 0.008, 0.0275], [1, 0, 0.008, 0.001]];
  HIPS.forEach((h, i) => { add(tube((u) => { const [, y, z, r] = keyed(i < 2 ? FORE : HIND, u); return [h.x * lerp(1, 0.86, u), y, h.z + z, r, r * 1.12, -1, 0]; }, rings * 4, sides), SKIN, (p) => [p.y < 0.040 ? 0.45 : 1, lerp(0.45, 1, smoothstep(0.46 - p.y, 0, 0.2)), 0], [5 + i, 1]); });
  const g = new THREE.BufferGeometry(), size = { position: 3, normal: 3, aTint: 3, aKind: 1, aBone: 2 }; for (const k in out) g.setAttribute(k, new THREE.Float32BufferAttribute(out[k], size[k])); g.setIndex(index);
  g.boundingSphere = new THREE.Sphere(V(0, 0.55, 0.05), 1.15); return g;
}

// Where every part goes. uLeg: how far each leg swings forward and folds. uNeck: how far down and round the neck goes, then the head, and how much the neck stretches.
const MOVE = /* glsl */ `
attribute vec3 aTint; attribute float aKind; attribute vec2 aBone;
uniform mat3 uTurn; uniform vec3 uAt; uniform vec4 uNeck; uniform vec2 uLeg[4], uEarSet; uniform float uSize, uLamb;
mat3 aboutX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 aboutY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 aboutZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
const vec3 NECK=${v3(NECK)}, POLL=${v3(POLL)};
const vec3 HIP[4]=vec3[4](${HIPS.map(v3).join(',')});
const vec3 EAR[2]=vec3[2](${EARS.map((e) => v3(e.clone().add(POLL))).join(',')});
void move(inout vec3 p, inout vec3 n){
  int b=int(aBone.x+.5);
  if(b>=5){ int i=b-5; float fold=uLeg[i].y, k=smoothstep(${f(KNEE + 0.03)},${f(KNEE - 0.03)},p.y); mat3 K=aboutX(fold*k); vec3 c=vec3(p.x,${f(KNEE)},HIP[i].z); p=c+K*(p-c); n=K*n;
    mat3 S=aboutX(-uLeg[i].x); p=HIP[i]+S*(p-HIP[i]); n=S*n; }
  else if(b>=1){
    if(b>=3){ int i=b-3; float s=i==0?1.:-1.; mat3 E=aboutZ(s*uEarSet.x)*aboutY(-s*uEarSet.y); p=EAR[i]+E*(p-EAR[i]); n=E*n; }
    if(b>=2){ mat3 H=aboutY(uNeck.y*.55)*aboutX(uNeck.z); p=POLL+H*(p-POLL)*mix(1.,1.28,uLamb); n=H*n; }
    float w=b==1?aBone.y:1.; mat3 N=aboutY(uNeck.y*.45*w)*aboutX(uNeck.x*smoothstep(-.1,.75,w)); p=NECK+N*(p-NECK+(POLL-NECK)*w*uNeck.w); n=N*n; }
  else { vec3 c=vec3(0.,.58,0.); p=c+(p-c)*mix(vec3(1.),vec3(.80,.78,.84),uLamb); }              // a lamb is all legs and head
  p=uAt+uTurn*(p*uSize); n=normalize(uTurn*n);
}`;

const SHEEP_FRAG = /* glsl */ `varying vec3 vP, vN, vL, vT; varying float vK, vShade; uniform vec3 uWool; uniform float uBlaze; uniform vec2 uSee; ${COMMON}${FIELD_GLSL}
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
  return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z); }
void main(){
  vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN);
  // Between the lens and him, or right against the lens, it dissolves.
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.95,.45,l), k<.86?smoothstep(.62,.30,o)*.9:0.);
    if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  vec3 alb; float occ=vT.y, soft=0., gloss=0.;
  if(vK<.5){
    float near=smoothstep(9.,2.5,l); alb=uWool*vT.x;
    if(near>0.){ float a=n3(vL*vec3(210.,150.,210.)), b=n3(vL*520.); N=normalize(N+(vec3(a,b,n3(vL.zxy*210.))-.5)*.75*near); alb*=mix(1.,.78+.44*b,near); occ*=mix(1.,.80+.40*a,near); }      // crimped fibres
    alb=mix(alb*vec3(.72,.55,.38),alb,smoothstep(.30,.95,vT.y));                       // yellower and darker down in the fleece
    alb*=mix(vec3(.74,.66,.50),vec3(1.),smoothstep(.28,.60,vL.y)); soft=1.; }          // and grubby underneath
  else if(vK<1.5){ alb=mix(vec3(.030,.026,.025)*vT.x, vec3(.62,.56,.48), vT.z*uBlaze); float s=n3(vL*vec3(420.,300.,420.)); alb*=.75+.5*s; gloss=.22; }
  else { alb=vec3(.10,.055,.015)*step(.0045,abs(vL.y-${f(POLL.y + 0.012)}))+.004; gloss=1.6; }      // amber, with a slot for a pupil
  float sun=vShade*sunThrough(vP,30.,.01,.004), down=smoothstep(-1.,.35,N.y), d=soft>0.?sat(dot(N,uSunDir)*.72+.28):sat(dot(N,uSunDir)*.88+.12), low=mix(.45,1.,smoothstep(.10,.55,vL.y));
  vec3 c=alb*(uSunCol*d*sun*occ+ambient(N)*occ*mix(.5,1.,down)*low);
  float rim=pow(1.-sat(dot(N,V)),2.2)*pow(sat(dot(-V,uSunDir)*.6+.4),2.); c+=alb*uSunCol*sun*(rim*1.25+.10*sat(dot(-V,uSunDir)))*soft;           // light caught in the edge of the wool
  if(gloss>0.){ vec3 H=normalize(V+uSunDir); c+=uSunCol*sun*(pow(sat(dot(N,H)),gloss>1.?160.:18.)*gloss*mix(.10,1.,step(1.,gloss)))+uSkyAmb*pow(1.-sat(dot(N,V)),3.)*.10*gloss; }
  gl_FragColor=vec4(haze(c,vP),1.); }`;

// ---- the fold --------------------------------------------------------------------------
const MAST = 6.4, POST = 1.95, HANG = 4.9;
const BUNTING = [[0.62, 0.060, 0.045], [0.80, 0.72, 0.55], [0.74, 0.40, 0.045], [0.10, 0.25, 0.40]];
// Posts, cords, pennants and the big flag, in one mesh. aSway: how far a point is blown about, and when.
function buildFold(posts) {
  const pos = [], nor = [], col = [], sway = [], idx = [], base = height(FOLD.x, FOLD.z);
  const put = (p, n, c, s = 0, k = 0) => { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); col.push(...c); sway.push(s, k); return pos.length / 3 - 1; };
  const pole = (x, z, y0, y1, r0, r1, c) => { const m = 10, n = 5, o = pos.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = (j / m) * PI * 2, u = i / n, r = lerp(r0, r1, u), q = V(cos(a), 0, sin(a)); put(V(x + q.x * r, lerp(y0, y1, u), z + q.z * r), q, c.map((k) => k * (0.8 + 0.35 * hash(j, i, 3)))); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = o + i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  const WOOD = [0.24, 0.165, 0.10], PAINT = [0.72, 0.68, 0.60];
  pole(0, 0, -0.3, MAST, 0.060, 0.034, PAINT);
  const ring = posts.slice(0, FOLD.posts).map((p) => { const x = p.x - FOLD.x, z = p.z - FOLD.z, y = height(p.x, p.z) - base; pole(x, z, y - 0.2, y + POST, 0.045, 0.036, WOOD); return V(x, y + POST - 0.04, z); });
  // A sagging cord with pennants along it.
  let tint = 0;
  const cord = (a, b, sag, every) => {
    const l = a.distanceTo(b), n = max(4, Math.round(l / 0.4)), at = (u) => a.clone().lerp(b, u).add(V(0, -sag * 4 * u * (1 - u), 0)), side = V().subVectors(b, a).setY(0).normalize(), N = V(-side.z, 0.05, side.x).normalize();
    for (let i = 0; i < n; i++) { const p = at(i / n), q = at((i + 1) / n), up = V(0, 0.007, 0), s = (u) => 0.35 * sin(PI * u); const o = put(p, N, PAINT, s(i / n), i * 0.3); put(p.clone().add(up), N, PAINT, s(i / n), i * 0.3); put(q, N, PAINT, s((i + 1) / n), i * 0.3 + 0.3); put(q.clone().add(up), N, PAINT, s((i + 1) / n), i * 0.3 + 0.3); idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    const m = Math.floor((l - 0.2) / every); for (let i = 0; i < m; i++) { const u = (i + 0.5) / m, w = 0.115 / l, p = at(u - w), q = at(u + w), r = at(u).add(V(0, -0.30, 0)), c = BUNTING[tint++ % BUNTING.length], k = tint * 1.7, s = 0.35 * sin(PI * u); const o = put(p, N, c, s, u * m * 0.3); put(q, N, c, s, u * m * 0.3); put(r, N, c.map((x) => x * 0.94), s + 1, k); idx.push(o, o + 1, o + 2); }
  };
  ring.forEach((p, i) => { cord(p, ring[(i + 1) % ring.length], 0.22, 0.36); cord(p, V(0, HANG, 0), 0.42, 0.42); });
  // The flag at the top, big enough to steer by.
  const W = 14, H = 8, o = pos.length / 3; for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) { const u = i / W, v = j / H, c = abs(v - 0.5) < 0.17 ? BUNTING[1] : BUNTING[0]; put(V(0.03 + u * 1.5 * 0.80, MAST - 0.06 - v * 0.95 * (1 - 0.35 * u) - 0.16 * u, u * 1.5 * 0.60), V(-0.6, 0, 0.8), c, -u, u * 5); }
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const a = o + i * (H + 1) + j, b = a + H + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); for (const [k, d, n] of [['position', pos, 3], ['normal', nor, 3], ['aCol', col, 3], ['aSway', sway, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(V(0, 3, 0), 8); return g;
}
const BLOW = /* glsl */ `attribute vec3 aCol; attribute vec2 aSway; uniform vec3 uAt;
vec3 blown(vec3 p){ vec3 w=windAt(p.xz+uAt.xz); if(aSway.x>=0.) return p+vec3(w.x,.12*length(w.xz)*step(1.,aSway.x),w.z)*aSway.x*.10+vec3(1.,0.,.6)*max(aSway.x-.4,0.)*.05*sin(uTime*5.+aSway.y);
  float u=-aSway.x; return p+vec3(-.6,.12,.8)*u*.17*sin(aSway.y*1.5-uTime*6.5)+vec3(0.,.10,0.)*u*sin(uTime*1.7); }`;

// ---- petals thrown up when a sheep comes home ------------------------------------------------------
const PETALS = 720;
function petals() {
  const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1, 2, 1); { const P = q.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.35 * P.getX(i) ** 2 * 4 * 0.5); } g.index = q.index; g.setAttribute('position', q.attributes.position);
  const a = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 4).fill(-99), 4), c = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 3), 3); g.setAttribute('aFrom', a); g.setAttribute('aGo', b); g.setAttribute('aCol', c); g.instanceCount = PETALS;
  const m = new THREE.Mesh(g, endless({ side: THREE.DoubleSide, fragmentShader: PLAIN, uniforms: { uOrigin: { value: new THREE.Vector2() } }, vertexShader: `attribute vec4 aFrom, aGo; attribute vec3 aCol; uniform vec2 uOrigin; varying vec3 vC; ${COMMON}${FIELD_GLSL}
    void main(){ float t=uTime-aGo.w, end=2.6+aFrom.w*1.6; if(t<0.||t>end){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
      float k=1.7, e=(1.-exp(-k*t))/k; vec3 p=aFrom.xyz-vec3(uOrigin.x,0.,uOrigin.y)+aGo.xyz*e+vec3(.35,0.,.26)*t; p.y-=1.15*(t-e)*1.05; float s=aFrom.w*40.; p.xz+=vec2(sin(t*3.+s),cos(t*2.6+s*1.3))*.12*min(t,1.);
      float a=t*(3.+aFrom.w*5.)+s, b=t*2.3+s*2.; vec3 u=vec3(cos(a),sin(a)*.6,sin(b)*.5), v=normalize(cross(u,vec3(sin(b),.4,cos(a)))); u=normalize(u); float w=.055*(.7+.6*aFrom.w)*smoothstep(end,end-.5,t); w=max(w,uPixel*distance(p,cameraPosition)*1.6*step(.001,w));
      vec3 q=p+(u*position.x+v*position.y+cross(u,v)*position.z)*w, N=cross(u,v), V=normalize(cameraPosition-q); float g=height(q.xz); q.y=max(q.y,g+.10);
      vC=haze(aCol*(uSunCol*(.30+.5*abs(dot(N,uSunDir))+.35*pow(sat(dot(-V,uSunDir)),2.))+ambient(N)),q); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 7; let next = 0;
  // Throws n of them up from x, y, z (world metres) at time t, over a patch `wide` metres across.
  m.throwUp = (x, y, z, t, n, wide = 0.5, strong = 1) => {
    for (let i = 0; i < n; i++) { const k = next++ % PETALS, d = Math.random() * PI * 2, r = sqrt(Math.random()) * wide, o = sqrt(Math.random()) * 1.7 * strong; a.setXYZW(k, x + sin(d) * r, y, z + cos(d) * r, Math.random()); b.setXYZW(k, sin(d) * o, (2.6 + Math.random() * 3.2) * strong, cos(d) * o, t + Math.random() * 0.12); c.setXYZ(k, ...(Math.random() < 0.55 ? [0.86, 0.83, 0.78] : BUNTING[Math.floor(Math.random() * 4)])); }
    a.needsUpdate = b.needsUpdate = c.needsUpdate = true;
  };
  m.clear = () => { b.array.fill(-99); b.needsUpdate = true; };
  return m;
}

// ---- everything together ------------------------------------------------------------------------------
const CAST = { size: 64, res: 1024 };
export function createFlock(renderer, posts) {
  const group = new THREE.Group(), shapes = [build({ body: 52, sides: 12, rings: 8, wool: true }), build({ body: 22, sides: 8, rings: 4, wool: true }), build({ body: 8, sides: 5, rings: 2, wool: false })];
  const sheepVert = `varying vec3 vP, vN, vL, vT; varying float vK, vShade; ${COMMON}${FIELD_GLSL}${MOVE}
    void main(){ vL=position; vT=aTint; vK=aKind; vec3 p=position, n=normal; move(p,n); vP=p; vN=n; vShade=treeShade(p.xz); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
  // Laid flat along the sun, seen from above. Red is sun lost, green is sky lost.
  const flat = Math.hypot(SUN_DIR.x, SUN_DIR.z) / SUN_DIR.y, away = [-SUN_DIR.x / Math.hypot(SUN_DIR.x, SUN_DIR.z) * flat, -SUN_DIR.z / Math.hypot(SUN_DIR.x, SUN_DIR.z) * flat], spot = { value: new THREE.Vector3(0, 0, 2 / CAST.size) };
  const LAY = `uniform vec3 uSpot; vec4 lay(vec3 p, float ground){ return vec4((p.xz+vec2(${f(away[0])},${f(away[1])})*max(0.,p.y-ground)-uSpot.xy)*uSpot.z,0.,1.); }`;
  const most = { side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };
  const target = new THREE.WebGLRenderTarget(CAST.res, CAST.res, { format: THREE.RGFormat, depthBuffer: false }), below = new THREE.Scene(), eye = new THREE.Camera(); own.uCast.value = target.texture;

  const animals = Array.from({ length: COUNT }, () => {
    const u = { uTurn: { value: new THREE.Matrix3() }, uAt: { value: V() }, uNeck: { value: new THREE.Vector4() }, uLeg: { value: [0, 1, 2, 3].map(() => new THREE.Vector2()) }, uEarSet: { value: new THREE.Vector2() }, uSize: { value: 1 }, uLamb: { value: 0 }, uWool: { value: new THREE.Color() }, uBlaze: { value: 0 } };
    const mesh = new THREE.Mesh(shapes[0], endless({ uniforms: u, side: THREE.DoubleSide, vertexShader: sheepVert, fragmentShader: SHEEP_FRAG })); mesh.renderOrder = 1; group.add(mesh);
    const dark = new THREE.Mesh(shapes[2], material({ ...most, uniforms: { ...u, uSpot: spot }, vertexShader: `${MOVE}${LAY} void main(){ vec3 p=position, n=normal; move(p,n); gl_Position=lay(p,uAt.y); }`, fragmentShader: 'void main(){ gl_FragColor=vec4(.93,0.,0.,1.); }' })); dark.frustumCulled = false; below.add(dark);
    const under = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material({ ...most, uniforms: { ...u, uSpot: spot }, vertexShader: `uniform mat3 uTurn; uniform vec3 uAt, uSpot; uniform float uSize; varying vec2 vQ; void main(){ vQ=position.xy; vec3 p=uAt+uTurn*vec3(position.x*.42,0.,position.y*.72)*uSize; gl_Position=vec4((p.xz-uSpot.xy)*uSpot.z,0.,1.); }`, fragmentShader: 'varying vec2 vQ; void main(){ gl_FragColor=vec4(0.,.62*smoothstep(1.,.15,length(vQ)),0.,1.); }' })); under.frustumCulled = false; below.add(under);
    return { u, mesh, dark, under };
  });
  const foldAt = { value: V() }, foldG = buildFold(posts), fold = new THREE.Mesh(foldG, endless({ side: THREE.DoubleSide, uniforms: { uAt: foldAt }, fragmentShader: `varying vec3 vP, vN, vC; varying float vCloth; ${COMMON}${FIELD_GLSL}
      void main(){ vec3 to=vP-cameraPosition; float l=length(to); if(l<.5) discard; vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.) N=-N; float s=dot(N,uSunDir);
        vec3 c=vC*(uSunCol*(vCloth>0.?max(sat(s),sat(-s)*.62)*.9+.08:sat(s))*treeShade(vP.xz)+ambient(N)); gl_FragColor=vec4(haze(c,vP),1.); }`,
    vertexShader: `varying vec3 vP, vN, vC; varying float vCloth; ${COMMON}${BLOW} void main(){ vC=aCol; vCloth=step(.001,abs(aSway.x)); vP=uAt+blown(position); vN=normal+vec3(sin(aSway.y*1.5-uTime*6.5))*.35*step(.5,abs(aSway.x)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }` }));
  fold.renderOrder = 1; group.add(fold);
  const foldDark = new THREE.Mesh(foldG, material({ ...most, defines: { ENDLESS: 1 }, uniforms: { ...own, uAt: foldAt, uSpot: spot }, vertexShader: `${COMMON}${BLOW}${LAY} void main(){ vec3 p=uAt+blown(position); gl_Position=lay(p,uAt.y); }`, fragmentShader: 'void main(){ gl_FragColor=vec4(.80,0.,0.,1.); }' })); foldDark.frustumCulled = false; below.add(foldDark);
  const confetti = petals(); group.add(confetti);

  const turn = new THREE.Matrix4(), q = new THREE.Quaternion(), tip = new THREE.Quaternion(), up = V(0, 1, 0), lean = V(), FALLS = { walk: [0.25, 0.75, 0, 0.5], run: [0.42, 0.52, 0, 0.10] };
  group.visible = false;
  // Poses every sheep for this moment. x, z is where he is; `glow` how brightly the ring on the ground shines, 0 to 1; `light` is for phones.
  group.show = (herd, x, z, camera, glow, light = false) => {
    const [NEAR, MIDDLE] = PLAINER[light ? 1 : 0];
    const p = CAST.size / CAST.res; spot.value.x = Math.round((x - origin.x) / p) * p; spot.value.y = Math.round((z - origin.z) / p) * p; own.uCastAt.value.set(spot.value.x, spot.value.y, 1 / CAST.size);
    own.uRing.value.set(FOLD.x - origin.x, FOLD.z - origin.z, FOLD.r, glow); foldAt.value.set(FOLD.x - origin.x, height(FOLD.x, FOLD.z), FOLD.z - origin.z); fold.position.copy(foldAt.value); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
    animals.forEach(({ u, mesh, dark, under }, i) => {
      const s = herd.sheep[i]; mesh.visible = dark.visible = under.visible = !!s; if (!s) return;
      const run = smoothstep(s.v, 2.2, 3.6), trot = smoothstep(s.v, 0.05, 0.8), beat = s.phase * PI * 2, lamb = s.kind === 'lamb' ? 1 : 0, size = s.size;
      u.uAt.value.set(s.x - origin.x, s.y + s.up + (0.045 * run * max(0, sin(beat + 0.6)) - 0.012 * trot * (1 - run) * abs(cos(beat))) * size, s.z - origin.z); mesh.position.copy(u.uAt.value);
      const pitch = run * 0.11 * sin(beat - 0.5) - clamp(s.vy * 0.10, -0.25, 0.25) * (s.up > 0 ? 1 : 0), roll = clamp(-s.spin * s.v * 0.035, -0.22, 0.22);
      tip.setFromAxisAngle(lean.set(s.tilt.z, 0, -s.tilt.x).normalize(), Math.atan(hypot(s.tilt.x, s.tilt.z)) * 0.8); q.setFromAxisAngle(up, s.heading).premultiply(tip).multiply(tip.setFromEuler(new THREE.Euler(pitch, 0, roll))); u.uTurn.value.setFromMatrix4(turn.makeRotationFromQuaternion(q));
      // Legs: planted for the first part of each step while the body passes over, then folded and swung through.
      const planted = lerp(0.62, 0.36, run), swing = trot * lerp(0.36, 0.72, run) * min(1, 0.45 + s.v * 0.35);
      for (let k = 0; k < 4; k++) { const w = ((s.phase - lerp(FALLS.walk[k], FALLS.run[k], run)) % 1 + 1) % 1, on = w < planted, a = on ? 1 - 2 * w / planted : -cos((w - planted) / (1 - planted) * PI), lift = on ? 0 : sin((w - planted) / (1 - planted) * PI), air = s.up > 0.02 ? 1 : 0;
        u.uLeg.value[k].set(lerp(a * swing, k < 2 ? 0.55 : -0.5, air * 0.8), lerp(lift * trot * lerp(0.75, 1.25, run), k < 2 ? 0.9 : 0.4, air * 0.8)); }
      const nod = 0.05 * trot * sin(beat * 2) * (1 - run) + 0.10 * run * sin(beat), chew = s.down > 0.8 ? 0.05 * sin(herd.time * 5 + i * 2) + 0.05 * sin(herd.time * 1.3 + i) : 0;
      u.uNeck.value.set(lerp(0.10 + 0.38 * run - 0.16 * s.watch * (1 - run) - 0.35 * s.call, lamb ? 1.95 : 2.12, s.down) + nod, s.look, lerp(0.15 - 0.30 * run + 0.10 * s.watch - 0.25 * s.call, -0.70, s.down) + chew, 0.34 * s.down);
      u.uEarSet.value.set(lerp(-0.35, 0.10, s.watch) + 0.12 * sin(herd.time * 0.9 + i * 3) - 0.3 * run, 0.35 * s.watch - 0.5 * run); u.uSize.value = size; u.uLamb.value = lamb; u.uBlaze.value = s.kind === 'black' ? 1 : 0;
      if (s.kind === 'black') u.uWool.value.setRGB(0.052, 0.040, 0.035); else { const k = 0.92 + 0.16 * s.luck; u.uWool.value.setRGB(0.70 * k, 0.625 * k, 0.50 * k * (0.94 + 0.12 * s.luck)); if (lamb) u.uWool.value.setRGB(0.78, 0.73, 0.63); }
      const d = hypot(mesh.position.x - camera.position.x, mesh.position.z - camera.position.z) / size; mesh.geometry = shapes[d < NEAR ? 0 : d < MIDDLE ? 1 : 2]; dark.geometry = shapes[d < NEAR ? 1 : 2]; under.material.visible = d < 40;
    });
    renderer.setRenderTarget(target); renderer.clear(); renderer.render(below, eye); renderer.setRenderTarget(null);
  };
  group.throwUp = confetti.throwUp; group.shapes = shapes;
  group.hide = () => { group.visible = false; own.uCastAt.value.z = 0; own.uRing.value.z = 0; confetti.clear(); };
  return group;
}

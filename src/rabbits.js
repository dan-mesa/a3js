// How the rabbits and their burrows look. A rabbit is built once, at three levels of detail, from soft shapes melted together. The vertex shader bounds it, sits it up, lays its ears back and tips it
// to the land, from a few numbers for each that warren.js works out. They cast shadows in the same way as the sheep (bunting.js), but only while one is near enough for it to be seen.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless } from './world.js';
import { height, origin, hash } from './terrain.js';
import { LAY, petals, dark, createCast } from './bunting.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, sqrt, abs, min, max, exp, log, floor, PI } = Math, TAU = PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4), v3 = (p) => `vec3(${p.map(f).join(',')})`;

// ---- a rabbit ------------------------------------------------------------------------
// Metres, facing +Z, feet at 0, crouched as it grazes. It is drawn SCALE times as large, so that it stands clear of the grass.
const SCALE = 1.42, SEEN = 95, DRAWN = 12, HOLES = 8, LEVELS = [[6, 18], [3, 11]];      // how far off one can be seen, how many are drawn at once, and where each is drawn more simply; the second pair is for phones
const BODY = 0, HEAD = 1, EAR = 2, FORE = 4, HIND = 6, FUR = 0, EYE = 1, TAIL = 2, PINK = 3;
const NECK = [0, 0.128, 0.108], SKULL = [0, 0.170, 0.158], ROOTS = [[0.017, 0.198, 0.132], [-0.017, 0.198, 0.132]], SHOULDER = [0.030, 0.088, 0.088], HIP = [0.050, 0.078, -0.060], RUMP = [0, 0.045, -0.085];
// [x, y, z, half-width, half-height, half-length] of each soft shape, then how closely they melt together.
const TRUNK = [[0, 0.108, -0.080, 0.074, 0.088, 0.094], [0, 0.096, 0.010, 0.064, 0.074, 0.110], [0, 0.100, 0.076, 0.056, 0.070, 0.066], [0, 0.132, 0.106, 0.046, 0.056, 0.054], [0.052, 0.070, -0.070, 0.034, 0.064, 0.074], [-0.052, 0.070, -0.070, 0.034, 0.064, 0.074], [0.034, 0.078, 0.080, 0.025, 0.050, 0.038], [-0.034, 0.078, 0.080, 0.025, 0.050, 0.038]];
const FACE = [[0, 0.172, 0.150, 0.039, 0.042, 0.049], [0, 0.160, 0.196, 0.022, 0.024, 0.032], [0.014, 0.156, 0.188, 0.017, 0.018, 0.024], [-0.014, 0.156, 0.188, 0.017, 0.018, 0.024], [0, 0.150, 0.126, 0.037, 0.039, 0.040]];
const outside = (shapes, k) => (p) => { let s = 0; for (const [x, y, z, a, b, c] of shapes) s += exp(-(hypot((p.x - x) / a, (p.y - y) / b, (p.z - z) / c) - 1) * min(a, b, c) * k); return -log(s) / k; };
function build({ trunk, face, sides, ears }) {
  const P = { position: [[], 3], normal: [[], 3], aKind: [[], 1], aBone: [[], 1], aTone: [[], 2] }, index = [];
  // aTone: how dark it is, and how white.
  const add = (g, kind, bone, tone) => { g.computeVertexNormals(); const o = P.position[0].length / 3, p = V(), A = g.attributes; for (let i = 0; i < A.position.count; i++) { p.fromBufferAttribute(A.position, i); P.position[0].push(p.x, p.y, p.z); P.normal[0].push(A.normal.getX(i), A.normal.getY(i), A.normal.getZ(i)); P.aKind[0].push(kind); P.aBone[0].push(bone); P.aTone[0].push(...tone(p, i)); } for (const i of g.index.array) index.push(o + i); };
  const ball = (n) => { const g = new THREE.IcosahedronGeometry(1, n); g.deleteAttribute('normal'); g.deleteAttribute('uv'); return mergeVertices(g, 1e-4); };
  // A ball, each point slid along its own ray until it meets the shape.
  const melt = (n, shapes, k, c, r) => { const g = ball(n), A = g.attributes.position, d = V(), p = V(), out = outside(shapes, k); for (let i = 0; i < A.count; i++) { d.fromBufferAttribute(A, i).multiply(V(...r)); let a = 0.1, b = 2.2; for (let j = 0; j < 20; j++) { const m = (a + b) / 2; if (out(p.copy(d).multiplyScalar(m).add(V(...c))) > 0) b = m; else a = m; } p.copy(d).multiplyScalar(a).add(V(...c)); A.setXYZ(i, p.x, p.y, p.z); } return g; };
  const strip = (m, n, at) => { const pos = [], idx = []; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) pos.push(...at(i / m, j / n)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; };
  add(melt(trunk, TRUNK, 90, [0, 0.098, -0.010], [0.07, 0.085, 0.17]), FUR, BODY, (p) => [0, 0.9 * smoothstep(0.066 - p.y, 0, 0.055) * smoothstep(0.095 - abs(p.x), 0, 0.05)]);
  add(melt(face, FACE, 150, [0, 0.165, 0.160], [0.034, 0.036, 0.062]), FUR, HEAD, (p) => { const nose = smoothstep(p.z, 0.220, 0.227) * smoothstep(0.010 - abs(p.x), 0, 0.004) * smoothstep(p.y, 0.156, 0.162), ring = exp(-(((p.z - 0.166) / 0.016) ** 2 + ((p.y - 0.178) / 0.015) ** 2)) * smoothstep(abs(p.x), 0.020, 0.030); return [nose * 0.8, max(0.65 * ring, smoothstep(0.152 - p.y, 0, 0.014) * 0.9, 0.35 * smoothstep(p.z, 0.200, 0.215)) * (1 - nose)]; });
  for (const s of [1, -1]) {
    const e = ball(max(1, face >> 2)); e.scale(0.0068, 0.0098, 0.0104); e.translate(s * 0.0340, 0.178, 0.166); add(e, EYE, HEAD, () => [0, 0]);
    // An ear: a long leaf, cupped forward, pink within.
    const r = ROOTS[s > 0 ? 0 : 1], L = 0.108, side = (back) => (u, v) => { const w = 0.0240 * sin(PI * min(1, 0.16 + u * 0.84)) ** 0.75 * (1 - 0.25 * u), a = (v - 0.5) * 2, cup = 0.55 * w * (1 - a * a); return [r[0] + s * (0.010 * u + 0.004) + a * w, r[1] - 0.006 + L * u, r[2] - 0.022 * u - cup + (back ? -0.0022 : 0.0006) * (1 - a * a)]; };
    add(strip(ears, 4, side(true)), FUR, EAR + (s > 0 ? 0 : 1), (p) => [0.55 * smoothstep(p.y - r[1], L * 0.72, L * 0.95), 0]); add(strip(ears, 4, (u, v) => side(false)(u, 1 - v)), PINK, EAR + (s > 0 ? 0 : 1), (p) => [0.35 * smoothstep(p.y - r[1], L * 0.8, L), 0]);
    const limb = (keys, bone, white) => { const at = (u) => { const k = u * (keys.length - 1), i = min(keys.length - 2, floor(k)), t = k - i; return keys[i].map((x, j) => lerp(x, keys[i + 1][j], t)); }; add(strip((keys.length - 1) * 2, sides, (u, v) => { const [x, y, z, w, h, flat] = at(u), a = v * TAU; return [s * x + cos(a) * w, y + sin(a) * h * flat, z + sin(a) * h * (1 - flat)]; }), FUR, bone + (s > 0 ? 0 : 1), (p) => [0, smoothstep(0.05 - p.y, 0, 0.05) * 0.45]); };
    limb([[0.030, 0.094, 0.082, 0.018, 0.022, 0.1], [0.029, 0.060, 0.094, 0.0135, 0.0145, 0], [0.028, 0.026, 0.103, 0.0105, 0.0105, 0], [0.028, 0.010, 0.110, 0.0115, 0.011, 0.5], [0.028, 0.0085, 0.128, 0.011, 0.008, 1], [0.028, 0.006, 0.136, 0.002, 0.002, 1]], FORE);
    limb([[0.056, 0.070, -0.050, 0.024, 0.030, 0.3], [0.060, 0.036, -0.090, 0.017, 0.018, 0.5], [0.060, 0.014, -0.112, 0.0125, 0.0125, 0.8], [0.060, 0.0115, -0.070, 0.0135, 0.0110, 1], [0.060, 0.0105, -0.020, 0.0150, 0.0100, 1], [0.060, 0.008, 0.006, 0.010, 0.0075, 1], [0.060, 0.007, 0.010, 0.002, 0.002, 1]], HIND);
  }
  const t = ball(max(2, face >> 1)); t.scale(0.026, 0.032, 0.022); t.translate(0, 0.118, -0.176); add(t, TAIL, BODY, (p) => [0.75 * smoothstep(p.y, 0.136, 0.146), 1]);
  const g = new THREE.BufferGeometry(); for (const [k, [d, n]] of Object.entries(P)) g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)); g.setIndex(index); g.boundingSphere = new THREE.Sphere(V(0, 0.15, 0), 0.6); return g;
}
// Where every part goes. uPose: how far it is stretched out (-1 gathered, 1 reaching), how far it sits up, and its head, down and round. uLegs: how far fore and hind legs reach, and how far its ears lie back and apart.
const MOVE = /* glsl */ `attribute float aKind, aBone; attribute vec2 aTone; uniform mat3 uTurn; uniform vec3 uAt; uniform vec4 uPose, uLegs; uniform float uSize;
mat3 aboutX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 aboutY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 aboutZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
void about(inout vec3 p, inout vec3 n, vec3 c, mat3 m){ p=c+m*(p-c); n=m*n; }
void move(inout vec3 p, inout vec3 n){ int b=int(aBone+.5); float side=p.x<0.?-1.:1.;
  if(b==2||b==3){ vec3 r=vec3(b==2?${f(ROOTS[0][0])}:-${f(ROOTS[0][0])},${f(ROOTS[0][1])},${f(ROOTS[0][2])}); float s=b==2?1.:-1.; about(p,n,r,aboutZ(-s*uLegs.w)*aboutX(-uLegs.z)); }
  if(b>=1&&b<=3){ about(p,n,${v3(SKULL)},aboutY(uPose.w)*aboutX(uPose.z)); }
  if(b>=4){ vec3 c=b<6?vec3(p.x,${f(SHOULDER[1])},${f(SHOULDER[2])}):vec3(p.x,${f(HIP[1])},${f(HIP[2])}); float a=b<6?uLegs.x:uLegs.y; p=c+(p-c)*(1.+.30*min(abs(a),1.2)); }   // a leg reaches as it swings
  if(b==4||b==5) about(p,n,vec3(b==4?${f(SHOULDER[0])}:-${f(SHOULDER[0])},${f(SHOULDER[1])},${f(SHOULDER[2])}),aboutX(-uLegs.x));
  if(b>=6) about(p,n,vec3(b==6?${f(HIP[0])}:-${f(HIP[0])},${f(HIP[1])},${f(HIP[2])}),aboutX(-uLegs.y));
  // Its back arches as its feet gather under it, and opens as they reach.
  float s=uPose.x; p.y+=(.030*max(-s,0.)-.012*max(s,0.))*(1.-p.z*p.z/.03)*step(float(b),3.5); p.z*=1.+.20*s; if(b<4) p.y=mix(p.y,.098+(p.y-.098)*(1.-.10*s),1.);
  // Sitting up, it turns about its rump, and its head stays level.
  float up=uPose.y; if(up>0.&&b<6){ float w=b==0?smoothstep(-.13,.04,p.z):1.; mat3 S=aboutX(-1.05*up*w); if(b>=1&&b<=3) about(p,n,${v3(NECK)},aboutX(.95*up)); if(b==4||b==5) about(p,n,${v3([0, SHOULDER[1], SHOULDER[2]])},aboutX(.75*up)); about(p,n,${v3(RUMP)},S); }
  p=uAt+uTurn*(p*uSize); n=normalize(uTurn*n); }`;
const RABBIT_FRAG = /* glsl */ `varying vec3 vP, vN, vL; varying vec3 vK; uniform vec3 uCoat, uBelly; uniform float uGrizzle, uPink; uniform vec2 uSee; ${COMMON}${FIELD_GLSL}
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1); return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z); }
void main(){ vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.&&vK.x>2.5) N=-N;
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.7,.35,l), k<.86?smoothstep(.40,.18,o)*.9:0.); if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  vec3 alb; float gloss=0., soft=1., near=smoothstep(9.,2.,l), low=mix(.50,1.,smoothstep(.0,.10,vL.y));
  if(vK.x>.5&&vK.x<1.5){ alb=mix(vec3(.018,.010,.007),vec3(.20,.03,.03),uPink); gloss=1.5; soft=0.; }
  else if(vK.x>2.5){ alb=vec3(.47,.29,.22)*(1.-.5*vK.y); }
  else { vec3 q=vL*vec3(260.,260.,120.); float a=n3(q), b=n3(vL*vec3(620.,620.,300.)), m=n3(vL*38.);
    alb=uCoat*(.78+.44*m); alb*=mix(1.,.50+1.0*mix(a,b,.5),uGrizzle*mix(.35,1.,near)); alb=mix(alb,alb*vec3(1.35,.95,.62),uGrizzle*exp(-dot(vL-vec3(0.,.165,.085),vL-vec3(0.,.165,.085))*420.)*.9);     // ticked with dark, and rusty at the nape
    alb=mix(alb,uBelly*(.85+.3*b),vK.z); alb*=1.-vK.y; N=normalize(N+(vec3(a,b,n3(q.zxy))-.5)*.65*near); }
  float s=dot(N,uSunDir), sun=treeShade(vP.xz)*sunThrough(vP,30.,.01,.004), down=smoothstep(-1.,.35,N.y); vec3 c=alb*(uSunCol*sun*(soft>0.?sat(s*.74+.26):sat(s))+ambient(N)*mix(.5,1.,down)*low);
  float rim=pow(1.-sat(dot(N,V)),2.2)*pow(sat(dot(-V,uSunDir)*.6+.4),2.); c+=alb*uSunCol*sun*rim*1.5*soft; if(vK.x>2.5) c+=vec3(.50,.14,.07)*uSunCol*sun*sat(-s)*.35;      // light round the edge of its fur, and through its ears
  if(gloss>0.) c+=uSunCol*sun*pow(sat(dot(N,normalize(V+uSunDir))),90.)*gloss+uSkyAmb*.12*pow(1.-sat(dot(N,V)),2.);
  gl_FragColor=vec4(haze(c,vP),1.); }`;
const COAT = { brown: [[0.205, 0.140, 0.082], [0.60, 0.52, 0.42], 1, 0], black: [[0.030, 0.024, 0.021], [0.060, 0.048, 0.042], 0.35, 0], white: [[0.74, 0.70, 0.63], [0.82, 0.79, 0.73], 0.12, 1] };

// ---- a burrow ------------------------------------------------------------------------------
// A low mound of earth with a dark way in, facing +Z, and what was dug out of it spread in front.
function buildBurrow() {
  const pos = [], dig = [], idx = [], M = 22, N = 40, bump = (x, z, k) => { const i = floor(x), j = floor(z), u = x - i, v = z - j; return lerp(lerp(hash(i, j, k), hash(i + 1, j, k), u), lerp(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v) - 0.5; };
  for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) {
    const a = j / N * TAU, u = i / M, r = u * (0.66 + 0.10 * sin(a * 3 + 1) + 0.05 * sin(a * 7)) * (1 + 0.45 * max(0, cos(a)) ** 3), x = sin(a) * r, z = cos(a) * r, dome = 0.34 * smoothstep(0.62 - hypot(x * 0.95, z - 0.02 - 0.20 * max(0, -z)), 0, 0.46) ** 0.8, spoil = 0.05 * smoothstep(1.0 - r, 0, 0.5);
    let y = max(dome * (1 - 0.95 * smoothstep(z, 0.26, 0.44)), spoil) + (bump(x * 9 + 40, z * 9 + 40, 1) * 0.045 + bump(x * 24 + 90, z * 24 + 90, 2) * 0.02) * smoothstep(1 - u, 0, 0.3) - 0.05 * smoothstep(u, 0.9, 1);
    const e = hypot(x / 0.155, (y - 0.085) / 0.125), into = z > 0.05 && z < 0.5 ? smoothstep(1.05 - e, 0, 0.35) : 0; pos.push(x, y + 0.02 * into, z - 0.30 * into); dig.push(into, r);
  }
  for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDig', new THREE.Float32BufferAttribute(dig, 2)); g.setIndex(idx); g.computeVertexNormals(); g.boundingSphere = new THREE.Sphere(V(0, 0.1, 0), 1.3); return g;
}

// ---- everything together ------------------------------------------------------------------------
export function createRabbits(renderer) {
  const group = new THREE.Group(), shapes = [build({ trunk: 20, face: 16, sides: 10, ears: 8 }), build({ trunk: 9, face: 7, sides: 6, ears: 4 }), build({ trunk: 4, face: 3, sides: 4, ears: 2 })], cast = createCast(renderer), { below } = cast;
  const vert = `varying vec3 vP, vN, vL; varying vec3 vK; ${COMMON}${MOVE} void main(){ vL=position; vK=vec3(aKind,aTone); vec3 p=position, n=normal; move(p,n); vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
  const animals = Array.from({ length: DRAWN }, () => {
    const u = { uTurn: { value: new THREE.Matrix3() }, uAt: { value: V() }, uPose: { value: new THREE.Vector4() }, uLegs: { value: new THREE.Vector4() }, uSize: { value: SCALE }, uCoat: { value: new THREE.Color() }, uBelly: { value: new THREE.Color() }, uGrizzle: { value: 1 }, uPink: { value: 0 } };
    const mesh = new THREE.Mesh(shapes[0], endless({ uniforms: u, side: THREE.DoubleSide, vertexShader: vert, fragmentShader: RABBIT_FRAG })); mesh.renderOrder = 1; group.add(mesh);
    const shade = new THREE.Mesh(shapes[2], dark({ uniforms: u, vertexShader: `${MOVE}${LAY} uniform float uFloor; void main(){ vec3 p=position, n=normal; move(p,n); gl_Position=lay(p,uFloor); }`, fragmentShader: 'void main(){ gl_FragColor=vec4(.9,.35,0.,1.); }' })); shade.material.uniforms.uFloor = u.uFloor = { value: 0 }; shade.frustumCulled = false; below.add(shade);
    return { u, mesh, shade };
  });
  const mound = buildBurrow(), burrows = Array.from({ length: HOLES }, () => {
    const u = { uAt: { value: V() }, uFace: { value: new THREE.Vector2() } }, m = new THREE.Mesh(mound, endless({ uniforms: u, side: THREE.DoubleSide, vertexShader: `attribute vec2 aDig; uniform vec3 uAt; uniform vec2 uFace; varying vec3 vP, vN, vL; varying vec2 vD; ${COMMON}${FIELD_GLSL}
      vec3 turned(vec3 v){ return vec3(uFace.y*v.x+uFace.x*v.z,v.y,uFace.y*v.z-uFace.x*v.x); } void main(){ vL=position; vD=aDig; vP=uAt+turned(position); vP.y+=height(vP.xz)-.01; vN=turned(normal); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `varying vec3 vP, vN, vL; varying vec2 vD; ${COMMON}${FIELD_GLSL} void main(){ vec3 N=normalize(vN); if(N.y<-.2) N=-N; float a=vnoise(vL.xz*26.+vL.y*19.), b=vnoise(vL.xz*90.+vL.y*70.), c0=vnoise(vL.xz*7.+5.);
      N=normalize(N+(vec3(a,b,vnoise(vL.zx*60.))-.5)*.7); vec3 alb=mix(vec3(.090,.058,.032),vec3(.265,.185,.108),a*.5+b*.35+c0*.2); float moss=smoothstep(.50,.75,c0+.5*smoothstep(.10,.28,vL.y)-.4*vD.x)*step(vL.z,.28); alb=mix(alb,fieldMap(vP.xz).rgb*(.6+.7*b),moss*.85); float dark=1.-.97*smoothstep(.10,.75,vD.x);
      vec2 o=openTo(vP.xz); vec3 c=alb*dark*(uSunCol*sat(dot(N,uSunDir))*treeShade(vP.xz)*o.x*sunThrough(vP,34.,.01,.004)+ambient(N)*o.y); gl_FragColor=vec4(haze(c,vP),1.); }` })); m.renderOrder = 1; group.add(m); return { u, m };
  });
  const confetti = petals(); group.add(confetti); let until = 0, casting = false;
  const turn = new THREE.Matrix4(), q = new THREE.Quaternion(), tip = new THREE.Quaternion(), up = V(0, 1, 0), lean = V(), euler = new THREE.Euler();
  // Poses those near him for this moment. x, z is where he is, and `light` is for phones.
  group.show = (warren, x, z, camera, t, light = false) => {
    const near = warren.rabbits.filter((r) => r.state !== 'down' || r.peek).map((r) => ({ r, d: hypot(r.x - x, r.z - z) })).filter((n) => n.d < SEEN).sort((a, b) => a.d - b.d).slice(0, DRAWN), [NEAR, MIDDLE] = LEVELS[light ? 1 : 0], shady = near.length > 0 && near[0].d < 30;
    if (shady) cast.centre(x, z); else if (casting) cast.off(); casting = shady;
    animals.forEach(({ u, mesh, shade }, i) => {
      const r = near[i]?.r; mesh.visible = shade.visible = !!r; if (!r) return; const run = smoothstep(r.v, 2.2, 5), k = r.phase % 1, air = r.up > 0 ? 1 : 0, go = air ? 1 : smoothstep(min(r.v, 1), 0.02, 0.4) || (k > 0.02 ? 1 : 0);
      // One bound: a push from behind, a long reach through the air, down on its forefeet, and its hind feet swung past them.
      const high = go * lerp(0.045, 0.13, run) * sin(PI * clamp(k / 0.72, 0, 1)), reach = air ? 0.5 : go * sin(TAU * (k + 0.06)) * lerp(0.35, 1, run), fore = air ? 0.9 : go * (k < 0.5 ? lerp(-0.2, 1.15, smoothstep(k, 0, 0.38)) : lerp(1.15, -0.75, smoothstep(k, 0.5, 0.9))) * lerp(0.4, 1, run), hind = air ? -1.6 : go * (k < 0.35 ? lerp(0.1, -1.95, smoothstep(k, 0, 0.20)) : lerp(-1.95, 0.55, smoothstep(k, 0.42, 0.92))) * lerp(0.4, 1, run);
      const pitch = air ? -clamp(r.vy * 0.13, -0.4, 0.4) : go * lerp(0.14, 0.24, run) * -cos(TAU * clamp(k / 0.85, 0, 1)), sink = r.peek ? 0.10 : 0, floor = height(r.x, r.z);
      u.uAt.value.set(r.x - origin.x, floor + r.up + high * SCALE + 0.012 - sink * 0.2, r.z - origin.z); mesh.position.copy(u.uAt.value); u.uFloor.value = floor; u.uSize.value = SCALE;
      tip.setFromAxisAngle(lean.set(r.tilt.z, 0, -r.tilt.x).normalize(), Math.atan(hypot(r.tilt.x, r.tilt.z)) * 0.9); q.setFromAxisAngle(up, r.heading + r.twist * (r.up > 0 ? (3.5 - r.vy) * 0.9 : 0) * (r.luck < 0.5 ? 1 : -1)).premultiply(tip).multiply(tip.setFromEuler(euler.set(pitch, 0, clamp(-r.spin * r.v * 0.012, -0.5, 0.5)))); u.uTurn.value.setFromMatrix4(turn.makeRotationFromQuaternion(q));
      const nibble = r.down * (1 - r.sit), chew = nibble > 0.5 ? 0.05 * sin(t * 13 + r.luck * 20) * (sin(t * 1.1 + r.luck * 9) > -0.3 ? 1 : 0) : 0, twitch = max(0, sin(t * 0.7 + r.luck * 31) - 0.96) * 9 * sin(t * 30);
      u.uPose.value.set(reach, r.sit, 0.55 * nibble + chew - 0.22 * run * go - pitch * 0.6, r.look); u.uLegs.value.set(fore, hind, lerp(lerp(0.45, 0.10, r.sit), 1.30, run) + twitch * 0.3, lerp(0.18, 0.04, run) + 0.05 * r.sit + twitch * 0.2);
      const [coat, belly, grizzle, pink] = COAT[r.coat], v = r.coat === 'brown' ? 0.86 + 0.34 * r.luck : 1; u.uCoat.value.setRGB(coat[0] * v, coat[1] * v, coat[2] * v); u.uBelly.value.setRGB(...belly); u.uGrizzle.value = grizzle; u.uPink.value = pink;
      const d = hypot(mesh.position.x - camera.position.x, mesh.position.z - camera.position.z) * camera.fov / 45; mesh.geometry = shapes[d < NEAR ? 0 : d < MIDDLE ? 1 : 2]; shade.geometry = shapes[d < MIDDLE ? 1 : 2];
    });
    const holes = warren.holes.map((h) => ({ h, d: hypot(h.x - x, h.z - z) })).filter((n) => n.d < 80).sort((a, b) => a.d - b.d).slice(0, HOLES); burrows.forEach(({ u, m }, i) => { const h = holes[i]?.h; m.visible = !!h; if (!h) return; u.uAt.value.set(h.x - origin.x, 0, h.z - origin.z); u.uFace.value.set(sin(h.face), cos(h.face)); m.position.set(u.uAt.value.x, height(h.x, h.z), u.uAt.value.z); });
    confetti.visible = t < until; if (confetti.visible) confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z); if (shady) cast.draw();
  };
  // Draws one of everything once, with nothing to be seen, so that the GPU has it all ready before the first rabbit comes in sight.
  group.ready = (draw) => { const one = [animals[0].mesh, burrows[0].m, confetti], was = one.map((m) => m.visible); for (const m of one) { m.visible = true; m.frustumCulled = false; } cast.centre(0, 0); cast.draw(); cast.off(); draw(); one.forEach((m, i) => { m.visible = was[i]; m.frustumCulled = m !== confetti ? true : false; }); };
  group.cheer = (e, t) => { if (e.type === 'caught') { confetti.throwUp(e.x, e.y + 0.3, e.z, t, e.coat === 'brown' ? 40 : 90, 0.3, 0.8); until = t + 5; } };
  group.hide = () => { group.visible = false; if (casting) cast.off(); casting = false; confetti.clear(); until = 0; };
  return group;
}

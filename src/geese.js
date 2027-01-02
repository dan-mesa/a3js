// How the picnic looks: the geese, the rug with its basket, parasol and food, whatever he has in his teeth, the light on the grass that shows what each goose can see, and the sign over the
// head of one that has noticed something. A goose is built once. Its neck is a curve that the vertex shader bends, so the same bird grazes, stares, sleeps and charges. Its wings lie folded and
// open out. The light itself is drawn by ground and grass (`watched` in field.js). picnic.js says what they are all doing.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless, own } from './world.js';
import { height, origin, LAWN } from './terrain.js';
import { pose } from './stage.js';
import { BONE } from './skeleton.js';
import { onFace, whenDog } from './anatomy.js';
import { LAY, petals, dark, createCast, createArrow } from './bunting.js';
import { GEESE, RAYS, FOODS, BASKET, PARASOL } from './picnic.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, sqrt, abs, exp, sign, min, max, PI } = Math, TAU = PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4);
const keyed = (keys, u) => { let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], t = clamp((u - a[0]) / (b[0] - a[0]), 0, 1), s = t * t * (3 - 2 * t); return a.map((x, k) => lerp(x, b[k], s)); };
const geometry = (parts, index) => { const g = new THREE.BufferGeometry(); for (const [name, [list, size]] of Object.entries(parts)) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size)); g.setIndex(index); return g; };

// ---- a goose ---------------------------------------------------------------------------
// Metres, facing +Z, feet at 0. Its back is about 0.55 high, and its head 1 m when it stands tall.
const BODY = 0, NECK = 1, HEAD = 2, JAW = 3, LEFT = 4, RIGHT = 5, WING = 6, EYE = 1, BILL = 2, FEATHER = 3, SKIN = 0;
const ROOT = V(0, 0.47, 0.19), HIP = 0.30, KNEE = 0.155, SHOULDER = V(0.10, 0.52, 0.12);
// The body: [along, height of its middle, half its width, half its height], from tail to breast.
const TRUNK = [[-0.47, 0.475, 0.012, 0.004], [-0.42, 0.468, 0.070, 0.012], [-0.35, 0.448, 0.092, 0.040], [-0.26, 0.418, 0.122, 0.092], [-0.12, 0.392, 0.156, 0.140], [0.04, 0.395, 0.168, 0.154], [0.17, 0.422, 0.150, 0.150], [0.26, 0.455, 0.112, 0.122], [0.315, 0.482, 0.066, 0.078], [0.34, 0.492, 0.008, 0.010]];
function buildGoose() {
  const P = { position: [[], 3], normal: [[], 3], aKind: [[], 1], aBone: [[], 2], aAt: [[], 2], aOpen: [[], 3], aOpenN: [[], 3] }, index = [];
  const put = (p, n, kind, bone, k = 1, at = [0, 0], open = p, openN = n) => { P.position[0].push(p.x, p.y, p.z); P.normal[0].push(n.x, n.y, n.z); P.aKind[0].push(kind); P.aBone[0].push(bone, k); P.aAt[0].push(...at); P.aOpen[0].push(open.x, open.y, open.z); P.aOpenN[0].push(openN.x, openN.y, openN.z); return P.position[0].length / 3 - 1; };
  const sheet = (m, n, place, each) => { const e = 1e-3, o = P.position[0].length / 3, N = (q, u, v) => q(u, min(1, v + e)).sub(q(u, max(0, v - e))).cross(q(min(1, u + e), v).sub(q(max(0, u - e), v))).normalize(); for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) each(i / m, j / n, place(i / m, j / n), (q) => N(q, i / m, j / n)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = o + i * (n + 1) + j, b = a + n + 1; index.push(a, b, a + 1, a + 1, b, b + 1); } };
  const around = (keys) => (u, v) => { const [z, y, w, h] = keyed(keys, lerp(keys[0][0], keys.at(-1)[0], u)), a = v * TAU; return V(cos(a) * w, y + sin(a) * h, z); };
  const shell = around(TRUNK); sheet(40, 26, shell, (u, v, p, N) => put(p, N(shell), SKIN, BODY, 1, [u, v]));
  // The neck is a ring at each of 20 steps along the curve; the shader puts it there.
  sheet(20, 14, (u, v) => V(cos(v * TAU), sin(v * TAU), 0), (u, v, p) => { const r = lerp(0.098, 0.040, smoothstep(u, 0, 0.75)) * (u < 0.03 ? 0.8 : 1); put(V(p.x * r, p.y * r, 0), V(p.x, p.y, 0), SKIN, NECK, u, [u, v]); });
  // The head, about the top of the neck, its bill ahead of it. The lower half of the bill opens.
  const ball = (c, r, kind, bone, m = 12, n = 12) => { const q = (u, v) => { const a = (u - 0.5) * PI, b = v * TAU; return V(c.x + r.x * cos(a) * cos(b), c.y + r.y * sin(a), c.z - r.z * cos(a) * sin(b)); }; sheet(m, n, q, (u, v, p) => put(p, p.clone().sub(c).divide(r).divide(r).normalize(), kind, bone, 1, [u, v])); };
  ball(V(0, 0.012, 0.018), V(0.046, 0.050, 0.068), SKIN, HEAD, 16, 18);
  const bill = (keys, bone) => { const q = around(keys); sheet(12, 12, q, (u, v, p, N) => put(p, N(q), BILL, bone, 1, [u, v])); };
  bill([[0.045, 0.010, 0.034, 0.030], [0.075, 0.012, 0.030, 0.026], [0.110, 0.004, 0.024, 0.016], [0.145, -0.002, 0.021, 0.010], [0.163, -0.005, 0.013, 0.007], [0.168, -0.006, 0.002, 0.002]], HEAD);
  bill([[0.045, -0.016, 0.026, 0.013], [0.085, -0.014, 0.023, 0.010], [0.130, -0.013, 0.018, 0.006], [0.155, -0.013, 0.010, 0.004], [0.158, -0.013, 0.002, 0.002]], JAW);
  for (const s of [1, -1]) ball(V(s * 0.0395, 0.022, 0.036), V(0.008, 0.0105, 0.0105), EYE, HEAD, 8, 10);
  // Legs, and a webbed foot of three toes.
  for (const s of [1, -1]) {
    const bone = s > 0 ? LEFT : RIGHT, x = s * 0.072, leg = (u, v) => { const [y, z, r] = keyed([[0, HIP + 0.03, -0.01, 0.044], [0.25, 0.235, -0.01, 0.024], [0.45, KNEE, -0.018, 0.0155], [0.6, 0.11, -0.010, 0.0115], [1, 0.012, 0, 0.0125]], u).slice(1), a = v * TAU; return V(x + cos(a) * r, y, z + sin(a) * r); };
    sheet(12, 9, leg, (u, v, p, N) => put(p, N(leg), u < 0.24 ? SKIN : BILL, bone));
    const foot = (u, v) => { const a = (v - 0.5) * 1.15, r = 0.122 * u * (1 - 0.16 * (1 - abs(cos(v * TAU)))); return V(x + sin(a) * r, 0.010 + 0.010 * (1 - u) + 0.006 * abs(cos(v * TAU)) * (1 - u), -0.02 + cos(a) * r); }; sheet(5, 12, foot, (u, v, p) => put(p, V(0, 1, 0), BILL, bone));
  }
  // Wings. s runs from shoulder to tip, c from the front edge to the back. Folded, each lies along the side, and its tip crosses over the tail.
  for (const side of [1, -1]) {
    const folded = (s, c) => { const z = lerp(0.215, -0.43, s ** 0.92), [, y, w, h] = keyed(TRUNK, clamp(z, -0.40, 0.3)), top = 0.90 - 0.15 * s, low = lerp(-0.34, 0.40, s ** 1.3) - 0.25 * sin(PI * min(1, s * 1.2)) * (1 - s), a = lerp(top, low, c) * 1.25, puff = 0.020 * sqrt(max(0, sin(PI * min(1, s * 0.92 + 0.08)))) * (1 - 0.6 * (2 * c - 1) ** 2) + 0.006; return V(side * max(0.004 + 0.02 * c, cos(a) * (w + puff)), y + sin(a) * (h + puff) + 0.012 * s, z); };
    const spread = (s, c) => { const finger = s > 0.6 ? 0.035 * (s - 0.6) / 0.4 * abs(sin(s * 40)) : 0.012 * abs(sin(s * 44)), lead = 0.17 + 0.05 * sin(s * PI) - 0.20 * s * s, long = lerp(0.30, 0.13, s * s) + finger; return V(side * (SHOULDER.x + 0.80 * s + 0.05 * c * s), SHOULDER.y + 0.02 + 0.06 * sin(s * PI) - 0.03 * c - 0.07 * c * c * (1 - s), lead - long * c - 0.09 * s * c); };
    sheet(44, 12, folded, (s, c, p, N) => put(p, N(folded).multiplyScalar(side), FEATHER, WING, side * max(0.001, s), [s, c], spread(s, c), N(spread).multiplyScalar(side)));
  }
  const g = geometry(P, index); g.boundingSphere = new THREE.Sphere(V(0, 0.5, 0), 1.3); return g;
}
// Where every part goes. uNeck is the curve after its root, uFace how the head is turned, uGait how far each leg swings and folds, uWing how far open the wings are, how high they beat and how wide the bill is.
const MOVE = /* glsl */ `
attribute float aKind; attribute vec2 aBone, aAt; attribute vec3 aOpen, aOpenN; uniform mat3 uTurn, uFace; uniform vec3 uAt, uNeck[3], uWing; uniform vec4 uGait; uniform float uSink, uBig;
const vec3 ROOT=vec3(${f(ROOT.x)},${f(ROOT.y)},${f(ROOT.z)});
mat3 pitch(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 bank(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
void move(inout vec3 p, inout vec3 n){
  int b=int(aBone.x+.5);
  if(b==1){ float u=aBone.y, v=1.-u; vec3 c=v*v*v*ROOT+3.*v*v*u*uNeck[0]+3.*v*u*u*uNeck[1]+u*u*u*uNeck[2], T=normalize(v*v*(uNeck[0]-ROOT)+2.*v*u*(uNeck[1]-uNeck[0])+u*u*(uNeck[2]-uNeck[1])+vec3(0.,1e-5,0.)), B=normalize(cross(T,vec3(1.,0.,0.))), S=cross(B,T); p=c+S*p.x+B*p.y; n=S*n.x+B*n.y; }
  else if(b==2||b==3){ if(b==3){ mat3 J=pitch(uWing.z); vec3 c=vec3(0.,-.008,.040); p=c+J*(p-c); n=J*n; } p=uNeck[2]+uFace*p*1.14; n=uFace*n; }
  else if(b==4||b==5){ vec2 w=b==4?uGait.xy:uGait.zw; float y=p.y; if(y<${f(KNEE + 0.02)}){ mat3 K=pitch(w.y*smoothstep(${f(KNEE + 0.02)},${f(KNEE - 0.02)},y)); vec3 c=vec3(p.x,${f(KNEE)},-.018); p=c+K*(p-c); n=K*n; } mat3 H=pitch(-w.x); vec3 h=vec3(p.x,${f(HIP)},-.01); p=h+H*(p-h); n=H*n; if(uSink>.1) p.y-=uSink*.1; }
  else if(b==6||aBone.x>5.5){ float side=sign(aBone.y), s=abs(aBone.y), k=uWing.x, e=smoothstep(s*.35,s*.35+.65,k); p=mix(p,aOpen,e); n=normalize(mix(n,aOpenN,e)); mat3 F=bank(side*uWing.y*(.45+.65*s)*e); vec3 h=vec3(side*${f(SHOULDER.x)},${f(SHOULDER.y)},0.); p=h+F*(p-h); n=F*n; }
  p.y-=uSink; p=uAt+uTurn*(p*uBig); n=normalize(uTurn*n);
}`;
const GOOSE_FRAG = /* glsl */ `varying vec3 vP, vN, vL; varying vec2 vS; varying float vK, vShade, vBone; uniform float uGrey; uniform vec2 uSee; ${COMMON}${FIELD_GLSL}
void main(){
  vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.) N=-N;
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.95,.45,l), k<.86?smoothstep(.62,.30,o)*.9:0.); if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  float near=smoothstep(11.,3.,l), occ=1., gloss=.05, soft=1.; vec3 white=vec3(.78,.755,.70), grey=vec3(.235,.205,.175), alb=white;
  if(vK<.5){ float back=uGrey*(vBone<.5?smoothstep(.34,.46,vL.y+.10*(vnoise(vL.xz*30.)-.5)):vBone<1.5?.85-.30*vS.x:.60); alb=mix(white,grey,back); float a=vnoise(vL.xz*vec2(70.,34.)+vL.y*50.), b=vnoise(vL.zy*vec2(150.,90.)+vL.x*60.); if(vBone>.5&&vBone<1.5) a=.5+.5*sin(vS.y*44.+vS.x*18.);      // the plumes of the neck lie in furrows
    alb*=mix(1.,.80+.16*a+.14*b,near); N=normalize(N+(vec3(a,b,vnoise(vL.zx*110.))-.5)*.34*near); occ=vBone<.5?mix(.55,1.,smoothstep(.22,.42,vL.y)):1.; }
  else if(vK<1.5){ alb=vec3(.012,.014,.022); gloss=2.2; soft=0.; float r=length(vS-vec2(.5)); }
  else if(vK<2.5){ alb=vec3(.86,.30,.035)*(.82+.25*vnoise(vL.xz*90.+vL.y*40.)); gloss=.35; soft=.35; }
  else { // rows of feathers: small on the shoulder, long towards the tip
    float s=vS.x, c=vS.y, row=c*5.+.25*sin(s*5.), i=floor(row), q=row-i, n=mix(13.,20.,step(2.,i)), x=s*n+mod(i,2.)*.5, w=abs(fract(x)-.5)*2., edge=smoothstep(.10,.0,abs(q-(1.-.42*w*w))), shaft=smoothstep(.12,.0,1.-w)*.5; float tone=hash21(vec2(floor(x),i));
    alb=mix(white,grey*mix(.75,1.15,tone),uGrey*.95); alb*=mix(1.,(.90+.12*tone)*(1.-.34*edge)*(1.-.10*shaft)*mix(.84,1.,smoothstep(0.,.5,q)),near*.9+.1); alb=mix(alb,white,uGrey*edge*.55); occ=.94; }
  float sun=vShade*sunThrough(vP,30.,.01,.004), d=mix(sat(dot(N,uSunDir)),sat(dot(N,uSunDir)*.78+.22),soft); vec3 c=alb*(uSunCol*d*sun*occ+ambient(N)*occ*1.05);
  c+=alb*uSunCol*sun*pow(1.-sat(dot(N,V)),2.5)*pow(sat(dot(-V,uSunDir)*.6+.4),2.)*.9*soft; if(vK>2.5) c+=alb*uSunCol*sun*.25*sat(-dot(N,uSunDir));
  if(gloss>.1) c+=uSunCol*sun*pow(sat(dot(N,normalize(V+uSunDir))),gloss>1.?140.:24.)*gloss*.35+uSkyAmb*pow(1.-sat(dot(N,V)),3.)*.15*gloss;
  gl_FragColor=vec4(haze(c,vP),1.); }`;
// The neck's curve, and how the head is tipped and turned, for each thing it does: p1, p2, p3, pitch, yaw.
const NECKS = {
  walk: [[0, 0.66, 0.31], [0, 0.76, 0.17], [0, 0.93, 0.27], 0.08, 0], tall: [[0, 0.68, 0.27], [0, 0.84, 0.19], [0, 1.05, 0.24], 0.0, 0], graze: [[0, 0.58, 0.44], [0, 0.34, 0.56], [0, 0.135, 0.47], 1.05, 0],
  charge: [[0, 0.52, 0.38], [0, 0.44, 0.50], [0, 0.50, 0.70], 0.02, 0], nap: [[0, 0.74, 0.28], [0.02, 0.76, 0.04], [0.05, 0.615, 0.01], 0.35, PI * 0.93],
};
const mixNeck = (a, b, k) => [0, 1, 2].map((i) => a[i].map((x, j) => lerp(x, b[i][j], k))).concat(lerp(a[3], b[3], k), lerp(a[4], b[4], k));

// ---- things to eat, and the rest --------------------------------------------------------
// Gathers coloured shapes. Each point has a colour and what it is made of: 0 plain, 1 wicker, 2 cloth, and how shiny it is. aHang is where it goes when he has it by the middle and both ends hang.
function kit() {
  const P = { position: [[], 3], normal: [[], 3], aCol: [[], 3], aMade: [[], 2], aHang: [[], 3], aHangN: [[], 3] }, index = [];
  const sheet = (m, n, place, tone, made = [0, 0.1], hang = null) => { const e = 1e-3, o = P.position[0].length / 3, normal = (q, u, v) => { const N = q(u, v + e).sub(q(u, v - e)).cross(q(u + e, v).sub(q(u - e, v))); return N.lengthSq() < 1e-16 ? V(0, 1, 0) : N.normalize(); };
    for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const u = clamp(i / m, 0.002, 0.998), v = j / n, p = place(u, v), N = normal(place, u, v), h = hang ? hang(u, v) : p, H = hang ? normal(hang, u, v) : N; P.position[0].push(...p); P.normal[0].push(...N); P.aCol[0].push(...(typeof tone === 'function' ? tone(u, v, p) : tone)); P.aMade[0].push(...made); P.aHang[0].push(...h); P.aHangN[0].push(...H); }
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = o + i * (n + 1) + j, b = a + n + 1; index.push(a, b, a + 1, a + 1, b, b + 1); } };
  const ball = (c, r, tone, made, m = 10, n = 14) => sheet(m, n, (u, v) => V(c[0] + r[0] * sin(u * PI) * cos(v * TAU), c[1] + r[1] * cos(u * PI), c[2] + r[2] * sin(u * PI) * sin(v * TAU)), tone, made);
  // Flat sides and straight edges: an outline, [x, z] in turn, from y0 to y1.
  const slab = (line, y0, y1, tone, made) => { const n = line.length, mid = line.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]); line.forEach((p, i) => { const q = line[(i + 1) % n]; sheet(1, 1, (u, v) => V(lerp(p[0], q[0], u), lerp(y0, y1, v), lerp(p[1], q[1], u)), tone, made); for (const y of [y0, y1]) sheet(1, 1, (u, v) => V(lerp(mid[0], lerp(p[0], q[0], u), v), y, lerp(mid[1], lerp(p[1], q[1], u), v)), tone, made); }); };
  const lathe = (line, n, tone, made, wave = () => 0) => sheet(line.length * 3, n, (u, v) => { const k = clamp(u, 0, 1) * (line.length - 1), i = min(line.length - 2, Math.floor(k)), r = lerp(line[i][0], line[i + 1][0], k - i), y = lerp(line[i][1], line[i + 1][1], k - i), a = v * TAU; return V(cos(a) * r * (1 + wave(v, u)), y, sin(a) * r * (1 + wave(v, u))); }, tone, made);
  const tube = (at, r, tone, made, m = 24, n = 9) => sheet(m, n, (u, v) => { const p = at(u), T = at(u + 0.01).sub(at(u - 0.01)).normalize(), A = V(0, 0, 1).cross(T); if (A.lengthSq() < 0.01) A.set(1, 0, 0).cross(T); A.normalize(); const B = T.clone().cross(A), a = v * TAU, R = typeof r === 'function' ? r(u) : r; return p.addScaledVector(A, cos(a) * R).addScaledVector(B, sin(a) * R); }, tone, made);
  return { sheet, ball, slab, lathe, tube, done: () => geometry(P, index) };
}
const MAKE = {
  sandwich(k) {
    const t = (r) => [[-r, -0.45 * r], [r, -0.45 * r], [0, 0.75 * r]], crust = [0.42, 0.20, 0.065], bread = [0.80, 0.66, 0.42];
    for (const y of [0, 0.066]) { k.slab(t(0.155), y, y + 0.030, crust); k.slab(t(0.148), y - 0.0015, y + 0.0315, bread); }
    k.slab(t(0.150), 0.032, 0.040, [0.72, 0.19, 0.13], [0, 0.4]); k.slab(t(0.160), 0.041, 0.049, [0.88, 0.58, 0.07], [0, 0.3]); k.sheet(36, 2, (u, v) => { const L = t(0.168), s = u * 3, i = min(2, Math.floor(s)), a = L[i], b = L[(i + 1) % 3], q = s - i, out = 1 + 0.10 * sin(u * 75) * v; return V(lerp(a[0], b[0], q) * lerp(0.2, out, v), 0.057 + 0.010 * sin(u * 92) * v, lerp(a[1], b[1], q) * lerp(0.2, out, v)); }, [0.17, 0.40, 0.045], [0, 0.3]);
  },
  cheese(k) {
    const Y = [0.90, 0.58, 0.075], rind = [0.80, 0.27, 0.035]; k.slab([[-0.155, -0.085], [0.155, -0.085], [0.0, 0.215]], 0, 0.125, Y, [0, 0.3]); k.slab([[-0.158, -0.100], [0.158, -0.100], [0.157, -0.082], [-0.157, -0.082]], -0.001, 0.127, rind, [0, 0.5]);
    for (const [x, y, z, r] of [[-0.05, 0.124, 0.00, 0.024], [0.05, 0.124, -0.045, 0.017], [0.012, 0.124, 0.085, 0.018], [-0.095, 0.124, -0.055, 0.013]]) k.ball([x, y, z], [r, 0.002, r], [0.52, 0.27, 0.02]); for (const s of [1, -1]) for (const [q, y, r] of [[0.28, 0.075, 0.026], [0.55, 0.045, 0.020], [0.74, 0.090, 0.014]]) k.ball([s * lerp(0.155, 0, q), y, lerp(-0.085, 0.215, q)], [r * 0.6, r, r], [0.52, 0.27, 0.02]);
  },
  pie(k) {
    k.lathe([[0.02, 0], [0.13, 0], [0.175, 0.055], [0.190, 0.060], [0.186, 0.050]], 32, [0.50, 0.56, 0.60], [0, 0.8]); k.lathe([[0.178, 0.052], [0.184, 0.068], [0.166, 0.078], [0.150, 0.070]], 60, [0.66, 0.36, 0.10], [0, 0.25], (v) => 0.03 * sin(v * TAU * 20)); k.ball([0, 0.058, 0], [0.158, 0.026, 0.158], [0.42, 0.035, 0.05], [0, 0.7], 8, 30);
    for (const a of [0.4, 0.4 + PI / 2]) for (const o of [-0.09, -0.03, 0.03, 0.09]) { const long = sqrt(0.158 ** 2 - o * o); k.sheet(10, 2, (u, v) => { const x = (u * 2 - 1) * long, z = o + (v - 0.5) * 0.030, h = 0.060 + 0.030 * sqrt(max(0, 1 - (x * x + z * z) / 0.026)) + 0.006 * sin(v * PI); return V(cos(a) * x - sin(a) * z, h, sin(a) * x + cos(a) * z); }, [0.74, 0.44, 0.14], [0, 0.25]); }
  },
  melon(k) {
    const R = 0.185, arc = (r, q) => [cos(q * PI) * r, sin(q * PI) * r]; for (const s of [1, -1]) k.sheet(10, 24, (u, v) => { const [x, y] = arc(R * u, v); return V(x, y, s * (0.012 + 0.030 * u)); }, (u) => (u > 0.93 ? [0.60, 0.68, 0.34] : u > 0.86 ? [0.80, 0.50, 0.36] : [0.80, 0.060, 0.055]), [0, 0.5]);
    k.sheet(4, 24, (u, v) => { const [x, y] = arc(R * (1 + 0.03 * sin(u * PI)), v); return V(x, y, lerp(-0.042, 0.042, u)); }, (u, v) => (sin(v * 60 + 2 * sin(u * 9)) > 0.2 ? [0.035, 0.13, 0.03] : [0.13, 0.32, 0.06]), [0, 0.5]); k.sheet(1, 8, (u, v) => V((v * 2 - 1) * R * 0.9, 0.0, lerp(-1, 1, u) * lerp(0.012, 0.040, abs(v * 2 - 1))), [0.80, 0.060, 0.055], [0, 0.5]);
    for (const s of [1, -1]) for (const [r, q] of [[0.10, 0.2], [0.10, 0.5], [0.10, 0.8], [0.135, 0.34], [0.135, 0.66], [0.062, 0.36], [0.062, 0.66]]) { const [x, y] = arc(r, q); k.ball([x, y, s * (0.013 + 0.030 * r / R)], [0.006, 0.010, 0.003], [0.02, 0.014, 0.012], [0, 0.7], 5, 7); }
  },
  sausages(k) {
    // Seven of them on a string. On the rug they lie in a curl; from his teeth both ends hang down.
    const N = 7, lie = (w) => V(0.20 * sin(w * 4.4) * (0.45 + 0.55 * abs(w)) + 0.03, 0.030, 0.30 * w + 0.07 * cos(w * 5)), hang = (w) => { const a = abs(w), bend = 0.10; return a < bend ? V(0.5 * sin(w / bend * PI / 2) * 0.16, 0.5 * 0.16 * (cos(w / bend * PI / 2) - 1), 0) : V(sign(w) * (0.080 + 0.015 * (a - bend)), -0.080 - 0.50 * (a - bend), 0.02 * sin(w * 9)); };
    const along = (at, r) => (u, v) => { const w = u * 2 - 1, T = at(w + 0.004).sub(at(w - 0.004)).normalize(), B = V(0, 0, 1).addScaledVector(T, -T.z); if (B.lengthSq() < 0.05) B.set(0, 1, 0).addScaledVector(T, -T.y); B.normalize(); const S = T.clone().cross(B), a = v * TAU, x = u * N, q = x - Math.floor(x), R = r * max(0.14, sqrt(max(0, 1 - abs(q * 2 - 1) ** 3.2))); return at(w).addScaledVector(S, cos(a) * R).addScaledVector(B, sin(a) * R); };
    k.sheet(112, 12, along(lie, 0.030), (u, v) => { const q = (u * N) % 1, e = abs(q * 2 - 1); return e > 0.95 ? [0.72, 0.60, 0.42] : [0.44 - 0.10 * e, 0.105 - 0.03 * e, 0.045].map((c) => c * (0.88 + 0.24 * sin(v * 9 + u * 30) ** 2)); }, [0, 1], along(hang, 0.030));
  },
};
// The basket: a woven box with round corners, its lid propped open, a handle over the top, and a cloth over the side.
function buildBasket() {
  const k = kit(), box = (a, x, z) => { const c = cos(a), s = sin(a); return [x * sign(c) * abs(c) ** 0.5, z * sign(s) * abs(s) ** 0.5]; }, W = [0.40, 0.255, 0.125];
  const side = (flip) => (u, v) => { const g = (flip ? 0.985 : 1) * lerp(0.86, 1, u), [x, z] = box(v * TAU, 0.300 * g, 0.205 * g); return V(x, 0.02 + 0.235 * u, z); }; k.sheet(10, 56, side(false), W, [1, 0.15]); k.sheet(4, 56, side(true), W.map((c) => c * 0.55), [1, 0]); k.sheet(2, 40, (u, v) => { const [x, z] = box(v * TAU, 0.275 * u, 0.185 * u); return V(x, 0.10, z); }, [0.05, 0.03, 0.015], [0, 0]);
  k.tube((u) => { const [x, z] = box(u * TAU, 0.303, 0.208); return V(x, 0.257, z); }, 0.014, W, [1, 0.2], 60, 7); k.tube((u) => { const a = u * PI; return V(cos(a) * 0.300, 0.24 + 0.24 * sin(a), 0); }, 0.013, W, [1, 0.2], 30, 7);
  const lid = (x, y, z) => V(x, 0.262 + sin(1.15) * (z + 0.205) - cos(1.15) * -y, -0.205 + cos(1.15) * (z + 0.205) * -0.35 + y); for (const y of [0, 0.014]) k.sheet(8, 20, (u, v) => lid((v * 2 - 1) * 0.295, y, lerp(-0.2, 0.0, u)), W, [1, 0.15]);
  k.sheet(14, 10, (u, v) => { const t = u * 1.3, x = lerp(-0.21, 0.06, v) + 0.02 * sin(u * 5); return t < 0.3 ? V(x, 0.272 + 0.008 * sin(v * 20), lerp(0.06, 0.222, t / 0.3)) : V(x, 0.272 - (t - 0.3) * 0.19, 0.222 + 0.014 * sin(v * 19 + u * 2)); }, [0.78, 0.74, 0.64], [2, 0]); return k.done();
}
// The parasol: a pole stuck in the ground, and eight scalloped panels.
const TOP = 2.95, RIM = 1.45;
function buildParasol() {
  const k = kit(); k.tube((u) => V(0, lerp(-0.3, TOP + 0.10, u), 0), (u) => (u > 0.985 ? 0.03 : 0.022), [0.72, 0.68, 0.60], [0, 0.3], 30, 10);
  const shade = (u, v) => { const a = v * TAU, panel = abs(sin(a * 4)), r = RIM * u * (1 - 0.055 * panel * u); return V(cos(a) * r, TOP - 0.52 * u ** 1.7 - 0.05 * panel * u * (1 - u) * 2, sin(a) * r); }, tone = (u, v) => (Math.floor(v * 8) % 2 ? [0.74, 0.060, 0.045] : [0.84, 0.79, 0.66]);
  for (let i = 0; i < 8; i++) { k.sheet(14, 8, (u, v) => shade(u, (i + v) / 8), () => tone(0, (i + 0.5) / 8), [2, 0]); k.sheet(2, 8, (u, v) => { const p = shade(1, (i + v) / 8); p.y -= u * (0.07 + 0.09 * sin(v * PI)); return p; }, () => tone(0, (i + 1.5) / 8), [2, 0]); k.tube((u) => V(cos(i / 8 * TAU) * u * 0.8, lerp(TOP - 0.62, TOP - 0.05 - 0.52 * 0.68, u), sin(i / 8 * TAU) * u * 0.8), 0.006, [0.5, 0.45, 0.38], [0, 0.2], 3, 5); }
  return k.done();
}
const SOLID = /* glsl */ `varying vec3 vP, vN, vC, vL; varying vec2 vM; uniform float uShine; ${COMMON}${FIELD_GLSL}
void main(){ vec3 to=vP-cameraPosition; float l=length(to); if(smoothstep(1.3,.5,l)>fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))) discard; vec3 V=-to/l, N=normalize(vN), alb=vC; if(dot(N,V)<0.) N=-N; float occ=1., near=smoothstep(12.,3.,l);
  if(vM.x>.5&&vM.x<1.5){ float a=atan(vL.z,vL.x)*14.+(vL.x-vL.z)*18., y=vL.y*52., over=sin(a*3.14159)*cos(floor(y)*3.14159), fl=fract(y); float w=mix(.5,(.55+.45*sign(over)*sin(fl*3.14159))*(.62+.38*abs(sin(a*3.14159))),near); alb*=.55+.75*w; occ=.6+.4*w; }      // woven
  else if(vM.x>1.5){ alb*=.94+.10*vnoise(vL.xz*60.+vL.y*40.); }
  else alb*=.90+.18*vnoise(vL.xz*120.+vL.y*90.);
  float s=dot(N,uSunDir), sun=treeShade(vP.xz)*sunThrough(vP,30.,.01,.004); vec3 c=alb*(uSunCol*(vM.x>1.5?max(sat(s),sat(-s)*.62)*.9+.08:sat(s*.9+.1))*sun*occ+ambient(N)*occ);
  c+=uSunCol*sun*pow(sat(dot(N,normalize(V+uSunDir))),40.)*.22*vM.y; c+=(alb*.5+vec3(.30,.16,.01))*uShine*(.35+pow(1.-sat(dot(N,V)),2.)*1.4); gl_FragColor=vec4(haze(c,vP),1.); }`;

// ---- everything together ------------------------------------------------------------------------
export function createGeese(renderer) {
  const group = new THREE.Group(), cast = createCast(renderer), { below } = cast, arrow = createArrow(), confetti = petals(), out = 'gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);'; group.add(confetti); group.visible = false;
  const add = (g, o, order = 1) => { const m = new THREE.Mesh(g, endless({ side: THREE.DoubleSide, ...o })); m.frustumCulled = false; m.renderOrder = order; group.add(m); return m; }, under = (g, o) => { const m = new THREE.Mesh(g, dark({ defines: { ENDLESS: 1 }, fragmentShader: 'void main(){ gl_FragColor=vec4(.85,0.,0.,1.); }', ...o, uniforms: { ...own, ...o.uniforms } })); m.frustumCulled = false; below.add(m); return m; };

  // ---- the rug and what stands by it --------------------------------------------
  // It lies over the lie of the land, a little rucked.
  const rugG = new THREE.PlaneGeometry(2, 2, 56, 48), rug = add(rugG, { vertexShader: `varying vec3 vP, vN; varying vec2 vQ; ${COMMON}${FIELD_GLSL}
    float ruck(vec2 q){ return .012*sin(q.x*3.1+q.y*1.7)+.009*sin(q.y*5.3-q.x*2.1)+.007*sin(q.x*9.+2.)*sin(q.y*7.); }
    vec3 lain(vec2 q){ vec2 r=q*vec2(${f(LAWN.wide + 0.06)},${f(LAWN.long + 0.06)}), w=uLawn+vec2(r.x*${f(cos(LAWN.turn))}+r.y*${f(sin(LAWN.turn))},-r.x*${f(sin(LAWN.turn))}+r.y*${f(cos(LAWN.turn))}); return vec3(w.x,max(height(w),.25*(height(w+vec2(.09,0.))+height(w-vec2(.09,0.))+height(w+vec2(0.,.09))+height(w-vec2(0.,.09))))+.062+ruck(r)*(1.+1.6*smoothstep(.8,1.,max(abs(q.x),abs(q.y)))),w.y); }
    void main(){ vQ=position.xy*vec2(${f(LAWN.wide + 0.06)},${f(LAWN.long + 0.06)}); vP=lain(position.xy); vN=normalize(cross(lain(position.xy+vec2(0.,.01))-vP,lain(position.xy+vec2(.01,0.))-vP)); if(vN.y<0.) vN=-vN; ${out} }`,
    fragmentShader: `varying vec3 vP, vN; varying vec2 vQ; ${COMMON}${FIELD_GLSL} void main(){ vec2 e=vec2(${f(LAWN.wide + 0.06)},${f(LAWN.long + 0.06)})-abs(vQ); float l=distance(vP,cameraPosition); if(min(e.x,e.y)<.05&&step(.5,fract((e.x<e.y?vQ.y:vQ.x)*42.))<.5) discard;
      vec2 g=vQ/.155, w=max(fwidth(g),.02), s=clamp((abs(fract(g*.5)*2.-1.)-.5)/w+.5,0.,1.); float k=(s.x+s.y)*.5; vec3 alb=mix(vec3(.82,.78,.69),vec3(.62,.035,.035),k); if(min(e.x,e.y)<.09) alb=vec3(.82,.78,.69); float thread=mix(1.,.86+.28*vnoise(vQ*260.),smoothstep(6.,2.,l)); vec3 N=normalize(vN);
      vec2 o=openTo(vP.xz); vec3 c=alb*thread*(uSunCol*sat(dot(N,uSunDir)*.95+.05)*treeShade(vP.xz)*o.x*sunThrough(vP,34.,.01,.004)+ambient(N)*o.y*dogShade(vP.xz)); gl_FragColor=vec4(haze(guided(c,vP.xz),vP),1.); }` });
  const thing = (g, shadow = true) => { const u = { uMid: { value: V() }, uTurned: { value: new THREE.Matrix3() }, uSize: { value: 1 }, uHang: { value: 0 }, uShine: { value: 0 } }, PUT = 'attribute vec3 aCol, aHang, aHangN; attribute vec2 aMade; uniform vec3 uMid; uniform mat3 uTurned; uniform float uSize, uHang;';
    const m = add(g, { uniforms: u, vertexShader: `${PUT} varying vec3 vP, vN, vC, vL; varying vec2 vM; void main(){ vL=position; vC=aCol; vM=aMade; vP=uMid+uTurned*(mix(position,aHang,uHang)*uSize); vN=uTurned*mix(normal,aHangN,uHang); ${out} }`, fragmentShader: SOLID }), s = shadow && under(g, { uniforms: u, vertexShader: `${PUT}${COMMON}${FIELD_GLSL}${LAY} void main(){ vec3 p=uMid+uTurned*(mix(position,aHang,uHang)*uSize); gl_Position=lay(p,height(p.xz)); }` }); return { u, set on(v) { m.visible = v; if (s) s.visible = v; } }; };
  const basket = thing(buildBasket()), parasol = thing(buildParasol()), foods = FOODS.map((o) => { const k = kit(); MAKE[o.kind](k); return thing(k.done()); });

  // ---- the gaggle -----------------------------------------------------------------
  const shape = buildGoose(), birds = Array.from({ length: GEESE }, (_, i) => {
    const u = { uTurn: { value: new THREE.Matrix3() }, uFace: { value: new THREE.Matrix3() }, uAt: { value: V() }, uNeck: { value: [V(), V(), V()] }, uWing: { value: V() }, uGait: { value: new THREE.Vector4() }, uSink: { value: 0 }, uBig: { value: i ? 1 : 1.12 }, uGrey: { value: i === 0 || i === 3 ? 1 : 0 } };
    const mesh = add(shape, { uniforms: u, vertexShader: `varying vec3 vP, vN, vL; varying vec2 vS; varying float vK, vShade, vBone; ${COMMON}${FIELD_GLSL}${MOVE} void main(){ vL=position; vS=aAt; vK=aKind; vBone=aBone.x; vec3 p=position, n=normal; move(p,n); vP=p; vN=n; vShade=treeShade(p.xz); ${out} }`, fragmentShader: GOOSE_FRAG });
    const shade = under(shape, { uniforms: u, vertexShader: `${MOVE}${LAY} void main(){ vec3 p=position, n=normal; move(p,n); gl_Position=lay(p,uAt.y); }` });
    const blob = under(new THREE.PlaneGeometry(2, 2), { uniforms: u, vertexShader: 'uniform mat3 uTurn; uniform vec3 uAt, uSpot; varying vec2 vQ; void main(){ vQ=position.xy; vec3 p=uAt+uTurn*vec3(position.x*.30,0.,position.y*.48); gl_Position=vec4((p.xz-uSpot.xy)*uSpot.z,0.,1.); }', fragmentShader: 'varying vec2 vQ; void main(){ gl_FragColor=vec4(0.,.55*smoothstep(1.,.15,length(vQ)),0.,1.); }' }); return { u, mesh, shade, blob, mood: 0, fear: 0, shown: 0 };
  });

  // ---- the sign over its head -------------------------------------------------------
  // A question mark that fills as it makes up its mind, then an exclamation mark.
  const sheetC = document.createElement('canvas'); sheetC.width = 256; sheetC.height = 128; { const c = sheetC.getContext('2d'); c.font = '900 112px ui-rounded, system-ui, -apple-system, "Segoe UI", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; ['?', '!'].forEach((t, i) => { c.lineWidth = 20; c.strokeStyle = '#f00'; c.strokeText(t, 64 + i * 128, 68); c.fillStyle = '#ff0'; c.fillText(t, 64 + i * 128, 68); }); }
  const glyphs = new THREE.CanvasTexture(sheetC), card = new THREE.PlaneGeometry(1, 1), signs = birds.map(() => { const u = { uGlyph: { value: glyphs }, uOver: { value: V() }, uSign: { value: V() } }; const m = add(card, { uniforms: u, transparent: true, depthTest: false, depthWrite: false, vertexShader: `uniform vec3 uOver, uSign; varying vec2 vQ; ${COMMON} void main(){ vQ=position.xy+.5; float away=distance(uOver,cameraPosition), s=max(.42,away*.052)*uSign.z; vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); gl_Position=projectionMatrix*viewMatrix*vec4(uOver+(R*position.x+U*(position.y+.5))*s,1.); }`,
    fragmentShader: `uniform sampler2D uGlyph; uniform vec3 uSign; varying vec2 vQ; void main(){ vec4 t=texture2D(uGlyph,vec2((vQ.x+uSign.x)*.5,vQ.y)); if(t.a<.02) discard; vec3 full=mix(vec3(1.6,.62,.04),vec3(1.9,.10,.04),uSign.x), c=mix(vec3(.93,.91,.84),full,step(vQ.y,mix(.10,.92,uSign.y))); gl_FragColor=vec4(mix(vec3(.03,.025,.02),c,smoothstep(.35,.65,t.g)),t.a); }` }, 20); return { u, m, big: 0 }; });

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), tip = new THREE.Quaternion(), axis = V(), UP = V(0, 1, 0), e = new THREE.Euler(), mouth = V(), hold = V(), across = new THREE.Quaternion(); let then = 0, glow = 0; whenDog(() => mouth.set(...onFace([0, -0.03, 0.085])));
  const HELD = { sandwich: [-0.085, 0.085], cheese: [-0.105, 0.095], pie: [-0.070, 0.115], melon: [-0.105, 0.070] };      // how far down and out from his mouth the middle of each is
  const lie = (u, p, up, turn, size = 1) => { u.uMid.value.set(p.x - origin.x, height(p.x, p.z) + up, p.z - origin.z); u.uTurned.value.setFromMatrix4(m4.makeRotationY(turn)); u.uSize.value = size; };

  group.show = (rules, x, z, camera) => {
    const dt = clamp(rules.time - then, 0, 0.1), ease = (rate) => 1 - exp(-rate * dt), t = (then = rules.time), { him } = rules; cast.centre(x, z); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
    lie(basket.u, BASKET, 0.05, LAWN.turn); lie(parasol.u, PARASOL, 0, 0.3); parasol.u.uTurned.value.setFromMatrix4(m4.makeRotationFromEuler(e.set(0.05, 0.3, 0.09 + 0.006 * sin(t * 1.7))));
    const wanted = rules.done ? [] : rules.wanted; glow += ((rules.carry ? 0 : 1) - glow) * ease(4);
    foods.forEach((o, i) => {
      const item = rules.foods[i], mine = rules.carry === item, { u } = o; o.on = !item.eaten && item.size > 0.01; u.uShine.value = wanted.includes(item) ? glow * (0.30 + 0.22 * sin(t * 4)) : 0; u.uHang.value = mine && item.kind === 'sausages' ? 1 : 0;
      if (!mine) return lie(u, item, 0.066, LAWN.turn + (item.kind === 'melon' ? 0.5 : i * 1.7));
      // In his teeth: held by one edge, and the sausages by the middle one.
      const head = pose.rot[BONE.head], k = item.size; u.uMid.value.copy(pose.point(BONE.head, hold.copy(mouth))); u.uTurned.value.setFromMatrix4(m4.makeRotationFromQuaternion(q.copy(head).multiply(across.setFromEuler(e.set(item.kind === 'sausages' ? 0 : item.kind === 'melon' ? 0 : 0.25, 0, 0))))); u.uSize.value = (item.kind === 'sausages' ? 1 : 0.70) * (0.25 + 0.75 * k);
      if (item.kind === 'sausages') { const h = him?.heading ?? 0, v = abs(him?.v ?? 0), sway = 0.10 * sin(t * 9) * min(1, v / 3); u.uTurned.value.setFromMatrix4(m4.makeRotationFromEuler(e.set(-min(0.5, v * 0.07), h, sway, 'YXZ'))); }
      else u.uMid.value.add(hold.set(0, ...HELD[item.kind]).applyQuaternion(head));
    });

    // Each goose, from what picnic.js says it is doing.
    birds.forEach((b, i) => {
      const g = rules.geese[i], { u } = b, run = smoothstep(g.v, 1.6, 4), on = smoothstep(g.v, 0.05, 0.4), beat = g.phase * TAU, big = u.uBig.value, chase = g.mood === 'chase'; b.fear += ((chase || g.mood === 'gloat' ? 1 : 0) - b.fear) * ease(7);
      const flap = g.wing * (0.25 + 0.85 * sin(t * (chase ? 21 : 15) + i)), waddle = on * (0.11 - 0.03 * run) * sin(beat); u.uSink.value = 0.245 * smoothstep(g.nap, 0, 1); u.uAt.value.set(g.x - origin.x, g.y + 0.012 * on * abs(cos(beat)) + 0.05 * run * abs(sin(beat)), g.z - origin.z);
      tip.setFromAxisAngle(axis.set(g.tilt.z, 0, -g.tilt.x).normalize(), Math.atan(hypot(g.tilt.x, g.tilt.z)) * 0.9); if (!axis.lengthSq()) tip.identity(); q.setFromAxisAngle(UP, g.heading + 0.05 * on * sin(beat)).premultiply(tip).multiply(across.setFromEuler(e.set(0.05 * g.down - 0.16 * g.neck * (1 - run) * (1 - g.nap) + 0.05 * run + (g.mood === 'gloat' ? -0.35 * g.wing : 0), 0, waddle))); u.uTurn.value.setFromMatrix4(m4.makeRotationFromQuaternion(q));
      const leg = (o) => { const p = (((g.phase + o) % 1) + 1) % 1, down = p < 0.6, a = down ? 1 - 2 * p / 0.6 : -cos((p - 0.6) / 0.4 * PI), up = down ? 0 : sin((p - 0.6) / 0.4 * PI); return [a * on * lerp(0.34, 0.62, run), up * on * lerp(0.7, 1.1, run)]; }; u.uGait.value.set(...leg(0), ...leg(0.5));
      let n = mixNeck(NECKS.walk, NECKS.tall, g.neck); n = mixNeck(n, NECKS.graze, smoothstep(g.down, 0, 1)); n = mixNeck(n, NECKS.charge, g.mood === 'gloat' ? 0 : g.wing); n = mixNeck(n, NECKS.nap, smoothstep(g.nap, 0, 1));
      const look = g.look * (1 - g.down) * (1 - g.nap), bob = on * (1 - g.wing) * 0.030 * sin(beat * 2), nib = g.down * 0.035 * max(0, sin(t * 7 + i * 2)) * (sin(t * 1.1 + i) > -0.2 ? 1 : 0), s = sin(look * 0.45), c = cos(look * 0.45);
      n.slice(0, 3).forEach(([X, Y, Z], k) => { const w = k / 2, zz = Z - ROOT.z; u.uNeck.value[k].set(lerp(X, X * c + zz * s, w), Y - nib * w, ROOT.z + lerp(zz, zz * c - X * s, w) + bob * w); });
      const breath = g.nap * 0.008 * sin(t * 1.9 + i); u.uNeck.value[2].y += breath; u.uFace.value.setFromMatrix4(m4.makeRotationFromEuler(e.set(n[3] - (g.mood === 'gloat' ? 0.5 * g.wing : 0), n[4] + look, 0, 'YXZ'))); const shout = g.mood === 'gloat' || chase ? 0.20 + 0.25 * max(0, sin(t * 11 + i * 2)) : 0; u.uWing.value.set(g.wing, flap, shout);
      b.mesh.visible = hypot(g.x - x, g.z - z) < 90;

      // What it can see, as light on the grass. It is there for as long as he knows where the goose is.
      b.shown += ((g.known > 0 && !rules.done && rules.reached && g.reach > 1 ? 1 : 0) - b.shown) * ease(5); own.uWatch.value[i].set(g.x - origin.x, g.z - origin.z, g.heading + g.look, b.shown > 0.02 ? g.reach : 0); own.uWary.value[i].set(g.aware, b.shown); for (let k = 0; k < RAYS; k++) own.uFar.value[i * 4 + (k >> 2)].setComponent(k & 3, lerp(own.uFar.value[i * 4 + (k >> 2)].getComponent(k & 3), g.far[k], dt ? ease(18) : 1));
      const o = signs[i], want = !rules.done && !g.nap && (chase || g.aware > 0.06) && g.mood !== 'gloat' ? 1 : 0; o.big += (want - o.big) * ease(14); o.m.visible = o.big > 0.03; if (o.m.visible) { o.u.uOver.value.set(g.x - origin.x, g.y + (chase ? 0.85 : 1.16) * big, g.z - origin.z); o.u.uSign.value.set(chase ? 1 : 0, chase ? 1 : g.aware, o.big * (1 + 0.10 * sin(t * 12) * (chase ? 1 : 0))); }
    });
    own.uWatching.value = GEESE;
    // A chalk ring as wide as he can be heard. None while he creeps.
    own.uRing.value.set(x - origin.x, z - origin.z, rules.loud > 1.2 ? rules.loud : 0, 0);
    if (him && !rules.done && rules.eating < 0 && rules.running) arrow.point(him, rules.lead(him), dt, 1); else arrow.off(); cast.draw();
  };
  group.cheer = (e, t) => {
    if (e.type === 'clear') confetti.throwUp(e.x, e.y - 0.4, e.z, t, 14 + 7 * e.times, 0.5); else if (e.type === 'back') confetti.throwUp(e.x, e.y, e.z, t, 12, 0.2); else if (e.type === 'done') for (let i = 0; i < 6; i++) { const a = i * PI / 3, x = e.x + sin(a) * 2, z = e.z + cos(a) * 2; confetti.throwUp(x, height(x, z) + 1, z, t + 0.2 + i * 0.25, 60, 1.2, 1.2); }
  };
  group.hide = () => { group.visible = false; then = glow = 0; for (const s of signs) s.big = 0; for (const b of birds) b.shown = b.fear = 0; arrow.off(); cast.off(); own.uRing.value.z = 0; own.uWatching.value = 0; confetti.clear(); };
  return group;
}

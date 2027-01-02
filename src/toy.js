// Bramble, his squeaky toy: a little plush ram with dusty-blue curls, an oatmeal face, mustard felt horns and plum hooves.
// Built from soft parts in thin shells of pile. His legs, ears and head hang and swing (`flop`), and he squashes when bitten (`squeeze`).
import * as THREE from 'three';
import { U, COMMON, material } from './shared.js';
import { LAYER_SHADOW } from './dog.js';
import { GRIP } from './actor.js';
import { SIZE } from './anatomy.js';

const SHELLS = 16;
const V = (x, y, z) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4), v3 = (p) => `vec3(${f(p.x)},${f(p.y)},${f(p.z)})`;
const BLUE = [0.150, 0.255, 0.370], OAT = [0.60, 0.47, 0.31], MUSTARD = [0.62, 0.33, 0.035], PLUM = [0.19, 0.035, 0.105], INK = [0.012, 0.010, 0.012];

// Parts that hang: pivot, the way they point at rest, and how readily they give way. He faces +Z.
const HEAD = V(0, 0.014, 0.040);
const LIMBS = [
  { pivot: HEAD, axis: V(0, 0.35, 1), give: 0.55 },
  { pivot: V(0.022, 0.040, 0.054), axis: V(1, -0.45, -0.15), give: 1.5 }, { pivot: V(-0.022, 0.040, 0.054), axis: V(-1, -0.45, -0.15), give: 1.5 },
  { pivot: V(0.021, -0.012, 0.026), axis: V(0.42, -0.22, 1), give: 1.3 }, { pivot: V(-0.021, -0.012, 0.026), axis: V(-0.42, -0.22, 1), give: 1.3 },
  { pivot: V(0.024, -0.012, -0.044), axis: V(0.75, -0.22, -0.8), give: 1.3 }, { pivot: V(-0.024, -0.012, -0.044), axis: V(-0.75, -0.22, -0.8), give: 1.3 },
];
LIMBS.forEach((l) => l.axis.normalize());

function build() {
  const out = { position: [], normal: [], aCol: [], aPile: [], aJoint: [], aWho: [] }, index = [];
  // Adds a mesh. col(p, n, uv) colours it; pile is [length, curliness]; who is the limb it hangs from (0: none) and weigh(p) how far it follows.
  const add = (g, { col, pile, who = 0, weigh = () => 1, gloss = 0 }) => {
    const base = out.position.length / 3, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, p = V(), n = V(), j = who ? LIMBS[who - 1].pivot : V(0, 0, 0);
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i).normalize();
      out.position.push(...p); out.normal.push(...n); out.aCol.push(...(typeof col === 'function' ? col(p, n, T.getY(i)) : col)); out.aPile.push(...pile, gloss); out.aJoint.push(...j); out.aWho.push(who, weigh(p));
    }
    for (const i of g.index.array) index.push(base + i);
  };
  const blob = (c, r, turn = null, w = 40, h = 28) => { const g = new THREE.SphereGeometry(1, w, h); g.scale(...r); if (turn) g.applyQuaternion(turn); g.translate(...c); return g; };
  // A round tube along points with a radius at each, closed at both ends.
  const tube = (at, radius, n = 28, m = 18) => {
    const pos = [], nor = [], uv = [], idx = [], c = V(), d = V(), a = V(), b = V(), side = V(0.3, 1, 0.2);
    for (let i = 0; i <= n; i++) {
      const u = i / n; c.copy(at(u)); d.copy(at(Math.min(1, u + 0.01))).sub(at(Math.max(0, u - 0.01))).normalize(); a.copy(side).addScaledVector(d, -side.dot(d)).normalize(); b.crossVectors(d, a); side.copy(a);
      const r = radius(u), k = (radius(Math.min(1, u + 0.01)) - radius(Math.max(0, u - 0.01))) / at(Math.min(1, u + 0.01)).distanceTo(at(Math.max(0, u - 0.01)));
      for (let j = 0; j <= m; j++) { const t = (j / m) * Math.PI * 2, q = a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t)); pos.push(...c.clone().addScaledVector(q, r)); nor.push(...q.addScaledVector(d, -Math.max(-4, Math.min(4, k))).normalize()); uv.push(j / m, u); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * (m + 1) + j; idx.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  };
  const round = (u, e = 0.16) => Math.sqrt(Math.max(0.0004, 1 - Math.max(0, (e - u) / e, (u - 1 + e) / e) ** 2)), fleece = [0.0085, 1], velour = [0.0016, 0], felt = [0.0009, 0];

  add(blob([0, 0.001, -0.010], [0.034, 0.030, 0.052], null, 64, 44), { col: BLUE, pile: fleece });
  add(blob([0, 0.012, -0.066], [0.010, 0.010, 0.011]), { col: BLUE, pile: [0.007, 1] });                                                // tail
  add(blob([0, 0.031, 0.060], [0.0255, 0.0245, 0.0250]), { col: OAT, pile: velour, who: 1 });                                       // face
  add(blob([0, 0.0225, 0.0800], [0.0175, 0.0140, 0.0150]), { col: OAT, pile: velour, who: 1 });                                          // muzzle
  add(blob([0, 0.0300, 0.0925], [0.0056, 0.0036, 0.0030], null, 24, 18), { col: PLUM, pile: felt, who: 1 });                         // a felt nose
  add(blob([0, 0.0465, 0.0520], [0.0225, 0.0150, 0.0210]), { col: BLUE, pile: [0.0075, 1], who: 1 });                               // a mop of curls
  for (const s of [1, -1]) {
    add(blob([s * 0.0125, 0.0355, 0.0825], [0.0036, 0.0042, 0.0030], null, 18, 14), { col: INK, pile: [0, 0], who: 1, gloss: 1 });  // button eyes
    // Horns: a flat curl beside each ear, ribbed with stitches.
    const horn = (u) => { const a = 1.9 - u * 5.0, r = 0.0135 * (1 - 0.50 * u); return V(s * (0.0215 + 0.010 * u), 0.0455 + Math.sin(a) * r - 0.004, 0.0500 - Math.cos(a) * r); };
    add(tube(horn, (u) => 0.0066 * (1 - 0.62 * u) * round(u, 0.10), 48, 14), { col: (p, n, u) => { const k = 0.72 + 0.28 * Math.min(1, Math.abs(Math.sin(u * 28)) * 2.2); return MUSTARD.map((c) => c * k); }, pile: felt, who: 1 });
    const e = LIMBS[s > 0 ? 1 : 2], turn = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), e.axis), mid = e.pivot.clone().addScaledVector(e.axis, 0.019);
    add(blob([...mid], [0.0105, 0.0215, 0.0038], turn, 28, 24), { col: (p, n) => (n.z > 0.25 ? PLUM.map((c) => c * 1.5) : BLUE), pile: velour, who: s > 0 ? 2 : 3 });
    for (const [i, long] of [[s > 0 ? 4 : 5, 0.052], [s > 0 ? 6 : 7, 0.050]]) {
      const l = LIMBS[i - 1], at = (u) => l.pivot.clone().addScaledVector(l.axis, long * u);
      add(tube(at, (u) => (0.0112 + 0.0022 * THREE.MathUtils.smoothstep(u, 0.5, 0.9)) * round(u, 0.22), 36, 22), { col: (p, n, u) => (u > 0.66 ? PLUM : OAT), pile: velour, who: i, weigh: (p) => THREE.MathUtils.smoothstep(p.clone().sub(l.pivot).dot(l.axis) / long, -0.15, 0.55) });
    }
  }
  return { out, index };
}

// How he hangs, squashes and lands. Shared by the picture and his shadow.
const PLUSH = /* glsl */ `
attribute vec3 aJoint; attribute vec2 aWho; attribute vec3 aPile;
uniform mat3 uTurn; uniform vec4 uToy, uLimb[${LIMBS.length}]; uniform vec3 uFlop, uJaw, uSide; uniform float uSqueeze, uFloor, uBig;
const vec3 GRIP=${v3(GRIP)}, HEAD=${v3(HEAD)};
vec3 spin(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void plush(inout vec3 p, inout vec3 n){
  int i=int(aWho.x+.5)-1;
  if(i>=0){ vec4 q=normalize(mix(vec4(0.,0.,0.,1.),uLimb[i],aWho.y)); p=aJoint+spin(q,p-aJoint); n=spin(q,n);
    if(i==1||i==2){ p=HEAD+spin(uLimb[0],p-HEAD); n=spin(uLimb[0],n); } }
  vec3 d=p-GRIP; float a=dot(d,uSide), h=dot(d,uJaw), w=exp(-a*a/.00075);
  p-=uJaw*h*w*uSqueeze; p+=(d-uJaw*h)*(1.-w)*uSqueeze*.26;            // pinched between his teeth, and plumper either side
  float z=p.z-GRIP.z; p+=uFlop*4.2*z*z/(1.+z*z*170.);                  // both ends sag
  p=uToy.xyz+uTurn*(GRIP+(p-GRIP)*uBig); n=uTurn*n;                    // as large beside him as it is beside Arlo p.y-=uFloor; p.y=uFloor+max(p.y,.002+.12*max(p.y,0.));    // flattened where he lies
}`;

export function createToy() {
  const group = new THREE.Group(), { out, index } = build(), m4 = new THREE.Matrix4(), size = { position: 3, normal: 3, aCol: 3, aPile: 3, aJoint: 3, aWho: 2 };
  const own = { uTurn: { value: new THREE.Matrix3() }, uLimb: { value: LIMBS.map(() => new THREE.Vector4(0, 0, 0, 1)) }, uFlop: { value: V(0, 0, 0) }, uJaw: { value: V(0, 1, 0) }, uSide: { value: V(0, 0, 1) }, uSqueeze: { value: 0 }, uFloor: { value: 0 }, uBig: { value: 1 } };
  const solid = new THREE.BufferGeometry(); for (const k in out) solid.setAttribute(k, new THREE.Float32BufferAttribute(out[k], size[k])); solid.setIndex(index);
  const g = new THREE.InstancedBufferGeometry(); g.index = solid.index; for (const k in out) g.setAttribute(k, solid.attributes[k]);
  g.setAttribute('aShell', new THREE.InstancedBufferAttribute(new Float32Array(SHELLS).map((_, i) => i / (SHELLS - 1)), 1)); g.instanceCount = SHELLS;
  const pile = new THREE.Mesh(g, material({ uniforms: own,
    vertexShader: `attribute float aShell; attribute vec3 aCol; varying vec3 vL, vN, vP, vC, vG; varying float vS; varying mat3 vM; ${COMMON} ${PLUSH}
      void main(){ vL=position; vS=aShell; vC=aCol; vG=aPile; vec3 p=position+normal*aPile.x*(aShell-.25), n=normal; plush(p,n); vN=n; vP=p; vP.y-=aShell*aShell*aPile.x*.16; vM=uTurn;
        gl_Position=aPile.x<=0.&&aShell>0. ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `uniform float uFloor; varying vec3 vL, vN, vP, vC, vG; varying float vS; varying mat3 vM; ${COMMON}
      vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
        return mix(mix(mix(h33(i).x,h33(i+e.yxx).x,f.x),mix(h33(i+e.xyx).x,h33(i+e.yyx).x,f.x),f.y),mix(mix(h33(i+e.xxy).x,h33(i+e.yxy).x,f.x),mix(h33(i+e.xyy).x,h33(i+e.yyy).x,f.x),f.y),f.z); }
      void main(){
        vec3 N=normalize(vN), V=normalize(cameraPosition-vP), alb=vC; float occ, shine=0.;
        if(vG.y>.5){                                                       // fleece: small tight curls, each a coil of yarn
          vec3 q=vL*128., c=floor(q), o=vec3(0.); float best=9.; for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) for(int k=-1;k<=1;k++){ vec3 g=c+vec3(i,j,k), r=g+.5+(h33(g)-.5)*.8-q; float d=dot(r,r); if(d<best){ best=d; o=r; } }
          float r=sqrt(best), coil=.5+.5*sin(r*17.+atan(o.y,o.x+.001)*1.+n3(vL*400.)*3.), top=1.08-r*r*1.25+coil*.10+n3(vL*1100.)*.22-.12;
          if(vS>0.&&vS>top) discard;
          N=normalize(N-vM*o*.95); occ=mix(.30,1.,sat(vS*.75+.25*coil+.1))*mix(.62,1.,smoothstep(.85,.25,r)); alb*=.82+.36*coil*vS; alb=mix(alb,alb*1.25+.02,smoothstep(.55,1.,vS));
        } else if(vG.x>0.){ float s=n3(vL*vec3(2100.)), t=n3(vL*260.); if(vS>0.&&s*.8+t*.25<vS*.8+.1) discard; occ=mix(.62,1.,vS); alb*=.86+.26*t; } // velour and felt
        else { occ=1.; shine=1.; }
        float ground=mix(.35,1.,smoothstep(-.9,.5,N.y+max(vP.y-uFloor-.06,0.)*8.)), sh=sunThrough(vP,42.,.022,.0022);
        float d=sat(dot(N,uSunDir)*.78+.22), rim=pow(1.-sat(dot(normalize(vN),V)),2.5)*pow(sat(dot(-V,uSunDir)*.6+.4),2.);
        vec3 c=alb*(uSunCol*d*sh*occ+(ambient(N)+fill(N))*occ*ground)+alb*uSunCol*(rim*1.5+.16*sat(dot(-V,uSunDir)))*sh*vS*(1.-shine);
        if(shine>0.){ vec3 R=reflect(-V,N); c+=.30*pow(sat(dot(R,normalize(vec3(.2,1.,.1)+V))),40.)*uSkyAmb*3.+uSunCol*pow(sat(dot(R,uSunDir)),120.)*sh*2.+ambient(R)*.05; }
        gl_FragColor=vec4(mist(c,-V,length(vP-cameraPosition)),1.); }` }));
  const dark = new THREE.Mesh(solid, material({ uniforms: own, vertexShader: `${PLUSH} void main(){ vec3 p=position+normal*aPile.x*.4, n=normal; plush(p,n); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: 'void main(){ gl_FragColor=vec4(0.); }' }));
  dark.layers.set(LAYER_SHADOW); pile.renderOrder = 1;
  for (const m of [pile, dark]) { m.frustumCulled = false; group.add(m); }
  group.visible = false;
  const q = new THREE.Quaternion(), to = V(0, 0, 0);
  // `floor` is the height of the ground under him. `head` is the turn of the head whose jaws hold him; it sets which way he is pinched.
  group.show = ({ pos, rot, flop, squeeze }, head, floor = 0) => {
    group.visible = true; own.uFloor.value = floor; own.uBig.value = SIZE; U.uToy.value.set(pos.x, pos.y, pos.z, 0.05); own.uTurn.value.setFromMatrix4(m4.makeRotationFromQuaternion(rot)); own.uFlop.value.copy(flop); own.uSqueeze.value = squeeze;
    LIMBS.forEach((l, i) => { q.setFromUnitVectors(l.axis, to.copy(l.axis).addScaledVector(flop, l.give).normalize()); own.uLimb.value[i].set(q.x, q.y, q.z, q.w); });
    if (head) { q.copy(rot).invert().multiply(head); own.uJaw.value.set(0, 1, 0).applyQuaternion(q); own.uSide.value.set(1, 0, 0).applyQuaternion(q); }
  };
  group.hide = () => { group.visible = false; U.uToy.value.set(0, -9, 0, 0.05); };
  return group;
}

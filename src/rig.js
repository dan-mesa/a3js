// How he deforms. Two layers, shared by skin, hair, eyes and shadow casters so they can never come apart:
//   1. his face, worked out procedurally in the sculpted pose: ears, jaw, tongue, breath (rig)
//   2. his skeleton, 30 bones blended as dual quaternions, which keeps folded joints full instead of pinched (skin)
import * as THREE from 'three';
import { HEAD, HEAD_PITCH, HEAD_SCALE, NECK_BASE, HEAD_PIVOT, TAIL_PIVOT, JAW, EYE } from './anatomy.js';
import { BONES, BONE, SOLIDS } from './skeleton.js';

const B = BONES.length, S = SOLIDS.length;
export const SHUT = -JAW.open;         // the jaw swing that closes his mouth. Any further and his lower jaw sinks into his skull
export const SEAL = [0.008, 0.002, 0.2]; // closed lips: how far the lower one lifts and moves forward, and how much of his chin tucks up with it
export const RIG = {
  uSunCol: { value: new THREE.Color() },    // the sun that reaches him: less than the field gets when he is under a tree. stage.js sets it
  uHeadRot: { value: new THREE.Vector3() }, // yaw, pitch, roll
  uWag: { value: new THREE.Vector2() }, uBreath: { value: 0 },
  uGaze: { value: new THREE.Vector2() }, uBlink: { value: 0 },
  uEar: { value: new THREE.Vector2() },     // left, right: up
  uEarAim: { value: new THREE.Vector2() },  // left, right: swivelled forward
  uPant: { value: new THREE.Vector2() },    // jaw swing, tongue swing. SHUT closes his mouth
  uSeal: { value: new THREE.Vector3(...SEAL) },
  uTongue: { value: 1 },                    // 1 hangs out as sculpted, 0 lies inside his mouth
  uDeep: { value: new THREE.Vector2() },    // tall grass around him: the height of its tops, and how deep it is (0 for none)
  uBones: { value: Array.from({ length: B * 2 }, (_, i) => new THREE.Vector4(0, 0, 0, i % 2 ? 0 : 1)) },
};
// Only the pass that poses his hair needs these.
export const FUR = {
  uSway: { value: Array.from({ length: B }, () => new THREE.Vector3()) },
  uSolidA: { value: SOLIDS.map(([, a, , r]) => new THREE.Vector4(...a, r)) }, uSolidB: { value: SOLIDS.map(([, , b]) => new THREE.Vector4(...b, 0)) },
  uGround: { value: 0 }, uTilt: { value: new THREE.Vector2() }, // the ground's height under him, and how it slopes away
  uSettle: { value: 2 }, // how firmly hair that has been stood on end lies down again
  uStill: { value: 1 }, // 1 while he stands as sculpted: his coat already hangs right, so skip the physics
};

const f = (x) => x.toFixed(5), v = (a) => `vec3(${a.map(f).join(',')})`;
// Down the middle of his tongue, from the root to the tip, in head space (bake/tongue.mjs).
const TONGUE_Y = [-0.0551, -0.0537, -0.0553, -0.0630, -0.0680, -0.0721, -0.0797, -0.0893, -0.0983];
export const RIG_GLSL = /* glsl */ `
uniform vec3 uSeal, uHeadRot; uniform float uBreath, uBlink, uTongue; uniform vec2 uWag, uEar, uEarAim, uGaze, uPant;
uniform vec4 uBones[${B * 2}];
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
mat3 rotZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
float gTail = 0.; // 1 on the tail, set before calling rig()
float gLids = 1.; // 0 for the eyeball, which his lids slide over
float gSkull = -1.; // whether to treat a point as part of his head (-1: work it out)
float gJaw = -1., gTongue = 0.; // how far a point moves with the jaw (-1: work it out), and how far along the tongue it is
const vec3 HEAD=${v(HEAD)}, NB=${v(NECK_BASE)}, HP=${v(HEAD_PIVOT)}, TP=${v(TAIL_PIVOT)};
void turn(inout vec3 p, inout mat3 R, vec3 c, mat3 M){ p = c + M*(p-c); R = M*R; }
vec3 inSkull(vec3 p){ return transpose(rotX(${HEAD_PITCH.toFixed(4)}))*(p-HEAD)/${HEAD_SCALE.toFixed(3)}; }
bool ofSkull(vec3 p){ vec3 ax=HP-NB; return smoothstep(.5,1.05,dot(p-NB,ax)/dot(ax,ax)) > .9; }
float jawShare(vec3 h){ float a = .016-.013*smoothstep(.028,.054,h.z);  // the same split as jawWeight() in anatomy.js
  return smoothstep(-a, a, ${JAW.y.toFixed(4)}-${JAW.slope.toFixed(4)}*(h.z-${JAW.z.toFixed(4)})-h.y)*smoothstep(-.01,.02,h.z)*smoothstep(-.155,-.115,h.y); }
void rig(inout vec3 p, inout mat3 R){
  vec3 ax = HP-NB; float al = dot(ax,ax);
  float k = dot(p-NB, ax)/al;
  float w1 = smoothstep(-.05, .75, k), w2 = smoothstep(.5, 1.05, k);
  if (gSkull < 0. ? w2 > .9 : gSkull > .5) {
    mat3 H = rotX(${HEAD_PITCH.toFixed(4)});
    vec3 h = transpose(H)*(p-HEAD)/${HEAD_SCALE.toFixed(3)};
    if (uBlink*gLids > .001) {                                             // lids and the fur on them roll shut over the eyeball
      float sd = sign(h.x); vec3 C = HEAD+H*vec3(sd*${f(EYE.x)},${f(EYE.y)},${f(EYE.z)})*${HEAD_SCALE.toFixed(3)};
      mat3 E = H*rotY(sd*${f(EYE.yaw)})*rotX(${f(-EYE.pitch)}); vec3 l = transpose(E)*(p-C)/${HEAD_SCALE.toFixed(3)}; float er = length(l);
      float near = smoothstep(.0275,.0150,er)*smoothstep(-.004,.006,l.z)*uBlink;
      if (near > 0.) {
        float ring = length(l.yz), line = -.0042+14.*l.x*l.x, y = mix(l.y, line, near*.95*(l.y > line ? 1. : .8));
        y = clamp(y, -ring*.98, ring*.98);
        turn(p, R, C, E*rotX(atan(l.y,l.z)-asin(y/ring))*transpose(E)); h = transpose(H)*(p-HEAD)/${HEAD_SCALE.toFixed(3)};
      }
    }
    float e = smoothstep(.034,.075,abs(h.x))*smoothstep(.02,.06,h.y);
    if (e > 0.) { float sd = sign(h.x); vec2 t = sd > 0. ? vec2(uEar.x,uEarAim.x) : vec2(uEar.y,uEarAim.y); turn(p, R, HEAD+H*vec3(sd*.045,.045,-.015), rotY(-sd*t.y*e)*rotZ(sd*t.x*e)); }
    float j = gJaw < 0. ? jawShare(h) : gJaw;
    if (gTongue > 0. && uTongue < 1.) {                              // drawn back in, flat along the floor of his mouth
      const float Y[9] = float[9](${TONGUE_Y.map(f).join(',')});
      float q = clamp(gTongue,0.,.999)*8.; int i = int(q); float yc = mix(Y[i], Y[i+1], fract(q));
      vec3 g = vec3(h.x*.9, 0., .018+gTongue*.080); g.y = -.0535-.13*(g.z-.02)+(h.y-yc)*.55;
      p = HEAD + H*mix(g, h, uTongue)*${HEAD_SCALE.toFixed(3)};
    }
    if (gTongue > .5) { float s = smoothstep(.5,1.,gTongue); turn(p, R, HEAD+H*vec3(0.,-.0755,.1225)*${HEAD_SCALE.toFixed(3)}, rotX(uPant.y*s*uTongue)); }
    if (j > 0.) turn(p, R, HEAD+H*vec3(0.,${JAW.y.toFixed(4)},${JAW.z.toFixed(4)})*${HEAD_SCALE.toFixed(3)}, rotX(uPant.x*j));
    float seal = smoothstep(.10,.21,-uPant.x);                       // shut: the lower lip tucks up behind the upper, but his chin still shows
    if (j > 0. && seal > 0.) { vec3 u = inSkull(p); p += H*vec3(-u.x*.10, uSeal.x+clamp(-.050-u.y,0.,.022)*uSeal.z, uSeal.y)*seal*j*smoothstep(.02,.09,h.z); }
  }
  if (w1 > 0.) {
    vec3 r = uHeadRot;
    turn(p, R, HP, rotY(r.x*.55*w2)*rotX(r.y*.7*w2)*rotZ(r.z*w2));
    turn(p, R, NB, rotY(r.x*.45*w1)*rotX(r.y*.3*w1));
  }
  if (gTail > .5) { // a loose pendulum swing that builds toward the tip
    float s = sat(length(p-TP)/.38), a = uWag.x*s*(.5+.5*s);
    turn(p, R, TP, rotY(a)*rotZ(-a*.8)*rotX(uWag.y*s));
  }
  // Ribs swell with each breath.
  vec3 b = (p-vec3(0.,.4,.03))/vec3(.2,.2,.24);
  float g = exp(-dot(b,b)*1.4)*uBreath;
  p += vec3(p.x*.9, (p.y-.43)*.45, 0.)*g;
}
mat3 quatMat(vec4 q){ vec3 a=q.xyz*2.; float xx=q.x*a.x, yy=q.y*a.y, zz=q.z*a.z, xy=q.x*a.y, xz=q.x*a.z, yz=q.y*a.z; vec3 w=q.w*a;
  return mat3(1.-yy-zz, xy+w.z, xz-w.y,  xy-w.z, 1.-xx-zz, yz+w.x,  xz+w.y, yz-w.x, 1.-xx-yy); }
// Blends the bones into one turn and one shift.
void blendBones(vec4 bone, vec4 w, out mat3 M, out vec3 T){
  ivec4 i = ivec4(bone+.5)*2;
  vec4 q0 = uBones[i.x], q = q0*w.x, d = uBones[i.x+1]*w.x;
  if (w.y > 0.) { vec4 a = uBones[i.y]; float s = dot(q0,a) < 0. ? -w.y : w.y; q += a*s; d += uBones[i.y+1]*s; }
  if (w.z > 0.) { vec4 a = uBones[i.z]; float s = dot(q0,a) < 0. ? -w.z : w.z; q += a*s; d += uBones[i.z+1]*s; }
  if (w.w > 0.) { vec4 a = uBones[i.w]; float s = dot(q0,a) < 0. ? -w.w : w.w; q += a*s; d += uBones[i.w+1]*s; }
  float l = 1./length(q); q *= l; d *= l;
  M = quatMat(q); T = 2.*(q.w*d.xyz - d.w*q.xyz + cross(q.xyz, d.xyz));
}
void skin(inout vec3 p, inout mat3 R, vec4 bone, vec4 w){ mat3 M; vec3 T; blendBones(bone, w, M, T); p = M*p+T; R = M*R; }
void skinHead(inout vec3 p, inout mat3 R){ skin(p, R, vec4(${BONE.head}.,0.,0.,0.), vec4(1.,0.,0.,0.)); }
`;
export const FUR_GLSL = /* glsl */ `
uniform vec3 uSway[${B}]; uniform vec4 uSolidA[${S}], uSolidB[${S}]; uniform float uGround, uStill, uSettle; uniform vec2 uTilt;
float groundAt(vec2 p){ return uGround + dot(p-uDog.xy, uTilt); }
const vec4 REST_A[${S}] = vec4[${S}](${SOLIDS.map(([, a, , r]) => `vec4(${[...a, r].map(f).join(',')})`).join(',')});
const vec3 REST_B[${S}] = vec3[${S}](${SOLIDS.map(([, , b]) => v(b)).join(',')});
float solid(vec3 p, vec4 a, vec3 b, out vec3 dir){ vec3 e=b-a.xyz, q=p-a.xyz; vec3 o=q-e*clamp(dot(q,e)/dot(e,e),0.,1.); float l=length(o)+1e-6; dir=o/l; return l-a.w; }
`;

// ---- posing from JavaScript ---------------------------------------------
const rest = BONES.map((b) => new THREE.Vector3(...b.pivot)), solids = SOLIDS.map(([n, a, b]) => [BONE[n], new THREE.Vector3(...a), new THREE.Vector3(...b)]);
const tmp = new THREE.Vector3();
// A pose is a world position for each joint and a world turn away from the sculpted pose.
export class Pose {
  constructor() { this.pos = rest.map((p) => p.clone()); this.rot = rest.map(() => new THREE.Quaternion()); }
  copy(o) { o.pos.forEach((p, i) => this.pos[i].copy(p)); o.rot.forEach((q, i) => this.rot[i].copy(q)); return this; }
  // Where a point of the sculpted dog ends up if it rides on one bone.
  point(bone, p, out = new THREE.Vector3()) { return out.copy(p).sub(rest[bone]).applyQuaternion(this.rot[bone]).add(this.pos[bone]); }
  // Stand him, as sculpted, anywhere.
  place(position, turn) { rest.forEach((r, i) => { this.pos[i].copy(r).applyQuaternion(turn).add(position); this.rot[i].copy(turn); }); return this; }
}
export const restPivot = rest;
export function applyPose(pose) {
  const u = RIG.uBones.value;
  for (let i = 0; i < B; i++) {
    const q = pose.rot[i], t = tmp.copy(rest[i]).applyQuaternion(q).sub(pose.pos[i]).negate();
    u[i * 2].set(q.x, q.y, q.z, q.w);
    u[i * 2 + 1].set(0.5 * (t.x * q.w + t.y * q.z - t.z * q.y), 0.5 * (t.y * q.w + t.z * q.x - t.x * q.z), 0.5 * (t.z * q.w + t.x * q.y - t.y * q.x), -0.5 * (t.x * q.x + t.y * q.y + t.z * q.z));
  }
  solids.forEach(([b, a, c], i) => { pose.point(b, a, tmp); FUR.uSolidA.value[i].set(tmp.x, tmp.y, tmp.z, SOLIDS[i][3]); pose.point(b, c, tmp); FUR.uSolidB.value[i].set(tmp.x, tmp.y, tmp.z, 0); });
}

// Assembles the baked dogs: skin, hair and eyes.
import * as THREE from 'three';
import { COMMON, SKY_GLSL, material, drawsFloats } from './shared.js';
import { RIG, BUILD, RIG_GLSL, FUR, FUR_GLSL } from './rig.js';
import { ribbonBatch, dataTexture, BATCH_GLSL } from './batch.js';
import { EYE, HEAD, headToWorld, whenDog, become } from './anatomy.js';

export const headPosition = new THREE.Vector3(...HEAD); // where his head is now; keep it up to date when he moves

const TYPES = { Float32Array, Int16Array, Uint8Array, Int8Array, Uint32Array };
export const LAYER_SHADOW = 1;

// Skylight plus the soft warm bounce his own white chest throws back.
// Fur sits below the brightest tones, so sunlit white keeps its shape.
const BOUNCE = '\n#define COAT .74\nvec3 coatAmbient(vec3 n){ return mix(vec3(.36,.335,.26)*uDim, uSkyAmb*1.4, n.y*.5+.55)+fill(n); }\n// Sun on his white chest, thrown back up under his chin.\nvec3 chestGlow(vec3 p, vec3 n){ vec3 d = p-uChin.xyz; return uSunCol*(uChin.w*sat(.25-n.y)*exp(-dot(d,d)*120.)); }\n// Light left among tall grass, less the lower down.\nuniform vec2 uDeep, uWet; float soaked(float y){ return uWet.y*smoothstep(uWet.x+.04, uWet.x-.05, y); } float inGrass(vec3 p){ return mix(.36, 1., smoothstep(-1.,.25,(p.y-uDeep.x)/uDeep.y)); }';

const SKIN_VERT = /* glsl */ `
attribute vec4 aNrm, aCol, aBone, aWt;
varying vec3 vN, vC, vP; varying float vAo, vWet;
${COMMON}${RIG_GLSL}${BOUNCE}
void main(){
  vec3 p = position; mat3 R = mat3(1.);
#if defined(BODY)
  gTail = aCol.a; vWet = 0.;
#elif defined(TONGUE)
  gJaw = 1.; gTongue = aCol.a; vWet = .5;
#elif defined(EAR)
  gEar = earShare(aCol.a); vWet = 0.;
#else
  vWet = aCol.a;
#endif
  rig(p, R); skin(p, R, aBone, aWt);
  vN = R*aNrm.xyz; vAo = aNrm.w; vC = aCol.rgb*aCol.rgb*COAT; vP = p;
#if !defined(NOSE) && !defined(BODY)
  { float shut = smoothstep(.10,.21,-uPant.x)*smoothstep(.12,.3,vWet); vC *= 1.-.94*shut; vAo *= 1.-.9*shut; }   // no light gets in between closed lips
#endif
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const SKIN_FRAG = /* glsl */ `
varying vec3 vN, vC, vP; varying float vAo, vWet;
${COMMON}${BOUNCE}
${SKY_GLSL} uniform float uPale;
vec3 mirror(vec3 r, vec3 n){
  vec3 s = skyAt(r).rgb;
#ifndef NOSE
  s = mix(vec3(.03,.04,.016)*uSunCol, s, smoothstep(0.,.3,r.y)*smoothstep(-.5,.1,n.y));  // wet things that face down see grass
#endif
  return s;
}
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition-vP), H = normalize(V+uSunDir);
  float sh = sunThrough(vP, 60., .02, .003);
#ifdef NOSE
  if (vWet > .16) { vec2 q = vP.xy*1300.+vP.z*900.; N = normalize(N + (vec3(vnoise(q), vnoise(q+31.7), vnoise(q+77.1))-.5)*.5); } // pebbled leather
#endif
#ifdef TONGUE
  { vec2 q = vP.xy*2300.+vP.z*1700.; N = normalize(N + (vec3(vnoise(q), vnoise(q+31.7), vnoise(q+77.1))-.5)*.28); }
#endif
#ifndef NOSE
  sh *= mix(1., smoothstep(.34,.74,vAo), smoothstep(.2,.45,vWet));           // sun only reaches the front of his mouth
#endif
  float wrap = sat((dot(N,uSunDir)+.25)/1.25);
  vec3 amb = coatAmbient(N)+chestGlow(vP, N);
#ifndef NOSE
  amb = mix(amb, dot(coatAmbient(vec3(0.,.3,.95)), vec3(.3,.55,.15))*vec3(1.45,.86,.82), smoothstep(.2,.45,vWet)*(1.-.55*vAo));   // light in there has bounced off pink
#endif
#if defined(BODY) || defined(EAR)
  amb += uSunCol*.3*uPale;
#endif
  vec3 c = vC*(1.-.5*soaked(vP.y)*(1.-vWet))*(uSunCol*wrap*sh + amb*vAo);
  c += vC*vec3(.55,.16,.12)*uSunCol*sat(dot(N,uSunDir)*-.4+.35)*.25*sh*vWet; // light bleeding through skin
  float F = .035+.5*pow(1.-sat(dot(N,V)),5.);
  float glint = 1.1;
#ifndef NOSE
  glint *= smoothstep(.17,.4,vWet)*smoothstep(.35,.8,vAo);                     // dry lips don't sparkle
#endif
  c += vWet*(uSunCol*pow(sat(dot(N,H)),70.)*glint*sh + mirror(reflect(-V,N),N)*F*vAo*1.4 + uSkyAmb*pow(sat(dot(N,normalize(V+vec3(0,1,0)))),14.)*.12*vAo);
  if (uDeep.y > 0.) c *= inGrass(vP);
  gl_FragColor = vec4(c,1.);
}`;

// Poses every hair once per frame into a texture, so drawing it and casting its shadow only have to look it up.
// One texel per hair in each of four textures, one per control point. The spare channel holds the normal, random, length, softness.
const FUR_FRAG = /* glsl */ `
precision highp isampler2D;

#ifdef BITS
layout(location=0) out highp uvec4 o0;
#define POSED floatBitsToUint
#else
layout(location=0) out vec4 o0;
#define POSED
#endif
layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; layout(location=3) out vec4 o3;
uniform isampler2D uPts; uniform sampler2D uCol, uNrm, uSkin; uniform vec4 uToy; uniform float uBeard; uniform vec2 uWet;
${COMMON}${RIG_GLSL}${FUR_GLSL}
ivec2 cell(int i){ return ivec2(i & 2047, i >> 11); }
vec4 pt(int i){ return vec4(texelFetch(uPts, cell(i), 0))/32767.; }
float packNormal(vec3 n){ n /= abs(n.x)+abs(n.y)+abs(n.z); vec2 o = n.z >= 0. ? n.xy : (1.-abs(n.yx))*vec2(n.x>=0.?1.:-1., n.y>=0.?1.:-1.); o = floor((o*.5+.5)*2047.+.5); return o.x*2048.+o.y; }
mat3 M, Q; vec3 T, root0, q, clump; vec4 root; float L, soft, give, wet; vec3 sway;
vec4 point(vec4 a, int k){
  vec3 p = a.xyz; mat3 R = mat3(1.); rig(p, R);
  vec3 still = p; float len = length(still-root0)*uSize; p = uSize*(M*p)+T;
#ifdef LONG
  if (uStill < .5) {
  // Long hair hangs from wherever he has turned it to, and trails behind when he moves.
  float t = float(k)/3., loose = soft*t*t;
  p += sway*(L*uSize*loose); p = q + normalize(p-q+1e-6)*len;
  // Keep it outside his body: never deeper in any part of him than it was groomed.
  if (k > 1) for (int i = 0; i < ${FUR.uSolidA.value.length}; i++) {
    vec3 dir; float now = solid(p, uSolidA[i], uSolidB[i].xyz, dir);
    if (now > .012*uSize) continue;
    vec3 u; float was = solid(still, uRestA[i], uRestB[i], u);
    p += dir*max(0., min(was, .012*t)*uSize-now);
  }
  if (wet > 0.) p += clump*wet*t*t*min(1., L*16.);                          // wet hair hangs together in locks
  float floor_ = groundAt(p.xz) + .003 + .012*a.w*float(k==1);
  if (p.y < floor_) { vec3 o = p-q; p.xz += normalize(o.xz+1e-5)*(floor_-p.y)*.35; p.y = floor_; }
  }
#endif
  return vec4((p-q)*give, a.w);
}
void main(){
  int id = int(gl_FragCoord.x) + int(gl_FragCoord.y)*2048;
  root = pt(id*4); vec4 a1 = pt(id*4+1), a2 = pt(id*4+2), a3 = pt(id*4+3); L = a2.w; soft = a3.w;
  float mark = texelFetch(uCol, cell(id), 0).a; gTail = mark; gEar = earShare(mark);
  vec4 bone = texelFetch(uSkin, cell(id*2), 0)*255., w = texelFetch(uSkin, cell(id*2+1), 0);
  gSkull = float(ofSkull(root.xyz)); gJaw = jawShare(inSkull(root.xyz));                // a whole hair moves with the lip it grows from
  blendBones(bone, w, M, T);
  q = root.xyz; Q = mat3(1.); rig(q, Q); root0 = q; q = uSize*(M*q)+T; q.y = max(q.y, groundAt(q.xz)+.002); Q = M*Q;
  give = 1.-.68*uBeard*gSkull*smoothstep(.105,.055,distance(q,uToy.xyz)/uSize);          // his beard makes room for what he carries
  wet = uWet.y*smoothstep(uWet.x+.04, uWet.x-.05, q.y); give *= 1.-.34*wet*smoothstep(.02,.06,L);             // and lies close
  ivec4 b = ivec4(bone+.5);
#ifdef LONG
  { vec3 g = floor(root.xyz/.034), h = fract(sin(vec3(dot(g,vec3(12.9,78.2,37.7)), dot(g,vec3(39.3,11.1,83.2)), dot(g,vec3(73.1,52.2,9.1))))*4758.5); clump = uSize*(M*((g+.25+.5*h)*.034-root.xyz))*.8; }
  // Gravity re-hangs hair on a part of him that has tipped over. It may bend a hair but never shove it back up its own length,
  // and hair left pointing higher than it was groomed settles down again: otherwise his ruff bristles whenever he lowers his head.
  vec3 lay = normalize(a3.xyz-root.xyz+1e-6), now = Q*lay, hang = vec3(0.,-1.,0.) - Q*vec3(0.,-1.,0.);
  if (gTail < .5) { hang -= now*min(0., dot(hang,now)); hang.y -= uSettle*max(0., now.y-lay.y); }
  sway = uSway[b.x]*w.x + uSway[b.y]*w.y + uSway[b.z]*w.z + uSway[b.w]*w.w + hang*.42*smoothstep(.02,.07,L);
#endif
  o0 = POSED(vec4(q, packNormal(normalize(Q*texelFetch(uNrm, cell(id), 0).xyz))));
  o1 = point(a1, 1); o2 = point(a2, 2); o3 = point(a3, 3);
}`;

const HAIR_VERT = /* glsl */ `
uniform highp isampler2D uPts;
#ifdef BITS
uniform highp usampler2D uPosed0;
#define POSED uintBitsToFloat
#else
uniform highp sampler2D uPosed0;
#define POSED
#endif
uniform highp sampler2D uPosed1, uPosed2, uPosed3; uniform sampler2D uCol, uNrm;
varying vec3 vC;
${COMMON}${BATCH_GLSL}
${BOUNCE}
vec3 unpackNormal(float f){ vec2 o = vec2(floor(f/2048.), mod(f,2048.))/2047.*2.-1.; vec3 n = vec3(o, 1.-abs(o.x)-abs(o.y)); float t = max(-n.z,0.); n.x += n.x>=0.?-t:t; n.y += n.y>=0.?-t:t; return normalize(n); }
uniform float uWidth, uSize;
void main(){
  int id = ribbonId();
  ivec2 at = cell(id); vec4 a0=POSED(texelFetch(uPosed0,at,0)), a1=texelFetch(uPosed1,at,0), a2=texelFetch(uPosed2,at,0), a3=texelFetch(uPosed3,at,0); // the first is a place, the rest are offsets from it
  vec3 N = unpackNormal(a0.w);
#ifndef SHADOW
  // Skip hairs on the far side of the dog. Decided from the root so the whole hair agrees.
  if (dot(N, normalize(cameraPosition-a0.xyz)) < -.3-.25*a3.w) { gl_Position = vec4(2.,2.,2.,1.); vC = vec3(0.); return; }
#endif
  float width = float(texelFetch(uPts, cell(id*4), 0).w)/32767.*uSize;
  float t = position.y, m = 1.-t;
  vec3 b0=vec3(0.), b1=a1.xyz, b2=a2.xyz, b3=a3.xyz;
  vec3 p = a0.xyz + 3.*m*m*t*b1 + 3.*m*t*t*b2 + t*t*t*b3;
  vec3 T = m*m*(b1-b0) + 2.*m*t*(b2-b1) + t*t*(b3-b2) + (b3-b0)*.001;
  float rnd = a1.w, L = a2.w, soft = a3.w;
  T = normalize(T);
  // Breeze lifts the long tips.
  vec3 w = windAt(p.xz*2.2 + vec2(p.y*1.5, rnd*.35));
  p += w*(L*uSize*soft*t*t*.24);
#ifdef SHADOW
  vec3 S = normalize(cross(T, uSunDir));
  p += S*position.x*width*.01*uWidth*(1.-.8*t*t*t);
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
#else
  vec3 toCam = cameraPosition-p; float dist = length(toCam); vec3 V = toCam/dist;
  vec3 S = normalize(cross(T,V)+1e-5);
  float wd = max(width*.01*uWidth, uPixel*dist*(width < .045 ? .45 : .95))*(1.-.82*t*t*t);
  vec4 aCol = texelFetch(uCol, cell(id), 0);
  float ao = texelFetch(uNrm, cell(id), 0).w;
  vec3 base = aCol.rgb*aCol.rgb*COAT;
  float lum = dot(base, vec3(.3,.6,.1));
  // Roots sit in the shade of the coat, tips are sun-bleached.
  float depth = mix(mix(.30,.66,sat(lum*1.8)), 1., smoothstep(0.,.8,t));
  depth = mix(depth, 1., 1.-smoothstep(.004,.03,L));
  base *= mix(.9,1.14,rnd)*mix(.94,1.1,t); float wet = soaked(a0.y); base *= mix(vec3(1.), vec3(.50,.45,.40)*(.7+.3*rnd), wet);
  float shK = mix(52., 24., sat(lum*1.3));
  float sun = sunThin(p + N*.002 + uSunDir*.006, shK, .0007);
  float TL = dot(T,uSunDir), TV = dot(T,V), sTL = sqrt(sat(1.-TL*TL)), sTV = sqrt(sat(1.-TV*TV));
  float ndl = dot(N,uSunDir);
  float dif = mix(sat((ndl+.35)/1.35), sTL*sat(ndl*1.6+.65), .5);
  vec3 c = base*(uSunCol*dif*sun*depth*mix(.62,1.,smoothstep(.2,.85,ao)) + (coatAmbient(N)+chestGlow(a0.xyz, N))*ao*depth);
  // Two shifted highlights: a clear one off the surface, a coloured one through the hair.
  float sh = (rnd-.5)*.16;
  float cosD = TL*TV;
  float s1 = pow(sat(sTL*sTV - (TL+.1+sh)*(TV+.1+sh)), 80.), s2 = pow(sat(sTL*sTV - (TL-.12+sh)*(TV-.12+sh)), 20.);
  float vis = sat(ndl*2.+.6)*sun*depth;
  c += uSunCol*vis*(s1*(.055+.16*wet) + s2*.2*sqrt(base)); c += uSkyAmb*wet*.10*pow(sat(N.y*.5+.5),3.)*ao*t;
  // Backlight glowing through the edge of the coat.
  float back = pow(sat(dot(-V,uSunDir)), 5.), edge = pow(1.-abs(dot(N,V)), 1.5);
  c += uSunCol*sqrt(base)*back*edge*sun*t*(.35+soft)*2.4;
  c += uSkyAmb*sqrt(base)*edge*.07*ao*t;
  if (uDeep.y > 0.) c *= inGrass(p);
  vC = c;
  p += S*position.x*wd;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
#endif
}`;
const HAIR_FRAG = `varying vec3 vC; void main(){ 
#ifdef SHADOW
 gl_FragColor=vec4(1.);
#else
 gl_FragColor=vec4(vC,1.);
#endif
}`;

const load = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return r; };
const MESHES = ['body', 'head', 'nose', 'teeth', 'tongue', 'earL', 'earR'];
const COATS = [['long', 4, 1, 0.3], ['short', 2, 1, 0.06]];                 // segments each hair is drawn with, and in the shadow, and how many of them cast one
const ROWS = (count) => Math.ceil(count / 2048);

// Builds the dog once. fetch(id) brings in one of them (dogs.js) and wear(id) makes him the one that is drawn: the same shaders, with other shapes in them.
export function createDog(renderer) {
  const dog = new THREE.Group(), kits = {}, asked = {}, parts = {};
  const both = (o) => { o.frustumCulled = false; dog.add(o); return o; }, none = new THREE.BufferGeometry();
  const LIVE = { ...RIG, ...BUILD }, skinned = (defines = {}, more = {}) => material({ vertexShader: SKIN_VERT, fragmentShader: SKIN_FRAG, uniforms: LIVE, defines, ...more });
  const shadow = (defines) => material({ uniforms: LIVE, defines, side: THREE.DoubleSide, fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }',
    vertexShader: `attribute vec4 aCol, aBone, aWt; ${COMMON}${RIG_GLSL} void main(){
#if defined(TONGUE)
 gJaw=1.; gTongue=aCol.a;
#elif defined(EAR)
 gEar=earShare(aCol.a);
#else
 gTail=aCol.a;
#endif
 vec3 p=position; mat3 R=mat3(1.); rig(p,R); skin(p,R,aBone,aWt); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` });
  const skin = skinned(), ear = skinned({ EAR: 1 }, { side: THREE.DoubleSide }), caster = shadow({}), earCaster = shadow({ EAR: 1 });              // ears are open sheets
  const special = { body: skinned({ BODY: 1 }), nose: skinned({ NOSE: 1 }), tongue: skinned({ TONGUE: 1 }), earL: ear, earR: ear }, casters = { body: caster, tongue: shadow({ TONGUE: 1 }), earL: earCaster, earR: earCaster };
  for (const n of MESHES) {
    parts[n] = [both(new THREE.Mesh(none, special[n] ?? skin))]; parts[n][0].renderOrder = 1;
    if (casters[n]) { const s = both(new THREE.Mesh(none, casters[n])); s.layers.set(LAYER_SHADOW); parts[n].push(s); }
  }

  const bits = drawsFloats(renderer) ? {} : { BITS: 1 };      // where a GPU cannot draw 32-bit floats, they travel as whole numbers with the same bits
  dog.share = dog.far = 1; // share of the long coat to draw, and of all of it from a few metres off
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flat = new THREE.Camera(); quad.frustumCulled = false;
  const coats = COATS.map(([n, , , shadowShare]) => {
    const data = Object.fromEntries(['uPts', 'uCol', 'uNrm', 'uPosed0', 'uPosed1', 'uPosed2', 'uPosed3'].map((k) => [k, { value: null }])), uSkin = { value: null };
    const poser = material({ vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: FUR_FRAG, glslVersion: THREE.GLSL3, defines: n === 'long' ? { LONG: 1, ...bits } : bits, depthTest: false, depthWrite: false,
      uniforms: { ...LIVE, ...FUR, uPts: data.uPts, uCol: data.uCol, uNrm: data.uNrm, uSkin } });
    const hair = (defines, width) => material({ vertexShader: HAIR_VERT, fragmentShader: HAIR_FRAG, defines: { ...defines, ...bits }, side: THREE.DoubleSide, uniforms: { ...LIVE, ...data, uWidth: { value: width } } });
    const drawn = both(new THREE.Mesh(none, hair({}, 1))); drawn.renderOrder = 0; drawn.name = `hair-${n}`;
    const cast = both(new THREE.Mesh(none, hair({ SHADOW: 1 }, 3.6))); cast.layers.set(LAYER_SHADOW);                 // a thinned, fattened copy of the coat casts the shadow
    let on = null;
    return {
      wearing: (kit) => on === kit.coats[n],
      wear(kit) { on = kit.coats[n]; for (const k of ['uPts', 'uCol', 'uNrm']) data[k].value = on[k]; uSkin.value = on.uSkin; on.posed.textures.forEach((t, i) => { data[`uPosed${i}`].value = t; }); drawn.geometry = on.geometry; cast.geometry = on.shade; },
      // From orbit distance hairs are thinner than a pixel, so draw an even thinning of slightly wider ones.
      pose(camera) {
        const d = camera.position.distanceTo(headPosition), k = (1 - 0.3 * THREE.MathUtils.smoothstep(d, 1.1, 1.8)) * (n === 'long' ? dog.share : 1) * THREE.MathUtils.lerp(1, dog.far, THREE.MathUtils.smoothstep(d, 1.8, 3.4));
        on.geometry.instanceCount = Math.ceil(on.full * k); drawn.material.uniforms.uWidth.value = 1 / Math.sqrt(k);
        on.posed.scissor.set(0, 0, 2048, ROWS(on.count * Math.max(k, shadowShare)) + 1);             // pose only the hairs that will be drawn
        quad.material = poser; renderer.setRenderTarget(on.posed); renderer.render(quad, flat);
      },
    };
  });
  addEyes(both, LIVE);

  async function bring(id) {
    const [manifest, bin] = await Promise.all([load(`dog/${id}.json`).then((r) => r.json()), load(`dog/${id}.bin`).then((r) => r.arrayBuffer())]);
    const get = (n) => { const b = manifest.buffers[n]; return new TYPES[b.type](bin, b.offset, b.count); }, kit = { meshes: {}, coats: {} };
    for (const n of MESHES) {
      const g = kit.meshes[n] = new THREE.BufferGeometry(), set = (name, key, size, unit) => g.setAttribute(name, new THREE.BufferAttribute(get(`${n}.${key}`), size, unit));
      set('position', 'pos', 3); set('aNrm', 'nrm', 4, true); set('aCol', 'col', 4, true); set('aBone', 'bone', 4); set('aWt', 'wt', 4, true); g.setIndex(new THREE.BufferAttribute(get(`${n}.idx`), 1));
    }
    for (const [n, segs, shadowSegs, shadowShare] of COATS) {
      const count = manifest.buffers[`${n}.col`].count / 4, tex = (k) => dataTexture(get(`${n}.${k}`)), geometry = ribbonBatch(n === 'long' ? manifest.segments ?? segs : segs, 0, count);
      const posed = new THREE.WebGLRenderTarget(2048, ROWS(count), { count: 4, type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
      posed.textures.forEach((t, i) => { if (i) t.type = THREE.HalfFloatType; else if (bits.BITS) Object.assign(t, { type: THREE.UnsignedIntType, format: THREE.RGBAIntegerFormat, internalFormat: 'RGBA32UI' }); }); posed.scissorTest = true;
      kit.coats[n] = { count, geometry, full: geometry.instanceCount, shade: ribbonBatch(shadowSegs, 0, count * shadowShare), uPts: tex('pts'), uCol: tex('col'), uNrm: tex('nrm'), uSkin: tex('skin'), posed };
    }
    return (kits[id] = kit);
  }
  dog.fetch = (id) => (asked[id] ??= bring(id).catch((e) => { delete asked[id]; throw e; }));
  dog.has = (id) => id in kits;
  // Hands all of him to the GPU ahead of time, so that nothing waits for it when he is first drawn.
  const plain = new THREE.MeshBasicMaterial(), waiting = new THREE.Scene(), speck = new THREE.WebGLRenderTarget(1, 1), handed = new Set();
  dog.warm = (id) => {
    if (handed.has(id) || coats[0].wearing(kits[id])) return; handed.add(id); const kit = kits[id];
    const shapes = [...Object.values(kit.meshes), ...Object.values(kit.coats).flatMap((c) => [c.geometry, c.shade])].map((g) => { const m = new THREE.Mesh(g, plain); m.frustumCulled = false; return m; });
    for (const c of Object.values(kit.coats)) { for (const t of ['uPts', 'uCol', 'uNrm', 'uSkin']) renderer.initTexture(c[t]); renderer.initRenderTarget(c.posed); }
    waiting.add(...shapes); renderer.setRenderTarget(speck); renderer.render(waiting, flat); renderer.setRenderTarget(null); waiting.clear();
  };
  // His bones and measurements change with him: see become() in anatomy.js.
  dog.wear = (id) => { const kit = kits[id]; for (const n of MESHES) for (const m of parts[n]) m.geometry = kit.meshes[n]; coats.forEach((c) => c.wear(kit)); become(id); };
  // Call once per frame, after posing him and before drawing.
  dog.poseFur = (camera) => { coats.forEach((c) => c.pose(camera)); renderer.setRenderTarget(null); };
  return dog;
}

function addEyes(add, LIVE) {
  const vertexShader = /* glsl */ `
    uniform vec3 uC; uniform float uSide, uLid;
    varying vec3 vL, vP, vN; varying mat3 vR;
    ${COMMON}${RIG_GLSL}
    void main(){
      vec3 l = position*uHead.w;
      if (uLid > .5) l = rotX(mix(-1.25, .60, uBlink))*l;
      vL = normalize(l);
      mat3 E = rotX(.1)*rotY(uSide*${EYE.yaw})*rotX(${-EYE.pitch});
      vec3 p = uC + E*l; mat3 R = mat3(1.); gLids = 0.; rig(p, R); skinHead(p, R);
      vR = R*E; vN = vR*vL; vP = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`;
  const fragmentShader = /* glsl */ `
    uniform float uSide, uLid, uWedge; uniform vec2 uGaze; uniform vec3 uIris[2], uLids[2]; ${SKY_GLSL}
    varying vec3 vL, vP, vN; varying mat3 vR;
    ${COMMON}
    void main(){
      vec3 N = normalize(vN), V = normalize(cameraPosition-vP);
      float sh = sunThrough(vP+N*.004, 60., .012, .002);
      if (uLid > .5) { // short fur, darkening to the lash line where the lids meet
        float s = vnoise(vec2(vL.x*70., vL.y*9.))*.6 + vnoise(vec2(vL.x*150.+7., vL.y*16.))*.4;
        vec3 fur = mix(uLids[0], uLids[1], s*s*1.3)*mix(1., 1.35, smoothstep(.1,.9,vL.y));
        fur = mix(fur, vec3(.006,.004,.003), smoothstep(-.22, -.36, vL.y + .34*vL.x*vL.x));
        gl_FragColor = vec4(fur*(uSunCol*sat(dot(N,uSunDir)*.8+.2)*sh+ambient(N)+fill(N)), 1.); return;
      }
      float yaw = uGaze.x*.7 + uSide*-.09, pit = uGaze.y + .17; // rests a little high, with a sliver of pale eye below
      vec3 g = normalize(vec3(sin(yaw), sin(pit), cos(yaw)*cos(pit)));
      vec3 l = normalize(vL), v = normalize(transpose(vR)*V);
      // Refract into the eye so the iris sits behind the cornea.
      vec3 q = l - (v - l*dot(v,l)*.35)*.06*smoothstep(.55,1.,dot(l,g));
      vec3 e = q - g*dot(q,g);
      float r = length(e)*1.12;
      vec3 rx = normalize(cross(vec3(0,1,0), g)); float a = atan(e.y, dot(e,rx));
      // One colour around the pupil, another further out, and fine radial fibres.
      float fib = vnoise(vec2(a*11., r*5.))*.5 + vnoise(vec2(a*27.+9., r*11.))*.5;
      vec3 iris = mix(uIris[0], uIris[1], smoothstep(.36,.6,r))*(.62+.76*fib);
      if (uSide < 0. && uWedge > 0.) { // Arlo's right eye has a pale blue wedge, low and toward the nose
        float w = abs(a + 1.22 + (vnoise(vec2(r*9., a*2.))-.5)*.3);
        iris = mix(iris, vec3(.25,.30,.37)*(.75+.4*fib), smoothstep(.70, .36, w)*smoothstep(.36,.48,r));
      }
      iris = mix(iris, vec3(.022,.013,.009), smoothstep(.57,.69,r));             // soft dark limbal ring
      vec3 c = mix(iris, vec3(.17,.135,.12), smoothstep(.72,.80,r));          // sclera
      c = mix(vec3(.006,.0045,.004), c, smoothstep(.36,.42,r));                // pupil
      // Light pools in the iris opposite the sun; the upper lid shades the top.
      vec3 ls = transpose(vR)*uSunDir;
      float pool = 1.+.45*sat(-dot(normalize(e+1e-4), normalize(ls-g*dot(ls,g)+1e-4)))*smoothstep(.3,.6,r);
      float lid = smoothstep(.70,.24,l.y);
      vec3 col = c*(uSunCol*sat(dot(N,uSunDir)*.8+.2)*sh*pool*.85 + (ambient(N)+fill(N))*1.2)*mix(.32,1.,lid);
      vec3 H = normalize(V+uSunDir), Rf = reflect(-V,N);
      float F = .028+.25*pow(1.-sat(dot(N,V)),4.);
      col += skyAt(Rf).rgb*F*mix(.1,1.,lid);
      col += uSunCol*pow(sat(dot(N,H)),700.)*6.*sh;
      // Soft window of bright sky, the catchlight that makes eyes look alive.
      vec3 up = normalize(V + vec3(.08*sign(uSunDir.x)+.16*uSide,.25,0.));
      col += uSkyAmb*smoothstep(.983,.992,dot(N,up))*1.1;
      vec3 low = normalize(V - normalize(vec3(.30*sign(uSunDir.x),.42,0.)));   // grass light bouncing back up
      col += uSkyAmb*vec3(.9,1.,.7)*smoothstep(.988,.999,dot(N,low))*.10;
      gl_FragColor = vec4(col,1.);
    }`;
  for (const s of [1, -1]) {
    const uC = { value: new THREE.Vector3() }; whenDog(() => uC.value.set(...headToWorld([s * EYE.x, EYE.y, EYE.z])));
    const make = (geo, lid) => {
      const m = add(new THREE.Mesh(geo, material({
        vertexShader, fragmentShader, side: lid ? THREE.DoubleSide : THREE.FrontSide,
        uniforms: { ...LIVE, uC, uSide: { value: s }, uLid: { value: lid } } })));
      m.renderOrder = 1;
    };
    make(new THREE.SphereGeometry(EYE.r, 40, 28), 0);
    make(new THREE.SphereGeometry(EYE.r + 0.0005 * EYE.size, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), 1);
  }
}

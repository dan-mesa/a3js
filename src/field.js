// The field: rolling ground, layered grass, clover and daisies, and the tree line.
import * as THREE from 'three';
import { U, COMMON, material } from './shared.js';
import { ribbonBatch, dataTexture, BATCH_GLSL } from './batch.js';

let seed = 7;
const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const ss = THREE.MathUtils.smoothstep;

export function height(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x);
  const roll = Math.sin(x * 0.045 + 1.3) * Math.cos(z * 0.038 - 0.4) * 1.1 + Math.sin(x * 0.021 - z * 0.017) * 1.3;
  return ss(r, 6, 70) * roll + ss(r, 30, 130) * (2.6 + 2.8 * Math.sin(a * 2 + 0.7) + 1.4 * Math.sin(a * 3 - 1)) + ss(r, 92, 210) * 15;
}
// Colour patches (rgb) and tuft density (a) are noise-heavy, so they are painted once into a map.
const MAP_SIZE = 180;
const HUE_FRAG = /* glsl */ `varying vec2 vUv; ${COMMON}
void main(){ vec2 p=(vUv-.5)*${MAP_SIZE}.;
  // patches of lime, deep green and straw
  float a=fbm2(p*.16), b=fbm2(p*.7+9.), s=smoothstep(.62,.82,fbm2(p*.33+31.));
  vec3 c=mix(vec3(.085,.2,.018), vec3(.235,.385,.036), smoothstep(.25,.75,a*.6+b*.4));
  gl_FragColor=vec4(sqrt(mix(c, vec3(.33,.31,.09), s*.35)), fbm2(p*1.3+5.)); }`;
const FIELD = { uHue: { value: null } };
export function paintField(renderer) {
  const rt = new THREE.WebGLRenderTarget(2048, 2048, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter,
    wrapS: THREE.MirroredRepeatWrapping, wrapT: THREE.MirroredRepeatWrapping, anisotropy: 4 });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material({ fragmentShader: HUE_FRAG, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }' }));
  q.frustumCulled = false;
  renderer.setRenderTarget(rt); renderer.render(q, new THREE.Camera()); renderer.setRenderTarget(null);
  FIELD.uHue.value = rt.texture;
}
const fieldMaterial = (o) => material({ ...o, uniforms: { ...FIELD, ...(o.uniforms ?? {}) } });
const HEIGHT_GLSL = /* glsl */ `
float height(vec2 p){ // the same hills as height() above
  float r=length(p), a=atan(p.y,p.x);
  float roll=sin(p.x*.045+1.3)*cos(p.y*.038-.4)*1.1+sin(p.x*.021-p.y*.017)*1.3;
  return smoothstep(6.,70.,r)*roll+smoothstep(30.,130.,r)*(2.6+2.8*sin(a*2.+.7)+1.4*sin(a*3.-1.))+smoothstep(92.,210.,r)*15.; }
uniform sampler2D uTread; uniform vec3 uTreadAt; uniform vec4 uBall;
vec3 trodden(vec2 p){ // which way the grass is pushed, and how flat
  if(uTreadAt.z<=0.) return vec3(0.,0.,1.-mix(.5,1.,smoothstep(.2,1.05,length(besideDog(p)/vec2(.8,1.15)))));
  vec2 u=(p-uTreadAt.xy)/uTreadAt.z+.5; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) return vec3(0.);
  vec3 t=textureLod(uTread,u,0.).rgb; return vec3(t.xy/max(1.,length(t.xy)),min(t.z,.92)); }
`;
const FIELD_GLSL = /* glsl */ `
uniform sampler2D uHue;
vec4 fieldMap(vec2 p){ vec4 c=texture2D(uHue, p/${MAP_SIZE}.+.5); return vec4(c.rgb*c.rgb, c.a); }
float dogShade(vec2 p){ // sky blocked by the dog standing overhead
  float r=length((besideDog(p)-vec2(0.,-.08))/vec2(.34,.62)); return mix(1.-.58*uDogShade,1.,smoothstep(.25,1.35,r)); }
vec3 haze(vec3 c, vec3 wp){
  vec3 d=wp-cameraPosition; float l=length(d); float s=pow(max(dot(d/l,uSunDir),0.),4.);
  c=mix(c, mix(mix(vec3(.46,.62,.80),vec3(.60,.58,.60),uWarm), mix(vec3(1.0,.84,.58),vec3(1.25,.78,.42),uWarm), s*.8), 1.-exp(-l*mix(.0013,.0036,s)));
  return mist(c,d/l,l); }
`;

function ground() {
  const pos = [], idx = [], A = 128;
  const radii = [0]; for (let r = 0.6; r < 420; r *= 1.11) radii.push(r);
  for (const r of radii) for (let i = 0; i <= A; i++) { const a = (i / A) * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; pos.push(x, height(x, z) - 0.004, z); }
  for (let k = 0; k < radii.length - 1; k++) for (let i = 0; i < A; i++) { const a = k * (A + 1) + i, b = a + A + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, fieldMaterial({
    vertexShader: 'varying vec3 vP, vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP, vN; ${COMMON}${FIELD_GLSL}
      void main(){
        vec3 N=normalize(vN); float d=length(vP-cameraPosition), far=smoothstep(8.,45.,d);
        vec4 m=fieldMap(vP.xz); vec3 g=m.rgb;
        float tuft=d<30.?vnoise(vP.xz*9.)*.4+m.a*.6:m.a;
        float fine=d<9.?vnoise(vP.xz*vec2(150.,95.))*vnoise(vP.zx*vec2(130.,170.)+7.):.25; // matted stems and soil
        vec3 near=mix(vec3(.022,.026,.009), g*.55, smoothstep(.05,.6,fine+tuft*.18));
        vec3 c=mix(near, g*vec3(.95,1.1,.7)*(.78+.5*tuft), far);
        float sh=sunThrough(vP,40.,.0,.004), ds=dogShade(vP.xz);
        float back=pow(sat(dot(normalize(vP-cameraPosition),uSunDir)),3.);
        c=c*(uSunCol*mix(sat(N.y*.55), .62+.5*back, far)*sh + ambient(N)*mix(.5,.9,far)*ds);
        gl_FragColor=vec4(haze(c,vP),1.); }`,
    side: THREE.DoubleSide }));
  m.renderOrder = 6;
  return m;
}

// Blades live in polar sectors, so everything behind the camera is skipped outright.
const RINGS = [
  { r0: 0, r1: 3.2, n: 52000, seg: 3, w: 0.0062, h: 0.125, sectors: 1 },
  { r0: 3.2, r1: 7, n: 92000, seg: 2, w: 0.0092, h: 0.155, sectors: 14 },
  { r0: 7, r1: 15, n: 100000, seg: 1, w: 0.018, h: 0.17, sectors: 14 },
  { r0: 15, r1: 34, n: 110000, seg: 1, w: 0.041, h: 0.22, sectors: 14 },
  { r0: 34, r1: 80, n: 80000, seg: 1, w: 0.12, h: 0.32, sectors: 14 },
];
const GRASS_VERT = /* glsl */ `
uniform sampler2D uB, uR; varying vec3 vC;
uniform float uW, uH; uniform vec2 uGrassAt;
${COMMON}${FIELD_GLSL}${HEIGHT_GLSL}${BATCH_GLSL}
void main(){
  int id=ribbonId(); vec4 aB=texelFetch(uB,cell(id),0), aR=texelFetch(uR,cell(id),0);
  vec2 xz=aB.xy+uGrassAt; float R=length(aB.xy);
  if(uGrassAt!=vec2(0.)) aB.z=height(xz);
  vec4 q=projectionMatrix*viewMatrix*vec4(xz.x,aB.z,xz.y,1.);     // skip blades that are out of frame
  if (q.w < -.3 || abs(q.x) > q.w+.45 || q.y > q.w+.3 || q.y < -q.w-.75) { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  float t=position.y;
  vec4 map=fieldMap(xz); float tuft=map.a;
  float h=uH*(.5+.75*aR.x)*(.6+.8*tuft);
  vec3 tr=R<16.?trodden(xz):vec3(0.); float tall=h; h*=1.-tr.z;              // trodden down where he is, and where he has been
  float a=aR.y*6.2832; vec2 face=vec2(cos(a),sin(a)), lean=vec2(-face.y,face.x);
  vec3 wind=windAt(xz);
  vec2 bend=lean*(.25+.75*aR.z)*h*.7 + wind.xz*h*.75 + tr.xy*tall*.9;
  vec3 root=vec3(xz.x, aB.z-.005, xz.y);
  vec3 p=root+vec3(bend.x*t*t, h*t*(1.-.28*t*dot(bend,bend)/(h*h+1e-5)*.5), bend.y*t*t);
  vec3 toCam=cameraPosition-p; float dist=length(toCam); vec3 V=toCam/dist;
  float wd=max(uW*(.6+.8*aR.w), uPixel*dist*.9)*(1.-t*t*.9);
  p.xz+=face*position.x*wd;
  // Keep the lens clear when the camera brushes the grass tops.
  p.y=mix(root.y-.02,p.y,smoothstep(.28,.6,length(cameraPosition.xz-xz)));
  vec3 T=normalize(vec3(bend.x*2.*t,h,bend.y*2.*t)), S=vec3(face.x,0.,face.y);
  vec3 N=normalize(cross(S,T)); if(dot(N,V)<0.) N=-N;
  N=normalize(mix(N+S*position.x*.9, vec3(0,1,0), .5));
  vec3 g=map.rgb*mix(.72,1.35,aR.x);
  g=mix(g, vec3(.42,.37,.15), step(.955,aR.w)*.75);                  // a few dry blades
  g=mix(g*.55, g*1.25, t);
  float occ=mix(.16,1.,smoothstep(0.,.85,t)); occ=mix(occ,1.,smoothstep(12.,40.,R)*.6);
  float sh=distance(xz,uDog.xy)<5.?sunThin(p,34.,.0012):1., ds=dogShade(xz);
  float back=sat(dot(-V,uSunDir));
  if(R<16.){ vec3 b=p-uBall.xyz; ds*=1.-.6*smoothstep(.075,.02,length(b))*step(uBall.y,.2); }
  vec3 c=g*(uSunCol*sat(dot(N,uSunDir)*.75+.25)*occ*sh + ambient(N)*occ*ds);
  c+=g*vec3(1.25,1.3,.35)*uSunCol*pow(back,2.5)*.75*occ*sh*t;        // light through the blades
  vec3 H=normalize(V+uSunDir); c+=uSunCol*pow(sat(dot(N,H)),26.)*.045*occ*sh*t;
  vC=haze(c,p);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const PLAIN = 'varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }';

function grass() {
  const group = new THREE.Group();
  RINGS.forEach((R, ri) => {
    const n = Math.floor(R.n / R.sectors / 128) * 128;
    const B = new Float32Array(n * R.sectors * 4), Q = new Uint8Array(n * R.sectors * 4);
    for (let s = 0; s < R.sectors; s++) {
      for (let i = 0; i < n; i++) {
        const r = Math.sqrt(R.r0 ** 2 + (ri ? rand() : rand() ** 1.35) * (R.r1 ** 2 - R.r0 ** 2)), // denser at his feet
           a = ((s + rand()) / R.sectors) * Math.PI * 2;
        let x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (ri < 3 && rand() < 0.6) { const c = 0.11 + ri * 0.05; const j = () => (rand() - 0.5) * c * 0.75; x = (Math.round(x / c) + Math.sin(Math.round(z / c) * 7.1) * 0.35) * c + j(); z = (Math.round(z / c) + Math.sin(Math.round(x / c) * 5.3) * 0.35) * c + j(); }
        const o = (s * n + i) * 4;
        B[o] = x; B[o + 1] = z; B[o + 2] = height(x, z); for (let k = 0; k < 4; k++) Q[o + k] = rand() * 255;
      }
    }
    const mat = fieldMaterial({ vertexShader: GRASS_VERT, fragmentShader: PLAIN, side: THREE.DoubleSide,
      uniforms: { uW: { value: R.w }, uH: { value: R.h }, uB: { value: dataTexture(B) }, uR: { value: dataTexture(Q) } } });
    for (let s = 0; s < R.sectors; s++) {
      const g = ribbonBatch(R.seg, s * n, n);
      const mid = ((s + 0.5) / R.sectors) * Math.PI * 2, half = Math.PI / R.sectors, rm = R.sectors === 1 ? 0 : (R.r0 + R.r1) / 2;
      const c = new THREE.Vector3(Math.cos(mid) * rm, 0, Math.sin(mid) * rm);
      const e = R.sectors === 1 ? R.r1 : Math.hypot(R.r1 * Math.cos(half) - rm, R.r1 * Math.sin(half));
      c.y = height(c.x, c.z);
      g.boundingSphere = new THREE.Sphere(c, Math.max(e, (R.r1 - R.r0) / 2) + 1.5);
      const m = new THREE.Mesh(g, mat); m.renderOrder = 2 + ri; m.name = `grass-${ri}`;
      group.add(m);
    }
  });
  return group;
}

function flowers() {
  // Daisies: eight petals and a domed centre on a bending stem.
  const pos = [], col = [], idx = [];
  const v = (x, y, z, k) => { pos.push(x, y, z); col.push(k); return pos.length / 3 - 1; };
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2, w = 0.2, c = Math.cos, s = Math.sin;
    const p0 = v(c(a) * 0.3, 0.06, s(a) * 0.3, 1), p1 = v(c(a - w) * 0.75, 0.13, s(a - w) * 0.75, 1), p2 = v(c(a + w) * 0.75, 0.13, s(a + w) * 0.75, 1), p3 = v(c(a) * 1.02, 0.08, s(a) * 1.02, 1);
    idx.push(p0, p1, p2, p1, p3, p2);
  }
  const top = v(0, 0.24, 0, 2), ring = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ring.push(v(Math.cos(a) * 0.34, 0.08, Math.sin(a) * 0.34, 2)); }
  for (let i = 0; i < 8; i++) idx.push(top, ring[i], ring[(i + 1) % 8]);
  const s0 = v(-0.05, 0, 0, 3), s1 = v(0.05, 0, 0, 3), s2 = v(-0.05, -1, 0, 4), s3 = v(0.05, -1, 0, 4); idx.push(s0, s1, s2, s1, s3, s2);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(col, 1)); g.setIndex(idx);
  const n = 1500, B = new Float32Array(n * 4), Y = new Float32Array(n);
  for (let i = 0; i < n;) {
    const cr = 0.95 + 19 * Math.pow(rand(), 1.5), ca = rand() * 6.283;
    for (let k = 0, m = 1 + Math.floor(rand() * 6); k < m && i < n; k++, i++) {
      B.set([Math.cos(ca) * cr + (rand() - 0.5) * 0.7, Math.sin(ca) * cr + (rand() - 0.5) * 0.7, rand(), rand()], i * 4);
      if (Math.hypot(B[i * 4], B[i * 4 + 1]) < 0.85) B[i * 4] += 1.4;
      Y[i] = height(B[i * 4], B[i * 4 + 1]);
    }
  }
  g.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('aY', new THREE.InstancedBufferAttribute(Y, 1)); g.instanceCount = n;
  const m = new THREE.Mesh(g, fieldMaterial({ side: THREE.DoubleSide, fragmentShader: PLAIN, vertexShader: `
    attribute vec4 aB; attribute float aK, aY; varying vec3 vC; ${COMMON}${FIELD_GLSL}${HEIGHT_GLSL}
    void main(){ vec2 xz=aB.xy; float yel=step(.72,aB.w), s=mix(.0105,.0135,aB.z), h=mix(.085,.17,fract(aB.z*7.3));
      vec3 tr=trodden(xz); h*=1.-tr.z*.8*step(.001,uTreadAt.z); vec3 w=windAt(xz)+vec3(tr.x,0.,tr.y)*1.6; vec3 top=vec3(xz.x,aY+h,xz.y)+vec3(w.x,0.,w.z)*h*.5;
      float a=aB.z*40.; mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
      vec3 p; vec3 l=position; 
      if(aK>2.5){ vec3 sd=normalize(cross(cameraPosition-top,vec3(0,1,0))); p=mix(vec3(xz.x,aY,xz.y),top,step(aK,3.5))+sd*l.x*.03; }
      else { l.xz=r*l.xz; vec3 tilt=normalize(vec3(sin(a*3.)*.35+uSunDir.x*.3,1.,cos(a*3.)*.35+uSunDir.z*.3)); vec3 u=normalize(cross(tilt,vec3(0,0,1))), v=cross(u,tilt); p=top+(u*l.x+tilt*l.y+v*l.z)*s*mix(1.,.8,yel); }
      vec3 alb=aK>2.5?vec3(.12,.2,.03):(aK>1.5||yel>.5)?vec3(.85,.52,.03):vec3(.82,.8,.76);
      vec3 V=normalize(cameraPosition-p); float sh=sunThrough(p,34.,0.,.003);
      p.y=mix(-.05,p.y,smoothstep(.3,.6,length(cameraPosition.xz-xz)));
      vC=haze(alb*(uSunCol*(.42+.3*pow(sat(dot(-V,uSunDir)),2.))*sh+uSkyAmb*.8*dogShade(xz)),p);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 2;
  return m;
}

function trees() {
  const group = new THREE.Group(), SECT = 12, bins = Array.from({ length: SECT }, () => ({ leaf: [], trunk: [] }));
  const N = 380;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + (rand() - 0.5) * 0.03, row = i % 3;
    const edge = 74 + 16 * Math.sin(a * 2 + 1.9) + 9 * Math.sin(a * 5 + 0.4), r = edge + row * 7 + rand() * 5;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, y = height(x, z);
    const shrub = row === 0 && rand() < 0.45, H = shrub ? 2.6 + rand() * 2.2 : 7 + rand() * 5.5 + row * 1.6, W = H * (shrub ? 0.62 : 0.34 + rand() * 0.14), hue = rand();
    const bin = bins[Math.floor((((a / (Math.PI * 2)) % 1 + 1) % 1) * SECT) % SECT];
    bin.trunk.push(x, y - 0.3, z, H);
    // Crown built from several overlapping lobes of leaf clusters.
    const lobes = Array.from({ length: 11 }, () => { const b = rand() * 6.283, q = Math.pow(rand(), 0.85); return [Math.cos(b) * W * 0.58 * (1 - q * 0.45), H * ((shrub ? 0.02 : 0.1) + q * 0.72), Math.sin(b) * W * 0.58 * (1 - q * 0.45), W * (0.3 + rand() * 0.24)]; });
    for (let k = 0; k < (shrub ? 200 : 520); k++) {
      const [lx, ly, lz, lr] = lobes[k % 11], u = rand() * 2 - 1, b = rand() * 6.283, q = Math.sqrt(1 - u * u), d = lr * (0.66 + rand() * 0.42);
      const nx = q * Math.cos(b), ny = u, nz = q * Math.sin(b);
      bin.leaf.push(x + lx + nx * d, y + ly + ny * d * 0.85, z + lz + nz * d, 0.29 + rand() * 0.28, nx, ny * 0.9 + 0.12, nz, hue * 0.6 + rand() * 0.4, (ly + ny * d) / H, rand());
    }
  }
  const leafMat = fieldMaterial({ side: THREE.DoubleSide, fragmentShader: PLAIN, vertexShader: `
    attribute vec4 aP, aN; attribute vec2 aQ; varying vec3 vC; ${COMMON}${FIELD_GLSL}
    void main(){ float a=aQ.y*6.283; vec3 N=normalize(aN.xyz);
      vec3 u=normalize(cross(N,vec3(sin(a),.35,cos(a)))), v=cross(u,N);
      vec3 p=aP.xyz+(u*position.x+v*position.y+N*position.z)*aP.w; p.x+=sin(uTime*1.3+aP.x+aP.y)*.05; p.z+=sin(uTime*1.7+aP.z)*.04;
      vec3 V=normalize(cameraPosition-p);
      vec3 g=mix(vec3(.034,.088,.014), vec3(.125,.2,.026), aN.w);
      float ao=mix(.3,1.,smoothstep(.12,.85,aQ.x))*mix(.6,1.,N.y*.5+.5);
      float ndl=sat(dot(N,uSunDir)*.8+.2), back=pow(sat(dot(-V,uSunDir)),3.);
      vec3 c=g*(uSunCol*ndl*ao+ambient(N)*ao*1.05)+g*vec3(1.4,1.35,.4)*uSunCol*back*.35*ao;
      vC=haze(c,p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` });
  const trunkMat = fieldMaterial({ fragmentShader: PLAIN, vertexShader: `
    attribute vec4 aP; varying vec3 vC; ${COMMON}${FIELD_GLSL}
    void main(){ vec3 p=aP.xyz+vec3(position.x*aP.w*.022,position.y*aP.w*.55,position.z*aP.w*.022); vec3 N=normalize(vec3(position.x,0.,position.z));
      vC=haze(vec3(.075,.055,.04)*(uSunCol*sat(dot(N,uSunDir))*.6+ambient(N)*.6),p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` });
  // A leaf cluster: a spray of four leaves.
  const lp = [], li = [];
  for (let i = 0; i < 4; i++) { const a = i * 1.62, c = Math.cos(a), s = Math.sin(a), w = 0.27; lp.push(c * 0.12, s * 0.12, 0.12, c * 0.6 - s * w, s * 0.6 + c * w, 0, c * 1.08, s * 1.08, -0.2, c * 0.6 + s * w, s * 0.6 - c * w, 0); const o = i * 4; li.push(o, o + 1, o + 3, o + 1, o + 2, o + 3); }
  const cyl = new THREE.CylinderGeometry(0.7, 1, 1, 6, 1, true).translate(0, 0.5, 0);
  bins.forEach((b, s) => {
    const mid = ((s + 0.5) / SECT) * Math.PI * 2, sphere = new THREE.Sphere(new THREE.Vector3(Math.cos(mid) * 90, 8, Math.sin(mid) * 90), 44);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); g.setIndex(li);
    const ib = new THREE.InstancedInterleavedBuffer(new Float32Array(b.leaf), 10);
    g.setAttribute('aP', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('aN', new THREE.InterleavedBufferAttribute(ib, 4, 4)); g.setAttribute('aQ', new THREE.InterleavedBufferAttribute(ib, 2, 8));
    g.instanceCount = b.leaf.length / 10; g.boundingSphere = sphere;
    const m = new THREE.Mesh(g, leafMat); m.renderOrder = 7; m.name = 'trees'; group.add(m);
    const t = new THREE.InstancedBufferGeometry(); t.setAttribute('position', cyl.attributes.position); t.setIndex(cyl.index);
    t.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(b.trunk), 4)); t.instanceCount = b.trunk.length / 4; t.boundingSphere = sphere;
    const tm = new THREE.Mesh(t, trunkMat); tm.renderOrder = 7; group.add(tm);
  });
  return group;
}

function pollen() {
  const n = 260, P = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) P[i] = rand();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const m = new THREE.Points(g, material({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying float vA; ${COMMON}
      void main(){ vec3 q=position; vec3 p=vec3(q.x*9.-4.5+sin(uTime*.3+q.y*30.)*.3, .1+q.y*1.9+sin(uTime*.5+q.x*40.)*.08, q.z*9.-4.5+cos(uTime*.23+q.x*20.)*.3);
        p.xz=mod(p.xz+uTime*vec2(.13,.09)+4.5,9.)-4.5;
        vec3 d=p-cameraPosition; float l=length(d); float b=pow(sat(dot(d/l,uSunDir)),6.);
        vA=(.05+b*.9)*smoothstep(.5,1.1,l)*(.6+.4*sin(uTime*2.+q.z*50.));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(.0032/(uPixel*l),1.5,9.); }`,
    fragmentShader: `varying float vA; ${COMMON} void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(uSunCol*vA*smoothstep(1.,.1,r)*.4,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 11;
  return m;
}

export function createField() {
  const f = new THREE.Group();
  const blades = grass(), daisies = flowers(); f.add(ground(), blades, daisies, trees(), pollen());
  // The densest grass can be centred on wherever the camera is looking.
  f.plantAt = (x, z) => { U.uGrassAt.value.set(x, z); blades.position.set(x, height(x, z), z); blades.updateMatrixWorld(true); };
  // Picks the flowers inside each circle [x, z, radius], so none grow through him or hang in front of the lens.
  f.pick = (circles) => {
    const at = daisies.geometry.attributes.aB, y = daisies.geometry.attributes.aY;
    for (let i = 0; i < y.count; i++) if (circles.some(([x, z, r]) => Math.hypot(at.getX(i) - x, at.getY(i) - z) < r)) y.setX(i, -9);
    y.needsUpdate = true;
  };
  return f;
}

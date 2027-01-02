// Tall grass giving way to him. A square of ground around him is kept in a small texture that moves with the world, and in every
// texel is a tuft on a spring: how far it leans, how fast, and how far it has been left lying. His body pushes the tufts aside,
// each tugs at its neighbours, and once he has gone they swing back up, a few of them slowly. The grass shader reads the result.
import * as THREE from 'three';
import { origin, TALL } from './terrain.js';
import { SIZE } from './anatomy.js';

export const PART_SIZE = 25, RES = 512;      // metres and texels across. SHIFT (terrain.js) must be a whole number of sizes, so nothing jumps when the origin hops
export const PARTING = { uPart: { value: null }, uPartAt: { value: new THREE.Vector3() } }; // z is 1 while it is running
export const PARTING_GLSL = /* glsl */ `
uniform sampler2D uPart; uniform vec3 uPartAt;
vec2 parted(vec2 p){ // which way tall grass leans here, 1 being flat on the ground
  if(uPartAt.z<=0.) return vec2(0.); vec2 e=abs(p-uPartAt.xy); float k=smoothstep(12.2,9.5,max(e.x,e.y));
  return k<=0.?vec2(0.):textureLod(uPart,p/${PART_SIZE}.,0.).xy*k; }
`;
const SPRING = 8.5, DAMP = 0.17, STEP = 0.034, QUIET = 14; // swings a second times 2 pi, how soon the swing dies, longest step in seconds, and seconds until all is still

export class Parting {
  constructor(renderer) {
    this.renderer = renderer; this.at = { x: 0, z: 0 }; this.idle = QUIET; this.fresh = true;
    const make = () => new THREE.WebGLRenderTarget(RES, RES, { count: 2, type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.a = make(); this.b = make();
    this.u = { uA: { value: null }, uB: { value: null }, uAt: { value: new THREE.Vector2() }, uWas: { value: new THREE.Vector2() }, uDt: { value: 0 }, uBody: { value: new THREE.Vector4() }, uGo: { value: new THREE.Vector4() }, uTouch: { value: 0 }, uLand: { value: 0 } };
    this.scene = new THREE.Scene(); this.cam = new THREE.Camera();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: this.u,
      vertexShader: 'out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: /* glsl */ `
      in vec2 vUv; layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
      uniform sampler2D uA, uB; uniform vec2 uAt, uWas; uniform float uDt, uTouch, uLand; uniform vec4 uBody, uGo; // hips and chest; heading and speed along it
      const float SIZE=${PART_SIZE}., PX=1./${RES}.;
      void main(){
        vec2 p=uAt+(fract(vUv-uAt/SIZE+.5)-.5)*SIZE, gone=abs(p-uWas);            // the spot this texel stands for just now
        vec4 a=texture(uA,vUv); vec2 lie=texture(uB,vUv).xy;
        if(max(gone.x,gone.y)>SIZE*.5){ a=vec4(0.); lie=vec2(0.); }                // it has just come into reach
        vec2 d=a.xy, v=a.zw, by=(texture(uA,vUv+vec2(PX,0.)).xy+texture(uA,vUv-vec2(PX,0.)).xy+texture(uA,vUv+vec2(0.,PX)).xy+texture(uA,vUv-vec2(0.,PX)).xy)*.25;
        v+=(by-d)*70.*uDt;                                                           // neighbours lean on one another
        // No two tufts swing quite in time.
        vec2 n=fract(floor(vUv*${RES / 2}.)*vec2(.754877,.569840)); float w=${SPRING.toFixed(2)}*(.82+.36*fract(n.x+n.y)), z=${DAMP}, wd=w*sqrt(1.-z*z), e=exp(-z*w*uDt), c=cos(wd*uDt), s=sin(wd*uDt);
        vec2 x=d-lie; d=lie+e*(x*c+(v+z*w*x)/wd*s); v=e*(v*c-(v*z*w+w*w*x)/wd*s);
        lie*=exp(-uDt/6.5);
        // His body: a line from hips to chest with grass pressed out all round it.
        vec2 ab=uBody.zw-uBody.xy, r=p-(uBody.xy+ab*clamp(dot(p-uBody.xy,ab)/dot(ab,ab),0.,1.)); float l=length(r), fast=min(1.,abs(uGo.z)*.6);
        vec2 off=r/max(l,.001);
        float hit=(1.-.52*smoothstep(.05,.21,l)-.48*smoothstep(.17,.42,l))*uTouch;     // flat under his feet; at his sides they only lean, as he is pushing on long stems part way up
        if(hit>.001){
          vec2 way=normalize(off*smoothstep(0.,.13,l)+uGo.xy*(sign(uGo.z+.001)*fast*(1.1-smoothstep(.02,.3,l))+.15)), want=way*hit;
          if(dot(d,way)<hit){ vec2 to=mix(d,want,1.-exp(-uDt*mix(16.,50.,fast))); v=(to-d)/max(uDt,.004)*.25; d=to; }
          lie=mix(lie,want*.62,1.-exp(-uDt*4.5*hit)); }
        // Air dragged along with him stirs the grass on either side, and landing throws it outward.
        v+=(off*.55+uGo.xy*sign(uGo.z)*.5)*abs(uGo.z)*uDt*2.6*smoothstep(1.3,.42,l)*(1.-hit)*uTouch+off*uLand*smoothstep(1.5,.2,l);
        v*=min(1.,14./max(length(v),.001)); d/=max(1.,length(d));
        oA=vec4(d,v); oB=vec4(lie,0.,1.); }` }));
    quad.frustumCulled = false; this.scene.add(quad);
  }
  // Moves the grass on by dt seconds. `him` is the runner; `deep` how tall the grass is where he is, 0 to 1.
  step(dt, him, deep) {
    if (!dt) return; this.idle = deep > 0.01 ? 0 : this.idle + dt; const on = this.idle < QUIET; PARTING.uPartAt.value.z = on ? 1 : 0;
    if (!on) { this.fresh = true; return; }
    const { u, renderer: r } = this, sx = Math.sin(him.heading), sz = Math.cos(him.heading), X = him.x - origin.x, Z = him.z - origin.z, high = him.Y - him.ground(him.x, him.z);
    u.uBody.value.set(X - sx * 0.40 * SIZE, Z - sz * 0.40 * SIZE, X + sx * 0.30 * SIZE, Z + sz * 0.30 * SIZE); u.uGo.value.set(sx, sz, him.v, 0);
    u.uTouch.value = 1 - 0.75 * THREE.MathUtils.smoothstep(high, 0.15, TALL - 0.25);   // in mid-jump his feet still trail through the tops
    u.uLand.value = him.events.some((e) => e.type === 'land') ? 5 : 0;
    const n = Math.ceil(dt / STEP - 1e-6); u.uDt.value = dt / n;
    for (let i = 0; i < n; i++) {
      if (this.fresh) u.uWas.value.set(X + 999, Z + 999); else u.uWas.value.set(this.at.x - origin.x, this.at.z - origin.z);
      this.fresh = false; this.at = { x: him.x, z: him.z }; u.uAt.value.set(X, Z); [u.uA.value, u.uB.value] = this.a.textures;
      r.setRenderTarget(this.b); r.render(this.scene, this.cam); r.setRenderTarget(null); [this.a, this.b] = [this.b, this.a]; u.uLand.value = 0;
    }
    PARTING.uPart.value = this.a.texture; this.show();
  }
  // Call before drawing: the origin may have hopped since the last step.
  show() { PARTING.uPartAt.value.x = this.at.x - origin.x; PARTING.uPartAt.value.y = this.at.z - origin.z; }
  off() { PARTING.uPartAt.value.z = 0; this.idle = QUIET; this.fresh = true; }
}

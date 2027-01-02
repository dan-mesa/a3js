// Final image: bloom, filmic tone curve, a touch of sun flare, vignette and grain.
import * as THREE from 'three';
import { drawsFloats } from './shared.js';

const VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const LEVELS = 4;

export class Post {
  constructor(renderer) {
    this.r = renderer;
    const hdr = drawsFloats(renderer) ? { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, internalFormat: 'R11F_G11F_B10F' } : { type: THREE.HalfFloatType }; // the first is half the bandwidth
    const opt = { ...hdr, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(4, 4, { ...hdr, samples: 4, resolveDepthBuffer: false, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    this.near = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.soft = this.near.clone();
    this.blur = 0; this.focus = 2; // depth of field: strength (0 is off) and focus distance in metres
    this.down = Array.from({ length: LEVELS }, () => new THREE.WebGLRenderTarget(4, 4, opt));
    this.up = Array.from({ length: LEVELS - 1 }, () => new THREE.WebGLRenderTarget(4, 4, opt));
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.cam = new THREE.Camera();
    const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false });
    this.mDown = pass(`varying vec2 vUv; uniform sampler2D tA; uniform vec2 uT; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c=min(texture2D(tA,vUv+o*uT).rgb,vec3(30.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l)+.035; } return c; }
      void main(){ gl_FragColor=vec4(s(vec2(0))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625,1.); }`,
    { tA: { value: null }, uT: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.mUp = pass(`varying vec2 vUv; uniform sampler2D tA,tB; uniform vec2 uT;
      void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) c+=texture2D(tA,vUv+vec2(i,j)*uT).rgb*float((2-abs(i))*(2-abs(j)))/16.;
        gl_FragColor=vec4(texture2D(tB,vUv).rgb+c*.95,1.); }`, { tA: { value: null }, tB: { value: null }, uT: { value: new THREE.Vector2() } });
    // Depth of field at half size: work out how blurred each point is, then gather over a disc. Blurred things only spread as far as their own blur.
    const lens = { tA: { value: null }, tD: { value: null }, uT: { value: new THREE.Vector2() }, uLens: { value: new THREE.Vector4() }, uAspect: { value: 1 } };
    this.mNear = pass(`varying vec2 vUv; uniform sampler2D tA; uniform highp sampler2D tD; uniform vec2 uT; uniform vec4 uLens;
      float coc(vec2 u){ float z=texture2D(tD,u).r, d=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); return clamp(uLens.z*(d-uLens.w)/d,-1.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+(vec2(i&1,i>>1)-.5)*uT; c+=min(texture2D(tA,u).rgb,vec3(12.))*.25; m+=coc(u)*.25; } gl_FragColor=vec4(c,m); }`, lens);
    this.mSoft = pass(`varying vec2 vUv; uniform sampler2D tA; uniform float uAspect;
      void main(){ vec4 a=texture2D(tA,vUv); vec3 c=a.rgb; float w=1., near=max(-a.a,0.);
        const float R=.016; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;
        for(int i=1;i<=16;i++){ float r=sqrt(float(i)/16.), t=float(i)*2.39996+j; vec4 s=texture2D(tA,vUv+vec2(cos(t)/uAspect,sin(t))*r*R);
          float reach=s.a<0.?-s.a:min(s.a,max(a.a,0.)); float k=smoothstep(r-.12,r+.02,reach); c+=s.rgb*k; w+=k; near=max(near,-s.a*k); }
        gl_FragColor=vec4(c/w,smoothstep(.06,.30,max(near,a.a))); }`, lens);
    this.mOut = pass(`varying vec2 vUv; uniform sampler2D tA,tB,tC,tE; uniform float uBlur; uniform vec3 uSun; uniform float uAspect, uTime, uExposure, uFade, uVivid, uShafts;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 film(vec3 x){ // ACES fit (Hill)
        x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
        x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
        return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.); }
      void main(){
        vec3 c=texture2D(tA,vUv).rgb; if(uBlur>0.){ vec4 b=texture2D(tE,vUv); c=mix(c,b.rgb,b.a); } c+=texture2D(tB,vUv).rgb*.085;
        if(uSun.z>0.){ // glare and faint lens ghosts, only while the sun is unobstructed
          vec2 a=vec2(uAspect,1.), p=(vUv-uSun.xy)*a; float r=length(p);
          float vis=smoothstep(2.,9.,texture2D(tC,uSun.xy).r)*uSun.z;
          c+=vec3(1.,.72,.42)*vis*(.10*exp(-r*2.6)+.16*exp(-r*9.));
          // Shafts: light from the bright sky round the sun, drawn out away from it, so that whatever stands before it throws a streak of shade. Strongest when it is low.
          vec2 st=(uSun.xy-vUv)*.085; float j=h(vUv*711.+fract(uTime)*3.); vec3 rays=vec3(0.); for(int i=0;i<10;i++) rays+=texture2D(tC,vUv+st*(float(i)+j)).rgb*(1.-float(i)*.07);
          c+=rays*uSun.z*uShafts*exp(-r*1.5);
          vec2 q=(vUv-.5)*a, s=(.5-uSun.xy)*a;
          c+=vis*(vec3(.5,.8,.35)*smoothstep(.055,.045,length(q-s*.45))+vec3(.9,.5,.25)*smoothstep(.10,.085,length(q-s*.8))+vec3(.3,.55,.9)*smoothstep(.03,.022,length(q-s*.22)))*.012;
        }
        vec2 v=vUv-.5; c*=1.-dot(v,v)*.62;
        c=film(c*uExposure);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uVivid);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
        c+=(h(vUv*913.+fract(uTime)*7.)-.5)*.014;
        gl_FragColor=vec4(c*uFade,1.); }`,
    { tA: { value: null }, tB: { value: null }, tC: { value: null }, uSun: { value: new THREE.Vector3() }, uAspect: { value: 1 }, uTime: { value: 0 }, tE: { value: null }, uBlur: { value: 0 }, uExposure: { value: 1.22 }, uFade: { value: 1 }, uVivid: { value: 1.12 }, uShafts: { value: 0 } });
    this.exposure = 1.22; this.glare = 1; this.shafts = 0; this.vivid = 1.12; this.fade = 1; this.veil = 1; // the film's own fade, and the page's
  }
  setSize(w, h) {
    this.main.setSize(w, h);
    this.near.setSize(w >> 1, h >> 1); this.soft.setSize(w >> 1, h >> 1); this.mNear.uniforms.uAspect.value = w / h;
    this.down.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2))));
    this.up.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2))));
    this.mOut.uniforms.uAspect.value = w / h;
  }
  pass(m, target) { this.quad.material = m; this.r.setRenderTarget(target); this.r.render(this.quad, this.cam); }
  render(scene, camera, sunDir, time) {
    const r = this.r;
    this.main.resolveDepthBuffer = this.blur > 0;
    r.setRenderTarget(this.main); r.clear(); r.render(scene, camera);
    let src = this.main;
    this.down.forEach((t, i) => {
      const u = this.mDown.uniforms; u.tA.value = src.texture; u.uT.value.set(1 / src.width, 1 / src.height); u.uFirst.value = i ? 0 : 1;
      this.pass(this.mDown, t); src = t;
    });
    for (let i = LEVELS - 2; i >= 0; i--) {
      const u = this.mUp.uniforms; u.tA.value = src.texture; u.tB.value = this.down[i].texture; u.uT.value.set(1 / src.width, 1 / src.height);
      this.pass(this.mUp, this.up[i]); src = this.up[i];
    }
    if (this.blur > 0) {
      const u = this.mNear.uniforms; u.tA.value = this.main.texture; u.tD.value = this.main.depthTexture; u.uT.value.set(1 / this.main.width, 1 / this.main.height); u.uLens.value.set(camera.near, camera.far, this.blur, this.focus);
      this.pass(this.mNear, this.near); u.tA.value = this.near.texture; this.pass(this.mSoft, this.soft);
    }
    const s = sunDir.clone().multiplyScalar(1000).add(camera.position).project(camera), o = this.mOut.uniforms;
    const facing = camera.getWorldDirection(new THREE.Vector3()).dot(sunDir) > 0;
    const inside = Math.max(Math.abs(s.x), Math.abs(s.y));
    o.uSun.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, facing ? THREE.MathUtils.smoothstep(1.02 - inside, 0, 0.08) * this.glare : 0);
    o.tA.value = this.main.texture; o.tB.value = src.texture; o.tC.value = this.down[0].texture; o.uTime.value = time; o.tE.value = this.soft.texture; o.uBlur.value = this.blur; o.uExposure.value = this.exposure; o.uVivid.value = this.vivid; o.uShafts.value = this.shafts; o.uFade.value = this.fade * this.veil;
    this.pass(this.mOut, null);
  }
}

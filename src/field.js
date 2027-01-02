// The field: rolling ground, layered grass, clover and daisies, and the tree line.
// Its shaders also draw the endless meadow (world.js), which switches on their ENDLESS parts.
import * as THREE from 'three';
import { U, COMMON, material } from './shared.js';
import { ribbonBatch, dataTexture, BATCH_GLSL } from './batch.js';
import { TERRAIN_GLSL, HUE_TILE, TALL, VIEW } from './terrain.js';
import { PARTING_GLSL } from './parting.js';
import { LOG_GLSL } from './hollow.js';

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
export const fieldMaterial = (o) => material({ ...o, uniforms: { ...FIELD, ...(o.uniforms ?? {}) } });
const HEIGHT_GLSL = /* glsl */ `
#ifndef ENDLESS
float height(vec2 p){ // the same hills as height() above
  float r=length(p), a=atan(p.y,p.x);
  float roll=sin(p.x*.045+1.3)*cos(p.y*.038-.4)*1.1+sin(p.x*.021-p.y*.017)*1.3;
  return smoothstep(6.,70.,r)*roll+smoothstep(30.,130.,r)*(2.6+2.8*sin(a*2.+.7)+1.4*sin(a*3.-1.))+smoothstep(92.,210.,r)*15.; }
#endif
uniform sampler2D uTread; uniform vec3 uTreadAt; uniform vec4 uToy;
vec3 trodden(vec2 p){ // which way the grass is pushed, and how flat
  if(uTreadAt.z<=0.) return vec3(0.,0.,1.-mix(.5,1.,smoothstep(.2,1.05,length(besideDog(p)/vec2(.8,1.15)))));
  vec2 u=(p-uTreadAt.xy)/uTreadAt.z+.5; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) return vec3(0.);
  vec3 t=textureLod(uTread,u,0.).rgb; return vec3(t.xy/max(1.,length(t.xy)),min(t.z,.92)); }
`;
export const FIELD_GLSL = /* glsl */ `
uniform sampler2D uHue;
#ifdef ENDLESS
${TERRAIN_GLSL}
uniform sampler2D uShade, uCast; uniform vec3 uShadeAt, uCastAt; uniform vec4 uRing;
// The colour map tiles, so a slow drift between lush and sun-dried hides the repeat. uRing is the chalk line round the sheepfold: x, z, radius (0 for none), and how brightly it shines.
vec4 fieldMap(vec2 p){ vec4 c=texture2D(uHue, p/${HUE_TILE}.); c=vec4(c.rgb*c.rgb*mix(vec3(.80,.98,.92), vec3(1.42,1.13,.85), wild(p)), c.a);
  if(uRing.z>0.){ float r=distance(p,uRing.xy)-uRing.z; c.rgb=mix(c.rgb, vec3(.80,.78,.70)*(1.+uRing.w*vec3(1.5,1.1,.3)), smoothstep(.15,.08,abs(r))*.85); c.rgb*=1.+uRing.w*vec3(1.1,.85,.2)*smoothstep(.1,-.1,r); }
  return c; }
${LOG_GLSL}
#define VIEW ${VIEW.toFixed(3)}
// Sun and sky left after the flock and the fold (sheep.js), and the hollow log; 1 where nothing stands in the way.
vec2 openTo(vec2 p){ vec2 o=uLogSun.w>.5?logLight(vec3(inLog(p),0.),uLogSun.xyz):vec2(1.); if(uCastAt.z<=0.) return o; vec2 u=(p-uCastAt.xy)*uCastAt.z+.5, e=abs(u-.5); float k=smoothstep(.5,.46,max(e.x,e.y)); return k<=0.?o:o*(1.-texture2D(uCast,u).rg*k); }
// Gold light in the grass that shows him the way at the show ring (hurdles.js). An arrow starts just ahead of him and bends towards what is next: uLead is where he is and which way he
// faces, uBend how far it turns, how long it is, how far ahead it starts and how bright it is. And a line winds between the weaving poles: uWind is where they start and which way they go,
// uWinds how long the row is, how far apart they are, which side to start on, and how far along he is; uWound how bright it is.
uniform vec4 uLead, uBend, uWind, uWinds; uniform float uWound;
// What the geese can see (geese.js): pale light on the grass, orange when one is curious and red when it is after him. uWatch is where each is, which way it looks and how far
// (0 for none), uWary how curious it is and how bright the light; uFar how far it can see in each of 16 directions across its view before tall grass stops it. uWatching is how many there are.
#define GEESE 6
uniform vec4 uWatch[GEESE], uFar[GEESE*4]; uniform vec2 uWary[GEESE]; uniform int uWatching;
vec3 watched(vec3 c, vec2 p){ for(int i=0;i<uWatching;i++){ vec4 w=uWatch[i]; vec2 d=p-w.xy; float l=length(d); if(w.w<=0.||l>w.w||l<.25) continue;
    float a=atan(d.x,d.y)-w.z; a-=6.283185*floor(a/6.283185+.5); float u=(a/VIEW+1.)*8.; if(u<=0.||u>=16.) continue; int b=int(u); float far=min(w.w,uFar[i*4+b/4][b%4]); if(l>far) continue;
    vec3 tone=mix(vec3(.95,.95,.80),vec3(2.1,.72,.08),smoothstep(.1,.45,uWary[i].x)); tone=mix(tone,vec3(2.2,.12,.05),smoothstep(.8,1.,uWary[i].x));
    float side=min(u,16.-u)*VIEW/8.*l, edge=max(smoothstep(.13,.04,side),smoothstep(.20,.05,w.w-l)); c=mix(c,tone,(edge*.50+.16+.10*(1.-l/w.w))*uWary[i].y); } return c; }
vec3 guided(vec3 c, vec2 p){ if(uWatching>0) c=watched(c,p);
  float k=0., halo=0.;
  if(uBend.w>0.){ vec2 d=p-uLead.xy; if(dot(d,d)<75.){ vec2 q=vec2(d.x*uLead.w-d.y*uLead.z, d.x*uLead.z+d.y*uLead.w-uBend.z); float turn=abs(uBend.x)<.02?.02:uBend.x, neck=uBend.y-2.2, r=neck/abs(turn); q.x*=sign(turn); // the shaft curves, the head is straight, and wider as it turns side on
    float s=atan(q.y,r-q.x)*r, off=abs(r-length(vec2(r-q.x,q.y))), T=neck/r; vec2 f=vec2(sin(T),cos(T)), h=q-r*vec2(1.-f.y,f.x); float ahead=dot(h,f), in_=max(min(.17-off,min(s,neck+.1-s)),min((.9+.55*min(T,1.))*(1.-ahead/2.2)-abs(h.x*f.y-h.y*f.x),ahead)*.9); if(ahead>0.) s=neck+ahead;
    k=smoothstep(-.03,.03,in_)*(.72+.28*sin(s*4.-uTime*9.))*uBend.w; halo=exp(-max(0.,-in_)*6.)*uBend.w; } }
  if(uWound>0.){ vec2 d=p-uWind.xy; float a=dot(d,uWind.zw), b=d.x*uWind.w-d.y*uWind.z; if(a>-2.6&&a<uWinds.x+1.6&&abs(b)<2.5){ float w=3.14159/uWinds.y, A=.62*uWinds.z, e=abs(b-A*cos(w*a))/sqrt(1.+pow(A*w*sin(w*a),2.)), on=uWound*smoothstep(-2.6,-1.8,a)*smoothstep(uWinds.x+1.6,uWinds.x+.8,a)*mix(.0,1.,smoothstep(-.6,.5,a-uWinds.w));
    k=max(k,smoothstep(.15,.09,e)*on*(.70+.30*sin(a*5.-uTime*9.))); halo=max(halo,exp(-max(0.,e-.1)*6.)*on); } }
  return k+halo<=.01?c:mix(c,vec3(2.1,1.18,.10),k*.85)+c*vec3(1.5,.95,.1)*halo*.55+vec3(.10,.055,.004)*halo; }
// Ground with no grass on it: where a log's path is worn, and what was shaped by hand. Past 1 it is the bed of a stream.
float bareAt(vec2 p, float cover){ return max(worn(p),cover); }
// Weathered stone, from a place on it and the way it faces: speckled, streaked, with pale lichen, and moss where rain lies. The pattern repeats every wide metres.
float grain(vec2 p, float k, float wide){ return lattice(p*k,vec2(wide*k)); }
float askew(vec2 p, float k){ return lattice(mat2(.8,.6,-.6,.8)*p*k,vec2(40.*k)); }   // turned by a 3-4-5 triangle, so that it still meets itself when the ground hops 200 metres
float closeUp(float d){ return smoothstep(.40,.14,uPixel*d*47.); }   // how much of the finest grain can be made out from d metres off: any more would only shimmer
vec3 stone(vec3 p, vec3 n, float wide, float near, float mossy, out float rough){
  vec3 w=abs(n); w/=w.x+w.y+w.z; float s=p.y*1.7;
  float big=grain(p.xz,1.,wide)*w.y+grain(vec2(p.x+s,p.y*1.3+.5*p.z),1.,wide)*w.z+grain(vec2(p.z+s,p.y*1.3-.5*p.x),1.,wide)*w.x;
  float mid=grain(p.xz+p.y*.7,5.,wide)*w.y+grain(vec2(p.x+p.z,p.y*2.2),4.,wide)*(w.x+w.z);
  float fine=.5; if(near>.01){ vec2 e=vec2(mid,big)*.10; fine=(askew(p.xz+e,17.)*w.y+askew(p.xy+e,17.)*w.z+askew(p.zy+e,17.)*w.x)*.62+grain(p.xz+vec2(p.y,-p.y)*.8-e,47.,wide)*.38; }
  float crack=smoothstep(.034,.004,abs(big+(mid-.5)*.42+(fine-.5)*.08*near-.5))*(1.-.5*n.y)*smoothstep(.40,.62,grain(p.zx-p.yy*.4,1.,wide)); rough=mid*.55+fine*.45*near+.225*(1.-near)-crack*.30;
  vec3 c=mix(vec3(.105,.100,.092),vec3(.335,.320,.290),sat(.15+big*.45+mid*.35+(fine-.5)*.5*near));
  c=mix(c,c*vec3(1.16,.98,.78),smoothstep(.55,.85,mid)*.6)*(1.-.5*crack);
  float lichen=smoothstep(.63,.74,grain(p.xz+vec2(p.y,-p.y),3.,wide)*.55+mid*.45+(fine-.5)*.25); c=mix(c,mix(vec3(.50,.52,.40),vec3(.50,.36,.10),step(.62,big)),lichen*.55*sat(.35+n.y));
  float moss=smoothstep(.52,.80,n.y*.62+big*.42+(mid-.5)*.5)*mossy; return mix(c,mix(vec3(.050,.085,.012),vec3(.150,.215,.030),sat(mid*.6+fine*.5)),moss); }
float treeShade(vec2 p){ vec2 u=(p-uShadeAt.xy)*uShadeAt.z+.5, e=abs(u-.5); vec2 s=texture2D(uShade,u).rg; return 1.-max(s.r,s.g)*smoothstep(.5,.45,max(e.x,e.y)); } // sun left after the trees, and the stones
#else
vec4 fieldMap(vec2 p){ vec4 c=texture2D(uHue, p/${MAP_SIZE}.+.5); return vec4(c.rgb*c.rgb, c.a); }
#endif
float dogShade(vec2 p){ // sky blocked by the dog standing overhead
  float r=length((besideDog(p)-vec2(0.,-.08))/vec2(.34,.62)); return mix(1.-.58*uDogShade,1.,smoothstep(.25,1.35,r)); }
vec3 haze(vec3 c, vec3 wp){
  vec3 d=wp-cameraPosition; float l=length(d); float s=pow(max(dot(d/l,uSunDir),0.),4.);
  c=mix(c, mix(uHaze, uHazeSun, s*.8),
#ifdef ENDLESS
    1.-exp(-l*mix(.0024,.0044,s)));   // thicker, to hide where the ground stops
#else
    1.-exp(-l*mix(.0013,.0036,s)));
#endif
  return mist(c,d/l,l); }
`;

// Lets a height drawn on a surface catch the light, by how it changes from one pixel to the next. Fragment shaders only. deep is in metres.
export const BUMP_GLSL = `vec3 bumped(vec3 p, vec3 n, float h, float deep){ vec3 x=dFdx(p), y=dFdy(p), a=cross(y,n), b=cross(n,x); float k=dot(x,a); vec3 g=sign(k)*(dFdx(h)*a+dFdy(h)*b)*deep; return normalize(max(abs(k),1e-9)*n-g); }`;

export const GROUND_VERT = /* glsl */ `varying vec3 vP, vN;
#ifdef ENDLESS
uniform vec2 uCentre;
${TERRAIN_GLSL}
attribute vec4 aPatch;   // the corner of this patch, how wide each of its squares is, and how far off the next size takes over
void main(){ vec2 g=position.xz, p=aPatch.xy+g*aPatch.z; float R=distance(p,uCentre); p-=mod(g,2.)*aPatch.z*smoothstep(.70,.97,R/aPatch.w);   // every other corner slides on to its neighbour
  R=distance(p,uCentre); float e=max(.3,R*.011), h=height(p); vP=vec3(p.x,h-.004+deep(p)*${(TALL * 0.7).toFixed(2)}*smoothstep(60.,100.,R),p.y);  // past the last blades, the ground itself stands in for tall grass
  vN=normalize(vec3(height(p-vec2(e,0.))-height(p+vec2(e,0.)), 2.*e, height(p-vec2(0.,e))-height(p+vec2(0.,e)))); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }
#else
void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }
#endif`;
export const GROUND_FRAG = /* glsl */ `varying vec3 vP, vN; ${COMMON}${FIELD_GLSL}${BUMP_GLSL}
      void main(){
        vec3 N=normalize(vN); float d=length(vP-cameraPosition), far=smoothstep(8.,45.,d);
        vec4 m=fieldMap(vP.xz); vec3 g=m.rgb;
#ifdef ENDLESS
        vec2 q=mod(vP.xz,8.);
        float tuft=d<30.?lattice(q*9.,vec2(72.))*.4+m.a*.6:m.a;
        float fine=d<9.?lattice(q*vec2(150.,95.),vec2(1200.,760.))*lattice(q.yx*vec2(130.,170.),vec2(1040.,1360.)):.25;
#else
        float tuft=d<30.?vnoise(vP.xz*9.)*.4+m.a*.6:m.a;
        float fine=d<9.?vnoise(vP.xz*vec2(150.,95.))*vnoise(vP.zx*vec2(130.,170.)+7.):.25; // matted stems and soil
#endif
        vec3 near=mix(vec3(.022,.026,.009), g*.55, smoothstep(.05,.6,fine+tuft*.18));
        vec3 c=mix(near, g*vec3(.95,1.1,.7)*(.78+.5*tuft), far);
        float sh=sunThrough(vP,40.,.0,.004), ds=dogShade(vP.xz);
#ifdef ENDLESS
        vec2 past=openTo(vP.xz); sh*=treeShade(vP.xz)*past.x; ds*=past.y;
#endif
#ifdef ENDLESS
        float T=deep(vP.xz); c*=mix(1.,.42,T*(1.-far)); c=mix(c,c*vec3(1.12,1.02,1.05)+vec3(.030,.026,.010),T*far);   // dark between tall stems; from afar, their pale tops
        vec3 land=landAt(vP.xz); float cover=bareAt(vP.xz,land.y), steep=smoothstep(.93,.74,N.y+(tuft-.5)*.14), wet=sat(cover-1.);
        if(land.z>1.) c=mix(c, mix(vec3(.060,.030,.030),vec3(.215,.105,.150),smoothstep(.25,.75,tuft*.7+lattice(vP.xz*1.5,vec2(300.))*.5)), sat(land.z-1.)*mix(.35,.72,far));      // heather
        cover=sat(cover+(tuft-.5)*.5*step(.02,cover)*step(cover,.98));
        if(cover>0.) c=mix(c, mix(vec3(.060,.040,.022),vec3(.185,.130,.075),smoothstep(.1,.85,tuft*.6+fine*.7)), sat(cover)*.94);
        if(wet>0.){ float peb=lattice(vP.xz*7.,vec2(1400.))*.6+lattice(vP.zx*17.,vec2(3400.))*.4; c=mix(c, mix(vec3(.050,.045,.034),vec3(.230,.205,.160),smoothstep(.35,.75,peb)), wet); }
        if(steep>0.&&land.y>.05){ float rough; float fine_=closeUp(d); vec3 r=stone(vP,N,200.,fine_,.8,rough); c=mix(c, r*(.62+.38*smoothstep(-.5,.3,sin(vP.y*5.3+rough*5.+lattice(vP.xz*.5,vec2(100.))*4.)))*mix(1.,.6,wet), steep*smoothstep(.05,.4,land.y)); N=bumped(vP,N,rough,.034*steep*(.3*smoothstep(22.,5.,d)+.7*fine_)); far=mix(far,0.,steep*.8); }
#endif
        float back=pow(sat(dot(normalize(vP-cameraPosition),uSunDir)),3.), straight=sat(N.y*.55);
#ifdef ENDLESS
        straight=mix(straight,sat(dot(N,uSunDir))*.85,max(steep,.6*sat(cover)));
#endif
        c=c*(uSunCol*mix(straight, .62+.5*back, far)*sh + ambient(N)*mix(.5,.9,far)*ds);
#ifdef ENDLESS
        c=guided(c,vP.xz);
#endif
        gl_FragColor=vec4(haze(c,vP),1.); }`;
function ground() {
  const pos = [], idx = [], A = 128;
  const radii = [0]; for (let r = 0.6; r < 420; r *= 1.11) radii.push(r);
  for (const r of radii) for (let i = 0; i <= A; i++) { const a = (i / A) * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; pos.push(x, height(x, z) - 0.004, z); }
  for (let k = 0; k < radii.length - 1; k++) for (let i = 0; i < A; i++) { const a = k * (A + 1) + i, b = a + A + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, fieldMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, side: THREE.DoubleSide }));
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
export const GRASS_VERT = /* glsl */ `
uniform sampler2D uB, uR; varying vec3 vC;
#ifdef SEEDS
varying vec4 vS; // across, along the head in spikelets, whether it is head or stalk, how much detail can be seen
#define L_EAR 9.
#endif
uniform float uW, uH; uniform vec2 uGrassAt;
#ifdef ENDLESS
uniform vec2 uCentre, uBand, uSee; uniform float uShare, uStout;
${PARTING_GLSL}
#define LONG ${(TALL * 1.09).toFixed(3)}
#define BELOW 3.2
#else
#define BELOW .75
#define W uW
#define rise h
#endif
${COMMON}${FIELD_GLSL}${HEIGHT_GLSL}${BATCH_GLSL}
void main(){
  int id=ribbonId(); vec4 aB=texelFetch(uB,cell(id),0), aR=texelFetch(uR,cell(id),0);
#ifdef ENDLESS
  // Each patch of blades is planted at its own spot in the world. One layer hands over to the next, blade by blade, as he comes closer.
  vec2 xz=aB.xy+modelMatrix[3].xz; float R=distance(xz,uCentre), late=mix(.78,.95,fract(aR.y*7.3+aR.z*13.7));
  float grow=smoothstep(uBand.y*(late+.05),uBand.y*late,R)*(uBand.x>0.?smoothstep(uBand.x*late,uBand.x*(late+.05),R):1.);
  if(grow<=0.) { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  aB.z=height(xz);
#else
  vec2 xz=aB.xy+uGrassAt; float R=length(aB.xy);
  if(uGrassAt!=vec2(0.)) aB.z=height(xz);
#endif
  vec4 q=projectionMatrix*viewMatrix*vec4(xz.x,aB.z,xz.y,1.);     // skip blades that are out of frame
  if (q.w < -.3 || abs(q.x) > q.w+.45 || q.y > q.w+.3 || q.y < -q.w-BELOW) { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  float t=position.y;
  vec4 map=fieldMap(xz); float tuft=map.a;
  float h=uH*(.5+.75*aR.x)*(.6+.8*tuft);
#ifdef ENDLESS
  h*=grow;
  if(underRug(xz)){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  vec3 land=landAt(xz); { float bare=sat(bareAt(xz,land.y)+(tuft-.5)*.6*step(.02,land.y)*smoothstep(1.,.7,land.y)); h*=1.-bare*(.72+.28*step(.35,bare+aR.w*.5)); if(h<.004){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; } }
  // Where the grass is deep, first a few blades grow long, then most; the rest fill in underneath.
  float K=deep(xz), up=0., W=uW; vec2 give=vec2(0.);
  if(K>0.){ float luck=fract(aR.x*5.3+aR.w*9.1), most=step(fract(aR.z*7.7+aR.y*3.9),uShare); up=smoothstep(luck*.62,luck*.62+.38,K*(.42+1.16*tuft));
#ifdef SEEDS
    h=LONG*(1.04+.26*aR.x)*mix(.40,1.,K)*up*grow; if(up<.02){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#else
    // Undergrowth stays low, and thins out where the stems above would hide it.
    float under=.24*step(.62*smoothstep(.55,1.,up),fract(aR.y*11.3+aR.x*3.1));
    h=mix(h,LONG*(.62+.5*aR.x)*(.78+.4*tuft)*mix(.34,1.,K)*mix(under,1.,most)*grow,up); W*=1.+uStout*up*most; if(h<.004){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#endif
    if(R<18.) give=parted(xz)*up;
    // Between the lens and him, stems lean aside just far enough to leave his back in view.
    vec2 to=cameraPosition.xz-uDog.xy, d=xz-uDog.xy; float len=length(to); to/=max(len,.001); float along=dot(d,to), off=d.x*to.y-d.y*to.x;
    float open=smoothstep(-.45,-.05,along)*step(along,len)*smoothstep(.85,.35,abs(off))*up, room=max(.12, mix(uSee.x-.04,cameraPosition.y,sat(along/len))-aB.z);
    if(open>0.&&h>room){ float need=sqrt(h*h/(room*room)-1.); need=min(.955,1.02*need/(1.+need))*open; vec2 aside=vec2(to.y,-to.x)*off/.22+to; aside/=length(aside);
      give+=aside*max(0.,need-dot(give,aside)); } }
#ifdef SEEDS
  else { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#endif
#endif
  vec3 tr=R<16.?trodden(xz):vec3(0.);
#ifdef ENDLESS
  tr*=1.-.8*up;
#endif
  float tall=h; h*=1.-tr.z;              // trodden down where he is, and where he has been
  float a=aR.y*6.2832; vec2 face=vec2(cos(a),sin(a)), lean=vec2(-face.y,face.x);
  vec3 wind=windAt(xz);
  vec2 bend=lean*(.25+.75*aR.z)*h*.7 + wind.xz*h*.75 + tr.xy*tall*.9;
  vec3 root=vec3(xz.x, aB.z-.005, xz.y);
#ifdef ENDLESS
  // A long blade keeps its length: the further it leans, the lower it lies.
#ifdef SEEDS
  t=t<.43?t/.43*.76:.76+(t-.43)/.57*.24; float ear=sat((t-.76)/.24);
#endif
  float gave=min(length(give),.955); vec2 lay=bend/(h+1e-5)*mix(1.,.8,up)*(1.-.6*gave)+give/max(length(give),1e-4)*gave/(1.02-gave);
  if(gave>.05){ vec2 w=vec2(-give.y,give.x)/length(give); face=normalize(mix(face, dot(w,face)<0.?-w:w, smoothstep(.05,.5,gave))); }   // pushed over, it turns its flat side to the push
  float slack=inversesqrt(1.+dot(lay,lay)), rise=h*mix(1.,slack,up); vec2 b0=bend; bend=mix(bend,lay*h*slack,up);
  vec3 p=root+vec3(bend.x*t*t, mix(h*t*(1.-.28*t*dot(b0,b0)/(h*h+1e-5)*.5), h*t*mix(1.,slack,mix(t,1.,gave)), up), bend.y*t*t);
#else
  vec3 p=root+vec3(bend.x*t*t, h*t*(1.-.28*t*dot(bend,bend)/(h*h+1e-5)*.5), bend.y*t*t);
#endif
  vec3 toCam=cameraPosition-p; float dist=length(toCam); vec3 V=toCam/dist;
  float wd=max(W*(.6+.8*aR.w), uPixel*dist*.9)*(1.-t*t*.9);
#ifdef SEEDS
  vec3 wide=normalize(cross(vec3(bend.x*2.*t,rise,bend.y*2.*t),V)+vec3(1e-5)); face=normalize(vec2(-V.z,V.x)); wd=max(W*(.16+step(.001,ear)*(.75+.5*aR.w)*pow(sin(3.14159*mix(.12,1.,pow(ear,.75))),.6)), uPixel*dist*mix(.45,.9,step(.001,ear))*step(t,.999));
  vS=vec4(position.x*2.,ear*L_EAR,step(.001,ear),smoothstep(.0035,.0012,uPixel*dist));
#endif
#ifdef SEEDS
  p+=wide*position.x*wd;
#else
  p.xz+=face*position.x*wd;
#endif
  // Keep the lens clear when the camera brushes the grass tops.
  p.y=mix(root.y-.02,p.y,smoothstep(.28,.6,length(cameraPosition.xz-xz)));
  vec3 T=normalize(vec3(bend.x*2.*t,rise,bend.y*2.*t)), S=vec3(face.x,0.,face.y);
  vec3 N=normalize(cross(S,T)); if(dot(N,V)<0.) N=-N;
  N=normalize(mix(N+S*position.x*.9, vec3(0,1,0), .5));
  vec3 g=map.rgb*mix(.72,1.35,aR.x);
  g=mix(g, vec3(.42,.37,.15), step(.955,aR.w)*.75);                  // a few dry blades
  g=mix(g*.55, g*1.25, t);
#ifdef ENDLESS
  if(land.z>1.) g=mix(g, mix(vec3(.10,.062,.030),mix(vec3(.38,.13,.30),vec3(.27,.15,.34),aR.x),smoothstep(.25,.7,t)), sat(land.z-1.)*step(fract(aR.y*3.7+aR.w*5.1),.72));      // heather
  if(up>0.){ float far=smoothstep(10.,45.,R); g*=mix(vec3(1.), mix(vec3(.60,.80,.95),vec3(1.12,.98,.95),fract(aR.y*5.1+aR.x*2.3)), up*.9);   // no two alike: blue-green to straw
    g=mix(g, vec3(.36,.31,.15), K*up*smoothstep(.45,1.,t)*(.10+.5*step(.80,aR.w)+.18*far));
    g=mix(g, map.rgb*vec3(1.18,1.08,1.05)+vec3(.032,.029,.010), up*far*.8); }                            // far off, the colour the ground takes on there
#ifdef SEEDS
  g=mix(map.rgb*vec3(1.2,1.,.9)*mix(.6,1.15,t), mix(vec3(.47,.38,.21),vec3(.34,.25,.19),aR.y), max(ear>0.?1.:0.,.35*t));
#endif
#endif
  float occ=mix(.16,1.,smoothstep(0.,.85,t));
#ifdef ENDLESS
  occ=mix(occ, mix(mix(.10,.85,smoothstep(14.,42.,R)),1.,smoothstep(.08,.92,h*t/LONG)), K);                 // light fails lower down among long stems
#endif
  occ=mix(occ,1.,smoothstep(12.,40.,R)*.6);
  float sh=distance(xz,uDog.xy)<5.?sunThin(p,34.,.0012):1., ds=dogShade(xz);
#ifdef ENDLESS
  vec2 past=openTo(xz); sh*=treeShade(xz)*past.x; ds*=past.y;
#endif
  float back=sat(dot(-V,uSunDir));
  if(R<16.){ vec3 b=p-uToy.xyz; ds*=1.-.6*smoothstep(.11,.03,length(b))*step(uToy.y,.2); }
  vec3 c=g*(uSunCol*sat(dot(N,uSunDir)*.75+.25)*occ*sh + ambient(N)*occ*ds);
  c+=g*vec3(1.25,1.3,.35)*uSunCol*pow(back,2.5)*.75*occ*sh*t;        // light through the blades
  vec3 H=normalize(V+uSunDir); c+=uSunCol*pow(sat(dot(N,H)),26.)*.045*occ*sh*t;
#ifdef ENDLESS
  if(R<24.) c=guided(c,xz);
#endif
  vC=haze(c,p);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
// A seed head: spikelets set alternately up the stalk, each tipped with a bristle.
export const SEED_FRAG = `varying vec3 vC; varying vec4 vS;
void main(){ float x=vS.x, side=step(0.,x), y=vS.y+side*.5-abs(x)*.9, f=fract(y), lit=1.;
  if(vS.z>.5){ float edge=mix(1.,.24+.76*smoothstep(0.,.55,f)*smoothstep(1.02,.8,f),vS.w); if(abs(x)>edge) discard; lit=mix(1.,.62+.5*f,vS.w); }
  gl_FragColor=vec4(vC*lit,1.); }`;
export const PLAIN = 'varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }';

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

export const DAISY_VERT = /* glsl */ `
    attribute vec4 aB; attribute float aK, aY; varying vec3 vC; ${COMMON}${FIELD_GLSL}${HEIGHT_GLSL}
#ifdef ENDLESS
    uniform vec2 uCentre, uBand;
#endif
    void main(){ vec2 xz=aB.xy; float base=aY, grow=1.; 
#ifdef ENDLESS
      xz+=modelMatrix[3].xz; grow=smoothstep(uBand.y,uBand.y*.8,distance(xz,uCentre))*smoothstep(-.05,.05,bloom(xz)*(1.-.9*deep(xz))-aY)*step(bareAt(xz,landAt(xz).y),.15)*(underRug(xz)?0.:1.);
      if(grow<=0.){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
      base=height(xz);
#endif
      float yel=step(.72,aB.w), s=mix(.0105,.0135,aB.z), h=mix(.085,.17,fract(aB.z*7.3)); s*=grow;
#ifdef ENDLESS
      h=h*1.25+.085; s*=1.75;               // seen from further off and above, so they stand clear of the grass
#endif
     
      vec3 tr=trodden(xz); h*=1.-tr.z*.8*step(.001,uTreadAt.z); vec3 w=windAt(xz)+vec3(tr.x,0.,tr.y)*1.6; vec3 top=vec3(xz.x,base+h,xz.y)+vec3(w.x,0.,w.z)*h*.5;
      float a=aB.z*40.; mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
      vec3 p; vec3 l=position; 
      if(aK>2.5){ vec3 sd=normalize(cross(cameraPosition-top,vec3(0,1,0))); p=mix(vec3(xz.x,base,xz.y),top,step(aK,3.5))+sd*l.x*.03; }
      else { l.xz=r*l.xz; vec3 tilt=normalize(vec3(sin(a*3.)*.35+uSunDir.x*.3,1.,cos(a*3.)*.35+uSunDir.z*.3)); vec3 u=normalize(cross(tilt,vec3(0,0,1))), v=cross(u,tilt); p=top+(u*l.x+tilt*l.y+v*l.z)*s*mix(1.,.8,yel); }
      vec3 alb=aK>2.5?vec3(.12,.2,.03):(aK>1.5||yel>.5)?vec3(.85,.52,.03):vec3(.82,.8,.76);
      vec3 V=normalize(cameraPosition-p); float sh=sunThrough(p,34.,0.,.003);
#ifdef ENDLESS
      sh*=treeShade(xz)*openTo(xz).x;
#endif
#ifdef ENDLESS
      p.y=mix(base-.05,p.y,smoothstep(.3,.6,length(cameraPosition.xz-xz)));
#else
      p.y=mix(-.05,p.y,smoothstep(.3,.6,length(cameraPosition.xz-xz)));
#endif
      vC=haze(alb*(uSunCol*(.42+.3*pow(sat(dot(-V,uSunDir)),2.))*sh+uSkyAmb*.8*dogShade(xz)),p);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
// One daisy: eight petals and a domed centre on a bending stem.
export function daisy() {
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
  return g;
}
function flowers() {
  const g = daisy();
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
  const m = new THREE.Mesh(g, fieldMaterial({ side: THREE.DoubleSide, fragmentShader: PLAIN, vertexShader: DAISY_VERT }));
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

export function pollen(defines = {}) {
  const n = 260, P = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) P[i] = rand();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const m = new THREE.Points(g, material({ defines, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying float vA; ${COMMON}
      void main(){ vec3 q=position; vec3 p=vec3(q.x*9.-4.5+sin(uTime*.3+q.y*30.)*.3, .1+q.y*1.9+sin(uTime*.5+q.x*40.)*.08, q.z*9.-4.5+cos(uTime*.23+q.x*20.)*.3);
#ifdef ENDLESS
        p.xz=mod(p.xz+uTime*vec2(.13,.09)-cameraPosition.xz+4.5,9.)-4.5+cameraPosition.xz; p.y+=cameraPosition.y-1.1;
#else
        p.xz=mod(p.xz+uTime*vec2(.13,.09)+4.5,9.)-4.5;
#endif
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

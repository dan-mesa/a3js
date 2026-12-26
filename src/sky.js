// Sky with ray-marched clouds, rendered once into a cube map, so it costs almost nothing per frame.
import * as THREE from 'three';
import { U, COMMON, material } from './shared.js';

const CLOUDS = /* glsl */ `
varying vec3 vD;
${COMMON}
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm3(vec3 p, int o){ float a=.5,s=0.; for(int i=0;i<6;i++){ if(i>=o) break; s+=a*n3(p); p=p*2.07+vec3(3.1,7.7,1.3); a*=.5; } return s; }
const float LO=1.5, HI=2.75;
float dens(vec3 p, int o){
  float h=(p.y-LO)/(HI-LO); if(h<0.||h>1.) return 0.;
  float cover=smoothstep(.44,.66,fbm3(vec3(p.xz*.23+vec2(4.3,1.2),2.),3));
  float shape=smoothstep(0.,.12,h)*smoothstep(1.,.25,h);
  return sat((fbm3(p*1.15,o)*1.12-.80+cover*.52*shape)*3.4)*shape;
}
vec3 atmosphere(vec3 d){
  float y=max(d.y,0.), s=max(dot(d,uSunDir),0.);
  vec3 c=mix(vec3(.42,.67,1.02), vec3(.045,.185,.66), 1.-exp(-y*3.2));
  c=mix(c, vec3(.95,.83,.66), exp(-y*7.)*(.25+.45*pow(s,3.)));
  c+=vec3(1.,.72,.42)*(pow(s,6.)*.16+pow(s,48.)*.42);
  // Just after sunrise: a paler dome, peach along the horizon, gold around the sun.
  vec3 w=mix(vec3(.36,.52,.78), vec3(.12,.24,.52), 1.-exp(-y*2.2));
  w=mix(w, vec3(1.05,.70,.46), exp(-y*5.5)*(.42+.5*pow(s,2.)));
  w+=vec3(1.,.58,.26)*(pow(s,5.)*.34+pow(s,40.)*.7);
  c=mix(c,w,uWarm);
  return c;
}
void main(){
  vec3 d=normalize(vD), c=atmosphere(d);
  if(d.y>.015){
    float t0=LO/d.y, t1=min(HI/d.y,t0+9.), dt=(t1-t0)/44., tr=1.; vec3 sum=vec3(0.);
    float mu=dot(d,uSunDir), ph=.55+.9*pow(sat(mu),8.)+.35*sat(mu);
    float j=h31(d*913.);
    for(int i=0;i<44;i++){
      vec3 p=d*(t0+(float(i)+j)*dt); float n=dens(p,6);
      if(n>.004){
        float od=0.; for(int k=1;k<=4;k++) od+=dens(p+uSunDir*float(k)*.13,4)*.13;
        float h=(p.y-LO)/(HI-LO);
        vec3 L=mix(vec3(1.85,1.56,1.2),vec3(1.7,1.02,.62),uWarm)*ph*(exp(-od*4.5)+.38*exp(-od*1.1)) + mix(vec3(.52,.58,.70),vec3(.70,.78,.92),h);
        float a=1.-exp(-n*dt*8.);
        sum+=tr*a*L*.82; tr*=1.-a; if(tr<.02) break;
      }
    }
    float fade=smoothstep(.015,.13,d.y);
    c=mix(c, c*tr+sum, fade*exp(-t0*.022));
  }
  gl_FragColor=vec4(c,1.);
}`;

export function createSky(renderer) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), material({
    side: THREE.BackSide, depthTest: false, depthWrite: false, fragmentShader: CLOUDS,
    vertexShader: 'varying vec3 vD; void main(){ vD=(modelMatrix*vec4(position,0.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }' }));
  const s = new THREE.Scene(); s.add(box);
  const paint = () => {
    const rt = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const cam = new THREE.CubeCamera(0.1, 10, rt); cam.update(renderer, s); return rt.texture;
  };

  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material({
    depthWrite: false, depthFunc: THREE.LessEqualDepth,
    uniforms: { uInv: { value: new THREE.Matrix4() } },
    vertexShader: `uniform mat4 uInv; varying vec3 vD;
      void main(){ vec4 w=uInv*vec4(position.xy,1.,1.); vD=w.xyz/w.w-cameraPosition; gl_Position=vec4(position.xy,.999999,1.); }`,
    fragmentShader: `varying vec3 vD; uniform samplerCube uSky; ${COMMON}
      void main(){ vec3 d=normalize(vD); vec3 c=textureCube(uSky,d).rgb; float s=dot(d,uSunDir);
        c+=mix(vec3(1.,.86,.62),vec3(1.,.70,.40),uWarm)*(smoothstep(.99982,.9999,s)*42.+pow(max(s,0.),1800.)*3.+pow(max(s,0.),180.)*.35);
        gl_FragColor=vec4(d.y>-.05?mist(c,d,d.y>.02?400.:900.):c,1.); }` }));
  sky.frustumCulled = false; sky.renderOrder = 10;
  sky.onBeforeRender = (r, sc, cam) => sky.material.uniforms.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
  sky.paint = paint; // renders the clouds for the current sun and returns the cube map
  return sky;
}

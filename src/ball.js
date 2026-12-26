// His tennis ball: worn felt in a few thin shells, a rubber seam, and the shadow it casts.
import * as THREE from 'three';
import { U, COMMON, material } from './shared.js';
import { LAYER_SHADOW } from './dog.js';

const R = 0.033, SHELLS = 14;
export function createBall() {
  const group = new THREE.Group(), turn = { value: new THREE.Matrix3() }, m4 = new THREE.Matrix4();
  const g = new THREE.InstancedBufferGeometry(), s = new THREE.SphereGeometry(1, 56, 36); g.index = s.index; g.setAttribute('position', s.attributes.position);
  g.setAttribute('aShell', new THREE.InstancedBufferAttribute(new Float32Array(SHELLS).map((_, i) => i / (SHELLS - 1)), 1)); g.instanceCount = SHELLS;
  const felt = new THREE.Mesh(g, material({ uniforms: { uTurn: turn },
    vertexShader: `attribute float aShell; uniform mat3 uTurn; uniform vec4 uBall; varying vec3 vL, vN, vP; varying float vS; ${COMMON}
      void main(){ vL=position; vS=aShell; vN=uTurn*position; vP=uBall.xyz+vN*(uBall.w*(.955+.105*aShell)); vP.y-=aShell*aShell*.0006; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec3 vL, vN, vP; varying float vS; ${COMMON}
      float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){
        vec3 l=normalize(vL); float f=l.x*l.x-l.y*l.y-.72*l.z; vec3 dg=vec3(2.*l.x,-2.*l.y,-.72); dg-=l*dot(dg,l);
        float seam=smoothstep(.068,.048,abs(f)/max(length(dg),.2));
        float tuft=n3(l*46.+n3(l*17.)*2.), strand=n3(l*95.);
        if(vS>0.){ if(seam>.35||strand*.75+tuft*.4<vS*.62+.22) discard; }
        float worn=smoothstep(.42,.75,n3(l*2.6+4.)), mud=smoothstep(.55,.8,n3(l*4.1+9.))*.75;
        vec3 alb=mix(vec3(.62,.74,.035), vec3(.50,.54,.09), worn*.6); alb=mix(alb, vec3(.13,.095,.05), mud*.6); alb*=.75+.4*tuft;
        alb=mix(alb, vec3(.55,.54,.47)*(1.-.45*mud), seam);
        vec3 N=normalize(vN), V=normalize(cameraPosition-vP); float occ=mix(.45,1.,vS)*mix(1.,.8,seam);
        float ground=mix(.35,1.,smoothstep(-.9,.5,N.y+max(vP.y-.06,0.)*8.)), sh=sunThrough(vP,40.,.07,.002);
        float d=sat(dot(N,uSunDir)*.8+.2), rim=pow(1.-sat(dot(N,V)),2.5)*pow(sat(dot(-V,uSunDir)*.6+.4),2.);
        vec3 c=alb*(uSunCol*d*sh*occ+(ambient(N)+fill(N))*occ*ground)+alb*uSunCol*(rim*1.6+.22*sat(dot(-V,uSunDir)))*sh*vS*(1.-seam);
        gl_FragColor=vec4(mist(c,-V,length(vP-cameraPosition)),1.); }` }));
  const dark = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), material({ vertexShader: 'uniform vec4 uBall; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(uBall.xyz+position*uBall.w,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(0.); }' }));
  dark.layers.set(LAYER_SHADOW); felt.renderOrder = 1;
  for (const m of [felt, dark]) { m.frustumCulled = false; group.add(m); }
  group.visible = false;
  group.show = ({ pos, rot }) => { group.visible = true; U.uBall.value.set(pos.x, pos.y, pos.z, R); turn.value.setFromMatrix4(m4.makeRotationFromQuaternion(rot)); };
  group.hide = () => { group.visible = false; U.uBall.value.set(0, -9, 0, R); };
  return group;
}

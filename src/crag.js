// Draws what stones.js puts in the meadow: boulders, columns, walls, trunks and bales. Every one is the same few grids of points, bent to its shape on the GPU by the same sums stones.js uses for its top, so
// his paws come down on what is seen. They are gathered afresh whenever he has gone a few metres.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL, BUMP_GLSL } from './field.js';
import { endless } from './world.js';
import { origin, height } from './terrain.js';
import { around, SLAB, HEX, TRUNK } from './stones.js';

const FAR = 300, SMALL = 75, CLOSE = 30, AGAIN = 6, MAX = 1500;       // metres: how far off any are drawn, and the stones of a wall, and where the finer grid begins; and how far he goes before they are gathered again
// Rings of points over a slab, from the middle of its top to its foot: how far out, and how far down the side.
const FINE = [[0.02, 0], [0.45, 0], [0.72, 0], [0.84, 0], [0.93, 0], [0.985, 0], [1, 0.02], [1, 0.25], [1, 0.5], [1, 0.75], [1, 1]], ROUGH = [[0.02, 0], [0.74, 0], [0.94, 0], [1, 0.05], [1, 0.5], [1, 1]], COLUMN = [[0.02, 0], [0.93, 0], [1, 0.02], [1, 0.34], [1, 0.67], [1, 1]];
// Along a trunk or a bale: how far along, and how far out from its middle.
const ROLL = [[-1, 0.02], [-1, 0.5], [-1, 0.95], [-0.985, 1], [-0.6, 1], [-0.2, 1], [0.2, 1], [0.6, 1], [0.985, 1], [1, 0.95], [1, 0.5], [1, 0.02]];
function grid(rings, n) {
  const pos = [], idx = []; for (const [a, b] of rings) for (let i = 0; i <= n; i++) pos.push(i / n * Math.PI * 2, a, b); const w = n + 1;
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * w + i, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); for (const k of ['aPlace', 'aShape', 'aLook']) { const t = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, t); } g.instanceCount = 0; return g;
}

const VERT = /* glsl */ `
attribute vec4 aPlace, aShape, aLook;   // where its top is and which way it points; how wide, how long, how tall (or how steep), how square; its seed, tone, moss and the ground under it
varying vec3 vP, vN, vL; varying vec4 vLook; ${COMMON}
float lump(vec3 p){ return vnoise(p.xz+p.y*.7)*.6+vnoise(vec2(p.x+p.y,p.z*1.3-p.y)*1.9+7.)*.4; }
vec3 shape(vec3 q){ float c=cos(q.x), s=sin(q.x);
#ifdef ROLL
  float log_=step(3.5,aLook.y), v=q.y*aShape.y, root=step(5.2,aLook.y), bump=lump(vec3(c,v*.9,s)*mix(2.,5.,root)+aLook.x*40.)-.5, r=aShape.x*q.z*(1.+bump*mix(mix(.03,.16,log_),.42,root)+log_*.05*sin(q.x*5.+v*.6)); v+=root*(lump(vec3(c*q.z*3.,2.,s*q.z*3.))-.5)*.5;
  v+=log_*(step(.9,abs(q.y))*(vnoise(vec2(q.x*1.6+aLook.x*9.,q.z*3.))-.5)*.35)*aShape.x; return vec3(c*r,v*aShape.z+s*r,v);
#else
#ifdef COLUMN
  float r=1./max(abs(c),max(abs(c*.5+s*.8660),abs(c*.5-s*.8660))); return vec3(c*r*aShape.x*q.y,-aShape.z*q.z-.025*step(.97,q.y)*step(q.z,.1),s*r*aShape.x*q.y);
#else
  float n=aShape.w, r=pow(pow(abs(c)+1e-4,n)+pow(abs(s)+1e-4,n),-1./n), t=max(0.,(q.y-.72)/.28), lip=min(.24,min(aShape.z*.3,aShape.x*.3)); lip*=.25+1.5*vnoise(vec2(c,s)*1.7+aLook.x*33.); vec2 p=vec2(c*aShape.x,s*aShape.y)*r*q.y;
  float y=-lip*(1.-sqrt(max(0.,1.-t*t)))*(1.-q.z)-mix(lip,aShape.z,q.z)*step(.001,q.z), rough=lump(vec3(p.x,y*1.3,p.y)*(.9/max(.35,aShape.x))+aLook.x*50.)-.5;
  p*=1.+rough*.20*smoothstep(.6,1.,q.y)+.05*q.z; y+=rough*.05*smoothstep(.35,1.,q.y)*min(1.,aShape.x); return vec3(p.x,y,p.y);
#endif
#endif
}
void main(){ vec3 q=position, p=shape(q), a=shape(q+vec3(.08,0.,0.))-shape(q-vec3(.08,0.,0.)), b, n;
#ifdef ROLL
  n=abs(q.y)>.99?vec3(0.,0.,sign(q.y)):normalize(vec3(cos(q.x),sin(q.x),0.));
#else
  b=q.z>.001?shape(q+vec3(0.,0.,.06))-shape(q-vec3(0.,0.,.06)):shape(q+vec3(0.,.03,0.))-shape(q-vec3(0.,.03,0.)); n=cross(b,a); n=q.y<.1?vec3(0.,1.,0.):normalize(n+vec3(0.,1e-5,0.)); if(q.z<=.001&&n.y<0.) n=-n;
#endif
  float c=cos(aPlace.w), s=sin(aPlace.w); vL=p; vN=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z); vP=aPlace.xyz+vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); vLook=aLook; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const FRAG = /* glsl */ `varying vec3 vP, vN, vL; varying vec4 vLook; uniform vec2 uAway; ${COMMON}${FIELD_GLSL}${BUMP_GLSL}
void main(){ vec3 V=cameraPosition-vP; float d=length(V), near=closeUp(d), tone=vLook.y, rough=.5; vec3 N=normalize(vN), F=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(F,V)<0.) F=-F; if(dot(N,F)<0.) N=-N;
  vec3 L=vL+vec3(vLook.x*90.,vLook.x*40.,vLook.x*70.), c; float up=vP.y-vLook.w, occ=mix(.30,1.,smoothstep(-.05,.42,up));
  if(tone>4.5&&tone<5.2){ gl_FragColor=vec4(haze(vec3(.012,.010,.008),vP),1.); return; }                                                       // the dark inside a wall
#ifdef ROLL
  if(tone<3.5){ float r=length(vL.xy); bool end=abs(vL.z)>.592;     // hay, rolled up
    float a=atan(vL.y,vL.x), coil=end?sin(r*62.+a+vnoise(vec2(a*5.,r*9.)+L.x)*2.5)*.5+.5:vnoise(vec2(vL.z*46.+L.x,a*5.))*.6+vnoise(vec2(vL.z*130.,a*14.))*.4, wisp=vnoise(vec2(a*(end?30.:9.),(end?r*50.:vL.z*90.))+L.xy);
    c=mix(vec3(.205,.135,.040),vec3(.640,.480,.190),sat(coil*.65+wisp*.5)*.85+.05); c*=end?mix(.75,1.,smoothstep(.0,.5,r)):mix(.8,1.,smoothstep(.0,.03,abs(abs(vL.z)-.28))); rough=coil; }
  else if(tone>5.2){ float a=atan(vL.y,vL.x), r=length(vL.xy), root=vnoise(vec2(a*5.+vnoise(vec2(r*3.,a*2.))*2.,r*1.3)+L.x), fine=vnoise(vec2(a*19.,r*7.)+L.z), clod=vnoise(vL.xy*7.)*.6+vnoise(vL.xy*19.)*.4; c=mix(vec3(.040,.026,.014),vec3(.150,.098,.056),clod); c=mix(c,vec3(.235,.175,.115)*(.6+.6*fine),smoothstep(.56,.70,root+(fine-.5)*.2)); occ*=.55+.45*smoothstep(.2,.6,clod); rough=clod*.6+root*.4; }    // torn up by the roots, with the earth still in them
  // Old oak: long plates with dark furrows between them, broken across here and there, and lichen on the weathered side. Measured round from the top, so that no seam shows but where the moss or the ground hides it.
  else { float a=abs(atan(vL.x,vL.y)), z=vL.z, sway=vnoise(vec2(a*1.6,z*.8)+L.z)*1.7, r=length(vL.xy);
    float along=abs(vnoise(vec2(a*6.5+sway,z*.95)+L.x)-.5)*2., across=abs(vnoise(vec2(a*3.2,z*3.1+sway)+L.y+7.)-.5)*2., grain=mix(.5,vnoise(vec2(a*44.,z*7.)+L.x),near), pit=vnoise(vec2(a*15.,z*4.6)+L.z);
    float plate=smoothstep(.02,.34,along)*(.45+.55*smoothstep(.0,.22,across)), ridge=plate*.72+pit*.2+grain*.12, moss=smoothstep(.42,.80,N.y*.55+vnoise(L.xz*2.2)*.5+(ridge-.5)*.3)*vLook.z;
    c=mix(vec3(.030,.023,.017),mix(vec3(.118,.092,.068),vec3(.205,.172,.136),pit*.7+grain*.5-.1),smoothstep(.12,.62,ridge)); c=mix(c,vec3(.235,.245,.190)*(.7+.5*grain),smoothstep(.60,.72,vnoise(vec2(a*2.4,z*1.7)+L.y)+(pit-.5)*.35)*.6*plate);
    float tuft=mix(.5,vnoise(vec2(a*58.,z*72.)+L.y)*.6+vnoise(vec2(a*131.,z*160.)+L.x)*.4,near); moss*=.72+.28*smoothstep(.0,.3,ridge);      // moss is a mat of tiny tufts, and fills the furrows half up
    c=mix(c,mix(vec3(.030,.056,.008),vec3(.165,.228,.036),ridge*.45+tuft*.75-.12),moss); occ*=.62+.38*smoothstep(.0,.45,ridge+moss*.2); rough=mix(ridge,ridge*.55+tuft*.5,moss); }
#else
#ifdef COLUMN
  N=F; c=stone(L,N,200.,near,vLook.z,rough)*vec3(.50,.53,.58); c*=1.-.45*smoothstep(.06,.0,abs(fract(vL.y*1.25+vLook.x*3.)-.5))*(1.-N.y);      // cracked across here and there
#else
  if(tone>2.5&&tone<3.5){ N=normalize(N+F*.3); float w=vnoise(vec2(vL.z*70.,vL.y*26.+vL.x*30.)+L.x)*.6+vnoise(vec2(vL.z*19.,vL.y*90.+vL.x*80.))*.4; c=mix(vec3(.215,.145,.045),vec3(.650,.490,.200),w); c*=1.-.5*smoothstep(.016,.006,abs(abs(vL.z)-.2)); }
  else if(tone>3.5){ float w=vnoise(vec2(atan(vL.y+1.,vL.x)*13.,length(vL.xy)*2.)+L.x); c=mix(vec3(.030,.022,.016),vec3(.170,.125,.085),w); rough=w; }
  else { N=normalize(N+F*.75); c=stone(L,N,200.,near,vLook.z,rough); if(tone>1.5) c=c*vec3(1.22,1.14,1.0)+.01; }
#endif
#endif
  N=bumped(vP,N,rough,.036*(.3*smoothstep(22.,5.,d)+.7*near));
  vec2 g=vP.xz+uAway*max(0.,up); float e=max(abs(g.x-uShadeAt.x),abs(g.y-uShadeAt.y))*uShadeAt.z, sun=1.-texture2D(uShade,(g-uShadeAt.xy)*uShadeAt.z+.5).r*smoothstep(.5,.45,e);
  vec3 H=normalize(normalize(V)+uSunDir);
  sun*=sunThrough(vP,34.,.01,.004); c=c*(uSunCol*sat(dot(N,uSunDir))*sun*mix(.6,1.,occ)+ambient(N)*occ*1.05)+uSunCol*pow(sat(dot(N,H)),22.)*.022*sun;
  gl_FragColor=vec4(haze(c,vP),1.); }`;

export function createCrags() {
  const group = new THREE.Group(), sets = { fine: [FINE, 30, {}], rough: [ROUGH, 12, {}], column: [COLUMN, 6, { COLUMN: 1 }], roll: [ROLL, 18, { ROLL: 1 }] };
  for (const k in sets) { const [rings, n, defines] = sets[k], g = grid(rings, n), m = new THREE.Mesh(g, endless({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, defines })); m.frustumCulled = false; m.renderOrder = 1; m.name = `crag-${k}`; group.add(m); sets[k] = { g, m, n: 0 }; }
  group.name = 'crags'; let was = null;
  const put = (k, s) => { const S = sets[k], n = S.n; if (n >= MAX) return; S.n++; const { aPlace, aShape, aLook } = S.g.attributes, o = n * 4, roll = s.kind >= TRUNK, core = s.bare ? 0.05 : 0;
    aPlace.array.set([s.x - origin.x, roll ? s.mid : s.top - core, s.z - origin.z, s.yaw], o); aShape.array.set([s.a - core, s.b - core * 0.5, roll ? s.tilt : s.top - core - s.foot, s.n], o); aLook.array.set([s.seed, s.bare ? 5 : s.tone, s.moss, s.ground ??= height(s.x, s.z)], o); };
  // Gathers what is round a place, if he has moved far enough from where that was last done.
  group.gather = (x, z, force) => {
    if (!force && was && Math.hypot(x - was.x, z - was.z) < AGAIN && was.ox === origin.x && was.oz === origin.z) return; was = { x, z, ox: origin.x, oz: origin.z }; for (const k in sets) sets[k].n = 0;
    around(x, z, FAR, (s) => { const d = Math.hypot(s.x - x, s.z - z), big = Math.max(s.a, s.b); if (s.small ? d > SMALL : d > FAR || d > 90 + big * 260) return; if (s.bare && d > SMALL * 0.9) { put('rough', { ...s, bare: false, moss: 0.35, tone: 2, top: s.top + 0.05 }); return; } put(s.kind === SLAB ? (d < CLOSE && big > 0.3 && !s.bare ? 'fine' : 'rough') : s.kind === HEX ? 'column' : 'roll', s); });
    for (const k in sets) { const { g, m, n } = sets[k]; g.instanceCount = n; m.visible = n > 0; for (const a of ['aPlace', 'aShape', 'aLook']) { const t = g.attributes[a]; t.clearUpdateRanges(); t.addUpdateRange(0, n * 4); t.needsUpdate = true; } }
  };
  return group;
}

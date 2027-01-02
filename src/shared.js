// Uniforms and GLSL shared by everything in the scene.
import * as THREE from 'three';

const deg = THREE.MathUtils.degToRad;
// ?sun=azimuth,elevation relights the scene, for matching a reference photo.
const [sunAz, sunEl] = (new URLSearchParams(location.search).get('sun') ?? '62,19').split(',').map(Number);
export const SUN = [sunAz, sunEl], SUN_DIR = new THREE.Vector3().setFromSphericalCoords(1, deg(90 - sunEl), deg(sunAz));
export const U = {
  uTime: { value: 0 },
  uSunDir: { value: SUN_DIR },
  uSunCol: { value: new THREE.Color(2.42, 2.12, 1.68) },
  uSkyAmb: { value: new THREE.Color(0.36, 0.45, 0.6) },
  uGndAmb: { value: new THREE.Color(0.2, 0.22, 0.1) },
  uShadowMap: { value: null },
  uShadowMat: { value: new THREE.Matrix4() },
  uShadowDepth: { value: 4 },
  uPixel: { value: 0.0005 },      // world size of one pixel at 1 m
  uSky: { value: null }, uSkyTo: { value: null }, uSkyMix: { value: 0 }, // the sky, and the one it is turning into
  uAway: { value: new THREE.Vector2(-SUN_DIR.x / SUN_DIR.y, -SUN_DIR.z / SUN_DIR.y) }, // how far a shadow falls for each metre of height
  uDog: { value: new THREE.Vector4(0, 0, 0, 1) }, // where he is: x, z, then sine and cosine of his heading
  uDogSize: { value: 1 },         // how large he is beside the first dog
  uDogShade: { value: 1 },        // how much skylight he blocks from the ground under him
  uNight: { value: 0 }, uDim: { value: 1 }, uFlies: { value: 0 }, // what these are is in light.js
  uHaze: { value: new THREE.Color(0.46, 0.62, 0.80) }, uHazeSun: { value: new THREE.Color(1, 0.84, 0.58) }, uDisc: { value: new THREE.Color(1, 0.86, 0.62) },
  uMist: { value: new THREE.Vector2(0, 2) }, // ground mist: density per metre at the ground, and the height it thins over
  uMistCol: { value: new THREE.Color(0.62, 0.62, 0.62) },
  uGrassAt: { value: new THREE.Vector2() },  // where the dense grass is centred
  uTread: { value: null },        // grass pushed aside (rg) and flattened (b)
  uTreadAt: { value: new THREE.Vector3(0, 0, 0) }, // centre and width of that map; width 0 turns it off
  uFill: { value: new THREE.Color(0, 0, 0) }, // a soft reflector beside the lens, for shots into the sun
  uToy: { value: new THREE.Vector4(0, -9, 0, 0.05) }, // his toy: where it is, and roughly how big
  uChin: { value: new THREE.Vector4(0, -9, 0, 0) }, // under his jaw, and how brightly his white chest lights it from below
};

// Whether this GPU can draw into textures of 32-bit or packed floats. Some phones can only read them.
export const drawsFloats = (renderer) => {
  const gl = renderer.getContext(), was = gl.getParameter(gl.FRAMEBUFFER_BINDING), tex = gl.createTexture(), fb = gl.createFramebuffer(); let ok = !!gl.getExtension('EXT_color_buffer_float');
  gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  for (const format of ok ? [gl.RGBA32F, gl.R11F_G11F_B10F] : []) { gl.texImage2D(gl.TEXTURE_2D, 0, format, 4, 4, 0, format === gl.RGBA32F ? gl.RGBA : gl.RGB, gl.FLOAT, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); ok &&= gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; }
  gl.bindFramebuffer(gl.FRAMEBUFFER, was); gl.deleteFramebuffer(fb); gl.deleteTexture(tex); renderer.resetState(); return ok;
};

export const SKY_GLSL = /* glsl */ `uniform samplerCube uSky, uSkyTo; uniform float uSkyMix;
vec4 skyAt(vec3 d){ vec4 c=textureCube(uSky,d); return uSkyMix>0.?mix(c,textureCube(uSkyTo,d),uSkyMix):c; }
`;
export const COMMON = /* glsl */ `
uniform float uTime, uShadowDepth, uPixel;
uniform vec3 uSunDir, uSunCol, uSkyAmb, uGndAmb;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMat;
uniform vec4 uDog, uChin; uniform float uDogSize, uDogShade, uNight, uDim; uniform vec2 uMist; uniform vec3 uMistCol, uFill, uHaze, uHazeSun;
vec2 besideDog(vec2 p){ p -= uDog.xy; return vec2(uDog.w*p.x-uDog.z*p.y, uDog.z*p.x+uDog.w*p.y)/uDogSize; } // ground position in his frame, in lengths of his
float sat(float x){ return clamp(x, 0., 1.); }
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x), mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+17.1; a*=.5; } return s/.9375; }
// Mist lying on the ground, glowing toward the sun.
vec3 mist(vec3 c, vec3 d, float l){
  if (uMist.x <= 0.) return c;
  float k = d.y*l/uMist.y, a = abs(k) < .001 ? 1. : (1.-exp(-min(k,40.)))/k, s = pow(max(dot(d,uSunDir),0.),6.);
  return mix(c, uMistCol+uSunCol*vec3(.30,.24,.17)*s, 1.-exp(-uMist.x*l*a*exp(-max(cameraPosition.y,0.)/uMist.y)));
}
vec3 fill(vec3 n){ return uFill*(.45+.55*sat(dot(n, normalize(cameraPosition-vec3(uDog.x,.3,uDog.y))))); }
vec3 ambient(vec3 n){ return mix(uGndAmb, uSkyAmb, n.y*.5+.5); }
// Sunlight left after passing through the dog's coat. k = absorption per metre.
float sunThrough(vec3 wp, float k, float bias, float r){
  vec3 s = (uShadowMat*vec4(wp,1.)).xyz; s.z = min(s.z, 1.); // past the far end of the sun's box, as the foot of a cliff is when he leaps off it, nothing but he can be in the way
  if (any(lessThan(s.xy, vec2(.004))) || any(greaterThan(s.xy, vec2(.996)))) return 1.;
  float sum = 0.;
  for (int i=0;i<4;i++){
    vec2 o = (vec2(i&1, i>>1)-.5)*r;
    float d = (s.z - texture2D(uShadowMap, s.xy+o).r)*uShadowDepth - bias;
    sum += exp(-max(d, 0.)*k);
  }
  return sum*.25;
}
// Two-tap version for hair and grass, evaluated per vertex.
float sunThin(vec3 wp, float k, float r){
  vec3 s = (uShadowMat*vec4(wp,1.)).xyz; s.z = min(s.z, 1.);
  if (any(lessThan(s.xy, vec2(.004))) || any(greaterThan(s.xy, vec2(.996)))) return 1.;
  vec2 d = vec2(s.z-textureLod(uShadowMap, s.xy+r, 0.).r, s.z-textureLod(uShadowMap, s.xy-r, 0.).r)*uShadowDepth;
  vec2 e = exp(-max(d, 0.)*k);
  return (e.x+e.y)*.5;
}
// The same noise, repeating every n cells.
float lattice(vec2 p, vec2 n){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(mod(i,n)), hash21(mod(i+vec2(1,0),n)), f.x), mix(hash21(mod(i+vec2(0,1),n)), hash21(mod(i+vec2(1,1),n)), f.x), f.y); }
#ifdef ENDLESS
uniform vec2 uGustPhase; // keeps gusts unbroken when the world is re-centred (terrain.js)
#endif
vec3 windAt(vec2 p){ // gusts rolling across the field
#ifdef ENDLESS
  float g = lattice(p*.35 - uTime*vec2(.55,.32), vec2(70.));
  float f = sin(uTime*2.1 + p.x*1.7 + p.y*1.1 + uGustPhase.x)*.5 + sin(uTime*3.7 + p.x*3.1 - p.y*2.3 + uGustPhase.y)*.25;
#else
  float g = vnoise(p*.35 - uTime*vec2(.55,.32));
  float f = sin(uTime*2.1 + p.x*1.7 + p.y*1.1)*.5 + sin(uTime*3.7 + p.x*3.1 - p.y*2.3)*.25;
#endif
  return vec3(.8,0.,.6)*(g*g*1.3 + f*.22*(.35+g));
}
`;

export function material(opts) {
  return new THREE.ShaderMaterial({ ...opts, uniforms: { ...U, ...(opts.uniforms ?? {}) } });
}

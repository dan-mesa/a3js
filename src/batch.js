// Draws huge numbers of tiny ribbons (hairs, grass blades) in batches.
// GPUs pay a fixed cost per instance, so one instance holds 128 ribbons, each of
// which looks up its own data in a texture.
import * as THREE from 'three';

const BATCH = 128;
const WIDTH = 2048;

// Draws `count` ribbons starting at ribbon `first`.
export function ribbonBatch(segs, first, count) {
  const pos = [], idx = [];
  for (let b = 0; b < BATCH; b++) {
    const o = pos.length / 3;
    for (let i = 0; i < segs; i++) pos.push(-0.5, i / segs, b, 0.5, i / segs, b);
    pos.push(0, 1, b);
    for (let i = 0; i < segs - 1; i++) { const a = o + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const a = o + (segs - 1) * 2; idx.push(a, a + 1, a + 2);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const n = Math.floor(count / BATCH), start = new Float32Array(n);
  for (let i = 0; i < n; i++) start[i] = first + i * BATCH;
  g.setAttribute('aStart', new THREE.InstancedBufferAttribute(start, 1));
  g.instanceCount = n;
  return g;
}
const FORMATS = {
  Int16Array: [THREE.RGBAIntegerFormat, THREE.ShortType, 'RGBA16I'],
  Uint8Array: [THREE.RGBAFormat, THREE.UnsignedByteType, 'RGBA8'],
  Int8Array: [THREE.RGBAFormat, THREE.ByteType, 'RGBA8_SNORM'],
  Float32Array: [THREE.RGBAFormat, THREE.FloatType, 'RGBA32F'],
};
export function dataTexture(array) {
  const h = Math.ceil(array.length / 4 / WIDTH), full = new array.constructor(WIDTH * h * 4);
  full.set(array);
  const [format, type, internal] = FORMATS[array.constructor.name];
  const t = new THREE.DataTexture(full, WIDTH, h, format, type);
  t.internalFormat = internal; t.needsUpdate = true;
  return t;
}
export const BATCH_GLSL = /* glsl */ `
attribute float aStart;
ivec2 cell(int i){ return ivec2(i & ${WIDTH - 1}, i >> ${Math.log2(WIDTH)}); }
int ribbonId(){ return int(aStart + position.z + .5); }
`;

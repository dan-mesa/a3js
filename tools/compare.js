// Dev tool: renders him through the solved camera of a reference photo, for matching his shape.
// In the console on /?a=0&t=3&head=0,0,0 :  const c = await import('/tools/compare.js'); await c.show('C', 'side')
// Modes: side (photo | render), blend, wipe.
import { HEAD, HEAD_SCALE, HEAD_PITCH } from '/src/anatomy.js';
const { views: poses } = await fetch('/tools/poses.json').then((r) => r.json());
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rx = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const ry = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const rz = (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];

export async function show(key, mode = 'side', zoom = 1, shift = [0, 0]) {
  const { photo, W, H, f, pose, eye } = poses[key], { camera, renderer, THREE, scene, draw } = window.dogScene;
  const vw = innerWidth, vh = innerHeight;
  // Scale so the head fills the frame, centred a little below and ahead of his eye.
  const k = (vw * 0.27 * zoom) / (f * 0.2 / -pose[5]);
  const cx = eye[0] + shift[0] / k, cy = eye[1] + (30 + shift[1]) / k;
  const paneX = mode === 'side' ? vw * 0.25 : vw * 0.5, renderX = mode === 'side' ? vw * 0.75 : vw * 0.5;
  const R = mul(mul(rz(pose[2]), mul(rx(pose[0]), ry(pose[1]))), rx(-HEAD_PITCH));
  const t = [0, 1, 2].map((i) => HEAD_SCALE * pose[3 + i] - (R[i][0] * HEAD[0] + R[i][1] * HEAD[1] + R[i][2] * HEAD[2]));
  const view = new THREE.Matrix4().set(...R[0], t[0], ...R[1], t[1], ...R[2], t[2], 0, 0, 0, 1);
  const px = renderX + (W / 2 - cx) * k, py = vh / 2 + (H / 2 - cy) * k, F = f * k, n = 0.02, far = 400;
  const proj = new THREE.Matrix4().makePerspective(-px * n / F, (vw - px) * n / F, py * n / F, -(vh - py) * n / F, n, far);
  camera.updateMatrixWorld = function () {
    this.matrixWorldInverse.copy(view); this.matrixWorld.copy(view).invert(); this.position.setFromMatrixPosition(this.matrixWorld);
    this.projectionMatrix.copy(proj); this.projectionMatrixInverse.copy(proj).invert();
  };
  scene.traverse((o) => { const u = o.material?.uniforms?.uPixel; if (u) u.value = 1 / (F * renderer.getPixelRatio()); });
  document.getElementById('cmp')?.remove();
  const i = new Image(); i.src = `/reference-photos/Arlo/${photo}.jpg`; await i.decode();
  const c = document.createElement('canvas'); c.id = 'cmp'; c.width = mode === 'side' ? vw / 2 : vw; c.height = vh;
  c.style.cssText = `position:fixed;left:0;top:0;z-index:9;${mode === 'blend' ? 'opacity:.5' : mode === 'wipe' ? 'clip-path:inset(0 50% 0 0)' : ''}`;
  c.getContext('2d').drawImage(i, paneX - cx * k, vh / 2 - cy * k, W * k, H * k); document.body.append(c);
  draw(3, 0, true); draw(3, 0, true);
  return key;
}

// Shows a reference photo under a pixel grid, for reading off landmark positions.
// (cx, cy) is the centre and w the width of the crop, as fractions of the photo. Grid units are 1280 wide.
export async function grid(name, cx, cy, w) {
  document.getElementById('cmp')?.remove();
  const i = new Image(); i.src = `/reference-photos/Arlo/${encodeURIComponent(name)}.jpg`; await i.decode();
  const c = document.createElement('canvas'); c.id = 'cmp'; c.width = 1440; c.height = 860;
  c.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:860px;z-index:99'; document.body.append(c);
  const g = c.getContext('2d'), s = w * i.naturalWidth, h = (s * 860) / 1440, k = 1440 / 1280;
  g.fillStyle = '#222'; g.fillRect(0, 0, 1440, 860);
  g.drawImage(i, cx * i.naturalWidth - s / 2, cy * i.naturalHeight - h / 2, s, h, 0, 0, 1440, 860);
  g.font = '11px sans-serif';
  for (let x = 0; x < 1280; x += 50) { g.fillStyle = x % 100 ? 'rgba(255,255,0,.18)' : 'rgba(255,255,0,.4)'; g.fillRect(x * k, 0, 1, 860); if (x % 100 === 0) { g.fillStyle = '#ff0'; g.fillText(x, x * k + 2, 10); } }
  for (let y = 0; y < 765; y += 50) { g.fillStyle = y % 100 ? 'rgba(255,255,0,.18)' : 'rgba(255,255,0,.4)'; g.fillRect(0, y * k, 1440, 1); if (y % 100 === 0) { g.fillStyle = '#ff0'; g.fillText(y, 2, y * k - 2); } }
  return { W: i.naturalWidth, H: i.naturalHeight, s: s / 1280, ox: cx * i.naturalWidth - s / 2, oy: cy * i.naturalHeight - h / 2 };
}

// Draws the same pixel grid over the live render.
export function ruler() {
  document.getElementById('cmp')?.remove();
  const c = document.createElement('canvas'); c.id = 'cmp'; c.width = 1440; c.height = 860;
  c.style.cssText = 'position:fixed;left:0;top:0;width:1440px;height:860px;z-index:99'; document.body.append(c);
  const g = c.getContext('2d'), k = 1440 / 1280; g.font = '11px sans-serif';
  for (let x = 0; x < 1280; x += 50) { g.fillStyle = x % 100 ? 'rgba(255,255,0,.25)' : 'rgba(255,255,0,.6)'; g.fillRect(x * k, 0, 1, 860); if (x % 100 === 0) { g.fillStyle = '#f0f'; g.fillText(x, x * k + 2, 10); } }
  for (let y = 0; y < 765; y += 50) { g.fillStyle = y % 100 ? 'rgba(255,255,0,.25)' : 'rgba(255,255,0,.6)'; g.fillRect(0, y * k, 1440, 1); if (y % 100 === 0) { g.fillStyle = '#f0f'; g.fillText(y, 2, y * k - 2); } }
}

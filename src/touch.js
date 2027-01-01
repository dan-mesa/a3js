// Steering him by thumb. A stick waits in the corner and moves under the first finger that comes down, wherever that is, so either hand will do.
// Another finger looks around him. A quick tap anywhere jumps, as does the button.
const { hypot, min, max, abs, sign } = Math;
const RIM = 50, TAP_MS = 260, TAP_PX = 12;           // how far the thumb pushes for full effect; past that the stick comes along with it

export function createTouch({ leap, look }) {
  const stick = document.getElementById('stick'), knob = stick.firstElementChild, fingers = new Map();
  let steer = null, going = false, dash = false;
  const touch = { get looking() { for (const f of fingers.values()) if (f !== steer && f.far > TAP_PX) return true; return false; } };
  const place = () => {
    stick.classList.toggle('held', !!steer); if (!steer) { stick.style.cssText = ''; knob.style.transform = ''; return; }
    stick.style.left = `${steer.x0}px`; stick.style.top = `${steer.y0}px`; const dx = steer.x - steer.x0, dy = steer.y - steer.y0, k = min(1, RIM / max(1, hypot(dx, dy)));
    knob.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
  };
  touch.down = (e) => {
    const f = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, far: 0, at: performance.now() }; fingers.set(e.pointerId, f);
    if (!steer && (innerHeight > innerWidth || f.x < innerWidth * 0.55)) { steer = f; going = false; place(); }       // held sideways, the right hand is for looking and jumping
  };
  touch.move = (e) => {
    const f = fingers.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY;
    if (f !== steer) { f.far = max(f.far, hypot(f.x - f.x0, f.y - f.y0)); if (f.far > TAP_PX) look(dx, dy); return; }
    const x = f.x - f.x0, y = f.y - f.y0, d = hypot(x, y); f.far = max(f.far, d); if (d > RIM * 1.2) { const k = 1 - (RIM * 1.2) / d; f.x0 += x * k; f.y0 += y * k; } place();
  };
  touch.up = (e) => {
    const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); if (f === steer) { steer = null; going = false; place(); }
    if (f.far <= TAP_PX && performance.now() - f.at < TAP_MS) leap();
  };
  touch.cancel = (e) => { const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (f && f === steer) { steer = null; going = false; place(); } };
  touch.clear = () => { fingers.clear(); steer = null; going = false; place(); };
  // What the stick asks for, or null if nobody is steering. Once he is going he keeps going through a hard turn; from a standstill, sideways turns him on the spot.
  // `dash` is the stick pushed right to its rim, for games where he creeps otherwise.
  touch.read = () => {
    if (!steer || steer.far <= TAP_PX) return null;
    // Close to an edge there is less room to push, so a shorter push does as much.
    const dx = steer.x - steer.x0, dy = steer.y0 - steer.y, room = (to) => min(RIM, max(16, to - 6)), x = dx / room(dx < 0 ? steer.x0 : innerWidth - steer.x0), y = dy / room(dy < 0 ? innerHeight - steer.y0 : steer.y0), m = min(1, hypot(x, y)), side = max(0, abs(x) - 0.16) / 0.74;
    if (y > 0.24) going = true; else if (y < -0.3 || m < 0.22) going = false;
    return { forward: going ? min(1, max(0.3, (m - 0.15) / 0.6)) : 0, back: y < -0.6, turn: -sign(x) * min(1, side) ** 1.4, dash: dash = going && m > (dash ? 0.84 : 0.96) };
  };
  return touch;
}

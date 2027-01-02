// Steering him by thumb. A stick waits in the corner and moves under the first finger that comes down, wherever that is, so either hand will do.
// Another finger looks around him. A quick tap anywhere jumps, as does the button.
const { hypot, min, max, abs, sign } = Math;
const RIM = 56, TAP_MS = 260, TAP_PX = 12;           // how far the thumb pushes for full effect
const PAST = 1.55, HELD = 1.25, DRAG = 1.8;          // in rims: pushed on this far ahead he sprints, until it comes back to here; and past this the stick comes along with the thumb
// Turning. A thumb going forward is never quite straight, so a little to the side does nothing, and the rest builds slowly: a third of the way round is a gentle bend, and only right over to the side turns him as hard as he can.
const STRAIGHT = 0.2, BUILD = 2.3;
export const steering = (x) => -sign(x) * min(1, max(0, abs(x) - STRAIGHT) / (0.97 - STRAIGHT)) ** BUILD;

export function createTouch({ leap, look }) {
  const stick = document.getElementById('stick'), knob = stick.firstElementChild, fingers = new Map();
  let steer = null, going = false, dash = false, sprint = false;
  const touch = { get looking() { for (const f of fingers.values()) if (f !== steer && f.far > TAP_PX) return true; return false; } };
  // `fast` is whether the stick has him sprinting, or running where he would creep: its ring turns gold.
  let fast = false; touch.fast = (on) => { if (on !== fast) { fast = on; stick.classList.toggle('fast', on); place(); } };
  const halt = () => { steer = null; going = dash = sprint = false; touch.fast(false); place(); };
  const place = () => {
    stick.classList.toggle('held', !!steer); if (!steer) { stick.style.cssText = ''; knob.style.transform = ''; return; }
    stick.style.left = `${steer.x0}px`; stick.style.top = `${steer.y0}px`; const dx = steer.x - steer.x0, dy = steer.y - steer.y0, k = min(1, RIM * (fast ? PAST : 1.12) / max(1, hypot(dx, dy)));
    knob.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
  };
  touch.down = (e) => {
    const f = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, far: 0, at: performance.now() }; fingers.set(e.pointerId, f);
    if (!steer && (innerHeight > innerWidth || f.x < innerWidth * 0.55)) { steer = f; place(); }       // held sideways, the right hand is for looking and jumping
  };
  touch.move = (e) => {
    const f = fingers.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY;
    if (f !== steer) { f.far = max(f.far, hypot(f.x - f.x0, f.y - f.y0)); if (f.far > TAP_PX) look(dx, dy); return; }
    const x = f.x - f.x0, y = f.y - f.y0, d = hypot(x, y); f.far = max(f.far, d); if (d > RIM * DRAG) { const k = 1 - (RIM * DRAG) / d; f.x0 += x * k; f.y0 += y * k; } place();
  };
  touch.up = (e) => {
    const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); if (f === steer) halt();
    if (f.far <= TAP_PX && performance.now() - f.at < TAP_MS) leap();
  };
  touch.cancel = (e) => { const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (f && f === steer) halt(); };
  touch.clear = () => { fingers.clear(); halt(); };
  // What the stick asks for, or null if nobody is steering. Once he is going he keeps going through a hard turn; from a standstill, sideways turns him on the spot.
  // `dash` is the stick pushed right to its rim, for games where he creeps otherwise, and `sprint` is pushed on past it, ahead. `most` is the hardest he may turn.
  touch.read = (most = 1) => {
    if (!steer || steer.far <= TAP_PX) return null;
    // Close to an edge there is less room to push, so the last of a shorter push does as much. It starts out no more sensitive than anywhere else.
    const dx = steer.x - steer.x0, dy = steer.y0 - steer.y, push = (d, to) => { const near = min(1, abs(d) / max(20, to - 6)), p = abs(d) / RIM; return sign(d) * (to - 6 < RIM ? p + max(0, near - p) * near * near : p); };
    let x = push(dx, dx < 0 ? steer.x0 : innerWidth - steer.x0), y = push(dy, dy < 0 ? innerHeight - steer.y0 : steer.y0); const d = hypot(x, y), m = min(1, d); if (d > 1) { x /= d; y /= d; }        // past the rim only the direction counts
    if (y > 0.24) going = true; else if (y < -0.3 || m < 0.22) going = false;
    dash = going && m > (dash ? 0.84 : 0.96); sprint = going && d > (sprint ? HELD : PAST) && y > (sprint ? 0.55 : 0.75);
    return { forward: going ? min(1, max(0.3, (m - 0.15) / 0.6)) : 0, back: y < -0.6, turn: steering(x) * most, dash, sprint };
  };
  return touch;
}

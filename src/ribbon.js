// The compass along the top of the picture while he is out in the meadow: which way he is looking, and what lies that way. Logs that lead to games are gold, named places are pale, and one he has not found yet is a question.
// Whatever is nearest the middle is named, so that to find out what something is he has only to look at it.
import { nearest } from './hollow.js';
import { GAMES } from './games.js';
import { atlas, PLACES, isFound } from './atlas.js';

const { PI, abs, hypot, atan2, min, max, round } = Math, GOLD = '#ffc94d', CREAM = '#fffdf4', INK = 'rgb(22 26 14 / 0.62)', NAMES = Object.keys(GAMES);
const wrap = (a) => a - PI * 2 * round(a / (PI * 2)), SPAN = 1.05;            // radians to either side of the middle
const NEAR = 150, KNOWN = 260, HOP = 75;                                       // metres: how far off an unfound place is hinted at, a found one is shown, and a rabbit
const POINTS = [['N', PI], ['E', PI / 2], ['S', 0], ['W', -PI / 2]];

export function createRibbon() {
  const box = document.getElementById('ribbon'), canvas = box.querySelector('canvas'), g = canvas.getContext('2d'), name = document.getElementById('ahead'), far = document.getElementById('ahead-far'); let said = '', was = '', shown = null;
  // Each game's picture: a dot would not say which is which.
  const pictures = Object.fromEntries(NAMES.map((n) => { const i = new Image(); i.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="${GOLD}" color="${GOLD}">${GAMES[n].icon}</svg>`)}`; return [n, i]; }));
  function label(text, d) { if (text !== said) { said = text; name.textContent = text; box.classList.toggle('named', !!text); } const t = text ? (d < 1000 ? `${round(d)} m` : `${(d / 1000).toFixed(1)} km`) : ''; if (t !== was) { was = t; far.textContent = t; } }
  // x, z and yaw are where he is and which way the lens looks.
  return (x, z, yaw, rabbits) => {
    const W = canvas.clientWidth, H = canvas.clientHeight, dpr = min(devicePixelRatio, 2); if (!W) return; if (canvas.width !== round(W * dpr) || canvas.height !== round(H * dpr)) { canvas.width = round(W * dpr); canvas.height = round(H * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); const mid = W / 2, y = H / 2, across = (a) => { const o = wrap(a - yaw); return abs(o) > SPAN ? null : mid - o / SPAN * mid; }, fade = (px) => { const e = 1 - abs(px - mid) / mid; return min(1, e * 4); };
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round';
    for (let k = 0; k < 24; k++) { const px = across(k * PI / 12); if (px === null || k % 6 === 0) continue; g.globalAlpha = fade(px) * 0.55; g.strokeStyle = CREAM; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, y - (k % 3 ? 3 : 5)); g.lineTo(px, y + (k % 3 ? 3 : 5)); g.stroke(); }
    g.font = '700 14px system-ui, sans-serif'; for (const [t, a] of POINTS) { const px = across(a); if (px === null) continue; g.globalAlpha = fade(px) * 0.9; g.fillStyle = CREAM; g.fillText(t, px, y + 0.5); }
    for (const r of rabbits ?? []) { const d = hypot(r.x - x, r.z - z); if (r.state === 'down' || d > HOP) continue; const px = across(atan2(r.x - x, r.z - z)); if (px === null) continue; g.globalAlpha = fade(px) * 0.9; g.fillStyle = r.coat === 'black' ? '#1c1512' : r.coat === 'white' ? CREAM : '#c79a68'; g.beginPath(); g.arc(px, H - 4, r.state === 'bolt' ? 2.8 : 2, 0, PI * 2); g.fill(); }
    // Farthest first, so that the nearest lies on top.
    const things = []; for (const n of NAMES) { const h = nearest(x, z, 1, n)[0]; if (h) things.push({ x: h.h.x, z: h.h.z, d: h.d, game: n, text: h.d < 16 ? `${GAMES[n].lead}. Run in` : GAMES[n].lead }); }
    for (const p of PLACES) { const d = hypot(p.x - x, p.z - z), known = isFound(p); if (d < p.r || d > (known ? KNOWN : NEAR)) continue; things.push({ ...p, d, known, text: known ? p.name : 'Somewhere new' }); }
    if (atlas.pin) things.push({ ...atlas.pin, d: hypot(atlas.pin.x - x, atlas.pin.z - z), pin: true, text: atlas.pin.name ?? 'Your flag' });
    let best = null, least = 24; for (const t of things.sort((a, b) => (a.pin ? 1 : 0) - (b.pin ? 1 : 0) || b.d - a.d)) {
      const px = across(atan2(t.x - x, t.z - z)); if (px === null) continue; const off = abs(px - mid) - (t.pin ? 6 : 0) - (shown === t.text ? 6 : 0); if (off < least) { least = off; best = t; }
      const size = max(0.72, min(1.12, 1.16 - t.d / 420)); g.globalAlpha = fade(px) * (t.game || t.pin ? 1 : 0.95); g.save(); g.translate(px, y); g.scale(size, size);
      if (t.pin) { g.strokeStyle = GOLD; g.fillStyle = GOLD; g.lineWidth = 2; g.beginPath(); g.moveTo(-5, 11); g.lineTo(-5, -11); g.stroke(); g.beginPath(); g.moveTo(-5, -11); g.lineTo(9, -6.5); g.lineTo(-5, -1.5); g.fill(); }
      else if (t.game) { g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 13, 0, PI * 2); g.fill(); const p = pictures[t.game]; if (p.complete && p.naturalWidth) g.drawImage(p, -9.5, -9.5, 19, 19); }
      else { g.rotate(PI / 4); g.beginPath(); g.rect(-7, -7, 14, 14); g.fillStyle = t.known ? CREAM : INK; g.fill(); g.strokeStyle = CREAM; g.lineWidth = 1.6; g.stroke(); g.rotate(-PI / 4); if (!t.known) { g.fillStyle = CREAM; g.font = '700 12px system-ui, sans-serif'; g.fillText('?', 0, 0.5); } }
      g.restore();
    }
    g.globalAlpha = 1; shown = best?.text ?? null; label(best?.text ?? '', best?.d ?? 0);
  };
}

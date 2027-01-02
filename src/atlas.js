// Where he has been. The land round the start (vale.js) is marked off in squares, and the map in the journal (journal.js) fills in as he sees them. Its named places are found by coming to them. Each dog has his own map, kept by the browser.
// A place on the map can also be picked out with a flag, which the compass (ribbon.js) then points to.
import { VALE, PLACES } from './vale.js';
import { found, note, taken, his } from './finds.js';
import { DOG } from './anatomy.js';

const { floor, hypot, max, min } = Math;
export const ACROSS = 32, WIDE = VALE.half * 2 / ACROSS, SIGHT = 26;       // squares along each side of the map, how many metres each is, and how far round him he sees it
const maps = {}, at = () => his('dog-in-a-field.map');
// His map: 1 for each square he has seen.
export function seen() { let m = maps[DOG.id]; if (!m) { m = maps[DOG.id] = { squares: new Uint8Array(ACROSS * ACROSS), n: 0 }; try { const s = localStorage.getItem(at()) ?? ''; for (let i = 0; i < m.squares.length; i++) if (parseInt(s[i >> 2] ?? '0', 16) >> (i & 3) & 1) { m.squares[i] = 1; m.n++; } } catch { /* a blank one */ } } return m; }
function keep(m) { let s = ''; for (let i = 0; i < m.squares.length; i += 4) s += (m.squares[i] | m.squares[i + 1] << 1 | m.squares[i + 2] << 2 | m.squares[i + 3] << 3).toString(16); try { localStorage.setItem(at(), s); } catch { /* until the page is closed */ } }

export const isFound = (p) => taken('places', p.id), howMany = () => found('places').spots.length;
export const atlas = {
  pin: null,
  // Call now and then as he goes. Returns the place he has just found, if any.
  step(x, z) {
    const m = seen(), i0 = floor((x - SIGHT - VALE.x + VALE.half) / WIDE), i1 = floor((x + SIGHT - VALE.x + VALE.half) / WIDE), j0 = floor((z - SIGHT - VALE.z + VALE.half) / WIDE), j1 = floor((z + SIGHT - VALE.z + VALE.half) / WIDE); let more = false;
    for (let i = max(0, i0); i <= min(ACROSS - 1, i1); i++) for (let j = max(0, j0); j <= min(ACROSS - 1, j1); j++) { const k = j * ACROSS + i; if (m.squares[k] || hypot(VALE.x - VALE.half + (i + 0.5) * WIDE - x, VALE.z - VALE.half + (j + 0.5) * WIDE - z) > SIGHT) continue; m.squares[k] = 1; m.n++; more = true; }
    if (more) keep(m); if (this.pin && hypot(this.pin.x - x, this.pin.z - z) < 7) this.pin = null;
    const p = PLACES.find((q) => hypot(q.x - x, q.z - z) < q.r && !isFound(q)); if (p) note('places', p.id, p.id); return p ?? null;
  },
};
export { PLACES };

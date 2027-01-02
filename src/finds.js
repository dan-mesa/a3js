// What he has found in the open meadow, kept by the browser for each dog by himself. Some browsers refuse to keep anything; then it is forgotten when the page is closed.
import { DOG } from './anatomy.js';

// Where something of his own is kept: his('dog-in-a-field.bones') is 'dog-in-a-field.bones.wolfie' while Wolfie is on.
export const his = (what) => `${what}.${DOG.id}`;

const held = {}, key = (what) => his(`dog-in-a-field.${what}`);
// How many of something he has found, and how many of each kind: { n, kinds: { brown: 3 } }. Cheap enough to ask every frame.
export function found(what) { const at = key(what); if (!held[at]) { let was = null; try { was = JSON.parse(localStorage.getItem(at)); } catch { /* as good as none */ } held[at] = { n: was?.n ?? 0, kinds: { ...was?.kinds }, spots: was?.spots ?? [] }; } return held[at]; }
// Whether he has already had what was at a place. Only the last few hundred places are remembered.
export const taken = (what, spot) => found(what).spots.includes(spot);
// Adds one, and where it was if that matters. Returns what there is now.
export function note(what, kind, spot) { const f = found(what); f.n++; if (spot !== undefined) f.spots = [...f.spots, spot].slice(-600); f.kinds[kind] = (f.kinds[kind] ?? 0) + 1; try { localStorage.setItem(key(what), JSON.stringify(f)); } catch { /* see above */ } return f; }

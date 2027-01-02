// What he has found in the open meadow, kept by the browser for each dog by himself. Some browsers refuse to keep anything; then it is forgotten when the page is closed.
import { DOG } from './anatomy.js';

const held = {}, key = (what) => `dog-in-a-field.${what}.${DOG.id}`;
// How many of something he has found, and how many of each kind: { n, kinds: { brown: 3 } }. Cheap enough to ask every frame.
export function found(what) { const at = key(what); if (!held[at]) { let was = null; try { was = JSON.parse(localStorage.getItem(at)); } catch { /* as good as none */ } held[at] = { n: was?.n ?? 0, kinds: { ...was?.kinds } }; } return held[at]; }
// Adds one. Returns what there is now.
export function note(what, kind) { const f = found(what); f.n++; f.kinds[kind] = (f.kinds[kind] ?? 0) + 1; try { localStorage.setItem(key(what), JSON.stringify(f)); } catch { /* see above */ } return f; }

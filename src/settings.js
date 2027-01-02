// What the player has chosen on the journal's settings page, kept by the browser. Anything that cares asks `settings`, or is told by `onSetting`. To add one, give it a line here and a control in journal.js.
const AT = 'dog-in-a-field.settings', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// volume: 0 to 1. look: how fast a drag turns the view, 1 as it was tuned. steady: no jolts from the lens, and it does not wander off round him by itself. buzz: the phone trembles when he lands hard.
const FIRST = { volume: 1, look: 1, steady: calm, buzz: true }; let kept = {}; try { kept = JSON.parse(localStorage.getItem(AT)) ?? {}; } catch { /* as it comes */ }
export const settings = { ...FIRST }; for (const k in FIRST) if (typeof kept[k] === typeof FIRST[k]) settings[k] = kept[k];
const told = [];
export function onSetting(fn) { told.push(fn); for (const k in settings) fn(k, settings[k]); }
export function choose(what, value) { if (settings[what] === value) return; settings[what] = value; for (const fn of told) fn(what, value); try { localStorage.setItem(AT, JSON.stringify(settings)); } catch { /* kept until the page is closed */ } }
// A short tremble, on a phone that can.
export const buzz = (ms) => { if (settings.buzz) try { navigator.vibrate?.(ms); } catch { /* not allowed here */ } };

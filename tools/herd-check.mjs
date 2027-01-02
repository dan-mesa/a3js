// Dev tool: plays the herding game by itself, with the real rules and the real dog, and reports how each round went: seconds taken, points,
// and any sheep left out. The player here is a plain one: it goes round behind the nearest sheep, then drives it at the flags. Run: node tools/herd-check.mjs [rounds] [first]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Herd, FOLD, START, COUNT } = await import('../src/herd.js');
const { sin, cos, hypot, atan2, min, max, abs, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), LIMIT = 420;
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again

// Steers for a spot a few metres behind the sheep, going round it if it is in the way.
export function player() {
  let target = null, since = 0;
  return (herd, him) => {
    const out = herd.sheep.filter((s) => !s.home); if (!out.length) return {};
    if (!target || target.home || (since += DT) > 25) { since = 0; target = out.reduce((a, b) => (hypot(a.x - him.x, a.z - him.z) < hypot(b.x - him.x, b.z - him.z) ? a : b)); }
    const s = target, hx = FOLD.x - s.x, hz = FOLD.z - s.z, h = hypot(hx, hz), ux = hx / h, uz = hz / h, rx = him.x - s.x, rz = him.z - s.z, d = hypot(rx, rz), behind = -(rx * ux + rz * uz) / d;
    let gx, gz; if (behind > 0.9) { gx = s.x; gz = s.z; }
    else { const side = Math.sign(rx * uz - rz * ux) || 1, k = behind > 0.2 ? 0.4 : 1; gx = s.x - ux * 5.5 + uz * side * 7 * k; gz = s.z - uz * 5.5 - ux * side * 7 * k; }
    const err = wrap(atan2(gx - him.x, gz - him.z) - him.heading); return { forward: abs(err) < 1 ? 1 : him.v > 1.5 ? 0 : 0.4, turn: max(-1, min(1, err * 2.5)) };
  };
}
const rounds = +(process.argv[2] ?? 12), first = +(process.argv[3] ?? 1) - 1, all = [];
for (let n = first; n < first + rounds; n++) {
  seed = n * 7919 + 1; const herd = new Herd(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => herd.block(x, z, r, true) }), play = player(), home = []; him.place(START.x, START.z, START.heading); herd.begin(rand);
  const strayed = herd.sheep.map((s) => Math.round(s.far)); let wet = 0, i = 0;
  for (; i < LIMIT / DT && !herd.tally.done; i++) { herd.running = true; him.step({ ...play(herd, him), most: herd.pace(him) }); herd.step(him); for (const e of herd.events) if (e.type === 'home') home.push(`${Math.round(herd.tally.time)}s${e.times > 1 ? `x${e.times}` : ''}`); herd.events.length = 0; for (const s of herd.sheep) if (deep(s.x, s.z) > 0.3) wet += DT; }
  const T = herd.tally; all.push(T.time); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${Math.round(T.time)}s`.padStart(4) : `${COUNT - T.home} left`}  ${String(T.score).padStart(5)} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  tall grass ${wet.toFixed(0)}s  from ${strayed.join(' ')}  home ${home.join(' ')}`);
}
all.sort((a, b) => a - b); console.log(`middle round ${Math.round(all[all.length >> 1])}s`);

// Dev tool: chases rabbits by itself, with the real rabbits and the real dog, and reports how many of the chases ended with one caught. The player steers straight at the nearest rabbit, `slow` seconds late.
//   node tools/rabbit-check.mjs [chases] [slow] [rush | stalk | run]   rush sprints from far off; stalk walks up until they bolt, then sprints; run never sprints, and should catch none
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT, PACE } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Warren, warrens } = await import('../src/warren.js'), { OPEN } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;
const chases = +(process.argv[2] ?? 30), slow = +(process.argv[3] ?? 0.25), way = process.argv[4] ?? 'rush', all = warrens(OPEN.x, OPEN.z, 700), near = warrens(OPEN.x, OPEN.z, 130);
console.log(`${all.length} warrens within 700 m of the start, ${near.length} within 130 m: ${near.map((w) => `${Math.round(hypot(w.x - OPEN.x, w.z - OPEN.z))} m`).join(', ')}`);
let caught = 0, closest = [], seconds = []; const coats = {};
for (let n = 0; n < chases; n++) {
  seed = n * 7919 + 1; rand(); const at = all[Math.floor(rand() * all.length)], him = new Runner({ ground: height, slope, deep }), w = new Warren(), a = rand() * PI * 2; him.place(at.x + sin(a) * 42, at.z + cos(a) * 42, a + PI); him.held = 4; const late = []; let on = null, t = 0, best = 99, got = false, began = 0;
  for (; t < 40; t += DT) {
    const up = w.rabbits.filter((r) => r.state !== 'down' && !r.free).map((r) => ({ r, d: hypot(r.x - him.x, r.z - him.z) })).sort((p, q) => p.d - q.d), bolting = up.some((u) => u.r.state === 'bolt'); if (!on || on.state === 'down') { if (on && began) break; on = up[0]?.r ?? null; } if (on?.state !== 'bolt' && up[0]?.r.state === 'bolt') on = up[0].r; if (on?.state === 'bolt' && !began) began = t;
    if (began) best = Math.min(best, hypot((on?.x ?? 99) - him.x, (on?.z ?? 99) - him.z)); const to = on ?? at, ahead = on ? clamp(hypot(on.x - him.x, on.z - him.z) / 14, 0, 0.5) * on.v : 0, err = wrap(atan2(to.x + (on ? sin(on.heading) * ahead : 0) - him.x, to.z + (on ? cos(on.heading) * ahead : 0) - him.z) - him.heading);
    late.push(abs(err) < 0.04 ? 0 : clamp(err * 3, -1, 1)); const d = on ? hypot(on.x - him.x, on.z - him.z) : 99, stalk = way === 'stalk' && !bolting && d < 20;
    him.step({ forward: 1, turn: late.length > slow / DT ? late.shift() : 0, sprint: way !== 'run' && !stalk, most: stalk ? PACE.walk : Infinity }); w.step(him); const hit = w.events.find((e) => e.type === 'caught'); w.events.length = 0; if (hit) { got = true; coats[hit.coat] = (coats[hit.coat] ?? 0) + 1; break; }
  }
  if (got) { caught++; seconds.push(t - began); } else closest.push(best);
}
const mid = (l) => l.sort((a, b) => a - b)[l.length >> 1]?.toFixed(1) ?? '-'; console.log(`${way}: caught ${caught} of ${chases} (${Object.entries(coats).map(([k, v]) => `${v} ${k}`).join(', ')}), usually ${mid(seconds)} s into the chase; otherwise came within ${mid(closest)} m`);

// Dev tool: roams the meadow by itself looking for buried things, with the real rules and the real dog, and reports how long each took to find. The player wanders, and once it can see wisps of scent makes for where they come from, 0.25 seconds late.
//   node tools/bone-check.mjs [minutes] [walks]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Bury, buried } = await import('../src/bury.js'), { OPEN } = await import('../src/hollow.js'), { WIND } = await import('../src/search.js'), { found } = await import('../src/finds.js');
const { sin, cos, hypot, atan2, abs, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x)); let seed = 5; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;
const minutes = +(process.argv[2] ?? 4), walks = +(process.argv[3] ?? 4), follow = []; let n = 0, lost = 0, strain = 0; console.log(`${buried(OPEN.x, OPEN.z, 200).length} within 200 m of the start, the nearest ${Math.round(Math.min(...buried(OPEN.x, OPEN.z, 200).map((b) => hypot(b.x - OPEN.x, b.z - OPEN.z))))} m off`);
for (let w = 0; w < walks; w++) {
  const him = new Runner({ ground: height, slope, deep }), b = new Bury(), late = []; let way = rand() * PI * 2, since = null, turnIn = 6; him.place(OPEN.x + sin(way) * 90, OPEN.z + cos(way) * 90, way);
  for (let t = 0; t < minutes * 60; t += DT) {
    if ((turnIn -= DT) < 0) { turnIn = 5 + rand() * 8; way += (rand() - 0.5) * 1.6; } if (b.on && since === null) since = t; if (!b.on && !b.busy && since !== null) { since = null; lost++; }
    let want = way; if (b.on) { const d = Math.max(0, b.drift(him.x, him.z).down - 3); want = atan2(b.on.x + WIND.x * d - him.x, b.on.z + WIND.z * d - him.z); } const err = wrap(want - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(err * 2.5, -1, 1)); const turn = late.length > 15 ? late.shift() : 0, ask = b.busy ? {} : { forward: 1, turn: turn || b.steer(him) };
    him.step({ ...ask, most: b.pace(him, false) }); b.step(him); if (him.dig) strain = Math.max(strain, him.strain); for (const e of b.events) if (e.type === 'dug') { n++; follow.push(t - since); since = null; } b.events.length = 0;
  }
}
follow.sort((a, b) => a - b); console.log(`${n} dug up in ${minutes * walks} minutes, usually ${follow[n >> 1]?.toFixed(1)} s from the first whiff (longest ${follow.at(-1)?.toFixed(1)}); lost the scent ${lost} times; strain while digging ${strain.toFixed(3)}; ${JSON.stringify(found('bones').kinds)}`);

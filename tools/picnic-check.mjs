// Dev tool: steals the picnic by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, how often he was seen and pecked.
// The player here knows only what a person can see: where the geese are and the light that shows what they see. It looks ahead a second or two each way, keeps out of the light, and waits in
// tall grass if there is no way on. It looks `slow` seconds late. `rush` runs straight in and out instead. Run: node tools/picnic-check.mjs [rounds] [slow] [rush|creep] [first round]
globalThis.location = { search: '' };
await import('./who.mjs');
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again. Before the imports: picnic.js takes its own copy of random
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep, LAWN, VIEW } = await import('../src/terrain.js'), { Picnic, WAY, COUNT, RAYS, CREEP } = await import('../src/picnic.js'), { spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, max, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export function player(picnic, slow, rush) {
  let want = 0, think = 0, still = false, froze = false; const late = [];
  // How dangerous a place will be, `t` seconds from now, as far as he can tell.
  const risk = (x, z, t) => {
    if (deep(x, z) > 0.6) return 0; let sum = 0.05;
    for (const g of picnic.geese) { if (g.nap) continue; const gx = g.x + sin(g.heading) * g.v * t, gz = g.z + cos(g.heading) * g.v * t, d = hypot(x - gx, z - gz), u = (wrap(atan2(x - gx, z - gz) - g.heading - g.look) / VIEW + 1) * RAYS / 2; if (d < 2.6) sum += 2.5; if (d < 12 && g.down < 0.5) { if (u > 0 && u < RAYS) { if (d < g.far[Math.floor(u)] + 0.5) sum += 3 - d / 6; } else if (u > -7 && u < RAYS + 7) sum += 0.5; } }
    return sum;
  };
  return (him) => {
    const to = !rush && picnic.wary > 0.4 && picnic.cover < 0.5 && picnic.shelter || picnic.lead(him);
    if ((think -= DT) < 0) {
      think = 0.2; want = atan2(to.x - him.x, to.z - him.z); still = !rush && picnic.hunted && picnic.cover > 0.8; const stare = !rush && !picnic.hunted && picnic.cover < 0.5 && picnic.geese.filter((g) => !g.nap && g.aware > 0.15); if (stare && picnic.wary > 0.33) froze = true; else if (!stare || !stare.length) froze = false; if (stare && froze && stare.every((g) => hypot(g.x - him.x, g.z - him.z) > 2.6)) still = true;
      if (!rush && picnic.reached && !picnic.hunted) {
        let best = Infinity; const home = hypot(to.x - him.x, to.z - him.z);
        for (let k = -6; k <= 6; k++) { const a = want0(him, to) + k * 0.42; let cost = 0; for (const s of [1.2, 2.4, 3.6, 5]) { const x = him.x + sin(a) * s, z = him.z + cos(a) * s; cost += risk(x, z, s / CREEP) * (1.4 - s * 0.15); } const s = Math.min(home, 3); cost += (hypot(him.x + sin(a) * s - to.x, him.z + cos(a) * s - to.z) - home) * 0.55 + abs(wrap(a - him.heading)) * 0.12; if (cost < best) { best = cost; want = a; } }
        if (picnic.cover > 0.6 && picnic.out < LAWN.r + 3 && (best > 1.9 || picnic.wary > 0.3)) still = true;
      }
    }
    const err = wrap(want - him.heading); late.push(still ? [0, 0] : [1, abs(err) < 0.05 ? 0 : clamp(err * 2.5, -1, 1)]); const [forward, turn] = late.length > slow / DT ? late.shift() : [1, 0]; return { forward, turn, dash: !!rush };
  };
  function want0(him, to) { return atan2(to.x - him.x, to.z - him.z); }
}
const rounds = +(process.argv[2] ?? 8), slow = +(process.argv[3] ?? 0.25), rush = process.argv[4] === 'rush', from0 = +(process.argv[5] ?? 0), all = [];
for (let n = from0; n < from0 + rounds; n++) {
  seed = n * 7919 + 1; rand(); const picnic = new Picnic(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => picnic.block(x, z, r, true) }), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); picnic.begin(); picnic.running = true; him.held = 1.4; const play = player(picnic, slow, rush); let strain = 0;
  for (let i = 0; i < 600 / DT && !picnic.done; i++) {
    const ask = play(him); picnic.dash = ask.dash; him.events.length = 0; him.step({ ...ask, most: picnic.pace(him) }); picnic.step(him); strain = max(strain, him.strain ?? 0); const T = picnic.tally; for (const e of picnic.events) if (['clear', 'spotted', 'pecked', 'take'].includes(e.type)) log.push(`${T.time.toFixed(0)}s ${e.type}`); picnic.events.length = 0;
    if (process.env.TRACE && i % 30 === 0) console.log((i * DT).toFixed(0), picnic.word, 'out', picnic.out.toFixed(1), 'v', him.v.toFixed(1), 'cover', picnic.cover.toFixed(2), picnic.geese.map((g) => `${g.mood}${g.aware.toFixed(1)}@${hypot(g.x - him.x, g.z - him.z).toFixed(0)}`).join(' '));
  }
  const T = picnic.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `only ${T.eaten} of ${COUNT}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  seen ${T.seen}  pecked ${T.pecks}  strain ${strain.toFixed(3)}  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);

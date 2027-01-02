// Sends a simple player over everything there is to climb, leap and wade round the start, and says how each way went. Run it after changing anything in src/vale.js, src/stones.js, or how he jumps, climbs or swims in src/runner.js.
//   node tools/climb-check.mjs           every way
//   node tools/climb-check.mjs tor leap  only those with one of these words in their name
globalThis.location = { search: '' }; await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { slope, deep } = await import('../src/terrain.js'), S = await import('../src/stones.js'), { water, TOR } = await import('../src/vale.js');
const { hypot, atan2, sin, cos, abs, min, max, PI } = Math, wrap = (a) => a - 2 * PI * Math.round(a / 2 / PI), only = process.argv.slice(2), ways = []; let bad = 0;
const all = []; S.around(0, -60, 400, (s) => { if (!s.soft) all.push(s); });
const at = (x, z, kind) => all.filter((s) => kind === undefined || s.kind === kind).reduce((a, b) => (hypot(b.x - x, b.z - z) < hypot(a.x - x, a.z - z) ? b : a)), spot = (x, z, r = 1.5) => ({ x, z, r });

// From `start`, over each of `to` in turn: a thing to stand on, or a spot on the ground. It jumps when something is in its way, or when there is a drop ahead and `gaps` is set. `short` is a way that should not come off.
function way(name, start, to, { sprint = false, hold = false, secs = 40, gaps = false, short = false } = {}) {
  if (only.length && !only.some((w) => name.includes(w))) return; const him = new Runner({ ground: S.floorAt, slope, block: (x, z, r, y) => S.stop(x, z, r, y), deep, stand: S.under, water }); him.place(start[0], start[1], atan2(to[0].x - start[0], to[0].z - start[1]));
  let i = 0, t = 0, leaps = 0, swam = 0, still = 0; for (; t < secs && i < to.length; t += DT) {
    const s = to[i], solid = s.kind !== undefined, dx = s.x - him.x, dz = s.z - him.z, d = hypot(dx, dz), turn = wrap(atan2(dx, dz) - him.heading); if (solid ? him.on === s && (to[i + 1] || d < min(s.a, s.b) * 0.8) : d < s.r) { i++; still = 0; continue; }
    const ahead = (m) => [him.x + sin(him.heading) * m, him.z + cos(him.heading) * m], v = max(abs(him.v), 2.5), drop = him.Y - S.floorAt(...ahead(0.55), him.Y + 0.2) > 0.3, up = solid ? (S.topOf(s, s.x, s.z) ?? s.top) - him.Y : 0; still = abs(him.v) < 0.5 && !him.air ? still + DT : 0;
    const jump = !him.air && abs(turn) < 0.25 && (still > 0.6 || (solid ? (up > 0.2 && d - min(s.a, s.b) < max(0.6, v * 0.26)) || drop : !!S.stop(...ahead(0.42 + v * 0.14), 0.1, him.Y) || (gaps && drop)));
    him.step({ forward: abs(turn) > 0.5 && d < 3 ? 0 : 1, turn: max(-1, min(1, turn * 3)), sprint, jump, hold: hold && (jump || !!him.air), most: d < 2.5 && !sprint && s.kind !== S.BALE ? 1.6 + max(0, d - 0.6) * 2 : Infinity });
    for (const e of him.events) if (e.type === 'leap') leaps++; him.events.length = 0; if (him.swim > 0.5) swam += DT; if (!Number.isFinite(him.Y + him.x + him.z)) { console.log(`${name}: he is nowhere`); bad++; return; }
  }
  const there = i === to.length, ok = there !== short; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name.padEnd(24)} ${there ? `${t.toFixed(1)} s` : short ? 'falls short, as it should' : `got no farther than ${i} of ${to.length}, at ${him.x.toFixed(1)}, ${him.z.toFixed(1)}`}, ${leaps} leaps${swam ? `, swam for ${swam.toFixed(1)} s` : ''}`);
}

const pillars = all.filter((s) => s.kind === S.HEX && s.a > 0.6).sort((a, b) => b.z - a.z), across = (k) => [-58 + 0.39 * k, -141 + 0.921 * k];
way('mere, to the island', [35.5, -122], [...pillars.filter((s) => s.z > -149), spot(43, -154, 2)]); way('mere, to the far shore', [44, -157], [...pillars.filter((s) => s.z < -159), spot(46, -181, 2)]);
for (const [how, o] of [['a tap at a run', { short: true }], ['run and hold', { hold: true }], ['a tap at a sprint', { sprint: true }]]) way(`leap, ${how}`, across(22), [spot(...across(6.2), 1.6), at(...across(-4.75)), spot(...across(-8), 2)], { ...o, secs: 12, gaps: true });
way('gorge, over the tree', [-18.4, -138.7], [spot(-23.3, -157.1, 1)]); way('gorge, along the bottom', [-40, -138], [spot(-30, -151), spot(-90, -127, 3), spot(-130, -100, 3), spot(-150, -70, 3)], { secs: 70 });
way('tor, by the path', [-64, -166], [[-52, -178], [-40, -196], [-48, -212], [-66, -205], [-88, -198], [-106, -208], [-108, -226], [-94, -236], [-80, -233]].map(([x, z]) => spot(x, z, 2.5)), { secs: 60 }); way('tor, straight up', [-70, -168], [spot(-77, -216, 3)]);
{ const q = (x, z) => at(TOR.x + 1 + x, TOR.z - 4 + z); way('tor, its stones', [TOR.x + 9, TOR.z + 4], [q(5.5, 5.2), q(3.6, 4), q(0, 0), q(2.4, 0.9), q(-0.9, -0.4), q(0.75, -1.35), q(-1.3, -0.9)]); }
{ const ring = Array.from({ length: 9 }, (_, i) => { const a = 1.1 + i * 2 * PI / 9 * 0.985; return at(-150 + sin(a) * 3.75, 12 + cos(a) * 3.75); }); way('nine stones', [-150 + sin(1.1) * 7, 12 + cos(1.1) * 7], ring); }
for (const sprint of [false, true]) way(`walls, ${sprint ? 'sprinting' : 'running'}`, [103, 36.5], [spot(112, 42), spot(118, 46.8), spot(124, 51.5), spot(131, 57)], { sprint });
way('bales, off the hay', [129, 58], [at(131.5, 58.9), at(132.55, 59.3), at(133.5, 60, S.BALE)]);
{ const g = at(-96, 97, S.TRUNK); way('giant, along it', [g.x + g.s * 12, g.z + g.c * 12], [spot(g.x + g.s * 7, g.z + g.c * 7, 1.2), spot(g.x - g.s * 6.5, g.z - g.c * 6.5, 1)]); }
console.log(bad ? `\n${bad} went wrong` : '\nHe can get everywhere'); process.exit(bad ? 1 : 0);

// Lets each dog loose over the land round the start, with someone hopeless at the keys, and looks for anything that happens to him all at once. In one step of 1/60 s no joint of his may be thrown
// further out of its way than THROWN metres, he may not be lifted more than LIFTED, and nothing may become NaN. The eye forgives a good deal, but not a leg in the wrong place for a single frame.
//   node tools/smooth-check.mjs [seconds] [seed]      DOG=wolfie for him
globalThis.location = { search: '' }; await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { slope, deep } = await import('../src/terrain.js'), S = await import('../src/stones.js'), { water, PLACES } = await import('../src/vale.js'), { BONES } = await import('../src/skeleton.js');
const [secs = 900, seed = 1] = process.argv.slice(2).map(Number), THROWN = 0.62, LIFTED = 0.45, { hypot, sin, cos, abs, floor } = Math; let s = seed * 7919 + 1; const luck = () => (s = (s * 16807) % 2147483647) / 2147483647; Math.random = luck;
const him = new Runner({ ground: S.floorAt, slope, block: (x, z, r, y) => S.stop(x, z, r, y), deep, stand: S.under, water }), N = BONES.length, all = [], worst = []; let bad = 0;
const joints = () => { const a = sin(him.heading), b = cos(him.heading), r = new Float64Array(N * 3); for (let i = 0; i < N; i++) { const o = i * 10, x = him.now[o] - him.x, z = him.now[o + 2] - him.z; r[i * 3] = x * b - z * a; r[i * 3 + 1] = him.now[o + 1] - him.Y; r[i * 3 + 2] = x * a + z * b; } return r; };
const spells = Math.max(PLACES.length, floor(secs / 10)); for (let k = 0; k < spells; k++) {
  const p = PLACES[k % PLACES.length], a = luck() * 6.28, far = p.r * luck() * 1.2; him.place(p.x + cos(a) * far, p.z + sin(a) * far, luck() * 6.28); let was = null, before = null, till = 0, ask = {}, hop = 99;
  for (let t = 0; t < secs / spells; t += DT) {
    if (t >= till) { till = t + 0.4 + luck() * 1.6; const q = luck(); ask = { forward: q < 0.8 ? 1 : 0, back: q > 0.93, turn: luck() < 0.5 ? 0 : luck() < 0.5 ? -1 : 1, sprint: luck() < 0.5, hold: luck() < 0.5 }; hop = luck() < 0.6 ? till - luck() : 99; }
    const Y = him.Y, jump = t >= hop; if (jump) hop = 99; him.step({ ...ask, jump }); him.events.length = 0; const now = joints(), up = him.Y - Y, state = `${p.name}, ${t.toFixed(2)} s in: ${abs(him.v).toFixed(1)} m/s${him.air ? him.air.fell ? ', falling' : ', leaping' : ''}${him.swim ? ', swimming' : ''}${him.on ? ', on a stone' : ''}`;
    if (!him.now.every(Number.isFinite)) { console.log(`FAIL  ${state}: not a number`); bad++; break; } if (up > LIFTED) { console.log(`FAIL  ${state}: lifted ${up.toFixed(2)} m at once`); bad++; }
    if (before) { let m = 0, n = 0; for (let i = 0; i < N; i++) { const d = hypot(...[0, 1, 2].map((j) => now[i * 3 + j] - 2 * was[i * 3 + j] + before[i * 3 + j])); if (d > m) { m = d; n = i; } } all.push(m); if (m > 0.35) worst.push([m, `${m.toFixed(2)} m  ${BONES[n].name.padEnd(8)} ${state}`]); if (m > THROWN) bad++; } before = was; was = now;
  }
}
all.sort((a, b) => b - a); worst.sort((a, b) => b[0] - a[0]); for (const [m, t] of worst.slice(0, 8)) console.log(`${m > THROWN ? 'FAIL' : '    '}  ${t}`);
console.log(`${all.length} steps: half of them under ${(all[all.length >> 1] * 100).toFixed(1)} cm, all but one in a hundred under ${(all[floor(all.length / 100)] * 100).toFixed(0)} cm, the worst ${(all[0] * 100).toFixed(0)} cm. ${bad ? `${bad} went wrong` : 'He moves as one piece.'}`); process.exit(bad ? 1 : 0);

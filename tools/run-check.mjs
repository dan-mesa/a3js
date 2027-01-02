// Dev tool: drives the live dog through every gait and reports how far planted paws slide (mm), how far his legs are
// overstretched (mm), and the largest jump any bone makes in a frame beyond his own travel (mm). Run: node tools/run-check.mjs
globalThis.location = { search: '' };
await import('./who.mjs');
const THREE = await import('three'), { Runner, DT } = await import('../src/runner.js'), { height, slope } = await import('../src/terrain.js');
const { BONE, BONES, LEG_NAMES, LEGS } = await import('../src/skeleton.js');
const toe = LEG_NAMES.map((n) => { const j = LEGS[n].j, f = LEGS[n].front ? 4 : 3; return new THREE.Vector3(j[f][0], 0, j[f][2] + 0.048); });
const flat = { ground: () => 0, slope: () => ({ x: 0, z: 0 }) }, hills = { ground: height, slope }, tall = { ...hills, deep: () => 1 };
function check(label, land, seconds, input, before = 0) {
  const d = new Runner(land), p = new THREE.Vector3(), home = [], out = { slide: 0, stretch: 0, jerk: 0, lowest: 9 }; let last = null, lastV = null, x0 = d.x, z0 = d.z;
  for (let i = 0; i < seconds / DT; i++) {
    const t = i * DT; d.step(input(t, i)); if (t < before) continue;
    if (d.pose.strain * 1000 > out.stretch) { out.stretch = d.pose.strain * 1000; out.stretchAt = `${t.toFixed(2)}s v${d.v.toFixed(1)}`; }
    d.legs.forEach((L, li) => { d.pose.point(BONE[`${LEG_NAMES[li]}.paw`], toe[li], p); if (!L.down) { home[li] = null; return; } home[li] ??= p.clone(); const s = Math.hypot(p.x - home[li].x, p.z - home[li].z) * 1000; if (s > out.slide) { out.slide = s; out.slideAt = `${LEG_NAMES[li]} ${t.toFixed(2)}s`; } });
    const at = d.pose.pos.map((q) => q.clone()); if (last) { const V = at.map((q, b) => q.clone().sub(last[b])); if (lastV) V.forEach((q, b) => { const j = q.distanceTo(lastV[b]) * 1000; if (j > out.jerk) { out.jerk = j; out.jerkAt = `${BONES[b].name} ${t.toFixed(2)}s`; } }); lastV = V; } last = at;
  }
  for (const k of ['slide', 'stretch', 'jerk']) out[k] = +out[k].toFixed(1); delete out.lowest;
  console.log(label.padEnd(16), JSON.stringify(out), `went ${Math.hypot(d.x - x0, d.z - z0).toFixed(1)} m, ends at ${d.v.toFixed(2)} m/s`);
}
for (const [name, land] of [['flat', flat], ['hills', hills], ['hills, tall grass', tall]]) {
  console.log(name);
  check('stand', land, 3, () => ({})); check('walk', land, 1.25, () => ({ forward: 1 })); check('walk trot run', land, 9, () => ({ forward: 1 })); check('trot only', land, 3, () => ({ forward: 1 }));
  check('run steady', land, 12, () => ({ forward: 1 }), 7); check('run turning', land, 12, () => ({ forward: 1, turn: 1 }), 7); check('sprint off', land, 5, () => ({ forward: 1, sprint: true })); check('sprint steady', land, 9, () => ({ forward: 1, sprint: true }), 5); check('sprint turning', land, 9, () => ({ forward: 1, turn: 1, sprint: true }), 5);
  check('sprint to run', land, 9, (t) => ({ forward: 1, sprint: t < 5 }), 5); check('sprint jump', land, 8, (t, i) => ({ forward: 1, sprint: true, jump: i === 330 }), 5); check('sprint in log', land, 7, (t) => ({ forward: 1, sprint: t < 5, most: t < 5 ? Infinity : 3.2 }), 5);
  check('stop', land, 11, (t) => ({ forward: t < 7 ? 1 : 0 }), 7);
  check('brake', land, 10, (t) => ({ forward: t < 7 ? 1 : 0, back: t > 7 }), 7); check('pivot', land, 4, () => ({ turn: 1 })); check('back up', land, 4, () => ({ back: true }));
  check('jump standing', land, 3, (t, i) => ({ jump: i === 30 })); check('jump trotting', land, 4.5, (t, i) => ({ forward: t < 3 ? 1 : 0.99, jump: i === 150 }), 2.4); check('jump running', land, 10, (t, i) => ({ forward: 1, jump: i === 460 }), 7.2);
  check('sit and rise', land, 14, (t) => ({ forward: t > 12.5 ? 1 : 0 }));
}

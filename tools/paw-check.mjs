// Dev tool: measures how far planted paws drift, in millimetres, and which joints stretch. Run: node tools/paw-check.mjs
import './who.mjs';
import * as THREE from 'three';
import { Actor, FPS } from '../src/actor.js';
import { Pose, restPivot } from '../src/rig.js';
import { BONE, LEG_NAMES, LEGS } from '../src/skeleton.js';

const toe = LEG_NAMES.map((n) => { const j = LEGS[n].j, f = LEGS[n].front ? 4 : 3; return new THREE.Vector3(j[f].x ?? j[f][0], 0, j[f][2] + 0.048); });
export function check(perf, label) {
  const pose = new Pose(), p = new THREE.Vector3(), out = {};
  LEG_NAMES.forEach((n, li) => {
    let worst = 0, when = 0, sum = 0, count = 0;
    const steps = perf.steps[li];
    for (let i = 0; i < steps.length; i++) {
      const a = Math.max(0, steps[i].t1), b = Math.min(perf.seconds, steps[i + 1]?.t0 ?? perf.seconds); let home = null;
      const pts = []; for (let t = a + 0.004; t < b; t += 1 / FPS) { perf.show(t, pose); pts.push([t, pose.point(BONE[`${n}.paw`], toe[li], p).clone()]); }
      if (!pts.length) continue; home = pts[Math.floor(pts.length / 2)][1];
      for (const [t, q] of pts) { const d = Math.hypot(q.x - home.x, q.z - home.z) * 1000; sum += d; count++; if (d > worst) { worst = d; when = t; } }
    }
    out[n] = `${worst.toFixed(1)}mm @${when.toFixed(2)}s (avg ${(sum / count).toFixed(2)})`;
  });
  console.log(label.padEnd(10), out);
}
if (process.argv[1].endsWith('paw-check.mjs')) {
  const run = (label, posture, f) => { const a = new Actor({ posture }); f(a); check(a.record(a.t + 0.5), label); };
  run('walk', 'stand', (a) => a.walkTo([[0, 4]]));
  run('trot', 'stand', (a) => a.trotTo([[0, 5]]));
  run('curve', 'stand', (a) => a.trotTo([[1.5, 2], [3, 1]]));
  run('stand up', 'lie', (a) => a.wait(0.3).stand());
  run('stretch', 'sleep', (a) => a.wait(0.3).stretch());
  run('sit', 'stand', (a) => a.wait(0.3).sit());
  run('rise', 'sit', (a) => a.wait(0.3).stand());
  run('lie', 'stand', (a) => a.wait(0.3).lie());
}

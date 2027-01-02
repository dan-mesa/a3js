// Every dog there is to be: who, how big, and how each differs from the build they all share. Plain data, read by the page and by the bake.
// To add one: give him an entry here, a folder in bake/ with his shape, coat and groom, and run `npm run bake -- <id>`. See "Another dog" in README.md.
//
//   size   how large he is beside Arlo. Everything else here is measured before that is applied, so postures and gaits fit every dog.
//   head   [height, z] of his skull's centre; pivot is where it joins his neck; scale its size. muzzle: [from, by], how much longer it is beyond that depth.
//   hind   how much closer his back feet stand to his front ones
//   tail   its joints, from his rump to the tip, as he carries it standing; root is the height and z it swings from in the portrait;
//          lift: how much of the lifting a posture asks for it takes, as one carried high has little left; lie: how far each joint drops back once he is down on the ground
//   ears   at: where each turns; flop: how freely they fly about; sides: 1 if the sides of his head go along with them, 0 if only the hair marked as ear does
//   loll   how much of his tongue hangs out when he pants
//   pale   1 if light gets down through his coat to the skin and is thrown about there, as it is in white wool; 0 if a dark coat soaks it up
//   beard  1 if the hair round his mouth is long enough to hide what he carries, and so has to give way to it
//   crown  how much higher the top of his head is than Arlo's, for the camera
//   segments  how many straight pieces a long hair is drawn with: more for curls. 4 if left out
//   skill  what he is good at, as so many times what is usual. Any left out is 1. Speeds are the same for every dog, so the games are fair to each; run the checks in tools/ for him after changing these.
//          turn: how tightly he turns at a run; herd: how well sheep answer to him; nose: how far off he makes out a scent; bark: how loud he is, and how far off sheep mind it
//   best   the same in a few words, for the opening screen
//   eyes   iris by the pupil and farther out; wedge: 1 for a blue patch in his right eye; lids: fur on them, shaded and lit
export const DOGS = {
  arlo: {
    name: 'Arlo', about: 'Australian Shepherd', size: 1, best: 'Tightest turns, best with sheep', skill: { herd: 1.35 },
    head: [0.655, 0.345], pivot: [0.615, 0.285], scale: 1.1, muzzle: [0.062, 1], hind: 0, loll: 1, pale: 0, beard: 0, crown: 0, ears: { at: [0.045, 0.045, -0.015], flop: 1, sides: 1 },
    tail: [[0, 0.455, -0.3], [0, 0.415, -0.37], [0, 0.34, -0.412], [0.004, 0.262, -0.445], [0.01, 0.208, -0.498], [0.022, 0.238, -0.604]], root: [0.455, -0.315], lift: 1, lie: [0, 0, 0, 0, 0],
    eyes: { inner: [0.140, 0.080, 0.034], outer: [0.080, 0.050, 0.026], wedge: 1, lids: [[0.034, 0.021, 0.016], [0.088, 0.058, 0.046]] },
  },
  wolfie: {
    name: 'Wolfie', about: 'Doodle', size: 1.18, best: 'Sharpest nose, loudest bark', skill: { turn: 0.87, nose: 1.4, bark: 1.4 }, segments: 6,
    head: [0.682, 0.322], pivot: [0.636, 0.266], scale: 1.06, muzzle: [0.062, 1.42], hind: 0.035, loll: 0.70, pale: 1, beard: 1, crown: 0.06, ears: { at: [0.048, 0.050, -0.012], flop: 1.9, sides: 0 },
    tail: [[0, 0.462, -0.268], [0, 0.512, -0.322], [0, 0.586, -0.346], [0.004, 0.660, -0.338], [0.010, 0.722, -0.296], [0.020, 0.742, -0.212]], root: [0.462, -0.268], lift: 0.25, lie: [-1.25, -0.30, -0.25, -0.30, -0.30],
    eyes: { inner: [0.040, 0.022, 0.012], outer: [0.022, 0.012, 0.007], wedge: 0, lids: [[0.030, 0.026, 0.025], [0.120, 0.108, 0.100]] },
  },
};
export const IDS = Object.keys(DOGS), FIRST = IDS[0];

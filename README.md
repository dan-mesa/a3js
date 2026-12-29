# Dog in a field

A realtime three.js portrait of a red merle Australian Shepherd in a sunny field, with the camera orbiting him,
a 47-second film he stars in, and an endless meadow to run him around. Press **Play the film** or **Play the game** under him.

```bash
npm install
npm run dev      # open the printed address
npm run bake     # re-sculpt and re-groom the dog after editing bake/
npm run build    # static site in docs/, which GitHub Pages serves; commit it to publish
```

- `bake/` builds the dog offline and writes `public/dog/`:
  `sculpt.mjs` (body shape), `coat.mjs` (colours and markings), `groom.mjs` (every hair), `tongue.mjs` (his tongue).
- `tools/sample-coat.mjs` reads his real head markings from `reference-photos/` into `bake/coat-map.bin` (macOS only;
  re-run it after changing the head shape). `tools/poses.json` holds the solved camera for each photo
  (`J`, the head-on one, set his face proportions, eye shape and the chocolate spot on his snout).
- `tools/sample-body.mjs` does the same for his body, into `bake/body-map.bin` (re-run it after changing the body shape).
  He stands differently in every photo, so `tools/body-pins.json` pairs landmarks on the photo with landmarks on the model,
  and outlines anything in front of or behind him (harness, collar, the other dog) to leave out.
- `tools/compare.js` shows him beside a photo from the same camera; usage is at the top of the file.
- `src/anatomy.js` holds the pose landmarks shared by the bake and the live rig.
  His mouth is sculpted open by `JAW.open`; markings and fur were measured with it shut, so `shut()` maps between the two.
  In the live rig, `SHUT` and `SEAL` in `src/rig.js` set how his mouth looks closed; closing it further hides his lower jaw.
- `bake/skin.mjs` works out which bones carry each hair and patch of skin.
- `src/stage.js` is what both modes share: renderer, camera, light (`LIGHTS`: day and morning), shadows, field, dog.
  The resolution cap (`MAX_PIXELS`) is here too.
- `src/boot.js` starts the page: the loading notice, and a plain message if WebGL or the dog's files are missing.
- `src/portrait.js` animates the landing page; `src/main.js` has the orbit (`ORBIT_SECONDS`), the play button and the film controls.
- Resolution lowers itself if a machine cannot hold 60 fps.

Freeze a frame with `?a=<orbit degrees>&t=<seconds>`; inspect up close with
`&cam=distance,height,targetX,targetY,targetZ,fov`.
To match a reference photo, `&head=yaw,pitch,roll` poses his head and `&sun=azimuth,elevation` moves the light (degrees).

## How he moves

- `src/rig.js` deforms skin, fur, eyes and shadow together, in two layers: his face (ears, jaw, tongue, lids) is shaped by formulas,
  and `src/skeleton.js` adds 30 bones for spine, neck, legs, paws and tail. With the bones at rest he is exactly the portrait dog.
- `src/body.js` holds the postures (`POSTURES`) and solves the legs. Paws are fixed points on the ground and the body is worked out from them.
- `src/actor.js` holds the reusable actions. Call them in order, then record; any moment can then be shown in any order:

```js
const a = new Actor({ x: 0, z: 0, heading: 0, posture: 'sleep' });
a.flick('L').wait(1); a.stretch(); a.lookAt(toy); a.trotTo([a.standFor(toy, 0)], { endHeading: 0 });
a.sniff(); a.pickUp(); a.squeak(); a.sit(); a.wag(1);
const performance = a.record(a.t, { toy });   // performance.show(seconds, pose)
```

## The film

- `src/film.js` is the whole film: `perform()` is what he does, `cut()` is the list of shots (start, camera, focus, fill light).
  Shots start at named moments of the performance, so changing his timing moves the cuts with it.
- `field.pick()` in `createFilm` removes the flowers that would grow through him or blur across the lens. If you move `BED`, `TOY` or `HOME`, check it.
- A shot's camera is given `now.head` (where his head is) and `now.calm` (the same, averaged over a moment); follow `calm` when he moves fast.
- `src/tread.js` presses the grass down under him, `src/toy.js` is Bramble, his plush squeaky ram, and
  `src/sound.js` with `src/synth.js` makes the soundtrack from the performance. There are no audio files.
- Keys: space plays or pauses, left/right move a second (with shift, one frame at 24 fps), up/down or `1`-`9` change shot, `m` mutes, `f` is full screen, escape goes back.
- `?film` opens the film; `?film&t=12` holds on that moment.

## The game

W A S D or the arrow keys move him, space jumps, dragging the mouse looks around, `m` mutes, escape leaves. Holding forward takes him from a walk to a trot to a run.
On a touch screen a stick appears under the first finger down: push up to go, sideways to turn, down to back up. A quick tap or the button jumps, and a second finger
looks around him. Held sideways, the left half steers and the right half looks. `?game` opens it directly.

To play the working copy on a phone on the same Wi-Fi, run `npx vite --host` and open the Network address it prints.

- `src/runner.js` is the dog under live control: `PACE` sets his speeds, `TROT_AFTER` and `RUN_AFTER` how long forward is held before he changes gait,
  `RUN_LAND` the order his feet land in at a gallop, and `LEAP` the shape of a jump. It shares his bones, leg solver and springs with the film.
- `src/terrain.js` is the lie of the land, as functions of place: hills (`WAVES`), dry and lush ground (`wild`), daisies (`bloom`), woods (`woods`) and stands of tall grass (`deep`).
  Nothing is stored, so the world has no edge and the same spot always looks the same. The hills and `deep` are written twice, for JavaScript and for the shaders; keep them alike.
- `src/world.js` lays ground, grass, flowers and trees around him and recycles what he leaves behind. It draws with the portrait's own shaders
  (`src/field.js`), with their `ENDLESS` parts switched on.
- `src/parting.js` makes tall grass give way: a texture that follows him holds a tuft on a spring in every texel, and his body pushes them over.
  `SPRING` and `DAMP` set how it swings back. How tall it grows is `TALL` in `src/terrain.js`, set so that his eyes just clear the tips at the top of a standing jump; the camera, his shading and the parting follow it.
  Its seed heads are `SEEDS` in `src/world.js`. Stems between the camera and his back lean out of the way (`open` in `src/field.js`), or he would be lost in it.
- The drawing origin hops after him every few hundred metres (`centreOn`), because 32-bit positions are too coarse for his coat far from zero.
  Anything new that repeats across the ground must repeat a whole number of times in `SHIFT` metres, or it will jump when that happens.
- `src/game.js` has the keys and camera, `src/touch.js` the stick and gestures.
- Phones draw a lighter meadow. `LIGHTER` in `src/game.js` lists how light; the first is picked by timing a few frames while the page is black, and it steps down if
  frames come late. Fewer blades help a phone far more than fewer pixels. A phone held at 30 frames a second to save its battery is left at that.
- `src/meadow.js` is the sound, played live. When the game opens, the film's synthesiser writes a few dozen short takes (`TAKES`): footfalls, breaths, phrases of birdsong.
  The dog reports what he does and when (`#say` in `src/runner.js`), and a take is played for each. Birds sing from real trees and move off if he comes close.
  `HIS`, `BREATH` and `BIRDS` set how loud everything is; wind, leaves and rushing air are in `#steer`.

## Checking

- `node tools/shoot.mjs out.jpg "?film&t=12"` saves a frame from headless Chrome while the dev server is running; it can also build contact sheets and click through the page.
- `node tools/paw-check.mjs` measures how far planted paws slide, in millimetres.
- `node tools/run-check.mjs` drives the live dog through every gait, on the flat, on hills and in tall grass, and reports how far planted paws slide, how far his legs overstretch, and the sharpest jolt.

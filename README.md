# Dog in a field

A realtime three.js portrait of a red merle Australian Shepherd in a sunny field, with the camera orbiting him,
and a 47-second film he stars in. Press **Play the film** under him.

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

## Checking

- `node tools/shoot.mjs out.jpg "?film&t=12"` saves a frame from headless Chrome while the dev server is running; it can also build contact sheets and click through the page.
- `node tools/paw-check.mjs` measures how far planted paws slide, in millimetres.

# Dog in a field

A realtime three.js portrait of a dog in a sunny field, with the camera orbiting him,
a 47-second film he stars in, and an endless meadow to run him around, with a brook, a gorge and a tor to climb about in, butterflies to leap for, rabbits to chase, things to dig up and, at the far ends of its hollow logs, ten stray sheep to herd, a show ring to run, a runaway kite to chase, flying discs to catch, a lost toy to sniff out and a picnic to steal. Press **Play the film** or **Play the game** under him.

There are two dogs so far: Arlo, a red merle Australian Shepherd, and Wolfie, a big cream doodle with a silver saddle. The arrows at either side, the arrow keys, the dots, a swipe or a sideways scroll
move along to the next one, and whoever is on the screen is who you watch and play as. The browser remembers who was last; `?dog=wolfie` opens on him.

```bash
npm install
npm run dev      # open the printed address
npm run bake     # re-sculpt and re-groom every dog after editing bake/; `npm run bake -- wolfie` does one
npm test         # play every game with every dog, and pass or fail; see Checking
npm run build    # static site in docs/, which GitHub Pages serves; commit it to publish
```

- `bake/` builds the dogs offline and writes `public/dog/<id>.json` and `.bin`. What they share is in `bake/` itself: `sculpt.mjs` (head, mouth and legs), `groom.mjs` (how hair grows, curls and gathers in locks),
  `tongue.mjs`. What makes each who he is has a folder of its own, `bake/arlo/` and `bake/wolfie/`: `shape.mjs` (body, tail, nose), `coat.mjs` (colours and markings), `groom.mjs` (every hair, and his ears).
- `src/dogs.js` lists the dogs, with how large each is and how his build differs from Arlo's. See [Another dog](#another-dog).
- `src/chooser.js` is the line of dogs on the opening screen.
- `tools/sample-coat.mjs` reads Arlo's real head markings from `reference-photos/Arlo/` into `bake/arlo/coat-map.bin` (macOS only;
  re-run it after changing the head shape). `tools/poses.json` holds the solved camera for each photo
  (`J`, the head-on one, set his face proportions, eye shape and the chocolate spot on his snout).
- `tools/sample-body.mjs` does the same for his body, into `bake/arlo/body-map.bin` (re-run it after changing the body shape).
  He stands differently in every photo, so `tools/body-pins.json` pairs landmarks on the photo with landmarks on the model,
  and outlines anything in front of or behind him (harness, collar, the other dog) to leave out.
- `tools/compare.js` shows Arlo beside a photo from the same camera; usage is at the top of the file.
- `src/anatomy.js` holds the pose landmarks shared by the bake and the live rig.
  His mouth is sculpted open by `JAW.open`; markings and fur were measured with it shut, so `shut()` maps between the two.
  In the live rig, `SHUT` and `SEAL` in `src/rig.js` set how his mouth looks closed; closing it further hides his lower jaw.
- `bake/skin.mjs` works out which bones carry each hair and patch of skin.
- `src/stage.js` is what both modes share: renderer, camera, light, shadows, field, dog. `src/light.js` describes the light of the portrait and the film (`DAY` and `MORNING`), and `src/hours.js` that of the meadow.
  The resolution cap (`MAX_PIXELS`) is here too.
- `src/boot.js` starts the page: the loading notice, and a plain message if WebGL or the dog's files are missing.
- `src/portrait.js` animates the landing page; `src/main.js` has the orbit (`ORBIT_SECONDS`), the play button and the film controls.
- Resolution lowers itself if a machine cannot hold 60 fps.

Freeze a frame with `?a=<orbit degrees>&t=<seconds>`; inspect up close with
`&cam=distance,height,targetX,targetY,targetZ,fov`.
To match a reference photo, `&head=yaw,pitch,roll` poses his head and `&sun=azimuth,elevation` moves the light (degrees).

## Another dog

1. Give him an entry in `src/dogs.js`. The top of the file says what each number is. Wolfie's is a good one to copy for a dog built unlike Arlo.
2. Make him a folder in `bake/`, named by his id, starting from a copy of `bake/wolfie/` for a long or curly coat or `bake/arlo/` for a smoother one, and work from his photos:
   `shape.mjs` for his build, `coat.mjs` for his colours (the palette is `C`), `groom.mjs` for how long his hair is in each place, which way it lies and how much it curls.
   They must export what those two do; `bake/make.mjs` says so if something is missing.
3. Run `npm run bake -- <id>` and look at him with `?dog=<id>&a=20` or `dogScene.showPosture('sit', 0.6)` in the console. He appears on the opening screen, in the film and in every game by himself.

Every dog is sculpted, posed and animated at Arlo's size, and `size` makes him as large as he is as the very last step. So postures, gaits, the film and the games fit them all: a dog who is larger by `SIZE` moves as Arlo would at a speed
smaller by `SIZE`, in strides longer by `SIZE`, and the film's stage and cameras grow with him. Anything new that depends on how big he is should do the same. Numbers worked out from his build go in `whenDog(() => ...)` (`src/anatomy.js`),
which runs again when another dog takes his place. Only one is ever drawn at a time.

`src/anatomy.js` has two frames for his head. The measured face is Arlo's, which eyes, lips, teeth and tongue are written in; `stretch` takes a point of it to the dog's own, longer muzzle, `unstretch` brings one back, and `onFace` puts one in the world.

### What each is good at

`skill` in `src/dogs.js` says what a dog is better or worse at than usual, and `best` says it in a few words on the opening screen. 1 is usual, and anything left out is 1.

| | Arlo | Wolfie | What it changes |
| --- | --- | --- | --- |
| `turn` | 1 | 0.87 | how tightly he turns at a run (`src/runner.js`). Turning on the spot and at a walk hardly differ |
| `herd` | 1.35 | 1 | sheep notice him from farther off, keep together as they run, and the black one dodges less (`src/herd.js`) |
| `nose` | 1 | 1.4 | how far off he sees wisps of scent, and how faint a scent he can follow (`src/search.js`) |
| `bark` | 1 | 1.4 | how loud it is, and how far off it sends a sheep (`src/runner.js`, `src/herd.js`) |

Anything new that turns on one of these reads `DOG.skill` from `src/anatomy.js`. Speeds and jumps are the same for every dog, and so is what a rosette takes, so each game has to be winnable by all of them: after changing a number, run the [checks](#checking) for that dog.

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

W A S D or the arrow keys move him, space jumps, dragging the mouse looks around, `m` mutes, escape or `p` pauses, and `j` opens the journal. Holding forward takes him from a walk to a trot to a run.
In the meadow, holding shift as well makes him sprint, and holding space makes him leap higher and farther than a tap does. Inside a game shift does only what that game says, which so far is to run in the picnic.
On a touch screen a stick appears under the first finger down: push up to go, on past its ring to sprint in the meadow (the ring turns gold), sideways to turn, down to back up. A quick tap or the button jumps, higher if the button is held, and a second finger
looks around him. Held sideways, the left half steers and the right half looks. `?game` opens it directly.
A game controller works too (`src/pad.js`): left stick to go, right stick to look, A to jump, a trigger to sprint and Start for the journal.

To play the working copy on a phone on the same Wi-Fi, run `npx vite --host` and open the Network address it prints.

Pausing stops the clock, the dog and the sound, and nothing is lost until the player picks **Start again** or **Back to the meadow**. It also happens by itself when the page is hidden, or when another window comes in front during a round.
`halt` and `resume` in `src/main.js` do it. What is on the screen meanwhile is [the journal](#the-journal-and-the-screen).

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
- `src/game.js` has the keys and camera, `src/touch.js` the stick and gestures. `steering` there is how a push to the side becomes a turn: nothing for the first little way (`STRAIGHT`), then slowly more (`BUILD`).
  Where `src/game.js` calls `touch.read` it says how hard a thumb may turn him beside the keys: 0.7 with the phone upright, 0.85 sideways, and all of it in a game marked `tight` in `src/games.js`, which the show ring has to be. The keys are not affected.
- Phones draw a lighter meadow. `LIGHTER` in `src/game.js` lists how light; the first is picked by timing a few frames while the page is black, and it steps down if
  frames come late. Fewer blades help a phone far more than fewer pixels. A phone held at 30 frames a second to save its battery is left at that.
- `src/meadow.js` is the sound, played live. When the game opens, the film's synthesiser writes a few dozen short takes (`TAKES`): footfalls, breaths, phrases of birdsong.
  The dog reports what he does and when (`#say` in `src/runner.js`), and a take is played for each. Birds sing from real trees and move off if he comes close.
  `HIS`, `BREATH` and `BIRDS` set how loud everything is; wind, leaves and rushing air are in `#steer`.

### The land round the start

Past the circle of logs the land has been shaped by hand, 512 metres across, and everything in it is there to be climbed, leapt or swum. A brook falls from a spring to **Heron Mere**, where broken columns lead out to an island. It cuts a gorge through the ridge beyond,
which can be jumped at **The Leap**, crossed on a fallen trunk, or walked along the bottom, and ends in **Sinking Marsh**. **Hob’s Tor** has a path round it and a pile of boulders on top, up which each step is a harder jump than the last. Between them are **The Spout**, **The Nine Stones**, **The Old Fold**,
**Haymaker’s Field**, whose bales bounce him, and **The Fallen Giant**. Trodden trails lead off to them. His name for a place comes up when he first gets there, and the map in the journal fills in as he goes. Past all that, outcrops of boulders, columns and logs lie all over the endless meadow.

- `src/vale.js` is the shape of it and its water, and draws nothing. It is worked out once into a map, half a metre to the square, that JavaScript and the shaders read alike (`lie`, `covered`). `PLACES` are the named ones: to add one, give it a line there and it is on the map, the compass and the count by itself.
- `src/stones.js` is everything he can stand on or bump into, and draws nothing. Each is a shape with a top (`topOf`). `STEP` is how high he walks up without jumping, `under` what he would be standing on, `stop` what is in his way, and `free` whether a spot is clear for something else. Those round the start are placed by hand, and `outcrops` scatters the rest as a function of place.
- `src/crag.js` draws them, bent to shape on the GPU by the same sums `topOf` uses, so his paws come down on what is seen. The look of rock is `stone` in `src/field.js`, shared with the steep ground, so cliffs and boulders match; its grain fades with distance (`closeUp`) or it would shimmer.
- `src/brook.js` draws the water, with rings from his paws. `src/spray.js` is whatever his feet throw up: water, grass, dust or hay.
- In `src/runner.js`, `LIFT` is how much higher he goes while the button is held, and `CATCH` how far short of a ledge he may fall and still get his forepaws over it and scramble up. He may jump for `LATE` seconds after running off an edge, and a press just before he lands still counts.
  Past `FLOAT` of his height he swims. Water darkens his coat and draws it into locks as high as it came up him (`uWet` in `src/rig.js`), until he shakes it off.
- None of this is so inside a game, where the ground is as it was and a tap is a whole jump, so a round plays as it always has.
- When one way of moving gives way to another, as when he lands or starts to swim, `#ease` in `src/runner.js` carries the difference over and lets it die away in a tenth of a second. Anything new he does gets that for nothing. `tools/smooth-check.mjs` watches for what slips through.
- The camera keeps clear of rocks, banks and water (`clearView` in `src/game.js`), and dips when he lands hard. **Steady camera** in the settings turns that off, and starts turned on for anyone whose system asks for less motion.

### Butterflies

There are 23 round the start, each over something to climb or leap from and a little higher than he can reach without jumping. Once met, it dances round him and flies away for good. Every wild outcrop has one more, and the rarest kind is only found there.
`src/flutter.js` has the rules and draws them: `OVER` and `LEAPS` are where they are, and `UP` how high above what he stands on.

### The journal and the screen

Out in the meadow there is a compass, a button to pause, and nothing else unless it is of use. `src/ribbon.js` is the compass: gold for logs, pale for named places, a question mark for one not found yet, and whatever is nearest the middle is named.
`src/hints.js` tells a new player one short thing at a time, when it would help, and never again once he has done it. `LESSONS` is the list.

Pausing opens the journal: a map, what he has found, and the settings. In a round its first page says what to do instead. Pressing the map puts up a flag, and the compass points to it.

- `src/journal.js` is the journal. Each page is a `<section>` in `index.html`; to add one, write it there and give it a line in `PAGES`.
- `src/atlas.js` is where he has been and which places he has found, kept for each dog.
- `src/settings.js` is what the player has chosen. To add a setting, give it a line in `FIRST` and a control in `src/journal.js`; anything that cares is told by `onSetting`.
- Colours, sizes, corners and shadows are named once at the top of `src/ui.css`. Use those names and a new screen matches the rest.

### The time of day

A day in the meadow takes 18 minutes. It begins in the morning whenever the page is opened. The sun climbs and crosses the sky, the evening turns gold and then red, a moon comes up with stars, fireflies and crickets, and it gets light again over mist. Birds are quiet by night. Time stops inside a game, so a round is played in one light from start to finish.
`?game&hour=evening` starts at another hour: `morning`, `noon`, `evening`, `sunset`, `dusk`, `night`, `dawn` or `sunrise`.

- `src/hours.js` is the day, and draws nothing. `STOPS` lists each sky: when it comes, where the sun or moon is, and how everything is lit. `LONG` is how long the day is. What each number means is in `src/light.js`.
- `setHour` in `src/stage.js` shines it. The clouds are too slow to paint afresh every frame, so the next sky is painted beforehand on a second canvas, a tile a frame (`easel` in `src/sky.js`), and the one on show fades into it.
- Shadows follow the sun. Those of trees are painted again whenever they have moved a few centimetres (`#shade` in `src/world.js`).

### Rabbits

Rabbits graze in the open meadow, past the tall grass he sets out from, and all over the rest of it. They sit up when he comes near and bolt for a burrow when he comes nearer: sooner the faster he comes, and later if he walks up to them or comes through tall grass.
Only a sprint is quicker than they are, and they jink when he is close behind. Touching one with his nose catches it: it leaps in the air and is let go. Most are brown. Black ones are quicker, and the rare white ones quicker still.
They show on the compass as dots in their own colours, and how many he has caught is in the journal, kept for each dog by the browser.

- `src/warren.js` is where they live and what goes on in their heads, and draws nothing. `COATS` is how common and how fast each kind is, `FLIGHT` how near he can come, `TIRES` and `TIRED` how they slow in a long chase, `JINK` how they dodge, and `CELL` and `OUT` how far apart warrens and their burrows are.
- `src/rabbits.js` draws them and their burrows. `LEVELS` sets how far off each is drawn more simply. They cast shadows only while one is within 30 metres, and nothing is worked out for any farther off than `LIVE`.
- `src/finds.js` keeps what he has found in the meadow, for each dog. Anything else there is to find can use it: `note(what, kind, spot)` adds one, `found(what)` says how many, and `taken(what, spot)` whether he has already had what was at a place. `his` names a place to keep anything that is a dog's own.

### Buried things

Things lie buried all over the open meadow, the first of them beside the first log he faces. When he comes within reach of one's scent, blue wisps show the way to it, as they do in Lost Bramble. Brought near at less than a sprint he slows, digs by himself and comes up with what was there: usually a bone, and sometimes a lost ball, a horseshoe, an old boot, a golden key or, rarely, a crown.
The hole stays, and nothing is ever found in the same place twice. Wolfie, with the better nose, picks up a scent from farther off. The journal shows how many he has dug up and one of everything he has found, rabbits and butterflies too, with a shadow for each he has yet to.

- `src/bury.js` is where they lie, their scent and the digging, and draws nothing. `THINGS` is what there is and how common, `CELL` how far apart, `ROUND_IT` and `DOWN` how far the scent reaches, `FROM`, `BRAKE` and `SLOW` how he pulls up, `REACH` how near he must come, and `DUG` to `KEEP` how long each part of it takes.
- `src/treasure.js` draws the earth, the hole, the clods and what he brings up. `MAKE` builds each of the things. The wisps are those of `src/wool.js`.
- `src/shelf.js` is the collection in the journal.

### The hollow logs

Each hollow log leads to another game. He trots in, goes on by himself into the dark, and comes out of another log somewhere else: the sheepfold, the show ring, the runaway kite, the long throw, Lost Bramble or the picnic. Running back through it returns him to
the end he went in by, as does leaving from the pause screen. In the middle of a round only that does: the log is then just a log, so nothing is lost by running through it. No button or key starts a game. `?herd`, `?ring`, `?kite`, `?throw`, `?bramble` and `?picnic` skip the walk.

He sets out from the middle of a circle of logs, one for each game, 50 metres away and evenly spaced. The circle is full of tall grass, and a mown path snakes through it to each.
Past 300 metres from there, logs lie all over the meadow, one to every 300 metres or so, so however far he has run there is one near, and neighbours lead to different games. Three things lead to them: the compass along the top shows each game's picture where its nearest log lies
and says how far it is when he looks at it, a kite in the shape of a sheep, a hurdle, a diamond, a disc or a ram flies over each, and bleating, barking, flapping or squeaking can be heard from inside when he is close.

The best rosette the dog has won at a game hangs from the signposts of every log that leads to it, and is still there the next time the page is opened in the same browser.

- `src/hollow.js` is where they lie, what their walls stop, and how much light gets in; it draws nothing. `CIRCLE` is the ones around `OPEN`, where the game begins. `CELL` sets how far apart the rest are, `LEADS` which games they lead to, and `fits` what ground will do.
  `ROUND` in `src/terrain.js` is the size of the circle, its paths (`snake`) and its clearings (`beyond`, which `deep` reads in JavaScript and in the shaders). When a game is added, set its `n` to match
  and choose `turn` again so that the logs lie along their slopes and not across them: for six, 3.40 does best.
  Nothing else grows where they lie (`clearHere` in `src/world.js`). Their light and the path trodden up to them (`logLight`, `worn`) are read by the ground and grass too.
- `src/log.js` draws the log at three levels of detail, its ivy and signposts, and the kite, which flies higher and larger the farther off he is.
- `src/prizes.js` keeps each dog's best round and best rosette of each game in the browser, under his id. Arlo's are under the names used before there was a second dog, so nothing won then is lost. `createLogs` asks it what to hang, so a new game's rosettes appear by themselves.
- `src/games.js` lists the games: the rules and scenery of each, its name, and what it puts on the screen. The top of the file says what a new one needs.
- In `src/game.js`, `mindLog` notices him going in, `led` walks him through while the camera waits outside, and `emerge` brings him out at the other end.

### The show ring

An agility course against the clock: eight hurdles, a hollow log to run through and six poles to weave, in order. Whatever comes next glows gold, and the map shows the way round.
A gold arrow lights the grass ahead of him and bends towards what is next, even when it is behind him. At the poles the arrow gives way to a gold line that winds past each pole on the side he should take.
The clock starts as he crosses the start. Anything done cleanly is worth 100, and each in a row is worth more, up to ×5. A jump with its top right over the bar earns 50 on top.
A knocked bar adds 5 seconds, a pole passed on the wrong side 2, and anything left out 10, and each ends the run of clean ones. Every second under 45 is worth 100.

- `src/ring.js` is the course, the rules and the points, and draws nothing. `COURSE` is the layout, in metres from the middle of the ring. Whether a bar falls is worked out from where his paws really are.
  He steadies himself for the poles (`pace`), since he cannot turn tightly enough at a run.
- The ring is mown out of tall grass by `MOWN` in `src/terrain.js`, which `deep` reads in JavaScript and in the shaders.
- `lead` in `src/ring.js` says which spot to make for next. `createArrow` in `src/bunting.js` and `guide` in `src/hurdles.js` turn that into the arrow and the line, and `guided` in `src/field.js` lights the grass with them.
- `src/hurdles.js` draws it. `src/bunting.js` has what it shares with the sheepfold: posts, pennants, flags, petals and shadows.

### The runaway kite

A kite with a snapped string is loose over the hills, with five bows on its tail. It flies straight over woods and tall grass, but he has to go round: trees stop him and tall grass slows him, and the map shows both.
No two chases go the same way. When the wind drops, the tail dips up and down and a ring closes round its lowest bow. He slows by himself to run under it, and a leap as the ring turns gold takes the bow.
The kite breaks free and flies on, lower, quicker and swinging wider each time, until the fifth bow brings it down. If he takes too long, the wind picks it up and it drops somewhere else.
A bow is worth 200, and each in a row is worth more, up to ×5. A miss, or letting the wind have it, ends the row. Taking a bow at the top of a leap earns 100 more, and every second under 100 is worth 40.

- `src/chase.js` is the flight, the rules and the points, and draws nothing. `LAND` is where it flies, `FLIGHT` how it behaves for each bow, `REACH` how near his mouth must come, and `#choose` picks where it drops next, with something in the way if it can.
  `lead` is where the arrow points: straight at the kite, but round woods. Tall grass is left to the player.
- `src/kite.js` draws it, its tail and the ring. `up` in `src/games.js` and `sky` in `src/chase.js` tip the lens up to keep it in the picture.

### The long throw

Two wooden throwers face each other down a mown field. He stands in the chalk ring by one and turns to the field, and a disc sails over his head. Wherever he catches it he is nearer the other thrower,
so he carries it on to there and the next comes back the other way. There are eight, each farther than the last.
After the first, the wind bends every flight, from a new side each time. The windsocks, the seeds in the air and two arrows on the map show which way it blows and how hard.
The gold arrow and a chalk ring show where the disc is heading as it flies now; the wind moves that spot, so running a little downwind of it at first saves ground. He settles to the disc's pace as it comes down, and a leap as the circle round it turns gold takes it.
A catch is worth 5 for each metre it flew and up to 150 for height, and each leaping catch in a row is worth more, up to ×5. He can take a low disc without leaping, but that earns nothing for height and adds nothing to the row. One that reaches the grass ends the row.

- `src/throw.js` is the flights, the rules and the points, and draws nothing. `THROWS` is how far, high and bent each throw is and how many seconds he has to spare; `REACH` and `LOW` are how near his mouth must come. `spot` is where the disc is heading, and `pace` how he settles under it.
- `src/disc.js` draws the discs, their trail, the throwers, the windsocks and the seeds.
- The field is mown out of tall grass by `CUT` in `src/terrain.js`, in the same way as the show ring.

### Lost Bramble

Bramble, his toy ram from the film, is lost in deep grass, and he finds him by nose. Scent drifts down the wind in a band that winds and widens, and shows as blue wisps when he is near enough to it.
He follows it into the wind to a tuft of blue wool, then has to find the next band, three tufts in all, with Bramble at the end. Nothing points to the spot. As the scent gets stronger his nose goes down, his tail goes up and wags,
his sniffs come quicker, and the words under the score say how warm he is, or what to do if he has lost it. The map keeps the way he has been, blue where there was scent, and the wind blows across it.
Out of the scent, the way to find it is to go across the wind. A jump lifts his nose over the grass and shows wisps from farther off, and the longer he goes without, the farther off he can make them out.
A tuft is worth 200 and Bramble 400. Each found without losing the scent for 5 seconds on the way adds 200 more than the last, and every second under 200 is worth 15.

- `src/search.js` is the scent, the rules and the points, and draws nothing. `LEGS` is how far each thing lies from the last, `smell` how strong the scent is at a place, `winding` how the band winds (written again in `src/wool.js`; keep them alike),
  `word` what the words say, and `SEEK` and `CLOSE` how fast he goes.
- `src/wool.js` draws the wisps and the wool, and puts Bramble (`src/toy.js`) on the ground and then in his mouth.
- The grass is thick there because of `GROWN` in `src/terrain.js`; `NEST` is the gap Bramble lies in. `deep` reads both, in JavaScript and in the shaders.
- `nose`, `keen`, `hold` and `bite` in `src/runner.js` put his nose down, wag his tail, and close his mouth on something. Any game may use them.

### Herding

Ten sheep are scattered within 46 metres of where he comes out, and he drives them home to a ring of flags.
They run from him, so he has to get behind them. When a sheep is between him and the flags he barks, and it runs straight for home.
The round map shows the flags, the strays, the log and which way he faces, and a marker over the flags turns gold when a sheep is lined up.

A ewe is worth 100, a lamb 150 and the black sheep, which strays farthest and dodges, 300. Each one that comes home within 10 seconds of the last multiplies its points, up to ×5,
so gathering a few first beats fetching them singly. Good barks and time to spare add a little. Each dog's best score is kept in the browser.

- `src/herd.js` is the rules and the sheep's wits, and draws nothing: `START` and `FOLD` are where he sets out and where home is, `KINDS` and `FLOCK` who strays, `TOGETHER` and `MOST` the multiplier, `PAR` the time to beat and `ROSETTES` the scores for each prize.
  He slows behind a sheep (`pace`) so as not to run it over, and one that is chased far off doubles back.
- `src/sheep.js` draws them and the flags. Each sheep is drawn at three levels of detail; `PLAINER` sets how far off each begins.
  Their shadows are a small map of their own (`src/bunting.js`), read by the ground and grass (`openTo` in `src/field.js`), which also draw the chalk ring (`uRing`).
- `src/tally.js` is everything on the screen in a round: map, score, marker and the card at the end, which goes away if he sets off again.
- `bark` in `src/runner.js` is how he looks when he barks. The bark, bleats, whistle and chimes are takes in `src/meadow.js` like any other; the chimes climb `LADDER` as the flock comes home.

### The picnic

Five good things to eat lie on a rug in the middle of a lawn, and five geese mind them. He creeps in, takes one in his teeth, carries it out to the tall grass round the lawn and eats it there. The sausages come last.
Two geese are awake at first, and each thing eaten wakes another.

Geese cannot see into tall grass or over it. What each one can see is lit on the grass, and the light turns gold as it makes up its mind. A goose with its head down sees nothing.
If one stares he can freeze: unless it is very near, it loses interest. He creeps unless shift is held, or the stick is pushed to its rim; then he runs, and a ring shows how far off he can be heard.
A jump in tall grass lifts the camera for a look round, but they can see him in the air. A goose that is sure comes after him until he reaches tall grass, and a peck sends what he is carrying back to the rug.

Each thing is worth 200 and the sausages 400, times one more for each in a row without being chased, up to 5. Every second under 300 is worth 2.

- `src/picnic.js` is the rules and what goes on in a goose's head. `CREEP`, `HEARD`, `SIGHT`, `CHASE`, `NEAR` and `AWAKE` set how hard it is, and `LADEN` how fast he runs with his mouth full. It draws nothing.
- `src/geese.js` draws the geese, the rug and the food. The light comes from the same numbers the geese see by (`far`, one distance for each of `RAYS` directions), so it never lies.
- The lawn and its clumps of tall grass are `LAWN` and `CLUMPS` in `src/terrain.js`. `deep` reads them, in JavaScript and in the shaders.
- `low` in `src/runner.js` is how far he crouches.

## Checking

`npm test` plays every game with every dog, in a real browser, and passes or fails. GitHub does the same on every pull request and on `main`, and keeps the pictures with the run.

- It takes about two minutes. `npm test -- kite wolfie` does only the games and dogs named; `opening`, `film`, `meadow` and `vale` are names too. GitHub shares it out over six computers with `--part`. It needs Chrome; set `CHROME` to use another one.
- For each dog it looks at the opening screen from all round him and at every shot of the film, and wanders about the meadow, digging and chasing rabbits, until he has seen everything in it. He is taken to every named place, and has to swim, climb a stone and reach a butterfly. Then, for each game, he runs in through its log on the real keys, a simple player (`tools/players.js`) plays a round, the card at the end is read, and he goes back to the meadow.
- It fails if the page reports an error, if a round cannot be finished in three tries, if the card is wrong, or if anything in a game or the meadow is never seen in the picture. It does not mind the score, so tuning does not upset it.
- A picture of each is left in `test-pictures/`, all of them together in `all.jpg`.
- A new dog is tested as soon as he is in `src/dogs.js`, and a new game as soon as it is in `src/games.js`. A game also needs a player in `tools/players.js`, and fails until it has one. Something new to find in the meadow is looked for by `meadow` in the same file.
- `tools/test.mjs` runs it, and `tools/test-page.js` is the half inside the page: it takes over the clock, and draws only the moments it looks at.

What follows is for tuning and for a closer look, and prints numbers to be read.

Each of the checks below runs for Arlo. Put `DOG=wolfie` in front to run it for him.

- `node tools/shoot.mjs out.jpg "?film&t=12"` saves a frame from headless Chrome while the dev server is running; it can also build contact sheets and click through the page.
- `node tools/paw-check.mjs` measures how far planted paws slide, in millimetres.
- `node tools/run-check.mjs` drives the live dog through every gait, on the flat, on hills and in tall grass, and reports how far planted paws slide, how far his legs overstretch, and the sharpest jolt.
- `node tools/climb-check.mjs` sends a simple player over everything there is to climb, leap and wade round the start, and fails if there is anywhere he cannot get. Name one or more, as in `climb-check.mjs tor leap`, for only those. Run it after changing anything in `src/vale.js`, `src/stones.js` or how he jumps.
- `node tools/smooth-check.mjs 900 1` lets him loose over the same land for 900 seconds with someone hopeless at the keys, and fails if any joint is ever thrown out of place in a single step. Run it after changing anything in `src/runner.js`.
- `node tools/rabbit-check.mjs 60 0.25 rush` chases 60 rabbits with a simple player who steers 0.25 seconds late, and prints how many it caught. Put `stalk` for one who walks up to them first, or `run` for one who never sprints, who should catch none. Run it after changing anything in `src/warren.js` or how he moves.
- `node tools/bone-check.mjs 4 4` roams the meadow for 4 minutes, 4 times over, with a simple player who follows any scent he comes across, and prints how many things it dug up and how long each took. Run it after changing anything in `src/bury.js`.
- `node tools/herd-check.mjs 25 1` plays 25 rounds of herding, starting from seed 1, with a simple player, and prints the time, score and rosette of each. Run it after changing anything in `src/herd.js`.
- `node tools/ring-check.mjs 12 0.12` runs 12 rounds of the show ring with a simple player whose jumps are up to 0.12 seconds out, and prints the same. Run it after changing anything in `src/ring.js`.
- `node tools/chase-check.mjs 16 0.3` chases the kite 16 times with a simple player who leaps up to 0.3 seconds after the ring turns gold, and prints the same. Run it after changing anything in `src/chase.js`.
- `node tools/throw-check.mjs 8 0.2` plays 8 rounds of the long throw with a simple player who leaps up to 0.2 seconds after the circle turns gold, and prints the same. Add `flat` for one who never leaps. Run it after changing anything in `src/throw.js`.
- `node tools/search-check.mjs 12 0.25` looks for Bramble 12 times with a simple player who sees only what a person would and steers 0.25 seconds late, and prints the same. Run it after changing anything in `src/search.js`.
- `node tools/picnic-check.mjs 8 0.25` steals the picnic 8 times with a simple player who keeps out of the light and freezes when stared at, and prints the same. Add `rush` for one who runs straight in: he should never do better than Bronze. Run it after changing anything in `src/picnic.js`.

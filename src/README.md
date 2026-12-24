# Ashwood — source

The game is written as many small files in this folder. `npm run build` merges them, in the
order listed in `manifest.json`, into the single self-contained `www/index.html` that the
Android app ships (no internet needed, no bundler, no libraries). The build also checks for
syntax errors and tells you which file broke.

```
npm run build     # merge src/ → www/index.html (+ copies it into the Android project)
npm run watch     # rebuild automatically while you edit
npm run sync      # build, then `cap sync android`
```

Open `www/index.html` in Chrome to play-test on a computer. Never edit `www/index.html` itself,
because the next build overwrites it.

## Folders

| Folder | What lives there |
|---|---|
| `core/` | constants (`config.js`: physics, light reach, chapters), math helpers, save data, the canvas |
| `art/` | pre-rendered forest layers, glow sprites, wiring glyphs, the Heart-tree |
| `audio/` | `engine.js` mixer + hall reverb + wind, `sfx.js` every sound effect, `music.js` the written tunes |
| `engine/` | object registry, level builder, camera, particles, lights, player, lantern, world loop |
| `objects/` | **one file per object type** (see below) |
| `bosses/` | one file per boss, on top of `base.js` |
| `levels/` | `chapter1/2/3.js` original levels, `new.js` 3.0 levels and boss arenas, `prologue.js`, `index.js` (play order) |
| `render/` | world drawing, the wanderer, darkness / colour grade / film effects, HUD |
| `ui/` | small canvas UI kit + title, level select, pause and level-complete screens |
| `services/` | `analytics.js` play data for Firebase, `ads.js` the ad spots (off) |
| `scenes/` | the opening prologue and the ending |
| `input/` | keyboard, touch buttons, taps, Android back button |

## Adding an object

1. Create `objects/myThing.js`:
   ```js
   defineObject('myThing',{
     make:(x,y)=>({x,y}),                         // b.myThing(x,y) in a level
     update(o,dt,L){ /* every 1/120 s */ },
     solid:o=>({x:o.x,y:o.y,w:40,h:20}),          // optional: something to stand on
     hazard:o=>ov(P,{x:o.x,y:o.y,w:40,h:20}),     // optional: kills on touch
     draw(o,L,cx,cy){ ctx.fillStyle=INK; ctx.fillRect(o.x,o.y,40,20); }
   });
   ```
2. Add `"objects/myThing.js"` to `manifest.json` (anywhere in the objects block).
3. Use `b.myThing(1200,500)` in a level. All available hooks are described at the top of `engine/registry.js`.

## Adding a level

Add an entry to a chapter array in `levels/`. Ground top is `y=560`. The player jumps about 118 px high and 160 px across.
Give every level three `b.ember(x,y)` and at least one `b.cp(x)` resting place after each hard part.

**Wiring:** plates, levers and sun-stones power a *channel* name; gates, bridges, movers, hooks and lamps listen to it.
`b.gate(x,300,560,['a','b'])` opens only when both `a` and `b` are powered. Matching glyphs are drawn on both ends automatically.

**Light rules:** carried lantern reach is 128 px, a set-down lantern reaches 155 px, and lamps have their own `r`.
`ghost` planks need light, `umbra` planks need dark, `bramble` withers in light, `sunstone` wakes in light, and `shade` creatures are pushed back by it.

## Added in 2.0

- **Difficulty** (`core/config.js` → `DIFFS`): easy / medium / hard. Medium is the original game. Hazards run on
  `L.ht`, a clock scaled by `DIFF.haz`; use `L.ht` (not `L.t`) for anything that should get faster on hard.
- **Rope tasks**: every even-numbered level automatically ends with a rope crossing before the light
  (`ropeTask` in `engine/level.js`; add `noRope:true` to a level to opt out).
- **Water and boats**: `b.water(x0,x1,y=575)` (leave no ground under it) and `b.boat(x, x1, {spd, ch})`, a rope ferry
  that sails from x to x1 while you stand on it. A gate across the river stops it until it opens.
- **Enemies**: `b.crawl(x, x0, x1)` patrols flat ground (from level 5 on); `b.warden(triggerX, stopX)` is the main
  villain's chase — put a wisp-lamp at stopX. The music switches to the `villain` mood while it is close.
- **Flares** (`engine/flare.js`): G / ✸ / swipe down. Only in levels with foes; refilled at resting places.
- **Tips**: `maybeTip(key)` pauses the game once per save to teach something (`controls`, `foe`, `warden`).
- **Save v3** stores progress by level id (its name) plus statistics; older saves are migrated on load.

## Added in 3.0

- **Going live**: `core/config.js` → `RELEASE`. `false` (now) starts new players on easy with every level open, for checking.
  Set it to `true` and run `npm run sync` before publishing: new players start on medium and levels unlock one by one.
- **48 levels**: 8 chapters of 5 levels and a boss. The play order is `PLAN` in `levels/index.js`.
- **Difficulty**: easy / medium / hard / extreme. `guard` is how many blows are forgiven per life, `hp` how many hits a boss takes.
- **Bosses** (`bosses/`): each opens up after its attack; land on it then. `base.js` handles the arena, health bar, music and stages.
- **New objects**: `glim` (small lights to collect), `clash` (stones that strike sparks), `zip`, `cap` (bouncy mushroom),
  `bat` / `spider`, `roller` (chasing boulder), `gust`, `raider` (enemy boats that throw).
  Call `strike(x,y,power)` wherever two hard things meet: it makes the sparks and the sound.
- **Ropes**: a level picks its closing rope task with `rope:`; ropes fray from chapter V on.
- **Music** (`audio/music.js`): every chapter, chase and boss has its own tune in `MOODS`; the notation is explained at the top.
- **Wardrobe**: flames and scarves bought with glimmers (`FLAMES`, `SCARVES` in `config.js`).
- **Speed**: never copy the game canvas (`cv`) back onto itself for an effect; it stalls phones. Draw effects from sprites.

## Play data (Firebase Analytics)

`services/analytics.js` sends events; `Track.ev(name, params)` adds a new one.

1. In the [Firebase console](https://console.firebase.google.com) create a project (with Google Analytics on) and add an Android app
   with the package name `com.ashwoodgame.app`.
2. Download `google-services.json` into `android/app/`. Without that file the game runs normally but sends nothing.
3. Rebuild the app. To watch events live: `adb shell setprop debug.firebase.analytics.app com.ashwoodgame.app`, then open DebugView.
4. In Analytics → Admin → Custom definitions, register the event parameters `level`, `level_name`, `difficulty`, `falls`, `spot`
   and the user property `build` (`test` or `live`, from `RELEASE`), so they can be used in reports.

Players in Europe are asked before anything is sent; everyone can switch it off under statistics.

## Ads

`services/ads.js` holds the spots; the settings are `ADS` in `core/config.js`. To switch ads on:

1. Create the app and two ad units (rewarded, interstitial) in AdMob, plus a consent message under Privacy & messaging.
2. `npm install @capacitor-community/admob@^8` (version 9 needs Capacitor 9).
3. Put your AdMob **app** id in `android/app/src/main/AndroidManifest.xml`, inside `<application>`. The app crashes at start without it:
   `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-…~…" />`
   and delete the three `tools:node="remove"` permission lines.
4. In `ADS` set `on:true`, keep `test:true`, run `npm run sync` and try every spot on a phone.
5. For the store build put your ad unit ids in `ADS` and set `test:false`. Update the privacy policy, and "Contains ads",
   the advertising id and Data safety answers in Play Console.

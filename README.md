# last-train-to-banyuwangi

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/breinzzy/last-train-to-banyuwangi/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/breinzzy/last-train-to-banyuwangi/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**LAST TRAIN TO BANYUWANGI — 7 stops, 63 differences, 9 tools to draft, 7 witnesses, 1 missing conductor: wrong click -8s, 3 strikes and he leaves without you.**

Pak Wiryo vanished from the 21:40 out of Gambir, leaving two teas and his cap
on its hook. You are the trainee who has to find him before Banyuwangi at
dawn. At every stop — Gambir platform, dining car, sleeper car, baggage car,
locomotive cab, the Ketapang ferry deck, and Banyuwangi at sunrise — two
painted pictures of the same place differ in exactly 9 details: a clock
fifteen minutes fast, a passenger gone from a window, a cat missing its bell,
a signal turned red. Click each difference on either picture before the train
departs.

- **A campaign, not a loop:** seven stops on one night train, 9 differences
  per stop (63 in all), 7 witnesses — one per stop (Mbok Sari the tea seller,
  Bimo the waiter, Tini the attendant, Joko the baggage handler, Pak Darto
  the engineer, Ratna the deckhand, and Pak Wiryo himself at dawn) — and
  7 clues that close in on the conductor.
- **Decision economy between stops:** draft 1 of 3 tools from a pool of
  9 — Conductor Loupe (2x magnifier, 2.6x with Wide Loupe Glass), Blink
  Compare (flicker the panels, 6 charges), Signal Lantern hints, Kopi
  Tubruk beans, a Padded Timetable (+25s a stop), Second Tea strike
  forgiveness, Whistle Combo (multiplier caps at x8 instead of x5), Steady
  Hand (wrong clicks cost 4s). Common, rare and epic; your drafted tools
  ride in the HUD as chips on every stop.
- **Pressure you can feel:** a departure countdown per stop (150s at Gambir
  down to 100s at dawn), wrong clicks cost 8 seconds and a strike, three
  strikes and the train leaves without you. Finds pay 100 x combo (cap x5,
  x8 with Whistle Combo) and earn kopi beans; a hint costs 3 beans.
- **The conductor's log:** a debrief screen with per-stop bars, grades,
  mistakes and a stamped final rank, from Passenger to Successor.
- **Painted, not pasted:** every scene is drawn in code — festoon bulbs,
  bottle shelves, posters, passengers, wallpaper, plank floors, layered
  light, glow, grain and vignette; both panels share the same painting
  except the nine changed details. Synthesised WebAudio: combo chimes,
  whistle, train clack. No network, no library, no assets.

Keyboard and mouse: click either panel, or arrows + Enter to mark, H hint,
hold B blink-compare, L loupe, 1–3 draft, P pause, M mute.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Hand in / grade locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library. All four
screenshots are real hunt states mid-game — the Ketapang ferry (stop 6),
the dining car (stop 2), the baggage car (stop 4) and Banyuwangi at dawn
(stop 7) — rendered from `?shot=cover|dining|baggage|dawn` (see
`shots.json`); `?shot=draft|debrief` reach the other two screens.

## Layout

- `game/src/scenes.js` — the 7 stops, 63 differences, witnesses, tool pool
- `game/src/art-stations.js`, `game/src/art-cars.js` — scene painters
- `game/src/paint.js` — shared painted primitives (people, lamps, crates…)
- `game/src/state.js` — campaign rules, combo/kopi economy, draft, grades
- `game/src/hud.js` — twin panels, markers, counter, draft and debrief screens
- `game/src/input.js`, `game/src/audio.js`, `game/src/shots.js`, `game/src/main.js`

MIT licensed. An original game; any resemblance to a real conductor is
affectionate.

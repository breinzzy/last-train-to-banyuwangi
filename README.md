# last-train-to-banyuwangi

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/breinzzy/last-train-to-banyuwangi/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/breinzzy/last-train-to-banyuwangi/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**LAST TRAIN TO BANYUWANGI — 7 stops, 105 differences (15 a stop), 12 tools
to draft, 3 contracts to wager, 7 witnesses, 1 missing conductor: wrong
click -8s, 3 strikes and he leaves without you.**

Pak Wiryo vanished from the 21:40 out of Gambir, leaving two teas and his cap
on its hook. You are the trainee who has to find him before Banyuwangi at
dawn. At every stop — Gambir platform, dining car, sleeper car, baggage car,
locomotive cab, the Ketapang ferry deck, and Banyuwangi at sunrise — two
painted pictures of the same place differ in exactly 15 details: a clock
fifteen minutes fast, a passenger gone from a window, a cat missing from its
cushion, a sign that reads JALUR 5, a pennant flying the other way. Click
each difference on either picture before the train departs.

- **A campaign, not a loop:** seven stops on one night train, 15 differences
  per stop (105 in all) — nine painted into each scene and six cruel ones in
  the set dressing — 7 witnesses, one per stop (Mbok Sari the tea seller,
  Bimo the waiter, Tini the attendant, Joko the baggage handler, Pak Darto
  the engineer, Ratna the deckhand, and Pak Wiryo himself at dawn), and
  7 clues that close in on the conductor.
- **The tell ledger:** every difference belongs to a kind — COLOUR, VANISHED,
  WORDS, DARK or FLIPPED — and the HUD counts how many of each kind are
  still unfound, so the last few details at a stop are hunted by deduction
  as well as by eye.
- **Wager a contract before every stop:** Porter's Promise (+30s, score x1),
  Inspector's Wager (score x1.5, wrong clicks -12s) or Conductor's Gambit
  (score x2, only 2 strikes). Keys 1–3 or click the card.
- **Decision economy between stops:** draft 1 of 3 tools from a pool of
  12 — Conductor Loupe (2x magnifier, 2.6x with Wide Loupe Glass), Blink
  Compare (flicker the panels, 6 charges), Signal Lantern hints, Kopi
  Tubruk and Double Kopi beans, a Padded Timetable (+25s a stop), Second
  Tea strike forgiveness, Whistle Combo (multiplier caps at x8 instead of
  x5), Steady Hand (wrong clicks cost 4s), Ticket Punch (every 5th find
  buys 10s back) and Night Glasses (hints ring the cruellest detail first).
  Common, rare and epic; your drafted tools ride in the HUD as chips on
  every stop.
- **Pressure you can feel:** a departure countdown per stop (205s at Gambir
  down to 156s at dawn), wrong clicks cost 8 seconds and a strike, three
  strikes and the train leaves without you. Finds pay 100 x combo (cap x5,
  x8 with Whistle Combo, times your contract) and earn kopi beans; a hint
  costs 3 beans.
- **The conductor's log:** a debrief screen with per-stop bars, grades,
  mistakes and a stamped final rank, from Passenger to Successor.
- **Painted, not pasted:** every scene is drawn in code — festoon bulbs,
  bottle shelves, posters, passengers, wallpaper, plank floors, layered
  light, glow, grain and vignette; both panels share the same painting
  except the fifteen changed details. Synthesised WebAudio: combo chimes,
  whistle, train clack. No network, no library, no assets.

Keyboard and mouse: click either panel, or arrows + Enter to mark, H hint,
hold B blink-compare, L loupe, 1–3 contract and draft, P pause, M mute.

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
screenshots are real hunt states mid-game — Banyuwangi at dawn under the
Conductor's Gambit (stop 7, 10 found, 5 left), the Ketapang ferry (stop 6),
the dining car (stop 2) and the baggage car (stop 4) — rendered from
`?shot=cover|ferry|dining|baggage` (see `shots.json`);
`?shot=intro|draft|debrief` reach the other screens.

## Layout

- `game/src/scenes.js` — the 7 stops, 105 differences, tell kinds, contracts, tool pool
- `game/src/art-stations.js`, `game/src/art-cars.js` — scene painters (9 differences each)
- `game/src/art-details.js` — the 6 cruel set-dressing differences per stop
- `game/src/paint.js` — shared painted primitives (people, lamps, crates…)
- `game/src/state.js` — campaign rules, tell ledger, contracts, combo/kopi economy, draft, grades
- `game/src/hud.js` — twin panels, markers, counter, ledger, contract/draft/debrief screens
- `game/src/input.js`, `game/src/audio.js`, `game/src/shots.js`, `game/src/main.js`

MIT licensed. An original game; any resemblance to a real conductor is
affectionate.

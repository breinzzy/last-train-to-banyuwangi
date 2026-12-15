// shots.js — deterministic screenshot states (?shot=cover|dining|draft|
// debrief). Each is a real game state reached through the same state the
// player sees: cover is the ferry hunt at stop 6 with five gold rings and
// four still to find; dining is stop 2; draft is the tool pick; debrief is
// the conductor's log after a full run.

import { SCENES, TOOL_POOL } from './scenes.js';
import { startScene } from './state.js';

function foundFirst(G, n) {
  G.found = new Set(SCENES[G.sceneIdx].diffs.slice(0, n).map((d) => d.id));
}

function fillResults(G, grades, mistakes) {
  G.results = SCENES.map((s, i) => ({
    stop: s.stop, title: s.title, found: 9, total: 9,
    mistakes: mistakes[i], timeLeft: 42 - i * 3, grade: grades[i],
    timeBonus: 420, cleanBonus: mistakes[i] === 0 ? 500 : 0, pct: 1,
  }));
}

export function applyShot(G, name) {
  if (name === 'cover') {
    G.tools = new Set(['loupe', 'blink', 'lantern', 'timetable']);
    G.blinkCharges = 4;
    G.hintCharges = 3;
    fillResults(G, ['S', 'A', 'S', 'B', 'A', 'S', 'S'], [0, 1, 0, 2, 1, 0, 0]);
    G.results = G.results.slice(0, 5);
    startScene(G, 5);
    foundFirst(G, 5);
    G.combo = 5;
    G.bestCombo = 5;
    G.score = 12450;
    G.kopi = 9;
    G.timeLeft = 64;
    G.cursor = { x: 330, y: 96 };
    G.mouse = { x: 986, y: 184, panel: 1, px: 330, py: 96 };
    G.message = 'Found: life ring stripes turned blue';
    G.messageUntil = 9999;
  } else if (name === 'dining') {
    G.tools = new Set(['lantern']);
    G.hintCharges = 2;
    fillResults(G, ['S', 'A', 'S', 'B', 'A', 'S', 'S'], [0, 1, 0, 2, 1, 0, 0]);
    G.results = G.results.slice(0, 1);
    startScene(G, 1);
    foundFirst(G, 4);
    G.combo = 4;
    G.bestCombo = 4;
    G.score = 3680;
    G.kopi = 7;
    G.timeLeft = 88;
    G.cursor = { x: 502, y: 88 };
    G.mouse = { x: 1158, y: 176, panel: 1, px: 502, py: 88 };
  } else if (name === 'draft') {
    G.tools = new Set(['lantern', 'kopi']);
    G.hintCharges = 3;
    G.kopi = 11;
    G.score = 8940;
    G.bestCombo = 5;
    fillResults(G, ['S', 'A', 'S', 'B', 'A', 'S', 'S'], [0, 1, 0, 2, 1, 0, 0]);
    G.results = G.results.slice(0, 4);
    G.sceneIdx = 4;
    G.draftOptions = ['loupe', 'shield', 'blink'].map(
      (id) => TOOL_POOL.find((t) => t.id === id),
    );
    G.screen = 'draft';
  } else if (name === 'debrief') {
    G.tools = new Set(['loupe', 'blink', 'lantern', 'shield', 'timetable', 'combo']);
    G.score = 21740;
    G.bestCombo = 8;
    G.kopi = 14;
    fillResults(G, ['S', 'A', 'S', 'B', 'A', 'S', 'S'], [0, 1, 0, 2, 1, 0, 0]);
    G.sceneIdx = 6;
    G.screen = 'debrief';
  }
  G.t = 12.5;
}

// shots.js — deterministic screenshot states (?shot=cover|dining|baggage|
// dawn|draft|debrief). The four submitted screenshots are all real hunt
// states: cover is the ferry at stop 6 with five gold rings and four still
// to find; dining is stop 2; baggage stop 4; dawn the stop-7 finale. Each
// carries only the tools a player could honestly have drafted by that stop
// (one pick after each cleared stop), a spread of found rings, and several
// differences still unfound. draft/debrief remain reachable states.

import { SCENES, TOOL_POOL } from './scenes.js';
import { startScene } from './state.js';

function foundIds(G, ids) {
  G.found = new Set(ids);
}

function fillResults(G, grades, mistakes) {
  G.results = SCENES.map((s, i) => ({
    stop: s.stop, title: s.title, found: 9, total: 9,
    mistakes: mistakes[i], timeLeft: 42 - i * 3, grade: grades[i],
    timeBonus: 420, cleanBonus: mistakes[i] === 0 ? 500 : 0, pct: 1,
  }));
}

const GRADES = ['S', 'A', 'S', 'B', 'A', 'S', 'S'];
const MISTAKES = [0, 1, 0, 2, 1, 0, 0];

export function applyShot(G, name) {
  if (name === 'cover') {
    // stop 6: five drafts behind the player
    G.tools = new Set(['loupe', 'blink', 'lantern', 'timetable', 'shield']);
    G.blinkCharges = 4;
    G.hintCharges = 3;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 5);
    startScene(G, 5);
    foundIds(G, ['lifering', 'beam', 'gull', 'flag', 'buoy']);
    G.combo = 5;
    G.bestCombo = 5;
    G.score = 12450;
    G.kopi = 9;
    G.timeLeft = 64;
    G.cursor = { x: 250, y: 150 };
    G.mouse = { x: 906, y: 238, panel: 1, px: 250, py: 150 };
    G.message = 'Found: life ring stripes turned blue · 4 left';
    G.messageUntil = 9999;
  } else if (name === 'dining') {
    // stop 2: one draft so far (the lantern)
    G.tools = new Set(['lantern']);
    G.hintCharges = 4;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 1);
    startScene(G, 1);
    foundIds(G, ['menu', 'curtain', 'egg', 'flower']);
    G.combo = 4;
    G.bestCombo = 4;
    G.score = 3680;
    G.kopi = 7;
    G.timeLeft = 88;
    G.cursor = { x: 200, y: 240 };
    G.mouse = { x: 856, y: 328, panel: 1, px: 200, py: 240 };
    G.message = 'Found: table flower turned violet · 5 left';
    G.messageUntil = 9999;
  } else if (name === 'baggage') {
    // stop 4: three drafts (lantern, blink, loupe), one strike taken
    G.tools = new Set(['lantern', 'blink', 'loupe']);
    G.blinkCharges = 5;
    G.hintCharges = 4;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 3);
    startScene(G, 3);
    foundIds(G, ['label', 'lantern', 'bell', 'rope', 'scale', 'sacks']);
    G.combo = 6;
    G.bestCombo = 6;
    G.strikes = 1;
    G.mistakes = 1;
    G.score = 9840;
    G.kopi = 12;
    G.timeLeft = 71;
    G.cursor = { x: 250, y: 200 };
    G.mouse = { x: 906, y: 288, panel: 1, px: 250, py: 200 };
    G.message = 'Found: cat lost its bell · 3 left';
    G.messageUntil = 9999;
  } else if (name === 'dawn') {
    // stop 7 finale: six drafts, whistle combo capping at x8
    G.tools = new Set(['loupe', 'blink', 'lantern', 'timetable', 'shield', 'combo']);
    G.blinkCharges = 3;
    G.hintCharges = 2;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 6);
    startScene(G, 6);
    foundIds(G, ['smoke', 'palm', 'headlamp', 'scarf2', 'farmerhat', 'birds']);
    G.combo = 12;
    G.bestCombo = 12;
    G.score = 19860;
    G.kopi = 16;
    G.timeLeft = 58;
    G.cursor = { x: 150, y: 220 };
    G.mouse = { x: 806, y: 308, panel: 1, px: 150, py: 220 };
    G.message = 'Found: one dawn bird is missing · 3 left';
    G.messageUntil = 9999;
  } else if (name === 'draft') {
    G.tools = new Set(['lantern', 'kopi']);
    G.hintCharges = 3;
    G.kopi = 11;
    G.score = 8940;
    G.bestCombo = 5;
    fillResults(G, GRADES, MISTAKES);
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
    fillResults(G, GRADES, MISTAKES);
    G.sceneIdx = 6;
    G.screen = 'debrief';
  }
  G.t = 12.5;
}

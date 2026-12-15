// shots.js — deterministic screenshot states (?shot=cover|ferry|dining|
// baggage|draft|debrief). The four submitted screenshots are all real hunt
// states at 15 differences a stop: cover is the dawn finale (stop 7) under
// the Conductor's Gambit with ten gold rings and five still to find; ferry
// is stop 6, dining stop 2, baggage stop 4. Each carries only the tools a
// player could honestly have drafted by that stop (one pick after each
// cleared stop), the contract wagered for the stop, a spread of found rings
// across the tell kinds, and several differences still unfound.
// draft/debrief remain reachable states.

import { SCENES, TOOL_POOL, CONTRACTS } from './scenes.js';
import { startScene } from './state.js';

function foundIds(G, ids) {
  G.found = new Set(ids);
  G.findsThisStop = ids.length;
}

function fillResults(G, grades, mistakes) {
  G.results = SCENES.map((s, i) => ({
    stop: s.stop, title: s.title, found: 15, total: 15,
    mistakes: mistakes[i], timeLeft: 58 - i * 4, grade: grades[i],
    timeBonus: 580, cleanBonus: mistakes[i] === 0 ? 500 : 0, pct: 1,
  }));
}

const GRADES = ['S', 'A', 'S', 'B', 'A', 'S', 'S'];
const MISTAKES = [0, 1, 0, 2, 1, 0, 0];
const [PORTER, INSPECTOR, GAMBIT] = CONTRACTS;

export function applyShot(G, name) {
  if (name === 'cover') {
    // stop 7 finale: six drafts, whistle combo capping at x8, gambit wagered
    G.tools = new Set(['loupe', 'blink', 'lantern', 'timetable', 'shield', 'combo']);
    G.blinkCharges = 3;
    G.hintCharges = 2;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 6);
    startScene(G, 6, GAMBIT);
    foundIds(G, ['smoke', 'palm', 'headlamp', 'scarf2', 'farmerhat', 'birds',
      'x-sign', 'x-lantern', 'x-pennant', 'signarrow']);
    G.combo = 12;
    G.bestCombo = 12;
    G.score = 34180;
    G.kopi = 18;
    G.timeLeft = 64;
    G.cursor = { x: 150, y: 220 };
    G.mouse = { x: 806, y: 308, panel: 1, px: 150, py: 220 };
    G.message = 'Found (WORDS): road sign reads KETAPANG 21 KM · 5 left';
    G.messageUntil = 9999;
  } else if (name === 'ferry') {
    // stop 6: five drafts behind the player, inspector's wager
    G.tools = new Set(['loupe', 'blink', 'lantern', 'timetable', 'punch']);
    G.blinkCharges = 4;
    G.hintCharges = 3;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 5);
    startScene(G, 5, INSPECTOR);
    foundIds(G, ['lifering', 'beam', 'gull', 'flag', 'buoy', 'windows',
      'x-sign', 'x-pennant', 'x-clock']);
    G.combo = 5;
    G.bestCombo = 5;
    G.score = 21450;
    G.kopi = 11;
    G.timeLeft = 78;
    G.cursor = { x: 250, y: 150 };
    G.mouse = { x: 906, y: 238, panel: 1, px: 250, py: 150 };
    G.message = 'Found (COLOUR): life ring stripes turned blue · 6 left';
    G.messageUntil = 9999;
  } else if (name === 'dining') {
    // stop 2: one draft so far (the lantern), porter's promise
    G.tools = new Set(['lantern']);
    G.hintCharges = 4;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 1);
    startScene(G, 1, PORTER);
    foundIds(G, ['menu', 'curtain', 'egg', 'flower', 'shade', 'picture',
      'x-clock', 'x-lantern']);
    G.combo = 4;
    G.bestCombo = 4;
    G.score = 5240;
    G.kopi = 8;
    G.timeLeft = 118;
    G.cursor = { x: 200, y: 240 };
    G.mouse = { x: 856, y: 328, panel: 1, px: 200, py: 240 };
    G.message = 'Found (DARK): hanging lantern is dark · 7 left';
    G.messageUntil = 9999;
  } else if (name === 'baggage') {
    // stop 4: three drafts (lantern, blink, glasses), one strike taken
    G.tools = new Set(['lantern', 'blink', 'glasses']);
    G.blinkCharges = 5;
    G.hintCharges = 4;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 3);
    startScene(G, 3, INSPECTOR);
    foundIds(G, ['label', 'lantern', 'bell', 'rope', 'scale', 'sacks',
      'x-sign', 'x-bottles', 'arrow']);
    G.combo = 6;
    G.bestCombo = 6;
    G.strikes = 1;
    G.mistakes = 1;
    G.score = 14960;
    G.kopi = 13;
    G.timeLeft = 84;
    G.cursor = { x: 250, y: 200 };
    G.mouse = { x: 906, y: 288, panel: 1, px: 250, py: 200 };
    G.message = 'Found (VANISHED): cat lost its bell · 6 left';
    G.messageUntil = 9999;
  } else if (name === 'intro') {
    G.sceneIdx = 0;
    G.screen = 'intro';
  } else if (name === 'draft') {
    G.tools = new Set(['lantern', 'kopi']);
    G.hintCharges = 3;
    G.kopi = 14;
    G.score = 12840;
    G.bestCombo = 5;
    fillResults(G, GRADES, MISTAKES);
    G.results = G.results.slice(0, 4);
    G.sceneIdx = 4;
    G.draftOptions = ['punch', 'glasses', 'blink'].map(
      (id) => TOOL_POOL.find((t) => t.id === id),
    );
    G.screen = 'draft';
  } else if (name === 'debrief') {
    G.tools = new Set(['loupe', 'blink', 'lantern', 'shield', 'timetable', 'combo']);
    G.score = 36820;
    G.bestCombo = 8;
    G.kopi = 16;
    fillResults(G, GRADES, MISTAKES);
    G.sceneIdx = 6;
    G.screen = 'debrief';
  }
  G.t = 12.5;
}

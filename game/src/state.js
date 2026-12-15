// state.js — campaign state and rules: score, combo, kopi economy, tools,
// strikes, the pick-1-of-3 draft between stops, grades and the debrief log.
// Balance rationale: a find pays 100 x combo (combo +1 per find, cap x5, x8
// with Whistle Combo); a wrong click costs 8 seconds and a strike (3 strikes
// ends the stop) because time, not lives, is the pressure on a night train;
// finds earn 1 kopi bean, a lantern hint costs 3 beans or one hint charge,
// so a careful player can always afford roughly one hint per three finds.

import { SCENES, TOOL_POOL } from './scenes.js';

export function newCampaign() {
  return {
    screen: 'title',
    sceneIdx: 0,
    found: new Set(),
    mistakes: 0,
    strikes: 0,
    timeLeft: SCENES[0].seconds,
    score: 0,
    combo: 0,
    bestCombo: 0,
    kopi: 3,
    tools: new Set(),
    blinkCharges: 0,
    hintCharges: 2,
    shieldUsed: false,
    draftOptions: [],
    results: [],
    cursor: { x: 300, y: 260 },
    mouse: { x: 640, y: 360, panel: -1, px: 300, py: 260 },
    loupeOn: false,
    blinkHeld: false,
    hintPulse: null,
    floats: [],
    rings: [],
    shake: 0,
    paused: false,
    muted: false,
    t: 0,
    message: '',
    messageUntil: 0,
    seed: 1,
  };
}

export function scene(G) {
  return SCENES[G.sceneIdx];
}

export function comboCap(G) {
  return G.tools.has('combo') ? 8 : 5;
}

export function comboMultiplier(G) {
  return Math.max(1, Math.min(comboCap(G), G.combo));
}

export function startScene(G, idx) {
  G.sceneIdx = idx;
  G.found = new Set();
  G.mistakes = 0;
  G.strikes = 0;
  G.shieldUsed = false;
  G.combo = 0;
  G.timeLeft = SCENES[idx].seconds + (G.tools.has('timetable') ? 25 : 0);
  G.hintPulse = null;
  G.screen = 'hunt';
}

// Returns 'found' | 'already' | 'wrong'. Coordinates are panel-local.
export function markAt(G, x, y) {
  const s = scene(G);
  for (const d of s.diffs) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 6) {
      if (G.found.has(d.id)) return { kind: 'already', diff: d };
      G.found.add(d.id);
      G.combo += G.tools.has('combo') ? 2 : 1;
      G.bestCombo = Math.max(G.bestCombo, G.combo);
      const gain = 100 * comboMultiplier(G);
      G.score += gain;
      G.kopi += 1;
      return { kind: 'found', diff: d, gain };
    }
  }
  // wrong click: time and a strike; Second Tea forgives the first strike
  // of each stop and keeps the combo alive.
  G.mistakes += 1;
  const forgiven = G.tools.has('shield') && !G.shieldUsed;
  if (forgiven) G.shieldUsed = true;
  else G.strikes += 1;
  if (!G.tools.has('shield')) G.combo = 0;
  G.timeLeft = Math.max(0, G.timeLeft - (G.tools.has('steady') ? 4 : 8));
  return { kind: 'wrong', forgiven };
}

export function useHint(G) {
  const s = scene(G);
  const left = s.diffs.filter((d) => !G.found.has(d.id));
  if (!left.length) return null;
  if (G.hintCharges > 0) G.hintCharges -= 1;
  else if (G.kopi >= 3) G.kopi -= 3;
  else return null;
  const d = left[Math.floor(Math.random() * left.length)];
  G.hintPulse = { diff: d, until: G.t + 2.2 };
  return d;
}

export function sceneComplete(G) {
  return G.found.size >= scene(G).diffs.length;
}

export function finishScene(G, cleared) {
  const s = scene(G);
  const timeBonus = cleared ? Math.round(G.timeLeft) * 10 : 0;
  const cleanBonus = cleared && G.mistakes === 0 ? 500 : 0;
  G.score += timeBonus + cleanBonus;
  const pct = G.found.size / s.diffs.length;
  const grade = !cleared ? '—'
    : G.mistakes === 0 && G.timeLeft > s.seconds * 0.35 ? 'S'
    : G.mistakes <= 1 ? 'A'
    : G.mistakes <= 3 ? 'B' : 'C';
  const result = {
    stop: s.stop, title: s.title, found: G.found.size, total: s.diffs.length,
    mistakes: G.mistakes, timeLeft: Math.round(G.timeLeft), grade,
    timeBonus, cleanBonus, pct,
  };
  G.results[G.sceneIdx] = result;
  return result;
}

// Draft: three distinct tools the player does not own yet (Wide Loupe only
// once the Loupe is owned); owned consumables can reappear as refills.
export function rollDraft(G) {
  const pool = TOOL_POOL.filter((tool) => {
    if (tool.id === 'wide' && !G.tools.has('loupe')) return false;
    if (G.tools.has(tool.id) && !['lantern', 'kopi', 'blink'].includes(tool.id)) return false;
    return true;
  });
  const picks = [];
  const copy = [...pool];
  while (picks.length < 3 && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    picks.push(copy.splice(i, 1)[0]);
  }
  G.draftOptions = picks;
  return picks;
}

export function applyTool(G, tool) {
  G.tools.add(tool.id);
  if (tool.id === 'blink') G.blinkCharges += 6;
  if (tool.id === 'lantern') G.hintCharges += 3;
  if (tool.id === 'kopi') G.kopi += 6;
}

export function finalGrade(G) {
  const found = G.results.reduce((n, r) => n + (r ? r.found : 0), 0);
  const mistakes = G.results.reduce((n, r) => n + (r ? r.mistakes : 0), 0);
  if (found >= 63 && mistakes <= 3) return 'S — SUCCESSOR';
  if (found >= 58) return 'A — CONDUCTOR';
  if (found >= 48) return 'B — TICKET INSPECTOR';
  if (found >= 36) return 'C — PORTER';
  return 'D — PASSENGER';
}

export function totalFound(G) {
  return G.results.reduce((n, r) => n + (r ? r.found : 0), 0);
}

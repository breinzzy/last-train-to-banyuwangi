// hud.js — everything the player reads: twin panels with found markers, the
// remaining counter, the tell ledger (unfound remainder per kind), the
// contract wagered for this stop, departure timer, combo and kopi economy,
// tool buttons, and the title / witness / contract / draft / debrief
// screens. The cover frame is this file's hunt screen: both pictures, gold
// rings on finds, several still unfound, and the counter of how many
// remain, all readable at a glance.

import { PANEL_W, PANEL_H, roundRect, glow, text, shade } from './paint.js';
import { SCENES, TOTAL_DIFFS, RARITY_COLORS, CONTRACTS, TELL_KINDS } from './scenes.js';
import { scene, comboMultiplier, contractOf, strikeLimit, tellLedger } from './state.js';
import { paintExtraDetails } from './art-details.js';
import { paintGambir, paintFerry, paintDawn } from './art-stations.js';
import { paintDining, paintSleeper, paintBaggage, paintCab } from './art-cars.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_L = { x: 24, y: 88 };
export const PANEL_R = { x: 656, y: 88 };

const PAINTERS = {
  gambir: paintGambir, dining: paintDining, sleeper: paintSleeper,
  baggage: paintBaggage, cab: paintCab, ferry: paintFerry, dawn: paintDawn,
};

export function painterFor(id) {
  return PAINTERS[id];
}

const INK = '#f7ead0';
const GOLD = '#e8c85a';
const PANEL_BG = '#141b38';

function backdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#1b2450');
  g.addColorStop(0.55, '#141b38');
  g.addColorStop(1, '#0b1026');
  c.fillStyle = g;
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  // faint route line across the top
  c.strokeStyle = 'rgba(232,200,90,0.16)';
  c.lineWidth = 2;
  c.setLineDash([2, 9]);
  c.beginPath();
  c.moveTo(0, 84);
  c.lineTo(VIEW_W, 84);
  c.stroke();
  c.setLineDash([]);
}

function drawPanel(c, G, origin, altered) {
  const s = scene(G);
  const paint = PAINTERS[s.id];
  c.save();
  // frame + drop shadow
  c.shadowColor = 'rgba(0,0,0,0.6)';
  c.shadowBlur = 22;
  c.shadowOffsetY = 8;
  c.fillStyle = '#0e1430';
  roundRect(c, origin.x - 5, origin.y - 5, PANEL_W + 10, PANEL_H + 10, 14);
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  roundRect(c, origin.x, origin.y, PANEL_W, PANEL_H, 10);
  c.clip();
  c.translate(origin.x, origin.y);
  paint(c, altered ? () => true : () => false, G.t);
  paintExtraDetails(s.id, c, altered ? () => true : () => false);
  c.restore();
  c.strokeStyle = 'rgba(232,200,90,0.55)';
  c.lineWidth = 2.4;
  roundRect(c, origin.x - 5, origin.y - 5, PANEL_W + 10, PANEL_H + 10, 14);
  c.stroke();
}

function drawMarkers(c, G, origin) {
  const s = scene(G);
  let n = 0;
  for (const d of s.diffs) {
    if (!G.found.has(d.id)) continue;
    n += 1;
    const x = origin.x + d.x;
    const y = origin.y + d.y;
    const pulse = 1 + Math.sin(G.t * 4 + n) * 0.05;
    glow(c, x, y, d.r * 1.5, 'rgba(232,200,90,0.5)', 0.55);
    c.strokeStyle = GOLD;
    c.lineWidth = 4.4;
    c.beginPath();
    c.arc(x, y, d.r * 0.92 * pulse, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = 'rgba(20,16,8,0.65)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(x, y, d.r * 0.92 * pulse + 3.4, 0, Math.PI * 2);
    c.stroke();
    // number badge
    const bx = x + d.r * 0.72;
    const by = y - d.r * 0.72;
    c.fillStyle = GOLD;
    c.beginPath();
    c.arc(bx, by, 12, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#7a5a14';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(bx, by, 12, 0, Math.PI * 2);
    c.stroke();
    text(c, String(n), bx, by + 1, 15, '#3a2c08', 'center', 'Georgia, serif');
  }
  // hint pulse on one unfound difference
  if (G.hintPulse && G.t < G.hintPulse.until) {
    const d = G.hintPulse.diff;
    const x = origin.x + d.x;
    const y = origin.y + d.y;
    const phase = (G.t * 1.6) % 1;
    c.strokeStyle = `rgba(122,216,255,${1 - phase})`;
    c.lineWidth = 4;
    c.beginPath();
    c.arc(x, y, 18 + phase * 52, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = '#7ad8ff';
    c.beginPath();
    c.arc(x, y, 15, 0, Math.PI * 2);
    c.stroke();
  }
}

function drawLoupe(c, G) {
  if (!G.loupeOn || !G.tools.has('loupe') || G.mouse.panel < 0) return;
  const origin = G.mouse.panel === 0 ? PANEL_L : PANEL_R;
  const wide = G.tools.has('wide');
  const R = wide ? 118 : 82;
  const zoom = wide ? 2.6 : 2;
  const mx = G.mouse.x;
  const my = G.mouse.y;
  const s = scene(G);
  c.save();
  c.beginPath();
  c.arc(mx, my, R, 0, Math.PI * 2);
  c.clip();
  c.translate(mx, my);
  c.scale(zoom, zoom);
  c.translate(-G.mouse.px, -G.mouse.py);
  PAINTERS[s.id](c, G.mouse.panel === 1 ? () => true : () => false, G.t);
  paintExtraDetails(s.id, c, G.mouse.panel === 1 ? () => true : () => false);
  c.restore();
  c.strokeStyle = GOLD;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(mx, my, R, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = '#7a5a14';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(mx, my, R + 4, 0, Math.PI * 2);
  c.stroke();
  text(c, `${zoom.toFixed(1)}x`, mx, my + R - 16, 16, GOLD, 'center');
  void origin;
}

function drawCursor(c, G) {
  if (G.screen !== 'hunt') return;
  const x = PANEL_R.x + G.cursor.x;
  const y = PANEL_R.y + G.cursor.y;
  c.strokeStyle = 'rgba(247,234,208,0.9)';
  c.lineWidth = 2.2;
  c.beginPath();
  c.arc(x, y, 15, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.moveTo(x - 22, y); c.lineTo(x - 8, y);
  c.moveTo(x + 8, y); c.lineTo(x + 22, y);
  c.moveTo(x, y - 22); c.lineTo(x, y - 8);
  c.moveTo(x, y + 8); c.lineTo(x, y + 22);
  c.stroke();
}

function pips(c, G, x, y) {
  const s = scene(G);
  s.diffs.forEach((d, i) => {
    const px = x + i * 19;
    c.fillStyle = G.found.has(d.id) ? GOLD : 'rgba(247,234,208,0.18)';
    c.beginPath();
    c.arc(px, y, 7.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = G.found.has(d.id) ? '#7a5a14' : 'rgba(247,234,208,0.45)';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(px, y, 7.5, 0, Math.PI * 2);
    c.stroke();
    if (G.found.has(d.id)) text(c, '✓', px, y + 1, 11, '#3a2c08', 'center');
  });
}

function drawTopBar(c, G) {
  const s = scene(G);
  const left = s.diffs.length - G.found.size;
  // left: stop identity
  text(c, 'LAST TRAIN TO BANYUWANGI', 28, 24, 21, GOLD, 'left');
  text(c, `${s.stop} · ${s.clock}`, 28, 50, 19, INK, 'left', 'Georgia, serif', 'normal');
  // centre: the counter the brief demands, big
  c.fillStyle = 'rgba(232,200,90,0.12)';
  roundRect(c, 496, 8, 288, 66, 12);
  c.fill();
  c.strokeStyle = 'rgba(232,200,90,0.6)';
  c.lineWidth = 2;
  roundRect(c, 496, 8, 288, 66, 12);
  c.stroke();
  text(c, `${G.found.size} FOUND`, 640, 28, 19, '#9fd8a8', 'center');
  text(c, `${left} LEFT TO FIND`, 640, 56, 27, GOLD, 'center');
  pips(c, G, 38, 72);
  // right: departure timer, score, combo, kopi, strikes
  const secs = Math.max(0, Math.ceil(G.timeLeft));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');
  const danger = G.timeLeft < 20 && G.screen === 'hunt';
  text(c, `DEPARTS ${mm}:${ss}`, 1252, 26, 24, danger && Math.sin(G.t * 8) > 0 ? '#ff7a63' : INK, 'right');
  const total = s.seconds + (G.tools.has('timetable') ? 25 : 0) + contractOf(G).timeBonus;
  const frac = Math.max(0, Math.min(1, G.timeLeft / total));
  c.fillStyle = 'rgba(247,234,208,0.16)';
  roundRect(c, 1012, 44, 240, 11, 5);
  c.fill();
  c.fillStyle = danger ? '#ff5a4a' : frac < 0.35 ? '#e8a13c' : '#5ee08c';
  roundRect(c, 1012, 44, 240 * frac, 11, 5);
  c.fill();
  text(c, `SCORE ${G.score} · KOPI ${G.kopi}`, 1252, 68, 17, INK, 'right');
  const mult = comboMultiplier(G);
  if (G.combo > 0) {
    c.fillStyle = 'rgba(255,184,94,0.16)';
    roundRect(c, 800, 24, 104, 38, 10);
    c.fill();
    text(c, `COMBO x${mult}`, 852, 44, 19, '#ffb85e', 'center');
  }
  // strikes as crossed tickets
  for (let i = 0; i < strikeLimit(G); i++) {
    const x = 916 + i * 30;
    c.fillStyle = i < G.strikes ? '#c0392b' : 'rgba(247,234,208,0.14)';
    roundRect(c, x, 16, 24, 34, 4);
    c.fill();
    text(c, '✕', x + 12, 34, 17, i < G.strikes ? '#ffffff' : 'rgba(247,234,208,0.4)', 'center');
  }
  text(c, 'STRIKES', 916, 64, 12, 'rgba(247,234,208,0.6)', 'left');
}

// Tool buttons along the bottom; rects exported for click handling.
export const BUTTONS = [
  { id: 'hint', x: 24, y: 652, w: 202, h: 52 },
  { id: 'blink', x: 238, y: 652, w: 202, h: 52 },
  { id: 'loupe', x: 452, y: 652, w: 202, h: 52 },
  { id: 'pause', x: 1004, y: 652, w: 252, h: 52 },
];

function toolButton(c, btn, title, sub, enabled, active) {
  c.fillStyle = active ? 'rgba(232,200,90,0.3)' : enabled ? 'rgba(247,234,208,0.1)' : 'rgba(247,234,208,0.04)';
  roundRect(c, btn.x, btn.y, btn.w, btn.h, 10);
  c.fill();
  c.strokeStyle = active ? GOLD : enabled ? 'rgba(247,234,208,0.5)' : 'rgba(247,234,208,0.2)';
  c.lineWidth = 2;
  roundRect(c, btn.x, btn.y, btn.w, btn.h, 10);
  c.stroke();
  text(c, title, btn.x + btn.w / 2, btn.y + 19, btn.w < 220 ? 16 : 18, enabled ? INK : 'rgba(247,234,208,0.4)', 'center');
  text(c, sub, btn.x + btn.w / 2, btn.y + 39, 14, enabled ? 'rgba(247,234,208,0.75)' : 'rgba(247,234,208,0.35)', 'center', 'Georgia, serif', 'normal');
}

const TOOL_CODES = {
  loupe: 'LOUPE', blink: 'BLINK', lantern: 'LANTN', kopi: 'KOPI',
  timetable: 'TIME', shield: '2TEA', combo: 'WHIST',
  wide: 'WIDE', steady: 'STEDY', punch: 'PUNCH', glasses: 'GLASS', doublekopi: '2KOPI',
};

function drawBottomBar(c, G) {
  const s = scene(G);
  const contract = contractOf(G);
  text(c, `15 A STOP · 105 IN ALL · CLICK EITHER PICTURE · WRONG −${contract.wrongSeconds}s + STRIKE · ${contract.strikeLimit} STRIKES = TRAIN LEAVES`,
    640, 630, 20, INK, 'center');
  const hintSub = G.hintCharges > 0 ? `${G.hintCharges} lantern charges` : G.kopi >= 3 ? 'costs 3 kopi beans' : 'needs 3 kopi beans';
  toolButton(c, BUTTONS[0], 'LANTERN HINT  [H]', hintSub, G.hintCharges > 0 || G.kopi >= 3, false);
  const hasBlink = G.tools.has('blink');
  toolButton(c, BUTTONS[1], 'BLINK COMPARE  [hold B]',
    hasBlink ? `${G.blinkCharges} charges · flicker panels` : 'draft it between stops',
    hasBlink && G.blinkCharges > 0, G.blinkHeld);
  const hasLoupe = G.tools.has('loupe');
  toolButton(c, BUTTONS[2], 'CONDUCTOR LOUPE  [L]',
    hasLoupe ? (G.loupeOn ? 'on — follows your cursor' : 'off — press L') : 'draft it between stops',
    hasLoupe, G.loupeOn);
  // witness + the tools drafted so far, as chips, so the build is visible
  // in every hunt frame (and every screenshot)
  const ledger = tellLedger(G);
  const SHORT = { COLOUR: 'COL', VANISHED: 'VAN', WORDS: 'WRD', DARK: 'DRK', FLIPPED: 'FLP' };
  const ledgerText = TELL_KINDS
    .map((k) => `${SHORT[k]} ${ledger[k].total - ledger[k].found}`)
    .join(' · ');
  text(c, `TELLS LEFT: ${ledgerText}`, 666, 658, 13.5, '#9fd8a8', 'left');
  text(c, `${contract.name} x${contract.scoreMult} · tools (pool of 12):`, 666, 676, 13, GOLD, 'left');
  const owned = [...G.tools];
  if (!owned.length) {
    text(c, 'none yet — draft 1 of 3 after this stop', 666, 694, 13, 'rgba(247,234,208,0.6)', 'left', 'Georgia, serif', 'normal');
  } else {
    let chipX = 666;
    for (const id of owned.slice(0, 6)) {
      const label = TOOL_CODES[id] || id.toUpperCase();
      const w = label.length * 7.6 + 14;
      if (chipX + w > 996) break;
      c.fillStyle = 'rgba(232,200,90,0.18)';
      roundRect(c, chipX, 682, w, 22, 7);
      c.fill();
      c.strokeStyle = 'rgba(232,200,90,0.65)';
      c.lineWidth = 1.6;
      roundRect(c, chipX, 682, w, 22, 7);
      c.stroke();
      text(c, label, chipX + w / 2, 694, 12, '#f2d98c', 'center');
      chipX += w + 6;
    }
  }
  toolButton(c, BUTTONS[3], G.paused ? 'RESUME  [P]' : 'PAUSE  [P]', `stop ${G.sceneIdx + 1} of 7 · ${TOTAL_DIFFS} differences · 7 witnesses`, true, G.paused);
}

function drawFloats(c, G) {
  for (const f of G.floats) {
    const age = G.t - f.at;
    if (age > 1.4) continue;
    c.globalAlpha = 1 - age / 1.4;
    text(c, f.str, f.x, f.y - age * 44, 24, f.color, 'center');
  }
  c.globalAlpha = 1;
}

function card(c, x, y, w, h) {
  c.shadowColor = 'rgba(0,0,0,0.65)';
  c.shadowBlur = 30;
  c.shadowOffsetY = 10;
  c.fillStyle = 'rgba(16,22,48,0.96)';
  roundRect(c, x, y, w, h, 16);
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = 'rgba(232,200,90,0.7)';
  c.lineWidth = 2.4;
  roundRect(c, x, y, w, h, 16);
  c.stroke();
}

const ROUTE_LABELS = ['GAMBIR', 'DINING', 'SLEEPER', 'BAGGAGE', 'CAB', 'FERRY', 'DAWN'];
function routeLine(c, G, y, x0 = 170, x1 = 1110) {
  c.strokeStyle = 'rgba(232,200,90,0.5)';
  c.lineWidth = 3;
  c.setLineDash([3, 8]);
  c.beginPath();
  c.moveTo(x0, y);
  c.lineTo(x1, y);
  c.stroke();
  c.setLineDash([]);
  SCENES.forEach((s, i) => {
    const x = x0 + (i / 6) * (x1 - x0);
    const done = G.results[i] && G.results[i].found === s.diffs.length;
    const here = i === G.sceneIdx;
    c.fillStyle = done ? '#5ee08c' : here ? GOLD : 'rgba(247,234,208,0.25)';
    c.beginPath();
    c.arc(x, y, here ? 13 : 10, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#0b1026';
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(x, y, here ? 13 : 10, 0, Math.PI * 2);
    c.stroke();
    text(c, s.clock, x, y + 30, 15, here ? GOLD : 'rgba(247,234,208,0.7)', 'center');
    text(c, ROUTE_LABELS[i], x, y - 28, 14, 'rgba(247,234,208,0.85)', 'center');
  });
}

function drawTitle(c, G) {
  // twin preview panels behind the title card
  const keep = G.sceneIdx;
  G.sceneIdx = 0;
  drawPanel(c, G, PANEL_L, false);
  G.sceneIdx = 6;
  drawPanel(c, G, PANEL_R, true);
  G.sceneIdx = keep;
  c.fillStyle = 'rgba(8,10,28,0.55)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  card(c, 240, 92, 800, 500);
  text(c, 'LAST TRAIN', 640, 168, 72, INK, 'center');
  text(c, 'TO BANYUWANGI', 640, 240, 72, GOLD, 'center');
  text(c, '7 stops · 105 differences · 12 tools to draft · 3 contracts · 7 witnesses', 640, 288, 22, '#bcd4ff', 'center');
  text(c, '15 a stop · wager a contract · wrong click −8s · 3 strikes and he leaves', 640, 318, 20, '#ffb85e', 'center');
  text(c, 'Pak Wiryo vanished from the 21:40 out of Gambir, leaving two teas and a cap.', 640, 356, 20, INK, 'center', 'Georgia, serif', 'normal');
  text(c, 'At every stop, two pictures of the same place differ in 15 details.', 640, 386, 20, INK, 'center', 'Georgia, serif', 'normal');
  text(c, 'Between stops, draft 1 of 3 tools from a pool of 12: loupe, blink, lantern…', 640, 416, 20, INK, 'center', 'Georgia, serif', 'normal');
  routeLine(c, G, 486);
  const blink = Math.sin(G.t * 3.4) > -0.25;
  if (blink) text(c, 'PRESS ENTER — ALL ABOARD', 640, 556, 27, GOLD, 'center');
}

export const CONTRACT_CARDS = [0, 1, 2].map((i) => ({ x: 150 + i * 340, y: 570, w: 320, h: 108 }));

function drawIntro(c, G) {
  drawPanel(c, G, PANEL_L, false);
  drawPanel(c, G, PANEL_R, true);
  drawTopBar(c, G);
  card(c, 190, 420, 900, 128);
  const s = scene(G);
  text(c, s.stop, 640, 452, 26, GOLD, 'center');
  text(c, s.witness, 640, 480, 18, '#bcd4ff', 'center');
  wrapText(c, s.quote, 640, 508, 820, 19, INK);
  text(c, `Find 15 differences before departure — wager a contract:`, 640, 560, 18, INK, 'center');
  CONTRACTS.forEach((contract, i) => {
    const rect = CONTRACT_CARDS[i];
    const hover = G.mouse.x >= rect.x && G.mouse.x <= rect.x + rect.w
      && G.mouse.y >= rect.y && G.mouse.y <= rect.y + rect.h;
    c.fillStyle = hover ? 'rgba(232,200,90,0.28)' : 'rgba(16,22,48,0.94)';
    roundRect(c, rect.x, rect.y, rect.w, rect.h, 12);
    c.fill();
    c.strokeStyle = hover ? GOLD : 'rgba(232,200,90,0.55)';
    c.lineWidth = hover ? 3.4 : 2;
    roundRect(c, rect.x, rect.y, rect.w, rect.h, 12);
    c.stroke();
    text(c, `[${contract.key}] ${contract.name}`, rect.x + rect.w / 2, rect.y + 34, 19, GOLD, 'center');
    wrapText(c, contract.text, rect.x + rect.w / 2, rect.y + 66, rect.w - 28, 16, INK);
  });
}

function wrapText(c, str, x, y, maxW, px, color) {
  c.font = `italic ${px}px Georgia, serif`;
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if (c.measureText(`${line} ${w}`).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => text(c, l, x, y + i * (px + 7), px, color, 'center', 'Georgia, serif', 'italic'));
  return lines.length;
}

function drawClear(c, G) {
  const r = G.results[G.sceneIdx];
  const s = scene(G);
  card(c, 340, 168, 600, 384);
  text(c, 'STOP CLEARED', 640, 222, 40, '#5ee08c', 'center');
  text(c, `${s.stop} · grade ${r.grade}`, 640, 264, 22, INK, 'center');
  text(c, `15 / 15 found · ${r.mistakes} wrong clicks · ${r.timeLeft}s to spare`, 640, 300, 20, INK, 'center', 'Georgia, serif', 'normal');
  text(c, `time bonus +${r.timeBonus}${r.cleanBonus ? ` · clean sweep +${r.cleanBonus}` : ''}`, 640, 332, 20, GOLD, 'center');
  c.strokeStyle = 'rgba(232,200,90,0.4)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(420, 362);
  c.lineTo(860, 362);
  c.stroke();
  wrapText(c, s.clue, 640, 398, 520, 21, '#bcd4ff');
  text(c, G.sceneIdx >= 6 ? 'PRESS ENTER — THE CONDUCTOR’S LOG' : 'PRESS ENTER — DRAFT A TOOL', 640, 508, 22, GOLD, 'center');
}

function drawFailed(c, G) {
  const s = scene(G);
  card(c, 340, 196, 600, 328);
  text(c, 'THE TRAIN LEFT WITHOUT YOU', 640, 262, 34, '#ff7a63', 'center');
  text(c, `${s.stop} · ${G.found.size} of 15 found`, 640, 308, 22, INK, 'center');
  wrapText(c, 'The conductor would shake his head, pour another tea, and send you back to the platform. So does the game.', 640, 356, 500, 20, INK);
  text(c, 'PRESS ENTER — TRY THE STOP AGAIN', 640, 478, 22, GOLD, 'center');
}

const TOOL_ICONS = {
  loupe(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 6;
    c.beginPath(); c.arc(x - 8, y - 8, 24, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x + 10, y + 10); c.lineTo(x + 30, y + 30); c.stroke();
  },
  blink(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    roundRect(c, x - 38, y - 22, 32, 44, 5); c.stroke();
    roundRect(c, x + 6, y - 22, 32, 44, 5); c.stroke();
    c.fillStyle = col;
    c.beginPath(); c.arc(x - 22, y, 6, 0, Math.PI * 2); c.fill();
  },
  lantern(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    roundRect(c, x - 17, y - 24, 34, 48, 7); c.stroke();
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
  },
  kopi(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    roundRect(c, x - 24, y - 16, 42, 34, 6); c.stroke();
    c.beginPath(); c.arc(x + 26, y + 1, 11, -1.2, 1.2); c.stroke();
    c.beginPath(); c.moveTo(x - 8, y - 28); c.quadraticCurveTo(x - 14, y - 40, x - 6, y - 48); c.stroke();
  },
  clock(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, 28, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 18); c.stroke();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 13, y + 6); c.stroke();
  },
  tea(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath(); c.ellipse(x, y + 8, 26, 15, 0, 0, Math.PI); c.stroke();
    c.beginPath(); c.moveTo(x - 26, y + 8); c.lineTo(x + 26, y + 8); c.stroke();
    c.beginPath(); c.moveTo(x - 8, y - 8); c.quadraticCurveTo(x - 14, y - 22, x - 6, y - 34); c.stroke();
    c.beginPath(); c.moveTo(x + 10, y - 8); c.quadraticCurveTo(x + 4, y - 22, x + 12, y - 34); c.stroke();
  },
  whistle(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    roundRect(c, x - 32, y - 12, 44, 24, 10); c.stroke();
    c.beginPath(); c.arc(x + 22, y, 15, 0, Math.PI * 2); c.stroke();
    c.fillStyle = col;
    c.beginPath(); c.arc(x + 22, y, 5, 0, Math.PI * 2); c.fill();
  },
  wide(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 6;
    c.beginPath(); c.arc(x - 6, y - 6, 30, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x + 16, y + 16); c.lineTo(x + 34, y + 34); c.stroke();
  },
  punch(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    roundRect(c, x - 36, y - 20, 72, 40, 7); c.stroke();
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x - 24, y, 4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + 24, y, 4, 0, Math.PI * 2); c.fill();
  },
  glasses(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath(); c.arc(x - 22, y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(x + 22, y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x - 5, y - 4); c.quadraticCurveTo(x, y - 12, x + 5, y - 4); c.stroke();
    c.beginPath(); c.moveTo(x - 39, y - 6); c.lineTo(x - 48, y - 16); c.stroke();
    c.beginPath(); c.moveTo(x + 39, y - 6); c.lineTo(x + 48, y - 16); c.stroke();
  },
  hand(c, x, y, col) {
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x - 20, y + 28);
    c.lineTo(x - 20, y - 6);
    c.quadraticCurveTo(x - 20, y - 30, x - 6, y - 30);
    c.lineTo(x - 6, y - 12);
    c.quadraticCurveTo(x + 16, y - 26, x + 22, y - 6);
    c.quadraticCurveTo(x + 26, y + 18, x + 10, y + 28);
    c.closePath(); c.stroke();
  },
};

export const DRAFT_CARDS = [0, 1, 2].map((i) => ({ x: 110 + i * 370, y: 236, w: 330, h: 330 }));

function drawDraft(c, G) {
  text(c, 'THE TRAIN ROLLS ON — DRAFT ONE TOOL', 640, 74, 36, GOLD, 'center');
  text(c, `score ${G.score} · kopi ${G.kopi} beans · hints ${G.hintCharges} · best combo x${Math.max(1, Math.min(8, G.bestCombo))}`, 640, 116, 20, INK, 'center');
  routeLine(c, G, 172);
  G.draftOptions.forEach((tool, i) => {
    const cardRect = DRAFT_CARDS[i];
    const col = RARITY_COLORS[tool.rarity];
    const hover = G.mouse.x >= cardRect.x && G.mouse.x <= cardRect.x + cardRect.w
      && G.mouse.y >= cardRect.y && G.mouse.y <= cardRect.y + cardRect.h;
    c.shadowColor = 'rgba(0,0,0,0.6)';
    c.shadowBlur = hover ? 34 : 18;
    c.shadowOffsetY = 8;
    c.fillStyle = hover ? '#1d2a58' : '#141b38';
    roundRect(c, cardRect.x, cardRect.y, cardRect.w, cardRect.h, 16);
    c.fill();
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    c.strokeStyle = col;
    c.lineWidth = hover ? 4 : 2.6;
    roundRect(c, cardRect.x, cardRect.y, cardRect.w, cardRect.h, 16);
    c.stroke();
    text(c, tool.rarity, cardRect.x + cardRect.w / 2, cardRect.y + 36, 18, col, 'center');
    (TOOL_ICONS[tool.icon] || TOOL_ICONS.lantern)(c, cardRect.x + cardRect.w / 2, cardRect.y + 112, col);
    // Name and body are stacked from measured line counts so a 3-line body
    // (e.g. Second Tea's "…first strike each stop is forgiven") can never
    // run into the PRESS prompt pinned at the card foot.
    const nameLines = wrapText(c, tool.name, cardRect.x + cardRect.w / 2, cardRect.y + 176, cardRect.w - 36, 27, INK);
    wrapText(c, tool.text, cardRect.x + cardRect.w / 2,
      cardRect.y + 176 + nameLines * 34 + 16, cardRect.w - 44, 18, 'rgba(247,234,208,0.85)');
    text(c, `PRESS ${i + 1}`, cardRect.x + cardRect.w / 2, cardRect.y + cardRect.h - 26, 18, GOLD, 'center');
  });
  text(c, 'owned: ' + ([...G.tools].join(', ') || 'nothing yet — the first tool is free'), 640, 622, 18, 'rgba(247,234,208,0.75)', 'center');
}

function drawDebrief(c, G, finalGrade, totalFound) {
  card(c, 150, 36, 980, 648);
  text(c, 'THE CONDUCTOR’S LOG', 640, 88, 42, GOLD, 'center');
  text(c, 'Gambir 21:40 → Banyuwangi 05:12 · Pak Wiryo, found, training his successor', 640, 126, 19, '#bcd4ff', 'center');
  routeLine(c, G, 176, 240, 1040);
  SCENES.forEach((s, i) => {
    const r = G.results[i] || { found: 0, total: 15, mistakes: 0, grade: '—', timeLeft: 0 };
    const y = 232 + i * 44;
    text(c, s.stop, 196, y, 18, INK, 'left');
    // found bar
    c.fillStyle = 'rgba(247,234,208,0.14)';
    roundRect(c, 560, y - 10, 260, 20, 6);
    c.fill();
    c.fillStyle = r.found === 15 ? '#5ee08c' : '#e8a13c';
    roundRect(c, 560, y - 10, 260 * (r.found / 15), 20, 6);
    c.fill();
    text(c, `${r.found}/15`, 836, y, 18, INK, 'left');
    text(c, `${r.mistakes} wrong`, 896, y, 16, 'rgba(247,234,208,0.75)', 'left');
    text(c, r.grade, 1052, y, 26, r.grade === 'S' ? GOLD : INK, 'center');
  });
  c.strokeStyle = 'rgba(232,200,90,0.4)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(196, 552);
  c.lineTo(1084, 552);
  c.stroke();
  text(c, `${totalFound} of ${TOTAL_DIFFS} differences · score ${G.score} · best combo x${Math.max(1, Math.min(8, G.bestCombo))} · tools drafted ${G.tools.size}`,
    640, 586, 21, INK, 'center');
  // grade stamp
  c.save();
  c.translate(640, 636);
  c.rotate(-0.03);
  c.strokeStyle = GOLD;
  c.lineWidth = 3.4;
  roundRect(c, -230, -26, 460, 52, 10);
  c.stroke();
  text(c, finalGrade, 0, 2, 30, GOLD, 'center');
  c.restore();
}

export function drawGame(c, G, helpers) {
  backdrop(c);
  c.save();
  if (G.shake > 0) {
    const m = G.shake * 7;
    c.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
  }
  if (G.screen === 'title') {
    drawTitle(c, G);
  } else if (G.screen === 'intro') {
    drawIntro(c, G);
  } else if (G.screen === 'draft') {
    drawDraft(c, G);
  } else if (G.screen === 'debrief') {
    drawDebrief(c, G, helpers.finalGrade, helpers.totalFound);
  } else {
    const blinkActive = G.blinkHeld && G.tools.has('blink') && G.blinkCharges > 0
      && Math.floor(G.t * 5) % 2 === 0;
    drawPanel(c, G, PANEL_L, false);
    drawPanel(c, G, PANEL_R, !blinkActive);
    drawMarkers(c, G, PANEL_L);
    drawMarkers(c, G, PANEL_R);
    drawCursor(c, G);
    drawLoupe(c, G);
    drawTopBar(c, G);
    drawBottomBar(c, G);
    drawFloats(c, G);
    if (G.message && G.t < G.messageUntil) {
      c.fillStyle = 'rgba(11,16,38,0.88)';
      const w = Math.max(360, G.message.length * 11.5);
      roundRect(c, 640 - w / 2, 616 - 54, w, 44, 10);
      c.fill();
      c.strokeStyle = 'rgba(232,200,90,0.6)';
      c.lineWidth = 2;
      roundRect(c, 640 - w / 2, 616 - 54, w, 44, 10);
      c.stroke();
      text(c, G.message, 640, 616 - 31, 20, INK, 'center');
    }
    if (G.screen === 'clear') drawClear(c, G);
    if (G.screen === 'failed') drawFailed(c, G);
    if (G.paused && G.screen === 'hunt') {
      c.fillStyle = 'rgba(8,10,28,0.62)';
      c.fillRect(0, 0, VIEW_W, VIEW_H);
      text(c, 'PAUSED — THE TRAIN WAITS', 640, 340, 44, GOLD, 'center');
      text(c, 'press P to roll on', 640, 392, 22, INK, 'center');
    }
  }
  c.restore();
  void shade;
}

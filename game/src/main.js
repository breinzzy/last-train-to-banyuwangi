// main.js — boot, the game loop, and the actions input.js calls: marking a
// difference, hints, blink-compare charges, the draft, screen flow from
// title through seven stops to the conductor's log. Also the test hooks
// (render_game_to_text, advanceTime) and ?shot= / ?debug=1 screenshot modes.

import { SCENES, CONTRACTS } from './scenes.js';
import {
  newCampaign, scene, startScene, markAt, useHint, sceneComplete,
  finishScene, rollDraft, applyTool, finalGrade, totalFound,
  contractOf, strikeLimit, tellLedger,
} from './state.js';
import { drawGame, PANEL_L, PANEL_R, VIEW_W, VIEW_H } from './hud.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import {
  ensureAudio, setMuted, sfxFind, sfxWrong, sfxHint, sfxWhistle, sfxDraft,
  sfxTick, startClack, stopClack,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const G = newCampaign();
let blinkUntil = 0;
let lastTickSecond = -1;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function say(str, seconds = 2.6) {
  G.message = str;
  G.messageUntil = G.t + seconds;
}

function floatAt(panel, x, y, str, color) {
  const origin = panel === 0 ? PANEL_L : PANEL_R;
  G.floats.push({ x: origin.x + x, y: origin.y + y - 18, str, color, at: G.t });
}

const actions = {
  anyInput() {
    ensureAudio(G.muted);
    if (G.screen === 'hunt') startClack();
  },
  advance() {
    if (G.screen === 'title') {
      G.sceneIdx = 0;
      G.screen = 'intro';
    } else if (G.screen === 'intro') {
      startScene(G, G.sceneIdx, CONTRACTS[0]);
      startClack();
    } else if (G.screen === 'clear') {
      if (G.sceneIdx >= SCENES.length - 1) {
        G.screen = 'debrief';
        stopClack();
      } else {
        rollDraft(G);
        G.screen = 'draft';
      }
    } else if (G.screen === 'failed') {
      G.screen = 'intro';
    } else if (G.screen === 'debrief') {
      const fresh = newCampaign();
      Object.assign(G, fresh);
    }
  },
  mark(panel, x, y) {
    if (G.screen !== 'hunt' || G.paused) return;
    const res = markAt(G, x, y);
    if (res.kind === 'found') {
      sfxFind(G.combo);
      floatAt(panel, res.diff.x, res.diff.y, `+${res.gain}`, '#e8c85a');
      say(`Found (${res.diff.kind}): ${res.diff.label}  ·  ${scene(G).diffs.length - G.found.size} left${res.punched ? '  ·  ticket punched +10s' : ''}`);
      if (sceneComplete(G)) {
        finishScene(G, true);
        G.screen = 'clear';
        sfxWhistle();
        stopClack();
      }
    } else if (res.kind === 'already') {
      say('Already ringed — that one is found.');
    } else {
      sfxWrong();
      G.shake = 1;
      floatAt(panel, x, y, res.forgiven ? 'FORGIVEN' : `−${res.wrongSeconds}s`, '#ff7a63');
      say(res.forgiven
        ? 'Second Tea: the strike is forgiven, combo kept.'
        : `No difference there. Strike ${G.strikes} of ${strikeLimit(G)}.`);
      if (G.strikes >= strikeLimit(G) || G.timeLeft <= 0) failStop();
    }
  },
  button(id) {
    if (id === 'pause') {
      if (G.screen === 'hunt') G.paused = !G.paused;
      return;
    }
    if (G.screen !== 'hunt' || G.paused) return;
    if (id === 'hint') {
      const d = useHint(G);
      if (d) {
        sfxHint();
        say('The lantern rings one unfound difference…');
      } else {
        say('No hint charges and not enough kopi beans (3).');
      }
    } else if (id === 'loupe') {
      if (G.tools.has('loupe')) G.loupeOn = !G.loupeOn;
      else say('Draft the Conductor Loupe between stops first.');
    } else if (id === 'blink') {
      actions.blinkStart();
      setTimeout(() => actions.blinkStop(), 1600);
    }
  },
  blinkStart() {
    if (G.screen !== 'hunt' || G.paused) return;
    if (!G.tools.has('blink')) {
      say('Draft Blink Compare between stops first.');
      return;
    }
    if (G.blinkCharges <= 0) {
      say('Blink Compare is out of charges.');
      return;
    }
    if (!G.blinkHeld) {
      G.blinkCharges -= 1;
      blinkUntil = G.t + 3;
    }
    G.blinkHeld = true;
  },
  blinkStop() {
    G.blinkHeld = false;
  },
  contractPick(i) {
    if (G.screen !== 'intro') return;
    startScene(G, G.sceneIdx, CONTRACTS[i] || CONTRACTS[0]);
    say(`${contractOf(G).name} wagered — ${contractOf(G).text}.`, 3.2);
    startClack();
  },
  draftPick(i) {
    const tool = G.draftOptions[i];
    if (!tool) return;
    applyTool(G, tool);
    sfxDraft();
    G.sceneIdx += 1;
    G.screen = 'intro';
  },
  mute() {
    G.muted = !G.muted;
    setMuted(G.muted);
    say(G.muted ? 'Sound off.' : 'Sound on.');
  },
};

function failStop() {
  finishScene(G, false);
  G.screen = 'failed';
  stopClack();
}

function update(dt) {
  G.t += dt;
  G.shake = Math.max(0, G.shake - dt * 3.2);
  G.floats = G.floats.filter((f) => G.t - f.at < 1.5);
  if (G.blinkHeld && G.t > blinkUntil) G.blinkHeld = false;
  if (G.screen === 'hunt' && !G.paused && !params.has('shot')) {
    G.timeLeft -= dt;
    const secs = Math.ceil(G.timeLeft);
    if (secs <= 5 && secs > 0 && secs !== lastTickSecond) {
      lastTickSecond = secs;
      sfxTick();
    }
    if (G.timeLeft <= 0) {
      G.timeLeft = 0;
      failStop();
    }
  }
}

function render() {
  drawGame(ctx, G, { finalGrade: finalGrade(G), totalFound: totalFound(G) });
  if (params.has('debug')) {
    // verification overlay: every difference ringed in red on both panels
    ctx.strokeStyle = 'rgba(255,60,60,0.95)';
    ctx.lineWidth = 2.4;
    for (const origin of [PANEL_L, PANEL_R]) {
      for (const d of scene(G).diffs) {
        ctx.beginPath();
        ctx.arc(origin.x + d.x, origin.y + d.y, d.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}

attachInput(canvas, G, actions);

if (params.has('shot')) {
  applyShot(G, params.get('shot'));
  render();
} else if (params.has('scene')) {
  const idx = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('scene')) || 0));
  startScene(G, idx);
  if (params.has('found')) {
    const n = Number(params.get('found')) || 0;
    G.found = new Set(SCENES[idx].diffs.slice(0, n).map((d) => d.id));
  }
  render();
}
requestAnimationFrame(frame);

// Test hooks: play the game from text, step time deterministically.
window.render_game_to_text = () => JSON.stringify({
  screen: G.screen,
  stop: G.sceneIdx + 1,
  scene: scene(G).id,
  found: [...G.found],
  left: scene(G).diffs.length - G.found.size,
  timeLeft: Math.round(G.timeLeft),
  score: G.score,
  combo: G.combo,
  kopi: G.kopi,
  strikes: G.strikes,
  tools: [...G.tools],
  contract: contractOf(G).id,
  tellsLeft: Object.fromEntries(
    Object.entries(tellLedger(G)).map(([k, v]) => [k, v.total - v.found])),
  cursor: G.cursor,
  note: 'panel-local coordinates, 600x520, origin top-left of either picture',
});
window.advanceTime = (ms) => {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) update(1 / 60);
  render();
};
window.__game = G;
window.__actions = actions;

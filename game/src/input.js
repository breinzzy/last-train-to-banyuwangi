// input.js — mouse and keyboard: click either panel to mark a difference,
// arrows + Enter for keyboard marking on the right panel, H hint, hold B to
// blink-compare, L loupe, 1-3 contract wagers on the intro card and draft
// picks between stops, P pause, M mute.

import { PANEL_L, PANEL_R, BUTTONS, DRAFT_CARDS, CONTRACT_CARDS, VIEW_W, VIEW_H } from './hud.js';
import { PANEL_W, PANEL_H } from './paint.js';

export function attachInput(canvas, G, actions) {
  const toView = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((ev.clientY - rect.top) / rect.height) * VIEW_H,
    };
  };

  const panelAt = (x, y) => {
    for (const [i, o] of [PANEL_L, PANEL_R].entries()) {
      if (x >= o.x && x <= o.x + PANEL_W && y >= o.y && y <= o.y + PANEL_H) {
        return { panel: i, px: x - o.x, py: y - o.y };
      }
    }
    return { panel: -1, px: 0, py: 0 };
  };

  canvas.addEventListener('mousemove', (ev) => {
    const { x, y } = toView(ev);
    const hit = panelAt(x, y);
    G.mouse = { x, y, panel: hit.panel, px: hit.px, py: hit.py };
    if (hit.panel >= 0) G.cursor = { x: hit.px, y: hit.py };
  });

  canvas.addEventListener('mousedown', (ev) => {
    const { x, y } = toView(ev);
    actions.anyInput();
    if (G.screen === 'intro') {
      CONTRACT_CARDS.forEach((card, i) => {
        if (x >= card.x && x <= card.x + card.w && y >= card.y && y <= card.y + card.h) {
          actions.contractPick(i);
        }
      });
      return;
    }
    if (G.screen === 'draft') {
      DRAFT_CARDS.forEach((card, i) => {
        if (x >= card.x && x <= card.x + card.w && y >= card.y && y <= card.y + card.h) {
          actions.draftPick(i);
        }
      });
      return;
    }
    if (G.screen !== 'hunt' || G.paused) {
      actions.advance();
      return;
    }
    for (const btn of BUTTONS) {
      if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
        actions.button(btn.id);
        return;
      }
    }
    const hit = panelAt(x, y);
    if (hit.panel >= 0) actions.mark(hit.panel, hit.px, hit.py);
  });

  const held = new Set();
  window.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
    actions.anyInput();
    if (held.has(k)) return;
    held.add(k);
    const step = ev.shiftKey ? 6 : 18;
    if (k === 'arrowleft' || k === 'a') G.cursor.x = Math.max(0, G.cursor.x - step);
    else if (k === 'arrowright' || k === 'd') G.cursor.x = Math.min(PANEL_W, G.cursor.x + step);
    else if (k === 'arrowup' || k === 'w') G.cursor.y = Math.max(0, G.cursor.y - step);
    else if (k === 'arrowdown' || k === 's') G.cursor.y = Math.min(PANEL_H, G.cursor.y + step);
    else if (k === 'enter' || k === ' ') {
      if (G.screen === 'hunt' && !G.paused) actions.mark(1, G.cursor.x, G.cursor.y);
      else actions.advance();
    } else if (k === 'h') actions.button('hint');
    else if (k === 'b') actions.blinkStart();
    else if (k === 'l') actions.button('loupe');
    else if (k === 'p') actions.button('pause');
    else if (k === 'm') actions.mute();
    else if (['1', '2', '3'].includes(k) && G.screen === 'draft') actions.draftPick(Number(k) - 1);
    else if (['1', '2', '3'].includes(k) && G.screen === 'intro') actions.contractPick(Number(k) - 1);
  });

  window.addEventListener('keyup', (ev) => {
    const k = ev.key.toLowerCase();
    held.delete(k);
    if (k === 'b') actions.blinkStop();
  });
}

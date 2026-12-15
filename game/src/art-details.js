// art-details.js — the six cruel details added at every stop in v3, on top
// of the nine painted into each scene: 15 differences a stop, 105 in all.
// Each stop gets its own set dressing (a hanging sign, a cat on a cushion, a
// timetable board, a pennant, bottles, a clock…) drawn by the shared prop
// painters below at hand-placed spots, and exactly one thing about each prop
// changes on the right-hand panel: a word, a colour, a vanished cat, a dark
// lantern, a flipped pennant. altered(id) is true only on the right panel.

import {
  glow, shadowEllipse, roundRect, shadedBox, signBoard, cat,
  plantPot, shade, text,
} from './paint.js';

// A hanging enamel sign on two chains; the word on it changes.
export function hangingSign(c, x, y, w, word, bg) {
  c.strokeStyle = 'rgba(20,18,36,0.85)';
  c.lineWidth = 2.4;
  for (const dx of [-w / 2 + 12, w / 2 - 12]) {
    c.beginPath();
    c.moveTo(x + dx, y - 17);
    c.lineTo(x + dx * 0.55, y - 46);
    c.stroke();
  }
  signBoard(c, x - w / 2, y - 17, w, 34, word, bg, '#f7ead0', word.length > 9 ? 15 : 18);
}

// A sign on two posts (deck and roadside signs); the word on it changes.
export function postedSign(c, x, y, w, word, bg, postBottom) {
  c.strokeStyle = '#3a3428';
  c.lineWidth = 4;
  for (const dx of [-w / 2 + 14, w / 2 - 14]) {
    c.beginPath();
    c.moveTo(x + dx, y + 14);
    c.lineTo(x + dx, postBottom);
    c.stroke();
  }
  signBoard(c, x - w / 2, y - 17, w, 34, word, bg, '#f7ead0', word.length > 9 ? 15 : 18);
}

// A framed travel poster; the caption under the mountain changes.
export function travelPoster(c, x, y, caption, sun) {
  shadowEllipse(c, x, y + 40, 34, 6, 0.3);
  shadedBox(c, x - 29, y - 37, 58, 74, '#f2e4c4', '#fff6dc', '#c9b088', 3);
  const g = c.createLinearGradient(x, y - 32, x, y + 14);
  g.addColorStop(0, '#7ab8d8');
  g.addColorStop(1, '#f2a65a');
  c.fillStyle = g;
  c.fillRect(x - 23, y - 31, 46, 44);
  c.fillStyle = sun;
  c.beginPath(); c.arc(x + 11, y - 18, 7, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2e6e5e';
  c.beginPath();
  c.moveTo(x - 23, y + 13); c.lineTo(x - 4, y - 14); c.lineTo(x + 8, y + 13);
  c.closePath(); c.fill();
  c.fillStyle = '#3a5e8c';
  c.beginPath();
  c.moveTo(x - 2, y + 13); c.lineTo(x + 13, y - 8); c.lineTo(x + 23, y + 13);
  c.closePath(); c.fill();
  text(c, caption, x, y + 26, 13, '#5a4030', 'center');
}

// A cat asleep on a cushion — or, on the right panel, just the cushion.
export function catOnCushion(c, x, y, present, fur) {
  c.fillStyle = '#8c3a4a';
  c.beginPath(); c.ellipse(x, y + 16, 38, 11, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#a84a5e';
  c.beginPath(); c.ellipse(x, y + 12, 34, 9, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(247,234,208,0.5)';
  c.lineWidth = 1.6;
  c.beginPath(); c.ellipse(x, y + 12, 26, 6, 0, 0, Math.PI * 2); c.stroke();
  if (present) cat(c, x - 4, y + 10, 0.95, fur, false);
}

// A hanging lantern; on the right panel it has gone dark.
export function hangingLantern(c, x, y, lit) {
  c.strokeStyle = 'rgba(20,18,36,0.85)';
  c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(x, y - 26); c.lineTo(x, y - 52); c.stroke();
  if (lit) glow(c, x, y, 52, 'rgba(255,205,120,0.75)', 0.8);
  c.fillStyle = '#2c2c3c';
  roundRect(c, x - 13, y - 27, 26, 7, 3); c.fill();
  roundRect(c, x - 13, y + 20, 26, 7, 3); c.fill();
  const g = c.createLinearGradient(x, y - 20, x, y + 20);
  if (lit) { g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#f2a65a'); }
  else { g.addColorStop(0, '#4a5468'); g.addColorStop(1, '#2c3444'); }
  c.fillStyle = g;
  roundRect(c, x - 11, y - 20, 22, 40, 6); c.fill();
  c.strokeStyle = 'rgba(28,28,40,0.7)';
  c.lineWidth = 2;
  for (const dx of [-11, 0, 11]) {
    c.beginPath(); c.moveTo(x + dx, y - 20); c.lineTo(x + dx, y + 20); c.stroke();
  }
  c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x + 11, y); c.stroke();
}

// A suitcase with straps and a handle; its colour changes.
export function strappedSuitcase(c, x, y, body) {
  shadowEllipse(c, x, y + 28, 42, 7, 0.32);
  shadedBox(c, x - 38, y - 24, 76, 50, body, shade(body, 34), shade(body, -42), 7);
  c.strokeStyle = shade(body, -58);
  c.lineWidth = 3;
  roundRect(c, x - 38, y - 24, 76, 50, 7); c.stroke();
  c.fillStyle = 'rgba(60,38,20,0.75)';
  c.fillRect(x - 24, y - 24, 7, 50);
  c.fillRect(x + 17, y - 24, 7, 50);
  c.strokeStyle = '#4a3420';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x - 13, y - 24);
  c.quadraticCurveTo(x, y - 40, x + 13, y - 24);
  c.stroke();
  c.fillStyle = '#e8c85a';
  c.fillRect(x - 5, y - 4, 10, 9);
}

// A wall clock; the time it shows changes.
export function wallClock(c, x, y, hourAngle, minuteAngle) {
  shadowEllipse(c, x, y + 30, 28, 6, 0.3);
  c.fillStyle = '#8c6a2e';
  c.beginPath(); c.arc(x, y, 27, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f7ead0';
  c.beginPath(); c.arc(x, y, 22, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3a3428';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.arc(x + Math.sin(a) * 17, y - Math.cos(a) * 17, i % 3 === 0 ? 2.2 : 1.3, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = '#3a3428';
  c.lineCap = 'round';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + Math.sin(hourAngle) * 11, y - Math.cos(hourAngle) * 11);
  c.stroke();
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + Math.sin(minuteAngle) * 17, y - Math.cos(minuteAngle) * 17);
  c.stroke();
  c.fillStyle = '#c0392b';
  c.beginPath(); c.arc(x, y, 3, 0, Math.PI * 2); c.fill();
}

// A pennant on a pole; on the right panel it flies the other way.
export function pennantFlag(c, x, y, flipped, cloth) {
  c.strokeStyle = '#3a3428';
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(x, y - 44); c.lineTo(x, y + 46); c.stroke();
  c.fillStyle = '#e8c85a';
  c.beginPath(); c.arc(x, y - 47, 4.5, 0, Math.PI * 2); c.fill();
  const dir = flipped ? -1 : 1;
  const g = c.createLinearGradient(x, y - 42, x + dir * 52, y - 20);
  g.addColorStop(0, shade(cloth, 26));
  g.addColorStop(1, shade(cloth, -30));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x, y - 42);
  c.quadraticCurveTo(x + dir * 30, y - 38, x + dir * 54, y - 27);
  c.quadraticCurveTo(x + dir * 28, y - 20, x, y - 14);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(247,234,208,0.85)';
  c.beginPath(); c.arc(x + dir * 15, y - 28, 5, 0, Math.PI * 2); c.fill();
}

// Three bottles on a little shelf; the middle one changes colour or vanishes.
export function bottleShelf(c, x, y, middle) {
  shadowEllipse(c, x, y + 24, 46, 6, 0.28);
  c.fillStyle = '#5e4630';
  roundRect(c, x - 46, y + 16, 92, 7, 3); c.fill();
  c.fillStyle = '#3e2c1c';
  c.beginPath();
  c.moveTo(x - 38, y + 23); c.lineTo(x - 30, y + 23); c.lineTo(x - 38, y + 34);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(x + 38, y + 23); c.lineTo(x + 30, y + 23); c.lineTo(x + 38, y + 34);
  c.closePath(); c.fill();
  const bottle = (bx, colour, h) => {
    const g = c.createLinearGradient(bx - 8, y, bx + 8, y);
    g.addColorStop(0, shade(colour, 44));
    g.addColorStop(0.45, colour);
    g.addColorStop(1, shade(colour, -44));
    c.fillStyle = g;
    roundRect(c, bx - 8, y + 16 - h, 16, h, 4); c.fill();
    c.fillRect(bx - 3.5, y + 8 - h, 7, 10);
    c.fillStyle = '#e8c85a';
    c.fillRect(bx - 4, y + 4 - h, 8, 5);
    c.fillStyle = 'rgba(247,234,208,0.85)';
    c.fillRect(bx - 6, y + 2 - h / 2, 12, 11);
  };
  bottle(x - 28, '#3a7ab8', 34);
  if (middle) bottle(x, middle, 40);
  bottle(x + 28, '#2e8c6e', 30);
}

// A timetable board; one highlighted row reads differently.
export function timetableBoard(c, x, y, rowWord) {
  shadowEllipse(c, x, y + 40, 48, 7, 0.3);
  c.strokeStyle = '#3a3428';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x - 32, y + 30); c.lineTo(x - 32, y + 52);
  c.moveTo(x + 32, y + 30); c.lineTo(x + 32, y + 52);
  c.stroke();
  shadedBox(c, x - 46, y - 38, 92, 70, '#173a2e', '#2e5e4a', '#0e241c', 5);
  c.strokeStyle = 'rgba(232,200,90,0.8)';
  c.lineWidth = 2;
  roundRect(c, x - 41, y - 33, 82, 60, 4); c.stroke();
  text(c, 'JADWAL', x, y - 22, 14, '#e8c85a', 'center');
  const rows = ['21:40 GAMBIR', rowWord, '03:30 KETAPANG', '05:12 BANYUWANGI'];
  rows.forEach((row, i) => {
    const ry = y - 6 + i * 11;
    if (i === 1) {
      c.fillStyle = 'rgba(232,200,90,0.22)';
      c.fillRect(x - 38, ry - 6, 76, 11);
    }
    text(c, row, x, ry, 9.5, i === 1 ? '#ffd98a' : 'rgba(247,234,208,0.85)', 'center');
  });
}

// An umbrella in a stand; its canopy colour changes.
export function umbrellaStand(c, x, y, canopy) {
  shadowEllipse(c, x, y + 34, 26, 6, 0.3);
  c.strokeStyle = '#4a3420';
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(x + 6, y - 30); c.lineTo(x - 2, y + 26); c.stroke();
  const g = c.createLinearGradient(x - 30, y - 34, x + 34, y - 6);
  g.addColorStop(0, shade(canopy, 36));
  g.addColorStop(1, shade(canopy, -36));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - 32, y - 4);
  c.quadraticCurveTo(x - 26, y - 38, x + 4, y - 40);
  c.quadraticCurveTo(x + 30, y - 36, x + 34, y - 8);
  c.quadraticCurveTo(x + 18, y - 16, x + 2, y - 8);
  c.quadraticCurveTo(x - 16, y - 16, x - 32, y - 4);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(28,20,16,0.45)';
  c.lineWidth = 1.8;
  for (const dx of [-18, 0, 18]) {
    c.beginPath();
    c.moveTo(x + 4, y - 39);
    c.quadraticCurveTo(x + dx, y - 24, x + dx - 2, y - 9);
    c.stroke();
  }
  c.fillStyle = '#5e4630';
  c.beginPath();
  c.moveTo(x - 15, y + 6); c.lineTo(x + 13, y + 6);
  c.lineTo(x + 10, y + 34); c.lineTo(x - 12, y + 34);
  c.closePath(); c.fill();
  c.fillStyle = '#7a5c40';
  c.fillRect(x - 16, y + 2, 30, 6);
}

// A potted plant; its leaves change colour.
export function cornerPlant(c, x, y, leaf) {
  plantPot(c, x, y + 28, 1.05, leaf, '#a8542e');
}

// The six cruel details per stop, hand-placed in the dressing of each scene.
// Coordinates match the diff entries in scenes.js exactly.
export const EXTRA_DETAILS = {
  gambir: [
    ['x-sign', (c, a) => hangingSign(c, 140, 72, 86, a ? 'JALUR 5' : 'JALUR 4', '#173a5e')],
    ['x-cat', (c, a) => catOnCushion(c, 368, 448, !a, '#4a4a5e')],
    ['x-plant', (c, a) => cornerPlant(c, 566, 474, a ? '#7a4a9e' : '#3f7a4a')],
    ['x-bottles', (c, a) => bottleShelf(c, 430, 440, a ? null : '#c65b4a')],
    ['x-pennant', (c, a) => pennantFlag(c, 300, 152, a, '#c0392b')],
    ['x-board', (c, a) => timetableBoard(c, 262, 220, a ? '23:05 SLEEPER' : '22:15 DINING')],
  ],
  dining: [
    ['x-clock', (c, a) => wallClock(c, 200, 140, a ? 5.2 : 3.7, a ? 0.6 : 2.6)],
    ['x-plant', (c, a) => cornerPlant(c, 566, 472, a ? '#c65b8a' : '#3f7a4a')],
    ['x-cat', (c, a) => catOnCushion(c, 118, 486, !a, '#6e5540')],
    ['x-lantern', (c, a) => hangingLantern(c, 408, 140, !a)],
    ['x-poster', (c, a) => travelPoster(c, 408, 300, a ? 'BROMO' : 'IJEN', a ? '#f2e4c4' : '#ffd98a')],
    ['x-suitcase', (c, a) => strappedSuitcase(c, 368, 490, a ? '#2e8c6e' : '#8c4a2e')],
  ],
  sleeper: [
    ['x-sign', (c, a) => hangingSign(c, 300, 368, 104, a ? 'GERBONG 9' : 'GERBONG 7', '#2e4a6e')],
    ['x-lantern', (c, a) => hangingLantern(c, 196, 118, !a)],
    ['x-plant', (c, a) => cornerPlant(c, 52, 474, a ? '#3a7ab8' : '#3f7a4a')],
    ['x-cat', (c, a) => catOnCushion(c, 430, 486, !a, '#3a3a4a')],
    ['x-pennant', (c, a) => pennantFlag(c, 392, 186, a, '#e8a13c')],
    ['x-suitcase', (c, a) => strappedSuitcase(c, 320, 492, a ? '#c65b4a' : '#3a5e8c')],
  ],
  baggage: [
    ['x-sign', (c, a) => hangingSign(c, 300, 196, 104, a ? 'AWAS API' : 'AWAS KACA', '#6e2e2e')],
    ['x-clock', (c, a) => wallClock(c, 196, 72, a ? 1.1 : 0.35, a ? 4.2 : 2.1)],
    ['x-umbrella', (c, a) => umbrellaStand(c, 578, 486, a ? '#2e8c8c' : '#c65b4a')],
    ['x-bottles', (c, a) => bottleShelf(c, 356, 82, a ? null : '#e8a13c')],
    ['x-pennant', (c, a) => pennantFlag(c, 176, 286, a, '#2e8c6e')],
    ['x-hatstand', (c, a) => umbrellaStand(c, 492, 486, a ? '#7a4a9e' : '#e8a13c')],
  ],
  cab: [
    ['x-sign', (c, a) => hangingSign(c, 300, 212, 104, a ? 'AWAS API' : 'AWAS UAP', '#6e4a1e')],
    ['x-lantern', (c, a) => hangingLantern(c, 140, 242, !a)],
    ['x-cat', (c, a) => catOnCushion(c, 452, 482, !a, '#2c2c38')],
    ['x-clock', (c, a) => wallClock(c, 196, 250, a ? 4.4 : 0.6, a ? 1.6 : 5.3)],
    ['x-pennant', (c, a) => pennantFlag(c, 552, 196, a, '#c65b4a')],
    ['x-suitcase', (c, a) => strappedSuitcase(c, 214, 490, a ? '#7a4a9e' : '#6e5540')],
  ],
  ferry: [
    ['x-sign', (c, a) => postedSign(c, 168, 168, 112, a ? 'KETAPANG' : 'GILIMANUK', '#173a5e', 264)],
    ['x-plant', (c, a) => cornerPlant(c, 44, 472, a ? '#e87a9a' : '#3f7a4a')],
    ['x-umbrella', (c, a) => umbrellaStand(c, 570, 458, a ? '#3a7ab8' : '#e8a13c')],
    ['x-clock', (c, a) => wallClock(c, 288, 124, a ? 5.8 : 3.6, a ? 0.2 : 3.1)],
    ['x-pennant', (c, a) => pennantFlag(c, 196, 292, a, '#2e8c6e')],
    ['x-bottles', (c, a) => bottleShelf(c, 368, 444, a ? null : '#7a4a9e')],
  ],
  dawn: [
    ['x-sign', (c, a) => hangingSign(c, 128, 232, 118, a ? 'KETAPANG 21 KM' : 'KETAPANG 12 KM', '#2e4a3e')],
    ['x-plant', (c, a) => cornerPlant(c, 36, 480, a ? '#c65b8a' : '#4a8c4a')],
    ['x-cat', (c, a) => catOnCushion(c, 452, 486, !a, '#8a6a4a')],
    ['x-lantern', (c, a) => hangingLantern(c, 300, 240, !a)],
    ['x-pennant', (c, a) => pennantFlag(c, 540, 186, a, '#e87a3c')],
    ['x-bottles', (c, a) => bottleShelf(c, 196, 486, a ? null : '#3a7ab8')],
  ],
};

export function paintExtraDetails(sceneId, c, altered) {
  for (const [id, paint] of EXTRA_DETAILS[sceneId] || []) {
    paint(c, altered(id));
  }
}

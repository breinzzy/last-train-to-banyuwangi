// art-stations.js — painters for the three outdoor stops: Gambir platform at
// dusk, the Ketapang ferry deck at night, Banyuwangi at dawn. Each painter
// takes (ctx, altered, t): altered(id) is true only on the right-hand panel
// for that difference, so the two panels differ in exactly nine painted
// details and nothing else. t is seconds, shared by both panels, so steam,
// gulls and water shimmer stay in sync and never fake a difference.

import {
  PANEL_W, PANEL_H, skyGradient, glow, shadowEllipse, roundRect, shadedBox,
  stars, moon, sunDisc, ridge, lampPost, person, shade, crate, sack,
  signBoard, cat, bird, pigeon, plantPot, finishPanel, text, rng,
  wallpaper, stringBulbs, shelf, poster, plankFloor, clouds, tufts,
} from './paint.js';

function platformFloor(c, top, base, line) {
  const g = c.createLinearGradient(0, top, 0, PANEL_H);
  g.addColorStop(0, shade(base, 26));
  g.addColorStop(1, shade(base, -30));
  c.fillStyle = g;
  c.fillRect(0, top, PANEL_W, PANEL_H - top);
  c.strokeStyle = line;
  c.lineWidth = 2;
  for (let x = -40; x < PANEL_W + 40; x += 74) {
    c.beginPath();
    c.moveTo(x, PANEL_H);
    c.lineTo(x + 26, top);
    c.stroke();
  }
  c.beginPath();
  c.moveTo(0, top + 26);
  c.lineTo(PANEL_W, top + 26);
  c.stroke();
  c.fillStyle = '#e8c85a';
  c.fillRect(0, top + 4, PANEL_W, 5);
}

function stringLights(c, y, sag, seed) {
  const r = rng(seed);
  c.strokeStyle = 'rgba(20,18,36,0.8)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-10, y);
  c.quadraticCurveTo(300, y + sag, 610, y - 6);
  c.stroke();
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const x = -10 + t * 620;
    const yy = y + Math.sin(t * Math.PI) * sag * 0.92 - t * 6;
    const warm = r() > 0.3;
    glow(c, x, yy + 8, 20, warm ? 'rgba(255,205,120,0.7)' : 'rgba(140,200,255,0.6)', 0.65);
    c.fillStyle = warm ? '#ffd98a' : '#a8d4ff';
    c.beginPath();
    c.arc(x, yy + 8, 4.2, 0, Math.PI * 2);
    c.fill();
  }
}

// STOP 1 — Gambir platform, dusk. Train on the right, Mbok Sari with her tea
// tray centre-left, clock and poster on the left wall.
export function paintGambir(c, a, t) {
  skyGradient(c, [[0, '#232350'], [0.42, '#6a3d63'], [0.68, '#c65b4a'], [0.82, '#f2a65a'], [1, '#7a4a3a']]);
  stars(c, 11, 46, 150, 0.7);
  sunDisc(c, 470, 330, 34);
  ridge(c, 21, 372, 46, '#4a3358', 'rgba(242,166,90,0.5)');
  // station canopy silhouette with arches
  c.fillStyle = '#1d1d38';
  c.fillRect(0, 0, PANEL_W, 26);
  c.beginPath();
  c.moveTo(0, 26);
  for (let x = 0; x < PANEL_W; x += 100) c.quadraticCurveTo(x + 50, 58, x + 100, 26);
  c.lineTo(PANEL_W, 0);
  c.lineTo(0, 0);
  c.fill();
  stringLights(c, 44, 30, 31);
  signBoard(c, 190, 30, 220, 52, 'GAMBIR', '#173a5e', '#f7ead0', 34);
  // platform number disc
  c.strokeStyle = '#232338';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(522, 136); c.lineTo(522, 196); c.stroke();
  c.fillStyle = '#f2e4c4';
  c.beginPath(); c.arc(522, 112, 25, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#173a5e';
  c.lineWidth = 4;
  c.beginPath(); c.arc(522, 112, 25, 0, Math.PI * 2); c.stroke();
  text(c, a('platform') ? '9' : '4', 522, 114, 32, '#173a5e', 'center');
  // clock on its post
  c.strokeStyle = '#232338';
  c.lineWidth = 7;
  c.beginPath(); c.moveTo(92, 152); c.lineTo(92, 472); c.stroke();
  glow(c, 92, 122, 56, 'rgba(255,220,150,0.5)', 0.55);
  c.fillStyle = '#f7ead0';
  c.beginPath(); c.arc(92, 122, 31, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#232338';
  c.lineWidth = 5;
  c.beginPath(); c.arc(92, 122, 31, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#232338';
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.arc(92 + Math.sin(ang) * 24, 122 - Math.cos(ang) * 24, i % 3 ? 1.6 : 2.6, 0, Math.PI * 2);
    c.fill();
  }
  const mins = a('clock') ? 55 : 40;
  const hourAng = ((9 + mins / 60) / 12) * Math.PI * 2;
  const minAng = (mins / 60) * Math.PI * 2;
  c.strokeStyle = '#232338';
  c.lineCap = 'round';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(92, 122); c.lineTo(92 + Math.sin(hourAng) * 15, 122 - Math.cos(hourAng) * 15); c.stroke();
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(92, 122); c.lineTo(92 + Math.sin(minAng) * 22, 122 - Math.cos(minAng) * 22); c.stroke();
  // travel poster on the wall
  shadedBox(c, 28, 152, 64, 92, '#e8d9b0', '#f7ead0', '#b8a678', 3);
  const pg = c.createLinearGradient(0, 158, 0, 216);
  pg.addColorStop(0, '#7ab8d8');
  pg.addColorStop(1, '#f2a65a');
  c.fillStyle = pg;
  c.fillRect(34, 158, 52, 54);
  sunDisc(c, 60, 196, 12);
  c.fillStyle = '#3f7a4a';
  c.beginPath();
  c.moveTo(34, 212); c.lineTo(52, 190); c.lineTo(68, 212);
  c.closePath(); c.fill();
  text(c, a('poster') ? 'BALI' : 'JAVA', 60, 228, 17, '#7a3a2e', 'center');
  // the train, right side
  shadowEllipse(c, 460, 428, 170, 14, 0.4);
  shadedBox(c, 318, 186, 282, 206, '#2e5e8c', '#4a86b8', '#1d4066', 10);
  c.fillStyle = '#173a5e';
  roundRect(c, 310, 168, 298, 30, 12); c.fill();
  c.fillStyle = '#f2a65a';
  c.fillRect(318, 330, 282, 10);
  text(c, 'ARGO BROMO · 21:40', 420, 316, 15, '#d8e8f4', 'center');
  for (const wx of [340, 408, 476]) {
    const wg = c.createLinearGradient(wx, 206, wx, 270);
    wg.addColorStop(0, '#ffe9b0');
    wg.addColorStop(1, '#f2a65a');
    c.fillStyle = wg;
    roundRect(c, wx, 206, 48, 64, 8); c.fill();
    c.strokeStyle = '#173a5e';
    c.lineWidth = 3;
    roundRect(c, wx, 206, 48, 64, 8); c.stroke();
    c.fillStyle = 'rgba(122,58,46,0.85)';
    c.fillRect(wx, 206, 10, 64);
    c.fillRect(wx + 38, 206, 10, 64);
  }
  // passenger reading in the middle window
  if (!a('passenger')) {
    c.fillStyle = '#3a2a3a';
    c.beginPath(); c.arc(432, 240, 13, 0, Math.PI * 2); c.fill();
    c.beginPath();
    c.ellipse(432, 268, 17, 12, 0, Math.PI, 0);
    c.fill();
    c.fillStyle = '#f2e4c4';
    c.save();
    c.translate(432, 258);
    c.rotate(-0.16);
    c.fillRect(-13, -4, 26, 15);
    c.restore();
  }
  // door with conductor's lamp hook
  shadedBox(c, 536, 206, 52, 186, '#27557f', '#3a74a8', '#173a5e', 6);
  c.fillStyle = '#ffe9b0';
  roundRect(c, 546, 220, 32, 52, 6); c.fill();
  c.fillStyle = '#f4d98c';
  c.beginPath(); c.arc(578, 306, 4, 0, Math.PI * 2); c.fill();
  // bogies and track
  c.fillStyle = '#1c1c2e';
  for (const bx of [352, 520]) {
    roundRect(c, bx, 392, 64, 26, 6); c.fill();
    for (const dx of [14, 50]) {
      c.fillStyle = '#33334d';
      c.beginPath(); c.arc(bx + dx, 420, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1c1c2e';
    }
  }
  platformFloor(c, 428, '#5a4a5e', 'rgba(20,16,34,0.5)');
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(300, 434); c.lineTo(600, 434); c.stroke();
  // lamps, crates, bench, people
  lampPost(c, 150, 474, 168, true);
  lampPost(c, 262, 472, 194, !a('lamp'));
  crate(c, 36, 398, 92, 64, '#9a6b42', a('crate') ? 'KOPI' : 'TEH');
  crate(c, 50, 350, 64, 48, '#8a5f3a');
  sack(c, 128, 416, 46, 52, '#a89a7a');
  // bench with the suitcase
  shadowEllipse(c, 490, 486, 96, 10, 0.35);
  c.fillStyle = '#6a4a30';
  for (let i = 0; i < 3; i++) c.fillRect(408, 446 + i * 9, 164, 6);
  c.fillStyle = '#4a3220';
  c.fillRect(418, 474, 10, 22);
  c.fillRect(552, 474, 10, 22);
  const caseCol = a('suitcase') ? '#3f7a4a' : '#8a5a34';
  shadedBox(c, 446, 404, 72, 42, caseCol, shade(caseCol, 36), shade(caseCol, -40), 6);
  c.strokeStyle = '#3a2a1a';
  c.lineWidth = 3;
  c.beginPath(); c.arc(482, 404, 12, Math.PI, 0); c.stroke();
  c.fillStyle = '#f4d98c';
  c.fillRect(458, 420, 8, 10);
  c.fillRect(498, 420, 8, 10);
  person(c, 205, 474, 1.02, { skin: '#a86a42', shirt: '#b0483e', pants: '#5e3a5e', skirt: true, hat: 'scarf', hatColor: '#e8a13c', pose: 'tray', sash: '#f2d98c' });
  // her tray: teapot and two glasses
  c.fillStyle = '#c8ccd8';
  c.beginPath(); c.ellipse(243, 396, 30, 6, 0, 0, Math.PI * 2); c.fill();
  const potCol = a('teapot') ? '#3e6fb0' : '#c0392b';
  c.fillStyle = potCol;
  c.beginPath(); c.ellipse(243, 386, 13, 10, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(243, 376, 4, 0, Math.PI * 2); c.fill();
  c.strokeStyle = potCol;
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(254, 382); c.quadraticCurveTo(264, 380, 262, 388); c.stroke();
  c.fillStyle = '#f7ead0';
  roundRect(c, 222, 386, 9, 9, 2); c.fill();
  roundRect(c, 262, 386, 9, 9, 2); c.fill();
  poster(c, 26, 258, 52, 74, 17, 'BROMO');
  poster(c, 198, 112, 52, 74, 19, 'IJEN');
  // queue of travellers with luggage along the platform
  person(c, 292, 496, 0.88, { skin: '#8a5a3a', shirt: '#2e6e5e', pants: '#4a3a2c', hat: 'straw', pose: 'carry' });
  shadedBox(c, 306, 462, 34, 34, '#7a4a8c', '#9a6ad8', '#523266', 5);
  person(c, 356, 490, 0.6, { skin: '#c98a5e', shirt: '#e8a13c', pants: '#3e6fb0', pose: 'point' });
  person(c, 566, 478, 0.94, { skin: '#8a5a3a', shirt: '#e8e2d4', pants: '#33334d', hat: 'cap', pose: 'stand', flip: true });
  clouds(c, 23, 5, 120, 'rgba(255,190,160,0.16)');
  pigeon(c, 330, 496, 1);
  if (!a('pigeon')) pigeon(c, 388, 488, 0.9, '#8a97b5');
  plantPot(c, 24, 500, 0.9);
  finishPanel(c, 1);
  void t;
}

// STOP 6 — Ketapang ferry deck, 03:30. Sea, lighthouse, life ring, gulls.
export function paintFerry(c, a, t) {
  skyGradient(c, [[0, '#101736'], [0.5, '#1d2a52'], [0.78, '#2e4470'], [1, '#16264a']]);
  stars(c, 61, 150, 280);
  // milky-way band + cloud wisps fill the empty sky
  c.save();
  c.translate(300, 96);
  c.rotate(-0.42);
  const mw = c.createLinearGradient(0, -34, 0, 34);
  mw.addColorStop(0, 'rgba(180,200,255,0)');
  mw.addColorStop(0.5, 'rgba(180,200,255,0.13)');
  mw.addColorStop(1, 'rgba(180,200,255,0)');
  c.fillStyle = mw;
  c.fillRect(-360, -34, 720, 68);
  c.restore();
  clouds(c, 63, 7, 190, 'rgba(160,180,230,0.13)');
  moon(c, 118, 82, 26);
  // distant gull flock, far shore lights
  bird(c, 196, 58, 0.7, '#8fa4cc', t * 5 + 1);
  bird(c, 228, 72, 0.6, '#7d94c0', t * 5 + 3);
  bird(c, 420, 52, 0.65, '#8fa4cc', t * 5 + 5);
  ridge(c, 71, 330, 60, '#1a2444', 'rgba(140,180,255,0.35)');
  const shore = rng(73);
  for (let i = 0; i < 22; i++) {
    c.fillStyle = shore() > 0.4 ? 'rgba(255,205,120,0.85)' : 'rgba(170,210,255,0.8)';
    c.beginPath();
    c.arc(14 + shore() * 572, 316 + shore() * 14, 1.7, 0, Math.PI * 2);
    c.fill();
  }
  // a small fishing boat with a lantern, left water
  c.fillStyle = '#141e38';
  c.beginPath();
  c.moveTo(24, 352); c.lineTo(96, 352); c.lineTo(82, 368); c.lineTo(38, 368);
  c.closePath(); c.fill();
  c.strokeStyle = '#141e38';
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(60, 352); c.lineTo(60, 316); c.stroke();
  c.beginPath(); c.moveTo(60, 318); c.lineTo(88, 348); c.lineTo(60, 348);
  c.closePath();
  c.fillStyle = 'rgba(216,226,244,0.75)';
  c.fill();
  glow(c, 44, 340, 26, 'rgba(255,190,100,0.75)', 0.8);
  c.fillStyle = '#ffb85e';
  c.beginPath(); c.arc(44, 340, 4, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(255,205,120,0.5)';
  c.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(30 + i * 6, 376 + i * 8);
    c.lineTo(62 + i * 4, 376 + i * 8);
    c.stroke();
  }
  // sea
  const sea = c.createLinearGradient(0, 330, 0, PANEL_H);
  sea.addColorStop(0, '#1d3a66');
  sea.addColorStop(1, '#0e1e3e');
  c.fillStyle = sea;
  c.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  const r = rng(77);
  c.strokeStyle = 'rgba(160,200,255,0.35)';
  c.lineWidth = 2;
  for (let i = 0; i < 42; i++) {
    const x = r() * PANEL_W;
    const y = 342 + r() * 150;
    const w = 12 + r() * 30;
    c.globalAlpha = 0.25 + r() * 0.5;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 3, x + w, y);
    c.stroke();
  }
  c.globalAlpha = 1;
  // moon path on the water (diff: broken)
  c.strokeStyle = 'rgba(247,234,208,0.75)';
  c.lineWidth = 3;
  const pathRows = a('reflection') ? [0, 1, 4] : [0, 1, 2, 3, 4, 5];
  for (const i of pathRows) {
    const y = 428 + i * 15;
    const w = 26 + i * 12;
    c.globalAlpha = 0.8 - i * 0.1;
    c.beginPath();
    c.moveTo(420 - w / 2 + Math.sin(t * 1.4 + i) * 4, y);
    c.lineTo(420 + w / 2 + Math.sin(t * 1.4 + i) * 4, y);
    c.stroke();
  }
  c.globalAlpha = 1;
  // lighthouse on its rock, right
  c.fillStyle = '#232c4a';
  c.beginPath();
  c.moveTo(452, 360); c.lineTo(486, 300); c.lineTo(536, 300); c.lineTo(574, 360);
  c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i % 2 ? '#e8e2d4' : '#c65b4a';
    const y0 = 300 - i * 42;
    const w0 = 44 - i * 4;
    c.beginPath();
    c.moveTo(508 - w0 / 2, y0);
    c.lineTo(508 + w0 / 2, y0);
    c.lineTo(508 + (w0 - 4) / 2, y0 - 42);
    c.lineTo(508 - (w0 - 4) / 2, y0 - 42);
    c.closePath(); c.fill();
  }
  shadedBox(c, 490, 104, 36, 30, '#2c3550', '#46538a', '#1a2138', 3);
  if (!a('beam')) {
    glow(c, 508, 119, 60, 'rgba(255,240,190,0.8)', 0.85);
    c.save();
    c.globalAlpha = 0.34;
    c.globalCompositeOperation = 'lighter';
    const bg = c.createLinearGradient(508, 119, 120, 210);
    bg.addColorStop(0, 'rgba(255,240,190,0.9)');
    bg.addColorStop(1, 'rgba(255,240,190,0)');
    c.fillStyle = bg;
    c.beginPath();
    c.moveTo(508, 108);
    c.lineTo(110, 168);
    c.lineTo(130, 258);
    c.lineTo(508, 132);
    c.closePath(); c.fill();
    c.restore();
  }
  c.fillStyle = a('beam') ? '#5a6480' : '#fff3c4';
  c.beginPath(); c.arc(508, 119, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#1a2138';
  c.beginPath();
  c.moveTo(486, 104); c.lineTo(508, 86); c.lineTo(530, 104);
  c.closePath(); c.fill();
  // lighthouse gallery rail, tower windows, door, foam at the rock
  c.strokeStyle = 'rgba(216,232,244,0.8)';
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(484, 140); c.lineTo(532, 140); c.stroke();
  for (let x = 488; x <= 532; x += 8) {
    c.beginPath(); c.moveTo(x, 140); c.lineTo(x, 150); c.stroke();
  }
  for (const wy of [186, 252]) {
    c.fillStyle = '#ffd98a';
    roundRect(c, 500, wy, 16, 22, 6); c.fill();
    c.strokeStyle = '#7a3a2e';
    c.lineWidth = 2.2;
    roundRect(c, 500, wy, 16, 22, 6); c.stroke();
  }
  c.fillStyle = '#2c2118';
  roundRect(c, 498, 292, 20, 34, 8); c.fill();
  c.strokeStyle = 'rgba(220,238,255,0.55)';
  c.lineWidth = 2.6;
  for (const [fx, fw] of [[448, 46], [516, 62], [470, 34]]) {
    c.beginPath();
    c.moveTo(fx, 362);
    c.quadraticCurveTo(fx + fw / 2, 356, fx + fw, 362);
    c.stroke();
  }
  // the ferry: hull, superstructure, lit windows
  shadowEllipse(c, 310, 428, 190, 13, 0.45);
  c.fillStyle = '#274068';
  c.beginPath();
  c.moveTo(150, 356); c.lineTo(470, 356); c.lineTo(440, 416); c.lineTo(186, 416);
  c.closePath(); c.fill();
  c.fillStyle = '#c65b4a';
  c.fillRect(150, 356, 320, 9);
  text(c, 'KMP RAJABASA', 310, 384, 19, '#d8e8f4', 'center');
  for (let i = 0; i < 7; i++) {
    c.fillStyle = '#ffd98a';
    c.beginPath();
    c.arc(196 + i * 38, 402, 6, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#16264a';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(196 + i * 38, 402, 6, 0, Math.PI * 2);
    c.stroke();
  }
  c.strokeStyle = 'rgba(216,232,244,0.75)';
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(196, 252);
  c.lineTo(424, 252);
  c.stroke();
  for (let x = 204; x <= 424; x += 22) {
    c.beginPath();
    c.moveTo(x, 252);
    c.lineTo(x, 266);
    c.stroke();
  }
  shadedBox(c, 196, 258, 228, 100, '#e8e2d4', '#ffffff', '#b8b0a0', 8);
  c.fillStyle = '#274068';
  roundRect(c, 188, 242, 244, 22, 8); c.fill();
  for (let i = 0; i < 5; i++) {
    const wx = 214 + i * 44;
    const dark = a('windows') && i === 2;
    c.fillStyle = dark ? '#3a4666' : '#ffd98a';
    if (!dark) glow(c, wx + 13, 300, 26, 'rgba(255,205,120,0.55)', 0.6);
    roundRect(c, wx, 284, 26, 32, 5); c.fill();
    // passenger silhouettes in the lit windows (never the diff window)
    if (i !== 2) {
      c.fillStyle = 'rgba(58,42,48,0.9)';
      c.beginPath(); c.arc(wx + 13, 302, 7, 0, Math.PI * 2); c.fill();
      c.beginPath();
      c.ellipse(wx + 13, 316, 10, 7, 0, Math.PI, 0);
      c.fill();
    }
    c.strokeStyle = '#274068';
    c.lineWidth = 2.4;
    roundRect(c, wx, 284, 26, 32, 5); c.stroke();
    c.beginPath(); c.moveTo(wx + 13, 284); c.lineTo(wx + 13, 316); c.stroke();
  }
  // cabin door, route board and a spare life ring on the cabin wall
  shadedBox(c, 392, 282, 26, 68, '#274068', '#3a5e8c', '#16264a', 5);
  c.fillStyle = '#ffe9b0';
  roundRect(c, 397, 290, 16, 24, 4); c.fill();
  c.fillStyle = '#f4d98c';
  c.beginPath(); c.arc(412, 322, 3.2, 0, Math.PI * 2); c.fill();
  signBoard(c, 204, 326, 182, 24, 'KETAPANG → GILIMANUK', '#173a5e', '#f7ead0', 12);
  c.fillStyle = '#f2ede0';
  c.beginPath(); c.arc(208, 230, 14, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#c65b4a';
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(208, 230);
    c.rotate((i / 4) * Math.PI * 2 + 0.4);
    c.fillRect(6, -4.4, 9, 8.8);
    c.restore();
  }
  c.fillStyle = '#e8e2d4';
  c.beginPath(); c.arc(208, 230, 6.4, 0, Math.PI * 2); c.fill();
  // funnel with smoke
  shadedBox(c, 372, 196, 34, 52, '#c65b4a', '#e07a63', '#8c3a2e', 4);
  c.fillStyle = 'rgba(220,228,244,0.5)';
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.arc(396 + i * 17, 186 - i * 13, 9 + i * 4, 0, Math.PI * 2);
    c.fill();
  }
  // deck foreground: planks with lantern-light streaks, foam at the hull
  plankFloor(c, 438, '#66503c', 'rgba(255,205,120,0.16)');
  c.fillStyle = '#6a5138';
  c.fillRect(0, 432, PANEL_W, 9);
  c.strokeStyle = 'rgba(220,238,255,0.5)';
  c.lineWidth = 2.6;
  for (const [fx, fw] of [[150, 90], [268, 120], [412, 70]]) {
    c.beginPath();
    c.moveTo(fx, 430);
    c.quadraticCurveTo(fx + fw / 2, 424, fx + fw, 430);
    c.stroke();
  }
  // festoon bulbs strung from the life-ring post to the flag pole
  stringBulbs(c, 96, 208, 452, 182, 44, 13, 67);
  // life ring on its post (diff: stripe colour)
  c.strokeStyle = '#3a3a52';
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(96, 284); c.lineTo(96, 452); c.stroke();
  c.fillStyle = '#f2ede0';
  c.beginPath(); c.arc(96, 250, 31, 0, Math.PI * 2); c.fill();
  c.fillStyle = a('lifering') ? '#3e6fb0' : '#c65b4a';
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.4;
    c.save();
    c.translate(96, 250);
    c.rotate(ang);
    c.fillRect(14, -9, 18, 18);
    c.restore();
  }
  c.fillStyle = '#1d2a52';
  c.beginPath(); c.arc(96, 250, 15, 0, Math.PI * 2); c.fill();
  // flag pole (diff: flag direction)
  c.strokeStyle = '#3a3a52';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(452, 452); c.lineTo(452, 178); c.stroke();
  const dir = a('flag') ? -1 : 1;
  c.fillStyle = '#c65b4a';
  c.beginPath();
  c.moveTo(452, 186);
  c.quadraticCurveTo(452 + dir * 30, 192 + Math.sin(t * 3) * 3, 452 + dir * 56, 200);
  c.quadraticCurveTo(452 + dir * 28, 208, 452, 216);
  c.closePath(); c.fill();
  c.fillStyle = '#f2ede0';
  c.beginPath();
  c.moveTo(452, 201);
  c.quadraticCurveTo(452 + dir * 28, 206, 452 + dir * 52, 201);
  c.quadraticCurveTo(452 + dir * 28, 208, 452, 216);
  c.closePath(); c.fill();
  // gulls (diff: middle one missing)
  bird(c, 296, 92, 1.15, '#c8d4ea', t * 6);
  if (!a('gull')) bird(c, 330, 104, 1.0, '#d8e2f2', t * 6 + 2);
  bird(c, 364, 86, 1.25, '#c8d4ea', t * 6 + 4);
  // buoy (diff: colour)
  const buoyCol = a('buoy') ? '#e8c85a' : '#c65b4a';
  shadowEllipse(c, 150, 428, 30, 7, 0.4);
  c.fillStyle = buoyCol;
  c.beginPath();
  c.moveTo(128, 420); c.lineTo(150, 382); c.lineTo(172, 420);
  c.closePath(); c.fill();
  c.fillStyle = '#f2ede0';
  c.fillRect(138, 400, 24, 8);
  glow(c, 150, 378, 24, 'rgba(255,150,90,0.7)', 0.7);
  c.fillStyle = '#ffb85e';
  c.beginPath(); c.arc(150, 378, 5, 0, Math.PI * 2); c.fill();
  // Ratna the deckhand with a lantern
  person(c, 216, 486, 0.98, { skin: '#a86a42', shirt: '#e8a13c', pants: '#274068', hat: 'cap', hatColor: a('hat') ? '#f2ede0' : '#274068', pose: 'lantern' });
  glow(c, 252, 420, 52, 'rgba(255,205,120,0.7)', 0.8);
  shadedBox(c, 242, 408, 20, 26, '#ffd98a', '#fff3c4', '#c89850', 4);
  crate(c, 484, 388, 72, 64, '#9a6b42', a('crate2') ? 'BALI' : 'JAVA');
  crate(c, 36, 448, 66, 54, '#8a5f3a');
  crate(c, 48, 412, 44, 36, '#a87a4c', 'TEH');
  sack(c, 300, 452, 48, 54, '#a89a7a');
  cat(c, 392, 492, 0.9, '#4a4a5e');
  // barrels + coiled rope by the rail
  for (const bx of [442, 472]) {
    shadowEllipse(c, bx + 13, 502, 17, 5, 0.35);
    const bg2 = c.createLinearGradient(bx, 0, bx + 26, 0);
    bg2.addColorStop(0, '#8a6242');
    bg2.addColorStop(0.5, '#a87a4c');
    bg2.addColorStop(1, '#5e4630');
    c.fillStyle = bg2;
    c.beginPath();
    c.ellipse(bx + 13, 478, 15, 24, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(40,26,16,0.7)';
    c.lineWidth = 3;
    for (const by of [462, 478, 494]) {
      c.beginPath();
      c.ellipse(bx + 13, by, 15, 4.6, 0, 0, Math.PI);
      c.stroke();
    }
  }
  c.strokeStyle = '#c4a06e';
  c.lineWidth = 6;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.ellipse(140, 496 - i * 8, 30 - i * 5, 10 - i * 1.8, 0, 0, Math.PI * 2);
    c.stroke();
  }
  // fellow passengers: a kid pointing at the lighthouse, a woman with a
  // basket waiting by the crates (identical in both panels)
  person(c, 164, 512, 0.62, { skin: '#c98a5e', shirt: '#e8c85a', pants: '#b0483e', pose: 'point' });
  person(c, 572, 514, 0.92, { skin: '#a86a42', shirt: '#2e6e5e', pants: '#7a4a3a', skirt: true, hat: 'scarf', hatColor: '#e87a9a', pose: 'carry', flip: true });
  // foreground rail across the very bottom of the deck
  c.fillStyle = 'rgba(24,28,48,0.92)';
  c.fillRect(0, 508, PANEL_W, 5);
  for (let x = 18; x < PANEL_W; x += 54) c.fillRect(x, 508, 5, 12);
  finishPanel(c);
}

// STOP 7 — Banyuwangi at dawn. Terraces, volcano, the conductor found.
export function paintDawn(c, a, t) {
  skyGradient(c, [[0, '#3a4a8c'], [0.4, '#c65b7a'], [0.66, '#f28c5a'], [0.84, '#ffd98a'], [1, '#f7c873']]);
  clouds(c, 93, 8, 170, 'rgba(255,205,190,0.22)');
  clouds(c, 95, 5, 90, 'rgba(255,240,220,0.18)');
  // sun rays fanning over the ridge
  c.save();
  c.translate(300, 316);
  c.globalAlpha = 0.10;
  c.fillStyle = '#fff3c4';
  for (let i = 0; i < 9; i++) {
    const ang = Math.PI + (i / 8) * Math.PI;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(ang - 0.05) * 430, Math.sin(ang - 0.05) * 430);
    c.lineTo(Math.cos(ang + 0.05) * 430, Math.sin(ang + 0.05) * 430);
    c.closePath(); c.fill();
  }
  c.restore();
  sunDisc(c, 300, 316, 40);
  // distant bird flock heading home
  bird(c, 96, 64, 0.7, '#453c5e', t * 5 + 1);
  bird(c, 128, 80, 0.6, '#51466e', t * 5 + 3);
  bird(c, 520, 56, 0.65, '#453c5e', t * 5 + 2);
  bird(c, 552, 74, 0.55, '#51466e', t * 5 + 4);
  // volcano with smoke puff (diff: puff gone)
  c.fillStyle = '#5e4a6e';
  c.beginPath();
  c.moveTo(330, 340); c.lineTo(452, 118); c.lineTo(584, 340);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,200,150,0.35)';
  c.beginPath();
  c.moveTo(452, 118); c.lineTo(584, 340); c.lineTo(492, 340);
  c.closePath(); c.fill();
  if (!a('smoke')) {
    c.fillStyle = 'rgba(247,234,208,0.85)';
    for (const [dx, dy, r] of [[0, 0, 17], [22, -14, 13], [42, -24, 10]]) {
      c.beginPath();
      c.arc(452 + dx, 96 + dy, r, 0, Math.PI * 2);
      c.fill();
    }
  }
  // volcano contour shading + tree speckle on the lit slope
  c.strokeStyle = 'rgba(255,205,170,0.28)';
  c.lineWidth = 2.4;
  for (const [x0, y0, x1, y1] of [[420, 190, 520, 300], [446, 160, 548, 316], [398, 228, 486, 330]]) {
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2 + 16, (y0 + y1) / 2, x1, y1);
    c.stroke();
  }
  const slope = rng(97);
  c.fillStyle = 'rgba(52,84,58,0.75)';
  for (let i = 0; i < 30; i++) {
    const fx = 380 + slope() * 190;
    const fy = 210 + slope() * 122;
    c.beginPath();
    c.arc(fx, fy, 3 + slope() * 5, 0, Math.PI * 2);
    c.fill();
  }
  ridge(c, 91, 356, 40, '#4a5e52', 'rgba(255,217,138,0.55)');
  // village rooftops with dawn-lit windows along the ridge, right side
  for (const [hx, hy, hw] of [[452, 322, 40], [500, 312, 34], [540, 326, 44], [414, 334, 30]]) {
    c.fillStyle = '#3e3a52';
    c.fillRect(hx, hy, hw, 26);
    c.fillStyle = '#8c4638';
    c.beginPath();
    c.moveTo(hx - 5, hy);
    c.lineTo(hx + hw / 2, hy - 17);
    c.lineTo(hx + hw + 5, hy);
    c.closePath(); c.fill();
    c.fillStyle = '#ffd98a';
    c.fillRect(hx + hw * 0.22, hy + 8, 8, 10);
    c.fillRect(hx + hw * 0.62, hy + 8, 8, 10);
  }
  // dawn birds (diff: middle missing)
  bird(c, 192, 106, 1.1, '#3a3350', t * 5);
  if (!a('birds')) bird(c, 220, 118, 0.95, '#453c5e', t * 5 + 2);
  bird(c, 250, 100, 1.2, '#3a3350', t * 5 + 4);
  // station sign with arrow (diff: arrow flipped)
  c.strokeStyle = '#3a2e22';
  c.lineWidth = 7;
  c.beginPath(); c.moveTo(238, 172); c.lineTo(238, 330); c.stroke();
  c.beginPath(); c.moveTo(362, 172); c.lineTo(362, 330); c.stroke();
  signBoard(c, 196, 124, 208, 50, 'BANYUWANGI', '#173a5e', '#f7ead0', 27);
  const dir = a('signarrow') ? -1 : 1;
  c.fillStyle = '#e8a13c';
  c.save();
  c.translate(300, 192);
  c.scale(dir, 1);
  c.beginPath();
  c.moveTo(-34, -7); c.lineTo(18, -7); c.lineTo(18, -16); c.lineTo(42, 0);
  c.lineTo(18, 16); c.lineTo(18, 7); c.lineTo(-34, 7);
  c.closePath(); c.fill();
  c.restore();
  // palm tree (diff: one frond missing)
  c.strokeStyle = '#5e4630';
  c.lineWidth = 11;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(64, 452);
  c.quadraticCurveTo(70, 300, 88, 176);
  c.stroke();
  const fronds = a('palm') ? [-2.6, -1.9, -0.5, 0.1] : [-2.6, -1.9, -1.2, -0.5, 0.1];
  c.strokeStyle = '#3f7a4a';
  c.lineWidth = 6;
  for (const ang of fronds) {
    const ex = 88 + Math.cos(ang) * 76;
    const ey = 168 + Math.sin(ang) * 46 + 26;
    c.beginPath();
    c.moveTo(88, 168);
    c.quadraticCurveTo(88 + Math.cos(ang) * 48, 168 + Math.sin(ang) * 44 - 12, ex, ey);
    c.stroke();
  }
  c.fillStyle = '#7a5a34';
  c.beginPath(); c.arc(80, 180, 8, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(96, 182, 8, 0, Math.PI * 2); c.fill();
  // train front, left (diff: headlamp dark)
  shadowEllipse(c, 140, 410, 86, 12, 0.4);
  shadedBox(c, 92, 282, 96, 118, '#2e5e8c', '#4a86b8', '#1d4066', 12);
  c.fillStyle = '#173a5e';
  roundRect(c, 86, 262, 108, 28, 10); c.fill();
  c.fillStyle = '#ffe9b0';
  roundRect(c, 104, 300, 30, 34, 6); c.fill();
  roundRect(c, 146, 300, 30, 34, 6); c.fill();
  if (!a('headlamp')) glow(c, 140, 356, 58, 'rgba(255,230,160,0.85)', 0.9);
  c.fillStyle = a('headlamp') ? '#5a6480' : '#fff3c4';
  c.beginPath(); c.arc(140, 356, 13, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#173a5e';
  c.lineWidth = 3.4;
  c.beginPath(); c.arc(140, 356, 13, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#f2a65a';
  c.fillRect(92, 384, 96, 8);
  // tracks converging
  c.strokeStyle = '#6a5a4a';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(112, 404); c.lineTo(58, 520); c.stroke();
  c.beginPath(); c.moveTo(168, 404); c.lineTo(238, 520); c.stroke();
  c.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const y = 416 + i * 24;
    const spread = 30 + i * 13;
    c.beginPath();
    c.moveTo(140 - spread, y);
    c.lineTo(140 + spread, y);
    c.stroke();
  }
  // rice terraces foreground (diff: water shine gone)
  const tiers = [
    [372, '#7aa85e'], [404, '#6a9a52'], [438, '#5e8c48'], [474, '#527e40'],
  ];
  for (const [y, col] of tiers) {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(196, y);
    c.quadraticCurveTo(400, y - 18, 600, y + 4);
    c.lineTo(600, y + 40);
    c.lineTo(196, y + 40);
    c.closePath(); c.fill();
  }
  if (!a('terrace')) {
    c.strokeStyle = 'rgba(255,240,200,0.85)';
    c.lineWidth = 3.4;
    for (const [x, y, w] of [[110, 446, 80], [130, 458, 56], [96, 434, 44]]) {
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + w / 2, y - 4, x + w, y);
      c.stroke();
    }
  }
  const paddy = c.createLinearGradient(0, 420, 0, 505);
  paddy.addColorStop(0, '#e8a873');
  paddy.addColorStop(0.5, '#c97a6e');
  paddy.addColorStop(1, '#7a5e7a');
  c.fillStyle = paddy;
  c.beginPath();
  c.ellipse(128, 462, 118, 42, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = 'rgba(90,110,70,0.8)';
  c.lineWidth = 4;
  c.beginPath();
  c.ellipse(128, 462, 118, 42, 0, 0, Math.PI * 2);
  c.stroke();
  // platform strip centre where the conductor stands
  c.fillStyle = '#8a6a52';
  c.beginPath();
  c.moveTo(216, 520); c.lineTo(252, 420); c.lineTo(392, 420); c.lineTo(440, 520);
  c.closePath(); c.fill();
  // Pak Wiryo, found, waving, scarf (diff: scarf colour)
  person(c, 300, 466, 1.22, {
    skin: '#a86a42', shirt: '#274068', pants: '#23233a', hat: 'cap',
    pose: 'wave', buttons: true, moustache: true,
  });
  c.fillStyle = a('scarf2') ? '#7a4a8c' : '#c65b4a';
  roundRect(c, 282, 350, 36, 12, 6); c.fill();
  c.beginPath();
  c.moveTo(306, 358); c.lineTo(320, 358); c.lineTo(316, 394); c.lineTo(304, 394);
  c.closePath(); c.fill();
  // two teas on the little table beside him
  shadedBox(c, 352, 424, 56, 8, '#6a4a30', '#8a6242', '#4a3220', 3);
  c.fillStyle = '#4a3220';
  c.fillRect(360, 432, 7, 34);
  c.fillRect(394, 432, 7, 34);
  for (const gx of [366, 388]) {
    c.fillStyle = '#f7ead0';
    roundRect(c, gx, 408, 13, 16, 3); c.fill();
    c.fillStyle = '#c97a3a';
    c.fillRect(gx + 2, 412, 9, 5);
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(gx + 6, 404);
    c.quadraticCurveTo(gx + 2, 394, gx + 7, 386);
    c.stroke();
  }
  // farmer in the terraces (diff: hat colour)
  person(c, 470, 494, 0.98, {
    skin: '#8a5a3a', shirt: '#7aa85e', pants: '#5e4630', hat: 'straw',
    hatColor: a('farmerhat') ? '#c65b4a' : '#e3c078', pose: 'carry',
  });
  // flower bush (diff: blossom colour)
  c.fillStyle = '#3f6e42';
  for (const [dx, dy, r] of [[-26, 6, 24], [0, -8, 28], [26, 6, 24], [0, 12, 26]]) {
    c.beginPath();
    c.arc(520 + dx, 470 + dy, r, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = a('flowers') ? '#f7f2e8' : '#e87a9a';
  const fr = rng(99);
  for (let i = 0; i < 16; i++) {
    c.beginPath();
    c.arc(520 + (fr() - 0.5) * 78, 470 + (fr() - 0.5) * 44, 4.6, 0, Math.PI * 2);
    c.fill();
  }
  plantPot(c, 566, 516, 0.85);
  // terrace seedling rows + water sparkle on the right tiers (the shine
  // difference lives on the left paddy; this dressing never touches it)
  const seed = rng(101);
  c.fillStyle = 'rgba(220,255,200,0.55)';
  for (let i = 0; i < 46; i++) {
    const x = 268 + seed() * 322;
    const y = 392 + seed() * 96;
    c.beginPath();
    c.ellipse(x, y, 2.2, 4.4, 0, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = 'rgba(255,240,200,0.5)';
  c.lineWidth = 2.4;
  for (const [x, y, w] of [[330, 420, 54], [452, 446, 66], [392, 474, 48]]) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 3.4, x + w, y);
    c.stroke();
  }
  // platform bench with suitcases + a still-lit lamp, left of Pak Wiryo
  lampPost(c, 206, 470, 128, true, '#ffe2a8');
  shadowEllipse(c, 252, 488, 52, 8, 0.35);
  c.fillStyle = '#6a4a30';
  for (let i = 0; i < 3; i++) c.fillRect(214, 456 + i * 8, 78, 5.4);
  c.fillStyle = '#4a3220';
  c.fillRect(222, 478, 8, 16);
  c.fillRect(274, 478, 8, 16);
  shadedBox(c, 226, 424, 46, 32, '#8a5a34', '#a87a4c', '#5e3c20', 5);
  c.strokeStyle = '#3a2a1a';
  c.lineWidth = 3;
  c.beginPath(); c.arc(249, 424, 10, Math.PI, 0); c.stroke();
  c.fillStyle = '#f2e4c4';
  c.fillRect(236, 436, 12, 9);
  c.fillRect(256, 436, 12, 9);
  // fellow travellers: a woman with a basket, a kid waving back
  person(c, 40, 516, 0.94, { skin: '#a86a42', shirt: '#c65b7a', pants: '#5e3a5e', skirt: true, hat: 'scarf', hatColor: '#f2d98c', pose: 'carry' });
  c.fillStyle = '#b8875e';
  c.beginPath();
  c.moveTo(56, 470); c.lineTo(82, 470); c.lineTo(76, 492); c.lineTo(62, 492);
  c.closePath(); c.fill();
  c.fillStyle = '#e8a13c';
  for (const dx of [62, 70, 77]) {
    c.beginPath(); c.arc(dx, 468, 5, 0, Math.PI * 2); c.fill();
  }
  person(c, 416, 510, 0.6, { skin: '#c98a5e', shirt: '#3e6fb0', pants: '#e8a13c', pose: 'wave' });
  // banana leaves framing the corners + flower tufts along the bottom
  c.strokeStyle = '#3f7a4a';
  c.lineWidth = 7;
  c.lineCap = 'round';
  for (const [x0, dir] of [[-6, 1], [606, -1]]) {
    for (const lift of [0, 26, 52]) {
      c.beginPath();
      c.moveTo(x0, 520);
      c.quadraticCurveTo(x0 + dir * 44, 470 - lift, x0 + dir * (74 - lift * 0.4), 428 - lift);
      c.stroke();
    }
  }
  tufts(c, 518, 103, '#527e40', ['#e87a9a', '#f2d98c', '#ffffff']);
  finishPanel(c);
}

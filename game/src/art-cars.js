// art-cars.js — painters for the four interior stops: dining car, sleeper
// car, baggage car and the locomotive cab. Same contract as art-stations.js:
// altered(id) marks the nine details that change on the right-hand panel.

import {
  PANEL_W, PANEL_H, skyGradient, glow, shadowEllipse, roundRect, shadedBox,
  stars, moon, lampPost, person, shade, crate, sack, signBoard, cat,
  plantPot, finishPanel, text, rng,
  wallpaper, stringBulbs, shelf, poster, plankFloor,
} from './paint.js';

function woodWall(c, top, bottom, base) {
  const g = c.createLinearGradient(0, top, 0, bottom);
  g.addColorStop(0, shade(base, 30));
  g.addColorStop(0.55, base);
  g.addColorStop(1, shade(base, -38));
  c.fillStyle = g;
  c.fillRect(0, top, PANEL_W, bottom - top);
  c.strokeStyle = 'rgba(40,24,14,0.35)';
  c.lineWidth = 2;
  for (let x = 30; x < PANEL_W; x += 60) {
    c.beginPath();
    c.moveTo(x, top);
    c.lineTo(x, bottom);
    c.stroke();
  }
}

function carriageWindow(c, x, y, w, h, seed, withMoon = false) {
  shadedBox(c, x - 6, y - 6, w + 12, h + 12, '#4a3220', '#6a4a30', '#2c1e12', 10);
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#16264a');
  g.addColorStop(0.7, '#274068');
  g.addColorStop(1, '#3a5e7a');
  c.fillStyle = g;
  roundRect(c, x, y, w, h, 8);
  c.fill();
  c.save();
  roundRect(c, x, y, w, h, 8);
  c.clip();
  const r = rng(seed);
  c.fillStyle = '#fff6dd';
  for (let i = 0; i < 22; i++) {
    c.globalAlpha = 0.4 + r() * 0.6;
    c.beginPath();
    c.arc(x + r() * w, y + r() * h * 0.7, 1.3, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
  if (withMoon) moon(c, x + w - 34, y + 34, 15);
  // passing hills + telegraph poles, blurred by speed
  c.fillStyle = 'rgba(16,28,52,0.9)';
  c.beginPath();
  c.moveTo(x, y + h);
  c.quadraticCurveTo(x + w * 0.3, y + h * 0.62, x + w * 0.55, y + h * 0.8);
  c.quadraticCurveTo(x + w * 0.8, y + h * 0.66, x + w, y + h * 0.84);
  c.lineTo(x + w, y + h);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(10,16,34,0.85)';
  c.lineWidth = 4;
  for (const px of [x + w * 0.22, x + w * 0.72]) {
    c.beginPath();
    c.moveTo(px, y + h);
    c.lineTo(px, y + h * 0.42);
    c.stroke();
    c.beginPath();
    c.moveTo(px - 13, y + h * 0.48);
    c.lineTo(px + 13, y + h * 0.48);
    c.stroke();
  }
  c.restore();
  c.strokeStyle = 'rgba(255,240,200,0.25)';
  c.lineWidth = 2;
  roundRect(c, x, y, w, h, 8);
  c.stroke();
}

function hangingLamp(c, x, shadeColor, lit = true) {
  c.strokeStyle = '#2c2118';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(x, 0);
  c.lineTo(x, 62);
  c.stroke();
  if (lit) glow(c, x, 96, 86, 'rgba(255,205,120,0.6)', 0.8);
  c.fillStyle = shadeColor;
  c.beginPath();
  c.moveTo(x - 34, 96);
  c.quadraticCurveTo(x, 52, x + 34, 96);
  c.quadraticCurveTo(x, 106, x - 34, 96);
  c.fill();
  c.fillStyle = lit ? '#fff3c4' : '#8b93a8';
  c.beginPath();
  c.arc(x, 98, 9, 0, Math.PI * 2);
  c.fill();
}

function diningTable(c, cx, topY) {
  shadowEllipse(c, cx, topY + 96, 92, 12, 0.4);
  c.fillStyle = '#4a3220';
  c.fillRect(cx - 7, topY + 12, 14, 82);
  c.beginPath();
  c.ellipse(cx, topY + 96, 42, 8, 0, 0, Math.PI * 2);
  c.fill();
  const g = c.createLinearGradient(cx - 86, topY, cx + 86, topY);
  g.addColorStop(0, '#e8e2d4');
  g.addColorStop(0.5, '#ffffff');
  g.addColorStop(1, '#cfc4ae');
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(cx, topY, 88, 20, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#b0483e';
  c.beginPath();
  c.ellipse(cx, topY + 3, 88, 18, 0, 0.15, Math.PI - 0.15);
  c.fill();
  c.fillStyle = '#f2ede0';
  c.beginPath();
  c.ellipse(cx, topY - 2, 80, 16, 0, 0, Math.PI * 2);
  c.fill();
}

function plate(c, x, y, withEgg) {
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(x, y, 34, 11, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#b8c4d4';
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(x, y, 34, 11, 0, 0, Math.PI * 2);
  c.stroke();
  c.fillStyle = '#e8a13c';
  c.beginPath();
  c.ellipse(x - 4, y - 3, 20, 8, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#c97a3a';
  for (const [dx, dy] of [[-16, -4], [2, -6], [10, -2], [-6, 0]]) {
    c.beginPath();
    c.arc(x + dx, y + dy, 3.4, 0, Math.PI * 2);
    c.fill();
  }
  if (withEgg) {
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(x + 15, y - 4, 11, 6, 0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f2b83c';
    c.beginPath();
    c.arc(x + 15, y - 5, 4.6, 0, Math.PI * 2);
    c.fill();
  }
}

// STOP 2 — dining car. Warm wood, three night windows, Bimo the waiter.
export function paintDining(c, a, t) {
  woodWall(c, 0, 430, '#7a4a30');
  wallpaper(c, 0, 292, 'rgba(255,226,180,0.09)');
  // ceiling beams
  c.fillStyle = 'rgba(44,26,14,0.85)';
  for (const bx of [86, 286, 486]) c.fillRect(bx, 0, 26, 30);
  const floor = c.createLinearGradient(0, 430, 0, PANEL_H);
  floor.addColorStop(0, '#5e3a26');
  floor.addColorStop(1, '#38220f');
  c.fillStyle = floor;
  c.fillRect(0, 430, PANEL_W, PANEL_H - 430);
  c.fillStyle = '#8c2e2e';
  c.beginPath();
  c.moveTo(210, 520); c.lineTo(258, 430); c.lineTo(342, 430); c.lineTo(390, 520);
  c.closePath(); c.fill();
  c.strokeStyle = '#e8c85a';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(228, 520); c.lineTo(270, 430);
  c.moveTo(372, 520); c.lineTo(330, 430);
  c.stroke();
  carriageWindow(c, 36, 48, 128, 128, 201);
  carriageWindow(c, 236, 48, 128, 96, 202);
  carriageWindow(c, 436, 48, 128, 128, 203, !a('moon'));
  // left curtain (diff: gone)
  if (!a('curtain')) {
    c.fillStyle = '#8c2e3e';
    c.beginPath();
    c.moveTo(36, 48);
    c.lineTo(84, 48);
    c.quadraticCurveTo(66, 118, 80, 182);
    c.lineTo(40, 182);
    c.quadraticCurveTo(48, 116, 36, 48);
    c.fill();
    c.fillStyle = '#e8c85a';
    c.fillRect(52, 128, 24, 7);
  }
  c.fillStyle = '#8c2e3e';
  c.beginPath();
  c.moveTo(564, 48);
  c.lineTo(524, 48);
  c.quadraticCurveTo(540, 118, 528, 182);
  c.lineTo(560, 182);
  c.quadraticCurveTo(554, 116, 564, 48);
  c.fill();
  // framed print under the middle window (diff: crooked)
  c.save();
  c.translate(300, 178);
  c.rotate(a('picture') ? 0.14 : 0);
  shadedBox(c, -56, -30, 112, 60, '#f2e4c4', '#ffffff', '#b8a678', 3);
  const pg = c.createLinearGradient(0, -24, 0, 24);
  pg.addColorStop(0, '#7ab8d8');
  pg.addColorStop(1, '#f2a65a');
  c.fillStyle = pg;
  c.fillRect(-48, -22, 96, 44);
  c.fillStyle = '#3f7a4a';
  c.beginPath();
  c.moveTo(-48, 22); c.lineTo(-14, -8); c.lineTo(16, 22);
  c.closePath(); c.fill();
  c.fillStyle = '#2e5e8c';
  c.beginPath();
  c.moveTo(2, 22); c.lineTo(30, -14); c.lineTo(48, 22);
  c.closePath(); c.fill();
  c.restore();
  // hanging menu board (diff: price)
  c.strokeStyle = '#2c2118';
  c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(460, 108); c.lineTo(460, 146); c.stroke();
  c.beginPath(); c.moveTo(520, 108); c.lineTo(520, 146); c.stroke();
  shadedBox(c, 448, 146, 84, 64, '#22331f', '#33482e', '#141f12', 4);
  text(c, 'MENU', 490, 160, 14, '#e8c85a', 'center');
  text(c, a('menu') ? 'NASI 15' : 'NASI 12', 490, 180, 16, '#f2ede0', 'center');
  text(c, 'TEH 3', 490, 198, 13, '#c8d8c0', 'center');
  // mid-wall dressing: bottle shelves, route sign, sconces, posters.
  // All unconditional — identical in both panels.
  shelf(c, 34, 264, 158, 211);
  shelf(c, 380, 264, 186, 223);
  poster(c, 202, 192, 42, 58, 227, 'SOLO');
  signBoard(c, 246, 218, 108, 32, 'KERETA MAKAN', '#5e2e22', '#f2d98c', 13);
  for (const sx of [200, 400]) {
    glow(c, sx, 138, 44, 'rgba(255,205,120,0.55)', 0.7);
    c.fillStyle = '#2e6e5e';
    c.beginPath();
    c.moveTo(sx - 17, 146);
    c.quadraticCurveTo(sx, 118, sx + 17, 146);
    c.quadraticCurveTo(sx, 152, sx - 17, 146);
    c.fill();
    c.fillStyle = '#fff3c4';
    c.beginPath(); c.arc(sx, 148, 5.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#2c2118';
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(sx, 128); c.lineTo(sx, 104); c.stroke();
  }
  // valances over every window (the curtain difference stays untouched)
  for (const wx of [36, 236, 436]) {
    c.fillStyle = '#8c2e3e';
    c.beginPath();
    c.moveTo(wx - 4, 42);
    c.lineTo(wx + 132, 42);
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo(wx + 132 - i * 34 - 17, 66, wx + 132 - (i + 1) * 34, 48);
    }
    c.closePath(); c.fill();
    c.fillStyle = '#e8c85a';
    c.fillRect(wx - 4, 42, 136, 4);
  }
  // bunting under the ceiling + booth backs behind the tables
  c.strokeStyle = 'rgba(44,33,24,0.8)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(0, 18);
  c.quadraticCurveTo(300, 52, 600, 14);
  c.stroke();
  const buntCols = ['#c65b4a', '#e8c85a', '#2e6e5e', '#3e6fb0'];
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    const x = t * 600;
    const y = 18 + Math.sin(t * Math.PI) * 26 - t * 4;
    c.fillStyle = buntCols[i % 4];
    c.beginPath();
    c.moveTo(x - 11, y);
    c.lineTo(x + 11, y);
    c.lineTo(x, y + 22);
    c.closePath();
    c.fill();
  }
  for (const bx of [52, 364]) {
    shadedBox(c, bx, 306, 196, 104, '#8c2e3e', '#a83e50', '#5e1e2a', 14);
    c.fillStyle = 'rgba(255,220,180,0.35)';
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(bx + 26 + i * 30, 336, 4, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(bx + 26 + i * 30, 372, 4, 0, Math.PI * 2);
      c.fill();
    }
  }
  hangingLamp(c, 150, '#2e6e5e');
  hangingLamp(c, 300, a('shade') ? '#b0483e' : '#2e6e5e');
  hangingLamp(c, 450, '#2e6e5e');
  // Bimo the waiter, centre aisle, bow tie (diff: colour)
  person(c, 300, 506, 1.15, {
    skin: '#a86a42', shirt: '#f2ede0', pants: '#23233a', pose: 'tray', buttons: true,
  });
  c.fillStyle = '#23233a';
  c.beginPath();
  c.moveTo(280, 414); c.lineTo(320, 414); c.lineTo(313, 468); c.lineTo(287, 468);
  c.closePath(); c.fill();
  const bow = a('bowtie') ? '#2e8c5e' : '#c0392b';
  c.fillStyle = bow;
  c.beginPath();
  c.moveTo(300, 402); c.lineTo(282, 391); c.lineTo(282, 413);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(300, 402); c.lineTo(318, 391); c.lineTo(318, 413);
  c.closePath(); c.fill();
  c.beginPath(); c.arc(300, 402, 4.8, 0, Math.PI * 2); c.fill();
  // his tray with a covered dish
  c.fillStyle = '#c8ccd8';
  c.beginPath(); c.ellipse(342, 418, 32, 6, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#a8b4c8';
  c.beginPath(); c.arc(342, 418, 19, Math.PI, 0); c.fill();
  c.fillStyle = '#e8c85a';
  c.beginPath(); c.arc(342, 397, 4, 0, Math.PI * 2); c.fill();
  // tables
  diningTable(c, 150, 392);
  plate(c, 148, 386, !a('egg'));
  plate(c, 196, 398, true);
  c.fillStyle = '#f7ead0';
  roundRect(c, 96, 380, 12, 16, 3); c.fill();
  diningTable(c, 462, 392);
  plate(c, 420, 398, true);
  // flower vase (diff: blossom colour)
  c.strokeStyle = '#3f7a4a';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(438, 392); c.quadraticCurveTo(434, 376, 438, 366); c.stroke();
  c.fillStyle = '#3e6fb0';
  c.beginPath();
  c.moveTo(430, 394); c.lineTo(446, 394); c.lineTo(443, 378); c.lineTo(433, 378);
  c.closePath(); c.fill();
  c.fillStyle = a('flower') ? '#9a6ad8' : '#e87a9a';
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    c.beginPath();
    c.arc(438 + Math.cos(ang) * 8, 358 + Math.sin(ang) * 8, 6.4, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = '#f2d98c';
  c.beginPath(); c.arc(438, 358, 5, 0, Math.PI * 2); c.fill();
  // teapot with steam (diff: steam gone)
  c.fillStyle = '#c8ccd8';
  c.beginPath(); c.ellipse(512, 386, 17, 13, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#8b93a8';
  c.beginPath(); c.arc(512, 373, 5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 4.4;
  c.beginPath(); c.moveTo(496, 382); c.quadraticCurveTo(484, 378, 486, 388); c.stroke();
  if (!a('steam')) {
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 3;
    for (const dx of [-6, 6]) {
      c.beginPath();
      c.moveTo(512 + dx, 368);
      c.quadraticCurveTo(506 + dx, 352, 514 + dx, 338 + Math.sin(t * 2 + dx) * 3);
      c.stroke();
    }
  }
  // tableware: glasses, cutlery, napkins, salt cellars (identical both)
  for (const [gx, gy] of [[104, 404], [214, 382], [404, 380], [492, 406]]) {
    c.fillStyle = 'rgba(190,225,255,0.75)';
    roundRect(c, gx, gy, 11, 15, 3); c.fill();
    c.fillStyle = '#c97a3a';
    c.fillRect(gx + 1.6, gy + 5, 7.8, 8);
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 1.8;
    roundRect(c, gx, gy, 11, 15, 3); c.stroke();
  }
  c.strokeStyle = '#c8ccd8';
  c.lineWidth = 2.6;
  for (const [fx, fy] of [[118, 392], [182, 404], [452, 404], [530, 392]]) {
    c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 16, fy + 3); c.stroke();
  }
  for (const [nx, ny] of [[160, 406], [468, 384]]) {
    c.fillStyle = '#f7ead0';
    c.beginPath();
    c.moveTo(nx, ny); c.lineTo(nx + 12, ny - 13); c.lineTo(nx + 24, ny);
    c.closePath(); c.fill();
  }
  // diners peeking over the booth backs
  for (const [hx, hy, skin, hairCol, bun] of [
    [212, 338, '#c98a5e', '#241a16', false],
    [478, 336, '#a86a42', '#3a2418', true],
  ]) {
    c.fillStyle = '#5e3a6e';
    c.beginPath();
    c.ellipse(hx, hy + 26, 24, 16, 0, Math.PI, 0);
    c.fill();
    c.fillStyle = skin;
    c.beginPath(); c.arc(hx, hy, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = hairCol;
    c.beginPath();
    c.arc(hx, hy - 4, 15.4, Math.PI * 0.95, Math.PI * 2.05);
    c.quadraticCurveTo(hx, hy - 2, hx - 15, hy - 2);
    c.closePath(); c.fill();
    if (bun) { c.beginPath(); c.arc(hx - 14, hy - 12, 6.4, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#2b1c14';
    c.beginPath(); c.arc(hx - 5, hy + 1, 1.8, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(hx + 5, hy + 1, 1.8, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4630';
    c.lineWidth = 1.8;
    c.beginPath(); c.arc(hx, hy + 7, 5, 0.25, Math.PI - 0.25); c.stroke();
  }
  // rug diamonds down the aisle
  c.fillStyle = 'rgba(232,200,90,0.4)';
  for (const ry of [452, 478, 504]) {
    c.save();
    c.translate(300, ry);
    c.rotate(Math.PI / 4);
    c.fillRect(-7, -7, 14, 14);
    c.restore();
  }
  // seated diners at the edges
  person(c, 52, 486, 0.92, { skin: '#c98a5e', shirt: '#3e6fb0', pants: '#33334d', hat: 'straw', pose: 'carry' });
  person(c, 556, 486, 0.92, { skin: '#8a5a3a', shirt: '#7a4a8c', pants: '#5e3a5e', skirt: true, bun: true, pose: 'carry', flip: true });
  finishPanel(c);
}

// STOP 3 — sleeper car. Bunks both sides, the conductor's cap on its hook.
export function paintSleeper(c, a, t) {
  woodWall(c, 0, 440, '#3e5e66');
  wallpaper(c, 0, 440, 'rgba(190,225,255,0.07)');
  shelf(c, 24, 96, 150, 307);
  poster(c, 318, 214, 44, 58, 311, 'IJEN');
  stringBulbs(c, 30, 36, 570, 30, 30, 15, 313);
  const floor = c.createLinearGradient(0, 440, 0, PANEL_H);
  floor.addColorStop(0, '#4a3a52');
  floor.addColorStop(1, '#2c2138');
  c.fillStyle = floor;
  c.fillRect(0, 440, PANEL_W, PANEL_H - 440);
  c.fillStyle = '#6a3a52';
  c.beginPath();
  c.moveTo(216, 520); c.lineTo(262, 440); c.lineTo(338, 440); c.lineTo(384, 520);
  c.closePath(); c.fill();
  carriageWindow(c, 252, 56, 96, 128, 301, true);
  // the cap on its hook, centre (diff: badge gone)
  c.strokeStyle = '#2c2118';
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(300, 56); c.lineTo(300, 104); c.stroke();
  shadowEllipse(c, 306, 152, 40, 8, 0.3);
  c.fillStyle = '#3a5e94';
  c.beginPath();
  c.arc(300, 134, 34, Math.PI, 0);
  c.quadraticCurveTo(300, 146, 266, 134);
  c.fill();
  c.strokeStyle = '#16264a';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(300, 134, 34, Math.PI, 0);
  c.stroke();
  c.fillStyle = '#1a2c4a';
  c.beginPath();
  c.ellipse(320, 140, 34, 9, 0.12, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#e8c85a';
  c.fillRect(267, 128, 66, 7);
  if (!a('capbadge')) {
    c.fillStyle = '#f4d98c';
    c.beginPath(); c.arc(300, 114, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#b8862e';
    text(c, '★', 300, 115, 11, '#8c6420', 'center');
  }
  // bunks: frames, mattresses, blankets, pillows
  const bunk = (x, y, w, blanketCol) => {
    shadedBox(c, x, y, w, 26, '#5e4630', '#7a5c40', '#3e2c1c', 5);
    c.fillStyle = '#f2ede0';
    roundRect(c, x + 4, y - 14, w - 8, 18, 7); c.fill();
    c.fillStyle = blanketCol;
    roundRect(c, x + w * 0.3, y - 16, w * 0.66, 22, 7); c.fill();
    c.fillStyle = shade(blanketCol, 30);
    roundRect(c, x + w * 0.3, y - 16, w * 0.66, 8, 6); c.fill();
    c.fillStyle = '#ffffff';
    roundRect(c, x + 10, y - 24, 46, 20, 8); c.fill();
  };
  bunk(24, 168, 196, '#7a4a8c');
  bunk(24, 322, 196, a('blanket') ? '#2e8c8c' : '#c65b4a');
  bunk(380, 168, 196, '#3e6fb0');
  bunk(380, 322, 196, '#e8a13c');
  for (const x of [30, 208, 386, 564]) {
    c.fillStyle = '#4a3220';
    c.fillRect(x, 120, 9, 330);
  }
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(228, 180); c.lineTo(228, 440); c.stroke();
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(214, 220 + i * 48);
    c.lineTo(242, 220 + i * 48);
    c.stroke();
  }
  // teddy on the upper-left bunk (diff: ear gone)
  c.fillStyle = '#a87850';
  c.beginPath(); c.ellipse(96, 140, 17, 14, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(96, 120, 13, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(84, 110, 6.4, 0, Math.PI * 2); c.fill();
  if (!a('teddy')) {
    c.beginPath(); c.arc(108, 110, 6.4, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = '#e8d0ae';
  c.beginPath(); c.ellipse(96, 124, 7, 5.4, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2b1c14';
  c.beginPath(); c.arc(91, 118, 1.8, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(101, 118, 1.8, 0, Math.PI * 2); c.fill();
  // sleeping passenger, upper-right bunk
  c.fillStyle = '#c98a5e';
  c.beginPath(); c.arc(420, 142, 13, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#241a16';
  c.beginPath(); c.arc(418, 136, 13, Math.PI * 0.9, Math.PI * 1.9); c.fill();
  text(c, 'z', 442, 124 + Math.sin(t * 1.6) * 3, 17, '#bcd4ff', 'center');
  text(c, 'z', 456, 108 + Math.sin(t * 1.6 + 1) * 3, 13, '#8fb0e0', 'center');
  // reading lamp, left wall (diff: dark)
  c.strokeStyle = '#2c2118';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(96, 196); c.lineTo(118, 196); c.stroke();
  if (!a('readlamp')) glow(c, 124, 200, 62, 'rgba(255,205,120,0.65)', 0.85);
  c.fillStyle = a('readlamp') ? '#5a6480' : '#ffd98a';
  c.beginPath();
  c.moveTo(106, 208); c.lineTo(118, 182); c.lineTo(142, 208);
  c.closePath(); c.fill();
  // right bunk curtain (diff: gold stripe gone)
  c.fillStyle = '#5e3a6e';
  c.beginPath();
  c.moveTo(424, 150);
  c.lineTo(524, 150);
  c.quadraticCurveTo(510, 220, 520, 272);
  c.lineTo(432, 272);
  c.quadraticCurveTo(440, 216, 424, 150);
  c.fill();
  c.strokeStyle = 'rgba(30,18,44,0.5)';
  c.lineWidth = 3;
  for (const fx of [452, 478, 502]) {
    c.beginPath();
    c.moveTo(fx, 152);
    c.quadraticCurveTo(fx - 6, 214, fx, 270);
    c.stroke();
  }
  if (!a('curtainstripe')) {
    c.fillStyle = '#e8c85a';
    c.fillRect(430, 252, 88, 9);
  }
  // luggage rack + tagged suitcase, top right (diff: tag blank)
  c.fillStyle = '#4a3220';
  c.fillRect(380, 104, 196, 8);
  shadedBox(c, 404, 56, 96, 48, '#8a5a34', '#a87a4c', '#5e3c20', 6);
  c.fillStyle = '#5e3c20';
  c.fillRect(444, 56, 10, 48);
  c.strokeStyle = '#e8d9b0';
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(452, 104); c.lineTo(452, 116); c.stroke();
  c.fillStyle = '#f2e4c4';
  roundRect(c, 438, 116, 30, 20, 3); c.fill();
  if (!a('tag')) text(c, 'WIRYO', 453, 127, 10, '#7a3a2e', 'center');
  // book on the lower-left bunk (diff: cover colour)
  c.save();
  c.translate(196, 352);
  c.rotate(-0.12);
  shadedBox(c, -24, -9, 48, 18, a('book') ? '#c0392b' : '#2e6e5e', '#ffffff', '#333333', 3);
  c.fillStyle = '#f7ead0';
  c.fillRect(-20, -5, 40, 3);
  c.fillRect(-20, 1, 32, 3);
  c.restore();
  // alarm clock on the side table (diff: time)
  shadedBox(c, 484, 374, 64, 10, '#5e4630', '#7a5c40', '#3e2c1c', 3);
  c.fillStyle = '#3e2c1c';
  c.fillRect(492, 384, 8, 56);
  c.fillRect(532, 384, 8, 56);
  c.fillStyle = '#f7ead0';
  c.beginPath(); c.arc(516, 352, 24, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#c65b4a';
  c.lineWidth = 4.4;
  c.beginPath(); c.arc(516, 352, 24, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#c65b4a';
  c.beginPath(); c.arc(500, 330, 7, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(532, 330, 7, 0, Math.PI * 2); c.fill();
  const alarmHour = a('alarm') ? 4 : 5;
  const ha = (alarmHour / 12) * Math.PI * 2;
  c.strokeStyle = '#232338';
  c.lineCap = 'round';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(516, 352); c.lineTo(516 + Math.sin(ha) * 12, 352 - Math.cos(ha) * 12); c.stroke();
  c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(516, 352); c.lineTo(516, 336); c.stroke();
  // slippers on the carpet (diff: one gone)
  const slipper = (x, y) => {
    shadowEllipse(c, x, y + 4, 20, 5, 0.3);
    c.fillStyle = '#e87a9a';
    c.beginPath();
    c.ellipse(x, y, 19, 8, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#c65b7a';
    c.beginPath();
    c.ellipse(x + 8, y - 4, 10, 6, 0, Math.PI, 0);
    c.fill();
  };
  slipper(362, 480);
  if (!a('slipper')) slipper(398, 484);
  // Tini the attendant in the aisle
  person(c, 300, 502, 1.0, {
    skin: '#c98a5e', shirt: '#2e6e8c', pants: '#33334d', skirt: true,
    bun: true, pose: 'lantern', sash: '#e8c85a',
  });
  glow(c, 334, 434, 46, 'rgba(255,205,120,0.65)', 0.8);
  shadedBox(c, 325, 422, 18, 24, '#ffd98a', '#fff3c4', '#c89850', 4);
  plantPot(c, 566, 502, 0.8);
  finishPanel(c);
}

// STOP 4 — baggage car. Crates, sacks, a bicycle, Si Belang the cat.
export function paintBaggage(c, a, t) {
  woodWall(c, 0, 440, '#5e4a34');
  wallpaper(c, 0, 440, 'rgba(255,226,180,0.05)');
  plankFloor(c, 440, '#4a3826', 'rgba(255,205,120,0.10)');
  // ceiling beams + hanging hooks with a spare cap and satchel
  c.fillStyle = 'rgba(36,24,14,0.9)';
  for (const bx of [70, 270, 470]) c.fillRect(bx, 0, 30, 26);
  c.strokeStyle = '#241a0e';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(382, 26); c.lineTo(382, 58); c.stroke();
  c.fillStyle = '#274068';
  c.beginPath(); c.arc(382, 68, 16, Math.PI, 0); c.fill();
  c.beginPath(); c.ellipse(388, 68, 22, 5, 0.1, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f4d98c';
  c.beginPath(); c.arc(382, 58, 3.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(232, 26); c.lineTo(232, 52); c.stroke();
  shadedBox(c, 212, 52, 42, 34, '#8a5a34', '#a87a4c', '#5e3c20', 5);
  c.strokeStyle = '#5e3c20';
  c.lineWidth = 3.4;
  c.beginPath(); c.arc(233, 52, 12, Math.PI, 0); c.stroke();
  // slatted vent with light shafts, top left
  shadedBox(c, 36, 36, 110, 74, '#3a2c1c', '#54402a', '#241a0e', 5);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#8fb0d8' : '#5e7ea8';
    c.fillRect(44, 44 + i * 13, 94, 7);
  }
  c.save();
  c.globalAlpha = 0.16;
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = '#bcd4ff';
  c.beginPath();
  c.moveTo(44, 110); c.lineTo(138, 110); c.lineTo(300, 440); c.lineTo(120, 440);
  c.closePath(); c.fill();
  c.restore();
  // bicycle hanging on the wall (diff: bell gone)
  c.strokeStyle = '#2c3550';
  c.lineWidth = 5;
  for (const wx of [104, 200]) {
    c.beginPath(); c.arc(wx, 168, 30, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 1.8;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      c.beginPath();
      c.moveTo(wx, 168);
      c.lineTo(wx + Math.cos(ang) * 29, 168 + Math.sin(ang) * 29);
      c.stroke();
    }
    c.lineWidth = 5;
  }
  c.strokeStyle = '#b0483e';
  c.lineWidth = 5.4;
  c.beginPath();
  c.moveTo(104, 168); c.lineTo(140, 128); c.lineTo(188, 130); c.lineTo(200, 168);
  c.moveTo(140, 128); c.lineTo(152, 168); c.lineTo(104, 168);
  c.moveTo(152, 168); c.lineTo(188, 130);
  c.stroke();
  c.strokeStyle = '#2c2118';
  c.lineWidth = 4.4;
  c.beginPath(); c.moveTo(188, 130); c.lineTo(196, 114); c.stroke();
  c.beginPath(); c.moveTo(184, 112); c.quadraticCurveTo(198, 104, 208, 114); c.stroke();
  c.fillStyle = '#5e4630';
  c.beginPath(); c.ellipse(136, 122, 15, 6, 0, 0, Math.PI * 2); c.fill();
  if (!a('bicycle')) {
    c.fillStyle = '#f4d98c';
    c.beginPath(); c.arc(186, 116, 7, Math.PI, 0); c.fill();
    c.fillRect(178, 115, 16, 3.4);
  }
  // hanging lantern, centre (diff: dark)
  c.strokeStyle = '#241a0e';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(300, 0); c.lineTo(300, 78); c.stroke();
  if (!a('lantern')) glow(c, 300, 110, 96, 'rgba(255,205,120,0.65)', 0.9);
  shadedBox(c, 282, 82, 36, 52, a('lantern') ? '#5a6480' : '#ffd98a', '#fff3c4', '#8c6420', 6);
  c.strokeStyle = '#3a2c1c';
  c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(300, 82); c.lineTo(300, 134); c.stroke();
  c.beginPath(); c.moveTo(282, 108); c.lineTo(318, 108); c.stroke();
  c.fillStyle = '#3a2c1c';
  c.beginPath();
  c.moveTo(278, 84); c.lineTo(300, 66); c.lineTo(322, 84);
  c.closePath(); c.fill();
  // sliding door, right, with padlock (diff: open)
  shadedBox(c, 436, 116, 124, 324, '#4a5e66', '#62808a', '#2e3e44', 6);
  c.strokeStyle = 'rgba(20,30,36,0.55)';
  c.lineWidth = 3;
  for (let y = 156; y < 430; y += 46) {
    c.beginPath(); c.moveTo(442, y); c.lineTo(554, y); c.stroke();
  }
  c.fillStyle = '#2c3e44';
  roundRect(c, 462, 132, 72, 40, 5); c.fill();
  text(c, 'BAGASI', 498, 153, 16, '#d8e8f4', 'center');
  c.fillStyle = '#8b93a8';
  roundRect(c, 458, 188, 30, 12, 3); c.fill();
  const lockY = a('padlock') ? 214 : 206;
  c.strokeStyle = '#c8ccd8';
  c.lineWidth = 4.4;
  c.beginPath();
  if (a('padlock')) c.arc(480, lockY - 8, 10, Math.PI * 1.1, Math.PI * 2.15);
  else c.arc(473, lockY - 8, 10, Math.PI, 0);
  c.stroke();
  shadedBox(c, 458, lockY, 30, 26, '#e8c85a', '#f7e29a', '#b8983a', 4);
  c.fillStyle = '#5e4a14';
  c.beginPath(); c.arc(473, lockY + 11, 4, 0, Math.PI * 2); c.fill();
  // luggage shelf over the door: hatboxes and suitcases with stickers
  c.fillStyle = '#3a2a18';
  c.fillRect(428, 100, 146, 9);
  shadedBox(c, 436, 62, 58, 38, '#7a4a8c', '#9a6ad8', '#523266', 6);
  shadedBox(c, 500, 70, 66, 30, '#2e6e5e', '#3e8c7a', '#1e4a3e', 6);
  c.fillStyle = '#f2e4c4';
  c.fillRect(448, 74, 15, 11);
  c.fillRect(516, 79, 15, 11);
  c.fillStyle = '#e87a9a';
  c.beginPath(); c.arc(478, 80, 6, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f2d98c';
  c.beginPath(); c.arc(548, 84, 5.4, 0, Math.PI * 2); c.fill();
  // timetable board + travel poster on the centre-right wall
  shadedBox(c, 336, 146, 88, 104, '#22331f', '#33482e', '#141f12', 4);
  text(c, 'JADWAL', 380, 164, 15, '#e8c85a', 'center');
  c.fillStyle = 'rgba(242,237,224,0.85)';
  for (let i = 0; i < 5; i++) c.fillRect(348, 182 + i * 13, 64 - (i % 3) * 14, 4.6);
  poster(c, 452, 268, 44, 58, 31, 'SOLO');
  // cobweb in the top-left corner, dust motes in the vent light
  c.strokeStyle = 'rgba(230,235,248,0.4)';
  c.lineWidth = 1.6;
  for (const rr of [18, 32, 46]) {
    c.beginPath();
    c.arc(0, 0, rr, 0.15, Math.PI / 2 - 0.15);
    c.stroke();
  }
  for (const ang of [0.3, 0.7, 1.1]) {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(ang) * 52, Math.sin(ang) * 52);
    c.stroke();
  }
  const motes = rng(37);
  c.fillStyle = 'rgba(255,240,200,0.55)';
  for (let i = 0; i < 34; i++) {
    c.beginPath();
    c.arc(70 + motes() * 210, 120 + motes() * 300, 1.5 + motes() * 1.6, 0, Math.PI * 2);
    c.fill();
  }
  // crate stacks
  crate(c, 76, 214, 104, 72, '#9a6b42', a('label') ? 'SBY' : 'JKT');
  text(c, a('label') ? 'SURABAYA' : 'JAKARTA', 128, 300, 13, '#f2e4c4', 'center');
  crate(c, 52, 300, 84, 66, '#8a5f3a');
  crate(c, 148, 316, 76, 58, '#a87a4c', 'TEH');
  crate(c, 236, 356, 128, 82, '#9a6b42');
  // stencilled arrow on the big crate (diff: flipped)
  c.fillStyle = '#f2e4c4';
  c.save();
  c.translate(300, 396);
  c.scale(a('arrow') ? -1 : 1, 1);
  c.beginPath();
  c.moveTo(-38, -9); c.lineTo(16, -9); c.lineTo(16, -20); c.lineTo(44, 0);
  c.lineTo(16, 20); c.lineTo(16, 9); c.lineTo(-38, 9);
  c.closePath(); c.fill();
  c.restore();
  text(c, 'THIS SIDE UP', 300, 428, 11, '#f2e4c4', 'center');
  // platform scale (diff: needle)
  shadowEllipse(c, 210, 442, 56, 9, 0.4);
  shadedBox(c, 168, 402, 84, 36, '#3e5e66', '#62808a', '#24383e', 5);
  c.strokeStyle = '#24383e';
  c.lineWidth = 7;
  c.beginPath(); c.moveTo(210, 402); c.lineTo(210, 348); c.stroke();
  c.fillStyle = '#f7ead0';
  c.beginPath(); c.arc(210, 326, 27, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#24383e';
  c.lineWidth = 4.4;
  c.beginPath(); c.arc(210, 326, 27, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#24383e';
  for (let i = 0; i <= 6; i++) {
    const ang = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
    c.beginPath();
    c.arc(210 + Math.cos(ang) * 20, 326 + Math.sin(ang) * 20, 2, 0, Math.PI * 2);
    c.fill();
  }
  const needleAng = a('scale') ? Math.PI * 2.05 : Math.PI * 1.35;
  c.strokeStyle = '#c0392b';
  c.lineWidth = 3.6;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(210, 326);
  c.lineTo(210 + Math.cos(needleAng) * 21, 326 + Math.sin(needleAng) * 21);
  c.stroke();
  sack(c, 182, 362, 52, 46, '#b8a888');
  // Si Belang the cat on her crate (diff: bell gone)
  crate(c, 368, 330, 104, 84, '#8a5f3a', 'IKAN');
  cat(c, 398, 330, 1.02, '#5a5a74');
  c.fillStyle = '#c65b4a';
  c.fillRect(410, 306, 17, 6);
  if (!a('bell')) {
    c.fillStyle = '#f4d98c';
    c.beginPath(); c.arc(418, 316, 5.4, 0, Math.PI * 2); c.fill();
  }
  // sacks, right foreground (diff: one missing)
  sack(c, 472, 424, 54, 66, '#a89a7a');
  if (!a('sacks')) sack(c, 516, 414, 56, 76, '#b8a888');
  // rope coil, left floor (diff: one loop fewer)
  shadowEllipse(c, 96, 486, 48, 9, 0.35);
  const loops = a('rope') ? 2 : 3;
  for (let i = 0; i < loops; i++) {
    c.strokeStyle = i % 2 ? '#a8875e' : '#c4a06e';
    c.lineWidth = 8;
    c.beginPath();
    c.ellipse(96, 472 - i * 11, 40 - i * 7, 14 - i * 2.4, 0, 0, Math.PI * 2);
    c.stroke();
  }
  // hand trolley stacked with suitcases, left foreground
  shadowEllipse(c, 44, 508, 42, 8, 0.4);
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(18, 506); c.lineTo(34, 404); c.stroke();
  c.beginPath(); c.moveTo(66, 506); c.lineTo(52, 404); c.stroke();
  c.beginPath(); c.moveTo(34, 404); c.lineTo(52, 404); c.stroke();
  c.fillStyle = '#2c2c3e';
  c.beginPath(); c.arc(20, 504, 11, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(64, 504, 11, 0, Math.PI * 2); c.fill();
  shadedBox(c, 12, 452, 62, 42, '#b0483e', '#d0685a', '#7a3028', 6);
  shadedBox(c, 18, 414, 52, 38, '#3e6fb0', '#5e94d0', '#2a4e7a', 6);
  c.fillStyle = '#f2e4c4';
  c.fillRect(24, 466, 16, 12);
  c.fillRect(30, 426, 14, 11);
  text(c, 'FRAGILE', 43, 486, 10, '#f7ead0', 'center');
  // straw scattered on the floorboards + a second porter by the sacks
  const straw = rng(41);
  c.strokeStyle = 'rgba(232,200,120,0.65)';
  c.lineWidth = 2.2;
  for (let i = 0; i < 26; i++) {
    const x = 90 + straw() * 460;
    const y = 452 + straw() * 58;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 10 + straw() * 14, y + (straw() - 0.5) * 6);
    c.stroke();
  }
  person(c, 428, 514, 0.88, {
    skin: '#a86a42', shirt: '#3e6fb0', pants: '#4a3a2c', hat: 'cap',
    hatColor: '#b0483e', pose: 'hips',
  });
  // Joko peeking round the crates with a manifest
  person(c, 332, 512, 0.9, {
    skin: '#8a5a3a', shirt: '#e8a13c', pants: '#33334d', hat: 'straw',
    pose: 'carry',
  });
  c.fillStyle = '#f7ead0';
  c.save();
  c.translate(332, 462);
  c.rotate(-0.08);
  c.fillRect(-17, -22, 34, 44);
  c.fillStyle = '#8b93a8';
  for (let i = 0; i < 4; i++) c.fillRect(-12, -14 + i * 9, 24, 3);
  c.restore();
  void t;
  finishPanel(c);
}

// STOP 5 — locomotive cab. Gauges, firebox, Pak Darto at the regulator.
export function paintCab(c, a, t) {
  skyGradient(c, [[0, '#2c2c3e'], [0.6, '#3a3444'], [1, '#241e2c']]);
  // front windows with the track ahead and the signal (diff: red)
  for (const wx of [330, 452]) {
    shadedBox(c, wx - 6, 58, 124, 140, '#1c1c2e', '#33334d', '#10101e', 10);
    const g = c.createLinearGradient(0, 64, 0, 192);
    g.addColorStop(0, '#101736');
    g.addColorStop(0.72, '#2e4470');
    g.addColorStop(1, '#4a5e52');
    c.fillStyle = g;
    roundRect(c, wx, 64, 112, 128, 8);
    c.fill();
    c.save();
    roundRect(c, wx, 64, 112, 128, 8);
    c.clip();
    stars(c, wx, 16, 120, 0.8);
    c.fillStyle = '#16281e';
    c.beginPath();
    c.moveTo(wx, 192); c.lineTo(wx + 44, 138); c.lineTo(wx + 68, 138); c.lineTo(wx + 112, 192);
    c.closePath(); c.fill();
    c.strokeStyle = '#c8ccd8';
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(wx + 48, 140); c.lineTo(wx + 30, 192); c.stroke();
    c.beginPath(); c.moveTo(wx + 64, 140); c.lineTo(wx + 84, 192); c.stroke();
    c.restore();
  }
  moon(c, 372, 92, 13);
  // signal gantry outside the right window
  c.strokeStyle = '#10101e';
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(468, 192); c.lineTo(468, 140); c.stroke();
  shadedBox(c, 456, 138, 24, 44, '#10101e', '#232338', '#080814', 5);
  const sigCol = a('signal') ? '#ff5a4a' : '#5ee08c';
  glow(c, 468, 160, 34, a('signal') ? 'rgba(255,90,74,0.8)' : 'rgba(94,224,140,0.8)', 0.9);
  c.fillStyle = sigCol;
  c.beginPath(); c.arc(468, 160, 8, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3a3a52';
  c.beginPath(); c.arc(468, 150, 4.6, 0, Math.PI * 2); c.fill();
  // brass cab plate (diff: number)
  shadedBox(c, 252, 76, 96, 40, '#b8862e', '#e8c85a', '#7a5a1c', 8);
  text(c, a('plate') ? 'CC 24' : 'CC 42', 300, 97, 24, '#3a2c08', 'center');
  // gauge cluster, left wall (diff: big needle)
  const gauge = (x, y, r, ang, label) => {
    c.fillStyle = '#f7ead0';
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8c6420';
    c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#3a2c14';
    for (let i = 0; i <= 8; i++) {
      const aa = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      c.beginPath();
      c.arc(x + Math.cos(aa) * (r - 8), y + Math.sin(aa) * (r - 8), 2.2, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#c0392b';
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(ang) * (r - 11), y + Math.sin(ang) * (r - 11));
    c.stroke();
    c.fillStyle = '#3a2c14';
    c.beginPath(); c.arc(x, y, 4.4, 0, Math.PI * 2); c.fill();
    text(c, label, x, y + r - 13, 11, '#7a5a1c', 'center');
  };
  gauge(66, 152, 32, Math.PI * 1.7, 'AIR');
  gauge(150, 140, 44, a('gauge') ? Math.PI * 0.95 : Math.PI * 1.85, 'STEAM');
  gauge(234, 152, 32, Math.PI * 1.45, 'VAC');
  // pipes along the top with the valve wheel (diff: wheel colour)
  c.strokeStyle = '#8c6420';
  c.lineWidth = 9;
  c.beginPath(); c.moveTo(0, 42); c.lineTo(600, 42); c.stroke();
  c.strokeStyle = '#b8862e';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 38); c.lineTo(600, 38); c.stroke();
  c.strokeStyle = '#8c6420';
  c.lineWidth = 8;
  c.beginPath(); c.moveTo(512, 42); c.lineTo(512, 300); c.stroke();
  const valveCol = a('valve') ? '#2e8c5e' : '#c0392b';
  c.strokeStyle = valveCol;
  c.lineWidth = 6;
  c.beginPath(); c.arc(512, 300, 24, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.5;
    c.beginPath();
    c.moveTo(512, 300);
    c.lineTo(512 + Math.cos(ang) * 23, 300 + Math.sin(ang) * 23);
    c.stroke();
  }
  c.fillStyle = valveCol;
  c.beginPath(); c.arc(512, 300, 6, 0, Math.PI * 2); c.fill();
  // boiler backhead + firebox (diff: door shut)
  shadedBox(c, 228, 268, 170, 196, '#33334d', '#4a4a66', '#1c1c2e', 16);
  for (const [rx, ry] of [[246, 288], [380, 288], [246, 444], [380, 444]]) {
    c.fillStyle = '#8b93a8';
    c.beginPath(); c.arc(rx, ry, 5, 0, Math.PI * 2); c.fill();
  }
  if (!a('firebox')) {
    glow(c, 313, 368, 120, 'rgba(255,140,60,0.75)', 0.95);
    const fg = c.createRadialGradient(313, 378, 4, 313, 368, 52);
    fg.addColorStop(0, '#fff3c4');
    fg.addColorStop(0.45, '#ffb85e');
    fg.addColorStop(0.8, '#e85e2e');
    fg.addColorStop(1, '#8c2e14');
    c.fillStyle = fg;
    roundRect(c, 266, 322, 94, 92, 12);
    c.fill();
    c.fillStyle = 'rgba(60,20,8,0.85)';
    for (const [dx, dy, r] of [[-24, 30, 15], [4, 36, 18], [28, 28, 13]]) {
      c.beginPath();
      c.arc(313 + dx, 368 + dy, r, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#10101e';
    c.lineWidth = 6;
    roundRect(c, 266, 322, 94, 92, 12);
    c.stroke();
    // open door swung to the side
    shadedBox(c, 362, 322, 34, 92, '#4a4a66', '#66668a', '#2c2c44', 8);
    c.fillStyle = '#e8c85a';
    c.beginPath(); c.arc(388, 368, 5, 0, Math.PI * 2); c.fill();
  } else {
    shadedBox(c, 266, 322, 94, 92, '#4a4a66', '#66668a', '#2c2c44', 12);
    c.strokeStyle = '#232338';
    c.lineWidth = 4;
    c.beginPath(); c.arc(313, 368, 26, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#e8c85a';
    c.beginPath(); c.arc(313, 368, 7, 0, Math.PI * 2); c.fill();
    glow(c, 313, 368, 40, 'rgba(255,140,60,0.35)', 0.5);
  }
  // regulator lever in its quadrant (diff: notch)
  shadowEllipse(c, 432, 470, 56, 10, 0.45);
  c.fillStyle = '#232338';
  c.beginPath();
  c.moveTo(396, 462);
  c.quadraticCurveTo(432, 392, 470, 462);
  c.closePath(); c.fill();
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    const ang = Math.PI * (1.15 + i * 0.18);
    c.beginPath();
    c.moveTo(433 + Math.cos(ang) * 44, 462 + Math.sin(ang) * 44);
    c.lineTo(433 + Math.cos(ang) * 56, 462 + Math.sin(ang) * 56);
    c.stroke();
  }
  const leverAng = a('lever') ? Math.PI * 1.62 : Math.PI * 1.42;
  const lx = 433 + Math.cos(leverAng) * 104;
  const ly = 462 + Math.sin(leverAng) * 104;
  c.strokeStyle = '#c8ccd8';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.beginPath(); c.moveTo(433, 462); c.lineTo(lx, ly); c.stroke();
  c.fillStyle = '#c0392b';
  c.beginPath(); c.arc(lx, ly, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#e87a63';
  c.beginPath(); c.arc(lx - 4, ly - 4, 4.6, 0, Math.PI * 2); c.fill();
  // Pak Darto the engineer, scarf (diff: colour)
  person(c, 160, 504, 1.08, {
    skin: '#8a5a3a', shirt: '#3a4a5e', pants: '#23233a', hat: 'cap',
    hatColor: '#33334d', pose: 'point', moustache: true, buttons: true,
  });
  c.fillStyle = a('scarf') ? '#3e6fb0' : '#c65b4a';
  roundRect(c, 142, 392, 36, 12, 6); c.fill();
  c.beginPath();
  c.moveTo(166, 400); c.lineTo(180, 400); c.lineTo(176, 438); c.lineTo(164, 438);
  c.closePath(); c.fill();
  // enamel mug on its shelf (diff: colour)
  c.fillStyle = '#4a3220';
  c.fillRect(56, 344, 84, 8);
  const mugCol = a('mug') ? '#e8c85a' : '#3e6fb0';
  shadedBox(c, 82, 316, 28, 28, mugCol, shade(mugCol, 40), shade(mugCol, -40), 4);
  c.strokeStyle = mugCol;
  c.lineWidth = 4.4;
  c.beginPath(); c.arc(114, 330, 9, -1.2, 1.2); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.7)';
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(96, 310);
  c.quadraticCurveTo(90, 296, 98, 284 + Math.sin(t * 2.4) * 3);
  c.stroke();
  // coal pile + shovel (diff: shovel gone)
  c.fillStyle = '#1c1c26';
  c.beginPath();
  c.moveTo(420, 520);
  c.quadraticCurveTo(500, 438, 600, 486);
  c.lineTo(600, 520);
  c.closePath(); c.fill();
  const cr = rng(401);
  c.fillStyle = '#33334a';
  for (let i = 0; i < 26; i++) {
    c.beginPath();
    c.arc(448 + cr() * 140, 472 + cr() * 40, 4 + cr() * 7, 0, Math.PI * 2);
    c.fill();
  }
  if (!a('shovel')) {
    c.strokeStyle = '#8a6242';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(486, 410); c.lineTo(516, 474); c.stroke();
    c.fillStyle = '#8b93a8';
    c.beginPath();
    c.moveTo(502, 466); c.lineTo(534, 466); c.lineTo(526, 498); c.lineTo(508, 498);
    c.closePath(); c.fill();
    c.strokeStyle = '#5e4630';
    c.lineWidth = 5;
    c.beginPath(); c.arc(484, 404, 10, 0, Math.PI * 2); c.stroke();
  }
  // riveted boiler bands, tool rack and a safety poster fill the cab walls
  c.fillStyle = 'rgba(200,204,216,0.55)';
  for (let x = 240; x <= 388; x += 18) {
    c.beginPath(); c.arc(x, 282, 2.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x, 452, 2.6, 0, Math.PI * 2); c.fill();
  }
  poster(c, 24, 196, 46, 62, 401, 'AWAS');
  shelf(c, 420, 252, 128, 409);
  c.strokeStyle = '#8b93a8';
  c.lineWidth = 4.4;
  c.lineCap = 'round';
  for (const tx of [28, 46, 64]) {
    c.beginPath(); c.moveTo(tx, 286); c.lineTo(tx + 6, 330); c.stroke();
    c.fillStyle = '#c8ccd8';
    c.beginPath(); c.arc(tx, 282, 6, 0, Math.PI * 2); c.fill();
  }
  // hanging oil can + whistle cord
  c.strokeStyle = '#c8ccd8';
  c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(262, 42); c.quadraticCurveTo(252, 120, 262, 196); c.stroke();
  c.fillStyle = '#e8c85a';
  c.beginPath(); c.arc(262, 204, 7, 0, Math.PI * 2); c.fill();
  lampPost(c, 40, 504, 120, true);
  finishPanel(c);
}

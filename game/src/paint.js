// paint.js — shared painted primitives for every scene: gradients, glow, grain,
// people with faces and clothes, lamps, crates, signs, cats, birds, mountains.
// Scenes are drawn in panel-local coordinates, 600 x 520. Everything here is
// shaded and layered (never flat vector): each shape carries a light side, a
// shadow side and a soft contact shadow so the two panels read as paintings.

export const PANEL_W = 600;
export const PANEL_H = 520;

// Deterministic pseudo-random from a seed, so both panels share texture and
// the game renders identically every run.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function glow(c, x, y, r, color, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save();
  c.globalAlpha = alpha;
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

export function shadowEllipse(c, x, y, rx, ry, alpha = 0.35) {
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = '#10101e';
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

export function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

// A shaded box: face, top light, side shade, edge line. Used for crates,
// carriages, buildings, counters.
export function shadedBox(c, x, y, w, h, face, top, side, r = 4) {
  c.fillStyle = side;
  roundRect(c, x + 3, y + 3, w, h, r);
  c.fill();
  c.fillStyle = face;
  roundRect(c, x, y, w, h, r);
  c.fill();
  c.fillStyle = top;
  roundRect(c, x, y, w, Math.min(10, h * 0.22), r);
  c.fill();
  c.strokeStyle = 'rgba(16,14,30,0.45)';
  c.lineWidth = 1.6;
  roundRect(c, x, y, w, h, r);
  c.stroke();
}

export function stars(c, seed, count, maxY = 240, alpha = 0.9) {
  const r = rng(seed);
  c.save();
  for (let i = 0; i < count; i++) {
    const x = r() * PANEL_W;
    const y = r() * maxY;
    const s = 0.7 + r() * 1.7;
    c.globalAlpha = alpha * (0.35 + r() * 0.65);
    c.fillStyle = r() > 0.25 ? '#fff6dd' : '#bcd4ff';
    c.beginPath();
    c.arc(x, y, s, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

export function moon(c, x, y, r, tint = '#f7ead0') {
  glow(c, x, y, r * 3.4, 'rgba(247,234,208,0.5)', 0.5);
  c.fillStyle = tint;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = 'rgba(190,170,140,0.5)';
  for (const [dx, dy, dr] of [[-0.35, -0.2, 0.18], [0.3, 0.25, 0.14], [0.05, -0.45, 0.11], [-0.15, 0.4, 0.1]]) {
    c.beginPath();
    c.arc(x + dx * r, y + dy * r, dr * r, 0, Math.PI * 2);
    c.fill();
  }
}

export function sunDisc(c, x, y, r, core = '#fff3c4', halo = 'rgba(255,190,90,0.55)') {
  glow(c, x, y, r * 4.2, halo, 0.8);
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, '#fffbe8');
  g.addColorStop(0.75, core);
  g.addColorStop(1, '#ffb85e');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

// Layered mountain / hill silhouette with a lit rim on the top edge.
export function ridge(c, seed, baseY, amp, color, rim) {
  const r = rng(seed);
  const pts = [];
  for (let x = -20; x <= PANEL_W + 20; x += 40) pts.push([x, baseY - r() * amp]);
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(-20, PANEL_H);
  for (const [x, y] of pts) c.lineTo(x, y);
  c.lineTo(PANEL_W + 20, PANEL_H);
  c.closePath();
  c.fill();
  c.strokeStyle = rim;
  c.lineWidth = 2;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
}

export function lampPost(c, x, groundY, h, lit = true, warm = '#ffd98a') {
  shadowEllipse(c, x + 6, groundY + 4, 26, 6, 0.3);
  c.strokeStyle = '#232338';
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(x, groundY);
  c.lineTo(x, groundY - h);
  c.stroke();
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(x - 9, groundY - h + 26);
  c.lineTo(x + 9, groundY - h + 26);
  c.stroke();
  // lantern cage
  const ly = groundY - h;
  c.fillStyle = '#2c2c44';
  c.beginPath();
  c.moveTo(x - 15, ly + 4);
  c.lineTo(x, ly - 16);
  c.lineTo(x + 15, ly + 4);
  c.closePath();
  c.fill();
  if (lit) glow(c, x, ly + 14, 74, 'rgba(255,205,120,0.65)', 0.75);
  const g = c.createRadialGradient(x, ly + 14, 1, x, ly + 14, 15);
  g.addColorStop(0, lit ? '#fff8e2' : '#8b93a8');
  g.addColorStop(1, lit ? warm : '#565e74');
  c.fillStyle = g;
  roundRect(c, x - 11, ly + 3, 22, 24, 5);
  c.fill();
  c.strokeStyle = '#232338';
  c.lineWidth = 2;
  roundRect(c, x - 11, ly + 3, 22, 24, 5);
  c.stroke();
  c.beginPath();
  c.moveTo(x, ly + 3);
  c.lineTo(x, ly + 27);
  c.stroke();
}

// A person with a face, hair or hat, clothes and a pose. (x, y) is the ground
// point between the feet; s scales a ~118px-tall figure.
export function person(c, x, y, s, o = {}) {
  const skin = o.skin || '#c98a5e';
  const shirt = o.shirt || '#3e6fb0';
  const shirtDark = o.shirtDark || shade(shirt, -34);
  const pants = o.pants || '#33334d';
  const hair = o.hair || '#241a16';
  const flip = o.flip ? -1 : 1;
  shadowEllipse(c, x + 5 * s, y + 3 * s, 30 * s, 7 * s, 0.34);
  c.save();
  c.translate(x, y);
  c.scale(flip * s, s);
  // legs
  c.fillStyle = pants;
  if (o.skirt) {
    c.beginPath();
    c.moveTo(-13, -58);
    c.lineTo(13, -58);
    c.lineTo(19, -4);
    c.lineTo(-19, -4);
    c.closePath();
    c.fill();
    c.fillStyle = shade(pants, 22);
    c.beginPath();
    c.moveTo(-13, -58);
    c.lineTo(0, -58);
    c.lineTo(-4, -4);
    c.lineTo(-19, -4);
    c.closePath();
    c.fill();
    // batik dots + hem band on the skirt
    c.fillStyle = 'rgba(247,234,208,0.5)';
    for (const [dx, dy] of [[-10, -44], [2, -50], [10, -40], [-6, -28], [7, -22], [-12, -16], [0, -12]]) {
      c.beginPath(); c.arc(dx, dy, 1.9, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = 'rgba(232,200,90,0.75)';
    c.fillRect(-18, -9, 36, 3.4);
  } else {
    roundRect(c, -13, -56, 11, 54, 4); c.fill();
    roundRect(c, 3, -56, 11, 54, 4); c.fill();
    c.fillStyle = shade(pants, 20);
    roundRect(c, -13, -56, 5, 54, 3); c.fill();
  }
  // shoes with a polished toe highlight
  c.fillStyle = o.shoes || '#2a2019';
  roundRect(c, -15, -6, 15, 6, 3); c.fill();
  roundRect(c, 2, -6, 15, 6, 3); c.fill();
  c.fillStyle = 'rgba(255,244,220,0.5)';
  roundRect(c, -12, -5.4, 6, 2, 1); c.fill();
  roundRect(c, 5, -5.4, 6, 2, 1); c.fill();
  // torso with light side and buttons / sash
  c.fillStyle = shirt;
  roundRect(c, -16, -96, 32, 44, 9); c.fill();
  c.fillStyle = shirtDark;
  roundRect(c, 4, -96, 12, 44, 8); c.fill();
  // collar V, placket, pocket and belt: the details that stop a figure
  // reading as a flat mannequin at screenshot size
  c.fillStyle = shade(shirt, -52);
  c.beginPath();
  c.moveTo(-8, -96); c.lineTo(8, -96); c.lineTo(0, -82);
  c.closePath(); c.fill();
  c.fillStyle = skin;
  c.beginPath();
  c.moveTo(-5, -96); c.lineTo(5, -96); c.lineTo(0, -86);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,16,30,0.35)';
  c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, -82); c.lineTo(0, -58); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.22)';
  roundRect(c, -13, -78, 9, 10, 2); c.fill();
  c.fillStyle = '#3a2a1a';
  c.fillRect(-16, -58, 32, 5);
  c.fillStyle = '#f4d98c';
  c.fillRect(-3, -58, 6, 5);
  if (o.sash) {
    c.fillStyle = o.sash;
    c.save();
    c.beginPath();
    roundRect(c, -16, -96, 32, 44, 9);
    c.clip();
    c.translate(0, -74);
    c.rotate(-0.5);
    c.fillRect(-26, -6, 52, 12);
    c.restore();
  }
  if (o.buttons) {
    c.fillStyle = '#f4d98c';
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(0, -88 + i * 12, 2.2, 0, Math.PI * 2);
      c.fill();
    }
  }
  // arms by pose
  c.strokeStyle = shirt;
  c.lineCap = 'round';
  const arm = (x1, y1, x2, y2, w = 9) => {
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    // cuff band near the wrist
    c.strokeStyle = shade(shirt, -44);
    c.lineWidth = w + 1.6;
    c.beginPath();
    c.moveTo(x1 + (x2 - x1) * 0.78, y1 + (y2 - y1) * 0.78);
    c.lineTo(x1 + (x2 - x1) * 0.9, y1 + (y2 - y1) * 0.9);
    c.stroke();
    c.strokeStyle = shirt;
    c.fillStyle = skin;
    c.beginPath();
    c.arc(x2, y2, 5, 0, Math.PI * 2);
    c.fill();
  };
  const pose = o.pose || 'stand';
  if (pose === 'wave') { arm(-14, -90, -24, -62); arm(14, -90, 30, -118); }
  else if (pose === 'tray') { arm(-14, -90, -26, -66); arm(14, -90, 34, -78); }
  else if (pose === 'point') { arm(-14, -90, -24, -62); arm(14, -90, 38, -88); }
  else if (pose === 'carry') { arm(-14, -90, -4, -64); arm(14, -90, 6, -64); }
  else if (pose === 'hips') { arm(-14, -90, -26, -70); arm(14, -90, 26, -70); }
  else if (pose === 'lantern') { arm(-14, -90, -24, -62); arm(14, -90, 32, -70); }
  else { arm(-14, -90, -23, -60); arm(14, -90, 23, -60); }
  // head, face, hair / hat
  c.fillStyle = skin;
  c.beginPath();
  c.arc(0, -108, 14, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = shade(skin, -26);
  c.beginPath();
  c.arc(5, -106, 12, -0.9, 1.1);
  c.lineTo(5, -106);
  c.fill();
  // ears, brows, nose, cheek warmth
  c.fillStyle = shade(skin, -18);
  c.beginPath(); c.arc(-14, -107, 3.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(14, -107, 3.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(214,120,90,0.4)';
  c.beginPath(); c.ellipse(-8, -102, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(8, -102, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(43,28,20,0.75)';
  c.lineWidth = 1.7;
  c.beginPath(); c.moveTo(-8, -114); c.lineTo(-2.4, -114.6); c.stroke();
  c.beginPath(); c.moveTo(2.4, -114.6); c.lineTo(8, -114); c.stroke();
  c.strokeStyle = shade(skin, -52);
  c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(0.8, -108); c.lineTo(-0.8, -104); c.stroke();
  c.fillStyle = '#2b1c14';
  c.beginPath(); c.arc(-5, -109, 1.7, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(5, -109, 1.7, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.beginPath(); c.arc(-4.4, -109.7, 0.65, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(5.6, -109.7, 0.65, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#7a4630';
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(0, -102, 5, 0.25, Math.PI - 0.25);
  c.stroke();
  if (o.moustache) {
    c.fillStyle = hair;
    roundRect(c, -8, -102, 16, 4.5, 2);
    c.fill();
  }
  if (o.hat === 'cap') {
    c.fillStyle = o.hatColor || '#274068';
    c.beginPath();
    c.arc(0, -114, 14.5, Math.PI, 0);
    c.fill();
    roundRect(c, -4, -116, 26, 5, 2.5); c.fill();
    c.fillStyle = '#f4d98c';
    c.beginPath(); c.arc(0, -119, 3, 0, Math.PI * 2); c.fill();
  } else if (o.hat === 'straw') {
    c.fillStyle = o.hatColor || '#e3c078';
    c.beginPath();
    c.ellipse(0, -116, 24, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(0, -116, 12, Math.PI, 0);
    c.fill();
    c.fillStyle = o.band || '#b0483e';
    c.fillRect(-12, -119, 24, 4);
  } else if (o.hat === 'scarf') {
    c.fillStyle = o.hatColor || '#7a4a8c';
    c.beginPath();
    c.arc(0, -110, 15.5, Math.PI * 0.95, Math.PI * 2.05);
    c.lineTo(15, -92);
    c.lineTo(6, -92);
    c.lineTo(6, -104);
    c.lineTo(-13, -104);
    c.lineTo(-13, -92);
    c.lineTo(-16, -92);
    c.closePath();
    c.fill();
  } else {
    c.fillStyle = hair;
    c.beginPath();
    c.arc(0, -112, 14.5, Math.PI * 0.95, Math.PI * 2.05);
    c.quadraticCurveTo(0, -104, -14, -108);
    c.closePath();
    c.fill();
    if (o.bun) {
      c.beginPath();
      c.arc(-13, -118, 6, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v) => Math.max(0, Math.min(255, v + amt));
  const r = cl((n >> 16) & 255);
  const g = cl((n >> 8) & 255);
  const b = cl(n & 255);
  return `rgb(${r},${g},${b})`;
}

export function crate(c, x, y, w, h, wood = '#9a6b42', label = null) {
  shadowEllipse(c, x + w / 2, y + h + 3, w * 0.55, 7, 0.3);
  shadedBox(c, x, y, w, h, wood, shade(wood, 34), shade(wood, -40), 3);
  c.strokeStyle = 'rgba(60,38,20,0.55)';
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(x + 3, y + 3); c.lineTo(x + w - 3, y + h - 3);
  c.moveTo(x + w - 3, y + 3); c.lineTo(x + 3, y + h - 3);
  c.stroke();
  c.strokeStyle = shade(wood, -58);
  c.lineWidth = 3;
  c.strokeRect(x + 2, y + 2, w - 4, h - 4);
  if (label) {
    c.fillStyle = '#f2e4c4';
    roundRect(c, x + w / 2 - 17, y + h / 2 - 10, 34, 20, 2);
    c.fill();
    c.fillStyle = '#5a4030';
    c.font = 'bold 11px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(label, x + w / 2, y + h / 2 + 0.5);
  }
}

export function sack(c, x, y, w, h, cloth = '#b8a888') {
  shadowEllipse(c, x + w / 2, y + h + 3, w * 0.52, 6, 0.3);
  const g = c.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, shade(cloth, 26));
  g.addColorStop(0.6, cloth);
  g.addColorStop(1, shade(cloth, -42));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x + w * 0.3, y + 8);
  c.quadraticCurveTo(x + w * 0.5, y - 4, x + w * 0.7, y + 8);
  c.quadraticCurveTo(x + w + 4, y + h * 0.55, x + w - 4, y + h);
  c.lineTo(x + 4, y + h);
  c.quadraticCurveTo(x - 4, y + h * 0.55, x + w * 0.3, y + 8);
  c.fill();
  c.strokeStyle = 'rgba(70,56,36,0.5)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x + w * 0.32, y + 12);
  c.quadraticCurveTo(x + w * 0.5, y + 18, x + w * 0.68, y + 12);
  c.stroke();
}

export function signBoard(c, x, y, w, h, text, bg = '#1e3a5c', fg = '#f7ead0', fontPx = 26) {
  shadowEllipse(c, x + w / 2, y + h + 8, w * 0.5, 6, 0.28);
  shadedBox(c, x, y, w, h, bg, shade(bg, 30), shade(bg, -36), 6);
  c.strokeStyle = fg;
  c.globalAlpha = 0.75;
  c.lineWidth = 2;
  roundRect(c, x + 5, y + 5, w - 10, h - 10, 4);
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = fg;
  c.font = `bold ${fontPx}px Georgia, serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function cat(c, x, y, s, fur = '#3a3a4a', awake = true) {
  shadowEllipse(c, x, y + 2, 26 * s, 5 * s, 0.32);
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = fur;
  c.beginPath();
  c.ellipse(0, -12, 24, 13, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(20, -22, 11, 0, Math.PI * 2);
  c.fill();
  for (const dx of [12, 26]) {
    c.beginPath();
    c.moveTo(dx - 5, -30);
    c.lineTo(dx, -42);
    c.lineTo(dx + 6, -29);
    c.closePath();
    c.fill();
  }
  c.strokeStyle = fur;
  c.lineWidth = 6;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-22, -14);
  c.quadraticCurveTo(-38, -26, -30, -40);
  c.stroke();
  c.fillStyle = awake ? '#ffd98a' : shade(fur, 40);
  c.beginPath(); c.arc(16, -23, 2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(25, -23, 2, 0, Math.PI * 2); c.fill();
  c.restore();
}

export function bird(c, x, y, s, color = '#2c3550', flap = 0) {
  c.strokeStyle = color;
  c.lineWidth = 2.6 * s;
  c.lineCap = 'round';
  const lift = Math.sin(flap) * 5 * s;
  c.beginPath();
  c.moveTo(x - 13 * s, y - lift);
  c.quadraticCurveTo(x - 4 * s, y + 4 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y + 4 * s, x + 13 * s, y - lift);
  c.stroke();
}

export function pigeon(c, x, y, s, body = '#7d8aa8') {
  shadowEllipse(c, x, y + 2, 15 * s, 4 * s, 0.3);
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = body;
  c.beginPath();
  c.ellipse(0, -10, 15, 10, -0.25, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = shade(body, -30);
  c.beginPath();
  c.ellipse(-3, -12, 10, 6, -0.4, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#4a7a72';
  c.beginPath();
  c.arc(12, -19, 6.5, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#e8a13c';
  c.beginPath();
  c.moveTo(18, -20);
  c.lineTo(24, -18);
  c.lineTo(18, -16);
  c.closePath();
  c.fill();
  c.fillStyle = '#1c1c28';
  c.beginPath(); c.arc(13, -20, 1.6, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#c65b4a';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-2, -2); c.lineTo(-2, 0);
  c.moveTo(4, -2); c.lineTo(4, 0);
  c.stroke();
  c.restore();
}

export function plantPot(c, x, y, s, leaf = '#3f7a4a', pot = '#a8542e') {
  shadowEllipse(c, x, y + 2, 20 * s, 5 * s, 0.3);
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.strokeStyle = shade(leaf, -26);
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  for (const [dx, dy] of [[-16, -44], [-6, -56], [4, -60], [14, -48], [0, -40]]) {
    c.beginPath();
    c.moveTo(0, -18);
    c.quadraticCurveTo(dx * 0.4, -34, dx, dy);
    c.stroke();
    c.fillStyle = leaf;
    c.beginPath();
    c.ellipse(dx, dy, 9, 4.6, dx * 0.04, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = pot;
  c.beginPath();
  c.moveTo(-17, -20);
  c.lineTo(17, -20);
  c.lineTo(12, 0);
  c.lineTo(-12, 0);
  c.closePath();
  c.fill();
  c.fillStyle = shade(pot, 30);
  c.fillRect(-18, -24, 36, 6);
  c.restore();
}

// ---- densify helpers (v2): shared set dressing. Every helper is
// unconditional and seeded, so both panels get pixel-identical dressing and
// none of it can fake a tenth difference.

// Subtle diamond wallpaper + picture rail over a wall band.
export function wallpaper(c, y0, y1, tint = 'rgba(255,226,180,0.10)') {
  c.save();
  c.beginPath();
  c.rect(0, y0, PANEL_W, y1 - y0);
  c.clip();
  c.fillStyle = tint;
  for (let y = y0 + 14; y < y1; y += 34) {
    for (let x = ((y / 34) % 2) * 20 + 10; x < PANEL_W; x += 40) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.PI / 4);
      c.fillRect(-3.4, -3.4, 6.8, 6.8);
      c.restore();
    }
  }
  c.restore();
  c.fillStyle = 'rgba(30,18,10,0.5)';
  c.fillRect(0, y1 - 4, PANEL_W, 4);
  c.fillStyle = 'rgba(255,226,180,0.28)';
  c.fillRect(0, y1 - 7, PANEL_W, 2);
}

// A catenary of warm bulbs between two points (deck / carriage festoon).
export function stringBulbs(c, x0, y0, x1, y1, sag, count, seed = 7) {
  const r = rng(seed);
  c.strokeStyle = 'rgba(18,16,32,0.85)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.stroke();
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag * 0.94;
    const warm = r() > 0.22;
    glow(c, x, y + 7, 17, warm ? 'rgba(255,205,120,0.7)' : 'rgba(150,205,255,0.6)', 0.6);
    c.strokeStyle = 'rgba(18,16,32,0.9)';
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 4); c.stroke();
    c.fillStyle = warm ? '#ffd98a' : '#a8d4ff';
    c.beginPath(); c.arc(x, y + 8, 3.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.9)';
    c.beginPath(); c.arc(x - 1.2, y + 6.6, 1.2, 0, Math.PI * 2); c.fill();
  }
}

// Wall shelf crowded with jars, bottles and tins (seeded colours).
export function shelf(c, x, y, w, seed = 5) {
  const r = rng(seed);
  const cols = ['#b0483e', '#2e6e5e', '#3e6fb0', '#e8a13c', '#7a4a8c', '#c97a3a', '#5e8c48'];
  let cx = x + 6;
  while (cx < x + w - 16) {
    const bw = 13 + r() * 13;
    const bh = 26 + r() * 24;
    const col = cols[Math.floor(r() * cols.length)];
    const g = c.createLinearGradient(cx, y - bh, cx + bw, y - bh);
    g.addColorStop(0, shade(col, 42));
    g.addColorStop(0.55, col);
    g.addColorStop(1, shade(col, -42));
    c.fillStyle = g;
    roundRect(c, cx, y - bh, bw, bh, 3);
    c.fill();
    c.fillStyle = 'rgba(247,234,208,0.85)';
    c.fillRect(cx + 2.4, y - bh * 0.62, bw - 4.8, bh * 0.3);
    c.fillStyle = shade(col, -58);
    c.fillRect(cx + bw * 0.28, y - bh - 5, bw * 0.44, 6);
    c.fillStyle = 'rgba(255,255,255,0.4)';
    c.fillRect(cx + 2, y - bh + 3, 2.6, bh - 8);
    cx += bw + 5 + r() * 7;
  }
  shadowEllipse(c, x + w / 2, y + 9, w * 0.52, 5, 0.3);
  shadedBox(c, x, y, w, 9, '#6a4a30', '#8a6242', '#422c1a', 3);
  c.fillStyle = '#422c1a';
  c.beginPath();
  c.moveTo(x + 12, y + 9); c.lineTo(x + 26, y + 9); c.lineTo(x + 12, y + 26);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(x + w - 12, y + 9); c.lineTo(x + w - 26, y + 9); c.lineTo(x + w - 12, y + 26);
  c.closePath(); c.fill();
}

// Small framed travel poster: gradient sky, sun, ridge, caption lines.
export function poster(c, x, y, w, h, seed = 3, caption = '') {
  const r = rng(seed);
  shadedBox(c, x, y, w, h, '#e8d9b0', '#f7ead0', '#a89468', 3);
  const hues = [['#7ab8d8', '#f2a65a'], ['#3a5e8c', '#e87a9a'], ['#2e6e5e', '#f2d98c'], ['#6a3d63', '#f28c5a']];
  const [top, bot] = hues[Math.floor(r() * hues.length)];
  const g = c.createLinearGradient(0, y + 5, 0, y + h * 0.72);
  g.addColorStop(0, top);
  g.addColorStop(1, bot);
  c.fillStyle = g;
  c.fillRect(x + 5, y + 5, w - 10, h * 0.66);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(x + w * (0.3 + r() * 0.4), y + h * 0.3, w * 0.11, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = 'rgba(38,54,48,0.9)';
  c.beginPath();
  c.moveTo(x + 5, y + h * 0.71);
  c.lineTo(x + w * 0.38, y + h * 0.34);
  c.lineTo(x + w * 0.62, y + h * 0.58);
  c.lineTo(x + w * 0.8, y + h * 0.42);
  c.lineTo(x + w - 5, y + h * 0.71);
  c.closePath(); c.fill();
  if (caption) {
    c.fillStyle = '#5a4030';
    c.font = `bold ${Math.max(9, Math.round(w * 0.16))}px Georgia, serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(caption, x + w / 2, y + h * 0.86);
  } else {
    c.fillStyle = 'rgba(90,64,48,0.7)';
    c.fillRect(x + w * 0.24, y + h * 0.8, w * 0.52, 3.4);
    c.fillRect(x + w * 0.34, y + h * 0.89, w * 0.32, 3);
  }
}

// Plank floor with perspective seams and warm light streaks.
export function plankFloor(c, y0, base, streak = 'rgba(255,205,120,0.20)') {
  const g = c.createLinearGradient(0, y0, 0, PANEL_H);
  g.addColorStop(0, shade(base, 30));
  g.addColorStop(1, shade(base, -36));
  c.fillStyle = g;
  c.fillRect(0, y0, PANEL_W, PANEL_H - y0);
  c.strokeStyle = 'rgba(16,10,6,0.5)';
  c.lineWidth = 2;
  for (let x = -60; x < PANEL_W + 60; x += 58) {
    c.beginPath();
    c.moveTo(x, PANEL_H);
    c.lineTo(x + (300 - x) * 0.16, y0);
    c.stroke();
  }
  for (let i = 1; i <= 3; i++) {
    const y = y0 + (PANEL_H - y0) * (i / 3.4);
    c.beginPath(); c.moveTo(0, y); c.lineTo(PANEL_W, y); c.stroke();
  }
  const r = rng(4242);
  c.fillStyle = streak;
  for (let i = 0; i < 16; i++) {
    const x = r() * PANEL_W;
    const y = y0 + 8 + r() * (PANEL_H - y0 - 16);
    c.beginPath();
    c.ellipse(x, y, 16 + r() * 34, 2.6 + r() * 2.4, 0, 0, Math.PI * 2);
    c.fill();
  }
}

// Soft cloud wisps for sky bands.
export function clouds(c, seed, count, yMax, tint = 'rgba(220,228,248,0.16)') {
  const r = rng(seed);
  c.fillStyle = tint;
  for (let i = 0; i < count; i++) {
    const x = r() * PANEL_W;
    const y = 24 + r() * yMax;
    const w = 46 + r() * 90;
    for (const [dx, dy, rx] of [[0, 0, 0.5], [-0.32, 3, 0.34], [0.34, 4, 0.36], [0.05, -6, 0.3]]) {
      c.beginPath();
      c.ellipse(x + dx * w, y + dy, w * rx, 7 + r() * 6, 0, 0, Math.PI * 2);
      c.fill();
    }
  }
}

// Grass / flower foreground tufts along a baseline.
export function tufts(c, y, seed = 9, leaf = '#4a7a42', bloom = null) {
  const r = rng(seed);
  for (let x = 6; x < PANEL_W; x += 15 + r() * 22) {
    const h = 12 + r() * 20;
    c.strokeStyle = shade(leaf, Math.floor(r() * 44) - 14);
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    for (const lean of [-6, 0, 6]) {
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
      c.stroke();
    }
    if (bloom && r() > 0.55) {
      c.fillStyle = bloom[Math.floor(r() * bloom.length)];
      c.beginPath(); c.arc(x, y - h - 2, 3.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff3c4';
      c.beginPath(); c.arc(x, y - h - 2, 1.4, 0, Math.PI * 2); c.fill();
    }
  }
}

// Film grain + vignette over a finished panel: unifies the painting and
// keeps differences from looking pasted on.
let grainPattern = null;
export function finishPanel(c, seed) {
  if (!grainPattern) {
    const t = document.createElement('canvas');
    t.width = t.height = 140;
    const tc = t.getContext('2d');
    const img = tc.createImageData(140, 140);
    const r = rng(987654);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 118 + Math.floor(r() * 120);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    tc.putImageData(img, 0, 0);
    grainPattern = c.createPattern(t, 'repeat');
  }
  c.save();
  c.globalAlpha = 0.055;
  c.globalCompositeOperation = 'overlay';
  c.fillStyle = grainPattern;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  c.restore();
  const v = c.createRadialGradient(300, 250, 210, 300, 260, 470);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(8,8,24,0.34)');
  c.fillStyle = v;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  void seed;
}

export function text(c, str, x, y, px, color, align = 'left', font = 'Georgia, serif', weight = 'bold') {
  c.fillStyle = color;
  c.font = `${weight} ${px}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

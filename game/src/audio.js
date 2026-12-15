// audio.js — synthesised WebAudio sound, no files: find chimes that climb
// with the combo, a low thud for a wrong click, the station whistle on a
// clear, and the soft clack-clack of the train under everything.

let ctx = null;
let master = null;
let clackTimer = null;

export function ensureAudio(muted) {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  } catch {
    ctx = null;
  }
  return ctx;
}

export function setMuted(muted) {
  if (master) master.gain.value = muted ? 0 : 0.5;
}

function tone(freq, at, dur, type = 'sine', gain = 0.22) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + at);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  o.connect(g).connect(master);
  o.start(ctx.currentTime + at);
  o.stop(ctx.currentTime + at + dur + 0.05);
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export function sfxFind(combo) {
  const base = PENTA[Math.min(PENTA.length - 1, Math.max(0, combo - 1))];
  tone(base, 0, 0.34, 'sine', 0.26);
  tone(base * 1.5, 0.05, 0.3, 'sine', 0.16);
  tone(base * 2, 0.1, 0.36, 'triangle', 0.1);
}

export function sfxWrong() {
  tone(130, 0, 0.28, 'square', 0.12);
  tone(98, 0.04, 0.34, 'sine', 0.24);
}

export function sfxHint() {
  tone(1568, 0, 0.5, 'sine', 0.12);
  tone(2093, 0.12, 0.5, 'sine', 0.09);
}

export function sfxWhistle() {
  for (const f of [659.25, 830.61]) {
    tone(f, 0, 0.5, 'triangle', 0.16);
    tone(f, 0.62, 0.85, 'triangle', 0.18);
  }
}

export function sfxDraft() {
  PENTA.slice(0, 4).forEach((f, i) => tone(f, i * 0.09, 0.4, 'triangle', 0.16));
}

export function sfxTick() {
  tone(1180, 0, 0.07, 'sine', 0.07);
}

// Train clack: two soft filtered noise taps, twice a second, while hunting.
export function startClack() {
  if (!ctx || clackTimer) return;
  const tap = (at, gain) => {
    const len = Math.floor(ctx.sampleRate * 0.05);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(filter).connect(g).connect(master);
    src.start(ctx.currentTime + at);
  };
  clackTimer = setInterval(() => {
    tap(0, 0.16);
    tap(0.16, 0.11);
  }, 920);
}

export function stopClack() {
  if (clackTimer) clearInterval(clackTimer);
  clackTimer = null;
}

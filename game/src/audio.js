// Synthesized sound effects: no audio files, everything is oscillators and
// filtered noise created on the first user gesture.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.16, slideTo = null, delay = 0 } = {}) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst(dur, { gain = 0.12, from = 900, to = 240, delay = 0 } = {}) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const t0 = ac.currentTime + delay;
  const len = Math.floor(ac.sampleRate * dur);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, t0);
  filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  draw() { noiseBurst(0.14, { gain: 0.06, from: 1600, to: 700 }); },
  play() { noiseBurst(0.2, { gain: 0.1, from: 700, to: 1800 }); tone(320, 0.16, { type: 'triangle', slideTo: 520 }); },
  hit(big = false) {
    tone(big ? 90 : 120, 0.28, { type: 'sine', gain: 0.3, slideTo: 45 });
    noiseBurst(0.18, { gain: 0.16, from: 500, to: 120 });
  },
  blocked() { tone(660, 0.14, { type: 'triangle', gain: 0.12 }); tone(990, 0.18, { type: 'triangle', gain: 0.08, delay: 0.05 }); },
  shield() { tone(523, 0.22, { type: 'sine', gain: 0.1 }); tone(784, 0.3, { type: 'sine', gain: 0.09, delay: 0.07 }); },
  heal() { tone(587, 0.2, { type: 'sine', gain: 0.1 }); tone(880, 0.32, { type: 'sine', gain: 0.1, delay: 0.09 }); },
  combo() { [523, 659, 784].forEach((f, i) => tone(f, 0.2, { type: 'triangle', gain: 0.13, delay: i * 0.07 })); },
  discard() { noiseBurst(0.16, { gain: 0.08, from: 1200, to: 300 }); },
  turn() { tone(392, 0.16, { type: 'triangle', gain: 0.1 }); tone(587, 0.22, { type: 'triangle', gain: 0.1, delay: 0.09 }); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.34, { type: 'triangle', gain: 0.15, delay: i * 0.13 })); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, { type: 'sine', gain: 0.15, delay: i * 0.17 })); },
};

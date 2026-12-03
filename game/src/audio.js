// Wordkiln — tiny WebAudio kiln sounds: a clay clink for a forged step, a
// dull thud for a mistake, a bell for the Rush sprint. Silent when the
// browser has no audio or the player never interacted.
let ctx = null;

function ensureCtx() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, dur, type = 'sine', gain = 0.05, when = 0) {
  const ac = ensureCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + when);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur);
}

export function forgeSound() { tone(620, 0.08, 'triangle'); tone(930, 0.1, 'sine', 0.04, 0.05); }
export function errorSound() { tone(140, 0.16, 'square', 0.035); }
export function solveSound() { tone(523, 0.1, 'triangle'); tone(659, 0.1, 'triangle', 0.05, 0.09); tone(784, 0.16, 'triangle', 0.05, 0.18); }
export function bellSound() { tone(1180, 0.22, 'sine', 0.06); tone(1180, 0.22, 'sine', 0.05, 0.26); }

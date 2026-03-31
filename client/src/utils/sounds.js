// Generates feedback sounds via Web Audio API — no sound files needed.
// All calls are in response to user gestures so autoplay policy is satisfied.

let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, startOffset, duration, vol = 0.25, type = 'sine') {
  const c = getCtx();
  const osc  = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain);
  gain.connect(c.destination);
  osc.type = type;
  osc.frequency.value = freq;
  const t = c.currentTime + startOffset;
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.start(t);
  osc.stop(t + duration);
}

export const sounds = {
  // Short click for any tap / selection
  tap: () => tone(700, 0, 0.06, 0.12, 'square'),

  // Two ascending tones: correct answer
  correct: () => {
    tone(523, 0,    0.12);          // C5
    tone(784, 0.12, 0.18);          // G5
  },

  // Descending buzz: wrong answer
  wrong: () => {
    tone(250, 0,    0.12, 0.2, 'sawtooth');
    tone(200, 0.1,  0.12, 0.15, 'sawtooth');
  },

  // Four-note fanfare: activity complete
  complete: () => {
    tone(523,  0,    0.1);          // C5
    tone(659,  0.1,  0.1);          // E5
    tone(784,  0.2,  0.1);          // G5
    tone(1047, 0.3,  0.25);         // C6
  },
};

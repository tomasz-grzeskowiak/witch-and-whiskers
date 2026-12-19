// Sounds and the music box, made in code with the Web Audio API

let ac;
const SND = {
  step: [150, 0.03, 0.03, 'square'],
  hit: [220, 0.07, 0.07, 'square'],
  me: [90, 0.16, 0.12, 'sawtooth'],
  fire: [520, 0.18, 0.06, 'triangle'],
  gold: [880, 0.1, 0.06, 'triangle'],
  win: [660, 0.4, 0.08, 'triangle'],
  cat: [640, 0.12, 0.05, 'triangle'],
  dog: [420, 0.08, 0.06, 'square'],
};
// A small music box. Each number is a note of the scale, 0 is a rest.
const SCALE = [0, 261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3, 587.3, 659.3, 698.5, 784],
  TUNE = [
    5, 0, 8, 10, 0, 8, 9, 0, 6, 8, 0, 0, 5, 0, 8, 10, 0, 12, 11, 0, 9, 10, 0, 0, 10, 0, 9, 8, 0, 6, 5, 0, 6, 8, 0, 5, 4,
    0, 6, 8, 0, 6, 5, 0, 3, 1, 0, 0,
  ],
  BASS = [1, 4, 1, 5, 6, 5, 4, 1];
let beat = 0,
  box = null;
function note(f, v, d, w = 'sine') {
  const o = ac.createOscillator(),
    a = ac.createGain(),
    t = ac.currentTime;
  o.type = w;
  o.frequency.value = f;
  a.gain.setValueAtTime(0.0001, t);
  a.gain.exponentialRampToValueAtTime(v, t + 0.02);
  a.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(a).connect(ac.destination);
  o.start();
  o.stop(t + d);
}
function music() {
  clearInterval(box);
  box = null;
  if (sound < 2 || document.hidden) return;
  try {
    ac = ac || new AudioContext();
    ac.resume();
    box = setInterval(() => {
      try {
        const i = beat++ % (TUNE.length * 2),
          n = TUNE[i % TUNE.length],
          quiet = i >= TUNE.length;
        if (n && !(quiet && i % 3)) note(SCALE[n] * (quiet ? 1 : 2), 0.022, 1.5);
        if (i % 6 === 0) note(SCALE[BASS[(i / 6) % 8]] / 2, 0.03, 2.2, 'triangle');
      } catch (e) {}
    }, 290);
  } catch (e) {}
}
document.addEventListener('visibilitychange', music);
addEventListener('pointerdown', () => {
  if (!box) music();
});
addEventListener('keydown', () => {
  if (!box) music();
});
function beep(k) {
  if (!sound) return;
  try {
    ac = ac || new AudioContext();
    const [f, d, v, w] = SND[k],
      o = ac.createOscillator(),
      a = ac.createGain(),
      t = ac.currentTime;
    o.type = w;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(k === 'gold' || k === 'win' || k === 'cat' ? f * 1.6 : f * 0.6, t + d);
    a.gain.setValueAtTime(v, t);
    a.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(a).connect(ac.destination);
    o.start();
    o.stop(t + d);
  } catch (e) {}
}

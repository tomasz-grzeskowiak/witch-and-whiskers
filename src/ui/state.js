// The page, the language, the running game and the save in localStorage. tools/build.py joins the files of src/ui into
// one block, in the order of its UI list, so a name defined in one file is known in all of them.

const ATLAS = '/*ATLAS*/',
  F = /*FRAMES*/ null;
const $ = q => document.querySelector(q),
  cv = $('#c'),
  g = cv.getContext('2d'),
  ov = $('#ov'),
  S = 64;
document.documentElement.style.setProperty('--atlas', `url(${ATLAS})`);
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// Language: English or Polish, picked with the button in the header (the page reloads). Every word on screen comes from
// the tables in words.js and story.js; pl.js replaces them with Polish ones when LANG is 'pl'.
const LANG = (() => {
    try {
      const l = localStorage.getItem('ww-lang');
      if (l === 'pl' || l === 'en') return l;
    } catch (e) {}
    return /^pl/i.test(navigator.language || '') ? 'pl' : 'en';
  })(),
  PLL = LANG === 'pl';
document.documentElement.lang = LANG;
const img = new Image(),
  KIMG = new Image();
let pending = null,
  pendingR = null,
  meta,
  G,
  R,
  sound = 2,
  busy = 0;
try {
  const s = JSON.parse(localStorage.getItem('nine-lives') || 'null');
  if (s) {
    pending = s.run || null;
    pendingR = s.offer || null;
    meta = { ...newMeta(), ...s.meta };
    if (meta.wins && !meta.ends) meta.ends = { wise: 1 };
    // endings of the old story become the new ones; nothing found is ever lost
    const old = { whole: 'wise', jar: 'little', shadow: 'mighty' };
    if (meta.ends)
      for (const k in old)
        if (meta.ends[k]) {
          meta.ends[old[k]] = 1;
          delete meta.ends[k];
        }
    sound = s.sound === false ? 0 : s.sound === true || s.sound === undefined ? 2 : s.sound;
    if (s.calm) calm = true;
  }
} catch (e) {}
meta = meta || newMeta();
const LIVE = ['play', 'boon', 'event', 'memory', 'find', 'diary'];
const save = () => {
  try {
    const on = G && LIVE.includes(G.state);
    localStorage.setItem(
      'nine-lives',
      JSON.stringify({ meta, sound, calm, run: on ? pack(G) : pending, offer: on ? R : pendingR }),
    );
  } catch (e) {}
};

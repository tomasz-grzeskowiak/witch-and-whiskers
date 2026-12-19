// The kitchen picture, with the family and the things brought home from the cellar drawn on top

let kit = {};
// [sprite, feet x, feet y, scale] in the 836 x 470 picture
const KPOS = {
  nana: ['nana', 205, 346, 2],
  mama: ['mama', 652, 330, 2],
  elis: ['elis', 330, 462, 2],
  cat: ['cat_sleeping', 100, 378, 2],
};
const TROPHIES = {
  slime_king: [
    'kevin',
    468,
    292,
    2,
    "A friendly little slime, King Jellybelly's gift. It lives in the jam jar and is called Kevin.",
  ],
  spider_queen: ['spider_web', 98, 62, 2, "Queen Silka's curtain, hung at the window. Still very slightly sticky."],
  skeleton_king: ['slippers', 258, 350, 1.5, "Nana's slippers, back from King Rattlebones. She says they pinch now."],
  patchwork: ['patchwork', 560, 304, 1, 'Professor Patchwork, teddy-sized again, sits on a chair and supervises.'],
  mother_fluff: [
    'mother_fluff_small',
    446,
    388,
    2,
    'Mother Fluff, small and sleepy now, lives under the kitchen table. Nobody is allowed to sweep there.',
  ],
  lady_grey: [
    'lady_grey_calm',
    366,
    298,
    1.15,
    'Lady Earl Grey pours the tea at the family table now. Sir Kettle boils the water and is very proud of it.',
  ],
  looking_glass: [
    'looking_glass_trophy',
    160,
    147,
    1.4,
    'The Vain Mirror. Nana once asked it who was the fairest witch of all. Unfortunately, it took the question personally.',
  ],
  baron: [
    'baron_trophy',
    44,
    251,
    1.9,
    'The Legendary Missing Sock, in its own miniature wardrobe. Every washing machine is innocent: the Baron was behind the missing socks all along.',
  ],
  grimble: ['grimble_small', 300, 300, 2, ''],
};
// Where Grimble is now: the warmest ending reached so far decides. Sprite and place in the kitchen picture, and the words on the trophy shelf.
const GRIM = {
  family: [
    'grimble_cat',
    198,
    436,
    1.8,
    "A little purple cat with glowing eyes, curled up next to Whiskers' basket. Whiskers pretends he did not make room.",
  ],
  little: ['grimble_small', 300, 300, 2, 'Grimble, on the chair nobody else uses. Under appropriate supervision.'],
  wise: [
    'grimble_small',
    768,
    286,
    1.6,
    'Grimble, Keeper of the Cellar, at the cellar door with his Sunday report. It is mostly about mice.',
  ],
};
const gstate = () => {
  const e = meta.ends || {};
  return e.family ? 'family' : e.little ? 'little' : e.wise ? 'wise' : meta.wins ? 'mighty' : '';
};
// After the Mighty Witch only, he is back in his jar on the top shelf
const GJAR = [620, 112, 1.3];
function kpic(withFamily) {
  const key = [
    withFamily,
    G && G.state === 'dead',
    ...Object.keys(meta.trophies || {}),
    meta.wins,
    gstate(),
    meta.dog,
  ].join('|');
  if (kit[key]) return kit[key];
  const c = document.createElement('canvas');
  c.width = 836;
  c.height = 470;
  const q = c.getContext('2d');
  q.imageSmoothingEnabled = false;
  q.drawImage(KIMG, 0, 0);
  const d = ([n, x, y, s]) => {
    const f = F[n];
    q.drawImage(img, f.x, f.y, f.w, f.h, Math.round(x - (f.w * s) / 2), Math.round(y - f.h * s), f.w * s, f.h * s);
  };
  for (const k in TROPHIES) if ((meta.trophies || {})[k] && k !== 'grimble') d(TROPHIES[k]);
  if (meta.wins) d(gstate() === 'mighty' ? ['grimble_jar', ...GJAR] : GRIM[gstate()]);
  if (meta.dog) {
    d(['dog_bed', 254, 452, 2]);
    d(['dog_sleep', 254, 440, 1.7]);
  }
  if (withFamily) {
    d(KPOS.nana);
    d(KPOS.mama);
    d(G && G.state === 'dead' ? ['elis_hurt', 330, 462, 2.6] : KPOS.elis);
  }
  d(meta.lives < 4 ? ['cat_sulk', 100, 378, 2] : KPOS.cat);
  return (kit[key] = c.toDataURL());
}
// clickable spots on the picture, in percent: left, top, width, height
const SPOTS = {
  door: ['The cellar door', 83, 27, 14, 30],
  mama: ['Mama Witch', 71, 49, 12, 22],
  nana: ['Nana Witch', 18, 52, 12, 22],
  basket: ["Whiskers' basket", 4, 71, 18, 22],
  grimoire: ['The Family Grimoire', 74, 80, 14, 16],
  shelf: ['The bookshelf', 0, 21, 8, 32],
  trophies: ['The trophy shelf', 67, 3, 16, 19],
  fire: ['The fireplace', 32, 21, 16, 24],
  table: ['The kitchen table', 38, 52, 24, 24],
  dog: ["Daffy's bed", 26, 85, 9, 14],
};
const kitchen = (spots = true) =>
  `<div class="kitchen"><img alt="${L.kitchenAlt}" src="${kpic(spots)}">${
    spots
      ? Object.entries(SPOTS)
          .filter(([k]) => k !== 'dog' || meta.dog)
          .map(
            ([k, [t, x, y, w, h]]) =>
              `<button class="hs" data-a="st" data-k="${k}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-label="${t}"><span>${t}</span></button>`,
          )
          .join('')
      : ''
  }</div>`;

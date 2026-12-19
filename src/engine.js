// Game rules only: no drawing, so a bot can play thousands of runs.
const W = 11,
  H = 11,
  DIRS = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ];
// hp, dmg, coins, from = the floor it is meant for (deeper floors make it tougher),
// small = the cat hunts it, big = the cat fears it, still = never walks
const FOES = {
  mouse: { hp: 1, dmg: 1, c: 1, from: 1, small: 1 },
  green_slime: { hp: 3, dmg: 1, c: 1, from: 1, slow: 1 },
  small_bat: { hp: 2, dmg: 1, c: 1, from: 1, small: 1 },
  red_spider: { hp: 3, dmg: 1, c: 2, from: 2, small: 1 },
  green_mushroom: { hp: 4, dmg: 1, c: 2, from: 2, still: 1 },
  skeleton: { hp: 4, dmg: 2, c: 3, from: 4 },
  mimic_book: { hp: 5, dmg: 3, c: 4, from: 5, big: 1 },
  will_o_wisp: { hp: 3, dmg: 2, c: 3, from: 6, small: 1 },
  armored_spider: { hp: 7, dmg: 2, c: 4, from: 6, big: 1 }, // its knitted sweater takes 2 off every hit until Flame burns it
  // household monsters
  grumpy_jam: { hp: 4, dmg: 1, c: 2, from: 1, slow: 1 }, // splashes sticky jam around itself
  sock_goblin: { hp: 3, dmg: 0, c: 2, from: 1, small: 1 }, // steals coins and runs off with them
  dust_bunny: { hp: 3, dmg: 1, c: 1, from: 1, small: 1 }, // splits into two little ones; Mother Fluff's children
  dust_puff: { hp: 1, dmg: 1, c: 0, from: 1, small: 1 },
  towel_ghost: { hp: 4, dmg: 1, c: 2, from: 2 }, // hides its face for 2 turns after a hit
  angry_teapot: { hp: 5, dmg: 2, c: 3, from: 2, still: 1 }, // steam along a line
  pot_crab: { hp: 4, dmg: 2, c: 3, from: 3 }, // the pot blocks 2 of the first two hits; a knockback flips it
  snapdragon: { hp: 5, dmg: 2, c: 3, from: 3, still: 1 }, // bites anything next to it
  mirror_witch: { hp: 4, dmg: 2, c: 3, from: 2 }, // copies your steps, mirrored
  kevin: { hp: 2, dmg: 1, c: 0, from: 1, slow: 1, small: 1 },
  hedgehog: { hp: 4, dmg: 1, c: 2, from: 1 }, // only in the garden: curls up every other turn, and nothing hurts it while it is curled
  gold_mouse: { hp: 2, dmg: 0, c: 12, from: 1, small: 1 }, // rare, on any explore floor: runs away and slips into a hole after 10 turns
  // fly = crosses lava and water, and is not hurt by being knocked into them
  storm_cloud: { hp: 3, dmg: 2, c: 3, from: 3, fly: 1 }, // marks the tile you stand on and strikes it with lightning next turn
  flying_book: { hp: 4, dmg: 2, c: 3, from: 2, fly: 1 }, // swoops: one bite, then two turns out of reach
  // one monster for a room that had nobody of its own, each with a job no other monster has
  alarm_clock: { hp: 4, dmg: 1, c: 3, from: 2, slow: 1 }, // counts down and rings: everybody else hurries for 3 turns. Any hit is the snooze button
  sheep: { hp: 4, dmg: 0, c: 2, from: 2 }, // never hurts: jumps over the witch and counts; at three she nods off for a turn
  cupcake: { hp: 6, dmg: 1, c: 3, from: 2, slow: 1 }, // the union: monsters right next to it take 1 less from every hit
  // Lady Earl Grey's household
  sir_kettle: { hp: 12, dmg: 2, c: 5, from: 3 }, // her knight: the lid shield takes 2 off every hit; charges along a line, then is tired for 2 turns
  teacup: { hp: 2, dmg: 1, c: 0, from: 1, small: 1 },
  sock_serpent: { hp: 4, dmg: 2, c: 3, from: 2 }, // bites from two tiles away along a straight line; a hit of 3 or more ties it in a knot for a turn
  heal_wisp: { hp: 3, dmg: 0, c: 3, from: 3, small: 1 }, // never attacks: every third turn it mends the most hurt monster near it, Lady Looking Glass first
  // a miniboss: Lady Looking Glass waits in the Hall of Silly Reflections from floor 2 on, and the stairs stay shut until she falls
  looking_glass: { hp: 20, dmg: 2, c: 10, from: 2, mini: 1, big: 1 },
  // bosses: health for floor 3, more on deeper floors (BOSSUP)
  slime_king: { hp: 39, dmg: 2, c: 10, boss: 1, big: 1, slow: 1 },
  spider_queen: { hp: 38, dmg: 2, c: 12, boss: 1, big: 1 },
  skeleton_king: { hp: 44, dmg: 2, c: 12, boss: 1, big: 1 },
  patchwork: { hp: 42, dmg: 2, c: 12, boss: 1, big: 1 },
  mother_fluff: { hp: 40, dmg: 2, c: 12, boss: 1, big: 1, slow: 1 },
  lady_grey: { hp: 40, dmg: 2, c: 12, boss: 1, big: 1, slow: 1 },
  baron: { hp: 44, dmg: 2, c: 12, boss: 1, big: 1, slow: 1 },
  grimble: { hp: 115, dmg: 3, c: 30, boss: 1, big: 1 },
};
// Who burns and who does not: Flame does 1 more to paper and 1 less to the wisps, who are made of fire
const PAPER = ['mimic_book', 'flying_book'],
  WISPS = ['will_o_wisp', 'heal_wisp'];
// at home in jam, so it never holds them
const JAMMY = ['grumpy_jam', 'green_slime', 'kevin'];
const BOSSUP = { 3: 1, 5: 1.3, 7: 1.8, 9: 1 };
const LAST = 9;
// The cellar rearranges itself: each expedition picks 5 of the 14 rooms to explore and 3 of the 7 boss rooms.
// t: x = explore, b = boss, f = final. lava, water, jam = patches; boxes = jars and baskets to break (pop = chance a monster jumps out);
// heal = snacks lying around; rule = what is special about the room.
// soap = slippery patches, belts = conveyor belts, chutes = a pair of laundry chutes, toys = blocks you push, npc = a friend who lives there,
// mini = a miniboss who waits there from floor 2 on.
const ROOMS = {
  kitchen: { t: 'home' },
  pantry: {
    t: 'x',
    foes: ['mouse', 'grumpy_jam', 'green_slime', 'pot_crab', 'angry_teapot'],
    jam: 3,
    boxes: 4,
    pop: 0.25,
  },
  playroom: {
    t: 'x',
    foes: ['dust_bunny', 'sock_goblin', 'alarm_clock', 'mimic_book', 'mouse'],
    lava: 1,
    boxes: 2,
    pop: 0.3,
    toys: 5,
  },
  mushrooms: {
    t: 'x',
    foes: ['green_mushroom', 'green_slime', 'red_spider', 'snapdragon', 'armored_spider'],
    water: 1,
    heal: 2,
  },
  garden: {
    t: 'x',
    foes: ['hedgehog', 'snapdragon', 'hedgehog', 'green_mushroom', 'red_spider', 'small_bat'],
    water: 2,
    lava: 1,
  },
  bath: { t: 'x', foes: ['towel_ghost', 'pot_crab', 'sock_serpent', 'sock_goblin', 'green_slime'], water: 2, soap: 3 },
  library: {
    t: 'x',
    foes: ['mimic_book', 'flying_book', 'will_o_wisp', 'skeleton', 'red_spider'],
    boxes: 2,
    pop: 0.35,
    npc: 'owl',
  },
  clocks: { t: 'x', foes: ['alarm_clock', 'mouse', 'small_bat', 'skeleton', 'dust_bunny'], lava: 1, rule: 'clock' },
  mirrors: { t: 'x', foes: ['mirror_witch', 'small_bat', 'will_o_wisp'], water: 1, mini: 'looking_glass' },
  lab: {
    t: 'x',
    foes: ['green_slime', 'pot_crab', 'will_o_wisp', 'grumpy_jam', 'storm_cloud'],
    lava: 1,
    bombs: 3,
    boxes: 2,
    pop: 0.2,
  },
  bakery: {
    t: 'x',
    foes: ['cupcake', 'angry_teapot', 'mouse', 'grumpy_jam', 'dust_bunny'],
    lava: 2,
    heal: 2,
    belts: 2,
  },
  weather: {
    t: 'x',
    foes: ['storm_cloud', 'will_o_wisp', 'small_bat', 'towel_ghost', 'armored_spider'],
    water: 2,
    rule: 'storm',
  },
  candles: {
    t: 'x',
    foes: ['will_o_wisp', 'heal_wisp', 'skeleton', 'armored_spider', 'small_bat', 'mouse'],
    boxes: 5,
    rule: 'dark',
    npc: 'agatha',
  },
  moon: {
    t: 'x',
    foes: ['sheep', 'alarm_clock', 'towel_ghost', 'heal_wisp', 'small_bat', 'will_o_wisp'],
    heal: 3,
    rule: 'moon',
  },
  cats: { t: 'x', foes: ['mouse', 'mouse', 'small_bat'], heal: 1, rule: 'cats' },
  sticky: { t: 'b', boss: 'slime_king', jam: 5 },
  silken: { t: 'b', boss: 'spider_queen' },
  lostfound: { t: 'b', boss: 'skeleton_king', lava: 1 },
  badideas: { t: 'b', boss: 'patchwork', bombs: 2 },
  underbed: { t: 'b', boss: 'mother_fluff', toys: 3 },
  teaparty: { t: 'b', boss: 'lady_grey' },
  // Baron Von Wardrobe keeps every missing sock: his laundry baskets can hide a goblin or a serpent, and the two chutes still work
  socks: { t: 'b', boss: 'baron', foes: ['sock_goblin', 'sock_serpent'], water: 1, boxes: 3, pop: 0.2, chutes: 1 },
  heart: { t: 'f', boss: 'grimble', lava: 1, water: 1 },
};
// What Grimble borrows from each boss you met on the way down
const BORROW = {
  slime_king: 'kevin',
  spider_queen: 'web',
  skeleton_king: 'charge',
  patchwork: 'toys',
  mother_fluff: 'sneeze',
  lady_grey: 'pour',
  baron: 'barrage',
};
// What you can pick during one run. Each of the four basics has a gentle side (charm) and a mighty side (hex).
// Picking one side of a basic closes the other side for the rest of the run.
// Things to wear (one slot, always on) and things to use (one slot, recharges in turns)
const WEAR = ['socks', 'boots', 'slippers', 'bell', 'cosy', 'cheese', 'glasses', 'opener', 'mitts'];
const USE = { letter: 16, watch: 20, globe: 14, cocoa: 18, turnip: 18, duster: 12 };
const DIARY = 9; // pages of the Family Grimoire, found in order on any explore floor and kept forever
const slotOf = t => (USE[t] ? 'active' : 'passive');
const PATHS = { fire: ['hearth', 'hell'], swap: ['safe', 'trade'], nip: ['loyal', 'feral'], broom: ['clean', 'blood'] };
const CHARMS = Object.values(PATHS).map(p => p[0]),
  HEXES = Object.values(PATHS).map(p => p[1]);
const RIVAL = Object.fromEntries(
  Object.values(PATHS).flatMap(([a, c]) => [
    [a, c],
    [c, a],
  ]),
);
const BOONS = { heart: 3, claws: 2, haste: 2, thorns: 2, harvest: 1, ward: 1 };
for (const k of [...CHARMS, ...HEXES]) BOONS[k] = 2;
// Permanent upgrades: cost per level
const PERKS = {
  hat: [8, 14, 22, 32, 45],
  broom: [30, 70],
  claws: [25, 60],
  flask: [12, 35],
  treats: [10, 20, 35],
  moon: [25, 55],
  memory: [30, 80],
  choice: [40],
};
const CD = { fire: 5, swap: 4, nip: 8 };

function newMeta() {
  return {
    coins: 0,
    perks: {},
    deaths: 0,
    lives: 9,
    nights: 1,
    best: 0,
    wins: 0,
    bond: 0,
    cat: '',
    pages: 0,
    seen: {},
    trophies: {},
    rooms: {},
    dog: 0,
  };
}

// The bond grows with every floor and every kill the cat makes. It unlocks a character for the cat.
const BOND = [12, 60, 160],
  ROLES = ['hunter', 'thief', 'lazy'];
const bondLevel = meta => BOND.filter(n => (meta.bond || 0) >= n).length;
const role = (G, k) => (!G.daily && G.meta.cat === k ? bondLevel(G.meta) : 0);

// A run can be stored as plain data and picked up later
const pack = ({ meta, rnd, pk, ev, ...data }) => data;
const unpack = (meta, data, rnd = Math.random) => ({ ...data, meta, rnd, pk: perksOf(meta, data.daily), ev: [] });

// The Daily Cellar: one expedition a day, the same for everybody. Its route and every floor come from the date,
// nobody brings upgrades, skills or a trained cat, and Whiskers does not spend a life when it ends.
const seeded = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const dayHash = d => {
  let h = 2166136261;
  for (const c of 'cellar:' + d) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h | 0;
};
const DAILY_HP = 12;
const perksOf = (meta, daily) => (daily ? () => 0 : k => meta.perks[k] || 0);
function newRun(meta, rnd = Math.random, daily = '') {
  const pk = perksOf(meta, daily);
  const max = daily ? DAILY_HP : 9 + 2 * pk('hat') + Math.min(9, meta.deaths);
  const G = {
    meta,
    rnd,
    pk,
    floor: 0,
    hp: max,
    max,
    dmg: 2 + pk('broom'),
    catDmg: 1 + pk('claws'),
    pot: 1 + pk('flask'),
    earned: 0,
    boons: {},
    cd: { fire: 0, swap: 0, nip: 0, item: 0 },
    passive: '',
    active: '',
    past: [],
    find: null,
    kills: 0,
    hits: 0,
    ev: [],
    log: [],
    state: 'play',
    v: 9,
    daily,
    shield: 0,
    bone: 0,
    visit: null,
    rage: 0,
    swings: 0,
    id: 3,
    turn: 0,
    met: [],
    event: null,
  };
  if (daily) {
    G.seed = dayHash(daily);
    G.rnd = seeded(G.seed);
  }
  G.rooms = planRooms(G);
  if (daily) G.rnd = rnd;
  descend(G);
  return G;
}
// Floor 0 is the kitchen. No room theme twice in one expedition; bosses on 3, 5 and 7, Grimble on 9.
function planRooms(G) {
  const shuffle = l => {
    for (let i = l.length - 1; i > 0; i--) {
      const j = ri(G, i + 1);
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  };
  const of = t => shuffle(Object.keys(ROOMS).filter(k => ROOMS[k].t === t));
  const x = of('x'),
    bo = of('b');
  return ['kitchen', x[0], x[1], bo[0], x[2], bo[1], x[3], bo[2], x[4], 'heart'];
}
const roomOf = G => ROOMS[G.rooms[G.floor]] || ROOMS.pantry;
const bossesMet = G => [3, 5, 7].filter(f => f < G.floor).map(f => ROOMS[G.rooms[f]].boss);
// bosses and minibosses: too heavy to push, and no spell or item makes them leave or change sides
const grand = k => FOES[k].boss || FOES[k].mini;
// the stairs stay shut while a boss or its helpers are about, or while a miniboss lives
const locked = G => (G.boss ? G.foes.length > 0 : G.foes.some(e => FOES[e.k].mini));

const has = (G, k) => G.passive === k;
const b = (G, k) => G.boons[k] || 0;
const ri = (G, n) => Math.floor(G.rnd() * n);
const pick = (G, a) => a[ri(G, a.length)];
const man = (a, c) => Math.abs(a.x - c.x) + Math.abs(a.y - c.y);
const cheb = (a, c) => Math.max(Math.abs(a.x - c.x), Math.abs(a.y - c.y));
const say = (G, k, o) => {
  G.log.push([k, o]);
  if (G.log.length > 14) G.log.shift();
};
const wall = (G, x, y) => x < 1 || y < 1 || x > W - 2 || y > H - 2 || G.block[y][x];
const bombAt = (G, x, y) => G.bombs.find(o => o.x === x && o.y === y);
const boxAt = (G, x, y) => (G.boxes || []).find(o => o.x === x && o.y === y);
const lava = (G, x, y) => G.haz[y][x] === 'lava',
  water = (G, x, y) => G.haz[y][x] === 'water',
  jam = (G, x, y) => G.haz[y][x] === 'jam';
const soap = (G, x, y) => G.haz[y][x] === 'soap',
  chute = (G, x, y) => G.haz[y][x] === 'chute';
// a conveyor belt tile is 'belt' and the number of its direction in DIRS; -1 when there is none
const beltAt = (G, x, y) => {
  const z = G.haz[y] && G.haz[y][x];
  return typeof z === 'string' && z.startsWith('belt') ? +z[4] : -1;
};
const toyAt = (G, x, y) => (G.toys || []).find(o => o.x === x && o.y === y);
const npcAt = (G, x, y) => !!G.npc && G.npc.x === x && G.npc.y === y;
// the other end of a laundry chute
const exitOf = (G, x, y) => {
  for (let j = 1; j < 10; j++) for (let i = 1; i < 10; i++) if ((i !== x || j !== y) && chute(G, i, j)) return [i, j];
  return null;
};
// Nobody walks through walls, lava, water, bombs, jars, toy blocks or the friends who live in a room. The right footwear helps the witch.
const solid = (G, x, y) =>
  wall(G, x, y) || lava(G, x, y) || !!bombAt(G, x, y) || !!boxAt(G, x, y) || !!toyAt(G, x, y) || npcAt(G, x, y);
const foeAt = (G, x, y) => G.foes.find(e => !e.down && e.x === x && e.y === y);
const catAt = (G, x, y) => !G.cat.away && G.cat.x === x && G.cat.y === y;
const open = (G, x, y) =>
  !solid(G, x, y) && !water(G, x, y) && !foeAt(G, x, y) && !catAt(G, x, y) && !(G.p.x === x && G.p.y === y);
// where the witch herself may stand
const canStep = (G, x, y) =>
  !wall(G, x, y) &&
  !boxAt(G, x, y) &&
  !bombAt(G, x, y) &&
  !toyAt(G, x, y) &&
  !npcAt(G, x, y) &&
  !foeAt(G, x, y) &&
  !catAt(G, x, y) &&
  !(lava(G, x, y) && !has(G, 'slippers')) &&
  !(water(G, x, y) && !has(G, 'boots'));
// Where the witch can get to on foot, counting soap slides and laundry chutes (in moves; 99 = never)
function reach(G) {
  const d = Array.from({ length: H }, () => Array(W).fill(99)),
    ok = (x, y) => !solid(G, x, y) && !water(G, x, y);
  d[G.p.y][G.p.x] = 0;
  for (let q = [[G.p.x, G.p.y]], i = 0; i < q.length; i++) {
    const [x0, y0] = q[i];
    for (const [a, c] of DIRS) {
      let x = x0 + a,
        y = y0 + c;
      if (!ok(x, y)) continue;
      while (soap(G, x, y) && ok(x + a, y + c)) {
        x += a;
        y += c;
      }
      if (chute(G, x, y)) {
        const o = exitOf(G, x, y);
        if (o) [x, y] = o;
      }
      if (d[y][x] === 99) {
        d[y][x] = d[y0][x0] + 1;
        q.push([x, y]);
      }
    }
  }
  return d;
}
// The whole floor hangs together: the stairs, every free tile (soap and chutes are only passed through) and every jar can be reached
function linked(G) {
  const d = reach(G);
  if (d[G.stairs.y][G.stairs.x] >= 99) return false;
  for (let y = 1; y < 10; y++)
    for (let x = 1; x < 10; x++)
      if (!solid(G, x, y) && !water(G, x, y) && !soap(G, x, y) && !chute(G, x, y) && d[y][x] === 99) return false;
  return G.boxes.every(o => DIRS.some(([a, c]) => d[o.y + c] && d[o.y + c][o.x + a] < 99));
}

// Distance from every tile to (tx, ty), walking around walls
function field(G, tx, ty, dry) {
  const d = Array.from({ length: H }, () => Array(W).fill(99));
  d[ty][tx] = 0;
  for (let q = [[tx, ty]], i = 0; i < q.length; i++) {
    const [x, y] = q[i];
    for (const [a, c] of DIRS)
      if (!solid(G, x + a, y + c) && !(dry && water(G, x + a, y + c)) && d[y + c][x + a] === 99) {
        d[y + c][x + a] = d[y][x] + 1;
        q.push([x + a, y + c]);
      }
  }
  return d;
}
function stepTo(G, e, t) {
  const d = field(G, t.x, t.y, true);
  let best = null,
    v = d[e.y][e.x] + 1;
  for (const [a, c] of DIRS) {
    const x = e.x + a,
      y = e.y + c;
    if (open(G, x, y) && d[y][x] < v) {
      v = d[y][x];
      best = [x, y];
    }
  }
  if (best && v <= d[e.y][e.x]) {
    [e.x, e.y] = best;
    return true;
  }
  return false;
}
// Fliers (the storm cloud, the flying book) go over lava and water, but not through walls, furniture or anybody
const air = (G, x, y) => !wall(G, x, y) && !bombAt(G, x, y) && !boxAt(G, x, y) && !toyAt(G, x, y) && !npcAt(G, x, y);
function flyTo(G, e, t) {
  const d = Array.from({ length: H }, () => Array(W).fill(99));
  d[t.y][t.x] = 0;
  for (let q = [[t.x, t.y]], i = 0; i < q.length; i++) {
    const [x, y] = q[i];
    for (const [a, c] of DIRS)
      if (air(G, x + a, y + c) && d[y + c][x + a] === 99) {
        d[y + c][x + a] = d[y][x] + 1;
        q.push([x + a, y + c]);
      }
  }
  const s = DIRS.map(([a, c]) => [e.x + a, e.y + c])
    .filter(([x, y]) => air(G, x, y) && !foeAt(G, x, y) && !catAt(G, x, y) && !(G.p.x === x && G.p.y === y))
    .sort((a, c) => d[a[1]][a[0]] - d[c[1]][c[0]])[0];
  if (s && d[s[1]][s[0]] < d[e.y][e.x]) [e.x, e.y] = s;
}
function sight(G, a, c) {
  const n = cheb(a, c);
  for (let i = 1; i < n; i++)
    if (wall(G, Math.round(a.x + ((c.x - a.x) * i) / n), Math.round(a.y + ((c.y - a.y) * i) / n))) return false;
  return true;
}

function addFoe(G, k, x, y, hp) {
  const D = FOES[k],
    deep = Math.min(5, Math.max(0, G.floor - D.from));
  hp = hp || Math.round(D.hp * (D.boss ? BOSSUP[G.floor] || 1 : 1 + 0.38 * deep));
  const e = {
    id: G.id++,
    k,
    x,
    y,
    hp,
    max: hp,
    tm: ri(G, 3),
    asleep: k === 'mimic_book',
    lives: k === 'skeleton' ? 1 : 0,
  };
  // weak monsters deep down, and bosses on floor 7, hit 1 harder
  if ((D.boss && G.floor >= 7 && k !== 'grimble') || (!D.boss && D.dmg && G.floor >= 6 && D.from <= 3)) e.plus = 1;
  if (k === 'pot_crab') e.pot = 2;
  if (k === 'gold_mouse') e.run = 0;
  if (D.boss) e.tm = 0;
  G.meta.seen = G.meta.seen || {};
  G.meta.seen[k] = 1;
  G.foes.push(e);
  return e;
}
const dmgOf = e => FOES[e.k].dmg + (e.plus || 0);

// In the Daily Cellar each floor is built from the date and the floor number, so it does not matter how you played before
function descend(G) {
  if (!G.daily) return build(G);
  const keep = G.rnd;
  G.rnd = seeded(G.seed + 7919 * (G.floor + 1));
  build(G);
  G.rnd = keep;
}
function build(G) {
  G.floor++;
  G.marks = [];
  G.stun = 0;
  G.immune = 0;
  G.foes = [];
  G.items = [];
  G.lm = null;
  G.bone = 0;
  G.visit = null;
  G.sheep = 0;
  const R = roomOf(G);
  G.room = G.rooms[G.floor];
  G.boss = R.t !== 'x';
  const n = G.boss ? 5 : 9 + ri(G, 5),
    first = G.floor === 1;
  for (;;) {
    G.block = Array.from({ length: H }, () => Array(W).fill(0));
    G.haz = Array.from({ length: H }, () => Array(W).fill(0));
    G.bombs = [];
    G.boxes = [];
    G.toys = [];
    G.npc = null;
    G.p = { id: 1, x: 2 + ri(G, 7), y: 9, face: 1 };
    G.stairs = { x: 1 + ri(G, 9), y: 1 };
    for (let i = 0; i < n; i++) {
      const x = 1 + ri(G, 9),
        y = 2 + ri(G, 7);
      G.block[y][x] = G.rnd() < 0.55 ? 1 : 2 + ri(G, 5);
      if (G.rnd() < 0.5 && x < 9) G.block[y][x + 1] = G.block[y][x] === 1 ? 1 : G.block[y][x + 1];
    }
    const patch = (k, size) => {
      let x = 1 + ri(G, 9),
        y = 2 + ri(G, 6);
      for (let i = 0; i < size; i++) {
        if (!wall(G, x, y) && !G.haz[y][x]) G.haz[y][x] = k;
        const [a, c] = pick(G, DIRS);
        if (!wall(G, x + a, y + c) && y + c > 1 && y + c < 8) {
          x += a;
          y += c;
        }
      }
    };
    for (let i = first ? Math.min(1, R.lava || 0) : (R.lava || 0) + (G.floor >= 5 && R.lava ? 1 : 0); i > 0; i--)
      patch('lava', 2 + ri(G, 3));
    for (let i = R.water || 0; i > 0; i--) patch('water', 2 + ri(G, 2));
    for (let i = R.jam || 0; i > 0; i--) patch('jam', 2 + ri(G, 3));
    for (let i = R.soap || 0; i > 0; i--) patch('soap', 3 + ri(G, 3));
    // conveyor belts run left or right, four tiles long
    for (let i = R.belts || 0; i > 0; i--) {
      const d = ri(G, 2) ? 1 : 3,
        y = 3 + ri(G, 5);
      for (let x = 2 + ri(G, 4), k = 0; k < 4; k++, x++) if (!wall(G, x, y) && !G.haz[y][x]) G.haz[y][x] = 'belt' + d;
    }
    // two laundry chutes: one in the top half, one in the bottom half
    if (R.chutes)
      for (let k = 0; k < 2; k++)
        for (let t = 0; t < 30; t++) {
          const x = 1 + ri(G, 9),
            y = k ? 2 + ri(G, 3) : 6 + ri(G, 3);
          if (!wall(G, x, y) && !G.haz[y][x] && !(x === G.p.x && y === G.p.y)) {
            G.haz[y][x] = 'chute';
            break;
          }
        }
    const free = (x, y) => !solid(G, x, y) && !water(G, x, y) && !(x === G.p.x && y === G.p.y);
    for (let i = first ? 0 : (R.bombs ?? (G.boss ? 2 : ri(G, 3))); i > 0; i--) {
      const x = 1 + ri(G, 9),
        y = 3 + ri(G, 5);
      if (free(x, y)) G.bombs.push({ id: G.id++, x, y, lit: 0 });
    }
    for (let i = R.boxes || 0; i > 0; i--) {
      const x = 1 + ri(G, 9),
        y = 2 + ri(G, 7);
      if (free(x, y) && !G.haz[y][x]) G.boxes.push({ id: G.id++, x, y });
    }
    for (let i = R.toys || 0; i > 0; i--) {
      const x = 1 + ri(G, 9),
        y = 3 + ri(G, 5);
      if (free(x, y) && !G.haz[y][x]) G.toys.push({ id: G.id++, x, y });
    }
    // every jar must be reachable too, or its loot could never be taken; chutes come in pairs
    let ok = linked(G);
    if (R.chutes && G.haz.flat().filter(z => z === 'chute').length !== 2) ok = false;
    if (G.boss && (solid(G, 5, 4) || water(G, 5, 4) || chute(G, 5, 4))) ok = false;
    if (ok) break;
  }
  const near = [
    [-1, 0],
    [1, 0],
    [0, -1],
  ]
    .map(([a, c]) => [G.p.x + a, G.p.y + c])
    .find(([x, y]) => !solid(G, x, y) && !water(G, x, y));
  G.cat = { id: 2, x: near[0], y: near[1], plan: 'follow', nap: 0, away: 0, fed: 0, face: 1 };
  const d = reach(G),
    free = [];
  for (let y = 1; y < 10; y++)
    for (let x = 1; x < 10; x++)
      if (
        d[y][x] >= 4 &&
        d[y][x] < 99 &&
        !(x === G.stairs.x && y === 1) &&
        !water(G, x, y) &&
        !chute(G, x, y) &&
        beltAt(G, x, y) < 0
      )
        free.push([x, y]);
  const spot = () => free.splice(ri(G, free.length), 1)[0];
  const it = k => {
    const s = spot();
    if (s) G.items.push({ k, x: s[0], y: s[1] });
  };
  if (G.boss) {
    const e = addFoe(G, R.boss, 5, 4);
    free.splice(
      free.findIndex(f => f[0] === 5 && f[1] === 4),
      1,
    );
    if (R.boss === 'lady_grey') {
      const s = [
        [4, 5],
        [6, 5],
        [5, 5],
        [4, 4],
        [6, 4],
        [5, 3],
      ].find(([x, y]) => open(G, x, y));
      if (s) addFoe(G, 'sir_kettle', s[0], s[1], Math.round(FOES.sir_kettle.hp * (BOSSUP[G.floor] || 1)));
    }
    if (G.scout) {
      e.hp = e.max = Math.round(e.max * 0.75);
      G.scout = 0;
    }
    if (G.lull) {
      e.stun = 3;
      G.lull = 0;
      say(G, 'lull');
    }
    it('fish');
  } else {
    const mini = R.mini && G.floor >= 2;
    // a friend who lives in the room stands somewhere out of the way
    if (R.npc)
      for (let t = 0; t < 30 && free.length && !G.npc; t++) {
        const [x, y] = spot();
        G.npc = { k: R.npc, x, y, done: 0, need: Math.min(3, G.boxes.length) };
        if (!linked(G)) G.npc = null;
      }
    if (G.npc && G.npc.k === 'owl') it('late_book');
    // Daffy, a little lost dog, waits on one ordinary floor until somebody brings back his bone. Once he is home, he stays home.
    if (!G.npc && !mini && !G.daily && !G.meta.dog && G.floor > 1 && R.rule !== 'cats' && G.rnd() < 0.3)
      for (let t = 0; t < 30 && free.length && !G.npc; t++) {
        const [x, y] = spot();
        G.npc = { k: 'dog', x, y, done: 0 };
        if (!linked(G)) G.npc = null;
      }
    if (G.npc && G.npc.k === 'dog') it('bone');
    // and once he lives in the kitchen, he now and then runs down to help for a moment (never to a miniboss)
    if (G.meta.dog && !mini && !G.daily && G.floor > 1 && G.rnd() < 0.25) G.visit = { at: G.turn + 3 + ri(G, 6) };
    // a miniboss stands near the middle of the top half with her helpers, instead of the room's usual monsters
    if (mini) {
      const s = free
        .slice()
        .sort((a, c) => Math.abs(a[0] - 5) + Math.abs(a[1] - 3) - Math.abs(c[0] - 5) - Math.abs(c[1] - 3))[0];
      free.splice(free.indexOf(s), 1);
      addFoe(G, R.mini, s[0], s[1], Math.round(FOES[R.mini].hp * (1 + 0.17 * (G.floor - 2))));
      for (const k of ['will_o_wisp', 'mirror_witch', 'heal_wisp']) if (free.length) addFoe(G, k, ...spot());
    }
    let pool = R.foes.filter(k => FOES[k].from <= G.floor + 1);
    if (pool.length < 2) pool = pool.concat(['mouse', 'green_slime', 'small_bat']);
    const m = mini ? 0 : R.rule === 'cats' ? 3 : 4 + Math.floor(G.floor / 2);
    for (let i = 0; i < m && free.length; i++) addFoe(G, pick(G, pool), ...spot());
    if (!mini && G.floor > 1 && R.rule !== 'cats' && G.rnd() < 0.2 && free.length) {
      addFoe(G, 'gold_mouse', ...spot());
      say(G, 'goldmouse');
    }
    it('gold_coins');
    if (G.rnd() < 0.6) it('wooden_chest');
    if (G.rnd() < 0.5 || R.rule === 'cats') it('fish');
    if (G.rnd() < 0.35) it('health_potion');
    if (G.floor > 1 && G.rnd() < 0.4) it(G.rnd() < 0.5 ? 'charm_page' : 'hex_page');
    if (G.rnd() < 0.5) {
      it('trinket');
      if (G.items.at(-1).k === 'trinket') G.items.at(-1).t = newTrinket(G);
    }
    if ((G.meta.pages || 0) < DIARY && G.rnd() < 0.8) it('diary');
    for (let i = R.heal || 0; i > 0; i--) it('snack');
    if (R.rule === 'cats') {
      it('fish');
      G.meta.bond = (G.meta.bond || 0) + 5;
      say(G, 'cats');
    }
  }
  if (G.snack) {
    G.cat.fed = 20;
    G.snack = 0;
  }
  if (G.drowsy) {
    G.cat.nap = 6;
    G.cat.plan = 'sleep';
    G.drowsy = 0;
  }
  G.purr = 0;
  G.meta.rooms = G.meta.rooms || {};
  G.meta.rooms[G.room] = 1;
  if (G.floor > 1) {
    G.meta.bond = (G.meta.bond || 0) + 3;
    const t = role(G, 'thief');
    if (t) {
      gain(G, 2 * t);
      say(G, 'loot', 2 * t);
      if (t === 3 && G.rnd() < 0.3) {
        G.pot++;
        say(G, 'lootpot');
      }
    }
  }
  if (G.floor > 1) G.hp = Math.min(G.max, G.hp + 2);
  for (const k of ['fire', 'swap', 'nip']) G.cd[k] = 0;
  G.past = [];
  if (has(G, 'cosy')) G.shield = 1;
  if (G.helm) {
    G.helm--;
    G.shield = 1;
  }
  G.state = 'play';
  G.meta.best = Math.max(G.meta.best, G.floor);
  G.fresh = true;
}

const newTrinket = (G, l) =>
  pick(
    G,
    (l || [...WEAR, ...Object.keys(USE)]).filter(t => t !== G.passive && t !== G.active),
  );
function gain(G, n) {
  G.earned += n;
  G.meta.coins += n;
}

// The cupcakes have formed a union: whoever stands right next to one takes 1 less from every hit. A stunned cupcake protects nobody, and none protects itself.
const union = (G, e) =>
  e.k !== 'cupcake' && !e.ally && G.foes.some(o => o.k === 'cupcake' && !o.ally && !o.stun && cheb(o, e) <= 1);
// src = what dealt the damage, for the log
function hit(G, e, n, src) {
  if (e.down) return;
  if (e.curl && !['bomb', 'storm', 'burn', 'lava'].includes(src)) {
    say(G, 'prickly');
    G.ev.push({ t: 'num', x: e.x, y: e.y, n: 0, c: 'heal' });
    return;
  }
  if (e.asleep) e.asleep = false;
  e.angry = 1;
  // by = why the hit did more or less than usual, for the log; Nana's tin opener takes the broom through pots, lids and sweaters
  const full = n,
    fire = src === 'fire' || src === 'burn',
    opens = src === 'broom' && has(G, 'opener');
  let by = '';
  if (src === 'fire' && PAPER.includes(e.k)) {
    n++;
    by = 'paper';
  }
  if (src === 'fire' && WISPS.includes(e.k)) {
    n = Math.max(1, n - 1);
    by = 'wisp';
  }
  if (e.k === 'armored_spider' && !e.bare) {
    if (fire || opens) {
      e.bare = 1;
      say(G, 'sweater', fire);
    } else {
      n = Math.max(1, n - 2);
      by = 'sweater';
    }
  }
  if (e.k === 'sir_kettle') {
    if (e.tired) n += 2;
    else if (!opens) {
      n = Math.max(1, n - 2);
      e.block = 1;
    }
  }
  if (e.k === 'looking_glass' && ['fire', 'burn', 'trade'].includes(src)) {
    n = Math.max(1, Math.ceil(n / 2));
    e.shield = G.turn + 1;
  }
  if (e.flip) n += 2;
  else if (e.pot) {
    if (opens) e.pot = 0;
    else {
      n = Math.max(1, n - 2);
      e.pot--;
    }
    if (!e.pot) say(G, 'potoff');
  }
  if (n > 1 && union(G, e)) {
    n--;
    by = 'union';
  }
  e.hp -= n;
  say(G, 'hit', {
    src,
    by,
    k: e.k,
    n,
    left: Math.max(0, e.hp),
    armour: Math.max(0, full - n),
    extra: Math.max(0, n - full),
  });
  G.ev.push({ t: 'num', x: e.x, y: e.y, n: -n, c: 'foe', id: e.id });
  if (e.hp > 0) {
    if (e.k === 'towel_ghost' && !e.shy) {
      e.shy = 2;
      say(G, 'shy');
    }
    if (e.k === 'sock_serpent' && n >= 3 && !e.stun) {
      e.stun = 1;
      e.knot = 1;
      say(G, 'knot');
    }
    if (e.k === 'alarm_clock') {
      e.ring = 5;
      say(G, 'snooze');
    }
    return;
  }
  if (e.lives) {
    e.lives--;
    e.down = 5;
    e.burn = 0;
    e.stun = 0;
    say(G, 'bones');
    return;
  }
  kill(G, e, src);
}
function kill(G, e, src) {
  if (src === 'broom' && b(G, 'blood')) {
    const m = b(G, 'blood') > 1 ? 5 : 3;
    if (G.rage < m) {
      G.rage++;
      say(G, 'rage', G.rage);
    }
  }
  if (src === 'cat' && b(G, 'loyal') > 1 && G.cat.fed) heal(G, 1);
  if (e.burn && b(G, 'hell') > 1)
    for (const o of G.foes)
      if (o !== e && !o.down && !o.asleep && cheb(o, e) <= 1) {
        o.burn = 4;
        say(G, 'spread', o.k);
      }
  if (src === 'cat') {
    G.meta.bond = (G.meta.bond || 0) + 1;
    const t = role(G, 'thief');
    if (t) gain(G, Math.min(2, t));
  }
  G.foes = G.foes.filter(o => o !== e);
  G.kills++;
  G.ev.push({ t: 'puff', x: e.x, y: e.y });
  say(G, src === 'lava' ? 'melt' : e.k === 'gold_mouse' ? 'goldcaught' : 'kill', [e.k, FOES[e.k].c]);
  gain(G, FOES[e.k].c);
  if (e.loot) {
    gain(G, e.loot);
    say(G, 'sockback', e.loot);
  }
  if (e.k === 'sheep' && G.sheep) {
    G.sheep = 0;
    say(G, 'awake');
  }
  if (e.k === 'cupcake' && src !== 'lava' && !G.items.some(i => i.x === e.x && i.y === e.y))
    G.items.push({ k: 'snack', x: e.x, y: e.y });
  if (e.k === 'dust_bunny' && src !== 'lava' && src !== 'duster') {
    const l = DIRS.map(([a, c]) => [e.x + a, e.y + c])
      .filter(([x, y]) => open(G, x, y))
      .slice(0, 2);
    l.forEach(([x, y]) => addFoe(G, 'dust_puff', x, y, 1));
    if (l.length) say(G, 'puffs');
  }
  if (e.k === 'sir_kettle') {
    G.ev.push({ t: 'fx', k: 'sir_kettle_ko', x: e.x, y: e.y });
    const l = G.foes.find(o => o.k === 'lady_grey');
    if (l) {
      l.rage = 1;
      say(G, 'kettleko');
    }
  }
  if (b(G, 'harvest') && G.kills % 3 === 0) heal(G, 1);
  if (FOES[e.k].mini) {
    G.meta.trophies = G.meta.trophies || {};
    G.meta.trophies[e.k] = 1;
    const wisp = o => WISPS.includes(o.k) || o.k === 'mirror_witch';
    G.foes.filter(wisp).forEach(o => G.ev.push({ t: 'puff', x: o.x, y: o.y }));
    G.foes = G.foes.filter(o => !wisp(o));
    G.marks = G.marks.filter(m => m.who !== e.k && m.who !== 'will_o_wisp');
    say(G, 'glassdown');
  }
  if (FOES[e.k].boss) {
    G.foes.forEach(o => G.ev.push({ t: 'puff', x: o.x, y: o.y }));
    G.foes = [];
    G.marks = [];
    G.meta.trophies = G.meta.trophies || {};
    G.meta.trophies[e.k] = 1;
    G.state = e.k === 'grimble' ? 'win' : 'memory';
    if (G.state === 'win') G.meta.wins++;
  }
}
// Breaking a jar, basket or toy box: loot, or a monster jumps out. Candles are lit instead.
function smash(G, o, quiet) {
  const R = roomOf(G),
    drop = k => {
      if (!G.items.some(i => i.x === o.x && i.y === o.y)) G.items.push({ k, x: o.x, y: o.y });
    };
  if (R.rule === 'dark') {
    if (o.lit) return false;
    o.lit = 1;
    say(G, 'candle');
    const s = DIRS.map(([a, c]) => [o.x + a, o.y + c]).find(
      ([x, y]) => open(G, x, y) && !G.items.some(i => i.x === x && i.y === y),
    );
    if (s)
      G.items.push({
        k: G.rnd() < 0.3 ? 'health_potion' : G.rnd() < 0.5 ? 'wooden_chest' : 'gold_coins',
        x: s[0],
        y: s[1],
      });
    return true;
  }
  G.boxes = G.boxes.filter(q => q !== o);
  G.ev.push({ t: 'puff', x: o.x, y: o.y });
  const r = G.rnd();
  if (!quiet && !has(G, 'opener') && r < (R.pop || 0)) {
    const l = R.foes.filter(k => FOES[k].from <= G.floor + 1);
    addFoe(G, pick(G, l.length ? l : ['mouse']), o.x, o.y).tm = 1;
    say(G, 'boxpop');
  } else if (r < 0.55) {
    drop('gold_coins');
    say(G, 'boxgold');
  } else if (r < 0.7) {
    drop('health_potion');
    say(G, 'boxpot');
  } else if (r < 0.8) {
    drop('fish');
    say(G, 'boxfish');
  } else say(G, 'boxdust');
  return true;
}
function heal(G, n) {
  const o = G.hp;
  G.hp = Math.min(G.max, G.hp + n);
  if (G.hp > o) G.ev.push({ t: 'num', x: G.p.x, y: G.p.y, n: '+' + (G.hp - o), c: 'heal' });
}
function hurt(G, n, e, who) {
  if (G.state !== 'play') return false;
  if (G.shield) {
    G.shield = 0;
    say(G, 'shield');
    G.ev.push({ t: 'num', x: G.p.x, y: G.p.y, n: 0, c: 'heal' });
    return false;
  }
  G.hits++;
  if (b(G, 'ward') && G.hits % 4 === 0) {
    say(G, 'ward');
    G.ev.push({ t: 'num', x: G.p.x, y: G.p.y, n: 0, c: 'heal' });
    return false;
  }
  if (G.rage && b(G, 'blood') === 1) G.rage--;
  G.hp -= n;
  G.ev.push({ t: 'num', x: G.p.x, y: G.p.y, n: -n, c: 'me', id: 1 });
  say(G, e ? 'ouch' : 'spell', e ? [e.k, n] : [who, n]);
  if (e && b(G, 'thorns')) hit(G, e, b(G, 'thorns'), 'thorns');
  if (G.hp <= 0 && G.state === 'play') {
    G.hp = 0;
    G.state = 'dead';
    if (!G.daily) {
      G.meta.deaths++;
      G.meta.lives--;
      if (G.meta.lives <= 0) {
        G.meta.lives = 9;
        G.meta.nights++;
      }
    }
  }
  return true;
}
function kick(G, x, y, who) {
  const e = G.foes.find(o => o.down && o.x === x && o.y === y);
  if (e) {
    e.down = 0;
    e.lives = 0;
    e.hp = 0;
    G.foes = G.foes.filter(o => o !== e);
    G.kills++;
    gain(G, FOES[e.k].c);
    say(G, who === 'cat' ? 'bonecat' : 'bonekick');
    G.ev.push({ t: 'puff', x, y });
  }
}

// Knocks a monster up to two tiles away. Bosses are too heavy.
function push(G, e, dx, dy) {
  if (grand(e.k) || e.down) return;
  if (e.k === 'pot_crab' && !e.flip) {
    e.flip = 3;
    e.stun = 3;
    e.pot = 0;
    say(G, 'flip');
  }
  // two tiles, and on across soap
  for (let i = 0; i < 2 || (i < 10 && soap(G, e.x, e.y)); i++) {
    const x = e.x + dx,
      y = e.y + dy;
    if (
      wall(G, x, y) ||
      boxAt(G, x, y) ||
      toyAt(G, x, y) ||
      npcAt(G, x, y) ||
      foeAt(G, x, y) ||
      catAt(G, x, y) ||
      (G.p.x === x && G.p.y === y)
    )
      return;
    const o = bombAt(G, x, y);
    if (o) {
      light(G, o, 1);
      return;
    }
    e.x = x;
    e.y = y;
    if (FOES[e.k].fly && (lava(G, x, y) || water(G, x, y))) continue;
    if (lava(G, x, y)) {
      kill(G, e, 'lava');
      return;
    }
    if (water(G, x, y)) {
      e.stun = 2;
      e.burn = 0;
      say(G, 'soak', e.k);
      return;
    }
    if (jam(G, x, y)) {
      e.stun = Math.max(e.stun || 0, 2);
      say(G, 'stuck', e.k);
      return;
    }
    if (chute(G, x, y)) {
      const o = exitOf(G, x, y);
      if (o && open(G, o[0], o[1])) {
        [e.x, e.y] = o;
        e.jump = 1;
        say(G, 'chutefoe', e.k);
      }
      return;
    }
  }
}
// Where a push would end: 3 lava, 2 water, 1 bomb, 0 nothing special
function pushInto(G, e, dx, dy) {
  if (grand(e.k)) return 0;
  const fly = FOES[e.k].fly;
  for (let i = 1; i < 3 || (i < 11 && soap(G, e.x + dx * (i - 1), e.y + dy * (i - 1))); i++) {
    const x = e.x + dx * i,
      y = e.y + dy * i;
    if (
      wall(G, x, y) ||
      boxAt(G, x, y) ||
      toyAt(G, x, y) ||
      npcAt(G, x, y) ||
      foeAt(G, x, y) ||
      (G.p.x === x && G.p.y === y)
    )
      return 0;
    if (bombAt(G, x, y)) return 1;
    if (lava(G, x, y) && !fly) return 3;
    if ((water(G, x, y) && !fly) || jam(G, x, y)) return 2;
  }
  return 0;
}
// A lit bomb explodes after the witch's next move
function light(G, o, fresh) {
  if (o.lit) return;
  o.lit = 1;
  say(G, 'fuse');
  for (let y = -1; y < 2; y++)
    for (let x = -1; x < 2; x++)
      if (!wall(G, o.x + x, o.y + y))
        G.marks.push({ x: o.x + x, y: o.y + y, g: 'b' + o.id, who: 'bomb', dmg: 3, k: 'sparkle', fresh });
}
function explode(G, o) {
  G.bombs = G.bombs.filter(q => q !== o);
  say(G, 'boom');
  G.ev.push({ t: 'quake' });
  for (const e of G.foes.filter(e => cheb(e, o) <= 1))
    if (e.down) kick(G, e.x, e.y);
    else if (G.foes.includes(e)) {
      if (e.k === 'pot_crab' && !e.flip) {
        e.flip = 3;
        e.stun = 3;
        e.pot = 0;
        say(G, 'flip');
      }
      hit(G, e, 5, 'bomb');
    }
  for (const q of G.bombs) if (cheb(q, o) <= 1) light(G, q, 0);
  for (const q of [...(G.boxes || [])]) if (cheb(q, o) <= 1 && roomOf(G).rule !== 'dark') smash(G, q, true);
}

const flameRange = G => (has(G, 'glasses') ? 6 : 4);
const targets = (G, from, r) =>
  G.foes
    .filter(e => !e.down && !e.ally && !e.asleep && !e.curl && cheb(e, from) <= r && sight(G, from, e))
    .sort((a, c) => man(a, from) - man(c, from));
// Trick swap: the nearest monster you can see, up to 4 tiles away
const tradeTarget = G =>
  b(G, 'trade')
    ? targets(G, G.p, 4).filter(
        e => !(lava(G, e.x, e.y) && !has(G, 'slippers')) && !(water(G, e.x, e.y) && !has(G, 'boots')),
      )[0]
    : null; // never onto lava or water under a flier
// What the feather duster reaches: everything awake right next to the witch, diagonals too
const dusty = G => G.foes.filter(e => !e.down && !e.ally && !e.asleep && cheb(e, G.p) <= 1);
// The love letter and the turnip wand work on the nearest ordinary monster
const victim = G => targets(G, G.p, 5).find(e => !grand(e.k));
function canCast(G, k) {
  if (k === 'pot') return G.pot > 0 && G.hp < G.max;
  if (G.cd[k] > 0) return false;
  if (k === 'fire') return targets(G, G.p, flameRange(G)).length > 0;
  if (k === 'item')
    return G.active === 'cocoa'
      ? G.hp < G.max
      : G.active === 'watch'
        ? G.past.length > 0
        : G.active === 'globe'
          ? targets(G, G.p, 9).length > 0
          : G.active === 'duster'
            ? dusty(G).length > 0
            : !!G.active && !!victim(G);
  if (k === 'swap') return !!tradeTarget(G) || !G.cat.away;
  return nipSpot(G) !== null;
}
// The cat picks the side from which its leap knocks the target into lava, water or a bomb
function nipSpot(G) {
  for (const e of G.foes.filter(o => !o.down && !o.asleep && !o.ally).sort((a, c) => man(a, G.p) - man(c, G.p))) {
    const l = DIRS.map(([a, c]) => ({ e, x: e.x + a, y: e.y + c, dx: -a, dy: -c }))
      .filter(o => open(G, o.x, o.y) || catAt(G, o.x, o.y))
      .map(o => ({ ...o, into: pushInto(G, e, o.dx, o.dy) }))
      .sort((a, c) => c.into - a.into || man(a, G.cat) - man(c, G.cat));
    if (l.length) return l[0];
  }
  return null;
}

// a = [dx, dy], 'wait', 'fire', 'swap', 'nip' or 'pot'. Returns false when nothing happened.
function act(G, a) {
  if (G.state !== 'play') return false;
  if (a === 'item') return useItem(G);
  const shot = G.active === 'watch' ? JSON.stringify({ ...pack(G), past: [] }) : '';
  if (!doAct(G, a)) return false;
  if (shot && G.active === 'watch') {
    G.past.push(shot);
    if (G.past.length > 3) G.past.shift();
  }
  return true;
}
function useItem(G) {
  if (!canCast(G, 'item')) return false;
  const k = G.active,
    p = G.p;
  if (k === 'watch') {
    const o = JSON.parse(G.past[0]),
      n = G.earned - o.earned;
    Object.assign(G, o, { past: [], log: [] });
    G.meta.coins -= n;
    G.cd.item = USE.watch;
    say(G, 'rewind');
    G.ev.push({ t: 'fx', k: 'hourglass', x: G.p.x, y: G.p.y });
    return true;
  }
  G.cd.item = USE[k] + 1;
  if (k === 'cocoa') {
    heal(G, 4);
    say(G, 'cocoa');
  }
  if (k === 'globe') {
    const l = targets(G, p, 9);
    for (const e of l) {
      e.stun = grand(e.k) ? 1 : 3;
      G.ev.push({ t: 'fx', k: 'sparkle', x: e.x, y: e.y, cold: 1 });
    }
    say(G, 'globe', l.length);
  }
  if (k === 'letter') {
    const e = victim(G);
    e.ally = 12;
    e.stun = e.burn = 0;
    e.charge = null;
    G.marks = G.marks.filter(m => !m.g.endsWith('-' + e.id));
    say(G, 'love', e.k);
    G.ev.push({ t: 'fx', k: 'heart', x: e.x, y: e.y });
  }
  if (k === 'turnip') {
    const e = victim(G);
    G.foes = G.foes.filter(o => o !== e);
    G.marks = G.marks.filter(m => !m.g.endsWith('-' + e.id));
    G.kills++;
    G.ev.push({ t: 'puff', x: e.x, y: e.y });
    say(G, 'turnip', e.k);
    if (!G.items.some(i => i.x === e.x && i.y === e.y)) G.items.push({ k: 'turnip', x: e.x, y: e.y });
  }
  // the feather duster: dust bunnies are simply dusted, Mother Fluff cannot stand it, everybody else is swept two tiles away
  if (k === 'duster') {
    const l = dusty(G);
    say(G, 'duster', l.length);
    for (const e of l) {
      if (!G.foes.includes(e)) continue;
      if (e.k === 'dust_bunny' || e.k === 'dust_puff') {
        kill(G, e, 'duster');
        continue;
      }
      if (grand(e.k)) {
        hit(G, e, e.k === 'mother_fluff' ? 5 : 1, 'duster');
        continue;
      }
      const dx = e.x - p.x,
        dy = e.y - p.y;
      push(G, e, dx, dx ? 0 : dy);
      if (G.foes.includes(e)) e.stun = Math.max(e.stun || 0, 1);
    }
  }
  if (G.state === 'play') world(G);
  return true;
}
function doAct(G, a) {
  const p = G.p;
  G.lm = null;
  if (Array.isArray(a)) {
    const x = p.x + a[0],
      y = p.y + a[1];
    if (a[0]) p.face = a[0];
    const o = bombAt(G, x, y);
    if (o) {
      if (o.lit) return false;
      G.ev.push({ t: 'bump', id: 1, dx: a[0], dy: a[1] });
      say(G, 'kickbomb');
      let wet = false;
      for (let i = 0; i < 3 && !wet; i++) {
        const q = o.x + a[0],
          z = o.y + a[1];
        if (wall(G, q, z) || lava(G, q, z) || bombAt(G, q, z) || boxAt(G, q, z) || foeAt(G, q, z) || catAt(G, q, z))
          break;
        o.x = q;
        o.y = z;
        wet = water(G, q, z);
      }
      if (wet) {
        G.bombs = G.bombs.filter(q => q !== o);
        say(G, 'fizzle');
      } else light(G, o, 1);
      world(G);
      return true;
    }
    const bx = boxAt(G, x, y);
    if (bx) {
      if (!smash(G, bx)) return false;
      G.ev.push({ t: 'bump', id: 1, dx: a[0], dy: a[1] });
      world(G);
      return true;
    }
    const ty = toyAt(G, x, y);
    if (ty) {
      G.ev.push({ t: 'bump', id: 1, dx: a[0], dy: a[1] });
      shove(G, ty, a[0], a[1]);
      if (G.state === 'play') world(G);
      return true;
    }
    if (npcAt(G, x, y)) {
      G.ev.push({ t: 'bump', id: 1, dx: a[0], dy: a[1] });
      talk(G);
      if (G.state === 'play') world(G);
      return true;
    }
    if (
      wall(G, x, y) ||
      (!foeAt(G, x, y) && ((lava(G, x, y) && !has(G, 'slippers')) || (water(G, x, y) && !has(G, 'boots'))))
    )
      return false;
    const e = foeAt(G, x, y);
    if (e && e.ally && ((lava(G, x, y) && !has(G, 'slippers')) || (water(G, x, y) && !has(G, 'boots')))) return false;
    if (e && e.ally) {
      [e.x, e.y, p.x, p.y] = [p.x, p.y, e.x, e.y];
    } else if (e) {
      G.ev.push({ t: 'bump', id: 1, dx: a[0], dy: a[1] });
      G.ev.push({ t: 'fx', k: 'crescent_slash', x, y });
      const c = b(G, 'clean'),
        third = c && ++G.swings % (5 - c) === 0,
        boss = grand(e.k);
      hit(G, e, broomDmg(G) + (third && boss ? 2 : 0), 'broom');
      if (third && !boss && G.foes.includes(e) && !e.down) {
        e.stun = 2;
        say(G, 'stun', e.k);
      }
    } else {
      if (catAt(G, x, y)) {
        G.cat.x = p.x;
        G.cat.y = p.y;
        G.cat.nap = 0;
      }
      p.x = x;
      p.y = y;
      G.lm = a;
      // soap carries you on to the far side (something lying on it stops you); a chute drops you out of the other one
      let slid = 0;
      while (
        soap(G, p.x, p.y) &&
        !G.items.some(o => o.x === p.x && o.y === p.y) &&
        canStep(G, p.x + a[0], p.y + a[1])
      ) {
        p.x += a[0];
        p.y += a[1];
        slid = 1;
      }
      if (slid) say(G, 'slide');
      if (chute(G, p.x, p.y)) {
        const o = exitOf(G, p.x, p.y);
        if (o && open(G, o[0], o[1])) {
          G.ev.push({ t: 'fx', k: 'sparkle', x: p.x, y: p.y });
          [p.x, p.y] = o;
          G.ev.push({ t: 'fx', k: 'sparkle', x: p.x, y: p.y });
          say(G, 'chute');
        }
      }
      kick(G, p.x, p.y);
      const i = G.items.findIndex(o => o.x === p.x && o.y === p.y);
      if (i >= 0) take(G, G.items.splice(i, 1)[0]);
      if (p.x === G.stairs.x && p.y === G.stairs.y) {
        if (locked(G)) say(G, G.boss ? 'locked' : 'minilocked');
        else {
          G.state = 'boon';
          return true;
        }
      }
    }
  } else if (a === 'pot') {
    if (!canCast(G, a)) return false;
    G.pot--;
    heal(G, 6);
    say(G, 'pot');
  } else if (a !== 'wait') {
    if (!canCast(G, a)) return false;
    G.cd[a] = Math.max(2, CD[a] - b(G, 'haste') - (a === 'fire' ? G.pk('moon') : 0)) + 1;
    if (a === 'fire')
      for (const e of targets(G, p, flameRange(G)).slice(0, b(G, 'hearth') > 1 ? 2 : 1)) {
        G.ev.push({ t: 'fx', k: 'purple_flame', x: e.x, y: e.y, from: [p.x, p.y] });
        const t = { x: e.x, y: e.y };
        hit(G, e, flameDmg(G), 'fire');
        if (b(G, 'hearth')) heal(G, 1);
        if (b(G, 'hell') && G.foes.includes(e) && !e.down) {
          e.burn = 4;
          say(G, 'ignite', e.k);
        }
        for (const o of G.bombs) if (cheb(o, t) <= 1) light(G, o, 1);
      }
    const victim = a === 'swap' && tradeTarget(G);
    if (victim) {
      const e = victim;
      [e.x, e.y, p.x, p.y] = [p.x, p.y, e.x, e.y];
      say(G, 'trade', e.k);
      G.ev.push({ t: 'fx', k: 'sparkle', x: e.x, y: e.y }, { t: 'fx', k: 'sparkle', x: p.x, y: p.y });
      const near = b(G, 'trade') > 1 ? G.foes.filter(o => o !== e && !o.down && !o.asleep && cheb(o, e) <= 1) : [];
      hit(G, e, tradeDmg(G), 'trade');
      for (const o of [e, ...near])
        if (G.foes.includes(o) && !grand(o.k) && !o.down) {
          o.stun = 2;
          say(G, 'stun', o.k);
        }
    } else if (a === 'swap') {
      const c = G.cat;
      [c.x, c.y, p.x, p.y] = [p.x, p.y, c.x, c.y];
      c.nap = 0;
      if (c.plan === 'sleep') c.plan = 'follow';
      say(G, 'swap');
      if (b(G, 'safe')) {
        G.shield = 1;
        say(G, 'guard');
        if (b(G, 'safe') > 1) {
          heal(G, 1);
          c.fed = Math.max(c.fed, 3);
        }
      }
      kick(G, p.x, p.y);
    }
    if (a === 'nip') {
      const { e, x, y, dx, dy } = nipSpot(G),
        c = G.cat,
        n = nipDmg(G);
      Object.assign(c, { x, y, away: 0, nap: 0, plan: 'follow' });
      say(G, 'nip', e.k);
      G.ev.push({ t: 'fx', k: 'paw', x: e.x, y: e.y });
      const near = b(G, 'feral') > 1 ? G.foes.filter(o => o !== e && !o.down && cheb(o, e) <= 1) : [];
      hit(G, e, n, 'cat');
      near.forEach(o => hit(G, o, n, 'cat'));
      if (G.foes.includes(e)) push(G, e, dx, dy);
      if (b(G, 'loyal')) {
        c.fed = Math.max(c.fed, b(G, 'loyal') > 1 ? 8 : 5);
        say(G, 'loyal', c.fed);
      }
      if (b(G, 'feral') && G.state === 'play') {
        c.away = 3 - b(G, 'feral');
        say(G, 'feral');
      }
    }
  }
  if (G.state === 'play') world(G);
  return true;
}
function take(G, o) {
  if (o.k === 'turnip') {
    heal(G, 2);
    say(G, 'eat');
  }
  if (o.k === 'late_book') {
    G.book = 1;
    say(G, 'latebook');
  }
  if (o.k === 'bone') {
    G.bone = 1;
    say(G, 'dogbone');
  }
  if (o.k === 'snack') {
    heal(G, 2);
    say(G, 'snack', G.room);
  }
  if (o.k === 'charm_page' || o.k === 'hex_page') {
    const l = (o.k === 'charm_page' ? CHARMS : HEXES).filter(k => b(G, k) < BOONS[k] && !b(G, RIVAL[k]));
    if (l.length) {
      const k = pick(G, l);
      takeBoon(G, k);
      say(G, 'page', k);
    } else {
      gain(G, 6);
      say(G, 'oldpage', 6);
    }
  }
  if (o.k === 'trinket') {
    const q = slotOf(o.t);
    if (G[q]) {
      G.find = o;
      G.state = 'find';
    } else {
      wear(G, o.t);
      say(G, 'found', o.t);
    }
  }
  if (o.k === 'diary') {
    G.meta.pages = Math.min(DIARY, (G.meta.pages || 0) + 1);
    G.state = 'diary';
  }
  if (o.k === 'gold_coins') {
    gain(G, 3);
    say(G, 'gold', 3);
  }
  if (o.k === 'wooden_chest') {
    const n = 5 + G.floor;
    gain(G, n);
    say(G, 'chest', n);
  }
  if (o.k === 'health_potion') {
    G.pot++;
    say(G, 'potion');
  }
  if (o.k === 'fish') {
    Object.assign(G.cat, { fed: 15, nap: 0, away: 0 });
    if (!catOk(G)) catBack(G);
    say(G, 'fish');
  }
}
// Toy blocks: walk into one to push it a tile. It fills a hole of lava or water, bonks a monster, or topples over if it cannot move.
function shove(G, o, dx, dy) {
  const x = o.x + dx,
    y = o.y + dy,
    e = foeAt(G, x, y),
    gone = () => {
      G.toys = G.toys.filter(q => q !== o);
      G.ev.push({ t: 'puff', x: o.x, y: o.y });
    };
  if (e && !e.ally) {
    gone();
    say(G, 'bonk', e.k);
    const s = e.curl;
    hit(G, e, 3, 'toy');
    if (!s && G.foes.includes(e) && !e.down && !grand(e.k)) e.stun = Math.max(e.stun || 0, 1);
    return;
  }
  if (!wall(G, x, y) && (lava(G, x, y) || water(G, x, y))) {
    G.haz[y][x] = 0;
    o.x = x;
    o.y = y;
    gone();
    say(G, 'bridge');
    return;
  }
  if (
    solid(G, x, y) ||
    e ||
    catAt(G, x, y) ||
    chute(G, x, y) ||
    G.items.some(i => i.x === x && i.y === y) ||
    (x === G.stairs.x && y === G.stairs.y)
  ) {
    gone();
    say(G, 'topple');
    return;
  }
  o.x = x;
  o.y = y;
}
// Friends who live in some rooms. You talk to them by walking into them; each helps once.
function talk(G) {
  const n = G.npc;
  if (n.done) {
    say(G, n.k + 'bye');
    return;
  }
  if (n.k === 'owl') {
    if (!G.book) {
      say(G, 'owlask');
      return;
    }
    G.book = 0;
    n.done = 1;
    say(G, 'owlthanks');
    const c = tally(G, CHARMS),
      h = tally(G, HEXES);
    take(G, { k: c > h || (c === h && G.rnd() < 0.5) ? 'charm_page' : 'hex_page' });
    // and she hushes the room: every book goes quiet, hungry ones back to sleep
    const l = G.foes.filter(e => PAPER.includes(e.k) && !e.ally);
    for (const e of l)
      if (e.k === 'mimic_book') e.asleep = true;
      else e.stun = 5;
    if (l.length) say(G, 'shh');
  }
  // Daffy takes his bone and runs home to the kitchen, where he lives from now on
  if (n.k === 'dog') {
    if (!G.bone) {
      say(G, 'dogask');
      return;
    }
    G.bone = 0;
    G.meta.dog = 1;
    G.npc = null;
    say(G, 'dogthanks');
    G.ev.push(
      { t: 'puff', x: n.x, y: n.y },
      { t: 'fx', k: 'dog_run', x: G.stairs.x, y: G.stairs.y, from: [n.x, n.y], flip: G.stairs.x < n.x },
    );
    return;
  }
  if (n.k === 'agatha') {
    const lit = G.boxes.filter(o => o.lit).length;
    if (lit < n.need) {
      say(G, 'agathaask', n.need - lit);
      return;
    }
    n.done = 1;
    say(G, 'agathathanks');
    take(G, { k: 'trinket', t: newTrinket(G, WEAR), x: G.p.x, y: G.p.y });
    // the spiders' sweaters are her work too: her friends are their friends
    const l = G.foes.filter(e => e.k === 'armored_spider' && !e.bare);
    for (const e of l) {
      e.ally = 20;
      e.stun = e.burn = 0;
    }
    if (l.length) say(G, 'knitfriends');
  }
}
// Daffy's visit: he turns up next to the witch, does one good thing and runs home three turns later.
// He never fights and nobody can hurt him: he is only passing through.
function dogTurn(G) {
  const v = G.visit,
    p = G.p;
  if (!v) return;
  if (v.k) {
    if (--v.t <= 0) {
      G.ev.push({ t: 'puff', x: v.x, y: v.y });
      say(G, 'dogbye');
      G.visit = null;
    }
    return;
  }
  if (G.turn < v.at) return;
  const near = DIRS.map(([a, c]) => [p.x + a, p.y + c]).filter(
    ([x, y]) =>
      open(G, x, y) &&
      !G.haz[y][x] &&
      !G.items.some(o => o.x === x && o.y === y) &&
      !(x === G.stairs.x && y === G.stairs.y),
  );
  if (!near.length) {
    v.at = G.turn + 1;
    return;
  }
  [v.x, v.y] = pick(G, near);
  v.t = 3;
  const foe = G.foes
    .filter(e => !e.down && !e.ally && !e.asleep && !grand(e.k) && cheb(e, p) <= 4)
    .sort((a, c) => man(a, p) - man(c, p))[0];
  const l = ['dig', 'potion'];
  if (!G.shield) l.push('shield');
  if (foe) l.push('bark', 'bark');
  v.k = pick(G, l);
  if (v.k === 'dig') G.items.push({ k: 'wooden_chest', x: v.x, y: v.y });
  if (v.k === 'potion') G.pot++;
  if (v.k === 'shield') G.shield = 1;
  if (v.k === 'bark') {
    foe.stun = Math.max(foe.stun || 0, 3);
    G.ev.push({ t: 'puff', x: foe.x, y: foe.y });
  }
  G.ev.push({ t: 'puff', x: v.x, y: v.y });
  say(G, 'dogvisit', v.k === 'bark' ? [v.k, foe.k] : [v.k]);
  // half of him is sheepdog
  const sheep = G.foes.filter(e => e.k === 'sheep' && !e.ally);
  if (sheep.length) {
    sheep.forEach(e => (e.rest = 6));
    G.sheep = 0;
    say(G, 'herd');
  }
}
function wear(G, t) {
  G[slotOf(t)] = t;
  if (USE[t]) {
    G.cd.item = 0;
    G.past = [];
  }
  if (t === 'cosy') G.shield = 1;
}
// After the "swap it?" question or a diary page: the turn goes on
function goOn(G, yes) {
  const o = G.find;
  if (G.state === 'find') {
    const old = G[slotOf(o.t)];
    if (yes) {
      wear(G, o.t);
      say(G, 'found', o.t);
    }
    G.items.push({ ...o, t: yes ? old : o.t });
    G.find = null;
  }
  G.state = 'play';
  world(G);
}
const broomDmg = G => G.dmg + (b(G, 'blood') ? G.rage : 0),
  flameDmg = () => 2;
const burnDmg = G => b(G, 'hell'),
  tradeDmg = G => 1 + 3 * b(G, 'trade');
const nipDmg = G => (2 + G.catDmg + b(G, 'claws')) * (b(G, 'feral') ? 2 : 1),
  pawDmg = G => G.catDmg + b(G, 'claws') + (G.cat.fed ? 1 : 0) + (role(G, 'hunter') === 3 ? 1 : 0);
const catOk = G =>
  !solid(G, G.cat.x, G.cat.y) && !foeAt(G, G.cat.x, G.cat.y) && !(G.cat.x === G.p.x && G.cat.y === G.p.y);
function catBack(G) {
  const d = field(G, G.p.x, G.p.y),
    c = [];
  G.cat.away = 1;
  for (let y = 1; y < 10; y++) for (let x = 1; x < 10; x++) if (d[y][x] < 99 && open(G, x, y)) c.push([d[y][x], x, y]);
  c.sort((a, e) => a[0] - e[0]);
  if (c.length) {
    G.cat.x = c[0][1];
    G.cat.y = c[0][2];
    G.cat.away = 0;
  }
}

function world(G) {
  G.turn++;
  for (const k in G.cd) if (G.cd[k]) G.cd[k]--;
  if (G.immune) G.immune--;
  let web = false,
    nod = false;
  const now = G.marks.filter(m => !m.fresh);
  G.marks = G.marks.filter(m => m.fresh);
  G.marks.forEach(m => (m.fresh = 0));
  for (const m of now) {
    G.ev.push({ t: 'boom', x: m.x, y: m.y, k: m.k });
    if (m.x === G.p.x && m.y === G.p.y && !m.done) {
      now.filter(o => o.g === m.g).forEach(o => (o.done = 1));
      if (m.k === 'purple_flame' && water(G, m.x, m.y)) say(G, 'douse');
      else if (hurt(G, has(G, 'mitts') ? Math.max(1, m.dmg - 1) : m.dmg, null, m.who) && m.web) web = true;
    }
    // lightning hits monsters too, and a jam splash leaves sticky jam behind
    if (m.who === 'storm') {
      const e = foeAt(G, m.x, m.y);
      if (e && !e.ally) hit(G, e, m.dmg, 'storm');
    }
    if (m.goo && !G.haz[m.y][m.x] && !bombAt(G, m.x, m.y) && !boxAt(G, m.x, m.y)) G.haz[m.y][m.x] = 'jam';
  }
  for (const o of [...G.bombs]) if (G.state === 'play' && now.some(m => m.g === 'b' + o.id)) explode(G, o);
  if (G.state !== 'play') return;
  for (const e of G.foes) {
    e.ox = e.x;
    e.oy = e.y;
  }
  G.cat.ox = G.cat.x;
  G.cat.oy = G.cat.y;
  catTurn(G);
  for (const e of [...G.foes]) {
    if (G.state !== 'play') return;
    const r = G.foes.includes(e) && foeTurn(G, e);
    if (r === 'nod') nod = true;
    else if (r) web = true;
  }
  if (G.state !== 'play') return;
  roomTurn(G);
  dogTurn(G);
  planCat(G);
  if (web && has(G, 'socks')) {
    say(G, 'sockweb');
    web = false;
  }
  if (web && !G.immune) {
    G.immune = 5;
    say(G, 'web');
    G.webbed = true;
    world(G);
  } else if (nod && !G.immune) {
    G.immune = 5;
    say(G, 'nod');
    world(G);
  }
}

// Some rooms do something by themselves, always on a fixed beat so the player can plan for it
function roomTurn(G) {
  const R = roomOf(G);
  if (R.rule === 'storm' && G.turn % 4 === 0) {
    const l = [];
    for (let y = 1; y < 10; y++)
      for (let x = 1; x < 10; x++) if (!wall(G, x, y) && cheb({ x, y }, G.p) <= 3) l.push([x, y]);
    const g = 'storm' + G.turn;
    for (let i = 0; i < 3 && l.length; i++) {
      const [x, y] = l.splice(ri(G, l.length), 1)[0];
      G.marks.push({ x, y, g: g + i, who: 'storm', dmg: 2, k: 'sparkle' });
    }
    say(G, 'storm');
  }
  // the bakery's belts carry whoever stands still on them one tile along: monsters into the hot trays too.
  // Whoever walks this turn is not carried, so a belt never stops the witch from crossing it.
  if (R.belts) {
    const way = q => DIRS[beltAt(G, q.x, q.y)];
    for (const e of G.foes.filter(
      e => !e.down && !grand(e.k) && e.x === e.ox && e.y === e.oy && beltAt(G, e.x, e.y) >= 0,
    )) {
      const [a, c] = way(e),
        x = e.x + a,
        y = e.y + c;
      if (wall(G, x, y)) continue;
      if (lava(G, x, y)) {
        e.x = x;
        e.y = y;
        kill(G, e, 'lava');
        continue;
      }
      if (!solid(G, x, y) && !foeAt(G, x, y) && !catAt(G, x, y) && !(G.p.x === x && G.p.y === y)) {
        e.x = x;
        e.y = y;
        if (water(G, x, y)) {
          e.stun = 2;
          say(G, 'soak', e.k);
        }
      }
    }
    const p = G.p;
    if (!G.lm && beltAt(G, p.x, p.y) >= 0) {
      const [a, c] = way(p),
        x = p.x + a,
        y = p.y + c;
      if (canStep(G, x, y) && !G.items.some(i => i.x === x && i.y === y) && !(x === G.stairs.x && y === G.stairs.y)) {
        p.x = x;
        p.y = y;
        kick(G, x, y);
      }
    }
    const k = G.cat;
    if (!k.away && k.x === k.ox && k.y === k.oy && beltAt(G, k.x, k.y) >= 0) {
      const [a, c] = way(k),
        x = k.x + a,
        y = k.y + c;
      if (open(G, x, y)) {
        k.x = x;
        k.y = y;
      }
    }
  }
  if (R.rule === 'clock' && G.turn % 6 === 0) {
    for (const e of G.foes) if (!e.down) e.stun = Math.max(e.stun || 0, 1);
    for (const k of ['fire', 'swap', 'nip']) if (G.cd[k] > 1) G.cd[k]--;
    say(G, 'tick');
  }
}

function catTurn(G) {
  const c = G.cat;
  if (c.fed) c.fed--;
  if (c.away) {
    if (--c.away === 0) {
      catBack(G);
      say(G, 'catback');
    }
    return;
  }
  if (c.nap) {
    c.nap--;
    const z = role(G, 'lazy');
    if (z && G.hp < G.max && G.purr < 2 + 2 * z) {
      G.purr++;
      heal(G, 1);
      say(G, 'purr');
    }
    return;
  }
  const ox = c.x;
  if (c.plan === 'hunt') {
    const t = prey(G)[0];
    if (t) {
      if (man(t, c) === 1 && !t.down) {
        G.ev.push({ t: 'bump', id: 2, dx: t.x - c.x, dy: t.y - c.y });
        G.ev.push({ t: 'fx', k: 'paw', x: t.x, y: t.y });
        hit(G, t, pawDmg(G), 'cat');
      } else {
        stepTo(G, c, t);
        kick(G, c.x, c.y, 'cat');
      }
    }
  } else if (c.plan === 'hide') {
    const big = G.foes
      .filter(e => !e.down && !e.ally && FOES[e.k].big && !e.asleep)
      .sort((a, e) => man(a, c) - man(e, c))[0];
    if (big) {
      const o = DIRS.map(([a, q]) => ({ x: c.x + a, y: c.y + q }))
        .filter(s => open(G, s.x, s.y))
        .sort((a, e) => man(e, big) * 2 - man(e, G.p) - (man(a, big) * 2 - man(a, G.p)))[0];
      if (o && man(o, big) >= man(c, big)) {
        c.x = o.x;
        c.y = o.y;
      }
    }
  } else if (man(c, G.p) > 1) stepTo(G, c, G.p);
  if (c.x !== ox) c.face = Math.sign(c.x - ox);
}
const prey = G => {
  const d = field(G, G.cat.x, G.cat.y, true);
  return G.foes
    .filter(
      e =>
        !e.asleep &&
        !e.ally &&
        (e.down || FOES[e.k].small || e.k === 'green_slime' || G.cat.fed || role(G, 'hunter')) &&
        d[e.y][e.x] <= (role(G, 'hunter') > 1 ? 8 : 5),
    )
    .sort((a, c) => d[a.y][a.x] - d[c.y][c.x]);
};
function planCat(G) {
  const c = G.cat;
  if (c.away) return;
  if (c.nap) {
    c.plan = 'sleep';
    return;
  }
  if (
    !c.fed &&
    !role(G, 'hunter') &&
    G.foes.some(e => !e.down && !e.asleep && !e.ally && FOES[e.k].big && cheb(e, c) <= 2)
  ) {
    c.plan = 'hide';
    return;
  }
  if (!c.fed && G.rnd() < (role(G, 'lazy') ? 0.2 : 0.12 - 0.035 * G.pk('treats'))) {
    c.plan = 'sleep';
    c.nap = 3;
    say(G, 'nap');
    return;
  }
  c.plan = prey(G).length ? 'hunt' : 'follow';
}

// red warning tiles that hit next turn; o.say picks the words for the warning (a sneeze, a splash of tea), 'aim' by default
const mark = (G, e, l, { say: w = 'aim', ...o }) => {
  const g = G.turn + '-' + e.id;
  say(G, w, [e.k, o.dmg]);
  for (const [x, y] of l) if (!wall(G, x, y)) G.marks.push({ x, y, g, who: e.k, ...o });
};
// Returns true when the witch got caught in a web, and 'nod' when the sheep have counted her to sleep
function foeTurn(G, e) {
  const D = FOES[e.k],
    p = G.p,
    c = G.cat;
  let web = false;
  if (e.down) {
    if (--e.down === 0) {
      if ((p.x === e.x && p.y === e.y) || foeAt(G, e.x, e.y) || catAt(G, e.x, e.y)) e.down = 1;
      else {
        e.hp = Math.ceil(e.max / 2);
        say(G, 'rise');
      }
    }
    return false;
  }
  if (e.burn) {
    e.burn--;
    G.ev.push({ t: 'fx', k: 'purple_flame', x: e.x, y: e.y });
    hit(G, e, Math.max(1, burnDmg(G)), 'burn');
    if (!G.foes.includes(e) || e.down) return false;
  }
  e.act = 0;
  e.call = 0;
  e.block = 0;
  e.dash = 0;
  e.mv = 0;
  if (e.hurry) e.hurry--;
  if (e.flip && --e.flip === 0) say(G, 'unflip');
  if (e.stun) {
    e.stun--;
    return false;
  }
  if (e.tired) {
    if (--e.tired === 0) say(G, 'kettleup');
    return false;
  }
  if (e.ally) {
    if (--e.ally === 0) {
      say(G, 'unlove', e.k);
      return false;
    }
    const t = G.foes.filter(o => !o.ally && !o.down && !o.asleep).sort((a, q) => man(a, e) - man(q, e))[0];
    if (t && man(t, e) === 1) {
      G.ev.push({ t: 'bump', id: e.id, dx: t.x - e.x, dy: t.y - e.y });
      hit(G, t, D.dmg + 1, 'ally');
    } else if (!D.still && (t || man(e, p) > 2)) stepTo(G, e, t || p);
    return false;
  }
  if (has(G, 'cheese') && !e.angry && (e.k === 'mouse' || e.k === 'gold_mouse')) return false;
  if (e.asleep) {
    if (cheb(e, p) <= 1) {
      e.asleep = false;
      say(G, 'mimic');
    }
    return false;
  }
  // a hedgehog spends every other turn curled up in a prickly ball
  if (e.k === 'hedgehog') {
    e.curl = !e.curl;
    if (e.curl) return false;
  }
  if (e.k === 'gold_mouse') {
    if ((e.run = (e.run || 0) + 1) >= 10) {
      G.foes = G.foes.filter(o => o !== e);
      G.ev.push({ t: 'puff', x: e.x, y: e.y });
      say(G, 'goldaway');
      return false;
    }
    flee(G, e);
    if (man(e, p) <= 2) flee(G, e);
    return false;
  }
  e.tm++;
  // a charge that was announced last turn: bosses dash along the red line, wisps just fire
  if (e.charge) {
    const [a, q] = e.charge;
    e.charge = null;
    if (D.boss || e.k === 'sir_kettle')
      while (open(G, e.x + a, e.y + q)) {
        e.x += a;
        e.y += q;
      }
    if (e.k === 'sir_kettle') {
      e.dash = 1;
      e.tired = 2;
      say(G, 'kettletired');
    }
    return false;
  }
  const ring = (o, self) =>
    [-1, 0, 1].flatMap(y => [-1, 0, 1].map(x => [o.x + x, o.y + y])).filter(([x, y]) => self || x !== o.x || y !== o.y);
  if (e.k === 'green_slime' && e.tm % 5 === 0 && e.hp < 8) {
    e.hp++;
    e.max = Math.max(e.max, e.hp);
  }
  if (e.k === 'green_mushroom') {
    if (e.tm % 3 === 0 && cheb(e, p) <= 2) {
      e.act = 1;
      mark(G, e, ring(e), { dmg: dmgOf(e), k: 'poison_cloud' });
    }
    return false;
  }
  if (e.k === 'snapdragon') {
    if (man(e, p) === 1) {
      G.ev.push({ t: 'bump', id: e.id, dx: p.x - e.x, dy: p.y - e.y });
      hurt(G, dmgOf(e), e);
    } else if (!c.away && !c.fed && man(e, c) === 1) catSwat(G, e);
    return false;
  }
  if (e.k === 'grumpy_jam' && e.tm % 3 === 0 && cheb(e, p) <= 2) {
    e.act = 1;
    mark(
      G,
      e,
      DIRS.map(([a, q]) => [e.x + a, e.y + q]),
      { dmg: dmgOf(e), k: 'poison_cloud', goo: 1 },
    );
    return false;
  }
  if (e.k === 'angry_teapot') {
    if (e.tm >= 3 && (e.x === p.x || e.y === p.y) && cheb(e, p) <= 3 && sight(G, e, p)) {
      e.tm = 0;
      e.act = 1;
      steamLine(G, e, p, 3);
    } else if (man(e, p) === 1) {
      G.ev.push({ t: 'bump', id: e.id, dx: p.x - e.x, dy: p.y - e.y });
      hurt(G, dmgOf(e), e);
    }
    return false;
  }
  if (e.k === 'towel_ghost' && e.shy) {
    e.shy--;
    flee(G, e);
    return false;
  }
  // a flying book swoops in, bites once and flutters out of reach again
  if (e.k === 'flying_book' && e.up) {
    e.up--;
    flee(G, e);
    return false;
  }
  // an alarm clock counts down; when it rings, everybody else on the floor hurries for 3 turns and every sleeper wakes up, Whiskers and the witch too
  if (e.k === 'alarm_clock') {
    const l = G.foes.filter(o => o !== e && !o.down && !o.ally);
    e.ring = (e.ring || 5) - 1;
    if (!e.ring) {
      e.ring = 5;
      if (l.length) {
        e.act = 1;
        for (const o of l) {
          o.asleep = false;
          o.hurry = 4;
        }
        c.nap = 0;
        G.sheep = 0;
        say(G, 'ring');
        return false;
      }
    }
  }
  // a sheep never hurts anybody: it jumps over the witch and counts. At three she nods off for a turn. Whiskers falls for it at once.
  if (e.k === 'sheep') {
    if (e.rest) {
      e.rest--;
      return false;
    }
    if (man(e, p) === 1) {
      const x = 2 * p.x - e.x,
        y = 2 * p.y - e.y;
      if (open(G, x, y)) {
        e.x = x;
        e.y = y;
      }
      e.rest = 2;
      G.sheep = (G.sheep || 0) + 1;
      say(G, 'sheep', G.sheep);
      if (G.sheep < 3) return false;
      G.sheep = 0;
      return 'nod';
    }
    if (!c.away && !c.fed && !c.nap && man(e, c) === 1) {
      c.nap = 3;
      c.plan = 'sleep';
      e.rest = 2;
      say(G, 'sheepcat');
      return false;
    }
  }
  // a sock serpent bites from two tiles away along a straight line, if nothing is in between
  if (e.k === 'sock_serpent') {
    e.knot = 0;
    const mx = (e.x + p.x) / 2,
      my = (e.y + p.y) / 2;
    if (
      man(e, p) === 2 &&
      (e.x === p.x || e.y === p.y) &&
      !solid(G, mx, my) &&
      !foeAt(G, mx, my) &&
      !catAt(G, mx, my)
    ) {
      e.act = 1;
      G.ev.push({ t: 'bump', id: e.id, dx: Math.sign(p.x - e.x), dy: Math.sign(p.y - e.y) });
      hurt(G, dmgOf(e), e);
      return false;
    }
  }
  // the heal-o'-wisp mends the most hurt monster within 4 tiles every third turn (Lady Looking Glass first, and by 3), and keeps close to her, or to the nearest other monster
  if (e.k === 'heal_wisp') {
    if (e.tm % 3 === 0) {
      const t = G.foes
        .filter(o => o !== e && !o.ally && !o.down && o.hp < o.max && cheb(o, e) <= 4)
        .sort((a, q) => (q.k === 'looking_glass') - (a.k === 'looking_glass') || a.hp / a.max - q.hp / q.max)[0];
      if (t) {
        const n = Math.min(t.max - t.hp, t.k === 'looking_glass' ? 3 : 2);
        t.hp += n;
        t.healed = G.turn;
        e.act = 1;
        G.ev.push({ t: 'num', x: t.x, y: t.y, n, c: 'heal' }, { t: 'fx', k: 'sparkle', x: t.x, y: t.y });
        say(G, 'mend', [t.k, n]);
        return false;
      }
    }
    const f =
      G.foes.find(o => o.k === 'looking_glass') ||
      G.foes.filter(o => o.k !== 'heal_wisp' && !o.ally && !o.down).sort((a, q) => man(a, e) - man(q, e))[0];
    if (f && cheb(e, f) > 1 && e.tm % 2) stepTo(G, e, f);
    return false;
  }
  // Lady Looking Glass: now and then she only admires herself; every 3 turns magic shards fall in an X round the witch;
  // now and then she swaps the witch and Whiskers. While a will-o'-wisp lives, everything she does hurts 1 more.
  if (e.k === 'looking_glass') {
    if (G.rnd() < 0.15) {
      e.vain = G.turn;
      say(G, 'vanity');
      return false;
    }
    if (e.tm % 3 === 0 && cheb(e, p) <= 5) {
      bossMove(G, e, 'shatter');
      return false;
    }
    if (e.tm % 5 === 2 && !c.away && man(c, p) >= 2) {
      G.ev.push({ t: 'fx', k: 'sparkle', x: p.x, y: p.y }, { t: 'fx', k: 'sparkle', x: c.x, y: c.y });
      [p.x, p.y, c.x, c.y] = [c.x, c.y, p.x, p.y];
      e.swap = G.turn;
      say(G, 'mirrorswap');
      return false;
    }
  }
  // Baron Von Wardrobe, every other turn: socks and hangers; from 70% health also a goblin or a serpent and his drawer; from 40% everything at once
  if (e.k === 'baron') {
    const ph = e.hp > e.max * 0.7 ? 1 : e.hp > e.max * 0.4 ? 2 : 3;
    if (ph !== (e.ph || 1)) {
      e.ph = ph;
      e.phat = G.turn;
      say(G, 'baron' + ph);
    }
    if (e.tm % 2 === 0) {
      const mine = G.foes.filter(o => o.k === 'sock_goblin' || o.k === 'sock_serpent').length,
        other = ph === 3 ? 'laundry' : 'barrage';
      const l =
        ph === 1
          ? ['barrage', 'hanger']
          : ph === 2
            ? ['barrage', 'call', 'hanger', 'drawer']
            : ['laundry', 'call', 'hanger', 'drawer'];
      let m = l[(e.tm / 2) % l.length];
      if (m === 'call' && mine >= 3) m = other;
      if (m === 'hanger' && !((e.x === p.x || e.y === p.y) && sight(G, e, p))) m = other;
      if (m === 'drawer' && !(p.y > e.y && p.y - e.y <= 2 && Math.abs(p.x - e.x) <= 1)) m = other;
      bossMove(G, e, m);
      return false;
    }
  }
  // a storm cloud marks the tile you stand on and strikes it next turn; otherwise it drifts, keeping two tiles away
  if (e.k === 'storm_cloud') {
    if (e.tm >= 3 && cheb(e, p) <= 4) {
      e.tm = 0;
      e.act = 1;
      mark(G, e, [[p.x, p.y]], { dmg: dmgOf(e), k: 'sparkle', say: 'zap' });
      return false;
    }
    if (e.tm % 2) return false;
    if (man(e, p) <= 2) flee(G, e);
    else flyTo(G, e, p);
    return false;
  }
  if (e.k === 'sock_goblin') {
    if (e.loot) {
      if (++e.run >= 6) {
        G.foes = G.foes.filter(o => o !== e);
        G.ev.push({ t: 'puff', x: e.x, y: e.y });
        say(G, 'goblinaway', e.loot);
        return false;
      }
      flee(G, e);
      flee(G, e);
      return false;
    }
    if (man(e, p) === 1) {
      const n = Math.min(G.meta.coins, 3 + Math.floor(G.floor / 2));
      G.ev.push({ t: 'bump', id: e.id, dx: p.x - e.x, dy: p.y - e.y });
      if (n) {
        G.meta.coins -= n;
        G.earned -= n;
        e.loot = n;
        e.run = 0;
        say(G, 'steal', n);
      } else {
        say(G, 'stealsock');
        e.loot = 0;
        e.stun = 2;
      }
      return false;
    }
  }
  if (e.k === 'mirror_witch') {
    if (man(e, p) === 1) {
      G.ev.push({ t: 'bump', id: e.id, dx: p.x - e.x, dy: p.y - e.y });
      hurt(G, dmgOf(e), e);
      return false;
    }
    if (G.lm) {
      const x = e.x - G.lm[0],
        y = e.y + G.lm[1];
      if (open(G, x, y)) {
        e.x = x;
        e.y = y;
      }
    }
    return false;
  }
  if (
    e.k === 'will_o_wisp' ||
    e.k === 'skeleton_king' ||
    e.k === 'sir_kettle' ||
    (e.k === 'patchwork' && e.hp <= e.max / 3)
  ) {
    if (charge(G, e, e.k === 'will_o_wisp' ? 5 : e.k === 'sir_kettle' ? 6 : 9)) return false;
  }
  // Mother Fluff splits off two dust bunnies at two thirds of her health and again at one third, and sneezes dust at you
  if (e.k === 'mother_fluff') {
    const ph = e.hp > (e.max * 2) / 3 ? 1 : e.hp > e.max / 3 ? 2 : 3;
    if (ph > (e.ph || 1)) {
      e.ph = (e.ph || 1) + 1;
      e.call = 1;
      bossMove(G, e, 'fluff');
      return false;
    }
    if (e.tm % 3 === 0 && cheb(e, p) <= 3) {
      bossMove(G, e, 'sneeze');
      return false;
    }
  }
  // Lady Earl Grey pours tea in four lines from where she stands; two teacups come when she is half empty; she pours faster once her knight falls
  if (e.k === 'lady_grey') {
    if (!e.called && e.hp < e.max / 2) {
      e.called = 1;
      e.call = 1;
      bossMove(G, e, 'cups');
      return false;
    }
    if (e.tm % (e.rage ? 2 : 3) === 0) bossMove(G, e, 'pour'); // pouring does not stop her walking
  }
  if (e.k === 'slime_king' && e.tm % 5 === 0) bossMove(G, e, 'kevin');
  if (e.k === 'spider_queen' && e.tm % 4 === 0) {
    bossMove(G, e, 'web');
    return false;
  }
  if (e.k === 'skeleton_king' && !e.called && e.hp < e.max / 2) {
    e.called = 1;
    say(G, 'raise');
    for (const [a, q] of DIRS)
      if (open(G, e.x + a, e.y + q) && G.foes.length < 3) addFoe(G, 'skeleton', e.x + a, e.y + q, 4);
  }
  if (e.k === 'patchwork') {
    const ph = e.hp > (e.max * 2) / 3 ? 1 : e.hp > e.max / 3 ? 2 : 3;
    if (ph !== (e.ph || 1)) {
      e.ph = ph;
      say(G, 'patch' + ph);
    }
    if (ph === 1 && e.tm % 3 === 0) {
      bossMove(G, e, 'burst');
      return false;
    }
    if (ph === 2 && e.tm % 4 === 0) bossMove(G, e, 'toys');
  }
  if (e.k === 'grimble') {
    if (!e.called && e.hp < e.max / 2) {
      e.called = 1;
      say(G, 'call');
      for (const [a, q] of DIRS)
        if (open(G, e.x + a, e.y + q) && G.foes.length < 3) addFoe(G, 'will_o_wisp', e.x + a, e.y + q, 3);
    }
    // his own tricks, plus one borrowed from each boss met on the way down, in turn
    const moves = ['burst', 'blink', ...bossesMet(G).map(k => BORROW[k])];
    if (e.tm % 2 === 0) {
      const m = moves[(e.tm / 2) % moves.length];
      if (m !== 'charge' || charge(G, e, 9)) {
        if (m !== 'charge') bossMove(G, e, m);
        return false;
      }
    }
  }
  if (D.slow && e.tm % 2) return false;
  if (man(e, p) === 1) {
    if (e.k === 'small_bat' && G.rnd() < 0.25) return false;
    G.ev.push({ t: 'bump', id: e.id, dx: p.x - e.x, dy: p.y - e.y });
    if (e.k === 'looking_glass') e.act = 1;
    if (e.k === 'baron') e.mv = 'wink';
    if (hurt(G, dmgOf(e) + (e.k === 'green_slime' && e.hp >= 6 ? 1 : 0) + blue(G, e), e) && e.k === 'red_spider')
      web = true;
    if (e.k === 'flying_book') e.up = 2;
    return web;
  }
  if (!c.away && man(e, c) === 1 && !c.fed && G.rnd() < 0.5) {
    catSwat(G, e);
    return false;
  }
  if (e.k === 'mouse' || e.k === 'small_bat' || e.k === 'dust_puff')
    if (G.rnd() < 0.35) {
      const [a, q] = pick(G, DIRS);
      if (open(G, e.x + a, e.y + q)) {
        e.x += a;
        e.y += q;
      }
      return false;
    }
  if (D.still) return false;
  if (D.fly) {
    flyTo(G, e, p);
    return false;
  }
  stepTo(G, e, p);
  if (e.hurry && man(e, p) > 1) stepTo(G, e, p);
  if (jam(G, e.x, e.y) && !D.boss && !JAMMY.includes(e.k)) {
    e.stun = 1;
  }
  return false;
}
// Lady Looking Glass hits 1 harder while one of her will-o'-wisps lives
const blue = (G, e) => (e.k === 'looking_glass' && G.foes.some(o => o.k === 'will_o_wisp' && !o.ally) ? 1 : 0);
function catSwat(G, e) {
  const c = G.cat;
  G.ev.push({ t: 'bump', id: e.id, dx: c.x - e.x, dy: c.y - e.y });
  if (has(G, 'bell')) {
    say(G, 'bell', e.k);
    return;
  }
  G.ev.push({ t: 'puff', x: c.x, y: c.y });
  c.away = 6;
  c.nap = 0;
  say(G, 'sulk', e.k);
}
// one step that keeps away from the witch
function flee(G, e) {
  // fliers get away over lava and water too
  const ok = (x, y) =>
    FOES[e.k].fly ? air(G, x, y) && !foeAt(G, x, y) && !catAt(G, x, y) && !(G.p.x === x && G.p.y === y) : open(G, x, y);
  const s = DIRS.map(([a, q]) => ({ x: e.x + a, y: e.y + q }))
    .filter(o => ok(o.x, o.y))
    .sort((a, q) => man(q, G.p) - man(a, G.p))[0];
  if (s && man(s, G.p) >= man(e, G.p)) {
    e.x = s.x;
    e.y = s.y;
  }
}
function steamLine(G, e, p, r) {
  const a = Math.sign(p.x - e.x),
    q = Math.sign(p.y - e.y),
    l = [];
  for (let i = 1; i <= r && !wall(G, e.x + a * i, e.y + q * i); i++) l.push([e.x + a * i, e.y + q * i]);
  mark(G, e, l, { dmg: dmgOf(e), k: 'poison_cloud' });
}
// Announce a dash (or a shot) along a straight line to the witch. Returns true when it did.
function charge(G, e, r) {
  const p = G.p;
  if (!((e.x === p.x || e.y === p.y) && sight(G, e, p) && cheb(e, p) <= r && e.tm >= 3)) return false;
  const a = Math.sign(p.x - e.x),
    q = Math.sign(p.y - e.y),
    l = [];
  for (let i = 1; i <= r && !wall(G, e.x + a * i, e.y + q * i); i++) l.push([e.x + a * i, e.y + q * i]);
  e.tm = e.k === 'grimble' ? e.tm : 0;
  e.charge = [a, q];
  e.act = 1;
  mark(G, e, l, {
    dmg: FOES[e.k].boss ? 4 : dmgOf(e),
    k: 'purple_flame',
    say: e.k === 'sir_kettle' ? 'kcharge' : 'aim',
  });
  return true;
}
// Boss tricks, shared so Grimble can borrow them
function bossMove(G, e, m) {
  const p = G.p,
    near = () => DIRS.map(([a, q]) => [e.x + a, e.y + q]).filter(([x, y]) => open(G, x, y));
  if (m === 'kevin' && G.foes.length < 4) {
    const s = near()[0];
    if (s) {
      addFoe(G, 'kevin', s[0], s[1], 2);
      say(G, 'split');
    }
  }
  if (m === 'toys' && G.foes.length < 4) {
    const s = near()[0];
    if (s) {
      addFoe(G, 'dust_bunny', s[0], s[1], 2);
      say(G, 'toys', e.k);
    }
  }
  if (m === 'web')
    mark(
      G,
      e,
      [[0, 0], ...DIRS].map(([a, q]) => [p.x + a, p.y + q]),
      { dmg: 2, web: 1, k: 'spider_web' },
    );
  if (m === 'burst')
    mark(
      G,
      e,
      [-1, 0, 1].flatMap(y => [-1, 0, 1].map(x => [p.x + x, p.y + y])),
      { dmg: e.k === 'grimble' ? 3 : 2, k: e.k === 'grimble' ? 'purple_flame' : 'sparkle' },
    );
  // Mother Fluff: two dust bunnies; and a sneeze that covers three tiles wide and three deep towards the witch
  if (m === 'fluff') {
    const l = near().slice(0, 2);
    l.forEach(([x, y]) => {
      if (G.foes.length < 8) addFoe(G, 'dust_bunny', x, y, 3);
    });
    say(G, 'fluffsplit');
  }
  if (m === 'sneeze') {
    const dx = p.x - e.x,
      dy = p.y - e.y,
      [a, q] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy)],
      l = [];
    for (let i = 1; i <= 3; i++) for (let s = -1; s <= 1; s++) l.push([e.x + a * i + q * s, e.y + q * i + a * s]);
    e.act = 1;
    mark(G, e, l, { dmg: e.k === 'grimble' ? 3 : dmgOf(e), k: 'poison_cloud', say: 'sneeze' });
  }
  // Lady Earl Grey: hot tea in four straight lines, and two teacups to help
  if (m === 'pour') {
    const l = [];
    for (const [a, q] of DIRS)
      for (let i = 1; i <= 4 && !wall(G, e.x + a * i, e.y + q * i); i++) l.push([e.x + a * i, e.y + q * i]);
    e.act = 1;
    mark(G, e, l, { dmg: e.k === 'grimble' ? 3 : dmgOf(e), k: 'poison_cloud', say: 'pour' });
  }
  if (m === 'cups') {
    near()
      .slice(0, 2)
      .forEach(([x, y]) => addFoe(G, 'teacup', x, y, 2));
    say(G, 'cups');
  }
  // Lady Looking Glass: shards in an X round the witch (one step to the side gets her out)
  if (m === 'shatter') {
    e.act = 1;
    e.mv = 'shatter';
    mark(
      G,
      e,
      [
        [0, 0],
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ].map(([a, q]) => [p.x + a, p.y + q]),
      { dmg: dmgOf(e) + blue(G, e), k: 'sparkle', say: 'shatter' },
    );
  }
  // Baron Von Wardrobe: rolled socks along the four diagonals; a hanger along the line to the witch; his drawer shoots out in front of him;
  // a sock goblin or a sock serpent; and at the end the whole wardrobe at once, always leaving one tile next to the witch free
  if (m === 'barrage') {
    const l = [];
    for (const [a, q] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ])
      for (let i = 1; i <= 3 && !wall(G, e.x + a * i, e.y + q * i); i++) l.push([e.x + a * i, e.y + q * i]);
    e.act = 1;
    e.mv = 'socks';
    mark(G, e, l, { dmg: e.k === 'grimble' ? 3 : dmgOf(e), k: 'sparkle', say: 'barrage' });
  }
  if (m === 'hanger') {
    const a = Math.sign(p.x - e.x),
      q = Math.sign(p.y - e.y),
      l = [];
    for (let i = 1; i <= 9 && !wall(G, e.x + a * i, e.y + q * i); i++) l.push([e.x + a * i, e.y + q * i]);
    e.act = 1;
    e.mv = 'hanger';
    mark(G, e, l, { dmg: dmgOf(e) + 1, k: 'sparkle', say: 'hanger' });
  }
  if (m === 'drawer') {
    e.mv = 'drawer';
    mark(
      G,
      e,
      [-1, 0, 1].flatMap(s => [
        [e.x + s, e.y + 1],
        [e.x + s, e.y + 2],
      ]),
      { dmg: 1, web: 1, k: 'spider_web', say: 'drawer' },
    );
  }
  if (m === 'call') {
    const s = near()[0];
    if (s) {
      const k = (e.calls = (e.calls || 0) + 1) % 2 ? 'sock_goblin' : 'sock_serpent';
      addFoe(G, k, s[0], s[1]).tm = 1;
      e.mv = k === 'sock_goblin' ? 'goblins' : 'open';
      G.ev.push({ t: 'fx', k: k === 'sock_serpent' ? 'sock_serpent_pile' : 'sparkle', x: s[0], y: s[1] });
      say(G, k === 'sock_goblin' ? 'goblincall' : 'serpentcall');
    }
  }
  if (m === 'laundry') {
    const safe = pick(
        G,
        DIRS.map(([a, q]) => [p.x + a, p.y + q])
          .filter(([x, y]) => !solid(G, x, y) && !water(G, x, y))
          .concat([[-1, -1]]),
      ),
      l = [[p.x, p.y]],
      pool = [];
    for (let y = -2; y <= 2; y++)
      for (let x = -2; x <= 2; x++)
        if ((x || y) && !(p.x + x === safe[0] && p.y + y === safe[1])) pool.push([p.x + x, p.y + y]);
    for (let i = 0; i < 6 && pool.length; i++) l.push(pool.splice(ri(G, pool.length), 1)[0]);
    e.act = 1;
    e.mv = 'rage';
    mark(G, e, l, { dmg: dmgOf(e), k: 'sparkle', say: 'laundry' });
  }
  if (m === 'blink') {
    const l = [];
    for (let y = 1; y < 10; y++)
      for (let x = 1; x < 10; x++) if (open(G, x, y) && man({ x, y }, p) >= 2 && man({ x, y }, p) <= 4) l.push([x, y]);
    if (l.length) {
      G.ev.push({ t: 'puff', x: e.x, y: e.y });
      [e.x, e.y] = pick(G, l);
      e.jump = 1;
    }
  }
}

// One charm, one hex and one plain skill, if there are any left
function offer(G) {
  const n = 3 + G.pk('choice'),
    ok = k => b(G, k) < BOONS[k] && !b(G, RIVAL[k]),
    o = [];
  const plain = Object.keys(BOONS).filter(k => !RIVAL[k]);
  for (const l of [CHARMS, HEXES, plain]) {
    const a = l.filter(ok);
    if (a.length) o.push(pick(G, a));
  }
  const rest = Object.keys(BOONS).filter(k => ok(k) && !o.includes(k));
  while (o.length < n && rest.length) o.push(rest.splice(ri(G, rest.length), 1)[0]);
  return o;
}
const tally = (G, l) => l.reduce((n, k) => n + b(G, k), 0);
// Which ending the run leads to: balanced magic is wise; the whole Grimoire turns that into the family ending
function ending(G) {
  const c = tally(G, CHARMS),
    h = tally(G, HEXES);
  const e = c + h && Math.min(c, h) / (c + h) >= 0.3 ? 'wise' : h > c ? 'mighty' : 'little';
  return e === 'wise' && (G.meta.pages || 0) >= DIARY ? 'family' : e;
}
// Runs saved by older versions
function upgrade(G) {
  if (G.v < 3) {
    Object.assign(G, { passive: '', active: '', past: [], find: null });
    G.cd.item = 0;
    if (G.v !== 2) {
      const o = G.boons;
      Object.assign(G, { shield: 0, rage: 0, swings: 0, boons: {} });
      G.dmg += o.broom || 0;
      for (const k in o) if (BOONS[k] && k !== 'broom') G.boons[k] = Math.min(o[k], BOONS[k]);
      for (const [k, q] of [
        ['flame', 'hell'],
        ['nova', 'trade'],
        ['feast', 'feral'],
        ['sweep', 'clean'],
      ])
        if (o[k]) G.boons[q] = Math.min(2, o[k]);
    }
    G.v = 3;
    if (G.state === 'event') {
      G.met.pop();
      meet(G);
    }
  }
  // version 4: rooms. A run from before keeps its floor and gets rooms for the rest of the way.
  if (G.v === 3) {
    G.v = 4;
    G.rooms = planRooms(G);
    G.room = G.rooms[G.floor];
    G.boxes = G.boxes || [];
    for (const e of G.foes) {
      if (e.k === 'shadow_witch') e.k = 'grimble';
      if (!FOES[e.k]) e.k = 'mouse';
    }
    const bk = G.foes.find(e => FOES[e.k].boss),
      r = bk && Object.keys(ROOMS).find(k => ROOMS[k].boss === bk.k);
    if (r) {
      const i = G.rooms.indexOf(r);
      if (i > 0) [G.rooms[i], G.rooms[G.floor]] = [G.rooms[G.floor], G.rooms[i]];
      else G.rooms[G.floor] = r;
      G.room = r;
    }
  }
  // version 5: the Daily Cellar. Every run from before is an ordinary one.
  if (G.v === 4) {
    G.v = 5;
    G.daily = '';
  }
  // version 6: toy blocks, friends in rooms and the overdue book
  if (G.v === 5) {
    G.v = 6;
    G.toys = G.toys || [];
    G.npc = G.npc || null;
    G.book = 0;
  }
  // version 7: Daffy, his bone and his visits
  if (G.v === 6) {
    G.v = 7;
    G.bone = 0;
    G.visit = null;
  }
  // the Lost Socks Department became the Baron's boss room: an old route that still has it ahead as an ordinary floor gets another room
  if (G.v === 7) {
    G.v = 8;
    const spare = Object.keys(ROOMS).filter(k => ROOMS[k].t === 'x' && !G.rooms.includes(k));
    G.rooms.forEach((r, f) => {
      if (r === 'socks' && f > G.floor && ![3, 5, 7].includes(f)) G.rooms[f] = spare.shift() || 'pantry';
    });
  }
  // version 9: the fluffballs are dust bunnies like any other, and the giant rat has moved out
  if (G.v === 8) {
    G.v = 9;
    G.sheep = 0;
    G.past = [];
    const now = { fluffball: 'dust_bunny', fluffling: 'dust_puff' };
    for (const e of G.foes) if (!FOES[e.k]) e.k = now[e.k] || 'mouse';
  }
  return G;
}
function takeBoon(G, k) {
  G.boons[k] = b(G, k) + 1;
  if (k === 'heart') {
    G.max += 3;
    G.hp += 3;
  }
}
function dropBoon(G, k) {
  if (--G.boons[k] <= 0) delete G.boons[k];
  if (k === 'heart') {
    G.max -= 3;
    G.hp = Math.max(1, Math.min(G.hp, G.max));
  }
}

// Between floors: the wizard comes first, then three of the other eight strangers, each once per run
const STRANGERS = ['merchant', 'wizard', 'ghost', 'raven', 'knight', 'bard', 'fortune', 'smith', 'tortoise'];
function meet(G) {
  const k = G.met.length
      ? pick(
          G,
          STRANGERS.filter(q => !G.met.includes(q)),
        )
      : 'wizard',
    o = [];
  G.met.push(k);
  const sk = offer(G);
  if (k === 'merchant') o.push({ a: 'potion', c: 8 }, { a: 'fish', c: 5 }, { a: 'skill', c: 20, s: [pick(G, sk)] });
  if (k === 'wizard') {
    o.push({ a: 'trinket', t: newTrinket(G, WEAR) }, { a: 'trinket', t: newTrinket(G, Object.keys(USE)) });
    const give = pick(G, Object.keys(G.boons)),
      get = sk.find(q => q !== give);
    if (give && get) o.push({ a: 'trade', give, s: [get] });
  }
  if (k === 'ghost')
    o.push({ a: 'gift', s: [sk[0], sk.slice(1).find(q => q !== RIVAL[sk[0]])].filter(Boolean) }, { a: 'rest' });
  if (k === 'raven') o.push({ a: 'scout', c: 10 }, { a: 'feather' });
  if (k === 'knight') o.push({ a: 'helmet' }, G.passive === 'opener' ? { a: 'map' } : { a: 'trinket', t: 'opener' });
  if (k === 'bard') o.push({ a: 'song' }, { a: 'ballad' });
  if (k === 'fortune') o.push({ a: 'gamble', c: 6 }, { a: 'map' });
  if (k === 'smith') o.push({ a: 'sharpen', c: 12 }, { a: 'trinket', t: newTrinket(G, ['socks', 'cosy']), knit: 1 });
  if (k === 'tortoise') o.push({ a: 'study', s: [sk[0]] }, { a: 'nap' });
  G.event = { k, o };
  G.state = 'event';
}
const canTake = (G, o) =>
  !o.done &&
  !(o.c > G.meta.coins) &&
  !(o.a === 'feather' && !G.pot) &&
  !(o.a === 'gift' && G.max <= 4) &&
  !((o.a === 'rest' || o.a === 'song') && G.hp >= G.max) &&
  !(o.a === 'study' && !o.s[0]) &&
  !(o.a === 'trinket' && !o.t);
// Returns true when the encounter is over
function settle(G, i) {
  const o = G.event.o[i];
  if (!o || !canTake(G, o)) return false;
  if (o.c) G.meta.coins -= o.c;
  o.done = 1;
  if (o.a === 'potion') G.pot++;
  if (o.a === 'fish') G.snack = 1;
  if (o.a === 'trinket') wear(G, o.t);
  if (o.a === 'trade') dropBoon(G, o.give);
  if (o.a === 'gift') {
    G.max -= 3;
    G.hp = Math.min(G.hp, G.max);
  }
  if (o.a === 'rest') G.hp = G.max;
  if (o.a === 'nap') {
    G.max += 2;
    G.hp += 2;
    G.meta.bond = (G.meta.bond || 0) + 2;
  }
  if (o.a === 'scout') G.scout = 1;
  if (o.a === 'feather') {
    G.pot--;
    G.dmg++;
  }
  if (o.a === 'helmet') G.helm = 3;
  if (o.a === 'map') G.peek = 1;
  if (o.a === 'song') G.hp = Math.min(G.max, G.hp + 5);
  if (o.a === 'ballad') G.lull = 1;
  if (o.a === 'sharpen') G.dmg++;
  if (o.a === 'study') G.drowsy = 1;
  if (o.a === 'gamble') {
    const r = G.rnd();
    o.got = r < 0.3 ? 'potion' : r < 0.55 ? 'coins' : r < 0.8 ? 'fish' : 'skill';
    if (o.got === 'potion') G.pot++;
    if (o.got === 'coins') gain(G, 15);
    if (o.got === 'fish') G.snack = 1;
    if (o.got === 'skill') {
      const s = offer(G)[0];
      if (s) {
        takeBoon(G, s);
        o.s2 = s;
      } else {
        gain(G, 15);
        o.got = 'coins';
      }
    }
  }
  (o.s || []).forEach(k => takeBoon(G, k));
  // the merchant and a peek at the map leave the conversation open
  return G.event.k !== 'merchant' && o.a !== 'map' && o.a !== 'gamble';
}
const perkCost = (meta, k) => PERKS[k][meta.perks[k] || 0];
function buy(meta, k) {
  const c = perkCost(meta, k);
  if (c === undefined || meta.coins < c) return false;
  meta.coins -= c;
  meta.perks[k] = (meta.perks[k] || 0) + 1;
  return true;
}
if (typeof module !== 'undefined')
  module.exports = {
    seeded,
    dayHash,
    DAILY_HP,
    newMeta,
    newRun,
    act,
    offer,
    takeBoon,
    buy,
    perkCost,
    PERKS,
    BOONS,
    descend,
    canCast,
    field,
    foeAt,
    solid,
    water,
    FOES,
    meet,
    settle,
    canTake,
    pack,
    unpack,
    ROLES,
    BOND,
    bondLevel,
    ending,
    CHARMS,
    HEXES,
    upgrade,
    goOn,
    USE,
    WEAR,
    DIRS,
    man,
    cheb,
    ROOMS,
    planRooms,
    STRANGERS,
    boxAt,
    DIARY,
    LAST,
    toyAt,
    beltAt,
    soap,
    chute,
    linked,
    reach,
    talk,
    dogTurn,
    flyTo,
    locked,
    union,
    hit,
    PAPER,
    WISPS,
    upgradeRun: upgrade,
  };

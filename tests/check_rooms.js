// Rules of an expedition, checked over many seeds. No browser needed.
//   node tests/check_rooms.js
const E = require('../src/engine.js');
let fails = 0;
const ok = (c, msg) => {
  if (!c) {
    fails++;
    if (fails < 20) console.log('FAIL', msg);
  }
};
const seeded = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const X = Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t === 'x'),
  B = Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t === 'b');
ok(Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t !== 'home').length === 22, '22 room themes');
ok(X.length === 14 && B.length === 7, '14 explore rooms and 7 boss rooms');
const seenRooms = new Set();
for (let seed = 1; seed <= 400; seed++) {
  const rnd = seeded(seed),
    m = E.newMeta(),
    G = E.newRun(m, rnd);
  ok(G.rooms.length === 10 && G.rooms[0] === 'kitchen', 'kitchen is floor 0, nine floors after it');
  ok(G.floor === 1, 'an expedition starts on floor 1, not in the kitchen');
  ok(new Set(G.rooms).size === 10, `no room twice (seed ${seed})`);
  for (const f of [3, 5, 7]) ok(E.ROOMS[G.rooms[f]].t === 'b', `boss room on floor ${f}`);
  ok(G.rooms[9] === 'heart', 'Grimble on floor 9');
  for (const f of [1, 2, 4, 6, 8]) ok(E.ROOMS[G.rooms[f]].t === 'x', `explore room on floor ${f}`);
  G.rooms.forEach(r => seenRooms.add(r));
  // the same seed gives the same expedition
  const H = E.newRun(E.newMeta(), seeded(seed));
  ok(JSON.stringify(H.rooms) === JSON.stringify(G.rooms), 'seeded runs repeat');
  // walk through all nine floors: every one must have a reachable exit, and bosses where they belong
  for (let f = 1; f <= 9; f++) {
    if (f > 1) E.descend(G);
    ok(G.floor === f, 'floor count');
    const d = E.reach(G); // on foot, counting soap slides and laundry chutes
    ok(d[G.stairs.y][G.stairs.x] < 99, `stairs reachable on floor ${f} (seed ${seed}, ${G.room})`);
    for (const o of G.boxes)
      ok(
        E.DIRS.some(([a, c]) => d[o.y + c][o.x + a] < 99),
        'every jar can be reached',
      );
    for (const e of G.foes) ok(d[e.y][e.x] < 99 || E.FOES[e.k].boss, 'monsters stand where they can be reached');
    const boss = G.foes.find(e => E.FOES[e.k].boss);
    ok(!!boss === [3, 5, 7, 9].includes(f), `boss only on 3, 5, 7 and 9 (floor ${f})`);
    if (f === 9) ok(boss && boss.k === 'grimble', 'the last boss is Grimble');
  }
}
ok(seenRooms.size === 23, `all rooms come up across seeds (${seenRooms.size})`);
// bosses grow with depth
{
  const m = E.newMeta(),
    hp = {};
  for (let seed = 1; seed < 300; seed++) {
    const G = E.newRun(m, seeded(seed));
    for (let f = 2; f <= 7; f++) {
      E.descend(G);
      const b = G.foes.find(e => E.FOES[e.k].boss);
      if (b) (hp[b.k] = hp[b.k] || {})[f] = b.max;
    }
  }
  for (const k in hp)
    if (hp[k][3] && hp[k][7])
      ok(hp[k][7] > hp[k][5] && hp[k][5] > hp[k][3], `${k} is tougher deeper: ${JSON.stringify(hp[k])}`);
  console.log('boss health by floor:', JSON.stringify(hp));
}
// an old save (version 3, before rooms) still loads
{
  const G = E.newRun(E.newMeta(), seeded(3));
  const old = E.pack(G);
  old.v = 3;
  delete old.rooms;
  delete old.room;
  old.foes = [{ id: 9, k: 'shadow_witch', x: 5, y: 4, hp: 50, max: 120, tm: 0 }];
  old.floor = 9;
  const U = E.upgrade(E.unpack(G.meta, JSON.parse(JSON.stringify(old)), seeded(4)));
  ok(
    U.v === 9 &&
      U.bone === 0 &&
      U.visit === null &&
      U.daily === '' &&
      Array.isArray(U.toys) &&
      U.rooms.length === 10 &&
      U.foes[0].k === 'grimble' &&
      U.room === 'heart',
    'old save upgraded to rooms',
  );
}
// the Daily Cellar: the same for everybody on one day, whatever they did before and whatever they own
{
  const lay = G =>
    JSON.stringify([
      G.room,
      G.block,
      G.haz,
      G.items.map(o => [o.k, o.x, o.y]),
      G.foes.map(e => [e.k, e.x, e.y]),
      G.stairs,
    ]);
  const rich = E.newMeta();
  Object.assign(rich, { perks: { hat: 5, broom: 2, flask: 2, claws: 2 }, deaths: 9, bond: 200, cat: 'hunter' });
  const A = E.newRun(E.newMeta(), seeded(11), '2026-12-16'),
    B = E.newRun(rich, seeded(99), '2026-12-16');
  ok(JSON.stringify(A.rooms) === JSON.stringify(B.rooms), 'daily: same route for everybody');
  ok(lay(A) === lay(B), 'daily: same first floor for everybody');
  ok(
    A.max === E.DAILY_HP && B.max === E.DAILY_HP && B.dmg === 2 && B.pot === 1 && B.catDmg === 1,
    'daily: upgrades are left at home',
  );
  for (let i = 0; i < 25; i++) E.act(B, 'wait'); // B plays differently before going down
  A.state = B.state = 'play';
  E.descend(A);
  E.descend(B);
  ok(lay(A) === lay(B), 'daily: the next floor is the same however you played');
  const C = E.newRun(E.newMeta(), seeded(11), '2026-12-17');
  ok(JSON.stringify(C.rooms) !== JSON.stringify(A.rooms) || lay(C) !== lay(A), 'daily: another day, another cellar');
  const m = E.newMeta(),
    D = E.newRun(m, seeded(1), '2026-12-16');
  D.hp = 1;
  D.foes = [{ id: 50, k: 'skeleton', x: D.p.x + 1, y: D.p.y, hp: 9, max: 9, tm: 0 }];
  for (let i = 0; i < 20 && D.state === 'play'; i++) E.act(D, 'wait');
  ok(D.state === 'dead' && m.deaths === 0 && m.lives === 9, 'daily: a defeat costs Whiskers no life');
  const P = E.upgrade(E.unpack(m, JSON.parse(JSON.stringify(E.pack(D)))));
  ok(P.daily === '2026-12-16' && P.pk('hat') === 0, 'daily: a saved daily stays a daily');
}
// the endings: charms, hexes, balance, and balance with the whole Grimoire
{
  const G = E.newRun(E.newMeta(), seeded(5));
  const end = (boons, pages) => {
    G.boons = boons;
    G.meta.pages = pages;
    return E.ending(G);
  };
  ok(end({ hearth: 2, safe: 1 }, 0) === 'little', 'charms: The Kind Witch');
  ok(end({ hell: 2, trade: 2 }, 0) === 'mighty', 'hexes: The Mighty Witch');
  ok(end({ hearth: 2, hell: 1 }, 3) === 'wise', 'both: The Wise Witch');
  ok(end({ hearth: 2, hell: 1 }, 9) === 'family', 'both and all pages: A Life to Give');
  ok(end({}, 9) === 'little', 'no magic at all counts as gentle');
}
// the room mechanics: soap, chutes, belts, toy blocks, the hedgehog and the friends who live in rooms
{
  const room = (k, seed) => {
    const G = E.newRun(E.newMeta(), seeded(seed));
    G.rooms[2] = k;
    G.state = 'play';
    E.descend(G);
    return G;
  };
  const clear = G => {
    G.foes = [];
    G.items = [];
    G.toys = [];
    G.npc = null;
    G.boxes = [];
    G.bombs = [];
    G.block = G.block.map(r => r.map(() => 0));
    G.haz = G.haz.map(r => r.map(() => 0));
    G.cat.away = 1;
    G.marks = [];
  };
  for (let seed = 1; seed <= 150; seed++) {
    const S = room('socks', seed);
    ok(S.haz.flat().filter(z => z === 'chute').length === 2, `two laundry chutes (seed ${seed})`);
    const Li = room('library', seed);
    ok(
      Li.npc && Li.npc.k === 'owl' && Li.items.some(o => o.k === 'late_book') && E.linked(Li),
      `the owl and her book, out of the way (seed ${seed})`,
    );
    const C = room('candles', seed);
    ok(
      C.npc && C.npc.k === 'agatha' && C.npc.need <= C.boxes.length && E.linked(C),
      `Great-Grandma Agatha, out of the way (seed ${seed})`,
    );
    const P = room('playroom', seed);
    ok(E.linked(P), `toy blocks leave the floor in one piece (seed ${seed})`);
    const B = room('bakery', seed);
    ok(
      B.haz.flat().some(z => typeof z === 'string' && z.startsWith('belt')),
      `the bakery has belts (seed ${seed})`,
    );
  }
  // soap: the witch slides to the far side
  let G = room('bath', 2);
  clear(G);
  G.p.x = 2;
  G.p.y = 5;
  G.haz[5][3] = G.haz[5][4] = G.haz[5][5] = 'soap';
  E.act(G, [1, 0]);
  ok(G.p.x === 6 && G.p.y === 5, `soap carries you across (${G.p.x},${G.p.y})`);
  // chutes: in one, out of the other
  G = room('socks', 2);
  clear(G);
  G.p.x = 2;
  G.p.y = 8;
  G.haz[8][3] = 'chute';
  G.haz[2][7] = 'chute';
  E.act(G, [1, 0]);
  ok(G.p.x === 7 && G.p.y === 2, 'a chute drops you out of the other one');
  // toy blocks: pushed into lava they fill it, into a monster they bonk it
  G = room('playroom', 2);
  clear(G);
  G.p.x = 2;
  G.p.y = 5;
  G.toys = [{ id: 90, x: 3, y: 5 }];
  G.haz[5][4] = 'lava';
  E.act(G, [1, 0]);
  ok(!G.toys.length && G.haz[5][4] === 0, 'a toy block pushed into lava makes a floor');
  G.toys = [{ id: 91, x: 3, y: 5 }];
  E.act(G, [1, 0]);
  ok(G.toys.length === 1 && G.toys[0].x === 4, 'a toy block slides one tile');
  G.foes = [{ id: 92, k: 'skeleton', x: 5, y: 5, hp: 9, max: 9, tm: 0, stun: 5 }];
  E.act(G, [1, 0]);
  E.act(G, [1, 0]);
  ok(!G.toys.length && G.foes[0].hp === 6, 'a toy block bonks a monster for 3');
  // the hedgehog: nothing hurts it while it is curled up
  G = room('garden', 2);
  clear(G);
  G.p.x = 2;
  G.p.y = 5;
  G.foes = [{ id: 93, k: 'hedgehog', x: 3, y: 5, hp: 4, max: 4, tm: 0, curl: true }];
  G.foes[0].stun = 1;
  E.act(G, [1, 0]);
  ok(G.foes[0].hp === 4, 'a curled hedgehog takes no damage');
  // belts: a monster rides into the hot tray
  G = room('bakery', 2);
  clear(G);
  G.p.x = 2;
  G.p.y = 8;
  G.haz[4][4] = 'belt1';
  G.haz[4][5] = 'lava';
  G.foes = [{ id: 94, k: 'mouse', x: 4, y: 4, hp: 1, max: 1, tm: 0, stun: 3 }];
  E.act(G, 'wait');
  ok(!G.foes.length, 'a belt carries a monster into a hot tray');
  // the owl: bring her book and she gives you a page
  G = room('library', 3);
  const owl = G.npc;
  G.book = 1;
  G.p.x = owl.x - 1;
  G.p.y = owl.y;
  G.foes = [];
  const before = Object.keys(G.boons).length + G.meta.coins;
  E.talk(G);
  ok(owl.done && !G.book && Object.keys(G.boons).length + G.meta.coins > before, 'the owl rewards her overdue book');
}
// Daffy: lost on an ordinary floor, with his bone somewhere on it. Bring it back and he lives in the kitchen from then on.
{
  let seen = 0,
    found = null;
  for (let seed = 1; seed <= 150; seed++) {
    const G = E.newRun(E.newMeta(), seeded(seed));
    while (G.floor < 8) {
      E.descend(G);
      if (G.npc && G.npc.k === 'dog') {
        seen++;
        ok(
          !G.boss && G.floor > 1 && G.items.some(o => o.k === 'bone') && E.linked(G),
          `Daffy and his bone, out of the way (seed ${seed})`,
        );
        found = found || G;
        break;
      }
    }
  }
  ok(seen > 40, `Daffy turns up in many runs (${seen} of 150)`);
  const G = found,
    dog = G.npc;
  G.foes = [];
  G.log = [];
  E.talk(G);
  ok(G.npc === dog && G.log.some(([k]) => k === 'dogask') && !G.meta.dog, 'without his bone Daffy only sighs');
  const x = G.p.x + 1,
    y = G.p.y;
  G.block[y][x] = 0;
  G.haz[y][x] = 0;
  G.bombs = [];
  G.boxes = [];
  G.toys = [];
  G.cat.away = 1;
  if (dog.x === x && dog.y === y) dog.x = 9 - dog.x + 1;
  G.items = [{ k: 'bone', x, y }];
  E.act(G, [1, 0]);
  ok(G.bone === 1, 'the witch picks up the bone');
  E.talk(G);
  ok(G.meta.dog === 1 && G.npc === null && !G.bone, 'Daffy takes his bone and runs home');
  for (let i = 0; i < 20; i++) {
    E.descend(G);
    ok(!(G.npc && G.npc.k === 'dog'), 'once home, Daffy is never lost again');
    if (G.floor >= 8) break;
  }
  // the Daily Cellar has no Daffy, lost or visiting
  const m = E.newMeta();
  m.dog = 1;
  const D = E.newRun(m, seeded(5), '2026-12-16');
  while (D.floor < 8) {
    E.descend(D);
    ok(!(D.npc && D.npc.k === 'dog') && !D.visit, 'no Daffy in the Daily Cellar');
  }
  // his visits: roughly one ordinary floor in four, never a boss floor
  let visits = 0,
    floors = 0;
  for (let seed = 1; seed <= 100; seed++) {
    const m2 = E.newMeta();
    m2.dog = 1;
    const V = E.newRun(m2, seeded(seed));
    while (V.floor < 8) {
      E.descend(V);
      if (!V.boss) floors++;
      if (V.visit) {
        visits++;
        ok(!V.boss, 'Daffy keeps away from bosses');
      }
    }
  }
  ok(
    visits > floors * 0.15 && visits < floors * 0.35,
    `Daffy visits about one ordinary floor in four (${visits} of ${floors})`,
  );
  // each kind of help does what it says, and he goes home three turns later
  const kinds = {};
  for (let seed = 1; seed <= 60; seed++) {
    const m3 = E.newMeta();
    m3.dog = 1;
    const H = E.newRun(m3, seeded(seed));
    E.descend(H);
    H.foes = seed % 2 ? [] : [{ id: 95, k: 'skeleton', x: H.p.x, y: H.p.y - 3, hp: 9, max: 9, tm: 0 }];
    H.items = [];
    H.cat.away = 1;
    H.shield = 0;
    H.visit = { at: H.turn };
    const pot = H.pot;
    E.act(H, 'wait');
    const v = H.visit;
    if (!v || !v.k) {
      ok(false, `Daffy arrives (seed ${seed})`);
      continue;
    }
    kinds[v.k] = 1;
    ok(E.man(v, H.p) === 1, `Daffy turns up right next to the witch (seed ${seed})`);
    if (v.k === 'dig')
      ok(
        H.items.some(o => o.k === 'wooden_chest' && o.x === v.x && o.y === v.y),
        'Daffy digs up a chest',
      );
    if (v.k === 'potion') ok(H.pot === pot + 1, 'Daffy brings a potion');
    if (v.k === 'shield') ok(H.shield === 1, 'Daffy shields the witch from the next hit');
    if (v.k === 'bark') ok(H.foes[0] && H.foes[0].stun >= 2, 'Daffy barks a monster still');
    for (let i = 0; i < 3; i++) E.act(H, 'wait');
    ok(H.visit === null, `Daffy runs home after three turns (seed ${seed})`);
  }
  ok(Object.keys(kinds).length === 4, `all four kinds of help happen (${Object.keys(kinds)})`);
}
// Mother Fluff and Lady Earl Grey, Sir Kettle, and the monsters that fly
{
  const to = (room, f, seed) => {
    const G = E.newRun(E.newMeta(), seeded(seed));
    G.rooms[f] = room;
    while (G.floor < f) E.descend(G);
    G.hp = G.max = 99;
    return G;
  };
  for (const f of [3, 5, 7]) {
    const L = to('teaparty', f, f),
      b = L.foes.find(e => e.k === 'lady_grey'),
      k = L.foes.find(e => e.k === 'sir_kettle');
    ok(b && k && E.cheb(k, b) <= 1, `Sir Kettle stands next to Lady Earl Grey (floor ${f})`);
    const M = to('underbed', f, f);
    ok(
      M.foes.some(e => e.k === 'mother_fluff') && !M.foes.some(e => e.k === 'sir_kettle'),
      `Mother Fluff comes alone (floor ${f})`,
    );
  }
  // Mother Fluff splits off two dust bunnies at two thirds of her health and two more at one third, and gets smaller
  {
    const G = to('underbed', 3, 7),
      b = G.foes.find(e => e.k === 'mother_fluff');
    G.cat.away = 9;
    const count = () => G.foes.filter(e => e.k === 'dust_bunny').length;
    b.hp = Math.floor(b.max * 0.6);
    for (let i = 0; i < 2 && !count(); i++) E.act(G, 'wait');
    ok(count() === 2 && b.ph === 2, `two dust bunnies at two thirds (${count()})`);
    b.hp = Math.floor(b.max * 0.3);
    G.foes = G.foes.filter(e => e.k === 'mother_fluff');
    for (let i = 0; i < 2 && !count(); i++) E.act(G, 'wait');
    ok(count() === 2 && b.ph === 3, `two more at one third (${count()})`);
  }
  // Sir Kettle's pot-lid shield takes 2 off a hit; once he is out of breath every hit does 2 more
  {
    const G = to('teaparty', 3, 3),
      k = G.foes.find(e => e.k === 'sir_kettle');
    G.foes = [k];
    G.cat.away = 9;
    const spot = E.DIRS.map(([a, c]) => [k.x + a, k.y + c]).find(([x, y]) => !E.solid(G, x, y) && !E.water(G, x, y));
    G.p.x = spot[0];
    G.p.y = spot[1];
    const dir = [k.x - G.p.x, k.y - G.p.y];
    let hp = k.hp;
    k.tm = 0;
    E.act(G, dir);
    const full = hp - k.hp;
    ok(full >= 1 && G.log.some(([q, o]) => q === 'hit' && o.armour >= 1), `the shield blocks part of a hit (${full})`);
    hp = k.hp;
    k.tired = 2;
    E.act(G, dir);
    ok(hp - k.hp >= full + 2, `a tired knight takes 2 more (${hp - k.hp} vs ${full})`);
    k.hp = 1;
    k.tired = 2;
    E.act(G, dir);
    ok(!G.foes.includes(k), 'Sir Kettle can be knocked out');
  }
  // fliers: Catnip knocks a flying book over lava and it keeps flying; Trick swap never puts the witch on lava under it
  {
    const G = to('library', 2, 11);
    G.foes = [];
    G.items = [];
    G.bombs = [];
    G.boxes = [];
    G.toys = [];
    G.npc = null;
    for (let y = 0; y < 11; y++)
      for (let x = 0; x < 11; x++) {
        G.haz[y][x] = '';
        G.block[y][x] = 0;
      }
    // a corridor: Whiskers can only land between the witch and the book, so he knocks it to the right, onto the lava
    const y = 5;
    G.p.x = 1;
    G.p.y = y;
    G.cat.x = 1;
    G.cat.y = y + 1;
    G.cat.away = 0;
    G.cat.nap = 0;
    G.haz[y][5] = G.haz[y][6] = 'lava';
    for (let x = 2; x <= 4; x++) G.block[y - 1][x] = G.block[y + 1][x] = 1;
    G.foes = [{ id: 90, k: 'flying_book', x: 3, y, hp: 20, max: 20, tm: 0 }];
    G.cd.nip = 0;
    if (E.canCast(G, 'nip')) {
      E.act(G, 'nip');
      const f = G.foes.find(e => e.k === 'flying_book');
      ok(f && f.hp < f.max && !G.log.some(([q]) => q === 'melt'), 'a flying book knocked over lava keeps flying');
    } else ok(false, 'Catnip is ready for the flier check');
    ok(E.FOES.flying_book.fly && E.FOES.storm_cloud.fly, 'the book and the cloud fly');
  }
}
// Lady Looking Glass (a miniboss in the Hall of Silly Reflections), Baron Von Wardrobe and the sock serpent
{
  const to = (room, f, seed) => {
    const G = E.newRun(E.newMeta(), seeded(seed));
    G.rooms[f] = room;
    while (G.floor < f) E.descend(G);
    G.hp = G.max = 99;
    return G;
  };
  const ks = G =>
    G.foes
      .map(e => e.k)
      .sort()
      .join(',');
  for (let seed = 1; seed <= 40; seed++) {
    const f = [2, 4, 6, 8][seed % 4],
      G = to('mirrors', f, seed);
    ok(
      ks(G) === 'heal_wisp,looking_glass,mirror_witch,will_o_wisp' && !G.boss && E.linked(G),
      `Lady Looking Glass waits with a wisp, a heal-o'-wisp and a reflection (floor ${f}, seed ${seed}: ${ks(G)})`,
    );
    const B = to('socks', [3, 5, 7][seed % 3], seed);
    ok(
      B.boss && B.foes.length === 1 && B.foes[0].k === 'baron' && B.haz.flat().filter(z => z === 'chute').length === 2,
      `the Baron in the Lost Socks Department, with both chutes (seed ${seed})`,
    );
  }
  {
    const G = to('mirrors', 1, 2);
    ok(!G.foes.some(e => e.k === 'looking_glass'), 'no Lady Looking Glass on floor 1');
  }
  // the stairs stay shut while she lives; when she falls her wisps fly off, the stairs open and her mirror goes to the kitchen
  {
    const G = to('mirrors', 2, 5),
      L = G.foes.find(e => e.k === 'looking_glass');
    G.cat.away = 9;
    G.foes = [L];
    G.p.x = G.stairs.x;
    G.p.y = G.stairs.y + 1;
    G.marks = [];
    if (E.solid(G, G.p.x, G.p.y)) G.block[G.p.y][G.p.x] = 0;
    G.log = [];
    E.act(G, [0, -1]);
    ok(
      E.locked(G) && G.state === 'play' && G.log.some(([k]) => k === 'minilocked'),
      'the stairs are locked while Lady Looking Glass lives',
    );
    // the mirror shield halves a spell; the broom hits her in full
    let hp = L.hp;
    G.log = [];
    L.x = G.p.x;
    L.y = G.p.y + 2;
    E.act(G, 'fire');
    const fire = G.log.find(([k, o]) => k === 'hit' && o.k === 'looking_glass');
    ok(
      fire && fire[1].armour >= 1 && L.shield,
      `her mirror shield turns part of a spell away (${fire && JSON.stringify(fire[1])})`,
    );
    G.foes.push(
      { id: 900, k: 'will_o_wisp', x: 1, y: 9, hp: 3, max: 3, tm: 0 },
      { id: 901, k: 'heal_wisp', x: 9, y: 9, hp: 3, max: 3, tm: 0 },
    );
    L.hp = 1;
    L.stun = 0;
    hp = L.hp;
    G.log = [];
    const d = E.DIRS.find(([a, c]) => !E.solid(G, L.x - a, L.y - c) && !E.water(G, L.x - a, L.y - c));
    G.p.x = L.x - d[0];
    G.p.y = L.y - d[1];
    E.act(G, d);
    ok(
      !G.foes.length && !E.locked(G) && G.meta.trophies.looking_glass && G.state === 'play',
      `when she falls, her wisps go and the stairs open (${ks(G)})`,
    );
  }
  // the heal-o'-wisp mends her by 3; a will-o'-wisp makes her hit 1 harder
  {
    const G = to('mirrors', 4, 3),
      L = G.foes.find(e => e.k === 'looking_glass'),
      h = G.foes.find(e => e.k === 'heal_wisp');
    G.cat.away = 9;
    G.foes = [L, h];
    h.x = L.x + (E.solid(G, L.x + 1, L.y) ? -1 : 1);
    h.y = L.y;
    L.hp = L.max - 5;
    L.stun = 9;
    h.tm = 2;
    G.p.x = 1;
    G.p.y = 9;
    E.act(G, 'wait');
    ok(L.hp === L.max - 2, `the heal-o'-wisp mends her by 3 (${L.max - L.hp} missing)`);
  }
  // the sock serpent bites from two tiles away along a straight line, and a hard hit ties it in a knot
  {
    const G = to('bath', 2, 4);
    G.foes = [];
    G.cat.away = 9;
    G.marks = [];
    for (let y = 1; y < 10; y++)
      for (let x = 1; x < 10; x++) {
        G.haz[y][x] = 0;
        G.block[y][x] = 0;
      }
    G.boxes = [];
    G.toys = [];
    G.bombs = [];
    G.npc = null;
    G.p.x = 5;
    G.p.y = 7;
    const s = { id: 902, k: 'sock_serpent', x: 5, y: 5, hp: 4, max: 4, tm: 0 };
    G.foes = [s];
    let hp = G.hp;
    E.act(G, 'wait');
    ok(G.hp < hp && s.y === 5, `the sock serpent bites from two tiles away (${hp - G.hp})`);
    s.x = 5;
    s.y = 6;
    s.hp = 9;
    s.max = 9;
    G.dmg = 3;
    G.log = [];
    E.act(G, [0, -1]);
    ok(s.knot === 1 || G.log.some(([k]) => k === 'knot'), 'a hit of 3 ties the sock serpent in a knot');
  }
  // the Baron never has more than 3 helpers
  {
    const G = to('socks', 5, 6),
      b = G.foes[0];
    G.cat.away = 9;
    b.hp = Math.floor(b.max * 0.5);
    G.p.x = 1;
    G.p.y = 9;
    for (let i = 0; i < 40 && G.state === 'play'; i++) {
      G.hp = 99;
      E.act(G, 'wait');
    }
    const n = G.foes.filter(e => e.k === 'sock_goblin' || e.k === 'sock_serpent').length;
    ok(n >= 1 && n <= 3 && b.ph === 2, `the Baron calls helpers, never more than 3 (${n}, phase ${b.ph})`);
  }
  // an old save that still had the Lost Socks Department ahead as an ordinary floor gets another room there
  {
    const G = E.newRun(E.newMeta(), seeded(9));
    const f = [2, 4, 6, 8].find(x => x > G.floor);
    G.rooms[f] = 'socks';
    const old = JSON.parse(JSON.stringify(E.pack(G)));
    old.v = 7;
    const U = E.upgrade(E.unpack(G.meta, old, seeded(4)));
    ok(
      U.v === 9 && U.rooms[f] !== 'socks' && E.ROOMS[U.rooms[f]].t === 'x' && new Set(U.rooms).size === 10,
      `an old route gets another room instead of the socks (${U.rooms[f]})`,
    );
  }
}
// each monster's own job, what beats it, and the newer things
{
  const arena = (foes, o = {}) => {
    const G = E.newRun(E.newMeta(), seeded(5));
    Object.assign(G, {
      room: 'kitchen',
      marks: [],
      items: [],
      bombs: [],
      boxes: [],
      toys: [],
      npc: null,
      visit: null,
      boss: false,
      hp: 30,
      max: 30,
      immune: 0,
      stairs: { x: 9, y: 9 },
      cd: { fire: 0, swap: 0, nip: 0, item: 0 },
    });
    G.block = G.block.map(l => l.map(() => 0));
    G.haz = G.haz.map(l => l.map(() => 0));
    Object.assign(G.p, { x: 5, y: 5 });
    Object.assign(G.cat, { x: 1, y: 9, away: 99, nap: 0, fed: 0 });
    G.foes = foes.map(([k, x, y, q], i) => ({ id: 50 + i, k, x, y, hp: 20, max: 20, tm: 0, ...q }));
    return Object.assign(G, o);
  };
  const said = (G, k) => G.log.some(([q]) => q === k),
    turn = (G, a) => {
      G.log = [];
      return E.act(G, a);
    };
  // every monster lives somewhere, and nothing is left of the three that moved out
  const home = new Set(Object.values(E.ROOMS).flatMap(r => r.foes || []));
  ok(
    [...home].every(k => E.FOES[k]),
    'every monster in a room exists',
  );
  ok(
    !E.FOES.giant_rat && !E.FOES.fluffball && !E.FOES.fluffling,
    'the giant rat, the fluffball and the fluffling have moved out',
  );
  const burn = (k, q) => {
      const G = arena([[k, 5, 3, { stun: 9, ...q }]]);
      turn(G, 'fire');
      return 20 - G.foes[0].hp;
    },
    base = burn('mouse');
  ok(burn('flying_book') === base + 1 && burn('mimic_book') === base + 1, 'paper burns better');
  ok(burn('will_o_wisp') === base - 1 && burn('heal_wisp') === base - 1, 'fire hardly bothers a wisp');
  {
    const G = arena([['armored_spider', 5, 4, { stun: 9 }]]);
    turn(G, [0, -1]);
    ok(G.foes[0].hp === 19 && !G.foes[0].bare, 'the sweater softens a broom hit');
    turn(G, 'fire');
    ok(G.foes[0].bare && said(G, 'sweater'), 'Flame burns the sweater');
    const h = G.foes[0].hp;
    turn(G, [0, -1]);
    ok(h - G.foes[0].hp === 2, 'then the broom hits in full');
  }
  {
    const G = arena([['pot_crab', 5, 4, { stun: 9, pot: 2 }]], { passive: 'opener' });
    turn(G, [0, -1]);
    ok(G.foes[0].hp === 18 && !G.foes[0].pot, 'the tin opener takes the pot off');
  }
  {
    const G = arena([
      ['mouse', 5, 4, { stun: 9 }],
      ['cupcake', 5, 3, { stun: 0 }],
    ]);
    turn(G, [0, -1]);
    ok(G.foes[0].hp === 19, 'the union protects a neighbour');
    G.foes[0].stun = 9;
    G.foes[1].stun = 5;
    turn(G, [0, -1]);
    ok(G.foes[0].hp === 17, 'a stunned cupcake protects nobody');
  }
  {
    const G = arena([
      ['alarm_clock', 1, 1],
      ['mouse', 9, 1],
      ['mimic_book', 9, 5, { asleep: true }],
    ]);
    let n = 0;
    for (; n < 9 && !said(G, 'ring'); n++) turn(G, 'wait');
    ok(n === 5, `an alarm clock rings on the fifth turn (${n})`);
    ok(G.foes[1].hurry && !G.foes[2].asleep, 'then everybody is up and in a hurry');
  }
  {
    const G = arena([
      ['alarm_clock', 5, 4, { ring: 1 }],
      ['mouse', 9, 1],
    ]);
    turn(G, [0, -1]);
    ok(said(G, 'snooze') && !said(G, 'ring'), 'a hit is the snooze button');
  }
  {
    const G = arena([['sheep', 5, 4]]);
    let n = 0;
    for (; n < 12 && !said(G, 'nod'); n++) turn(G, 'wait');
    ok(n < 12 && G.hp === 30, `three jumps and you nod off, unhurt (${n})`);
  }
  {
    const G = arena(
      [
        ['sheep', 5, 4, { hp: 1 }],
        ['mouse', 9, 1],
      ],
      { sheep: 2 },
    );
    turn(G, [0, -1]);
    ok(G.sheep === 0 && said(G, 'awake'), 'defeating a sheep starts the count again');
  }
  {
    const G = arena([['flying_book', 5, 4]]);
    turn(G, 'wait');
    ok(G.hp < 30, 'a flying book bites');
    turn(G, 'wait');
    const b = G.foes[0],
      far = Math.abs(b.x - 5) + Math.abs(b.y - 5),
      h = G.hp;
    turn(G, 'wait');
    ok(far > 1 && G.hp === h, 'and then keeps away');
  }
  {
    const G = arena(
      [
        ['dust_bunny', 5, 4],
        ['mouse', 4, 5],
        ['mouse', 9, 1],
      ],
      { active: 'duster' },
    );
    ok(E.canCast(G, 'item'), 'the duster has work');
    turn(G, 'item');
    ok(
      !G.foes.some(e => /^dust/.test(e.k)) && G.foes.length === 2 && G.foes[0].x < 4,
      'the duster removes dust and sweeps the rest away',
    );
  }
  {
    const hurt = q => {
      const G = arena([], q);
      G.marks = [{ x: 5, y: 5, dmg: 3, who: 'will_o_wisp', g: 'a' }];
      turn(G, 'wait');
      return 30 - G.hp;
    };
    ok(hurt({}) - hurt({ passive: 'mitts' }) === 1, 'oven mitts take 1 off red tiles');
  }
  {
    const G = arena(
      [
        ['mimic_book', 9, 1],
        ['flying_book', 9, 3],
        ['mouse', 9, 9],
      ],
      { book: 1, npc: { k: 'owl', x: 5, y: 4 } },
    );
    turn(G, [0, -1]);
    ok(G.foes[0].asleep && G.foes[1].stun && !G.foes[2].stun, 'Mrs. Hoot hushes the books');
  }
  {
    const G = arena([['armored_spider', 9, 1]], {
      npc: { k: 'agatha', x: 5, y: 4 },
      boxes: [1, 2, 3, 4, 5].map(i => ({ x: i, y: 1, lit: 1 })),
    });
    turn(G, [0, -1]);
    ok(G.foes[0].ally > 0, 'the spiders are friends of Great-Grandma Agatha');
  }
  {
    const G = arena([]),
      old = JSON.parse(JSON.stringify(E.pack(G)));
    old.v = 8;
    old.foes = ['fluffball', 'fluffling', 'giant_rat'].map((k, i) => ({
      id: 60 + i,
      k,
      x: 2 + i,
      y: 2,
      hp: 2,
      max: 3,
      tm: 0,
    }));
    const U = E.upgrade(E.unpack(G.meta, old, seeded(4)));
    ok(
      U.v === 9 && U.foes.map(e => e.k).join() === 'dust_bunny,dust_puff,mouse',
      'old saves keep their monsters under the new names',
    );
  }
}
console.log(fails ? `${fails} checks failed` : 'all room checks passed');
process.exit(fails ? 1 : 0);

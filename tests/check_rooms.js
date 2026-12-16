// Rules of an expedition, checked over many seeds. No browser needed.
//   node tests/check_rooms.js
const E = require('../src/engine.js');
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; if (fails < 20) console.log('FAIL', msg); } };
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const X = Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t === 'x'), B = Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t === 'b');
ok(Object.keys(E.ROOMS).filter(k => E.ROOMS[k].t !== 'home').length === 20, '20 room themes');
ok(X.length === 15 && B.length === 4, '15 explore rooms and 4 boss rooms');
const seenRooms = new Set();
for (let seed = 1; seed <= 400; seed++) {
  const rnd = seeded(seed), m = E.newMeta(), G = E.newRun(m, rnd);
  ok(G.rooms.length === 10 && G.rooms[0] === 'kitchen', 'kitchen is floor 0, nine floors after it');
  ok(G.floor === 1, 'an expedition starts on floor 1, not in the kitchen');
  ok(new Set(G.rooms).size === 10, `no room twice (seed ${seed})`);
  for (const f of [3, 5, 7]) ok(E.ROOMS[G.rooms[f]].t === 'b', `boss room on floor ${f}`);
  ok(G.rooms[9] === 'heart', 'Grimble on floor 9');
  for (const f of [1, 2, 4, 6, 8]) ok(E.ROOMS[G.rooms[f]].t === 'x', `explore room on floor ${f}`);
  G.rooms.forEach(r => seenRooms.add(r));
  // the same seed gives the same expedition
  const H = E.newRun(E.newMeta(), seeded(seed)); ok(JSON.stringify(H.rooms) === JSON.stringify(G.rooms), 'seeded runs repeat');
  // walk through all nine floors: every one must have a reachable exit, and bosses where they belong
  for (let f = 1; f <= 9; f++) {
    if (f > 1) E.descend(G);
    ok(G.floor === f, 'floor count');
    const d = E.field(G, G.p.x, G.p.y, true);
    ok(d[G.stairs.y][G.stairs.x] < 99, `stairs reachable on floor ${f} (seed ${seed}, ${G.room})`);
    for (const o of G.boxes) ok(E.DIRS.some(([a, c]) => d[o.y + c][o.x + a] < 99), 'every jar can be reached');
    for (const e of G.foes) ok(d[e.y][e.x] < 99 || E.FOES[e.k].boss, 'monsters stand where they can be reached');
    const boss = G.foes.find(e => E.FOES[e.k].boss);
    ok(!!boss === [3, 5, 7, 9].includes(f), `boss only on 3, 5, 7 and 9 (floor ${f})`);
    if (f === 9) ok(boss && boss.k === 'grimble', 'the last boss is Grimble');
  }
}
ok(seenRooms.size === 21, `all rooms come up across seeds (${seenRooms.size})`);
// bosses grow with depth
{
  const m = E.newMeta(), hp = {};
  for (let seed = 1; seed < 300; seed++) {
    const G = E.newRun(m, seeded(seed));
    for (let f = 2; f <= 7; f++) { E.descend(G); const b = G.foes.find(e => E.FOES[e.k].boss); if (b) (hp[b.k] = hp[b.k] || {})[f] = b.max; }
  }
  for (const k in hp) if (hp[k][3] && hp[k][7]) ok(hp[k][7] > hp[k][5] && hp[k][5] > hp[k][3], `${k} is tougher deeper: ${JSON.stringify(hp[k])}`);
  console.log('boss health by floor:', JSON.stringify(hp));
}
// an old save (version 3, before rooms) still loads
{
  const G = E.newRun(E.newMeta(), seeded(3)); const old = E.pack(G); old.v = 3; delete old.rooms; delete old.room; old.foes = [{ id: 9, k: 'shadow_witch', x: 5, y: 4, hp: 50, max: 120, tm: 0 }]; old.floor = 9;
  const U = E.upgrade(E.unpack(G.meta, JSON.parse(JSON.stringify(old)), seeded(4)));
  ok(U.v === 4 && U.rooms.length === 10 && U.foes[0].k === 'grimble' && U.room === 'heart', 'old save upgraded to rooms');
}
// the endings: charms, hexes, balance, and balance with the whole Grimoire
{
  const G = E.newRun(E.newMeta(), seeded(5));
  const end = (boons, pages) => { G.boons = boons; G.meta.pages = pages; return E.ending(G); };
  ok(end({ hearth: 2, safe: 1 }, 0) === 'little', 'charms: The Little Witch');
  ok(end({ hell: 2, trade: 2 }, 0) === 'mighty', 'hexes: The Mighty Witch');
  ok(end({ hearth: 2, hell: 1 }, 3) === 'wise', 'both: The Wise Witch');
  ok(end({ hearth: 2, hell: 1 }, 9) === 'family', 'both and all pages: A Family of Witches');
  ok(end({}, 9) === 'little', 'no magic at all counts as gentle');
}
console.log(fails ? `${fails} checks failed` : 'all room checks passed');
process.exit(fails ? 1 : 0);

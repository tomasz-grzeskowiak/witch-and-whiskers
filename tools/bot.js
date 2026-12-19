// Plays many games without drawing anything, to check the balance.
//   node tools/bot.js [cat] [seed] [style] [players]
//   cat: hunter, thief, lazy or "" for a mix; style: charm, hex or "" for random picks
//   JSON=1 node tools/bot.js  prints the raw counts instead of the report
//   DAILY=1 node tools/bot.js  plays one Daily Cellar per player instead (no upgrades, one attempt)
// One player keeps dying and buying upgrades until the first win.
const PLAYERS = +process.argv[5] || 150;
const E = require('../src/engine.js');
let s = +process.argv[3] || 1;
const R = () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// The bot keeps off soap, chutes and belts when it can: it plans walks tile by tile and they would carry it off
function fld(G, tx, ty) {
  const slip = (x, y) => E.soap(G, x, y) || E.chute(G, x, y) || E.beltAt(G, x, y) >= 0,
    d = Array.from({ length: 11 }, () => Array(11).fill(99));
  d[ty][tx] = 0;
  for (let q = [[tx, ty]], i = 0; i < q.length; i++) {
    const [x, y] = q[i];
    for (const [a, c] of E.DIRS) {
      const u = x + a,
        v = y + c;
      if (!E.solid(G, u, v) && !E.water(G, u, v) && !slip(u, v) && d[v][u] === 99) {
        d[v][u] = d[y][x] + 1;
        q.push([u, v]);
      }
    }
  }
  if (d[G.p.y][G.p.x] < 99 || E.DIRS.some(([a, c]) => d[G.p.y + c] && d[G.p.y + c][G.p.x + a] < 99)) return d;
  // only a chute or soap leads there: wander now and then, so the bot does not walk in circles
  G.lost = 1;
  return E.field(G, tx, ty, true);
}
function move(G) {
  const p = G.p,
    adj = E.DIRS.filter(([a, c]) => E.foeAt(G, p.x + a, p.y + c) && !E.foeAt(G, p.x + a, p.y + c).ally);
  const bad = (x, y) => G.marks.some(m => m.x === x && m.y === y);
  if (G.hp <= Math.max(4, G.max * 0.35) && E.canCast(G, 'pot') && !bad(p.x, p.y)) return 'pot';
  if (bad(p.x, p.y)) {
    const o = E.DIRS.filter(
      ([a, c]) => !E.solid(G, p.x + a, p.y + c) && !E.foeAt(G, p.x + a, p.y + c) && !bad(p.x + a, p.y + c),
    );
    if (o.length) return o[0];
    if (E.canCast(G, 'swap') && !bad(G.cat.x, G.cat.y)) return 'swap';
  }
  if (
    E.canCast(G, 'item') &&
    (G.active !== 'watch' || G.hp <= 3) &&
    (adj.length || (G.active === 'cocoa' && G.hp < G.max - 3))
  )
    return 'item';
  if (E.canCast(G, 'fire')) return 'fire';
  if (E.canCast(G, 'nip')) return 'nip';
  if (G.boons.trade && E.canCast(G, 'swap') && adj.length) return 'swap';
  if (G.boons.safe && E.canCast(G, 'swap') && adj.length && !G.shield) return 'swap';
  if (adj.length)
    return adj.sort((a, c) => E.foeAt(G, p.x + a[0], p.y + a[1]).hp - E.foeAt(G, p.x + c[0], p.y + c[1]).hp)[0];
  let t = null;
  const d0 = E.field(G, p.x, p.y, true);
  const it = G.items
    .filter(o => d0[o.y][o.x] < 99 && !(o.k === 'trinket' && (E.USE[o.t] ? G.active : G.passive)))
    .sort((a, c) => d0[a.y][a.x] - d0[c.y][c.x])[0];
  const f = G.foes.filter(e => !e.down && !e.ally).sort((a, c) => d0[a.y][a.x] - d0[c.y][c.x])[0];
  if (f && d0[f.y][f.x] === 2 && !E.FOES[f.k].still && R() < 0.7) return 'wait';
  // a floor that drags on (monsters that keep out of reach, an item behind a chute loop): just make for the stairs
  if (G.botF !== G.floor) {
    G.botF = G.floor;
    G.botT = G.turn;
  }
  const mini = G.foes.some(e => E.FOES[e.k].mini),
    late = G.turn - G.botT > 150;
  t = (G.boss || mini) && f ? f : late ? G.stairs : f && G.hp > G.max * 0.6 && !f.asleep ? f : it || G.stairs;
  G.lost = 0;
  let d = fld(G, t.x, t.y);
  // only a laundry chute leads there: walk into the nearest one; failing that, wander now and then
  if (G.lost) {
    const ch = [];
    for (let y = 1; y < 10; y++)
      for (let x = 1; x < 10; x++) if (E.chute(G, x, y) && d0[y][x] < 99 && (x !== p.x || y !== p.y)) ch.push({ x, y });
    ch.sort((a, c) => d0[a.y][a.x] - d0[c.y][c.x]);
    if (ch.length && R() < 0.8) d = E.field(G, ch[0].x, ch[0].y, true);
    else if (R() < 0.3) {
      const w = E.DIRS.filter(([a, c]) => !E.solid(G, p.x + a, p.y + c) && !E.water(G, p.x + a, p.y + c));
      if (w.length) return w[Math.floor(R() * w.length)];
    }
  }
  const o = E.DIRS.filter(
    ([a, c]) => !E.solid(G, p.x + a, p.y + c) && !E.water(G, p.x + a, p.y + c) && !bad(p.x + a, p.y + c),
  ).sort((a, c) => d[p.y + a[1]][p.x + a[0]] - d[p.y + c[1]][p.x + c[0]]);
  return o[0] || 'wait';
}
if (process.env.DAILY) {
  const fl = [],
    T = [];
  let w = 0;
  for (let i = 0; i < PLAYERS; i++) {
    const m = E.newMeta();
    let G = E.newRun(m, R, '2026-01-' + (i + 1));
    let n = 0;
    while (n++ < 1500) {
      if (G.state === 'play') {
        if (!E.act(G, move(G))) E.act(G, 'wait');
      } else if (G.state === 'find' || G.state === 'diary') E.goOn(G, R() < 0.5);
      else if (G.state === 'memory') G.state = 'play';
      else if (G.state === 'boon') {
        const o = E.offer(G);
        E.takeBoon(G, o[Math.floor(R() * o.length)]);
        if (G.floor % 2 === 0) {
          E.meet(G);
          const q = G.event.o.map((x, i) => i).filter(i => E.canTake(G, G.event.o[i]));
          if (q.length && G.event.k !== 'merchant' && R() < 0.7) E.settle(G, q[Math.floor(R() * q.length)]);
        }
        E.descend(G);
      } else break;
      G.ev = [];
    }
    fl.push(G.state === 'win' ? 10 : G.floor);
    T.push(G.turn);
    if (G.state === 'win') w++;
  }
  const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * p)];
  console.log(`daily cellars: ${PLAYERS}, caught Grimble: ${w}`);
  console.log('floor reached (25% / half / 75%, 10 = won):', q(fl, 0.25), '/', q(fl, 0.5), '/', q(fl, 0.75));
  console.log('turns, median:', q(T, 0.5));
  process.exit(0);
}
const first = [],
  wd = [],
  deathF = {},
  turns = [];
let stuck = 0;
const ROLE = process.argv[2] || '',
  STYLE = process.argv[4] || '';
const ends = {};
const bonds = [];
const byBoss = {};
const killers = {};
const bossT = {};
for (let i = 0; i < PLAYERS; i++) {
  const m = E.newMeta();
  let won = 0;
  for (let r = 0; r < 40 && !won; r++) {
    m.cat = ROLE || E.ROLES[r % 3];
    let G = E.newRun(m, R);
    for (let k = 0; k < (m.perks.memory || 0); k++) E.takeBoon(G, E.offer(G)[0]);
    let n = 0,
      fl = 0,
      t0 = 0,
      mf = 0;
    while (n++ < 1500) {
      if (G.floor !== fl) {
        if (mf) {
          (byBoss.looking_glass = byBoss.looking_glass || { won: [], lost: 0 }).won.push(G.turn - t0);
          mf = 0;
        }
        if ([3, 5, 7].includes(fl)) {
          (bossT[fl] = bossT[fl] || []).push(G.turn - t0);
          const k = E.ROOMS[G.rooms[fl]].boss;
          (byBoss[k] = byBoss[k] || { won: [], lost: 0 }).won.push(G.turn - t0);
        }
        fl = G.floor;
        t0 = G.turn;
        mf = G.foes.some(e => E.FOES[e.k].mini);
      }
      if (G.state === 'play') {
        if (!E.act(G, move(G))) E.act(G, 'wait');
        if (G.hp > G.max || isNaN(G.hp)) throw 'hp';
      } else if (G.state === 'find' || G.state === 'diary') E.goOn(G, R() < 0.5);
      else if (G.state === 'memory') G.state = 'play';
      else if (G.state === 'boon') {
        const o = E.offer(G);
        const w =
          STYLE === 'charm'
            ? o.filter(k => E.CHARMS.includes(k))
            : STYLE === 'hex'
              ? o.filter(k => E.HEXES.includes(k))
              : [];
        const z = w.length ? w : o;
        E.takeBoon(G, z[Math.floor(R() * z.length)]);
        if (G.floor % 2 === 0) {
          E.meet(G);
          const q = G.event.o.map((x, i) => i).filter(i => E.canTake(G, G.event.o[i]));
          if (q.length && G.event.k !== 'merchant' && R() < 0.7) E.settle(G, q[Math.floor(R() * q.length)]);
        }
        E.descend(G);
        if (R() < 0.2 && G.state === 'play') {
          const c = JSON.parse(JSON.stringify(E.pack(G)));
          G = E.unpack(m, c, R);
        }
      } else break;
      G.ev = [];
    }
    if (n >= 1500) stuck++;
    turns.push(G.turn);
    if (r === 0) first.push(G.floor);
    if (G.state === 'win') (bossT[9] = bossT[9] || []).push(G.turn - t0);
    if (G.state === 'win') {
      won = 1;
      const z = E.ending(G);
      ends[z] = (ends[z] || 0) + 1;
    } else {
      deathF[G.floor] = (deathF[G.floor] || 0) + 1;
      if ([3, 5, 7].includes(G.floor)) {
        const k = E.ROOMS[G.rooms[G.floor]].boss;
        (byBoss[k] = byBoss[k] || { won: [], lost: 0 }).lost++;
      }
      if (mf) (byBoss.looking_glass = byBoss.looking_glass || { won: [], lost: 0 }).lost++;
    }
    for (let g = 1; g;) {
      g = 0;
      for (const k of Object.keys(E.PERKS).sort(() => R() - 0.5)) if (E.buy(m, k)) g = 1;
    }
  }
  bonds.push(m.bond);
  wd.push(won ? m.deaths : 99);
}
// the raw counts, for tools/balance_chart.js
if (process.env.JSON) {
  const bosses = Object.fromEntries(Object.entries(byBoss).map(([k, o]) => [k, { won: o.won.length, lost: o.lost }]));
  bosses.grimble = { won: wd.filter(n => n < 99).length, lost: deathF[9] || 0 };
  console.log(JSON.stringify({ deaths: wd, bosses }));
  process.exit(0);
}
const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * p)];
const won = wd.filter(n => n < 99).length;
console.log(`players: ${PLAYERS}, won within 40 attempts: ${won}`);
console.log('deaths before the first win (10% / half / 90% of players):', q(wd, 0.1), '/', q(wd, 0.5), '/', q(wd, 0.9));
console.log(
  'floor reached in the first attempt (25% / half / 75%):',
  q(first, 0.25),
  '/',
  q(first, 0.5),
  '/',
  q(first, 0.75),
);
console.log('turns per attempt, median:', q(turns, 0.5), ' attempts that never ended:', stuck);
console.log('deaths by floor:', JSON.stringify(deathF));
console.log('endings:', JSON.stringify(ends));
console.log(
  'each boss: fights won / lost, turns when won (median):',
  Object.entries(byBoss)
    .map(([k, o]) => `${k} ${o.won.length}/${o.lost} ${q(o.won, 0.5)}`)
    .join(', '),
);
console.log(
  'turns on a boss floor that was won, median per floor:',
  JSON.stringify(Object.fromEntries(Object.entries(bossT).map(([k, a]) => [k, q(a, 0.5)]))),
);

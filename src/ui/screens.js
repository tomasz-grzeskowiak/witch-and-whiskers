// Every screen over the board: title, kitchen places, cards, strangers, the Daily Cellar, endings

let dogMood = -1;
let screen = null,
  hist = [],
  tip = null;
function show(fn) {
  screen = fn;
  ov.innerHTML = fn();
  ov.classList.add('on');
  ov.scrollTop = 0;
  const b = ov.querySelector('.go') || ov.querySelector('button:not(.hs)') || ov.querySelector('button');
  b && b.focus({ preventScroll: true });
}
function hide() {
  screen = null;
  ov.classList.remove('on');
  ov.innerHTML = '';
  cv.focus({ preventScroll: true });
}
const redraw = () => {
  const y = ov.scrollTop;
  ov.innerHTML = screen();
  ov.scrollTop = y;
};
const btn = (a, t, c = 'go', k = '') => `<button class="${c}" data-a="${a}"${k ? ` data-k="${k}"` : ''}>${t}</button>`;
const title = () =>
  `${kitchen(false)}<h2>Witch &amp; Whiskers</h2><h3>${L.sub}</h3><p>${L.tagline}</p><div class="row">${pending ? btn('resume', L.resume(pending)) + btn('abandon', L.abandon, '') : meta.deaths || meta.wins ? btn('hub', L.cont) + btn('wipe', L.startOver, '') : btn('intro', L.begin)}</div><p class="soft">${L.keys}</p>`;
const intro = () =>
  `${cast([
    ['grimble_small', 3],
    ['grimoire', 3],
    ['cat_leap', 3],
  ])}${L.intro}${btn('begin', L.openDoor)}`;
const bondBox = () => {
  const l = bondLevel(meta),
    n = BOND[l];
  return `<h3>${L.bondHead(l)}</h3><p class="soft">${L.bondText(l, n)}</p>${l ? `<div class="cards">${ROLES.map(k => `<button data-a="role" data-k="${k}" aria-pressed="${meta.cat === k}" class="${meta.cat === k ? 'on' : ''}">${ic(RL[k][0], 40)}<span><b>${RL[k][1]}</b>${RL[k][2][l - 1]}</span><u>${meta.cat === k ? L.chosen : ''}</u></button>`).join('')}</div>` : ''}`;
};
// upgrades, grouped by who sells them: Mama protects, Nana hits harder, the Grimoire teaches
const perks = l =>
  `<div class="cards two">${l
    .map(k => {
      const c = perkCost(meta, k),
        v = meta.perks[k] || 0;
      return `<button data-a="buy" data-k="${k}" class="${c === undefined || c > meta.coins ? 'no' : ''}">${ic(PK[k][0], 36)}<span><b>${PK[k][1]} ${v}/${PERKS[k].length}</b>${PK[k][2]}</span><u>${c === undefined ? L.learned : ic('cat_token', 22) + c}</u></button>`;
    })
    .join('')}</div><p class="soft">${L.coins(meta.coins)}</p>`;
const pickLine = (l, salt = 0) => l[(meta.deaths + meta.wins * 3 + (meta.pages || 0) + salt) % l.length];
const station = k => {
  const head = (n, t, sub) =>
      `<div class="who">${ic(n, 96)}<div><h2>${t}</h2>${sub ? `<p class="say">${sub}</p>` : ''}</div></div>`,
    back = btn('hub', L.backKitchen, '');
  if (k === 'mama')
    return head('mama', L.mamaT, pickLine(MAMA)) + `<p class="soft">${L.mamaInfo}</p>` + perks(['hat', 'flask']) + back;
  if (k === 'nana') {
    const t = Object.keys(meta.trophies || {}).filter(q => NANAT[q]);
    return (
      head('nana', L.nanaT, t.length ? NANAT[t[(meta.deaths + meta.wins) % t.length]] : pickLine(NANA)) +
      `<p class="soft">${L.nanaInfo}</p>` +
      perks(['broom', 'moon']) +
      back
    );
  }
  if (k === 'basket')
    return (
      head(meta.lives < 4 ? 'cat_sulk' : 'cat_sleeping', L.catName, L.livesBox(meta.lives, meta.nights)) +
      `<div class="row">${btn('pet', L.pet, '')}</div><p class="soft" id="petline"></p>` +
      bondBox() +
      perks(['claws', 'treats']) +
      back
    );
  if (k === 'grimoire') return grimoire();
  if (k === 'dog') {
    const m = DOGPETS[dogMood];
    return (
      head(m ? m[0] : 'dog_wag', L.dogT, L.dogSub) +
      `<div class="row">${btn('petdog', L.petDog, '')}</div><p class="soft" id="petline">${m ? m[1] : ''}</p>` +
      back
    );
  }
  if (k === 'shelf') {
    const s = Object.keys(NAMES).filter(q => q !== 'storm' && FOES[q]);
    return (
      `<h2>${L.bestiary}</h2><p class="soft">${L.bestiaryInfo(s.filter(q => (meta.seen || {})[q]).length, s.length)}</p><div class="cards two">${s.map(q => ((meta.seen || {})[q] ? `<div class="card">${ic(sk(q), 40)}<span><b>${nm(q)}</b>${NAMES[q][1]}</span></div>` : `<div class="card no"><i class="hole" style="width:32px;height:32px;margin:4px"></i><span><b>???</b>${L.notMet}</span></div>`)).join('')}</div>` +
      back
    );
  }
  if (k === 'trophies')
    return (
      `<h2>${L.trophyT}</h2><p class="soft">${L.trophyInfo}</p><div class="cards">${Object.entries(TROPHIES)
        .map(([q, t]) =>
          (meta.trophies || {})[q] && (q !== 'grimble' || meta.wins)
            ? `<div class="card">${ic(q !== 'grimble' ? t[0] : gstate() === 'mighty' ? 'grimble_jar' : GRIM[gstate()][0], 44)}<span><b>${nm(q)}</b>${q !== 'grimble' ? t[4] : gstate() === 'mighty' ? L.grimJar : GRIM[gstate()][4]}</span></div>`
            : `<div class="card no"><i class="hole" style="width:36px;height:36px;margin:4px"></i><span><b>${L.emptySpot}</b>${q === 'grimble' ? L.forEnd : L.forBoss}</span></div>`,
        )
        .join('')}</div>` + back
    );
  if (k === 'fire') {
    const n = meta.pages || 0;
    return (
      head('nana_think', L.fireT, L.fireSub) +
      `<div class="book">${STORIES.filter(s => s[0] <= n)
        .map(s => `<article><b>${s[1]}</b><p>${s[2]}</p></article>`)
        .join('')}</div>${STORIES.some(s => s[0] > n) ? `<p class="soft">${L.moreStories}</p>` : ''}` +
      back
    );
  }
  if (k === 'table') {
    const e = meta.ends || {},
      seen = Object.keys(meta.rooms || {}).filter(q => q !== 'kitchen').length;
    return (
      head('elis_cup', L.tableT, L.tableSub) +
      `<div class="book"><article><b>${L.notice}</b><p>${L.noticeText(meta, seen)}</p></article><article><b>${L.endings}</b><p>${Object.keys(
        ENDN,
      )
        .map(q => (e[q] ? `✓ ${ENDN[q]}` : '? ???'))
        .join('<br>')}</p><p class="soft">${L.endingsHint}</p></article></div>` +
      back
    );
  }
  if (k === 'door')
    return (
      head('elis', L.doorT, L.doorSub) +
      `<p>${L.doorInfo}</p><div class="row">${btn('run', L.goDown)}${btn('daily', dailyDone() ? L.dailyResult : L.dailySame, 'daily')}</div>` +
      back
    );
  return back;
};
// The Daily Cellar: one cellar a day, the same for everybody, and a result to share
const PLAY_URL = 'https://tomasz-grzeskowiak.github.io/witch-and-whiskers/';
const today = (d = new Date()) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayBefore = day => {
  const d = new Date(day + 'T12:00:00');
  d.setDate(d.getDate() - 1);
  return today(d);
};
const EMO = {
  pantry: '🍓',
  socks: '🧦',
  playroom: '🪀',
  mushrooms: '🍄',
  garden: '🌱',
  bath: '🛁',
  library: '📚',
  clocks: '⏰',
  mirrors: '🪞',
  lab: '⚗️',
  bakery: '🧁',
  weather: '⛈️',
  candles: '🕯️',
  moon: '🌙',
  cats: '🐈',
  sticky: '👑',
  silken: '🕸️',
  lostfound: '🦴',
  badideas: '🧸',
  underbed: '🛏️',
  teaparty: '🫖',
  heart: '💜',
};
const dailyDone = () => !!(meta.daily && meta.daily.day === today());
// d is the running game or a saved one: both have daily, floor, turn and rooms
function recordDaily(d, won, end) {
  if (meta.daily && meta.daily.day === d.daily) return;
  meta.streak = meta.lastDaily === dayBefore(d.daily) ? (meta.streak || 0) + 1 : 1;
  meta.lastDaily = d.daily;
  meta.daily = { day: d.daily, floor: d.floor, won, end: end || '', turns: d.turn, route: d.rooms.slice(1, 10) };
  meta.dailyBest = Math.max(meta.dailyBest || 0, won ? 10 : d.floor);
  save();
}
const routeOf = r =>
  r.route.map((k, i) => (i + 1 < r.floor || r.won ? EMO[k] : i + 1 === r.floor ? '🐾' : '⬛')).join('');
const shareText = r => L.share(r);
const dailyIntro = () =>
  `${cast([
    ['grimoire', 3],
    ['elis_walk', 3],
    ['cat_walk', 3],
  ])}${L.dailyIntro()}<div class="row">${btn('dstart', L.dailyGo)}${btn('hub', L.notToday, '')}</div>`;
const dailyBox = () => {
  const r = meta.daily;
  return `<div class="daily"><p class="route" aria-label="${L.route}">${routeOf(r)}</p><p>${L.dailyLine(r, meta.streak)}</p><textarea readonly rows="5" aria-label="${L.resultAria}">${shareText(r)}</textarea><div class="row">${btn('copy', L.copy, '')}</div><p class="soft" id="copied">${L.midnight}</p></div>`;
};
const dailyEnd = () =>
  `${cast([[meta.daily.won ? 'grimble_small' : 'cat_sleeping', 3]])}<h2>${meta.daily.won ? L.dailyDoneT : L.dailyT}</h2>${meta.daily.won ? '' : `<p>${L.dailyCarry}</p>`}${dailyBox()}${btn('hub', L.backKitchen)}`;
const hub = () =>
  `${kitchen(true)}<h2>${G && G.state === 'dead' ? L.homeAgain : L.kitchenT}</h2>${G && G.state === 'dead' ? `<p>${DEATH[meta.deaths % DEATH.length]}</p><p class="soft">${L.deadInfo(Math.min(9, meta.deaths))}</p>` : `<p>${L.hubInfo}</p>`}<div class="row stations">${Object.entries(
    SPOTS,
  )
    .filter(([k]) => k !== 'door' && (k !== 'dog' || meta.dog))
    .map(([k, [t]]) => btn('st', t, '', k))
    .join(
      '',
    )}</div><div class="row">${btn('run', L.openDoor)}${btn('daily', dailyDone() ? L.dailyResult : L.dailyT, 'daily')}</div>`;
const grimoire = () => {
  const n = meta.pages || 0;
  return `<h2>${L.grimoireT}</h2>${n ? '' : `<p>${L.noPages}</p>`}<div class="book">${PAGES.slice(0, n)
    .map(p => `<article><b>${p[0]}</b><p>${p[1]}</p></article>`)
    .join(
      '',
    )}</div>${n && n < DIARY ? `<p class="soft">${L.missing(DIARY - n)}</p>` : ''}<p class="soft">${L.grimLearn}</p>${perks(['choice', 'memory'])}${btn('hub', L.closeBook)}`;
};
const diary = grimoire;
const pageFound = () => {
  const p = PAGES[meta.pages - 1];
  return `${ic('grimoire', 64)}<h2>${L.pageT}</h2><div class="book"><article><b>${p[0]}</b><p>${p[1]}</p></article></div><p class="soft">${L.pageN(meta.pages, DIARY)}</p>${btn('left', meta.pages === DIARY ? L.lookCatBtn : L.keepSafe)}`;
};
const tcard = (t, h) =>
  `<div class="tc">${ic(T[t][0], 56)}<span><em>${h}</em><b>${T[t][1]}</b>${T[t][2]}.<br><q>${T[t][3]}</q></span></div>`;
const find = () => {
  const t = G.find.t,
    q = slotOf(t);
  return `<h2>${L.swapT}</h2><p class="soft">${L.swapInfo(q)}</p><div class="cards">${tcard(t, L.onFloorCard)}${tcard(G[q], L.youHave)}</div><div class="row">${btn('took', L.takeNew)}${btn('left', L.keepOld, '')}</div>`;
};
const bossTalk = () => {
  const k = ROOMS[G.room].boss || ROOMS[G.room].mini;
  return `${cast([[k, k === 'grimble' || k === 'patchwork' ? 4 : 5]])}<h2>${nm(k)}</h2><p class="soft">${RM[G.room].n}. ${L.floorOf(G.floor, LAST)}</p>${BOSSTALK[k].map(t => `<p>${t}</p>`).join('')}<p class="soft">${NAMES[k][1]}</p>${btn('fight', k === 'grimble' ? L.catchHim : L.raiseBroom)}`;
};
const how = () => {
  const li = (n, t) => `<div>${ic(n, 40)}<span>${t}</span></div>`;
  return `<h2>${L.howT}</h2><div class="how"><h3>${L.basics}</h3>${L.how(li)}
${L.more.map(([h, f]) => `<details><summary>${h}</summary>${f(li)}</details>`).join('')}
</div><div class="row">${btn('calm', calm ? L.motionOn : L.motionOff, '')}</div>${btn('close', G && G.state === 'play' ? L.backGame : L.gotIt)}`;
};
const nextRooms = () => G.rooms.slice(G.floor + 1, G.floor + 4).map(r => RM[r].n);
const no = o => L.no(o);
const event = () => {
  const k = G.event.k;
  return `${cast([
    [SPN[k], 4],
    ['cat_walk', 3],
  ])}<h2>${EV[k][0]}</h2><p>${EV[k][1]}</p><p class="soft">${L.eventStats(G.hp, G.max, G.pot, meta.coins)}</p><div class="cards">${G.event.o
    .map((o, i) => {
      const [a, b, c] = OPT[o.a](o),
        ok = canTake(G, o);
      return `<button data-a="event" data-k="${i}" class="${ok ? '' : 'no'}">${BN[a] ? bic(a, 44) : ic(a, 44)}<span><b>${i + 1}. ${b}</b>${c}</span><u>${!ok ? no(o) : o.c ? ic('cat_token', 22) + o.c : ''}</u></button>`;
    })
    .join('')}</div>${btn('leave', k === 'merchant' || G.event.o.some(o => o.done) ? L.goStairs : L.noThanks)}`;
};
const boon = () =>
  `<h2>${L.chooseSkill}</h2><p class="soft">${L.chooseInfo}</p><div class="cards">${R.map((k, i) => `<button data-a="boon" data-k="${k}" class="${kind(k)}">${bic(k, 48)}<span>${tag(k)}<b>${i + 1}. ${BN[k][1]}</b>${btext(k)}.</span></button>`).join('')}</div>`;
const memory = () => {
  const i = Math.max(0, [3, 5, 7].indexOf(G.floor)),
    k = ROOMS[G.room].boss;
  return `${cast([
    [k, 4],
    ['grimoire', 3],
  ])}<h2>${MEM[i][0]}</h2><p>${MEM[i][1]}</p><p class="soft">${TROPHY[k] || ''} ${L.stairsOpen}</p>${btn('back', L.goOn)}`;
};
// who stands on the last screen of each ending
const ENDCAST = {
  little: ['mama', 'nana', 'grimble_small'],
  mighty: ['grimble_jar'],
  wise: ['grimble_small'],
  family: ['mama', 'nana', 'grimble_cat'],
};
const win = () => {
  const e = ending(G),
    n = Object.keys(ENDN).filter(k => (meta.ends || {})[k]).length,
    W = witchLook('elis_walk');
  return `<div class="cast">${bigW(W)}${ENDCAST[e].map(n => ic(n, n === 'mama' || n === 'nana' ? 100 : 64)).join('')}${ic('cat_walk', 56)}${meta.dog ? ic(e === 'mighty' ? 'dog_shy' : 'dog_cheer', 52) : ''}</div><h2>${END[e][0]}</h2>${END[e][1].map(t => `<p>${t}</p>`).join('')}<p class="soft">${L.winStats(tally(G, CHARMS), tally(G, HEXES), meta.deaths, n, e, meta.pages || 0)}</p>${G.daily && meta.daily ? dailyBox() : ''}${btn('hub', L.backKitchen)}`;
};
const bigW = W => icL(W, 'elis_walk', 112);
const wipe = () =>
  `<h2>${L.wipeT}</h2><p>${L.wipeInfo}</p><div class="row">${btn('title', L.noBack)}${btn('wiped', L.yesErase, '')}</div>`;

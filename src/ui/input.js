// What the player does: buttons, keys, taps, one turn after another. The last lines start the game.

// The first descent teaches one thing at a time, in the tip box: one tip about every 7 turns on floor 1.
// Players who had progress before these tips existed skip them; a new player sees all four, even after a defeat.
const TUT = ['t_move', 't_cat', 't_spell', 't_stairs'];
const tut = () => {
  meta.tips = meta.tips || {};
  if (tip || !G || G.floor !== 1 || ((meta.deaths || meta.wins) && !meta.tips.t_move)) return;
  const k = TUT.find(q => !meta.tips[q]);
  if (k && G.turn >= 7 * TUT.indexOf(k)) {
    meta.tips[k] = 1;
    tip = { k, n: 7 };
  }
};

let after = null;
const clear = () => {
  for (const q in pos) delete pos[q];
  fx = [];
  hist = [];
  tip = null;
};
function turn(yes) {
  G.log = [];
  goOn(G, yes);
  hide();
  const s = play();
  beep(yes ? 'gold' : s || 'step');
  record();
  hud();
  after2();
}
function next() {
  if (G.floor % 2 === 0) {
    meet(G);
    save();
    hud();
    show(event);
  } else down();
}
function down() {
  clear();
  G.log = [];
  G.event = null;
  descend(G);
  record();
  const w = performance.now();
  fx.push({ x: 5, y: 4.6, n: RM[G.room].n, c: 'name', s: w + 150, d: 2300 });
  const mini = G.foes.some(e => FOES[e.k].mini);
  hist.unshift([`<span class="room"><b>${RM[G.room].n}.</b> ${(mini && RM[G.room].mi) || RM[G.room].i}</span>`]);
  beep('step');
  hud();
  save();
  if (G.boss || mini) show(bossTalk);
  else hide();
}
const A = {
  help: () => {
    if (screen === how) return;
    after = screen;
    show(how);
  },
  close: () => {
    const f = after;
    after = null;
    if (f === intro) A.run();
    else if (f) show(f);
    else hide();
  },
  begin: () => A.run(),
  title: () => show(title),
  intro: () => show(intro),
  hub: () => {
    if (G) G.state = G.state === 'dead' && !G.daily ? 'dead' : 'idle';
    show(hub);
    hud();
  },
  wipe: () => show(wipe),
  wiped: () => {
    pending = pendingR = null;
    meta = newMeta();
    G = null;
    start();
    save();
    show(title);
    hud();
  },
  daily: () => show(dailyDone() ? dailyEnd : dailyIntro),
  dstart: () => {
    pending = pendingR = null;
    for (const k in pos) delete pos[k];
    fx = [];
    meta.tips = meta.tips || {};
    hist = [];
    tip = null;
    G = newRun(meta, Math.random, today());
    tut();
    hide();
    hud();
    save();
  },
  copy: () => {
    const t = ov.querySelector('.daily textarea'),
      c = $('#copied'),
      done = () => {
        if (c) c.textContent = L.copied;
      };
    if (navigator.clipboard)
      navigator.clipboard.writeText(t.value).then(done, () => {
        t.select();
        document.execCommand('copy');
        done();
      });
    else {
      t.select();
      document.execCommand('copy');
      done();
    }
  },
  run: () => {
    pending = pendingR = null;
    for (const k in pos) delete pos[k];
    fx = [];
    meta.tips = meta.tips || {};
    hist = [];
    tip = null;
    G = newRun(meta);
    for (let i = 0; i < (meta.perks.memory || 0); i++) takeBoon(G, offer(G)[0]);
    tut();
    hide();
    hud();
    save();
  },
  buy: k => {
    if (buy(meta, k)) {
      beep('gold');
      save();
    }
    redraw();
    hud();
    const b = ov.querySelector(`[data-a=buy][data-k=${k}]`);
    b && b.focus({ preventScroll: true });
  },
  st: k => {
    beep('step');
    show(() => station(k));
  },
  petdog: () => {
    beep('dog');
    dogMood = (Math.max(dogMood, 0) + 1 + Math.floor(Math.random() * (DOGPETS.length - 1))) % DOGPETS.length;
    redraw();
  },
  pet: () => {
    beep('cat');
    const p = $('#petline');
    if (p) p.textContent = PETS[Math.floor(Math.random() * PETS.length)];
    meta.bond = (meta.bond || 0) + (meta.petted === new Date().toDateString() ? 0 : 1);
    meta.petted = new Date().toDateString();
    save();
  },
  calm: () => {
    calm = !calm;
    save();
    redraw();
  },
  boon: k => {
    takeBoon(G, k);
    beep('gold');
    next();
  },
  event: k => {
    const o = G.event.o[+k];
    if (!canTake(G, o)) return;
    const end = settle(G, +k);
    beep(o.a === 'rest' ? 'win' : 'gold');
    if (end) down();
    else {
      save();
      hud();
      ov.innerHTML = event();
      const f = ov.querySelector('.go');
      f && f.focus({ preventScroll: true });
    }
  },
  leave: () => down(),
  fight: () => hide(),
  took: () => turn(1),
  left: () => turn(0),
  diary: () => show(grimoire),
  resume: () => {
    G = upgrade(unpack(meta, pending));
    R = G.state === 'boon' && !(pendingR && pendingR.length) ? offer(G) : pendingR;
    pending = pendingR = null;
    clear();
    hud();
    if (G.state === 'boon') show(boon);
    else if (G.state === 'event') show(event);
    else if (G.state === 'memory') show(memory);
    else if (G.state === 'find') show(find);
    else if (G.state === 'diary') show(pageFound);
    else hide();
  },
  abandon: () => {
    if (pending && pending.daily) recordDaily(pending, false);
    pending = pendingR = null;
    save();
    show(hub);
  },
  role: k => {
    meta.cat = k;
    beep('cat');
    save();
    redraw();
    ov.querySelector(`[data-a=role][data-k=${k}]`).focus({ preventScroll: true });
  },
  back: () => {
    G.state = 'play';
    hide();
    hud();
  },
};
ov.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b) A[b.dataset.a](b.dataset.k, b);
});

let chatIn = 7,
  quiet = 0;
function record() {
  const l = G.log.map(([k, o]) => SAY[k](o)),
    now = performance.now();
  if (l.length) hist.unshift(l);
  hist.length = Math.min(hist.length, 6);
  if (G.log.some(([k]) => k === 'dogvisit' || k === 'dogthanks')) setTimeout(() => beep('dog'), 140);
  const row = { p: 0, c: 0 };
  G.log.forEach(([k]) => {
    const q = k === 'sheep' ? [G.sheep || 3, 'p'] : POP[k];
    if (q) {
      const o = q[1] === 'c' ? G.cat : G.p;
      fx.push({ x: o.x, y: o.y - 0.5 - 0.5 * row[q[1]]++, n: q[0] + '', s: now, d: 1300 });
    }
  });
  quiet = !l.length;
  if (tip && --tip.n <= 0) tip = null;
  if (G.state === 'play' && --chatIn <= 0 && !l.length) {
    const a = G.hp <= G.max * 0.35 && Math.random() < 0.7 ? LOWCHAT : CHAT;
    hist.unshift([`<span class="chat">${a[Math.floor(Math.random() * a.length)]}</span>`]);
    quiet = 0;
    chatIn = 9 + Math.floor(Math.random() * 9);
  }
  tut(); // the first descent's basics come before everything else
  const on = k => (G.haz.some(l => l.includes(k)) ? k : '');
  const k = [
    ...G.log.map(e => e[0]),
    ...(tip
      ? []
      : [
          G.bombs.length ? 'bomb' : '',
          (G.boxes || []).length && roomOf(G).rule !== 'dark' ? 'box' : '',
          on('lava'),
          on('water'),
          on('jam'),
          on('soap'),
          on('chute'),
          G.haz.some(l => l.some(z => typeof z === 'string' && z.startsWith('belt'))) ? 'belt' : '',
          (G.toys || []).length ? 'toy' : '',
          G.npc ? G.npc.k : '',
          G.foes.some(e => e.k === 'hedgehog') ? 'hedgehog' : '',
          ...['alarm_clock', 'sheep', 'cupcake', 'armored_spider', 'flying_book'].map(k =>
            G.foes.some(e => e.k === k && !e.ally) ? k : '',
          ),
          G.foes.some(e => FOES[e.k].fly) ? 'fly' : '',
          G.foes.some(e => e.k === 'looking_glass') ? 'glass' : '',
        ]),
    G.cat.away ? '' : G.cat.plan,
  ].find(k => TIP[k] && !meta.tips[k]);
  if (k && !(tip && tip.k.startsWith('t_'))) {
    meta.tips[k] = 1;
    tip = { k, n: 6 };
  }
}
function go(a) {
  if (screen || !G || G.state !== 'play') return;
  const x = G.p.x,
    y = G.p.y;
  G.log = [];
  if (!act(G, a)) {
    const q = Array.isArray(a) && [x + a[0], y + a[1]],
      wet = q && !wall(G, ...q) && (water(G, ...q) ? L.wet : lava(G, ...q) ? L.hot : '');
    if (wet) {
      fx = fx.filter(f => !f.no);
      fx.push({ x, y: y - 0.3, n: wet, no: 1, s: performance.now(), d: 800 });
    }
    if (typeof a === 'string') {
      const now = performance.now();
      fx.push({ x, y: y - 0.3, n: why(a), s: now, d: 1100 });
    }
    hud();
    return;
  }
  record();
  const s = play();
  if (s) beep(s);
  else if (G.p.x !== x || G.p.y !== y) beep('step');
  hud();
  after2();
}
// What happens when the turn has led to something other than the next turn
function after2() {
  if (G.state === 'win') {
    meta.ends = meta.ends || {};
    meta.ends[ending(G)] = 1;
  }
  if (G.daily && (G.state === 'win' || G.state === 'dead'))
    recordDaily(G, G.state === 'win', G.state === 'win' ? ending(G) : '');
  if (G.state === 'boon') R = offer(G);
  save();
  if (G.state === 'play') return;
  const st = G.state;
  if (st === 'find') {
    show(find);
    return;
  }
  if (st === 'diary') {
    show(pageFound);
    return;
  }
  if (st === 'boon') {
    if (!R.length) {
      next();
      return;
    }
    setTimeout(() => show(boon), 150);
  } else
    setTimeout(() => {
      if (G.state !== st) return;
      if (st !== 'dead') beep('win');
      show(st === 'dead' ? (G.daily ? dailyEnd : hub) : st === 'memory' ? memory : win);
    }, 700);
}
const KEY = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  w: [0, -1],
  s: [0, 1],
  a: [-1, 0],
  d: [1, 0],
  1: 'fire',
  2: 'swap',
  3: 'nip',
  4: 'pot',
  5: 'item',
  ' ': 'wait',
};
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (screen === boon && R[+e.key - 1]) {
    A.boon(R[+e.key - 1]);
    return;
  }
  if (screen === event && G.event.o[+e.key - 1]) {
    A.event(+e.key - 1);
    return;
  }
  if (screen) return;
  const k = KEY[e.key] || KEY[e.key.toLowerCase()];
  if (!k) return;
  if (e.key === ' ' && e.target.tagName === 'BUTTON') return;
  e.preventDefault();
  go(k);
});
cv.addEventListener('pointerdown', e => {
  if (!G) return;
  const r = cv.getBoundingClientRect(),
    dx = ((e.clientX - r.left) / r.width) * W - G.p.x - 0.5,
    dy = ((e.clientY - r.top) / r.height) * H - G.p.y - 0.5;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.5) go('wait');
  else go(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
});
$('#spells').innerHTML = ORDER.map(k => `<button id="s-${k}"></button>`).join('');
ORDER.forEach(k => {
  const el = $('#s-' + k);
  el.onclick = () => go(k);
  el.onpointerenter = () => (aim = k);
  el.onpointerleave = () => (aim = null);
});
$('#help').onclick = () => A.help();
const LOOK = L.LOOK;
$('#look').textContent = LOOK;
cv.addEventListener('pointerleave', () => ($('#look').textContent = LOOK));
let hov = null;
cv.addEventListener('pointermove', e => {
  if (!G || e.pointerType === 'touch') return;
  const r = cv.getBoundingClientRect(),
    x = Math.floor(((e.clientX - r.left) / r.width) * W),
    y = Math.floor(((e.clientY - r.top) / r.height) * H);
  hov = x >= 0 && y >= 0 && x < W && y < H ? { x, y } : null;
  $('#look').innerHTML = hov && G.state !== 'idle' ? lookAt(x, y) : LOOK;
});
cv.addEventListener('pointerleave', () => {
  hov = null;
  $('#look').innerHTML = LOOK;
});
$('#snd').onclick = () => {
  sound = (sound + 2) % 3;
  music();
  save();
  hud();
};
$('#lang').onclick = () => {
  save();
  try {
    localStorage.setItem('ww-lang', PLL ? 'en' : 'pl');
  } catch (e) {}
  location.reload();
};
function start() {
  const b = meta.best;
  G = newRun(meta);
  meta.best = b;
  G.state = 'idle';
}
let loaded = 0;
const ready = () => {
  if (++loaded < 2) return;
  start();
  hud();
  show(title);
  requestAnimationFrame(loop);
};
img.onload = ready;
KIMG.onload = ready;
KIMG.onerror = ready;
img.src = ATLAS;
KIMG.src = '/*KITCHEN*/';
if (location.hash === '#dev')
  window.DEV = {
    get G() {
      return G;
    },
    get meta() {
      return meta;
    },
    go,
    A,
    KEY,
    show,
    station,
    save,
    win,
    event,
    SAY,
    L,
    TIP,
    OPT,
    SP,
    ic,
    T,
    NAMES,
    boon,
    set R(v) {
      R = v;
    },
  };

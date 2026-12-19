// The side panel: health, spells, the log, and what the mouse is pointing at

const on = k => G.boons[k] || 0;
const broomName = () => L.broomName(),
  broomText = () => L.broomText();
const ORDER = ['fire', 'swap', 'nip', 'pot', 'item', 'wait'];
const sic = (k, s) =>
  k === 'item'
    ? G.active
      ? ic(T[G.active][0], s)
      : `<i aria-hidden="true" class="hole" style="width:${s - 8}px;height:${s - 8}px;margin:4px"></i>`
    : look[k]
      ? icL(look[k](), SP[k][0], s)
      : ic(SP[k][0], s);
const why = k => L.why(k);
const kind = k => (CHARMS.includes(k) ? 'charm' : HEXES.includes(k) ? 'hex' : '');
// icon in the colours of its side, whether or not you own it yet
const bic = (k, s) => {
  const t = kind(k),
    old = G.boons;
  if (!t) return ic(BN[k][0], s);
  G.boons = { [k]: 1 };
  const key = { Flame: 'fire', Swap: 'swap', Catnip: 'nip', Broom: 'broom' }[BASE[k]],
    c = look[key]();
  G.boons = old;
  return icL(c, BN[k][0], s);
};
const btext = k => {
  const l = on(k);
  return RIVAL[k] && l === 1 ? BN[k][3] : BN[k][2];
};
const tag = k => (kind(k) ? `<em class="${kind(k)}">${L.tagShort(k)}${on(k) === 1 ? L.level2 : ''}</em>` : '');

const home = () => !G || G.state === 'idle' || G.state === 'dead' || G.state === 'win';
function hud() {
  $('#snd').textContent = L.snd[sound];
  $('#snd').setAttribute('aria-label', L.sndAria[sound]);
  $('#help span').textContent = L.help;
  $('#help span').dataset.short = L.helpShort;
  $('#lang').textContent = L.other;
  $('#lang').lang = PLL ? 'en' : 'pl';
  $('#lang').setAttribute('aria-label', L.otherAria);
  cv.setAttribute('aria-label', L.board);
  if (!G) return;
  $('#hpb b').style.width = (100 * G.hp) / G.max + '%';
  $('#hpb em').textContent = L.health(G.hp, G.max);
  $('#fl').innerHTML = ic('stairs_down', 26) + (home() ? L.home : L.floor(G.floor, G.daily));
  $('#co').innerHTML = ic('cat_token', 26) + meta.coins;
  $('#lv').innerHTML = ic('paw', 24) + meta.lives;
  $('#lv').title = L.livesLeft(meta.lives);
  $('#rm').innerHTML = home()
    ? L.kitchenRm
    : `<b>${RM[G.room] ? RM[G.room].n : ''}</b>${roomOf(G).rule === 'storm' ? L.storm(4 - (G.turn % 4)) : roomOf(G).rule === 'clock' ? L.clock(6 - (G.turn % 6)) : ''}`;
  ORDER.forEach((k, i) => {
    const el = $('#s-' + k),
      off = k !== 'wait' && !canCast(G, k);
    el.className = off ? 'off' : '';
    el.innerHTML =
      sic(k, 34) +
      `<span class="n">${k === 'item' ? (G.active ? L.itemShort(G.active) : L.short.empty) : L.short[k]}</span><span class="d"><b>${SP[k][1]()}</b> <kbd>${['1', '2', '3', '4', '5', L.space][i]}</kbd> <em>${why(k)}</em><br>${SP[k][2]()}</span><small>${k === 'pot' ? '×' + G.pot : G.cd[k] || ''}</small>`;
    el.setAttribute('aria-label', SP[k][1]() + '. ' + why(k));
  });
  $('#log').innerHTML = hist.length
    ? hist
        .slice(0, 3)
        .map((l, i) => l.map(t => `<p class="${i || quiet ? 'old' : ''}">${t}</p>`).join(''))
        .join('')
    : `<p>${L.goal(broomDmg(G))}</p>`;
  $('#spd').innerHTML =
    `<h3>${L.yourSpells}</h3>` +
    ORDER.map(k => `<div>${sic(k, 30)}<span><b>${SP[k][1]()}.</b> ${SP[k][2]()}</span></div>`).join('');
  $('#brm').innerHTML = icL(look.broom(), 'broom', 34) + `<span><b>${broomName()}</b><br>${broomText()}</span>`;
  $('#worn').innerHTML = G.passive
    ? ic(T[G.passive][0], 34) + `<span><b>${T[G.passive][1]}</b><br>${T[G.passive][2]}.</span>`
    : `<i aria-hidden="true" class="hole" style="width:26px;height:26px;margin:4px"></i><span>${L.nothingWorn}</span>`;
  const tp = $('#tip');
  tp.hidden = !tip;
  tp.innerHTML = tip ? `<b>${tip.k.startsWith('t_') ? L.tutTip : L.newTip}</b> ` + TIP[tip.k] : '';
  const ks = home() ? [] : [...new Set(G.foes.filter(e => !e.asleep).map(e => e.k))];
  const c = G.cat,
    big = G.foes.filter(e => !e.down && !e.asleep && FOES[e.k].big).sort((a, b) => cheb(a, c) - cheb(b, c))[0],
    pr = prey(G)[0];
  $('#who').innerHTML =
    `<h3>${home() ? L.atHome : L.onFloor}</h3><div>${ic(home() ? 'cat_sleeping' : 'cat_walk', 36)}<span><b>${L.whiskers(bondLevel(meta) && meta.cat)}</b> ${home() ? L.basket(meta.lives) : L.catPlan(c, big, pr)}${c.fed ? L.brave(c.fed) : ''}</span></div>` +
    ks
      .map(
        k =>
          `<div>${ic(sk(k), 36)}<span><b>${nm(k)}.</b> ${FOES[k].dmg ? L.hitsFor(FOES[k].dmg + (G.foes.find(e => e.k === k).plus || 0)) : ''}${NAMES[k][1]}</span></div>`,
      )
      .join('');
  const bs = Object.keys(G.boons),
    ch = tally(G, CHARMS),
    hx = tally(G, HEXES);
  $('#got').innerHTML = bs.length
    ? `<h3>${L.yourSkills}</h3>${ch + hx ? `<p class="bal"><b style="flex:${ch || 0.001}">${ch ? L.charmsN(ch) : ''}</b><u style="flex:${hx || 0.001}">${hx ? L.hexesN(hx) : ''}</u></p>` : ''}` +
      bs
        .map(
          k =>
            `<div>${bic(k, 30)}<span><b>${BN[k][1]}${G.boons[k] > 1 ? (RIVAL[k] ? ' 2' : ' ×' + G.boons[k]) : ''}.</b> ${RIVAL[k] ? L.tagShort(k) : BN[k][2]}.</span></div>`,
        )
        .join('')
    : '';
}
// what the tile under the mouse is, in words
function lookAt(x, y) {
  const f = foeAt(G, x, y),
    b = G.foes.find(o => o.down && o.x === x && o.y === y),
    it = G.items.find(o => o.x === x && o.y === y),
    m = G.marks.find(o => o.x === x && o.y === y),
    z = G.haz[y] && G.haz[y][x],
    v = isW(x, y) ? 1 : G.block[y][x],
    bx = boxAt(G, x, y),
    bo = bombAt(G, x, y);
  if (f) return f.ally ? L.lookAlly(f) : f.asleep ? L.lookBook : f.curl ? L.lookCurl(f) : L.lookFoe(f);
  if (b) return L.lookBones(b.down);
  if (catAt(G, x, y)) return L.lookCat;
  if (npcAt(G, x, y)) return G.npc.k === 'dog' ? L.lookDog : L.lookNpc(G.npc);
  if (G.visit && G.visit.k && G.visit.x === x && G.visit.y === y) return L.lookVisit;
  if (bo) return bo.lit ? L.lookLit : L.lookBomb;
  if (x === G.p.x && y === G.p.y)
    return `<b>${L.you}</b> ${broomText()}` + (G.book ? ' ' + L.carryBook : '') + (G.bone ? ' ' + L.carryBone : '');
  if (m) return L.lookDanger(m);
  if (it) return it.k === 'trinket' ? `<b>${T[it.t][1]}.</b> ${T[it.t][2]}.` : `<b>${ITEM[it.k]}</b>`;
  if (toyAt(G, x, y)) return L.lookToy;
  if (bx) return DARK() ? (bx.lit ? L.lookLitCandle : L.lookCandle) : L.lookBox;
  if (x === G.stairs.x && y === G.stairs.y) return locked(G) ? (G.boss ? L.lookLocked : L.lookMini) : L.lookStairs;
  if (v === 1) return L.lookWall;
  if (v > 1) return L.lookProp;
  if (z === 'lava') return G.room === 'bakery' ? L.lookTray : L.lookLava;
  if (z === 'water') return L.lookWater;
  if (z === 'jam') return L.lookJam;
  if (z === 'soap') return L.lookSoap;
  if (z === 'chute') return L.lookChute;
  if (beltAt(G, x, y) >= 0) return L.lookBelt(beltAt(G, x, y));
  return L.lookFloor;
}

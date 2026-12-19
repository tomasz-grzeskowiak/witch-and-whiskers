{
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
  // the tables below (NAMES, SAY, W and the rest); src/pl.js replaces them with Polish ones when LANG is 'pl'.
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
  // Recoloured sprites: fn gets hue, saturation, lightness and the row, and returns new ones (or nothing to keep the pixel)
  const TC = {},
    HSL = (r, g, b) => {
      r /= 255;
      g /= 255;
      b /= 255;
      const M = Math.max(r, g, b),
        m = Math.min(r, g, b),
        d = M - m,
        l = (M + m) / 2;
      return [
        d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0,
        d ? d / (1 - Math.abs(2 * l - 1)) : 0,
        l,
      ];
    },
    RGB = (h, s, l) =>
      [0, 8, 4].map(n => {
        const k = (n + h / 30) % 12;
        return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
      });
  function tint(key, n, fn, rim) {
    if (TC[key]) return TC[key];
    const f = F[n],
      c = document.createElement('canvas');
    c.width = f.w;
    c.height = f.h;
    const q = c.getContext('2d');
    q.drawImage(img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
    const D = q.getImageData(0, 0, f.w, f.h),
      d = D.data;
    for (let i = 0; i < d.length; i += 4)
      if (d[i + 3]) {
        const t = fn(...HSL(d[i], d[i + 1], d[i + 2]), Math.floor(i / 4 / f.w));
        if (t) [d[i], d[i + 1], d[i + 2]] = RGB(...t);
      }
    q.putImageData(D, 0, 0);
    if (rim) {
      const o = document.createElement('canvas');
      o.width = f.w;
      o.height = f.h;
      const z = o.getContext('2d');
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        z.drawImage(c, a, b);
      z.globalCompositeOperation = 'source-in';
      z.fillStyle = rim;
      z.fillRect(0, 0, f.w, f.h);
      z.globalCompositeOperation = 'source-over';
      z.drawImage(c, 0, 0);
      TC[key] = o;
      o.url = o.toDataURL();
      return o;
    }
    c.url = c.toDataURL();
    return (TC[key] = c);
  }
  const GOLD = '#ffd76a',
    BLOOD = '#ff5470';
  const hue =
    (to, sat = 1, up = 0) =>
    (h, s, l) =>
      s > 0.12 ? [to, Math.min(1, s * sat), Math.max(0, Math.min(1, l + up))] : null;
  // The look of each basic follows the side you picked for it
  const side = (a, b) => (G && G.boons[a] ? 'charm' : G && G.boons[b] ? 'hex' : '');
  const look = {
    fire: () =>
      (
        ({
          charm: () => tint('f+', 'purple_flame', hue(42, 1.2, 0.04)),
          hex: () => tint('f-', 'purple_flame', hue(108, 1.2, -0.02)),
        })[side('hearth', 'hell')] || (() => null)
      )(),
    swap: () =>
      (
        ({
          charm: () => tint('s+', 'sparkle', hue(190, 1, 0)),
          hex: () => tint('s-', 'sparkle', hue(350, 1.3, -0.08)),
        })[side('safe', 'trade')] || (() => null)
      )(),
    nip: () =>
      (
        ({
          charm: () =>
            tint(
              'n+',
              'catnip',
              (h, s, l) => (h > 230 && h < 320 && s > 0.1 ? [45, 1, Math.min(0.8, l + 0.1)] : null),
              GOLD,
            ),
          hex: () => tint('n-', 'catnip', (h, s, l) => (h > 60 && h < 170 && s > 0.15 ? [350, 0.75, l * 0.9] : null)),
        })[side('loyal', 'feral')] || (() => null)
      )(),
    broom: () =>
      (
        ({
          charm: () =>
            tint('b+', 'broom', (h, s, l) =>
              s > 0.15 ? [h > 38 ? 48 : 28, h > 38 ? 1 : s * 0.5, Math.min(0.92, l + 0.22)] : null,
            ),
          hex: () => tint('b-', 'broom', (h, s, l) => (s > 0.15 ? [350, 0.8, l * 0.8] : null)),
        })[side('clean', 'blood')] || (() => null)
      )(),
    paw: () =>
      (
        ({ charm: () => null, hex: () => tint('p-', 'paw', hue(350, 1, -0.05)) })[side('loyal', 'feral')] ||
        (() => null)
      )(),
    slash: () =>
      (
        ({
          charm: () => tint('c+', 'crescent_slash', hue(50, 1.2, 0.05)),
          hex: () => tint('c-', 'crescent_slash', hue(350, 1.4, -0.15)),
        })[side('clean', 'blood')] || (() => null)
      )(),
  };
  const FXL = { purple_flame: 'fire', sparkle: 'swap', paw: 'paw', crescent_slash: 'slash' };
  const catLook = n => {
    const z = side('loyal', 'feral');
    return tint(
      n + z,
      n,
      (h, s, l) =>
        h > 70 && h < 160 && s > 0.3 ? (z === 'hex' ? [352, 1, 0.55] : z === 'charm' ? [46, 1, 0.6] : null) : null,
      z === 'hex' ? '#c22445' : z === 'charm' ? '#e9b949' : '#b79acb',
    );
  };
  // Her clothes: light for charms, dark red for hexes. With both, the dress is light and the hat is dark.
  const witchLook = n => {
    const c = tally(G, CHARMS),
      h = tally(G, HEXES);
    if (!c && !h) return null;
    const light = (a, s, l) => [196, 0.55, Math.min(0.88, l + 0.26)],
      dark = (a, s, l) => [350, 0.8, l * 0.72];
    return tint(n + (c && h ? 'both' : c ? 'c' : 'h'), n, (a, s, l, y) =>
      a > 250 && a < 335 && s > 0.15 && l < 0.62 ? ((c && h ? y < 16 : !c) ? dark(a, s, l) : light(a, s, l)) : null,
    );
  };
  const icL = (c, n, s) => {
    if (!c) return ic(n, s);
    const f = F[n],
      [x, y, w, h] = f.b,
      k = Math.min(s / Math.max(w, h), s / 16);
    return `<i aria-hidden="true" style="width:${w * k}px;height:${h * k}px;margin:${(s - h * k) / 2}px ${(s - w * k) / 2}px;background-image:url(${c.url});background-size:${f.w * k}px auto;background-position:${-x * k}px ${-y * k}px"></i>`;
  };
  const ic = (n, s = 32) => {
    const f = F[n],
      [x, y, w, h] = f.b,
      k = Math.min(s / Math.max(w, h), s / 16),
      W2 = w * k,
      H2 = h * k;
    return `<i aria-hidden="true" style="width:${W2}px;height:${H2}px;margin:${(s - H2) / 2}px ${(s - W2) / 2}px;background-size:${320 * k}px auto;background-position:${-(f.x + x) * k}px ${-(f.y + y) * k}px"></i>`;
  };
  const cast = a =>
    `<div class="cast">${a
      .map(([n, k]) => {
        const f = F[n],
          [x, y, w, h] = f.b;
        return `<i aria-hidden="true" style="width:${w * k}px;height:${h * k}px;background-size:${320 * k}px auto;background-position:${-(f.x + x) * k}px ${-(f.y + y) * k}px"></i>`;
      })
      .join('')}</div>`;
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

  // ---- words
  // ---- words on screens and in the panel. pl.js replaces them, key by key, with Polish ones.
  const L = {
    // header and panel
    help: 'How to play',
    helpShort: 'Help',
    other: 'Polski',
    otherAria: 'Zmień język na polski (switch the game to Polish)',
    snd: ['Muted', 'Sounds', 'Music'],
    sndAria: ['Sound is off', 'Sounds only, no music', 'Music and sounds'],
    board: 'Game board. Arrows: move, 1 to 3: spells, 4: potion, space: wait.',
    health: (h, m) => 'Health ' + h + ' / ' + m,
    home: 'Home',
    floor: (n, daily) => (daily ? 'Daily · ' : '') + 'Floor ' + n + ' / ' + LAST,
    livesLeft: n => 'Whiskers has ' + n + (n === 1 ? ' life' : ' lives') + ' left',
    kitchenRm: '<b>The kitchen</b> · safe and warm',
    storm: n => ` · lightning in ${pl(n, 'turn')}`,
    clock: n => ` · the clocks strike in ${pl(n, 'turn')}`,
    short: { fire: 'Flame', swap: 'Swap', nip: 'Catnip', pot: 'Potion', wait: 'Wait', empty: 'Empty' },
    itemShort: t =>
      T[t][1]
        .split(' ')
        .pop()
        .replace(/^./, q => q.toUpperCase()),
    space: 'Space',
    goal: d => `Reach the stairs. Walk into an enemy to hit it with your broom for <b>${d}</b>.`,
    yourSpells: 'Your spells',
    nothingWorn: '<b>Nothing to wear</b><br>Look around the cellar for something with a special power.',
    newTip: 'New:',
    tutTip: 'Tip:',
    atHome: 'At home',
    onFloor: 'On this floor',
    catName: 'Whiskers',
    whiskers: r => 'Whiskers' + (r ? ' the ' + RL[r][1].toLowerCase() : ''),
    basket: n => `is in his basket, pretending not to wait for you. ${n} ${n === 1 ? 'life' : 'lives'} left.`,
    brave: n => ` <b>Brave</b> for ${pl(n, 'turn')}.`,
    hitsFor: n => `Hits for <b>${n}</b>. `,
    catPlan: (c, big, pr) =>
      c.away
        ? `is sulking and comes back in ${pl(c.away, 'turn')}. Catnip brings him back now.`
        : c.plan === 'sleep'
          ? `is asleep for ${pl(c.nap, 'more turn')}. ${role(G, 'lazy') ? (G.purr < 2 + 2 * role(G, 'lazy') ? `He heals you while he sleeps (${2 + 2 * role(G, 'lazy') - G.purr} left on this floor). ` : 'He has no healing left on this floor. ') : ''}Swap or Catnip wakes him.`
          : c.plan === 'hide'
            ? `is scared of ${big ? the(big.k) : 'something'} and keeps away. Catnip makes him attack anyway.`
            : c.plan === 'hunt' && pr
              ? pr.down
                ? 'is sneaking up on the bones to steal one.'
                : `is hunting ${the(pr.k)} and will scratch it for <b>${pawDmg(G)}</b>.`
              : 'is following you. No small prey nearby.',
    yourSkills: 'Your skills',
    charmsN: n => `Charms ${n}`,
    hexesN: n => `Hexes ${n}`,
    tagShort: k => `${kind(k) === 'charm' ? 'Charm' : 'Hex'} for ${BASE[k]}`,
    level2: ', level 2',
    zzz: 'zzz',
    eep: 'eep',
    stunned: 'stunned',
    wet: 'Too wet!',
    hot: 'Too hot!',
    // pointing at the board
    LOOK: 'Point at anything on the board to see what it is.',
    lookAlly: f => `<b>${nm(f.k)}, a new friend.</b> Fights for you for ${pl(f.ally, 'more turn')}.`,
    lookBook: '<b>A book.</b> Just an old book, lying on the floor...',
    lookFoe: f => `<b>${nm(f.k)}, ${f.hp} of ${f.max} health.</b> ${NAMES[f.k][1]}`,
    lookBones: n => `<b>Bones.</b> The skeleton rises in ${pl(n, 'turn')}. Step here to stop it.`,
    lookCat: '<b>Whiskers.</b> Walk into him to trade places and wake him.',
    lookLit: '<b>Lit bomb.</b> It explodes after your next move.',
    lookBomb: '<b>Bomb.</b> Walk into it to knock it away and light it.',
    you: 'You.',
    lookDanger: m =>
      `<b>Danger.</b> This tile will be hit next turn for ${m.dmg}${m.web ? ', and you would lose a turn' : ''}.`,
    lookLava: '<b>Lava.</b> Impassable. Knock monsters into it with Catnip.',
    lookWater: '<b>Water.</b> You need duck boots to cross it.',
    lookWall: '<b>Wall.</b> Nobody walks through it.',
    lookProp: '<b>Furniture.</b> In the way: nobody walks through it.',
    lookFloor: '<b>Floor.</b> You can walk here.',
    lookBox:
      '<b>Something to break.</b> Walk into it to break it open: coins, potions, fish, or now and then a monster.',
    lookCandle: '<b>Candle.</b> Walk into it to light it.',
    lookLitCandle: '<b>Lit candle.</b> It lights up the floor around it.',
    lookToy: '<b>Toy block.</b> Walk into it to push it. It fills lava and water, and bonks monsters.',
    lookJam: '<b>Jam.</b> You can walk here. Monsters get stuck in it.',
    lookSoap: '<b>Soap.</b> Slippery: step on it and you slide to the far side.',
    lookChute: '<b>Laundry chute.</b> Step in, and you come out of the other one.',
    lookBelt: d =>
      `<b>Conveyor belt.</b> Whoever stands still on it is carried one tile ${['up', 'right', 'down', 'left'][d]} every turn. Walking across is fine.`,
    lookTray: '<b>Hot tray.</b> Impassable. Knock monsters onto it with Catnip, or let a belt carry them.',
    lookCurl: f =>
      `<b>${nm(f.k)}, curled up.</b> Nothing hurts it now. Hit it next turn, when it uncurls. Health ${f.hp} of ${f.max}.`,
    lookNpc: n =>
      `<b>${FOLK[n.k][1]}.</b> ${n.done ? 'She has already helped you. Walk into her to say hello.' : 'Walk into her to talk.'}`,
    carryBook: 'You are carrying Mrs. Hoot’s overdue book.',
    lookLocked: '<b>Locked stairs.</b> Defeat the boss to open them.',
    lookMini: '<b>Locked stairs.</b> Defeat Lady Looking Glass to open them.',
    lookStairs: '<b>Stairs down.</b> Leads to the next floor. You recover 2 health.',
    // title and story
    sub: 'Nine Lives Below',
    tagline: 'One little witch. One mischievous cat. Nine lives. Endless trouble.',
    resume: p => (p.daily ? `Continue today's cellar, floor ${p.floor}` : `Continue on floor ${p.floor}`),
    abandon: 'Leave the cellar',
    cont: 'Continue',
    startOver: 'Start over',
    begin: 'Begin',
    keys: 'Arrows or WASD: move. 1, 2, 3: spells. 4: potion. 5: item. Space: wait. On a phone, tap the board in the direction you want to go.',
    intro:
      '<h2>The Forbidden Cellar</h2><p>Your name is Elisabeth, but everybody calls you the Little Witch: a witch in training with a very large hat. You live with Mama Witch, Nana Witch and Whiskers, and the house has three rules. Never mix potions without permission. Never feed magical creatures after midnight. <b>Never go into the cellar without permission.</b> You find the third rule particularly unfair.</p><p>Tonight Nana was making plum jam. Whiskers climbed the top shelf and, quite possibly by accident, knocked over an old jar. Out popped something small and purple with glowing eyes. It grabbed the <b>Family Grimoire</b>, giggled, and dived through the cellar door. Whiskers went after it.</p><p>You grab your broom. If you are quick, you can get the book back before Mama and Nana notice.</p><p class="say">“Nana said there was nothing interesting down here.”<br>“Nana has some explaining to do.”</p><p class="soft">Whiskers has nine lives. If it comes to that, he will spend one to bring you home.</p>',
    openDoor: 'Open the cellar door',
    // the kitchen
    bondHead: l => `Your bond with Whiskers: level ${l}`,
    bondText: (l, n) =>
      `${n ? `${meta.bond || 0} of ${n} to the next level. ` : 'The highest level. '}It grows with every floor and every monster he defeats.${l ? ' Choose what he is like. You can change it here any time. He was like this anyway.' : ' At level 1 you choose what he is like.'}`,
    chosen: 'Chosen',
    learned: 'Learned',
    coins: n => `Your coins: <b>${n}</b>. Upgrades are permanent.`,
    backKitchen: 'Back to the kitchen',
    mamaT: 'Mama Witch',
    mamaInfo:
      'Mama Witch sells things that keep you safe: a sturdy hat for more health, and healing potions for your bag.',
    nanaT: 'Nana Witch',
    nanaInfo: 'Nana Witch sells things that hit harder: her iron-bound broom, and moonlight for a quicker Flame.',
    grimLearn: 'Practise from the Grimoire, and every attempt starts a little wiser.',
    livesBox: (n, nights) =>
      `Lives left: <b>${n} of 9</b>. ${nights > 1 ? 'A new moon has given him nine more before. He will not explain how.' : 'When they run out, a new moon gives him nine more.'}`,
    pet: 'Pet Whiskers',
    bestiary: 'The bestiary',
    bestiaryInfo: (a, b) => `Everything you have met in the cellar. ${a} of ${b}.`,
    notMet: 'Not met yet.',
    trophyT: 'The trophy shelf',
    trophyInfo: 'Things brought home from the cellar. They show up in the kitchen too.',
    grimJar:
      'Grimble, back in his old jam jar on the top shelf. Every morning he presses his nose to the glass. Perhaps there is another way.',
    emptySpot: 'An empty spot',
    forEnd: 'Something for the very end of the cellar.',
    forBoss: 'Waiting for a boss.',
    fireT: 'By the fire',
    fireSub: 'The family tells stories here. New ones turn up as you find more of the Grimoire.',
    moreStories: 'More stories once you have found more pages.',
    tableT: 'The kitchen table',
    tableSub: "Tea, biscuits and a notice board covered in Mama's lists.",
    notice: 'The notice board',
    noticeText: (m, seen) =>
      `Deepest floor: <b>${m.best}</b> of 9. Times Whiskers brought you home: <b>${m.deaths}</b>. Grimble caught: <b>${m.wins}</b> ${m.wins === 1 ? 'time' : 'times'}.<br>Cellar rooms seen: <b>${seen} of ${Object.keys(ROOMS).length}</b>. Grimoire pages: <b>${m.pages || 0} of ${DIARY}</b>.${m.lastDaily ? `<br>Daily Cellar: best ${m.dailyBest > 9 ? 'caught Grimble' : 'floor ' + m.dailyBest}, streak ${m.streak || 0}.` : ''}`,
    endings: 'Endings',
    endingsHint: 'Gentle magic, mighty magic, or a bit of both: the charms and hexes you pick decide how it ends.',
    doorT: 'The cellar door',
    doorSub: 'The door is not locked. It has never been locked. That is somehow worse.',
    doorInfo:
      'Every time someone opens it, the cellar rearranges itself: nine floors, five rooms to explore, three bosses and Grimble at the bottom.',
    goDown: 'Go down to the cellar',
    dailyResult: "Today's cellar: your result",
    dailySame: "Today's cellar: the same for everybody",
    dailyT: "Today's cellar",
    homeAgain: 'Home again',
    kitchenT: 'The kitchen',
    deadInfo: n =>
      `Whiskers spent one of his lives to bring you home. You keep your coins, and you start a little stronger: +${n} health.`,
    hubInfo: 'Warm, safe and smelling of plum jam. Click on someone or something.',
    kitchenAlt:
      "The witches' kitchen: a fireplace, shelves of jam, a cauldron, a table set for tea and the door to the cellar.",
    // the Grimoire
    grimoireT: 'The Family Grimoire',
    noPages: 'No pages yet. Grimble dropped them all over the cellar, because of course he did.',
    missing: n => `${n} still missing. They turn up in any room you explore.`,
    closeBook: 'Close the book',
    pageT: 'A page of the Grimoire',
    pageN: (n, all) => `Page ${n} of ${all}. You can read them again in the kitchen.`,
    lookCatBtn: 'Look at Whiskers',
    keepSafe: 'Keep it safe',
    // the Daily Cellar
    share: r =>
      `Witch & Whiskers · Daily Cellar ${r.day}\n${routeOf(r)}\n${r.won ? `💜 Grimble caught! ${ENDN[r.end] || ''}` : `🐾 Floor ${r.floor} of 9`} · ${pl(r.turns, 'turn')}\n${PLAY_URL}`,
    dailyIntro: () =>
      `<h2>Today's cellar</h2><p>Today everybody gets the same cellar: the same nine rooms, the same monsters in the same places. Find out how deep you get, then compare with your friends.</p><p class="soft">You go down as you were on your very first night: <b>${DAILY_HP} health</b>, no upgrades, no skills from home, and a Whiskers who has not picked a character yet. <b>One try.</b> If it goes wrong, he brings you home without spending one of his lives. Coins and Grimoire pages you find are yours to keep.</p>`,
    dailyGo: 'Go down',
    notToday: 'Not today',
    route: 'Your route',
    dailyLine: (r, streak) =>
      `${r.won ? `<b>You caught Grimble</b> in ${pl(r.turns, 'turn')}. ${ENDN[r.end] || ''}.` : `<b>Floor ${r.floor} of 9</b> in ${pl(r.turns, 'turn')}.`} ${streak > 1 ? `Daily streak: <b>${streak} days</b>.` : ''}`,
    resultAria: 'Your result, ready to share',
    copy: 'Copy my result',
    midnight: 'A new cellar opens at midnight.',
    copied: 'Copied. Paste it anywhere.',
    dailyDoneT: "Today's cellar: done!",
    dailyCarry:
      'Whiskers carries you up the stairs. This one does not count against his nine lives: it was only practice, he says, looking away.',
    // in the cellar
    swapT: 'Swap it?',
    swapInfo: q => `You can ${q === 'active' ? 'carry one thing to use' : 'wear one special thing'} at a time.`,
    onFloorCard: 'On the floor',
    youHave: 'You have',
    takeNew: 'Take the new one',
    keepOld: 'Keep the old one',
    floorOf: (n, all) => `Floor ${n} of ${all}.`,
    catchHim: 'Catch him',
    raiseBroom: 'Raise your broom',
    eventStats: (h, m, p, c) => `Health <b>${h} / ${m}</b>. Potions <b>${p}</b>. Coins <b>${c}</b>.`,
    goStairs: 'Go down the stairs',
    noThanks: 'No, thank you',
    no: o =>
      o.done
        ? o.a === 'map' || o.a === 'gamble'
          ? 'Done'
          : 'Bought'
        : o.c > meta.coins
          ? 'Not enough coins'
          : o.a === 'feather'
            ? 'No potions'
            : o.a === 'rest' || o.a === 'song'
              ? 'Health is full'
              : 'Not possible',
    chooseSkill: 'Choose a skill',
    chooseInfo:
      'Charms protect, hexes destroy. Picking one side of a spell closes the other side until this attempt ends.',
    stairsOpen: 'The stairs down are open.',
    goOn: 'Go on',
    winStats: (c, h, d, n, e, pages) =>
      `Charms <b>${c}</b>, hexes <b>${h}</b>. Times Whiskers brought you home <b>${d}</b>. Endings found: <b>${n} of 4</b>.${n < 4 ? ' The magic you choose decides how it ends.' : ''}${e === 'wise' && pages < DIARY ? ` There is a different ending for balanced magic once you have the whole Grimoire (${pages} of ${DIARY} pages).` : ''}`,
    wipeT: 'Start over?',
    wipeInfo: 'You will lose your coins, upgrades and all rebirths.',
    noBack: 'No, go back',
    yesErase: 'Yes, erase progress',
    // how to play: five basics, the rest folded away
    howT: 'How to play',
    basics: 'The basics',
    how: li => `${li('stairs_down', '<b>Goal.</b> Find the stairs and go down nine floors. On floors 3, 5 and 7 a boss guards them. Grimble waits on floor 9.')}
${li('elis_walk', '<b>Turns.</b> You act once, then Whiskers, then the monsters. Nothing moves while you think. Walk into a monster to hit it.')}
${li('grimble', '<b>Red tiles.</b> They will be hit right after your next move. Step off them.')}
${li('cat_walk', '<b>Whiskers.</b> He moves and fights by himself. The icon over his head shows what he is up to.')}
${li('purple_flame', '<b>Spells (1, 2, 3).</b> Flame, Swap and Catnip. After casting, a spell needs a few turns to recharge.')}`,
    more: [
      [
        'The cellar',
        li => `${li('jam_jar', '<b>Rooms.</b> The cellar rearranges itself every time. Each expedition visits 9 of ${Object.keys(ROOMS).length} rooms, each with its own tricks.')}
${li('tile_lava', '<b>Lava.</b> Nobody walks in. Monsters knocked into it burn up. Bosses are too heavy to knock back.')}
${li('tile_water', '<b>Water.</b> Nobody crosses it without duck boots. Monsters knocked into it are stunned.')}
${li('kevin', '<b>Jam.</b> Sticky. Monsters that walk or are knocked into it get stuck. You do not.')}
${li('sack', '<b>Jars and baskets.</b> Walk into them to break them: coins, potions, fish, or sometimes a monster.')}
${li('bomb', '<b>Bomb.</b> Walk into it to knock it up to 3 tiles away and light it. It explodes after your next move: 5 damage to monsters, 3 to you.')}
${li('toy_block', '<b>Toy blocks.</b> In the playroom. Walk into one to push it: it fills lava and water and bonks monsters for 3.')}
${li('socks', '<b>Soap, chutes and belts.</b> Soap makes you slide to the far side, a laundry chute drops you out of the other one, and a belt carries whoever stands still on it.')}
${li('owl', '<b>Friends.</b> Mrs. Hoot in the library and Great-Grandma Agatha in the candle cave each help you once, and somewhere a little lost dog is missing his bone. Walk into them to talk.')}
${li('socks', '<b>Something to wear.</b> One slot. It always works: socks against webs, boots for water, slippers for lava and more.')}
${li('watch', '<b>Something to use (5).</b> One slot. Turn back time, send a monster a love letter, drink cocoa. Recharges slowly.')}
${li('spellbook', '<b>Magic pages.</b> Gold pages teach a charm, red pages teach a hex.')}
${li('grimoire', '<b>Grimoire pages.</b> Nine of them, in any room you explore. You keep them forever, and they explain a few things.')}`,
      ],
      [
        'Whiskers does what he wants',
        li => `${li('cat_walk', '<b>Following.</b> No prey nearby, so he stays close to you.')}
${li('sword', '<b>Sword: hunting.</b> He goes after mice, bats, spiders, slimes, goblins and bones.')}
${li('shield', '<b>Shield: scared.</b> He avoids big monsters and bosses.')}
${li('cat_sleeping', '<b>Zzz: napping.</b> He does nothing for a few turns, and does it well.')}
${li('fish', '<b>Fish: brave.</b> For 15 turns he attacks anything and hits harder.')}`,
      ],
      [
        'Your spells',
        li => `${li('purple_flame', '<b>Flame (1).</b> Burns the nearest enemy within 4 tiles.')}
${li('sparkle', '<b>Swap (2).</b> Trade places with Whiskers. Good for escaping.')}
${li('catnip', '<b>Catnip (3).</b> Whiskers leaps at the enemy nearest to you, whatever mood he is in, and knocks it back. He picks the side that sends the monster into lava, water, jam or a bomb.')}
${li('hourglass', 'After casting, a spell needs a few turns to recharge. The number on it shows how many.')}`,
      ],
      [
        'Charms and hexes',
        li => `${li('spellbook', '<b>Charms</b> are gentle magic: they heal, shield and help Whiskers. <b>Hexes</b> are mighty magic: they burn, stun and blast. Your broom, Flame, Swap and Catnip each have one of both, with two levels.')}
${li('elis_walk', 'You choose a side for each of them on its own, so a gentle Flame and a wild cat go together. Colours and clothes change with your magic, and so does the ending.')}`,
      ],
      [
        'When you are defeated',
        li =>
          li(
            'cat_token',
            'Whiskers spends one of his nine lives and brings you home to the kitchen. Skills you picked are gone, but you keep your coins, buy permanent upgrades and start with 1 more health. Your progress is saved after every move.',
          ),
      ],
    ],
    motionOn: 'Turn animations back on',
    motionOff: 'Reduce motion',
    backGame: 'Back to the game',
    gotIt: 'Got it',
  };
  const NAMES = {
    mouse: ['Mouse', 'Weak and jumpy. Mostly here for the jam.'],
    green_slime: [
      'Slime',
      'Moves every other turn, but keeps growing, so do not wait. Jam does not hold it. No hard feelings. No feelings at all.',
    ],
    small_bat: ['Bat', 'Flies unpredictably. Even the bat is surprised.'],
    red_spider: ['Spider', 'Its bite webs you, and you lose a turn. It thinks this is hugging.'],
    green_mushroom: ['Mushroom', 'Cannot move. Every few turns it sneezes spores on the red tiles.'],
    skeleton: ['Skeleton', 'Gets up once after it falls. Step on the bones to scatter them.'],
    mimic_book: [
      'Hungry book',
      'Looks like a normal book until you come close. Paper burns: Flame does 1 more. Has read many people.',
    ],
    will_o_wisp: [
      "Will-o'-wisp",
      'Throws fire in a straight line: leave the red tiles. It is made of fire, so Flame does 1 less. Use your broom or Whiskers.',
    ],
    armored_spider: [
      'Armoured spider',
      'Great-Grandma Agatha knitted the sweater, and it takes 2 off every hit. Flame burns it off.',
    ],
    grumpy_jam: [
      'Grumpy Jam',
      'Splashes sticky jam on the red tiles around it, and never gets stuck itself. Has been angry since someone labelled him strawberry.',
    ],
    sock_goblin: [
      'Sock Goblin',
      'Hits nobody. Steals your coins instead and runs. Catch him within 6 turns to get them back.',
    ],
    dust_bunny: [
      'Dust Bunny',
      "One of Mother Fluff's many children. Splits into two little ones when it falls, unless you have a feather duster.",
    ],
    dust_puff: ['Little dust bunny', 'Half a dust bunny. Twice as surprised. One hit is enough.'],
    alarm_clock: [
      'Alarm Clock',
      'Counts down from 5 and rings: then all the other monsters hurry for 3 turns and everybody wakes up. Hit it to make it snooze.',
    ],
    sheep: [
      'Counting Sheep',
      'Does no damage. Jumps over you and counts: at three you fall asleep and lose a turn. Whiskers falls asleep at one. Defeat one to start the count again.',
    ],
    cupcake: [
      'Union Cupcake',
      'Leader of the cupcake union. Monsters next to it take 1 less from every hit. Knock them apart or defeat it first. Leaves a snack.',
    ],
    towel_ghost: ['Towel Ghost', 'Shy. After a hit it hides its face for 2 turns and backs away.'],
    angry_teapot: [
      'Angry Teapot',
      'Cannot walk. Blows steam along a straight line: the red tiles. Permanently annoyed.',
    ],
    pot_crab: [
      'Pot Crab',
      'Its pot blocks 2 of the first two hits. Knock it back with Catnip or a bomb to flip it: stuck for 3 turns and takes 2 more. A tin opener works too.',
    ],
    snapdragon: [
      'Snapdragon',
      "One of Nana's plants. Cannot walk, but bites anything that stands next to it, cats included.",
    ],
    mirror_witch: ['Mirror Witch', 'A silly reflection. Copies every step you take, mirrored left to right.'],
    kevin: ['Kevin', 'A small slime with a bow tie. All of them are called Kevin.'],
    slime_king: ['King Jellybelly', 'A very proud slime with a very small crown. Makes a new Kevin every few turns.'],
    spider_queen: ['Queen Silka', 'Runs a tailoring business. Throws webs at the red tiles. Mind the curtains.'],
    skeleton_king: [
      'King Rattlebones',
      "Owns everything lost in the house, he says. Charges along the red line, calls two skeletons when hurt. Wears Nana's slippers.",
    ],
    patchwork: [
      'Professor Patchwork',
      'A giant teddy bear sewn together from failed experiments. Changes his tricks twice during the fight.',
    ],
    mother_fluff: [
      'Mother Fluff',
      'The oldest dust ball under the big bed, with a bow. Sneezes dust at the red tiles. When hurt, two of her dust bunnies jump off her and she gets smaller.',
    ],
    lady_grey: [
      'Lady Earl Grey',
      'A very proper porcelain teapot. Pours hot tea in four straight lines, calls two teacups when half empty, and pours faster once her knight falls.',
    ],
    sir_kettle: [
      'Sir Kettle',
      "Lady Earl Grey's loyal knight. His pot-lid shield takes 2 off every hit. Charges along the red line, then is out of breath for 2 turns: no shield, and every hit does 2 more.",
    ],
    teacup: ['Teacup', "One of Lady Earl Grey's cups. Small, rude and chipped."],
    looking_glass: [
      'Lady Looking Glass',
      "A very vain mirror. Hits 1 harder while a will-o'-wisp lives, and her mirror shield halves spell damage. Drops magic shards on the red tiles, swaps you and Whiskers, and now and then forgets the fight to admire herself.",
    ],
    heal_wisp: [
      "Heal-o'-wisp",
      "The will-o'-wisp's green cousin. Never attacks: every third turn it mends the most hurt monster nearby, so defeat it first. Flame does 1 less.",
    ],
    sock_serpent: [
      'Sock Serpent',
      'Sewn from odd socks. Bites from two tiles away along a straight line. A hit of 3 or more ties it in a knot for a turn.',
    ],
    baron: [
      'Baron Von Wardrobe',
      'A grand old wardrobe with a monocle, who keeps every missing sock. Throws socks along the diagonals and hangers along straight lines, calls sock goblins and sock serpents (never more than 3), and his drawer pins you like a web. Below 40% health the whole laundry comes out at once.',
    ],
    storm_cloud: [
      'Storm Cloud',
      'A grumpy little cloud. Marks the tile you stand on, and lightning strikes it next turn. Flies over lava and water.',
    ],
    flying_book: [
      'Flying Book',
      'The same book, but with ambitions. Swoops in, bites once and flutters out of reach for 2 turns, over lava and water too. Paper burns: Flame does 1 more.',
    ],
    grimble: [
      'Grimble',
      'The Lord of Mischief. Blinks around, burns the red tiles and borrows a trick from every boss you met on the way.',
    ],
    storm: ['Lightning', 'Bottled weather, unbottled.'],
    hedgehog: [
      'Hedgehog',
      'Curls up into a prickly ball every other turn. Nothing hurts it then: hit it when it uncurls. Lives only in the garden.',
    ],
    gold_mouse: [
      'Golden mouse',
      'Very rare. Runs away and slips back into its hole after 10 turns. Corner it for 12 coins.',
    ],
  };
  // Friends who live in a room: sprite and name
  const FOLK = { owl: ['owl', 'Mrs. Hoot, the librarian'], agatha: ['ancestor_act', 'Great-Grandma Agatha'] };
  const SPR = { snapdragon: 'red_mushroom', mirror_witch: 'elis_walk', gold_mouse: 'mouse' };
  const sk = k => (k === 'snapdragon' && F.snapdragon ? k : SPR[k] || k); // the drawn snapdragon (tools/drawn.py); the red mushroom only if it is missing
  const PROPER = [
    'slime_king',
    'spider_queen',
    'skeleton_king',
    'patchwork',
    'grimble',
    'kevin',
    'mother_fluff',
    'lady_grey',
    'sir_kettle',
    'looking_glass',
    'baron',
  ];
  const nm = k => NAMES[k][0];
  const the = k => (k === 'bomb' ? 'the bomb' : PROPER.includes(k) ? nm(k) : 'the ' + nm(k).toLowerCase());
  // pl(3,'coin'): '3 coins'. Polish has three forms (1 moneta, 2 monety, 5 monet); PF holds them, filled by pl.js.
  const PF = {},
    pl = (n, w) => {
      const f = PF[w];
      if (!f) return n + ' ' + w + (n === 1 ? '' : 's');
      const t = n % 10,
        h = n % 100;
      return n + ' ' + (n === 1 ? f[0] : t > 1 && t < 5 && (h < 12 || h > 14) ? f[1] : f[2]);
    };
  const The = k => the(k).replace(/^the/, 'The');
  const SRC = {
    broom: 'Your broom',
    fire: 'Flame',
    cat: 'Whiskers',
    trade: 'Trick swap',
    burn: 'Fire',
    thorns: 'Your thorned dress',
    bomb: 'The blast',
    ally: 'Your new friend',
    storm: 'Lightning',
    toy: 'A toy block',
    duster: 'The feather duster',
  };
  const SAY = {
    stun: k => `${The(k)} sees little stars and is stunned for 2 turns.`,
    rage: n => `Battle broom: your broom now hits ${n} harder.`,
    spread: k => `The fire jumps to ${the(k)}.`,
    shield: () => 'Your magic shield takes the hit. No damage.',
    guard: () => 'A magic shield surrounds you. It stops the next hit.',
    ignite: k => `${The(k)} is on fire and not happy about it.`,
    trade: k => `Cruel trade: you and ${the(k)} swap places.`,
    loyal: n => `Whiskers feels appreciated. He stays brave for ${n} turns.`,
    feral: () => 'Whiskers runs off into the dark to be wild for a few turns.',
    melt: ([k, c]) => `${The(k)} falls into the lava. Bloop. You get ${pl(c, 'coin')}.`,
    soak: k => `${The(k)} lands in the water and is stunned for 2 turns.`,
    douse: () => 'The water puts the magic fire out. You are unharmed, and very clean.',
    fuse: () => 'A bomb is lit! It explodes after your next move. Get off the red tiles!',
    boom: () => 'The bomb explodes!',
    kickbomb: () => 'You knock the bomb away with your broom. Witches do not do this in the brochure.',
    fizzle: () => 'The bomb lands in the water and goes out, embarrassed.',
    purr: () => 'Whiskers purrs in his sleep and heals you for 1.',
    loot: n => `Whiskers brought you ${pl(n, 'coin')}. Do not ask.`,
    lootpot: () => 'Whiskers also stole a potion for you.',
    hit: o =>
      `${SRC[o.src]} hits ${the(o.k)} for <b>${o.n}</b>` +
      (o.armour
        ? o.k === 'sir_kettle'
          ? ` (his pot-lid shield blocked ${o.armour})`
          : o.k === 'looking_glass'
            ? ` (her mirror shield turned away ${o.armour})`
            : o.by === 'wisp'
              ? ' (fire hardly bothers a wisp)'
              : o.by === 'union'
                ? ` (the cupcake union took ${o.armour} of it)`
                : ` (${o.by === 'sweater' ? 'its sweater' : 'its pot'} blocked ${o.armour})`
        : '') +
      (o.extra
        ? o.by === 'paper'
          ? ` (+${o.extra}: paper burns well)`
          : ` (+${o.extra}: it cannot defend itself)`
        : '') +
      (o.left ? `, ${o.left} health left.` : '.'),
    kill: ([k, c]) => `${The(k)} is defeated.` + (c ? ` You get ${pl(c, 'coin')}.` : ''),
    bones: () => 'The skeleton falls apart, but it will get up again in 4 turns. Step on the bones to stop it.',
    ward: () => 'Your amulet blocks the blow completely.',
    ouch: ([k, n]) => `${The(k)} hits you for <b>${n}</b>.`,
    spell: ([k, n]) => `You stood on a red tile: ${the(k)} hits you for <b>${n}</b>.`,
    aim: ([k, n]) => `${The(k)} takes aim. Red tiles will be hit next turn for ${n}. Step off them!`,
    bonecat: () => 'Whiskers steals a bone. That skeleton stays down for good.',
    bonekick: () => 'You scatter the bones. That skeleton stays down for good.',
    locked: () => 'The stairs are locked. Defeat the boss to open them.',
    pot: () => 'You drink a potion and recover up to 6 health. Strawberry.',
    fire: () => 'You cast Flame.',
    swap: () => 'You cast Swap: you and Whiskers trade places. He was comfortable there.',
    nip: k => `You throw Catnip: Whiskers leaps at ${the(k)} and knocks it back.`,
    gold: n => `You pick up ${pl(n, 'coin')}.`,
    chest: n => `You open a chest: ${pl(n, 'coin')} and a smell of old socks.`,
    potion: () => 'You find a potion. Press 4 to drink it.',
    fish: () => 'Whiskers eats the fish. For 15 turns he fears nothing, never naps and hits 1 harder.',
    web: () => 'You are caught in a web and lose your next turn.',
    catback: () => 'Whiskers is back, as if nothing happened.',
    nap: () => 'Whiskers curls up for a nap, right here, right now. Swap or Catnip wakes him.',
    rise: () => 'The bones pull together and the skeleton stands up again.',
    mimic: () => 'That book has teeth! It was a monster all along.',
    split: () => 'The Slime King splits off a small slime. “Go, Kevin!”',
    call: () => "The Shadow calls will-o'-wisps to help.",
    sulk: k => `${The(k)} swats Whiskers. Offended, he leaves for 6 turns. Catnip brings him back at once.`,
    rewind: () => 'Tick, tock, tick. You are back where you were 3 turns ago. Whiskers noticed.',
    cocoa: () => 'You drink a cup of cocoa in the middle of a fight. Heals up to 4.',
    globe: n => `You shake the snow globe. ${pl(n, 'monster')} ${n === 1 ? 'freezes' : 'freeze'} in place.`,
    love: k => `${The(k)} reads your letter twice and blushes. It fights for you for 12 turns.`,
    unlove: k => `${The(k)} needs some space. It is an enemy again.`,
    turnip: k => `Poof! ${The(k)} is now a turnip.`,
    eat: () => 'You eat the turnip and heal 2. Best not to think about it.',
    page: k =>
      `The page glows. You learn <b>${BN[k][1]}</b>${on(k) > 1 ? ', level 2' : ''}: ${on(k) > 1 ? BN[k][3] : BN[k][2]}.`,
    oldpage: n => `You already know this page by heart. You sell it to yourself for ${pl(n, 'coin')}.`,
    found: t => `You found <b>${T[t][1]}</b>. ${T[t][2]}.`,
    bell: k => `${The(k)} swats Whiskers. His little bell jingles. He stays, out of spite.`,
  };
  const roomName = k => (RM[k] ? RM[k].n : 'the cellar');
  Object.assign(SAY, {
    split: () => 'King Jellybelly wobbles and a new slime pops out. “Go, Kevin!”',
    call: () => "Grimble whistles. Will-o'-wisps come to help him.",
    sockweb: () => 'The web slides off your wool socks. Thank you, Nana.',
    potoff: () => "Clang! The Pot Crab's pot falls off. Now it is just a crab.",
    shy: () => 'The Towel Ghost hides its face in its towel and backs away, embarrassed.',
    puffs: () => 'The Dust Bunny falls apart into two little, very surprised dust bunnies.',
    sockback: n => `You get your ${pl(n, 'coin')} back from the goblin's sack, plus a sock.`,
    steal: n => `The Sock Goblin snatches <b>${pl(n, 'coin')}</b> and runs! Catch him within 6 turns.`,
    stealsock: () => 'The Sock Goblin finds no coins, so he steals one of your socks. You have others.',
    goblinaway: n => `The Sock Goblin escapes into a laundry basket with your ${pl(n, 'coin')}. Gone.`,
    boxpop: () => 'Something jumps out of it!',
    boxgold: () => 'You break it open. Coins fall out.',
    boxpot: () => 'You break it open. There is a potion inside, still cold.',
    boxfish: () => 'You break it open. A fish! Whiskers is suddenly very interested.',
    boxdust: () => 'You break it open. Only dust. Whiskers is disappointed in you.',
    candle: () => 'You light the candle. In its light you spot something on the floor.',
    flip: () => 'The Pot Crab flips onto its back! Stuck for 3 turns, and every hit does 2 more.',
    unflip: () => 'The Pot Crab rolls back onto its feet, very offended.',
    stuck: k => `${The(k)} lands in the jam and is stuck for 2 turns.`,
    snack: r =>
      ({
        mushrooms: 'You eat a glowing mushroom. Heals 2. Your ears tingle.',
        bakery: 'You eat a cupcake that did not run away fast enough. Heals 2.',
        moon: 'You step into a moonbeam. It feels like a warm blanket. Heals 2.',
      })[r] || 'You eat a snack. Heals 2.',
    cats: () => 'Cats everywhere, all very busy. Whiskers refuses to comment for legal reasons. Your bond grows by 5.',
    lull: () => "The bard's ballad has reached the boss first. It is still sniffling: stunned for 3 turns.",
    storm: () => 'Thunder rumbles in a bottle. Lightning will strike the red tiles next turn, monsters too.',
    tick: () => 'All the clocks strike at once. Every monster freezes for a turn, and your spells recharge a little.',
    raise: () => 'King Rattlebones claps twice. Two skeletons get up to help him.',
    fluffsplit: () =>
      'Mother Fluff shakes herself. Two dust bunnies, her children, tumble out of her, and she gets a little smaller.',
    sweater: f =>
      f
        ? "The spider's sweater goes up in smoke. Now every hit counts."
        : "Snip! The tin opener finds the right thread and the spider's sweater unravels. Now every hit counts.",
    snooze: () => 'You hit the snooze button. The alarm clock starts counting from 5 again.',
    ring: () => 'RRRING! Everybody is awake, and everybody is in a hurry: monsters take two steps a turn for 3 turns.',
    sheep: n =>
      [
        '',
        '“One,” says the sheep, and jumps over you.',
        '“Two,” says the sheep. You yawn. One more and you are asleep!',
        '“Three.” Your eyes close all by themselves...',
      ][n],
    nod: () => 'You nod off and lose a turn. It was a very nice dream.',
    awake: () => 'One sheep fewer. The counting starts again from the beginning.',
    sheepcat: () => 'A sheep jumps over Whiskers. He is asleep before it lands.',
    herd: () => 'Daffy barks once. The sheep line up and forget what they were counting.',
    duster: n =>
      `You wave the feather duster. ${n === 1 ? 'One monster gets' : n + ' monsters get'} swept off ${n === 1 ? 'its' : 'their'} feet.`,
    shh: () => '“SHHH!” says Mrs. Hoot. Every book in the room goes quiet at once.',
    knitfriends: () =>
      "The armoured spiders recognise Great-Grandma's knitting: it is their sweater pattern! They are on your side for 20 turns.",
    sneeze: ([k, n]) =>
      `${The(k)} takes a big, ticklish breath. A dusty sneeze will hit the red tiles next turn for <b>${n}</b>.`,
    pour: ([k, n]) => `${The(k)} tips forward. Hot tea will splash on the red tiles next turn for <b>${n}</b>.`,
    cups: () => '“Cups! To me!” Two teacups hop off the table to help Lady Earl Grey.',
    kcharge: ([k, n]) =>
      `Sir Kettle lowers his visor and points his spoon. He will charge along the red line next turn for <b>${n}</b>!`,
    kettletired: () =>
      'Sir Kettle has run out of steam. He is out of breath for 2 turns: no shield, and every hit does 2 more!',
    kettleup: () => 'Sir Kettle has caught his breath and raises his shield again.',
    minilocked: () =>
      'The stairs are locked. Lady Looking Glass will not let anybody leave until she has been properly admired. Defeat her to open them.',
    knot: () => 'The sock serpent ties itself in a knot! It loses a turn.',
    glassdown: () =>
      'Lady Looking Glass cracks right across and goes quiet. Her wisps fly away and the stairs open. You take the little golden mirror home for the kitchen.',
    mend: ([k, n]) => `The heal-o'-wisp mends ${the(k)}: +${n} health.`,
    vanity: () => 'Lady Looking Glass stops to admire herself. She forgets to do anything else this turn.',
    mirrorswap: () => 'Lady Looking Glass flashes purple. You and Whiskers swap places!',
    shatter: ([k, n]) =>
      `${The(k)} cracks her glass on purpose. Magic shards will fall on the red tiles next turn for <b>${n}</b>. Step out of the X!`,
    baron2: () =>
      'Baron Von Wardrobe flings his doors open. “GOBLINS! SERPENTS! To me!” He will call helpers now, but never more than 3.',
    baron3: () =>
      'Baron Von Wardrobe bursts at the hinges. Laundry disaster! Clothes will rain down all around you, but one tile next to you always stays clear.',
    barrage: ([k, n]) =>
      `${The(k)} winds up a handful of rolled socks. They will fly along the diagonals next turn for <b>${n}</b>.`,
    hanger: ([k, n]) =>
      `${The(k)} takes aim with a coat hanger. It will fly along the red line next turn for <b>${n}</b>!`,
    drawer: () =>
      "The Baron's bottom drawer rattles. Next turn it shoots out over the red tiles: it hurts only 1, but it pins you like a web.",
    goblincall: () => '“Goblin! Fetch!” A sock goblin climbs out of the wardrobe.',
    serpentcall: () => '“Unmatched pair, to me!” A sock serpent slithers out of a sock pile.',
    laundry: ([k, n]) =>
      `Laundry disaster! Clothes will rain on the red tiles next turn for <b>${n}</b>. Find the clear tile next to you.`,
    kettleko: () =>
      'Sir Kettle falls over with a clang. He is just a kettle now. Lady Earl Grey boils with fury: she pours every other turn from now on!',
    zap: ([k, n]) =>
      `${The(k)} rumbles over your head. Lightning will strike the red tile next turn for <b>${n}</b>. Step off it!`,
    patch2: () => 'Professor Patchwork unscrews his arm and screws on a toy-making arm. “Experiment two!”',
    patch3: () => 'Professor Patchwork fits a spring to his feet. He will charge along red lines now.',
    toys: k =>
      k === 'grimble'
        ? 'Grimble giggles and sews a dust bunny together.'
        : 'Professor Patchwork sews a dust bunny together. It has opinions already.',
  });
  // short words that pop up on the board: text, p = over the witch, c = over the cat
  const POP = {
    guard: ['Shield!', 'p'],
    shield: ['Blocked!', 'p'],
    trade: ['Trick swap!', 'p'],
    rage: ['+1 broom', 'p'],
    purr: ['Purr', 'c'],
    douse: ['Safe!', 'p'],
    fire: ['Flame!', 'p'],
    swap: ['Swap!', 'p'],
    nip: ['Catnip!', 'c'],
    nap: ['Nap time', 'c'],
    sulk: ['Hmph!', 'c'],
    fish: ['Brave!', 'c'],
    web: ['Webbed!', 'p'],
    ward: ['Blocked!', 'p'],
    catback: ['Meow', 'c'],
    potion: ['+1 potion', 'p'],
    locked: ['Locked', 'p'],
    rewind: ['Tick tock', 'p'],
    cocoa: ['Slurp', 'p'],
    globe: ['Brrr!', 'p'],
    love: ['Aww', 'p'],
    turnip: ['Poof!', 'p'],
    eat: ['Crunch', 'p'],
    page: ['New magic!', 'p'],
    found: ['Ooh!', 'p'],
    sockweb: ['Nope', 'p'],
    bell: ['Jingle', 'c'],
  };
  Object.assign(POP, {
    minilocked: ['Locked', 'p'],
    mirrorswap: ['Swap!', 'p'],
    steal: ['Thief!', 'p'],
    sockback: ['+coins', 'p'],
    potoff: ['Clang!', 'p'],
    flip: ['Flip!', 'p'],
    shy: ['Eep!', 'p'],
    candle: ['Light!', 'p'],
    boxpop: ['Boo!', 'p'],
    boxfish: ['Fish!', 'c'],
    storm: ['Rumble', 'p'],
    tick: ['Tick!', 'p'],
    snack: ['Yum', 'p'],
    cats: ['Meow?', 'c'],
    snooze: ['Snooze!', 'p'],
    ring: ['RRRING!', 'p'],
    nod: ['Zzz', 'p'],
    awake: ['Awake!', 'p'],
    sheepcat: ['Zzz', 'c'],
    herd: ['Woof!', 'p'],
    duster: ['Swish!', 'p'],
    shh: ['Shhh!', 'p'],
    knitfriends: ['Friends!', 'p'],
    sweater: ['Unravelled!', 'p'],
  });
  const ITEM = {
    gold_coins: 'Coins. You keep them after death.',
    wooden_chest: 'A chest full of coins.',
    health_potion: 'A potion. Adds one to your bag.',
    fish: 'A fish. Walk over it to feed Whiskers: he becomes brave for 15 turns.',
    turnip: 'A turnip. It used to be someone. Heals 2.',
    charm_page: 'A glowing page. Teaches you a random charm.',
    hex_page: 'A page that whispers. Teaches you a random hex.',
    diary: 'A page of the Family Grimoire. Grimble dropped it.',
    snack: 'A snack. Walk over it to heal 2.',
    late_book: 'An overdue library book. Bring it to Mrs. Hoot.',
  };
  // [icon, name, what it does, a remark]. One thing to wear and one thing to use at a time.
  const T = {
    socks: ['socks', "Nana's wool socks", 'Spider webs no longer make you lose a turn', 'Itchy. Unstoppable.'],
    boots: [
      'boots',
      'Duck boots',
      'You can walk on water, where nobody can follow and magic fire cannot hurt you',
      'They quack a little. This is considered a feature.',
    ],
    slippers: [
      'slippers',
      'Toasty slippers',
      'You can walk across lava',
      'Tested by a dragon. The dragon kept a pair.',
    ],
    bell: [
      'bell',
      'Little bell',
      'Whiskers no longer runs off when a monster hits him',
      'He hates it. He will not take it off.',
    ],
    cosy: [
      'cosy',
      'Tea cosy hat',
      'You start every floor with a shield that stops one hit',
      'Keeps your head warm and mostly attached.',
    ],
    cheese: [
      'cheese',
      'Very old cheese',
      'Mice leave you alone unless you hit them first, and the golden mouse forgets to run away',
      'Possibly older than Nana. Nobody is brave enough to ask.',
    ],
    glasses: [
      'glasses',
      'Reading glasses',
      'Flame reaches 6 tiles instead of 4, and you can spot hungry books',
      'Also good for small print.',
    ],
    opener: [
      'opener',
      "Nana's tin opener",
      'Your broom goes straight through pots, pot lids and knitted sweaters, and nothing jumps out of the jars and boxes you open',
      "It opens anything. Once, by accident, the neighbours' car.",
    ],
    mitts: [
      'mitts',
      'Oven mitts',
      'Red tiles hurt you 1 less, but always at least 1',
      'Two left hands. Nana says that is the point.',
    ],
    letter: [
      'letter',
      'Love letter',
      'The nearest ordinary monster within 5 tiles fights for you for 12 turns',
      '“Do you like me? Tick yes or yes.”',
    ],
    watch: ['watch', 'Pocket watch', 'Goes back 3 turns: health, monsters, everything', 'It is always ten to tea.'],
    globe: [
      'globe',
      'Snow globe',
      'All monsters in sight freeze for 3 turns, bosses for 1',
      'Contains one very small, very confused village.',
    ],
    cocoa: ['cocoa', 'Endless cocoa', 'Heals you 4', 'With marshmallows. This is not negotiable.'],
    turnip: [
      'twand',
      'Turnip wand',
      'Turns the nearest ordinary monster within 5 tiles into a turnip. Eat it to heal 2',
      'It was supposed to make princes.',
    ],
    duster: [
      'duster',
      'Feather duster',
      'Sweeps every monster next to you two tiles away. Dust bunnies are simply gone, and Mother Fluff loses 5',
      'Mama approves. This worries you.',
    ],
  };
  // The look and words of each room: name, what you see coming in, floor, other floor, wall, colour (hue, saturation, light),
  // furniture for the solid blocks, the thing you break (box), and what bombs look like
  const RM = {
    pantry: {
      n: "Nana's Jam Pantry",
      i: 'Shelves of jam jars as far as you can see. Some of the jars are looking at you. Jars break when you walk into them.',
      f: 'stone_floor',
      a: 'cracked_stone_floor',
      w: 'wall_orange_brick',
      h: [330, 0.6, 0],
      props: ['barrel', 'crate', 'barrel', 'crate', 'sack'],
      box: 'jam_jar',
    },
    socks: {
      n: 'The Lost Socks Department',
      i: 'Every sock that ever vanished in the wash ends up here, in the keeping of the Baron, a grand old wardrobe. His goblins and serpents hide in the laundry baskets. Two laundry chutes are joined under the floor.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'brick_wall',
      h: [215, 0.5, 0],
      props: ['sack', 'crate', 'barrel', 'sack', 'crate'],
      box: 'sack',
    },
    playroom: {
      n: 'The Forgotten Playroom',
      i: "Old toys with Mama's and Nana's names on them. Walk into the letter blocks to push them about. One of the toy boxes is humming.",
      f: 'tile_stone',
      a: 'cracked_stone_floor',
      w: 'wall_orange_brick',
      h: [45, 0.35, 0.05],
      props: ['crate', 'bookshelf', 'barrel', 'crate', 'banner'],
      box: 'golden_chest',
    },
    mushrooms: {
      n: "Nana's Mushroom Nursery",
      i: 'The mushrooms here are taller than you. Some glow, some sneeze. The glowing ones heal.',
      f: 'tile_mossy_floor',
      a: 'tile_stone',
      w: 'wall_mossy_brick',
      h: [150, 0.9, 0],
      props: ['cauldron', 'barrel', 'alchemy_table', 'crate', 'barrel'],
    },
    garden: {
      n: 'The Hungry Garden',
      i: "Nana's plants have developed an appetite. Something in the corner just burped. Hedgehogs live here: every other turn they curl up.",
      f: 'tile_mossy_floor',
      a: 'stone_floor',
      w: 'wall_mossy_brick',
      h: [100, 1.1, 0],
      props: ['barrel', 'crate', 'cauldron', 'barrel', 'sack'],
    },
    bath: {
      n: 'The Frog Bathhouse',
      i: 'An old bathroom full of steam and spilt soap. The frogs left a note: “Back in five minutes. Do not touch the towels.” Soap is slippery.',
      f: 'tile_stone',
      a: 'tile_grate',
      w: 'brick_wall',
      h: [180, 0.7, 0.05],
      props: ['barrel', 'crate', 'barrel', 'cauldron', 'crate'],
    },
    library: {
      n: 'The Overdue Library',
      i: 'Every book Nana forgot to return is down here, and they have been counting the days. Mrs. Hoot, the librarian, is missing one of them, and she could make the rest behave. Book piles break open.',
      f: 'stone_floor',
      a: 'cracked_stone_floor',
      w: 'wall_red_brick',
      h: [20, 0.5, 0],
      props: ['bookshelf', 'bookshelf', 'candelabra', 'bookshelf', 'alchemy_table'],
      box: 'spellbook',
    },
    clocks: {
      n: 'The Clockwork Closet',
      i: 'Hundreds of broken clocks, all ticking at different speeds. Every sixth turn they agree, and everything stops. The alarm clocks do not agree: hit one to make it snooze.',
      f: 'tile_cracked',
      a: 'tile_stone',
      w: 'wall_orange_brick',
      h: [35, 0.4, 0],
      props: ['crate', 'candelabra', 'barrel', 'crate', 'bookshelf'],
    },
    mirrors: {
      n: 'The Hall of Silly Reflections',
      i: 'Mirrors everywhere. One of your reflections waves a little too late. It copies your steps, left to right.',
      mi: 'Mirrors everywhere, and every one of them is admiring the same golden mirror at the end of the hall.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'brick_wall',
      h: [260, 0.4, 0.08],
      props: ['candelabra', 'crate', 'banner', 'candelabra', 'barrel'],
    },
    lab: {
      n: "Mama's Old Potion Laboratory",
      i: "A sign on the door: MAMA'S LAB. KEEP OUT. THIS MEANS YOU, NANA. The handwriting is about nine years old.",
      f: 'tile_cracked',
      a: 'tile_stone',
      w: 'wall_mossy_brick',
      h: [290, 0.6, 0],
      props: ['alchemy_table', 'cauldron', 'alchemy_table', 'barrel', 'bookshelf'],
      box: 'magic_potion',
      bomb: 'poison_potion',
    },
    bakery: {
      n: 'The Unfinished Bakery',
      i: 'It smells wonderful. The cupcakes have formed a union. Members standing together are harder to hurt. Mind the hot trays: the conveyor belts carry whoever stands still towards them.',
      f: 'stone_floor',
      a: 'cracked_stone_floor',
      w: 'wall_orange_brick',
      h: [28, 0.8, 0.04],
      props: ['barrel', 'cauldron', 'crate', 'barrel', 'sack'],
      lava: 'Hot tray',
    },
    weather: {
      n: 'The Weather Cupboard',
      i: 'Nana keeps weather in bottles for later. Someone has taken the corks out. Every fourth turn, lightning.',
      f: 'tile_stone',
      a: 'tile_grate',
      w: 'brick_wall',
      h: [205, 0.3, -0.05],
      props: ['barrel', 'crate', 'barrel', 'crate', 'alchemy_table'],
    },
    candles: {
      n: 'The Cave of a Thousand Candles',
      i: 'It is very dark. Each candle holds a family memory. Walk into one to light it. Somebody is knitting in the dark, and the spiders are wearing it.',
      f: 'cracked_stone_floor',
      a: 'stone_floor',
      w: 'brick_wall',
      h: [30, 0.5, -0.1],
      props: ['candelabra', 'crate', 'barrel', 'candelabra', 'crate'],
      box: 'candle',
    },
    moon: {
      n: "The Moon's Bedroom",
      i: 'Shh. The moon sleeps here while the sun is out. Moonbeams on the floor heal you. The sheep are on duty: do not let them count to three.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'wall_red_brick',
      h: [235, 0.6, -0.05],
      props: ['bed', 'candelabra', 'bookshelf', 'bed', 'crate'],
    },
    cats: {
      n: 'The Secret Kingdom of Cats',
      i: 'A whole kingdom, known only to cats. A sign says: NO DOGS. NO BATHS. FISH ON FRIDAYS.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'wall_orange_brick',
      h: [45, 0.9, 0.05],
      props: ['barrel', 'sack', 'banner', 'crate', 'barrel'],
    },
    sticky: {
      n: 'The Sticky Kingdom',
      i: 'A whole kingdom made of jam. The throne is wobbling.',
      f: 'stone_floor',
      a: 'cracked_stone_floor',
      w: 'wall_mossy_brick',
      h: [300, 0.8, 0],
      props: ['barrel', 'crate', 'barrel', 'crate', 'barrel'],
    },
    silken: {
      n: 'The Silken Palace',
      i: 'Curtains, curtains, curtains. All handmade. Please wipe your feet.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'wall_red_brick',
      h: [320, 0.5, 0.06],
      props: ['banner', 'candelabra', 'bookshelf', 'banner', 'crate'],
    },
    lostfound: {
      n: 'The Royal Lost and Found',
      i: 'Umbrellas, keys, one roller skate, and a throne made of things people swear they put somewhere safe.',
      f: 'tile_cracked',
      a: 'stone_floor',
      w: 'brick_wall',
      h: [40, 0.3, 0],
      props: ['crate', 'sack', 'barrel', 'bookshelf', 'sack'],
    },
    underbed: {
      n: 'Under the Big Bed',
      i: 'Slippers, lost buttons and fifty years of dust. The dust has organised itself.',
      f: 'tile_stone',
      a: 'stone_floor',
      w: 'wall_mossy_brick',
      h: [30, 0.25, -0.06],
      props: ['sack', 'crate', 'bookshelf', 'sack', 'barrel'],
    },
    teaparty: {
      n: 'The Tea Party That Never Ended',
      i: 'A very long table, very cold scones, and a very proper teapot who has been waiting for guests since before Nana was born.',
      f: 'stone_floor',
      a: 'tile_stone',
      w: 'wall_red_brick',
      h: [210, 0.4, 0.04],
      props: ['candelabra', 'banner', 'crate', 'candelabra', 'barrel'],
    },
    badideas: {
      n: 'The Room of Very Bad Ideas',
      i: 'Every experiment that went wrong ends up here. One of them is a very large teddy bear.',
      f: 'tile_grate',
      a: 'tile_cracked',
      w: 'wall_red_brick',
      h: [15, 0.6, 0],
      props: ['alchemy_table', 'cauldron', 'crate', 'alchemy_table', 'barrel'],
    },
    heart: {
      n: 'The Heart Beneath the House',
      i: 'The oldest room of all. The walls hum. Somewhere in the dark, Grimble giggles.',
      f: 'tile_stone',
      a: 'tile_cracked',
      w: 'wall_red_brick',
      h: [265, 0.9, -0.04],
      props: ['candelabra', 'bookshelf', 'candelabra', 'bookshelf', 'banner'],
    },
    kitchen: { n: 'The kitchen', i: '' },
  };
  // Whiskers has opinions
  const CHAT = [
    'Whiskers inspects a brick. The brick passes.',
    'Whiskers walks ahead as if this was all his idea.',
    'Whiskers sneezes. Somewhere in the dark, a spider says “bless you”.',
    'Whiskers stops to wash one paw. Just the one.',
    'Whiskers looks at you. He knows you talk to the broom.',
    'From far below you hear giggling. It is Grimble. It is definitely Grimble.',
    'Whiskers pushes a pebble off a ledge. Justice.',
    'It smells of plum jam down here. It always has.',
    'Whiskers accepts no responsibility for recent events.',
    'Your broom leaves a clean stripe on the floor. Mama would be proud. Mama must never know.',
    'Whiskers has decided that this is your problem.',
    "A sign on the wall says: “No running. No cursing. Tea at four.” It is Nana's handwriting.",
    'Whiskers refuses to comment without his lawyer.',
    "You find a hair clip in Mama's colours. Mama was definitely down here once.",
    'A torn page flutters past. It says “Grimble likes:” and then nothing. Rude.',
    'Whiskers has redistributed the available resources.',
  ];
  const LOWCHAT = [
    'Whiskers counts his lives, then looks at yours. He frowns.',
    'Whiskers sits on your foot. It is either love or a hint about potions.',
    'Whiskers would like to point out that there is a potion for this sort of thing.',
    'Whiskers walks a little closer to you. If you mention it, he will deny it.',
  ];
  // shown once, the first time something happens
  const TIP = {
    glass:
      "Lady Looking Glass hits 1 harder while a will-o'-wisp lives, and the green heal-o'-wisp mends her: catch them first. One of your reflections helps her too: it copies your steps. Her mirror shield halves spells, but your broom and Whiskers hit her in full.",
    knot: 'Hit a sock serpent for 3 or more and it ties itself in a knot for a turn.',
    lava: 'Nobody walks into lava, but Catnip knocks monsters back two tiles. If lava is behind them, bloop.',
    fly: 'Storm clouds and flying books fly over lava and water. Catnip cannot drown them there, but your broom still reaches them.',
    kettletired: 'Sir Kettle is out of breath. His shield is down for 2 turns: hit him now!',
    fluffsplit:
      'Each dust bunny falls apart into two little ones. They have only 1 health: one broom hit each. A feather duster removes them all at once.',
    water: 'You need duck boots to cross water. Monsters knocked into it are stunned.',
    bomb: 'Walk into a bomb to knock it away and light it. It explodes after your next move and hurts everyone near it, you too. Flame lights bombs next to its target.',
    nap: 'Whiskers sometimes naps where he stands. While asleep he will not fight or move. He has no regrets.',
    aim: 'Red tiles are a warning. Whatever stands there after your next move gets hit. Move off them, or attack and take the damage.',
    bones: 'A skeleton gets up once. Walk over its bones, or let Whiskers steal one.',
    fish: 'A fed cat attacks even big monsters and bosses.',
    web: 'Spiders make you lose a turn. Burn them with Flame before they reach you, or find some wool socks.',
    sulk: 'Whiskers cannot die, but a hit makes him leave for a while.',
    hide: 'Whiskers is scared of big monsters and will not fight them by himself. Catnip makes him attack anyway.',
    hunt: 'A sword over Whiskers means he has picked a target and will go after it.',
    found:
      'You have one slot for something to wear and one for something to use. If the slot is full, you can swap. Press 5 to use an item.',
    page: 'Pages on the floor teach you magic for free. Gold pages hold charms, red pages hold hexes.',
  };
  Object.assign(TIP, {
    box: 'Jars, baskets and book piles break when you walk into them: coins, potions, fish, or now and then a monster.',
    jam: 'Jam is sticky. A monster that walks or is knocked into it is stuck for a while. Your boots are jam-proof.',
    steal: 'Sock Goblins steal coins and run. Whiskers loves hunting them, and Flame reaches far.',
    storm: 'Lightning hits the red tiles next turn. It hits monsters too, so lure them there.',
    tick: 'In the Clockwork Closet everything freezes every sixth turn. Plan your big hit for that moment.',
    candle: 'Lit candles show things on the floor. Each candle can be lit once.',
    shy: 'A shy monster does not fight back while it hides its face. Chase it!',
    flip: 'A flipped Pot Crab is helpless for 3 turns, and every hit does 2 more.',
  });
  const on = k => G.boons[k] || 0;
  const SP = {
    fire: [
      'purple_flame',
      () => (on('hearth') ? 'Hearthfire' : on('hell') ? 'Wildfire' : 'Flame'),
      () =>
        `Burns the ${on('hearth') > 1 ? '2 nearest enemies' : 'nearest enemy'} within ${flameRange(G)} tiles for <b>${flameDmg(G)}</b>${on('hearth') ? (on('hearth') > 1 ? ' and heals you 1 for each' : ' and heals you 1') : ''}${on('hell') ? `, then it burns for <b>${burnDmg(G)}</b> a turn, 4 turns` + (on('hell') > 1 ? '. If it dies burning, the fire spreads' : '') : ''}. Walls block it.`,
    ],
    swap: [
      'sparkle',
      () => (on('safe') ? 'Safe step' : on('trade') ? 'Trick swap' : 'Swap'),
      () =>
        on('trade')
          ? `Trade places with the nearest enemy within 4 tiles: <b>${tradeDmg(G)}</b> damage and stunned for 2 turns${on('trade') > 1 ? ', like everything next to it' : ''}. With no enemy near, trades with Whiskers.`
          : `You and Whiskers trade places, however far apart you are. Wakes him up.${on('safe') ? ` A shield then stops the next hit${on('safe') > 1 ? ', and you heal 1' : ''}.` : ''}`,
    ],
    item: [
      '',
      () => (G.active ? T[G.active][1] : 'Empty slot'),
      () =>
        G.active ? T[G.active][2] + '.' : 'Something to use goes here. Look around the cellar, or ask the wizard.',
    ],
    nip: [
      'catnip',
      () => (on('loyal') ? 'Loyal cat' : on('feral') ? 'Feral cat' : 'Catnip'),
      () =>
        `Whiskers leaps at the enemy nearest to you for <b>${nipDmg(G)}</b>${on('feral') > 1 ? ', hitting everything around it too,' : ''} and knocks it back 2 tiles. Works even if he is asleep, scared or away.${on('loyal') ? ` Then he stays brave for ${on('loyal') > 1 ? '8 turns, and his kills heal you 1' : '5 turns'}.` : ''}${on('feral') ? ` Then he runs off for ${pl(3 - on('feral'), 'turn')}.` : ''}`,
    ],
    pot: ['health_potion', () => 'Potion', () => 'Restores 6 health. Uses up one potion.'],
    wait: ['hourglass', () => 'Wait', () => 'Skip a turn. Let an enemy step next to you, then hit it first.'],
  };
  const broomName = () => L.broomName(),
    broomText = () => L.broomText();
  L.broomName = () => (on('clean') ? 'Clean sweep' : on('blood') ? 'Battle broom' : 'Broom');
  L.broomText = () =>
    `Walk into an enemy to hit it for <b>${broomDmg(G)}</b>.${on('clean') ? ` Every ${on('clean') > 1 ? 'third' : 'fourth'} hit stuns for 2 turns (bosses take 2 more instead).` : ''}${on('blood') ? ` Each monster it defeats adds 1 damage, up to +${on('blood') > 1 ? 5 : 3}. ${on('blood') > 1 ? 'Getting hurt takes none of it away.' : 'Getting hurt takes away 1.'}` : ''}`;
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
  L.why = k =>
    k === 'wait'
      ? 'Always ready'
      : k === 'item' && !G.active
        ? 'Empty'
        : k === 'item' && !G.cd.item && !canCast(G, k)
          ? G.active === 'cocoa'
            ? 'Health is full'
            : G.active === 'watch'
              ? 'Nothing to undo yet'
              : 'No monster in range'
          : k === 'pot'
            ? G.pot
              ? G.hp < G.max
                ? `You have ${G.pot}`
                : `You have ${G.pot}, health is full`
              : 'None left'
            : G.cd[k]
              ? `Ready in ${pl(G.cd[k], 'turn')}`
              : canCast(G, k)
                ? 'Ready'
                : k === 'fire'
                  ? 'No enemy in range'
                  : k === 'swap'
                    ? 'Whiskers is away'
                    : 'No enemy to attack';
  // [icon, name, text at level 1, text at level 2]
  const BN = {
    heart: ['heart', 'Warm heart', '+3 health'],
    claws: ['paw', 'Sharp claws', '+1 damage for Whiskers'],
    haste: ['hourglass', 'Quick spells', 'Spells recharge one turn faster'],
    thorns: ['spider_web', 'Thorned dress', 'Whoever hits you loses 1 health'],
    harvest: ['healing', 'Harvest', 'Every third kill heals 1 health'],
    ward: ['shield', 'Amulet', 'Every fourth blow does no harm'],
    hearth: ['purple_flame', 'Hearthfire', 'Flame also heals you 1', 'Flame hits 2 enemies and heals you 1 for each'],
    hell: [
      'purple_flame',
      'Wildfire',
      'Flame sets the enemy on fire: 1 damage a turn for 4 turns',
      'The fire burns for 2 a turn, and spreads when a burning enemy dies',
    ],
    safe: ['sparkle', 'Safe step', 'Swap gives you a shield that stops the next hit', 'Swap also heals you 1'],
    trade: [
      'sparkle',
      'Trick swap',
      'Swap places with the nearest enemy instead of Whiskers: 4 damage and stunned for 2 turns',
      '7 damage, and everything next to it is stunned too',
    ],
    loyal: [
      'catnip',
      'Loyal cat',
      'After Catnip, Whiskers is brave for 5 turns and attacks anything',
      'Brave for 8 turns, and his kills heal you 1 while he is brave',
    ],
    feral: [
      'catnip',
      'Feral cat',
      'Catnip does double damage, then Whiskers runs off for 2 turns',
      'Catnip also hits everything around the target, and Whiskers is back after 1 turn',
    ],
    clean: [
      'broom',
      'Clean sweep',
      'Every fourth broom hit stuns the enemy for 2 turns. Bosses take 2 more damage instead',
      'Every third broom hit',
    ],
    blood: [
      'broom',
      'Battle broom',
      'Each monster the broom defeats makes it hit 1 harder, up to +3. Getting hurt takes away 1',
      'Up to +5, and getting hurt takes none of it away',
    ],
  };
  const BASE = {
    hearth: 'Flame',
    hell: 'Flame',
    safe: 'Swap',
    trade: 'Swap',
    loyal: 'Catnip',
    feral: 'Catnip',
    clean: 'Broom',
    blood: 'Broom',
  };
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
  const PK = {
    hat: ['heart', "Mama's sturdy hat", '+2 health'],
    broom: ['broom', "Nana's iron-bound broom", '+1 broom damage'],
    claws: ['paw', 'Cat gym', '+1 damage for Whiskers'],
    flask: ['health_potion', "Mama's healing potions", '+1 starting potion'],
    treats: ['fish', 'Treats', 'Whiskers naps less often'],
    moon: ['purple_flame', 'Moonlight', 'Flame recharges one turn faster'],
    memory: ['grimoire', 'Learned by heart', 'Start with a random skill'],
    choice: ['scroll', 'Wider choice', 'Choose from 4 skills instead of 3'],
  };
  // What you learn after each boss, in order: the first, second and third boss of the expedition
  const MEM = [
    [
      'A note from Grimble',
      'Stuck to the boss is a jam label, written on the back in big, wobbly letters: “GRIMBLE WAS HERE. GRIMBLE IS BORED. GRIMBLE WANTS TO PLAY.” Under it, a tiny drawing of a jar with a sad face.',
    ],
    [
      'A drawing in crayon',
      'Among the mess lies a drawing, in purple crayon. Three witches and a black cat sit at a kitchen table. At the very end of the table, much smaller, there is a purple blob with a party hat. Underneath: “ME TOO?”',
    ],
    [
      'The label on the jar',
      "You find the bottom half of the broken jar. The label, in Nana's round handwriting, much younger: “GRIMBLE. My mistake. Made him on my tenth birthday, could not unmake him. Sorry, little one. Jar for now.” The “for now” has been underlined twice.",
    ],
  ];
  const TROPHY = {
    slime_king: 'King Jellybelly drops his tiny crown and a friendly little slime. It comes home in a jam jar.',
    spider_queen:
      'Queen Silka gives you a curtain, “to replace the ones you stood on”. It is beautiful. It is very slightly sticky.',
    skeleton_king: "King Rattlebones hands over Nana's slippers. “She can have them back. They pinch.”",
    patchwork:
      'Professor Patchwork shrinks back into a small, slightly singed teddy bear. You take him home. He seems relieved.',
    mother_fluff:
      'Mother Fluff shrinks into a small, sleepy dust ball with a bow. “Fine. I shall live under YOUR table. Nobody sweeps there.” She comes home in your pocket.',
    lady_grey:
      'Lady Earl Grey cools down at last. “Perhaps a family table would suit me,” she says. Sir Kettle offers to boil the water. They both come home with you.',
    baron:
      'Baron Von Wardrobe creaks shut with a sigh. Inside, on a velvet cushion, lies the Legendary Missing Sock. He hands it over in a miniature wardrobe. “Return it to Nana. With my compliments.”',
  };
  // What the bosses say before the fight
  const BOSSTALK = {
    looking_glass: [
      'A tall golden mirror turns to face you. “Mirror, mirror on the wall…” says Lady Looking Glass. “Oh, never mind. It is obviously me.”',
      '“You are not even a person,” you say.',
      '“Jealousy is terribly unflattering, darling.” A blue wisp and a green one settle on her frame. Your own reflection steps out of it and waves.',
    ],
    baron: [
      'A huge old wardrobe creaks at the end of the room. A monocle glints. “Every missing sock belongs to me!” booms Baron Von Wardrobe.',
      "“Even Nana's woolly ones?” you ask.",
      '“ESPECIALLY those.” Whiskers spots a suspiciously familiar sock on the top shelf.',
    ],
    slime_king: [
      '“HALT!” says King Jellybelly. “Bow before the ruler of the Sticky Kingdom!”',
      '“It is a jam jar,” you say.',
      '“It is a KINGDOM jar.” Behind him, a small slime called Kevin nods very seriously.',
    ],
    spider_queen: [
      '“Do you know how long it took me to make those curtains?” asks Queen Silka.',
      '“They are very pretty,” you say.',
      '“Thank you. I shall attack you slightly less enthusiastically.”',
    ],
    skeleton_king: [
      '“Everything lost in this house belongs to me!” says King Rattlebones. “Umbrellas! Keys! Left socks!”',
      "You look at his feet. “Are those Nana's slippers?”",
      '“...Finders keepers.”',
    ],
    patchwork: [
      '“Ah, a visitor!” says Professor Patchwork, adjusting his button eye. “I am Experiment Forty-Two. Also Seven. Also Nineteen.”',
      '“Who made you?”',
      '“Several people, all of them young and all of them in trouble.” He cracks his stitches. “Shall we?”',
    ],
    mother_fluff: [
      'Something huge and grey shuffles out from under the bed. It is wearing a bow. “Who,” says Mother Fluff, “has been HOOVERING?”',
      '“Mama does. On Saturdays,” you say.',
      '“Then my children and I shall live at her ankles. All of us. Forever.” She puffs up to twice her size.',
    ],
    lady_grey: [
      'A blue porcelain teapot sits at the head of a very long table. “You are late,” says Lady Earl Grey. “The tea has been brewing for fifty years.”',
      'A small copper kettle in a visor clanks to attention at her side. “Sir Kettle, at your service, milady!”',
      '“Do sit down, little witch. And do mind the hot bits.”',
    ],
    grimble: [
      'A small purple shape sits on the Family Grimoire like a hen on an egg. “You found me!” says Grimble. “Nobody ever finds me. Nobody ever even LOOKS.”',
      '“You stole our book,” you say.',
      '“I BORROWED it. I have been in a jar for fifty years. Do you know how boring a jar is?” His eyes go very big. “Play with me!”',
    ],
  };
  // The Family Grimoire: pages are found in order and kept forever
  const PAGES = [
    [
      "The Little Witch's first spell",
      "In crayon: “LIGHT A CANDEL.” Under it, in Mama's neat hand: “Candle lit. Curtains also lit. A promising start. Fire blanket now kept in the kitchen.”",
    ],
    [
      "Mama's healing potion",
      'Three drops of dew, one sprig of mint, a spoonful of honey and “a kind word, said out loud, while stirring”. In the margin: “The kind word is not optional, Elisabeth.”',
    ],
    [
      'The first magical cat',
      "Long ago, the family's first witch found a black kitten in a thunderstorm. It sat on her spellbook and would not move. She decided this meant it was helping. Every cat since has agreed.",
    ],
    [
      "Nana's secret plum jam",
      'Plums, sugar, a pinch of cinnamon, and you must sing while you stir. “Jam sets better when it knows the tune.” The song is written below. It has eleven verses. Nine of them are about cats.',
    ],
    [
      'A forbidden spell',
      'THE SPELL OF MAKING SOMETHING FROM NOTHING. Do not try this. The page is mostly scorch marks and one small, purple paw print.',
    ],
    [
      "Mama's childhood",
      'A drawing by Beatrice, age eight: Nana, very tall, with steam coming out of her ears. Caption: “Mum when I made the cellar bigger.” Then, age nine: “Mum when I made it bigger AGAIN.”',
    ],
    [
      "Nana's experiment",
      'Annabelle, age ten: “Today I tried the forbidden spell. Something came out. It is small and purple and it giggles. It ate my birthday cake and then my homework. I have named it Grimble.”',
    ],
    [
      'Where Grimble came from',
      'Annabelle, a week later: “Grimble is not bad, only bored, and so much magic in such a small thing gets up to mischief. Mum says he must go in a jar until I am old enough to look after him.” A long gap. Then, in grown-up writing: “I never went back for him.”',
    ],
    [
      'The secret of the nine lives',
      "In very old ink: “A witch's cat has nine lives so that he can give them away. He gives them only to someone he has chosen.” A muddy paw print has been stamped beside it. It looks a lot like Whiskers's.",
    ],
  ];
  // After a defeat, Whiskers spends one of his lives and brings you home
  const DEATH = [
    'A ring of green sparks, a puff of cat hair, and you are back in the kitchen. Whiskers pretends he did not save you.',
    'Whiskers counts his remaining lives on his claws. He sighs and heads for his bowl.',
    "Mama, without looking up from the cauldron: “Elisabeth. Why is there a frog in your hat?” A pause. “Actually, no. I don't want to know.”",
    'You land on the kitchen floor with a soft thump. Nana hands you a cup of tea without a word. She is trying very hard not to look at the cellar door.',
    '“Meow,” says Whiskers. It sounds a lot like “be careful”.',
    'Mama: “Elisabeth! What did I tell you about the cellar?” Then, much quieter: “...And why is your hat smoking?”',
    'Whiskers has put a blanket over you. It is his blanket. There is a lot of hair on it.',
    "Nana: “The cellar? Oh, I haven't been down there in years.” She says this very quickly and leaves the room.",
  ];

  // The first descent teaches one thing at a time, in the tip box: one tip about every 7 turns on floor 1.
  // Players who had progress before these tips existed skip them; a new player sees all four, even after a defeat.
  Object.assign(SAY, {
    slide: () => 'Whee! You slide across the soap.',
    chute: () => 'Whoosh! Down one laundry chute and out of the other.',
    chutefoe: k => `${The(k)} tumbles down a laundry chute and pops out of the other one.`,
    bonk: k => `Bonk! The toy block topples onto ${the(k)}.`,
    bridge: () => 'Plop. The toy block fills the hole, and now it is floor.',
    topple: () => 'The toy block cannot move, so it topples over and falls apart.',
    prickly: () => 'The hedgehog is curled up in a prickly ball: no damage. Hit it when it uncurls.',
    goldmouse: () => 'A golden mouse peeks out of a hole! Catch it within 10 turns, before it runs home.',
    goldaway: () => 'The golden mouse slips back into its hole. Maybe next time.',
    goldcaught: ([k, c]) => `You catch the golden mouse! It pays ${pl(c, 'coin')} to be let go, and you let it go.`,
    latebook: () => 'You pick up a very overdue library book. Mrs. Hoot will want it back.',
    owlask: () =>
      '“Hoo. One of my books is very overdue,” says Mrs. Hoot. “Bring it back and I will lend you something better.”',
    owlthanks: () =>
      '“Only sixty years late. Hoo.” Mrs. Hoot stamps the book and hands you a page from the back shelf.',
    owlbye: () => '“Shh,” says Mrs. Hoot, and goes back to her stamping.',
    agathaask: n =>
      `“Too dark to knit, dear,” says Great-Grandma Agatha. “Light ${n === 1 ? 'one more candle' : n + ' more candles'} for me?”`,
    agathathanks: () =>
      '“Much better.” Great-Grandma Agatha’s needles click, and she hands you something she has just knitted.',
    agathabye: () => '“Off you go, dear. Wrap up warm.”',
  });
  Object.assign(POP, {
    slide: ['Whee!', 'p'],
    chute: ['Whoosh!', 'p'],
    bonk: ['Bonk!', 'p'],
    bridge: ['Plop!', 'p'],
    prickly: ['Prickly!', 'p'],
    latebook: ['A book!', 'p'],
    owlthanks: ['Hoo!', 'p'],
    agathathanks: ['Knitted!', 'p'],
  });
  // Daffy, the little lost mutt: his bone, his thanks, and his visits once he lives in the kitchen
  FOLK.dog = ['dog_shy', 'Daffy, a little lost mutt'];
  ITEM.bone = 'Daffy’s bone. Carry it back to him.';
  Object.assign(SAY, {
    dogbone: () => 'You pick up a well-chewed bone. It must be Daffy’s.',
    dogask: () =>
      '“Woof?” A little mutt looks up at you with big sad eyes. The tag on his collar says DAFFY. He has lost his bone somewhere on this floor.',
    dogthanks: () =>
      'Daffy grabs his bone, wags so hard that he falls over, and runs off up the stairs. From now on he lives in the kitchen, next to Whiskers.',
    dogvisit: ([k, f]) =>
      k === 'bark'
        ? `Daffy runs down from the kitchen and barks at ${the(f)}. It is so startled that it stands still for 3 turns.`
        : {
            dig: 'Daffy scampers down from the kitchen, digs like mad and turns up a chest!',
            potion: 'Daffy trots down from the kitchen with a potion in his mouth. A bit soggy. It still works.',
            shield:
              'Daffy runs down from the kitchen and sits in front of you like a little shield. The next hit bounces off.',
          }[k],
    dogbye: () => 'Daffy licks your hand and runs back home.',
  });
  Object.assign(POP, { dogbone: ['A bone!', 'p'], dogthanks: ['Woof!', 'p'], dogvisit: ['Woof!', 'p'] });
  Object.assign(TIP, {
    dog: 'A little lost dog sits here, too shy to ask for help. His bone is lying somewhere on this floor: pick it up and walk into him.',
    dogvisit:
      'Now and then Daffy runs down to help for a moment. He never fights, nothing can hurt him, and he goes home by himself.',
  });
  Object.assign(L, {
    lookDog: '<b>Daffy, a little lost mutt.</b> His bone is somewhere on this floor. Pick it up and walk into him.',
    lookVisit: '<b>Daffy.</b> Just visiting. He runs home in a moment.',
    carryBone: 'You are carrying Daffy’s bone.',
    dogT: 'Daffy',
    dogSub:
      'Daffy lives in the kitchen now, in his own bed next to Whiskers. Now and then he runs down to the cellar to help you for a moment.',
    petDog: 'Pet Daffy',
  });
  // what Daffy is up to when you pet him in the kitchen
  const DOGPETS = [
    ['dog_wag', 'Daffy wags so hard that the whole back half of him wags too.'],
    ['dog_lick', 'Daffy licks your nose. Then your ear. Then, to be fair, the other ear.'],
    ['dog_cat', 'Daffy cuddles up to Whiskers. Whiskers pretends to be asleep, and does not move away.'],
    ['dog_butterfly', 'A butterfly has landed on Daffy’s nose. He is holding very, very still.'],
    ['dog_hat', 'Daffy has borrowed your hat. He thinks it makes him a witch. Nobody has the heart to tell him.'],
    ['dog_star', 'Daffy brings you a star he found in the cellar. Nobody knows how it got there.'],
    ['dog_bow', 'Daffy bows down with his tail in the air. That means: play with me! Right now!'],
    ['dog_bone', 'Daffy is chewing his bone, very carefully, so that it lasts for ever.'],
    ['dog_scarf', 'Daffy has found Mama’s scarf. He has decided it is his now.'],
    ['dog_cheer', 'Daffy jumps up and down. You are home! You are home! You are home!'],
  ];
  let dogMood = -1;
  Object.assign(TIP, {
    soap: 'Soap is slippery: step on it and you slide to the far side, unless something lying there stops you. Monsters knocked onto it slide too.',
    chute:
      'The two laundry chutes are joined: step into one and you come out of the other. Monsters knocked into one go too.',
    belt: 'Conveyor belts carry whoever stands still on them one tile every turn, the way the arrows point. Walking across is fine. Monsters ride too, even into the hot trays.',
    toy: 'Walk into a toy block to push it. It fills lava or water, bonks a monster for 3, and topples over if it cannot move.',
    owl: 'Mrs. Hoot, the librarian, lives here. Walk into her to talk. Her overdue book is lying somewhere on this floor. Bring it back and she will hush all the other books.',
    agatha:
      'Great-Grandma Agatha lives here. Walk into her to talk. She would like a little more light. She also knits for the spiders, and they listen to her.',
    alarm_clock:
      'The number over an alarm clock is a countdown. When it rings, all the other monsters hurry. Any hit makes it start again from 5.',
    sheep:
      'A sheep does no damage, but it counts. At three you fall asleep and lose a turn. Defeat a sheep and the counting starts again.',
    cupcake:
      'A small shield over a monster means the cupcake union protects it: every hit does 1 less. Knock them apart with Catnip, or defeat the cupcake first.',
    armored_spider: 'The sweater takes 2 off every hit. Wool burns: one Flame and it is gone.',
    flying_book: 'A flying book bites once and then keeps away for 2 turns. Paper burns: Flame does 1 more to books.',
    hedgehog:
      'Hedgehogs curl up every other turn, and then nothing hurts them. Hit them when they uncurl. Catnip still knocks them back.',
    goldmouse: 'Golden mice never fight. They run, and they go home after 10 turns. Whiskers loves chasing them.',
  });
  Object.assign(TIP, {
    t_move:
      'Walk with the arrow keys or WASD; on a phone, tap the board next to the Little Witch. Walk into a monster to hit it with your broom.',
    t_cat: 'Whiskers moves and fights by himself. The little icon over his head shows what he is up to.',
    t_spell:
      'Keys 1, 2 and 3 cast your spells: Flame, Swap and Catnip. After casting, a spell needs a few turns to recharge.',
    t_stairs: 'Find the stairs down to reach the next floor. Every step down heals you 2.',
  });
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

  // ---- sound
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
      5, 0, 8, 10, 0, 8, 9, 0, 6, 8, 0, 0, 5, 0, 8, 10, 0, 12, 11, 0, 9, 10, 0, 0, 10, 0, 9, 8, 0, 6, 5, 0, 6, 8, 0, 5,
      4, 0, 6, 8, 0, 6, 5, 0, 3, 1, 0, 0,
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

  // ---- drawing
  const pos = {};
  let aim = null;
  let fx = [],
    bumps = {},
    flash = {},
    shake = 0,
    last = 0;
  const spr = (n, x, y, o = {}) => {
    const f = F[n],
      w = f.w * 2 * (o.s || 1) * (o.sx || 1),
      h = f.h * 2 * (o.s || 1) * (o.sy || 1),
      X = Math.round(x * S + (S - w) / 2),
      Y = Math.round(y * S + S - h);
    g.save();
    if (o.a !== undefined) g.globalAlpha = o.a;
    if (o.flip) {
      g.translate(X * 2 + w, 0);
      g.scale(-1, 1);
    }
    g.drawImage(o.img || img, o.img ? 0 : f.x, o.img ? 0 : f.y, f.w, f.h, X, Y, w, h);
    g.restore();
  };
  // Every creature stands on a soft shadow, old sprites and new alike, so they all share the same floor
  const shadow = (x, y, r = 0.3, a = 0.32) => {
    g.fillStyle = `rgba(20,8,24,${a})`;
    g.beginPath();
    g.ellipse(x * S + 32, y * S + S - 5, r * S, r * S * 0.32, 0, 0, 7);
    g.fill();
  };
  // Breathing: a slow squash and stretch, anchored at the feet. A hop while moving from one tile to the next.
  const breathe = (now, id, still) =>
    calm
      ? {}
      : {
          sy: 1 + (still ? 0.02 : 0.035) * Math.sin(now / 320 + id * 1.7),
          sx: 1 - (still ? 0.012 : 0.022) * Math.sin(now / 320 + id * 1.7),
        };
  const hopOf = (e, p) =>
    calm ? 0 : Math.sin(Math.PI * Math.min(1, Math.abs(e.x - p.x) + Math.abs(e.y - p.y))) * 0.16;
  // Each room has its own colours: its tiles are recoloured once and kept
  const rlook = () => RM[G.room] || RM.pantry;
  const rtile = n => {
    const r = rlook();
    if (!r.h) return null;
    const [hh, ss, ll] = r.h;
    return tint('r' + G.room + n, n, (h, s, l) => [
      hh,
      Math.min(1, s * ss + 0.1 * ss),
      Math.max(0, Math.min(1, l + ll)),
    ]);
  };
  const tile = (n, x, y) => spr(n, x, y, { img: rtile(n) });
  // walls are drawn darker than the floor and raised: a light top edge, a dark front and a shadow on the floor below
  const wtile = n => {
    const r = rlook();
    const [hh, ss, ll] = r.h || [0, 1, 0];
    return tint('rw' + G.room + n, n, (h, s, l) => [
      r.h ? hh : h,
      Math.min(1, s * ss * 0.9),
      Math.max(0, Math.min(1, l + ll - 0.13)),
    ]);
  };
  const isW = (x, y) => x < 1 || y < 1 || x > 9 || y > 9 || G.block[y][x] === 1;
  function walls() {
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (!isW(x, y)) continue;
        const X = x * S,
          Y = y * S;
        if (y < 10 && !isW(x, y + 1)) {
          g.fillStyle = 'rgba(16,6,20,.55)';
          g.fillRect(X, Y + S - 13, S, 13);
          g.fillStyle = 'rgba(16,6,20,.34)';
          g.fillRect(X, Y + S, S, 7);
          g.fillStyle = 'rgba(16,6,20,.16)';
          g.fillRect(X, Y + S + 7, S, 7);
        }
        if (y > 0 && !isW(x, y - 1)) {
          g.fillStyle = 'rgba(255,236,210,.24)';
          g.fillRect(X, Y, S, 4);
        }
        if (x > 0 && !isW(x - 1, y)) {
          g.fillStyle = 'rgba(16,6,20,.5)';
          g.fillRect(X, Y, 3, S);
        }
        if (x < 10 && !isW(x + 1, y)) {
          g.fillStyle = 'rgba(16,6,20,.5)';
          g.fillRect(X + S - 3, Y, 3, S);
        }
      }
  }
  // soap, laundry chutes and conveyor belts are painted over the floor
  function special(z, x, y, now) {
    const X = x * S,
      Y = y * S,
      t = calm ? 0 : now;
    if (z === 'soap') {
      g.fillStyle = 'rgba(196,236,255,.62)';
      g.beginPath();
      g.roundRect(X + 3, Y + 3, S - 6, S - 6, 12);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.9)';
      for (const [a, b, r] of [
        [16, 18, 5],
        [40, 14, 3],
        [46, 40, 6],
        [22, 44, 3],
        [32, 30, 2],
      ]) {
        g.beginPath();
        g.arc(X + a, Y + b + Math.sin(t / 500 + a + x) * 1.5, r, 0, 7);
        g.fill();
      }
      g.fillStyle = 'rgba(255,255,255,.5)';
      g.fillRect(X + 10, Y + 52, 30, 3);
    } else if (z === 'chute') {
      g.fillStyle = '#120818';
      g.beginPath();
      g.arc(X + 32, Y + 34, 23, 0, 7);
      g.fill();
      g.strokeStyle = '#d9a84a';
      g.lineWidth = 5;
      g.stroke();
      g.strokeStyle = '#7a5a9a';
      g.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(X + 32, Y + 34, 7 + i * 5, t / 300 + i * 2, t / 300 + i * 2 + 2.2);
        g.stroke();
      }
    } else if (z.startsWith('belt')) {
      const d = +z[4],
        dx = [0, 1, 0, -1][d],
        dy = [-1, 0, 1, 0][d];
      g.fillStyle = '#3a3046';
      g.fillRect(X, Y + 8, S, S - 16);
      g.fillStyle = '#e0a030';
      g.fillRect(X, Y + 8, S, 3);
      g.fillRect(X, Y + S - 11, S, 3);
      g.save();
      g.beginPath();
      g.rect(X, Y + 11, S, S - 22);
      g.clip();
      g.strokeStyle = '#bfb0d0';
      g.lineWidth = 4;
      const o = (t / 12) % 24;
      for (let i = -1; i < 4; i++) {
        const c = X + 32 + dx * (i * 24 - 36 + o),
          r = Y + 32 + dy * (i * 24 - 36 + o);
        g.beginPath();
        if (dx) {
          g.moveTo(c - 6 * dx, r - 9);
          g.lineTo(c + 4 * dx, r);
          g.lineTo(c - 6 * dx, r + 9);
        } else {
          g.moveTo(c - 9, r - 6 * dy);
          g.lineTo(c, r + 4 * dy);
          g.lineTo(c + 9, r - 6 * dy);
        }
        g.stroke();
      }
      g.restore();
    }
  }
  const DARK = () => roomOf(G).rule === 'dark';
  function draw(now = performance.now()) {
    if ('textRendering' in g) g.textRendering = 'optimizeSpeed'; // no fi/fl ligatures in the pixel font
    if (!G) return;
    const dt = Math.min(50, now - last);
    last = now;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#1a1024';
    g.fillRect(0, 0, 704, 704);
    if (shake > 0 && !calm) {
      g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      shake *= 0.85;
      if (shake < 0.5) shake = 0;
    }
    const r = rlook(),
      a = r.f,
      b = r.a,
      w = r.w,
      hz = k =>
        k === 'lava' && G.room === 'bakery' ? tint('tray', 'tile_lava', (h, s, l) => [28, s * 0.8, l * 0.9]) : null;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const edge = x < 1 || y < 1 || x > 9 || y > 9,
          v = edge ? 1 : G.block[y][x],
          z = !edge && G.haz[y][x];
        if (v === 1) spr(w, x, y, { img: wtile(w) });
        else if (z === 'lava' || z === 'water') spr('tile_' + z, x, y, { img: hz(z) });
        else {
          tile(a, x, y);
          if ((x * 7 + y * 5 + G.floor) % 9 === 0) spr(b, x, y, { img: rtile(b), a: 0.4 });
          if (z && z !== 'jam') special(z, x, y, now);
        } // the second floor tile only shows through, so it never looks like rubble in the way
        if (z === 'jam') {
          g.fillStyle = '#7a1f5cc8';
          g.beginPath();
          g.roundRect(x * S + 5, y * S + 7, S - 10, S - 12, 14);
          g.fill();
          g.fillStyle = '#b23c86';
          g.fillRect(x * S + 14, y * S + 16, 10, 6);
          g.fillRect(x * S + 40, y * S + 34, 6, 6);
          g.fillStyle = '#f2a0d0';
          g.fillRect(x * S + 16, y * S + 16, 4, 3);
        }
        if (v > 1) {
          shadow(x, y, 0.36, 0.4);
          spr(r.props[v - 2], x, y);
        }
      }
    walls();
    // the tile under the mouse gets a frame when you could stand there
    if (hov && !screen && !aim && !isW(hov.x, hov.y)) {
      const { x, y } = hov;
      if (
        !boxAt(G, x, y) &&
        !bombAt(G, x, y) &&
        !toyAt(G, x, y) &&
        !npcAt(G, x, y) &&
        !(lava(G, x, y) && !has(G, 'slippers')) &&
        !(water(G, x, y) && !has(G, 'boots'))
      ) {
        g.strokeStyle = 'rgba(255,244,216,.75)';
        g.lineWidth = 3;
        g.strokeRect(x * S + 4, y * S + 4, S - 8, S - 8);
      }
    }
    for (const o of G.toys || []) {
      shadow(o.x, o.y, 0.34, 0.4);
      spr('toy_block', o.x, o.y, {
        img:
          o.id % 3
            ? tint('toy' + (o.id % 3), 'toy_block', (h, s, l) => [(h + [0, 130, 210][o.id % 3]) % 360, s, l])
            : null,
      });
    }
    if (G.visit && G.visit.k) {
      const v = G.visit,
        n =
          v.t <= 1 ? 'dog_run' : { dig: 'dog_dig', potion: 'dog_potion', shield: 'dog_shield', bark: 'dog_bark' }[v.k],
        to = n === 'dog_run' ? G.stairs : v.k === 'bark' ? null : G.p;
      shadow(v.x, v.y, 0.24, 0.3);
      spr(n, v.x, v.y, { ...breathe(now, 77, 1), flip: to ? to.x < v.x : false });
    }
    if (G.npc) {
      const n = G.npc,
        f = FOLK[n.k],
        bob = calm ? 0 : Math.sin(now / 400) * 0.05;
      shadow(n.x, n.y, 0.3, 0.3);
      spr(f[0], n.x, n.y + (n.k === 'agatha' ? bob - 0.08 : 0), {
        ...breathe(now, 7, 1),
        a: n.k === 'agatha' ? 0.88 : 1,
        flip: G.p.x < n.x,
      });
      if (!n.done) {
        g.fillStyle = '#fff4d8';
        g.strokeStyle = '#1a1024';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(n.x * S + 50, n.y * S + 2, 12, 0, 7);
        g.fill();
        g.stroke();
        g.fillStyle = '#1a1024';
        g.font = '600 20px "Pixelify Sans",monospace';
        g.textAlign = 'center';
        g.fillText('?', n.x * S + 50, n.y * S + 9);
        g.textAlign = 'left';
      } else spr('heart', n.x + 0.35, n.y - 0.6, { s: 0.7 });
    }
    for (const o of G.boxes || []) {
      if (r.box !== 'candle') shadow(o.x, o.y, 0.32, 0.34);
      if (r.box === 'candle') {
        if (o.lit) {
          const q = g.createRadialGradient(o.x * S + 32, o.y * S + 20, 4, o.x * S + 32, o.y * S + 20, 110);
          q.addColorStop(0, '#ffc46a55');
          q.addColorStop(1, '#ffc46a00');
          g.fillStyle = q;
          g.fillRect(o.x * S - 90, o.y * S - 90, 244, 244);
        }
        spr('candle', o.x, o.y, { img: o.lit ? null : tint('unlit', 'candle', (h, s, l) => [h, s * 0.15, l * 0.6]) });
      } else spr(r.box || 'barrel', o.x, o.y);
    }
    // a torch-lit room: darker towards the edges
    const P = pos[1] || G.p,
      l = g.createRadialGradient(P.x * S + 32, P.y * S + 32, 120, P.x * S + 32, P.y * S + 32, 620);
    l.addColorStop(0, '#ffb75e2e');
    l.addColorStop(0.45, '#ff9a4a14');
    l.addColorStop(1, '#1e0b1e8c');
    for (const [x, y, n] of [
      [2, 0, 'banner'],
      [8, 0, 'banner'],
      [0, 5, 'candle'],
      [10, 5, 'candle'],
    ])
      spr(n, x, y);
    spr('stairs_down', G.stairs.x, G.stairs.y, { a: locked(G) ? 0.45 : 1 });
    if (locked(G)) spr('iron_gate', G.stairs.x, G.stairs.y);
    g.fillStyle = l;
    g.fillRect(0, 0, 704, 704);
    for (const [x, y] of [
      [0, 5],
      [10, 5],
    ]) {
      const q = 150 + (calm ? 0 : 8 * Math.sin(now / 170 + x)),
        w = g.createRadialGradient(x * S + 32, y * S + 24, 4, x * S + 32, y * S + 24, q);
      w.addColorStop(0, '#ffc46a66');
      w.addColorStop(1, '#ffc46a00');
      g.fillStyle = w;
      g.fillRect(0, 0, 704, 704);
    }
    const pulse = calm ? 0.45 : 0.36 + 0.14 * Math.sin(now / 130);
    for (const m of G.marks) {
      g.fillStyle = `rgba(255,60,60,${pulse})`;
      g.fillRect(m.x * S + 3, m.y * S + 3, S - 6, S - 6);
      g.strokeStyle = '#ff8d7a';
      g.lineWidth = 3;
      g.strokeRect(m.x * S + 5, m.y * S + 5, S - 10, S - 10);
    }
    if (aim && !screen && aim !== 'pot' && aim !== 'wait' && !(aim === 'item' && !G.active)) {
      const ring = (q, c) => {
          g.strokeStyle = c;
          g.lineWidth = 4;
          g.strokeRect(q.x * S + 4, q.y * S + 4, S - 8, S - 8);
        },
        ln = (a, b) => {
          g.setLineDash([10, 8]);
          g.strokeStyle = '#ffd27a';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(a.x * S + 32, a.y * S + 32);
          g.lineTo(b.x * S + 32, b.y * S + 32);
          g.stroke();
          g.setLineDash([]);
        };
      if (aim === 'fire') {
        g.fillStyle = '#c86bff2e';
        for (let y = 1; y < 10; y++)
          for (let x = 1; x < 10; x++)
            if (!solid(G, x, y) && cheb({ x, y }, G.p) <= flameRange(G) && sight(G, G.p, { x, y }))
              g.fillRect(x * S, y * S, S, S);
        targets(G, G.p, flameRange(G))
          .slice(0, on('hearth') > 1 ? 2 : 1)
          .forEach(e => {
            ln(G.p, e);
            ring(e, '#ffd27a');
          });
      }
      const vt = aim === 'swap' && tradeTarget(G);
      if (vt) {
        ln(G.p, vt);
        ring(G.p, '#ff5470');
        ring(vt, '#ff5470');
      } else if (aim === 'swap' && !G.cat.away) {
        ln(G.p, G.cat);
        ring(G.p, '#ffd27a');
        ring(G.cat, '#ffd27a');
      }
      if (aim === 'item' && (G.active === 'letter' || G.active === 'turnip')) {
        const v = victim(G);
        if (v) {
          ln(G.p, v);
          ring(v, '#ffd27a');
        }
      }
      if (aim === 'item' && G.active === 'duster') dusty(G).forEach(v => ring(v, '#ffb0e0'));
      if (aim === 'item' && G.active === 'globe') targets(G, G.p, 9).forEach(v => ring(v, '#9fe3ff'));
      if (aim === 'nip') {
        const q = nipSpot(G);
        if (q) {
          if (!G.cat.away) ln(G.cat, q.e);
          ring(q.e, '#ffd27a');
          if (!FOES[q.e.k].boss) {
            const n = { x: q.e.x + q.dx * (q.into ? 1.4 : 1), y: q.e.y + q.dy * (q.into ? 1.4 : 1) };
            g.save();
            g.translate(n.x * S + 32, n.y * S + 32);
            g.rotate(Math.atan2(q.dy, q.dx));
            g.fillStyle = q.into ? '#ff7a3c' : '#ffd27a';
            g.strokeStyle = '#1a1024';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(20, 0);
            g.lineTo(-8, -18);
            g.lineTo(-8, 18);
            g.closePath();
            g.stroke();
            g.fill();
            g.restore();
          }
        }
      }
    }
    for (const o of G.items) {
      const y = o.y + (calm ? 0 : Math.sin(now / 300 + o.x) * 0.03),
        big = o.k === 'trinket' || /page|diary|book/.test(o.k);
      if (big) {
        g.fillStyle = o.k === 'hex_page' ? 'rgba(255,84,112,.3)' : 'rgba(255,221,130,.32)';
        g.beginPath();
        g.arc(o.x * S + 32, o.y * S + 38, 26 + (calm ? 0 : 3 * Math.sin(now / 350)), 0, 7);
        g.fill();
      }
      if (o.k === 'trinket') spr(T[o.t][0], o.x, y);
      else if (o.k === 'charm_page')
        spr('spellbook', o.x, y, {
          img: tint('pg+', 'spellbook', (h, s, l) =>
            h > 250 && h < 330 ? [42, 0.85, Math.min(0.85, l + 0.22)] : null,
          ),
        });
      else if (o.k === 'hex_page')
        spr('cursed_book', o.x, y, {
          img: tint('pg-', 'cursed_book', (h, s, l) => (h > 250 && h < 330 ? [350, 0.8, l] : null)),
        });
      else if (o.k === 'late_book') spr('spellbook', o.x, y, { img: LATE() });
      else spr(o.k === 'diary' ? 'grimoire' : o.k === 'snack' ? SNACK[G.room] || 'healing' : o.k, o.x, y);
    }
    for (let y = 1; y < 10; y++)
      for (let x = 1; x < 10; x++)
        if (G.haz[y][x] === 'lava') {
          g.fillStyle = `rgba(255,170,40,${calm ? 0.18 : 0.14 + 0.1 * Math.sin(now / 400 + x * 2 + y)})`;
          g.fillRect(x * S, y * S, S, S);
        }
    for (const o of G.bombs)
      spr(rlook().bomb || 'bomb', x0(o, now), o.y, { s: o.lit && !calm ? 1.05 + 0.1 * Math.sin(now / 60) : 1 });
    const all = [...G.foes, { ...G.p, me: 1 }, ...(G.cat.away ? [] : [{ ...G.cat, cat: 1 }])];
    for (const e of all) {
      const p = (pos[e.id] = pos[e.id] || { x: e.x, y: e.y });
      const k = calm || e.jump ? 1 : Math.min(1, dt / 55);
      p.x += (e.x - p.x) * k;
      p.y += (e.y - p.y) * k;
    }
    G.foes.forEach(e => (e.jump = 0));
    all.sort((a, b) => pos[a.id].y - pos[b.id].y);
    for (const e of all) {
      let { x, y } = pos[e.id];
      const u = bumps[e.id];
      if (u) {
        const t = (now - u.t) / 150;
        if (t < 1) {
          const s = Math.sin(t * Math.PI) * 0.35;
          x += u.dx * s;
          y += u.dy * s;
        } else delete bumps[e.id];
      }
      const hop = hopOf(e, pos[e.id]),
        air = y;
      y -= hop;
      if (!e.down && !e.asleep)
        shadow(
          x,
          air,
          e.cat
            ? 0.26
            : FOES[e.k] && (FOES[e.k].boss || FOES[e.k].mini)
              ? 0.46
              : FOES[e.k] && FOES[e.k].small
                ? 0.22
                : 0.3,
          0.32 - hop * 0.8,
        );
      const br = breathe(now, e.id, FOES[e.k] && FOES[e.k].still);
      const hurtNow = flash[e.id] && now - flash[e.id] < 170;
      if (hurtNow) g.filter = 'brightness(2.2)';
      if (e.me) {
        const n =
          flash[1] && now - flash[1] < 320
            ? 'elis_hurt'
            : busy === 'cast'
              ? 'elis_cast_s'
              : busy === 'broom'
                ? 'elis_broom'
                : 'elis_walk';
        if (G.shield) {
          g.strokeStyle = '#8fe0ff';
          g.lineWidth = 3;
          g.beginPath();
          g.arc(x * S + 32, y * S + 36, 36, 0, 7);
          g.stroke();
        }
        spr(n, x, y, { ...br, flip: e.face < 0, img: witchLook(n) });
        if (G.book) spr('spellbook', x + 0.3, y - 0.55, { s: 0.6, img: LATE() });
        if (G.bone) spr('bone', x + 0.3, y - 0.5, { s: 0.6 });
      } else if (e.cat) {
        const n =
          leap > now ? 'cat_leap' : e.plan === 'sleep' ? 'cat_sleeping' : e.plan === 'hide' ? 'cat_angry' : 'cat_walk';
        spr(n, x, y, { ...(e.plan === 'sleep' ? breathe(now, e.id, 1) : {}), img: catLook(n), flip: e.face < 0 });
        if (e.plan === 'sleep') {
          g.fillStyle = '#fff';
          g.font = '600 20px "Pixelify Sans",monospace';
          g.fillText(L.zzz, x * S + 34, y * S + 20);
        } else if (e.plan !== 'follow') spr(e.plan === 'hunt' ? 'sword' : 'shield', x + 0.28, y - 0.42, { s: 0.8 });
        if (e.fed) spr('fish', x - 0.3, y - 0.45, { s: 0.7 });
      } else if (e.down) spr('skeleton_bones', x, y);
      else if (e.asleep) {
        spr('mimic_book_shut', x, y, { s: 0.9 });
        if (G.passive === 'glasses') spr('skull', x + 0.3, y - 0.45, { s: 0.8 });
      } else {
        const n = frame(e);
        spr(n, x, y, {
          ...br,
          flip: e.k === 'mirror_witch' ? G.p.x > e.x : G.p.x < e.x,
          s: e.k === 'mother_fluff' ? 1.1 - 0.1 * (e.ph || 1) : 1,
          img:
            e.k === 'mirror_witch'
              ? tint('mirror', 'elis_walk', (h, s, l) => [205, 0.45, Math.min(0.92, l * 0.6 + 0.4)])
              : e.k === 'gold_mouse'
                ? tint('goldm', 'mouse', (h, s, l) => [46, 0.95, Math.min(0.92, l * 1.1 + 0.12)])
                : null,
        });
        if (e.k === 'gold_mouse') {
          spr('sparkle', x + 0.3 + (calm ? 0 : 0.05 * Math.sin(now / 150)), y - 0.4, { s: 0.55, a: 0.8 });
          g.fillStyle = '#ffd76a';
          g.font = '600 18px "Pixelify Sans",monospace';
          g.fillText(10 - (e.run || 0) + '', x * S + 4, y * S + 10);
        }
        if (e.shy && e.k === 'towel_ghost') {
          g.fillStyle = '#ffd1e0';
          g.font = '600 18px "Pixelify Sans",monospace';
          g.fillText(L.eep, x * S + 38, y * S + 10);
        }
        // the alarm clock's countdown, what the sheep have counted so far, the cupcake union's shield and monsters in a hurry
        const note = (t, c) => {
          g.font = '600 22px "Pixelify Sans",monospace';
          g.textAlign = 'center';
          g.lineWidth = 5;
          g.strokeStyle = '#1a1024';
          g.strokeText(t, x * S + 32, y * S - 2);
          g.fillStyle = c;
          g.fillText(t, x * S + 32, y * S - 2);
          g.textAlign = 'left';
        };
        if (e.k === 'alarm_clock' && !e.ally && !e.stun)
          note((e.ring || 5) + '', (e.ring || 5) < 3 ? '#ff8d7a' : '#ffe9a8');
        if (e.k === 'sheep' && !e.ally && !e.stun && G.sheep) note(G.sheep + '/3', G.sheep > 1 ? '#ff8d7a' : '#ffe9a8');
        if (e.hurry && !e.stun && !FOES[e.k].still) note('» »', '#ffb75e');
        if (union(G, e)) spr('shield', x + 0.3, y - 0.4, { s: 0.6 });
        if (e.loot) {
          spr('gold_coins', x + 0.3, y - 0.5, { s: 0.6 });
          g.fillStyle = '#ffd76a';
          g.font = '600 18px "Pixelify Sans",monospace';
          g.fillText(6 - (e.run || 0) + '', x * S + 4, y * S + 10);
        }
        if (e.ally) spr('heart', x, y - 0.75 + (calm ? 0 : 0.05 * Math.sin(now / 200)), { s: 1 });
        if (e.burn)
          spr('purple_flame', x + (calm ? 0 : Math.sin(now / 90) * 0.04), y - 0.3, {
            s: 1.1,
            a: 0.9,
            img: look.fire(),
          });
        if (e.stun) {
          g.fillStyle = '#8fd3ff';
          g.font = '600 20px "Pixelify Sans",monospace';
          g.fillText(L.stunned, x * S - 6, y * S + 8);
        }
        const bw = FOES[e.k].boss || FOES[e.k].mini ? 84 : 46,
          X = x * S + 32 - bw / 2,
          Y = y * S + S - 3;
        g.fillStyle = '#1a1024';
        g.fillRect(X - 2, Y - 2, bw + 4, 8);
        g.fillStyle = e.ally ? '#ff9ec0' : '#ff5a5a';
        g.fillRect(X, Y, bw * Math.max(0, e.hp / e.max), 4);
      }
      g.filter = 'none';
    }
    // the candle cave is dark, except near you, near Whiskers and near lit candles; danger stays visible
    if (DARK()) {
      const d = document.createElement('canvas');
      d.width = d.height = 704;
      const q = d.getContext('2d');
      q.fillStyle = 'rgba(10,4,16,.8)';
      q.fillRect(0, 0, 704, 704);
      q.globalCompositeOperation = 'destination-out';
      const hole = (x, y, r) => {
        const z = q.createRadialGradient(x * S + 32, y * S + 32, r * 0.35, x * S + 32, y * S + 32, r);
        z.addColorStop(0, '#000');
        z.addColorStop(1, '#0000');
        q.fillStyle = z;
        q.fillRect(0, 0, 704, 704);
      };
      hole(P.x, P.y, 190);
      if (!G.cat.away) hole((pos[2] || G.cat).x, (pos[2] || G.cat).y, 90);
      for (const o of G.boxes || []) hole(o.x, o.y, o.lit ? 170 : 46);
      if (G.stairs) hole(G.stairs.x, G.stairs.y, 50);
      if (G.npc) hole(G.npc.x, G.npc.y, 70);
      if (G.visit && G.visit.k) hole(G.visit.x, G.visit.y, 60);
      g.drawImage(d, 0, 0);
      for (const m of G.marks) {
        g.strokeStyle = '#ff8d7a';
        g.lineWidth = 3;
        g.strokeRect(m.x * S + 5, m.y * S + 5, S - 10, S - 10);
      }
    }
    if (G.room === 'moon') {
      g.fillStyle = 'rgba(60,80,160,.16)';
      g.fillRect(0, 0, 704, 704);
    }
    // a big health bar for the boss, on the top wall
    const boss = G.foes.find(e => (FOES[e.k].boss || FOES[e.k].mini) && !e.down);
    if (boss) {
      const X = 152,
        W = 400;
      g.fillStyle = '#1a1024e6';
      g.fillRect(X - 8, 6, W + 16, 52);
      g.strokeStyle = '#5b3a52';
      g.lineWidth = 2;
      g.strokeRect(X - 8, 6, W + 16, 52);
      g.font = '600 20px "Pixelify Sans",monospace';
      g.textAlign = 'left';
      g.fillStyle = '#ffe9c9';
      g.fillText(nm(boss.k), X, 27);
      g.textAlign = 'right';
      g.fillStyle = '#d8b9cf';
      g.fillText(Math.max(0, boss.hp) + ' / ' + boss.max, X + W, 27);
      g.fillStyle = '#3a2233';
      g.fillRect(X, 35, W, 14);
      g.fillStyle = boss.ally ? '#ff9ec0' : '#ff5a5a';
      g.fillRect(X, 35, W * Math.max(0, boss.hp / boss.max), 14);
      g.fillStyle = '#ffffff33';
      g.fillRect(X, 35, W * Math.max(0, boss.hp / boss.max), 4);
      g.textAlign = 'center';
    }
    fx = fx.filter(f => now - f.s < f.d);
    for (const f of fx) {
      const t = Math.max(0, (now - f.s) / f.d);
      if (now < f.s) continue;
      if (f.n !== undefined) {
        const nt = f.c === 'name';
        g.font = `600 ${nt ? Math.min(50, 1150 / f.n.length) : 30}px "Pixelify Sans",monospace`;
        g.textAlign = 'center';
        if (nt) g.globalAlpha = Math.min(1, 3 * (1 - t));
        const X = f.x * S + 32,
          Y = f.y * S + 16 - (nt ? 0 : t * 30);
        g.lineWidth = 6;
        g.strokeStyle = '#1a1024';
        g.strokeText(f.n, X, Y);
        g.fillStyle = f.c === 'me' ? '#ff7d7d' : f.c === 'heal' ? '#a9ec67' : '#fff0c9';
        g.fillText(f.n, X, Y);
        g.textAlign = 'left';
        g.globalAlpha = 1;
      } else {
        let x = f.x,
          y = f.y;
        if (f.from) {
          x = f.from[0] + (f.x - f.from[0]) * Math.min(1, t * 1.6);
          y = f.from[1] + (f.y - f.from[1]) * Math.min(1, t * 1.6);
        }
        spr(f.k, x, y - 0.2, { a: 1 - t * t, s: 1 + t * 0.5, img: f.img, flip: f.flip });
      }
    }
  }
  const LATE = () => tint('late', 'spellbook', (h, s, l) => (h > 250 && h < 330 ? [150, 0.55, l] : null));
  const SNACK = { mushrooms: 'healing', bakery: 'teapot', moon: 'sparkle', cats: 'fish' };
  const frame = e => {
    const k = sk(e.k);
    if (e.k === 'pot_crab') return e.flip ? 'pot_crab_act' : k;
    if (e.k === 'sir_kettle')
      return e.tired ? 'sir_kettle_tired' : e.charge ? 'sir_kettle_act' : e.block ? 'sir_kettle_block' : k; // spoon raised: he charges next turn
    if (e.k === 'lady_grey')
      return e.call ? 'lady_grey_cups' : e.act ? 'lady_grey_act' : e.rage ? 'lady_grey_angry' : k;
    // Lady Looking Glass: admiring herself, throwing shards, swapping you, attacking, shielding, being mended; blue while a wisp lives, cracked when nearly beaten
    if (e.k === 'looking_glass') {
      const t = G.turn;
      return e.vain === t
        ? k + '_vain'
        : e.mv === 'shatter'
          ? k + '_shatter'
          : e.swap === t
            ? k + '_swap'
            : e.act
              ? k + '_act'
              : e.shield >= t
                ? k + '_shield'
                : e.healed === t
                  ? k + '_green'
                  : G.foes.some(o => o.k === 'will_o_wisp' && !o.ally)
                    ? k + '_blue'
                    : e.hp <= e.max / 4
                      ? k + '_cracked'
                      : e.hp <= e.max / 2
                        ? k + '_angry'
                        : k;
    }
    if (e.k === 'armored_spider' && e.bare) return k + '_bare';
    if (e.k === 'will_o_wisp' || e.k === 'heal_wisp')
      return e.act ? k + '_act' : e.stun ? k + '_hurt' : e.k === 'heal_wisp' && e.hp < e.max ? k + '_sad' : k;
    if (e.k === 'sock_serpent') return e.knot ? k + '_tangle' : e.stun ? k + '_dizzy' : e.act ? k + '_act' : k;
    // the Baron shows what he is about to do; surprised when a new phase starts, cross in the last one
    if (e.k === 'baron')
      return e.mv
        ? k + '_' + (e.mv === 'socks' ? 'socks' : e.mv)
        : e.phat === G.turn
          ? k + '_surprised'
          : e.ph === 3
            ? k + '_angry'
            : k;
    if (e.k === 'mother_fluff' && e.call) return 'mother_fluff_split';
    if (e.k === 'flying_book' && e.stun) return 'flying_book_act';
    if (e.k === 'snapdragon' && F.snapdragon_act)
      return Math.abs(G.p.x - e.x) + Math.abs(G.p.y - e.y) <= 2 ? 'snapdragon_act' : k; // jaws open as a warning one step before it can bite
    return (e.act || e.shy || e.loot || e.curl || (e.k === 'sheep' && e.rest)) && F[k + '_act'] ? k + '_act' : k;
  };
  let leap = 0;
  const x0 = (o, now) => (o.lit && !calm ? o.x + 0.03 * Math.sin(now / 25) : o.x);
  const loop = n => {
    draw(n);
    requestAnimationFrame(loop);
  };

  function play() {
    const now = performance.now();
    let s = '';
    for (const e of G.ev) {
      if (e.t === 'bump') {
        bumps[e.id] = { ...e, t: now };
        if (e.id === 1) {
          busy = 'broom';
          setTimeout(() => {
            if (busy === 'broom') busy = 0;
          }, 220);
        }
      }
      if (e.t === 'num') {
        fx.push({ x: e.x, y: e.y, n: e.n, c: e.c, s: now, d: 750 });
        if (e.id) flash[e.id] = now;
        if (e.c === 'me') {
          shake = 12;
          s = 'me';
        } else if (!s) s = 'hit';
      }
      if (e.t === 'fx') {
        fx.push({
          ...e,
          img: e.cold ? tint('s+', 'sparkle', hue(190, 1, 0)) : FXL[e.k] && look[FXL[e.k]](),
          s: now,
          d: e.from ? 520 : 450,
        });
        if (e.k === 'purple_flame') {
          s = 'fire';
          busy = 'cast';
          setTimeout(() => (busy = 0), 260);
        }
        if (e.k === 'paw') {
          if (!s) s = 'cat';
          leap = now + 380;
        }
      }
      if (e.t === 'quake') {
        shake = 22;
        s = 'me';
      }
      if (e.t === 'puff') fx.push({ k: 'sparkle', x: e.x, y: e.y, s: now, d: 420 });
      if (e.t === 'boom') fx.push({ k: e.k, x: e.x, y: e.y, s: now, d: 380 });
    }
    G.ev = [];
    return s;
  }

  // ---- panel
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

  // ---- the kitchen: the picture, with the family and the things brought home from the cellar drawn on top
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
  // ---- screens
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
  const btn = (a, t, c = 'go', k = '') =>
    `<button class="${c}" data-a="${a}"${k ? ` data-k="${k}"` : ''}>${t}</button>`;
  const title = () =>
    `${kitchen(false)}<h2>Witch &amp; Whiskers</h2><h3>${L.sub}</h3><p>${L.tagline}</p><div class="row">${pending ? btn('resume', L.resume(pending)) + btn('abandon', L.abandon, '') : meta.deaths || meta.wins ? btn('hub', L.cont) + btn('wipe', L.startOver, '') : btn('intro', L.begin)}</div><p class="soft">${L.keys}</p>`;
  const intro = () =>
    `${cast([
      ['grimble_small', 3],
      ['grimoire', 3],
      ['cat_leap', 3],
    ])}${L.intro}${btn('begin', L.openDoor)}`;
  const RL = {
    hunter: [
      'sword',
      'Hunter',
      [
        'Never scared: attacks big monsters and bosses too.',
        'Never scared, attacks even bosses and sees prey from further away.',
        'Never scared, attacks even bosses, sees further and scratches 1 harder.',
      ],
    ],
    thief: [
      'gold_pouch',
      'Thief',
      [
        'Steals 1 extra coin from each monster he defeats, and 2 on every new floor.',
        'Steals 2 extra coins from each monster he defeats, and 4 on every new floor.',
        'Steals 2 extra coins from each monster he defeats, 6 on every new floor, and sometimes a potion.',
      ],
    ],
    lazy: [
      'cat_sleeping',
      'Lazybones',
      [
        'Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 4 per floor.',
        'Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 6 per floor.',
        'Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 8 per floor.',
      ],
    ],
  };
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
  const MAMA = [
    '“Shields first, heroics later. That is the rule. I made it up, so it is a good rule.”',
    '“Elisabeth! What did I tell you about going into the cellar?” A sigh. “Fine. At least take a proper hat.”',
    '“Please tell me that is not another frog.”',
    '“I was never as much trouble as you.” Nana, from the fireplace, very loudly: “HA.”',
    '“A spell is like soup. Stir it calmly, and never let the cat help.”',
  ];
  const NANA = [
    "“Oh, the cellar? I haven't been down there in years.” She says this very quickly.",
    "“Technically, it wasn't an explosion. It was an enthusiastic transformation.”",
    '“If you meet a skeleton wearing my slippers, tell him I want them back.”',
    '“Jam sets better when it knows the tune. So do witches.”',
    '“The best spells are mostly accidents that someone wrote down.”',
  ];
  const NANAT = {
    skeleton_king: '“Rattlebones? Oh, lovely fellow. He still owes me three jars of strawberry jam.”',
    spider_queen: '“Silka made those curtains? She always did have an eye for lace. And for ankles.”',
    patchwork:
      '“Professor Patchwork! I sewed his left ear. Your mother did the button. We do not talk about the bolt.”',
    slime_king: '“Jellybelly is a king now? He was a spoonful of jam that sneezed. Good for him.”',
    mother_fluff:
      '“Mother Fluff? I swept her under the big bed every spring for fifty years. She grew. I should have used the hoover.”',
    looking_glass:
      '“I hung that mirror in the cellar after it told me my plum jam was ‘a bit much’. It was right. I have never forgiven it.”',
    baron:
      '“The Baron? We have a deal: he keeps one sock of every pair, and the washing machine takes the blame. I may have to renegotiate.”',
    lady_grey:
      "“Earl Grey was my grandmother's best teapot. She left in a huff when somebody made tea with a teabag. It was me. I was nine.”",
  };
  const PETS = [
    'Whiskers allows exactly one stroke, then bites you gently. That is affection.',
    'Whiskers purrs like a small engine. He would like it noted that he did not ask for this.',
    'Whiskers rolls over to show his belly. It is a trap. You know it is a trap. You do it anyway.',
    'Whiskers looks at the cellar door, then at you. “Meow.” It sounds like “again?”',
    'Whiskers kneads your knee, decides it is too bony, and leaves.',
  ];
  const STORIES = [
    [
      0,
      'The three rules',
      'Nana wrote the house rules the year Mama was born. Rule three used to say “Never go into the cellar”. Mama added “without permission” when she was ten, in crayon, and nobody has dared to rub it out.',
    ],
    [
      2,
      'The first cat',
      'Every witch in the family has had a black cat. Nana says the cats choose the witches, not the other way round. Whiskers chose you on a Tuesday, from inside a teapot.',
    ],
    [
      4,
      "Whiskers's other lives",
      'Nobody knows how many lives Whiskers has already spent. Nana says one went on a ladder, one on a very tall wardrobe and one, mysteriously, on a cucumber. He has never explained the cucumber.',
    ],
    [6, 'Nana at ten', 'Nana does not like talking about her tenth birthday. If you ask, she makes tea. A lot of tea.'],
    [
      8,
      "Grimble's jar",
      'Late at night, you find Nana sitting by the empty shelf where the old jar stood. “Fifty years,” she says. “I always meant to go back for him.”',
    ],
    [
      9,
      'All three of us',
      'Mama says the Grimoire is not finished. Every witch in the family adds a page. She hands you a pen. “Your turn. Spell it properly this time.”',
    ],
  ];
  const ENDN = {
    little: 'The Kind Witch',
    mighty: 'The Mighty Witch',
    wise: 'The Wise Witch',
    family: 'A Life to Give',
  };
  const station = k => {
    const head = (n, t, sub) =>
        `<div class="who">${ic(n, 96)}<div><h2>${t}</h2>${sub ? `<p class="say">${sub}</p>` : ''}</div></div>`,
      back = btn('hub', L.backKitchen, '');
    if (k === 'mama')
      return (
        head('mama', L.mamaT, pickLine(MAMA)) + `<p class="soft">${L.mamaInfo}</p>` + perks(['hat', 'flask']) + back
      );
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
  // ---- the Daily Cellar: one cellar a day, the same for everybody, and a result to share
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
  const EV = {
    merchant: [
      'Pim, travelling merchant',
      '“Location, location, location,” says Pim, sitting on the stairs of a magic cellar. “No competition down here. No customers either, but still.” You pay with the same coins as for upgrades in the kitchen.',
    ],
    wizard: [
      'Bartholomew the Mostly Wise',
      '“Ah! I was just tidying.” He is not tidying. He has fallen asleep on a pile of magic things. “Take one. One! I am a generous man, not a shop.”',
    ],
    ghost: [
      'Gerald, a ghost',
      '“Boo,” says Gerald. “Sorry. Habit. I used to rent the room upstairs. Your Nana still owes me a jar of plum.” He would like to help. His help is a little chilly.',
    ],
    raven: [
      'Ms. Quill, a raven',
      'She looks you up and down and writes something in a tiny notebook. You have a feeling it is a mark out of ten.',
    ],
    knight: [
      'A lost knight',
      'A very small knight in very large armour, holding a map upside down. “Fear not, young witch! I know exactly where we are.” He does not. A tin opener hangs on his belt, for getting out of the armour.',
    ],
    bard: [
      'Rosie the Bard',
      'A cheerful woman in a green feathered hat tunes her lute. “I write songs about the bosses down here. They hate it. Want one?”',
    ],
    fortune: [
      'Madame Opaline',
      'An old lady in a purple shawl peers into a crystal ball. “I see... a cat. A black cat. He is behind you.” He is.',
    ],
    smith: [
      'Bjorn the Blacksmith',
      'A big bearded man in a leather apron. He has a hammer in one hand and knitting needles in the other. “Broom work or knitting. I am good at both.”',
    ],
    tortoise: [
      'Professor Shellby',
      'A tortoise with round glasses and a stack of books on his shell. “Ah, a reader. Let me tell you about... the... about...” He blinks slowly.',
    ],
  };
  const SPN = {
    merchant: 'merchant',
    wizard: 'wizard',
    ghost: 'friendly_ghost',
    raven: 'raven',
    knight: 'knight',
    bard: 'bard',
    fortune: 'fortune',
    smith: 'smith',
    tortoise: 'tortoise',
  };
  const nextRooms = () => G.rooms.slice(G.floor + 1, G.floor + 4).map(r => RM[r].n);
  const GOT = {
    potion: 'A potion pops out of the crystal ball.',
    coins: '15 coins roll out of the crystal ball.',
    fish: 'A fish! Whiskers will be brave on the next floor.',
    skill: '',
  };
  const OPT = {
    trinket: o => [
      T[o.t][0],
      o.knit ? `Knitted for you: ${T[o.t][1]}` : T[o.t][1],
      `<em class="slot">${slotOf(o.t) === 'active' ? 'To use' : 'To wear'}</em>${T[o.t][2]}.${G[slotOf(o.t)] ? ` Replaces ${T[G[slotOf(o.t)]][1]}.` : ''}`,
    ],
    potion: () => ['health_potion', 'Potion', 'One more potion for your bag.'],
    fish: () => ['fish', 'Fresh fish', 'Whiskers starts the next floor brave for 20 turns.'],
    skill: o => [o.s[0], BN[o.s[0]][1], tag(o.s[0]) + btext(o.s[0]) + '. Lasts until this attempt ends.'],
    trade: o => [
      o.s[0],
      `Swap a spell: learn ${BN[o.s[0]][1]}`,
      `${tag(o.s[0])}${btext(o.s[0])}. You forget ${on(o.give) > 1 ? 'one level of ' : ''}${BN[o.give][1]}.`,
    ],
    gift: o => [
      'friendly_ghost',
      'Accept the gift',
      `Lose 3 max health and gain ${o.s.map(k => `${BN[k][1]} (${btext(k)})`).join(' and ')}.`,
    ],
    rest: () => ['healing', 'Sit with Gerald for a while', 'Recover all your health. He tells you about his knees.'],
    scout: () => ['raven', 'Send the raven ahead', 'The next boss starts with 25% less health.'],
    feather: () => [
      'quill',
      'Trade a potion for a feather',
      '+1 broom damage until this attempt ends. Costs 1 potion.',
    ],
    helmet: () => [
      'knight_act',
      'Borrow his spare helmet',
      'You start each of the next 3 floors with a shield that stops one hit. It smells of soup.',
    ],
    map: o => [
      G.event.k === 'knight' ? 'knight' : 'fortune',
      G.event.k === 'knight' ? 'Ask for directions' : 'Look into the crystal ball',
      o.done
        ? `The next rooms: <b>${nextRooms().join(', ') || 'only Grimble now'}</b>.${G.event.k === 'knight' ? ' “And the stairs are on the left.” They are not.' : ''}`
        : 'Find out which rooms come next.',
    ],
    song: () => [
      'bard_act',
      'A healing song',
      'Recover 5 health. The song is about you. It rhymes “Elisabeth” with “nice to meet the death”. It still works.',
    ],
    ballad: () => [
      'bard',
      'A sad ballad about the next boss',
      'She goes ahead and sings it to them. The next boss starts the fight sniffling: stunned for 3 turns.',
    ],
    gamble: o => [
      'fortune_act',
      'Pay for a fortune',
      o.done
        ? o.got === 'skill'
          ? `The ball shows you a spell: you learn <b>${BN[o.s2][1]}</b>.`
          : GOT[o.got]
        : 'A potion, a fish, 15 coins or a new skill. Nobody knows which, least of all Madame Opaline.',
    ],
    sharpen: () => [
      'smith_act',
      'Sharpen your broom',
      '+1 broom damage until this attempt ends. “Bristles of steel. Well, of bristles. But sharp.”',
    ],
    study: o => [
      'tortoise',
      `Study together: learn ${BN[o.s[0]][1]}`,
      `${tag(o.s[0])}${btext(o.s[0])}. It takes so long that Whiskers sleeps through the first 6 turns of the next floor.`,
    ],
    nap: () => [
      'tortoise_act',
      'Have a little nap with him',
      'You wake up stronger: 2 more health until this attempt ends. Whiskers joins in: your bond grows by 2.',
    ],
  };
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
  // The four endings. Gentle magic brings Grimble upstairs as a friend, mighty magic puts him back in his jar,
  // a bit of both gives him a job, and both with the whole Grimoire lets Whiskers give him one of his lives.
  const END = {
    little: [
      'The Kind Witch',
      [
        'You do not fight Grimble. You sit down on the floor next to him, the way Mama sits with you when you are upset, and you wait.',
        'After a while he stops flickering. “Nobody ever waits for me,” he says, very quietly. You hold out your hand. “Come upstairs. There is tea, there is cake, and nobody is going to put you in a jar.”',
        'Upstairs, Nana takes one look at him and sets another place at the table. Mama sighs and fetches a fourth cushion. Grimble eats his first cake in fifty years and only sets one napkin on fire. Whiskers lets him have the chair next to his. Just this once. Every day.',
      ],
    ],
    mighty: [
      'The Mighty Witch',
      [
        'Grimble throws every trick he has. You throw bigger ones. The Heart Beneath the House shakes, the candles go out, and when the smoke clears, Grimble is very small and very surprised.',
        'You pick up the old jam jar from the floor, the one he came out of, and put him back in. The lid clicks shut. He presses his nose to the glass and does not giggle any more.',
        'Upstairs, the Grimoire goes back on its shelf and the jar goes back on the top one, where it stood for fifty years. Mama says you were very brave. Nana says nothing at all. Late at night, Whiskers sits under the shelf and looks up at the jar for a long time.',
      ],
    ],
    wise: [
      'The Wise Witch',
      [
        'Halfway through a spell you stop. Grimble is not attacking. He is showing off. He has spent fifty years alone in a jar, and all he wants is something to do.',
        '“Somebody has to look after this cellar,” you tell him. “Somebody who knows every room. Who moves them about at night, keeps the monsters in line, and tells us when something strange gets in.” Grimble puffs out his chest so far that he nearly falls over.',
        'So now he is the Keeper of the Cellar. Every night he rearranges the rooms, which is why the cellar is never the same twice. On Sundays he comes up for tea, nearly on time, with a report nobody asked for. Whiskers checks it. It is mostly about mice.',
      ],
    ],
    family: [
      'A Life to Give',
      [
        "With all nine pages, the Grimoire tells the whole story: Nana's spell, Nana's mistake, and a little creature made of magic and nothing else. Magic can giggle, borrow and break things. It cannot stay. Grimble is already starting to fade.",
        "Whiskers walks past you, sits down in front of Grimble and looks at him for a long time. Then he touches Grimble's nose with his own. A spark, a purr, and on the floor sits a small purple kitten with glowing eyes, very surprised to have paws.",
        "“A witch's cat has nine lives so that he can give them away,” Nana whispers. “Only to someone he has chosen.” Upstairs, the kettle goes on and the whole family squeezes round the table, a new little cat in the middle. Whiskers has a younger brother now. He pretends not to care, and washes the kitten's ears every evening.",
      ],
    ],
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
  /*PL*/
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

  // ---- input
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
}

// English words for everything that happens in the game. pl.js puts the Polish ones over them, key by key.

// Words on screens and in the panel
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
  lookBox: '<b>Something to break.</b> Walk into it to break it open: coins, potions, fish, or now and then a monster.',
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

  lookDog: '<b>Daffy, a little lost mutt.</b> His bone is somewhere on this floor. Pick it up and walk into him.',
  lookVisit: '<b>Daffy.</b> Just visiting. He runs home in a moment.',
  carryBone: 'You are carrying Daffy’s bone.',
  dogT: 'Daffy',
  dogSub:
    'Daffy lives in the kitchen now, in his own bed next to Whiskers. Now and then he runs down to the cellar to help you for a moment.',
  petDog: 'Pet Daffy',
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
  angry_teapot: ['Angry Teapot', 'Cannot walk. Blows steam along a straight line: the red tiles. Permanently annoyed.'],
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
const FOLK = {
  owl: ['owl', 'Mrs. Hoot, the librarian'],
  agatha: ['ancestor_act', 'Great-Grandma Agatha'],
  dog: ['dog_shy', 'Daffy, a little lost mutt'],
};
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
  owlthanks: () => '“Only sixty years late. Hoo.” Mrs. Hoot stamps the book and hands you a page from the back shelf.',
  owlbye: () => '“Shh,” says Mrs. Hoot, and goes back to her stamping.',
  agathaask: n =>
    `“Too dark to knit, dear,” says Great-Grandma Agatha. “Light ${n === 1 ? 'one more candle' : n + ' more candles'} for me?”`,
  agathathanks: () =>
    '“Much better.” Great-Grandma Agatha’s needles click, and she hands you something she has just knitted.',
  agathabye: () => '“Off you go, dear. Wrap up warm.”',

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
};
const roomName = k => (RM[k] ? RM[k].n : 'the cellar');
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

  slide: ['Whee!', 'p'],
  chute: ['Whoosh!', 'p'],
  bonk: ['Bonk!', 'p'],
  bridge: ['Plop!', 'p'],
  prickly: ['Prickly!', 'p'],
  latebook: ['A book!', 'p'],
  owlthanks: ['Hoo!', 'p'],
  agathathanks: ['Knitted!', 'p'],

  dogbone: ['A bone!', 'p'],
  dogthanks: ['Woof!', 'p'],
  dogvisit: ['Woof!', 'p'],
};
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
  bone: 'Daffy’s bone. Carry it back to him.',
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
  slippers: ['slippers', 'Toasty slippers', 'You can walk across lava', 'Tested by a dragon. The dragon kept a pair.'],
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

  box: 'Jars, baskets and book piles break when you walk into them: coins, potions, fish, or now and then a monster.',
  jam: 'Jam is sticky. A monster that walks or is knocked into it is stuck for a while. Your boots are jam-proof.',
  steal: 'Sock Goblins steal coins and run. Whiskers loves hunting them, and Flame reaches far.',
  storm: 'Lightning hits the red tiles next turn. It hits monsters too, so lure them there.',
  tick: 'In the Clockwork Closet everything freezes every sixth turn. Plan your big hit for that moment.',
  candle: 'Lit candles show things on the floor. Each candle can be lit once.',
  shy: 'A shy monster does not fight back while it hides its face. Chase it!',
  flip: 'A flipped Pot Crab is helpless for 3 turns, and every hit does 2 more.',

  dog: 'A little lost dog sits here, too shy to ask for help. His bone is lying somewhere on this floor: pick it up and walk into him.',
  dogvisit:
    'Now and then Daffy runs down to help for a moment. He never fights, nothing can hurt him, and he goes home by himself.',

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

  t_move:
    'Walk with the arrow keys or WASD; on a phone, tap the board next to the Little Witch. Walk into a monster to hit it with your broom.',
  t_cat: 'Whiskers moves and fights by himself. The little icon over his head shows what he is up to.',
  t_spell:
    'Keys 1, 2 and 3 cast your spells: Flame, Swap and Catnip. After casting, a spell needs a few turns to recharge.',
  t_stairs: 'Find the stairs down to reach the next floor. Every step down heals you 2.',
};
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
    () => (G.active ? T[G.active][2] + '.' : 'Something to use goes here. Look around the cellar, or ask the wizard.'),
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
L.broomName = () => (on('clean') ? 'Clean sweep' : on('blood') ? 'Battle broom' : 'Broom');
L.broomText = () =>
  `Walk into an enemy to hit it for <b>${broomDmg(G)}</b>.${on('clean') ? ` Every ${on('clean') > 1 ? 'third' : 'fourth'} hit stuns for 2 turns (bosses take 2 more instead).` : ''}${on('blood') ? ` Each monster it defeats adds 1 damage, up to +${on('blood') > 1 ? 5 : 3}. ${on('blood') > 1 ? 'Getting hurt takes none of it away.' : 'Getting hurt takes away 1.'}` : ''}`;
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
const ENDN = {
  little: 'The Kind Witch',
  mighty: 'The Mighty Witch',
  wise: 'The Wise Witch',
  family: 'A Life to Give',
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
  feather: () => ['quill', 'Trade a potion for a feather', '+1 broom damage until this attempt ends. Costs 1 potion.'],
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

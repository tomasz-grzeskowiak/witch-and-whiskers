# Witch & Whiskers: Nine Lives Below

Game design document. Describes the version in this folder. Tables are generated from the code.

## The game in short

A cosy, funny, turn-based mini-roguelike in pixel art. Elisabeth (Ellie), a young witch in training, and her mischievous black cat Whiskers go down into the magical cellar under the family kitchen to catch Grimble, a small chaos creature who stole the Family Grimoire. The cellar rearranges itself every time: nine floors picked from twenty rooms. When Elisabeth is defeated, Whiskers spends one of his nine lives to bring her home, and she starts again a little stronger.

*One little witch. One mischievous cat. Nine lives. Endless trouble.*

- **Platform:** browser, desktop and phone, one HTML file, no server
- **Language:** English
- **One attempt:** about 200 turns to a win or a defeat
- **Tone:** cosy, silly and warm: a family story about three generations of witches, a cat, and a small creature that was left alone for too long

## Story

Elisabeth lives with Mama, Nana and Whiskers. The house has three rules: never mix potions without permission, never feed magical creatures after midnight, and never go into the cellar without permission.

One evening Nana is making plum jam. Whiskers climbs the top shelf and knocks over an old jar. Out pops Grimble, small and purple with glowing eyes. He grabs the Family Grimoire, giggles and dives into the cellar. Whiskers goes after him, and so does Elisabeth.

The secret, learned in pieces from the Grimoire pages, the memories after each boss, the fireside stories in the kitchen and the ending: Nana made Grimble by accident when she was ten, with a forbidden spell. He was not bad, only bored, so her mother put him in a jar "until Annabelle is old enough to look after him". Nana never went back for him. He has been in that jar for fifty years.

The magical cellar is so large because Mama, at nine, made it bigger. Twice.

### Characters

| Who | Look | Role |
|---|---|---|
| The Little Witch (Elisabeth) | Young, dark blonde hair, brown eyes, purple witch outfit and big hat | The player. Curious, brave, a bit impulsive |
| Whiskers | Black cat, bright eyes | Moves by himself, has nine lives, has opinions. In Polish he is Wąsik |
| Mama Witch (Beatrice) | Short dark brown hair, brown eyes, emerald, cream and brown clothes | Strict but loving. Sells what protects: more health, more potions |
| Nana Witch (Annabelle) | Red hair, blue eyes, copper and burgundy clothes | Playful, a little chaotic. Sells what hits harder: her broom, a quicker Flame. Tells stories. Secretly made Grimble |
| Daffy | A little golden mutt with floppy ears | Lost in the cellar, too shy to ask for his bone back. Once rescued he lives in the kitchen and now and then runs down to help. Never fights, never replaces Whiskers. In Polish he is Daffinek |
| Grimble | Purple, round, floating on smoke; big curled horns with purple fire on the points, angry glowing eyes, a grin full of fangs | The thief and the last boss. Lonely rather than evil. In Polish he is Grymas |
| Bartholomew the Mostly Wise | Wizard | Gives away magic things |
| Pim | Travelling merchant | Sells potions, fish and skills |

The game calls the family by these titles: the Little Witch, Mama Witch and Nana Witch (in Polish Mała Wiedźma, Mama Wiedźma and Nana Wiedźma; short Mama and Nana). Their own names come up rarely: in the intro, on the Grimoire pages, and when Mama is cross.
| Gerald | A polite ghost | Health or skills |
| Ms. Quill | A raven who takes notes | Weakens the next boss |
| A lost knight | Tiny knight, huge armour | A spare helmet, or Nana's tin opener |
| Rosie the Bard | Green feathered hat, lute | A healing song, or a ballad that leaves the next boss sniffling |
| Madame Opaline | Fortune teller with a crystal ball | A paid fortune with a random prize, or a look at the next rooms |
| Bjorn the Blacksmith | Hammer in one hand, knitting needles in the other | Sharpens the broom, or knits something to wear |
| Professor Shellby | Tortoise with glasses and books | Teaches a skill (slowly: Whiskers naps at the start of the next floor), or a nap that makes you tougher and grows the bond |

### The Family Grimoire

Nine pages replace the old diary. Grimble dropped them in the cellar; they turn up in explore rooms, in order, and are kept forever.

1. **Elisabeth's first spell.** In crayon: "LIGHT A CANDEL." Mama's note: candle lit, curtains also lit.
2. **Mama's healing potion.** Dew, mint, honey and "a kind word, said out loud, while stirring". The kind word is not optional.
3. **The first magical cat.** A black kitten that sat on the first witch's spellbook and would not move.
4. **Nana's secret plum jam.** You must sing while you stir. Eleven verses, nine of them about cats.
5. **A forbidden spell.** The spell of making something from nothing. Scorch marks and a small purple paw print.
6. **Mama's childhood.** Beatrice's drawings: "Mum when I made the cellar bigger." "...bigger AGAIN."
7. **Nana's experiment.** Annabelle, age ten: something small and purple came out. She named it Grimble.
8. **Where Grimble came from.** He was not bad, only bored. A jar "for now". "I never went back for him."
9. **The secret of the nine lives.** A witch's cat has nine lives so that he can give them away, to someone he has chosen.

### Bosses and memories

The three bosses on floors 3, 5 and 7 are picked from seven. Each one has its own room, says something before the fight, leaves a trophy in the kitchen and, on the way, a piece of the story.

| Boss | Room | Fight | Trophy in the kitchen |
|---|---|---|---|
| King Jellybelly | The Sticky Kingdom | Makes a new Kevin (small slime with a bow tie) every 5 turns; the floor is full of jam | Kevin in a jam jar |
| Queen Silka | The Silken Palace | Throws webs at the red tiles every 4 turns | A slightly sticky curtain at the window |
| King Rattlebones | The Royal Lost and Found | Charges along the red line; calls two skeletons once when hurt. Wears Nana's slippers | Nana's slippers |
| Professor Patchwork | The Room of Very Bad Ideas | Three phases: bursts of red tiles, then calls toys, then charges | A small, singed teddy on a chair |
| Mother Fluff | Under the Big Bed | A dust ball with a bow who moves every other turn. Every 3 turns, when the witch is within 3 tiles, she sneezes dust on a 3 x 3 patch of red tiles in front of her. At two thirds and one third of her health two dust bunnies (3 health), her children, jump off her and she gets smaller; each falls apart into two little ones (1 health). The feather duster takes 5 off her. Toy blocks in the room | Small and sleepy under the kitchen table |
| Lady Earl Grey | The Tea Party That Never Ended | A porcelain teapot who moves every other turn. Every 3 turns she pours tea in four straight red lines from where she stands, without stopping. Once, below half health, she calls two teacups. Her knight Sir Kettle stands at her side from the start: his pot-lid shield takes 2 off every hit (to at least 1), he charges along a red line, and after a charge he is out of breath for 2 turns (no shield, every hit does 2 more). When he falls she pours every other turn | On the table, pouring the tea; Sir Kettle boils the water |
| Baron Von Wardrobe | The Lost Socks Department | A grand old wardrobe with a monocle who moves every other turn and uses a trick every other turn. Phase I (above 70% health): rolled socks along the four diagonals (3 tiles each) and a coat hanger along the straight line to the witch (1 more damage). Phase II (70 to 40%): also calls a sock goblin or a sock serpent, in turn (never more than 3 alive), and shoots his bottom drawer over the 3 x 2 tiles in front of him (1 damage, but it pins you like a web). Phase III (below 40%): laundry disaster instead of socks, 7 red tiles round the witch, always leaving one tile next to her clear. His laundry baskets can hide a goblin or a serpent; the two laundry chutes still work | The Legendary Missing Sock, in a miniature wardrobe on the chest |
| Grimble | The Heart Beneath the House (always floor 9) | Blinks around, burns red tiles, calls wisps below half health, and borrows a trick from every boss met in this attempt (a Kevin, webs, a charge, toys, Mother Fluff's sneeze, Lady Earl Grey's tea or the Baron's socks) | In the kitchen afterwards, the warmest ending reached so far decides where he is: a purple kitten by Whiskers' basket, Grimble on a chair at the table, Grimble in the cellar doorway as its Keeper, or (after the Mighty Witch only) back in his jar on the jam shelf |

Boss health grows with depth: the same boss has 1.3 times the health on floor 5 and 1.8 times on floor 7. On floor 7 bosses also hit 1 harder. A big health bar with the boss's name sits on the top wall during the fight. With the bot, a boss floor takes about 32 to 38 turns.

### A miniboss: Lady Looking Glass

When the Hall of Silly Reflections comes up on floor 2 or deeper, Lady Looking Glass, a very vain golden mirror, waits there instead of the room's usual monsters, with a will-o'-wisp, a heal-o'-wisp and a mirror witch, the witch's own reflection. She talks before the fight like a boss, and the stairs stay locked until she falls. She has less health than a boss (20, plus 17% for every floor below the second), gives no memory, and leaves a trophy: the Vain Mirror on the kitchen windowsill. When she falls her helpers are gone too.

- Blue reflection: while a will-o'-wisp lives, everything she does hurts 1 more (her glass turns blue).
- Green reflection: every third turn the heal-o'-wisp mends the most hurt monster within 4 tiles, her first and by 3 (others by 2). It never attacks and keeps close to her (elsewhere, to the nearest monster).
- Mirror shield: Flame, burning and Trick swap do half damage to her (at least 1). The broom and Whiskers hit her in full. Nothing is reflected back at the witch: a spell never costs the player health.
- Shatter: every 3 turns, within 5 tiles, magic shards are marked in an X round the witch (her tile and the four diagonals); one step sideways gets her out.
- Mirror swap: now and then she swaps the witch and Whiskers.
- Vanity: about one turn in seven she only admires herself.

After each of the three bosses, a memory, always in this order: a note from Grimble on a jam label ("GRIMBLE IS BORED. GRIMBLE WANTS TO PLAY."), Grimble's crayon drawing of three witches and a cat at the table with a small purple blob at the end ("ME TOO?"), and the label of the broken jar in Nana's young handwriting: "Sorry, little one. Jar for now." Together they say what the secret ending answers: Grimble is not wicked, he is lonely.

Each secret has one place: the Grimoire pages tell how Grimble was made and why the cellar is so big, the memories tell how Grimble feels, the fireside stories are about the family and the cat.

### Endings

The ending depends on the charms (gentle magic) and hexes (mighty magic) picked in that attempt, counting levels.

| Ending | When | In short |
|---|---|---|
| The Kind Witch | Mostly charms, or neither | Elisabeth sits with Grimble until he calms down and takes him upstairs. Nana sets another place: Grimble is a friend now and sits at the table |
| The Mighty Witch | Mostly hexes | She beats him and puts him back into his old jam jar, which goes back on the top shelf where it stood for fifty years. Nobody is very happy about it |
| The Wise Witch | Both sides: the smaller one is at least 30% of all levels | Grimble gets a job: Keeper of the Cellar. He rearranges the rooms every night (which is why the cellar is never the same) and comes up for tea on Sundays |
| A Life to Give (secret) | The Wise Witch with all nine Grimoire pages | Grimble is made of magic only and starts to fade. Whiskers gives him one of his nine lives, and he becomes a small purple kitten: Whiskers' younger brother |

## The Daily Cellar

One expedition a day, the same for everybody: the route and every floor (rooms, walls, hazards, monsters, items) come from the date. Each floor is built from the date and the floor number, so it does not matter how you played on the floors before. Fighting and the cat's choices are still random.

- Everybody starts equal: 12 health, broom 2, one potion, no upgrades, no skills from home, and Whiskers without a chosen character.
- One try a day. A defeat costs Whiskers no life and gives no rebirth bonus. Coins, Grimoire pages, trophies and endings found still count.
- At the end: the route as a row of room emoji, the floor reached or the ending, the number of turns and a text to copy and share. The kitchen table keeps the best result and the daily streak.
- Leaving a Daily Cellar halfway records the floor you reached.
- With the bot, a daily player reaches floor 5 in the middle and about 1 in 14 catches Grimble (`DAILY=1 node tools/bot.js`).

## How a turn works

1. Elisabeth acts: moves, hits by walking into a monster, casts a spell, uses an item, drinks a potion or waits.
2. Red tiles from the previous turn strike.
3. Whiskers acts.
4. Monsters act and may mark new red tiles.

The board is 9 x 9 tiles inside a wall. Stairs down are on the top row. On floors 3, 5, 7 and 9 they are locked until the boss falls, and on a floor with Lady Looking Glass until she falls. Going down heals 2.

### The cellar: 9 floors from 22 rooms

Every attempt builds a new route from a seed: floor 0 is the kitchen, floors 1, 2, 4, 6 and 8 are five different explore rooms out of fourteen, floors 3, 5 and 7 are three different boss rooms out of seven, and floor 9 is always the Heart Beneath the House. No room repeats in one attempt. The same seed always gives the same route. Every floor is checked: the stairs, every monster and every breakable thing can be reached on foot, counting soap slides and laundry chutes, and a friend who lives in a room never blocks the way.

Each room has its own tiles, colours, props, monsters and hazards. Monster health grows with the floor, not the room, so a room is never too hard just because it came early.

| Room | Monsters | Special |
|---|---|---|
| Nana's Jam Pantry | mouse, grumpy jam, slime, pot crab, angry teapot | Jam on the floor; breakable jam jars |
| The Forgotten Playroom | dust bunny, sock goblin, alarm clock, hungry book, mouse | Letter blocks you push by walking into them: a block fills lava or water, bonks a monster for 3 (and stuns it a turn), and topples over if it cannot move. Toy boxes, often with a monster inside |
| Nana's Mushroom Nursery | mushroom, slime, spider, snapdragon, armoured spider | Glowing mushrooms heal |
| The Hungry Garden | hedgehog (only here), snapdragon, mushroom, spider, bat | Hedgehogs; water and compost |
| The Frog Bathhouse | towel ghost, pot crab, sock serpent, sock goblin, slime | Soap: step on it and you slide to the far side, unless something lying there stops you. Monsters knocked onto it slide on. Water |
| The Overdue Library | hungry book, flying book, will-o'-wisp, skeleton, spider | Mrs. Hoot the owl and her overdue book: once she has it back she hushes the room, so hungry books fall asleep again and flying ones are stunned for 5 turns. Book piles that break open |
| The Clockwork Closet | alarm clock, mouse, bat, skeleton, dust bunny | Every 6th turn the clocks strike: all monsters stop for a turn and your spells recharge 1 faster. The alarm clocks count on their own |
| The Hall of Silly Reflections | mirror witch, bat, will-o'-wisp | The mirror witch copies your steps, mirrored. From floor 2 on, Lady Looking Glass waits here with her wisps instead, and the stairs stay locked until she falls |
| Mama's Old Potion Laboratory | slime, pot crab, will-o'-wisp, grumpy jam, storm cloud | Bombs and potion crates |
| The Unfinished Bakery | union cupcake, angry teapot, mouse, grumpy jam, dust bunny | Two conveyor belts: whoever stands still on one at the end of a turn is carried one tile along it, monsters into the hot trays too. Walking across is never stopped. Hot trays (lava); cupcakes heal |
| The Weather Cupboard | storm cloud, will-o'-wisp, bat, towel ghost, armoured spider | Every 4th turn lightning strikes 3 red tiles near you, monsters included |
| The Cave of a Thousand Candles | will-o'-wisp, heal-o'-wisp, skeleton, armoured spider, bat, mouse | Dark: you see only near you, Whiskers and lit candles. Walk into a candle to light it and find something. Great-Grandma Agatha knits in a corner; when her candles are lit, the armoured spiders on the floor, who wear her sweaters, fight for you for 20 turns |
| The Moon's Bedroom | counting sheep, alarm clock, towel ghost, heal-o'-wisp, bat, will-o'-wisp | Moonbeams heal |
| The Secret Kingdom of Cats | mice and a bat | Easy. Fish, +5 bond |
| The Sticky Kingdom | King Jellybelly | Boss room, jam everywhere |
| The Silken Palace | Queen Silka | Boss room |
| The Royal Lost and Found | King Rattlebones | Boss room with lava |
| The Room of Very Bad Ideas | Professor Patchwork | Boss room with bombs |
| Under the Big Bed | Mother Fluff | Boss room with toy blocks |
| The Tea Party That Never Ended | Lady Earl Grey and Sir Kettle | Boss room |
| The Lost Socks Department | Baron Von Wardrobe | Boss room. Two joined laundry chutes (one in the top half, one in the bottom): step into one and you come out of the other, monsters knocked in too. Water; laundry baskets that can hide a sock goblin or a sock serpent |
| The Heart Beneath the House | Grimble | Final room, always floor 9 |

Old saves from before the rooms existed are upgraded: they get a route, and an old Shadow fight becomes a Grimble fight. A run saved before the Lost Socks Department became the Baron's room (save version 7) gets another explore room wherever it still had the socks ahead.

### Friends who live in a room

Two rooms have somebody friendly in them. They stand still, block one tile, and you talk to them by walking into them (that takes a turn). Each helps once; a question mark over the head means she still has something for you, a heart means she has helped.

| Friend | Room | What she wants | What she gives |
|---|---|---|---|
| Mrs. Hoot, the librarian (an owl) | The Overdue Library | Her overdue book, which lies somewhere on the floor. You carry it over your head | A magic page: a charm if you have more charms than hexes, a hex if more hexes, a coin toss if even |
| Great-Grandma Agatha (a ghost) | The Cave of a Thousand Candles | Three lit candles (fewer if the room has fewer) | Something to wear, knitted on the spot |

### Daffy, the little lost dog

Until somebody brings him home, Daffy (in Polish Daffinek) can be sitting on any ordinary floor from floor 2 on, with a question mark over his head: a 30% chance on each such floor that has no other friend, never in the cats' room and never in the Daily Cellar. His bone lies somewhere on the same floor. Pick it up (you carry it over your head, like Mrs. Hoot's book) and walk into him: he grabs it and runs up the stairs. If you leave the floor without giving it back, the bone stays behind and Daffy turns up lost again some other time.

From then on (`meta.dog`):

- He sleeps in his own bed next to Whiskers' basket in the kitchen. Click the bed to pet him; he shows a different mood each time (wagging, licking your nose, cuddling Whiskers, wearing your hat, a butterfly on his nose...).
- On about one ordinary floor in four he runs down for three turns. Never on a boss floor (he is scared of bosses) and never in the Daily Cellar. He turns up on a free tile next to the witch and does one good thing, chosen at random from what makes sense:

| Help | What happens |
|---|---|
| Digs | A chest appears on his tile |
| Brings a potion | +1 potion in the bag |
| Shields | The next hit on the witch is blocked (only when she has no shield yet) |
| Barks | The nearest awake monster within 4 tiles (never a boss) stands still for 3 turns. Only when a monster is near, and then twice as likely |

He never fights, nothing can hurt him, nobody can steer him, and he goes home by himself. Whiskers stays the witch's partner. On the win screen Daffy cheers with the family (after the Mighty Witch he looks shy).

### Reading the board

Walls are darker than the floor and raised: a light top edge, a dark front and a shadow on the floor below. Furniture, jars and toy blocks stand on a shadow. Under the mouse, a tile gets a light frame when you could stand there, and the line under the board says what the tile is: floor, wall, furniture, soap, a chute, a belt and its direction, and so on.

## Whiskers

An icon over him shows his plan for the next turn.

| Plan | When | What he does |
|---|---|---|
| Following | No prey within 5 steps | Stays close to Elisabeth |
| Hunting (sword) | Mice, bats, spiders, slimes, wisps or bones nearby | Goes after them, 1 damage |
| Scared (shield) | A big monster or boss within 2 tiles | Keeps away |
| Napping (zzz) | 12% chance a turn | Sleeps for 3 turns |
| Brave | After eating a fish, 15 turns | Attacks anything, +1 damage, no naps |

A monster that hits him makes him leave for 6 turns. He cannot die.

### Bond

The bond grows by 3 for every floor and 1 for every monster he defeats, by 5 in the Secret Kingdom of Cats, by 2 for a nap with the tortoise and by 1 for petting him in the kitchen (once a day). Levels at 12, 60, 160. From level 1 the player picks his character in the kitchen.

| Character | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| Hunter | Never scared: attacks big monsters and bosses too. | Never scared, attacks even bosses and sees prey from further away. | Never scared, attacks even bosses, sees further and scratches 1 harder. |
| Thief | Steals 1 extra coin from each monster he defeats, and 2 on every new floor. | Steals 2 extra coins from each monster he defeats, and 4 on every new floor. | Steals 2 extra coins from each monster he defeats, 6 on every new floor, and sometimes a potion. |
| Lazybones | Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 4 per floor. | Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 6 per floor. | Naps more often, but heals you 1 health per turn while he sleeps, wherever he is. Up to 8 per floor. |

## The four basics, charms and hexes

Charms are gentle magic: they protect. Hexes are mighty magic: they destroy. Each basic has one of both, with two levels. Picking one side closes the other until the attempt ends. Colours change with the side: flame, sparks, broom, cat eyes and Elisabeth's clothes (light for charms, dark red for hexes, dark hat with a light dress for both).

| Basic | Without magic | Recharge |
|---|---|---|
| Broom | Walk into a monster: 2 damage | none |
| Flame (1) | 2 damage to the nearest monster within 4 tiles in sight. Lights bombs next to the target | 5 turns |
| Swap (2) | Trade places with Whiskers at any distance and wake him | 4 turns |
| Catnip (3) | Whiskers leaps at the monster nearest to Elisabeth: 3 damage and a 2-tile knockback. He picks the side that sends it into lava, water, jam or a bomb | 8 turns |

| Basic | Side | Name | Level 1 | Level 2 |
|---|---|---|---|---|
| Flame | Charm | Hearthfire | Flame also heals you 1 | Flame hits 2 enemies and heals you 1 for each |
| Flame | Hex | Wildfire | Flame sets the enemy on fire: 1 damage a turn for 4 turns | The fire burns for 2 a turn, and spreads when a burning enemy dies |
| Swap | Charm | Safe step | Swap gives you a shield that stops the next hit | Swap also heals you 1 |
| Swap | Hex | Trick swap | Swap places with the nearest enemy instead of Whiskers: 4 damage and stunned for 2 turns | 7 damage, and everything next to it is stunned too |
| Catnip | Charm | Loyal cat | After Catnip, Whiskers is brave for 5 turns and attacks anything | Brave for 8 turns, and his kills heal you 1 while he is brave |
| Catnip | Hex | Feral cat | Catnip does double damage, then Whiskers runs off for 2 turns | Catnip also hits everything around the target, and Whiskers is back after 1 turn |
| Broom | Charm | Clean sweep | Every fourth broom hit stuns the enemy for 2 turns. Bosses take 2 more damage instead | Every third broom hit |
| Broom | Hex | Battle broom | Each monster the broom defeats makes it hit 1 harder, up to +3. Getting hurt takes away 1 | Up to +5, and getting hurt takes none of it away |

### Plain skills

After every floor the player picks one of three cards: usually one charm, one hex and one plain skill.

| Skill | Effect | Max |
|---|---|---|
| Warm heart | +3 health | 3 |
| Sharp claws | +1 damage for Whiskers | 2 |
| Quick spells | Spells recharge one turn faster | 2 |
| Thorned dress | Whoever hits you loses 1 health | 2 |
| Harvest | Every third kill heals 1 health | 1 |
| Amulet | Every fourth blow does no harm | 1 |

## Two item slots

One thing to wear (always on) and one thing to use (key 5). Found on the floor or given by the wizard. When a slot is full, the game asks whether to swap.

| Wear | Effect | Remark |
|---|---|---|
| Nana's wool socks | Spider webs no longer make you lose a turn | Itchy. Unstoppable. |
| Duck boots | You can walk on water, where nobody can follow and magic fire cannot hurt you | They quack a little. |
| Toasty slippers | You can walk across lava | Tested by a dragon. The dragon kept a pair. |
| Little bell | Whiskers no longer runs off when a monster hits him | He hates it. He will not take it off. |
| Tea cosy hat | You start every floor with a shield that stops one hit | Keeps your head warm and mostly attached. |
| Very old cheese | Mice leave you alone unless you hit them first, and the golden mouse does not run away | Possibly older than Nana. |
| Reading glasses | Flame reaches 6 tiles instead of 4, and you can spot hungry books | Also good for small print. |
| Nana's tin opener | The broom goes through pots, pot lids and sweaters, and no monster jumps out of jars and boxes | It opens anything. |
| Oven mitts | Red tiles hurt 1 less, at least 1 | Two left hands. |

| Use | Effect | Recharge | Remark |
|---|---|---|---|
| Love letter | The nearest ordinary monster within 5 tiles fights for you for 12 turns | 16 turns | “Do you like me? Tick yes or yes.” |
| Pocket watch | Goes back 3 turns: health, monsters, everything | 20 turns | It is always ten to tea. |
| Snow globe | All monsters in sight freeze for 3 turns, bosses for 1 | 14 turns | Contains one very small, very confused village. |
| Endless cocoa | Heals you 4 | 18 turns | With marshmallows. This is not negotiable. |
| Turnip wand | Turns the nearest ordinary monster within 5 tiles into a turnip. Eat it to heal 2 | 18 turns | It was supposed to make princes. |
| Feather duster | Sweeps every monster next to you (corners too) two tiles away and stuns it for a turn. Dust bunnies are gone without splitting, Mother Fluff loses 5, other bosses 1 | 12 turns | Mama approves. |

## On the floor

| Thing | What it does |
|---|---|
| Coins, chest | 3 coins; 5 coins plus the floor number |
| Potion | One more potion (heals 6) |
| Fish | Whiskers is brave for 15 turns |
| Gold page, red page | A random charm, a random hex (from floor 2) |
| Magic item | Something to wear or use |
| Grimoire page | The next page of the Family Grimoire |
| Room snack | Glowing mushroom, cupcake or moonbeam: heals 2 |
| Turnip | Used to be a monster. Heals 2 |
| Jars, baskets, book piles | Walk into them to break them: coins, a potion, a fish, dust, or sometimes a monster pops out. They block the way until broken |
| Candles | In the dark room: walk into one to light it. It lights the room around it and drops something useful nearby |
| Lava (or hot trays) | Nobody walks in without toasty slippers. Ordinary monsters knocked in are gone |
| Water | Nobody crosses without duck boots. Stuns monsters knocked in for 2 turns. Puts out magic fire |
| Jam | Elisabeth walks through. Monsters that walk onto it lose a turn, monsters knocked into it are stuck |
| Bomb (or potion crate) | Walk into it to knock it up to 3 tiles and light it. Explodes after the next move: 5 damage to monsters, 3 to Elisabeth. Breaks jars and flips crabs |

## Monsters

Every monster has one job of its own, lives where it makes sense, and has something that beats it. Monsters of one family look alike: the two books, the two wisps, and Mother Fluff with her dust bunnies.

| What | Good against | Poor against |
|---|---|---|
| Broom | wisps, bats, mirrors | pots, pot lids and sweaters (unless you wear the tin opener) |
| Flame | paper (+1 on both books), wool (burns the armoured spider's sweater off) | wisps (-1), Lady Looking Glass |
| Catnip | pot crabs, breaking up a cupcake union, anything near lava | fliers over lava |
| Feather duster | dust bunnies, Mother Fluff, being surrounded | other bosses |
| Any hit at all | alarm clocks (snooze), sheep (the count starts again when one falls) | curled hedgehogs |

Health of ordinary monsters grows by 38% of the base for every floor beyond their tier, up to 5 floors. From floor 6, the weakest monsters hit 1 harder.

| Monster | Health | Damage | Coins | Tier | Notes |
|---|---|---|---|---|---|
| Mouse | 1 | 1 | 1 | 1 | Weak and jumpy. Mostly here for the jam. |
| Slime | 3 | 1 | 1 | 1 | Moves every other turn, but keeps growing. |
| Bat | 2 | 1 | 1 | 1 | Flies unpredictably. |
| Grumpy Jam | 4 | 1 | 2 | 1 | Slow. Splashes jam on the red tiles around it. Has been angry since someone labelled him strawberry. |
| Sock Goblin | 3 | 0 | 2 | 1 | Hits nobody. Steals coins and runs; catch him within 6 turns to get them back. |
| Dust Bunny | 3 | 1 | 1 | 1 | Mother Fluff's child. Splits into two little dust bunnies (1 health, jumpy) when it falls. The feather duster removes it whole. |
| Spider | 3 | 1 | 2 | 2 | Its bite webs you, and you lose a turn. |
| Mushroom | 4 | 1 | 2 | 2 | Cannot move. Sneezes spores on the red tiles. |
| Towel Ghost | 4 | 1 | 2 | 2 | Shy: after a hit it hides its face for 2 turns and backs away. |
| Angry Teapot | 5 | 2 | 3 | 2 | Cannot walk. Blows steam along a straight line. |
| Mirror Witch | 4 | 2 | 3 | 2 | Copies every step you take, mirrored left to right. |
| Skeleton | 4 | 2 | 3 | 4 | Gets up once after it falls. Step on the bones to scatter them. |
| Pot Crab | 4 | 2 | 3 | 3 | Its pot blocks 2 of the first two hits. Knock it back to flip it: stuck for 3 turns and takes 2 more. |
| Snapdragon | 5 | 2 | 3 | 3 | Cannot walk, bites anything next to it, cats included. |
| Hedgehog | 4 | 1 | 2 | 1 | Only in the garden. Curls up every other turn; while curled nothing hurts it except bombs, lightning and fire already burning, and Flame does not aim at it. Catnip still knocks it back. |
| Golden mouse | 2 | 0 | 12 | 1 | Rare: one floor in five from floor 2, any explore room but the cats' kingdom. Never fights, runs from you and goes home after 10 turns. |
| Hungry book | 5 | 3 | 4 | 5 | Looks like a normal book (shut, no face) until you come close. Flame does 1 more. |
| Alarm clock | 4 | 1 | 3 | 2 | Slow. Counts down from 5 (the number over it), then rings: all other monsters take two steps a turn for 3 turns, sleeping books and Whiskers wake up and the sheep lose count. Any hit starts it from 5 again. |
| Counting sheep | 4 | 0 | 2 | 2 | No damage. Jumps over the witch and counts; at three she loses a turn (never twice within 5 turns, like webs). Next to Whiskers it puts him to sleep. The count is shared by all sheep and starts again when one falls. Daffy sends them off. |
| Union cupcake | 6 | 1 | 3 | 2 | Slow. Monsters next to it take 1 less from every hit (at least 1, a small shield shows it). Not itself, and not while it is stunned. Leaves a snack. |
| Will-o'-wisp | 3 | 2 | 3 | 6 | Shoots in a straight line. Flame does 1 less. |
| Heal-o'-wisp | 3 | 0 | 3 | 3 | Never attacks; every third turn mends the most hurt monster within 4 tiles by 2 (Lady Looking Glass first and by 3). Flame does 1 less. |
| Armoured spider | 7 | 2 | 4 | 6 | Great-Grandma Agatha's sweater takes 2 off every hit until Flame burns it or the tin opener unravels it. |
| Flying book | 4 | 2 | 3 | 2 | Bites once, then flutters away for 2 turns. Flies over lava and water, so knocking it there does nothing. Can be hit wherever it hovers. Flame does 1 more. |
| Sock serpent | 4 | 2 | 3 | 2 | Sewn from odd socks. Bites from two tiles away along a straight line if nothing is in between. A hit of 3 or more ties it in a knot: it loses a turn. In the bathhouse and with the Baron. |
| Storm cloud | 3 | 2 | 3 | 3 | Flies. Every 3 turns, within 4 tiles, it marks the witch's tile and lightning strikes it next turn. Otherwise it drifts every other turn, keeping about two tiles away. |

Bosses bring helpers that never appear on their own:

| Helper | Health | Damage | Coins | Notes |
|---|---|---|---|---|
| Sir Kettle (with Lady Earl Grey) | 12, times the boss's floor factor | 2 | 5 | Pot-lid shield takes 2 off every hit; charges along a red line, then is out of breath for 2 turns |
| Teacup | 2 | 1 | 0 | Two of them, once, when Lady Earl Grey is half empty |

A room only sends monsters whose tier is at most one more than the floor.

| Boss | Health on floor 3 / 5 / 7 | Damage | Coins |
|---|---|---|---|
| King Jellybelly | 39 / 51 / 70 | 2 | 10 |
| Queen Silka | 38 / 49 / 68 | 2 | 12 |
| King Rattlebones | 44 / 57 / 79 | 2 | 12 |
| Professor Patchwork | 42 / 55 / 76 | 2 | 12 |
| Mother Fluff | 40 / 52 / 72 | 2 | 12 |
| Lady Earl Grey | 40 / 52 / 72 | 2 | 12 |
| Baron Von Wardrobe | 44 / 57 / 79 | 2 | 12 |
| Lady Looking Glass (miniboss, floors 2 / 4 / 6 / 8) | 20 / 27 / 34 / 40 | 2 | 10 |
| Grimble (floor 9) | 115 | 3 | 30 |

(The table of monster numbers is taken from `FOES` in `src/engine.js`; check there when they change.)

## Strangers between floors

After floors 2, 4, 6 and 8. The wizard always comes first; the rest are picked at random from nine, each once per attempt.

| Stranger | Offers |
|---|---|
| Bartholomew the Mostly Wise | One of: something to wear, something to use, or swapping one skill for another |
| Pim, travelling merchant | Potion (8 coins), fish (5), a skill (20). Buy as many as you like |
| Gerald, a ghost | Two skills for 3 max health, or a full heal |
| Ms. Quill, a raven | Next boss has 25% less health (10 coins), or +1 broom damage for a potion |
| A lost knight | A spare helmet: a shield at the start of each of the next 3 floors. Or Nana's tin opener, which he carries to get out of his armour (if you already wear it, directions instead: the names of the next 3 rooms, with one wrong detail) |
| Rosie the Bard | A healing song (+5 health), or a sad ballad: the next boss starts stunned for 3 turns |
| Madame Opaline | A fortune for 6 coins: a potion, a fish, 15 coins or a skill. And a free look at the next 3 rooms. Both can be taken |
| Bjorn the Blacksmith | Sharpen the broom (+1 damage, 12 coins), or a knitted thing to wear |
| Professor Shellby | Study a skill (Whiskers sleeps the first 6 turns of the next floor), or a nap: +2 maximum health for this attempt and +2 bond (only Gerald heals you in full) |

## Home base: the kitchen

The kitchen is floor 0, a permanent home. It is the painted kitchen picture with the family and the trophies drawn on top. Everything in it can be clicked (or reached with the buttons under it, for keyboard and phone).

| Station | What it does |
|---|---|
| Mama Witch | Defensive upgrades: sturdy hat (+2 health a level), healing potions (+1 starting potion). A new remark each visit |
| Nana Witch | Offensive upgrades: iron-bound broom (+1 broom damage), moonlight (Flame recharges faster). Remarks about the bosses you met |
| Whiskers' basket | Lives left, pet Whiskers (+1 bond once a day), choose his character, cat upgrades |
| The Family Grimoire | Read the pages found so far. Upgrades for learning: wider choice (4 skills to pick from), learned by heart (start with a random skill) |
| The bookshelf | Bestiary of every monster met |
| The trophy shelf | Things brought home from bosses; they also appear in the picture |
| The fireplace | Family stories, unlocked by Grimoire pages |
| The kitchen table | Notice board: deepest floor, rescues, wins, rooms seen, pages, endings found |
| Daffy's bed | Only after Daffy is rescued: pet him, and he shows a different mood each time |
| The cellar door | Start an attempt |

Coins, upgrades, the Grimoire, trophies, the bestiary and the bond are permanent. Every defeat adds 1 max health, up to +9. Elisabeth starts with 9 health. When Whiskers runs out of lives, a new moon rises and he has nine again, so nobody gets stuck.

| Upgrade | Effect per level | Cost of each level |
|---|---|---|
| Mama's sturdy hat | +2 health | 8, 14, 22, 32, 45 |
| Nana's iron-bound broom | +1 broom damage | 30, 70 |
| Cat gym | +1 damage for Whiskers | 25, 60 |
| Jam-jar potions | +1 starting potion | 12, 35 |
| Treats | Whiskers naps less often | 10, 20, 35 |
| Moonlight | Flame recharges one turn faster | 25, 55 |
| Nana's stories | Start with a random skill | 30, 80 |
| Wider choice | Choose from 4 skills instead of 3 | 40 |

## Look and sound

- 32 x 32 sprites (bosses and family portraits 48 x 48), drawn at double size without smoothing. Most come from AI-generated sheets cut by `tools/sprites.py` (the newest: Lady Looking Glass, the heal-o'-wisp, the sock serpent and Baron Von Wardrobe; before them Sir Kettle, Lady Earl Grey, Mother Fluff, the storm cloud and the flying book); Grimble, Professor Patchwork, the snapdragon (two frames: its jaws open when Elisabeth is two steps away or closer, a warning before it can bite) and the seven classic monsters (each with a face and one cosy detail, such as the skeleton's knitted scarf) are drawn in code by `tools/drawn.py`, `tools/drawn_classic.py` and `tools/drawn_cast.py`
- Each room tints the tiles and props in its own colours; the candle cave is dark, the moon's bedroom bluish
- The kitchen is a painted picture, embedded as a small WebP
- Every creature on the board stands on a soft shadow, breathes (a slow squash and stretch) and hops from tile to tile; Reduce motion turns this off
- A boss or miniboss has a big health bar with its name on the top wall
- How to make more sprites in the same style: [ART.md](ART.md)
- Warm plum, orange and candlelight; Pixelify Sans for titles, Atkinson Hyperlegible for text
- A small music box tune made in code, with a button for music, sounds only or silence

## Controls

| Key | Action |
|---|---|
| Arrows or WASD | Move, attack |
| 1, 2, 3 | Flame, Swap, Catnip |
| 4 | Potion |
| 5 | Item |
| Space | Wait |
| Phone | Tap the board in the direction to go, tap the buttons for the rest |

There is a "Reduce motion" button on the How to play screen.

## Learning the game

The first descent does not open with a page of rules. After the story, the game starts and the tip box teaches four basics on floor 1, one about every seven turns: moving and hitting, what Whiskers does, the three spells, the stairs. Tips about new things (red tiles, bombs, lava, jam and so on) appear the first time they matter. The How to play screen shows the same five basics and folds the rest into sections that open on a click.

## Languages

The game is in English and Polish. The button in the top corner switches it and reloads the page; the choice is stored in `ww-lang`, and without a choice the browser's language decides. Polish names: Nana is Babcia, Beatrice is Beatrycze, the Family Grimoire is the Rodzinna Księga Zaklęć, Flame, Swap and Catnip are Płomień, Zamiana and Kocimiętka, charms and hexes are uroki and klątwy.

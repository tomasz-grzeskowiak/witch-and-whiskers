# Witch & Whiskers: Nine Lives Below

*One little witch. One mischievous cat. Nine lives. Endless trouble.*

A cosy, funny, turn-based mini-roguelike in pixel art. The Little Witch, a witch in training, and her black cat Whiskers chase Grimble, a small chaos creature who stole the Family Grimoire, through the magical cellar under the family kitchen. The cellar rearranges itself every time you go down. When she is defeated, Whiskers spends one of his nine lives to bring her home, and she tries again a little stronger.

**Play it in your browser: [tomasz-grzeskowiak.github.io/witch-and-whiskers](https://tomasz-grzeskowiak.github.io/witch-and-whiskers/)**. No install, no account, works on a phone.

**Inside:** [the story](#the-story) · [the cellar](#the-cellar) · [who lives there](#who-lives-in-the-cellar) · [charms and hexes](#magic-charms-and-hexes) · [things to find](#things-to-find) · [English or Polish](#english-or-polish) · [the Daily Cellar](#the-daily-cellar) · [how to play](#how-to-play) · [how it is made](#how-it-is-made)

[![Publish the game](https://github.com/tomasz-grzeskowiak/witch-and-whiskers/actions/workflows/pages.yml/badge.svg)](https://github.com/tomasz-grzeskowiak/witch-and-whiskers/actions/workflows/pages.yml)
![One HTML file](https://img.shields.io/badge/build-one%20HTML%20file-8a4f7d)
![No dependencies](https://img.shields.io/badge/runtime%20dependencies-none-6b8e23)
[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

![The kitchen, the family's home base, with Mama Witch, Nana Witch, the Little Witch, Whiskers and the trophies from the cellar](docs/screenshots/kitchen.png)

## The story

The Little Witch lives with Mama Witch, Nana Witch and Whiskers. The house has three rules: never mix potions without permission, never feed magical creatures after midnight, and **never go into the cellar without permission**.

One evening Nana is making plum jam. Whiskers knocks an old jar off the top shelf, and out pops Grimble: small, purple, glowing eyes, very bored. He grabs the Family Grimoire, giggles, and dives into the cellar. Whiskers goes after him. So does the Little Witch.

Why was Grimble in a jar? Who made him? And why is the cellar so much bigger than the house? The answers are on the nine Grimoire pages scattered in the cellar, in the memories after each boss, and in the stories by the kitchen fire.

## What is in the game

| | |
|---|---|
| **A cellar that is never the same** | Every attempt builds 9 floors from 22 themed rooms: 5 of 14 rooms to explore, 3 of 7 boss rooms on floors 3, 5 and 7, and Grimble's room on floor 9. Each room has its own colours, monsters and tricks: lightning every fourth turn, clocks that stop time, a cave lit only by the candles you light, mirrors that copy your steps, slippery soap, laundry chutes, conveyor belts, toy blocks to push |
| **Friends and rare finds** | Mrs. Hoot the librarian wants her overdue book back, Great-Grandma Agatha knits you something once you light her candles, Daffy, a little lost dog, wants his bone back (then he moves into the kitchen and now and then runs down to help), hedgehogs curl up in the garden, and now and then a golden mouse runs for its hole |
| **Household monsters** | Grumpy Jam, Sock Goblin, Sock Serpent, Dust Bunny, Towel Ghost, Angry Teapot, Pot Crab, Alarm Clock, Counting Sheep, Union Cupcake and Storm Cloud, next to bats, spiders, skeletons, wisps and books that bite. Each one has its own job and its own weak spot: the crab has to be flipped, the alarm clock has to be hit before it rings, paper and wool burn, and the sheep must never count to three |
| **Bosses who talk back** | King Jellybelly, Queen Silka, King Rattlebones, Professor Patchwork (a teddy bear sewn together from failed experiments), Mother Fluff (a dust ball whose children are the dust bunnies), Lady Earl Grey (a teapot with a kettle for a knight) and Baron Von Wardrobe (who keeps every missing sock). On the way, Lady Looking Glass, a very vain mirror, may lock the stairs until she has been properly admired. Grimble borrows a trick from every boss you met on the way |
| **A cat with a mind of his own** | Whiskers hunts, naps, gets scared and sulks by himself. Swap places with him, or throw Catnip and he knocks monsters into lava, water or jam. Choose his character as your bond grows |
| **Gentle or mighty magic** | The broom and each of the three spells have a charm side (heal, shield, protect) and a hex side (burn, stun, blast). What you pick changes your colours, and the ending |
| **The kitchen** | A painted home base you can click: Mama Witch sells defensive upgrades, Nana Witch offensive ones and the Grimoire teaches you to learn faster, Whiskers' basket, the Grimoire, a bestiary, a trophy shelf that fills the picture with things brought home, family stories by the fire |
| **Nine strangers on the stairs** | A wizard, a merchant, a ghost, a raven, a lost knight, a bard, a fortune teller, a blacksmith who knits, and a very slow tortoise |
| **The Daily Cellar, English or Polish** | One cellar a day, the same for everybody, and the whole game in two languages: see below |
| **Four endings** | The Kind Witch brings Grimble to the family table, the Mighty Witch puts him back in his jar, the Wise Witch makes him Keeper of the Cellar, and in the secret one, A Life to Give, Whiskers gives him one of his nine lives. The kitchen and the trophy shelf show where he ended up |

<table>
<tr>
<td><img src="docs/screenshots/board.png" alt="Nana's Jam Pantry: jam on the floor, breakable jars, a grumpy jam and rats"></td>
<td><img src="docs/screenshots/grimble.png" alt="The Heart Beneath the House: the final fight with Grimble, his health bar on the top wall"></td>
</tr>
<tr>
<td><img src="docs/screenshots/boss.png" alt="Professor Patchwork introduces himself before the fight"></td>
<td><img src="docs/screenshots/stranger.png" alt="Madame Opaline, the fortune teller, offers a fortune or a look at the next rooms"></td>
</tr>
</table>

## The cellar

![Eight of the fourteen explore rooms: the Forgotten Playroom, the Hall of Silly Reflections with Lady Looking Glass, the Frog Bathhouse, the Unfinished Bakery, the Overdue Library, the Cave of a Thousand Candles, the Hungry Garden and the Weather Cupboard](docs/screenshots/rooms.png)

Every attempt is nine floors. Floors 1, 2, 4, 6 and 8 are five of the fourteen explore rooms, floors 3, 5 and 7 are three of the seven boss rooms, and floor 9 is always the Heart Beneath the House. No room comes twice in one attempt, and monsters grow stronger with the floor, not the room, so an early room is never too hard. Going down the stairs heals 2. After floors 2, 4, 6 and 8 a stranger waits on the stairs.

<details>
<summary><b>All twenty-two rooms</b></summary>

| Room | Monsters | Special |
|---|---|---|
| Nana's Jam Pantry | mouse, grumpy jam, slime, pot crab, angry teapot | Jam on the floor; breakable jam jars |
| The Forgotten Playroom | dust bunny, sock goblin, alarm clock, hungry book, mouse | Letter blocks to push: a block fills lava or water, bonks a monster for 3 or topples over. Toy boxes, often with a monster inside |
| Nana's Mushroom Nursery | mushroom, slime, spider, snapdragon, armoured spider | Glowing mushrooms heal |
| The Hungry Garden | hedgehog, snapdragon, mushroom, spider, bat | Hedgehogs (only here); water and compost |
| The Frog Bathhouse | towel ghost, pot crab, sock serpent, sock goblin, slime | Soap: step on it and you slide to the far side, and so do monsters knocked onto it |
| The Overdue Library | hungry book, flying book, will-o'-wisp, skeleton, spider | Mrs. Hoot the owl wants her overdue book back, and then she hushes all the others. Book piles that break open |
| The Clockwork Closet | alarm clock, mouse, bat, skeleton, dust bunny | Every 6th turn the clocks strike: all monsters stop and your spells recharge faster |
| The Hall of Silly Reflections | mirror witch, bat, will-o'-wisp | The mirror witch copies your steps, mirrored. From floor 2 on, Lady Looking Glass waits here instead with a wisp, a heal-o'-wisp and one of your own reflections, and the stairs stay locked until she falls |
| Mama's Old Potion Laboratory | slime, pot crab, will-o'-wisp, grumpy jam, storm cloud | Bombs and potion crates |
| The Unfinished Bakery | union cupcake, angry teapot, mouse, grumpy jam, dust bunny | Conveyor belts carry whoever stands still, monsters into the hot trays too. Cupcakes heal |
| The Weather Cupboard | storm cloud, will-o'-wisp, bat, towel ghost, armoured spider | Every 4th turn lightning strikes three tiles near you, monsters included |
| The Cave of a Thousand Candles | will-o'-wisp, heal-o'-wisp, skeleton, armoured spider, bat, mouse | Dark: light candles to see. Great-Grandma Agatha knits in a corner, for the spiders too |
| The Moon's Bedroom | counting sheep, alarm clock, towel ghost, heal-o'-wisp, bat, will-o'-wisp | Moonbeams heal |
| The Secret Kingdom of Cats | mice and a bat | Easy. Fish, and Whiskers is very happy |
| The Sticky Kingdom | King Jellybelly | Boss room, jam everywhere |
| The Silken Palace | Queen Silka | Boss room |
| The Royal Lost and Found | King Rattlebones | Boss room with lava |
| The Room of Very Bad Ideas | Professor Patchwork | Boss room with bombs |
| Under the Big Bed | Mother Fluff | Boss room with toy blocks |
| The Tea Party That Never Ended | Lady Earl Grey and Sir Kettle | Boss room |
| The Lost Socks Department | Baron Von Wardrobe, with sock goblins and sock serpents | Boss room with two joined laundry chutes: step into one and you come out of the other, and so do monsters knocked in |
| The Heart Beneath the House | Grimble | Always floor 9 |

</details>

## Who lives in the cellar

![Enemies: Grimble the thief, the seven bosses and everybody else who lives in the cellar](docs/screenshots/enemies.png)

Each monster plays differently: the sock goblin steals your coins and runs, the sock serpent bites from two tiles away, the pot crab has to be knocked over, the dust bunny splits in two, the flying book bites once and flutters out of reach, the alarm clock rings and makes everybody hurry unless you hit it, three sheep jumps send you to sleep, the cupcake union protects whoever stands next to a member, the hedgehog curls up against everything but bombs, and the golden mouse never fights and runs for its hole. The bosses bring helpers: Sir Kettle guards Lady Earl Grey, Mother Fluff sheds dust bunnies, her children, and Lady Looking Glass keeps a will-o'-wisp, a heal-o'-wisp that mends her and one of your own reflections.

What beats them is worth remembering. Flame burns paper (both kinds of book) and the armoured spider's sweater, but hardly bothers a wisp. Catnip flips crabs and breaks up a cupcake union. The feather duster removes dust, and Nana's tin opener goes through pots, pot lids and sweaters.

![Friends: the Little Witch, Mama Witch, Nana Witch, Whiskers, Mrs. Hoot, Great-Grandma Agatha, Daffy the dog and the nine strangers on the stairs](docs/screenshots/friends.png)

Mrs. Hoot and Great-Grandma Agatha each wait in a room of their own. Bring Mrs. Hoot her book and she hushes every other book in the room; light the candles for Agatha and the armoured spiders, who wear her sweaters, change sides. The strangers sit on the stairs between floors with something to offer. Whiskers hunts small prey, keeps away from big monsters, naps when he feels like it and cannot die: a hit only makes him leave for a while. As your bond grows you choose his character: the **Hunter** is never scared, the **Thief** steals extra coins, and the **Lazybones** naps more but heals you while he sleeps.

Now and then, from floor 2, a little dog sits sadly on an explore floor with a question mark over his head: Daffy has lost his bone, and it lies somewhere on the same floor. Carry it to him and he runs up the stairs to the kitchen, where he sleeps in his own bed next to Whiskers' basket. Pet him there and he does something different every time.

From then on he sometimes runs down to an ordinary floor for three turns and does one helpful thing: he digs up a chest, brings a potion, sits in front of you like a shield against one hit, or barks a monster still for three turns. He also has a way with sheep. He never fights, nothing can hurt him, he never comes to boss floors or the Daily Cellar, and he never takes Whiskers' place. In Polish he is Daffinek.

## Magic: charms and hexes

![After a floor: pick one of three cards, here a charm and a hex for Catnip and a plain skill](docs/screenshots/skills.png)

After every floor you pick one of three cards: usually a charm, a hex and a plain skill. Each of the four basics has a charm side (gentle magic that protects) and a hex side (mighty magic that destroys), with two levels each. Picking one side closes the other until the attempt ends, and the sides you picked decide the ending. Neither side ever costs you health.

| Basic | Charm: protects | Hex: destroys |
|---|---|---|
| **Broom**: walk into a monster | **Clean sweep**: every fourth hit stuns for 2 turns; bosses take 2 more instead | **Battle broom**: every monster it defeats makes it hit 1 harder, up to +3 |
| **Flame** (key 1): 2 damage to the nearest monster within 4 tiles | **Hearthfire**: Flame also heals you 1 | **Wildfire**: the enemy burns for 1 a turn for 4 turns |
| **Swap** (key 2): trade places with Whiskers, however far | **Safe step**: a shield that stops the next hit | **Trick swap**: swap with the nearest enemy instead, 4 damage and stunned for 2 turns |
| **Catnip** (key 3): Whiskers leaps, 3 damage and a knockback into lava, water or jam | **Loyal cat**: Whiskers is brave for 5 turns and attacks anything | **Feral cat**: double damage, then he runs off for 2 turns |

Plain skills: **Warm heart** (+3 health), **Sharp claws** (Whiskers hits 1 harder), **Quick spells**, **Thorned dress** (whoever hits you loses 1), **Harvest** (every third kill heals) and **Amulet** (every fourth blow does no harm).

Between attempts the kitchen keeps everything you earned. Mama Witch sells defence (a sturdy hat for more health, more potions), Nana Witch sells attack (an iron-bound broom, faster Flame), and the Grimoire teaches you to learn (a wider choice of cards, a skill to start with). Every defeat also adds 1 health, so you always come back a little stronger.

## Things to find

![Nine things to wear and six to use, each with what it does](docs/screenshots/items.png)

You have two slots: one thing to wear, always on, and one to use with key 5, which recharges. They turn up on the floor or come from the wizard on the stairs. Jars, baskets and book piles break open for coins, potions, fish or a surprise; bombs can be kicked and lit; lava, water and jam are hazards for you and traps for monsters.

## English or Polish

<img src="docs/screenshots/polish.png" alt="Profesor Łatka, Professor Patchwork in Polish, introduces himself before the fight">

The whole game, story and jokes included, is in English and in Polish: in Polish Grimble is Grymas, Whiskers is Wąsik, Daffy is Daffinek, Professor Patchwork is Profesor Łatka, Mother Fluff is Matka Kłębuszka, Baron Von Wardrobe is Baron Szafiński and Lady Looking Glass is Pani Zwierciadło. The button in the top corner switches the language, and the game starts in Polish when the browser is set to Polish.

## The Daily Cellar

<img src="docs/screenshots/daily.png" alt="The result of a Daily Cellar: the route as room emoji and a text to share">

One cellar a day, the same for everybody in the world: no upgrades, no skills from home, one try. At the end you get the route as a row of room emoji, how deep you got and a text to copy and share. The kitchen table keeps your best result and your daily streak.

## How to play

You act once, then Whiskers, then the monsters. Nothing moves while you think.

| Key | Action |
|---|---|
| Arrows or WASD | Move. Walk into a monster to hit it with your broom |
| 1, 2, 3 | Flame, Swap, Catnip |
| 4 | Drink a potion |
| 5 | Use your item |
| Space | Wait a turn |
| Phone | Tap the board in the direction you want to go |

Red tiles will be hit right after your next move: step off them. Everything on the board explains itself when you point at it, and new things get a short tip the first time they appear. The first descent teaches the basics one small tip at a time; the How to play screen keeps the basics short and folds away the rest. There is a "Reduce motion" option on the How to play screen.

Progress is saved in your browser after every move.

<img src="docs/screenshots/phone.png" alt="The kitchen on a phone" width="260">

## How it is made

- **Vanilla JavaScript, no framework, no runtime dependencies.** The whole game, with its sprites, the kitchen picture and the music, is built into a single HTML file of about 900 KB that also works offline from disk.
- **Rules and drawing are separate.** `src/engine.js` holds only the rules and runs in Node as well as in the browser. Every event goes through one function, `say()`, and the texts live in `src/ui.js`.
- **Seeded generation.** The route through the cellar and every floor come from the attempt's seed, so the same seed always gives the same game. `tests/check_rooms.js` builds 400 routes and checks that no room repeats, that bosses and Grimble are on the right floors, and that the stairs, every monster and every breakable jar can be reached.
- **Balance by bot.** `tools/bot.js` plays 150 players' worth of attempts in a few seconds. With the current numbers, half of them win after 3 defeats or fewer, which is the target: hard enough to need the cat's nine lives, never stuck. It also counts the fights each boss wins and loses, and how long they last.
- **Pixel art pipeline.** `tools/sprites.py` cuts AI-generated sprite sheets into clean 32 x 32 and 48 x 48 sprites (background removal, loose speck cleanup, downscale, 20-colour palette); `tools/drawn.py`, `tools/drawn_classic.py` and `tools/drawn_rooms.py` draw Grimble, Professor Patchwork, the snapdragon, the classic monsters, the hedgehog, the owl and the toy block in code; `tools/build.py` packs everything into one atlas and one HTML file.
- **A daily challenge without a server.** The Daily Cellar seeds the route and every floor from the date, so everybody in the world plays the same cellar without any backend.
- **Saves that never break.** Old saves are upgraded step by step when the game changes (the save format is on version 8), and progress is never deleted.
- **Published by GitHub Actions.** Every push to `main` runs the room checks and publishes `dist/` on GitHub Pages.

The full game design document, with every room, monster, item and number: [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md).

## Project structure

```
src/engine.js     the rules, no drawing; also runs in Node
src/ui.js         drawing, texts, screens, input, sound, saving (English words)
src/pl.js         the Polish words, put over the English ones when Polish is chosen
src/index.html    page and styles, with placeholders for the code
assets/           atlas.png + atlas.json (the sprites the game uses), kitchen.webp
assets/sprites/   the same sprites as separate files, for editing
assets/raw/       the original sprite sheets and kitchen picture
tools/sprites.py  cuts the sheets in assets/raw into sprites and the kitchen picture
tools/drawn.py    draws Grimble, Professor Patchwork, the snapdragon and (with drawn_classic.py and drawn_rooms.py) the classic monsters, the hedgehog, the owl and the toy block in code
tools/build.py    puts everything into dist/index.html
tools/bot.js      a bot that plays many games, to check the balance
tools/screenshots.py  retakes the README screenshots and the rooms, enemies, friends and items pictures with headless Chrome
docs/ART.md       how to make more sprites in the same style
tests/            room checks (Node) and browser tests (Playwright)
docs/             game design document, screenshots
dist/index.html   the finished game
```

## Change something

```bash
python tools/build.py            # after changing code or texts (Python 3, no packages needed)
python tools/build.py --atlas    # after changing a sprite (pip install pillow)
python tools/sprites.py          # after changing a sheet in assets/raw (pip install pillow numpy)
node tools/bot.js                # balance check
DAILY=1 node tools/bot.js        # how deep players get in the Daily Cellar
node tests/check_rooms.js        # every route and floor is valid, 400 seeds
python tests/test_items_diary.py # browser test (pip install playwright, uses your Chrome)
```

Open `dist/index.html#dev` to get a `DEV` object in the browser console (`DEV.G` is the running game).

| To change | Look in |
|---|---|
| Health, damage and coins of monsters | `FOES` in `src/engine.js` |
| Rooms: monsters, hazards, rules | `ROOMS` in `src/engine.js`, look and texts in `RM` in `src/ui.js` |
| Prices of upgrades | `PERKS` in `src/engine.js` |
| Recharge times | `CD` and `USE` in `src/engine.js` |
| Jokes, names, Grimoire, endings | the tables near the top of `src/ui.js` and `PAGES`, `MEM`, `BOSSTALK`, `EV`, `END`, `STORIES`; the Polish words are in `src/pl.js` |
| Words on screens and in the side panel | `L` in `src/ui.js` (English) and `src/pl.js` (Polish) |
| Colours of the page | `:root` in `src/index.html` |
| The tune | `TUNE` and `BASS` in `src/ui.js` |

## Credits

*For Elżbietka, my niece and goddaughter: the real little witch.*

Made by Tomasz Grześkowiak: the idea, the story and characters, the game design and the development, built with AI-assisted coding. Most sprites and the kitchen picture started as AI-generated art that `tools/sprites.py` turns into 32 x 32 (or 48 x 48) pixel art; the broom, Grimble, Professor Patchwork, the snapdragon and the ten classic monsters are drawn in code. Fonts: Pixelify Sans and Atkinson Hyperlegible, loaded from Google Fonts. The music box tune is generated in code with the Web Audio API.

## Author

Tomasz Grześkowiak · [Portfolio](https://tomasz-grzeskowiak.github.io/) ([this project in my portfolio](https://tomasz-grzeskowiak.github.io/#/project/witch-and-whiskers)) · [LinkedIn](https://www.linkedin.com/in/tomasz-grzeskowiak)

## License

The code is under the [MIT License](LICENSE).

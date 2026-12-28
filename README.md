# Witch & Whiskers: Nine Lives Below

*One little witch. One mischievous cat. Nine lives. Endless trouble.*

A cosy, funny, turn-based mini-roguelike in pixel art. The Little Witch, a witch in training, and her black cat Whiskers chase Grimble, a small chaos creature who stole the Family Grimoire, through the magical cellar under the family kitchen. The cellar rearranges itself every time you go down. When she is defeated, Whiskers spends one of his nine lives to bring her home, and she tries again a little stronger.

**Play it in your browser: [tomasz-grzeskowiak.github.io/witch-and-whiskers](https://tomasz-grzeskowiak.github.io/witch-and-whiskers/)**. No install, no account, works on a phone.

**Inside:** [the story](#the-story) · [the game](#what-is-in-the-game) · [how to play](#how-to-play) · [the cellar](#the-cellar) · [who lives there](#who-lives-in-the-cellar) · [charms and hexes](#magic-charms-and-hexes) · [things to find](#things-to-find) · [how it is made](#how-it-is-made) · [change something](#change-something)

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

- **A cellar that is never the same.** Nine floors, built anew every time from 22 themed rooms, each with its own trick: slippery soap, laundry chutes, conveyor belts, toy blocks, lightning, clocks that stop time.
- **Monsters that each do one thing**, and have one weak spot. The crab has to be flipped, the alarm clock hit before it rings, and the sheep must never count to three.
- **Bosses who talk back.** Seven of them, a very vain mirror on the way, and Grimble, who borrows a trick from every boss you met.
- **A cat with a mind of his own.** Whiskers hunts, naps, sulks and gets scared by himself. Swap places with him, or throw Catnip and he knocks monsters into lava.
- **Gentle or mighty magic.** The sides you pick change your spells, your clothes and which of the four endings you get.
- **A kitchen to come home to.** Spend your coins with Mama and Nana, read the Grimoire, listen to family stories by the fire.
- **The Daily Cellar.** One cellar a day, the same for everybody in the world: no upgrades, one try, and a result to share.
- **English and Polish.** The whole game, jokes included. In Polish Grimble is Grymas and Whiskers is Wąsik.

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

<table>
<tr>
<td width="50%"><img src="docs/screenshots/daily.png" alt="The result of a Daily Cellar: the route as room emoji and a text to share"></td>
<td width="50%"><img src="docs/screenshots/polish.png" alt="Profesor Łatka, Professor Patchwork in Polish, introduces himself before the fight"></td>
</tr>
<tr>
<td>The Daily Cellar ends with your route in emoji, ready to share</td>
<td>The same game in Polish: Professor Patchwork is Profesor Łatka</td>
</tr>
</table>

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

## The cellar

![Eight of the fourteen explore rooms: the Forgotten Playroom, the Hall of Silly Reflections with Lady Looking Glass, the Frog Bathhouse, the Unfinished Bakery, the Overdue Library, the Cave of a Thousand Candles, the Hungry Garden and the Weather Cupboard](docs/screenshots/rooms.png)

Every attempt is nine floors. Floors 1, 2, 4, 6 and 8 are five of the fourteen explore rooms, floors 3, 5 and 7 are three of the seven boss rooms, and floor 9 is always the Heart Beneath the House. No room comes twice in one attempt, and monsters grow stronger with the floor, not the room, so an early room is never too hard. Going down the stairs heals 2. After floors 2, 4, 6 and 8 a stranger waits on the stairs.

Every room, with its monsters and its trick, is in the [game design document](docs/GAME_DESIGN.md#the-cellar-9-floors-from-22-rooms).

## Who lives in the cellar

![Enemies: Grimble the thief, the seven bosses and everybody else who lives in the cellar](docs/screenshots/enemies.png)

What beats a monster is worth remembering. Flame burns paper (both kinds of book) and the armoured spider's sweater, but hardly bothers a wisp. Catnip flips crabs and breaks up a cupcake union. The feather duster removes dust, and Nana's tin opener goes through pots, pot lids and sweaters.

![Friends: the Little Witch, Mama Witch, Nana Witch, Whiskers, Mrs. Hoot, Great-Grandma Agatha, Daffy the dog and the nine strangers on the stairs](docs/screenshots/friends.png)

Mrs. Hoot and Great-Grandma Agatha each wait in a room of their own, and helping them turns some of the monsters there to your side. Nine strangers sit on the stairs between floors with something to offer. Daffy is a little lost dog: bring him his bone and he moves into the kitchen, and from then on he sometimes runs down to help for a moment.

Whiskers cannot die: a hit only makes him leave for a while. As your bond grows you choose his character: the **Hunter** is never scared, the **Thief** steals extra coins, and the **Lazybones** naps more but heals you while he sleeps.

## Magic: charms and hexes

![After a floor: pick one of three cards, here a charm and a hex for Catnip and a plain skill](docs/screenshots/skills.png)

After every floor you pick one of three cards: usually a charm, a hex and a plain skill. Each of the four basics has a charm side (gentle magic that protects) and a hex side (mighty magic that destroys), with two levels each. Picking one side closes the other until the attempt ends, and the sides you picked decide the ending. Neither side ever costs you health.

<details>
<summary><b>All eight sides</b></summary>

| Basic | Charm: protects | Hex: destroys |
|---|---|---|
| **Broom**: walk into a monster | **Clean sweep**: every fourth hit stuns for 2 turns; bosses take 2 more instead | **Battle broom**: every monster it defeats makes it hit 1 harder, up to +3 |
| **Flame** (key 1): 2 damage to the nearest monster within 4 tiles | **Hearthfire**: Flame also heals you 1 | **Wildfire**: the enemy burns for 1 a turn for 4 turns |
| **Swap** (key 2): trade places with Whiskers, however far | **Safe step**: a shield that stops the next hit | **Trick swap**: swap with the nearest enemy instead, 4 damage and stunned for 2 turns |
| **Catnip** (key 3): Whiskers leaps, 3 damage and a knockback into lava, water or jam | **Loyal cat**: Whiskers is brave for 5 turns and attacks anything | **Feral cat**: double damage, then he runs off for 2 turns |

</details>

Plain skills: **Warm heart** (+3 health), **Sharp claws** (Whiskers hits 1 harder), **Quick spells**, **Thorned dress** (whoever hits you loses 1), **Harvest** (every third kill heals) and **Amulet** (every fourth blow does no harm).

Between attempts the kitchen keeps everything you earned. Mama Witch sells defence (a sturdy hat for more health, more potions), Nana Witch sells attack (an iron-bound broom, faster Flame), and the Grimoire teaches you to learn (a wider choice of cards, a skill to start with). Every defeat also adds 1 health, so you always come back a little stronger.

## Things to find

![Nine things to wear and six to use, each with what it does](docs/screenshots/items.png)

You have two slots: one thing to wear, always on, and one to use with key 5, which recharges. They turn up on the floor or come from the wizard on the stairs. Jars, baskets and book piles break open for coins, potions, fish or a surprise; bombs can be kicked and lit; lava, water and jam are hazards for you and traps for monsters.

## How it is made

- **Vanilla JavaScript, no framework, no runtime dependencies.** The whole game, with its sprites, the kitchen picture and the music, is built into a single HTML file of about 950 KB that also works offline from disk.
- **Rules and drawing are separate.** `src/engine.js` holds only the rules and runs in Node as well as in the browser, so a bot can play it and the tests can check it. Everything the player sees is in `src/ui/`.
- **Seeded generation.** The same seed always gives the same cellar. That is how everybody gets the same Daily Cellar without any server.
- **Saves that never break.** Old saves are upgraded step by step when the game changes (the save format is on version 9), and progress is never deleted.
- **Pixel art pipeline.** `tools/sprites.py` cuts AI-generated sprite sheets into clean 32 x 32 and 48 x 48 sprites; Grimble and the classic monsters are drawn in code. See [docs/ART.md](docs/ART.md).

### Balance, measured by a bot

![Defeats before the first win: half of 600 bot players win after 2 or fewer. Fights lost: Queen Silka 40%, Professor Patchwork 30%, Mother Fluff 28%, Grimble 24%, Lady Looking Glass 19%, Baron Von Wardrobe 14%, Lady Earl Grey 9%, King Jellybelly 6%, King Rattlebones 5%.](docs/screenshots/balance.svg)

`tools/bot.js` plays 150 players' worth of attempts in under twenty seconds: each player keeps losing, buying upgrades and trying again until the first win. The target is that half of them win after at most three defeats: hard enough to need the cat's nine lives, never stuck. The bot also shows which boss is too strong or too weak, so it is the first check after every change of the rules. It plays simply and never plans ahead, so it compares versions of the game rather than predicting real players. `node tools/balance_chart.js` draws the chart again.

### Tested on every push

GitHub Actions publishes the game only after these pass:

- `tests/check_rooms.js` builds 400 whole cellars and checks that no room repeats, that every boss is on the right floor, and that the stairs, every monster and every breakable jar can be reached.
- `tests/test_browser.py` plays the finished page in Chrome with Playwright: every boss and every stranger in both languages, spells and items, the four endings, the phone layout, and saving in the middle of a turn. Any JavaScript error fails it.
- Prettier checks the code style, and `dist/` must match the source.

The whole game design, with every room, monster, item and number: [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md).

## Project structure

```
src/engine.js     the rules, no drawing; also runs in Node
src/ui/           everything the player sees, joined into one script by tools/build.py
  state.js        the page, the language, the running game and the save
  words.js        English words: names, log, rooms, items, screens
  story.js        English story: bosses, Grimoire pages, family tales, endings
  pl.js           the Polish words, put over the English ones
  sprites.js      recolouring sprites, icons
  board.js        drawing the board and the effects
  panel.js        the side panel
  kitchen.js      the kitchen picture and the trophies in it
  screens.js      every screen over the board
  sound.js        sounds and the music box
  input.js        buttons, keys, taps, one turn after another
src/index.html    page and styles, with placeholders for the code
assets/           the sprites (one atlas and separate files), the kitchen, the original sheets in raw/
tools/            build, sprite pipeline, balance bot and chart, README screenshots
tests/            room checks (Node) and browser tests (Playwright)
docs/             game design document, art notes, screenshots
dist/index.html   the finished game
```

## Change something

```bash
python tools/build.py            # after changing code or texts (Python 3, no packages needed)
python tools/build.py --atlas    # after changing a sprite (pip install pillow)
npx prettier --write src tests   # code style
node tests/check_rooms.js        # every route and floor is valid
python -m pytest tests           # browser tests (pip install -r tests/requirements.txt, uses your Chrome)
node tools/bot.js                # balance check
DAILY=1 node tools/bot.js        # how deep players get in the Daily Cellar
```

Open `dist/index.html#dev` to get a `DEV` object in the browser console (`DEV.G` is the running game).

| To change | Look in |
|---|---|
| Health, damage and coins of monsters | `FOES` in `src/engine.js` |
| Rooms: monsters, hazards, rules | `ROOMS` in `src/engine.js`, look and texts in `RM` in `src/ui/words.js` |
| Prices of upgrades | `PERKS` in `src/engine.js` |
| Recharge times | `CD` and `USE` in `src/engine.js` |
| Names, jokes, log | `NAMES`, `SAY`, `T` in `src/ui/words.js`; the Polish words are in `src/ui/pl.js` |
| Grimoire, boss talk, family stories, endings | `PAGES`, `BOSSTALK`, `STORIES`, `END` in `src/ui/story.js` |
| Words on screens and in the side panel | `L` in `src/ui/words.js` (English) and `src/ui/pl.js` (Polish) |
| Colours of the page | `:root` in `src/index.html` |
| The tune | `TUNE` and `BASS` in `src/ui/sound.js` |

## License

The code is under the [MIT License](LICENSE).

## Credits

*For Elżbietka, my niece and goddaughter: the real little witch.*

**Author: Tomasz Grześkowiak** · [Portfolio](https://tomasz-grzeskowiak.github.io/) ([this project in my portfolio](https://tomasz-grzeskowiak.github.io/#/project/witch-and-whiskers)) · [LinkedIn](https://www.linkedin.com/in/tomasz-grzeskowiak)<br>The idea, the story and characters, the game design and the code, with AI support in coding and in making the graphics.

- **Graphics:** most sprites and the kitchen picture started as AI-generated art that `tools/sprites.py` turns into 32 x 32 (or 48 x 48) pixel art; the broom, Grimble, Professor Patchwork, the snapdragon and the ten classic monsters are drawn in code.
- **Fonts:** Pixelify Sans and Atkinson Hyperlegible, loaded from Google Fonts.
- **Music:** the music box tune is generated in code with the Web Audio API.

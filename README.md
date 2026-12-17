# Witch & Whiskers: Nine Lives Below

*One little witch. One mischievous cat. Nine lives. Endless trouble.*

A cosy, funny, turn-based mini-roguelike in pixel art. The Little Witch, a witch in training, and her black cat Whiskers chase Grimble, a small chaos creature who stole the Family Grimoire, through the magical cellar under the family kitchen. The cellar rearranges itself every time you go down. When she is defeated, Whiskers spends one of his nine lives to bring her home, and she tries again a little stronger.

**Play it in your browser: [tomasz-grzeskowiak.github.io/witch-and-whiskers](https://tomasz-grzeskowiak.github.io/witch-and-whiskers/)**. No install, no account, works on a phone.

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
| **A cellar that is never the same** | Every attempt builds 9 floors from 20 themed rooms: 5 of 15 rooms to explore, 3 of 4 boss rooms on floors 3, 5 and 7, and Grimble's room on floor 9. Each room has its own colours, monsters and tricks: lightning every fourth turn, clocks that stop time, a cave lit only by the candles you light, mirrors that copy your steps, slippery soap, laundry chutes, conveyor belts, toy blocks to push |
| **Friends and rare finds** | Mrs. Hoot the librarian wants her overdue book back, Great-Grandma Agatha knits you something once you light her candles, hedgehogs curl up in the garden, and now and then a golden mouse runs for its hole |
| **Household monsters** | Grumpy Jam, Sock Goblin, Dust Bunny, Towel Ghost, Angry Teapot and Pot Crab, next to bats, spiders, skeletons and hungry books. Each one plays differently: the goblin steals your coins and runs, the crab has to be flipped, the dust bunny splits in two |
| **Bosses who talk back** | King Jellybelly, Queen Silka, King Rattlebones and Professor Patchwork, a teddy bear sewn together from failed experiments. Grimble borrows a trick from every boss you met on the way |
| **A cat with a mind of his own** | Whiskers hunts, naps, gets scared and sulks by himself. Swap places with him, or throw Catnip and he knocks monsters into lava, water or jam. Choose his character as your bond grows |
| **Gentle or mighty magic** | The broom and each of the three spells have a charm side (heal, shield, protect) and a hex side (burn, stun, blast). What you pick changes your colours, and the ending |
| **The kitchen** | A painted home base you can click: Mama Witch sells defensive upgrades, Nana Witch offensive ones and the Grimoire teaches you to learn faster, Whiskers' basket, the Grimoire, a bestiary, a trophy shelf that fills the picture with things brought home, family stories by the fire |
| **Nine strangers on the stairs** | A wizard, a merchant, a ghost, a raven, a lost knight, a bard, a fortune teller, a blacksmith who knits, and a very slow tortoise |
| **The Daily Cellar** | One cellar a day, the same for everybody: no upgrades, one try. Share how deep you got as a row of room emoji |
| **English or Polish** | The button in the top corner switches the whole game, story and jokes included, between English and Polish. It starts in Polish when the browser is set to Polish |
| **Four endings** | The Kind Witch brings Grimble to the family table, the Mighty Witch puts him back in his jar, the Wise Witch makes him Keeper of the Cellar, and in the secret one, A Life to Give, Whiskers gives him one of his nine lives. The kitchen and the trophy shelf show where he ended up |

<table>
<tr>
<td><img src="docs/screenshots/board.png" alt="Nana's Jam Pantry: jam on the floor, breakable jars, a grumpy jam and rats"></td>
<td><img src="docs/screenshots/grimble.png" alt="The Heart Beneath the House: the final fight with Grimble"></td>
</tr>
<tr>
<td><img src="docs/screenshots/boss.png" alt="Professor Patchwork introduces himself before the fight"></td>
<td><img src="docs/screenshots/stranger.png" alt="Madame Opaline, the fortune teller, offers a fortune or a look at the next rooms"></td>
</tr>
<tr>
<td colspan="2"><img src="docs/screenshots/daily.png" alt="The result of a Daily Cellar: the route as room emoji and a text to share"></td>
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

## How it is made

- **Vanilla JavaScript, no framework, no runtime dependencies.** The whole game, with its sprites, the kitchen picture and the music, is built into a single 700 KB HTML file that also works offline from disk.
- **Rules and drawing are separate.** `src/engine.js` holds only the rules and runs in Node as well as in the browser. Every event goes through one function, `say()`, and the texts live in `src/ui.js`.
- **Seeded generation.** The route through the cellar and every floor come from the attempt's seed, so the same seed always gives the same game. `tests/check_rooms.js` builds 400 routes and checks that no room repeats, that bosses and Grimble are on the right floors, and that the stairs, every monster and every breakable jar can be reached.
- **Balance by bot.** `tools/bot.js` plays 150 players' worth of attempts in a few seconds. With the current numbers, half of them win after 3 defeats or fewer, which is the target: hard enough to need the cat's nine lives, never stuck.
- **Pixel art pipeline.** `tools/sprites.py` cuts AI-generated sprite sheets into clean 32 x 32 and 48 x 48 sprites (background removal, loose speck cleanup, downscale, 20-colour palette); `tools/drawn.py`, `tools/drawn_classic.py` and `tools/drawn_rooms.py` draw Grimble, Professor Patchwork, the snapdragon, the classic monsters, the hedgehog, the owl and the toy block in code; `tools/build.py` packs everything into one atlas and one HTML file.
- **A daily challenge without a server.** The Daily Cellar seeds the route and every floor from the date, so everybody in the world plays the same cellar without any backend.
- **Saves that never break.** Old saves are upgraded step by step when the game changes (the save format is on version 6), and progress is never deleted.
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
tools/screenshots.py  retakes the README screenshots with headless Chrome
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

Idea, story and game design direction: Tomasz Grześkowiak. Code and texts were written with Claude. Most sprites and the kitchen picture were made with an AI image generator and reduced to 32 x 32 (or 48 x 48) pixels; the broom, Grimble, Professor Patchwork, the snapdragon and the ten classic monsters were drawn in code. Fonts: Pixelify Sans and Atkinson Hyperlegible, loaded from Google Fonts. The music box tune is generated in code with the Web Audio API.

## License

The code is under the [MIT License](LICENSE).

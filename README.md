# Witch & Whiskers: Nine Lives Below

A cosy, funny, turn-based mini-roguelike in pixel art. Elisabeth, a little witch, and her mischievous black cat Whiskers chase Grimble, a small chaos creature who stole the Family Grimoire, through the magical cellar under the family kitchen. The cellar rearranges itself every time. When Elisabeth is defeated, Whiskers spends one of his nine lives to bring her home.

*One little witch. One mischievous cat. Nine lives. Endless trouble.*

![The kitchen on the title screen](docs/screenshots/title.png)

## Play

**Play online: https://tomasz-grzeskowiak.github.io/witch-and-whiskers/**

Or open `dist/index.html` in a browser. It is one file and needs no server. Progress is saved in that browser only.

Arrows or WASD move and attack, 1 to 3 cast spells, 4 drinks a potion, 5 uses an item, Space waits. On a phone, tap the board in the direction you want to go.

## What is in the game

- A seeded cellar: 9 floors picked from 20 themed rooms (15 to explore, 4 boss rooms, and the Heart Beneath the House), each with its own look, monsters and tricks: storms, striking clocks, darkness, mirrors
- 16 kinds of monsters, among them six household ones (Grumpy Jam, Sock Goblin, Dust Bunny, Towel Ghost, Angry Teapot, Pot Crab), 4 bosses (3 per attempt) and Grimble, who borrows their tricks
- A cat with a mind of his own, whose character the player chooses
- Charms and hexes: a gentle and a mighty side for the broom and each of the three spells, with different colours
- 12 odd items in two slots, from duck boots to a love letter for monsters
- Lava, water, jam, bombs and breakable jars
- The kitchen as a home base: Mama and Nana teach upgrades, Whiskers' basket, the bestiary, trophies, fireside stories
- The Family Grimoire in nine pages, nine strangers on the stairs and four endings, one of them secret

Everything in detail: [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md).

![On the board](docs/screenshots/board.png)

## Project structure

```
src/engine.js     the rules, no drawing; also runs in Node
src/ui.js         drawing, texts, screens, input, sound, saving
src/index.html    page and styles, with placeholders for the code
assets/           atlas.png + atlas.json (the sprites the game uses), kitchen.webp
assets/sprites/   the same sprites as separate files, for editing
assets/raw/       the original sprite sheets and kitchen picture
tools/sprites.py  cuts the sheets in assets/raw into sprites and the kitchen picture
tools/drawn.py    draws Grimble and Professor Patchwork in code
tools/build.py    puts everything into dist/index.html
tools/bot.js      a bot that plays many games, to check the balance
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
node tests/check_rooms.js        # every route and floor is valid, 400 seeds
python tests/test_items_diary.py # browser test (pip install playwright, uses your Chrome)
```

| To change | Look in |
|---|---|
| Health, damage and coins of monsters | `FOES` in `src/engine.js` |
| Rooms: monsters, hazards, rules | `ROOMS` in `src/engine.js`, look and texts in `RM` in `src/ui.js` |
| Prices of upgrades | `PERKS` in `src/engine.js` |
| Recharge times | `CD` and `USE` in `src/engine.js` |
| Jokes, names, Grimoire, endings | the tables near the top of `src/ui.js` and `PAGES`, `MEM`, `BOSSTALK`, `EV`, `END`, `STORIES` |
| Colours of the page | `:root` in `src/index.html` |
| The tune | `TUNE` and `BASS` in `src/ui.js` |

## Balance

The rules do not draw anything, so a bot can play whole games in a moment. With the current numbers, half of 150 simulated players win after 3 defeats or fewer, and most defeats happen at the bosses on floors 3, 5 and 7. A person plays differently, so real play testing still matters.

## Credits

Idea and game design direction: Tomasz Grześkowiak. Code and texts were written with Claude. Most sprites and the kitchen picture were made with an AI image generator and reduced to 32 x 32 (or 48 x 48) pixels; the broom, Grimble and Professor Patchwork were drawn in code. Fonts: Pixelify Sans and Atkinson Hyperlegible, loaded from Google Fonts.

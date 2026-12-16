# Notes for continuing this project

- Talk with Tomek in Polish. Everything in the project (code, texts in the game, docs) is in English.
- The game must stay cosy and funny, easy to understand, and small. Explain clearly on screen what is happening.
- Edit `src/`, then run `python tools/build.py`. Never edit `dist/index.html` by hand.
- `src/engine.js` holds rules only and must keep running in Node. Every event the player should read goes through `say(G, key, data)`; the text for that key is in `SAY` in `src/ui.js`. A new key without a text breaks the log.
- After changing rules: `node tools/bot.js` (about 3 deaths before the first win is the target), `node tests/check_rooms.js`, then the browser tests in `tests/` (they need Playwright, which is not installed on this machine yet, and still describe the old Hazel version in places).
- Rooms: `ROOMS` (rules) in engine.js and `RM` (look, texts) in ui.js must have the same keys. The route is `G.rooms`, made by `planRooms(G)` from the run's seed.
- Sprites: sheets in `assets/raw/` → `python tools/sprites.py` → `assets/sprites/` → `python tools/build.py --atlas`. The atlas must stay 320 px wide. The grey-haired grandma sprite is not Nana; Nana has red hair.
- Saves live in localStorage under `nine-lives`. Old saves must keep loading: new run fields need a default in `upgrade()`, and `v` goes up (now 4). Never delete progress.
- Open `dist/index.html#dev` to get `DEV` in the console (`DEV.G` is the running game).
- Design: charms protect, hexes destroy, and neither may cost the player health. Picking one side of a basic closes the other.
- `docs/GAME_DESIGN.md` describes the whole game; update it together with the rules.

## Open points and ideas

- The music has not been judged by ear yet: is it pleasant or tiring?
- Are the bosses too long to fight? Grimble has 115 health; bosses on floor 7 have about twice the health of floor 3.
- The kitchen hotspots (`SPOTS` in ui.js) are placed by eye in percent of the picture; check them after changing the picture.
- Bot: floor 7 is the hardest place to fall. `BOSSUP[7]` in engine.js is the knob.
- Do hexes tempt players enough? In bot games charms do slightly better.
- README screenshots: `python tools/screenshots.py` (headless Chrome) after visible changes.
- Ideas: a chart of the bot results for the portfolio, more fireside stories, animated walk frames, sounds per room.

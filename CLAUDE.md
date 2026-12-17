# Notes for continuing this project

- Talk with Tomek in Polish. The project (code, docs, README) is in English; the game itself is in English and Polish.
- The game must stay cosy and funny, easy to understand, and small. Explain clearly on screen what is happening.
- Edit `src/`, then run `python tools/build.py`. Never edit `dist/index.html` by hand.
- Two languages: English in `src/ui.js` (data tables and the `L` table of screen words), Polish in `src/pl.js`, which `tools/build.py` puts inside ui.js at `/*PL*/` and which replaces the English words when `PLL` is true. Every new text needs both. Polish numbers go through `pl(n,'coin')`; monster names in Polish have the accusative as `NAMES[k][2]`. Never translate `BASE` (its values are keys). `tools/screenshots.py` forces English.
- Names: the family is the Little Witch, Mama Witch and Nana Witch (Polish: Mała Wiedźma, Mama Wiedźma, Nana Wiedźma; a witch is always "wiedźma", never "czarownica"; Grimble is Grymas, Whiskers is Wąsik: Wąsika, Wąsikowi, Wąsikiem, Wąsiku; Daffy the dog is Daffinek: Daffinka, Daffinkowi, Daffinkiem, Daffinku; the title "Witch & Whiskers" stays). Their own names (Elisabeth, Beatrice, Annabelle) stay rare. In the kitchen Mama sells defensive upgrades, Nana offensive ones, the Grimoire the learning ones.
- `src/engine.js` holds rules only and must keep running in Node. Every event the player should read goes through `say(G, key, data)`; the text for that key is in `SAY` in `src/ui.js`. A new key without a text breaks the log.
- After changing rules: `node tools/bot.js` (about 3 deaths before the first win is the target), `node tests/check_rooms.js`, then the browser tests in `tests/` (they need Playwright, which is not installed on this machine yet, and still describe the old Hazel version in places).
- Rooms: `ROOMS` (rules) in engine.js and `RM` (look, texts) in ui.js must have the same keys. The route is `G.rooms`, made by `planRooms(G)` from the run's seed.
- Sprites: sheets in `assets/raw/` → `python tools/sprites.py` → `assets/sprites/` → `python tools/build.py --atlas`. The atlas must stay 320 px wide. The grey-haired grandma sprite is not Nana; Nana has red hair.
- Saves live in localStorage under `nine-lives`. Old saves must keep loading: new run fields need a default in `upgrade()`, and `v` goes up (now 7). Meta fields (like `meta.dog`) get their default from `newMeta()` on load. Never delete progress.
- Daily Cellar: `newRun(meta, rnd, day)`; the route and each floor are seeded from the date (`dayHash`, `seeded` in engine.js). No perks, no cat role, no lives spent. `tests/check_rooms.js` checks that two different players get the same floors.
- Open `dist/index.html#dev` to get `DEV` in the console (`DEV.G` is the running game).
- Design: charms protect, hexes destroy, and neither may cost the player health. Picking one side of a basic closes the other.
- `docs/GAME_DESIGN.md` describes the whole game; update it together with the rules.

## Open points and ideas

- The music has not been judged by ear yet: is it pleasant or tiring?
- Boss fights: the bot needs about 32 to 38 turns per boss floor (`node tools/bot.js` prints it). Floor 7 bosses have 1.8 times the health of floor 3.
- The kitchen hotspots (`SPOTS` in ui.js) are placed by eye in percent of the picture; check them after changing the picture.
- Bot: defeats are spread over the bosses on floors 3, 5 and 7. `BOSSUP` in engine.js is the knob.
- Hexes and charms now give the same median (3 defeats before the first win), but hex-only players still fall more often against Grimble: no healing in a long fight.
- Story rule: each secret has one place (Grimoire = how Grimble was made and the cellar, memories = how Grimble feels, fireside = family and cat). Do not repeat a reveal in two places.
- README screenshots: `python tools/screenshots.py` (headless Chrome) after visible changes. It also makes the rooms picture (eight boards from `ROOMSHOT`), the cast and items sheets (drawn in the game page through `DEV.ic`, `DEV.NAMES`, `DEV.T`), the skill choice and a Polish shot.
- Art: Grimble, Patchwork, the snapdragon (with an open-jaw frame when Elisabeth is two steps away) and the ten classic monsters, the hedgehog, Mrs. Hoot, the toy block, Daffy's bone and his bed are drawn in code (`tools/drawn.py`, `tools/drawn_classic.py`, `tools/drawn_rooms.py`); they run after `tools/sprites.py` and replace cut sprites of the same name. See `docs/ART.md`.
- Room mechanics: soap, laundry chutes, conveyor belts (`haz` values `soap`, `chute`, `belt0`..`belt3`), toy blocks (`G.toys`) and friends (`G.npc`, `talk()`). Daffy is a friend too (`npc.k === 'dog'`, his bone `G.bone`); once `meta.dog` is set he never gets lost again and visits instead (`G.visit`, `dogTurn()`): never on boss floors, never in the Daily Cellar, and he must never fight or replace Whiskers. A floor is accepted only if `linked()` holds, which walks like the witch does (`reach()`, with slides and chutes). Belts never carry anyone who walked that turn, so they cannot trap the witch. `tools/bot.js` keeps off slippery tiles and uses a chute only when nothing else leads on.
- The first descent teaches with four tips on floor 1 (`TUT` and `tut()` in ui.js), not with the How to play screen.
- Ideas: a chart of the bot results for the portfolio, more fireside stories, sounds per room.

# Art notes

How the pixel art is made, and how to add more of it in the same style.

## The pipeline

1. A sprite sheet is generated as one picture: a **4 x 3 grid** of 12 cells on a flat **magenta** background (`#FF00FF`), about 1448 x 1086 px.
2. The sheet goes into `assets/raw/` under the name listed in `SHEETS` in `tools/sprites.py`.
3. `python tools/sprites.py` cuts every cell, removes the background, cleans loose specks, scales it down to 32 x 32 (48 x 48 for portraits) and reduces it to a small palette.
4. `python tools/build.py --atlas` packs everything into the atlas and the game.

The board draws every creature at double size on a soft shadow, and lets it breathe (a slow squash and stretch) and hop from tile to tile, so old and new sprites share the same floor and the same motion.

## Style rules

- Cosy storybook pixel art, chunky readable shapes, a dark plum outline around every sprite, light from the top left.
- Warm palette: plum, orange, candlelight, soft greens. Purple only where it means magic (and Grimble).
- One character per cell, centred, feet on the same line, nothing touching the cell borders, no text, no shadows on the background.
- Elisabeth: young, dark blonde hair, brown eyes, purple outfit and big hat. Mama: short dark brown hair, emerald, cream and brown. Nana: **red hair**, blue eyes, copper and burgundy (never the grey-haired grandma sprite). Whiskers: black cat with bright eyes.

## Drawn in code

Some sprites are drawn in code instead, with filled shapes, shading from the top left and the same dark outline: `tools/drawn.py` draws Grimble (56 x 56 as the boss: big curled horns with purple fire on the points, angry glowing eyes with slit pupils, a grin with fangs, both clawed hands up with fire in them, smoke instead of feet; everything but the tail and the light is drawn for one side and mirrored, so both sides match; the same drawing at 32 x 32 for scenes), Professor Patchwork and the snapdragon (with a second frame, jaws open), `tools/drawn_classic.py` draws the ten classic monsters of the first version and the skeleton's bones, and `tools/drawn_rooms.py` draws what belongs to one room: the garden's hedgehog (walking, and curled up with an apple on its spines), Mrs. Hoot the librarian owl, the playroom's letter block (the game recolours it per block), Daffy's bone and his dog bed in the kitchen. It also makes the two sprites of the endings from cut ones: Grimble as a purple kitten (Whiskers sitting, recoloured) and Grimble back in his jam jar (the jar turned purple, with his eyes). Each of them got a face with a mood and one cosy detail, so they belong with the household monsters: a crumb of cheese for the mouse, a red knitted scarf for the skeleton, a knitted jumper and a bobble hat for the armoured spider, a bookmark for a tongue for the hungry book.

`python tools/drawn.py` writes all of them and runs after `tools/sprites.py`, so a drawn sprite replaces a cut one with the same name. Then `python tools/build.py --atlas`.

## Daffy

Daffy, the little lost dog, has 24 poses on two sheets cut at 32 x 32 like Whiskers: `sheet-06-dog-actions.webp` (sniffing, digging, a chest, a key, barking, surprised, a scarf, in a shield, a potion, dizzy stars, a butterfly, with Whiskers) and `sheet-07-dog-moods.webp` (sitting, walking, running, asleep, wagging, a play bow, his bone, licking, cheering, shy, your hat, a star). The sprites are called `dog_*`. A golden mutt with floppy ears, dark brown outline, no collar text. The board uses `dog_shy` while he is lost, the help poses while he visits and `dog_run` when he leaves; the kitchen uses `dog_sleep` on `dog_bed` and the moods when you pet him.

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

## Still to redraw: the classic monsters

Ten monsters and the bones come from the first version of the game. They are fine, but simpler than the household monsters. A sheet called `assets/raw/sheet-06-classic-monsters.png` replaces them as soon as it exists; the cells, left to right, top to bottom:

| Row | Cells |
|---|---|
| 1 | mouse, green slime, small bat, red spider |
| 2 | green mushroom, giant rat, skeleton, a pile of skeleton bones |
| 3 | hungry book with teeth, will-o'-wisp (blue flame with a face), armoured spider in knitted armour, snapdragon (a biting flower in a pot) |

A prompt that worked for the other sheets, adapted:

> Pixel art sprite sheet, 4 columns by 3 rows, 12 cute cosy fantasy cellar monsters for a children's storybook game, each centred in its own cell on a flat pure magenta #FF00FF background, chunky 32-pixel style scaled up, dark plum outline, light from the top left, warm palette. Row 1: a small grey mouse, a green jelly slime, a small purple bat, a red spider. Row 2: a green spotted mushroom with a face, a big grumpy grey rat, a friendly skeleton, a neat pile of skeleton bones. Row 3: a red book with teeth and one eye, a blue will-o'-wisp flame with a little face, a spider wearing knitted armour, a snapdragon flower with teeth in a clay pot. No text, no background details, no shadows.

Then run `python tools/sprites.py`, look at the result in `assets/sprites/`, and `python tools/build.py --atlas`.

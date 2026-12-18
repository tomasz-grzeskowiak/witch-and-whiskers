"""Cut the generated sprite sheets in assets/raw/ into small game sprites in assets/sprites/.

    python tools/sprites.py            # needs Pillow and numpy
    python tools/build.py --atlas      # then put them into the atlas

Every raw sheet is a 4 x 3 grid on a magenta background. The source images are large and
only roughly aligned to a pixel grid, so each cell is:
  1. separated from the magenta background (purple colours inside the sprite are kept),
  2. cleaned of tiny loose bits such as sparkles and steam (keep_bits=True keeps them),
  3. cropped, scaled down with an average that ignores the background, and
  4. given hard edges again: alpha is either 0 or 255, and the colours are reduced to a small palette.
The raw files are never changed. Also writes assets/kitchen.webp from the kitchen picture.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW, OUT = ROOT / "assets" / "raw", ROOT / "assets" / "sprites"

# name of each cell, left to right, top to bottom; None = skip.
# size = canvas, fit = the box the drawn part is scaled into (bottom centre of the canvas)
B, P, M, I = (32, (26, 28)), (48, (44, 46)), (32, (26, 24)), (32, (24, 24))
D = (32, (24, 23))     # the dog: a little smaller than Whiskers stands tall
SHEETS = {
    "sheet-01-characters.png": [
        ("elis_broom", B), ("elis_walk", B), ("elis_hurt", B), ("elis_tea", B),
        ("cat_walk", (32, (27, 20))), ("cat_leap", (32, (28, 18))), ("cat_sulk", (32, (22, 22))), ("cat_fish", (32, (26, 20))),
        ("jam_jar", I), ("grimoire", I), ("kevin", (32, (20, 16))), ("teapot", I),
    ],
    "sheet-02-items.png": [
        ("socks", I), ("boots", I), ("slippers", I), ("bell", I),
        ("cosy", I), ("cheese", I), ("glasses", I), ("letter", I),
        ("watch", I), ("globe", I), ("cocoa", I), ("twand", I),
    ],
    "sheet-03-monsters.png": [
        ("grumpy_jam", M), ("grumpy_jam_act", M), ("towel_ghost", M), ("towel_ghost_act", M),
        ("pot_crab", M), ("pot_crab_act", M), ("sock_goblin", M), ("sock_goblin_act", M),
        ("angry_teapot", M), ("angry_teapot_act", M), None, None,
    ],
    "sheet-04-npcs.png": [
        ("knight", B), ("knight_act", B), ("bard", B), ("bard_act", B),
        ("fortune", B), ("fortune_act", B), ("smith", B), ("smith_act", B),
        ("tortoise", (32, (28, 24))), ("tortoise_act", (32, (28, 24))), ("ancestor", B), ("ancestor_act", B),
    ],
    "sheet-05-witch-family.png": [
        ("elis", P), ("elis_cast", P), ("elis_wow", P), ("elis_cup", P),
        ("mama", P), ("mama_brew", P), ("mama_laugh", P), ("mama_book", P),
        ("nana", P), ("nana_jar", P), ("nana_stir", P), ("nana_think", P),
    ],
    # Daffy (Daffinek in Polish), the little mutt: what he does, then how he feels
    "sheet-06-dog-actions.webp": [
        ("dog_sniff", D), ("dog_dig", (32, (27, 22))), ("dog_chest", (32, (28, 22))), ("dog_key", (32, (28, 22))),
        ("dog_bark", D), ("dog_wow", D), ("dog_scarf", (32, (28, 22))), ("dog_shield", (32, (28, 30))),
        ("dog_potion", D), ("dog_stars", (32, (26, 28))), ("dog_butterfly", D), ("dog_cat", (32, (28, 22))),
    ],
    "sheet-07-dog-moods.webp": [
        ("dog_sit", D), ("dog_walk", D), ("dog_run", (32, (27, 20))), ("dog_sleep", (32, (26, 18))),
        ("dog_wag", D), ("dog_bow", D), ("dog_bone", D), ("dog_lick", D),
        ("dog_cheer", D), ("dog_shy", D), ("dog_hat", (32, (26, 28))), ("dog_star", D),
    ],
    # Lady Earl Grey's knight, Sir Kettle: a copper kettle with a visor, a wooden spoon and a pot-lid shield
    "sheet-08-kettle-knight.webp": [
        ("sir_kettle", B), None, ("sir_kettle_act", B), None,
        ("sir_kettle_block", B), None, None, None,
        ("sir_kettle_ko", (32, (28, 24))), None, ("sir_kettle_tired", (32, (28, 26))), None,
    ],
    # Lady Earl Grey, the porcelain teapot boss, and her two teacups (cut together, split by tools/drawn_rooms.py)
    "sheet-09-lady-earl-grey.webp": [
        ("lady_grey", P), None, ("lady_grey_angry", P), None,
        None, None, ("lady_grey_act", P), None,
        ("lady_grey_cups", P), ("teacups", (48, (46, 30))), None, ("lady_grey_calm", P),
    ],
    # Mother Fluff, the dust ball boss with a bow, who splits into smaller fluffs (split by tools/drawn_rooms.py)
    "sheet-10-mother-fluff.webp": [
        ("mother_fluff", P), None, None, None,
        None, None, None, ("mother_fluff_act", P),
        ("mother_fluff_split", P), ("fluff_two", (48, (46, 30))), ("fluff_four", (48, (46, 40))), ("mother_fluff_small", (32, (20, 18))),
    ],
    # new monsters: the cupcake (bakery), the mushroom (nursery), the flying book (library) and the storm cloud (weather);
    # the kettle knight and the spider gentleman are spare. tools/drawn_cast.py makes the hungry book from the flying one
    "sheet-11-new-monsters.webp": [
        ("cupcake", (32, (27, 29))), ("cupcake_act", (32, (30, 28))), None, None,
        None, None, ("green_mushroom", (32, (25, 26))), ("green_mushroom_act", (32, (30, 24))),
        ("flying_book", M), ("flying_book_act", M), ("storm_cloud", M), ("storm_cloud_act", (32, (28, 26))),
    ],
    # Lady Looking Glass, the vain mirror (a miniboss in the Hall of Silly Reflections), and her trophy
    "sheet-12-lady-looking-glass.webp": [
        ("looking_glass", P), ("looking_glass_vain", P), ("looking_glass_angry", P), None,
        ("looking_glass_blue", P), ("looking_glass_green", P), None, ("looking_glass_shield", P),  # her purple glass is too close to the background: drawn_rooms.py makes it
        ("looking_glass_act", P), ("looking_glass_shatter", P), ("looking_glass_cracked", P), ("looking_glass_trophy", (32, (20, 28))),
    ],
    # the heal-o'-wisp, who mends Lady Looking Glass
    "sheet-13-heal-o-wisp.webp": [
        ("heal_wisp", M), None, None, ("heal_wisp_sad", M),
        None, ("heal_wisp_act", M), None, None,
        None, ("heal_wisp_hurt", M), None, None,
    ],
    # the sock serpent, sewn from odd socks
    "sheet-14-sock-serpent.webp": [
        ("sock_serpent", M), None, None, ("sock_serpent_act", (32, (30, 22))),
        None, ("sock_serpent_tangle", M), None, None,
        ("sock_serpent_pile", (32, (28, 22))), ("sock_serpent_dizzy", M), None, None,
    ],
    # Baron Von Wardrobe, who keeps every missing sock (boss of the Lost Socks Department), and his trophy
    "sheet-15-baron-wardrobe.webp": [
        ("baron", P), ("baron_wink", P), ("baron_angry", P), ("baron_surprised", P),
        ("baron_open", P), ("baron_socks", P), ("baron_hanger", P), ("baron_drawer", P),
        ("baron_goblins", P), ("baron_rage", P), None, ("baron_trophy", (32, (22, 28))),
    ],
}
# small sprites for the board, made from the big portraits
SMALL = {"elis": "elis_front", "elis_cast": "elis_cast_s", "mama": "mama_small", "nana": "nana_small"}
# frames whose loose bits are part of the action: socks and a hanger flying, goblins at the Baron's feet, shards, a ring
KEEP_BITS = {"baron_socks", "baron_hanger", "baron_goblins", "baron_rage", "baron_surprised", "looking_glass_act", "looking_glass_shatter",
             "looking_glass_shield", "heal_wisp_act", "sock_serpent_dizzy", "dog_stars", "dog_shield", "dog_dig", "elis_cast", "nana_think", "teapot", "angry_teapot_act", "grumpy_jam_act", "elis_tea", "bard_act", "cupcake_act", "green_mushroom_act"}


def background(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return (g < 0.45 * np.minimum(r, b)) & (r > 150) & (b > 150)


def runs(mask):
    idx = np.where(mask)[0]
    out, start = [], None
    for i, v in enumerate(idx):
        start = v if start is None else start
        if i == len(idx) - 1 or idx[i + 1] != v + 1:
            out.append((start, v)); start = None
    return out


def cells(a):
    bg = background(a)
    cut = lambda m: [0] + [(s + e) // 2 for s, e in runs(m)[1:-1]] + [len(m)]
    xs, ys = cut(bg.all(0)), cut(bg.all(1))
    # when steam or a sparkle reaches across a gap, take the emptiest line near where the gap should be
    near = lambda share, n, k: [0] + [max(range(n * i // k - 60, n * i // k + 61), key=lambda j: share[j]) for i in range(1, k)] + [n]
    if len(xs) != 5:
        xs = near(bg.mean(0), bg.shape[1], 4)
    if len(ys) != 4:
        ys = near(bg.mean(1), bg.shape[0], 3)
    return [(xs[c], ys[r], xs[c + 1], ys[r + 1]) for r in range(3) for c in range(4)]


def parts(mask):
    """Label 4-connected parts of a mask, without scipy."""
    lab = np.zeros(mask.shape, int); n = 0; sizes = [0]
    h, w = mask.shape
    for y0, x0 in zip(*np.nonzero(mask)):
        if lab[y0, x0]:
            continue
        n += 1; st = [(y0, x0)]; lab[y0, x0] = n; s = 0
        while st:
            y, x = st.pop(); s += 1
            for y2, x2 in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= y2 < h and 0 <= x2 < w and mask[y2, x2] and not lab[y2, x2]:
                    lab[y2, x2] = n; st.append((y2, x2))
        sizes.append(s)
    return lab, sizes


def shrink(rgb, mask, size, fit, keep_bits, anchor=False):
    """Cut one cell down to a sprite. With anchor, the scale comes from the height of the creature itself (its biggest
    part), so every frame of a boss is the same size, and the canvas grows round it to hold what it throws or calls."""
    # drop loose bits (sparkles, motion lines) unless asked to keep them; work on a quarter-size mask for speed
    small = mask[::4, ::4]
    lab, sizes = parts(small)
    big = max(sizes)
    keep = {i for i, s in enumerate(sizes) if i and (s >= big * (0.02 if keep_bits else 0.12))}
    km = np.isin(lab, list(keep)).repeat(4, 0).repeat(4, 1)[: mask.shape[0], : mask.shape[1]]
    mask = mask & km
    if anchor:
        body = (lab == sizes.index(big)).repeat(4, 0).repeat(4, 1)[: mask.shape[0], : mask.shape[1]] & mask
        bys, bxs = np.nonzero(body)
        k = fit[1] / (bys.max() + 1 - bys.min())
        mid = (bxs.min() + bxs.max() + 1) / 2
    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgb, mask = rgb[y0:y1, x0:x1], mask[y0:y1, x0:x1]
    h, w = mask.shape
    if anchor:
        half = max(size / 2, (mid - x0) * k, (x1 - mid) * k)
        cw, tw, th = 2 * int(np.ceil(half)), max(1, round(w * k)), max(1, round(h * k))
        ch = max(size, th + 1)
        out = np.zeros((ch, cw, 4), np.uint8)
        ox, oy = int(round(cw / 2 - (mid - x0) * k)), ch - 1 - th
    else:
        k = min(fit[0] / w, fit[1] / h)
        tw, th = max(1, round(w * k)), max(1, round(h * k))
        out = np.zeros((size, size, 4), np.uint8)
        ox, oy = (size - tw) // 2, size - 1 - th
    for ty in range(th):
        sy0, sy1 = int(ty * h / th), max(int(ty * h / th) + 1, int((ty + 1) * h / th))
        for tx in range(tw):
            sx0, sx1 = int(tx * w / tw), max(int(tx * w / tw) + 1, int((tx + 1) * w / tw))
            m = mask[sy0:sy1, sx0:sx1]
            if m.mean() < 0.42:
                continue
            px = rgb[sy0:sy1, sx0:sx1][m]
            # the darkest quarter wins on outlines, so edges stay crisp instead of turning muddy
            lum = px.sum(1)
            if (lum < 150).mean() > 0.3:
                c = px[lum < 150].mean(0)
            else:
                c = np.median(px, 0)
            out[oy + ty, ox + tx] = [*c.astype(int), 255]
    im = Image.fromarray(out, "RGBA")
    # a small palette keeps it looking like pixel art
    q = im.convert("RGB").quantize(colors=20, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    res = Image.new("RGBA", im.size)
    res.paste(q, mask=im.getchannel("A"))
    return res


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    made = []
    for sheet, names in SHEETS.items():
        if not (RAW / sheet).exists():
            print(f"skipped {sheet} (not there yet)")
            continue
        src = Image.open(RAW / sheet).convert("RGB")
        a = np.asarray(src).astype(int)
        bg = background(a)
        for (x0, y0, x1, y1), entry in zip(cells(a), names):
            if not entry:
                continue
            name, (size, fit) = entry
            rgb, mask = a[y0:y1, x0:x1], ~bg[y0:y1, x0:x1]
            anchor = name.startswith(("baron", "looking_glass")) and not name.endswith("_trophy")
            shrink(rgb, mask, size, fit, name in KEEP_BITS, anchor).save(OUT / f"{name}.png")
            made.append(name)
            if name in SMALL:
                shrink(rgb, mask, 32, (26, 28), False).save(OUT / f"{SMALL[name]}.png")
                made.append(SMALL[name])
    # the kitchen picture: half size, nearest neighbour keeps its pixels square
    k = Image.open(RAW / "kitchen-scene.webp").convert("RGB")
    k = k.resize((k.width // 2, k.height // 2), Image.Resampling.NEAREST)
    k.save(ROOT / "assets" / "kitchen.webp", quality=88, method=6)
    print(f"{len(made)} sprites, kitchen {k.size}")


if __name__ == "__main__":
    main()

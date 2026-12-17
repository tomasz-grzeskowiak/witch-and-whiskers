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
        ("angry_teapot", M), ("angry_teapot_act", M), ("dust_bunny", (32, (22, 20))), ("dust_bunny_act", (32, (26, 18))),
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
}
# small sprites for the board, made from the big portraits
SMALL = {"elis": "elis_front", "elis_cast": "elis_cast_s", "mama": "mama_small", "nana": "nana_small"}
KEEP_BITS = {"dog_stars", "dog_shield", "dog_dig", "elis_cast", "nana_think", "teapot", "angry_teapot_act", "grumpy_jam_act", "dust_bunny_act", "elis_tea", "bard_act"}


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
    assert len(xs) == 5 and len(ys) == 4, (xs, ys)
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


def shrink(rgb, mask, size, fit, keep_bits):
    # drop loose bits (sparkles, motion lines) unless asked to keep them; work on a quarter-size mask for speed
    small = mask[::4, ::4]
    lab, sizes = parts(small)
    big = max(sizes)
    keep = {i for i, s in enumerate(sizes) if i and (s >= big * (0.02 if keep_bits else 0.12))}
    km = np.isin(lab, list(keep)).repeat(4, 0).repeat(4, 1)[: mask.shape[0], : mask.shape[1]]
    mask = mask & km
    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgb, mask = rgb[y0:y1, x0:x1], mask[y0:y1, x0:x1]
    h, w = mask.shape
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
        for (x0, y0, x1, y1), (name, (size, fit)) in zip(cells(a), names):
            if not name:
                continue
            rgb, mask = a[y0:y1, x0:x1], ~bg[y0:y1, x0:x1]
            shrink(rgb, mask, size, fit, name in KEEP_BITS).save(OUT / f"{name}.png")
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

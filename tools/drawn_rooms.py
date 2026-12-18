"""Characters and things that belong to one room, drawn in code like the classic monsters:

hedgehog.png, hedgehog_act.png   the garden's hedgehog, walking and curled up in a prickly ball (with an apple on its spines)
owl.png                          Mrs. Hoot, the librarian (round glasses on a chain, a date stamp)
toy_block.png                    a wooden letter block from the playroom
grimble_cat.png                  Grimble as a little purple cat, after the secret ending (Whiskers sitting, recoloured)
grimble_jar.png                  Grimble back in his jam jar, after the Mighty Witch ending (the jar, purple, with his eyes)
bone.png                         Daffy's lost bone, lying on the floor until somebody brings it back to him
dog_bed.png                      Daffy's bed in the kitchen, next to Whiskers' basket
teacup.png, fluffball.png,       one creature taken out of a cut cell that shows several: a teacup (Lady Earl Grey's pair),
fluffling.png                    a middle-sized fluff and a little one (Mother Fluff splitting in two, then in four)
looking_glass_swap.png           Lady Looking Glass with purple glass, made from her blue frame

    python tools/drawn.py    # draws these too (after tools/sprites.py); then python tools/build.py --atlas
"""
import numpy as np

from drawn import Canvas
from drawn_classic import eye

SPINE = ["#b07a52", "#8a5a3a", "#6a4028", "#4e2e1c"]


def spikes(c, cx, cy, rx, ry, n, start, end, size):
    """Little triangles standing out of the edge of an ellipse, from angle start to end (radians, 0 = right, clockwise)."""
    m = np.zeros((32, 32), bool)
    for i in range(n):
        t = start + (end - start) * i / max(n - 1, 1)
        bx, by = cx + rx * np.cos(t), cy + ry * np.sin(t)
        tx, ty = cx + (rx + size) * np.cos(t), cy + (ry + size) * np.sin(t)
        nx, ny = -np.sin(t) * 1.8, np.cos(t) * 1.8
        pts = [(bx - nx, by - ny), (tx, ty), (bx + nx, by + ny)]
        # keep the points clockwise for Canvas.poly
        area = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))
        m |= c.poly(pts if area > 0 else pts[::-1])
    return m


def apple(c, x, y):
    c.shade(c.ellipse(x, y, 2.6, 2.4), ["#ff8a7a", "#e04848", "#b82a3a"], x - 1, y - 1, 3)
    c.fill(c.ellipse(x - .9, y - .8, .7, .6), "#ffd0c0")
    c.fill(c.line(x, y - 2.2, x + .6, y - 4, .8), "#5a3a20")
    c.fill(c.ellipse(x + 1.8, y - 3.4, 1.3, .7), "#78c03c")


def hedgehog():
    c = Canvas(32)
    back = c.ellipse(14, 22, 10, 7.5) & (c.y < 29)
    c.fill(spikes(c, 14, 22, 9, 6.5, 9, np.pi * 1.02, np.pi * 2.05, 3.2), SPINE[2])
    c.shade(back, SPINE, 10, 16, 12)
    # a cream face and tummy at the front
    face = c.ellipse(23, 24.5, 5.2, 4.2) | c.poly([(24, 21), (30, 25), (25, 27.5)])
    c.shade(face, ["#f6e2c0", "#e8c89c", "#d0a878"], 21, 22, 6)
    c.fill(c.ellipse(30, 25, 1.2, 1.1), "#2a1a14")                                     # nose
    eye(c, 25, 23, 1.3, .3)
    c.fill(c.ellipse(22.6, 26.2, 1.2, .7), "#f2a0b0")                                  # rosy cheek
    c.fill(c.ellipse(11, 29.3, 2.2, 1.1) | c.ellipse(20, 29.3, 2.2, 1.1), "#d0a878")  # feet
    # light spine tips on the back, all leaning backwards
    for x, y in ((7, 20), (10, 17.5), (14, 16.5), (18, 17.5), (8.5, 24), (12, 21.5), (16, 21), (11, 26), (15, 25.5)):
        c.fill(c.line(x, y, x - 1.6, y - 1.6, .9), "#e0b080")
    apple(c, 10, 13.5)
    c.outline("#2a1810")
    return c


def hedgehog_curled():
    c = Canvas(32)
    ball = c.ellipse(16, 22, 8.5, 8)
    c.fill(spikes(c, 16, 22, 8, 7.5, 14, 0, np.pi * 2 * 13 / 14, 3) & (c.y < 30), SPINE[3])
    c.shade(ball, SPINE, 12, 17, 11)
    # a few lighter spine tips on the ball
    for x, y in ((12, 18), (16, 16.5), (20, 18), (14, 22), (19, 23), (13, 26), (18, 27)):
        c.fill(c.line(x, y, x + 1, y - 1.4, .8), "#d09a6a")
    c.fill(c.ellipse(22.5, 25.5, 2.2, 1.8), "#e8c89c")                                 # just the snout peeking out
    c.fill(c.ellipse(24, 25.6, .9, .8), "#2a1a14")
    c.fill(c.line(20.2, 23.6, 21.6, 23.6, .7), "#2a1a14")                              # a shut eye
    apple(c, 16, 11.5)
    c.outline("#2a1810")
    return c


def owl():
    c = Canvas(32)
    body = c.ellipse(16, 21, 9, 9.5) & (c.y < 30)
    tufts = c.poly([(8, 9), (12, 13), (8, 14)]) | c.poly([(24, 9), (24, 14), (20, 13)])
    c.shade(body | tufts, ["#c89a6a", "#a8784c", "#865a36", "#684228"], 12, 15, 13)
    # a cream tummy with little V feathers
    belly = c.ellipse(16, 24.5, 5.5, 5.5) & (c.y < 30)
    c.fill(belly, "#f2e2c4")
    for x, y in ((14, 23), (18, 23), (16, 26), (13.5, 28.5), (18.5, 28.5)):
        c.fill(c.line(x - 1, y - .8, x, y, .7) | c.line(x, y, x + 1, y - .8, .7), "#c8a67a")
    # wings folded at the sides
    c.fill((c.ellipse(8.5, 22, 2.6, 6) | c.ellipse(23.5, 22, 2.6, 6)) & body, "#6a4428")
    # big eyes behind round glasses
    for ex in (12.2, 19.8):
        c.fill(c.ellipse(ex, 16, 3.6, 3.6), "#f7d070")
        c.fill(c.ellipse(ex, 16, 2.7, 2.7), "#fff4d8")
        c.fill(c.ellipse(ex + .4, 16.3, 1.4, 1.6), "#1a0f1a")
        c.fill(c.ellipse(ex - .3, 15.4, .5, .5), "#ffffff")
    rim = (c.ellipse(12.2, 16, 4.1, 4.1) & ~c.ellipse(12.2, 16, 3.5, 3.5)) | (c.ellipse(19.8, 16, 4.1, 4.1) & ~c.ellipse(19.8, 16, 3.5, 3.5))
    c.fill(rim | c.line(15.6, 15.4, 16.4, 15.4, .8), "#3a2a40")
    c.fill(c.line(8.4, 17.5, 9, 24, .6), "#e0b040")                                    # the glasses' chain
    c.fill(c.poly([(15, 18.5), (17, 18.5), (16, 21)]), "#e0a030")                       # beak
    c.fill(c.ellipse(13, 30.2, 1.6, .8) | c.ellipse(19, 30.2, 1.6, .8), "#e0a030")      # feet
    # her date stamp, held in one wing
    c.fill(c.line(26, 21, 26, 25.5, 1.6), "#8a4a2a")
    c.fill(c.ellipse(26, 26.5, 2.4, 1.2), "#c83c5a")
    c.outline("#2a1820")
    return c


def toy_block():
    c = Canvas(32)
    front = c.poly([(5, 12), (22, 12), (22, 29), (5, 29)])
    top = c.poly([(5, 12), (9, 7), (26, 7), (22, 12)])
    side = c.poly([(22, 12), (26, 7), (26, 24), (22, 29)])
    c.fill(front, "#e05a5a")
    c.fill(top, "#f29a8a")
    c.fill(side, "#a83a48")
    c.fill(front & ~c.poly([(7, 14), (20, 14), (20, 27), (7, 27)]), "#f7c948")         # a yellow frame round the letter
    # the letter A
    c.fill(c.line(9.5, 25, 13.5, 15.5, 1.6) | c.line(13.5, 15.5, 17.5, 25, 1.6) | c.line(11, 21.5, 16, 21.5, 1.4), "#fff4d8")
    c.fill(c.ellipse(24, 15, 1, 1) | c.ellipse(24, 20, 1, 1), "#f7c948")               # dots on the side
    c.fill(c.line(11, 9.5, 20, 9.5, 1), "#ffd0c0")                                      # a shine on top
    c.outline("#2a1420")
    return c


def grimble_cat():
    """Whiskers sitting, his black fur turned Grimble's purple and his eyes made to glow. Made from the cut sprite, so run sprites.py first."""
    import colorsys
    from PIL import Image
    from drawn import OUT
    src = np.array(Image.open(OUT / "cat_sitting.png").convert("RGBA"))
    c = Canvas(src.shape[0])
    for y in range(src.shape[0]):
        for x in range(src.shape[1]):
            r, g, b, a = src[y, x]
            if not a:
                continue
            h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
            if s > .35 and l > .3 and 60 < h * 360 < 180:       # green eyes become Grimble's glowing yellow
                r2, g2, b2 = colorsys.hls_to_rgb(48 / 360, min(.75, l + .15), .95)
            elif s > .35 and l > .3:                            # pink ears and nose stay pink
                r2, g2, b2 = r / 255, g / 255, b / 255
            else:                                               # the fur: Grimble's indigo purple, lighter than Whiskers
                r2, g2, b2 = colorsys.hls_to_rgb(255 / 360, min(.7, l * 1.3 + .16), .45)
            c.px[y, x] = [int(r2 * 255), int(g2 * 255), int(b2 * 255), a]
    return c


def grimble_jar():
    """The jam jar with Grimble inside: the jam turned purple and two glowing eyes looking out. Made from the cut sprite."""
    import colorsys
    from PIL import Image
    from drawn import OUT
    src = np.array(Image.open(OUT / "jam_jar.png").convert("RGBA"))
    c = Canvas(src.shape[0])
    for y in range(src.shape[0]):
        for x in range(src.shape[1]):
            r, g, b, a = src[y, x]
            if not a:
                continue
            h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
            if s > .2 and y >= 15:                              # the glass and the jam, not the cloth lid
                r2, g2, b2 = colorsys.hls_to_rgb(255 / 360, min(.8, l + .06), .55)
                c.px[y, x] = [int(r2 * 255), int(g2 * 255), int(b2 * 255), a]
            else:
                c.px[y, x] = [r, g, b, a]
    # two big eyes pressed to the glass, like Grimble's own: yellow ring, dark pupil, a white glint
    for ex in (11.5, 18.5):
        c.fill(c.ellipse(ex, 21, 2.6, 2.8), "#f2c84b")
        c.fill(c.ellipse(ex + .3, 21.6, 1.3, 1.6), "#1d1430")
        c.px[19, int(ex) - 1] = [255, 255, 255, 255]
    c.fill(c.ellipse(15, 26, 1.6, .6), "#ffc4d2")    # a small, unhappy mouth
    return c


def bone():
    """A cartoon bone, well chewed: two round knobs at each end of a short shaft, lying on the floor."""
    c = Canvas(32)
    shape = c.line(9, 23, 23, 21, 2.6)
    for x, y in ((6.5, 21.2), (7.5, 25.4), (25.5, 18.8), (24.5, 23)):
        shape |= c.ellipse(x, y, 2.9, 2.7)
    c.shade(shape, ["#fffaf0", "#f0e2c4", "#d6c29a"], 12, 19, 10)
    c.fill(c.line(10, 21.4, 21, 19.8, .8), "#ffffff")                                   # a shine along the top
    c.fill(c.ellipse(16, 23.2, .9, .6) | c.ellipse(19, 22.6, .7, .5), "#c8b088")        # little tooth marks
    c.outline("#3a2414")
    return c


def dog_bed():
    """A round dog bed: a soft blue rim, a cream cushion and a paw print on the front. Daffy sleeps in it."""
    c = Canvas(32)
    rim = c.ellipse(16, 23.5, 15, 7.5)
    c.shade(rim, ["#7ab0e0", "#4f86c0", "#33609a"], 12, 19, 14)
    c.shade(c.ellipse(16, 22, 11.5, 4.6), ["#f6e4bc", "#e8cf9c", "#d4b47e"], 16, 20, 14)
    c.fill(c.line(5, 26.5, 27, 26.5, .9) & rim, "#a8d0f0")                               # the stitching along the front
    for x, y, r in ((16, 28.4, 1.3), (14, 26.9, .6), (15.4, 26.4, .6), (16.8, 26.4, .6), (18.2, 26.9, .6)):
        c.fill(c.ellipse(x, y, r * 1.1, r * .8), "#e8f4ff")                              # paw print
    c.outline("#1f2a44")
    return c


def part(name, corner):
    """One creature out of a cut sprite that shows a group of them (cut by sprites.py): the group's piece nearest to
    the given corner ("left" or "topleft"), set on a 32 x 32 canvas with its feet on the bottom line."""
    from PIL import Image
    from drawn import OUT
    a = np.array(Image.open(OUT / f"{name}.png").convert("RGBA"))
    seen, parts = np.zeros(a.shape[:2], bool), []
    for y0, x0 in zip(*np.nonzero(a[..., 3])):
        if seen[y0, x0]:
            continue
        todo, pts = [(y0, x0)], []
        seen[y0, x0] = True
        while todo:
            y, x = todo.pop(); pts.append((y, x))
            for y1, x1 in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= y1 < a.shape[0] and 0 <= x1 < a.shape[1] and a[y1, x1, 3] and not seen[y1, x1]:
                    seen[y1, x1] = True; todo.append((y1, x1))
        if len(pts) > 30:
            parts.append(np.array(pts))
    key = (lambda q: q[:, 1].mean()) if corner == "left" else (lambda q: q[:, 0].mean() + q[:, 1].mean())
    q = min(parts, key=key)
    (y0, x0), (y1, x1) = q.min(0), q.max(0) + 1
    piece = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
    for y, x in q:
        piece[y - y0, x - x0] = a[y, x]
    c = Canvas(32)
    h, w = piece.shape[:2]
    top, left = 32 - h - 1, (32 - w) // 2
    c.px[top:top + h, left:left + w] = piece
    return c


def purple_glass():
    """Lady Looking Glass swapping the witch and her cat: her blue frame with the glass turned purple. A purple glass
    cannot be cut from a magenta sheet, it looks like the background."""
    import colorsys
    from PIL import Image
    from drawn import OUT
    a = np.array(Image.open(OUT / "looking_glass_blue.png").convert("RGBA"))
    for y, x in zip(*np.nonzero(a[..., 3])):
        r, g, b = a[y, x, :3] / 255
        h, l, s = colorsys.rgb_to_hls(r, g, b)
        if 0.52 < h < 0.7 and s > 0.3:
            a[y, x, :3] = [round(v * 255) for v in colorsys.hls_to_rgb(0.77, l, s)]
    c = Canvas(a.shape[1]); c.px = a
    return c


ALL = {"bone": bone, "looking_glass_swap": purple_glass, "teacup": lambda: part("teacups", "left"), "fluffball": lambda: part("fluff_two", "left"),
       "fluffling": lambda: part("fluff_four", "topleft"), "dog_bed": dog_bed, "grimble_jar": grimble_jar, "hedgehog": hedgehog, "hedgehog_act": hedgehog_curled, "owl": owl, "toy_block": toy_block, "grimble_cat": grimble_cat}


def save_all():
    for name, draw in ALL.items():
        draw().save(name + ".png")
    return list(ALL)


if __name__ == "__main__":
    print("drawn:", ", ".join(save_all()))

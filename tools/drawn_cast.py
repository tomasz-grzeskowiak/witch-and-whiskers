"""The monsters that should look like one family, and the newest ones and their things:

mimic_book.png, mimic_book_shut.png      the hungry book, made from the flying book's own picture: the same book without wings, with teeth;
                                         and shut, with no face, while it pretends to be an ordinary book
will_o_wisp.png, _act.png, _hurt.png     the will-o'-wisp, made from the heal-o'-wisp's sheet: the same little flame, blue, without the healer's cross
dust_bunny.png, dust_puff.png            Mother Fluff's children, taken out of her own sheet
alarm_clock.png, alarm_clock_act.png     the alarm clock, ticking and ringing
sheep.png, sheep_act.png                 the counting sheep, standing and resting
armored_spider_bare.png                  the spider after Flame has burnt its sweater
opener.png, mitts.png, duster.png        the tin opener, the oven mitts and the feather duster

    python tools/drawn.py    # draws these too (after tools/sprites.py); then python tools/build.py --atlas
"""
import colorsys

import numpy as np
from PIL import Image, ImageDraw

import sprites
from drawn import Canvas
from drawn_classic import eye, legs
from drawn_rooms import part

MAGENTA = (255, 0, 255)


def cell(sheet, n):
    """One raw cell of a sheet as a picture (n counts from the top left)."""
    a = np.asarray(Image.open(sprites.RAW / sheet).convert("RGB")).astype(int)
    x0, y0, x1, y1 = (int(v) for v in sprites.cells(a)[n])
    return Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8)), (x0, y0)


def cut(im, size=32, fit=(26, 24), keep_bits=False):
    """The same cutting as tools/sprites.py, for a cell that has been painted on first."""
    a = np.asarray(im.convert("RGB")).astype(int)
    c = Canvas(size)
    c.px = np.array(sprites.shrink(a, ~sprites.background(a), size, fit, keep_bits))
    return c


def book(shut):
    im, (cx, cy) = cell("sheet-11-new-monsters.webp", 8)
    # measured on a picture of the cell enlarged 2.5 times, from sheet row 740 down
    q = lambda *pts: [(x / 2.5 - cx, y / 2.5 + 740 - cy) for x, y in pts]
    outline = q((232, 215), (285, 178), (592, 146), (668, 540), (640, 628), (482, 645), (482, 700), (436, 752), (328, 728), (372, 660), (270, 658), (244, 520))
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).polygon(outline, fill=255)
    im = Image.composite(im, Image.new("RGB", im.size, MAGENTA), mask)
    d = ImageDraw.Draw(im)
    ink, red, dark = (34, 12, 18), (146, 45, 68), (112, 32, 52)
    # the spine, where the left wing was, and the edge where the right one was
    d.polygon(q((240, 290), (292, 285), (322, 500), (262, 530)), fill=dark)
    d.line(q((234, 218), (252, 400), (262, 560)), fill=ink, width=5)
    d.line(q((292, 285), (334, 480)), fill=ink, width=4)
    d.line(q((598, 160), (664, 520)), fill=ink, width=6)
    # no face: the plain cover
    d.polygon(q((372, 290), (440, 280), (560, 262), (606, 290), (632, 440), (560, 462), (548, 500), (452, 500), (400, 462)), fill=red)
    if not shut:
        # cross eyes, and a mouth like a drawer full of teeth
        for ex, ey, tilt in ((425, 335, 16), (555, 318, -16)):
            d.ellipse(q((ex - 46, ey - 46), (ex + 46, ey + 46)), fill=(255, 244, 222), outline=ink, width=4)
            d.ellipse(q((ex - 4, ey - 22), (ex + 34, ey + 26)), fill=ink)
            d.polygon(q((ex - 56, ey - 58), (ex + 56, ey - 58), (ex + 56, ey - 22 - tilt), (ex - 56, ey - 22 + tilt)), fill=red)
            d.line(q((ex - 54, ey - 20 + tilt * -1), (ex + 54, ey - 20 + tilt)), fill=ink, width=7)
        d.polygon(q((372, 410), (628, 380), (640, 505), (395, 540)), fill=ink)
        d.polygon(q((440, 520), (520, 480), (600, 500), (600, 512), (440, 532)), fill=(214, 52, 62))
        for i in range(4):
            x, y = 384 + i * 62, 410 - i * 7.3
            d.polygon(q((x, y), (x + 54, y - 6), (x + 30, y + 58)), fill=(255, 250, 235))
        for i in range(3):
            x, y = 425 + i * 62, 535 - i * 8.8
            d.polygon(q((x, y), (x + 50, y - 7), (x + 24, y - 46)), fill=(255, 250, 235))
    return cut(im, fit=(25, 26))


# where the healer's cross sits in each cell of the heal-o'-wisp's sheet: the flame there goes plain
WISP = {"": (8, [(166, 210, 210, 256)]), "_act": (5, [(160, 200, 206, 246), (318, 240, 370, 292)]), "_hurt": (9, [(236, 198, 282, 243)])}


def wisp(frame):
    n, crosses = WISP[frame]
    im, _ = cell("sheet-13-heal-o-wisp.webp", n)
    a = np.asarray(im).astype(int).copy()
    for x0, y0, x1, y1 in crosses:
        box = a[y0:y1, x0:x1]
        pale = (box[..., 0] > 190) & (box[..., 1] > 200)
        box[pale] = np.median(box[~pale & (box[..., 1] > 120) & (box[..., 0] < 190)], 0)
    c = cut(Image.fromarray(a.astype(np.uint8)), keep_bits=frame == "_act")
    for y, x in zip(*np.nonzero(c.px[..., 3])):
        h, l, s = colorsys.rgb_to_hls(*(c.px[y, x, :3] / 255))
        if s > .08 and .1 < h < .55:                                  # green flame and pale face turn blue; the mouth stays red
            pale = h < .24
            c.px[y, x, :3] = [round(v * 255) for v in colorsys.hls_to_rgb(.53 if pale else .6, min(.93, l + (.02 if pale else .06)), min(1, s * 1.25))]
    return c


def alarm_clock(ringing):
    c = Canvas(32)
    red = ["#ff9a7a", "#e8563f", "#c23a34", "#96262e"]
    dx = 1 if ringing else 0
    c.fill(c.line(11, 27, 8.5, 30.3, 2.2) | c.line(21, 27, 23.5, 30.3, 2.2), "#8a5a3a")                   # two sturdy feet
    c.fill(c.line(13, 8, 16 + dx, 4.5, 1.2) | c.line(19, 8, 16 + dx, 4.5, 1.2), "#b07a3a")                # the handle
    for x, s in ((10, -1), (22, 1)):                                                                       # two bells
        bell = c.ellipse(x + s * dx, 8.5 - dx * .5, 4.6, 3.8) & (c.y < 10.5)
        c.shade(bell, ["#fff0a8", "#f7c948", "#d99a2a"], x - 2, 6, 7)
    c.shade(c.ellipse(16, 19, 10.2, 10), red, 11, 13, 18)
    c.fill(c.ellipse(16, 19, 7.6, 7.5), "#fff4d8")
    for x, y in ((16, 12.8), (22.3, 19), (9.7, 19), (16, 25.4)):                                           # 12, 3, 9 and 6
        c.fill(c.ellipse(x, y, .7, .7), "#b88a5a")
    ink = "#2a1420"
    if ringing:
        for ex in (12.8, 19.2):                                                                            # eyes squeezed shut, mouth wide open
            c.fill(c.line(ex - 1.5, 16.2, ex + 1.5, 17.4, 1) | c.line(ex - 1.5, 18.4, ex + 1.5, 17.4, 1) if ex < 16 else
                   c.line(ex + 1.5, 16.2, ex - 1.5, 17.4, 1) | c.line(ex + 1.5, 18.4, ex - 1.5, 17.4, 1), ink)
        c.fill(c.ellipse(16, 22, 3, 2.8), ink)
        c.fill(c.ellipse(16, 23.4, 1.8, 1), "#e0607e")
    else:
        eye(c, 13, 17.8, 1.7, .3)
        eye(c, 19, 17.8, 1.7, .3)
        c.fill(c.line(11, 14.8, 14.4, 15.8, 1) | c.line(21, 14.8, 17.6, 15.8, 1), ink)                     # it is up, so everybody should be
        c.fill(c.line(13.6, 22.6, 16, 21.6, .9) | c.line(16, 21.6, 18.4, 22.6, .9), ink)
    c.outline("#2a1018")
    if ringing:
        for x0, y0, x1, y1 in ((4, 6, 2, 4), (3.5, 10, 1, 10), (28, 6, 30, 4), (28.5, 10, 31, 10)):
            c.fill(c.line(x0, y0, x1, y1, 1.2), "#ffe9a8")
    return c


def sheep(resting):
    c = Canvas(32)
    y = 3 if resting else 0
    if not resting:
        for x in (9, 13, 18, 22):
            c.fill(c.line(x, 25, x, 30.2, 2), "#4a3a48")
    wool = np.zeros((32, 32), bool)
    for x, v, r in ((8, 20, 4.6), (12, 16, 5), (18, 15.5, 5), (22, 19.5, 4.8), (20, 23.5, 4.4), (14, 24, 5), (9, 23.5, 4.2), (15, 20, 6)):
        wool |= c.ellipse(x, v + y, r, r * .95)
    c.shade(wool & (c.y < 30.6), ["#ffffff", "#f4ecf4", "#dccfe4", "#bfafd0"], 11, 13 + y, 18)
    for x, v in ((9, 19), (13, 16.5), (18, 18), (13, 22), (18, 24), (8, 24)):                              # curls
        c.fill(c.line(x - 1, v + y, x + .6, v + y - .8, .8), "#c8b8d8")
    face = c.ellipse(24.5, 19.5 + y, 4, 4.6)
    c.fill(c.ellipse(20.5, 17.5 + y, 2.4, 1.2) | c.ellipse(28.5, 17.5 + y, 2.2, 1.2), "#5e4a5c")            # ears
    c.shade(face, ["#8a7288", "#6a5468", "#4e3c4e"], 23, 16 + y, 8)
    c.fill(c.ellipse(24, 15.5 + y, 3.2, 1.9), "#ffffff")                                                   # a fringe
    if resting:
        c.fill(c.line(22, 20 + y, 23.6, 20.6 + y, .9) | c.line(25.6, 20.6 + y, 27.2, 20 + y, .9), "#1a0f1a")
    else:
        eye(c, 23, 19.4, 1.4, .3)
        eye(c, 26.4, 19.4, 1.4, .3)
    c.fill(c.ellipse(25, 22.6 + y, 1.3, .7), "#f2a0b0")
    c.outline("#2a1c34")
    # a number tag round its neck: it takes its job seriously
    c.fill(c.ellipse(21, 25.4 + min(y, 2), 1.9, 1.9), "#f7c948")
    c.fill(c.line(21, 24.6 + min(y, 2), 21, 26.4 + min(y, 2), .9), "#7a4a1a")
    return c


def bare_spider():
    c = Canvas(32)
    legs(c, 15, 21, 14, "#4a3248", 1.2)
    c.shade(c.ellipse(12.5, 21, 7.6, 6.2), ["#8a78aa", "#6a568a", "#4e3c6c", "#382a50"], 8, 16, 12)
    c.fill(c.line(6, 18, 9, 16.5, 1) | c.line(8, 26, 11, 26.6, 1), "#8a9ae8")                              # what is left of the sweater
    c.shade(c.ellipse(22.5, 22.5, 5, 4.6), ["#8a78aa", "#6a568a", "#4e3c6c"], 21, 19, 7)
    eye(c, 21, 22.3, 1.8, .2)
    eye(c, 24.8, 22.3, 1.8, .2)
    c.fill(c.ellipse(23, 25.6, 1, .8), "#1e1424")                                                           # "oh"
    c.fill(c.ellipse(19.6, 24.6, 1, .6), "#e889b0")
    c.outline("#1e1424")
    return c


def opener():
    """A tin opener: a steel wheel and beak on two red handles."""
    c = Canvas(32)
    c.shade(c.line(13, 15, 6, 28, 4) | c.line(18, 15, 22, 28.5, 4), ["#ff9a7a", "#e04848", "#b82a3a"], 8, 16, 14)
    c.fill(c.line(11, 17, 6.5, 25.5, 1) | c.line(18.6, 18, 21, 26, 1), "#ffd0c0")
    c.shade(c.line(12, 15, 20, 8, 5) | c.line(19, 15, 13, 9, 4.4), ["#ffffff", "#ccd4e4", "#98a4bc"], 13, 6, 12)
    c.shade(c.ellipse(21.5, 8, 5, 5), ["#ffffff", "#d4dcea", "#98a4bc", "#76829c"], 19, 5, 9)
    for k in range(8):
        t = k * np.pi / 4
        c.fill(c.ellipse(21.5 + 5.2 * np.cos(t), 8 + 5.2 * np.sin(t), 1.1, 1.1), "#b4bed0")
    c.fill(c.ellipse(21.5, 8, 1.6, 1.6), "#5c6880")
    c.fill(c.ellipse(16, 14, 1.5, 1.5), "#f7c948")
    c.outline("#241a30")
    return c


def mitts():
    """Two quilted oven mitts with hearts on them."""
    c = Canvas(32)
    for x, cols in ((20.5, ["#ffb0a0", "#e8635a", "#c03c48", "#962c3c"]), (11, ["#ffe0a0", "#f7b048", "#dd8830", "#b4662a"])):
        hand = c.ellipse(x, 13, 6, 8.2) | c.poly([(x - 6, 13), (x + 6, 13), (x + 5.2, 24), (x - 5.2, 24)])
        thumb = c.line(x - 5, 18, x - 8, 13.5, 4.2) if x < 16 else c.line(x + 5, 18, x + 8, 13.5, 4.2)
        c.px[c.ellipse(x, 13, 7, 9.2) & (c.px[..., 3] > 0)] = 0
        c.shade(hand | thumb, cols, x - 3, 8, 17)
        c.fill(hand & ((((c.x + c.y) % 5) < .9) | (((c.x - c.y) % 5) < .9)), cols[2])                      # quilting
        c.fill(c.poly([(x - 5.8, 23.5), (x + 5.8, 23.5), (x + 5.8, 28), (x - 5.8, 28)]), "#fff4d8")         # cuff
        c.fill(c.ellipse(x - 1.3, 13, 1.7, 1.7) | c.ellipse(x + 1.3, 13, 1.7, 1.7) | c.poly([(x - 2.8, 13.6), (x + 2.8, 13.6), (x, 17)]), "#fff4d8")
    c.outline("#2a1420")
    return c


def duster():
    """A feather duster: a fluffy head in two colours on a wooden handle."""
    c = Canvas(32)
    c.shade(c.line(6, 28, 14, 18, 2.8), ["#d8a06a", "#a8703c", "#7e4e28"], 7, 24, 10)
    c.fill(c.ellipse(5.6, 28.4, 1.8, 1.8), "#f7c948")
    fl = np.zeros((32, 32), bool)
    for x, y, r in ((17, 14, 5), (21, 10, 5.4), (25, 12, 4), (20, 16.5, 4.4), (16, 9.5, 3.8), (24, 7, 3.8), (25, 16, 3)):
        fl |= c.ellipse(x, y, r, r)
    c.shade(fl, ["#ffd8f0", "#f29ac8", "#d070b0", "#a44e98"], 17, 6, 19)
    for x0, y0, x1, y1 in ((15, 17, 21, 7), (16, 18, 26, 10), (17, 18.5, 24, 16.5), (14.5, 15, 16, 8.5)):
        c.fill(c.line(x0, y0, x1, y1, .8) & fl, "#fff0fa")
    c.fill(c.line(12.6, 16.6, 16.4, 20, 2), "#f7c948")                                                     # a brass ring
    c.outline("#34142e")
    return c


ALL = {"mimic_book": lambda: book(False), "mimic_book_shut": lambda: book(True),
       **{"will_o_wisp" + f: (lambda f=f: wisp(f)) for f in WISP},
       "dust_bunny": lambda: part("fluff_two", "left"), "dust_puff": lambda: part("fluff_four", "topleft"),
       "alarm_clock": lambda: alarm_clock(False), "alarm_clock_act": lambda: alarm_clock(True),
       "sheep": lambda: sheep(False), "sheep_act": lambda: sheep(True), "armored_spider_bare": bare_spider,
       "opener": opener, "mitts": mitts, "duster": duster}


def save_all():
    for name, draw in ALL.items():
        draw().save(name + ".png")
    return list(ALL)


if __name__ == "__main__":
    print("drawn:", ", ".join(save_all()))

"""The ten classic monsters and the bones, redrawn in code so they match the household monsters:
a face with a mood, one cosy detail each, shaded from the top left, dark outline. They face right.

    python tools/drawn.py    # draws these too (after tools/sprites.py); then python tools/build.py --atlas
"""
import numpy as np

from drawn import Canvas


def eye(c, x, y, r=1.6, look=.5):
    """A round white eye with a dark pupil looking a little to the right."""
    c.fill(c.ellipse(x, y, r, r * 1.1), "#ffffff")
    c.fill(c.ellipse(x + look, y + .2, r * .6, r * .75), "#1a0f1a")


def mouse():
    c = Canvas(32)
    fur = ["#c9bfd0", "#9f94ab", "#7d7290", "#5e5472"]
    c.fill(c.line(9, 27, 5, 24, 1.3) | c.line(5, 24, 3, 20, 1.3), "#e89aae")          # tail
    c.shade(c.ellipse(14, 25, 7.5, 5) | c.ellipse(21.5, 23.5, 5, 4.2) | c.poly([(24, 21), (29, 24), (24, 26.5)]), fur, 12, 19, 13)
    c.fill(c.ellipse(19, 18.5, 3.6, 3.6), "#9f94ab")
    c.fill(c.ellipse(19, 18.5, 2.2, 2.2), "#f2b6c6")                                 # big round ear
    c.fill(c.ellipse(29, 24, 1.2, 1.1), "#e0607e")                                    # nose
    eye(c, 23.5, 22.5, 1.4)
    c.fill(c.ellipse(13, 30, 2, 1) | c.ellipse(20, 30, 2, 1), "#e89aae")              # feet
    c.outline("#241a30")
    # a crumb of cheese it is very proud of
    cheese = c.poly([(25, 30.5), (25, 26.5), (31, 30.5)])
    c.fill(cheese, "#f7c948")
    c.fill(cheese & (c.y > 29.6), "#e0a830")
    c.fill(c.ellipse(26.4, 29, .6, .6), "#d99a20")
    return c


def slime():
    c = Canvas(32)
    body = (c.ellipse(16, 25, 11.5, 9) & (c.y < 30.5)) | c.ellipse(9, 18.5, 2, 2)
    c.shade(body, ["#d8ff9a", "#a6e05a", "#78c03c", "#4f9a2e"], 10, 17, 15)
    c.fill(c.ellipse(10, 20, 2.2, 1.3), "#f2ffd8")                                    # shine
    c.fill(c.ellipse(23, 27.5, 1.3, 1.3) | c.ellipse(9.5, 27, .9, .9), "#c8f29a")             # bubbles inside
    eye(c, 14, 23, 1.8, .4)
    eye(c, 20, 23, 1.8, .4)
    c.fill(c.ellipse(17, 26.5, 2, 1.2) & (c.y > 26.5), "#2a4a1a")                    # little smile
    c.outline("#1f3a14")
    return c


def bat():
    c = Canvas(32)
    wings = c.poly([(13, 12), (13, 19), (2, 21), (3, 13)]) | c.poly([(19, 12), (29, 13), (30, 21), (19, 19)])
    notches = c.ellipse(5.5, 22, 2.3, 2.3) | c.ellipse(9.5, 21.5, 2, 2) | c.ellipse(26.5, 22, 2.3, 2.3) | c.ellipse(22.5, 21.5, 2, 2)
    c.fill(wings & ~notches, "#8a5ab8")
    c.fill(wings & ~notches & (c.y > 15) & ((c.x < 11) | (c.x > 21)), "#c58ad8")      # pink membrane
    ears = c.poly([(12, 11), (13, 5), (15.5, 10)]) | c.poly([(16.5, 10), (19, 5), (20, 11)])
    c.shade(ears | c.ellipse(16, 15.5, 5.5, 5.5), ["#a77ad6", "#7c4fb0", "#5c3690"], 13, 11, 9)
    c.fill(c.ellipse(16, 19, 3.2, 2) , "#c8a6e8")                                     # tummy
    eye(c, 14, 14.5, 1.6, .3)
    eye(c, 18.5, 14.5, 1.6, .3)
    c.fill(c.poly([(15.5, 17.5), (17, 17.5), (16.3, 19.3)]), "#ffffff")               # one fang
    c.outline("#1e1030")
    return c


def legs(c, cx, cy, reach, col, w=1.1):
    """Three legs a side: out and up to a knee, then down to the floor, spread like a fan."""
    m = np.zeros((32, 32), bool)
    for side in (-1, 1):
        for i, (kx, ky, fx) in enumerate(((reach * .55, -5, reach * .75), (reach * .8, -3.5, reach), (reach * .5, -1, reach * .45))):
            x0 = cx + side * (2 + i)
            m |= c.line(x0, cy, cx + side * kx, cy + ky, w) | c.line(cx + side * kx, cy + ky, cx + side * fx, 30.5, w)
    c.fill(m, col)


def spider():
    c = Canvas(32)
    legs(c, 15, 22, 13, "#6a2232")
    c.shade(c.ellipse(13, 21, 7, 6), ["#ff8a7a", "#e04848", "#b82a3a", "#8a1a2a"], 10, 17, 10)
    c.fill(c.ellipse(12, 19.5, 2, 1.2) | c.ellipse(15, 22.5, 1.2, 1.2), "#ffd0c0")     # spots
    c.shade(c.ellipse(20.5, 23, 5, 4.4), ["#ff8a7a", "#e04848", "#b82a3a"], 19, 20, 7)
    eye(c, 19.5, 22.5, 1.5, .4)
    eye(c, 23, 22.5, 1.5, .4)
    c.fill(c.line(20, 25.6, 23, 25.6, .9), "#5a1020")
    c.outline("#2a0a14")
    return c


def mushroom():
    c = Canvas(32)
    stem = c.poly([(11, 19), (21, 19), (22.5, 30.5), (9.5, 30.5)])
    c.shade(stem, ["#fff2d8", "#efd8b0", "#d6b88a"], 11, 19, 12)
    cap = (c.ellipse(16, 18, 12.5, 9) & (c.y < 20.5))
    c.shade(cap, ["#c8f29a", "#8fd65a", "#5fae3e", "#3f8a2e"], 9, 10, 16)
    c.fill(c.ellipse(10, 14, 2.4, 1.8) | c.ellipse(17, 11.5, 2, 1.6) | c.ellipse(22.5, 15.5, 2.2, 1.7) | c.ellipse(14, 18, 1.4, 1.2), "#f2ffd8")
    c.fill(c.poly([(6, 19.6), (26, 19.6), (26, 21), (6, 21)]) & cap.copy().__or__(c.ellipse(16, 20, 12, 1.4)), "#2f6e26")
    # sleepy eyes, pink cheeks and a nose that is about to sneeze
    for ex in (13, 19):
        c.fill(c.ellipse(ex, 24, 1.6, 1) & (c.y > 24), "#3a2618")
    c.fill(c.ellipse(11, 26.5, 1.4, .9) | c.ellipse(21, 26.5, 1.4, .9), "#f2a0a0")
    c.fill(c.ellipse(16, 27.5, 1.3, 1.2), "#3a2618")
    c.outline("#1e2a14")
    c.fill(c.ellipse(26.5, 24, .8, .8) | c.ellipse(28.5, 22, .6, .6) | c.ellipse(27.8, 26.4, .5, .5), "#d8ff9a")  # a few spores
    return c


def rat():
    c = Canvas(32)
    fur = ["#9a8a8a", "#76666e", "#5a4c56", "#3e3440"]
    c.fill(c.line(5, 26, 2, 21, 1.6) | c.line(2, 21, 3, 15, 1.4), "#d88a9a")             # long tail
    c.shade(c.ellipse(13, 22.5, 9.5, 7.5) | c.ellipse(22, 20, 6, 5.5) | c.poly([(25, 17), (31, 21.5), (25, 24)]), fur, 11, 15, 19)
    c.fill(c.ellipse(17.5, 14.5, 3.5, 3.8), "#76666e")
    c.fill(c.ellipse(17.5, 14.5, 2, 2.3), "#d88a9a")                                      # ear
    c.fill(c.ellipse(12, 25, 6, 3.5), "#a89aa0")                                           # paler belly
    c.fill(c.ellipse(30.5, 21.5, 1.3, 1.2), "#e0607e")                                     # nose
    c.fill(c.poly([(26.5, 24), (28.5, 24), (28.5, 26.5), (26.5, 26.5)]), "#fff2d8")         # buck teeth
    eye(c, 23.5, 19.5, 2, .6)
    c.fill(c.line(21, 16.6, 25.5, 17.6, 1.2), "#2a1e2a")                                   # a grumpy eyebrow
    c.fill(c.ellipse(9, 30, 2.4, 1.1) | c.ellipse(19, 30, 2.4, 1.1), "#d88a9a")
    c.outline("#1e141e")
    return c


BONE = ["#fffbe8", "#efe4c4", "#d6c8a0", "#b8a67c"]


def bone(c, x0, y0, x1, y1, w=1.6):
    return c.line(x0, y0, x1, y1, w) | c.ellipse(x0, y0, 1.2, 1.2) | c.ellipse(x1, y1, 1.2, 1.2)


def skeleton():
    c = Canvas(32)
    limbs = (bone(c, 16, 13, 16, 21, 1.6) | bone(c, 13, 14.5, 9, 20) | bone(c, 19, 14.5, 23, 20)
             | bone(c, 14, 22, 13, 29.5) | bone(c, 18, 22, 19, 29.5))
    ribs = c.line(12.5, 15.5, 19.5, 15.5, 1.3) | c.line(13, 17.5, 19, 17.5, 1.3) | c.line(13.5, 19.5, 18.5, 19.5, 1.2)
    c.shade(limbs | ribs | c.ellipse(16, 22, 3, 1.6), BONE, 12, 12, 14)
    c.fill(c.ellipse(12, 30.5, 2, 1) | c.ellipse(20, 30.5, 2, 1), "#d6c8a0")
    c.shade(c.ellipse(16, 7.5, 6, 5.5) | c.poly([(12.5, 10), (19.5, 10), (19, 13.3), (13, 13.3)]), BONE, 13, 4, 10)
    for ex in (13.6, 18.4):
        c.fill(c.ellipse(ex, 8, 1.7, 1.9), "#2a2036")
        c.fill(c.ellipse(ex + .3, 8.3, .6, .6), "#8fe0ff")                                  # a soft blue glow
    c.fill(c.poly([(15.4, 10.4), (16.6, 10.4), (16, 11.4)]), "#2a2036")
    c.fill(c.line(13.5, 12.2, 18.5, 12.2, .8), "#8a7a5c")
    # a knitted red scarf; somebody's grandma made it
    c.fill(c.line(12, 14, 20, 14, 2.2) | c.line(18.5, 14, 21.5, 19.5, 2), "#e04848")
    c.fill((c.line(12, 14, 20, 14, 2.2) | c.line(18.5, 14, 21.5, 19.5, 2)) & ((c.x.astype(int) + c.y.astype(int)) % 3 == 0), "#ff8a7a")
    c.outline("#2a2036")
    return c


def bones():
    c = Canvas(32)
    pile = bone(c, 4, 29, 17, 26) | bone(c, 10, 30, 23, 30) | bone(c, 18, 25.5, 27, 29.5)
    c.shade(pile, BONE, 8, 24, 20)
    c.fill(c.line(13, 26, 21, 27, 2) | c.line(21, 27, 22, 30.5, 2), "#e04848")              # the scarf
    c.shade(c.ellipse(8, 23.5, 5, 4.5) | c.poly([(5, 25.5), (11, 25.5), (10.5, 28.5), (5.5, 28.5)]), BONE, 6, 20, 8)
    for ex in (6.2, 10):
        c.fill(c.ellipse(ex, 24, 1.4, 1.5), "#2a2036")
    c.fill(c.line(6, 27.5, 10, 27.5, .8), "#8a7a5c")
    c.outline("#2a2036")
    return c


def book():
    c = Canvas(32)
    pages_low = c.poly([(6, 22), (27, 22), (27, 27), (6, 27)])
    cover_low = c.poly([(5, 27), (28, 27), (28, 30.5), (5, 30.5)])
    cover_up = c.poly([(5, 19), (6, 9), (28, 10.5), (27, 14)])                             # the lid, open like a jaw
    c.fill(c.poly([(6, 18), (27, 13.5), (27, 22.5), (6, 22.5)]), "#3a0f1a")                 # inside the mouth
    c.fill(c.poly([(6, 17.5), (27, 13.5), (27, 15.5), (6, 19.5)]), "#fff2d8")               # upper pages
    c.fill(pages_low, "#fff2d8")
    c.fill(pages_low & (c.y > 25.5), "#e6d4b0")
    for x in (11, 15, 19, 23):                                                              # page-teeth
        top = 15.5 + (27 - x) * 4 / 21
        c.fill(c.poly([(x - 1.5, top - .5), (x + 1.5, top - 1), (x, top + 2.2)]), "#fffbe8")
        c.fill(c.poly([(x + 2 - 1.5, 22), (x + 2 + 1.5, 22), (x + 2, 19.6)]), "#fffbe8")
    c.fill(c.ellipse(13, 21.5, 3, 1.3) & (c.y < 22.2), "#e05a8a")                          # a bookmark for a tongue
    red = ["#ff8a7a", "#e04848", "#b82a3a", "#8a1a2a"]
    c.shade(cover_up, red, 8, 10, 22)
    c.shade(cover_low, red, 6, 26, 22)
    c.fill(c.line(5.6, 18, 6.5, 10, 1.2) | c.line(5.5, 27.5, 5.5, 30, 1.2), "#ffd75e")     # gold spine
    c.fill(c.line(9, 11.5, 25, 12.6, 1) | c.line(9, 28.8, 26, 28.8, 1), "#ffd75e")         # gold edging
    c.fill(c.ellipse(15, 13.6, 2.6, 2), "#fff2d8")                                          # one eye on the cover
    c.fill(c.ellipse(15.8, 13.8, 1.2, 1.4), "#1a0f1a")
    c.outline("#2a0a14")
    return c


def wisp():
    c = Canvas(32)
    flame = c.ellipse(16, 21, 7.5, 7) | c.poly([(10, 18), (16, 2), (22, 18)]) | c.poly([(19, 15), (25, 7), (23, 18)]) | c.poly([(9, 18), (7, 9), (13, 16)])
    d = np.hypot(c.x - 16, (c.y - 22) * 1.1)
    for r, col in ((99, "#2a5ab8"), (8.5, "#3a8ae8"), (6.5, "#6ac0ff"), (4, "#bfeaff")):
        c.px[flame & (d <= r)] = np.array([int(col[i:i + 2], 16) for i in (1, 3, 5)] + [255], np.uint8)
    eye(c, 13.3, 21, 1.6, .4)
    eye(c, 18.7, 21, 1.6, .4)
    c.fill(c.ellipse(16, 24.5, 1.6, 1.2), "#1a2a5a")                                        # a small "oh"
    c.outline("#101c48")
    c.fill(c.ellipse(9, 29, .8, .8) | c.ellipse(23, 28, .9, .9) | c.ellipse(16, 30.5, .6, .6), "#8fd8ff")  # sparks
    return c


def armored():
    c = Canvas(32)
    legs(c, 15, 21, 14, "#4a3248", 1.2)
    body = c.ellipse(12.5, 20, 9, 7.5)
    c.shade(body, ["#8a9ae8", "#6a7ad0", "#5060b0", "#3a4890"], 8, 14, 14)
    # knitted rows: a cream stripe, a pink stripe, and little V stitches all over
    c.fill(body & (abs(c.y - 18.5) < 1.1), "#f2e4c8")
    c.fill(body & (abs(c.y - 23) < 1.1), "#e889b0")
    c.fill(body & ((c.x.astype(int) + c.y.astype(int) * 2) % 4 == 0) & (c.y > 13), "#9aaaf2")
    c.shade(c.ellipse(22.5, 22.5, 5, 4.6), ["#7a6a9a", "#5a4a7a", "#40345e"], 21, 19, 7)
    hat = c.ellipse(22.5, 19.5, 5.4, 3.6) & (c.y < 20.5)
    c.fill(hat, "#e889b0")
    c.fill(hat & (c.y > 18.6), "#f2e4c8")
    c.fill(c.ellipse(22.5, 15.5, 1.8, 1.8), "#f2e4c8")                                      # pompom
    eye(c, 21, 22.3, 1.5, .4)
    eye(c, 24.6, 22.3, 1.5, .4)
    c.fill(c.line(21.6, 25.3, 24.4, 25.3, .9), "#3a1a10")
    c.outline("#1e1424")
    return c


ALL = {"mouse": mouse, "green_slime": slime, "small_bat": bat, "red_spider": spider, "green_mushroom": mushroom,
       "giant_rat": rat, "skeleton": skeleton, "skeleton_bones": bones, "mimic_book": book, "will_o_wisp": wisp,
       "armored_spider": armored}

def save_all():
    for name, draw in ALL.items():
        draw().save(name + ".png")
    return list(ALL)


if __name__ == "__main__":
    print("drawn:", ", ".join(save_all()))

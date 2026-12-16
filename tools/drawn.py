"""Sprites drawn in code, for characters the generated sheets do not have yet.

    python tools/drawn.py            # needs Pillow and numpy; then python tools/build.py --atlas

grimble.png (48 x 48, the final boss), grimble_small.png (32 x 32, for scenes)
patchwork.png (48 x 48, Professor Patchwork)
Shapes are filled, shaded from the top left and get a dark outline, like the other sprites.
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "sprites"
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)] + [255], np.uint8)


class Canvas:
    def __init__(self, n):
        self.n = n
        self.px = np.zeros((n, n, 4), np.uint8)
        self.y, self.x = np.mgrid[0:n, 0:n] + 0.5

    def ellipse(self, cx, cy, rx, ry):
        return ((self.x - cx) / rx) ** 2 + ((self.y - cy) / ry) ** 2 <= 1

    def poly(self, pts):
        """Inside a convex polygon, points in clockwise order."""
        m = np.ones((self.n, self.n), bool)
        for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]):
            m &= (x1 - x0) * (self.y - y0) - (y1 - y0) * (self.x - x0) >= 0
        return m

    def fill(self, mask, col):
        self.px[mask] = hexc(col)

    def shade(self, mask, cols, cx, cy, r):
        """Light from the top left: cols go from lit to dark."""
        d = np.hypot(self.x - cx, self.y - cy) / r
        band = np.clip((d * len(cols)).astype(int), 0, len(cols) - 1)
        for i, c in enumerate(cols):
            self.px[mask & (band == i)] = hexc(c)

    def outline(self, col):
        a = self.px[..., 3] > 0
        edge = np.zeros_like(a)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            edge |= np.roll(a, (dy, dx), (0, 1))
        self.px[edge & ~a] = hexc(col)

    def save(self, name):
        Image.fromarray(self.px, "RGBA").save(OUT / name)


def grimble(n):
    s = n / 48
    c = Canvas(n)
    body = c.ellipse(24 * s, 27 * s, 15 * s, 13.5 * s)
    tail = c.ellipse(9 * s, 38 * s, 4 * s, 3 * s) | c.ellipse(5 * s, 41.5 * s, 2.4 * s, 2 * s)
    horns = c.poly([(13 * s, 17 * s), (12 * s, 7 * s), (19 * s, 15 * s)]) | c.poly([(29 * s, 15 * s), (36 * s, 7 * s), (35 * s, 17 * s)])
    feet = c.ellipse(17 * s, 40 * s, 4 * s, 2.6 * s) | c.ellipse(31 * s, 40 * s, 4 * s, 2.6 * s)
    c.fill(horns, "#6b4aa8")
    c.fill(c.poly([(13 * s, 13 * s), (12.4 * s, 8.5 * s), (15 * s, 12 * s)]) | c.poly([(34 * s, 12 * s), (35.4 * s, 8.5 * s), (35 * s, 13 * s)]), "#a688e8")
    c.fill(feet, "#241a52")
    c.shade(body | tail, ["#8a8ee0", "#5a55b8", "#4a43a0", "#3d3488", "#2b2160"], 15 * s, 18 * s, 22 * s)
    # glowing eyes with dark pupils looking a little up and to the side
    for ex in (18, 30):
        c.fill(c.ellipse(ex * s, 25 * s, 4.6 * s, 5.4 * s), "#ffe36b")
        c.fill(c.ellipse((ex - 1) * s, 24 * s, 2.6 * s, 3 * s), "#fff7c2")
        c.fill(c.ellipse((ex + 1) * s, 26 * s, 1.8 * s, 2.6 * s), "#1a0f2a")
    c.fill(c.ellipse(12.5 * s, 31.5 * s, 2.4 * s, 1.4 * s) | c.ellipse(35.5 * s, 31.5 * s, 2.4 * s, 1.4 * s), "#c86bb8")
    # a wide, slightly lopsided grin with one fang
    mouth = c.ellipse(24.5 * s, 32.5 * s, 6 * s, 3 * s) & (c.y > 32 * s)
    c.fill(mouth, "#1a0f2a")
    c.fill(c.ellipse(25.5 * s, 35 * s, 2.6 * s, 1.2 * s) & mouth, "#e05a8a")
    c.fill(c.poly([(21 * s, 32 * s), (24 * s, 32 * s), (22.5 * s, 35 * s)]), "#ffffff")
    c.outline("#120a22")
    return c


def patchwork():
    c = Canvas(48)
    fur = ["#d49a64", "#b97b48", "#a0643c", "#8a5230", "#6e3f22"]
    head = c.ellipse(24, 17, 11, 9.5)
    ears = c.ellipse(14, 9, 4.2, 4.2) | c.ellipse(34, 9, 4.2, 4.2)
    body = c.ellipse(24, 33, 12, 10)
    arms = c.ellipse(10, 31, 4, 6.5) | c.ellipse(38, 29, 4, 6.5)
    legs = c.ellipse(17, 43, 5, 3.4) | c.ellipse(31, 43, 5, 3.4)
    c.shade(ears | legs | arms | body | head, fur, 16, 10, 34)
    c.fill(c.ellipse(14, 9, 2.2, 2.2), "#f0c89a")
    c.fill(c.ellipse(34, 9, 2.4, 2.4), "#6fae4a")  # a green patch on one ear
    # belly patch in blue, with stitches
    patch = c.poly([(17, 29), (31, 28), (31, 40), (17, 40)])
    c.fill(patch, "#5a7fd0")
    c.fill(patch & (c.y < 31), "#7d9fe6")
    for x in range(18, 31, 3):
        c.fill((abs(c.x - x - .5) < .6) & ((abs(c.y - 28.5) < .6) | (abs(c.y - 40.5) < .6)), "#f6e7c8")
    c.fill(c.ellipse(9, 36, 2.6, 2.2) | c.ellipse(39, 34, 2.6, 2.2), "#f0c89a")  # paws
    # muzzle, nose, a happy mouth
    c.fill(c.ellipse(24, 21, 5.5, 4), "#f0c89a")
    c.fill(c.ellipse(24, 19.5, 2.2, 1.5), "#2a140c")
    c.fill((c.ellipse(24, 22, 3, 2) & (c.y > 22.5)) & ~c.ellipse(24, 21.5, 2, 1.4), "#2a140c")
    # one button eye, one ordinary eye
    c.fill(c.ellipse(18, 15, 3.2, 3.2), "#2a2a3a")
    c.fill(c.ellipse(17.2, 14.2, .9, .9), "#9aa4c8")
    c.fill(c.ellipse(18, 15, .7, .7) | c.ellipse(19.4, 16.2, .6, .6), "#d6c38a")
    c.fill(c.ellipse(30, 15, 2, 2.4), "#1a0f0a")
    c.fill(c.ellipse(29.4, 14.2, .7, .8), "#ffffff")
    # stitches across the head and a little brass bolt with a spark: a failed experiment
    for x in range(26, 34, 2):
        c.fill((abs(c.x - x - .5) < .6) & (abs(c.y - 10.5 - (x % 4) / 4) < 1.1), "#f6e7c8")
    c.fill(c.poly([(22, 4), (26, 4), (26, 8), (22, 8)]), "#d9a640")
    c.fill(c.poly([(23, 1), (25, 1), (25, 4), (23, 4)]), "#f7d36b")
    c.outline("#2a140c")
    c.fill(c.poly([(27, 1), (30, 0), (28, 3)]), "#ffe36b")
    return c


if __name__ == "__main__":
    grimble(48).save("grimble.png")
    grimble(32).save("grimble_small.png")
    patchwork().save("patchwork.png")
    print("drawn: grimble, grimble_small, patchwork")

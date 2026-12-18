"""Sprites drawn in code, for characters the generated sheets do not have yet.

    python tools/drawn.py            # needs Pillow and numpy; then python tools/build.py --atlas

grimble.png (56 x 56, the final boss), grimble_small.png (32 x 32, for scenes)
patchwork.png (48 x 48, Professor Patchwork)
snapdragon.png, snapdragon_act.png (32 x 32, a biting flower in a pot; jaws open when you come close)
and, from drawn_classic.py, seven classic monsters and the bones (they replace the cut ones of the same name),
and, from drawn_rooms.py, the garden's hedgehog, Mrs. Hoot the owl and the playroom's toy block
and, from drawn_cast.py, the two books and the two wisps as families, the alarm clock, the sheep and three items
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

    def line(self, x0, y0, x1, y1, w=1.0):
        """A thick line from (x0, y0) to (x1, y1)."""
        dx, dy = x1 - x0, y1 - y0
        t = np.clip(((self.x - x0) * dx + (self.y - y0) * dy) / max(dx * dx + dy * dy, 1e-9), 0, 1)
        return np.hypot(self.x - x0 - t * dx, self.y - y0 - t * dy) <= w / 2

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


def taper(c, pts, r0, r1, steps=40):
    """A tapered stroke along a quadratic Bezier: thick at the start, thin at the end."""
    (x0, y0), (x1, y1), (x2, y2) = pts
    m = np.zeros((c.n, c.n), bool)
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2
        y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2
        r = r0 + (r1 - r0) * t
        m |= c.ellipse(x, y, r, r)
    return m


def flame(c, x, y, k, lean=0.0):
    """A small magic flame pointing up (leaning by `lean`): returns the outer and the core mask."""
    outer = c.ellipse(x, y, 2.6 * k, 2.6 * k) | c.poly([(x - 2.4 * k, y - .4 * k), (x + lean * k, y - 7 * k), (x + 2.4 * k, y - .4 * k)])
    core = c.ellipse(x, y + .4 * k, 1.3 * k, 1.4 * k) | c.poly([(x - 1.1 * k, y), (x + .6 * lean * k, y - 4 * k), (x + 1.1 * k, y)])
    return outer, core

def outline(c, col):
    """Like Canvas.outline, but nothing wraps round from the far edge."""
    a = np.pad(c.px[..., 3] > 0, 1)
    edge = a[:-2, 1:-1] | a[2:, 1:-1] | a[1:-1, :-2] | a[1:-1, 2:]
    c.px[edge & ~a[1:-1, 1:-1]] = hexc(col)


def grimble(n):
    """Grimble, the Lord of Mischief: big curled horns with fire on the points, angry glowing eyes,
    a grin full of fangs, both clawed hands up with purple fire in them, smoke instead of feet.
    Everything but the tail and the light is drawn for one side and mirrored, so both sides match. Drawn on a 56 grid."""
    s = n / 56
    c = Canvas(n)
    P = lambda *v: tuple(q * s for q in v)

    def M(d, *pts):
        """Points given for his left side (our left), mirrored to the right side when d is -1."""
        return [P(28 + d * (x - 28), y) for x, y in pts]

    # the tail hangs down behind the smoke and curls up at the end, away from the hands
    tail = taper(c, [P(33, 45), P(47, 57), P(51, 44.5)], 2.3 * s, 1.1 * s)
    tip = c.poly([P(51.2, 38.6), P(54.6, 45), P(47.8, 45)])
    c.fill(tail, "#2c2168")
    c.fill(tip, "#d0408f")

    # smoke under him instead of feet: he floats
    smoke = (c.ellipse(*P(20, 47), 5.5 * s, 4.2 * s) | c.ellipse(*P(28, 48.5), 6 * s, 4.8 * s) | c.ellipse(*P(36, 47), 5.5 * s, 4.2 * s)
             | c.ellipse(*P(21, 51), 2.2 * s, 3 * s) | c.ellipse(*P(28, 52.5), 2.4 * s, 3.2 * s) | c.ellipse(*P(35, 51), 2.2 * s, 3 * s))
    c.shade(smoke, ["#4a3896", "#36287a", "#271c5e", "#1b1346"], 22 * s, 44 * s, 12 * s)

    # big horns sweeping out and up, dark at the root and pale at the point, ridged
    horns = np.zeros((n, n), bool)
    for d in (1, -1):
        h = taper(c, M(d, (21, 20), (1, 21), (5, 5.5)), 4.4 * s, .9 * s)
        c.shade(h, ["#b8aaf0", "#8471c8", "#5a4898", "#3a2c74", "#261b56"], *P(28 + d * (4 - 28), 2), 24 * s)
        horns |= h
    for d in (1, -1):
        for hx, hy in ((6.5, 15), (4.5, 10)):
            c.fill(c.ellipse(*M(d, (hx, hy))[0], 2.6 * s, .55 * s) & horns, "#20174a")

    # the body: a big round shape, lit from the top left
    body = c.ellipse(*P(28, 31), 15.5 * s, 15 * s)
    c.shade(body, ["#8e86e6", "#6559c4", "#4d40a4", "#3b2f86", "#2a1f66"], 20 * s, 21 * s, 26 * s)

    # two arms, the same on both sides: out from the body, up, three curved claws
    for d in (1, -1):
        arm = taper(c, M(d, (16, 37.5), (7.5, 39), (7.5, 30.5)), 2.9 * s, 2.3 * s)
        palm = c.ellipse(*M(d, (7.5, 29.6))[0], 2.8 * s, 2.4 * s)
        c.shade(arm | palm, ["#7062cc", "#5244ac", "#3b2f8a", "#2c2170"], *M(d, (6, 26))[0], 13 * s)
        for a, b, e in (((5.4, 28.4), (3.6, 26), (3.8, 22.4)), ((7.5, 27.6), (7.2, 24.4), (7.8, 21.2)), ((9.6, 28.4), (11.4, 26), (11.2, 22.4))):
            c.fill(taper(c, M(d, a, b, e), 1.2 * s, .25 * s, 24), "#ece4ff")
            c.fill(taper(c, M(d, a, b, e), .45 * s, .2 * s, 24) & c.ellipse(*M(d, a)[0], 2.2 * s, 2.2 * s), "#b8acd8")

    # a dark shadow under the brow, and angry glowing eyes with slit pupils
    for d in (1, -1):
        ex = 28 + d * (21.5 - 28)
        x0, x1 = 28 + d * (16.1 - 28), 28 + d * (26.5 - 28)
        c.fill(c.ellipse(*P(ex, 27.6), 6 * s, 5 * s) & body, "#2e2370")
        eye = c.ellipse(*P(ex, 28.8), 4.8 * s, 3.9 * s)
        lid = c.poly([P(x0, 23.6), P(x1, 27.6), P(x1, 15), P(x0, 15)] if d > 0 else [P(x1, 27.6), P(x0, 23.6), P(x0, 15), P(x1, 15)])
        eye &= ~lid
        c.fill(eye, "#ffb53a")
        c.fill(eye & c.ellipse(*P(ex - .4 * d, 29.6), 3.4 * s, 2.6 * s), "#ffe45c")
        c.fill(c.ellipse(*P(ex + .6 * d, 29.4), .9 * s, 2.8 * s) & eye, "#160a24")
        c.fill(c.line(*P(x0, 22.8), *P(x1 + .6 * d, 27.2), 2 * s), "#160a24")

    # a wide grin full of sharp teeth, glowing inside, two long fangs
    mouth = c.ellipse(*P(28, 34), 11.5 * s, 7 * s) & ~c.ellipse(*P(28, 30.6), 12.5 * s, 5.4 * s)
    c.fill(mouth, "#1a0b26")
    c.fill(mouth & c.ellipse(*P(28, 39.8), 5 * s, 1.8 * s), "#d0408f")
    up = lambda x: 30.6 + 5.4 * np.sqrt(max(0, 1 - ((x - 28) / 12.5) ** 2))
    lo = lambda x: 34 + 7 * np.sqrt(max(0, 1 - ((x - 28) / 11.5) ** 2))
    for tx in (19.5, 22.5, 25.5, 30.5, 33.5, 36.5):
        c.fill(c.poly([P(tx - 1.4, up(tx) - .6), P(tx + 1.4, up(tx) - .6), P(tx, up(tx) + 2.2)]) & mouth, "#f4eefc")
    for tx in (24, 32):          # fangs
        c.fill(c.poly([P(tx - 1.7, up(tx) - .6), P(tx + 1.7, up(tx) - .6), P(tx + .3 * (28 - tx) / 4, up(tx) + 4.4)]) & mouth, "#ffffff")
    for tx in (21.5, 28, 34.5):
        c.fill(c.poly([P(tx - 1.3, lo(tx) + .6), P(tx, lo(tx) - 2), P(tx + 1.3, lo(tx) + .6)]) & mouth, "#e8def8")

    # fire on the horn points, leaning outwards, and a flame held over each hand
    spots = [(5.3, 7, .8, -.9), (50.7, 7, .8, .9), (7.6, 20.2, 1.0, -.4), (48.4, 20.2, 1.0, .4)]
    fires = [flame(c, fx * s, fy * s, k * s, lean) for fx, fy, k, lean in spots]
    for o, i in fires:
        c.fill(o, "#a63bd8")
    for o, i in fires:
        c.fill(i, "#ffb0f0")
    outline(c, "#0f0820")
    # sparks between the horns, not outlined, only where there is room
    if n >= 48:
        for sx_, sy_ in ((17.5, 8.5), (38.5, 8.5)):
            x, y = int(sx_ * s), int(sy_ * s)
            c.px[y, x] = hexc("#ffe6ff")
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if not c.px[y + dy, x + dx, 3]:
                    c.px[y + dy, x + dx] = hexc("#d070ff")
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


def snapdragon(open_):
    """Nana's snapdragon: a pink flower with a mouth, on a stem with two leaves, in a clay pot."""
    c = Canvas(32)
    # pot with a rim
    pot = c.poly([(10, 24), (22, 24), (20.5, 31), (11.5, 31)])
    rim = c.poly([(8.5, 22), (23.5, 22), (23.5, 25), (8.5, 25)])
    c.shade(pot | rim, ["#f0a06a", "#d27848", "#b45a34", "#8e4224"], 11, 22, 11)
    c.fill(rim & (c.y < 23), "#f7b98a")
    # stem and leaves
    stem = c.poly([(15, 13), (17, 13), (17, 22), (15, 22)])
    leaves = c.ellipse(11.5, 19, 4, 1.7) | c.ellipse(20.5, 17.5, 4, 1.7)
    c.shade(stem | leaves, ["#8fd65a", "#5fae3e", "#3f8a2e"], 11, 15, 10)
    c.fill(c.ellipse(11, 18.6, 2.4, .6) | c.ellipse(20, 17.1, 2.4, .6), "#b6ec84")
    # the flower: an upper and a lower lip around a dark mouth
    up, low = (7.5, 16.5) if open_ else (9, 15)
    upper = c.ellipse(16, up, 8.5, 5.5)
    lower = c.ellipse(16, low, 7, 3.2)
    mouth = c.ellipse(16, (up + low) / 2 + .8, 6.2 if open_ else 5.6, 3.6 if open_ else 1.7)
    petals = ["#ffb0da", "#f070b0", "#d24a92", "#a8346f"]
    c.shade(upper | lower, petals, 11, up - 4, 14)
    c.fill(mouth, "#3a0f24")
    c.fill(c.ellipse(16, low + .2, 2.6, 1.2) & lower, "#ffd75e")   # the yellow throat of a real snapdragon
    # teeth along the edge of the upper lip (and the lower one when it is open)
    top = (up + low) / 2 + .8 - (3.6 if open_ else 1.7)
    for x in (12, 14.5, 17.5, 20):
        c.fill(c.poly([(x - 1, top), (x + 1, top), (x, top + 2)]) & mouth, "#ffffff")
    if open_:
        bot = (up + low) / 2 + .8 + 3.6
        for x in (13.5, 18.5):
            c.fill(c.poly([(x, bot - 2), (x + 1, bot), (x - 1, bot)]) & mouth, "#ffffff")
    # two grumpy little eyes on the upper petal
    for ex in (12.5, 19.5):
        c.fill(c.ellipse(ex, up - 1.5, 1.8, 2), "#ffffff")
        c.fill(c.ellipse(ex + (.4 if ex < 16 else -.4), up - 1, .9, 1.2), "#1a0f1a")
    c.fill(c.poly([(10.5, up - 4.5), (14.5, up - 3), (14.5, up - 2.2), (10.5, up - 3.6)]), "#7a2450")
    c.fill(c.poly([(17.5, up - 3), (21.5, up - 4.5), (21.5, up - 3.6), (17.5, up - 2.2)]), "#7a2450")
    c.outline("#2a1420")
    return c


if __name__ == "__main__":
    grimble(56).save("grimble.png")
    grimble(32).save("grimble_small.png")
    patchwork().save("patchwork.png")
    snapdragon(False).save("snapdragon.png")
    snapdragon(True).save("snapdragon_act.png")
    from drawn_classic import save_all
    from drawn_rooms import save_all as save_rooms
    from drawn_cast import save_all as save_cast
    print("drawn: grimble, grimble_small, patchwork, snapdragon, snapdragon_act,", ", ".join(save_all() + save_rooms() + save_cast()))

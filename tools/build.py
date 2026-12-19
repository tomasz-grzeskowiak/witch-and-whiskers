"""Build dist/index.html: one self-contained file with the code and the sprites inside.

    python tools/build.py            # build the game
    python tools/build.py --atlas    # first rebuild the atlas from assets/sprites/*.png (needs Pillow)

New sprites from the generated sheets: python tools/sprites.py and python tools/drawn.py, then --atlas.
"""
import base64
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, ASSETS = ROOT / "src", ROOT / "assets"
WIDTH = 320
# The files of src/ui, joined in this order into one block. pl.js comes after every table of words it replaces.
UI = ["state", "sprites", "words", "story", "sound", "board", "panel", "kitchen", "screens", "pl", "input"]


def rebuild_atlas():
    """Pack every sprite in assets/sprites/ into one atlas, 320 pixels wide (the page relies on that width).
    Sprites can be any size; bigger ones go first, in rows."""
    from PIL import Image

    old = json.loads((ASSETS / "atlas.json").read_text(encoding="utf-8"))
    images = {p.stem: Image.open(p).convert("RGBA") for p in sorted((ASSETS / "sprites").glob("*.png"))}
    order = sorted(images, key=lambda n: (-images[n].height, -images[n].width, n))
    frames, x, y, row = {}, 0, 0, 0
    for name in order:
        w, h = images[name].size
        if w > WIDTH:
            sys.exit(f"{name}.png is wider than the atlas")
        if x + w > WIDTH:
            x, y, row = 0, y + row, 0
        frames[name] = {"x": x, "y": y, "w": w, "h": h}
        x, row = x + w, max(row, h)
    atlas = Image.new("RGBA", (WIDTH, y + row))
    for name, f in frames.items():
        image = images[name]
        atlas.paste(image, (f["x"], f["y"]))
        x0, y0, x1, y1 = image.getchannel("A").getbbox()
        f["b"] = [x0, y0, x1 - x0, y1 - y0]  # the drawn part, used to crop icons
    atlas.save(ASSETS / "atlas.png")
    lines = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in sorted(frames.items()))
    (ASSETS / "atlas.json").write_text("{\n" + lines + "\n}\n", encoding="utf-8", newline="\n")
    print(f"atlas: {len(frames)} sprites, {len(set(frames) - set(old))} new, {atlas.size[0]}x{atlas.size[1]}")


def build():
    def read(path):
        return path.read_text(encoding="utf-8")

    png = base64.b64encode((ASSETS / "atlas.png").read_bytes()).decode()
    frames = json.dumps(json.loads(read(ASSETS / "atlas.json")), separators=(",", ":"))
    kitchen = base64.b64encode((ASSETS / "kitchen.webp").read_bytes()).decode()
    ui = "{\n" + "\n".join(read(SRC / "ui" / f"{name}.js") for name in UI) + "}\n"
    for mark, value in {
        "/*ATLAS*/": "data:image/png;base64," + png,
        "/*FRAMES*/ null": frames,
        "/*KITCHEN*/": "data:image/webp;base64," + kitchen,
    }.items():
        if ui.count(mark) != 1:
            sys.exit(f"{mark} should be in src/ui exactly once")
        ui = ui.replace(mark, value)
    page = read(SRC / "index.html").replace("/*ENGINE*/", read(SRC / "engine.js")).replace("/*UI*/", ui)
    out = ROOT / "dist" / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(page, encoding="utf-8", newline="\n")
    print(f"built {out.relative_to(ROOT)} ({len(page) // 1024} KB)")


if __name__ == "__main__":
    if "--atlas" in sys.argv:
        rebuild_atlas()
    build()

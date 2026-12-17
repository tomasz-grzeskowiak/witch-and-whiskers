"""Take the README screenshots with headless Chrome.

    python tools/screenshots.py

Writes docs/screenshots/*.png from dist/index.html (build it first). Each shot is a
copy of the game with a fake save and a few DEV calls; the copies live in a temporary
folder that is removed afterwards. Needs Google Chrome and Pillow.
"""
import subprocess, pathlib, shutil, tempfile, os
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'docs' / 'screenshots'
CHROME = [r'C:\Program Files\Google\Chrome\Application\chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome']
html = (root / 'dist/index.html').read_text(encoding='utf-8')
chrome = next((c for c in CHROME if os.path.exists(c) or shutil.which(c)), 'chrome')
seed = """<script>localStorage.setItem('ww-lang','en');localStorage.setItem('nine-lives',JSON.stringify({meta:{coins:64,perks:{hat:2,broom:1,flask:1},deaths:3,lives:6,nights:1,best:9,wins:1,bond:40,cat:'hunter',pages:6,seen:{mouse:1,green_slime:1,small_bat:1,grumpy_jam:1,sock_goblin:1,dust_bunny:1,towel_ghost:1,pot_crab:1,angry_teapot:1,slime_king:1,spider_queen:1,patchwork:1,grimble:1},trophies:{slime_king:1,spider_queen:1,patchwork:1,grimble:1},rooms:{pantry:1,bath:1},ends:{wise:1},tips:{a:1}},sound:0,calm:0}))</script>"""
# a finished Daily Cellar for today, whatever day the screenshots are taken
dailyseed = """<script>{const s=JSON.parse(localStorage.getItem('nine-lives'));const d=new Date(),t=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');s.meta.daily={day:t,floor:7,won:false,end:'',turns:214,route:['pantry','socks','sticky','mushrooms','silken','bakery','badideas','moon','heart']};s.meta.streak=4;s.meta.lastDaily=t;localStorage.setItem('nine-lives',JSON.stringify(s))}</script>"""
shots = {
 'title': ('', "", (1280, 860)),
 'kitchen': (seed, "DEV.A.hub()", (1280, 860)),
 'board': (seed, "DEV.A.run();const G=DEV.G;G.rooms[2]='pantry';G.floor=1;descend(G);DEV.A.back&&0;document.querySelector('#ov').classList.remove('on');for(const k of ['ArrowUp','ArrowUp'])dispatchEvent(new KeyboardEvent('keydown',{key:k}))", (1280, 860)),
 'boss': (seed, "DEV.A.run();const G=DEV.G;G.rooms[3]='badideas';G.floor=2;DEV.A.leave()", (1280, 860)),
 'grimble': (seed, "DEV.A.run();const G=DEV.G;G.rooms[9]='heart';G.floor=8;DEV.A.leave();DEV.A.fight();for(const k of ['ArrowUp',' '])dispatchEvent(new KeyboardEvent('keydown',{key:k}))", (1280, 860)),
 'stranger': (seed, "DEV.A.run();const G=DEV.G;G.met=['wizard','merchant','ghost','raven','bard','smith','tortoise','knight'];meet(G);DEV.show(DEV.event)", (1280, 860)),
 'phone': (seed, "DEV.A.hub()", (390, 844)),
 'daily': (seed + dailyseed, "DEV.A.hub();DEV.A.daily()", (1280, 860)),
}
tmp = pathlib.Path(tempfile.mkdtemp())
for name, (pre, js, (w, h)) in shots.items():
    page = html.replace('<head>', '<head>' + pre, 1)
    if js: page = page.replace('</body>', f"<script>setTimeout(()=>{{try{{{js}}}catch(e){{document.title='ERR '+e.message}}}},800)</script></body>")
    f = tmp / f'{name}.html'; f.write_text(page, encoding='utf-8')
    url = f.as_uri() + '#dev'
    if w < 500:
        # Chrome will not make a window narrower than about 500 px, so a phone is an iframe of the right size
        frame = tmp / f'{name}-frame.html'
        frame.write_text(f'<body style="margin:0;background:#000"><iframe src="{f.name}#dev" style="width:{w}px;height:{h}px;border:0;display:block"></iframe>', encoding='utf-8')
        url = frame.as_uri()
    prof = tmp / f'prof-{name}'; shutil.rmtree(prof, ignore_errors=True)
    subprocess.run([chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', f'--user-data-dir={prof}', f'--window-size={max(w, 600)},{h}', '--virtual-time-budget=6000', f'--screenshot={out / (name + ".png")}', url], capture_output=True, timeout=90)
    png = out / (name + '.png')
    # pixel art survives 256 colours well, and the files get three times smaller; octree keeps small bright
    # colours (a purple bat on a brown floor) that median cut merges into grey
    Image.open(png).convert('RGB').crop((0, 0, w, h)).quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(png, optimize=True)
    print('wrote', png.relative_to(root))
shutil.rmtree(tmp, ignore_errors=True)

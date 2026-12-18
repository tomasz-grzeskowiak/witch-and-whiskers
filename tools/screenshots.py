"""Take the README screenshots with headless Chrome.

    python tools/screenshots.py

Writes docs/screenshots/*.png from dist/index.html (build it first). Each shot is a
copy of the game with a fake save and a few DEV calls; the copies live in a temporary
folder that is removed afterwards. Needs Google Chrome and Pillow.
"""
import subprocess, pathlib, shutil, tempfile, os, re
from PIL import Image, ImageChops
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'docs' / 'screenshots'
CHROME = [r'C:\Program Files\Google\Chrome\Application\chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome']
html = (root / 'dist/index.html').read_text(encoding='utf-8')
BOARD = (56, 56, 746, 746)   # the board with its wall, in a 1280 x 860 window
chrome = next((c for c in CHROME if os.path.exists(c) or shutil.which(c)), 'chrome')
seed = """<script>localStorage.setItem('ww-lang','en');localStorage.setItem('nine-lives',JSON.stringify({meta:{coins:64,perks:{hat:2,broom:1,flask:1},deaths:3,lives:6,nights:1,best:9,wins:1,dog:1,bond:40,cat:'hunter',pages:6,seen:{mouse:1,green_slime:1,small_bat:1,grumpy_jam:1,sock_goblin:1,dust_bunny:1,towel_ghost:1,pot_crab:1,angry_teapot:1,slime_king:1,spider_queen:1,patchwork:1,grimble:1},trophies:{slime_king:1,spider_queen:1,patchwork:1,grimble:1},rooms:{pantry:1,bath:1},ends:{wise:1},tips:{a:1}},sound:0,calm:0}))</script>"""
# a finished Daily Cellar for today, whatever day the screenshots are taken
dailyseed = """<script>{const s=JSON.parse(localStorage.getItem('nine-lives'));const d=new Date(),t=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');s.meta.daily={day:t,floor:7,won:false,end:'',turns:214,route:['pantry','playroom','sticky','mushrooms','silken','bakery','badideas','moon','heart']};s.meta.streak=4;s.meta.lastDaily=t;localStorage.setItem('nine-lives',JSON.stringify(s))}</script>"""
# README sheets drawn inside the game page, so they use the game's own sprites, words and fonts
sheetjs = """<script>
function sheet(title,html,w){document.head.insertAdjacentHTML('beforeend',`<style>
body{background:var(--deep)!important;overflow:hidden}#sheet{padding:26px 34px 30px;width:${w}px;box-sizing:border-box}
#sheet h1{font:600 34px/1.1 'Pixelify Sans';margin:0;color:var(--ink)}#sheet h2{font:600 21px 'Pixelify Sans';color:var(--hot);margin:20px 0 10px}
#sheet .row{display:flex;flex-wrap:wrap;gap:10px}#sheet figure{margin:0;width:136px;background:var(--box);border:2px solid var(--line);border-radius:10px;padding:10px 6px 8px;text-align:center}
#sheet figure>div{height:84px;display:flex;align-items:flex-end;justify-content:center}#sheet figcaption{font-size:14px;line-height:1.25;margin-top:6px;color:var(--ink)}
#sheet .items{display:grid;grid-template-columns:1fr 1fr;gap:10px}#sheet .item{display:flex;gap:14px;align-items:center;background:var(--box);border:2px solid var(--line);border-radius:10px;padding:10px 14px}
#sheet .item b{display:block;font:600 18px 'Pixelify Sans';color:var(--ink)}#sheet .item span{display:block;font-size:14px;line-height:1.35;color:var(--ink)}#sheet .item em{display:block;font-size:13px;color:var(--soft);margin-top:2px}
#sheet h1,#sheet h2,#sheet .item b{font-variant-ligatures:none}
</style>`);document.body.innerHTML=`<div id="sheet"><h1>${title}</h1>${html}</div>`}
const fig=(n,t,s=72)=>`<figure><div>${DEV.ic(n,s)}</div><figcaption>${t}</figcaption></figure>`;
const row=(h,a)=>`<h2>${h}</h2><div class="row">${a.map(x=>fig(...x)).join('')}</div>`;
function enemiesSheet(){const N=k=>DEV.NAMES[k][0];sheet('Enemies',
 row('The thief and the bosses',['grimble','slime_king','spider_queen','skeleton_king','patchwork','mother_fluff','lady_grey','baron'].map(k=>[k,N(k),80]))+
 row("A miniboss and the bosses' helpers",[['looking_glass',N('looking_glass'),80],...['sir_kettle','teacup','fluffball','fluffling','heal_wisp'].map(k=>[k,N(k)])])+
 row('Household monsters',['grumpy_jam','sock_goblin','sock_serpent','dust_bunny','towel_ghost','angry_teapot','pot_crab','flying_book','storm_cloud'].map(k=>[k,N(k)]))+
 row('Classic monsters',['mouse','green_slime','small_bat','red_spider','green_mushroom','snapdragon','hedgehog','giant_rat','skeleton','mimic_book','will_o_wisp','armored_spider'].map(k=>[k,N(k)])),1280)}
function friendsSheet(){sheet('Friends',
 row('The family',[['elis','The Little Witch',80],['mama','Mama Witch',80],['nana','Nana Witch',80],['cat_sitting','Whiskers']])+
 row('Friends in the cellar and strangers on the stairs',[['owl','Mrs. Hoot'],['ancestor','Great-Grandma Agatha'],['dog_wag','Daffy the dog'],['wizard','Bartholomew the wizard'],['merchant','Pim the merchant'],['friendly_ghost','Gerald the ghost'],['raven','Ms. Quill'],['knight','A lost knight'],['bard','Rosie the Bard'],['fortune','Madame Opaline'],['smith','Bjorn the Blacksmith'],['tortoise','Professor Shellby']]),1280)}
function daffySheet(){sheet('Daffy, a little lost mutt',`<p style="margin:8px 0 0;max-width:1000px;color:var(--soft)">Somewhere in the cellar a little dog has lost his bone. Bring it back and he moves into the kitchen, and now and then he runs down to help for a moment. He never fights and never takes Whiskers' place.</p>`+
 row('What he does',[['dog_shy','Lost on a floor, waiting for his bone'],['dog_bone','Bring it back and he runs home'],['dog_sleep','Sleeps in the kitchen next to Whiskers'],['dog_dig','Digs up a chest'],['dog_potion','Brings a potion'],['dog_shield','Stops one hit like a little shield'],['dog_bark','Barks a monster still for 3 turns'],['dog_cat','Cuddles Whiskers, who pretends not to mind']]),1280)}
function itemsSheet(){const it=k=>`<div class="item">${DEV.ic(DEV.T[k][0],64)}<div><b>${DEV.T[k][1]}</b><span>${DEV.T[k][2]}.</span><em>${DEV.T[k][3]}</em></div></div>`;
 sheet('Things to find in the cellar',`<h2>To wear (always on)</h2><div class="items">${['socks','boots','slippers','bell','cosy','cheese','glasses'].map(it).join('')}</div><h2>To use (key 5)</h2><div class="items">${['letter','watch','globe','cocoa','turnip'].map(it).join('')}</div>`,1280)}
</script>"""
# eight explore rooms for the rooms picture: the room, and the trick it is known for
ROOMSHOT = [('playroom', 'Toy blocks to push into lava and monsters'), ('mirrors', 'Lady Looking Glass locks the stairs'),
            ('bath', 'Slippery soap slides you across'), ('bakery', 'Conveyor belts and hot trays'),
            ('library', 'Mrs. Hoot wants her overdue book'), ('candles', 'Dark: light the candles to see'),
            ('garden', 'Hedgehogs curl up against everything'), ('weather', 'Lightning every fourth turn')]
shots = {
 'title': ('', "", (1280, 860)),
 'kitchen': (seed, "DEV.A.hub()", (1280, 860)),
 'board': (seed, "DEV.A.run();const G=DEV.G;G.rooms[2]='pantry';G.floor=1;descend(G);DEV.A.back&&0;document.querySelector('#ov').classList.remove('on');for(const k of ['ArrowUp','ArrowUp'])dispatchEvent(new KeyboardEvent('keydown',{key:k}))", (1280, 860)),
 'boss': (seed, "DEV.A.run();const G=DEV.G;G.rooms[3]='badideas';G.floor=2;DEV.A.leave()", (1280, 860)),
 'grimble': (seed, "DEV.A.run();const G=DEV.G;G.rooms[9]='heart';G.floor=8;DEV.A.leave();DEV.A.fight();for(const k of ['ArrowUp',' '])dispatchEvent(new KeyboardEvent('keydown',{key:k}))", (1280, 860)),
 'stranger': (seed, "DEV.A.run();const G=DEV.G;G.met=['wizard','merchant','ghost','raven','bard','smith','tortoise','knight'];meet(G);DEV.show(DEV.event)", (1280, 860)),
 'phone': (seed, "DEV.A.hub()", (390, 844)),
 'daily': (seed + dailyseed, "DEV.A.hub();DEV.A.daily()", (1280, 860)),
 'skills': (seed, "DEV.A.run();const G=DEV.G;G.rooms[2]='pantry';G.floor=1;descend(G);G.state='boon';DEV.R=offer(G);DEV.show(DEV.boon)", (1280, 860)),
 'polish': (seed.replace("'ww-lang','en'", "'ww-lang','pl'"), "DEV.A.run();const G=DEV.G;G.rooms[3]='badideas';G.floor=2;DEV.A.leave()", (1280, 860)),
 # sheets are drawn in a tall window and cut to their content further down
 'enemies': (seed + sheetjs, "enemiesSheet()", (1280, 2000)),
 'friends': (seed + sheetjs, "friendsSheet()", (1280, 2000)),
 'items': (seed + sheetjs, "itemsSheet()", (1280, 2000)),
 'daffy': (seed + sheetjs, "daffySheet()", (1280, 2000)),
}
for k, _ in ROOMSHOT:
    shots['room-' + k] = (seed, f"DEV.A.run();const G=DEV.G;G.rooms[2]='{k}';G.floor=1;descend(G);document.querySelector('#ov').classList.remove('on')", (1280, 860))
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
    if name.startswith('room-'):
        # only the board, kept in the temp folder for the rooms picture below
        Image.open(png).convert('RGB').crop(BOARD).save(tmp / (name + '.png')); png.unlink(); continue
    # pixel art survives 256 colours well, and the files get three times smaller; octree keeps small bright
    # colours (a purple bat on a brown floor) that median cut merges into grey
    im = Image.open(png).convert('RGB').crop((0, 0, w, h))
    if js.endswith('Sheet()'):
        # keep the content and a margin as deep as the one on top, so a longer sheet is never cut off
        box = ImageChops.difference(im, Image.new('RGB', im.size, im.getpixel((1, 1)))).getbbox()
        im = im.crop((0, 0, w, min(h, box[3] + 33)))
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(png, optimize=True)
    print('wrote', png.relative_to(root))

# the rooms picture: eight boards with their names, laid out in a page with the game's fonts
names = {k: v.replace("\\'", "'") for k, v in re.findall(r"^([a-z]+):\{n:'((?:[^'\\]|\\.)*)'", (root / 'src/ui.js').read_text(encoding='utf-8'), re.M)}
cards = ''.join(f'<figure><img src="{(tmp / ("room-" + k + ".png")).as_uri()}"><figcaption><b>{names.get(k, k)}</b>{t}</figcaption></figure>' for k, t in ROOMSHOT)
page = tmp / 'rooms.html'
page.write_text(f'''<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@600&family=Atkinson+Hyperlegible&display=swap">
<body style="margin:0;background:#23141d;color:#fdf0da;font:15px/1.35 'Atkinson Hyperlegible',sans-serif"><div style="padding:26px 34px">
<h1 style="font:600 34px/1.1 'Pixelify Sans';margin:0 0 18px">Fourteen rooms to explore, each with its own trick</h1>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">{cards}</div></div>
<style>figure{{margin:0;background:#4c3040;border:2px solid #7a5060;border-radius:10px;overflow:hidden}}img{{display:block;width:100%}}
figcaption{{padding:8px 12px 10px}}b{{display:block;font:600 18px 'Pixelify Sans';color:#f7a12b}}b,h1{{font-variant-ligatures:none}}</style>''', encoding='utf-8')
png = out / 'rooms.png'; prof = tmp / 'prof-rooms'
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', f'--user-data-dir={prof}', '--window-size=1280,900', '--virtual-time-budget=4000', f'--screenshot={png}', page.as_uri()], capture_output=True, timeout=90)
Image.open(png).convert('RGB').crop((0, 0, 1280, 900)).quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(png, optimize=True)
print('wrote', png.relative_to(root))
shutil.rmtree(tmp, ignore_errors=True)

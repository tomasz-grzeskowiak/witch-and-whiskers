"""Every charm and hex, the three endings, saves from older versions.

Prints what happened; the last line must end with [] (no page errors).
    pip install playwright   # uses your installed Chrome
    python tests/test_charms_hexes_endings.py       # run from the project folder, after tools/build.py
"""
from pathlib import Path

Path("tests/screenshots").mkdir(parents=True, exist_ok=True)
URL = Path("dist/index.html").resolve().as_uri() + "#dev"

from playwright.sync_api import sync_playwright
import json
SET="""(bo)=>{const G=DEV.G;G.floor=4;G.foes=[];G.marks=[];G.bombs=[];G.items=[];for(let y=1;y<10;y++)for(let x=1;x<10;x++){G.block[y][x]=0;G.haz[y][x]=0}
 G.boons=bo;G.cd={fire:0,swap:0,nip:0};G.hp=6;G.max=12;G.shield=0;G.rage=0;G.p.x=3;G.p.y=6;Object.assign(G.cat,{x:3,y:7,away:0,nap:0,plan:'follow',fed:0});
 G.foes=[{id:901,k:'giant_rat',x:5,y:6,hp:20,max:20,tm:0},{id:902,k:'skeleton',x:5,y:5,hp:9,max:9,tm:0,lives:1}];G.state='play';DEV.go('wait');G.hp=6;G.foes[0].x=5;G.foes[0].y=6}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); er=[]
    g=b.new_context(viewport={'width':1200,'height':900}).new_page(); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(URL); g.wait_for_timeout(500); g.evaluate("DEV.A.run()")
    log=lambda:g.evaluate("[...document.querySelectorAll('#log p:not(.old)')].map(e=>e.textContent)")
    for name,bo in {'charm':{'hearth':2,'safe':1,'loyal':1,'clean':2},'hex':{'hell':2,'trade':1,'feral':1,'blood':1},'both':{'hearth':1,'trade':2,'feral':2,'clean':1}}.items():
        for k in ('1','2','3'):
            g.evaluate(SET,bo); g.keyboard.press(k); g.wait_for_timeout(130)
            if k=='1': g.screenshot(path=f'tests/screenshots/c_{name}.png')
            print(name,k,log(),g.evaluate("[DEV.G.hp,DEV.G.shield,DEV.G.cat.away,DEV.G.cat.fed]"))
    g.evaluate("()=>{const G=DEV.G;G.boons={hearth:1};G.state='boon';G.floor=3;DEV.A.boon('heart')}"); g.wait_for_timeout(100)
    g.evaluate(SET,{'hearth':1,'blood':1}); g.evaluate("()=>{const G=DEV.G;G.foes=[];G.p.x=G.stairs.x;G.p.y=2;G.floor=2}"); g.keyboard.press('ArrowUp'); g.wait_for_timeout(400); g.screenshot(path='tests/screenshots/c_pick.png')
    ends=[]
    for bo in ({'hearth':2,'feral':2},{'hearth':2,'safe':1},{'hell':2,'blood':1}):
        g.evaluate("DEV.A.run()"); g.evaluate(SET,bo); g.evaluate("()=>{const G=DEV.G;G.floor=9;G.boss=true;G.foes=[{id:77,k:'shadow_witch',x:3,y:5,hp:1,max:9,tm:0}]}"); g.keyboard.press('ArrowUp'); g.wait_for_timeout(1000); print(g.inner_text('#ov h2'),'|',g.inner_text('#ov .soft')); g.screenshot(path=f'tests/screenshots/c_e{len(ends)}.png'); ends.append(1); g.click('[data-a=hub]')
    # an old save with the previous skills
    g.evaluate("()=>{DEV.A.run();const r=pack(DEV.G);delete r.v;r.boons={flame:2,nova:1,broom:2,heart:1,feast:1,sweep:1,chain:1};r.state='play';localStorage.setItem('nine-lives',JSON.stringify({meta:{...newMeta(),wins:1,deaths:3,tips:{}},run:r}))}")
    old=g.evaluate("localStorage.getItem('nine-lives')"); g.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('nine-lives',%s)}"%json.dumps(old)); g.reload(); g.wait_for_timeout(500); g.click('[data-a=resume]'); print('old save ->',g.evaluate("JSON.stringify([DEV.G.boons,DEV.G.dmg,DEV.G.meta.ends])"))
    q=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.goto(URL); q.wait_for_timeout(400); q.evaluate("DEV.A.run()"); q.evaluate(SET,{'hell':1,'loyal':1}); q.wait_for_timeout(200); q.screenshot(path='tests/screenshots/c_m.png'); print(q.evaluate("document.documentElement.scrollWidth"),er)

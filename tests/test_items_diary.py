"""Things to wear and use, pickups, diary, boss talk, phone layout.

Prints what happened; the last line must end with [] (no page errors).
    pip install playwright   # uses your installed Chrome
    python tests/test_items_diary.py       # run from the project folder, after tools/build.py
"""
from pathlib import Path

Path("tests/screenshots").mkdir(parents=True, exist_ok=True)
URL = Path("dist/index.html").resolve().as_uri() + "#dev"

from playwright.sync_api import sync_playwright
BASE="""(o)=>{const G=DEV.G;G.floor=4;G.foes=[];G.marks=[];G.bombs=[];G.items=[];for(let y=1;y<10;y++)for(let x=1;x<10;x++){G.block[y][x]=0;G.haz[y][x]=0}
 G.boons={};G.cd={fire:0,swap:0,nip:0,item:0};G.hp=6;G.max=12;G.passive='';G.active='';G.past=[];G.immune=0;G.shield=0;G.p.x=3;G.p.y=6;Object.assign(G.cat,{x:3,y:8,away:0,nap:0,plan:'follow',fed:9});
 G.foes=[{id:901,k:'giant_rat',x:5,y:6,hp:20,max:20,tm:0},{id:902,k:'red_spider',x:6,y:5,hp:9,max:9,tm:0}];G.state='play';Object.assign(G,o)}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); er=[]
    g=b.new_context(viewport={'width':1200,'height':900}).new_page(); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(URL); g.wait_for_timeout(600); g.screenshot(path='tests/screenshots/k1.png')
    g.evaluate("DEV.A.run()"); log=lambda:g.evaluate("[...document.querySelectorAll('#log p:not(.old)')].map(e=>e.textContent)")
    for k in ['letter','watch','globe','cocoa','turnip']:
        g.evaluate(BASE,{'active':k})
        if k=='watch': [g.keyboard.press('ArrowUp') for _ in range(3)]; print('  moved',g.evaluate("[DEV.G.p.y,DEV.G.hp]"))
        g.keyboard.press('5'); g.wait_for_timeout(60); print(k,log(),g.evaluate("[DEV.G.hp,DEV.G.p.y,DEV.G.cd.item,DEV.G.foes.map(f=>[f.k,f.ally||0,f.stun||0,f.hp]),DEV.G.items]"))
        if k=='letter': g.wait_for_timeout(200); g.screenshot(path='tests/screenshots/k2.png'); g.keyboard.press(' '); g.keyboard.press(' '); print('  ',log())
    g.evaluate(BASE,{'passive':'boots'}); g.evaluate("DEV.G.haz[5][3]='water';DEV.G.foes=[]"); g.keyboard.press('ArrowUp'); print('boots y',g.evaluate("DEV.G.p.y"))
    g.evaluate(BASE,{}); g.evaluate("DEV.G.haz[5][3]='water';DEV.G.foes=[]"); g.keyboard.press('ArrowUp'); print('no boots y',g.evaluate("DEV.G.p.y"))
    g.evaluate(BASE,{'passive':'slippers'}); g.evaluate("DEV.G.haz[5][3]='lava';DEV.G.foes=[]"); g.keyboard.press('ArrowUp'); print('slippers y',g.evaluate("DEV.G.p.y"))
    for pas in ('socks',''):
        g.evaluate(BASE,{'passive':pas}); g.evaluate("()=>{DEV.G.foes=[{id:5,k:'red_spider',x:3,y:5,hp:30,max:30,tm:0}];DEV.G.cat.away=9}"); g.keyboard.press(' '); print('web',pas,log())
    g.evaluate(BASE,{'passive':'cheese'}); g.evaluate("()=>{DEV.G.foes=[{id:5,k:'giant_rat',x:3,y:5,hp:30,max:30,tm:0}];DEV.G.cat.away=9}"); g.keyboard.press(' '); print('cheese hp',g.evaluate("DEV.G.hp")); g.keyboard.press('ArrowUp'); g.keyboard.press(' '); print('cheese angry hp',g.evaluate("DEV.G.hp"))
    # picking things up
    g.evaluate(BASE,{'passive':'bell'}); g.evaluate("()=>{const G=DEV.G;G.foes=[];G.items=[{k:'trinket',t:'cosy',x:3,y:5},{k:'trinket',t:'globe',x:2,y:5},{k:'charm_page',x:2,y:4},{k:'hex_page',x:2,y:3},{k:'diary',x:2,y:2},{k:'turnip',x:5,y:5},{k:'trinket',t:'glasses',x:6,y:6}]}"); g.wait_for_timeout(200); g.screenshot(path='tests/screenshots/k3.png')
    g.keyboard.press('ArrowUp'); g.wait_for_timeout(200); g.screenshot(path='tests/screenshots/k4.png'); 
    r0=g.evaluate("JSON.parse(localStorage.getItem('nine-lives')).run.state"); g.click('[data-a=took]'); print('saved state',r0,g.evaluate("[DEV.G.passive,DEV.G.state,JSON.stringify(DEV.G.items[DEV.G.items.length-1])]"),log())
    g.keyboard.press('ArrowLeft'); print(g.evaluate("DEV.G.active"),log()); g.keyboard.press('ArrowUp'); print(log()); g.keyboard.press('ArrowUp'); print(log()); g.keyboard.press('ArrowUp'); g.wait_for_timeout(150); g.screenshot(path='tests/screenshots/k5.png'); g.click('[data-a=left]'); print('pages',g.evaluate("DEV.G.meta.pages"))
    g.evaluate("()=>{const G=DEV.G;G.met=[];G.floor=2;G.state='boon';DEV.A.boon('heart')}"); g.wait_for_timeout(100); g.screenshot(path='tests/screenshots/k6.png'); g.click('[data-a=event]'); g.wait_for_timeout(400); print('boss talk:',g.inner_text('#ov h2')); g.screenshot(path='tests/screenshots/k7.png'); g.click('[data-a=fight]'); print(g.evaluate("[DEV.G.floor,DEV.G.state,DEV.G.passive]"))
    g.evaluate("DEV.G.meta.pages=9;DEV.G.meta.coins=50;DEV.G.meta.bond=20;DEV.G.state='x';DEV.A.hub()"); g.wait_for_timeout(100); g.screenshot(path='tests/screenshots/k8.png'); g.click('[data-a=diary]'); g.screenshot(path='tests/screenshots/k9.png')
    q=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.goto(URL); q.wait_for_timeout(500); q.screenshot(path='tests/screenshots/m1.png'); q.evaluate("DEV.A.run()"); q.evaluate(BASE,{'active':'globe','passive':'socks'}); q.evaluate("DEV.go('wait')"); q.wait_for_timeout(200); q.screenshot(path='tests/screenshots/m2.png'); print(q.evaluate("document.documentElement.scrollWidth"),er)

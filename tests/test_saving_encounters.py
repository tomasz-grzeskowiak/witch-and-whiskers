"""Lava, bombs, saving and resuming, the four strangers, the kitchen.

Prints what happened; the last line must end with [] (no page errors).
    pip install playwright   # uses your installed Chrome
    python tests/test_saving_encounters.py       # run from the project folder, after tools/build.py
"""
from pathlib import Path

Path("tests/screenshots").mkdir(parents=True, exist_ok=True)
URL = Path("dist/index.html").resolve().as_uri() + "#dev"

from playwright.sync_api import sync_playwright
import re
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); er=[]
    g=b.new_context(viewport={'width':1200,'height':900}).new_page(); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(URL); g.wait_for_timeout(500)
    g.evaluate("DEV.A.run();takeBoon(DEV.G,'hell');takeBoon(DEV.G,'heart')")
    # a set piece: catnip knocks a rat into lava
    g.evaluate("""()=>{const G=DEV.G;G.floor=4;G.foes=[];G.marks=[];G.bombs=[];G.items=[];for(let y=1;y<10;y++)for(let x=1;x<10;x++){G.block[y][x]=0;G.haz[y][x]=0}
      G.p.x=3;G.p.y=6;G.cat.x=3;G.cat.y=7;G.cat.plan='follow';G.haz[6][7]='lava';G.haz[5][7]='lava';G.haz[7][7]='lava';G.haz[2][2]='water';G.haz[2][3]='water';G.bombs=[{id:900,x:5,y:3,lit:0}];
      G.foes=[{id:901,k:'giant_rat',x:5,y:6,hp:8,max:8,tm:0},{id:902,k:'skeleton',x:6,y:2,hp:4,max:4,tm:0,lives:1}]}""")
    g.hover('#s-nip'); g.wait_for_timeout(250); g.screenshot(path='tests/screenshots/a1.png'); g.keyboard.press('3'); g.wait_for_timeout(100)
    print('after catnip', g.evaluate("[DEV.G.foes.map(f=>f.k),[...document.querySelectorAll('#log p:not(.old)')].map(e=>e.textContent)]"))
    g.evaluate("DEV.G.p.x=5;DEV.G.p.y=4;DEV.G.hp=DEV.G.max"); g.keyboard.press('ArrowUp'); g.wait_for_timeout(300); g.mouse.move(5,5); g.screenshot(path='tests/screenshots/a2.png')
    print('bomb', g.evaluate("[DEV.G.bombs,DEV.G.marks.length]")); g.keyboard.press('ArrowDown'); g.wait_for_timeout(100); print(g.evaluate("[DEV.G.bombs.length,[...document.querySelectorAll('#log p:not(.old)')].map(e=>e.textContent)]"))
    # save and reload mid run
    before=g.evaluate("JSON.stringify([DEV.G.floor,DEV.G.hp,DEV.G.p,DEV.G.foes])"); g.reload(); g.wait_for_timeout(500); print(g.inner_text('#ov .row')); g.click('#snd'); g.click('[data-a=resume]'); after=g.evaluate("JSON.stringify([DEV.G.floor,DEV.G.hp,DEV.G.p,DEV.G.foes])"); print('resume same:',before==after); print(before); print(after)
    # every encounter
    for i,k in enumerate(['merchant','wizard','ghost','raven']):
        g.evaluate("k=>{const G=DEV.G;G.meta.coins=30;G.floor=4;G.state='boon';G.met=['merchant','wizard','ghost','raven'].filter(q=>q!==k);DEV.A.boon('claws')}",k); g.wait_for_timeout(100)
        if k in('merchant','wizard'): g.screenshot(path=f'tests/screenshots/a{3+i}.png')
        print(k,g.inner_text('#ov .cards').replace('\n',' | ')); g.reload(); g.wait_for_timeout(400); g.click('[data-a=resume]'); assert g.evaluate("DEV.G.event.k")==k
        g.evaluate("document.querySelector('#ov .cards button:not(.no)').click()"); 
        if k=='merchant': g.click('[data-a=leave]')
        g.wait_for_timeout(50); g.evaluate("document.querySelector('#ov.on [data-a=fight]')?.click()")
        print('  floor',g.evaluate("[DEV.G.floor,DEV.G.state,DEV.G.max,DEV.G.pot,JSON.stringify(DEV.G.boons)]"))
    g.evaluate("DEV.G.meta.bond=70;DEV.G.meta.coins=45;DEV.G.state='x';DEV.A.hub()"); g.wait_for_timeout(100); g.click('[data-k=thief]'); g.screenshot(path='tests/screenshots/a5.png')
    q=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.goto(URL); q.wait_for_timeout(400); q.evaluate("DEV.A.run();DEV.G.meta.bond=20;DEV.G.state='x';DEV.A.hub()"); q.wait_for_timeout(200); q.screenshot(path='tests/screenshots/a6.png'); print(q.evaluate("document.documentElement.scrollWidth")); print(er)

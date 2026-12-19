"""The finished game in a real browser: screens, spells, items, bosses, endings and saves, in English and Polish.

    pip install pytest playwright    # uses your installed Chrome
    python tools/build.py            # the tests play dist/index.html
    python -m pytest tests

Math.random is seeded, so every run of the tests plays the same games. Any JavaScript error fails the test.
"""
import json
import re
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE = (ROOT / "dist" / "index.html").as_uri() + "#dev"
STRANGERS = ["merchant", "wizard", "ghost", "raven", "knight", "bard", "fortune", "smith", "tortoise"]
BOSS_ROOMS = ["sticky", "silken", "lostfound", "badideas", "underbed", "teaparty", "socks"]

SEEDED_RANDOM = """{let s=7;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}"""

# An empty floor: the witch at 3,6, Whiskers behind her, two monsters to the right. `o` overrides fields of the game.
ARENA = """o=>{const G=DEV.G;
  Object.assign(G,{floor:4,room:'pantry',boss:false,foes:[],marks:[],bombs:[],items:[],boxes:[],toys:[],npc:null,visit:null,
    boons:{},hp:6,max:12,shield:0,rage:0,passive:'',active:'',past:[],state:'play'});
  for(let y=1;y<10;y++)for(let x=1;x<10;x++){G.block[y][x]=0;G.haz[y][x]=0}
  G.stairs.x=9;G.stairs.y=1;G.p.x=3;G.p.y=6;G.cd={fire:0,swap:0,nip:0,item:0};
  Object.assign(G.cat,{x:3,y:7,away:0,nap:0,plan:'follow',fed:0});
  G.foes=[{id:901,k:'slime_test',x:5,y:6,hp:20,max:20,tm:0},{id:902,k:'skeleton',x:6,y:3,hp:9,max:9,tm:0,lives:1}];
  G.foes[0].k='green_slime';Object.assign(G,o)}"""


@pytest.fixture(scope="session")
def chrome():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        yield browser
        browser.close()


@pytest.fixture
def open_game(chrome):
    """Opens the game in a fresh browser profile; at the end no page may have had a JavaScript error."""
    errors, contexts = [], []

    def start(lang="en", save=None, **options):
        context = chrome.new_context(**{"viewport": {"width": 1200, "height": 900}, **options})
        contexts.append(context)
        # only the file itself: the web fonts are not needed here, and the tests should pass offline
        context.route(re.compile("^https?:"), lambda route: route.abort())
        setup = f"localStorage.setItem('ww-lang','{lang}');"
        if save:
            setup += f"localStorage.setItem('nine-lives',{json.dumps(json.dumps(save))});"
        context.add_init_script(SEEDED_RANDOM + "if(!sessionStorage.ready){sessionStorage.ready=1;" + setup + "}")
        page = context.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(PAGE)
        page.wait_for_selector("#ov.on button")
        return page

    yield start
    for context in contexts:
        context.close()
    assert errors == []


@pytest.fixture
def game(open_game):
    page = open_game()
    page.evaluate("DEV.A.run()")
    return page


def arena(page, **fields):
    page.evaluate(ARENA, fields)


def get(page, what):
    return page.evaluate(f"DEV.G.{what}")


def foe(page, i=901):
    return page.evaluate("i=>DEV.G.foes.find(f=>f.id===i)", i)


def log(page):
    return " ".join(page.locator("#log p:not(.old)").all_inner_texts())


def healthy(text):
    """No hole where a word should be."""
    assert text.strip()
    for hole in ("undefined", "NaN", "[object", "null"):
        assert hole not in text, text
    return text


# ---- words and screens


@pytest.mark.parametrize("lang", ["en", "pl"])
def test_every_event_and_name_has_words(open_game, lang):
    page = open_game(lang)
    keys = set(re.findall(r"\bsay\(\s*G,\s*'(\w+)'(?! \+)", (ROOT / "src" / "engine.js").read_text(encoding="utf-8")))
    assert len(keys) > 100
    assert page.evaluate("l=>l.filter(k=>typeof DEV.SAY[k]!=='function')", sorted(keys)) == []
    assert page.evaluate("Object.keys(FOES).filter(k=>!DEV.NAMES[k])") == []
    assert page.evaluate("[...WEAR,...Object.keys(USE)].filter(k=>!DEV.T[k])") == []


@pytest.mark.parametrize("lang", ["en", "pl"])
def test_every_place_in_the_kitchen(open_game, lang):
    trophies = {k: 1 for k in ("slime_king", "spider_queen", "skeleton_king", "patchwork", "mother_fluff", "lady_grey", "baron", "looking_glass")}
    meta = dict(coins=90, deaths=3, lives=6, nights=1, best=9, wins=2, bond=70, cat="hunter", pages=9, dog=1,
                perks={"hat": 1}, trophies=trophies, seen={"mouse": 3}, rooms={"pantry": 1}, ends={"little": 1, "family": 1})
    page = open_game(lang, {"meta": meta})
    page.evaluate("DEV.A.hub()")
    seen = set()
    for place in ["mama", "nana", "basket", "grimoire", "dog", "shelf", "trophies", "fire", "table", "door"]:
        page.evaluate("k=>DEV.A.st(k)", place)
        seen.add(healthy(page.inner_text("#ov")))
    assert len(seen) == 10
    page.evaluate("DEV.A.help()")
    healthy(page.inner_text("#ov"))


def test_language_button(open_game):
    page = open_game("en")
    assert page.evaluate("document.documentElement.lang") == "en"
    page.click("#lang")
    page.wait_for_function("document.documentElement.lang==='pl'")
    page.wait_for_selector("#ov.on button")
    assert page.evaluate("DEV.NAMES.grimble[0]") == "Grymas"


def test_buying_an_upgrade(open_game):
    page = open_game(save={"meta": {"coins": 90, "deaths": 1}})
    page.evaluate("DEV.A.st('mama')")
    page.click("[data-a=buy][data-k=hat]")
    assert page.evaluate("DEV.meta.perks.hat") == 1
    assert page.evaluate("DEV.meta.coins") < 90


def test_phone_layout_fits(open_game):
    page = open_game(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    for step in ("DEV.A.hub()", "DEV.A.run()", "DEV.go('wait')"):
        page.evaluate(step)
        assert page.evaluate("document.documentElement.scrollWidth") <= 390


# ---- the turn, spells and items


def test_walking_and_waiting_with_the_keyboard(game):
    arena(game, foes=[])
    game.keyboard.press("ArrowUp")
    game.keyboard.press("d")
    assert (get(game, "p.x"), get(game, "p.y")) == (4, 5)
    turn = get(game, "turn")
    game.keyboard.press(" ")
    assert get(game, "turn") == turn + 1


def test_charms_protect(game):
    arena(game, boons={"hearth": 1})
    game.keyboard.press("1")
    assert foe(game)["hp"] < 20 and get(game, "hp") == 7
    arena(game, boons={"safe": 1})
    game.keyboard.press("2")
    assert get(game, "p.y") == 7 and get(game, "shield") == 1
    arena(game, boons={"loyal": 1})
    game.keyboard.press("3")
    assert get(game, "cat.fed") > 0 and "brave" in log(game)


def test_hexes_destroy(game):
    arena(game, boons={"hell": 1})
    game.keyboard.press("1")
    assert foe(game)["burn"] > 0
    arena(game, boons={"trade": 1})
    game.keyboard.press("2")
    assert get(game, "p.x") == 5 and foe(game)["stun"] > 0
    arena(game, boons={"feral": 1})
    game.keyboard.press("3")
    assert foe(game)["hp"] <= 14 and get(game, "cat.away") > 0


def test_catnip_knocks_a_monster_into_lava(game):
    arena(game)
    game.evaluate("()=>{for(const y of [5,6,7])DEV.G.haz[y][7]='lava';DEV.G.foes[0].x=6}")
    game.keyboard.press("3")
    assert foe(game) is None or foe(game)["hp"] < 17


def test_things_to_use(game):
    arena(game, active="cocoa")
    game.keyboard.press("5")
    assert get(game, "hp") == 10 and get(game, "cd.item") > 0
    arena(game, active="globe")
    game.keyboard.press("5")
    assert foe(game)["stun"] > 0
    arena(game, active="turnip")
    game.keyboard.press("5")
    assert foe(game) is None and "turnip" in [i["k"] for i in get(game, "items")]
    arena(game, active="watch", foes=[])
    for _ in range(3):
        game.keyboard.press("ArrowUp")
    assert get(game, "p.y") == 3
    game.keyboard.press("5")
    assert get(game, "p.y") == 6


@pytest.mark.parametrize("worn, tile, y", [("boots", "water", 5), ("", "water", 6), ("slippers", "lava", 5), ("", "lava", 6)])
def test_things_to_wear_on_water_and_lava(game, worn, tile, y):
    arena(game, passive=worn, foes=[])
    game.evaluate("t=>DEV.G.haz[5][3]=t", tile)
    game.keyboard.press("ArrowUp")
    assert get(game, "p.y") == y


@pytest.mark.parametrize("answer, wears, on_floor", [("took", "cosy", "bell"), ("left", "bell", "cosy")])
def test_choosing_between_two_things(game, answer, wears, on_floor):
    arena(game, passive="bell", foes=[], items=[{"k": "trinket", "t": "cosy", "x": 3, "y": 5}])
    game.keyboard.press("ArrowUp")
    healthy(game.inner_text("#ov"))
    game.click(f"[data-a={answer}]")
    assert get(game, "passive") == wears
    assert [i["t"] for i in get(game, "items")] == [on_floor]


def test_a_grimoire_page_is_kept(game):
    arena(game, foes=[], items=[{"k": "diary", "x": 3, "y": 5}])
    game.keyboard.press("ArrowUp")
    healthy(game.inner_text("#ov.on .book"))
    assert game.evaluate("JSON.parse(localStorage.getItem('nine-lives')).meta.pages") == 1


# ---- bosses, strangers, endings


@pytest.mark.parametrize("lang", ["en", "pl"])
@pytest.mark.parametrize("room", BOSS_ROOMS + ["mirrors", "heart"])
def test_every_boss_talks_and_fights(open_game, room, lang):
    page = open_game(lang)
    floor = {"heart": 9, "mirrors": 4}.get(room, 3)
    page.evaluate("([r,f])=>{DEV.A.run();DEV.G.rooms[f]=r;DEV.G.floor=f-1;DEV.A.leave()}", [room, floor])
    healthy(page.inner_text("#ov.on"))
    page.evaluate("DEV.A.fight()")
    assert page.evaluate("DEV.G.foes.some(e=>FOES[e.k].boss||FOES[e.k].mini)")
    # 30 turns next to the boss, who loses health on the way, so every phase and trick gets its turn
    for i in range(30):
        page.evaluate("""i=>{const G=DEV.G,b=G.foes.find(e=>FOES[e.k].boss||FOES[e.k].mini);if(G.state!=='play'||!b)return;
          G.hp=G.max=99;b.hp=Math.max(3,Math.ceil(b.max*(1-i/32)));DEV.go('wait')}""", i)
        healthy(page.inner_text("#log"))
    assert get(page, "turn") >= 30


@pytest.mark.parametrize("lang", ["en", "pl"])
@pytest.mark.parametrize("who", STRANGERS)
def test_every_stranger_survives_a_reload(open_game, who, lang):
    page = open_game(lang)
    page.evaluate("""([who,all])=>{DEV.A.run();const G=DEV.G;G.meta.coins=30;G.floor=4;G.state='boon';
      G.met=all.filter(q=>q!==who);G.boons={heart:1};DEV.A.boon('claws')}""", [who, STRANGERS])
    offers = healthy(page.inner_text("#ov .cards"))
    page.reload()
    page.click("[data-a=resume]")
    assert get(page, "event.k") == who
    assert page.inner_text("#ov .cards") == offers
    page.locator("#ov .cards button:not(.no)").first.click()
    if get(page, "floor") == 4:  # some let you take more than one thing
        healthy(page.inner_text("#ov"))
        page.evaluate("DEV.A.leave()")
    assert get(page, "floor") == 5


@pytest.mark.parametrize("lang", ["en", "pl"])
@pytest.mark.parametrize("ending, boons, pages", [
    ("little", {"hearth": 2, "safe": 1}, 0),
    ("mighty", {"hell": 2, "blood": 1}, 0),
    ("wise", {"hearth": 2, "feral": 2}, 0),
    ("family", {"hearth": 2, "feral": 2}, 9),
])
def test_the_four_endings(open_game, lang, ending, boons, pages):
    page = open_game(lang, {"meta": {"pages": pages}})
    page.evaluate("DEV.A.run()")
    arena(page, floor=9, room="heart", boss=True, boons=boons, hp=12,
          foes=[{"id": 77, "k": "grimble", "x": 3, "y": 5, "hp": 1, "max": 60, "tm": 0}])
    page.keyboard.press("ArrowUp")
    page.wait_for_selector("#ov.on h2")
    healthy(page.inner_text("#ov"))
    assert page.evaluate("DEV.meta.ends") == {ending: 1}
    assert page.evaluate("DEV.meta.wins") == 1


def test_defeat_brings_her_home(game):
    arena(game, hp=1, foes=[{"id": 5, "k": "green_slime", "x": 3, "y": 5, "hp": 30, "max": 30, "tm": 0}])
    game.evaluate("DEV.G.cat.away=9")
    for _ in range(8):
        game.keyboard.press(" ")
    game.wait_for_selector("#ov.on .kitchen")
    assert game.evaluate("DEV.meta.deaths") == 1 and game.evaluate("DEV.meta.lives") == 8


def test_daily_cellar_is_the_same_for_everybody(open_game):
    cellars = []
    for coins in (0, 500):
        page = open_game(save={"meta": {"coins": coins, "perks": {"hat": 1} if coins else {}}})
        page.evaluate("DEV.A.dstart()")
        cellars.append(page.evaluate("JSON.stringify([DEV.G.rooms,DEV.G.block,DEV.G.foes,DEV.G.max])"))
    assert cellars[0] == cellars[1]


# ---- saves


def test_reload_continues_the_same_turn(game):
    arena(game)
    for key in ("1", "ArrowUp", " "):
        game.keyboard.press(key)
    state = "JSON.stringify(pack(DEV.G))"
    before = game.evaluate(state)
    game.reload()
    game.click("[data-a=resume]")
    assert game.evaluate(state) == before


def test_a_save_from_the_first_version_still_loads(game):
    run = game.evaluate("""()=>{const r=pack(DEV.G);r.v=1;for(const k of ['rooms','room','toys','npc','bone','visit','daily'])delete r[k];
      r.boons={flame:2,nova:1,broom:2,heart:1};r.foes=[{id:1,k:'giant_rat',x:5,y:5,hp:4,max:4,tm:0}];return JSON.parse(JSON.stringify(r))}""")
    old = json.dumps({"meta": {"coins": 12, "deaths": 3, "wins": 1}, "run": run})
    game.evaluate("s=>localStorage.setItem('nine-lives',s)", old)
    game.reload()
    game.click("[data-a=resume]")
    assert get(game, "boons") == {"hell": 2, "trade": 1, "heart": 1}
    assert get(game, "foes[0].k") == "mouse"
    assert len(get(game, "rooms")) == 10
    assert game.evaluate("[DEV.meta.coins,DEV.meta.ends]") == [12, {"wise": 1}]
    game.keyboard.press(" ")
    healthy(log(game))

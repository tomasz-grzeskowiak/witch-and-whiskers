// Polish words. tools/build.py puts this file inside the UI block of src/ui.js (where /*PL*/ is), so it can reach the
// English word tables there and replace them when the player picks Polish. Only words live here: the rules are in
// engine.js and the drawing in ui.js. A key missing here simply stays in English.
if (PLL) {
  document.title = 'Witch & Whiskers: Dziewięć żyć pod podłogą';
  const put = (a, b) => a.splice(0, a.length, ...b),
    cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  // pl(n, word) picks one of three forms: 1 monetę, 2 monety, 5 monet (the accusative, as in "dostajesz 3 monety")
  Object.assign(PF, {
    coin: ['monetę', 'monety', 'monet'],
    turn: ['turę', 'tury', 'tur'],
    life: ['życie', 'życia', 'żyć'],
  });
  // A monster's name: who does it (pn, pN with a capital) and who gets it (pa). NAMES[k][2] is the accusative.
  const pn = k => (k === 'bomb' ? 'bomba' : PROPER.includes(k) ? nm(k) : nm(k).toLowerCase()),
    pN = k => cap(pn(k)),
    pa = k => (k === 'bomb' ? 'bombę' : PROPER.includes(k) ? NAMES[k][2] : NAMES[k][2].toLowerCase());
  const BASEG = { Flame: 'Płomienia', Swap: 'Zamiany', Catnip: 'Kocimiętki', Broom: 'Miotły' };

  Object.assign(NAMES, {
    mouse: ['Mysz', 'Słaba i płochliwa. Przyszła tu głównie po dżem.', 'mysz'],
    green_slime: [
      'Glut',
      'Rusza się co drugą turę, ale ciągle rośnie, więc nie czekaj. Dżem go nie zatrzyma. Bez urazy. Bez żadnych uczuć.',
      'gluta',
    ],
    small_bat: ['Nietoperz', 'Lata, jak mu się podoba. Nawet on sam jest zaskoczony.', 'nietoperza'],
    red_spider: ['Pająk', 'Jego ugryzienie oplata cię siecią i tracisz turę. On myśli, że to przytulanie.', 'pająka'],
    green_mushroom: ['Grzyb', 'Nie chodzi. Co kilka tur kicha zarodnikami na czerwone pola.', 'grzyba'],
    skeleton: ['Szkielet', 'Raz wstaje po upadku. Wejdź na kości, żeby je rozrzucić.', 'szkielet'],
    mimic_book: [
      'Głodna książka',
      'Wygląda jak zwykła książka, dopóki nie podejdziesz. Papier się pali: Płomień zadaje o 1 więcej. Przeczytała już wielu ludzi.',
      'głodną książkę',
    ],
    will_o_wisp: [
      'Błędny ognik',
      'Rzuca ogniem po linii prostej: zejdź z czerwonych pól. Sam jest z ognia, więc Płomień zadaje o 1 mniej. Lepsza jest miotła albo Wąsik.',
      'błędnego ognika',
    ],
    armored_spider: [
      'Pancerny pająk',
      'Sweter zrobiła mu na drutach prababcia Agata. Odejmuje 2 od każdego ciosu. Płomień go spala.',
      'pancernego pająka',
    ],
    grumpy_jam: [
      'Zrzędliwy Dżem',
      'Chlapie lepkim dżemem na czerwone pola wokół siebie, a sam nigdy nie grzęźnie. Jest zły, odkąd ktoś nakleił mu etykietę „truskawkowy”.',
      'Zrzędliwy Dżem',
    ],
    sock_goblin: [
      'Skarpetkowy Goblin',
      'Nikogo nie bije. Kradnie monety i ucieka. Złap go w ciągu 6 tur, żeby je odzyskać.',
      'Skarpetkowego Goblina',
    ],
    dust_bunny: [
      'Kłębek Kurzu',
      'Jedno z wielu dzieci Matki Kłębuszki. Gdy oberwie, rozpada się na dwa małe, chyba że masz miotełkę z piór.',
      'Kłębek Kurzu',
    ],
    dust_puff: [
      'Mały kłębuszek',
      'Pół Kłębka Kurzu. Dwa razy bardziej zdziwiony. Wystarczy jeden cios.',
      'mały kłębuszek',
    ],
    alarm_clock: [
      'Budzik',
      'Odlicza od 5 i dzwoni: wtedy wszystkie inne potwory spieszą się przez 3 tury, a kto spał, ten wstaje. Uderz go, żeby włączyć drzemkę.',
      'budzik',
    ],
    sheep: [
      'Licząca owca',
      'Nie rani. Przeskakuje nad tobą i liczy: przy trzech zasypiasz i tracisz turę. Wąsik zasypia przy jednej. Pokonaj owcę, a liczenie zacznie się od nowa.',
      'liczącą owcę',
    ],
    cupcake: [
      'Babeczka ze związku',
      'Przewodzi związkowi babeczek. Potwory obok niej dostają o 1 mniej z każdego ciosu. Rozdziel ich albo najpierw pokonaj ją. Zostawia przekąskę.',
      'babeczkę ze związku',
    ],
    towel_ghost: [
      'Ręcznikowy Duch',
      'Nieśmiały. Po ciosie chowa twarz na 2 tury i się wycofuje.',
      'Ręcznikowego Ducha',
    ],
    angry_teapot: [
      'Wściekły Czajniczek',
      'Nie chodzi. Dmucha parą po linii prostej, na czerwone pola. Wiecznie obrażony.',
      'Wściekły Czajniczek',
    ],
    pot_crab: [
      'Krab w Garnku',
      'Garnek zatrzymuje po 2 obrażenia z dwóch pierwszych ciosów. Odrzuć go Kocimiętką albo bombą, żeby go przewrócić: utknie na 3 tury i będzie dostawał o 2 więcej. Otwieracz do konserw też działa.',
      'Kraba w Garnku',
    ],
    snapdragon: [
      'Lwia Paszcza',
      'Jedna z roślin Nany. Nie chodzi, ale gryzie wszystko, co stanie obok, koty też.',
      'Lwią Paszczę',
    ],
    mirror_witch: [
      'Lustrzana Wiedźma',
      'Głupiutkie odbicie. Powtarza każdy twój krok, tylko z lewa na prawo.',
      'Lustrzaną Wiedźmę',
    ],
    kevin: ['Kevin', 'Mały glut w muszce. Wszystkie nazywają się Kevin.', 'Kevina'],
    slime_king: [
      'Król Trzęsibrzuch',
      'Bardzo dumny glut w bardzo małej koronie. Co kilka tur robi nowego Kevina.',
      'Króla Trzęsibrzucha',
    ],
    spider_queen: [
      'Królowa Silka',
      'Prowadzi pracownię krawiecką. Rzuca sieci na czerwone pola. Uważaj na zasłony.',
      'Królową Silkę',
    ],
    skeleton_king: [
      'Król Kościotrzask',
      'Twierdzi, że wszystko, co zginęło w tym domu, należy do niego. Szarżuje po czerwonej linii, a ranny wzywa dwa szkielety. Nosi kapcie Nany.',
      'Króla Kościotrzaska',
    ],
    patchwork: [
      'Profesor Łatka',
      'Olbrzymi pluszowy miś zszyty z nieudanych eksperymentów. W trakcie walki dwa razy zmienia sztuczki.',
      'Profesora Łatkę',
    ],
    grimble: [
      'Grymas',
      'Władca Psot. Znika i pojawia się gdzie indziej, pali czerwone pola i pożycza sztuczkę od każdego bossa, którego spotkałaś po drodze.',
      'Grymasa',
    ],
    mother_fluff: [
      'Matka Kłębuszka',
      'Najstarszy kłąb kurzu spod wielkiego łóżka, z kokardą. Kicha kurzem na czerwone pola. Gdy oberwie, zeskakują z niej dwa Kłębki Kurzu, a ona robi się mniejsza.',
      'Matkę Kłębuszkę',
    ],
    lady_grey: [
      'Lady Earl Grey',
      'Bardzo dystyngowany porcelanowy imbryk. Leje gorącą herbatę w czterech prostych liniach, w połowie pusta woła dwie filiżanki, a gdy padnie jej rycerz, leje częściej.',
      'Lady Earl Grey',
    ],
    sir_kettle: [
      'Sir Czajnik',
      'Wierny rycerz Lady Earl Grey. Tarcza z pokrywki odejmuje 2 od każdego ciosu. Szarżuje po czerwonej linii, a potem przez 2 tury łapie oddech: nie ma wtedy tarczy, a każdy cios zadaje mu o 2 więcej.',
      'Sira Czajnika',
    ],
    teacup: ['Filiżanka', 'Jedna z filiżanek Lady Earl Grey. Mała, niegrzeczna i wyszczerbiona.', 'filiżankę'],
    looking_glass: [
      'Pani Zwierciadło',
      'Bardzo próżne lustro. Bije o 1 mocniej, póki żyje jakiś błędny ognik, a jej lustrzana tarcza zmniejsza o połowę obrażenia od czarów. Zrzuca magiczne odłamki na czerwone pola, zamienia cię miejscami z Wąsikiem, a czasem zapomina o walce i podziwia samą siebie.',
      'Panią Zwierciadło',
    ],
    heal_wisp: [
      'Leczący ognik',
      'Zielony kuzyn błędnego ognika. Nigdy nie atakuje: co trzecią turę leczy najbardziej poobijanego potwora w pobliżu, więc pokonaj go najpierw. Płomień zadaje o 1 mniej.',
      'leczącego ognika',
    ],
    sock_serpent: [
      'Skarpetkowy wąż',
      'Uszyty z niesparowanych skarpet. Gryzie z odległości dwóch pól w linii prostej. Cios za 3 lub więcej zawiązuje go na supeł na jedną turę.',
      'skarpetkowego węża',
    ],
    baron: [
      'Baron Szafiński',
      'Wielka stara szafa z monoklem, która trzyma u siebie każdą zaginioną skarpetkę. Rzuca skarpetkami po skosach i wieszakami w linii prostej, wzywa skarpetkowe gobliny i skarpetkowe węże (nigdy więcej niż 3), a jego szuflada przyszpila cię jak sieć. Poniżej 40% zdrowia wylatuje z niego całe pranie naraz.',
      'Barona Szafińskiego',
    ],
    storm_cloud: [
      'Burzowa chmurka',
      'Naburmuszona chmurka. Zaznacza pole, na którym stoisz, a w następnej turze uderza w nie piorun. Lata nad lawą i wodą.',
      'burzową chmurkę',
    ],
    flying_book: [
      'Latająca książka',
      'Ta sama książka, tylko z ambicjami. Nadlatuje, gryzie raz i na 2 tury odfruwa, także nad lawę i wodę. Papier się pali: Płomień zadaje o 1 więcej.',
      'latającą książkę',
    ],
    storm: ['Piorun', 'Pogoda z butelki, wypuszczona z butelki.', 'piorun'],
  });
  Object.assign(SRC, {
    broom: 'Twoja miotła',
    fire: 'Płomień',
    cat: 'Wąsik',
    trade: 'Podstępna zamiana',
    burn: 'Ogień',
    thorns: 'Twoja ciernista sukienka',
    bomb: 'Wybuch',
    ally: 'Twój nowy przyjaciel',
    storm: 'Piorun',
    duster: 'Miotełka z piór',
  });

  Object.assign(SAY, {
    stun: k => `${pN(k)} widzi gwiazdki: 2 tury ogłuszenia.`,
    rage: n => `Bojowa miotła: twoja miotła bije teraz o ${n} mocniej.`,
    spread: k => `Ogień przeskakuje na ${pa(k)}.`,
    shield: () => 'Magiczna tarcza przyjmuje cios. Zero obrażeń.',
    guard: () => 'Otacza cię magiczna tarcza. Zatrzyma następny cios.',
    ignite: k => `${pN(k)} płonie i wcale się z tego nie cieszy.`,
    trade: k => `Okrutna zamiana: ty i ${pn(k)} zamieniacie się miejscami.`,
    loyal: n => `Wąsik czuje się doceniony. Przez ${pl(n, 'turn')} będzie odważny.`,
    feral: () => 'Wąsik ucieka w ciemność, żeby przez kilka tur być dzikim.',
    melt: ([k, c]) => `${pN(k)} wpada do lawy. Bul. Dostajesz ${pl(c, 'coin')}.`,
    soak: k => `${pN(k)} ląduje w wodzie: 2 tury ogłuszenia.`,
    douse: () => 'Woda gasi magiczny ogień. Nic ci nie jest, a do tego jesteś bardzo czysta.',
    fuse: () => 'Bomba się pali! Wybuchnie po twoim następnym ruchu. Zejdź z czerwonych pól!',
    boom: () => 'Bomba wybucha!',
    kickbomb: () => 'Odbijasz bombę miotłą. W poradniku dla wiedźm tego nie było.',
    fizzle: () => 'Bomba ląduje w wodzie i gaśnie, zawstydzona.',
    purr: () => 'Wąsik mruczy przez sen i leczy cię o 1.',
    loot: n => `Wąsik przyniósł ci ${pl(n, 'coin')}. Nie pytaj skąd.`,
    lootpot: () => 'Wąsik ukradł dla ciebie jeszcze eliksir.',
    hit: o =>
      `${SRC[o.src]} trafia ${pa(o.k)} za <b>${o.n}</b>` +
      (o.armour
        ? o.k === 'sir_kettle'
          ? ` (tarcza z pokrywki zatrzymała ${o.armour})`
          : o.k === 'looking_glass'
            ? ` (lustrzana tarcza odbiła ${o.armour})`
            : o.by === 'wisp'
              ? ' (ogień prawie nie rusza ognika)'
              : o.by === 'union'
                ? ` (związek babeczek wziął na siebie ${o.armour})`
                : ` (${o.by === 'sweater' ? 'sweter' : 'garnek'} zatrzymał ${o.armour})`
        : '') +
      (o.extra
        ? o.by === 'paper'
          ? ` (+${o.extra}: papier dobrze się pali)`
          : ` (+${o.extra}: nie może się bronić)`
        : '') +
      (o.left ? `, zostało ${o.left} zdrowia.` : '.'),
    kill: ([k, c]) => `${pN(k)}: koniec walki.` + (c ? ` Dostajesz ${pl(c, 'coin')}.` : ''),
    bones: () => 'Szkielet się rozsypuje, ale za 4 tury znowu wstanie. Wejdź na kości, żeby go powstrzymać.',
    ward: () => 'Amulet całkiem zatrzymuje cios.',
    ouch: ([k, n]) => `${pN(k)} trafia cię za <b>${n}</b>.`,
    spell: ([k, n]) => `Stoisz na czerwonym polu: ${pn(k)} trafia cię za <b>${n}</b>.`,
    aim: ([k, n]) => `${pN(k)} celuje. W następnej turze czerwone pola dostaną za ${n}. Zejdź z nich!`,
    bonecat: () => 'Wąsik kradnie kość. Ten szkielet już nie wstanie.',
    bonekick: () => 'Rozrzucasz kości. Ten szkielet już nie wstanie.',
    locked: () => 'Schody są zamknięte. Pokonaj bossa, żeby je otworzyć.',
    pot: () => 'Wypijasz eliksir i odzyskujesz do 6 zdrowia. Truskawkowy.',
    fire: () => 'Rzucasz Płomień.',
    swap: () => 'Rzucasz Zamianę: ty i Wąsik zamieniacie się miejscami. Było mu tam wygodnie.',
    nip: k => `Rzucasz Kocimiętkę: Wąsik skacze na ${pa(k)} i odrzuca do tyłu.`,
    gold: n => `Podnosisz ${pl(n, 'coin')}.`,
    chest: n => `Otwierasz skrzynię: ${pl(n, 'coin')} i zapach starych skarpet.`,
    potion: () => 'Znajdujesz eliksir. Naciśnij 4, żeby go wypić.',
    fish: () => 'Wąsik zjada rybę. Przez 15 tur niczego się nie boi, nie drzemie i bije o 1 mocniej.',
    web: () => 'Wpadasz w sieć i tracisz następną turę.',
    catback: () => 'Wąsik wraca, jakby nic się nie stało.',
    nap: () => 'Wąsik zwija się w kłębek do drzemki, tu i teraz. Zamiana albo Kocimiętka go obudzi.',
    rise: () => 'Kości się zbierają i szkielet znowu wstaje.',
    mimic: () => 'Ta książka ma zęby! Przez cały czas była potworem.',
    sulk: k => `${pN(k)} trzepie Wąsika. Obrażony, odchodzi na 6 tur. Kocimiętka od razu go przywoła.`,
    rewind: () => 'Tik, tak, tik. Jesteś tam, gdzie 3 tury temu. Wąsik zauważył.',
    cocoa: () => 'Pijesz kubek kakao w środku walki. Leczy do 4.',
    globe: n => `Potrząsasz śnieżną kulą. ${n === 1 ? 'Jeden potwór zamarza' : `Zamarzają potwory: ${n}`} w miejscu.`,
    love: k => `${pN(k)} czyta twój list dwa razy i się rumieni. Przez 12 tur walczy po twojej stronie.`,
    unlove: k => `${pN(k)} potrzebuje przestrzeni. Znowu jest wrogiem.`,
    turnip: k => `Puf! ${pN(k)} to teraz rzepa.`,
    eat: () => 'Zjadasz rzepę i odzyskujesz 2 zdrowia. Lepiej o tym nie myśleć.',
    page: k =>
      `Strona świeci. Uczysz się: <b>${BN[k][1]}</b>${on(k) > 1 ? ', poziom 2' : ''}. ${on(k) > 1 ? BN[k][3] : BN[k][2]}.`,
    oldpage: n => `Znasz już tę stronę na pamięć. Sprzedajesz ją sobie za ${pl(n, 'coin')}.`,
    found: t => `Znajdujesz: <b>${T[t][1]}</b>. ${T[t][2]}.`,
    bell: k => `${pN(k)} trzepie Wąsika. Dzwoneczek dzwoni. Kot zostaje, na złość.`,
    split: () => 'Król Trzęsibrzuch się trzęsie i wyskakuje z niego nowy glut. „Naprzód, Kevin!”',
    call: () => 'Grymas gwiżdże. Błędne ogniki przybywają mu na pomoc.',
    sockweb: () => 'Sieć ześlizguje się z wełnianych skarpet. Dziękujemy, Nano.',
    potoff: () => 'Brzdęk! Krabowi spada garnek. Teraz to po prostu krab.',
    shy: () => 'Ręcznikowy Duch chowa twarz w ręcznik i wycofuje się, zawstydzony.',
    puffs: () => 'Kłębek Kurzu rozpada się na dwa małe, bardzo zdziwione kłębuszki.',
    sockback: n => `Odzyskujesz z worka goblina ${pl(n, 'coin')}, a do tego skarpetkę.`,
    steal: n => `Skarpetkowy Goblin porywa <b>${pl(n, 'coin')}</b> i ucieka! Złap go w ciągu 6 tur.`,
    stealsock: () => 'Skarpetkowy Goblin nie znajduje monet, więc kradnie ci skarpetkę. Masz inne.',
    goblinaway: n => `Skarpetkowy Goblin chowa się w koszu na pranie razem z twoimi monetami (${n}). Przepadły.`,
    boxpop: () => 'Coś z niego wyskakuje!',
    boxgold: () => 'Rozbijasz go. Wysypują się monety.',
    boxpot: () => 'Rozbijasz go. W środku jest eliksir, jeszcze zimny.',
    boxfish: () => 'Rozbijasz go. Ryba! Wąsik nagle bardzo się interesuje.',
    boxdust: () => 'Rozbijasz go. Tylko kurz. Wąsik jest tobą rozczarowany.',
    candle: () => 'Zapalasz świecę. W jej świetle widzisz coś na podłodze.',
    flip: () => 'Krab w Garnku przewraca się na plecy! Utknie na 3 tury, a każdy cios zada o 2 więcej.',
    unflip: () => 'Krab w Garnku staje z powrotem na nogi, bardzo obrażony.',
    stuck: k => `${pN(k)} ląduje w dżemie i grzęźnie na 2 tury.`,
    snack: r =>
      ({
        mushrooms: 'Zjadasz świecącego grzyba. Leczy 2. Mrowią cię uszy.',
        bakery: 'Zjadasz babeczkę, która nie uciekła dość szybko. Leczy 2.',
        moon: 'Wchodzisz w promień księżyca. Jest jak ciepły koc. Leczy 2.',
      })[r] || 'Zjadasz przekąskę. Leczy 2.',
    cats: () =>
      'Wszędzie koty, wszystkie bardzo zajęte. Wąsik z przyczyn prawnych odmawia komentarza. Wasza więź rośnie o 5.',
    lull: () => 'Ballada bardki dotarła do bossa pierwsza. Wciąż pociąga nosem: 3 tury ogłuszenia.',
    storm: () => 'W butelce grzmi. W następnej turze piorun uderzy w czerwone pola, w potwory też.',
    tick: () => 'Wszystkie zegary biją naraz. Każdy potwór zamiera na turę, a twoje zaklęcia trochę się ładują.',
    raise: () => 'Król Kościotrzask klaszcze dwa razy. Wstają dwa szkielety, żeby mu pomóc.',
    fluffsplit: () =>
      'Matka Kłębuszka otrzepuje się. Wypadają z niej dwa Kłębki Kurzu, jej dzieci, a ona robi się odrobinę mniejsza.',
    sweater: f =>
      f
        ? 'Sweter pająka idzie z dymem. Teraz liczy się każdy cios.'
        : 'Ciach! Otwieracz trafia na właściwą nitkę i sweter pająka się pruje. Teraz liczy się każdy cios.',
    snooze: () => 'Wciskasz drzemkę. Budzik znowu liczy od 5.',
    ring: () => 'DRRRYŃ! Wszyscy wstali i wszystkim się spieszy: przez 3 tury potwory robią po dwa kroki.',
    sheep: n =>
      [
        '',
        '„Raz” – mówi owca i przeskakuje nad tobą.',
        '„Dwa” – mówi owca. Ziewasz. Jeszcze jedna i zaśniesz!',
        '„Trzy”. Oczy same ci się zamykają...',
      ][n],
    nod: () => 'Zasypiasz i tracisz turę. To był bardzo ładny sen.',
    awake: () => 'Jedna owca mniej. Liczenie zaczyna się od początku.',
    sheepcat: () => 'Owca przeskakuje nad Wąsikiem. Kot śpi, zanim ona wyląduje.',
    herd: () => 'Daffinek szczeka raz. Owce ustawiają się w rządku i zapominają, ile naliczyły.',
    duster: n => `Machasz miotełką z piór. ${n === 1 ? 'Jeden potwór odlatuje' : `Odlatują potwory: ${n}`}.`,
    shh: () => '„CIIICHO!” – mówi Pani Huhu. Wszystkie książki w pokoju od razu milkną.',
    knitfriends: () =>
      'Pancerne pająki poznają robótkę prababci: to wzór z ich swetrów! Przez 20 tur są po twojej stronie.',
    sneeze: ([k, n]) =>
      `${pN(k)} bierze wielki, łaskoczący wdech. W następnej turze kichnięcie pełne kurzu trafi czerwone pola za <b>${n}</b>.`,
    pour: ([k, n]) =>
      `${pN(k)} pochyla się do przodu. W następnej turze gorąca herbata chluśnie na czerwone pola za <b>${n}</b>.`,
    cups: () => '„Filiżanki, do mnie!” Dwie filiżanki zeskakują ze stołu na pomoc Lady Earl Grey.',
    kcharge: ([k, n]) =>
      `Sir Czajnik opuszcza przyłbicę i celuje łyżką. W następnej turze zaszarżuje po czerwonej linii za <b>${n}</b>!`,
    kettletired: () =>
      'Sir Czajnik stracił całą parę. Przez 2 tury łapie oddech: nie ma tarczy, a każdy cios zadaje mu o 2 więcej!',
    kettleup: () => 'Sir Czajnik złapał oddech i znów podnosi tarczę.',
    minilocked: () =>
      'Schody są zamknięte. Pani Zwierciadło nikogo nie wypuści, dopóki nie zostanie należycie podziwiana. Pokonaj ją, żeby je otworzyć.',
    knot: () => 'Skarpetkowy wąż zawiązuje się na supeł! Traci turę.',
    glassdown: () =>
      'Pani Zwierciadło pęka w poprzek i milknie. Jej ogniki odlatują, a schody się otwierają. Zabierasz małe złote lusterko do kuchni.',
    mend: ([k, n]) => `Leczący ognik łata ${pa(k)}: +${n} zdrowia.`,
    vanity: () => 'Pani Zwierciadło przystaje, żeby się sobą zachwycić. W tej turze nic więcej nie robi.',
    mirrorswap: () => 'Pani Zwierciadło błyska na fioletowo. Ty i Wąsik zamieniacie się miejscami!',
    shatter: ([k, n]) =>
      `${pN(k)} specjalnie pęka. W następnej turze magiczne odłamki spadną na czerwone pola za <b>${n}</b>. Wyjdź z tego iksa!`,
    baron2: () =>
      'Baron Szafiński otwiera drzwi na oścież. „GOBLINY! WĘŻE! Do mnie!” Od teraz wzywa pomocników, ale nigdy więcej niż 3.',
    baron3: () =>
      'Baron Szafiński pęka w zawiasach. Katastrofa w pralni! Ubrania posypią się wszędzie wokół ciebie, ale jedno pole obok ciebie zawsze zostaje wolne.',
    barrage: ([k, n]) =>
      `${pN(k)} szykuje garść zwiniętych skarpet. W następnej turze polecą po skosach za <b>${n}</b>.`,
    hanger: ([k, n]) => `${pN(k)} celuje wieszakiem. W następnej turze poleci po czerwonej linii za <b>${n}</b>!`,
    drawer: () =>
      'Dolna szuflada Barona grzechocze. W następnej turze wysunie się nad czerwone pola: rani tylko za 1, ale przyszpila cię jak sieć.',
    goblincall: () => '„Goblinie! Aport!” Z szafy wygrzebuje się skarpetkowy goblin.',
    serpentcall: () => '„Niesparowana para, do mnie!” Ze sterty skarpet wypełza skarpetkowy wąż.',
    laundry: ([k, n]) =>
      `Katastrofa w pralni! W następnej turze ubrania spadną na czerwone pola za <b>${n}</b>. Znajdź wolne pole obok siebie.`,
    kettleko: () =>
      'Sir Czajnik przewraca się z brzękiem. Jest teraz zwykłym czajnikiem. Lady Earl Grey aż kipi ze złości: od teraz leje herbatę co drugą turę!',
    zap: ([k, n]) =>
      `${pN(k)} grzmi ci nad głową. W następnej turze piorun uderzy w czerwone pole za <b>${n}</b>. Zejdź z niego!`,
    patch2: () => 'Profesor Łatka odkręca sobie rękę i przykręca rękę do robienia zabawek. „Eksperyment drugi!”',
    patch3: () => 'Profesor Łatka montuje sobie sprężyny w stopach. Teraz będzie szarżował po czerwonych liniach.',
    toys: k =>
      k === 'grimble'
        ? 'Grymas chichocze i zszywa Kłębek Kurzu.'
        : 'Profesor Łatka zszywa Kłębek Kurzu. Ten już ma swoje zdanie.',
  });
  const POPL = {
    minilocked: 'Zamknięte',
    mirrorswap: 'Zamiana!',
    guard: 'Tarcza!',
    shield: 'Blok!',
    trade: 'Zamiana!',
    rage: '+1 miotła',
    purr: 'Mrr',
    douse: 'Uff!',
    fire: 'Płomień!',
    swap: 'Zamiana!',
    nip: 'Kocimiętka!',
    nap: 'Drzemka',
    sulk: 'Hmpf!',
    fish: 'Odwaga!',
    web: 'Sieć!',
    ward: 'Blok!',
    catback: 'Miau',
    potion: '+1 eliksir',
    locked: 'Zamknięte',
    rewind: 'Tik tak',
    cocoa: 'Siorb',
    globe: 'Brrr!',
    love: 'Ojej',
    turnip: 'Puf!',
    eat: 'Chrup',
    page: 'Nowa magia!',
    found: 'Ooo!',
    sockweb: 'Nic z tego',
    bell: 'Dzyń',
    steal: 'Złodziej!',
    sockback: '+monety',
    potoff: 'Brzdęk!',
    flip: 'Fik!',
    shy: 'Ojej!',
    candle: 'Światło!',
    boxpop: 'Bu!',
    boxfish: 'Ryba!',
    storm: 'Grzmot',
    tick: 'Tik!',
    snack: 'Mniam',
    cats: 'Miau?',
    snooze: 'Drzemka!',
    ring: 'DRRRYŃ!',
    nod: 'Chrr',
    awake: 'Pobudka!',
    sheepcat: 'Chrr',
    herd: 'Hau!',
    duster: 'Fruu!',
    shh: 'Ciii!',
    knitfriends: 'Przyjaciele!',
    sweater: 'Sprute!',
  };
  for (const k in POPL) if (POP[k]) POP[k] = [POPL[k], POP[k][1]];
  Object.assign(ITEM, {
    gold_coins: 'Monety. Zostają ci nawet po porażce.',
    wooden_chest: 'Skrzynia pełna monet.',
    health_potion: 'Eliksir. Trafia do twojej torby.',
    fish: 'Ryba. Przejdź po niej, żeby nakarmić Wąsika: przez 15 tur będzie odważny.',
    turnip: 'Rzepa. Kiedyś była kimś. Leczy 2.',
    charm_page: 'Świecąca strona. Uczy losowego uroku.',
    hex_page: 'Szepcząca strona. Uczy losowej klątwy.',
    diary: 'Strona Rodzinnej Księgi. Zgubił ją Grymas.',
    snack: 'Przekąska. Przejdź po niej, żeby odzyskać 2 zdrowia.',
  });
  const TPL = {
    socks: ['Wełniane skarpety Nany', 'Przez sieci pająków nie tracisz już tury', 'Gryzą. Nie do zatrzymania.'],
    boots: [
      'Kalosze w kaczki',
      'Możesz chodzić po wodzie, gdzie nikt cię nie dogoni i magiczny ogień cię nie sięgnie',
      'Trochę kwaczą. Uznajemy to za zaletę.',
    ],
    slippers: [
      'Cieplutkie kapcie',
      'Możesz przechodzić przez lawę',
      'Testowane przez smoka. Smok zatrzymał sobie parę.',
    ],
    bell: ['Dzwoneczek', 'Wąsik nie ucieka już, gdy trafi go potwór', 'Nienawidzi go. Nie zdejmie go.'],
    cosy: [
      'Czapka z ocieplacza na czajnik',
      'Każde piętro zaczynasz z tarczą, która zatrzymuje jeden cios',
      'Grzeje głowę i trzyma ją raczej na miejscu.',
    ],
    cheese: [
      'Bardzo stary ser',
      'Myszy zostawiają cię w spokoju, dopóki pierwsza ich nie uderzysz, a złota mysz zapomina uciekać',
      'Możliwe, że starszy niż Nana. Nikt nie ma odwagi zapytać.',
    ],
    glasses: [
      'Okulary do czytania',
      'Płomień sięga 6 pól zamiast 4 i widzisz głodne książki',
      'Przydają się też do drobnego druku.',
    ],
    opener: [
      'Otwieracz do konserw Nany',
      'Twoja miotła przebija się przez garnki, pokrywki i swetry, a z otwieranych słoików i skrzynek nic nie wyskakuje',
      'Otwiera wszystko. Raz, przez przypadek, samochód sąsiadów.',
    ],
    mitts: [
      'Rękawice kuchenne',
      'Czerwone pola ranią cię o 1 mniej, ale zawsze co najmniej o 1',
      'Dwie lewe. Nana mówi, że tak ma być.',
    ],
    letter: [
      'List miłosny',
      'Najbliższy zwykły potwór w zasięgu 5 pól walczy po twojej stronie przez 12 tur',
      '„Lubisz mnie? Zaznacz: tak albo tak.”',
    ],
    watch: [
      'Zegarek kieszonkowy',
      'Cofa czas o 3 tury: zdrowie, potwory, wszystko',
      'Zawsze jest za dziesięć podwieczorek.',
    ],
    globe: [
      'Śnieżna kula',
      'Wszystkie potwory w zasięgu wzroku zamarzają na 3 tury, bossowie na 1',
      'W środku jest jedna bardzo mała, bardzo zdezorientowana wioska.',
    ],
    cocoa: ['Niekończące się kakao', 'Leczy 4', 'Z piankami. To nie podlega negocjacjom.'],
    turnip: [
      'Różdżka rzepowa',
      'Zamienia najbliższego zwykłego potwora w zasięgu 5 pól w rzepę. Zjedz ją, żeby odzyskać 2',
      'Miała robić książąt.',
    ],
    duster: [
      'Miotełka z piór',
      'Odrzuca każdego potwora obok ciebie o dwa pola. Kłębki Kurzu po prostu znikają, a Matka Kłębuszka traci 5 zdrowia',
      'Mama ją chwali. To niepokojące.',
    ],
  };
  for (const k in TPL) T[k] = [T[k][0], ...TPL[k]];
  const RMPL = {
    pantry: [
      'Spiżarnia Nany',
      'Półki ze słoikami dżemu, jak okiem sięgnąć. Niektóre słoiki się na ciebie gapią. Słoiki pękają, gdy w nie wejdziesz.',
    ],
    socks: [
      'Biuro Zaginionych Skarpet',
      'Każda skarpeta, która zniknęła w praniu, ląduje tutaj, pod opieką Barona, wielkiej starej szafy. Jego gobliny i węże chowają się w koszach na pranie. Dwa zsypy na pranie łączą się pod podłogą.',
    ],
    playroom: [
      'Zapomniany Pokój Zabaw',
      'Stare zabawki z imionami Mamy i Nany. Wejdź w klocki z literami, żeby je przesuwać. Jedna ze skrzyń z zabawkami nuci.',
    ],
    mushrooms: [
      'Grzybowa Szkółka Nany',
      'Grzyby są tu wyższe od ciebie. Niektóre świecą, niektóre kichają. Świecące leczą.',
    ],
    garden: [
      'Głodny Ogród',
      'Rośliny Nany nabrały apetytu. Coś w kącie właśnie beknęło. Mieszkają tu jeże: co drugą turę zwijają się w kulkę.',
    ],
    bath: [
      'Żabia Łaźnia',
      'Stara łazienka pełna pary i rozlanego mydła. Żaby zostawiły kartkę: „Zaraz wracamy. Nie ruszać ręczników.” Mydło jest śliskie.',
    ],
    library: [
      'Biblioteka Przetrzymanych Książek',
      'Każda książka, której Nana zapomniała oddać, jest tutaj i wszystkie liczą dni. Pani Huhu, bibliotekarce, brakuje jednej z nich, a ona umiałaby uciszyć resztę. Stosy książek da się rozbić.',
    ],
    clocks: [
      'Szafa z Zegarami',
      'Setki zepsutych zegarów, każdy tyka w innym tempie. Co szóstą turę się zgadzają i wszystko staje. Budziki się nie zgadzają: uderz, żeby włączyć drzemkę.',
    ],
    mirrors: [
      'Sala Głupich Odbić',
      'Wszędzie lustra. Jedno z odbić macha odrobinę za późno. Powtarza twoje kroki, z lewa na prawo.',
      'Wszędzie lustra i każde z nich podziwia to samo złote lustro na końcu sali.',
    ],
    lab: [
      'Stare Laboratorium Mamy',
      'Na drzwiach kartka: LABORATORIUM MAMY. NIE WCHODZIĆ. TO DO CIEBIE, MAMO. Pismo ma jakieś dziewięć lat.',
    ],
    bakery: [
      'Niedokończona Piekarnia',
      'Pachnie cudownie. Babeczki założyły związek zawodowy. Kto stoi obok związkowca, dostaje słabiej. Uważaj na gorące blachy: taśmy wiozą w ich stronę każdego, kto stoi w miejscu.',
    ],
    weather: [
      'Szafka z Pogodą',
      'Nana trzyma pogodę w butelkach na później. Ktoś powyjmował korki. Co czwartą turę piorun.',
    ],
    candles: [
      'Jaskinia Tysiąca Świec',
      'Jest bardzo ciemno. Każda świeca kryje rodzinne wspomnienie. Wejdź w świecę, żeby ją zapalić. Ktoś robi w ciemności na drutach, a pająki to noszą.',
    ],
    moon: [
      'Sypialnia Księżyca',
      'Ćśś. Księżyc śpi tu, kiedy świeci słońce. Promienie księżyca na podłodze leczą. Owce mają dyżur: nie daj im doliczyć do trzech.',
    ],
    cats: [
      'Tajne Królestwo Kotów',
      'Całe królestwo, o którym wiedzą tylko koty. Tabliczka: ZAKAZ PSÓW. ZAKAZ KĄPIELI. W PIĄTKI RYBA.',
    ],
    sticky: ['Lepkie Królestwo', 'Całe królestwo z dżemu. Tron się chwieje.'],
    silken: ['Jedwabny Pałac', 'Zasłony, zasłony, zasłony. Wszystkie ręcznie robione. Prosimy wytrzeć nogi.'],
    lostfound: [
      'Królewskie Biuro Rzeczy Znalezionych',
      'Parasole, klucze, jedna wrotka i tron z rzeczy, które ktoś na pewno odłożył w bezpieczne miejsce.',
    ],
    underbed: [
      'Pod wielkim łóżkiem',
      'Kapcie, zgubione guziki i pięćdziesiąt lat kurzu. Kurz zdążył się zorganizować.',
    ],
    teaparty: [
      'Niekończący się podwieczorek',
      'Bardzo długi stół, bardzo zimne bułeczki i bardzo dystyngowany imbryk, który czeka na gości od czasów, zanim urodziła się Nana.',
    ],
    badideas: [
      'Pokój Bardzo Złych Pomysłów',
      'Każdy eksperyment, który się nie udał, ląduje tutaj. Jeden z nich to bardzo duży pluszowy miś.',
    ],
    heart: ['Serce pod Domem', 'Najstarszy pokój ze wszystkich. Ściany buczą. Gdzieś w ciemności chichocze Grymas.'],
    kitchen: ['Kuchnia', ''],
  };
  for (const k in RMPL)
    if (RM[k]) Object.assign(RM[k], { n: RMPL[k][0], i: RMPL[k][1] }, RMPL[k][2] ? { mi: RMPL[k][2] } : {});
  put(CHAT, [
    'Wąsik sprawdza cegłę. Cegła zdała.',
    'Wąsik idzie przodem, jakby to wszystko był jego pomysł.',
    'Wąsik kicha. Gdzieś w ciemności pająk mówi „na zdrowie”.',
    'Wąsik zatrzymuje się, żeby umyć łapę. Tylko jedną.',
    'Wąsik na ciebie patrzy. Wie, że rozmawiasz z miotłą.',
    'Z dołu dobiega chichot. To Grymas. To na pewno Grymas.',
    'Wąsik zrzuca kamyk z półki. Sprawiedliwości stało się zadość.',
    'Pachnie tu dżemem śliwkowym. Zawsze pachniało.',
    'Wąsik nie bierze odpowiedzialności za ostatnie wydarzenia.',
    'Twoja miotła zostawia czysty pas na podłodze. Mama byłaby dumna. Mama nie może się o tym dowiedzieć.',
    'Wąsik uznał, że to twój problem.',
    'Na ścianie tabliczka: „Nie biegać. Nie przeklinać. Podwieczorek o czwartej.” To pismo Nany.',
    'Wąsik odmawia komentarza bez obecności adwokata.',
    'Znajdujesz spinkę do włosów w kolorach Mamy. Mama na pewno kiedyś tu była.',
    'Obok przelatuje wyrwana kartka. Jest na niej „Grymas lubi:” i nic więcej. Niegrzecznie.',
    'Wąsik dokonał redystrybucji dostępnych zasobów.',
  ]);
  put(LOWCHAT, [
    'Wąsik liczy swoje życia, potem patrzy na twoje zdrowie. Marszczy brwi.',
    'Wąsik siada ci na stopie. To albo miłość, albo aluzja do eliksirów.',
    'Wąsik pragnie zauważyć, że na takie rzeczy jest eliksir.',
    'Wąsik idzie trochę bliżej ciebie. Jeśli o tym wspomnisz, zaprzeczy.',
  ]);
  Object.assign(TIP, {
    glass:
      'Pani Zwierciadło bije o 1 mocniej, póki żyje jakiś błędny ognik, a zielony leczący ognik ją łata: najpierw złap ogniki. Pomaga jej też jedno z twoich odbić: powtarza twoje kroki. Lustrzana tarcza zmniejsza o połowę czary, ale miotła i Wąsik trafiają ją w pełni.',
    knot: 'Uderz skarpetkowego węża za 3 lub więcej, a zawiąże się na supeł na jedną turę.',
    fly: 'Burzowe chmurki i latające książki latają nad lawą i wodą. Kocimiętka ich tam nie utopi, ale miotła wciąż je dosięgnie.',
    kettletired: 'Sir Czajnik łapie oddech. Przez 2 tury nie ma tarczy: uderz teraz!',
    fluffsplit:
      'Każdy Kłębek Kurzu rozpada się na dwa małe. Mają tylko 1 zdrowia: jeden cios miotłą na każdego. Miotełka z piór usuwa je wszystkie naraz.',
    lava: 'Nikt nie wchodzi do lawy, ale Kocimiętka odrzuca potwory o dwa pola. Jeśli za nimi jest lawa: bul.',
    water: 'Żeby przejść przez wodę, potrzebujesz kaloszy. Potwory wrzucone do wody są ogłuszone.',
    bomb: 'Wejdź w bombę, żeby ją odbić i zapalić. Wybucha po twoim następnym ruchu i rani wszystkich w pobliżu, ciebie też. Płomień zapala bomby obok celu.',
    nap: 'Wąsik czasem zasypia tam, gdzie stoi. Śpiąc, nie walczy i się nie rusza. Niczego nie żałuje.',
    aim: 'Czerwone pola to ostrzeżenie. Cokolwiek stoi na nich po twoim następnym ruchu, dostaje cios. Zejdź z nich albo atakuj i przyjmij obrażenia.',
    bones: 'Szkielet wstaje raz. Przejdź po jego kościach albo pozwól Wąsikowi ukraść jedną.',
    fish: 'Nakarmiony kot atakuje nawet duże potwory i bossów.',
    web: 'Przez pająki tracisz turę. Spal je Płomieniem, zanim do ciebie dojdą, albo znajdź wełniane skarpety.',
    sulk: 'Wąsik nie może zginąć, ale po ciosie na chwilę odchodzi.',
    hide: 'Wąsik boi się dużych potworów i sam z nimi nie walczy. Kocimiętka i tak każe mu zaatakować.',
    hunt: 'Miecz nad Wąsikiem znaczy, że wybrał cel i na niego poluje.',
    found:
      'Masz jedno miejsce na rzecz do noszenia i jedno na rzecz do użycia. Gdy miejsce jest zajęte, możesz się zamienić. Naciśnij 5, żeby użyć rzeczy.',
    page: 'Strony na podłodze uczą cię magii za darmo. Złote strony mają uroki, czerwone klątwy.',
    box: 'Słoiki, kosze i stosy książek pękają, gdy w nie wejdziesz: monety, eliksiry, ryby, a czasem potwór.',
    jam: 'Dżem się klei. Potwór, który w niego wejdzie albo zostanie w niego wrzucony, na chwilę grzęźnie. Twoje buty są odporne na dżem.',
    steal: 'Skarpetkowe Gobliny kradną monety i uciekają. Wąsik uwielbia na nie polować, a Płomień sięga daleko.',
    storm: 'Piorun uderza w czerwone pola w następnej turze. Trafia też potwory, więc zwab je tam.',
    tick: 'W Szafie z Zegarami co szóstą turę wszystko zamiera. Zaplanuj na tę chwilę mocny cios.',
    candle: 'Zapalone świece pokazują rzeczy na podłodze. Każdą świecę można zapalić raz.',
    shy: 'Nieśmiały potwór nie oddaje, kiedy chowa twarz. Goń go!',
    flip: 'Przewrócony Krab w Garnku jest bezbronny przez 3 tury, a każdy cios zadaje o 2 więcej.',
    t_move:
      'Chodź strzałkami albo WASD; na telefonie dotknij planszy obok Małej Wiedźmy. Wejdź w potwora, żeby uderzyć go miotłą.',
    t_cat: 'Wąsik chodzi i walczy sam. Mała ikonka nad jego głową pokazuje, co kombinuje.',
    t_spell:
      'Klawisze 1, 2 i 3 rzucają zaklęcia: Płomień, Zamianę i Kocimiętkę. Po rzuceniu zaklęcie potrzebuje kilku tur, żeby się naładować.',
    t_stairs: 'Znajdź schody w dół, żeby zejść na następne piętro. Każde zejście leczy cię o 2.',
  });

  Object.assign(SP, {
    fire: [
      'purple_flame',
      () => (on('hearth') ? 'Ogień domowy' : on('hell') ? 'Dziki ogień' : 'Płomień'),
      () =>
        `Pali ${on('hearth') > 1 ? '2 najbliższych wrogów' : 'najbliższego wroga'} w zasięgu ${flameRange(G)} pól za <b>${flameDmg(G)}</b>${on('hearth') ? (on('hearth') > 1 ? ' i leczy cię o 1 za każdego' : ' i leczy cię o 1') : ''}${on('hell') ? `, a potem wróg płonie przez 4 tury, po <b>${burnDmg(G)}</b> na turę` + (on('hell') > 1 ? '. Jeśli zginie w ogniu, ogień przeskakuje dalej' : '') : ''}. Ściany go zatrzymują.`,
    ],
    swap: [
      'sparkle',
      () => (on('safe') ? 'Bezpieczny krok' : on('trade') ? 'Podstępna zamiana' : 'Zamiana'),
      () =>
        on('trade')
          ? `Zamieniasz się miejscami z najbliższym wrogiem w zasięgu 4 pól: <b>${tradeDmg(G)}</b> obrażeń i 2 tury ogłuszenia${on('trade') > 1 ? ', tak jak wszystko obok niego' : ''}. Gdy nikogo nie ma w pobliżu, zamieniasz się z Wąsikiem.`
          : `Zamieniasz się miejscami z Wąsikiem, choćby był daleko. To go budzi.${on('safe') ? ` Potem tarcza zatrzymuje następny cios${on('safe') > 1 ? ', a ty odzyskujesz 1 zdrowia' : ''}.` : ''}`,
    ],
    item: [
      '',
      () => (G.active ? T[G.active][1] : 'Pusty schowek'),
      () =>
        G.active
          ? T[G.active][2] + '.'
          : 'Tu trafia rzecz do użycia. Rozejrzyj się po piwnicy albo zapytaj czarodzieja.',
    ],
    nip: [
      'catnip',
      () => (on('loyal') ? 'Wierny kot' : on('feral') ? 'Dziki kot' : 'Kocimiętka'),
      () =>
        `Wąsik skacze na wroga najbliżej ciebie za <b>${nipDmg(G)}</b>${on('feral') > 1 ? ', trafiając też wszystko wokół,' : ''} i odrzuca go o 2 pola. Działa, nawet gdy kot śpi, boi się albo go nie ma.${on('loyal') ? ` Potem jest odważny przez ${on('loyal') > 1 ? '8 tur, a jego zwycięstwa leczą cię o 1' : '5 tur'}.` : ''}${on('feral') ? ` Potem ucieka na ${pl(3 - on('feral'), 'turn')}.` : ''}`,
    ],
    pot: ['health_potion', () => 'Eliksir', () => 'Przywraca 6 zdrowia. Zużywa jeden eliksir.'],
    wait: ['hourglass', () => 'Czekaj', () => 'Pomijasz turę. Niech wróg podejdzie, a wtedy uderz pierwsza.'],
  });
  const BNPL = {
    heart: ['Ciepłe serce', '+3 zdrowia'],
    claws: ['Ostre pazury', '+1 obrażenie dla Wąsika'],
    haste: ['Szybkie zaklęcia', 'Zaklęcia ładują się o turę szybciej'],
    thorns: ['Ciernista sukienka', 'Kto cię uderzy, traci 1 zdrowia'],
    harvest: ['Żniwa', 'Co trzecie zwycięstwo leczy 1 zdrowia'],
    ward: ['Amulet', 'Co czwarty cios nie robi krzywdy'],
    hearth: ['Ogień domowy', 'Płomień leczy cię też o 1', 'Płomień trafia 2 wrogów i leczy cię o 1 za każdego'],
    hell: [
      'Dziki ogień',
      'Płomień podpala wroga: 1 obrażenie na turę przez 4 tury',
      'Ogień pali za 2 na turę i przeskakuje dalej, gdy płonący wróg zginie',
    ],
    safe: ['Bezpieczny krok', 'Zamiana daje ci tarczę, która zatrzymuje następny cios', 'Zamiana leczy cię też o 1'],
    trade: [
      'Podstępna zamiana',
      'Zamieniasz się miejscami z najbliższym wrogiem zamiast z Wąsikiem: 4 obrażenia i 2 tury ogłuszenia',
      '7 obrażeń, a wszystko obok niego też jest ogłuszone',
    ],
    loyal: [
      'Wierny kot',
      'Po Kocimiętce Wąsik jest odważny przez 5 tur i atakuje wszystko',
      'Odważny przez 8 tur, a jego zwycięstwa leczą cię wtedy o 1',
    ],
    feral: [
      'Dziki kot',
      'Kocimiętka zadaje podwójne obrażenia, potem Wąsik ucieka na 2 tury',
      'Kocimiętka trafia też wszystko wokół celu, a Wąsik wraca po 1 turze',
    ],
    clean: [
      'Czyste zamiatanie',
      'Co czwarte uderzenie miotłą ogłusza wroga na 2 tury. Bossowie dostają zamiast tego 2 obrażenia więcej',
      'Co trzecie uderzenie miotłą',
    ],
    blood: [
      'Bojowa miotła',
      'Każdy potwór pokonany miotłą sprawia, że bije o 1 mocniej, najwyżej +3. Rana odbiera 1',
      'Najwyżej +5, a rany niczego nie odbierają',
    ],
  };
  for (const k in BNPL) BN[k] = [BN[k][0], ...BNPL[k]];
  const PKPL = {
    hat: ['Solidny kapelusz Mamy', '+2 zdrowia'],
    broom: ['Okuta miotła Nany', '+1 obrażenie miotły'],
    claws: ['Kocia siłownia', '+1 obrażenie dla Wąsika'],
    flask: ['Eliksiry lecznicze Mamy', '+1 eliksir na start'],
    treats: ['Przysmaki', 'Wąsik rzadziej drzemie'],
    moon: ['Światło księżyca', 'Płomień ładuje się o turę szybciej'],
    memory: ['Wykute na pamięć', 'Zaczynasz z losową umiejętnością'],
    choice: ['Większy wybór', 'Wybierasz z 4 umiejętności zamiast z 3'],
  };
  for (const k in PKPL) PK[k] = [PK[k][0], ...PKPL[k]];
  put(MEM, [
    [
      'Liścik od Grymasa',
      'Do bossa przykleiła się etykieta od dżemu, z tyłu zapisana wielkimi, krzywymi literami: „GRIMBLE TU BYŁ. GRIMBLE SIĘ NUDZI. GRIMBLE CHCE SIĘ BAWIĆ.” Pod spodem malutki rysunek słoika ze smutną buźką.',
    ],
    [
      'Rysunek kredkami',
      'Wśród bałaganu leży rysunek fioletową kredką. Trzy wiedźmy i czarny kot siedzą przy kuchennym stole. Na samym końcu stołu, dużo mniejszy, fioletowy kleks w czapeczce urodzinowej. Pod spodem: „JA TEŻ?”',
    ],
    [
      'Etykieta ze słoika',
      'Znajdujesz dolną połowę rozbitego słoika. Etykieta, okrągłym pismem dużo młodszej Nany: „GRIMBLE. Mój błąd. Zrobiłam go w dziesiąte urodziny i nie umiałam odczarować. Przepraszam, maleńki. Słoik na razie.” „Na razie” jest podkreślone dwa razy.',
    ],
  ]);
  Object.assign(TROPHY, {
    baron:
      'Baron Szafiński zamyka się ze skrzypnięciem i westchnieniem. W środku, na aksamitnej poduszce, leży Legendarna Zaginiona Skarpetka. Oddaje ci ją w miniaturowej szafie. „Zwróć ją Nanie. Z wyrazami szacunku.”',
    slime_king:
      'Król Trzęsibrzuch upuszcza malutką koronę i przyjaznego glucika. Glucik wraca z tobą do domu w słoiku po dżemie.',
    spider_queen:
      'Królowa Silka daje ci zasłonę, „w zamian za te, po których deptałaś”. Jest piękna. I odrobinę się klei.',
    skeleton_king: 'Król Kościotrzask oddaje kapcie Nany. „Niech je sobie weźmie. Uwierają.”',
    patchwork:
      'Profesor Łatka kurczy się z powrotem do małego, lekko przypalonego misia. Zabierasz go do domu. Chyba mu ulżyło.',
    mother_fluff:
      'Matka Kłębuszka kurczy się do małej, zaspanej kulki kurzu z kokardą. „No dobrze. Zamieszkam pod WASZYM stołem. Tam nikt nie zamiata.” Wraca z tobą do domu w kieszeni.',
    lady_grey:
      'Lady Earl Grey wreszcie stygnie. „Może rodzinny stół by mi odpowiadał” – mówi. Sir Czajnik zgłasza się do gotowania wody. Oboje wracają z tobą do domu.',
  });
  Object.assign(BOSSTALK, {
    looking_glass: [
      'Wysokie złote lustro obraca się w twoją stronę. „Lustereczko, powiedz przecie…” – zaczyna Pani Zwierciadło. „Ach, nieważne. To oczywiste, że ja.”',
      '„Przecież ty nawet nie jesteś osobą” – mówisz.',
      '„Zazdrość, kochanie, jest okropnie nietwarzowa.” Na jej ramie siadają dwa ogniki, niebieski i zielony. Z lustra wychodzi twoje odbicie i macha.',
    ],
    baron: [
      'Na końcu sali skrzypi ogromna stara szafa. Błyska monokl. „Każda zaginiona skarpetka należy do mnie!” – grzmi Baron Szafiński.',
      '„Nawet wełniane skarpety Nany?” – pytasz.',
      '„ZWŁASZCZA te.” Wąsik dostrzega na górnej półce podejrzanie znajomą skarpetkę.',
    ],
    slime_king: [
      '„STAĆ!” woła Król Trzęsibrzuch. „Pokłoń się władcy Lepkiego Królestwa!”',
      '„To słoik po dżemie” – mówisz.',
      '„To KRÓLEWSKI słoik.” Za nim mały glut imieniem Kevin kiwa głową bardzo poważnie.',
    ],
    spider_queen: [
      '„Wiesz, ile czasu robiłam te zasłony?” pyta Królowa Silka.',
      '„Są bardzo ładne” – mówisz.',
      '„Dziękuję. Zaatakuję cię odrobinę mniej entuzjastycznie.”',
    ],
    skeleton_king: [
      '„Wszystko, co zginęło w tym domu, należy do mnie!” woła Król Kościotrzask. „Parasole! Klucze! Lewe skarpetki!”',
      'Patrzysz na jego stopy. „Czy to kapcie Nany?”',
      '„...Znalezione, nie kradzione.”',
    ],
    patchwork: [
      '„Ach, gość!” mówi Profesor Łatka i poprawia guzik, który ma zamiast oka. „Jestem Eksperymentem Czterdzieści Dwa. A także Siedem. A także Dziewiętnaście.”',
      '„Kto cię zrobił?”',
      '„Kilka osób, wszystkie młode i wszystkie miały potem kłopoty.” Strzela szwami jak palcami. „Zaczynamy?”',
    ],
    mother_fluff: [
      'Spod łóżka wyczołguje się coś wielkiego i szarego. Ma kokardę. „Kto”, pyta Matka Kłębuszka, „tu ODKURZAŁ?”',
      '„Mama. W soboty” – mówisz.',
      '„To niech wie, że moje dzieci i ja zamieszkamy przy jej kostkach. Wszyscy. Na zawsze.” Nadyma się do podwójnej wielkości.',
    ],
    lady_grey: [
      'Na końcu bardzo długiego stołu siedzi niebieski porcelanowy imbryk. „Spóźniłaś się” – mówi Lady Earl Grey. „Herbata parzy się od pięćdziesięciu lat.”',
      'U jej boku z brzękiem staje na baczność mały miedziany czajnik w przyłbicy. „Sir Czajnik, do usług, milady!”',
      '„Usiądź, mała wiedźmo. I uważaj na gorące kawałki.”',
    ],
    grimble: [
      'Mały fioletowy kształt siedzi na Rodzinnej Księdze jak kura na jajku. „Znalazłaś mnie!” mówi Grymas. „Nikt mnie nigdy nie znajduje. Nikt nawet nie SZUKA.”',
      '„Ukradłeś naszą księgę” – mówisz.',
      '„POŻYCZYŁEM. Siedziałem w słoiku pięćdziesiąt lat. Wiesz, jak nudno jest w słoiku?” Robi bardzo wielkie oczy. „Pobaw się ze mną!”',
    ],
  });
  put(PAGES, [
    [
      'Pierwsze zaklęcie Małej Wiedźmy',
      'Kredką: „ZAPAL ŚFIECE.” Pod spodem starannym pismem Mamy: „Świeca zapalona. Zasłony też. Obiecujący początek. Koc gaśniczy trzymamy odtąd w kuchni.”',
    ],
    [
      'Leczniczy eliksir Mamy',
      'Trzy krople rosy, gałązka mięty, łyżka miodu i „dobre słowo, wypowiedziane na głos podczas mieszania”. Na marginesie: „Dobre słowo nie jest opcjonalne, Elisabeth.”',
    ],
    [
      'Pierwszy magiczny kot',
      'Dawno temu pierwsza wiedźma w rodzinie znalazła w burzy czarnego kociaka. Usiadł na jej księdze zaklęć i nie chciał zejść. Uznała, że w ten sposób pomaga. Każdy kot od tamtej pory się z tym zgadza.',
    ],
    [
      'Tajny dżem śliwkowy Nany',
      'Śliwki, cukier, szczypta cynamonu, a podczas mieszania trzeba śpiewać. „Dżem lepiej tężeje, kiedy zna melodię.” Piosenka jest zapisana niżej. Ma jedenaście zwrotek. Dziewięć jest o kotach.',
    ],
    [
      'Zakazane zaklęcie',
      'ZAKLĘCIE TWORZENIA CZEGOŚ Z NICZEGO. Nie próbuj tego. Strona to głównie ślady przypaleń i jeden mały, fioletowy odcisk łapki.',
    ],
    [
      'Dzieciństwo Mamy',
      'Rysunek Beatrycze, lat osiem: Nana, bardzo wysoka, z parą buchającą z uszu. Podpis: „Mama, kiedy powiększyłam piwnicę.” Potem, lat dziewięć: „Mama, kiedy powiększyłam ją ZNOWU.”',
    ],
    [
      'Eksperyment Nany',
      'Annabelle, lat dziesięć: „Dziś spróbowałam zakazanego zaklęcia. Coś wyszło. Jest małe, fioletowe i chichocze. Zjadło mój tort urodzinowy, a potem pracę domową. Dałam mu na imię Grymas.”',
    ],
    [
      'Skąd się wziął Grymas',
      'Annabelle, tydzień później: „Grymas nie jest zły, tylko się nudzi, a tyle magii w takim małym stworzeniu zawsze broi. Mama mówi, że musi iść do słoika, dopóki nie dorosnę na tyle, żeby się nim zająć.” Długa przerwa. Potem dorosłym pismem: „Nigdy po niego nie wróciłam.”',
    ],
    [
      'Sekret dziewięciu żyć',
      'Bardzo starym atramentem: „Kot wiedźmy ma dziewięć żyć po to, żeby mógł je oddawać. Oddaje je tylko komuś, kogo sam wybrał.” Obok odbito ubłoconą łapkę. Bardzo przypomina łapkę Wąsika.',
    ],
  ]);
  put(DEATH, [
    'Krąg zielonych iskier, obłoczek kociej sierści i jesteś z powrotem w kuchni. Wąsik udaje, że wcale cię nie uratował.',
    'Wąsik liczy pozostałe życia na pazurach. Wzdycha i idzie do miski.',
    'Mama, nie odrywając wzroku od kociołka: „Elisabeth. Czemu masz żabę w kapeluszu?” Pauza. „Właściwie nie. Nie chcę wiedzieć.”',
    'Lądujesz na kuchennej podłodze z cichym pacnięciem. Nana bez słowa podaje ci herbatę. Bardzo się stara nie patrzeć na drzwi do piwnicy.',
    '„Miau” – mówi Wąsik. Brzmi to bardzo jak „uważaj”.',
    'Mama: „Elisabeth! Co ci mówiłam o piwnicy?” A potem, dużo ciszej: „...I czemu twój kapelusz dymi?”',
    'Wąsik przykrył cię kocykiem. To jego kocyk. Jest na nim mnóstwo sierści.',
    'Nana: „Piwnica? Och, nie byłam tam od lat.” Mówi to bardzo szybko i wychodzi z pokoju.',
  ]);
  const TRPL = {
    looking_glass:
      'Próżne Lusterko. Nana zapytała je kiedyś, kto jest najpiękniejszą wiedźmą na świecie. Niestety, wzięło to pytanie do siebie.',
    baron:
      'Legendarna Zaginiona Skarpetka we własnej miniaturowej szafie. Każda pralka jest niewinna: za zaginionymi skarpetkami od zawsze stał Baron.',
    slime_king: 'Przyjazny mały glut, prezent od Króla Trzęsibrzucha. Mieszka w słoiku po dżemie i ma na imię Kevin.',
    spider_queen: 'Zasłona Królowej Silki, zawieszona w oknie. Wciąż odrobinę się klei.',
    skeleton_king: 'Kapcie Nany, odzyskane od Króla Kościotrzaska. Nana mówi, że teraz uwierają.',
    patchwork: 'Profesor Łatka, znów wielkości misia, siedzi na krześle i wszystkiego pilnuje.',
    mother_fluff: 'Matka Kłębuszka, teraz mała i zaspana, mieszka pod kuchennym stołem. Nikomu nie wolno tam zamiatać.',
    lady_grey:
      'Lady Earl Grey nalewa teraz herbatę przy rodzinnym stole. Sir Czajnik gotuje wodę i jest z tego bardzo dumny.',
    grimble: '',
  };
  GRIM.family[4] =
    'Mały fioletowy kot o świecących oczach, zwinięty obok koszyka Wąsika. Wąsik udaje, że wcale nie zrobił mu miejsca.';
  GRIM.little[4] = 'Grymas, na krześle, na którym nikt inny nie siada. Pod odpowiednim nadzorem.';
  GRIM.wise[4] = 'Grymas, Strażnik Piwnicy, przy drzwiach do piwnicy z niedzielnym raportem. To głównie o myszach.';
  for (const k in TRPL) TROPHIES[k][4] = TRPL[k];
  const SPPL = {
    dog: 'Legowisko Daffinka',
    door: 'Drzwi do piwnicy',
    mama: 'Mama Wiedźma',
    nana: 'Nana Wiedźma',
    basket: 'Koszyk Wąsika',
    grimoire: 'Rodzinna Księga',
    shelf: 'Regał z książkami',
    trophies: 'Półka z trofeami',
    fire: 'Kominek',
    table: 'Kuchenny stół',
  };
  for (const k in SPPL) SPOTS[k][0] = SPPL[k];
  Object.assign(RL, {
    hunter: [
      'sword',
      'Łowca',
      [
        'Nigdy się nie boi: atakuje też duże potwory i bossów.',
        'Nigdy się nie boi, atakuje nawet bossów i widzi zdobycz z daleka.',
        'Nigdy się nie boi, atakuje nawet bossów, widzi dalej i drapie o 1 mocniej.',
      ],
    ],
    thief: [
      'gold_pouch',
      'Złodziej',
      [
        'Kradnie 1 dodatkową monetę z każdego pokonanego potwora i 2 na każdym nowym piętrze.',
        'Kradnie 2 dodatkowe monety z każdego pokonanego potwora i 4 na każdym nowym piętrze.',
        'Kradnie 2 dodatkowe monety z każdego pokonanego potwora, 6 na każdym nowym piętrze, a czasem eliksir.',
      ],
    ],
    lazy: [
      'cat_sleeping',
      'Leniuch',
      [4, 6, 8].map(
        n => `Częściej drzemie, ale gdy śpi, leczy cię o 1 zdrowia na turę, gdziekolwiek jest. Do ${n} na piętro.`,
      ),
    ],
  });
  put(MAMA, [
    '„Najpierw tarcze, potem bohaterstwo. Taka jest zasada. Sama ją wymyśliłam, więc jest dobra.”',
    '„Elisabeth! Co ci mówiłam o chodzeniu do piwnicy?” Westchnienie. „No dobrze. Weź przynajmniej porządny kapelusz.”',
    '„Powiedz mi, że to nie jest kolejna żaba.”',
    '„Nigdy nie sprawiałam tylu kłopotów co ty.” Nana od kominka, bardzo głośno: „HA.”',
    '„Zaklęcie jest jak zupa. Mieszaj spokojnie i nigdy nie pozwalaj pomagać kotu.”',
  ]);
  put(NANA, [
    '„Och, piwnica? Nie byłam tam od lat.” Mówi to bardzo szybko.',
    '„Technicznie rzecz biorąc, to nie był wybuch. To była entuzjastyczna przemiana.”',
    '„Jak spotkasz szkielet w moich kapciach, powiedz mu, że chcę je z powrotem.”',
    '„Dżem lepiej tężeje, kiedy zna melodię. Wiedźmy też.”',
    '„Najlepsze zaklęcia to głównie wypadki, które ktoś zapisał.”',
  ]);
  Object.assign(NANAT, {
    looking_glass:
      '„Wyniosłam to lustro do piwnicy, kiedy powiedziało, że mój dżem śliwkowy jest ‚trochę przesadzony’. Miało rację. Nigdy mu tego nie wybaczyłam.”',
    baron:
      '„Baron? Mamy umowę: on zatrzymuje jedną skarpetkę z każdej pary, a winę bierze pralka. Chyba będę musiała ją renegocjować.”',
    skeleton_king: '„Kościotrzask? Och, przemiły gość. Wciąż wisi mi trzy słoiki truskawkowego.”',
    spider_queen: '„Silka zrobiła te zasłony? Zawsze miała oko do koronek. I do kostek.”',
    patchwork: '„Profesor Łatka! Ja mu przyszyłam lewe ucho. Twoja mama guzik. O śrubie nie rozmawiamy.”',
    slime_king: '„Trzęsibrzuch jest teraz królem? Był łyżką dżemu, która kichnęła. Brawo on.”',
    mother_fluff:
      '„Matka Kłębuszka? Co wiosnę przez pięćdziesiąt lat zamiatałam ją pod wielkie łóżko. Urosła. Trzeba było użyć odkurzacza.”',
    lady_grey:
      '„Earl Grey to był najlepszy imbryk mojej babci. Obraziła się i wyszła, kiedy ktoś zrobił herbatę z torebki. To byłam ja. Miałam dziewięć lat.”',
  });
  put(PETS, [
    'Wąsik pozwala na dokładnie jedno pogłaskanie, potem delikatnie cię gryzie. To czułość.',
    'Wąsik mruczy jak mały silniczek. Prosi o odnotowanie, że wcale o to nie prosił.',
    'Wąsik przewraca się na plecy i pokazuje brzuszek. To pułapka. Wiesz, że to pułapka. I tak to robisz.',
    'Wąsik patrzy na drzwi do piwnicy, potem na ciebie. „Miau.” Brzmi jak „znowu?”.',
    'Wąsik ugniata ci kolano, uznaje, że jest za kościste, i odchodzi.',
  ]);
  put(STORIES, [
    [
      0,
      'Trzy zasady',
      'Nana spisała zasady domu w roku, w którym urodziła się Mama. Zasada trzecia brzmiała kiedyś „Nigdy nie schodź do piwnicy”. Mama dopisała „bez pozwolenia”, kiedy miała dziesięć lat, kredką, i nikt nie odważył się tego zmazać.',
    ],
    [
      2,
      'Pierwszy kot',
      'Każda wiedźma w rodzinie miała czarnego kota. Nana mówi, że to koty wybierają wiedźmy, a nie odwrotnie. Wąsik wybrał ciebie we wtorek, z wnętrza czajnika.',
    ],
    [
      4,
      'Inne życia Wąsika',
      'Nikt nie wie, ile żyć Wąsik już wydał. Nana mówi, że jedno poszło na drabinę, jedno na bardzo wysoką szafę, a jedno, w tajemniczych okolicznościach, na ogórka. Nigdy nie wyjaśnił sprawy ogórka.',
    ],
    [
      6,
      'Nana w wieku dziesięciu lat',
      'Nana nie lubi rozmawiać o swoich dziesiątych urodzinach. Jeśli zapytasz, robi herbatę. Dużo herbaty.',
    ],
    [
      8,
      'Słoik Grymasa',
      'Późno w nocy znajdujesz Nanę przy pustej półce, na której stał stary słoik. „Pięćdziesiąt lat” – mówi. „Zawsze chciałam po niego wrócić.”',
    ],
    [
      9,
      'Wszystkie trzy',
      'Mama mówi, że Księga nie jest skończona. Każda wiedźma w rodzinie dopisuje stronę. Podaje ci pióro. „Twoja kolej. Tym razem bez błędów.”',
    ],
  ]);
  Object.assign(ENDN, {
    little: 'Dobra Wiedźma',
    mighty: 'Potężna Wiedźma',
    wise: 'Mądra Wiedźma',
    family: 'Podarowane życie',
  });
  Object.assign(EV, {
    merchant: [
      'Pim, wędrowny kupiec',
      '„Lokalizacja, lokalizacja, lokalizacja” – mówi Pim, siedząc na schodach magicznej piwnicy. „Żadnej konkurencji. Klientów też nie, ale zawsze.” Płacisz tymi samymi monetami co za ulepszenia w kuchni.',
    ],
    wizard: [
      'Bartłomiej Prawie Mądry',
      '„Ach! Właśnie sprzątałem.” Wcale nie sprząta. Zasnął na stercie magicznych rzeczy. „Weź jedną. Jedną! Jestem hojny, ale to nie sklep.”',
    ],
    ghost: [
      'Gerald, duch',
      '„Uuu” – mówi Gerald. „Przepraszam. Nawyk. Wynajmowałem kiedyś pokój na górze. Twoja Nana wciąż wisi mi słoik śliwkowego.” Chętnie pomoże. Jego pomoc jest trochę chłodna.',
    ],
    raven: [
      'Pani Pióro, kruczyca',
      'Mierzy cię wzrokiem od stóp do głów i notuje coś w malutkim notesiku. Masz wrażenie, że to ocena w skali od jednego do dziesięciu.',
    ],
    knight: [
      'Zagubiony rycerz',
      'Bardzo mały rycerz w bardzo dużej zbroi trzyma mapę do góry nogami. „Nie lękaj się, młoda wiedźmo! Wiem dokładnie, gdzie jesteśmy.” Nie wie. U pasa ma otwieracz do konserw, żeby wyjść ze zbroi.',
    ],
    bard: [
      'Rózia Bardka',
      'Wesoła pani w zielonym kapeluszu z piórem stroi lutnię. „Piszę piosenki o tutejszych bossach. Nie znoszą ich. Chcesz jedną?”',
    ],
    fortune: [
      'Madame Opaline',
      'Starsza pani w fioletowym szalu wpatruje się w kryształową kulę. „Widzę... kota. Czarnego kota. Stoi za tobą.” Stoi.',
    ],
    smith: [
      'Bjorn Kowal',
      'Duży brodaty mężczyzna w skórzanym fartuchu. W jednej ręce młot, w drugiej druty. „Miotły albo robótki. W obu jestem dobry.”',
    ],
    tortoise: [
      'Profesor Skorupka',
      'Żółw w okrągłych okularach, ze stosem książek na skorupie. „Ach, czytelniczka. Opowiem ci o... o... o...” Mruga powoli.',
    ],
  });
  Object.assign(GOT, {
    potion: 'Z kryształowej kuli wyskakuje eliksir.',
    coins: 'Z kryształowej kuli wytacza się 15 monet.',
    fish: 'Ryba! Wąsik będzie odważny na następnym piętrze.',
  });
  Object.assign(OPT, {
    trinket: o => [
      T[o.t][0],
      o.knit ? `Zrobione dla ciebie na drutach: ${T[o.t][1]}` : T[o.t][1],
      `<em class="slot">${slotOf(o.t) === 'active' ? 'Do użycia' : 'Do noszenia'}</em>${T[o.t][2]}.${G[slotOf(o.t)] ? ` Zastępuje: ${T[G[slotOf(o.t)]][1]}.` : ''}`,
    ],
    potion: () => ['health_potion', 'Eliksir', 'Jeszcze jeden eliksir do torby.'],
    fish: () => ['fish', 'Świeża ryba', 'Wąsik zaczyna następne piętro odważny przez 20 tur.'],
    skill: o => [o.s[0], BN[o.s[0]][1], tag(o.s[0]) + btext(o.s[0]) + '. Działa do końca tej wyprawy.'],
    trade: o => [
      o.s[0],
      `Zamień zaklęcie: ${BN[o.s[0]][1]}`,
      `${tag(o.s[0])}${btext(o.s[0])}. Zapominasz${on(o.give) > 1 ? ' jeden poziom' : ''}: ${BN[o.give][1]}.`,
    ],
    gift: o => [
      'friendly_ghost',
      'Przyjmij prezent',
      `Tracisz 3 punkty maksymalnego zdrowia, a zyskujesz: ${o.s.map(k => `${BN[k][1]} (${btext(k)})`).join(' i ')}.`,
    ],
    rest: () => [
      'healing',
      'Posiedź chwilę z Geraldem',
      'Odzyskujesz całe zdrowie. Gerald opowiada ci o swoich kolanach.',
    ],
    scout: () => ['raven', 'Wyślij kruczycę przodem', 'Następny boss zaczyna z 25% mniejszym zdrowiem.'],
    feather: () => [
      'quill',
      'Wymień eliksir na pióro',
      '+1 obrażenie miotły do końca tej wyprawy. Kosztuje 1 eliksir.',
    ],
    helmet: () => [
      'knight_act',
      'Pożycz jego zapasowy hełm',
      'Każde z 3 następnych pięter zaczynasz z tarczą, która zatrzymuje jeden cios. Pachnie zupą.',
    ],
    map: o => [
      G.event.k === 'knight' ? 'knight' : 'fortune',
      G.event.k === 'knight' ? 'Zapytaj o drogę' : 'Zajrzyj w kryształową kulę',
      o.done
        ? `Następne pokoje: <b>${nextRooms().join(', ') || 'teraz już tylko Grymas'}</b>.${G.event.k === 'knight' ? ' „A schody są po lewej.” Nie są.' : ''}`
        : 'Dowiedz się, jakie pokoje będą dalej.',
    ],
    song: () => [
      'bard_act',
      'Lecznicza piosenka',
      'Odzyskujesz 5 zdrowia. Piosenka jest o tobie. Rymuje „Elisabeth” z „kotlet”. Mimo to działa.',
    ],
    ballad: () => [
      'bard',
      'Smutna ballada o następnym bossie',
      'Bardka idzie przodem i mu ją śpiewa. Następny boss zaczyna walkę, pociągając nosem: 3 tury ogłuszenia.',
    ],
    gamble: o => [
      'fortune_act',
      'Zapłać za wróżbę',
      o.done
        ? o.got === 'skill'
          ? `Kula pokazuje ci zaklęcie. Uczysz się: <b>${BN[o.s2][1]}</b>.`
          : GOT[o.got]
        : 'Eliksir, ryba, 15 monet albo nowa umiejętność. Nikt nie wie co, a już najmniej Madame Opaline.',
    ],
    sharpen: () => [
      'smith_act',
      'Naostrz miotłę',
      '+1 obrażenie miotły do końca tej wyprawy. „Włosie ze stali. No, z włosia. Ale ostre.”',
    ],
    study: o => [
      'tortoise',
      `Uczcie się razem: ${BN[o.s[0]][1]}`,
      `${tag(o.s[0])}${btext(o.s[0])}. Trwa to tak długo, że Wąsik przesypia pierwsze 6 tur następnego piętra.`,
    ],
    nap: () => [
      'tortoise_act',
      'Utnij sobie z nim drzemkę',
      'Budzisz się w lepszej formie: 2 zdrowia więcej do końca tej próby. Wąsik się dołącza: wasza więź rośnie o 2.',
    ],
  });
  Object.assign(END, {
    little: [
      'Dobra Wiedźma',
      [
        'Nie walczysz z Grymasem. Siadasz obok niego na podłodze, tak jak Mama siada przy tobie, kiedy jest ci smutno, i czekasz.',
        'Po chwili przestaje migotać. „Nikt nigdy na mnie nie czeka” – mówi bardzo cicho. Wyciągasz rękę. „Chodź na górę. Jest herbata, jest ciasto i nikt cię nie zamknie w słoiku.”',
        'Na górze Nana patrzy na niego tylko raz i dostawia talerzyk. Mama wzdycha i przynosi czwartą poduszkę. Grymas je pierwsze ciasto od pięćdziesięciu lat i podpala tylko jedną serwetkę. Wąsik pozwala mu siedzieć na krześle obok swojego. Tylko ten jeden raz. Codziennie.',
      ],
    ],
    mighty: [
      'Potężna Wiedźma',
      [
        'Grymas rzuca każdą sztuczkę, jaką zna. Ty rzucasz większe. Serce pod Domem drży, świece gasną, a kiedy dym opada, Grymas jest bardzo mały i bardzo zdziwiony.',
        'Podnosisz z podłogi stary słoik po dżemie, ten, z którego wyskoczył, i wkładasz go z powrotem. Wieczko klika. Grymas przyciska nos do szkła i już nie chichocze.',
        'Na górze Księga wraca na swoją półkę, a słoik na najwyższą, gdzie stał przez pięćdziesiąt lat. Mama mówi, że byłaś bardzo dzielna. Nana nic nie mówi. Późno w nocy Wąsik siada pod półką i długo patrzy w górę, na słoik.',
      ],
    ],
    wise: [
      'Mądra Wiedźma',
      [
        'W połowie zaklęcia przerywasz. Grymas nie atakuje. On się popisuje. Przesiedział pięćdziesiąt lat sam w słoiku i chce tylko mieć coś do roboty.',
        '„Ktoś musi pilnować tej piwnicy” – mówisz. „Ktoś, kto zna każdy pokój. Kto będzie je nocą przestawiał, trzymał potwory w ryzach i dawał nam znać, gdy wlezie tu coś dziwnego.” Grymas wypina pierś tak bardzo, że prawie się przewraca.',
        'Od tej pory jest Strażnikiem Piwnicy. Co noc przestawia pokoje i dlatego piwnica nigdy nie jest taka sama. W niedziele przychodzi na herbatę, prawie punktualnie, z raportem, o który nikt nie prosił. Wąsik go sprawdza. To głównie o myszach.',
      ],
    ],
    family: [
      'Podarowane życie',
      [
        'Ze wszystkimi dziewięcioma stronami Księga opowiada całą historię: zaklęcie Nany, błąd Nany i małe stworzenie zrobione z samej magii. Magia umie chichotać, pożyczać i psuć. Nie umie zostać. Grymas już zaczyna blednąć.',
        'Wąsik mija cię, siada przed Grymasem i długo mu się przygląda. Potem dotyka nosem jego nosa. Iskra, mruczenie i na podłodze siedzi mały fioletowy kotek o świecących oczach, bardzo zdziwiony, że ma łapy.',
        '„Kot wiedźmy ma dziewięć żyć po to, żeby mógł je oddawać” – szepcze Nana. „Tylko komuś, kogo sam wybrał.” Na górze nastawia się czajnik i cała rodzina ściska się przy stole, z nowym małym kotem pośrodku. Wąsik ma teraz młodszego brata. Udaje, że go to nie obchodzi, i co wieczór myje kotkowi uszy.',
      ],
    ],
  });

  const SHORT = {
    socks: 'Skarpety',
    boots: 'Kalosze',
    slippers: 'Kapcie',
    bell: 'Dzwonek',
    cosy: 'Czapka',
    cheese: 'Ser',
    glasses: 'Okulary',
    letter: 'List',
    watch: 'Zegarek',
    globe: 'Kula',
    cocoa: 'Kakao',
    turnip: 'Różdżka',
    opener: 'Otwieracz',
    mitts: 'Rękawice',
    duster: 'Miotełka',
  };
  Object.assign(L, {
    help: 'Jak grać',
    helpShort: 'Pomoc',
    other: 'English',
    otherAria: 'Switch the game to English (zmień język na angielski)',
    snd: ['Cisza', 'Dźwięki', 'Muzyka'],
    sndAria: ['Dźwięk wyłączony', 'Same dźwięki, bez muzyki', 'Muzyka i dźwięki'],
    board: 'Plansza gry. Strzałki: ruch, 1 do 3: zaklęcia, 4: eliksir, spacja: czekaj.',
    health: (h, m) => 'Zdrowie ' + h + ' / ' + m,
    home: 'Dom',
    floor: (n, daily) => (daily ? 'Dzienna · ' : '') + 'Piętro ' + n + ' / ' + LAST,
    livesLeft: n => 'Wąsikowi zostało ' + pl(n, 'life'),
    kitchenRm: '<b>Kuchnia</b> · ciepło i bezpiecznie',
    storm: n => ` · piorun za ${pl(n, 'turn')}`,
    clock: n => ` · zegary wybiją za ${pl(n, 'turn')}`,
    short: { fire: 'Płomień', swap: 'Zamiana', nip: 'Kocimiętka', pot: 'Eliksir', wait: 'Czekaj', empty: 'Pusto' },
    itemShort: t => SHORT[t] || T[t][1],
    space: 'Spacja',
    goal: d => `Dojdź do schodów. Wejdź we wroga, żeby uderzyć go miotłą za <b>${d}</b>.`,
    yourSpells: 'Twoje zaklęcia',
    nothingWorn: '<b>Nic do noszenia</b><br>Rozejrzyj się po piwnicy za czymś o specjalnej mocy.',
    newTip: 'Nowość:',
    tutTip: 'Wskazówka:',
    atHome: 'W domu',
    onFloor: 'Na tym piętrze',
    catName: 'Wąsik',
    whiskers: r => 'Wąsik' + (r ? ' ' + RL[r][1] : ''),
    basket: n => `leży w koszyku i udaje, że wcale na ciebie nie czeka. Zostało mu ${pl(n, 'life')}.`,
    brave: n => ` <b>Odważny</b> przez ${pl(n, 'turn')}.`,
    hitsFor: n => `Bije za <b>${n}</b>. `,
    catPlan: (c, big, pr) =>
      c.away
        ? `się obraził i wróci za ${pl(c.away, 'turn')}. Kocimiętka przywoła go od razu.`
        : c.plan === 'sleep'
          ? `śpi jeszcze ${pl(c.nap, 'turn')}. ${role(G, 'lazy') ? (G.purr < 2 + 2 * role(G, 'lazy') ? `Śpiąc, leczy cię (na tym piętrze jeszcze ${2 + 2 * role(G, 'lazy') - G.purr}). ` : 'Na tym piętrze już cię nie podleczy. ') : ''}Zamiana albo Kocimiętka go obudzi.`
          : c.plan === 'hide'
            ? `widzi coś dużego${big ? ` (${pn(big.k)})` : ''} i trzyma się z daleka. Kocimiętka i tak każe mu zaatakować.`
            : c.plan === 'hunt' && pr
              ? pr.down
                ? 'skrada się do kości, żeby jedną ukraść.'
                : `poluje na ${pa(pr.k)} i podrapie za <b>${pawDmg(G)}</b>.`
              : 'idzie za tobą. W pobliżu nie ma małej zdobyczy.',
    yourSkills: 'Twoje umiejętności',
    charmsN: n => `Uroki ${n}`,
    hexesN: n => `Klątwy ${n}`,
    tagShort: k => `${kind(k) === 'charm' ? 'Urok' : 'Klątwa'} ${BASEG[BASE[k]]}`,
    level2: ', poziom 2',
    zzz: 'zzz',
    eep: 'ups',
    stunned: 'ogłuszenie',
    wet: 'Za mokro!',
    hot: 'Za gorąco!',
    broomName: () => (on('clean') ? 'Czyste zamiatanie' : on('blood') ? 'Bojowa miotła' : 'Miotła'),
    broomText: () =>
      `Wejdź we wroga, żeby uderzyć go za <b>${broomDmg(G)}</b>.${on('clean') ? ` Co ${on('clean') > 1 ? 'trzecie' : 'czwarte'} uderzenie ogłusza na 2 tury (bossowie dostają zamiast tego 2 obrażenia więcej).` : ''}${on('blood') ? ` Każdy pokonany nią potwór dodaje 1 obrażenie, najwyżej +${on('blood') > 1 ? 5 : 3}. ${on('blood') > 1 ? 'Rany niczego nie odbierają.' : 'Każda rana odbiera 1.'}` : ''}`,
    why: k =>
      k === 'wait'
        ? 'Zawsze gotowe'
        : k === 'item' && !G.active
          ? 'Pusto'
          : k === 'item' && !G.cd.item && !canCast(G, k)
            ? G.active === 'cocoa'
              ? 'Zdrowie pełne'
              : G.active === 'watch'
                ? 'Nie ma jeszcze czego cofać'
                : 'Żaden potwór w zasięgu'
            : k === 'pot'
              ? G.pot
                ? G.hp < G.max
                  ? `Masz ${G.pot}`
                  : `Masz ${G.pot}, zdrowie pełne`
                : 'Brak'
              : G.cd[k]
                ? `Gotowe za ${pl(G.cd[k], 'turn')}`
                : canCast(G, k)
                  ? 'Gotowe'
                  : k === 'fire'
                    ? 'Brak wroga w zasięgu'
                    : k === 'swap'
                      ? 'Wąsika nie ma'
                      : 'Brak wroga do ataku',
    LOOK: 'Wskaż coś na planszy, żeby zobaczyć, co to jest.',
    lookAlly: f => `<b>${nm(f.k)}, nowy przyjaciel.</b> Walczy po twojej stronie jeszcze ${pl(f.ally, 'turn')}.`,
    lookBook: '<b>Książka.</b> Zwykła stara książka, leży sobie na podłodze...',
    lookFoe: f => `<b>${nm(f.k)}, zdrowie ${f.hp} z ${f.max}.</b> ${NAMES[f.k][1]}`,
    lookBones: n => `<b>Kości.</b> Szkielet wstanie za ${pl(n, 'turn')}. Wejdź tu, żeby go powstrzymać.`,
    lookCat: '<b>Wąsik.</b> Wejdź w niego, żeby zamienić się miejscami i go obudzić.',
    lookLit: '<b>Zapalona bomba.</b> Wybuchnie po twoim następnym ruchu.',
    lookBomb: '<b>Bomba.</b> Wejdź w nią, żeby ją odbić i zapalić.',
    you: 'Ty.',
    lookDanger: m =>
      `<b>Uwaga.</b> W następnej turze to pole dostanie za ${m.dmg}${m.web ? ', a ty stracisz turę' : ''}.`,
    lookLava: '<b>Lawa.</b> Nie da się przejść. Wrzucaj do niej potwory Kocimiętką.',
    lookWater: '<b>Woda.</b> Żeby przez nią przejść, potrzebujesz kaloszy.',
    lookLocked: '<b>Zamknięte schody.</b> Pokonaj bossa, żeby je otworzyć.',
    lookMini: '<b>Zamknięte schody.</b> Pokonaj Panią Zwierciadło, żeby je otworzyć.',
    lookStairs: '<b>Schody w dół.</b> Prowadzą na następne piętro. Odzyskujesz 2 zdrowia.',
    sub: 'Dziewięć żyć pod podłogą',
    tagline: 'Jedna mała wiedźma. Jeden psotny kot. Dziewięć żyć. Kłopotów bez końca.',
    resume: p => (p.daily ? `Wróć do dzisiejszej piwnicy, piętro ${p.floor}` : `Wróć na piętro ${p.floor}`),
    abandon: 'Wyjdź z piwnicy',
    cont: 'Dalej',
    startOver: 'Zacznij od nowa',
    begin: 'Zaczynamy',
    keys: 'Strzałki albo WASD: ruch. 1, 2, 3: zaklęcia. 4: eliksir. 5: rzecz. Spacja: czekaj. Na telefonie dotknij planszy w stronę, w którą chcesz iść.',
    intro:
      '<h2>Zakazana piwnica</h2><p>Masz na imię Elisabeth, ale wszyscy mówią na ciebie Mała Wiedźma: uczysz się czarów i masz bardzo duży kapelusz. Mieszkasz z Mamą Wiedźmą, Naną Wiedźmą i Wąsikiem, a w domu obowiązują trzy zasady. Nigdy nie mieszaj eliksirów bez pozwolenia. Nigdy nie karm magicznych stworzeń po północy. <b>Nigdy nie schodź do piwnicy bez pozwolenia.</b> Trzecia zasada wydaje ci się wyjątkowo niesprawiedliwa.</p><p>Dziś wieczorem Nana robiła dżem śliwkowy. Wąsik wspiął się na najwyższą półkę i, całkiem możliwe, że przypadkiem, strącił stary słoik. Wyskoczyło z niego coś małego i fioletowego, ze świecącymi oczami. Złapało <b>Rodzinną Księgę Zaklęć</b>, zachichotało i dało nura przez drzwi do piwnicy. Wąsik pobiegł za tym.</p><p>Chwytasz miotłę. Jeśli się pospieszysz, odzyskasz księgę, zanim Mama i Nana się zorientują.</p><p class="say">„Nana mówiła, że na dole nie ma nic ciekawego.”<br>„Nana będzie musiała się z czegoś wytłumaczyć.”</p><p class="soft">Wąsik ma dziewięć żyć. Jeśli zajdzie taka potrzeba, wyda jedno, żeby przynieść cię do domu.</p>',
    openDoor: 'Otwórz drzwi do piwnicy',
    bondHead: l => `Twoja więź z Wąsikiem: poziom ${l}`,
    bondText: (l, n) =>
      `${n ? `${meta.bond || 0} z ${n} do następnego poziomu. ` : 'Najwyższy poziom. '}Rośnie z każdym piętrem i każdym potworem, którego Wąsik pokona.${l ? ' Wybierz, jaki jest. Możesz to tu zmienić w każdej chwili. I tak już taki był.' : ' Na poziomie 1 wybierzesz, jaki jest.'}`,
    chosen: 'Wybrany',
    learned: 'Opanowane',
    coins: n => `Twoje monety: <b>${n}</b>. Ulepszenia są na zawsze.`,
    backKitchen: 'Wróć do kuchni',
    mamaT: 'Mama Wiedźma',
    mamaInfo:
      'Mama Wiedźma sprzedaje rzeczy, które chronią: solidny kapelusz na więcej zdrowia i eliksiry lecznicze do torby.',
    nanaT: 'Nana Wiedźma',
    nanaInfo:
      'Nana Wiedźma sprzedaje rzeczy, które biją mocniej: swoją okutą miotłę i światło księżyca na szybszy Płomień.',
    grimLearn: 'Ćwicz z Księgi, a każda wyprawa zacznie się trochę mądrzej.',
    livesBox: (n, nights) =>
      `Zostało żyć: <b>${n} z 9</b>. ${nights > 1 ? 'Nów księżyca dał mu już kiedyś dziewięć nowych. Nie wyjaśni jak.' : 'Gdy się skończą, nów księżyca da mu dziewięć nowych.'}`,
    pet: 'Pogłaszcz Wąsika',
    bestiary: 'Bestiariusz',
    bestiaryInfo: (a, b) => `Wszystko, co spotkałaś w piwnicy. ${a} z ${b}.`,
    notMet: 'Jeszcze nie spotkane.',
    trophyT: 'Półka z trofeami',
    trophyInfo: 'Rzeczy przyniesione z piwnicy. Widać je też w kuchni.',
    grimJar:
      'Grymas, z powrotem w starym słoiku po dżemie, na najwyższej półce. Co rano przyciska nos do szkła. Może da się inaczej.',
    emptySpot: 'Puste miejsce',
    forEnd: 'Na coś z samego dna piwnicy.',
    forBoss: 'Czeka na bossa.',
    fireT: 'Przy kominku',
    fireSub: 'Tu rodzina opowiada historie. Nowe pojawiają się, gdy znajdujesz kolejne strony Księgi.',
    moreStories: 'Więcej historii, gdy znajdziesz więcej stron.',
    tableT: 'Kuchenny stół',
    tableSub: 'Herbata, ciasteczka i tablica obwieszona listami Mamy.',
    notice: 'Tablica',
    noticeText: (m, seen) =>
      `Najgłębsze piętro: <b>${m.best}</b> z 9. Ile razy Wąsik przyniósł cię do domu: <b>${m.deaths}</b>. Złapany Grymas: <b>${m.wins}</b> ${m.wins === 1 ? 'raz' : 'razy'}.<br>Odwiedzone pokoje piwnicy: <b>${seen} z ${Object.keys(ROOMS).length}</b>. Strony Księgi: <b>${m.pages || 0} z ${DIARY}</b>.${m.lastDaily ? `<br>Codzienna piwnica: najlepiej ${m.dailyBest > 9 ? 'złapany Grymas' : 'piętro ' + m.dailyBest}, seria ${m.streak || 0}.` : ''}`,
    endings: 'Zakończenia',
    endingsHint:
      'Łagodna magia, potężna magia albo trochę obu: uroki i klątwy, które wybierasz, decydują o zakończeniu.',
    doorT: 'Drzwi do piwnicy',
    doorSub: 'Drzwi nie są zamknięte. Nigdy nie były. To jakoś jeszcze gorzej.',
    doorInfo:
      'Za każdym razem, gdy ktoś je otwiera, piwnica się przestawia: dziewięć pięter, pięć pokoi do zwiedzenia, trzech bossów i Grymas na samym dnie.',
    goDown: 'Zejdź do piwnicy',
    dailyResult: 'Dzisiejsza piwnica: twój wynik',
    dailySame: 'Dzisiejsza piwnica: taka sama dla wszystkich',
    dailyT: 'Dzisiejsza piwnica',
    homeAgain: 'Znowu w domu',
    kitchenT: 'Kuchnia',
    deadInfo: n =>
      `Wąsik wydał jedno ze swoich żyć, żeby przynieść cię do domu. Monety zostają, a zaczynasz trochę silniejsza: +${n} zdrowia.`,
    hubInfo: 'Ciepło, bezpiecznie i pachnie dżemem śliwkowym. Kliknij kogoś albo coś.',
    kitchenAlt: 'Kuchnia wiedźm: kominek, półki z dżemem, kociołek, stół nakryty do herbaty i drzwi do piwnicy.',
    grimoireT: 'Rodzinna Księga Zaklęć',
    noPages: 'Jeszcze żadnych stron. Grymas porozrzucał je po całej piwnicy, no bo jakżeby inaczej.',
    missing: n => `Brakuje jeszcze ${n}. Pojawiają się w każdym pokoju do zwiedzenia.`,
    closeBook: 'Zamknij księgę',
    pageT: 'Strona Księgi',
    pageN: (n, all) => `Strona ${n} z ${all}. Możesz je znów przeczytać w kuchni.`,
    lookCatBtn: 'Spójrz na Wąsika',
    keepSafe: 'Schowaj ją bezpiecznie',
    share: r =>
      `Witch & Whiskers · Codzienna piwnica ${r.day}\n${routeOf(r)}\n${r.won ? `💜 Grymas złapany! ${ENDN[r.end] || ''}` : `🐾 Piętro ${r.floor} z 9`} · ${pl(r.turns, 'turn')}\n${PLAY_URL}`,
    dailyIntro: () =>
      `<h2>Dzisiejsza piwnica</h2><p>Dziś wszyscy dostają tę samą piwnicę: te same dziewięć pokoi, te same potwory w tych samych miejscach. Sprawdź, jak głęboko zejdziesz, i porównaj się ze znajomymi.</p><p class="soft">Schodzisz taka, jak pierwszej nocy: <b>${DAILY_HP} zdrowia</b>, bez ulepszeń, bez umiejętności z domu, z Wąsikiem, który nie wybrał jeszcze charakteru. <b>Jedna próba.</b> Jeśli coś pójdzie nie tak, przyniesie cię do domu, nie wydając żadnego z żyć. Znalezione monety i strony Księgi zostają twoje.</p>`,
    dailyGo: 'Schodzę',
    notToday: 'Nie dziś',
    route: 'Twoja trasa',
    dailyLine: (r, streak) =>
      `${r.won ? `<b>Złapałaś Grymasa!</b> Tury: ${r.turns}. ${ENDN[r.end] || ''}.` : `<b>Piętro ${r.floor} z 9.</b> Tury: ${r.turns}.`} ${streak > 1 ? `Seria: <b>${streak} dni z rzędu</b>.` : ''}`,
    resultAria: 'Twój wynik, gotowy do udostępnienia',
    copy: 'Kopiuj mój wynik',
    midnight: 'Nowa piwnica otwiera się o północy.',
    copied: 'Skopiowane. Wklej, gdzie chcesz.',
    dailyDoneT: 'Dzisiejsza piwnica: zaliczona!',
    dailyCarry:
      'Wąsik wnosi cię po schodach. To się nie liczy do jego dziewięciu żyć: to był tylko trening, mówi, patrząc w bok.',
    swapT: 'Zamienić?',
    swapInfo: q =>
      `Naraz możesz ${q === 'active' ? 'nosić przy sobie jedną rzecz do użycia' : 'mieć na sobie jedną specjalną rzecz'}.`,
    onFloorCard: 'Na podłodze',
    youHave: 'Masz',
    takeNew: 'Weź nową',
    keepOld: 'Zostaw starą',
    floorOf: (n, all) => `Piętro ${n} z ${all}.`,
    catchHim: 'Złap go',
    raiseBroom: 'Unieś miotłę',
    eventStats: (h, m, p, c) => `Zdrowie <b>${h} / ${m}</b>. Eliksiry <b>${p}</b>. Monety <b>${c}</b>.`,
    goStairs: 'Zejdź po schodach',
    noThanks: 'Nie, dziękuję',
    no: o =>
      o.done
        ? o.a === 'map' || o.a === 'gamble'
          ? 'Zrobione'
          : 'Kupione'
        : o.c > meta.coins
          ? 'Za mało monet'
          : o.a === 'feather'
            ? 'Brak eliksirów'
            : o.a === 'rest' || o.a === 'song'
              ? 'Zdrowie pełne'
              : 'Niemożliwe',
    chooseSkill: 'Wybierz umiejętność',
    chooseInfo: 'Uroki chronią, klątwy niszczą. Wybór jednej strony zaklęcia zamyka drugą do końca tej wyprawy.',
    stairsOpen: 'Schody w dół są otwarte.',
    goOn: 'Dalej',
    winStats: (c, h, d, n, e, pages) =>
      `Uroki <b>${c}</b>, klątwy <b>${h}</b>. Ile razy Wąsik przyniósł cię do domu: <b>${d}</b>. Odkryte zakończenia: <b>${n} z 4</b>.${n < 4 ? ' Magia, którą wybierasz, decyduje o zakończeniu.' : ''}${e === 'wise' && pages < DIARY ? ` Dla zrównoważonej magii jest inne zakończenie, gdy masz całą Księgę (stron: ${pages} z ${DIARY}).` : ''}`,
    wipeT: 'Zacząć od nowa?',
    wipeInfo: 'Stracisz monety, ulepszenia i wszystkie odrodzenia.',
    noBack: 'Nie, wróć',
    yesErase: 'Tak, skasuj postępy',
    howT: 'Jak grać',
    basics: 'Podstawy',
    how: li => `${li('stairs_down', '<b>Cel.</b> Znajdź schody i zejdź dziewięć pięter. Na piętrach 3, 5 i 7 pilnuje ich boss. Na piętrze 9 czeka Grymas.')}
${li('elis_walk', '<b>Tury.</b> Najpierw ty, potem Wąsik, potem potwory. Nic się nie rusza, kiedy myślisz. Wejdź w potwora, żeby go uderzyć.')}
${li('grimble', '<b>Czerwone pola.</b> Dostaną cios zaraz po twoim następnym ruchu. Zejdź z nich.')}
${li('cat_walk', '<b>Wąsik.</b> Chodzi i walczy sam. Ikonka nad jego głową pokazuje, co kombinuje.')}
${li('purple_flame', '<b>Zaklęcia (1, 2, 3).</b> Płomień, Zamiana i Kocimiętka. Po rzuceniu zaklęcie potrzebuje kilku tur, żeby się naładować.')}`,
    more: [
      [
        'Piwnica',
        li => `${li('jam_jar', '<b>Pokoje.</b> Piwnica za każdym razem się przestawia. Każda wyprawa odwiedza 9 z ${Object.keys(ROOMS).length} pokoi, każdy z własnymi sztuczkami.')}
${li('tile_lava', '<b>Lawa.</b> Nikt do niej nie wchodzi. Potwory do niej wrzucone spalają się. Bossowie są za ciężcy, żeby ich odrzucić.')}
${li('tile_water', '<b>Woda.</b> Nikt jej nie przejdzie bez kaloszy. Potwory do niej wrzucone są ogłuszone.')}
${li('kevin', '<b>Dżem.</b> Klei się. Potwory, które w niego wejdą albo zostaną w niego wrzucone, grzęzną. Ty nie.')}
${li('sack', '<b>Słoiki i kosze.</b> Wejdź w nie, żeby je rozbić: monety, eliksiry, ryby, a czasem potwór.')}
${li('bomb', '<b>Bomba.</b> Wejdź w nią, żeby odbić ją do 3 pól dalej i zapalić. Wybucha po twoim następnym ruchu: 5 obrażeń dla potworów, 3 dla ciebie.')}
${li('toy_block', '<b>Klocki.</b> W pokoju zabaw. Wejdź w klocek, żeby go pchnąć: zasypuje lawę i wodę, a potwora trafia za 3.')}
${li('socks', '<b>Mydło, zsypy i taśmy.</b> Na mydle ślizgasz się na drugą stronę, zsyp na pranie wyrzuca cię drugim zsypem, a taśma przesuwa każdego, kto na niej stoi w miejscu.')}
${li('owl', '<b>Przyjaciele.</b> Pani Huhu w bibliotece i prababcia Agata w jaskini świec pomogą ci raz, a gdzieś mały zagubiony piesek szuka swojej kości. Wejdź w nie, żeby porozmawiać.')}
${li('socks', '<b>Coś do noszenia.</b> Jedno miejsce. Działa zawsze: skarpety na sieci, kalosze na wodę, kapcie na lawę i więcej.')}
${li('watch', '<b>Coś do użycia (5).</b> Jedno miejsce. Cofnij czas, wyślij potworowi list miłosny, wypij kakao. Ładuje się powoli.')}
${li('spellbook', '<b>Magiczne strony.</b> Złote strony uczą uroku, czerwone klątwy.')}
${li('grimoire', '<b>Strony Księgi.</b> Jest ich dziewięć, w pokojach do zwiedzenia. Zostają na zawsze i co nieco wyjaśniają.')}`,
      ],
      [
        'Wąsik robi, co chce',
        li => `${li('cat_walk', '<b>Idzie za tobą.</b> W pobliżu nie ma zdobyczy, więc trzyma się blisko.')}
${li('sword', '<b>Miecz: poluje.</b> Goni myszy, nietoperze, pająki, gluty, gobliny i kości.')}
${li('shield', '<b>Tarcza: boi się.</b> Unika dużych potworów i bossów.')}
${li('cat_sleeping', '<b>Zzz: drzemie.</b> Przez kilka tur nic nie robi i robi to świetnie.')}
${li('fish', '<b>Ryba: odważny.</b> Przez 15 tur atakuje wszystko i bije mocniej.')}`,
      ],
      [
        'Twoje zaklęcia',
        li => `${li('purple_flame', '<b>Płomień (1).</b> Pali najbliższego wroga w zasięgu 4 pól.')}
${li('sparkle', '<b>Zamiana (2).</b> Zamieniasz się miejscami z Wąsikiem. Dobre na ucieczkę.')}
${li('catnip', '<b>Kocimiętka (3).</b> Wąsik skacze na wroga najbliżej ciebie, bez względu na humor, i go odrzuca. Wybiera stronę, z której potwór poleci do lawy, wody, dżemu albo na bombę.')}
${li('hourglass', 'Po rzuceniu zaklęcie potrzebuje kilku tur, żeby się naładować. Liczba na nim pokazuje ile.')}`,
      ],
      [
        'Uroki i klątwy',
        li => `${li('spellbook', '<b>Uroki</b> to łagodna magia: leczą, osłaniają i pomagają Wąsikowi. <b>Klątwy</b> to potężna magia: palą, ogłuszają i wysadzają. Miotła, Płomień, Zamiana i Kocimiętka mają po jednym i drugim, każde z dwoma poziomami.')}
${li('elis_walk', 'Stronę wybierasz dla każdego z nich osobno, więc łagodny Płomień i dziki kot mogą iść w parze. Kolory i ubranie zmieniają się razem z twoją magią, zakończenie też.')}`,
      ],
      [
        'Gdy przegrasz',
        li =>
          li(
            'cat_token',
            'Wąsik wydaje jedno ze swoich dziewięciu żyć i przynosi cię do kuchni. Wybrane umiejętności przepadają, ale monety zostają, kupujesz trwałe ulepszenia i zaczynasz z 1 zdrowiem więcej. Postęp zapisuje się po każdym ruchu.',
          ),
      ],
    ],
    motionOn: 'Włącz z powrotem animacje',
    motionOff: 'Mniej ruchu',
    backGame: 'Wróć do gry',
    gotIt: 'Jasne',
  });
  // ---- rooms with something special: soap, chutes, belts, toy blocks, the hedgehog, the golden mouse and two friends
  Object.assign(NAMES, {
    hedgehog: [
      'Jeż',
      'Co drugą turę zwija się w kolczastą kulkę i wtedy nic go nie rani. Uderz, kiedy się rozwinie. Mieszka tylko w ogrodzie.',
      'jeża',
    ],
    gold_mouse: [
      'Złota mysz',
      'Bardzo rzadka. Ucieka i po 10 turach chowa się do norki. Złap ją, a dostaniesz 12 monet.',
      'złotą mysz',
    ],
  });
  Object.assign(FOLK, { owl: ['owl', 'Pani Huhu, bibliotekarka'], agatha: ['ancestor_act', 'Prababcia Agata'] });
  SRC.toy = 'Klocek';
  ITEM.late_book = 'Przetrzymana książka z biblioteki. Zanieś ją Pani Huhu.';
  Object.assign(SAY, {
    slide: () => 'Hop! Ślizgasz się po mydle.',
    chute: () => 'Szuuu! W dół jednym zsypem i na zewnątrz drugim.',
    chutefoe: k => `${pN(k)} wpada do zsypu na pranie i wyskakuje drugim.`,
    bonk: k => `Bum! Klocek przewraca się na ${pa(k)}.`,
    bridge: () => 'Plum. Klocek zasypuje dziurę i teraz jest tam podłoga.',
    topple: () => 'Klocek nie ma gdzie się przesunąć, więc się przewraca i rozpada.',
    prickly: () => 'Jeż jest zwinięty w kolczastą kulkę: zero obrażeń. Uderz, kiedy się rozwinie.',
    goldmouse: () => 'Z norki wygląda złota mysz! Złap ją w ciągu 10 tur, zanim ucieknie do domu.',
    goldaway: () => 'Złota mysz chowa się z powrotem do norki. Może następnym razem.',
    goldcaught: ([k, c]) => `Łapiesz złotą mysz! Płaci ${pl(c, 'coin')}, żebyś ją puściła, więc ją puszczasz.`,
    latebook: () => 'Podnosisz bardzo przetrzymaną książkę z biblioteki. Pani Huhu na pewno chce ją odzyskać.',
    owlask: () =>
      '„Huhu. Jedna z moich książek jest bardzo przetrzymana” – mówi Pani Huhu. „Oddaj ją, a pożyczę ci coś lepszego.”',
    owlthanks: () =>
      '„Tylko sześćdziesiąt lat spóźnienia. Huhu.” Pani Huhu stempluje książkę i podaje ci stronę z tylnej półki.',
    owlbye: () => '„Ćśś” – mówi Pani Huhu i wraca do stemplowania.',
    agathaask: n =>
      `„Za ciemno na robótki, kochanie” – mówi prababcia Agata. „Zapalisz mi jeszcze ${n === 1 ? 'jedną świecę' : pl(n, 'candle')}?”`,
    agathathanks: () => '„Od razu lepiej.” Druty prababci Agaty stukają i po chwili podaje ci coś, co właśnie zrobiła.',
    agathabye: () => '„Leć już, kochanie. Ubierz się ciepło.”',
  });
  Object.assign(PF, { candle: ['świecę', 'świece', 'świec'] });
  Object.assign(POP, {
    slide: ['Hop!', 'p'],
    chute: ['Szuuu!', 'p'],
    bonk: ['Bum!', 'p'],
    bridge: ['Plum!', 'p'],
    prickly: ['Kolce!', 'p'],
    latebook: ['Książka!', 'p'],
    owlthanks: ['Huhu!', 'p'],
    agathathanks: ['Gotowe!', 'p'],
  });
  // Daffinek (Daffinka, Daffinkowi, Daffinkiem, Daffinku)
  FOLK.dog = ['dog_shy', 'Daffinek, zagubiony kundelek'];
  ITEM.bone = 'Kość Daffinka. Zanieś mu ją.';
  Object.assign(SAY, {
    dogbone: () => 'Podnosisz porządnie obgryzioną kość. To na pewno kość Daffinka.',
    dogask: () =>
      '„Hau?” Mały kundelek patrzy na ciebie wielkimi, smutnymi oczami. Na obroży ma napisane DAFFINEK. Zgubił gdzieś na tym piętrze swoją kość.',
    dogthanks: () =>
      'Daffinek łapie kość, merda tak mocno, że aż się przewraca, i pędzi po schodach na górę. Od teraz mieszka w kuchni, obok Wąsika.',
    dogvisit: ([k, f]) =>
      k === 'bark'
        ? `Daffinek zbiega z kuchni i obszczekuje ${pa(f)}. ${pN(f)} ze zdziwienia przez 3 tury nie może się ruszyć.`
        : {
            dig: 'Daffinek zbiega z kuchni, kopie jak szalony i wygrzebuje skrzynię!',
            potion: 'Daffinek przybiega z kuchni z eliksirem w pyszczku. Trochę obśliniony, ale działa.',
            shield: 'Daffinek zbiega z kuchni i siada przed tobą jak mała tarcza. Następny cios się odbije.',
          }[k],
    dogbye: () => 'Daffinek liże cię po ręce i biegnie z powrotem do domu.',
  });
  Object.assign(POP, { dogbone: ['Kość!', 'p'], dogthanks: ['Hau!', 'p'], dogvisit: ['Hau!', 'p'] });
  Object.assign(TIP, {
    dog: 'Siedzi tu mały zagubiony piesek, zbyt nieśmiały, żeby poprosić o pomoc. Jego kość leży gdzieś na tym piętrze: podnieś ją i wejdź w niego.',
    dogvisit:
      'Co jakiś czas Daffinek zbiega na chwilę z pomocą. Nigdy nie walczy, nic nie może mu się stać, a do domu wraca sam.',
  });
  Object.assign(L, {
    lookDog: '<b>Daffinek, zagubiony kundelek.</b> Jego kość jest gdzieś na tym piętrze. Podnieś ją i wejdź w niego.',
    lookVisit: '<b>Daffinek.</b> Wpadł tylko na chwilę. Zaraz pobiegnie do domu.',
    carryBone: 'Niesiesz kość Daffinka.',
    dogT: 'Daffinek',
    dogSub:
      'Daffinek mieszka teraz w kuchni, we własnym legowisku obok Wąsika. Co jakiś czas zbiega do piwnicy, żeby na chwilę ci pomóc.',
    petDog: 'Pogłaszcz Daffinka',
  });
  [
    'Daffinek merda tak mocno, że merda mu się cała tylna połowa.',
    'Daffinek liże cię w nos. Potem w ucho. Potem, żeby było sprawiedliwie, w drugie ucho.',
    'Daffinek przytula się do Wąsika. Wąsik udaje, że śpi, i wcale się nie odsuwa.',
    'Na nosie Daffinka usiadł motyl. Daffinek stoi bardzo, bardzo nieruchomo.',
    'Daffinek pożyczył twój kapelusz. Myśli, że teraz jest wiedźmą. Nikt nie ma serca mu powiedzieć.',
    'Daffinek przynosi ci gwiazdkę znalezioną w piwnicy. Nikt nie wie, skąd się tam wzięła.',
    'Daffinek kładzie się na przednich łapach, a ogon zadziera do góry. To znaczy: pobaw się ze mną! Ale już!',
    'Daffinek obgryza swoją kość, bardzo ostrożnie, żeby starczyła na zawsze.',
    'Daffinek znalazł szalik Mamy. Uznał, że teraz jest jego.',
    'Daffinek skacze w górę i w dół. Jesteś w domu! Jesteś w domu! Jesteś w domu!',
  ].forEach((t, i) => (DOGPETS[i][1] = t));
  Object.assign(TIP, {
    soap: 'Mydło jest śliskie: wejdź na nie, a prześlizgniesz się na drugą stronę, chyba że coś na nim leży. Potwory odrzucone na mydło też się ślizgają.',
    chute: 'Dwa zsypy na pranie są połączone: wejdź do jednego, a wyjdziesz drugim. Odrzucone do zsypu potwory też.',
    belt: 'Taśmy co turę przesuwają o jedno pole, w stronę strzałek, każdego, kto na nich stoi w miejscu. Przejść po nich można bez problemu. Potwory też jadą, nawet na gorące blachy.',
    toy: 'Wejdź w klocek, żeby go pchnąć. Zasypuje lawę albo wodę, trafia potwora za 3, a jeśli nie ma gdzie się przesunąć, przewraca się.',
    owl: 'Mieszka tu Pani Huhu, bibliotekarka. Wejdź w nią, żeby porozmawiać. Gdzieś na tym piętrze leży jej przetrzymana książka. Oddaj ją, a uciszy wszystkie inne.',
    agatha:
      'Mieszka tu prababcia Agata. Wejdź w nią, żeby porozmawiać. Przydałoby się jej trochę więcej światła. Robi też swetry dla pająków, a one jej słuchają.',
    alarm_clock:
      'Liczba nad budzikiem to odliczanie. Gdy zadzwoni, wszystkie inne potwory zaczną się spieszyć. Każdy cios sprawia, że liczy od nowa od 5.',
    sheep:
      'Owca nie rani, ale liczy. Przy trzech zasypiasz i tracisz turę. Pokonaj owcę, a liczenie zacznie się od początku.',
    cupcake:
      'Mała tarcza nad potworem znaczy, że chroni go związek babeczek: każdy cios zadaje o 1 mniej. Rozdziel ich Kocimiętką albo najpierw pokonaj babeczkę.',
    armored_spider: 'Sweter odejmuje 2 od każdego ciosu. Wełna się pali: jeden Płomień i po swetrze.',
    flying_book:
      'Latająca książka gryzie raz, a potem przez 2 tury trzyma się z daleka. Papier się pali: Płomień zadaje książkom o 1 więcej.',
    hedgehog:
      'Jeże co drugą turę zwijają się w kulkę i wtedy nic ich nie rani. Uderz, kiedy się rozwiną. Kocimiętka i tak je odrzuca.',
    goldmouse: 'Złote myszy nigdy nie walczą. Uciekają, a po 10 turach wracają do domu. Wąsik uwielbia je gonić.',
  });
  Object.assign(L, {
    lookWall: '<b>Ściana.</b> Nikt przez nią nie przejdzie.',
    lookProp: '<b>Mebel.</b> Stoi na drodze: nikt przez niego nie przejdzie.',
    lookFloor: '<b>Podłoga.</b> Możesz tu wejść.',
    lookBox: '<b>Coś do rozbicia.</b> Wejdź w to, żeby rozbić: monety, eliksiry, ryby, a czasem potwór.',
    lookCandle: '<b>Świeca.</b> Wejdź w nią, żeby ją zapalić.',
    lookLitCandle: '<b>Zapalona świeca.</b> Oświetla podłogę wokół siebie.',
    lookToy: '<b>Klocek.</b> Wejdź w niego, żeby go pchnąć. Zasypuje lawę i wodę, trafia potwory.',
    lookJam: '<b>Dżem.</b> Możesz tu wejść. Potwory w nim grzęzną.',
    lookSoap: '<b>Mydło.</b> Ślisko: wejdź, a prześlizgniesz się na drugą stronę.',
    lookChute: '<b>Zsyp na pranie.</b> Wejdź, a wyjdziesz drugim zsypem.',
    lookBelt: d =>
      `<b>Taśma.</b> Kto stoi na niej w miejscu, jedzie co turę o pole ${['w górę', 'w prawo', 'w dół', 'w lewo'][d]}. Przejść po niej można bez problemu.`,
    lookTray:
      '<b>Gorąca blacha.</b> Nie da się przejść. Wrzucaj na nią potwory Kocimiętką albo pozwól, żeby zawiozła je taśma.',
    lookCurl: f =>
      `<b>${nm(f.k)}, zwinięty w kulkę.</b> Teraz nic go nie rani. Uderz w następnej turze, kiedy się rozwinie. Zdrowie ${f.hp} z ${f.max}.`,
    lookNpc: n =>
      `<b>${FOLK[n.k][1]}.</b> ${n.done ? 'Już ci pomogła. Wejdź w nią, żeby się przywitać.' : 'Wejdź w nią, żeby porozmawiać.'}`,
    carryBook: 'Niesiesz przetrzymaną książkę Pani Huhu.',
  });
}

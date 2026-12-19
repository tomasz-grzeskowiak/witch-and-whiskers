// The story in English: bosses, the Grimoire, family tales, strangers' lines and the four endings. Polish: pl.js

// Whiskers has opinions
const CHAT = [
  'Whiskers inspects a brick. The brick passes.',
  'Whiskers walks ahead as if this was all his idea.',
  'Whiskers sneezes. Somewhere in the dark, a spider says “bless you”.',
  'Whiskers stops to wash one paw. Just the one.',
  'Whiskers looks at you. He knows you talk to the broom.',
  'From far below you hear giggling. It is Grimble. It is definitely Grimble.',
  'Whiskers pushes a pebble off a ledge. Justice.',
  'It smells of plum jam down here. It always has.',
  'Whiskers accepts no responsibility for recent events.',
  'Your broom leaves a clean stripe on the floor. Mama would be proud. Mama must never know.',
  'Whiskers has decided that this is your problem.',
  "A sign on the wall says: “No running. No cursing. Tea at four.” It is Nana's handwriting.",
  'Whiskers refuses to comment without his lawyer.',
  "You find a hair clip in Mama's colours. Mama was definitely down here once.",
  'A torn page flutters past. It says “Grimble likes:” and then nothing. Rude.',
  'Whiskers has redistributed the available resources.',
];
const LOWCHAT = [
  'Whiskers counts his lives, then looks at yours. He frowns.',
  'Whiskers sits on your foot. It is either love or a hint about potions.',
  'Whiskers would like to point out that there is a potion for this sort of thing.',
  'Whiskers walks a little closer to you. If you mention it, he will deny it.',
];
// What you learn after each boss, in order: the first, second and third boss of the expedition
const MEM = [
  [
    'A note from Grimble',
    'Stuck to the boss is a jam label, written on the back in big, wobbly letters: “GRIMBLE WAS HERE. GRIMBLE IS BORED. GRIMBLE WANTS TO PLAY.” Under it, a tiny drawing of a jar with a sad face.',
  ],
  [
    'A drawing in crayon',
    'Among the mess lies a drawing, in purple crayon. Three witches and a black cat sit at a kitchen table. At the very end of the table, much smaller, there is a purple blob with a party hat. Underneath: “ME TOO?”',
  ],
  [
    'The label on the jar',
    "You find the bottom half of the broken jar. The label, in Nana's round handwriting, much younger: “GRIMBLE. My mistake. Made him on my tenth birthday, could not unmake him. Sorry, little one. Jar for now.” The “for now” has been underlined twice.",
  ],
];
const TROPHY = {
  slime_king: 'King Jellybelly drops his tiny crown and a friendly little slime. It comes home in a jam jar.',
  spider_queen:
    'Queen Silka gives you a curtain, “to replace the ones you stood on”. It is beautiful. It is very slightly sticky.',
  skeleton_king: "King Rattlebones hands over Nana's slippers. “She can have them back. They pinch.”",
  patchwork:
    'Professor Patchwork shrinks back into a small, slightly singed teddy bear. You take him home. He seems relieved.',
  mother_fluff:
    'Mother Fluff shrinks into a small, sleepy dust ball with a bow. “Fine. I shall live under YOUR table. Nobody sweeps there.” She comes home in your pocket.',
  lady_grey:
    'Lady Earl Grey cools down at last. “Perhaps a family table would suit me,” she says. Sir Kettle offers to boil the water. They both come home with you.',
  baron:
    'Baron Von Wardrobe creaks shut with a sigh. Inside, on a velvet cushion, lies the Legendary Missing Sock. He hands it over in a miniature wardrobe. “Return it to Nana. With my compliments.”',
};
// What the bosses say before the fight
const BOSSTALK = {
  looking_glass: [
    'A tall golden mirror turns to face you. “Mirror, mirror on the wall…” says Lady Looking Glass. “Oh, never mind. It is obviously me.”',
    '“You are not even a person,” you say.',
    '“Jealousy is terribly unflattering, darling.” A blue wisp and a green one settle on her frame. Your own reflection steps out of it and waves.',
  ],
  baron: [
    'A huge old wardrobe creaks at the end of the room. A monocle glints. “Every missing sock belongs to me!” booms Baron Von Wardrobe.',
    "“Even Nana's woolly ones?” you ask.",
    '“ESPECIALLY those.” Whiskers spots a suspiciously familiar sock on the top shelf.',
  ],
  slime_king: [
    '“HALT!” says King Jellybelly. “Bow before the ruler of the Sticky Kingdom!”',
    '“It is a jam jar,” you say.',
    '“It is a KINGDOM jar.” Behind him, a small slime called Kevin nods very seriously.',
  ],
  spider_queen: [
    '“Do you know how long it took me to make those curtains?” asks Queen Silka.',
    '“They are very pretty,” you say.',
    '“Thank you. I shall attack you slightly less enthusiastically.”',
  ],
  skeleton_king: [
    '“Everything lost in this house belongs to me!” says King Rattlebones. “Umbrellas! Keys! Left socks!”',
    "You look at his feet. “Are those Nana's slippers?”",
    '“...Finders keepers.”',
  ],
  patchwork: [
    '“Ah, a visitor!” says Professor Patchwork, adjusting his button eye. “I am Experiment Forty-Two. Also Seven. Also Nineteen.”',
    '“Who made you?”',
    '“Several people, all of them young and all of them in trouble.” He cracks his stitches. “Shall we?”',
  ],
  mother_fluff: [
    'Something huge and grey shuffles out from under the bed. It is wearing a bow. “Who,” says Mother Fluff, “has been HOOVERING?”',
    '“Mama does. On Saturdays,” you say.',
    '“Then my children and I shall live at her ankles. All of us. Forever.” She puffs up to twice her size.',
  ],
  lady_grey: [
    'A blue porcelain teapot sits at the head of a very long table. “You are late,” says Lady Earl Grey. “The tea has been brewing for fifty years.”',
    'A small copper kettle in a visor clanks to attention at her side. “Sir Kettle, at your service, milady!”',
    '“Do sit down, little witch. And do mind the hot bits.”',
  ],
  grimble: [
    'A small purple shape sits on the Family Grimoire like a hen on an egg. “You found me!” says Grimble. “Nobody ever finds me. Nobody ever even LOOKS.”',
    '“You stole our book,” you say.',
    '“I BORROWED it. I have been in a jar for fifty years. Do you know how boring a jar is?” His eyes go very big. “Play with me!”',
  ],
};
// The Family Grimoire: pages are found in order and kept forever
const PAGES = [
  [
    "The Little Witch's first spell",
    "In crayon: “LIGHT A CANDEL.” Under it, in Mama's neat hand: “Candle lit. Curtains also lit. A promising start. Fire blanket now kept in the kitchen.”",
  ],
  [
    "Mama's healing potion",
    'Three drops of dew, one sprig of mint, a spoonful of honey and “a kind word, said out loud, while stirring”. In the margin: “The kind word is not optional, Elisabeth.”',
  ],
  [
    'The first magical cat',
    "Long ago, the family's first witch found a black kitten in a thunderstorm. It sat on her spellbook and would not move. She decided this meant it was helping. Every cat since has agreed.",
  ],
  [
    "Nana's secret plum jam",
    'Plums, sugar, a pinch of cinnamon, and you must sing while you stir. “Jam sets better when it knows the tune.” The song is written below. It has eleven verses. Nine of them are about cats.',
  ],
  [
    'A forbidden spell',
    'THE SPELL OF MAKING SOMETHING FROM NOTHING. Do not try this. The page is mostly scorch marks and one small, purple paw print.',
  ],
  [
    "Mama's childhood",
    'A drawing by Beatrice, age eight: Nana, very tall, with steam coming out of her ears. Caption: “Mum when I made the cellar bigger.” Then, age nine: “Mum when I made it bigger AGAIN.”',
  ],
  [
    "Nana's experiment",
    'Annabelle, age ten: “Today I tried the forbidden spell. Something came out. It is small and purple and it giggles. It ate my birthday cake and then my homework. I have named it Grimble.”',
  ],
  [
    'Where Grimble came from',
    'Annabelle, a week later: “Grimble is not bad, only bored, and so much magic in such a small thing gets up to mischief. Mum says he must go in a jar until I am old enough to look after him.” A long gap. Then, in grown-up writing: “I never went back for him.”',
  ],
  [
    'The secret of the nine lives',
    "In very old ink: “A witch's cat has nine lives so that he can give them away. He gives them only to someone he has chosen.” A muddy paw print has been stamped beside it. It looks a lot like Whiskers's.",
  ],
];
// After a defeat, Whiskers spends one of his lives and brings you home
const DEATH = [
  'A ring of green sparks, a puff of cat hair, and you are back in the kitchen. Whiskers pretends he did not save you.',
  'Whiskers counts his remaining lives on his claws. He sighs and heads for his bowl.',
  "Mama, without looking up from the cauldron: “Elisabeth. Why is there a frog in your hat?” A pause. “Actually, no. I don't want to know.”",
  'You land on the kitchen floor with a soft thump. Nana hands you a cup of tea without a word. She is trying very hard not to look at the cellar door.',
  '“Meow,” says Whiskers. It sounds a lot like “be careful”.',
  'Mama: “Elisabeth! What did I tell you about the cellar?” Then, much quieter: “...And why is your hat smoking?”',
  'Whiskers has put a blanket over you. It is his blanket. There is a lot of hair on it.',
  "Nana: “The cellar? Oh, I haven't been down there in years.” She says this very quickly and leaves the room.",
];
// what Daffy is up to when you pet him in the kitchen
const DOGPETS = [
  ['dog_wag', 'Daffy wags so hard that the whole back half of him wags too.'],
  ['dog_lick', 'Daffy licks your nose. Then your ear. Then, to be fair, the other ear.'],
  ['dog_cat', 'Daffy cuddles up to Whiskers. Whiskers pretends to be asleep, and does not move away.'],
  ['dog_butterfly', 'A butterfly has landed on Daffy’s nose. He is holding very, very still.'],
  ['dog_hat', 'Daffy has borrowed your hat. He thinks it makes him a witch. Nobody has the heart to tell him.'],
  ['dog_star', 'Daffy brings you a star he found in the cellar. Nobody knows how it got there.'],
  ['dog_bow', 'Daffy bows down with his tail in the air. That means: play with me! Right now!'],
  ['dog_bone', 'Daffy is chewing his bone, very carefully, so that it lasts for ever.'],
  ['dog_scarf', 'Daffy has found Mama’s scarf. He has decided it is his now.'],
  ['dog_cheer', 'Daffy jumps up and down. You are home! You are home! You are home!'],
];
const MAMA = [
  '“Shields first, heroics later. That is the rule. I made it up, so it is a good rule.”',
  '“Elisabeth! What did I tell you about going into the cellar?” A sigh. “Fine. At least take a proper hat.”',
  '“Please tell me that is not another frog.”',
  '“I was never as much trouble as you.” Nana, from the fireplace, very loudly: “HA.”',
  '“A spell is like soup. Stir it calmly, and never let the cat help.”',
];
const NANA = [
  "“Oh, the cellar? I haven't been down there in years.” She says this very quickly.",
  "“Technically, it wasn't an explosion. It was an enthusiastic transformation.”",
  '“If you meet a skeleton wearing my slippers, tell him I want them back.”',
  '“Jam sets better when it knows the tune. So do witches.”',
  '“The best spells are mostly accidents that someone wrote down.”',
];
const NANAT = {
  skeleton_king: '“Rattlebones? Oh, lovely fellow. He still owes me three jars of strawberry jam.”',
  spider_queen: '“Silka made those curtains? She always did have an eye for lace. And for ankles.”',
  patchwork: '“Professor Patchwork! I sewed his left ear. Your mother did the button. We do not talk about the bolt.”',
  slime_king: '“Jellybelly is a king now? He was a spoonful of jam that sneezed. Good for him.”',
  mother_fluff:
    '“Mother Fluff? I swept her under the big bed every spring for fifty years. She grew. I should have used the hoover.”',
  looking_glass:
    '“I hung that mirror in the cellar after it told me my plum jam was ‘a bit much’. It was right. I have never forgiven it.”',
  baron:
    '“The Baron? We have a deal: he keeps one sock of every pair, and the washing machine takes the blame. I may have to renegotiate.”',
  lady_grey:
    "“Earl Grey was my grandmother's best teapot. She left in a huff when somebody made tea with a teabag. It was me. I was nine.”",
};
const PETS = [
  'Whiskers allows exactly one stroke, then bites you gently. That is affection.',
  'Whiskers purrs like a small engine. He would like it noted that he did not ask for this.',
  'Whiskers rolls over to show his belly. It is a trap. You know it is a trap. You do it anyway.',
  'Whiskers looks at the cellar door, then at you. “Meow.” It sounds like “again?”',
  'Whiskers kneads your knee, decides it is too bony, and leaves.',
];
const STORIES = [
  [
    0,
    'The three rules',
    'Nana wrote the house rules the year Mama was born. Rule three used to say “Never go into the cellar”. Mama added “without permission” when she was ten, in crayon, and nobody has dared to rub it out.',
  ],
  [
    2,
    'The first cat',
    'Every witch in the family has had a black cat. Nana says the cats choose the witches, not the other way round. Whiskers chose you on a Tuesday, from inside a teapot.',
  ],
  [
    4,
    "Whiskers's other lives",
    'Nobody knows how many lives Whiskers has already spent. Nana says one went on a ladder, one on a very tall wardrobe and one, mysteriously, on a cucumber. He has never explained the cucumber.',
  ],
  [6, 'Nana at ten', 'Nana does not like talking about her tenth birthday. If you ask, she makes tea. A lot of tea.'],
  [
    8,
    "Grimble's jar",
    'Late at night, you find Nana sitting by the empty shelf where the old jar stood. “Fifty years,” she says. “I always meant to go back for him.”',
  ],
  [
    9,
    'All three of us',
    'Mama says the Grimoire is not finished. Every witch in the family adds a page. She hands you a pen. “Your turn. Spell it properly this time.”',
  ],
];
// The four endings. Gentle magic brings Grimble upstairs as a friend, mighty magic puts him back in his jar,
// a bit of both gives him a job, and both with the whole Grimoire lets Whiskers give him one of his lives.
const END = {
  little: [
    'The Kind Witch',
    [
      'You do not fight Grimble. You sit down on the floor next to him, the way Mama sits with you when you are upset, and you wait.',
      'After a while he stops flickering. “Nobody ever waits for me,” he says, very quietly. You hold out your hand. “Come upstairs. There is tea, there is cake, and nobody is going to put you in a jar.”',
      'Upstairs, Nana takes one look at him and sets another place at the table. Mama sighs and fetches a fourth cushion. Grimble eats his first cake in fifty years and only sets one napkin on fire. Whiskers lets him have the chair next to his. Just this once. Every day.',
    ],
  ],
  mighty: [
    'The Mighty Witch',
    [
      'Grimble throws every trick he has. You throw bigger ones. The Heart Beneath the House shakes, the candles go out, and when the smoke clears, Grimble is very small and very surprised.',
      'You pick up the old jam jar from the floor, the one he came out of, and put him back in. The lid clicks shut. He presses his nose to the glass and does not giggle any more.',
      'Upstairs, the Grimoire goes back on its shelf and the jar goes back on the top one, where it stood for fifty years. Mama says you were very brave. Nana says nothing at all. Late at night, Whiskers sits under the shelf and looks up at the jar for a long time.',
    ],
  ],
  wise: [
    'The Wise Witch',
    [
      'Halfway through a spell you stop. Grimble is not attacking. He is showing off. He has spent fifty years alone in a jar, and all he wants is something to do.',
      '“Somebody has to look after this cellar,” you tell him. “Somebody who knows every room. Who moves them about at night, keeps the monsters in line, and tells us when something strange gets in.” Grimble puffs out his chest so far that he nearly falls over.',
      'So now he is the Keeper of the Cellar. Every night he rearranges the rooms, which is why the cellar is never the same twice. On Sundays he comes up for tea, nearly on time, with a report nobody asked for. Whiskers checks it. It is mostly about mice.',
    ],
  ],
  family: [
    'A Life to Give',
    [
      "With all nine pages, the Grimoire tells the whole story: Nana's spell, Nana's mistake, and a little creature made of magic and nothing else. Magic can giggle, borrow and break things. It cannot stay. Grimble is already starting to fade.",
      "Whiskers walks past you, sits down in front of Grimble and looks at him for a long time. Then he touches Grimble's nose with his own. A spark, a purr, and on the floor sits a small purple kitten with glowing eyes, very surprised to have paws.",
      "“A witch's cat has nine lives so that he can give them away,” Nana whispers. “Only to someone he has chosen.” Upstairs, the kettle goes on and the whole family squeezes round the table, a new little cat in the middle. Whiskers has a younger brother now. He pretends not to care, and washes the kitten's ears every evening.",
    ],
  ],
};

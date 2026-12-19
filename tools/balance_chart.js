// Draws docs/screenshots/balance.svg: how hard the game is, measured by the bot.
//   node tools/balance_chart.js
// Four bots with different seeds play side by side, 150 players each. It takes about half a minute.
const { execFile } = require('child_process');
const { writeFileSync } = require('fs');
const path = require('path');

const SEEDS = [1, 2, 3, 4];
const NAMES = {
  grimble: 'Grimble',
  spider_queen: 'Queen Silka',
  patchwork: 'Professor Patchwork',
  mother_fluff: 'Mother Fluff',
  looking_glass: 'Lady Looking Glass',
  baron: 'Baron Von Wardrobe',
  slime_king: 'King Jellybelly',
  lady_grey: 'Lady Earl Grey',
  skeleton_king: 'King Rattlebones',
};
const BAR = '#f7a12b',
  INK = '#fdf0da',
  SOFT = '#c9b3bd',
  LINE = '#7a5060';

const play = seed =>
  new Promise((done, fail) =>
    execFile(
      process.execPath,
      [path.join(__dirname, 'bot.js'), '', String(seed)],
      { env: { ...process.env, JSON: '1' } },
      (error, out) => (error ? fail(error) : done(JSON.parse(out))),
    ),
  );

const text = (x, y, t, o = {}) =>
  `<text x="${x}" y="${y}" fill="${o.fill || INK}" font-size="${o.size || 14}" text-anchor="${o.anchor || 'start'}"` +
  `${o.bold ? ' font-weight="600"' : ''}>${t}</text>`;
// bars have round corners only at the end that carries the value
const column = (x, y, w, h) => `<path fill="${BAR}" d="M${x} ${y + h}V${y + 4}q0-4 4-4h${w - 8}q4 0 4 4V${y + h}z"/>`;
const bar = (x, y, w, h) => `<path fill="${BAR}" d="M${x} ${y}h${w - 4}q4 0 4 4v${h - 8}q0 4-4 4H${x}z"/>`;

function draw(runs) {
  const deaths = runs.flatMap(r => r.deaths),
    n = deaths.length,
    half = deaths.slice().sort((a, b) => a - b)[Math.floor(n / 2)];
  const LAST = 7, // 7 and more share one column
    counts = Array(LAST + 1).fill(0);
  for (const d of deaths) counts[Math.min(d, LAST)]++;
  const bosses = Object.keys(NAMES)
    .map(k => {
      const won = runs.reduce((s, r) => s + r.bosses[k].won, 0),
        lost = runs.reduce((s, r) => s + r.bosses[k].lost, 0);
      return { k, fights: won + lost, share: lost / (won + lost) };
    })
    .sort((a, b) => b.share - a.share);

  let s = '';
  const base = 330,
    top = Math.max(...counts);
  s += text(32, 44, 'Defeats before the first win', { size: 19, bold: 1 });
  s += text(32, 68, `Half of ${n} bot players win after ${half} defeats or fewer`, { fill: SOFT });
  counts.forEach((c, i) => {
    const h = Math.round((c / top) * 200),
      x = 36 + i * 50;
    if (c) s += column(x, base - h, 38, h);
    s += text(x + 19, base - h - 8, c && c / n < 0.005 ? '&lt;1%' : `${Math.round((c / n) * 100)}%`, {
      anchor: 'middle',
    });
    s += text(x + 19, base + 21, i === LAST ? `${LAST}+` : i, { anchor: 'middle', fill: SOFT });
  });
  s += `<path stroke="${LINE}" d="M32 ${base + 0.5}H436"/>`;
  s += text(234, base + 44, 'defeats', { anchor: 'middle', fill: SOFT });

  const left = 660,
    wide = 230,
    most = bosses[0].share;
  s += text(500, 44, 'How often each boss beats her', { size: 19, bold: 1 });
  s += text(500, 68, 'Share of the fights that end in a defeat', { fill: SOFT });
  bosses.forEach((b, i) => {
    const y = 92 + i * 29,
      w = Math.max(8, Math.round((b.share / most) * wide));
    s += text(left - 12, y + 15, NAMES[b.k], { anchor: 'end' });
    s += bar(left, y, w, 20);
    s += text(left + w + 8, y + 15, `${Math.round(b.share * 100)}%`);
  });
  s += `<path stroke="${LINE}" d="M${left - 0.5} 88V351"/>`;

  const alt =
    `Defeats before the first win: half of ${n} bot players win after ${half} or fewer. Fights lost: ` +
    bosses.map(b => `${NAMES[b.k]} ${Math.round(b.share * 100)}%`).join(', ') +
    '.';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 396" role="img" aria-label="${alt}" font-family="system-ui,'Segoe UI',Helvetica,Arial,sans-serif"><rect width="960" height="396" rx="12" fill="#23141d"/>${s}</svg>\n`;
}

Promise.all(SEEDS.map(play)).then(runs => {
  const svg = draw(runs);
  writeFileSync(path.join(__dirname, '..', 'docs', 'screenshots', 'balance.svg'), svg);
  console.log(/aria-label="([^"]*)"/.exec(svg)[1]);
});

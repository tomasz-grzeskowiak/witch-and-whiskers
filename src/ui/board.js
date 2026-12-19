// Drawing the board: floor, walls, creatures, effects, and playing the events of a turn

const pos = {};
let aim = null;
let fx = [],
  bumps = {},
  flash = {},
  shake = 0,
  last = 0;
const spr = (n, x, y, o = {}) => {
  const f = F[n],
    w = f.w * 2 * (o.s || 1) * (o.sx || 1),
    h = f.h * 2 * (o.s || 1) * (o.sy || 1),
    X = Math.round(x * S + (S - w) / 2),
    Y = Math.round(y * S + S - h);
  g.save();
  if (o.a !== undefined) g.globalAlpha = o.a;
  if (o.flip) {
    g.translate(X * 2 + w, 0);
    g.scale(-1, 1);
  }
  g.drawImage(o.img || img, o.img ? 0 : f.x, o.img ? 0 : f.y, f.w, f.h, X, Y, w, h);
  g.restore();
};
// Every creature stands on a soft shadow, old sprites and new alike, so they all share the same floor
const shadow = (x, y, r = 0.3, a = 0.32) => {
  g.fillStyle = `rgba(20,8,24,${a})`;
  g.beginPath();
  g.ellipse(x * S + 32, y * S + S - 5, r * S, r * S * 0.32, 0, 0, 7);
  g.fill();
};
// Breathing: a slow squash and stretch, anchored at the feet. A hop while moving from one tile to the next.
const breathe = (now, id, still) =>
  calm
    ? {}
    : {
        sy: 1 + (still ? 0.02 : 0.035) * Math.sin(now / 320 + id * 1.7),
        sx: 1 - (still ? 0.012 : 0.022) * Math.sin(now / 320 + id * 1.7),
      };
const hopOf = (e, p) => (calm ? 0 : Math.sin(Math.PI * Math.min(1, Math.abs(e.x - p.x) + Math.abs(e.y - p.y))) * 0.16);
// Each room has its own colours: its tiles are recoloured once and kept
const rlook = () => RM[G.room] || RM.pantry;
const rtile = n => {
  const r = rlook();
  if (!r.h) return null;
  const [hh, ss, ll] = r.h;
  return tint('r' + G.room + n, n, (h, s, l) => [hh, Math.min(1, s * ss + 0.1 * ss), Math.max(0, Math.min(1, l + ll))]);
};
const tile = (n, x, y) => spr(n, x, y, { img: rtile(n) });
// walls are drawn darker than the floor and raised: a light top edge, a dark front and a shadow on the floor below
const wtile = n => {
  const r = rlook();
  const [hh, ss, ll] = r.h || [0, 1, 0];
  return tint('rw' + G.room + n, n, (h, s, l) => [
    r.h ? hh : h,
    Math.min(1, s * ss * 0.9),
    Math.max(0, Math.min(1, l + ll - 0.13)),
  ]);
};
const isW = (x, y) => x < 1 || y < 1 || x > 9 || y > 9 || G.block[y][x] === 1;
function walls() {
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (!isW(x, y)) continue;
      const X = x * S,
        Y = y * S;
      if (y < 10 && !isW(x, y + 1)) {
        g.fillStyle = 'rgba(16,6,20,.55)';
        g.fillRect(X, Y + S - 13, S, 13);
        g.fillStyle = 'rgba(16,6,20,.34)';
        g.fillRect(X, Y + S, S, 7);
        g.fillStyle = 'rgba(16,6,20,.16)';
        g.fillRect(X, Y + S + 7, S, 7);
      }
      if (y > 0 && !isW(x, y - 1)) {
        g.fillStyle = 'rgba(255,236,210,.24)';
        g.fillRect(X, Y, S, 4);
      }
      if (x > 0 && !isW(x - 1, y)) {
        g.fillStyle = 'rgba(16,6,20,.5)';
        g.fillRect(X, Y, 3, S);
      }
      if (x < 10 && !isW(x + 1, y)) {
        g.fillStyle = 'rgba(16,6,20,.5)';
        g.fillRect(X + S - 3, Y, 3, S);
      }
    }
}
// soap, laundry chutes and conveyor belts are painted over the floor
function special(z, x, y, now) {
  const X = x * S,
    Y = y * S,
    t = calm ? 0 : now;
  if (z === 'soap') {
    g.fillStyle = 'rgba(196,236,255,.62)';
    g.beginPath();
    g.roundRect(X + 3, Y + 3, S - 6, S - 6, 12);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)';
    for (const [a, b, r] of [
      [16, 18, 5],
      [40, 14, 3],
      [46, 40, 6],
      [22, 44, 3],
      [32, 30, 2],
    ]) {
      g.beginPath();
      g.arc(X + a, Y + b + Math.sin(t / 500 + a + x) * 1.5, r, 0, 7);
      g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,.5)';
    g.fillRect(X + 10, Y + 52, 30, 3);
  } else if (z === 'chute') {
    g.fillStyle = '#120818';
    g.beginPath();
    g.arc(X + 32, Y + 34, 23, 0, 7);
    g.fill();
    g.strokeStyle = '#d9a84a';
    g.lineWidth = 5;
    g.stroke();
    g.strokeStyle = '#7a5a9a';
    g.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(X + 32, Y + 34, 7 + i * 5, t / 300 + i * 2, t / 300 + i * 2 + 2.2);
      g.stroke();
    }
  } else if (z.startsWith('belt')) {
    const d = +z[4],
      dx = [0, 1, 0, -1][d],
      dy = [-1, 0, 1, 0][d];
    g.fillStyle = '#3a3046';
    g.fillRect(X, Y + 8, S, S - 16);
    g.fillStyle = '#e0a030';
    g.fillRect(X, Y + 8, S, 3);
    g.fillRect(X, Y + S - 11, S, 3);
    g.save();
    g.beginPath();
    g.rect(X, Y + 11, S, S - 22);
    g.clip();
    g.strokeStyle = '#bfb0d0';
    g.lineWidth = 4;
    const o = (t / 12) % 24;
    for (let i = -1; i < 4; i++) {
      const c = X + 32 + dx * (i * 24 - 36 + o),
        r = Y + 32 + dy * (i * 24 - 36 + o);
      g.beginPath();
      if (dx) {
        g.moveTo(c - 6 * dx, r - 9);
        g.lineTo(c + 4 * dx, r);
        g.lineTo(c - 6 * dx, r + 9);
      } else {
        g.moveTo(c - 9, r - 6 * dy);
        g.lineTo(c, r + 4 * dy);
        g.lineTo(c + 9, r - 6 * dy);
      }
      g.stroke();
    }
    g.restore();
  }
}
const DARK = () => roomOf(G).rule === 'dark';
function draw(now = performance.now()) {
  if ('textRendering' in g) g.textRendering = 'optimizeSpeed'; // no fi/fl ligatures in the pixel font
  if (!G) return;
  const dt = Math.min(50, now - last);
  last = now;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = false;
  g.fillStyle = '#1a1024';
  g.fillRect(0, 0, 704, 704);
  if (shake > 0 && !calm) {
    g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    shake *= 0.85;
    if (shake < 0.5) shake = 0;
  }
  const r = rlook(),
    a = r.f,
    b = r.a,
    w = r.w,
    hz = k =>
      k === 'lava' && G.room === 'bakery' ? tint('tray', 'tile_lava', (h, s, l) => [28, s * 0.8, l * 0.9]) : null;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const edge = x < 1 || y < 1 || x > 9 || y > 9,
        v = edge ? 1 : G.block[y][x],
        z = !edge && G.haz[y][x];
      if (v === 1) spr(w, x, y, { img: wtile(w) });
      else if (z === 'lava' || z === 'water') spr('tile_' + z, x, y, { img: hz(z) });
      else {
        tile(a, x, y);
        if ((x * 7 + y * 5 + G.floor) % 9 === 0) spr(b, x, y, { img: rtile(b), a: 0.4 });
        if (z && z !== 'jam') special(z, x, y, now);
      } // the second floor tile only shows through, so it never looks like rubble in the way
      if (z === 'jam') {
        g.fillStyle = '#7a1f5cc8';
        g.beginPath();
        g.roundRect(x * S + 5, y * S + 7, S - 10, S - 12, 14);
        g.fill();
        g.fillStyle = '#b23c86';
        g.fillRect(x * S + 14, y * S + 16, 10, 6);
        g.fillRect(x * S + 40, y * S + 34, 6, 6);
        g.fillStyle = '#f2a0d0';
        g.fillRect(x * S + 16, y * S + 16, 4, 3);
      }
      if (v > 1) {
        shadow(x, y, 0.36, 0.4);
        spr(r.props[v - 2], x, y);
      }
    }
  walls();
  // the tile under the mouse gets a frame when you could stand there
  if (hov && !screen && !aim && !isW(hov.x, hov.y)) {
    const { x, y } = hov;
    if (
      !boxAt(G, x, y) &&
      !bombAt(G, x, y) &&
      !toyAt(G, x, y) &&
      !npcAt(G, x, y) &&
      !(lava(G, x, y) && !has(G, 'slippers')) &&
      !(water(G, x, y) && !has(G, 'boots'))
    ) {
      g.strokeStyle = 'rgba(255,244,216,.75)';
      g.lineWidth = 3;
      g.strokeRect(x * S + 4, y * S + 4, S - 8, S - 8);
    }
  }
  for (const o of G.toys || []) {
    shadow(o.x, o.y, 0.34, 0.4);
    spr('toy_block', o.x, o.y, {
      img:
        o.id % 3
          ? tint('toy' + (o.id % 3), 'toy_block', (h, s, l) => [(h + [0, 130, 210][o.id % 3]) % 360, s, l])
          : null,
    });
  }
  if (G.visit && G.visit.k) {
    const v = G.visit,
      n = v.t <= 1 ? 'dog_run' : { dig: 'dog_dig', potion: 'dog_potion', shield: 'dog_shield', bark: 'dog_bark' }[v.k],
      to = n === 'dog_run' ? G.stairs : v.k === 'bark' ? null : G.p;
    shadow(v.x, v.y, 0.24, 0.3);
    spr(n, v.x, v.y, { ...breathe(now, 77, 1), flip: to ? to.x < v.x : false });
  }
  if (G.npc) {
    const n = G.npc,
      f = FOLK[n.k],
      bob = calm ? 0 : Math.sin(now / 400) * 0.05;
    shadow(n.x, n.y, 0.3, 0.3);
    spr(f[0], n.x, n.y + (n.k === 'agatha' ? bob - 0.08 : 0), {
      ...breathe(now, 7, 1),
      a: n.k === 'agatha' ? 0.88 : 1,
      flip: G.p.x < n.x,
    });
    if (!n.done) {
      g.fillStyle = '#fff4d8';
      g.strokeStyle = '#1a1024';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(n.x * S + 50, n.y * S + 2, 12, 0, 7);
      g.fill();
      g.stroke();
      g.fillStyle = '#1a1024';
      g.font = '600 20px "Pixelify Sans",monospace';
      g.textAlign = 'center';
      g.fillText('?', n.x * S + 50, n.y * S + 9);
      g.textAlign = 'left';
    } else spr('heart', n.x + 0.35, n.y - 0.6, { s: 0.7 });
  }
  for (const o of G.boxes || []) {
    if (r.box !== 'candle') shadow(o.x, o.y, 0.32, 0.34);
    if (r.box === 'candle') {
      if (o.lit) {
        const q = g.createRadialGradient(o.x * S + 32, o.y * S + 20, 4, o.x * S + 32, o.y * S + 20, 110);
        q.addColorStop(0, '#ffc46a55');
        q.addColorStop(1, '#ffc46a00');
        g.fillStyle = q;
        g.fillRect(o.x * S - 90, o.y * S - 90, 244, 244);
      }
      spr('candle', o.x, o.y, { img: o.lit ? null : tint('unlit', 'candle', (h, s, l) => [h, s * 0.15, l * 0.6]) });
    } else spr(r.box || 'barrel', o.x, o.y);
  }
  // a torch-lit room: darker towards the edges
  const P = pos[1] || G.p,
    l = g.createRadialGradient(P.x * S + 32, P.y * S + 32, 120, P.x * S + 32, P.y * S + 32, 620);
  l.addColorStop(0, '#ffb75e2e');
  l.addColorStop(0.45, '#ff9a4a14');
  l.addColorStop(1, '#1e0b1e8c');
  for (const [x, y, n] of [
    [2, 0, 'banner'],
    [8, 0, 'banner'],
    [0, 5, 'candle'],
    [10, 5, 'candle'],
  ])
    spr(n, x, y);
  spr('stairs_down', G.stairs.x, G.stairs.y, { a: locked(G) ? 0.45 : 1 });
  if (locked(G)) spr('iron_gate', G.stairs.x, G.stairs.y);
  g.fillStyle = l;
  g.fillRect(0, 0, 704, 704);
  for (const [x, y] of [
    [0, 5],
    [10, 5],
  ]) {
    const q = 150 + (calm ? 0 : 8 * Math.sin(now / 170 + x)),
      w = g.createRadialGradient(x * S + 32, y * S + 24, 4, x * S + 32, y * S + 24, q);
    w.addColorStop(0, '#ffc46a66');
    w.addColorStop(1, '#ffc46a00');
    g.fillStyle = w;
    g.fillRect(0, 0, 704, 704);
  }
  const pulse = calm ? 0.45 : 0.36 + 0.14 * Math.sin(now / 130);
  for (const m of G.marks) {
    g.fillStyle = `rgba(255,60,60,${pulse})`;
    g.fillRect(m.x * S + 3, m.y * S + 3, S - 6, S - 6);
    g.strokeStyle = '#ff8d7a';
    g.lineWidth = 3;
    g.strokeRect(m.x * S + 5, m.y * S + 5, S - 10, S - 10);
  }
  if (aim && !screen && aim !== 'pot' && aim !== 'wait' && !(aim === 'item' && !G.active)) {
    const ring = (q, c) => {
        g.strokeStyle = c;
        g.lineWidth = 4;
        g.strokeRect(q.x * S + 4, q.y * S + 4, S - 8, S - 8);
      },
      ln = (a, b) => {
        g.setLineDash([10, 8]);
        g.strokeStyle = '#ffd27a';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(a.x * S + 32, a.y * S + 32);
        g.lineTo(b.x * S + 32, b.y * S + 32);
        g.stroke();
        g.setLineDash([]);
      };
    if (aim === 'fire') {
      g.fillStyle = '#c86bff2e';
      for (let y = 1; y < 10; y++)
        for (let x = 1; x < 10; x++)
          if (!solid(G, x, y) && cheb({ x, y }, G.p) <= flameRange(G) && sight(G, G.p, { x, y }))
            g.fillRect(x * S, y * S, S, S);
      targets(G, G.p, flameRange(G))
        .slice(0, on('hearth') > 1 ? 2 : 1)
        .forEach(e => {
          ln(G.p, e);
          ring(e, '#ffd27a');
        });
    }
    const vt = aim === 'swap' && tradeTarget(G);
    if (vt) {
      ln(G.p, vt);
      ring(G.p, '#ff5470');
      ring(vt, '#ff5470');
    } else if (aim === 'swap' && !G.cat.away) {
      ln(G.p, G.cat);
      ring(G.p, '#ffd27a');
      ring(G.cat, '#ffd27a');
    }
    if (aim === 'item' && (G.active === 'letter' || G.active === 'turnip')) {
      const v = victim(G);
      if (v) {
        ln(G.p, v);
        ring(v, '#ffd27a');
      }
    }
    if (aim === 'item' && G.active === 'duster') dusty(G).forEach(v => ring(v, '#ffb0e0'));
    if (aim === 'item' && G.active === 'globe') targets(G, G.p, 9).forEach(v => ring(v, '#9fe3ff'));
    if (aim === 'nip') {
      const q = nipSpot(G);
      if (q) {
        if (!G.cat.away) ln(G.cat, q.e);
        ring(q.e, '#ffd27a');
        if (!FOES[q.e.k].boss) {
          const n = { x: q.e.x + q.dx * (q.into ? 1.4 : 1), y: q.e.y + q.dy * (q.into ? 1.4 : 1) };
          g.save();
          g.translate(n.x * S + 32, n.y * S + 32);
          g.rotate(Math.atan2(q.dy, q.dx));
          g.fillStyle = q.into ? '#ff7a3c' : '#ffd27a';
          g.strokeStyle = '#1a1024';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(20, 0);
          g.lineTo(-8, -18);
          g.lineTo(-8, 18);
          g.closePath();
          g.stroke();
          g.fill();
          g.restore();
        }
      }
    }
  }
  for (const o of G.items) {
    const y = o.y + (calm ? 0 : Math.sin(now / 300 + o.x) * 0.03),
      big = o.k === 'trinket' || /page|diary|book/.test(o.k);
    if (big) {
      g.fillStyle = o.k === 'hex_page' ? 'rgba(255,84,112,.3)' : 'rgba(255,221,130,.32)';
      g.beginPath();
      g.arc(o.x * S + 32, o.y * S + 38, 26 + (calm ? 0 : 3 * Math.sin(now / 350)), 0, 7);
      g.fill();
    }
    if (o.k === 'trinket') spr(T[o.t][0], o.x, y);
    else if (o.k === 'charm_page')
      spr('spellbook', o.x, y, {
        img: tint('pg+', 'spellbook', (h, s, l) => (h > 250 && h < 330 ? [42, 0.85, Math.min(0.85, l + 0.22)] : null)),
      });
    else if (o.k === 'hex_page')
      spr('cursed_book', o.x, y, {
        img: tint('pg-', 'cursed_book', (h, s, l) => (h > 250 && h < 330 ? [350, 0.8, l] : null)),
      });
    else if (o.k === 'late_book') spr('spellbook', o.x, y, { img: LATE() });
    else spr(o.k === 'diary' ? 'grimoire' : o.k === 'snack' ? SNACK[G.room] || 'healing' : o.k, o.x, y);
  }
  for (let y = 1; y < 10; y++)
    for (let x = 1; x < 10; x++)
      if (G.haz[y][x] === 'lava') {
        g.fillStyle = `rgba(255,170,40,${calm ? 0.18 : 0.14 + 0.1 * Math.sin(now / 400 + x * 2 + y)})`;
        g.fillRect(x * S, y * S, S, S);
      }
  for (const o of G.bombs)
    spr(rlook().bomb || 'bomb', x0(o, now), o.y, { s: o.lit && !calm ? 1.05 + 0.1 * Math.sin(now / 60) : 1 });
  const all = [...G.foes, { ...G.p, me: 1 }, ...(G.cat.away ? [] : [{ ...G.cat, cat: 1 }])];
  for (const e of all) {
    const p = (pos[e.id] = pos[e.id] || { x: e.x, y: e.y });
    const k = calm || e.jump ? 1 : Math.min(1, dt / 55);
    p.x += (e.x - p.x) * k;
    p.y += (e.y - p.y) * k;
  }
  G.foes.forEach(e => (e.jump = 0));
  all.sort((a, b) => pos[a.id].y - pos[b.id].y);
  for (const e of all) {
    let { x, y } = pos[e.id];
    const u = bumps[e.id];
    if (u) {
      const t = (now - u.t) / 150;
      if (t < 1) {
        const s = Math.sin(t * Math.PI) * 0.35;
        x += u.dx * s;
        y += u.dy * s;
      } else delete bumps[e.id];
    }
    const hop = hopOf(e, pos[e.id]),
      air = y;
    y -= hop;
    if (!e.down && !e.asleep)
      shadow(
        x,
        air,
        e.cat
          ? 0.26
          : FOES[e.k] && (FOES[e.k].boss || FOES[e.k].mini)
            ? 0.46
            : FOES[e.k] && FOES[e.k].small
              ? 0.22
              : 0.3,
        0.32 - hop * 0.8,
      );
    const br = breathe(now, e.id, FOES[e.k] && FOES[e.k].still);
    const hurtNow = flash[e.id] && now - flash[e.id] < 170;
    if (hurtNow) g.filter = 'brightness(2.2)';
    if (e.me) {
      const n =
        flash[1] && now - flash[1] < 320
          ? 'elis_hurt'
          : busy === 'cast'
            ? 'elis_cast_s'
            : busy === 'broom'
              ? 'elis_broom'
              : 'elis_walk';
      if (G.shield) {
        g.strokeStyle = '#8fe0ff';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(x * S + 32, y * S + 36, 36, 0, 7);
        g.stroke();
      }
      spr(n, x, y, { ...br, flip: e.face < 0, img: witchLook(n) });
      if (G.book) spr('spellbook', x + 0.3, y - 0.55, { s: 0.6, img: LATE() });
      if (G.bone) spr('bone', x + 0.3, y - 0.5, { s: 0.6 });
    } else if (e.cat) {
      const n =
        leap > now ? 'cat_leap' : e.plan === 'sleep' ? 'cat_sleeping' : e.plan === 'hide' ? 'cat_angry' : 'cat_walk';
      spr(n, x, y, { ...(e.plan === 'sleep' ? breathe(now, e.id, 1) : {}), img: catLook(n), flip: e.face < 0 });
      if (e.plan === 'sleep') {
        g.fillStyle = '#fff';
        g.font = '600 20px "Pixelify Sans",monospace';
        g.fillText(L.zzz, x * S + 34, y * S + 20);
      } else if (e.plan !== 'follow') spr(e.plan === 'hunt' ? 'sword' : 'shield', x + 0.28, y - 0.42, { s: 0.8 });
      if (e.fed) spr('fish', x - 0.3, y - 0.45, { s: 0.7 });
    } else if (e.down) spr('skeleton_bones', x, y);
    else if (e.asleep) {
      spr('mimic_book_shut', x, y, { s: 0.9 });
      if (G.passive === 'glasses') spr('skull', x + 0.3, y - 0.45, { s: 0.8 });
    } else {
      const n = frame(e);
      spr(n, x, y, {
        ...br,
        flip: e.k === 'mirror_witch' ? G.p.x > e.x : G.p.x < e.x,
        s: e.k === 'mother_fluff' ? 1.1 - 0.1 * (e.ph || 1) : 1,
        img:
          e.k === 'mirror_witch'
            ? tint('mirror', 'elis_walk', (h, s, l) => [205, 0.45, Math.min(0.92, l * 0.6 + 0.4)])
            : e.k === 'gold_mouse'
              ? tint('goldm', 'mouse', (h, s, l) => [46, 0.95, Math.min(0.92, l * 1.1 + 0.12)])
              : null,
      });
      if (e.k === 'gold_mouse') {
        spr('sparkle', x + 0.3 + (calm ? 0 : 0.05 * Math.sin(now / 150)), y - 0.4, { s: 0.55, a: 0.8 });
        g.fillStyle = '#ffd76a';
        g.font = '600 18px "Pixelify Sans",monospace';
        g.fillText(10 - (e.run || 0) + '', x * S + 4, y * S + 10);
      }
      if (e.shy && e.k === 'towel_ghost') {
        g.fillStyle = '#ffd1e0';
        g.font = '600 18px "Pixelify Sans",monospace';
        g.fillText(L.eep, x * S + 38, y * S + 10);
      }
      // the alarm clock's countdown, what the sheep have counted so far, the cupcake union's shield and monsters in a hurry
      const note = (t, c) => {
        g.font = '600 22px "Pixelify Sans",monospace';
        g.textAlign = 'center';
        g.lineWidth = 5;
        g.strokeStyle = '#1a1024';
        g.strokeText(t, x * S + 32, y * S - 2);
        g.fillStyle = c;
        g.fillText(t, x * S + 32, y * S - 2);
        g.textAlign = 'left';
      };
      if (e.k === 'alarm_clock' && !e.ally && !e.stun)
        note((e.ring || 5) + '', (e.ring || 5) < 3 ? '#ff8d7a' : '#ffe9a8');
      if (e.k === 'sheep' && !e.ally && !e.stun && G.sheep) note(G.sheep + '/3', G.sheep > 1 ? '#ff8d7a' : '#ffe9a8');
      if (e.hurry && !e.stun && !FOES[e.k].still) note('» »', '#ffb75e');
      if (union(G, e)) spr('shield', x + 0.3, y - 0.4, { s: 0.6 });
      if (e.loot) {
        spr('gold_coins', x + 0.3, y - 0.5, { s: 0.6 });
        g.fillStyle = '#ffd76a';
        g.font = '600 18px "Pixelify Sans",monospace';
        g.fillText(6 - (e.run || 0) + '', x * S + 4, y * S + 10);
      }
      if (e.ally) spr('heart', x, y - 0.75 + (calm ? 0 : 0.05 * Math.sin(now / 200)), { s: 1 });
      if (e.burn)
        spr('purple_flame', x + (calm ? 0 : Math.sin(now / 90) * 0.04), y - 0.3, {
          s: 1.1,
          a: 0.9,
          img: look.fire(),
        });
      if (e.stun) {
        g.fillStyle = '#8fd3ff';
        g.font = '600 20px "Pixelify Sans",monospace';
        g.fillText(L.stunned, x * S - 6, y * S + 8);
      }
      const bw = FOES[e.k].boss || FOES[e.k].mini ? 84 : 46,
        X = x * S + 32 - bw / 2,
        Y = y * S + S - 3;
      g.fillStyle = '#1a1024';
      g.fillRect(X - 2, Y - 2, bw + 4, 8);
      g.fillStyle = e.ally ? '#ff9ec0' : '#ff5a5a';
      g.fillRect(X, Y, bw * Math.max(0, e.hp / e.max), 4);
    }
    g.filter = 'none';
  }
  // the candle cave is dark, except near you, near Whiskers and near lit candles; danger stays visible
  if (DARK()) {
    const d = document.createElement('canvas');
    d.width = d.height = 704;
    const q = d.getContext('2d');
    q.fillStyle = 'rgba(10,4,16,.8)';
    q.fillRect(0, 0, 704, 704);
    q.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r) => {
      const z = q.createRadialGradient(x * S + 32, y * S + 32, r * 0.35, x * S + 32, y * S + 32, r);
      z.addColorStop(0, '#000');
      z.addColorStop(1, '#0000');
      q.fillStyle = z;
      q.fillRect(0, 0, 704, 704);
    };
    hole(P.x, P.y, 190);
    if (!G.cat.away) hole((pos[2] || G.cat).x, (pos[2] || G.cat).y, 90);
    for (const o of G.boxes || []) hole(o.x, o.y, o.lit ? 170 : 46);
    if (G.stairs) hole(G.stairs.x, G.stairs.y, 50);
    if (G.npc) hole(G.npc.x, G.npc.y, 70);
    if (G.visit && G.visit.k) hole(G.visit.x, G.visit.y, 60);
    g.drawImage(d, 0, 0);
    for (const m of G.marks) {
      g.strokeStyle = '#ff8d7a';
      g.lineWidth = 3;
      g.strokeRect(m.x * S + 5, m.y * S + 5, S - 10, S - 10);
    }
  }
  if (G.room === 'moon') {
    g.fillStyle = 'rgba(60,80,160,.16)';
    g.fillRect(0, 0, 704, 704);
  }
  // a big health bar for the boss, on the top wall
  const boss = G.foes.find(e => (FOES[e.k].boss || FOES[e.k].mini) && !e.down);
  if (boss) {
    const X = 152,
      W = 400;
    g.fillStyle = '#1a1024e6';
    g.fillRect(X - 8, 6, W + 16, 52);
    g.strokeStyle = '#5b3a52';
    g.lineWidth = 2;
    g.strokeRect(X - 8, 6, W + 16, 52);
    g.font = '600 20px "Pixelify Sans",monospace';
    g.textAlign = 'left';
    g.fillStyle = '#ffe9c9';
    g.fillText(nm(boss.k), X, 27);
    g.textAlign = 'right';
    g.fillStyle = '#d8b9cf';
    g.fillText(Math.max(0, boss.hp) + ' / ' + boss.max, X + W, 27);
    g.fillStyle = '#3a2233';
    g.fillRect(X, 35, W, 14);
    g.fillStyle = boss.ally ? '#ff9ec0' : '#ff5a5a';
    g.fillRect(X, 35, W * Math.max(0, boss.hp / boss.max), 14);
    g.fillStyle = '#ffffff33';
    g.fillRect(X, 35, W * Math.max(0, boss.hp / boss.max), 4);
    g.textAlign = 'center';
  }
  fx = fx.filter(f => now - f.s < f.d);
  for (const f of fx) {
    const t = Math.max(0, (now - f.s) / f.d);
    if (now < f.s) continue;
    if (f.n !== undefined) {
      const nt = f.c === 'name';
      g.font = `600 ${nt ? Math.min(50, 1150 / f.n.length) : 30}px "Pixelify Sans",monospace`;
      g.textAlign = 'center';
      if (nt) g.globalAlpha = Math.min(1, 3 * (1 - t));
      const X = f.x * S + 32,
        Y = f.y * S + 16 - (nt ? 0 : t * 30);
      g.lineWidth = 6;
      g.strokeStyle = '#1a1024';
      g.strokeText(f.n, X, Y);
      g.fillStyle = f.c === 'me' ? '#ff7d7d' : f.c === 'heal' ? '#a9ec67' : '#fff0c9';
      g.fillText(f.n, X, Y);
      g.textAlign = 'left';
      g.globalAlpha = 1;
    } else {
      let x = f.x,
        y = f.y;
      if (f.from) {
        x = f.from[0] + (f.x - f.from[0]) * Math.min(1, t * 1.6);
        y = f.from[1] + (f.y - f.from[1]) * Math.min(1, t * 1.6);
      }
      spr(f.k, x, y - 0.2, { a: 1 - t * t, s: 1 + t * 0.5, img: f.img, flip: f.flip });
    }
  }
}
const LATE = () => tint('late', 'spellbook', (h, s, l) => (h > 250 && h < 330 ? [150, 0.55, l] : null));
const SNACK = { mushrooms: 'healing', bakery: 'teapot', moon: 'sparkle', cats: 'fish' };
const frame = e => {
  const k = sk(e.k);
  if (e.k === 'pot_crab') return e.flip ? 'pot_crab_act' : k;
  if (e.k === 'sir_kettle')
    return e.tired ? 'sir_kettle_tired' : e.charge ? 'sir_kettle_act' : e.block ? 'sir_kettle_block' : k; // spoon raised: he charges next turn
  if (e.k === 'lady_grey') return e.call ? 'lady_grey_cups' : e.act ? 'lady_grey_act' : e.rage ? 'lady_grey_angry' : k;
  // Lady Looking Glass: admiring herself, throwing shards, swapping you, attacking, shielding, being mended; blue while a wisp lives, cracked when nearly beaten
  if (e.k === 'looking_glass') {
    const t = G.turn;
    return e.vain === t
      ? k + '_vain'
      : e.mv === 'shatter'
        ? k + '_shatter'
        : e.swap === t
          ? k + '_swap'
          : e.act
            ? k + '_act'
            : e.shield >= t
              ? k + '_shield'
              : e.healed === t
                ? k + '_green'
                : G.foes.some(o => o.k === 'will_o_wisp' && !o.ally)
                  ? k + '_blue'
                  : e.hp <= e.max / 4
                    ? k + '_cracked'
                    : e.hp <= e.max / 2
                      ? k + '_angry'
                      : k;
  }
  if (e.k === 'armored_spider' && e.bare) return k + '_bare';
  if (e.k === 'will_o_wisp' || e.k === 'heal_wisp')
    return e.act ? k + '_act' : e.stun ? k + '_hurt' : e.k === 'heal_wisp' && e.hp < e.max ? k + '_sad' : k;
  if (e.k === 'sock_serpent') return e.knot ? k + '_tangle' : e.stun ? k + '_dizzy' : e.act ? k + '_act' : k;
  // the Baron shows what he is about to do; surprised when a new phase starts, cross in the last one
  if (e.k === 'baron')
    return e.mv
      ? k + '_' + (e.mv === 'socks' ? 'socks' : e.mv)
      : e.phat === G.turn
        ? k + '_surprised'
        : e.ph === 3
          ? k + '_angry'
          : k;
  if (e.k === 'mother_fluff' && e.call) return 'mother_fluff_split';
  if (e.k === 'flying_book' && e.stun) return 'flying_book_act';
  if (e.k === 'snapdragon' && F.snapdragon_act)
    return Math.abs(G.p.x - e.x) + Math.abs(G.p.y - e.y) <= 2 ? 'snapdragon_act' : k; // jaws open as a warning one step before it can bite
  return (e.act || e.shy || e.loot || e.curl || (e.k === 'sheep' && e.rest)) && F[k + '_act'] ? k + '_act' : k;
};
let leap = 0;
const x0 = (o, now) => (o.lit && !calm ? o.x + 0.03 * Math.sin(now / 25) : o.x);
const loop = n => {
  draw(n);
  requestAnimationFrame(loop);
};

function play() {
  const now = performance.now();
  let s = '';
  for (const e of G.ev) {
    if (e.t === 'bump') {
      bumps[e.id] = { ...e, t: now };
      if (e.id === 1) {
        busy = 'broom';
        setTimeout(() => {
          if (busy === 'broom') busy = 0;
        }, 220);
      }
    }
    if (e.t === 'num') {
      fx.push({ x: e.x, y: e.y, n: e.n, c: e.c, s: now, d: 750 });
      if (e.id) flash[e.id] = now;
      if (e.c === 'me') {
        shake = 12;
        s = 'me';
      } else if (!s) s = 'hit';
    }
    if (e.t === 'fx') {
      fx.push({
        ...e,
        img: e.cold ? tint('s+', 'sparkle', hue(190, 1, 0)) : FXL[e.k] && look[FXL[e.k]](),
        s: now,
        d: e.from ? 520 : 450,
      });
      if (e.k === 'purple_flame') {
        s = 'fire';
        busy = 'cast';
        setTimeout(() => (busy = 0), 260);
      }
      if (e.k === 'paw') {
        if (!s) s = 'cat';
        leap = now + 380;
      }
    }
    if (e.t === 'quake') {
      shake = 22;
      s = 'me';
    }
    if (e.t === 'puff') fx.push({ k: 'sparkle', x: e.x, y: e.y, s: now, d: 420 });
    if (e.t === 'boom') fx.push({ k: e.k, x: e.x, y: e.y, s: now, d: 380 });
  }
  G.ev = [];
  return s;
}

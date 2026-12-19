// Sprites: recolouring, the look of each spell and of the Little Witch, icons for the panel and the screens

// Recoloured sprites: fn gets hue, saturation, lightness and the row, and returns new ones (or nothing to keep the pixel)
const TC = {},
  HSL = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const M = Math.max(r, g, b),
      m = Math.min(r, g, b),
      d = M - m,
      l = (M + m) / 2;
    return [
      d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0,
      d ? d / (1 - Math.abs(2 * l - 1)) : 0,
      l,
    ];
  },
  RGB = (h, s, l) =>
    [0, 8, 4].map(n => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    });
function tint(key, n, fn, rim) {
  if (TC[key]) return TC[key];
  const f = F[n],
    c = document.createElement('canvas');
  c.width = f.w;
  c.height = f.h;
  const q = c.getContext('2d');
  q.drawImage(img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  const D = q.getImageData(0, 0, f.w, f.h),
    d = D.data;
  for (let i = 0; i < d.length; i += 4)
    if (d[i + 3]) {
      const t = fn(...HSL(d[i], d[i + 1], d[i + 2]), Math.floor(i / 4 / f.w));
      if (t) [d[i], d[i + 1], d[i + 2]] = RGB(...t);
    }
  q.putImageData(D, 0, 0);
  if (rim) {
    const o = document.createElement('canvas');
    o.width = f.w;
    o.height = f.h;
    const z = o.getContext('2d');
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      z.drawImage(c, a, b);
    z.globalCompositeOperation = 'source-in';
    z.fillStyle = rim;
    z.fillRect(0, 0, f.w, f.h);
    z.globalCompositeOperation = 'source-over';
    z.drawImage(c, 0, 0);
    TC[key] = o;
    o.url = o.toDataURL();
    return o;
  }
  c.url = c.toDataURL();
  return (TC[key] = c);
}
const GOLD = '#ffd76a',
  BLOOD = '#ff5470';
const hue =
  (to, sat = 1, up = 0) =>
  (h, s, l) =>
    s > 0.12 ? [to, Math.min(1, s * sat), Math.max(0, Math.min(1, l + up))] : null;
// The look of each basic follows the side you picked for it
const side = (a, b) => (G && G.boons[a] ? 'charm' : G && G.boons[b] ? 'hex' : '');
const look = {
  fire: () =>
    (
      ({
        charm: () => tint('f+', 'purple_flame', hue(42, 1.2, 0.04)),
        hex: () => tint('f-', 'purple_flame', hue(108, 1.2, -0.02)),
      })[side('hearth', 'hell')] || (() => null)
    )(),
  swap: () =>
    (
      ({
        charm: () => tint('s+', 'sparkle', hue(190, 1, 0)),
        hex: () => tint('s-', 'sparkle', hue(350, 1.3, -0.08)),
      })[side('safe', 'trade')] || (() => null)
    )(),
  nip: () =>
    (
      ({
        charm: () =>
          tint(
            'n+',
            'catnip',
            (h, s, l) => (h > 230 && h < 320 && s > 0.1 ? [45, 1, Math.min(0.8, l + 0.1)] : null),
            GOLD,
          ),
        hex: () => tint('n-', 'catnip', (h, s, l) => (h > 60 && h < 170 && s > 0.15 ? [350, 0.75, l * 0.9] : null)),
      })[side('loyal', 'feral')] || (() => null)
    )(),
  broom: () =>
    (
      ({
        charm: () =>
          tint('b+', 'broom', (h, s, l) =>
            s > 0.15 ? [h > 38 ? 48 : 28, h > 38 ? 1 : s * 0.5, Math.min(0.92, l + 0.22)] : null,
          ),
        hex: () => tint('b-', 'broom', (h, s, l) => (s > 0.15 ? [350, 0.8, l * 0.8] : null)),
      })[side('clean', 'blood')] || (() => null)
    )(),
  paw: () =>
    (
      ({ charm: () => null, hex: () => tint('p-', 'paw', hue(350, 1, -0.05)) })[side('loyal', 'feral')] || (() => null)
    )(),
  slash: () =>
    (
      ({
        charm: () => tint('c+', 'crescent_slash', hue(50, 1.2, 0.05)),
        hex: () => tint('c-', 'crescent_slash', hue(350, 1.4, -0.15)),
      })[side('clean', 'blood')] || (() => null)
    )(),
};
const FXL = { purple_flame: 'fire', sparkle: 'swap', paw: 'paw', crescent_slash: 'slash' };
const catLook = n => {
  const z = side('loyal', 'feral');
  return tint(
    n + z,
    n,
    (h, s, l) =>
      h > 70 && h < 160 && s > 0.3 ? (z === 'hex' ? [352, 1, 0.55] : z === 'charm' ? [46, 1, 0.6] : null) : null,
    z === 'hex' ? '#c22445' : z === 'charm' ? '#e9b949' : '#b79acb',
  );
};
// Her clothes: light for charms, dark red for hexes. With both, the dress is light and the hat is dark.
const witchLook = n => {
  const c = tally(G, CHARMS),
    h = tally(G, HEXES);
  if (!c && !h) return null;
  const light = (a, s, l) => [196, 0.55, Math.min(0.88, l + 0.26)],
    dark = (a, s, l) => [350, 0.8, l * 0.72];
  return tint(n + (c && h ? 'both' : c ? 'c' : 'h'), n, (a, s, l, y) =>
    a > 250 && a < 335 && s > 0.15 && l < 0.62 ? ((c && h ? y < 16 : !c) ? dark(a, s, l) : light(a, s, l)) : null,
  );
};
const icL = (c, n, s) => {
  if (!c) return ic(n, s);
  const f = F[n],
    [x, y, w, h] = f.b,
    k = Math.min(s / Math.max(w, h), s / 16);
  return `<i aria-hidden="true" style="width:${w * k}px;height:${h * k}px;margin:${(s - h * k) / 2}px ${(s - w * k) / 2}px;background-image:url(${c.url});background-size:${f.w * k}px auto;background-position:${-x * k}px ${-y * k}px"></i>`;
};
const ic = (n, s = 32) => {
  const f = F[n],
    [x, y, w, h] = f.b,
    k = Math.min(s / Math.max(w, h), s / 16),
    W2 = w * k,
    H2 = h * k;
  return `<i aria-hidden="true" style="width:${W2}px;height:${H2}px;margin:${(s - H2) / 2}px ${(s - W2) / 2}px;background-size:${320 * k}px auto;background-position:${-(f.x + x) * k}px ${-(f.y + y) * k}px"></i>`;
};
const cast = a =>
  `<div class="cast">${a
    .map(([n, k]) => {
      const f = F[n],
        [x, y, w, h] = f.b;
      return `<i aria-hidden="true" style="width:${w * k}px;height:${h * k}px;background-size:${320 * k}px auto;background-position:${-(f.x + x) * k}px ${-(f.y + y) * k}px"></i>`;
    })
    .join('')}</div>`;

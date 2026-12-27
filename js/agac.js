// Ağaç çizimi: büyüme oranından (0–1) ağacı çizer. Aynı tohum her zaman aynı ağacı verir.

const TURLER = [
  { ad: 'Kiraz', c: ['#2f7d4b', '#4fa563', '#8fd488'], cicek: '#ffd3dd', goz: '#e8505b', meyve: '#d21f45' },
  { ad: 'Limon', c: ['#3c7f36', '#63ab47', '#a4d866'], cicek: '#fffdf0', goz: '#f2b705', meyve: '#ffd02e' },
  { ad: 'Jakaranda', c: ['#5a4795', '#8168c4', '#b6a3ec'], cicek: '#efe8ff', goz: '#5a4795', meyve: '#f7f2ff' },
  { ad: 'Nar', c: ['#2d7259', '#48a07c', '#8bd0a8'], cicek: '#ff9a6b', goz: '#c9302c', meyve: '#c0283a' },
  { ad: 'Portakal', c: ['#2c6e3f', '#489a52', '#86c96f'], cicek: '#ffffff', goz: '#f39c1f', meyve: '#ff8a1e' },
  { ad: 'Akçaağaç', c: ['#a93f22', '#dd6a33', '#ffab58'], cicek: '#ffe1a8', goz: '#a93f22', meyve: '#ffd27d' },
  { ad: 'Elma', c: ['#35803f', '#5cab55', '#9dda7b'], cicek: '#fff0f3', goz: '#e8505b', meyve: '#e23b32' }
];
const EVRE = [[0, 'Filiz'], [.09, 'Fidecik'], [.2, 'Körpe fidan'], [.34, 'Fidan'], [.48, 'Genç ağaç'], [.6, 'Tomurcuklu ağaç'], [.74, 'Çiçekli ağaç'], [.88, 'Meyveli ağaç'], [1, 'Ulu ağaç']];
const evreAd = g => EVRE.reduce((a, e) => g >= e[0] - 1e-9 ? e[1] : a, 'Filiz');

const kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), yv = x => Math.round(x * 10) / 10;
const yaprakYol = (x, y, b, a) => `<path d="M0 0Q${yv(b * .5)} ${yv(-b * .55)} ${yv(b)} 0Q${yv(b * .5)} ${yv(b * .3)} 0 0" transform="translate(${yv(x)} ${yv(y)}) rotate(${yv(a)})"/>`;

function agacCiz(g, T, tohumu) {
  if (g < .1) {
    const h = 38 + g * 110, n = 1 + Math.floor(g / .03); let s = `<path d="M0 2Q${yv(4 + g * 20)} ${yv(-h / 2)} 0 ${yv(-h)}" fill="none" stroke="${T.c[0]}" stroke-width="${yv(4.5 + g * 8)}" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) {
      const y = -h + i * 17, b = 30 - i * 3 + g * 20, x = i ? 2 : 0;
      s += `<g fill="${T.c[1]}">${yaprakYol(x, y, b, -24 + i * 8)}</g><g fill="${T.c[2]}" transform="scale(-1 1)">${yaprakYol(-x, y, b * .92, -30 + i * 8)}</g>`;
    }
    return s;
  }
  const D = 1 + (g - .1) / .9 * 5.1, L = 42 + g * 11, W = 4.5 + g * 13, uc = []; let dal = '';
  (function git(x, y, a, len, w, d, yol) {
    const f = kis(D - d), r = zar(tohumu + yol), l = len * (.35 + .65 * f), x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l, e = (r() - .5) * l * .25;
    dal += `<path d="M${yv(x)} ${yv(y)}Q${yv((x + x2) / 2 + e)} ${yv((y + y2) / 2)} ${yv(x2)} ${yv(y2)}" stroke-width="${yv(Math.max(1.2, w * (.5 + .5 * f)))}"/>`;
    if (D - d - 1 <= 0 || d >= 6) { uc.push([x2, y2, .55 + .45 * f, r(), r()]); return; }
    if (d >= 2) uc.push([x2, y2, .8, r(), r()]);
    const n = d === 1 || (d === 2 && r() < .4) ? 3 : 2, ac = .42 + r() * .16;
    for (let i = 0; i < n; i++) {
      let b = a + (i - (n - 1) / 2) * ac * (n === 3 ? 1.1 : 1.5) + (r() - .5) * .22;
      b = kis(b, -Math.PI * .97, -Math.PI * .03);
      git(x2, y2, b, len * (.74 + r() * .12), w * .66, d + 1, yol + i);
    }
  })(0, 3, -Math.PI / 2, L * 1.15, W, 0, 'k');
  const R = 13 + g * 6, top = (k, dx, dy, o) => uc.map(u => `<circle cx="${yv(u[0] + dx * R)}" cy="${yv(u[1] + dy * R)}" r="${yv(R * u[2] * o * (.88 + u[3] * .24))}"/>`).join('');
  let s = `<g fill="none" stroke="var(--govde)" stroke-linecap="round">${dal}</g><g fill="${T.c[0]}">${top(0, .22, .34, 1.06)}</g><g fill="${T.c[1]}">${top(1, 0, 0, 1)}</g><g fill="${T.c[2]}">${top(2, -.26, -.34, .52)}</g>`;
  const ci = kis((g - .56) / .2), me = kis((g - .84) / .16);
  if (ci > 0) s += uc.filter(u => u[4] < ci * .55).map(u => { const x = u[0] + (u[3] - .5) * R * 1.3, y = u[1] + (u[4] * 2 - .5) * R, b = 2.5 * (.5 + .5 * ci); return [0, 1, 2, 3, 4].map(i => `<circle cx="${yv(x + Math.cos(i * 1.257) * b)}" cy="${yv(y + Math.sin(i * 1.257) * b)}" r="${yv(b)}" fill="${T.cicek}"/>`).join('') + `<circle cx="${yv(x)}" cy="${yv(y)}" r="${yv(b * .6)}" fill="${T.goz}"/>`; }).join('');
  if (me > 0) s += uc.filter(u => u[4] > 1 - me * .15).map(u => `<circle cx="${yv(u[0])}" cy="${yv(u[1] + R * .55)}" r="${yv(5.2 * me)}" fill="${T.meyve}"/><circle cx="${yv(u[0] - 1.6)}" cy="${yv(u[1] + R * .55 - 1.6)}" r="${yv(1.3 * me)}" fill="#fff" opacity=".7"/>`).join('');
  return s;
}

const ORMAN_YER = [[52, 262, .2], [330, 258, .22], [100, 250, .15], [288, 247, .16], [22, 246, .14], [366, 244, .15], [72, 240, .11], [312, 237, .12], [128, 240, .1], [262, 238, .1]];

// Bitkiler: çiçekler, kaktüs ve ağaçlar. Kişi tohumu seçer, damlalar seçim sırasıyla bitkileri büyütür.
// Biten her bitki çiftliğin bahçesine taşınır.

const BITKI = {
  papatya: { ad: 'Papatya', tur: 'cicek', damla: 8, c: ['#3d7d3a', '#5aa14b', '#8fcf6f'], p: ['#ffffff', '#efe9dc', '#f6c21c'] },
  lale: { ad: 'Lale', tur: 'cicek', damla: 10, c: ['#3b7a44', '#58a05a', '#8ccf7d'], p: ['#e8344e', '#ff7088', '#a81d35'] },
  lavanta: { ad: 'Lavanta', tur: 'cicek', damla: 10, c: ['#56806a', '#7aa58a', '#a9cdb3'], p: ['#8c6cc8', '#b79be8', '#6a4ea8'] },
  gul: { ad: 'Gül', tur: 'cicek', damla: 12, c: ['#2f6b3a', '#4f9150', '#86c27a'], p: ['#d6264a', '#f25b79', '#99142f'] },
  aycicegi: { ad: 'Ayçiçeği', tur: 'cicek', damla: 12, c: ['#3c7a2e', '#5c9e3f', '#93cf6c'], p: ['#ffc61a', '#f5a40c', '#6b3f1d'] },
  kaktus: { ad: 'Kaktüs', tur: 'kaktus', damla: 14, c: ['#2f7a48', '#4f9e5e', '#86c987'], p: ['#ff7aa8', '#ffb3cb', '#ffd34d'] },
  kiraz: { ad: 'Kiraz ağacı', tur: 'agac', damla: 24, T: 0 }, limon: { ad: 'Limon ağacı', tur: 'agac', damla: 24, T: 1 },
  jakaranda: { ad: 'Jakaranda', tur: 'agac', damla: 24, T: 2 }, nar: { ad: 'Nar ağacı', tur: 'agac', damla: 24, T: 3 },
  portakal: { ad: 'Portakal ağacı', tur: 'agac', damla: 24, T: 4 }, akcaagac: { ad: 'Akçaağaç', tur: 'agac', damla: 24, T: 5 },
  elma: { ad: 'Elma ağacı', tur: 'agac', damla: 24, T: 6 }
};
for (const k in BITKI) { BITKI[k].id = k; if (BITKI[k].tur === 'agac') Object.assign(BITKI[k], { c: TURLER[BITKI[k].T].c, Tr: TURLER[BITKI[k].T] }); }
const testKac = B => Math.max(2, Math.round(B.damla / 3)); // 10 soruluk test yaklaşık 3 damla verir

// Damlaları seçilen tohum sırasına dağıtır. simdi: büyüyen bitki (yoksa tohum bekleniyor), ic: onun damlası.
function bitkiDurum(damla) {
  let k = damla; const biten = [];
  for (const id of S.tohum.s) { const B = BITKI[id]; if (!B) continue; if (k >= B.damla) { biten.push(id); k -= B.damla; } else return { biten, simdi: id, ic: k }; }
  return { biten, simdi: null, ic: k };
}
const bitkiBoy = (B, ic) => Math.pow(kis(ic / B.damla), B.tur === 'agac' ? .72 : .85);
function bitkiEvre(B, g) {
  if (B.tur === 'agac') return evreAd(g);
  const E = B.tur === 'kaktus' ? [[0, 'Minik kaktüs'], [.3, 'Büyüyen kaktüs'], [.5, 'Kollu kaktüs'], [.85, 'Çiçekli kaktüs'], [1, 'Koca kaktüs']] : [[0, 'Filiz'], [.2, 'Fide'], [.38, 'Gövdeli fide'], [.5, 'Tomurcuk'], [.68, 'Açan çiçek'], [1, 'Tam çiçek']];
  return E.reduce((a, e) => g >= e[0] - 1e-9 ? e[1] : a, E[0][1]);
}

const ell = (x, y, rx, ry, a, f) => `<ellipse cx="${yv(x)}" cy="${yv(y)}" rx="${yv(rx)}" ry="${yv(ry)}" transform="rotate(${yv(a)} ${yv(x)} ${yv(y)})" fill="${f}"/>`;
const sap = (h, sw, w, c) => `<path d="M0 2Q${yv(sw)} ${yv(-h / 2)} 0 ${yv(-h)}" fill="none" stroke="${c}" stroke-width="${yv(w)}" stroke-linecap="round"/>`;
function yapraklar(B, h, g, n, b) {
  let s = '';
  for (let i = 0; i < n; i++) { const y = -h * (.16 + i * .16), sol = i % 2; s += `<g fill="${B.c[sol ? 1 : 2]}">${yaprakYol(0, y, b * (1 - i * .12), sol ? 200 : -20)}</g>`; }
  return s;
}
function papatyaBas(x, y, o, sc, B) {
  const R = (5 + o * 13) * sc; let s = '';
  for (let i = 0; i < 14; i++) { const a = i * 360 / 14; s += ell(x + Math.cos(a * Math.PI / 180) * R * .62, y + Math.sin(a * Math.PI / 180) * R * .62, R * .48, R * .17 + 1, a, i % 2 ? B.p[1] : B.p[0]); }
  return s + `<circle cx="${yv(x)}" cy="${yv(y)}" r="${yv((3 + o * 5) * sc)}" fill="${B.p[2]}"/><circle cx="${yv(x - 1.5 * sc)}" cy="${yv(y - 1.5 * sc)}" r="${yv(1.4 * sc)}" fill="#fff6c8"/>`;
}

function cicekCiz(B, g, sd) {
  if (B.tur === 'agac') return agacCiz(g, B.Tr, sd);
  const r = zar(sd), sw = (r() - .5) * 10;
  if (B.tur === 'kaktus') {
    if (g < .14) { const R = 5 + g * 50; return `<circle cx="0" cy="${yv(-R + 1)}" r="${yv(R)}" fill="${B.c[1]}"/><path d="M0 ${yv(-2 * R + 2)}V0M${yv(-R * .5)} ${yv(-R * 1.8)}Q${yv(-R * .7)} ${yv(-R)} ${yv(-R * .5)} ${yv(-R * .2)}M${yv(R * .5)} ${yv(-R * 1.8)}Q${yv(R * .7)} ${yv(-R)} ${yv(R * .5)} ${yv(-R * .2)}" stroke="${B.c[0]}" stroke-width="1.4" fill="none"/>`; }
    const W = 12 + g * 22, H = 18 + g * 76, t = -H + W / 2; let s = '';
    if (g >= .45) { const k = kis((g - .45) / .3); s += `<path d="M${yv(-W * .4)} ${yv(-H * .4)}H${yv(-W * .95)}V${yv(-H * .4 - H * .32 * k)}" fill="none" stroke="${B.c[1]}" stroke-width="${yv(W * .44)}" stroke-linecap="round" stroke-linejoin="round"/>`; }
    if (g >= .65) { const k = kis((g - .65) / .25); s += `<path d="M${yv(W * .4)} ${yv(-H * .56)}H${yv(W * .92)}V${yv(-H * .56 - H * .26 * k)}" fill="none" stroke="${B.c[1]}" stroke-width="${yv(W * .4)}" stroke-linecap="round" stroke-linejoin="round"/>`; }
    s += `<path d="M${yv(-W / 2)} 2V${yv(t)}A${yv(W / 2)} ${yv(W / 2)} 0 0 1 ${yv(W / 2)} ${yv(t)}V2Z" fill="${B.c[1]}"/><path d="M${yv(W * .12)} 0V${yv(t + 2)}" stroke="${B.c[2]}" stroke-width="${yv(W * .16)}" stroke-linecap="round" opacity=".8"/>`;
    s += `<g stroke="${B.c[0]}" stroke-width="1.5" fill="none"><path d="M${yv(-W * .24)} 0V${yv(t + W * .08)}M${yv(W * .3)} 0V${yv(t + W * .12)}"/></g><g stroke="#f7f3dc" stroke-width="1.1" stroke-linecap="round">`;
    for (let i = 0; i < 8 + g * 14; i++) { const x = (r() - .5) * W * .8, y = -r() * (H - W * .3); s += `<path d="M${yv(x - 1.6)} ${yv(y)}h3.2M${yv(x)} ${yv(y - 1.6)}v3.2"/>`; }
    s += '</g>';
    if (g >= .85) { const o = kis((g - .85) / .15), y = -H - 1; for (let i = 0; i < 6; i++) s += ell(Math.cos(i * 1.047) * 4 * o, y - 3 + Math.sin(i * 1.047) * 4 * o, 3.4 * o + 1, 2 * o + .8, i * 60, i % 2 ? B.p[1] : B.p[0]); s += `<circle cx="0" cy="${yv(y - 3)}" r="${yv(1.5 + o * 1.5)}" fill="${B.p[2]}"/>`; }
    return s;
  }
  if (g < .12) return agacCiz(g * .8, B, sd);
  const o = kis((g - .55) / .45); let s = '';
  if (B.id === 'papatya') {
    const h = 22 + g * 92; s += sap(h, sw, 3 + g * 2.5, B.c[0]) + yapraklar(B, h, g, 1 + Math.floor(g * 4), 12 + g * 12);
    if (g >= .82) { const k = kis((g - .82) / .18); s += `<path d="M${yv(sw * .3)} ${yv(-h * .45)}Q16 ${yv(-h * .6)} ${yv(20 * k + 4)} ${yv(-h * .72)}" fill="none" stroke="${B.c[0]}" stroke-width="2.4" stroke-linecap="round"/>` + papatyaBas(20 * k + 4, -h * .72, k, .62, B); }
    s += g < .55 ? ell(0, -h, 4 + g * 8, 5 + g * 9, 0, B.c[1]) + (g > .4 ? ell(0, -h - 2 - g * 6, 2 + g * 4, 2 + g * 3, 0, B.p[0]) : '') : papatyaBas(0, -h, o, 1, B);
  } else if (B.id === 'lale') {
    const h = 20 + g * 78, w = 4 + (g < .45 ? g * 6 : 3 + o * 10), ht = 8 + g * 8 + o * 6, y = -h;
    s += `<path d="M-2 2Q${yv(-14 - g * 14)} ${yv(-h * .3)} ${yv(-6 - g * 8)} ${yv(-h * .62)}Q${yv(-4)} ${yv(-h * .3)} 2 2Z" fill="${B.c[1]}"/><path d="M2 2Q${yv(16 + g * 12)} ${yv(-h * .25)} ${yv(8 + g * 6)} ${yv(-h * .5)}Q4 ${yv(-h * .25)} -1 2Z" fill="${B.c[2]}"/>` + sap(h, sw * .5, 3 + g * 2, B.c[0]);
    if (g >= .3) {
      const c = g < .45 ? B.c[1] : B.p[2];
      s += `<path d="M0 ${yv(y)}C${yv(-w)} ${yv(y - ht * .1)} ${yv(-w * 1.05)} ${yv(y - ht * .95)} ${yv(-w * .35)} ${yv(y - ht * 1.05)}Q${yv(-w * .1)} ${yv(y - ht * .6)} 0 ${yv(y)}Z" fill="${c}"/><path d="M0 ${yv(y)}C${yv(w)} ${yv(y - ht * .1)} ${yv(w * 1.05)} ${yv(y - ht * .95)} ${yv(w * .35)} ${yv(y - ht * 1.05)}Q${yv(w * .1)} ${yv(y - ht * .6)} 0 ${yv(y)}Z" fill="${c}"/>`;
      s += `<path d="M0 ${yv(y + 1)}C${yv(-w * .75)} ${yv(y - ht * .3)} ${yv(-w * .5)} ${yv(y - ht)} 0 ${yv(y - ht * 1.15)}C${yv(w * .5)} ${yv(y - ht)} ${yv(w * .75)} ${yv(y - ht * .3)} 0 ${yv(y + 1)}Z" fill="${g < .45 ? B.c[2] : B.p[0]}"/>`;
      if (g >= .45) s += `<path d="M${yv(-w * .2)} ${yv(y - ht * .3)}Q0 ${yv(y - ht * .8)} ${yv(w * .15)} ${yv(y - ht * .95)}" stroke="${B.p[1]}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    }
  } else if (B.id === 'gul') {
    const h = 20 + g * 84; s += sap(h, sw, 3 + g * 2, B.c[0]);
    for (let y = -10; y > -h + 8; y -= 13) s += `<path d="M${yv(sw * (-y / h) * .9)} ${y}l4 -2l-3 4z" fill="${B.c[0]}"/>`;
    for (let i = 0; i < 1 + Math.floor(g * 3); i++) { const y = -h * (.25 + i * .2), sg = i % 2 ? -1 : 1; s += `<g fill="${B.c[1 + i % 2]}" transform="translate(0 ${yv(y)}) scale(${sg} 1)">${yaprakYol(0, 0, 13 + g * 6, -30)}${yaprakYol(10, -5, 8 + g * 4, -70)}${yaprakYol(10, -3, 8 + g * 4, 10)}</g>`; }
    if (g >= .3 && g < .5) s += ell(0, -h - 5 - g * 6, 3 + g * 6, 5 + g * 9, 0, B.p[2]) + `<path d="M-6 ${yv(-h + 1)}L0 ${yv(-h - 8)}L6 ${yv(-h + 1)}" fill="${B.c[1]}"/>`;
    if (g >= .5) {
      const R = 6 + o * 13, y = -h - R * .6;
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; s += `<circle cx="${yv(Math.cos(a) * R * .5)}" cy="${yv(y + Math.sin(a) * R * .45)}" r="${yv(R * .55)}" fill="${B.p[2]}"/>`; }
      s += `<circle cx="0" cy="${yv(y)}" r="${yv(R * .78)}" fill="${B.p[0]}"/><path d="M${yv(-R * .5)} ${yv(y + R * .1)}A${yv(R * .5)} ${yv(R * .45)} 0 1 1 ${yv(R * .4)} ${yv(y + R * .25)}M${yv(-R * .25)} ${yv(y)}A${yv(R * .25)} ${yv(R * .22)} 0 1 1 ${yv(R * .2)} ${yv(y + R * .1)}" fill="none" stroke="${B.p[1]}" stroke-width="${yv(1.2 + o * 1.3)}" stroke-linecap="round"/>`;
      s += `<path d="M${yv(-R * .7)} ${yv(-h + 2)}L${yv(-R * .2)} ${yv(-h - 3)}M${yv(R * .7)} ${yv(-h + 2)}L${yv(R * .2)} ${yv(-h - 3)}" stroke="${B.c[0]}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  } else if (B.id === 'aycicegi') {
    const h = 24 + g * 128; s += sap(h, sw, 4 + g * 4, B.c[0]);
    for (let i = 0; i < 1 + Math.floor(g * 4); i++) { const y = -h * (.18 + i * .17), sol = i % 2; s += `<g fill="${B.c[sol ? 1 : 2]}">${yaprakYol(0, y, (20 + g * 18) * (1 - i * .1), sol ? 195 : -15)}</g>`; }
    if (g < .5) s += `<circle cx="0" cy="${yv(-h)}" r="${yv(4 + g * 14)}" fill="${B.c[1]}"/>` + (g > .35 ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => ell(Math.cos(i * .785) * (5 + g * 12), -h + Math.sin(i * .785) * (5 + g * 12), 3 + g * 3, 1.5 + g * 1.5, i * 45, B.p[0])).join('') : '');
    else {
      const R = 9 + o * 16; s += `<g transform="rotate(-8 0 ${yv(-h)})">`;
      for (let i = 0; i < 22; i++) { const a = i * 360 / 22; s += ell(Math.cos(a * Math.PI / 180) * R, -h + Math.sin(a * Math.PI / 180) * R, R * .42, R * .15 + 1, a, i % 2 ? B.p[1] : B.p[0]); }
      s += `<circle cx="0" cy="${yv(-h)}" r="${yv(R * .66)}" fill="${B.p[2]}"/><circle cx="0" cy="${yv(-h)}" r="${yv(R * .42)}" fill="#4d2b12"/>`;
      for (let i = 0; i < 10; i++) s += `<circle cx="${yv(Math.cos(i * 2.4) * R * .5 * Math.sqrt((i + 1) / 10))}" cy="${yv(-h + Math.sin(i * 2.4) * R * .5 * Math.sqrt((i + 1) / 10))}" r="1.2" fill="#8a5a2b"/>`;
      s += '</g>';
    }
  } else if (B.id === 'lavanta') {
    const k = 3 + Math.floor(g * 4);
    s += `<g fill="${B.c[2]}">${[-1, 1, -.5, .5].map((d, i) => `<path d="M0 2Q${yv(d * 16)} -6 ${yv(d * (14 + g * 12))} ${yv(-8 - g * 14 - i * 2)}Q${yv(d * 6)} -4 0 2Z"/>`).join('')}</g>`;
    for (let i = 0; i < k; i++) {
      const a = (i - (k - 1) / 2) * .16 + (r() - .5) * .08, L = (18 + g * 82) * (.82 + r() * .25), x = Math.sin(a) * L, y = -Math.cos(a) * L;
      s += `<path d="M0 2Q${yv(x * .3)} ${yv(y * .5)} ${yv(x)} ${yv(y)}" stroke="${B.c[1]}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      if (g > .3) { const n = Math.floor((g - .25) * 14); for (let j = 0; j < n; j++) { const t = j / Math.max(1, n), px = x * (1 - t * .25), py = y + t * (8 + g * 22); s += ell(px + (j % 2 ? 2 : -2), py, 2.2 + g, 3 + g * 1.4, j % 2 ? 25 : -25, (j + i) % 3 ? B.p[0] : B.p[1]); } }
    }
  }
  return s;
}

// Ana ekran sahnesi. damla: toplam damla, kus: günün hedefi tamamlandı mı.
function bahce(damla, kus) {
  const D = bitkiDurum(damla), B = D.simdi && BITKI[D.simdi], g = B ? bitkiBoy(B, D.ic) : 0;
  const son = D.biten.slice(-ORMAN_YER.length).reverse();
  const arka = ORMAN_YER.slice(0, son.length).map(([x, y, o], i) => { const A = BITKI[son[i]], n = D.biten.length - 1 - i; return `<g transform="translate(${x} ${y}) scale(${yv(o * (A.tur === 'agac' ? 1.5 : 2.6))})">${A.tur === 'agac' ? agacCiz(.7, A.Tr, 'ag' + n) : cicekCiz(A, 1, 'ag' + n)}</g>`; }).reverse().join('');
  const ot = [[60, 306], [98, 322], [300, 304], [336, 320], [250, 326], [140, 330], [30, 332], [372, 300]].map(([x, y], i) => `<path d="M${x} ${y}q-3 -8 -6 -10M${x} ${y}q0 -9 1 -13M${x} ${y}q3 -7 7 -9"/>` + (i % 2 ? '' : `<circle cx="${x + 12}" cy="${y - 4}" r="2.6" fill="var(--cicek)" stroke="none"/>`)).join('');
  const gen = B ? (B.tur === 'agac' ? 16 + g * 74 : 12 + g * 26) : 30;
  const ana = B ? `<g class="salla">${cicekCiz(B, g, 'ag' + D.biten.length)}</g>` : `<path d="M-30 2Q0 -16 30 2Z" fill="var(--govde)" opacity=".75"/><g transform="translate(12 -6) rotate(8)"><path d="M0 0V-30" stroke="var(--govde)" stroke-width="3"/><rect x="-12" y="-44" width="24" height="18" rx="3" fill="var(--zemin)" stroke="var(--govde)" stroke-width="2"/><circle cx="0" cy="-35" r="4" fill="#f25b79"/><circle cx="0" cy="-35" r="1.6" fill="#ffd34d"/></g>`;
  const lbl = B ? `${bitkiEvre(B, g)}, ${B.ad}` : 'Tohum bekleyen toprak';
  return `<svg class="sahne" viewBox="0 0 390 350" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(lbl)}">
  <defs><linearGradient id="gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--gok1)"/><stop offset="1" style="stop-color:var(--gok2)"/></linearGradient></defs>
  <rect x="-600" y="-400" width="1600" height="760" fill="url(#gok)"/>
  <circle class="gunes" cx="298" cy="112" r="34" fill="var(--isik)"/><path class="ay" d="M285 80A34 34 0 1 0 330 124A31 31 0 0 1 285 80Z" fill="var(--isik)"/>
  <g class="yildiz" fill="#fff"><circle cx="60" cy="90" r="1.6"/><circle cx="120" cy="52" r="1.2"/><circle cx="210" cy="78" r="1.5"/><circle cx="350" cy="60" r="1.3"/><circle cx="34" cy="150" r="1.2"/><circle cx="340" cy="170" r="1.5"/></g>
  <path d="M-600 238Q-300 170 -60 226Q60 170 170 222Q270 176 390 220Q700 170 1000 240V400H-600Z" fill="var(--tepe1)"/>
  <path d="M-600 262Q-200 220 60 246Q220 214 390 246Q700 216 1000 262V400H-600Z" fill="var(--tepe2)"/>${arka}
  <path d="M-600 330Q-200 290 195 276Q590 290 1000 330V420H-600Z" fill="var(--cim)"/>
  <ellipse cx="200" cy="292" rx="${yv(gen)}" ry="${yv(4 + (B ? g : .5) * 8)}" fill="var(--golge)"/>
  <g stroke="var(--ot)" stroke-width="2" stroke-linecap="round" fill="none">${ot}</g>
  <g transform="translate(195 290)">${ana}</g>
  ${kus ? '<g transform="translate(262 296)"><ellipse rx="11" ry="9" fill="#4f8fd0"/><circle cx="9" cy="-9" r="6.5" fill="#4f8fd0"/><path d="M15 -10l7 2l-7 2z" fill="#ffb02e"/><circle cx="11" cy="-10.5" r="1.3" fill="#12202c"/><path d="M-4 -2q-12 -2 -16 4q10 4 17 1z" fill="#2f6aa8"/><path d="M-1 8v5M4 8v5" stroke="#a8642a" stroke-width="1.6"/></g>' : ''}</svg>`;
}

// Tohum kesesi kartındaki küçük resim
const tohumResim = B => `<svg viewBox="${B.tur === 'agac' ? '-168 -258 336 264' : B.id === 'aycicegi' ? '-70 -198 140 204' : '-58 -138 116 144'}" aria-hidden="true">${cicekCiz(B, 1, 'kese' + B.id)}</svg>`;

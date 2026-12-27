// Çiftlik evi: sekiz parça, her biri on iki kademe. Kademe 0 başlangıçtır; her yükseltme Emek Puanı ile alınır.
// Modeller gl3.js'teki ağ kurucuyla örülür. Evin önü +z yönüne bakar.

const EV = [
  { k: 'duvar', ad: 'Duvarlar', ikon: 'duvar', taban: 40, k12: ['Ham tahta', 'Zımparalı tahta', 'Kütük duvar', 'Kerpiç', 'Badanalı kerpiç', 'Moloz taş', 'Kesme taş', 'Tuğla örgü', 'Bağdadi karkas', 'Gül kurusu sıva', 'Çini kuşaklı', 'Mermer ve çini'] },
  { k: 'cati', ad: 'Çatı', ikon: 'cati', taban: 40, k12: ['Saman örtü', 'Sazlık örtü', 'Tahta kaplama', 'Ahşap pul', 'Arduvaz', 'Kiremit', 'Sırlı yeşil kiremit', 'Çatı penceresi', 'Bakır çatı', 'Patinalı bakır', 'Rüzgârgüllü çatı', 'Fenerli köşk çatısı'] },
  { k: 'pencere', ad: 'Pencereler', ikon: 'pencere', taban: 30, k12: ['Bez perdeli delik', 'Tahta kepenk', 'Küçük camlı', 'Beyaz çerçeve', 'Yeşil panjur', 'Saksılı pencere', 'Dantel perdeli', 'Çift kanatlı', 'Kemerli pencere', 'Şeftali kemer', 'Vitray', 'Cumba'] },
  { k: 'kapi', ad: 'Kapı', ikon: 'kapi', taban: 30, k12: ['Bez perde', 'Çakma tahta', 'Çapraz kuşaklı', 'Kırmızı boyalı', 'Demir halkalı', 'Camlı tepelik', 'Çift kanat', 'Kemerli kapı', 'Saçaklı kapı', 'Fenerli giriş', 'Oymalı ceviz', 'Gül kemerli kapı'] },
  { k: 'merdiven', ad: 'Merdiven', ikon: 'merdiven', taban: 25, k12: ['Tek taş', 'Tahta kasa', 'İki tahta basamak', 'Taş basamaklar', 'Tırabzanlı basamak', 'Tuğla merdiven', 'Küçük veranda', 'Saksılı veranda', 'Korkuluklu veranda', 'Salıncaklı veranda', 'Mermer basamak', 'Mermer veranda'] },
  { k: 'cit', ad: 'Çit', ikon: 'cit', taban: 25, k12: ['İp ve kazık', 'Çubuk çit', 'Örme dal', 'Sırıklı çit', 'Sivri tahta', 'Beyaz çit', 'Pastel çit', 'Kuru taş duvar', 'Taş ve tahta', 'Demir parmaklık', 'Gül sarmaşıklı', 'Kemer kapılı bahçe'] },
  { k: 'baca', ad: 'Baca', ikon: 'baca', taban: 20, k12: ['Saç boru', 'Çamur baca', 'Taş baca', 'Tuğla baca', 'Şapkalı baca', 'Badanalı baca', 'Çifte baca', 'Leylek yuvalı', 'Çinili baca', 'Bakır külahlı', 'Kalpli duman', 'Yıldızlı duman'] },
  { k: 'yol', ad: 'Bahçe yolu', ikon: 'yol', taban: 20, k12: ['Toprak yol', 'Çakıl', 'Basamak taşları', 'Tahta kalas', 'Kum ve taş', 'Arnavut kaldırımı', 'Tuğla yol', 'Çiçekli tuğla', 'Kayrak taşı', 'Mozaik', 'Fenerli mozaik', 'Gül kemerli yol'] }
];
const EVK = Object.fromEntries(EV.map(e => [e.k, e]));
// k. kademeye çıkmanın bedeli (k = 1…11)
const evFiyat = (p, k) => EVK[p] ? Math.round(EVK[p].taban * Math.pow(1.3, k - 1) / 5) * 5 : 0;
const evSeviye = p => kis(S.ev.p[p] || 0, 0, 11);

const KIP_CAM = 6; // gündüz cam, gece sarı ışık
const EW = 8, ED = 6, EH = 3.2, ER = 2.9, E0 = .4; // en, boy, duvar, çatı yüksekliği, subasman
const DUVM = [['#ab7a4d', 'tahtaD'], ['#d8a56d', 'tahtaY'], ['#b5763f', 'kutuk'], ['#dfb67d', 'siva'], ['#f5eedf', 'siva'], ['#bbb9ad', 'moloz'], ['#e0d2b4', 'kesme'], ['#ffffff', 'tugla'], ['#f7f1e3', 'siva'], ['#f5b7bb', 'siva'], ['#fcefd4', 'siva'], ['#f9f6f0', 'mermer']];
const CATM = [['#e8c266', 'saman', .5], ['#bba860', 'saman', .55], ['#a06e43', 'tahtaD', .24], ['#b07a4c', 'pul', .28], ['#6b7b93', 'arduvaz', .28], ['#d95c3f', 'kiremit', .3], ['#3fa277', 'kiremit', .3], ['#cf4d3e', 'kiremit', .3], ['#e0904f', 'bakir', .26], ['#74c6ab', 'bakir', .26], ['#bf463c', 'kiremit', .32], ['#7f8ae0', 'kiremit', .32]];

// Beşik çatı: mahya x boyunca. w,d: en ve boy (saçak dahil), h: yükseklik
function besik(x, y, z, w, d, h, c, doku, kal = .28) {
  const boy = Math.hypot(d / 2, h), a = Math.atan2(h, d / 2);
  for (const yon of [0, Math.PI]) al(() => { it(x, y + h, z); dY(yon); dX(a); kutu(0, -.02, boy / 2, w, kal, boy, c, doku, { ust: c, ustd: doku }); });
  kutu(x, y + h + kal * .55, z, w + .06, .2, .42, ton(c, .84));
}
function ucgen(x, y, z, d, h, c, doku) { // ±x kalkan duvarı
  const q = .25; for (const s of [1, -1]) yuz([[x * s, y, z + d / 2 * s], [x * s, y, z - d / 2 * s], [x * s, y + h, z], [x * s, y + h, z]], [[-d / 2 * q, y * q], [d / 2 * q, y * q], [0, (y + h) * q], [0, (y + h) * q]], c, doku, [s, 0, 0]);
}
const cam = (w, h, x = 0, y = 0, z = 0, d = .08, doku = 'cam') => kipte(KIP_CAM, 0, () => kutu(x, y, z, w, h, d, '#ffffff', doku));
const cicekli = (x, y, z, w, n, r = ['kirA', 'kirB', 'kirC', 'kirD']) => { kipte(KIP.kati, 0, () => { for (let i = 0; i < n; i++) res(x - w / 2 + (i + .5) * w / n, y, z, .34, .45, r[i % r.length]); }); };
const saksiKutu = (w, y, z, c = '#a8643a') => { kutu(0, y, z, w, .26, .3, c); kutu(0, y + .22, z, w - .1, .06, .22, '#5b8f45'); cicekli(0, y + .24, z, w, Math.round(w * 4)); };

// Pencere: ortası x=0, denizliği y=0, yüzü +z
function pencereKur(L, sark = 0) {
  const w = L >= 7 ? 1.4 : 1.15, h = L >= 8 ? 1.55 : 1.3, cer = ['#7a4f2f', '#8b5a35', '#8b5a35', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#fdf8ee', '#fdf8ee', '#ffc9a3', '#e8d6b0', '#ffffff'][L];
  if (L === 0) { kipte(KIP_CAM, 0, () => kutu(0, 0, 0, w, h, .06, '#4a3324')); kutu(0, h - .55, .06, w + .1, .5, .06, '#e9dcc0', 'post'); return; }
  if (L === 11) { // cumba
    kutu(0, -.35, .3, w + .5, .35, .75, '#e9e2d4'); kutu(0, 0, .3, w + .36, h + .1, .66, '#fdf8ee'); cam(w + .1, h - .1, 0, .05, .62, .06); for (const s of [-1, 1]) kipte(KIP_CAM, 0, () => kutu(s * (w / 2 + .17), .05, .3, .06, h - .1, .42, '#ffffff', 'cam'));
    kutu(0, .05, .68, .08, h - .1, .05, cer); kutu(0, h * .55, .68, w + .1, .08, .05, cer); kutu(0, h + .1, .32, w + .7, .16, .95, '#7f8ae0', 'kiremit'); kutu(0, h + .24, .22, w + .3, .16, .6, '#6f79cc'); al(() => { it(0, -.3, .78); saksiKutu(w + .3, 0, 0, '#d9a24a'); }); return;
  }
  cam(w, h, 0, 0, .02, .06, L === 10 ? 'vitray' : 'cam');
  if (L >= 8 && L <= 10) { for (const [ww, yy] of [[w * .8, h], [w * .5, h + .16]]) { cam(ww, .17, 0, yy, .02, .06, L === 10 ? 'vitray' : 'cam'); kutu(0, yy + .1, .05, ww + .22, .12, .12, cer); } for (const s of [-1, 1]) kutu(s * w * .45, h, .05, .16, .2, .12, cer); }
  else kutu(0, h, .05, w + .24, .14, .14, cer);
  for (const s of [-1, 1]) kutu(s * (w / 2 + .05), 0, .05, .13, h, .13, cer);
  kutu(0, -.1, .08, w + .36, .13, .24, cer);
  if (L !== 10) { kutu(0, 0, .06, .08, h, .06, cer); kutu(0, h * .52, .06, w, .08, .06, cer); }
  if (L === 6 || L === 7) { kutu(0, h * .62, .055, w, h * .38, .04, '#ffffff', 'yun'); }
  if (L === 1 || L === 4 || L === 5 || L === 6 || L === 7 || L === 9) { const kc = { 1: '#8f5f38', 4: '#3f8a5a', 5: '#3f8a5a', 6: '#4f9b86', 7: '#3f6fb0', 9: '#ef8f7a' }[L]; for (const s of [-1, 1]) al(() => { it(s * (w / 2 + .36), 0, .06); if (sark && s === 1) { it(0, h * .5, .05); dZ(-.45); it(0, -h * .5, 0); } kutu(0, 0, 0, .46, h, .08, kc, L === 1 ? 'tahtaD' : 'tahtaY'); }); }
  if (L >= 5 && L !== 10) saksiKutu(w + .1, -.36, .2, L >= 8 ? '#c98a4a' : '#a8643a');
  if (L === 10) kutu(0, -.28, .1, w + .5, .18, .3, '#d9b04a');
}
// Kapı: eşiği y=0, yüzü +z
function kapiKur(L, sark = 0) {
  const w = L >= 6 ? 1.45 : 1.15, h = 2.1, c = ['#cbb48a', '#8f6038', '#9a6a40', '#cf4436', '#3f7d5c', '#3f6fb0', '#8a4f2c', '#7a4527', '#a35a30', '#8d4a2a', '#6b3a22', '#f08fa5'][L], cer = L >= 9 ? '#fdf4e0' : L >= 3 ? '#f7efdd' : '#6b4527';
  if (L === 0) { kutu(0, 0, 0, w, h, .06, '#3a2618'); for (const x of [-.36, 0, .36]) kutu(x, h * .3, .06, .34, h * .7, .06, c, 'post'); kutu(0, h, .05, w + .3, .14, .16, cer); return; }
  al(() => { if (sark) { it(-w / 2, 0, 0); dZ(.1); it(w / 2, 0, .1); } kutu(0, 0, .02, w, h, .1, c, 'tahtaD'); if (L === 2) for (const a of [-1, 1]) al(() => { it(0, h / 2, .09); dZ(a * .95); kutu(0, -h * .54, 0, .16, h * 1.08, .05, '#6b4527'); }); if (L >= 6 && L !== 7) kutu(0, 0, .08, .05, h, .04, ton(c, .6)); kutu(L >= 6 ? .14 : w * .34, h * .46, .1, .12, .12, .1, '#f2c14e'); if (L === 4) kutu(0, h * .5, .1, .26, .26, .06, '#4a4a52'); if (L === 10) for (const x of [-.34, .34]) for (const y of [.25, 1.15]) kutu(x, y, .08, .4, .65, .04, '#a5673f'); if (L === 5 || L === 9 || L === 11) cam(w * .55, .5, 0, h * .66, .08, .05); });
  for (const s of [-1, 1]) kutu(s * (w / 2 + .08), 0, .05, .16, h, .18, cer);
  if (L >= 7) { kutu(0, h, .05, w + .32, .16, .18, cer); kutu(0, h + .14, .05, w * .8, .18, .16, cer); kutu(0, h + .3, .05, w * .4, .12, .14, L >= 9 ? '#d9b04a' : cer); } else kutu(0, h, .05, w + .32, .16, .18, cer);
  if (L === 5) { cam(w, .34, 0, h + .14, .03, .06); kutu(0, h + .46, .05, w + .3, .12, .18, cer); }
  if (L === 8 || L === 9 || L === 10) { besik(0, h + .5, .55, w + .9, 1.5, .5, L === 10 ? '#7a4527' : '#c94f3e', 'kiremit', .12); for (const s of [-1, 1]) kutu(s * (w / 2 + .3), h - .1, .5, .1, .6, .1, '#6b4527'); }
  if (L >= 9) for (const s of [-1, 1]) { kutu(s * (w / 2 + .42), 1.45, .16, .1, .1, .3, '#3a3a42'); kipte(KIP_CAM, 0, () => kutu(s * (w / 2 + .42), 1.18, .3, .2, .28, .2, '#ffe9a8')); kutu(s * (w / 2 + .42), 1.46, .3, .26, .06, .26, '#3a3a42'); }
  if (L === 11) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) yaprakTop(s * (w / 2 + .42), .5 + i * .6, .3, .26, ['#3b8a45', '#5cab4a', '#ff8fae'], { n: 9, s: .5, sal: 0 }); for (let i = 0; i < 5; i++) yaprakTop((i - 2) * .42, h + .62 - Math.abs(i - 2) * .12, .3, .28, ['#3b8a45', '#5cab4a', '#ff6f97'], { n: 9, s: .5, sal: 0 }); }
}
// Merdiven ve veranda: kapının önü (z=0 duvar yüzü), eşik yüksekliği E0
function merdivenKur(L) {
  const kor = (x0, x1, z, c, w = .1) => { kutu((x0 + x1) / 2, E0 + .62, z, x1 - x0, .1, w, c); for (let x = x0 + .15; x < x1; x += .32) kutu(x, E0, z, .08, .64, .08, c); };
  if (L === 0) { kutu(0, 0, .5, 1.3, .22, .8, '#a9a89e', 'kaya'); return; }
  if (L === 1) { kutu(0, 0, .45, 1.4, .3, .8, '#a8774a', 'tahtaY'); return; }
  if (L <= 5) { const [c, d] = [['#b98450', 'tahtaY'], ['#c1bfb4', 'moloz'], ['#a8774a', 'tahtaY'], ['#ffffff', 'tugla']][L - 2]; kutu(0, 0, .32, 1.8, .4, .64, c, d); kutu(0, 0, .85, 1.8, .22, .5, c, d); if (L === 4) for (const s of [-1, 1]) { for (const z of [.1, 1]) kutu(s * .98, 0, z, .1, 1.15, .1, '#7a4f2f'); al(() => { it(s * .98, 1.08, .55); kutu(0, 0, 0, .1, .1, 1.1, '#7a4f2f'); }); } return; }
  const mer = L >= 10, c = mer ? '#f6f3ec' : '#c08a52', d = mer ? 'mermer' : 'tahtaY', w = L === 10 ? 4 : 6.2, der = L === 10 ? 1.1 : 2;
  kutu(0, 0, der / 2, w, E0, der, c, d, { ao: 1 }); kutu(0, 0, der + .25, 1.9, E0 * .55, .55, c, d); if (L === 10) { kutu(0, 0, der + .7, 4.4, .14, .7, c, d); return; }
  if (L === 7 || L >= 9) for (const s of [-1, 1]) al(() => { it(s * 1.35, E0, der - .4); sil(0, 0, 0, .2, .28, .4, '#cf6b47'); yaprakTop(0, .62, 0, .3, ['#3f8f47', '#69b957', '#ff9dbb'], { n: 10, s: .5 }); });
  if (L >= 8) { const kc = mer ? '#fbf9f3' : '#fdf8ee'; kor(-w / 2 + .05, -1, der - .08, kc); kor(1, w / 2 - .05, der - .08, kc); for (const s of [-1, 1]) { kutu(s * (w / 2 - .06), E0 + .62, der / 2, .1, .1, der, kc); for (let z = .2; z < der; z += .32) kutu(s * (w / 2 - .06), E0, z, .08, .64, .08, kc); } }
  if (L === 9 || L === 11) { al(() => { it(2.15, E0, .85); kutu(0, .42, 0, 1.3, .1, .55, '#8a4f2c', 'tahtaD'); kutu(0, .5, -.24, 1.3, .5, .08, '#8a4f2c', 'tahtaD'); kutu(0, .5, .02, 1.1, .1, .42, '#f59aa3'); for (const x of [-.55, .55]) for (const z of [-.2, .2]) kutu(x, 0, z, .08, .45, .08, '#6b3a22'); }); }
  if (L === 11) for (const x of [-w / 2 + .1, -1, 1, w / 2 - .1]) { sil(x, E0, der - .1, .16, .14, .9, '#fbf9f3', 'duz', 8); kutu(x, E0 + .86, der - .1, .36, .12, .36, '#e0b341'); }
}
// Baca: çatının üstünde, tabanı çatının içinde
const BACA_H = [1.5, 1.5, 1.6, 1.8, 1.9, 1.9, 1.9, 1.9, 2.1, 2, 2, 2.1];
function bacaKur(L, egri = 0) {
  al(() => {
    if (egri) dZ(.16); const h = BACA_H[L], [c, d] = [['#8d949c', 'duz'], ['#b98458', 'siva'], ['#b3b1a6', 'moloz'], ['#ffffff', 'tugla'], ['#ffffff', 'tugla'], ['#f7f1e4', 'siva'], ['#ffffff', 'tugla'], ['#ffffff', 'tugla'], ['#ffffff', 'cini'], ['#ffffff', 'tugla'], ['#f5b7bb', 'siva'], ['#7f8ae0', 'cini']][L];
    if (L === 0) { sil(0, 0, 0, .18, .18, h, c); sil(0, h, 0, .34, .05, .22, '#6d747c'); return; }
    kutu(0, 0, 0, .95, h, .95, c, d); kutu(0, h, 0, 1.15, .16, 1.15, L >= 8 ? '#e0b341' : '#8f8d84'); kutu(0, h + .14, 0, .6, .04, .6, '#2a211c');
    if (L === 4 || L === 5) { for (const a of [-.35, .35]) for (const b of [-.35, .35]) kutu(a, h + .16, b, .1, .3, .1, '#6d6d66'); kutu(0, h + .44, 0, 1.1, .1, 1.1, '#7a4f38'); }
    if (L === 6) al(() => { it(-5.2, -.1, .2); kutu(0, 0, 0, .8, 1.5, .8, c, d); kutu(0, 1.5, 0, 1, .14, 1, '#8f8d84'); });
    if (L >= 7 && L <= 8) { sil(0, h + .16, 0, .62, .72, .26, '#8a6a3c', 'saman', 9); sil(0, h + .38, 0, .5, .5, .05, '#5f4526', 'duz', 9); }
    if (L >= 9) { sil(0, h + .5, 0, .62, .06, .55, L === 9 ? '#d98a4e' : '#d9b04a'); for (const a of [-.3, .3]) for (const b of [-.3, .3]) kutu(a, h + .16, b, .08, .36, .08, '#6b4a30'); }
  });
}
const bacaYer = () => [EVX + 2.1, E0 + EH + ER - .95 + BACA_H[evSeviye('baca')], EVZ - 1.25]; // dumanın çıktığı yer

const EVX = -1.5, EVZ = -2.6; // evin dünyadaki ortası
// Evin tamamı (yol ve çit hariç). N: bakımsızlık günü
function evKur(p, N = 0) {
  const g = k => kis(p[k] || 0, 0, 11), Lw = g('duvar'), Lr = g('cati'), [dc, dd] = DUVM[Lw], [cc, cd, ck] = CATM[Lr], y0 = E0, x1 = EW / 2, z1 = ED / 2;
  kutu(0, 0, 0, EW + .35, E0, ED + .35, Lw >= 6 ? '#cfc6b0' : '#a8a79c', Lw >= 10 ? 'mermer' : 'moloz');
  kutu(0, y0, 0, EW, EH, ED, dc, dd, { ao: 1 }); ucgen(x1, y0 + EH, 0, ED, ER * ED / (ED + 1.1), dc, dd);
  // duvar süsleri
  if (Lw === 2) for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let j = 0; j < 6; j++) { kutu(sx * (x1 + .16), y0 + j * .5 + (sz > 0 ? 0 : .25), sz * (z1 - .2), .36, .3, .3, '#d79d63'); kutu(sx * (x1 - .2), y0 + j * .5 + .25, sz * (z1 + .16), .3, .3, .36, '#d79d63'); }
  if (Lw === 3 || Lw === 4) kutu(0, y0, 0, EW + .08, .45, ED + .08, Lw === 3 ? '#b98458' : '#b9a98c', 'siva');
  if (Lw === 0) for (const s of [-1, 1]) for (const z of [-1, 1]) kutu(s * x1, y0, z * z1, .28, EH, .28, '#7d5532');
  if (Lw === 8) { const T = '#5f3d26'; for (const x of [-x1, -1.35, 1.35, x1]) kutu(x, y0, z1, .22, EH, .16, T); for (const y of [0, 1.5, EH - .2]) kutu(0, y0 + y, z1, EW, .2, .15, T); for (const z of [-z1, 0, z1]) kutu(x1, y0, z, .16, EH, .22, T); for (const y of [0, 1.5, EH - .2]) kutu(x1, y0 + y, 0, .15, .2, ED, T); for (const s of [-1, 1]) { al(() => { it(s * 2.7, y0 + .85, z1 + .02); dZ(s * .95); kutu(0, -1, 0, .16, 2, .1, T); }); al(() => { it(x1 + .02, y0 + .85, s * 1.5); dX(s * 1); kutu(0, -1, 0, .1, 2, .16, T); }); } kutu(x1, y0 + EH, 0, .16, 2.3, .22, T); }
  if (Lw === 9 || Lw === 6 || Lw === 5) for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let j = 0; j < 6; j++) kutu(sx * (x1 - .12), y0 + j * .53, sz * (z1 - .12), j % 2 ? .5 : .75, .5, j % 2 ? .75 : .5, Lw === 9 ? '#fbf3e2' : Lw === 6 ? '#f0e4ca' : '#d3d1c6');
  if (Lw >= 10) { for (const y of [.12, EH - .72]) kutu(0, y0 + y, 0, EW + .1, .5, ED + .1, '#ffffff', 'cini'); if (Lw === 11) { for (const y of [.05, .62, EH - .8, EH - .2]) kutu(0, y0 + y, 0, EW + .16, .08, ED + .16, '#e0b341'); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kutu(sx * x1, y0, sz * z1, .4, EH, .4, '#fdfbf6', 'mermer'); } }
  // çatı
  const ry = y0 + EH - .28; besik(0, ry, 0, EW + 1, ED + 1.3, ER, cc, cd, ck);
  for (const s of [-1, 1]) for (const z of [0, Math.PI]) al(() => { it(s * (x1 + .44), ry + ER, 0); dY(z); dX(Math.atan2(ER, ED / 2 + .65)); kutu(0, -.12, 2.35, .14, .34, 4.7, Lr >= 9 ? '#e9c25a' : Lr >= 5 ? '#fbf4e4' : '#7d5532'); });
  const dorm = x => al(() => { it(x, ry + .95, 1.75); kutu(0, 0, 0, 1.5, 1.25, 1.9, dc, dd); al(() => { it(0, .22, .98); cam(.8, .8); kutu(0, 0, .04, .07, .8, .06, '#fff'); kutu(0, .38, .04, .8, .07, .06, '#fff'); kutu(0, -.1, .04, 1.05, .12, .14, '#fff'); kutu(0, .8, .04, 1.05, .12, .14, '#fff'); }); al(() => { dY(Math.PI / 2); besik(-.05, 1.15, 0, 2.3, 2, .75, cc, cd, .18); }); yuz([[-.75, 1.25, .95], [.75, 1.25, .95], [0, 1.95, .95], [0, 1.95, .95]], [[0, 0], [.4, 0], [.2, .2], [.2, .2]], dc, dd, [0, 0, 1]); });
  if (Lr === 7 || Lr === 9) dorm(0); if (Lr >= 10) { dorm(-1.9); dorm(1.7); }
  if (Lr === 10) al(() => { it(-2.6, ry + ER + .3, 0); kutu(0, 0, 0, .08, 1.3, .08, '#3a3a42'); kutu(0, .75, 0, .9, .07, .07, '#3a3a42'); kutu(0, .75, 0, .07, .07, .9, '#3a3a42'); kutu(0, 1.25, 0, .7, .34, .08, '#e0b341'); kutu(.36, 1.4, 0, .2, .3, .08, '#e23a2e'); kutu(-.4, 1.42, 0, .25, .34, .08, '#e0b341'); });
  if (Lr === 11) al(() => { it(-.1, ry + ER, 0); kutu(0, -.3, 0, 1.7, .7, 1.7, '#fdf8ee'); cam(1.25, .85, 0, .4, 0, 1.25); for (const a of [-.66, .66]) for (const b of [-.66, .66]) kutu(a, .4, b, .16, .9, .16, '#fdf8ee'); sil(0, 1.25, 0, 1.25, .08, 1.15, '#7f8ae0', 'kiremit', 8); sil(0, 2.35, 0, .12, .04, .55, '#e0b341'); yum(0, 2.95, 0, .14, .14, .14, '#ffd95e', 'duz', 1); });
  // baca, pencereler, kapı, merdiven
  al(() => { it(2.1, ry + ER - 1.25, -1.25); bacaKur(g('baca'), N >= 21); });
  const Lp = g('pencere'), py = y0 + .95, pk = (x, z, a, i) => al(() => { it(x, py, z); dY(a); if (N >= 24 && i % 2 === 0) { cam(1.15, 1.3); for (const e of [-.3, .1, .35]) al(() => { it(0, .75, .1); dZ(e); kutu(0, -.12 + e, 0, 1.7, .24, .07, '#8a6a48', 'tahtaY'); }); } else pencereKur(Lp, N >= 17 && i % 2 === 1); });
  const ww = 2.7; pk(-ww, z1, 0, 0); pk(ww, z1, 0, 1); pk(x1, -1.3, Math.PI / 2, 2); pk(x1, 1.4, Math.PI / 2, 3); pk(-x1, 0, -Math.PI / 2, 4); pk(-ww, -z1, Math.PI, 5); pk(ww * .4, -z1, Math.PI, 6);
  al(() => { it(0, y0, z1); kapiKur(g('kapi'), N >= 21); }); al(() => { it(0, 0, z1 + .15); merdivenKur(g('merdiven')); });
  // çöküş: çatıda delikler, duvarda sarmaşık
  if (N >= 18) { const a = Math.atan2(ER, ED / 2 + .65); [[-2.4, 2.2, .9], [.9, 1.4, .7], [2.6, 3, 1], [-.8, 3.3, .6]].slice(0, Math.min(4, Math.floor((N - 15) / 3))).forEach(([x, u, r]) => al(() => { it(x, ry + ER, 0); dX(a); kutu(0, ck - .01, u, r, .04, r * 1.1, '#2b2019'); kutu(r * .2, ck + .01, u + .1, .1, .06, r * 1.3, '#8a6a48'); kutu(-r * .5, ck, u + r * .7, .5, .1, .24, ton(cc, .7)); })); }
  if (N >= 19) { const k = Math.min(1, (N - 18) / 10); kipte(KIP.hayal, .15, () => { for (let i = 0; i < 9 * k; i++) levha([-3.9 + i * .9, y0 + (i % 3) * .7, z1 + .12], [2, 0, 0], [0, 1.1, 0], 'sarmasik', i % 2 ? '#4f8a3f' : '#3f7436'); for (let i = 0; i < 6 * k; i++) levha([x1 + .1, y0 + (i % 3) * .8, 2.8 - i * .9], [0, 0, -2], [0, 1.1, 0], 'sarmasik', '#477d3a'); }); }
}

// ---- Bahçe çiti: a'dan b'ye. kir(i): o bölmenin kırıklığı (0 sağlam, 1 eğik, 2 yıkık) ----
function citCek(L, xa, za, xb, zb, kir = () => 0) {
  const boy = Math.hypot(xb - xa, zb - za), yon = Math.atan2(xb - xa, zb - za) - Math.PI / 2, n = Math.max(1, Math.round(boy / 1.6)), w = boy / n, H = .95;
  al(() => {
    it(xa, 0, za); dY(yon);
    const dir = (x, c, h = H + .15, k = .16, d = 'duz') => kutu(x, 0, 0, k, h, k, c, d);
    for (let i = 0; i <= n; i++) { const x = i * w; [() => dir(x, '#8b5a35', .9, .14), () => dir(x, '#7a4f2f', 1, .14), () => dir(x, '#7a4f2f', 1, .16), () => dir(x, '#8b5a35', 1.15, .2), () => dir(x, '#a06a3e', 1.1, .18), () => dir(x, '#ffffff', 1.15, .18), () => dir(x, ['#f7a8b8', '#a8d8f0', '#f9d976', '#b5e0a8'][i % 4], 1.15, .18), () => 0, () => kutu(x, 0, 0, .5, 1.2, .5, '#c1bfb4', 'moloz'), () => dir(x, '#2f3138', 1.45, .12), () => dir(x, '#2f3138', 1.45, .12), () => { kutu(x, 0, 0, .5, 1.5, .5, '#f2ead8', 'kesme'); kutu(x, 1.5, 0, .62, .14, .62, '#d9ccb0'); }][L](); if (L === 11) kipte(KIP_CAM, 0, () => kutu(x, 1.64, 0, .26, .3, .26, '#ffe9a8')); }
    for (let i = 0; i < n; i++) {
      const k = kir(i); if (k === 2) { al(() => { it(i * w + w * .5, .03, .35); dY(.5 + i); kutu(0, 0, 0, w * .8, .08, .14, '#7d5c3c'); }); al(() => { it(i * w + w * .4, .03, -.3); dY(-.7); kutu(0, 0, 0, w * .6, .08, .14, '#6b4d32'); }); continue; }
      al(() => {
        it(i * w, 0, 0); if (k === 1) { dZ(.16); dX(.3); it(0, -.1, 0); }
        const m = w / 2, yat = (y, c, h = .1, d = .07, z = 0) => kutu(m, y, z, w, h, d, c), dik = (sayi, g, h, c, d = .07) => { for (let j = 0; j < sayi; j++) { const x = (j + .5) * w / sayi, r = typeof h === 'function' ? h(j) : h; kutu(x, .08, 0, g, r, d, Array.isArray(c) ? c[(i * sayi + j) % c.length] : c); } };
        if (L === 0) { yat(.38, '#d9c9a0', .05, .05); yat(.7, '#d9c9a0', .05, .05); }
        else if (L === 1) { dik(7, .08, j => .7 + hs(i, j) * .3, '#9a6d45'); yat(.4, '#7a4f2f', .07, .1); }
        else if (L === 2) kutu(m, .08, 0, w, .78, .14, '#b98a58', 'orgu');
        else if (L === 3) { yat(.32, '#a8774a', .13); yat(.6, '#a8774a', .13); yat(.88, '#a8774a', .13); }
        else if (L <= 6) { const c = L === 4 ? '#c08a52' : L === 5 ? '#ffffff' : ['#f7a8b8', '#a8d8f0', '#f9d976', '#b5e0a8', '#d3b5ee']; dik(5, .2, .78, c); for (let j = 0; j < 5; j++) kutu((j + .5) * w / 5, .86, 0, .1, .1, .07, Array.isArray(c) ? c[(i * 5 + j) % 5] : c); yat(.3, L === 4 ? '#a06a3e' : '#f4efe4', .09, .1); yat(.62, L === 4 ? '#a06a3e' : '#f4efe4', .09, .1); }
        else if (L === 7) { kutu(m, 0, 0, w, .7, .42, '#b8b6aa', 'moloz'); kutu(m, .7, 0, w, .12, .5, '#cbc9bd', 'kaya'); }
        else if (L === 8) { kutu(m, 0, 0, w, .45, .36, '#c1bfb4', 'moloz'); dik(5, .18, .9, '#fdf8ee'); yat(.68, '#f4efe4', .09, .1); }
        else { kutu(m, 0, 0, w, .3, .3, L === 11 ? '#f2ead8' : '#c1bfb4', 'kesme'); dik(6, .07, 1.15, '#2f3138', .07); yat(.45, '#2f3138', .07); yat(1.08, '#2f3138', .07); if (L >= 10) for (let j = 0; j < 3; j++) yaprakTop((j + .5) * w / 3, .55 + (j % 2) * .35, .08, .27, ['#357f3f', '#58a648', L === 10 ? '#ff6f97' : '#ffb3cb'], { n: 9, s: .48, sal: .2 }); }
      });
    }
  });
}
// Gül kemeri: yolun üstünde
function kemer(x, z, yon = 0, gul = ['#357f3f', '#58a648', '#ff8fae']) { al(() => { it(x, 0, z); dY(yon); for (const s of [-1, 1]) { kutu(s * 1.15, 0, 0, .16, 2.3, .5, '#fdf8ee', 'tahtaD'); for (let i = 0; i < 4; i++) yaprakTop(s * 1.15, .5 + i * .6, .1, .32, gul, { n: 11, s: .55, sal: .2 }); } kutu(0, 2.3, 0, 2.6, .16, .5, '#fdf8ee'); for (let i = 0; i < 7; i++) yaprakTop((i - 3) * .42, 2.55 + .3 - Math.abs(i - 3) * .1, 0, .34, gul, { n: 12, s: .55, sal: .2 }); }); }
const YOLM = [['#c79f6e', 'toprak'], ['#cfc8b8', 'cakil'], ['#c2bfb4', 'kaya'], ['#b98450', 'tahtaY'], ['#ead9ae', 'cakil'], ['#b9b6ab', 'parke'], ['#ffffff', 'tugla'], ['#ffffff', 'tugla'], ['#d2cdbd', 'kayrak'], ['#ffffff', 'mozaik'], ['#ffffff', 'mozaik'], ['#ffffff', 'mozaik']];

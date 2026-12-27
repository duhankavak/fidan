// Sözel mantık, ikinci bölüm: program tablosu, seçim, yolculuk ve yuvarlak masa bulmacaları.
// Sorular mantik.js içindeki kurMantik ile kurulur; bütün durumlar tek tek denendiği için her sorunun tek doğru cevabı vardır.
// Bu ailelerin tohumu yedi harflidir. Altı harfli eski tohumlar eski ailelerde kalır, kayıtlı sorular değişmez.

const oncul = d => (t, f, z = 1) => d.push({ t, f, z });
const adSec = (r, n) => r.kar(ADLAR).slice(0, n).sort((a, b) => a.localeCompare(b, 'tr'));
const adDizi = A => `${A.slice(0, -1).join(', ')} ve ${A[A.length - 1]}`;
const dahi = ad => ad + (/[aıou]/.test([...ad.toLocaleLowerCase('tr')].filter(c => 'aeıioöuü'.includes(c)).pop()) ? ' da' : ' de');

// ---- Aile 4: üç gün, günde iki oturum ----
const TABLO = [
  { gun: ['pazartesi', 'salı', 'çarşamba'], giris: 'adlı altı kişi; pazartesi, salı ve çarşamba günleri birer sabah, birer de öğleden sonra oturumu yapılan bir toplantıda konuşmuştur. Her oturumda bir kişi konuşmuştur.', yer: ['sabah', 'öğleden sonra'], yap: 'konuşmuştur', yapma: 'konuşmamıştır', ola: 'konuşmuş', ort: 'oturumların', bol: ['sabah oturumunda', 'öğleden sonraki oturumda'], bilinen: 'Konuştuğu oturum kesin olarak bilinen kaç kişi vardır?', hepsi: 'herkesin konuştuğu oturum', ad: 'oturumu' },
  { gun: ['cuma', 'cumartesi', 'pazar'], giris: 'adlı altı hemşire; cuma, cumartesi ve pazar günlerinin birer gündüz, birer de gece nöbetini tutmuştur. Her nöbeti bir kişi tutmuştur.', yer: ['gündüz', 'gece'], yap: 'nöbet tutmuştur', yapma: 'nöbet tutmamıştır', ola: 'nöbet tutmuş', ort: 'zamanların', bol: ['gündüz', 'gece'], bilinen: 'Nöbet tuttuğu zaman kesin olarak bilinen kaç kişi vardır?', hepsi: 'herkesin nöbet zamanı', ad: '' }
];
function aileTablo(r) {
  const t = r.sec(TABLO), A = adSec(r, 6), ip = [], yar = [], I = oncul(ip), Y = oncul(yar), g = s => s >> 1, b = s => s % 2, yer = [0, 1, 2, 3, 4, 5].map(k => `${t.gun[g(k)]} ${t.yer[b(k)]}`);
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 6; k++) { Y(`${A[i]}, ${yer[k]} ${t.yap}.`, s => s[i] === k); I(`${A[i]}, ${yer[k]} ${t.yap}.`, s => s[i] === k, .25); }
    for (let k = 0; k < 3; k++) { const T = `${A[i]}, ${t.gun[k]} günü ${t.yap}.`; Y(T, s => g(s[i]) === k); I(T, s => g(s[i]) === k, .7); I(`${A[i]}, ${t.gun[k]} günü ${t.yapma}.`, s => g(s[i]) !== k, .7); }
    for (let k = 0; k < 2; k++) { const T = `${A[i]}, ${t.bol[k]} ${t.yap}.`; Y(T, s => b(s[i]) === k); I(T, s => b(s[i]) === k); }
    for (let j = 0; j < 6; j++) if (i !== j) {
      const O = `${A[i]}, ${ek(A[j], 'den')} önceki bir günde ${t.yap}.`; Y(O, s => g(s[i]) < g(s[j])); I(O, s => g(s[i]) < g(s[j]), 1.5);
      if (i < j) {
        const E = `${A[i]} ile ${A[j]} aynı gün ${t.yap}.`; Y(E, s => g(s[i]) === g(s[j])); I(E, s => g(s[i]) === g(s[j]), 1.7);
        const F = `${A[i]} ile ${ek(A[j], 'den')} biri ${t.yer[0]}, öbürü ${t.yer[1]} ${t.yap}.`; Y(F, s => b(s[i]) !== b(s[j])); I(F, s => b(s[i]) !== b(s[j]), 1.2);
      }
    }
  }
  t.qYer = (p, o) => `${p} aşağıdaki ${t.ort} hangisinde ${t.ola} ${o ? 'olabilir' : 'olamaz'}?`; t.qKim = (k, o) => `Aşağıdakilerden hangisi ${k} ${t.ola} ${o ? 'olabilir' : 'olamaz'}?`; t.qSay = t.bilinen;
  return { giris: `${adDizi(A)} ${t.giris}`, S: perm(6), ip, yar, A, t, yerler: yer.map((y, k) => ({ y: bas(y), k })), gruplar: yer.map((y, k) => ({ y, k })), kisiler: A.map((y, k) => ({ y, k })), hepsi: t.hepsi,
    goster: s => [0, 1, 2].map(k => `${bas(t.gun[k])}: ${A[s.indexOf(2 * k)]}, ${A[s.indexOf(2 * k + 1)]}`).join(' | '), baslik: `(her günde önce ${t.yer[0]}, sonra ${t.yer[1]})`, say: S => A.filter((_, i) => new Set(S.map(s => s[i])).size === 1).length, sayMax: 6 };
}

// ---- Aile 5: koşullu seçim ----
const SECIM = [
  { giris: 'adlı sekiz adaydan dördü bir kurula seçilmiştir.', e: 'kurula', hepsi: 'kurulun bütün üyeleri', bas: 'Kurula' },
  { giris: 'adlı sekiz sporcudan dördü takıma seçilmiştir.', e: 'takıma', hepsi: 'takımdaki herkes', bas: 'Takıma' },
  { giris: 'adlı sekiz çalışandan dördü bir proje ekibine seçilmiştir.', e: 'ekibe', hepsi: 'ekipteki herkes', bas: 'Ekibe' }
];
let DORTLU;
function aileSecim(r) {
  if (!DORTLU) { DORTLU = []; for (let m = 0; m < 256; m++) { const s = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m >> i & 1); if (s.reduce((a, b) => a + b) === 4) DORTLU.push(s); } }
  const t = { ...r.sec(SECIM) }, A = adSec(r, 8), ip = [], yar = [], I = oncul(ip), Y = oncul(yar);
  for (let i = 0; i < 8; i++) {
    const V = `${A[i]}, ${t.e} seçilmiştir.`, H = `${A[i]}, ${t.e} seçilmemiştir.`;
    Y(V, s => s[i] === 1, 1.6); Y(H, s => s[i] === 0, 1.6); I(V, s => s[i] === 1, .3); I(H, s => s[i] === 0, .3);
    for (let j = 0; j < 8; j++) if (i !== j) {
      I(`${A[i]} seçilmişse ${dahi(A[j])} seçilmiştir.`, s => !s[i] || !!s[j], 2);
      if (i < j) {
        I(`${A[i]} ile ${ek(A[j], 'den')} en çok biri seçilmiştir.`, s => !(s[i] && s[j]), 1.7); I(`${A[i]} ile ${ek(A[j], 'den')} yalnız biri seçilmiştir.`, s => s[i] !== s[j], 1.7);
        I(`${A[i]} ile ${ek(A[j], 'den')} en az biri seçilmiştir.`, s => !!(s[i] || s[j]), 1.2);
        Y(`${A[i]} ile ${A[j]} birlikte seçilmiştir.`, s => !!(s[i] && s[j]), .8); Y(`${A[i]} ile ${ek(A[j], 'den')} yalnız biri seçilmiştir.`, s => s[i] !== s[j], .7); Y(`${A[i]} ile ${ek(A[j], 'den')} hiçbiri seçilmemiştir.`, s => !s[i] && !s[j], .6);
      }
    }
  }
  t.qKim = (k, o) => `Aşağıdakilerden hangisi ${t.e} seçilmiş ${o ? 'olabilir' : 'olamaz'}?`; t.qSay = `${t.bas} seçildiği ya da seçilmediği kesin olarak bilinen kaç kişi vardır?`;
  return { giris: `${adDizi(A)} ${t.giris}`, S: DORTLU, ip, yar, A, t, yerler: [], gruplar: [{ y: '', k: 1 }], kisiler: A.map((y, k) => ({ y, k })), hepsi: t.hepsi,
    goster: s => A.filter((_, i) => s[i]).join(', '), baslik: '(seçilen dört kişi)', say: S => A.filter((_, i) => new Set(S.map(s => s[i])).size === 1).length, sayMax: 8 };
}

// ---- Aile 6: kişi, kent ve araç ----
const KENT = ['Adana', 'Bursa', 'İzmir', 'Trabzon', 'Van', 'Konya', 'Edirne', 'Mardin'], ARAC = ['otobüsle', 'trenle', 'uçakla', 'otomobille', 'motosikletle'];
let YOLCU;
function aileYol(r) {
  if (!YOLCU) { YOLCU = []; for (const a of perm(5)) for (const b of perm(5)) YOLCU.push([...a, ...b]); }
  const A = adSec(r, 5), K = r.kar(KENT).slice(0, 5).sort((a, b) => a.localeCompare(b, 'tr')), ip = [], yar = [], I = oncul(ip), Y = oncul(yar), kisi = k => `${ek(K[k], 'e')} giden kişi`;
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 5; k++) {
      const G = `${A[i]}, ${ek(K[k], 'e')} gitmiştir.`, V = `${A[i]}, ${ARAC[k]} gitmiştir.`; Y(G, s => s[i] === k, 1.2); Y(V, s => s[5 + i] === k, 1.2); I(G, s => s[i] === k, .7); I(V, s => s[5 + i] === k, .7);
      I(`${A[i]}, ${ek(K[k], 'e')} gitmemiştir.`, s => s[i] !== k, .5); I(`${A[i]}, ${ARAC[k]} gitmemiştir.`, s => s[5 + i] !== k, .5);
      const L = `${bas(kisi(i))} ${ARAC[k]} yolculuk etmiştir.`, f = s => s[5 + s.indexOf(i)] === k; Y(L, f, 1); I(L, f, 2);
    }
    for (let j = i + 1; j < 5; j++) for (let k = 0; k < 5; k++) for (let m = k + 1; m < 5; m++) {
      I(`${A[i]} ile ${ek(A[j], 'den')} biri ${ek(K[k], 'e')}, öbürü ${ek(K[m], 'e')} gitmiştir.`, s => (s[i] === k && s[j] === m) || (s[i] === m && s[j] === k), .9);
      I(`${A[i]} ile ${ek(A[j], 'den')} biri ${ARAC[k]}, öbürü ${ARAC[m]} gitmiştir.`, s => (s[5 + i] === k && s[5 + j] === m) || (s[5 + i] === m && s[5 + j] === k), .9);
    }
  }
  const t = { qYer: (p, o) => `${p} aşağıdaki kentlerin hangisine gitmiş ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi ${ek(k, 'e')} gitmiş ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Hem gittiği kent hem de kullandığı araç kesin olarak bilinen kaç kişi vardır?' };
  return { giris: `${adDizi(A)}; ${adDizi(K)} kentlerinden birine gitmiştir. Herkes farklı bir kente, farklı bir araçla yolculuk etmiştir. Kullanılan araçlar otobüs, tren, uçak, otomobil ve motosiklettir.`,
    S: YOLCU, ip, yar, A, t, yerler: K.map((y, k) => ({ y, k })), gruplar: K.map((y, k) => ({ y, k })), kisiler: A.map((y, k) => ({ y, k })), hepsi: 'herkesin gittiği kent ve kullandığı araç',
    goster: s => A.map((a, i) => `${a}: ${K[s[i]]}, ${ARAC[s[5 + i]].replace(/l[ae]$/, '')}`).join(' | '), baslik: '', say: S => A.filter((_, i) => new Set(S.map(s => s[i] + '-' + s[5 + i])).size === 1).length, sayMax: 5 };
}

// ---- Aile 7: yuvarlak masa ----
function aileMasa(r) {
  const A = adSec(r, 6), ip = [], yar = [], I = oncul(ip), Y = oncul(yar), yan = (a, b) => [1, 5].includes(Math.abs(a - b)), kar = (a, b) => Math.abs(a - b) === 3;
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 6; k++) { const T = `${A[i]}, ${k + 1} numaralı sandalyede oturmaktadır.`; Y(T, s => s[i] === k); I(T, s => s[i] === k, .4); I(`${A[i]}, ${k + 1} numaralı sandalyede oturmamaktadır.`, s => s[i] !== k, .4); }
    for (let j = 0; j < 6; j++) if (i !== j) {
      I(`${ek(A[i], 'in')} sandalye numarası, ${ek(A[j], 'in')} sandalye numarasından küçüktür.`, s => s[i] < s[j], .8);
      if (i < j) {
        const N = `${A[i]} ile ${A[j]} yan yana oturmaktadır.`, C = `${A[i]} ile ${A[j]} karşı karşıya oturmaktadır.`;
        Y(N, s => yan(s[i], s[j]), 1.2); I(N, s => yan(s[i], s[j]), 1.7); Y(C, s => kar(s[i], s[j]), 1.2); I(C, s => kar(s[i], s[j]), 1.8);
        I(`${A[i]} ile ${A[j]} yan yana oturmamaktadır.`, s => !yan(s[i], s[j]), 1);
      }
    }
  }
  const t = { qYer: (p, o) => `${p} aşağıdaki sandalyelerin hangisinde oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi ${k} sandalyede oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Oturduğu sandalye kesin olarak bilinen kaç kişi vardır?' };
  return { giris: `${adDizi(A)}, yuvarlak bir masanın çevresinde eşit aralıklarla duran ve sırayla 1'den 6'ya kadar numaralandırılmış altı sandalyede oturmaktadır. (1 numaralı sandalye ile 6 numaralı sandalye de yan yanadır.)`,
    S: perm(6), ip, yar, A, t, yerler: [1, 2, 3, 4, 5, 6].map((y, k) => ({ y: y + ' numaralı sandalye', k })), gruplar: [1, 2, 3, 4, 5, 6].map((y, k) => ({ y: y + ' numaralı', k })), kisiler: A.map((y, k) => ({ y, k })), hepsi: 'herkesin oturduğu sandalye',
    goster: s => { const d = []; s.forEach((k, i) => d[k] = A[i]); return d.join(' – '); }, baslik: '(1 numaradan 6 numaraya)', say: S => A.filter((_, i) => new Set(S.map(s => s[i])).size === 1).length, sayMax: 6 };
}
const YENI_AILE = [aileTablo, aileSecim, aileYol, aileMasa];

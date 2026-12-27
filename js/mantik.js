// Sözel mantık: öncülleri kod kurar, olası bütün dizilişleri tek tek dener.
// Bu sayede her sorunun tek doğru cevabı olduğu garanti edilir.
// uretMantik(tohum) -> { kok: ortak metin, s: [4 soru] }
const GUN = ['pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi', 'pazar'];

const ADLAR = ['Ali', 'Banu', 'Can', 'Derya', 'Ece', 'Fırat', 'Gül', 'Hakan', 'İrem', 'Kaan', 'Lale', 'Mert', 'Nur', 'Okan', 'Pelin', 'Selin', 'Tuna', 'Umut', 'Yağız', 'Zehra'];
const MESLEK = ['öğretmen', 'doktor', 'mimar', 'avukat', 'eczacı', 'aşçı', 'ressam', 'gazeteci', 'mühendis', 'terzi'];
const bas = s => s[0].toLocaleUpperCase('tr') + s.slice(1);
const sayAd = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi'];

const PERM = {};
function perm(n) {
  if (PERM[n]) return PERM[n];
  const c = [], a = [], u = Array(n).fill(false);
  (function k() { if (a.length === n) { c.push(a.slice()); return; } for (let i = 0; i < n; i++) if (!u[i]) { u[i] = true; a.push(i); k(); a.pop(); u[i] = false; } })();
  return PERM[n] = c;
}

// ---- Aile 1: tek sıralama ----
const SIRA = [
  { giris: 'adlı altı öğrenci, pazartesiden cumartesiye kadar her gün bir kişi olmak üzere birer sunum yapmıştır.', yer: GUN.slice(0, 6), bir: 'gün',
    at: (p, k) => `${p}, sunumunu ${k} günü yapmıştır.`, not: (p, k) => `${p}, ${k} günü sunum yapmamıştır.`, bef: (p, q) => `${p}, ${ek(q, 'den')} önceki günlerden birinde sunum yapmıştır.`,
    imm: (p, q) => `${p}, ${ek(q, 'den')} hemen önceki gün sunum yapmıştır.`, gap: (p, q, n) => `${p} ile ${ek(q, 'in')} sunumları arasında ${sayAd[n]} kişi sunum yapmıştır.`,
    uc: p => `${p} ya ilk ya da son sunumu yapmıştır.`, or: (p, q, k) => `${bas(k)} günü sunum yapan kişi ${p} ya da ${ek(q, 'dir')}.`,
    qYer: (p, o) => `${p} aşağıdaki günlerin hangisinde sunum yapmış ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi ${k} günü sunum yapmış ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Sunum yaptığı gün kesin olarak bilinen kaç kişi vardır?', sira: 'pazartesiden cumartesiye' },
  { giris: 'adlı altı sporcu bir koşuya katılmış, hiçbiri aynı anda bitirmeden yarışı tamamlamıştır.', yer: ['birinci', 'ikinci', 'üçüncü', 'dördüncü', 'beşinci', 'altıncı'],
    at: (p, k) => `${p}, yarışı ${k} sırada bitirmiştir.`, not: (p, k) => `${p}, yarışı ${k} sırada bitirmemiştir.`, bef: (p, q) => `${p}, yarışı ${ek(q, 'den')} önce bitirmiştir.`,
    imm: (p, q) => `${p}, yarışı ${ek(q, 'in')} hemen önünde bitirmiştir.`, gap: (p, q, n) => `Yarışı ${p} ile ${ek(q, 'in')} arasında bitiren ${sayAd[n]} kişi vardır.`,
    uc: p => `${p}, yarışta ya birinci ya da sonuncu olmuştur.`, or: (p, q, k) => `Yarışı ${k} sırada bitiren kişi ${p} ya da ${ek(q, 'dir')}.`,
    qYer: (p, o) => `${p} yarışı aşağıdaki sıraların hangisinde bitirmiş ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi yarışı ${k} sırada bitirmiş ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Yarışı kaçıncı sırada bitirdiği kesin olarak bilinen kaç kişi vardır?', sira: 'birinciden altıncıya' },
  { giris: 'adlı altı kişi, altı katlı bir apartmanın her katında bir kişi olacak biçimde oturmaktadır. Katlar aşağıdan yukarıya 1\'den 6\'ya kadar numaralandırılmıştır.', yer: [1, 2, 3, 4, 5, 6].map(i => i + '.'),
    at: (p, k) => `${p}, ${k} katta oturmaktadır.`, not: (p, k) => `${p}, ${k} katta oturmamaktadır.`, bef: (p, q) => `${p}, ${ek(q, 'den')} daha alt bir katta oturmaktadır.`,
    imm: (p, q) => `${p}, ${ek(q, 'in')} hemen altındaki katta oturmaktadır.`, gap: (p, q, n) => `${p} ile ${ek(q, 'in')} oturdukları katlar arasında ${sayAd[n]} kat vardır.`,
    uc: p => `${p} ya en alt ya da en üst katta oturmaktadır.`, or: (p, q, k) => `${k} katta oturan kişi ${p} ya da ${ek(q, 'dir')}.`,
    qYer: (p, o) => `${p} aşağıdaki katların hangisinde oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi ${k} katta oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Oturduğu kat kesin olarak bilinen kaç kişi vardır?', sira: '1. kattan 6. kata' },
  { giris: 'adlı altı arkadaş, bir sinema salonunda 1\'den 6\'ya kadar numaralandırılmış yan yana altı koltuğa oturmuştur.', yer: [1, 2, 3, 4, 5, 6].map(i => i + ' numaralı'),
    at: (p, k) => `${p}, ${k} koltukta oturmaktadır.`, not: (p, k) => `${p}, ${k} koltukta oturmamaktadır.`, bef: (p, q) => `${ek(p, 'in')} koltuk numarası, ${ek(q, 'in')} koltuk numarasından küçüktür.`,
    imm: (p, q) => `${ek(p, 'in')} koltuk numarası, ${ek(q, 'in')} koltuk numarasından 1 eksiktir.`, gap: (p, q, n) => `${p} ile ${ek(q, 'in')} arasında ${sayAd[n]} kişi oturmaktadır.`,
    uc: p => `${p}, en baştaki ya da en sondaki koltukta oturmaktadır.`, or: (p, q, k) => `${k} koltukta oturan kişi ${p} ya da ${ek(q, 'dir')}.`,
    qYer: (p, o) => `${p} aşağıdaki koltukların hangisinde oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qKim: (k, o) => `Aşağıdakilerden hangisi ${k} koltukta oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Oturduğu koltuk kesin olarak bilinen kaç kişi vardır?', sira: '1 numaradan 6 numaraya' }
];

function aileSira(r) {
  const t = r.sec(SIRA), A = r.kar(ADLAR).slice(0, 6).sort((a, b) => a.localeCompare(b, 'tr')), n = 6, ip = [], yar = [];
  const koy = (d, t, f, z = 1) => d.push({ t, f, z });
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < n; k++) { koy(yar, t.at(A[i], t.yer[k]), s => s[i] === k); koy(ip, t.not(A[i], t.yer[k]), s => s[i] !== k, .5); }
    koy(ip, t.uc(A[i]), s => s[i] === 0 || s[i] === n - 1); koy(yar, t.uc(A[i]), s => s[i] === 0 || s[i] === n - 1);
    for (let j = 0; j < n; j++) if (i !== j) {
      koy(ip, t.bef(A[i], A[j]), s => s[i] < s[j], 1.4); koy(yar, t.bef(A[i], A[j]), s => s[i] < s[j]);
      koy(ip, t.imm(A[i], A[j]), s => s[j] - s[i] === 1, 2); koy(yar, t.imm(A[i], A[j]), s => s[j] - s[i] === 1);
      if (i < j) { for (const g of [1, 2, 3]) koy(ip, t.gap(A[i], A[j], g), s => Math.abs(s[i] - s[j]) === g + 1, 1.5); for (let k = 0; k < n; k++) koy(ip, t.or(A[i], A[j], t.yer[k]), s => s[i] === k || s[j] === k, 1.5); }
    }
  }
  return { giris: `${A.slice(0, -1).join(', ')} ve ${A[5]} ${t.giris}`, S: perm(6), ip, yar, A, t, yerler: t.yer.map((y, k) => ({ y: y.replace(/^(\d)\.$/, '$1. kat').replace(/^(\d) numaralı$/, '$1 numaralı koltuk'), k })), kisiler: A.map((y, k) => ({ y, k })), hepsi: 'bütün sıralama',
    goster: s => { const d = []; s.forEach((k, i) => d[k] = A[i]); return d.join(' – '); }, baslik: `(${t.sira})`, say: S => A.filter((_, i) => new Set(S.map(s => s[i])).size === 1).length, sayMax: 6 };
}

// ---- Aile 2: gruplama ----
const GRUP = [
  { giris: 'adlı yedi kişi resim, müzik ve dans kurslarından yalnız birine katılmıştır. Her kursa en az bir kişi katılmıştır.', g: ['resim', 'müzik', 'dans'],
    at: (p, g) => `${p}, ${g} kursuna katılmıştır.`, not: (p, g) => `${p}, ${g} kursuna katılmamıştır.`, say: (g, n) => `${bas(g)} kursuna ${sayAd[n]} kişi katılmıştır.`, ayni: (p, q) => `${p} ile ${q} aynı kursa katılmıştır.`, fark: (p, q) => `${p} ile ${q} farklı kurslara katılmıştır.`, qKim: (g, o) => `Aşağıdakilerden hangisi ${g} kursuna katılmış ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Katıldığı kurs kesin olarak bilinen kaç kişi vardır?', hep: 'herkesin katıldığı kurs', ad: g => bas(g) },
  { giris: 'adlı yedi gezgin hafta sonunda Bursa, Konya ve İzmir kentlerinden yalnız birine gitmiştir. Her kente en az bir kişi gitmiştir.', g: ['Bursa', 'Konya', 'İzmir'],
    at: (p, g) => `${p}, ${ek(g, 'e')} gitmiştir.`, not: (p, g) => `${p}, ${ek(g, 'e')} gitmemiştir.`, say: (g, n) => `${ek(g, 'e')} ${sayAd[n]} kişi gitmiştir.`, ayni: (p, q) => `${p} ile ${q} aynı kente gitmiştir.`, fark: (p, q) => `${p} ile ${q} farklı kentlere gitmiştir.`, qKim: (g, o) => `Aşağıdakilerden hangisi ${ek(g, 'e')} gitmiş ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Gittiği kent kesin olarak bilinen kaç kişi vardır?', hep: 'herkesin gittiği kent', ad: g => g },
  { giris: 'adlı yedi çalışan satış, tasarım ve yazılım birimlerinden yalnız birinde görev yapmaktadır. Her birimde en az bir kişi vardır.', g: ['satış', 'tasarım', 'yazılım'],
    at: (p, g) => `${p}, ${g} biriminde çalışmaktadır.`, not: (p, g) => `${p}, ${g} biriminde çalışmamaktadır.`, say: (g, n) => `${bas(g)} biriminde ${sayAd[n]} kişi çalışmaktadır.`, ayni: (p, q) => `${p} ile ${q} aynı birimde çalışmaktadır.`, fark: (p, q) => `${p} ile ${q} farklı birimlerde çalışmaktadır.`, qKim: (g, o) => `Aşağıdakilerden hangisi ${g} biriminde çalışıyor ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Çalıştığı birim kesin olarak bilinen kaç kişi vardır?', hep: 'herkesin çalıştığı birim', ad: g => bas(g) }
];
let UCLU;
function aileGrup(r) {
  if (!UCLU) { UCLU = []; for (let i = 0; i < 2187; i++) { const s = []; let x = i; for (let j = 0; j < 7; j++) { s.push(x % 3); x = Math.floor(x / 3); } if (new Set(s).size === 3) UCLU.push(s); } }
  const t = r.sec(GRUP), A = r.kar(ADLAR).slice(0, 7).sort((a, b) => a.localeCompare(b, 'tr')), ip = [], yar = [], koy = (d, t, f, z = 1) => d.push({ t, f, z });
  for (let i = 0; i < 7; i++) {
    for (let k = 0; k < 3; k++) { koy(yar, t.at(A[i], t.g[k]), s => s[i] === k, 1.5); koy(ip, t.at(A[i], t.g[k]), s => s[i] === k, .7); koy(ip, t.not(A[i], t.g[k]), s => s[i] !== k); }
    for (let j = i + 1; j < 7; j++) { koy(ip, t.ayni(A[i], A[j]), s => s[i] === s[j], 1.6); koy(yar, t.ayni(A[i], A[j]), s => s[i] === s[j]); koy(ip, t.fark(A[i], A[j]), s => s[i] !== s[j], 1.4); koy(yar, t.fark(A[i], A[j]), s => s[i] !== s[j]); }
  }
  const sz = (s, k) => s.reduce((a, b) => a + (b === k), 0);
  for (let k = 0; k < 3; k++) for (let n = 1; n < 5; n++) { koy(ip, t.say(t.g[k], n), s => sz(s, k) === n, 5); koy(yar, t.say(t.g[k], n), s => sz(s, k) === n, 1.5); }
  return { giris: `${A.slice(0, -1).join(', ')} ve ${A[6]} ${t.giris}`, S: UCLU, ip, yar, A, t, yerler: [], gruplar: t.g.map((y, k) => ({ y, k })), kisiler: A.map((y, k) => ({ y, k })), hepsi: t.hep,
    goster: s => t.g.map((g, k) => `${t.ad(g)}: ${A.filter((_, i) => s[i] === k).join(', ')}`).join(' | '), baslik: '', say: S => A.filter((_, i) => new Set(S.map(s => s[i])).size === 1).length, sayMax: 7 };
}

// ---- Aile 3: kişi, meslek ve ev eşleştirmesi ----
let CIFT;
function aileEv(r) {
  if (!CIFT) { CIFT = []; for (const a of perm(5)) for (const b of perm(5)) CIFT.push([...a, ...b]); }
  const A = r.kar(ADLAR).slice(0, 5).sort((a, b) => a.localeCompare(b, 'tr')), M = r.kar(MESLEK).slice(0, 5), ip = [], yar = [], koy = (d, t, f, z = 1) => d.push({ t, f, z });
  const in_ = e => e < 5 ? ek(A[e], 'in') : ek(M[e - 5], 'in', false), ad = e => e < 5 ? A[e] : M[e - 5];
  for (let e = 0; e < 10; e++) {
    for (let k = 0; k < 5; k++) { const T = `${bas(ad(e))}, ${k + 1} numaralı evde oturmaktadır.`, f = s => s[e] === k; koy(yar, T, f); koy(ip, T, f, .25); koy(ip, `${bas(ad(e))}, ${k + 1} numaralı evde oturmamaktadır.`, s => s[e] !== k, .5); }
    for (let d = 0; d < 10; d++) if (d !== e) {
      const K = `${bas(in_(e))} ev numarası, ${in_(d)} ev numarasından küçüktür.`, B = `${bas(in_(e))} ev numarası, ${in_(d)} ev numarasından 1 eksiktir.`;
      koy(ip, K, s => s[e] < s[d], .7); koy(yar, K, s => s[e] < s[d], .5); koy(ip, B, s => s[d] - s[e] === 1, 1.2);
      if (e < d) koy(ip, `${bas(ad(e))} ile ${ad(d)} yan yana evlerde oturmaktadır.`, s => Math.abs(s[e] - s[d]) === 1, 1.2);
    }
  }
  for (let i = 0; i < 5; i++) for (let m = 0; m < 5; m++) { const T = `${A[i]} ${ek(M[m], 'dir', false)}.`, f = s => s[i] === s[5 + m]; koy(yar, T, f, 3); koy(ip, T, f, 1); koy(ip, `${A[i]} ${M[m]} değildir.`, s => s[i] !== s[5 + m], 1); }
  const t = { qYer: (p, o) => `${p} aşağıdaki evlerin hangisinde oturuyor ${o ? 'olabilir' : 'olamaz'}?`, qSay: 'Hem mesleği hem de oturduğu ev kesin olarak bilinen kaç kişi vardır?' };
  return { giris: `${A.slice(0, -1).join(', ')} ve ${A[4]}, yan yana duran ve soldan sağa 1'den 5'e kadar numaralandırılmış beş evde oturmaktadır. Her evde bir kişi oturmaktadır. Bu kişilerin meslekleri ${M.slice(0, -1).join(', ')} ve ${M[4]} olup her birinin mesleği farklıdır.`,
    S: CIFT, ip, yar, A, t, yerler: [0, 1, 2, 3, 4].map(k => ({ y: `${k + 1} numaralı ev`, k })), kisiler: [], meslekler: M, hepsi: 'herkesin evi ve mesleği',
    goster: s => [0, 1, 2, 3, 4].map(k => `${A[s.indexOf(k)]} (${M[s.indexOf(k, 5) - 5]})`).join(' – '), baslik: '(1 numaralı evden 5 numaralı eve)', say: S => A.filter((_, i) => new Set(S.map(s => s[i] + '-' + s.slice(5).indexOf(s[i]))).size === 1).length, sayMax: 5 };
}

function agirlikli(r, d) { return d.map(x => [Math.pow(r(), 1 / x.z), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]); }

function kurMantik(r, aile) {
  const P = aile(r), T = r.sec(P.S); let S = P.S; const C = [], enCok = 9;
  for (const c of agirlikli(r, P.ip)) {
    if (!c.f(T)) continue;
    const y = S.filter(c.f);
    if (y.length < S.length * .8 && y.length >= 3) { C.push(c); S = y; }
    if (S.length <= enCok || C.length >= 6) break;
  }
  if (S.length > enCok || S.length < 3 || C.length < 3) return null;
  // Gereksiz öncül kalmasın
  for (let i = 0; i < C.length; i++) { const d = C.filter((_, j) => j !== i); if (P.S.filter(s => d.every(c => c.f(s))).length === S.length) return null; }
  const liste = D => D.map(s => '• ' + P.goster(s)).join('\n'), oncul = new Set(C.map(c => c.t));
  const kac = (D, y) => { let n = 0; for (const s of D) if (y.f(s)) n++; return n; };
  const Y = agirlikli(r, P.yar).filter(y => !oncul.has(y.t)).map(y => ({ ...y, n: kac(S, y) }));
  const ac = `Öncüllere uyan ${S.length} durum vardır ${P.baslik}:`.replace(' :', ':') + '\n' + liste(S) + '\n';
  const Q = {};
  const kes = Y.filter(y => y.n === S.length), yan = Y.filter(y => y.n === 0), bel = Y.filter(y => y.n > 0 && y.n < S.length);
  const don = (q, dogru, yl, x) => yl.length >= 4 && { q, ...sikMetin(r, dogru, yl.slice(0, 4)), x };
  // Tek bir öncülden doğrudan görülen yargı soru olmasın
  const apacik = (y, D, ister) => D.some(c => P.S.every(s => !c.f(s) || y.f(s) === ister));
  const kd = kes.find(y => !apacik(y, C, true)), ky = yan.find(y => !apacik(y, C, false));
  if (kd && bel.length >= 4) Q.kesin = don('Buna göre, aşağıdakilerden hangisi kesinlikle doğrudur?', kd.t, bel.map(y => y.t), ac + 'Doğru şık bu durumların hepsinde geçerlidir; diğerleri yalnızca bazılarında doğrudur.');
  if (ky && bel.length >= 8) Q.yanlis = don('Buna göre, aşağıdakilerden hangisi kesinlikle yanlıştır?', ky.t, bel.slice(4).map(y => y.t), ac + 'Doğru şık bu durumların hiçbirinde gerçekleşmez; diğerleri en az birinde gerçekleşir.');
  for (const c of r.kar(bel)) {
    const D = S.filter(c.f); if (D.length < 1 || D.length > S.length - 1) continue;
    const E = Y.filter(y => y.t !== c.t).map(y => ({ t: y.t, f: y.f, n: kac(D, y), m: y.n })), k = E.filter(y => y.n === D.length && y.m < S.length && !apacik(y, [c], true)).slice(0, 1), b = E.filter(y => y.n < D.length);
    if (k.length && b.length >= 4) { Q.kosul = don(`Öncüllere ek olarak “${c.t}” bilgisi verilirse aşağıdakilerden hangisi kesinlikle doğru olur?`, k[0].t, b.map(y => y.t), `Ek bilgiyle geriye ${D.length} durum kalır ${P.baslik}:`.replace(' :', ':') + '\n' + liste(D)); if (D.length > 1) break; }
  }
  const tek = bel.filter(y => y.n === 1), cok = bel.filter(y => y.n > 1);
  if (tek.length && cok.length >= 4) Q.belirle = don(`Aşağıdakilerden hangisi bilinirse ${P.hepsi} kesin olarak belirlenir?`, tek[0].t, cok.map(y => y.t), ac + 'Doğru şık yalnızca bir durumda geçerlidir; diğer şıklar birden çok durum bırakır.');
  const secenek = (ad, kume, tum, soru) => { // olabilir / olamaz soruları
    const var_ = tum.filter(x => kume.has(x.k)), yok = tum.filter(x => !kume.has(x.k));
    if (var_.length >= 4 && yok.length) return don('Buna göre ' + soru(false).replace(/^Aşağı/, 'aşağı'), r.sec(yok).y, r.kar(var_).map(x => x.y), ac);
    if (var_.length && yok.length >= 4) return don('Buna göre ' + soru(true).replace(/^Aşağı/, 'aşağı'), r.sec(var_).y, r.kar(yok).map(x => x.y), ac);
  };
  for (const i of r.kar([...P.A.keys()])) { if (!P.yerler.length) break; const q = secenek('yer', new Set(S.map(s => s[i])), P.yerler, o => P.t.qYer(P.A[i], o)); if (q) { Q.yer = q; if (new Set(S.map(s => s[i])).size > 1) break; } }
  if (P.t.qKim) for (const g of r.kar(P.gruplar || P.yerler)) { const q = secenek('kim', new Set(S.flatMap(s => s.map((v, i) => v === g.k ? i : -1))), P.kisiler, o => P.t.qKim(g.y, o)); if (q) { Q.kim = q; break; } }
  if (P.meslekler) for (const i of r.kar([0, 1, 2, 3, 4])) { const q = secenek('meslek', new Set(S.map(s => s.slice(5).indexOf(s[i]))), P.meslekler.map((y, k) => ({ y, k })), o => `${ek(P.A[i], 'in')} mesleği aşağıdakilerden hangisi ${o ? 'olabilir' : 'olamaz'}?`); if (q) { Q.kim = q; break; } }
  const n = P.say(S); { const a = Math.max(0, Math.min(n - r.int(0, 4), P.sayMax - 4)); const o = [0, 1, 2, 3, 4].map(i => String(a + i)); Q.say = { q: 'Buna göre, ' + P.t.qSay[0].toLocaleLowerCase('tr') + P.t.qSay.slice(1), o, a: n - a, x: ac + `Kesin olan kişi sayısı: ${n}.` }; }
  if (!Q.kesin || !Q.kosul) return null;
  const ek4 = r.kar(['yanlis', 'belirle', 'yer', 'kim', 'say'].filter(k => Q[k]));
  if (ek4.length < 2) return null;
  const s = [Q.kesin, ...ek4.slice(0, 2).map(k => Q[k]), Q.kosul];
  if (s.some(q => !q || q.o.length !== 5 || new Set(q.o).size !== 5)) return null;
  return { kok: P.giris + ' Bununla ilgili olarak şunlar bilinmektedir:\n' + C.map(c => '• ' + c.t).join('\n'), s };
}

const MONBELLEK = new Map();
function uretMantik(tohumu) {
  if (MONBELLEK.has(tohumu)) return MONBELLEK.get(tohumu);
  const h = tohum('aile' + tohumu), aile = tohumu.length > 6 ? YENI_AILE[h % 4] : [aileSira, aileGrup, aileEv][h % 3]; let m = null;
  for (let i = 0; i < 400 && !m; i++) m = kurMantik(zar(`${tohumu}/${i}`), aile);
  if (!m) throw new Error('mantık kurulamadı: ' + tohumu);
  MONBELLEK.set(tohumu, m); return m;
}

// Soru bankası: kimlikten soruyu kurar, görülmemiş sorulardan test seçer. Uygulama yalnız sözel soru sorar.

const KONU = {
  kel: { ad: 'Sözcük bilgisi', bol: 'soz' }, cum: { ad: 'Cümle ve anlatım', bol: 'soz' }, par: { ad: 'Paragraf', bol: 'soz' }, soz: { ad: 'Sözel mantık', bol: 'soz' },
  // Eski kayıtlardaki sayısal konuların adları; bu konulardan artık soru çıkmaz.
  mat: { ad: 'Temel matematik', bol: 'say' }, prob: { ad: 'Problemler', bol: 'say' }, geo: { ad: 'Geometri', bol: 'say' }, sma: { ad: 'Sayısal mantık', bol: 'say' }
};
const SOZ_KONU = ['par', 'cum', 'kel', 'soz'];
const ROMA = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const CUM = Object.fromEntries(CUMLE.map(c => [c.id, c])), PAR = Object.fromEntries(PARAGRAF.map(p => [p.id, p]));
const KEL_ON = { 'Sözcük ilişkisi': 'kn', 'Çok anlamlılık': 'ka', 'Deyimler': 'kd' };

// Zorluk: 1 kolay, 2 orta, 3 zor. Emek Puanı buna göre verilir.
const ZOR = { 'Deyimler': 1, 'Sözün anlamı': 1, 'Bağlayıcı ögeler': 1, 'Sözcüğün anlamı': 1, 'Deyimin anlamı': 1, 'Cümle sıralama': 3, 'Paragrafı ikiye bölme': 3, 'Sözel mantık': 3 };
const zorluk = s => (s && (s.z || ZOR[s.alt])) || 2;
const ZOR_AD = ['', 'Kolay', 'Orta', 'Zor'];

const sBellek = new Map();
// tur: hatırlama turu. Metin şıkları her turda yeniden karışır, harf ezberlenmesin diye.
function soru(id, tur = 0) {
  const an = id + '|' + tur;
  if (sBellek.has(an)) return sBellek.get(an);
  const [k, n, i] = String(id).split('~'); let s = null;
  if (k === 'kn' || k === 'ka' || k === 'kd') s = kelimeSoru(id, an);
  else if (k === 'z') { const m = uretMantik(n), c = m.s[+i]; if (c) s = { konu: 'soz', alt: 'Sözel mantık', kok: m.kok, ...c }; }
  else if (CUM[k]) {
    const c = CUM[k]; s = { konu: 'cum', alt: c.n, q: c.q, x: c.x, z: c.z };
    if (c.rm) { s.kok = (c.giris ? c.giris + ' ' : '') + c.rm.map((t, j) => `(${ROMA[j]}) ${t}`).join(c.satir || c.n === 'Cümle sıralama' ? '\n' : ' '); s.o = c.o || ROMA.slice(0, 5); s.a = c.o ? c.a : c.d; }
    else Object.assign(s, sikMetin(zar(an), c.d, c.y));
  } else if (PAR[k]) { const p = PAR[k], c = p.s[+n]; if (c) s = { konu: 'par', alt: p.uzun ? 'Uzun metin' : 'Paragraf', kok: p.t, q: c.q, x: c.x, z: p.z, ...(c.o ? { o: c.o, a: c.a } : sikMetin(zar(an), c.d, c.y)), sira: p.s.length > 1 ? [+n + 1, p.s.length] : null }; }
  // Sözel mantıkta seçenekler kısa olduğu için tekrarda ters sıralanır.
  if (s && tur % 2 && k === 'z' && !s.o.some(o => /\bI+\b/.test(o))) { s.o = [...s.o].reverse(); s.a = s.o.length - 1 - s.a; }
  if (s) { s.id = id; s.grup = k === 'z' ? k + n : PAR[k] ? k : null; }
  sBellek.set(an, s); return s;
}
const kurulur = id => { try { return !!soru(id); } catch (e) { return false; } };
// Kişinin sorunlu bulduğu soru bir daha hiçbir teste girmez.
const varMi = id => !(S.ayar.hatali || {})[id] && kurulur(id);

const yeniKod = () => Math.floor(Math.random() * 2176782336).toString(36).padStart(6, '0');

// Aynı sözcüğün iki anlamı bir testte birlikte çıkmasın.
function kelSec(L, adet, r) {
  const c = [], kul = new Set();
  for (const id of r.kar(L)) { const g = id.startsWith('ka~') ? id.split('~').slice(0, 2).join('~') : id; if (kul.has(g)) continue; kul.add(g); c.push(id); if (c.length >= adet) break; }
  return c;
}
// Yedi harfli tohumlar yeni bulmaca ailelerini (tablo, seçim, yolculuk, yuvarlak masa) açar; yarı yarıya gelir.
const mantikSec = (adet, g) => { const c = []; while (c.length < adet) { const n = (Math.random() < .55 ? 'y' : '') + yeniKod(); if (!g[`z~${n}~0`]) for (let i = 0; i < 4; i++) c.push(`z~${n}~${i}`); } return c.slice(0, adet); };
// Metne bağlı sorular bölünmeden seçilir; yalnızca başka çare kalmazsa bir metnin ilk soruları alınır.
function parSec(L, adet, r) {
  const c = [], kar = r.kar(L), al = (p, n = p.s.length) => { for (let i = 0; i < n; i++) c.push(p.id + '~' + i); };
  const kul = new Set(); for (const p of kar) if (c.length + p.s.length <= adet) { al(p); kul.add(p); if (c.length === adet) return c; }
  const p = kar.find(p => !kul.has(p)); if (p) al(p, adet - c.length);
  return c;
}
const parYeni = g => PARAGRAF.filter(p => p.s.every((_, i) => !g[p.id + '~' + i]));
const parSay = L => L.reduce((t, p) => t + p.s.length, 0);
// Metin türleri: tek soruluk, iki soruluk, üç ve dört soruluk uzun
const parTur = (g, t) => parYeni(g).filter(p => t === 'uzun' ? p.uzun : t === 'kisa' ? !p.uzun : p.s.length === t);

// gorulen: {id: …}. Daha önce görülmüş soru asla seçilmez.
function cek(konu, adet, gorulen) {
  const r = zar(yeniKod() + Date.now());
  if (konu === 'kel') return kelSec(KELIME.filter(id => !gorulen[id]), adet, r);
  if (konu === 'cum') return r.kar(CUMLE.filter(c => !gorulen[c.id])).slice(0, adet).map(c => c.id);
  if (konu === 'par') { // 4, 10 ve 20 soruluk testlerde metin yarıda kalmasın
    const al = [], g = { ...gorulen }; for (const n of adet === 20 ? [4, 6, 10] : [adet]) { const y = parSec(parYeni(g), n, r); y.forEach(id => g[id] = 1); al.push(...y); } return al;
  }
  if (konu === 'soz') return mantikSec(adet, gorulen);
  return [];
}
// Aynı alt konudan yeni sorular (çalışma testi için)
function cekAlt(alt, adet, g) {
  const r = zar(yeniKod() + alt);
  if (KEL_ON[alt]) return kelSec(KELIME.filter(id => id.startsWith(KEL_ON[alt] + '~') && !g[id]), adet, r);
  if (alt === 'Paragraf') return parSec(parTur(g, 'kisa'), adet, r);
  if (alt === 'Uzun metin') return parSec(parTur(g, 'uzun'), adet, r);
  if (alt === 'Sözel mantık') return mantikSec(adet, g);
  return r.kar(CUMLE.filter(c => c.n === alt && !g[c.id])).slice(0, adet).map(c => c.id);
}
const kalanAlt = (alt, g) => KEL_ON[alt] ? KELIME.filter(id => id.startsWith(KEL_ON[alt] + '~') && !g[id]).length : alt === 'Paragraf' ? parSay(parTur(g, 'kisa')) : alt === 'Uzun metin' ? parSay(parTur(g, 'uzun')) : alt === 'Sözel mantık' ? Infinity : CUMLE.filter(c => c.n === alt && !g[c.id]).length;
const kalan = (konu, g) => konu === 'kel' ? KELIME.filter(id => !g[id]).length : konu === 'cum' ? CUMLE.filter(c => !g[c.id]).length : konu === 'par' ? parSay(parYeni(g)) : konu === 'soz' ? Infinity : 0;

// Karışık test dağılımı. Bitmiş bölümlerin yerini önce sözcük bilgisi, sonra sözel mantık doldurur.
function cekKarma(dag, g) {
  const d = { ...dag }; let acik = 0;
  for (const k of ['par', 'cum', 'kel']) if (d[k]) { const v = Math.min(d[k], kalan(k, g)); acik += d[k] - v; d[k] = v; }
  if (acik) { const v = Math.min(acik, kalan('kel', g) - (d.kel || 0)); if (v > 0) { d.kel = (d.kel || 0) + v; acik -= v; } d.soz = (d.soz || 0) + acik; }
  return ['kel', 'cum', 'par', 'soz'].flatMap(k => d[k] ? cek(k, d[k], g) : []);
}

// ---- Sınav düzeni ----
// Dizi, 2026-ALES/1 ve ALES/2 kitapçıklarının sözel testindeki sırayı izler: 1–28 tek sorular, 29–42 metne bağlı 2+2+3+3+4 soru, 43–50 iki mantık bulmacası.
// Her satır: [soru sayısı, alt konular ve payları] ya da [soru sayısı, metin türü]
const SINAV = {
  tam: [[5, { 'Cümle tamamlama': 4, 'Bağlayıcı ögeler': 1 }], [4, { 'Anlamca yakın cümle': 2, 'Cümleden yargı çıkarma': 2 }], [3, { 'Cümle kurma': 2, 'Sözün anlamı': 1 }], [3, { 'Yer değiştirme': 2, 'Cümle sıralama': 1 }], [3, { 'Akışı bozan cümle': 3 }],
    [3, { 'Paragrafı ikiye bölme': 1, 'Düşünceyi sürdürme': 1, 'Paragraf tamamlama': 1 }], [7, 1], [4, 2], [6, 3], [4, 4], [8, 'soz']],
  mini: [[3, { 'Cümle tamamlama': 3 }], [2, { 'Anlamca yakın cümle': 1, 'Cümleden yargı çıkarma': 1 }], [2, { 'Cümle kurma': 1, 'Sözün anlamı': 1 }], [2, { 'Yer değiştirme': 1, 'Cümle sıralama': 1 }], [1, { 'Akışı bozan cümle': 1 }], [4, 1], [3, 3], [4, 4], [4, 'soz']]
};
// Düzene göre soru seçer. Bir tür biterse yerini aynı bölümden yakın türler, en son sözel mantık doldurur.
function planSec(plan, g0) {
  const r = zar(yeniKod()), g = { ...g0 }, c = [], ekle = L => { L.forEach(id => { g[id] = 1; c.push(id); }); return L.length; };
  for (const [n, t] of plan) {
    let k = n;
    if (t === 'soz') { ekle(mantikSec(k, g)); continue; }
    if (t === 'kel') k -= ekle(cek('kel', k, g));
    else if (typeof t === 'object') { for (const a in t) k -= ekle(cekAlt(a, Math.min(k, t[a]), g)); if (k > 0) for (const a in t) if (k > 0) k -= ekle(cekAlt(a, k, g)); if (k > 0) k -= ekle(cek('cum', k, g)); }
    else { k -= ekle(parSec(parTur(g, t), k, r)); }
    if (k > 0) k -= ekle(cek('par', k, g)); if (k > 0) k -= ekle(cek('kel', k, g)); if (k > 0) ekle(mantikSec(k, g));
  }
  return c;
}

// ---- Düzey: karışık test son sonuçlara göre kolaylaşır ya da zorlaşır ----
const sonOran = () => { let d = 0, n = 0; for (const t of Object.values(S.test).filter(t => t.tur !== 'hat' && t.tur !== 'pdf' && t.n >= 5).sort((a, b) => b.t - a.t).slice(0, 5)) { d += t.d; n += t.d + t.y; } return n >= 15 ? d / n : null; };
const duzey = () => { const o = sonOran(); return o === null ? 2 : o >= .8 ? 3 : o < .55 ? 1 : 2; };
const KARMA = {
  1: () => [[2, { 'Bağlayıcı ögeler': 1, 'Cümle tamamlama': 1 }], [3, 'kel'], [1, 1], [2, 2], [2, 'soz']],
  2: r => [[3, { [r.sec(['Cümle tamamlama', 'Cümle kurma'])]: 1, [r.sec(['Anlamca yakın cümle', 'Cümleden yargı çıkarma', 'Sözün anlamı'])]: 1, [r.sec(['Akışı bozan cümle', 'Yer değiştirme', 'Cümle sıralama'])]: 1 }], [1, 'kel'], ...(r() < .5 ? [[1, 1], [3, 3]] : [[2, 1], [2, 2]]), [2, 'soz']],
  3: r => [[3, { [r.sec(['Cümle kurma', 'Anlamca yakın cümle'])]: 1, [r.sec(['Yer değiştirme', 'Cümle sıralama'])]: 1, [r.sec(['Akışı bozan cümle', 'Cümleden yargı çıkarma', 'Paragrafı ikiye bölme'])]: 1 }], ...(r() < .5 ? [[4, 4]] : [[1, 1], [3, 3]]), [3, 'soz']]
};
const karmaSec = g => planSec(KARMA[duzey()](zar(yeniKod())), g);

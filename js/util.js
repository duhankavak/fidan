// Ortak yardımcılar: rastgelelik, Türkçe ekler, matematik yazımı, şık üretimi.

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Küçük yazım dili: f[a|b] kesir, ^[x] üs, r[x] karekök, __x__ altı çizili, \n satır.
function yaz(s) {
  let t = esc(s), once;
  do {
    once = t;
    t = t.replace(/\^\[([^\[\]]*)\]/g, '<sup>$1</sup>')
      .replace(/r\[([^\[\]]*)\]/g, '<span class="kok">√<span>$1</span></span>')
      .replace(/f\[([^\[\]|]*)\|([^\[\]|]*)\]/g, '<span class="kesir"><span>$1</span><span>$2</span></span>');
  } while (t !== once);
  return t.replace(/__(.+?)__/g, '<u>$1</u>').replace(/\n/g, '<br>');
}

function tohum(s) {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function zar(tohumu) {
  let a = tohum(tohumu);
  const r = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.int = (x, y) => x + Math.floor(r() * (y - x + 1));
  r.sec = d => d[Math.floor(r() * d.length)];
  r.kar = d => { const k = [...d]; for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; } return k; };
  return r;
}

const ebob = (a, b) => b ? ebob(b, a % b) : Math.abs(a);
const ekok = (a, b) => a * b / ebob(a, b);
const sayi = x => (Math.round(x * 1000) / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 3 }).replace('-', '−');
const komb = (n, k) => { if (k < 0 || k > n) return 0; let s = 1; for (let i = 1; i <= k; i++) s = s * (n - k + i) / i; return Math.round(s); };
const eksi = n => n < 0 ? '− ' + (-n) : '+ ' + n;

// Özel adlara ek: ek('Ece','den') -> Ece'den
function ek(ad, tur, kesme = true) {
  const unlu = [...ad.toLocaleLowerCase('tr')].filter(c => 'aeıioöuü'.includes(c)).pop();
  const son = ad.slice(-1).toLocaleLowerCase('tr');
  const sesli = 'aeıioöuü'.includes(son), sert = 'fstkçşhp'.includes(son), kalin = 'aıou'.includes(unlu);
  const dar = { a: 'ı', 'ı': 'ı', o: 'u', u: 'u', e: 'i', i: 'i', 'ö': 'ü', 'ü': 'ü' }[unlu];
  const e = {
    den: (sert ? 't' : 'd') + (kalin ? 'an' : 'en'),
    de: (sert ? 't' : 'd') + (kalin ? 'a' : 'e'),
    e: (sesli ? 'y' : '') + (kalin ? 'a' : 'e'),
    in: (sesli ? 'n' : '') + dar + 'n',
    i: (sesli ? 'y' : '') + dar,
    dir: (sert ? 't' : 'd') + dar + 'r'
  }[tur];
  return ad + (kesme ? "'" : '') + e;
}

// Sayının iyelik eki: %20'si, %30'u
function iyelik(n) {
  const b = ['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'], o = ['', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'];
  return n + "'" + (n % 10 ? b[n % 10] : n % 100 ? o[(n % 100) / 10] : 'ü');
}

// Sayısal şıklar: küçükten büyüğe sıralı, doğru cevabın yeri rastgele.
function sik(r, dogru, yanlis, o = {}) {
  const bicim = o.f || sayi;
  const enAz = o.min ?? (dogru > 0 ? (Number.isInteger(dogru) ? 1 : 0) : -Infinity);
  const uygun = x => Number.isFinite(x) && Math.abs(x - dogru) > 1e-9 && x >= enAz && (o.max === undefined || x <= o.max) && (!Number.isInteger(dogru) || Number.isInteger(x));
  const havuz = [...new Set(yanlis.filter(uygun))];
  const adim = o.adim || (Math.abs(dogru) >= 200 && dogru % 10 === 0 ? 10 : Math.abs(dogru) >= 60 && dogru % 5 === 0 ? 5 : Math.abs(dogru) >= 40 ? 2 : 1);
  for (let i = 1; i < 60 && havuz.length < 14; i++) for (const x of [dogru - i * adim, dogru + i * adim]) if (uygun(x) && !havuz.includes(x)) havuz.push(x);
  const alt = havuz.filter(x => x < dogru), ust = havuz.filter(x => x > dogru);
  let k = Math.min(r.int(0, 4), alt.length);
  if (4 - k > ust.length) k = 4 - ust.length;
  const hepsi = [...alt.slice(0, k), ...ust.slice(0, 4 - k), dogru].sort((a, b) => a - b);
  return { o: hepsi.map(bicim), a: hepsi.indexOf(dogru) };
}

const sade = (n, d) => { const g = ebob(n, d) || 1; if (d < 0) { n = -n; d = -d; } return [n / g, d / g]; };
const kesirYaz = ([n, d]) => d === 1 ? String(n) : `f[${n}|${d}]`;
function sikKesir(r, dogru, yanlis) {
  const D = sade(...dogru), v = x => x[0] / x[1];
  const h = [];
  const ekle = y => { if (!y || !y[1] || !y[0]) return; const s = sade(...y); if (v(s) > 0 && Math.abs(v(s) - v(D)) > 1e-9 && !h.some(z => Math.abs(v(z) - v(s)) < 1e-9)) h.push(s); };
  yanlis.forEach(ekle);
  for (let i = 1; h.length < 8 && i < 30; i++) { ekle([D[0] + i, D[1]]); ekle([D[0], D[1] + i]); if (D[0] > i) ekle([D[0] - i, D[1]]); }
  const s = [...r.kar(h.slice(0, 6)).slice(0, 4), D].sort((a, b) => v(a) - v(b));
  return { o: s.map(kesirYaz), a: s.indexOf(D) };
}

// Metin şıkları: doğru + yanlışlardan karışık beşli.
function sikMetin(r, dogru, yanlis) {
  const y = r.kar([...new Set(yanlis)].filter(x => x !== dogru)).slice(0, 4);
  const o = r.kar([dogru, ...y]);
  return { o, a: o.indexOf(dogru) };
}

// Şekiller
const sekil = (w, h, ic) => `<svg class="sekil" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="Soru şekli">${ic}</svg>`;
const cizgi = (x1, y1, x2, y2, c = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const cokgen = (p, c = '') => `<polygon points="${p.map(q => q.join(',')).join(' ')}" class="${c}"/>`;
const etiket = (x, y, t, c = '') => `<text x="${x}" y="${y}" class="${c}">${esc(t)}</text>`;

// 12 -> 12'dir, 40 -> 40'tır
function dirEk(n) {
  const b = ['', 'dir', 'dir', 'tür', 'tür', 'tir', 'dır', 'dir', 'dir', 'dur'], o = ['', 'dur', 'dir', 'dur', 'tır', 'dir', 'tır', 'tir', 'dir', 'dır'];
  return n + "'" + (n % 10 ? b[n % 10] : n % 100 ? o[(n % 100) / 10] : 'dür');
}
// 6 -> 6'şar, 10 -> 10'ar
const erEk = n => n + "'" + { 4: 'er', 5: 'er', 6: 'şar', 8: 'er', 9: 'ar', 10: 'ar', 12: 'şer', 15: 'er' }[n];

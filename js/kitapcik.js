// Çıkmış sınavlar: kullanıcının kendi indirdiği ÖSYM kitapçığını (PDF) açar.
// Dosya yalnızca bu cihazda (IndexedDB) durur, hiçbir yere gönderilmez. Cevaplar ve sonuçlar ilerlemeyle birlikte saklanır.

const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
// ÖSYM'nin resmî arşiv sayfaları
const ARSIV = [['İlkbahar dönemi, 2012–2018', 'https://www.osym.gov.tr/SinavGrubu/Menu/1862'], ['Sonbahar dönemi, 2012–2018', 'https://www.osym.gov.tr/SinavGrubu/Menu/1865'], ['ALES/1, 2020 ve sonrası', 'https://www.osym.gov.tr/SinavGrubu/Menu/374'], ['ALES/2, 2018 ve sonrası', 'https://www.osym.gov.tr/SinavGrubu/Menu/392'], ['ALES/3, 2019 ve sonrası', 'https://www.osym.gov.tr/SinavGrubu/Menu/404']];
const ARSIV_NOT = 'ÖSYM, 2014 ve sonrasındaki ALES kitapçıklarının yalnızca %10 kadarını yayımlıyor. Tam bir sınav arıyorsan önce 2012 ve 2013 oturumlarına bak; onların başlığında böyle bir sınır yazmıyor.';
const dosyaBellek = new Map();
const Dosya = {
  ac: () => new Promise((ok, hata) => { try { const r = indexedDB.open('fidan-pdf', 1); r.onupgradeneeded = () => r.result.createObjectStore('d'); r.onsuccess = () => ok(r.result); r.onerror = () => hata(r.error); } catch (e) { hata(e); } }),
  async is(tur, f) { const db = await this.ac(); return new Promise((ok, hata) => { const t = db.transaction('d', tur), r = f(t.objectStore('d')); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = t.onabort = () => hata(t.error); }); },
  async koy(id, b) { dosyaBellek.set(id, b); try { await this.is('readwrite', s => s.put(b, id)); return true; } catch (e) { return false; } },
  async al(id) { if (dosyaBellek.has(id)) return dosyaBellek.get(id); try { return await this.is('readonly', s => s.get(id)); } catch (e) { return undefined; } },
  async sil(id) { dosyaBellek.delete(id); try { await this.is('readwrite', s => s.delete(id)); } catch (e) { /* zaten yok */ } }
};
let pdfYukle = null;
const pdfKit = () => pdfYukle = pdfYukle || new Promise((ok, hata) => { const s = document.createElement('script'); s.src = PDFJS + 'pdf.min.js'; s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ok(pdfjsLib); }; s.onerror = () => { pdfYukle = null; hata(new Error('pdf.js')); }; document.head.append(s); });
const pdfAc = async b => (await pdfKit()).getDocument({ data: new Uint8Array(b).slice(), isEvalSupported: false }).promise;

// Son sayfalarda "1. C" biçimindeki cevap anahtarını arar. Aynı numara birden çok geçiyorsa sırayla bölümlere dağıtır.
async function anahtarBul(doc, bol) {
  const top = bol.reduce((a, b) => a + b, 0); let en = null;
  for (let n = doc.numPages; n > Math.max(0, doc.numPages - 6); n--) {
    const tc = await (await doc.getPage(n)).getTextContent(), st = {};
    for (const i of tc.items) if (i.str.trim()) { const y = Math.round(i.transform[5] / 3); (st[y] = st[y] || []).push([i.transform[4], i.str]); }
    const yer = {}; let say = 0;
    for (const y in st) {
      const P = st[y].sort((a, b) => a[0] - b[0]); let m = '', X = [];
      for (const [x, t] of P) { for (const c of t + ' ') { m += c; X.push(x); } }
      for (const e of m.matchAll(/(?<![\d,.])(\d{1,3})\s*[.\-):]?\s+([A-E])(?![A-Za-zÇĞİÖŞÜçğıöşü])|(?<![\d,.])(\d{1,3})\s*[.\-):]([A-E])(?![A-Za-zÇĞİÖŞÜçğıöşü])/g)) { const no = +(e[1] || e[3]); (yer[no] = yer[no] || []).push([X[e.index], -y, e[2] || e[4]]); say++; }
    }
    if (say >= Math.min(8, top * .6) && (!en || say > en.say)) en = { say, yer };
  }
  if (!en) return null;
  const key = bol.map(b => Array(b).fill('-')); let dolu = 0, ofs = 0;
  bol.forEach((b, s) => {
    for (let q = 1; q <= b; q++) {
      const L = (en.yer[q] || []).slice().sort((a, c) => Math.abs(a[0] - c[0]) > 25 ? a[0] - c[0] : a[1] - c[1]);
      const h = L[s] || (s && L.length === 1 && bol.length > 1 ? null : L[s]), dz = en.yer[ofs + q];
      const v = h || (s && dz && dz[0]); if (v) { key[s][q - 1] = v[2]; dolu++; }
    }
    ofs += b;
  });
  return dolu >= top * .5 ? { key: key.map(k => k.join('')), dolu, top } : null;
}

// ---------- Liste ----------
function kitapListesi() {
  const L = Object.entries(S.pdf).filter(([, p]) => !p.sil).sort((a, b) => b[1].t - a[1].t);
  return (L.length ? L.map(([id, p]) => `<button type="button" class="satir" data-is="kitap" data-v="${esc(id)}"><b>${esc(p.ad)}</b><span>${p.sur ? `${p.sur.c.join('').replace(/-/g, '').length} soru işaretledin, sürüyor` : p.son ? `Son sonuç: ${p.son.d} doğru, ${p.son.yn} yanlış` : `${p.b.reduce((a, b) => a + b, 0)} soru, ${p.dk} dakika`}</span><em>${p.son ? netYaz(p.son.d - p.son.yn / 4) + ' net' : '›'}</em></button>`).join('') + '<button type="button" class="yan" style="margin-top:10px" data-is="kitapEkle">Kitapçık ekle</button>'
    : `<div class="blok"><p style="margin-bottom:12px">ÖSYM'nin yayımladığı gerçek kitapçığı telefonuna indir, buradan seç. Optik formla ve süreyle çöz, netin hesaplansın.</p><button type="button" class="ana" data-is="kitapEkle">Kitapçık ekle</button></div>`)
    + '<button type="button" class="soluk" style="min-height:44px;font-weight:800" data-is="kitapNerede">Kitapçıkları nereden indiririm?</button>';
}
IS.kitapNerede = () => yaprakAc(`<h2 style="margin:0">ÖSYM arşivi</h2><p>Kitapçıklar ÖSYM'nin kendi sitesinde. Bağlantıyı aç, kitapçığı Dosyalar uygulamasına kaydet, sonra “Kitapçık ekle”ye dokun.</p>
  <p class="yigin">${ARSIV.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener" style="min-height:44px;display:flex;align-items:center">${a}</a>`).join('')}</p>
  <p class="soluk kucuk">${ARSIV_NOT}</p><button type="button" class="ana" data-is="kapat">Tamam</button>`);
IS.kitapEkle = () => { const g = $('#pdfSec'); g.value = ''; g.click(); };
let yeniKitap = null;
$('#pdfSec').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  yaprakAc('<h2 style="margin:0">Kitapçık okunuyor…</h2><p class="soluk">Bu birkaç saniye sürebilir.</p>');
  try {
    const b = await f.arrayBuffer(), doc = await pdfAc(b), eski = yeniKitap && yeniKitap.yerine;
    if (eski) { yeniKitap = null; await Dosya.koy(eski, b); yaprakKapat(); return kitapCoz(eski); }
    yeniKitap = { b, doc, ad: f.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').slice(0, 60), duzen: '50+50', dk: 150 }; kitapForm();
  } catch (h) { yeniKitap = null; yaprakAc('<h2 style="margin:0">Dosya açılamadı</h2><p>Seçtiğin dosya bir PDF olmayabilir, şifreli olabilir ya da internet bağlantın kesilmiş olabilir.</p><button type="button" class="ana" data-is="kitapEkle">Başka dosya seç</button><button type="button" class="yan" data-is="kapat">Kapat</button>'); }
});
const DUZEN = [['50', 'Sözel · 50 soru', 75], ['50+50', '100 soru', 150], ['40+40+40+40', '160 soru', 180], ['ozel', 'Farklı', 0]];
function kitapForm() {
  const K = yeniKitap, oz = !DUZEN.some(d => d[2] && d[0] === K.duzen);
  yaprakAc(`<h2 style="margin:0">Kitapçığı tanıt</h2><label><b>Adı</b><input type="text" id="kAd" maxlength="60" value="${esc(K.ad)}" style="margin-top:6px"></label>
  <div><b>Soru düzeni</b><div class="sec" style="margin-top:8px">${DUZEN.map(([v, a]) => `<button type="button" data-is="duzen" data-v="${v}" aria-pressed="${v === K.duzen || (v === 'ozel' && oz)}">${a}</button>`).join('')}</div></div>
  <label ${oz ? '' : 'hidden'}><b>Bölümlerdeki soru sayıları</b><input type="text" id="kDuzen" inputmode="tel" value="${esc(oz ? K.duzen.replace('ozel', '') : K.duzen)}" placeholder="5+5" style="margin-top:6px"><span class="soluk kucuk">İki bölümde beşer soru varsa 5+5 yaz.</span></label>
  <label><b>Süre, dakika</b><input type="number" id="kDk" min="5" max="300" value="${K.dk}" style="margin-top:6px"></label>
  <button type="button" class="ana" data-is="kitapKaydet">Kaydet</button>`);
}
const formOku = () => { const K = yeniKitap; K.ad = $('#kAd').value.trim() || 'Kitapçık'; K.dk = kis(Math.round(+$('#kDk').value) || 150, 5, 300); if (!$('#kDuzen').closest('label').hidden) K.duzen = $('#kDuzen').value.trim() || 'ozel'; };
IS.duzen = v => { formOku(); yeniKitap.duzen = v; const d = DUZEN.find(x => x[0] === v); if (d[2]) yeniKitap.dk = d[2]; kitapForm(); };
IS.kitapKaydet = async () => {
  formOku(); const K = yeniKitap, bol = K.duzen.split(/[^\d]+/).filter(Boolean).map(Number);
  if (!bol.length || bol.some(b => b < 1 || b > 200) || bol.length > 8) return bildir('Soru sayılarını 5+5 gibi yazar mısın?');
  const id = uid(); yaprakAc('<h2 style="margin:0">Cevap anahtarı aranıyor…</h2>');
  let a = null; try { a = await anahtarBul(K.doc, bol); } catch (e) { /* metinsiz PDF: elle girilir */ }
  const kaldi = await Dosya.koy(id, K.b); S.pdf[id] = { t: Date.now(), ad: K.ad, b: bol, dk: K.dk, key: a ? a.key : null }; yeniKitap = null; Depo.yaz('pdf', id); ciz();
  yaprakAc(`<h2 style="margin:0">${esc(S.pdf[id].ad)} eklendi</h2><p>${a ? `Cevap anahtarı kitapçıktan okundu: ${a.top} sorunun ${a.dolu} tanesi bulundu. Çözmeden önce bakma, bitince kontrol edebilirsin.` : 'Cevap anahtarını dosyada bulamadım. Testi bitirince anahtarı birkaç dokunuşla girebilirsin.'}</p>${kaldi ? '' : '<p class="soluk">Tarayıcı dosyayı saklayamadı. Uygulamayı kapatırsan kitapçığı yeniden seçmen gerekir.</p>'}<button type="button" class="ana" data-is="kitapCoz" data-v="${id}">Şimdi çöz</button><button type="button" class="yan" data-is="kapat">Sonra</button>`);
};
IS.kitap = id => {
  const p = S.pdf[id]; yaprakAc(`<h2 style="margin:0">${esc(p.ad)}</h2><p class="soluk">${p.b.join(' + ')} soru, ${p.dk} dakika${p.son ? `. Son sonuç ${netYaz(p.son.d - p.son.yn / 4)} net` : ''}</p>
  <button type="button" class="ana" data-is="kitapCoz" data-v="${id}">${p.sur ? 'Kaldığın yerden sürdür' : p.son ? 'Baştan çöz' : 'Çözmeye başla'}</button>
  ${p.son && p.son.y.length ? `<button type="button" class="yan" data-is="kitapTekrar" data-v="${id}">Yanlış ve boşlarımı çöz · ${p.son.y.length}</button>` : ''}
  <button type="button" class="yan" data-is="anahtar" data-v="${id}">${p.key ? 'Cevap anahtarını düzenle' : 'Cevap anahtarını gir'}</button><button type="button" class="yan kirmizi" data-is="kitapSil" data-v="${id}">Kitapçığı kaldır</button>`);
};
IS.kitapSil = id => yaprakAc(`<h2 style="margin:0">Kaldırılsın mı?</h2><p>${esc(S.pdf[id].ad)} ve sonuçları silinir. Kazandığın damlalar kalır.</p><button type="button" class="ana" data-is="kitapSilEvet" data-v="${id}">Kaldır</button><button type="button" class="yan" data-is="kapat">Vazgeç</button>`);
IS.kitapSilEvet = async id => { S.pdf[id] = { t: Date.now(), sil: 1, ad: '', b: [], dk: 0 }; Depo.yaz('pdf', id); await Dosya.sil(id); yaprakKapat(); ciz(); };

// ---------- Çözme ekranı ----------
let Z = null; // {id, doc, cift, g: genişlik çarpanı, bk, acik}
IS.kitapCoz = id => kitapCoz(id);
IS.kitapTekrar = id => { const p = S.pdf[id]; if (p.sur && !p.sur.nolar) return yaprakAc(`<h2 style="margin:0">Bu kitapçık yarım kaldı</h2><p>Önce onu bitir, sonra yanlışlarına dön.</p><button type="button" class="ana" data-is="kitapCoz" data-v="${id}">Kaldığın yerden sürdür</button><button type="button" class="yan" data-is="kapat">Kapat</button>`); if (!p.sur) p.sur = yeniSur(p, p.son.y); kitapCoz(id); };
const yeniSur = (p, nolar) => ({ c: p.b.map(b => '-'.repeat(b)), i: nolar ? nolar[0] : 0, sn: 0, ...(nolar ? { nolar } : {}) });
const kitYaz = () => { S.pdf[Z.id].t = Date.now(); Depo.yaz('pdf', Z.id); };
async function kitapCoz(id) {
  const p = S.pdf[id]; yaprakAc('<h2 style="margin:0">Kitapçık açılıyor…</h2>');
  const b = await Dosya.al(id);
  if (!b) { yeniKitap = { yerine: id }; return yaprakAc(`<h2 style="margin:0">Dosya bu cihazda yok</h2><p>Kitapçık yalnızca eklediğin cihazda durur. Aynı PDF'i yeniden seçersen işaretlerin ve sonuçların yerinde kalır.</p><button type="button" class="ana" data-is="kitapEkle">PDF'i seç</button><button type="button" class="yan" data-is="kapat">Vazgeç</button>`); }
  let doc; try { doc = await pdfAc(b); } catch (e) { return yaprakAc('<h2 style="margin:0">Kitapçık açılamadı</h2><p>PDF okuyucu internetten yüklenir. Bağlantını kontrol edip yeniden dene.</p><button type="button" class="ana" data-is="kitapCoz" data-v="' + id + '">Yeniden dene</button>'); }
  if (!p.sur) p.sur = yeniSur(p); Z = { id, doc, cift: innerWidth < 700, g: 1 }; kitYaz(); yaprakKapat(); kitapEkran();
}
const bolNo = (p, i) => { let s = 0; while (i >= p.b[s]) i -= p.b[s++]; return [s, i]; };
const topSoru = p => p.b.reduce((a, b) => a + b, 0);
function kitapEkran() {
  const el = $('#tam'); el.hidden = false; document.body.style.overflow = 'hidden'; sonuc = null;
  el.innerHTML = `<div class="tbas" style="grid-template-columns:44px 1fr auto"><button type="button" class="yuvar" style="background:var(--kart)" data-is="kitapAra" aria-label="Ara ver"><svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg></button><div class="arac"><button type="button" data-is="gorunum" id="gorunum"></button><button type="button" data-is="buyult" data-v="-1" aria-label="Küçült">−</button><button type="button" data-is="buyult" data-v="1" aria-label="Büyült">+</button></div><span class="sure" id="ksure"></span></div><div class="sayfalar" id="sayfalar"></div><div class="optik" id="optik"></div>`;
  sayfaDiz(); optikCiz(); kitapSaat(); clearInterval(saat);
  saat = setInterval(() => { if (!Z || $('#tam').hidden || document.hidden || !$('#ksure')) return; const s = S.pdf[Z.id].sur; s.sn++; kitapSaat(); if (s.sn % 15 === 0) { S.pdf[Z.id].t = Date.now(); Depo.yerel(); } if (!s.nolar && s.sn === S.pdf[Z.id].dk * 60) bildir('Süre doldu. İstersen bitir, istersen çalışmayı sürdür.', 6000); }, 1000);
}
function kitapSaat() { const p = S.pdf[Z.id], k = p.sur.nolar ? p.sur.sn : p.dk * 60 - p.sur.sn; $('#ksure').textContent = (k < 0 ? '+' : '') + sureYaz(Math.abs(k)); }
let gozcu = null;
async function sayfaDiz() {
  const k = $('#sayfalar'), z = Z, oran = k.scrollHeight ? k.scrollTop / k.scrollHeight : 0; $('#gorunum').textContent = z.cift ? 'Sütun' : 'Sayfa'; if (gozcu) gozcu.disconnect(); k.innerHTML = '';
  const p1 = (await z.doc.getPage(1)).getViewport({ scale: 1 }), W = Math.min(k.clientWidth - 16, 900) * z.g, kes = z.cift ? 2 : 1, h = W / (p1.width / kes) * p1.height;
  for (let n = 1; n <= z.doc.numPages; n++) for (let y = 0; y < kes; y++) { const d = document.createElement('div'); d.className = 'sayfa'; d.dataset.n = n; d.dataset.y = y; d.style.cssText = `width:${W}px;height:${h}px`; d.innerHTML = `<span>Sayfa ${n}</span>`; k.append(d); }
  k.scrollTop = oran * k.scrollHeight;
  gozcu = new IntersectionObserver(L => L.forEach(e => e.isIntersecting ? sayfaCiz(e.target, z, kes) : (e.target.dataset.ok = '', e.target.querySelector('canvas')?.remove())), { root: k, rootMargin: '900px 0px' });
  k.querySelectorAll('.sayfa').forEach(d => gozcu.observe(d));
}
// Uzaklaşan sayfaların tuvali silinir; iPhone'da bellek böyle taşmaz.
async function sayfaCiz(d, z, kes) {
  if (d.dataset.ok) return; d.dataset.ok = '1';
  try {
    const pg = await z.doc.getPage(+d.dataset.n), v1 = pg.getViewport({ scale: 1 }), W = d.clientWidth, dpr = Math.min(devicePixelRatio || 1, z.g > 1.3 ? 1.5 : 2), olc = W / (v1.width / kes), vp = pg.getViewport({ scale: olc * dpr, offsetX: -(+d.dataset.y) * W * dpr });
    if (Math.abs(d.clientHeight - v1.height * olc) > 2) d.style.height = v1.height * olc + 'px';
    const c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(v1.height * olc * dpr);
    await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    if (d.isConnected && d.dataset.ok) { d.querySelector('canvas')?.remove(); d.append(c); }
  } catch (e) { d.dataset.ok = ''; }
}
IS.gorunum = () => { Z.cift = !Z.cift; Z.g = 1; sayfaDiz(); };
IS.buyult = v => { Z.g = kis(Math.round((Z.g + +v * .25) * 100) / 100, .75, 2.5); sayfaDiz(); };
function optikCiz() {
  const p = S.pdf[Z.id], s = p.sur, [b, n] = bolNo(p, s.i), c = s.c[b][n];
  $('#optik').innerHTML = `<div class="uc"><button type="button" data-is="opGit" data-v="-1" aria-label="Önceki soru">‹</button><button type="button" data-is="optikForm" class="sayi">${p.b.length > 1 ? `${b + 1}. bölüm, ` : ''}${n + 1}. soru</button><button type="button" data-is="opGit" data-v="1" aria-label="Sonraki soru">›</button></div><div class="balon">${[...HARF].map(h => `<button type="button" data-is="opSec" data-v="${h}" aria-pressed="${c === h}">${h}</button>`).join('')}</div>`;
}
const komsu = (p, d) => { const N = p.sur.nolar || [...Array(topSoru(p)).keys()]; return N[kis(N.indexOf(p.sur.i) + d, 0, N.length - 1)]; };
const harfKoy = (s, n, h) => s.slice(0, n) + h + s.slice(n + 1);
IS.opGit = v => { const p = S.pdf[Z.id]; p.sur.i = komsu(p, +v); optikCiz(); };
IS.opSec = h => { const p = S.pdf[Z.id], [b, n] = bolNo(p, p.sur.i), eski = p.sur.c[b][n]; p.sur.c[b] = harfKoy(p.sur.c[b], n, eski === h ? '-' : h); if (eski !== h) p.sur.i = komsu(p, 1); kitYaz(); optikCiz(); };
IS.opAtla = v => { S.pdf[Z.id].sur.i = +v; yaprakKapat(); optikCiz(); };
IS.optikForm = () => { const p = S.pdf[Z.id]; let i = 0; yaprakAc(`<h2 style="margin:0">Optik form</h2>${p.b.map((b, s) => `${p.b.length > 1 ? `<b>${s + 1}. bölüm</b>` : ''}<div class="no">${[...Array(b)].map((_, n) => { const c = p.sur.c[s][n], g = i++; return `<button type="button" data-is="opAtla" data-v="${g}" ${p.sur.nolar && !p.sur.nolar.includes(g) ? 'disabled style="opacity:.3"' : ''} class="${c !== '-' ? 'dolu' : ''} ${g === p.sur.i ? 'simdi' : ''}">${n + 1}${c !== '-' ? ' ' + c : ''}</button>`; }).join('')}</div>`).join('')}<button type="button" class="ana" data-is="kitapBitir">Bitir ve puanla</button>`); };
IS.kitapAra = () => yaprakAc(`<h2 style="margin:0">Ara verdin</h2><p class="soluk">İşaretlerin ve kalan süren saklanıyor.</p><button type="button" class="ana" data-is="kapat">Kitapçığa dön</button><button type="button" class="yan" data-is="kitapKapat">Sonra devam ederim</button><button type="button" class="yan" data-is="kitapBitir">Bitir ve puanla</button>`);
IS.kitapKapat = () => { yaprakKapat(); if (gozcu) gozcu.disconnect(); if (Z) { kitYaz(); Z.doc.destroy(); } Z = null; kapatTam(); };
IS.kitapBitir = () => { const p = S.pdf[Z.id]; if (!p.key) return anahtarEkran(Z.id, true); kitapPuanla(); };
function kitapPuanla() {
  const id = Z.id, p = S.pdf[id], s = p.sur, N = s.nolar || [...Array(topSoru(p)).keys()]; let d = 0, yn = 0, b = 0; const y = [];
  N.forEach(g => { const [bl, n] = bolNo(p, g), c = s.c[bl][n], k = p.key[bl][n]; if (k === '-') return; if (c === '-') { b++; y.push(g); } else if (c === k) d++; else { yn++; y.push(g); } });
  const r = { t: Date.now(), d, yn, b, y, c: s.c, sn: s.sn, n: N.length };
  if (s.nolar && p.son) p.son.y = y; else p.son = r; // tekrar, sınavın asıl sonucunu değiştirmez
  const tid = uid(); S.test[tid] = { t: Date.now(), ad: p.ad + (s.nolar ? ', tekrar' : ''), tur: 'pdf', n: d + yn + b, d, y: yn, b, sn: s.sn, k: {}, e: d * 3 + yn + (d + yn + b >= 40 ? EMEK_DENEME : 0) };
  delete p.sur; p.t = Date.now(); Depo.yaz('pdf', id); Depo.yaz('test', tid); clearInterval(saat); if (gozcu) gozcu.disconnect(); Z.doc.destroy(); Z = null; yaprakKapat(); kitapSonuc(id, N, r, !!s.nolar);
}
function kitapSonuc(id, N, r, tekrar) {
  const p = S.pdf[id], el = $('#tam');
  el.innerHTML = `<div class="tbas" style="grid-template-columns:1fr"><b style="text-align:center">${esc(p.ad)}</b></div><div class="govde"><p style="text-align:center"><span class="net sayi">${netYaz(r.d - r.yn / 4)}</span><br><b>net</b></p><div class="puan"><div class="d"><b>${r.d}</b>doğru</div><div class="y"><b>${r.yn}</b>yanlış</div><div class="b"><b>${r.b}</b>boş</div></div>
  <p class="soluk kucuk" style="text-align:center">${sureYaz(r.sn)} sürdü. ${!r.y.length ? (tekrar ? 'Hepsini toparladın.' : 'Yanlışın ve boşun yok.') : tekrar ? `${r.y.length} soru Hatırla bölümünde kaldı.` : 'Yanlış ve boşların Hatırla bölümüne eklendi.'}</p>
  ${p.b.map((b, s) => { const bas = p.b.slice(0, s).reduce((a, x) => a + x, 0); return `<h2>${p.b.length > 1 ? `${s + 1}. bölüm` : 'Cevapların'}</h2><div class="no">${[...Array(b)].map((_, n) => { const c = r.c[s][n], k = p.key[s][n]; if (!N.includes(bas + n)) return ''; return `<button type="button" disabled class="${c === '-' || k === '-' ? 'b' : c === k ? 'd' : 'y'}" style="height:54px;line-height:1.25">${n + 1}<br><small>${c === '-' ? '·' : c}${c !== k ? ' → ' + k : ''}</small></button>`; }).join('')}</div>`; }).join('')}</div>
  <div class="tson" style="grid-template-columns:1fr 1fr"><button type="button" class="yan" data-is="anahtar" data-v="${id}">Anahtarı düzelt</button><button type="button" class="ana" data-is="bahceyeDon"><span>Bitkini büyüt<br><small>+${testDamla({ d: r.d, y: r.yn })} damla, +${r.d * 3 + r.yn + (r.d + r.yn + r.b >= 40 ? EMEK_DENEME : 0)} Emek</small></span></button></div>`;
}

// ---------- Cevap anahtarı ----------
let An = null;
IS.anahtar = id => anahtarEkran(id, false);
function anahtarEkran(id, puanla) { const p = S.pdf[id]; An = { id, puanla, k: [...(p.ktas || p.key || p.b.map(b => '-'.repeat(b)))], i: 0 }; if (p.ktas) { const j = p.ktas.join('').indexOf('-'); An.i = Math.max(0, j); } anahtarCiz(); }
function anahtarCiz() {
  const p = S.pdf[An.id]; let g = 0; const [b, n] = bolNo(p, An.i), dolu = An.k.join('').replace(/-/g, '').length;
  yaprakAc(`<h2 style="margin:0">Cevap anahtarı</h2><p class="soluk">${dolu}/${topSoru(p)} girildi. Harfe dokundukça sıradaki soruya geçer.</p>
  <div style="position:sticky;top:-22px;background:var(--zemin);padding:8px 0;z-index:1"><p style="text-align:center;font-weight:800;margin-bottom:8px">${p.b.length > 1 ? `${b + 1}. bölüm, ` : ''}${n + 1}. soru</p><div class="balon">${[...HARF].map(h => `<button type="button" data-is="anSec" data-v="${h}" aria-pressed="${An.k[b][n] === h}">${h}</button>`).join('')}</div></div>
  ${p.b.map((x, s) => `${p.b.length > 1 ? `<b>${s + 1}. bölüm</b>` : ''}<div class="no">${[...Array(x)].map((_, m) => { const z = g++, c = An.k[s][m]; return `<button type="button" data-is="anGit" data-v="${z}" class="${c !== '-' ? 'dolu' : ''} ${z === An.i ? 'simdi' : ''}">${m + 1}${c !== '-' ? ' ' + c : ''}</button>`; }).join('')}</div>`).join('')}
  <button type="button" class="ana" data-is="anKaydet">${An.puanla ? 'Kaydet ve puanla' : 'Kaydet'}</button>`);
}
const anYenile = () => { const y = $('#yaprak').scrollTop; anahtarCiz(); $('#yaprak').scrollTop = y; };
IS.anGit = v => { An.i = +v; anYenile(); };
IS.anSec = h => { const p = S.pdf[An.id], [b, n] = bolNo(p, An.i); An.k[b] = harfKoy(An.k[b], n, h); An.i = Math.min(An.i + 1, topSoru(p) - 1); p.ktas = [...An.k]; p.t = Date.now(); Depo.yaz('pdf', An.id); anYenile(); }; // yarım kalan giriş saklanır
IS.anKaydet = () => {
  if (!An.k.join('').replace(/-/g, '')) return bildir('Önce en az bir cevap gir.');
  const p = S.pdf[An.id]; p.key = An.k; delete p.ktas; p.t = Date.now();
  if (p.son) { // önceki sonuç yeni anahtara göre yeniden hesaplanır
    const r = p.son, N = [...Array(topSoru(p)).keys()].filter(g => { const [b, n] = bolNo(p, g); return r.n === topSoru(p) || r.y.includes(g) || r.c[b][n] !== '-'; }); r.d = r.yn = r.b = 0; r.y = [];
    N.forEach(g => { const [b, n] = bolNo(p, g), c = r.c[b][n], k = p.key[b][n]; if (k === '-') return; if (c === '-') { r.b++; r.y.push(g); } else if (c === k) r.d++; else { r.yn++; r.y.push(g); } });
    if (!An.puanla && !$('#tam').hidden && !Z) kitapSonuc(An.id, N, r);
  }
  Depo.yaz('pdf', An.id); if (An.puanla) return kitapPuanla(); yaprakKapat(); if ($('#tam').hidden) ciz(); bildir('Cevap anahtarı kaydedildi.');
};

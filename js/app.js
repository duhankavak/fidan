// Ekranlar: kayıt, bahçe, sorular, test hazırlığı, test, sonuç, hatırla. Odak odak.js, çiftlik ciftlik.js içinde.

const $ = s => document.querySelector(s), HARF = 'ABCDE', GUNK = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const iki = n => String(n).padStart(2, '0');
const sureYaz = sn => { sn = Math.max(0, Math.round(sn)); const h = Math.floor(sn / 3600), m = Math.floor(sn % 3600 / 60); return (h ? h + ':' + iki(m) : m) + ':' + iki(sn % 60); };
const saatYaz = ms => { const d = new Date(ms); return iki(d.getHours()) + '.' + iki(d.getMinutes()); };
const netYaz = n => (Math.round(n * 100) / 100).toLocaleString('tr-TR');
const yuzde = (a, b) => b ? Math.round(a / b * 100) : 0;
const SEKMELER = ['bahce', 'sorular', 'ciftlik', 'odak', 'hatirla'];
const IS = {}; // data-is adına göre tıklama işleri
let sekme = 'bahce';

// Ada iyelik eki: Ege'nin, Kaan'ın, Duygu'nun
function adIyelik(ad) {
  const s = ad.trim(), k = s.toLocaleLowerCase('tr'), v = k.match(/[aeıioöuü]/g), son = v ? v[v.length - 1] : 'e';
  // Kemal, Celal gibi adların sonundaki l incedir: Kemal'in, Celal'in
  const ince = /(kemal|celal|cemal|hilal|bilal|nihal|meral|iclal|ikbal|hayal|neval|visal|lal|resul|rasul|kabul)$/.test(k);
  return s + "'" + (/[aeıioöuü]$/.test(k) ? 'n' : '') + (ince ? { a: 'i', u: 'ü' }[son] || 'i' : { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' }[son]) + 'n';
}

// Çiftliğin adı: kişi kendisi verir, vermezse adından türetilir (Kemal → Kemal'in Çiftliği).
const varsayilanCiftlik = ad => ad ? adIyelik(ad) + ' Çiftliği' : '';
const ciftlikAd = () => S.ayar.ciftlik || varsayilanCiftlik(S.ayar.ad) || 'Çiftliğin';
const temizAd = (v, n) => v.trim().replace(/\s+/g, ' ').slice(0, n);

// ---------- Yaprak ve bildirim ----------
let yaprakOnce = null;
function yaprakAc(html) { yaprakOnce = yaprakOnce || document.activeElement; $('#yaprak').innerHTML = html; $('#perde').hidden = false; $('#yaprak').scrollTop = 0; $('#yaprak').focus({ preventScroll: true }); }
function yaprakKapat() { $('#perde').hidden = true; $('#yaprak').innerHTML = ''; if (yaprakOnce && yaprakOnce.isConnected) yaprakOnce.focus({ preventScroll: true }); yaprakOnce = null; }
IS.kapat = yaprakKapat;
let bilT; function bildir(m, ms = 3200) { const b = $('#bildirim'); b.textContent = m; b.hidden = false; clearTimeout(bilT); bilT = setTimeout(() => b.hidden = true, ms); }

// ---------- Anlatıcı: Filiz ----------
// Saksıda küçük bir filiz. yuz: mutlu, sefkat, dusun, merhaba
function filiz(yuz = 'merhaba', cls = '') {
  const goz = yuz === 'mutlu' ? '<path d="M21 39q3.5-4 7 0M36 39q3.5-4 7 0" stroke="#3a2230" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    : yuz === 'dusun' ? '<circle cx="26" cy="38" r="2.6" fill="#3a2230"/><circle cx="41" cy="38" r="2.6" fill="#3a2230"/><circle cx="27" cy="37" r=".9" fill="#fff"/><circle cx="42" cy="37" r=".9" fill="#fff"/>'
    : `<g class="goz"><circle cx="25" cy="39" r="2.8" fill="#3a2230"/><circle cx="39" cy="39" r="2.8" fill="#3a2230"/><circle cx="26" cy="38" r="1" fill="#fff"/><circle cx="40" cy="38" r="1" fill="#fff"/></g>${yuz === 'sefkat' ? '<path d="M20 35.5l7-2.2M44 35.5l-7-2.2" stroke="#3a2230" stroke-width="1.8" stroke-linecap="round"/>' : ''}`;
  const agiz = yuz === 'mutlu' ? '<path d="M27 45q5 6 10 0z" fill="#b83a52"/>' : yuz === 'sefkat' ? '<path d="M28 48q4-3 8 0" stroke="#3a2230" stroke-width="2" fill="none" stroke-linecap="round"/>' : yuz === 'dusun' ? '<path d="M29 47h7" stroke="#3a2230" stroke-width="2" stroke-linecap="round"/>' : '<path d="M27 45q5 4.5 10 0" stroke="#3a2230" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return `<svg class="filiz ${cls}" viewBox="0 0 64 64" aria-hidden="true"><g class="yaprak2"><path d="M32 26Q31 17 33 11" stroke="#3f8f4a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M33 15Q22 4 13 10Q22 19 33 15Z" fill="#62b562"/><path d="M33 13Q45 1 55 7Q46 17 33 13Z" fill="#8fd488"/></g>
  <path d="M12 27H52L47 57Q46 61 42 61H22Q18 61 17 57Z" fill="#f59aa3"/><rect x="9" y="22" width="46" height="9" rx="4.5" fill="#f9b8bd"/><path d="M15 33h34" stroke="#e98691" stroke-width="1.5" opacity=".6"/>
  <circle cx="19.5" cy="45" r="3.4" fill="#ff7f93" opacity=".55"/><circle cx="44.5" cy="45" r="3.4" fill="#ff7f93" opacity=".55"/>${goz}${agiz}</svg>`;
}
const filizBalon = (yuz, html, cls = '') => `<div class="anlatici ${cls}">${filiz(yuz)}<div class="konusma">${html}</div></div>`;
const GIRIS = {
  d: ['Tam isabet!', 'Harika, bildin!', 'İşte bu!', 'Süpersin, doğru!', 'Çok güzel gidiyorsun!', 'Bravo, aynen öyle!'],
  y: ['Az kaldı, birlikte bakalım.', 'Olsun, böyle öğreniyoruz.', 'Takılma, şöyle düşünelim.', 'Bu soru biraz sinsiydi.', 'Hiç dert etme, şuraya bak:'],
  b: ['Boş geçtin, beraber çözelim.', 'Bu sefer birlikte bakalım.', 'Merak etme, nasıl çözüldüğüne bakalım.']
};
const IPUCU = {
  'Sözcük ilişkisi': 'Kök çiftteki ilişkiyi bir cümleyle söyle: “Kil, çömleğin ham maddesidir.” Sonra aynı cümleyi şıklarda dene. Sırası ters çiftlere dikkat!',
  'Çok anlamlılık': 'Altı çizili sözcüğün yerine verilen anlamı koyup cümleyi yeniden oku. Anlam bozulmuyorsa doğru şıktasın.',
  'Deyimler': 'Deyimi gerçek anlamıyla değil, cümlenin havasıyla düşün. Deyimin yerine şıktaki açıklamayı koyup oku.',
  'Deyimin anlamı': 'Deyimin yerine şıktaki açıklamayı koyup cümleyi oku; anlam oturuyorsa doğru şık odur.',
  'Cümle tamamlama': 'Boşluğun önündeki ve arkasındaki ipuçlarına bak. “Ama, çünkü, bu yüzden” gibi sözler hangi yönde bir sözcük gerektiğini söyler.',
  'Bağlayıcı ögeler': 'İki cümle arasındaki ilişkiye ad koy: karşıtlık mı, neden mi, sonuç mu, örnek mi? Sonra o ilişkiyi kuran bağlacı seç.',
  'Cümleden yargı çıkarma': 'Yalnızca cümlede gerçekten söyleneni seç. “Hiç, her zaman, tek” gibi kesin sözler taşıyan şıklar çoğu zaman tuzaktır.',
  'Anlamca yakın cümle': 'Cümlenin ana yargısını kısaca söyle, sonra şıklarda aynı yargıyı ara. Bir şey ekleyen ya da eksilten şıkları ele.',
  'Sözün anlamı': 'Altı çizili sözün yerine şıkları koy; cümlenin anlamını en iyi koruyan şık doğrudur.',
  'Sözcüğün anlamı': 'Sözcüğün bu cümlede ne iş gördüğüne bak; aklına ilk gelen anlam her zaman doğru değildir.',
  'Akışı bozan cümle': 'Önce parçanın konusunu tek sözle söyle. Konuya değinip başka yöne sapan cümle akışı bozandır.',
  'Cümle sıralama': 'Önce giriş cümlesini bul: “bu, bunun üzerine, ancak” gibi sözlerle başlayan cümle ilk olamaz.',
  'Paragrafı ikiye bölme': 'Konunun ya da bakış açısının değiştiği yeri ara. “Ne var ki, öte yandan” gibi sözler çoğu zaman yeni paragrafı başlatır.',
  'Düşünceyi sürdürme': 'Son cümlenin ne vaat ettiğine bak; sürdüren cümle o vaadi yerine getirir.',
  'Düşünceyi başlatma': 'Sonraki cümle “bu, böyle, çünkü” ile başlıyorsa, bu sözün gösterdiği şey başlangıç cümlesinde olmalı.',
  'Paragraf tamamlama': 'Boşluğun önü ve arkası arasında köprü kur. Sonraki cümledeki “bu yüzden” gibi sözler boşluğun ne söylemesi gerektiğini ele verir.',
  'Paragraf': 'Ana düşünce çoğu zaman ilk ya da son cümlededir. Önce soru kökünü oku, sonra parçada aradığını bul.',
  'Uzun metin': 'Önce soru köklerini oku, sonra metni bir kez dikkatle oku. Önemli cümlelere dokunup altını çiz; sorulara dönerken yalnızca oraya bak.',
  'Yer değiştirme': 'Önce hangi cümlenin yerinde durmadığını bul: “bu, böylece, çünkü, oysa” gibi sözler neyi gösteriyorsa o, hemen önünde olmalı.',
  'Cümle kurma': 'Önce sona gelecek yüklemi, sonra başa gelecek özneyi bul. Ortadakileri eklerine bakarak ikişer ikişer birleştir.',
  'Sözel mantık': 'Bilgileri küçük bir tabloya ya da sıraya dök. Kesin bilgilerle başla; “kesinlikle” diye sorulanı bütün olasılıklarda dene.'
};
function anlatici(s, sec) {
  const so = sec === null || sec === undefined ? 'b' : sec === s.a ? 'd' : 'y', g = zar(s.id + so + sec).sec(GIRIS[so]);
  const ust = so === 'y' ? `Sen <b>${HARF[sec]}</b> dedin, doğrusu <b>${HARF[s.a]}</b>.` : `Doğru cevap <b>${HARF[s.a]}</b>.`;
  return filizBalon(so === 'd' ? 'mutlu' : so === 'y' ? 'sefkat' : 'dusun', `<b class="giris">${g}</b><p>${ust} ${yaz(s.x)}</p>${so !== 'd' && IPUCU[s.alt] ? `<p class="ipucu"><b>Küçük ipucu:</b> ${esc(IPUCU[s.alt])}</p>` : ''}`, so);
}
const zorNokta = z => `<span class="zor" aria-label="Zorluk ${ZOR_AD[z]}">${[1, 2, 3].map(i => `<i class="${i <= z ? 'on' : ''}"></i>`).join('')}</span>`;

// ---------- Gezinme ----------
IS.sekme = v => { sesHazir(); if (location.hash !== '#' + v) location.hash = v; else ciz(true); };
function rota() {
  const v = location.hash.slice(1); sekme = SEKMELER.includes(v) ? v : 'bahce'; ciz(true);
  if (v === 'kur' && !G) IS.kur();
}
function ciz(basa) {
  if (girisGerek() && G === null) return girisAc();
  document.querySelectorAll('#alt button').forEach(b => b.dataset.v === sekme ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  document.body.classList.toggle('piksel', sekme === 'ciftlik');
  const n = hatirla.bugun().filter(varMi).length; $('#rozet').hidden = !n; $('#rozet').textContent = n > 99 ? '99+' : n;
  if (sekme !== 'ciftlik' && typeof ciftlikDur === 'function') ciftlikDur();
  // Bir ekran çizilemezse uygulama donmaz; kayıt yerinde durur, kişi yeniden deneyebilir.
  try { ({ bahce: ekranBahce, sorular: ekranSorular, ciftlik: ekranCiftlik, odak: ekranOdak, hatirla: ekranHatirla })[sekme](); }
  catch (e) { console.error(e); if (typeof ciftlikDur === 'function') try { ciftlikDur(); } catch (e2) { /* çiftlik zaten durmuş */ } document.body.classList.remove('piksel'); $('#ekran').innerHTML = `<div class="blok" style="margin-top:20px"><h3>Bu ekran açılamadı</h3><p style="margin:6px 0 14px">Kayıtların yerinde duruyor. Yeniden dene; olmazsa başka bir sekmeye geçebilirsin.</p><button type="button" class="ana" data-is="yenidenCiz">Yeniden dene</button></div>`; }
  if (basa) scrollTo(0, 0); hapCiz(); if (sekme === 'bahce') setTimeout(yenilikBak, 700);
}

IS.yenidenCiz = () => ciz(true);

// ---------- Yenilikler: eski kullanıcıya güncellemeden sonra bir kez gösterilir ----------
const SURUM = '3';
function yenilikBak() {
  if (G !== null || girisGerek() || !$('#perde').hidden || !$('#tam').hidden) return;
  let o; try { o = localStorage.getItem('fidan-surum'); if (o === SURUM) return; localStorage.setItem('fidan-surum', SURUM); } catch (e) { return; }
  if (Object.keys(S.test).length) o === '2' ? KURULU || IS.kur() : IS.yenilik();
}
IS.yenilik = () => yaprakAc(`<h2 style="margin:0">Fidan yenilendi</h2>
  ${filizBalon('mutlu', `<b class="giris">Her şeyin yerinde, ${esc(S.ayar.ad)}!</b><p>${toplamSoru()} soruluk emeğin, ${cfSeviye()}. seviye çiftliğin ve Hatırla kartların aynen duruyor.</p>`)}
  <ul class="yenilik"><li><b>Uzun metinler.</b> Bir metne bağlı üç dört soru, sınavdaki gibi.</li><li><b>Yeni soru türleri.</b> Yer değiştirme, cümle kurma ve dört yeni mantık bulmacası.</li><li><b>Gerçek sınav sırası.</b> Denemeler artık son ALES kitapçıklarındaki düzende.</li><li><b>Sana göre zorluk.</b> Günün karışığı son sonuçlarına bakar.</li><li><b>Şık eleme ve altını çizme.</b> Testte “Şık ele”ye ya da metindeki bir cümleye dokun.</li></ul>
  ${UYGULAMA_ADRESI && !KURULU ? '<button type="button" class="yan" data-is="kur">Yeni: iPhone\'a uygulama olarak kur</button>' : ''}
  <button type="button" class="ana" data-is="kapat">Başlayalım</button>`);

// ---------- Kayıt: ad, ilk çalışma, ilk tohum ----------
let G = null; // açık kayıt adımı
const girisGerek = () => !S.ayar.ad || !S.tohum.s.length;
const BASLAR = [['karisik', 'Sözel karışık', 'Her gün biraz paragraf, cümle, sözcük ve mantık. İlk kez başlayana önerim bu.'], ['par', 'Paragraf', 'Sözel testin yarısı paragraf; en çok puan buradan gelir.'], ['cum', 'Cümle ve anlatım', 'Cümle tamamlama, akışı bozan cümle, sıralama, ikiye bölme.'], ['kel', 'Sözcük bilgisi', 'Sözcük ilişkileri, çok anlamlılık ve deyimler.'], ['soz', 'Sözel mantık', 'Sıralama ve gruplama bulmacaları.']];
function girisAc() { G = !S.ayar.ad ? 0 : 2; girisCiz(); }
function girisCiz() {
  const el = $('#tam'); el.hidden = false; document.body.style.overflow = 'hidden';
  const ad = esc(S.ayar.ad || ''), adim = `<div class="adimlar" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i <= G ? 'on' : ''}"></i>`).join('')}</div>`;
  let ic;
  if (G === 0) ic = `${filizBalon('merhaba', '<b class="giris">Merhaba! Ben Filiz.</b><p>ALES sözel çalışmanda sana eşlik edeceğim. Doğruları birlikte kutlayacak, yanlışları birlikte çözeceğiz. Önce seni tanıyayım.</p>', 'buyuk')}
    <label><b>Adın ne?</b><input type="text" id="adGir" maxlength="24" autocomplete="given-name" enterkeyhint="next" placeholder="Adını yaz" value="${ad}" style="margin-top:8px"></label>
    <label><b>Çiftliğinin adı</b><span class="soluk kucuk" style="display:block">Her testle büyüyen çiftliğin tabelasında bu yazacak. İstediğin gibi değiştir.</span><input type="text" id="ciftlikGir" maxlength="32" autocomplete="off" enterkeyhint="done" placeholder="Örneğin Papatya Çiftliği" value="${esc(S.ayar.ciftlik || varsayilanCiftlik(S.ayar.ad))}" ${S.ayar.ciftlik ? 'data-elle="1"' : ''} style="margin-top:8px"></label>
    <button type="button" class="ana" data-is="adKaydet">Kaydol</button>
    <button type="button" class="yan" data-is="tasiAl">Kayıtlı ilerlemem var, getir</button>
    <p class="soluk kucuk">${KURULU ? 'İlerlemen bu telefonda saklanır, internetsiz de çalışır. Ayarlar\'dan yedeğini alabilirsin.' : Depo.durum === 'hesap' ? 'Adın ve bütün ilerlemen Claude hesabına kaydedilir; telefonun değişse de kaybolmaz.' : 'İlerlemen kaydedilir. Claude hesabınla açtığında hesabına da yazılır, telefonun değişse de kaybolmaz.'}</p>`;
  else if (G === 1) ic = `${filizBalon('mutlu', `<b class="giris">Tanıştığıma sevindim, ${ad}!</b><p>Neyle başlamak istersin? Sonra Sorular bölümünden her zaman değiştirebilirsin.</p>`)}
    <div>${BASLAR.map(([v, a, b]) => `<button type="button" class="satir" data-is="basSec" data-v="${v}"><b>${a}${v === 'karisik' ? ' <small class="oneri">önerim</small>' : ''}</b><span>${b}</span><em>›</em></button>`).join('')}</div>`;
  else ic = `${filizBalon('merhaba', '<b class="giris">Son adım: ilk tohumun!</b><p>Her test bitirdiğinde ve odaklandığında toprağa damla düşer. Çiçekler birkaç testte açar, ağaçlar sabır ister. Büyüyen her bitki çiftliğine taşınır.</p>')}${tohumIzgara()}`;
  el.innerHTML = `<div class="govde giris">${adim}${ic}</div>`;
  const i = $('#adGir'); if (i) setTimeout(() => i.focus(), 60);
}
IS.adKaydet = () => {
  const v = temizAd(($('#adGir') || $('#adDegis')).value, 24), ci = $('#ciftlikGir') || $('#ciftlikDegis');
  if (!v) { bildir('Adını yazar mısın?'); return; }
  const c = ci ? temizAd(ci.value, 32) : S.ayar.ciftlik;
  S.ayar.ad = v; S.ayar.ciftlik = c && c !== varsayilanCiftlik(v) ? c : ''; S.ayar.t = Date.now(); Depo.yaz('ayar');
  if (G !== null) { G = S.tohum.s.length ? null : 1; if (G === null) return girisBitir(); girisCiz(); }
  else { yaprakKapat(); ciz(); bildir('Kaydedildi.'); }
};
IS.basSec = v => { S.ayar.bas = v; S.ayar.t = Date.now(); Depo.yaz('ayar'); G = 2; girisCiz(); };
function girisBitir() {
  G = null; $('#tam').hidden = true; $('#tam').innerHTML = ''; document.body.style.overflow = '';
  ciz(true); bildir(`Hoş geldin, ${S.ayar.ad}!`, 4000);
  let gosterildi = true; try { gosterildi = !!localStorage.getItem('fidan-kur'); localStorage.setItem('fidan-kur', '1'); } catch (e) { /* önemsiz */ }
  if (!gosterildi && /iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone) setTimeout(IS.kur, 900);
}

// ---------- Tohum seçimi ----------
const tohumIzgara = () => `<div class="tohumlar">${Object.values(BITKI).map(B => `<button type="button" data-is="tohumAl" data-v="${B.id}"><span class="resim">${tohumResim(B)}</span><b>${B.ad}</b><small>${B.damla} damla · ~${testKac(B)} test</small></button>`).join('')}</div>`;
IS.tohumSec = biten => {
  const D = bitkiDurum(toplamDamla()); if (D.simdi) return bildir(`${BITKI[D.simdi].ad} hâlâ büyüyor; bitince yeni tohum seçebilirsin.`);
  const son = D.biten.length && BITKI[D.biten[D.biten.length - 1]];
  yaprakAc(`<h2 style="margin:0">Tohum kesesi</h2>${filizBalon(biten && son ? 'mutlu' : 'merhaba', biten && son ? `<b class="giris">${son.ad} tamamen büyüdü!</b><p>Onu çiftliğinin bahçesine taşıdım. Sıradaki tohumu seç${D.ic ? `; biriken ${D.ic} damlan hemen ona akacak` : ''}.</p>` : `<p>Hangi tohumu ekelim?${D.ic ? ` Biriken ${D.ic} damlan hemen ona akacak.` : ''}</p>`)}${tohumIzgara()}`);
};
IS.tohumAl = id => {
  const B = BITKI[id], dm = toplamDamla(), D = bitkiDurum(dm); if (!B || D.simdi) return;
  S.tohum.s.push(id); S.tohum.t = Date.now(); Depo.yaz('tohum');
  if (G !== null) { girisBitir(); return; }
  gosterilen = dm - D.ic; yaprakKapat(); if (sekme === 'bahce') ciz(true); else IS.sekme('bahce');
  bildir(`${B.ad} tohumu toprağa düştü.`);
};

// ---------- Bahçe ----------
let gosterilen = (() => { try { return +localStorage.getItem('fidan-damla') || 0; } catch (e) { return 0; } })(), buyuyor = 0;
function buyut(son, bitince) {
  cancelAnimationFrame(buyuyor); const ilk = gosterilen, kus = hedefTamam(gunDizisi()[gunNo()]), el = $('#bahce');
  gosterilen = son; try { localStorage.setItem('fidan-damla', son); } catch (e) { /* önemsiz */ }
  if (ilk >= son || son - ilk > 200 || matchMedia('(prefers-reduced-motion:reduce)').matches) { el.innerHTML = bahce(son, kus); if (ilk < son) bitince(); return; }
  const t0 = performance.now() + 350, sure = 1700;
  const kare = t => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (t - t0) / sure)), e = 1 - Math.pow(1 - p, 3); el.innerHTML = bahce(ilk + (son - ilk) * e, p === 1 && kus); if (p < 1) buyuyor = requestAnimationFrame(kare); else bitince(); };
  buyuyor = requestAnimationFrame(kare);
}
const kalanGunSay = () => Math.round((new Date(S.ayar.sinav + 'T12:00') - gunTarih(gunNo())) / GUNMS);
const BASAD = { karisik: ['Günün karışığı', '10 yeni soru, düzeyine göre ayarlı'], par: ['Paragraf çöz', '10 yeni paragraf sorusu'], cum: ['Cümle ve anlatım', '10 yeni soru'], kel: ['Sözcük bilgisi', '10 yeni soru'], soz: ['Sözel mantık', '8 yeni soru, iki bulmaca'] };
function ekranBahce() {
  const damla = toplamDamla(), D = bitkiDurum(damla), B = D.simdi && BITKI[D.simdi], g = B ? bitkiBoy(B, D.ic) : 0, onceki = bitkiDurum(Math.min(gosterilen, damla)).biten.length;
  const gd = gunDizisi(), b = gd[gunNo()] || { soru: 0, dk: 0 }, ser = seri(), kalanGun = kalanGunSay(), a = S.aktif.test, rep = hatirla.bugun().filter(varMi).length, za = yanlisAlt()[0];
  const bg = gunNo(), hf = [6, 5, 4, 3, 2, 1, 0].map(i => ({ n: bg - i, ...(gd[bg - i] || { soru: 0, dk: 0 }) })), top = hf.reduce((p, x) => [p[0] + x.dk, p[1] + x.soru], [0, 0]);
  const bs = BASAD[S.ayar.bas] || BASAD.karisik;
  $('#ekran').innerHTML = `
  <div class="ust"><div id="bahce" style="height:100%">${bahce(Math.min(gosterilen, damla), false)}</div>
    <div class="ustyazi"><p>${kalanGun > 0 ? `<b class="sayi">${kalanGun}</b><span>gün kaldı</span>` : kalanGun === 0 ? '<b>Bugün!</b><span>Başarılar</span>' : '<b>Yeni hedef</b><span>Ayarlardan sınav seç</span>'}</p>
    <button type="button" class="yuvar" data-is="ayarlar" aria-label="Ayarlar"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg></button></div></div>
  <div class="selam"><span>Merhaba, <b>${esc(S.ayar.ad)}</b></span><button type="button" class="emek" data-is="sekme" data-v="ciftlik" aria-label="${bakiye()} Emek Puanı, çiftliğe git">${PARA}<b class="sayi">${bakiye()}</b> Emek</button></div>
  <div class="evre"><h1>${B ? bitkiEvre(B, g) : 'Tohum zamanı'}</h1>${B ? `<span class="soluk sayi">${B.ad} · ${D.ic}/${B.damla} damla</span>` : ''}</div>
  <p class="soluk" style="margin:2px 0 16px">${damla === 0 ? 'İlk testini çöz, filizin büyümeye başlasın.' : B ? `${B.ad} büyüyor. ${D.biten.length ? `Çiftliğinde ${D.biten.length} bitki var.` : 'Bitince çiftliğine taşınacak.'}` : `${D.ic ? `${D.ic} damlan bekliyor. ` : ''}Yeni bir tohum seç, hemen büyümeye başlasın.`}${ser > 1 ? ` ${ser} gündür aralıksız çalışıyorsun.` : ''}</p>
  <div class="yigin">
    ${!B ? '<button type="button" class="ana" data-is="tohumSec">Tohum seç</button>' : ''}
    ${a ? `<button type="button" class="ana" data-is="devam"><span>Kaldığın yerden sürdür<br><small>${esc(a.ad)} · ${a.c.filter(x => x !== null).length}/${a.ids.length}</small></span></button>` : `<button type="button" class="${B ? 'ana' : 'yan'}" data-is="basla"><span>${bs[0]}<br><small>${bs[1]}</small></span></button>`}
    <div class="iki"><button type="button" class="yan" data-is="sekme" data-v="odak">${O ? 'Oturuma dön' : 'Odaklan'}</button><button type="button" class="yan" data-is="sekme" data-v="hatirla">${rep ? `Hatırla · ${rep}` : 'Hatırla'}</button></div>
    ${!a && damla && b.soru < 5 ? '<button type="button" class="kisatest" data-is="kisa">Vaktin az mı? 5 soru yeter, serin sürsün</button>' : ''}
  </div>
  <div class="evre"><h2 style="margin-top:12px">Bugün</h2><button type="button" class="soluk" style="min-height:44px;font-weight:800" data-is="hedefler">Hedefleri düzenle</button></div>
  <div class="hedef"><span>Soru</span><div class="cubuk"><i style="width:${Math.min(100, yuzde(b.soru, S.ayar.soru))}%"></i></div><span class="sayi">${b.soru}/${S.ayar.soru}</span>
  <span>Odak</span><div class="cubuk"><i style="width:${Math.min(100, yuzde(b.dk, S.ayar.dk))}%"></i></div><span class="sayi">${b.dk}/${S.ayar.dk} dk</span></div>
  ${S.ayar.dinlenme.includes(new Date().getDay()) ? '<p class="soluk kucuk" style="margin-top:8px">Bugün dinlenme günün. Çalışmasan da serin bozulmaz.</p>' : ''}
  ${damla ? planHtml(rep, za) : ''}
  ${ciftlikSatir()}
  <h2>Son yedi gün</h2><p class="soluk" style="margin:-4px 0 12px">${top[1]} soru, ${top[0]} dakika odak. Çubuklar günlük hedefinin ne kadarını doldurduğunu gösterir.</p>
  <div class="hafta">${hf.map(x => { const d = gunTarih(x.n).getDay(), iz = S.ayar.dinlenme.includes(d), h = (v, hd) => v ? Math.max(6, Math.min(100, yuzde(v, hd))) : 0; return `<div class="${x.n === bg ? 'bugun' : ''} ${iz ? 'izin' : ''}" role="img" aria-label="${GUNK[d]}: ${x.soru} soru, ${x.dk} dakika odak"><span class="sayi">${x.soru || (iz ? 'mola' : '')}</span><div class="kol"><i style="height:${h(x.soru, S.ayar.soru)}%"></i><i class="od" style="height:${h(x.dk, S.ayar.dk)}%"></i></div>${GUNK[d]}</div>`; }).join('')}</div>
  <p class="lejant kucuk soluk"><i></i>Soru<i class="od"></i>Odak</p>`;
  buyut(damla, () => {
    const D2 = bitkiDurum(damla);
    if (D2.biten.length > onceki && sekme === 'bahce' && $('#perde').hidden && $('#tam').hidden) { if (!D2.simdi) IS.tohumSec(true); else bildir(`${BITKI[D2.biten[D2.biten.length - 1]].ad} çiftliğine taşındı!`, 4500); }
  });
}
// Bahçedeki çiftlik satırı: bakımsızsa uyarır, değilse sıradaki yeniliği söyler
function ciftlikSatir() {
  const N = bakimsiz(), s = svBilgi();
  return `<button type="button" class="satir cfsatir ${N >= 3 ? 'uyari' : ''}" data-is="sekme" data-v="ciftlik"><b>${esc(ciftlikAd())} <small class="oneri svrozet">${s.L}. seviye</small></b><span>${N >= 3 ? `${bakimMetin(N)} Birkaç soru çöz, toparlansın.` : `${s.kal} soru sonra ${esc(s.ac[0] || 'yeni seviye')}`}</span><em>›</em></button>`;
}
// Günün planı: ayrıca saklanmaz, bugünkü testlerden hesaplanır.
function planHtml(rep, za) {
  const bg = gunNo(), T = Object.values(S.test).filter(t => gunNo(new Date(t.t)) === bg && t.n >= 3), var_ = f => T.some(f), bs = BASAD[S.ayar.bas] || BASAD.karisik;
  const uz = kalanAlt('Uzun metin', S.kart) > 0, L = [];
  const tek = var_(t => t.tur === 'hat'); if (rep || tek) L.push([tek && !rep, 'hatirlaBasla', 'bugun', 'Bugünün tekrarı', rep ? `${rep} soru hatırlanmayı bekliyor` : 'Hepsini tekrar ettin']);
  L.push([var_(t => (t.tur === 'test' || t.tur === 'den') && !/^(Uzun metin|Kısa test)$/.test(t.ad)), 'basla', '', bs[0], bs[1]]);
  if (za) L.push([var_(t => t.tur === 'cal'), 'calis', za[0], `${za[0]} çalış`, `${za[1]} yanlışın var; eskilerle yenileri karışık`]);
  else if (uz) L.push([var_(t => t.ad === 'Uzun metin'), 'tur', 'Uzun metin', 'Bir uzun metin oku', 'Aynı metinden 3–4 soru, sınavın en zorlu bölümü']);
  const n = L.filter(x => x[0]).length;
  return `<h2>Bugünün planı</h2>${n === L.length ? '<p class="soluk" style="margin:-4px 0 6px">Bugünün planı tamam. Gerisi sana kalmış, dinlenmek de emeğe dahil.</p>' : ''}<div class="plan">${L.map(([ok, is, v, a, b]) => `<button type="button" class="satir ${ok ? 'tamam' : ''}" data-is="${is}" data-v="${esc(v)}"><i>${ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</i><b>${esc(a)}${ok ? '<span class="gizli"> tamamlandı</span>' : ''}</b><span>${esc(b)}</span><em>›</em></button>`).join('')}${yedekSatir()}</div>`;
}
// Vakti az olana: beş soru seriyi sürdürmeye yeter.
IS.kisa = () => testSor(() => testBaslat(cekKarma({ par: 2, cum: 2, kel: 1 }, S.kart).slice(0, 5), { ad: 'Kısa test', mod: S.ayar.acik }));
IS.basla = () => S.ayar.bas === 'karisik' || !KONU[S.ayar.bas] ? IS.karisik() : IS.konuSec(S.ayar.bas);

IS.hedefler = () => {
  const gun = kalanGunSay(), o = gun > 90 ? [20, 50] : gun > 45 ? [30, 75] : gun > 14 ? [40, 100] : [20, 50];
  yaprakAc(`<h2 style="margin:0">Hedeflerim</h2>
  <div class="etiketli"><b>Günlük soru</b><div class="adim"><button type="button" data-is="hed" data-v="soru,-5" aria-label="Azalt">−</button><span>${S.ayar.soru}</span><button type="button" data-is="hed" data-v="soru,5" aria-label="Artır">+</button></div></div>
  <div class="etiketli"><b>Günlük odak, dk</b><div class="adim"><button type="button" data-is="hed" data-v="dk,-5" aria-label="Azalt">−</button><span>${S.ayar.dk}</span><button type="button" data-is="hed" data-v="dk,5" aria-label="Artır">+</button></div></div>
  <div><b>Dinlenme günleri</b><p class="soluk kucuk">Bu günler çalışmazsan serin bozulmaz.</p><div class="sec" style="margin-top:8px">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" style="padding:0 8px" data-is="izin" data-v="${d}" aria-pressed="${S.ayar.dinlenme.includes(d)}">${GUNK[d]}</button>`).join('')}</div></div>
  ${tatilHtml()}
  ${S.ayar.soru !== o[0] || S.ayar.dk !== o[1] ? `<button type="button" class="yan" data-is="oneri" data-v="${o}">${gun > 0 ? `Sınava ${gun} gün var. ` : ''}Önerim: ${o[0]} soru, ${o[1]} dakika</button>` : ''}
  <button type="button" class="ana" data-is="kapat">Tamam</button>`);
};
// Komşuya emanet: sınav haftası, hastalık, tatil. Önceden seçilir, geçmiş günleri silmez.
const tatilSon = () => (S.ayar.tatil || []).reduce((p, [a, b]) => b >= gunNo() ? Math.max(p, b) : p, 0);
const tatilHtml = () => { const s = tatilSon(); return `<div class="emanet"><b>Ara vermen mi gerekiyor?</b>${s ? `<p>Çiftliğe ${gunTarih(s).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })} akşamına kadar komşun bakıyor. Serin de bekliyor.</p><button type="button" class="yan" data-is="tatil" data-v="0">Erken döndüm</button>` : `<p>Komşun çiftliğe baksın: bugünden başlayarak ağ örülmez, serin bozulmaz.</p><div class="sec">${[3, 7, 14].map(g => `<button type="button" data-is="tatil" data-v="${g}">${g} gün</button>`).join('')}</div>`}</div>`; };
IS.tatil = v => { const b = gunNo(), L = (S.ayar.tatil || []).filter(([a]) => a < b).map(([a, s]) => [a, Math.min(s, b - 1)]).slice(-20); if (+v) L.push([b, b + +v - 1]); S.ayar.tatil = L; ayarYaz(); yaprakKapat(); bildir(+v ? `Komşun ${v} gün çiftliğe bakacak. İyi dinlen.` : 'Hoş geldin! Çiftlik yine sende.', 4500); };
const ayarYaz = (yeniden = true) => { S.ayar.t = Date.now(); Depo.yaz('ayar'); if (yeniden) ciz(); };
IS.hed = v => { const [k, d] = v.split(','); S.ayar[k] = kis(S.ayar[k] + +d, 5, 400); ayarYaz(); IS.hedefler(); };
IS.izin = v => { const d = +v, L = S.ayar.dinlenme; S.ayar.dinlenme = L.includes(d) ? L.filter(x => x !== d) : [...L, d]; ayarYaz(); IS.hedefler(); };
IS.oneri = v => { [S.ayar.soru, S.ayar.dk] = v.split(',').map(Number); ayarYaz(); IS.hedefler(); };

const SINAVLAR = [['2027-04-18', 'ALES/1 · 18 Nisan 2027'], ['2027-07-11', 'ALES/2 · 11 Temmuz 2027'], ['2027-11-28', 'ALES/3 · 28 Kasım 2027']];
const DURUM = { hesap: 'İlerlemen Claude hesabında saklanıyor; başka cihazda da açabilirsin.', yerel: 'İlerlemen şu an yalnızca bu cihazda saklanıyor.', bekliyor: 'Bağlantı bekleniyor. Kayıtların cihazda güvende, bağlantı gelince hesaba yazılacak.', dolu: 'Hesaptaki alan dolu. Yeni kayıtlar yalnızca bu cihazda tutuluyor.' };
IS.ayarlar = () => {
  const ozel = !SINAVLAR.some(x => x[0] === S.ayar.sinav);
  yaprakAc(`<h2 style="margin:0">Ayarlar</h2>
  <label><b>Adın</b><span class="satirgir" style="margin-top:6px"><input type="text" id="adDegis" maxlength="24" autocomplete="given-name" enterkeyhint="done" value="${esc(S.ayar.ad)}"></span></label>
  <label><b>Çiftliğinin adı</b><span class="satirgir" style="margin-top:6px"><input type="text" id="ciftlikDegis" maxlength="32" autocomplete="off" enterkeyhint="done" value="${esc(ciftlikAd())}" ${S.ayar.ciftlik ? 'data-elle="1"' : ''}><button type="button" class="yan" data-is="adKaydet">Kaydet</button></span></label>
  <label><b>Hedef sınav</b><select id="sinavSec" style="margin-top:6px">${SINAVLAR.map(([v, a]) => `<option value="${v}" ${v === S.ayar.sinav ? 'selected' : ''}>${a}</option>`).join('')}<option value="ozel" ${ozel ? 'selected' : ''}>Başka bir tarih</option></select></label>
  <label id="ozelTarih" ${ozel ? '' : 'hidden'}><b>Tarih</b><input type="date" id="sinavTarih" value="${esc(S.ayar.sinav)}" style="margin-top:6px"></label>
  <div class="etiketli"><b>Odak zili</b><div class="sec"><button type="button" data-is="ses" aria-pressed="${S.ayar.ses}">${S.ayar.ses ? 'Açık' : 'Kapalı'}</button></div></div>
  ${Object.keys(S.ayar.hatali || {}).length ? `<button type="button" class="yan" data-is="hataliListe">Sorunlu bulduğun sorular · ${Object.keys(S.ayar.hatali).length}</button>` : ''}
  <button type="button" class="yan" data-is="tasi">İlerlemeni yedekle ya da taşı</button>
  ${KURULU ? '<button type="button" class="yan" data-is="surumBak">Güncelleme var mı?</button>' : '<button type="button" class="yan" data-is="kur">iPhone\'a uygulama olarak kur</button>'}
  <button type="button" class="yan" data-is="bastan">Baştan başla</button>
  <p class="kucuk soluk">${KURULU ? `İlerlemen bu telefonda saklanıyor. ${yedekNe()} Uygulamayı silersen kaydın da silinir, önce yedek al. Sürüm ${esc(KURULU)}` : DURUM[Depo.durum]}</p>
  <p class="kucuk soluk">Uygulamadaki sorular ALES sözel testi tarzında hazırlanmış özgün sorulardır. Çıkmış soruların telif hakkı ÖSYM'ye aittir; onları kendi indirdiğin kitapçıkla Sorular bölümünden çözebilirsin.</p>
  <button type="button" class="ana" data-is="kapat">Tamam</button>`);
};
// Baştan başlama: kayıt silinmez, yedeğe ayrılır; istenirse geri gelir.
IS.bastan = () => { const y = Depo.yedekVar(); yaprakAc(`<h2 style="margin:0">Baştan başla</h2>
  ${filizBalon('sefkat', `<p>İsim ekranından yeni bir çiftlikle başlarsın. Şimdiki ilerlemen silinmez, yedeğe ayrılır.${y ? ' Daha önceki yedeğin yerini alır.' : ''}</p>`)}
  <button type="button" class="ana" data-is="bastanTamam">Yeni kayıtla başla</button>
  ${y ? `<button type="button" class="yan" data-is="geriGetir">Yedeği geri getir${y.ad ? ` (${esc(y.ad)})` : ''}</button>` : ''}
  <button type="button" class="yan" data-is="ayarlar">Vazgeç</button>`); };
const kayitDegisti = () => { yaprakKapat(); G = null; sonuc = null; location.hash = 'bahce'; sekme = 'bahce'; };
IS.bastanTamam = () => { Depo.bastan(); kayitDegisti(); ciz(true); };
IS.geriGetir = () => { if (!Depo.geriGetir()) return bildir('Yedek bulunamadı.'); kayitDegisti(); ciz(true); bildir('Yedeğin geri geldi.', 3500); };
IS.ses = () => { S.ayar.ses = !S.ayar.ses; ayarYaz(); IS.ayarlar(); if (S.ayar.ses) cal(); };
const PAYLAS = '<svg viewBox="0 0 24 24" class="ikon"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 11H6v10h12V11h-2"/></svg>', EKLE = '<svg viewBox="0 0 24 24" class="ikon"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>';
IS.kur = () => UYGULAMA_ADRESI && !KURULU ? gecisAc() : yaprakAc(`<h2 style="margin:0">Ana ekrana ekle</h2>
  ${filizBalon('merhaba', '<p>Beni bir kez ana ekrana eklersen, uygulama gibi tek dokunuşla açılırım. Bu adımlar yalnızca bir kez yapılır.</p>')}
  <ol class="kurulum"><li><b>Safari ile aç.</b> Bağlantı başka bir uygulamada açıldıysa “Safari'de aç”ı seç.</li>
  <li>${PAYLAS}<span><b>Paylaş</b> düğmesine dokun. iOS 26'da adres çubuğunun yanındaki <b>•••</b> menüsünün içinde olabilir.</span></li>
  <li>${EKLE}<span>Listede <b>Ana Ekrana Ekle</b>'yi seç.</span></li>
  <li><span><b>Ekle</b>'ye dokun. Simge ana ekranına gelir. Oradan ilk açışta Claude hesabına bir kez giriş istenebilir.</span></li></ol>
  <div class="simge"><img src="ikon-180.png" width="72" height="72" alt="Fidan simgesi: gülen pembe saksıda filiz"><p class="soluk kucuk">Uygulamanın simgesi bu. Sayfa Claude üzerinde çalıştığı için ana ekranda bunun yerine Claude simgesi görünebilir.</p></div>
  <p class="soluk kucuk">Apple, App Store dışındaki uygulamaların tek dokunuşla kurulmasına izin vermiyor; bu yüzden ekleme elle yapılır. İnternet gerekir.</p>
  <button type="button" class="ana" data-is="kapat">Anladım</button>`);

// ---------- Sorular ----------
// En çok yanlış yapılan alt konular: [[alt, yanlış sayısı], …]
function yanlisAlt() { const a = {}; for (const id of hatirla.yanlis()) { if (!varMi(id)) continue; const s = soru(id); a[s.alt] = (a[s.alt] || 0) + 1; } return Object.entries(a).sort((x, y) => y[1] - x[1]); }
function ekranSorular() {
  const d = konuDurum(), a = S.aktif.test, ya = yanlisAlt().slice(0, 3);
  const sira = [S.ayar.bas, ...SOZ_KONU.filter(k => k !== S.ayar.bas)].filter(k => SOZ_KONU.includes(k));
  const satir = k => { const v = kalan(k, S.kart); return `<button type="button" class="satir" data-is="konuSec" data-v="${k}"><b>${KONU[k].ad}${k === S.ayar.bas ? ' <small class="oneri">seçimin</small>' : ''}</b><span>${d[k] ? `${d[k][1]} soru çözdün, doğruluk %${yuzde(...d[k])}` : 'Henüz çözmedin'}${v < Infinity ? ` · ${v} yeni soru` : ' · sınırsız yeni soru'}</span><em>›</em></button>`; };
  $('#ekran').innerHTML = `<h1>Ne çözelim?</h1><p class="soluk" style="margin:4px 0 18px">Hepsi ALES sözel testi tarzında, yeni sorular. Çözdüklerin Hatırla bölümüne geçer.</p>
  ${a ? `<button type="button" class="ana" data-is="devam" style="margin-bottom:14px"><span>${esc(a.ad)}<br><small>Kaldığın yerden sürdür</small></span></button>` : ''}
  <div class="deneme"><div><h3>Sözel deneme</h3><p>Gerçek sınavın sırasıyla: 28 tek soru, metinlere bağlı 14 soru, iki mantık bulmacası. 50 soru, 75 dakika.</p></div><button type="button" class="ana" data-is="deneme" data-v="tam">Denemeyi başlat</button>
  <button type="button" class="yan" style="background:var(--zemin)" data-is="deneme" data-v="mini">Yarım deneme · 25 soru, 38 dakika</button></div>
  <h2>Konular</h2>${sira.map(satir).join('')}
  <button type="button" class="satir" data-is="karisik"><b>Günün karışığı</b><span>Dört konudan, son testlerine göre ayarlanan 10 soru</span><em>›</em></button>
  <button type="button" class="satir" data-is="tur" data-v="Uzun metin"><b>Uzun metinler <small class="oneri">yeni</small></b><span>Bir metne bağlı 3–4 soru · ${kalanAlt('Uzun metin', S.kart)} yeni soru</span><em>›</em></button>
  <button type="button" class="satir" data-is="turler"><b>Soru türünü kendin seç</b><span>Yalnızca yer değiştirme, yalnızca deyim gibi</span><em>›</em></button>
  <h2>Seçilmiş mantık</h2><p class="soluk" style="margin:-4px 0 12px">Her bulmaca dört soruluk: sıralama, gruplama, evler, nöbet tablosu, koşullu seçim, yolculuk ve yuvarlak masa.</p><div class="iki"><button type="button" class="yan" data-is="mantik" data-v="12">12 soru</button><button type="button" class="yan" data-is="mantik" data-v="20">20 soru</button></div>
  ${ya.length ? `<h2>Yanlışlarından çalış</h2>${ya.map(([k, n]) => `<button type="button" class="satir" data-is="calis" data-v="${esc(k)}"><b>${esc(k)}</b><span>${n} yanlış; ipucuyla başlayan 10 soruluk çalışma</span><em>›</em></button>`).join('')}` : ''}
  <h2>Çıkmış sınavlar</h2><div id="kitaplar">${kitapListesi()}</div>`;
}
const BOYUT = { kel: [5, 10, 20], cum: [5, 10, 20], par: [4, 10, 20], soz: [4, 8, 12, 20] }, ILK = { kel: 10, cum: 10, par: 10, soz: 8 };
IS.konuSec = k => testSor(() => {
  if (!SOZ_KONU.includes(k)) return;
  const ids = cek(k, 20, S.kart);
  if (!ids.length) { yaprakAc(`<h2 style="margin:0">${KONU[k].ad}</h2>${filizBalon('mutlu', '<p>Bu konudaki bütün yeni soruları çözdün, harikasın! Eski sorular Hatırla bölümünde seni bekliyor.</p>')}<button type="button" class="ana" data-is="hatirlaGit">Hatırla bölümüne git</button><button type="button" class="yan" data-is="kapat">Kapat</button>`); return; }
  hazirla({ ad: KONU[k].ad, ids, boyut: BOYUT[k], n: ILK[k] });
});
IS.hatirlaGit = () => { yaprakKapat(); IS.sekme('hatirla'); };
const DUZEY_SOZ = { 1: 'Son testlerin biraz zorladı; bugün daha rahat sorularla güç toplayalım.', 2: '', 3: 'Son testlerinde çok iyi gittin. Bu yüzden bugün sınav zorluğunda sorular seçtim.' };
IS.karisik = () => testSor(() => hazirla({ ad: 'Günün karışığı', ids: karmaSec(S.kart), balon: DUZEY_SOZ[duzey()] }));
// Tek bir soru türünden test
const SORU_TUR = () => [['Metin', ['Paragraf', 'Uzun metin']], ['Cümle ve anlatım', [...new Set(CUMLE.map(c => c.n))]], ['Sözcük bilgisi', Object.keys(KEL_ON)], ['Mantık', ['Sözel mantık']]];
IS.turler = () => { const a = altDurum(); yaprakAc(`<h2 style="margin:0">Hangi türü çözelim?</h2>${SORU_TUR().map(([b, L]) => `<div><h3>${b}</h3>${L.map(alt => { const v = kalanAlt(alt, S.kart), z = a[alt]; return `<button type="button" class="satir" data-is="tur" data-v="${esc(alt)}" ${v ? '' : 'disabled'}><b>${esc(alt)}</b><span>${z ? `${z[1]} soruda %${yuzde(z[0], z[1])} doğru` : 'Henüz çözmedin'} · ${v === Infinity ? 'sınırsız' : v} yeni</span><em>›</em></button>`; }).join('')}</div>`).join('')}<button type="button" class="yan" data-is="kapat">Kapat</button>`); };
IS.tur = alt => testSor(() => {
  if (alt === 'Sözel mantık') return IS.konuSec('soz');
  let ids = cekAlt(alt, 20, S.kart), boyut = [5, 10, 20], n = 10;
  // Uzun metinlerde soru sayısı metin sonlarına denk gelir
  if (alt === 'Uzun metin') { boyut = []; ids.forEach((id, i) => { if (i + 1 === ids.length || metinNo(ids[i + 1]) !== metinNo(id)) boyut.push(i + 1); }); boyut = boyut.slice(0, 4); n = boyut.find(x => x >= 5) || boyut[0]; ids = ids.slice(0, boyut[boyut.length - 1]); }
  if (!ids.length) return bildir('Bu türdeki bütün yeni soruları çözdün. Eskiler Hatırla bölümünde.', 4500);
  hazirla({ ad: alt, ids, boyut, n, ipucu: IPUCU[alt] });
});
IS.mantik = v => testSor(() => hazirla({ ad: 'Seçilmiş mantık', ids: cek('soz', 20, S.kart), boyut: [12, 20], n: +v }));
IS.deneme = v => testSor(() => {
  const ids = planSec(SINAV[v === 'mini' ? 'mini' : 'tam'], S.kart), eksik = ids.some(id => soru(id).konu === 'kel');
  hazirla({ ad: v === 'mini' ? 'Yarım deneme' : 'Sözel deneme', ids, sure: v === 'mini' ? 2280 : 4500, mod: 'sinav', tur: 'den', not: eksik ? 'Kimi türlerde yeni soru azaldı; boşluğu yakın türler, sözcük bilgisi ve mantık dolduruyor.' : '' });
});
// Çalışma testi: aynı alt konudan en çok dört eski yanlış ve yeni sorular, başta bir ipucu.
function calismaIds(alt) {
  const eski = hatirla.yanlis().filter(id => varMi(id) && soru(id).alt === alt).slice(0, 4);
  const yeni = cekAlt(alt, 10 - eski.length, S.kart).filter(id => !eski.includes(id));
  return zar(yeniKod()).kar([...eski, ...yeni]).slice(0, 10);
}
IS.calis = alt => testSor(() => {
  const ids = calismaIds(alt);
  if (!ids.length) return bildir('Bu konuda çalışacak soru kalmadı.');
  hazirla({ ad: 'Çalışma: ' + alt, ids, tur: 'cal', ipucu: IPUCU[alt] });
});

// ---------- Test hazırlığı ----------
let H = null;
const testZor = ids => { const z = ids.map(id => zorluk(soru(id))); return Math.round(z.reduce((p, x) => p + x, 0) / Math.max(1, z.length)) || 2; };
const emekTavan = ids => ids.reduce((p, id) => p + EMEK_DOGRU[zorluk(soru(id))], 0) + (ids.length >= 5 ? EMEK_BITIR[testZor(ids)] : 0) + (ids.length >= 25 ? EMEK_DENEME : 0);
function hazirla(o) { H = { mod: S.ayar.acik, ...o }; H.n = Math.min(H.n || H.ids.length, H.ids.length); hazirlaCiz(); }
function hazirlaCiz() {
  const ids = H.ids.slice(0, H.n), z = testZor(ids), bo = H.boyut ? H.boyut.filter(n => n <= H.ids.length) : null;
  if (bo && !bo.includes(H.n)) bo.push(H.n);
  yaprakAc(`<h2 style="margin:0">${esc(H.ad)}</h2>
  ${H.ipucu ? filizBalon('dusun', `<b class="giris">Önce küçük bir hatırlatma</b><p>${esc(H.ipucu)}</p>`) : H.balon ? filizBalon('merhaba', `<p>${esc(H.balon)}</p>`) : ''}
  ${bo && bo.length > 1 ? `<div><b>Kaç soru?</b><div class="sec" style="margin-top:8px">${bo.sort((a, b) => a - b).map(n => `<button type="button" data-is="hBoyut" data-v="${n}" aria-pressed="${H.n === n}">${n}</button>`).join('')}</div></div>` : ''}
  <div><b>Açıklamalar ne zaman gelsin?</b><div class="sec" style="margin-top:8px"><button type="button" data-is="hMod" data-v="ogren" aria-pressed="${H.mod === 'ogren'}">Her sorudan sonra</button><button type="button" data-is="hMod" data-v="sinav" aria-pressed="${H.mod === 'sinav'}">Test bitince</button></div>
  <p class="soluk kucuk" style="margin-top:8px">${H.mod === 'ogren' ? 'Her cevaptan sonra doğru şıkkı ve nedenini Filiz anlatır.' : 'Sınavdaki gibi çözersin; doğrular, yanlışlar ve açıklamalar test bitince açılır.'}</p></div>
  <div class="bilgi"><span>${zorNokta(z)}<b>${ZOR_AD[z]}</b></span><span><b>${ids.length}</b> soru${H.sure ? ` · <b>${Math.round(H.sure / 60)}</b> dk` : ''}</span><span>${PARA}en çok <b>${emekTavan(ids)}</b> Emek</span></div>
  <p class="soluk kucuk">Her doğru ${ZOR_AD[z].toLocaleLowerCase('tr')} soruda ${EMEK_DOGRU[z]}, her yanlış 1 Emek Puanı; testi bitirirsen ${ids.length >= 5 ? `+${EMEK_BITIR[z] + (ids.length >= 25 ? EMEK_DENEME : 0)}` : 'ek puan yok (en az 5 soru)'}.${H.not ? ' ' + esc(H.not) : ''}</p>
  <button type="button" class="ana" data-is="hazirBasla">Başla</button>`);
}
IS.hBoyut = v => { H.n = +v; hazirlaCiz(); };
IS.hMod = v => { H.mod = v; S.ayar.acik = v; ayarYaz(false); hazirlaCiz(); };
IS.hazirBasla = () => { const h = H; H = null; yaprakKapat(); testBaslat(h.ids.slice(0, h.n), { ad: h.ad, mod: h.mod, sure: h.sure, tur: h.tur }); };

// ---------- Test ----------
let bekleyen = null, saat = 0, sonuc = null, incele = -1;
function testSor(f) {
  if (!S.aktif.test) return f();
  bekleyen = f;
  yaprakAc(`<h2 style="margin:0">Yarım bir testin var</h2><p>${esc(S.aktif.test.ad)}: ${S.aktif.test.c.filter(x => x !== null).length}/${S.aktif.test.ids.length} soru cevaplandı.</p><button type="button" class="ana" data-is="devam">Ona devam et</button><button type="button" class="yan" data-is="yeniyeGec">Onu puanla, yenisine geç</button>`);
}
IS.yeniyeGec = () => { yaprakKapat(); testKaydet(true); bekleyen(); };
IS.devam = () => { yaprakKapat(); testEkran(); };
const aktifYaz = () => { S.aktif.t = Date.now(); Depo.yaz('aktif'); };
function testBaslat(ids, o) {
  if (!ids.length) { bildir('Bu bölümde yeni soru kalmadı.'); return; }
  S.aktif = { t: Date.now(), test: { ad: o.ad, tur: o.tur || 'test', mod: o.mod || 'ogren', sure: o.sure || 0, ids, c: ids.map(() => null), f: ids.map(x => S.kart[x] ? S.kart[x][3] : 0), r: ids.map(x => S.kart[x] ? S.kart[x][4] : 0), i: 0, sn: 0, e: ids.map(() => 0), s: ids.map(() => 0), ciz: {} } };
  eleMod = false; aktifYaz(); testEkran();
}
// Sorunlu soru bildirme: soru bir daha çıkmaz, Ayarlar'daki listede durur.
const hataDugme = id => { const v = (S.ayar.hatali || {})[id]; return `<button type="button" class="hatabil" data-is="hatali" data-v="${esc(id)}" aria-pressed="${!!v}">${v ? 'Bildirdin, bir daha çıkmayacak · Geri al' : 'Bu soruda bir sorun var'}</button>`; };
IS.hatali = id => { const L = S.ayar.hatali = { ...S.ayar.hatali }; if (L[id]) delete L[id]; else { L[id] = Date.now(); bildir('Teşekkürler! Bu soru bir daha karşına çıkmayacak.'); } ayarYaz(false); document.querySelectorAll('.hatabil').forEach(b => { if (b.dataset.v === id) b.outerHTML = hataDugme(id); }); };
const hataMetni = () => Object.keys(S.ayar.hatali || {}).filter(kurulur).map(id => { const s = soru(id); return `[${id}] ${s.kok ? s.kok + '\n' : ''}${s.q}\n${s.o.map((o, i) => `${HARF[i]}) ${o}`).join('\n')}\nCevap: ${HARF[s.a]}`; }).join('\n\n');
IS.hataliListe = () => { const L = Object.keys(S.ayar.hatali || {}).filter(kurulur); yaprakAc(`<h2 style="margin:0">Sorunlu bulduğun sorular</h2>${L.length ? `<p class="soluk">Bu sorular testlere girmiyor. Listeyi kopyalayıp Claude'a verirsen düzeltebilir.</p><textarea id="hataMetin" readonly rows="7" aria-label="Sorunlu soruların metni">${esc(hataMetni())}</textarea>${L.map(id => `<div class="etiketli"><span>${esc(soru(id).q.slice(0, 70))}…</span><button type="button" class="yan dar" data-is="hataliSil" data-v="${esc(id)}">Geri al</button></div>`).join('')}<button type="button" class="ana" data-is="hataliKopya">Listeyi kopyala</button>` : '<p class="soluk">Listede soru yok.</p>'}<button type="button" class="yan" data-is="ayarlar">Ayarlara dön</button>`); };
IS.hataliSil = id => { IS.hatali(id); IS.hataliListe(); };
IS.hataliKopya = async () => { const t = $('#hataMetin'); t.focus(); t.select(); let ok = false; try { await navigator.clipboard.writeText(t.value); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) { /* elle kopyalanır */ } } bildir(ok ? 'Liste kopyalandı.' : 'Metin seçildi; basılı tutup Kopyala de.'); };
const konuSatir = s => `${esc(KONU[s.konu].ad)}${s.alt !== KONU[s.konu].ad ? ' · ' + esc(s.alt) : ''}`;
// Aynı metne ya da bulmacaya bağlı soruların ortak anahtarı
const metinNo = id => /^(p\d|z~)/.test(id) ? id.slice(0, id.lastIndexOf('~')) : null;
function metinSira(T, i) {
  const k = metinNo(T.ids[i]), L = k ? T.ids.map((id, j) => metinNo(id) === k ? j : -1).filter(j => j >= 0) : [];
  return L.length > 1 ? `<p class="metinno">${k[0] === 'z' ? 'Bu bulmacadan' : 'Bu metinden'} ${L.length} soru var · ${L.indexOf(i) + 1}. soru</p>` : '';
}
// Metin cümle cümle bölünür; dokunulan cümlenin altı çizilir.
const cumleler = t => t.replace(/([.!?…]["”’)]*)(\s+)(?=["“(]?[A-ZÇĞİÖŞÜ0-9])/g, '$1$2\u0001').replace(/\n/g, '\n\u0001').split('\u0001');
const kokHtml = (s, L) => L ? cumleler(s.kok).map((c, i) => `<span class="cml ${L.includes(i) ? 'ciz' : ''}" data-is="cizgi" data-v="${i}">${yaz(c)}</span>`).join('') : yaz(s.kok);
// Olumsuz soru kökü gözden kaçmasın: sınavdaki gibi altı çizilir.
const olumsuz = h => h.includes('<u>') ? h : h.replace(/(değinilmemiştir|edilmemiştir|çıkarılamaz|söylenemez|ulaşılamaz|varılamaz|getirilemez|olamaz|yanlıştır|yoktur|değildir)(?=\?)/g, '<u>$1</u>');
let eleMod = false; // açıkken şıkka dokunmak onu eler
function soruHtml(s, sec, acik, T) {
  const k = T && metinNo(s.id), el = T && !acik ? T.e[T.i] : 0;
  return `${T ? metinSira(T, T.i) : ''}${s.kok ? `<div class="kok-metin">${kokHtml(s, k ? T.ciz[k] || [] : null)}</div>` : ''}${s.sek || ''}<div class="soru" id="soruMetni">${olumsuz(yaz(s.q))}</div>
  <div class="siklar" role="group" aria-labelledby="soruMetni">${s.o.map((o, j) => `<button type="button" ${acik ? 'disabled' : `data-is="isaretle" data-v="${j}"`} aria-pressed="${sec === j}" class="${acik ? (j === s.a ? 'd' : j === sec ? 'y' : '') : sec === j ? 'secili' : el >> j & 1 ? 'elendi' : ''}"><i>${HARF[j]}</i><span>${!acik && el >> j & 1 ? `<s>${yaz(o)}</s>` : yaz(o)}${acik && j === s.a ? '<em class="etiket">Doğru cevap</em>' : acik && j === sec ? '<em class="etiket">Senin cevabın</em>' : ''}</span></button>`).join('')}</div>
  ${acik ? anlatici(s, sec) + hataDugme(s.id) : ''}`;
}
// Artık kurulamayan bir soru (eski kayıt) yarım testi kilitlemesin.
function testAyikla(T) {
  T.e = T.e || T.ids.map(() => 0); T.s = T.s || T.ids.map(() => 0); T.ciz = T.ciz || {}; // güncellemeden önce başlamış test
  if (T.ids.every(kurulur)) return true;
  const kal = T.ids.map((id, i) => kurulur(id) ? i : -1).filter(i => i >= 0); for (const k of ['ids', 'c', 'f', 'r', 'e', 's']) T[k] = kal.map(i => T[k][i]);
  T.i = kis(T.i, 0, Math.max(0, T.ids.length - 1)); if (!T.ids.length) { S.aktif = { t: Date.now(), test: null }; } aktifYaz(); return !!T.ids.length;
}
function testEkran(koru) {
  const T = S.aktif.test; if (!T || !testAyikla(T)) return kapatTam(); sonuc = null;
  const s = soru(T.ids[T.i], T.r[T.i]), acik = T.mod === 'ogren' && T.c[T.i] !== null, son = T.i === T.ids.length - 1, el = $('#tam'), y = koru && el.querySelector('.govde') ? el.querySelector('.govde').scrollTop : 0;
  const dur = acik ? (T.c[T.i] === s.a ? '<span class="durum d">Doğru</span>' : '<span class="durum y">Yanlış</span>') : T.c[T.i] !== null ? '<span class="durum c">Cevaplandı</span>' : '';
  el.hidden = false; document.body.style.overflow = 'hidden';
  el.innerHTML = `<div class="tbas"><button type="button" class="yuvar" style="background:var(--kart)" data-is="ara" aria-label="Teste ara ver"><svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg></button><div class="orta"><b class="sayi">${T.i + 1}/${T.ids.length}</b><div class="cubuk"><i style="width:${yuzde(T.c.filter(x => x !== null).length, T.ids.length)}%"></i></div></div><span class="sure" id="tsure"></span></div>
  <div class="govde"><div class="konu"><span>${konuSatir(s)} ${zorNokta(zorluk(s))}</span><span class="sag">${dur}${acik ? '' : `<button type="button" data-is="ele" aria-pressed="${eleMod}">Şık ele</button>`}<button type="button" data-is="bayrak" aria-pressed="${!!T.f[T.i]}">${T.f[T.i] ? 'İşaretli' : 'İşaretle'}</button></span></div>${eleMod && !acik ? '<p class="soluk kucuk" style="margin-bottom:8px">Yanlış olduğundan emin olduğun şıklara dokun. Bitince “Şık ele”yi kapat.</p>' : ''}${soruHtml(s, T.c[T.i], acik, T)}</div>
  <div class="tson"><button type="button" class="yan dar" data-is="sorular" aria-label="Soru listesi"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg></button><button type="button" class="yan" data-is="git" data-v="${T.i - 1}" ${T.i ? '' : 'disabled style="opacity:.4"'}>Önceki</button>${son ? '<button type="button" class="ana" data-is="bitirSor">Bitir</button>' : `<button type="button" class="ana" data-is="git" data-v="${T.i + 1}">${T.c[T.i] === null ? 'Boş geç' : 'Sonraki'}</button>`}</div>`;
  el.querySelector('.govde').scrollTop = y; testSaat(); clearInterval(saat); saat = setInterval(testTik, 1000);
  if (acik && koru) { const c = el.querySelector('.anlatici'); if (c) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}
function testSaat() {
  const T = S.aktif.test, e = $('#tsure'); if (!T || !e) return;
  const od = O && !O.bekle ? ` · ${O.b[O.i][0] === 'o' ? 'odak' : 'mola'} ${sureYaz(odakKalan() / 1000)}` : '';
  e.innerHTML = `${sureYaz(T.sure ? T.sure - T.sn : T.sn)}${od ? `<br><small style="font-weight:700">${od.slice(3)}</small>` : ''}`;
}
function testTik() {
  const T = S.aktif.test; if (!T || $('#tam').hidden || document.hidden || !$('#tsure')) return;
  T.sn++; if (T.s) T.s[T.i]++; testSaat(); if (T.sn % 10 === 0) { S.aktif.t = Date.now(); Depo.yerel(); }
  if (T.sure && T.sn >= T.sure) { yaprakKapat(); testBitir(); bildir('Süre doldu, test puanlandı.', 5000); }
}
IS.ele = () => { eleMod = !eleMod; testEkran(true); };
IS.cizgi = v => { const T = S.aktif.test; if (!T || sonuc) return; const k = metinNo(T.ids[T.i]), L = T.ciz[k] || [], i = +v; T.ciz[k] = L.includes(i) ? L.filter(x => x !== i) : [...L, i]; aktifYaz(); const e = document.querySelector(`#tam .cml[data-v="${i}"]`); if (e) e.classList.toggle('ciz', T.ciz[k].includes(i)); };
IS.isaretle = v => { const T = S.aktif.test, j = +v;
  if (eleMod) { T.e[T.i] ^= 1 << j; if (T.c[T.i] === j) T.c[T.i] = null; aktifYaz(); return testEkran(true); }
  T.e[T.i] &= ~(1 << j); T.c[T.i] = T.mod === 'sinav' && T.c[T.i] === j ? null : j; aktifYaz(); testEkran(true); };
IS.bayrak = () => { const T = S.aktif.test; T.f[T.i] = T.f[T.i] ? 0 : 1; aktifYaz(); testEkran(true); };
IS.git = v => {
  const T = S.aktif.test, on = metinNo(T.ids[T.i]), eski = T.i; T.i = kis(+v, 0, T.ids.length - 1); eleMod = false; aktifYaz(); yaprakKapat(); testEkran();
  // Aynı metnin sıradaki sorusunda metni baştan kaydırmak gerekmesin: soru görünecek kadar inilir.
  if (on && T.i !== eski && metinNo(T.ids[T.i]) === on) { const g = document.querySelector('#tam .govde'), q = $('#soruMetni'), f = q.getBoundingClientRect().top - g.getBoundingClientRect().top; if (f > 260) g.scrollTop = f - 170; }
};
IS.sorular = () => { const T = S.aktif.test; yaprakAc(`<h2 style="margin:0">Sorular</h2><div class="no">${T.ids.map((id, i) => { const c = T.c[i], ac = T.mod === 'ogren' && c !== null; return `<button type="button" data-is="git" data-v="${i}" class="${ac ? (c === soru(id, T.r[i]).a ? 'd' : 'y') : c !== null ? 'dolu' : ''} ${i === T.i ? 'simdi' : ''} ${T.f[i] ? 'f' : ''}">${i + 1}</button>`; }).join('')}</div><p class="soluk kucuk">${T.mod === 'ogren' ? 'Yeşil doğru, pembe yanlış cevapladıkların.' : 'Dolu olanlar cevaplandı.'} Noktalı olanlar işaretli.</p><button type="button" class="ana" data-is="bitirSor">Testi bitir</button>`); };
IS.ara = () => { const T = S.aktif.test; yaprakAc(`<h2 style="margin:0">Ara verdin</h2><p class="soluk">${T.c.filter(x => x !== null).length} soru cevapladın. Testin ve kalan süren saklanıyor.</p><button type="button" class="ana" data-is="devam">Teste dön</button><button type="button" class="yan" data-is="cik">Sonra devam ederim</button><button type="button" class="yan" data-is="bitirSor">Bitir ve puanla</button>`); clearInterval(saat); };
IS.cik = () => { yaprakKapat(); kapatTam(); };
function kapatTam() { clearInterval(saat); $('#tam').hidden = true; $('#tam').innerHTML = ''; document.body.style.overflow = ''; sonuc = null; ciz(true); }
IS.kapatTam = kapatTam;
IS.bitirSor = () => { const T = S.aktif.test, b = T.c.filter(x => x === null).length; if (!b) { yaprakKapat(); return testBitir(); } yaprakAc(`<h2 style="margin:0">Testi bitirelim mi?</h2><p>${b} soru boş. Boş sorular net hesabını etkilemez ama Hatırla bölümüne eklenir.</p><button type="button" class="ana" data-is="bitir">Bitir ve puanla</button><button type="button" class="yan" data-is="devam">Teste dön</button>`); };
IS.bitir = () => { yaprakKapat(); testBitir(); };

// Testi puanlar ve kaydeder. sessiz: yalnız cevaplanan soruları işler (yarım bırakılan test, bitirme puanı yok).
function testKaydet(sessiz) {
  const T = S.aktif.test; if (!T) return null; const k = {}, a = {}, az = {}, zs = []; let d = 0, y = 0, b = 0, e = 0;
  T.ids.forEach((id, i) => {
    const c = T.c[i]; if (c === null && sessiz) return;
    const s = soru(id, T.r[i]); if (!s) return;
    const so = c === null ? 2 : c === s.a ? 1 : 0, z = zorluk(s); so === 1 ? d++ : so === 0 ? y++ : b++; zs.push(z);
    if (T.s && T.s[i]) { const w = az[s.alt] || (az[s.alt] = [0, 0]); w[0] += T.s[i]; w[1]++; } // türe göre süre: [saniye, soru]
    if (so !== 2) { const q = k[s.konu] || (k[s.konu] = [0, 0]); q[1]++; const w = a[s.alt] || (a[s.alt] = [0, 0]); w[1]++; if (so === 1) { q[0]++; w[0]++; } }
    e += so === 1 ? EMEK_DOGRU[z] : so === 0 ? 1 : 0;
    kartIsle(id, so); S.kart[id][3] = T.f[i];
  });
  const n = d + y + b, ez = Math.round(zs.reduce((p, x) => p + x, 0) / Math.max(1, zs.length)) || 2, eb = !sessiz && n >= 5 ? EMEK_BITIR[ez] + (n >= 25 ? EMEK_DENEME : 0) : 0;
  const kayit = { t: Date.now(), ad: T.ad, tur: T.tur, n, d, y, b, sn: T.sn, k, a, az, e: e + eb, eb, ez, m: T.mod };
  S.aktif = { t: Date.now(), test: null }; Depo.kirli.add('ana');
  if (kayit.n) { const id = uid(); S.test[id] = kayit; Depo.yaz('test', id); } else Depo.yaz('aktif');
  return { ...kayit, ids: T.ids, c: T.c, r: T.r, s: T.s || [] };
}
function testBitir() { const N0 = bakimsiz(), o = testKaydet(false); o.N0 = N0; clearInterval(saat); sonuc = o; incele = -1; sonucEkran(); }
function sonucEkran() {
  const R = sonuc, net = R.d - R.y / 4, el = $('#tam'), dm = testDamla(R); el.hidden = false;
  if (incele >= 0) {
    const s = soru(R.ids[incele], R.r[incele]);
    el.innerHTML = `<div class="tbas"><button type="button" class="yuvar" style="background:var(--kart)" data-is="incele" data-v="-1" aria-label="Sonuca dön"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b>Soru ${incele + 1}</b><span></span></div><div class="govde"><div class="konu"><span>${konuSatir(s)} ${zorNokta(zorluk(s))}</span><span class="sag"><button type="button" data-is="sonraIsaret" data-v="${esc(R.ids[incele])}" aria-pressed="${!!(S.kart[R.ids[incele]] || [])[3]}">${(S.kart[R.ids[incele]] || [])[3] ? 'İşaretli' : 'İşaretle'}</button></span></div>${soruHtml(s, R.c[incele], true)}</div><div class="tson" style="grid-template-columns:1fr 1fr"><button type="button" class="yan" data-is="incele" data-v="${incele - 1}" ${incele ? '' : 'disabled style="opacity:.4"'}>Önceki</button><button type="button" class="ana" data-is="incele" data-v="${incele === R.ids.length - 1 ? -1 : incele + 1}">${incele === R.ids.length - 1 ? 'Sonuca dön' : 'Sonraki'}</button></div>`; return;
  }
  const oran = R.n ? R.d / R.n : 0, yuz = oran >= .7 ? 'mutlu' : oran >= .4 ? 'merhaba' : 'sefkat';
  const soz = oran >= .85 ? 'Muhteşem bir test! Böyle devam.' : oran >= .7 ? 'Çok iyi gidiyorsun, emeğin karşılığını alıyorsun.' : oran >= .4 ? 'Güzel bir adım. Yanlışlarına birlikte bakarsak daha da iyi olacak.' : 'Zor bir testti ama her yanlış yeni bir şey öğretir. Birlikte çalışalım.';
  const yalt = {}; R.ids.forEach((id, i) => { const s = soru(id, R.r[i]); if (s && R.c[i] !== null && R.c[i] !== s.a) yalt[s.alt] = (yalt[s.alt] || 0) + 1; });
  const enY = Object.entries(yalt).sort((a, b) => b[1] - a[1])[0];
  el.innerHTML = `<div class="tbas" style="grid-template-columns:1fr"><b style="text-align:center">${esc(R.ad)}</b></div><div class="govde"><p style="text-align:center"><span class="net sayi">${netYaz(net)}</span><br><b>net</b></p>
  <div class="puan"><div class="d"><b>${R.d}</b>doğru</div><div class="y"><b>${R.y}</b>yanlış</div><div class="b"><b>${R.b}</b>boş</div></div>
  ${filizBalon(yuz, `<b class="giris">${soz}</b><p>${sureYaz(R.sn)} sürdü, soru başına ${Math.round(R.sn / R.n)} saniye; sınavda 90 saniyen var. Dört yanlış bir doğruyu götürür.</p>`)}
  <div class="kazanc"><div>${PARA}<b class="sayi">+${R.e}</b><span>Emek Puanı</span></div><div><svg viewBox="0 0 24 24" class="damla"><path d="M12 3C9 8 6 11 6 15a6 6 0 0 0 12 0c0-4-3-7-6-12z"/></svg><b class="sayi">+${dm}</b><span>damla</span></div></div>
  <p class="soluk kucuk" style="text-align:center">Doğrulardan ${R.e - R.y - R.eb} · yanlışlardan ${R.y} · bitirme +${R.eb}</p>
  ${ciftlikOzet(R)}
  ${Object.keys(R.a).length > 1 ? `<h2>Konulara göre</h2><div class="konular">${Object.entries(R.a).map(([k, v]) => `<span>${esc(k)}</span><div class="cubuk"><i style="width:${yuzde(...v)}%"></i></div><span class="sayi">${v[0]}/${v[1]}</span>`).join('')}</div>` : ''}
  ${yavasHtml(R)}
  ${enY ? `<button type="button" class="yan" style="margin-top:16px" data-is="sonucCalis" data-v="${esc(enY[0])}">Yanlışlarından çalışma testi: ${esc(enY[0])}</button>` : ''}
  <h2>Soruları incele</h2><div class="no">${R.ids.map((id, i) => { const c = R.c[i]; return `<button type="button" data-is="incele" data-v="${i}" class="${c === null ? 'b' : c === soru(id, R.r[i]).a ? 'd' : 'y'}">${i + 1}</button>`; }).join('')}</div><p class="soluk kucuk" style="margin-top:10px">Yeşil doğru, pembe yanlış, çerçeveli boş. Numaraya dokununca Filiz çözümü anlatır.</p></div>
  <div class="tson" style="grid-template-columns:1fr 1fr"><button type="button" class="yan" data-is="bahceyeDon"><span>Bitkini büyüt<br><small>+${dm} damla</small></span></button><button type="button" class="ana" data-is="ciftligeGit"><span>Çiftliğe git<br><small>+${R.d + R.y} başak, +${R.e} Emek</small></span></button></div>`;
}
// En çok vakit alan sorular: 90 saniyeyi ve testin ortalamasını belirgin biçimde aşanlar
function yavasHtml(R) {
  const L = R.s.map((sn, i) => [sn, i]).filter(([sn]) => sn > 90 && sn > R.sn / R.n * 1.3).sort((a, b) => b[0] - a[0]).slice(0, 3); if (!L.length) return '';
  return `<h2>En çok vaktini alanlar</h2>${L.map(([sn, i]) => { const s = soru(R.ids[i], R.r[i]); return `<button type="button" class="satir" data-is="incele" data-v="${i}"><b>${i + 1}. soru · ${sureYaz(sn)}</b><span>${esc(s.alt)}, ${R.c[i] === null ? 'boş' : R.c[i] === s.a ? 'doğru' : 'yanlış'}</span><em>›</em></button>`; }).join('')}`;
}
// Testin çiftliğe etkisi: seviye çubuğu, açılanlar ve onarım
function ciftlikOzet(R) {
  const s = svBilgi(), once = s.n - R.d - R.y, L0 = cfSeviye(once), N = bakimsiz(), ac = []; for (let L = L0 + 1; L <= s.L; L++) ac.push(...svAcilan(L));
  const p0 = L0 === s.L ? yuzde(once - svEsik(s.L), s.top) : 0, p1 = yuzde(s.ic, s.top);
  return `<h2>Çiftliğin</h2><div class="cfozet"><div class="cfust"><b class="cfsv sayi">${s.L}</b><div><b>${s.L > L0 ? `${s.L}. seviyeye çıktın!` : `${s.L}. seviye`}</b><span>${s.kal} soru sonra ${esc(s.ac[0] || 'yeni seviye')}</span></div></div>
  <div class="cfcub" role="img" aria-label="Seviye ilerlemesi yüzde ${p1}"><i style="width:${p0}%"></i><i class="yeni" style="width:${p1 - p0}%"></i></div>
  ${ac.length ? `<p><b>Açılanlar:</b> ${esc(ac.join(', '))}</p>` : ''}<p>${R.d + R.y ? `Tarlada ${R.d + R.y} başak olgunlaştı.` : ''}${R.N0 >= 3 ? (N < 3 ? ' Örümcek ağları gitti, çiftlik yine tertemiz.' : ` Çiftlik ${R.N0 - N} günlük yıpranmadan kurtuldu.`) : ''}</p></div>`;
}
IS.ciftligeGit = () => { sonucKapat(); IS.sekme('ciftlik'); };
IS.sonraIsaret = id => { const k = S.kart[id]; if (!k) return; k[3] = k[3] ? 0 : 1; k[5] = Date.now(); Depo.yaz('kart', id); sonucEkran(); };
IS.incele = v => { incele = +v; sonucEkran(); };
const sonucKapat = () => { $('#tam').hidden = true; $('#tam').innerHTML = ''; document.body.style.overflow = ''; sonuc = null; };
IS.bahceyeDon = () => { sonucKapat(); if (sekme === 'bahce') ciz(true); else IS.sekme('bahce'); };
IS.sonucCalis = v => { sonucKapat(); ciz(true); IS.calis(v); };

// ---------- Hatırla ----------
function ekranHatirla() {
  const gec = L => L.filter(varMi), Lb = gec(hatirla.bugun()), K = Object.keys(S.kart).filter(varMi);
  const L = { bugun: Lb.length, yanlis: gec(hatirla.yanlis()).length, bos: gec(hatirla.bos()).length, isaret: gec(hatirla.isaret()).length, karisik: K.length };
  const kutu = [0, 0, 0, 0, 0, 0]; K.forEach(id => kutu[S.kart[id][0]]++); const enb = Math.max(1, ...kutu), ya = yanlisAlt().slice(0, 3);
  const st = (k, a, b) => `<button type="button" class="satir" data-is="hatirlaBasla" data-v="${k}" ${L[k] ? '' : 'disabled'}><b>${a}</b><span>${b}</span><em>${L[k]}</em></button>`;
  const kitap = Object.entries(S.pdf).filter(([, p]) => !p.sil && p.son && p.son.y && p.son.y.length);
  $('#ekran').innerHTML = `<h1>Hatırla</h1><p class="soluk" style="margin:4px 0 18px">Yalnız daha önce çözdüğün sorular burada tekrar çıkar. Şıkların yeri değişir; aklında harf değil, çözüm kalsın.</p>
  ${!L.karisik ? `<div class="blok"><h3>Burası şimdilik boş</h3><p style="margin:6px 0 14px">Bir test çözünce soruların tekrar zamanı gelince burada belirir. Yanlışlar ertesi gün, doğrular birkaç gün sonra.</p><button type="button" class="ana" data-is="sekme" data-v="sorular">Soru çöz</button></div>` : `
  <button type="button" class="ana" data-is="hatirlaBasla" data-v="bugun" ${L.bugun ? '' : 'disabled'}><span>${L.bugun ? 'Bugünün tekrarı' : 'Bugünlük tekrar yok'}<br><small>${L.bugun ? `${Math.min(20, L.bugun)} soru${L.bugun > 20 ? `, sırada ${L.bugun - 20} tane daha` : ''}` : 'Zamanı gelen sorular burada görünecek'}</small></span></button>
  ${ya.length ? `<h2>Yanlışlarından çalış</h2><p class="soluk" style="margin:-4px 0 8px">En çok yanlış yaptığın konudan eski yanlışların ve yeni sorular, başta Filiz'in ipucuyla.</p>${ya.map(([k, n]) => `<button type="button" class="satir" data-is="calis" data-v="${esc(k)}"><b>${esc(k)}</b><span>${n} yanlış</span><em>›</em></button>`).join('')}` : ''}
  <h2>Kendin seç</h2>${st('yanlis', 'Yanlışlarım', 'Son çözüşte yanlış yaptıkların')}${st('bos', 'Boş bıraktıklarım', 'Süre yetmeyen ya da geçtiğin sorular')}${st('isaret', 'İşaretlediklerim', 'Çözerken işaret koydukların')}${st('karisik', 'Karışık eskiler', 'Bütün çözdüklerinden rastgele')}
  <h2>Ne kadar yerleşti?</h2><div class="konular">${['Ertesi gün', '3 gün', '1 hafta', '2 hafta', '1 ay', '3 ay'].map((a, i) => `<span>${a}</span><div class="cubuk"><i style="width:${yuzde(kutu[i], enb)}%"></i></div><span class="sayi">${kutu[i]}</span>`).join('')}</div><p class="soluk kucuk" style="margin-top:10px">Doğru hatırladığın soru bir alt basamağa iner ve daha seyrek sorulur. Yanlışta başa döner.</p>`}
  ${kitap.length ? `<h2>Kitapçık yanlışların</h2>${kitap.map(([id, p]) => `<button type="button" class="satir" data-is="kitapTekrar" data-v="${esc(id)}"><b>${esc(p.ad)}</b><span>Yanlış ve boşlarını kitapçıktan yeniden çöz</span><em>${p.son.y.length}</em></button>`).join('')}` : ''}`;
}
const HAD = { bugun: 'Bugünün tekrarı', yanlis: 'Yanlışlarım', bos: 'Boş bıraktıklarım', isaret: 'İşaretlediklerim', karisik: 'Karışık eskiler' };
IS.hatirlaBasla = k => testSor(() => {
  const ids = hatirla[k]().filter(varMi).slice(0, k === 'bugun' ? 20 : 10);
  if (!ids.length) return bildir('Burada şimdilik soru yok.');
  hazirla({ ad: HAD[k], ids, tur: 'hat' });
});

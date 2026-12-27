// Çiftlik: 3B piksel sahnesi, seviye, çarşı, tarla, hayvan besleme, görevler, bakımsızlık ve sesler.
// Çiftlik yalnızca soru çözerek büyür: seviyeyi cevaplanan soru, alışverişi Emek Puanı, hayvan yemini toplanan başak belirler.

// ---------- Çarşı ----------
// b: durduğu bölüm, sv: açıldığı seviye, f: bedel, tur: h(ayvan) y(apı) s(üs), y: dünyadaki yeri, r: dokunma yarıçapı,
// eski: önceki sürümde kaçıncı testte açılıyordu (o testleri bitirmiş kişi bunları kaybetmez)
const ESYA = [
  { k: 'kumes', ad: 'Kümes ve horoz', b: 'ev', sv: 1, f: 0, tur: 'h', y: [5, 1, -4.6], r: 1.6, s: 'Horoz ve iki tavuk. Sabahları seni o uyandırır.' },
  { k: 'korkuluk', ad: 'Korkuluk', b: 'tarla', sv: 1, f: 15, tur: 's', y: [5.95, 1.3, 9.7], r: 1.1, s: 'Tarlanın bekçisi. Dokununca bir ALES püf noktası fısıldar.' },
  { k: 'kulube', ad: 'Köpek ve kulübesi', b: 'ev', sv: 2, f: 30, tur: 'h', y: [5.1, .6, 2.5], r: 1.2, eski: 8, s: 'Avluda koşturur, attığın topu getirir.' },
  { k: 'kedi', ad: 'Kedi', b: 'ev', sv: 3, f: 35, tur: 'h', y: [-4.8, .4, 5.2], r: .9, eski: 1, s: 'Gündüz dolaşır, gece kıvrılıp uyur.' },
  { k: 'agil', ad: 'Koyun ağılı', b: 'mera', sv: 3, f: 50, tur: 'h', y: [-16.8, .5, -3.4], r: 1.4, eski: 3, s: 'Çitli ağıl ve üç koyun. Besleyince yün verir.' },
  { k: 'inek', ad: 'İnek', b: 'mera', sv: 4, f: 60, tur: 'h', y: [-10.4, .8, 1.6], r: 1.4, eski: 5, s: 'Mera otlar, besleyince süt verir.' },
  { k: 'ordek', ad: 'Ördekler', b: 'golet', sv: 4, f: 35, tur: 'h', y: [-14.6, 0, 13], r: 1.4, eski: 11, s: 'Gölette yüzen iki ördek.' },
  { k: 'fenerler', ad: 'Bahçe fenerleri', b: 'ev', sv: 4, f: 45, tur: 's', y: [2.2, 1.4, 3.4], r: .9, s: 'Hava kararınca avluyu aydınlatır.' },
  { k: 'kuyu', ad: 'Taş kuyu', b: 'ev', sv: 5, f: 50, tur: 'y', y: [4.9, 1, -.9], r: 1.3, s: 'Her gün bir kova su: tarlan fazladan iki başak verir.' },
  { k: 'tavsan', ad: 'Tavşanlar', b: 'bahce', sv: 5, f: 45, tur: 'h', y: [13, .4, 4], r: 1.2, s: 'Bahçede zıplayan iki tavşan.' },
  { k: 'iskele', ad: 'İskele ve kayık', b: 'golet', sv: 5, f: 55, tur: 'y', y: [-10.6, .2, 13.8], r: 1.4, s: 'Dokununca balık zıplar.' },
  { k: 'keci', ad: 'Keçi', b: 'mera', sv: 6, f: 55, tur: 'h', y: [-9.6, .6, 5.6], r: 1.2, eski: 37, s: 'Besleyince peynirlik süt verir.' },
  { k: 'ari', ad: 'Arı kovanları', b: 'koru', sv: 6, f: 70, tur: 'h', y: [19, 1, 10.2], r: 1.5, eski: 45, s: 'Çiçeklerden bal toplar.' },
  { k: 'ambar', ad: 'Kırmızı ambar', b: 'mera', sv: 7, f: 110, tur: 'y', y: [-10, 2, -3.9], r: 2.6, eski: 30, s: 'Büyük ambar ve saman balyaları.' },
  { k: 'salincak', ad: 'Ağaç salıncağı', b: 'koru', sv: 7, f: 60, tur: 's', y: [12.3, 1, 11], r: 1.2, s: 'Dokununca sallanır.' },
  { k: 'degirmen', ad: 'Yel değirmeni', b: 'tepe', sv: 8, f: 130, tur: 'y', y: [0, 4.4, -14.3], r: 2.6, eski: 54, s: 'Tepede döner; dokununca hızlanır.' },
  { k: 'camur', ad: 'Domuz ve çamur havuzu', b: 'mera', sv: 8, f: 65, tur: 'h', y: [-19, .4, 5.4], r: 1.3, eski: 64, s: 'Çamurda yuvarlanmaya bayılır.' },
  { k: 'piknik', ad: 'Piknik örtüsü', b: 'koru', sv: 8, f: 45, tur: 's', y: [14.6, .3, 16.6], r: 1.4, s: 'Çalışma molası için.' },
  { k: 'cesme', ad: 'Dilek çeşmesi', b: 'ev', sv: 9, f: 90, tur: 's', y: [-4.6, 1, 2.1], r: 1.1, s: 'Her gün bir söz söyler.' },
  { k: 'havuc', ad: 'Sebze tarhı', b: 'koru', sv: 9, f: 40, tur: 's', y: [18.4, .4, 14.8], r: 1.4, s: 'Havuç, lahana ve kabak.' },
  { k: 'sera', ad: 'Cam sera', b: 'bahce', sv: 10, f: 140, tur: 'y', y: [18.3, 1.2, -3.8], r: 2, s: 'Her gün üç başaklık sebze yetiştirir.' },
  { k: 'ahir', ad: 'At ahırı', b: 'at', sv: 10, f: 140, tur: 'h', y: [-17, 1.6, -18.2], r: 2.6, eski: 19, s: 'Doru bir at ve tayı.' },
  { k: 'isikzincir', ad: 'Işık zinciri', b: 'ev', sv: 11, f: 80, tur: 's', y: [4.4, 2.8, 3.4], r: 1, s: 'Evden çite uzanan renkli ampuller.' },
  { k: 'tavus', ad: 'Tavus kuşu', b: 'bahce', sv: 12, f: 100, tur: 'h', y: [15, .6, 3.4], r: 1.2, s: 'Sevince kuyruğunu açar.' },
  { k: 'traktor', ad: 'Traktör', b: 'tarla', sv: 12, f: 170, tur: 'y', y: [5.6, 1, 20], r: 1.6, s: 'Dokununca bütün olgun başakları tek seferde toplar.' },
  { k: 'kampates', ad: 'Kamp ateşi', b: 'orman', sv: 13, f: 70, tur: 's', y: [12.6, .4, -11.4], r: 1.3, s: 'Ormanın ortasında kütük oturaklar.' },
  { k: 'baykus', ad: 'Baykuş', b: 'orman', sv: 13, f: 50, tur: 'h', y: [9.2, 1.2, -13], r: 1, s: 'Gece uyanık, gündüz uykulu.' },
  { k: 'suru', ad: 'Koyun sürüsü', b: 'mera', sv: 14, f: 90, tur: 'h', y: [-14, .5, 1.6], r: 1.4, eski: 76, s: 'Merada otlayan üç koyun daha.' },
  { k: 'cadir', ad: 'Kamp çadırı', b: 'orman', sv: 14, f: 75, tur: 's', y: [17.2, .8, -10.6], r: 1.5, s: 'Yıldızların altında bir gece için.' },
  { k: 'geyik', ad: 'Geyik', b: 'orman', sv: 15, f: 90, tur: 'h', y: [15, .8, -14.6], r: 1.3, s: 'Ürkek ama meraklı.' },
  { k: 'kupa', ad: 'Emek kupası', b: 'ev', sv: 15, f: 160, tur: 's', y: [2.4, 1.6, 5.6], r: .9, s: 'Yaklaşık 600 sorunun anısına.' },
  { k: 'teleskop', ad: 'Gözlem noktası', b: 'orman', sv: 16, f: 100, tur: 's', y: [9.6, 1.4, -9.2], r: 1.2, s: 'Gece gökyüzüne bakar.' },
  { k: 'balon', ad: 'Sıcak hava balonu', b: 'ev', sv: 17, f: 180, tur: 's', y: [0, 12, 0], r: 2.4, eski: 90, s: 'Adanın üstünde süzülür.' },
  { k: 'agacev', ad: 'Ağaç ev', b: 'orman', sv: 18, f: 200, tur: 'y', y: [17.4, 3.6, -17.4], r: 2.6, s: 'Çam ormanının en güzel köşesi.' }
];
const ESYAK = Object.fromEntries(ESYA.map(e => [e.k, e]));
const SURUM_T = Date.UTC(2026, 11, 23, 11); // bu tarihten önce biten testler eski açılımları korur
let eskiN = -1; const eskiTest = () => { const n = Object.keys(S.test).length; if (eskiTest.n !== n) { eskiTest.n = n; eskiN = Object.values(S.test).filter(t => t.n >= 3 && t.t < SURUM_T).length; } return eskiN; };
const sahip = k => { const e = ESYAK[k]; return !!e && (e.f === 0 || (S.ev.al || {})[k] != null || (e.eski != null && eskiTest() >= e.eski)); };
const acikBolum = () => { const L = cfSeviye(), a = new Set(Object.keys(BOLUM).filter(b => BOLUM[b].sv <= L)); for (const e of ESYA) if (sahip(e.k)) a.add(e.b); return a; };
const sonrakiBolum = () => { const a = acikBolum(); return Object.keys(BOLUM).filter(b => !a.has(b)).sort((x, y) => BOLUM[x].sv - BOLUM[y].sv)[0]; };
// Bir seviyede açılanlar: bölüm ve çarşı eşyaları
const svAcilan = L => [...Object.values(BOLUM).filter(b => b.sv === L && L > 1).map(b => b.ad), ...ESYA.filter(e => e.sv === L && e.f && !sahip(e.k)).map(e => e.ad)];

// ---------- Hayvan türleri: yem bedeli, ürün, kazanç ----------
const TUR = {
  tavuk: { ad: 'Tavuklar', yem: 1, ik: 'b_yumurta', u: 'yumurta', em: 1, e: 'kumes' }, kopek: { ad: 'Köpek', yem: 1, ik: 'b_kalp', u: 'sevgi', em: 1, e: 'kulube' }, kedi: { ad: 'Kedi', yem: 1, ik: 'b_kalp', u: 'sevgi', em: 1, e: 'kedi' },
  koyun: { ad: 'Koyunlar', yem: 2, ik: 'b_yun', u: 'yün', em: 2, e: 'agil' }, inek: { ad: 'İnek', yem: 3, ik: 'b_sut', u: 'süt', em: 3, e: 'inek' }, ordek: { ad: 'Ördekler', yem: 1, ik: 'b_yumurta', u: 'yumurta', em: 1, e: 'ordek' },
  tavsan: { ad: 'Tavşanlar', yem: 1, ik: 'b_kalp', u: 'sevgi', em: 1, e: 'tavsan' }, keci: { ad: 'Keçi', yem: 2, ik: 'b_peynir', u: 'peynir', em: 2, e: 'keci' }, ari: { ad: 'Arılar', yem: 1, ik: 'b_bal', u: 'bal', em: 2, e: 'ari' },
  domuz: { ad: 'Domuz', yem: 2, ik: 'b_kalp', u: 'sevgi', em: 2, e: 'camur' }, at: { ad: 'Atlar', yem: 3, ik: 'b_kalp', u: 'sevgi', em: 3, e: 'ahir' }, tavus: { ad: 'Tavus kuşu', yem: 1, ik: 'b_kalp', u: 'tüy', em: 1, e: 'tavus' }, geyik: { ad: 'Geyik', yem: 2, ik: 'b_kalp', u: 'sevgi', em: 2, e: 'geyik' }
};
const SES_AD = { tavuk: 'Gıt gıdak!', horoz: 'Gıdak!', koyun: 'Meee!', inek: 'Möö!', at: 'İhihi!', domuz: 'Hırk hırk!', kedi: 'Miyav!', kopek: 'Hav hav!', keci: 'Bee!', civciv: 'Cik cik!', ordek: 'Vak vak!', leylek: 'Lak lak lak!', tavsan: 'Hop!', geyik: 'Fıııh!', tavus: 'Meoov!', baykus: 'Uhu, uhu!', ari: 'Vızzz!' };

// ---------- Günlük kayıt ----------
const evYaz = () => { S.ev.t = Date.now(); Depo.yaz('ev'); };
const cfGun = () => { const g = gunNo(); if (!S.ev.gun || S.ev.gun.n !== g) S.ev.gun = { n: g, bes: {}, gor: {}, say: {}, ag: [], sur: {} }; return S.ev.gun; };
const saydir = (k, n = 1) => { const g = cfGun(); g.say[k] = (g.say[k] || 0) + n; };
const urunDurum = t => { const v = cfGun().bes[t]; return v == null ? 'ac' : v < 0 ? 'tok' : Date.now() - v < 6000 ? 'yiyor' : 'hazir'; };
const olgun = () => Math.max(0, toplamSoru() - (S.ev.hasat || 0)); // her cevaplanan soru bir başak olgunlaştırır

// ---------- Bakımsızlık: test çözülmeyen günler birikir, çözülen her 2 soru bir günü siler ----------
function bakimsiz() {
  if (window.fidanN != null) return window.fidanN; // deneme için
  const T = Object.values(S.test).filter(t => t.d + t.y > 0).map(t => [gunNo(new Date(t.t)), t.d + t.y]).sort((a, b) => a[0] - b[0]), bugun = gunNo();
  let N = 0, g = T.length ? T[0][0] : S.tohum.t ? gunNo(new Date(S.tohum.t)) : bugun;
  const gec = son => { for (g = Math.max(g, son - 400); g < son; g++) if (!izinGunu(g + 1)) N = Math.min(30, N + 1); };
  for (const [d, n] of T) { gec(d); N = Math.max(0, N - n / 2); }
  gec(bugun); return Math.floor(N);
}
const BAKIM = [[0, ''], [3, 'Köşelerde örümcek ağları belirdi.'], [6, 'Yabani otlar yolu bürüyor, ağlar çoğalıyor.'], [10, 'Örümcek ağları evi sardı.'], [14, 'Çitler kırılmaya başladı.'], [18, 'Çatı delindi, sarmaşık duvarı kapladı.'], [24, 'Pencereler tahtayla kapandı, çiftlik terk edilmiş gibi.']];
const bakimMetin = N => BAKIM.reduce((a, b) => N >= b[0] ? b[1] : a, '');

// ---------- Ses: açık, kısık, kapalı ----------
let cikis = null;
const cfSes = () => S.ayar.cs ?? (S.ayar.ses ? 2 : 0), SES_G = [0, .28, 1], SES_M = ['Çiftlik sesi kapalı', 'Çiftlik sesi kısık', 'Çiftlik sesi açık'];
function sesCal(f) {
  if (!cfSes()) return; sesHazir(); if (!ses) return;
  try { if (!cikis || cikis.context !== ses) { cikis = ses.createGain(); cikis.connect(ses.destination); } cikis.gain.value = SES_G[cfSes()]; f(ses, cikis); } catch (e) { /* ses çalınamadı */ }
}
IS.cfSes = () => { S.ayar.cs = (cfSes() + 2) % 3; S.ayar.t = Date.now(); Depo.yaz('ayar'); if (cikis) cikis.gain.value = SES_G[S.ayar.cs]; sesDugme(); bildir(SES_M[S.ayar.cs], 1600); cinla(); };
function sesDugme() { const b = $('#cfSes'), v = cfSes(); if (!b) return; b.innerHTML = pxIkon('ses' + v); b.setAttribute('aria-label', SES_M[v] + ', değiştir'); }
const nota = (tip, a, b, d, s = 0, g = .09, vib = 0, fil = 2400) => (x, c) => { const t = x.currentTime + .02 + s, o = x.createOscillator(), k = x.createGain(), f = x.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = fil; o.type = tip; o.frequency.setValueAtTime(a, t); o.frequency.linearRampToValueAtTime(b, t + d); if (vib) { const l = x.createOscillator(), lg = x.createGain(); l.frequency.value = vib; lg.gain.value = a * .06; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d); } k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + .02); k.gain.linearRampToValueAtTime(0, t + d); o.connect(f).connect(k).connect(c); o.start(t); o.stop(t + d + .03); };
const calNota = (...n) => sesCal((x, c) => n.forEach(q => nota(...q)(x, c)));
const cinla = () => calNota(['square', 988, 988, .1, 0, .05], ['square', 1319, 1319, .18, .09, .05]);
const zafer = () => calNota(...[523, 659, 784, 1047, 1319].map((f, i) => ['square', f, f, .18, i * .1, .05]));
const hisirt = (s = .25, f0 = 2600, g = .12) => sesCal((x, c) => { const n = Math.floor(x.sampleRate * s), b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.6); const k = x.createBufferSource(), f = x.createBiquadFilter(), q = x.createGain(); k.buffer = b; f.type = 'bandpass'; f.frequency.value = f0; q.gain.value = g; k.connect(f).connect(q).connect(c); k.start(); });
const HSES = { tavuk: [['square', 880, 1250, .08], ['square', 900, 1300, .08, .12]], horoz: [['square', 820, 1150, .08]], civciv: [['sine', 2200, 2600, .06], ['sine', 2300, 2700, .06, .1]], koyun: [['sawtooth', 320, 300, .55, 0, .09, 9]], keci: [['sawtooth', 420, 380, .45, 0, .09, 11]], inek: [['sawtooth', 150, 115, .7]], at: [['sawtooth', 900, 1300, .2], ['sawtooth', 1200, 700, .4, .2, .09, 12]], domuz: [['square', 130, 100, .12], ['square', 120, 95, .12, .17]], kedi: [['sine', 650, 1000, .2], ['sine', 1000, 600, .3, .2]], kopek: [['square', 260, 180, .1], ['square', 250, 170, .1, .18]], ordek: [['square', 520, 420, .09], ['square', 520, 420, .09, .14]], leylek: [0, .07, .14, .21, .28].map(s => ['square', 900, 900, .03, s]), tavsan: [['sine', 500, 900, .09]], geyik: [['triangle', 420, 260, .3]], tavus: [['sawtooth', 700, 1050, .25, 0, .06], ['sawtooth', 1050, 640, .3, .25, .06]], baykus: [['sine', 380, 340, .22], ['sine', 380, 320, .4, .32]], ari: [['sawtooth', 210, 240, .5, 0, .05, 18]] };
const hayvanSes = t => HSES[t] && calNota(...HSES[t]);
// Arka plan: gündüz kuşlar, gece cırcır böcekleri
function ortamSes() {
  const g = CF.isik ? CF.isik.gece : 0; if (g > .6) { const f = 3800 + Math.random() * 500; calNota(...[0, .07, .14].map(s => ['sine', f, f, .05, s, .012, 0, 8000])); }
  else if (g < .3) { const f = 2100 + Math.random() * 900, n = 2 + Math.floor(Math.random() * 3); calNota(...Array.from({ length: n }, (_, i) => ['sine', f + Math.random() * 300, f + 500 * (Math.random() - .3), .08, i * .13, .018, 0, 8000])); }
}

// ---------- Horoz ----------
// Sabahları öter. Öterken dokununca o gün için susar; sustuğunda yine de ötmeye çalışır ve şişer. Bir daha dokununca sesi geri açılır.
const horozSus = () => { try { return localStorage.getItem('fidan-horoz-sus') === String(gunNo()); } catch (e) { return !!CF.sus; } };
const horozSusYaz = v => { CF.sus = v; try { v ? localStorage.setItem('fidan-horoz-sus', gunNo()) : localStorage.removeItem('fidan-horoz-sus'); } catch (e) { /* yalnız bu açılışta */ } };
function horozOt() { const h = CF.horoz; if (!h || h.sis || h.ot) return; h.d = 'dur'; h.t2 = 3; if (horozSus()) return horozSis(); h.ot = 2.4; balon(h, 'Ü-ürü-üüü!', 2400); horozSes(); }
function horozSis() { const h = CF.horoz; h.sisT = 2.8; h.sis = .01; h.d = 'dur'; calNota(['triangle', 180, 320, 2.3, 0, .06, 0, 500]); }
function horozDokun(h) {
  if (h.ot) { h.ot = 0; if (CF.hses) CF.hses.gain.setTargetAtTime(0, ses.currentTime, .02); horozSusYaz(true); balon(h, 'Gık…'); bildir('Horoz sustu. Sesini açmak için ona bir daha dokun.', 4200); hudCiz(); }
  else if (horozSus()) { h.sis = h.sisT = 0; horozSusYaz(false); horozOt(); bildir('Horozun sesi yeniden açık.', 3000); hudCiz(); }
  else horozOt();
}
function horozSes() {
  sesCal((x, c) => {
    const t0 = x.currentTime + .03, out = x.createGain(); out.gain.value = .16; out.connect(c);
    const f = x.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 1.6; f.connect(out);
    [[520, 600, 0, .13], [620, 690, .17, .13], [700, 860, .34, .16], [860, 1040, .55, .2], [1040, 780, .78, .85]].forEach(([a, b, s, d], i) => {
      const o = x.createOscillator(), g = x.createGain(), t = t0 + s; o.type = 'sawtooth'; o.frequency.setValueAtTime(a, t); o.frequency.linearRampToValueAtTime(b, t + d);
      if (i === 4) { const l = x.createOscillator(), lg = x.createGain(); l.frequency.value = 7; lg.gain.value = 22; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d); }
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .03); g.gain.setValueAtTime(1, t + d - .06); g.gain.linearRampToValueAtTime(0, t + d);
      o.connect(g).connect(f); o.start(t); o.stop(t + d + .02);
    });
    CF.hses = out;
  });
}

// ---------- Saat ----------
const DILIM = [[5, 'Gece'], [6.5, 'Şafak'], [10, 'Sabah'], [12, 'Kuşluk'], [15, 'Öğle'], [18, 'İkindi'], [19.5, 'Akşam'], [21, 'Alacakaranlık'], [24, 'Gece']];
const simdiSaat = () => { if (window.fidanSaat != null) return window.fidanSaat; const d = new Date(); return d.getHours() + d.getMinutes() / 60; }; // fidanSaat: deneme için
const dilimAd = h => DILIM.find(d => h < d[0])[1];
// Havayı gün belirler: kışın bazı günler kar, ilkbahar ve sonbaharda bazı günler yağmur
function hava() { if (window.fidanHava != null) return window.fidanHava; const m = new Date().getMonth(), r = zar('hava' + gunNo())(); return [11, 0, 1].includes(m) ? (r < .4 ? 'kar' : '') : [2, 3, 9, 10].includes(m) ? (r < .22 ? 'yagmur' : '') : r < .05 ? 'yagmur' : ''; }

// ---------- Sahne durumu ----------
const CF = { tuval: null, gl: 0, raf: 0, yon: 0, yonA: Math.PI / 4, x: .5, z: 2.5, oi: 1, hay: [], par: [], ekin: [], mesh: {}, anah: {}, kayit: {}, t: 0, hizD: .5, ac: 0, top: null, uc: null, isik: null, sayac: {} };
const OLCEK = [4, 6, 9].map(k => k * Math.SQRT2); // piksel/birim: izometrik çizgiler tam 2:1 iner
const az = () => !window.fidanHareket && matchMedia('(prefers-reduced-motion:reduce)').matches;
const EVDIS = [-6, -6.2, 3, 3.3]; // evin ve verandanın kapladığı alan
const ENGEL = { ev: [EVDIS, [3.6, -6, 6.4, 3.4], [-.3, 5.5, 1.1, 6.6]], mera: [[-12.8, -6.8, -7.2, -1], [-20.5, -6.8, -13.2, -.2]], bahce: [[8, -7, 21, 3.4], [8, 5.4, 19.5, 7]] };
// Hayvanlar: [tür, bölüm, alan x0 z0 x1 z1, hız, ek]
const SURU = {
  kumes: [['horoz', [2, 3.7, 6, 6], .8], ['tavuk', [1.6, 3.6, 6.2, 6.1], .9], ['tavuk', [2, 3.5, 6.2, 6.1], .85, { renk: '#d99a5b' }], ['civciv', [2, 3.8, 6, 6], 1.1], ['civciv', [2, 3.8, 6, 6], 1.2]],
  kulube: [['kopek', [-6, 3.6, 3, 6.1], 1.9]], kedi: [['kedi', [-6.1, 3.5, -2.4, 6.1], 1]],
  agil: [['koyun', [-19.4, -3.4, -14.6, -1.4], .5], ['koyun', [-19.4, -3.4, -14.6, -1.4], .5], ['koyun', [-18, -3, -14.6, -1.4], .7, { boy: .66 }]], suru: [['koyun', [-19.6, .6, -13.4, 3.2], .55], ['koyun', [-19.6, .6, -13.4, 3.2], .5], ['koyun', [-18, .6, -13.4, 3.2], .55]],
  inek: [['inek', [-12.2, .2, -8.6, 3], .4]], ordek: [['ordek', [-17, 11.8, -12.4, 14.4], .55], ['ordek', [-17, 11.8, -12.4, 14.4], .5, { renk: '#b88a5a', bas: '#2f7a4f' }]], tavsan: [['tavsan', [8, 3.6, 20, 5.2], 1.6], ['tavsan', [8, 3.6, 20, 5.2], 1.5, { renk: '#c9a27a' }]],
  keci: [['keci', [-12.4, 5.2, -7.8, 6.4], .8]], camur: [['domuz', [-20, 4.9, -17.6, 6.3], .4]], ahir: [['at', [-19.6, -15.4, -12.6, -12.4], .9, { alin: 1 }], ['at', [-19.6, -10.4, -12.6, -9], 1.1, { boy: .68, renk: '#c98a52', yele: '#6b4026' }]],
  tavus: [['tavus', [9, 3.7, 19, 5.1], .7]], geyik: [['geyik', [9.4, -18.4, 13, -13.6], .8]], baykus: [['baykus', [9.2, -13, 9.2, -13], 0]]
};
function hayvanKur() {
  const eski = CF.hay; CF.hay = [];
  for (const e in SURU) if (sahip(e)) SURU[e].forEach(([tur, a, hiz, o], i) => {
    if (tur === 'civciv' && cfSeviye() < 2 && eskiTest() < 15) return; const no = e + i, var_ = eski.find(h => h.no2 === no); if (var_) return CF.hay.push(var_);
    CF.hay.push({ ...o, tur, no2: no, no: CF.hay.length * 1.7, a, hiz, x: a[0] + Math.random() * (a[2] - a[0]), z: a[1] + Math.random() * (a[3] - a[1]), y: 0, yon: Math.random() * 6.28, d: 'dur', ...(tur === 'baykus' ? { y: .9, yon: .8 } : {}), t2: Math.random() * 4, f: 0, e: 0, t: 0, sevin: 0, grup: TUR[tur] ? tur : null });
  });
  CF.horoz = CF.hay.find(h => h.tur === 'horoz'); const bas = {}; for (const h of CF.hay) if (h.grup && !bas[h.grup]) { bas[h.grup] = 1; h.lider = 1; }
}
const engelde = (x, z) => { for (const b in ENGEL) for (const r of ENGEL[b]) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return true; return false; };
function hayvanGuncelle(h, dt, gece) {
  h.t += dt; if (h.sevin > 0) h.sevin = Math.max(0, h.sevin - dt); if (h.ot > 0) h.ot = Math.max(0, h.ot - dt);
  if (h.sisT > 0) { h.sisT -= dt; h.sis = kis((2.8 - h.sisT) / 2.1); if (h.sisT <= 0) { h.sis = h.sisT = 0; balon(h, 'Hık!'); hisirt(.2, 900, .1); for (let i = 0; i < 8; i++) parca(h.x, 1.4, h.z, i < 3 ? 'tuy' : 'duman', { vx: (Math.random() - .5) * 3, vy: 1 + Math.random() * 2, vz: (Math.random() - .5) * 3, b: i < 3 ? .4 : .6, omur: .9 }); } }
  const T = h.top && CF.top; h.goz = h.tur === 'baykus' ? (gece > .3 || h.sevin ? 1 : 0) : 1;
  h.uyku = h.tur === 'kedi' && (gece > .6 || h.no > 0 && Math.sin(h.t * .05 + 2) > .7) && !h.sevin && h.d !== 'git';
  const yiyor = h.grup && urunDurum(h.grup) === 'yiyor'; h.e += ((yiyor || h.d === 'ye' ? 1 : 0) - h.e) * Math.min(1, dt * 6); if (yiyor) { h.e *= .75 + .25 * Math.sin(h.t * 9); h.d = 'dur'; h.t2 = 1; }
  if (az() || h.ot || h.sis || !h.hiz) return;
  let hz = h.hiz;
  if (T) { hz = 4.2; h.hx = T.tut ? h.ex : T.x; h.hz = T.tut ? h.ez : T.z; h.d = 'git'; if (Math.hypot(h.hx - h.x, h.hz - h.z) < .5) { if (T.tut) { h.top = 0; CF.top = null; h.sevin = 2; h.d = 'dur'; h.t2 = 2; balon(h, 'Hav!'); kalpler(h, 5); } else if (T.y < .4) T.tut = 1; } }
  if (h.d === 'git') {
    const dx = h.hx - h.x, dz = h.hz - h.z, m = Math.hypot(dx, dz); if (m < .1) { h.d = Math.random() < .55 ? 'ye' : 'dur'; h.t2 = 1.5 + Math.random() * 5; return; }
    const s = Math.min(m, hz * dt), nx = h.x + dx / m * s, nz = h.z + dz / m * s; if (!T && (engelde(nx, nz) || h.tur === 'ordek' && golUz(nx, nz) > .8)) { h.d = 'dur'; h.t2 = .6; return; }
    let da = Math.atan2(dx, dz) - h.yon; while (da > Math.PI) da -= 6.2832; while (da < -Math.PI) da += 6.2832; h.yon += da * Math.min(1, dt * 7); h.x = nx; h.z = nz; h.f += dt * hz * (h.tur === 'inek' || h.tur === 'at' ? 5 : 8);
  } else { h.f *= .8; if ((h.t2 -= dt) < 0) { if (h.uyku) { h.t2 = 3; return; } for (let i = 0; i < 6; i++) { const x = h.a[0] + Math.random() * (h.a[2] - h.a[0]), z = h.a[1] + Math.random() * (h.a[3] - h.a[1]); if (!engelde(x, z) && (h.tur !== 'ordek' || golUz(x, z) < .78)) { h.hx = x; h.hz = z; h.d = 'git'; break; } } if (h.d !== 'git') h.t2 = 1; } }
}

// ---------- Parçacıklar ----------
function parca(x, y, z, doku, o = {}) { if (CF.par.length < 220) CF.par.push({ x, y, z, doku, vx: 0, vy: 0, vz: 0, g: 0, b: .5, c: '#ffffff', omur: 1.4, kip: KIP.isikli, t: 0, ...o }); }
const sac = (x, y, z, n, dokular, o = {}) => { for (let i = 0; i < n; i++) parca(x + (Math.random() - .5) * 1.4, y + Math.random() * .6, z + (Math.random() - .5) * 1.4, dokular[i % dokular.length], { vx: (Math.random() - .5) * 3, vy: 1.5 + Math.random() * 2.5, vz: (Math.random() - .5) * 3, g: 3, b: .4 + Math.random() * .3, omur: 1 + Math.random() * .8, ...o }); };
const kalpler = (h, n = 4) => { for (let i = 0; i < n; i++) parca(h.x + (Math.random() - .5), (h.y || 0) + 1.3, h.z + (Math.random() - .5), 'kalp', { vy: 1 + Math.random(), vx: (Math.random() - .5) * .8, b: .55, omur: 1.3 }); };

// ---------- Örümcek ağları: [kaçıncı günden sonra, dünya yeri, örme işlevi] ----------
const AC = '#e9eef6', kose2 = (x, y, z, eu, h) => () => levha([x, y, z], eu, [0, h, 0], 'agK', AC), ZE = EVZ + ED / 2 + .16, XE = EVX + EW / 2 + .14;
const AGLAR = [
  [3, [-5, 3, .6], kose2(-5.45, 2.15, ZE, [1.5, 0, 0], 1.45)], [3, [2.7, 3, -.2], kose2(XE, 2.15, .3, [0, 0, -1.5], 1.45)], [3, [5.8, .6, 6.7], () => levha([5.1, 0, 6.8], [1.4, 0, 0], [0, 1.15, 0], 'agT', AC)],
  [4, [.9, 2.2, .7], kose2(.45, 1.45, ZE + .05, [1.2, 0, 0], 1.2)], [4, [.35, 1, 6], () => levha([.05, .15, 6.35], [.9, 0, 0], [0, .9, 0], 'agT', AC)], [5, [-1.9, 2.2, .7], kose2(-2.25, 1.35, ZE + .1, [1.4, 0, 0], 1.2)], [5, [5.4, 1.4, -3.6], kose2(4, .75, -3.66, [1.1, 0, 0], 1.1)],
  [6, [2.7, 2, -3.6], kose2(XE + .05, 1.4, -3.1, [0, 0, -1.4], 1.3)], [7, [-3.6, 5, -.9], () => levha([-5.6, 3.6, 1.18], [2.6, 0, 0], [0, 1.7, -2.1], 'agT', AC)], [8, [1.4, 3.4, 1], () => levha([-.4, 2.2, .85], [3, 0, 0], [0, 1.6, .3], 'agS', AC, null, 1, 1)], [9, [-6.65, .7, 5.8], () => levha([-6.72, 0, 6.4], [0, 0, -1.2], [0, 1.2, 0], 'agT', AC)],
  [10, [-3.8, 2, .9], () => levha([-5.6, .5, ZE + .22], [4.2, 0, 0], [0, 3.3, .35], 'agS', AC, null, 2, 1)], [10, [.6, 2, .9], () => levha([-1.4, .5, ZE + .24], [4, 0, 0], [0, 3.3, .35], 'agS', AC, null, 2, 1)], [10, [2.9, 2, -2.6], () => levha([XE + .15, .5, .4], [0, 0, -6], [0, 3.3, 0], 'agS', AC, null, 3, 1)],
  [11, [-3.4, 5, -1], () => levha([-6, 3.35, 1.45], [4.6, 0, 0], [0, 3.1, -3.95], 'agS', AC, null, 2, 1.0)], [11, [1, 5, -1], () => levha([-1.4, 3.35, 1.47], [4.4, 0, 0], [0, 3.1, -3.95], 'agS', AC, null, 2, 1.0)], [12, [3.4, 3, 2], () => levha([2.4, .1, .6], [3.4, .3, 1.6], [0, 4, -.6], 'agT', AC)],
  [13, [4.9, 1.6, .1], () => levha([4.1, .8, .05], [1.6, 0, 0], [0, 1.4, 0], 'agT', AC)], [13, [6.7, .6, 2], () => levha([6.75, 0, 2.6], [0, 0, -1.4], [0, 1.2, 0], 'agT', AC)], [14, [-1.5, 1.6, 6.6], () => levha([-2.7, 0, 6.7], [2.4, 0, 0], [0, 2.2, 0], 'agT', AC)], [16, [-6, 3.4, -2], () => levha([-7, .2, .4], [1.8, 3.6, 0], [0, 1.8, -3], 'agT', AC)]
];
const agVar = () => { const N = CF.N, g = cfGun(); return AGLAR.map((a, i) => i).filter(i => N >= AGLAR[i][0] && !g.ag.includes(i)); };

// ---------- Ağların (mesh) kurulması ----------
function sahneKur() {
  const D = { ev: S.ev.p, N: CF.N, bolum: acikBolum(), biten: bitkiDurum(toplamDamla()).biten, al: sahip }, bk = [...D.bolum].sort().join();
  CF.bolum = D.bolum; CF.D = D; let yeni = false;
  const kur = (ad, anahtar, f) => { if (CF.anah[ad] === anahtar) return; CF.anah[ad] = anahtar; ag = new Ag(ad === 'aglar' || ad === 'ekin' ? 2048 : 24000); M = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]; kip = 0; sal = 0; f(); CF.mesh[ad] = G3.yukle(ag, CF.mesh[ad]); ag = null; yeni = true; };
  for (const b in BOLUM) { if (!D.bolum.has(b)) { if (CF.mesh[b]) { CF.mesh[b].n = 0; delete CF.anah[b]; } continue; } kur(b, JSON.stringify([bk, D.N, ESYA.filter(e => e.b === b && sahip(e.k)).map(e => e.k), b === 'ev' ? D.ev : b === 'bahce' ? D.biten : 0]), () => { CF.kayit[b] = bolumKur(b, D); }); }
  const w = agVar(); kur('aglar', w.join() + '/' + D.N, () => kipte(KIP.hayal, .1, () => w.forEach(i => { AGLAR[i][2](); if (D.N >= 8 && i % 2 === 0) { const [x, y, z] = AGLAR[i][1]; res(x + .3, y - .3, z + .3, .5, .35, 'orumcek', '#ffffff', false); } })));
  ekinKur(); const kb = CF.kilit = sonrakiBolum();
  kur('kilit', kb || '-', () => { if (!kb) return; const [cx, cz] = BOLUM[kb].c.map(v => v * KB), r = zar(kb); kipte(KIP.hayal, 0, () => { for (let i = 0; i < 26; i++) { const x = cx + (r() - .5) * 11, z = cz + (r() - .5) * 11, b = 4.5 + r() * 4; res(x, -1.6 + r() * 1.8, z, b, b / 2, 'bulut', krs('#ffffff', '#cfe2f5', r() * .6), false); } }); al(() => { it(cx, .3, cz); dY(Math.PI / 4); kutu(0, -1, 0, .24, 2.6, .24, '#8b5a35'); kutu(0, 1, .1, 2.6, 1.3, .2, '#b98450', 'tahtaY'); kutu(-.32, 1.3, .24, .64, .5, .1, '#f2c14e'); kutu(.0, 1.3, .24, .64, .5, .1, '#f2c14e'); for (const s of [-.3, .12]) kutu(s, 1.8, .24, .12, .26, .1, '#7d858f'); }); });
  return yeni;
}
// Tarla: soldan sağa 8 sıra, 6 dizi. Olgun başaklar sarı, bekleyenler yeşil fide
const EKY = Array.from({ length: TARLA.s * TARLA.r }, (_, i) => [TARLA.x0 + (i % TARLA.s + .5) * (TARLA.x1 - TARLA.x0) / TARLA.s, TARLA.z0 + (Math.floor(i / TARLA.s) + .5) * (TARLA.z1 - TARLA.z0) / TARLA.r]), EKS = zar('ekin').kar(EKY.map((_, i) => i));
function ekinDoldur() { const n = Math.min(EKY.length, olgun()); CF.ekin = EKY.map(() => 0); for (let i = 0; i < n; i++) CF.ekin[EKS[i]] = 1; }
function ekinKur() {
  ag = CF.ekAg || (CF.ekAg = new Ag(4096)); ag.bos(); M = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
  kipte(KIP.ot, 1, () => EKY.forEach(([x, z], i) => { if (CF.ekin[i]) for (let j = 0; j < 7; j++) { const a = hs(i, j, 5), b = hs(i, j, 6); res(x + (a - .5) * 1.15, .1, z + (b - .5) * 1.3, .72, 1.25 + a * .3, 'basak', krs('#c98f2a', '#efc452', b)); } else for (let j = 0; j < 3; j++) res(x + (j - 1) * .36, .1, z + (hs(i, j, 7) - .5) * .9, .5, .42, 'fide', krs('#5fae47', '#8fd05f', hs(i, j, 8))); }));
  CF.mesh.ekin = G3.yukle(ag, CF.mesh.ekin, true); ag = null;
}

// Balonun kubbesi: dikey renkli dilimler
function balonKur(R) { const n = 12, Y = [-.35, .3, 1, 1.75, 2.5, 3.1, 3.5, 3.7], C = [.62, 1.3, 1.8, 2.05, 1.9, 1.4, .8, 0]; for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, p = (q, k) => [Math.sin(q) * C[k], Y[k], Math.cos(q) * C[k]]; yuz([p(a, j), p(b, j), p(b, j + 1), p(a, j + 1)], [[0, 0], [.1, 0], [.1, .1], [0, .1]], R[i % 3]); } }

// ---------- Her karede örülenler: hayvanlar, dumanlar, dönen ve yanan şeyler ----------
function oynakKur(dt) {
  const A = CF.dyn || (CF.dyn = new Ag(30000)), K = CF.K, t = CF.t, gece = CF.isik.gece, N = CF.N; ag = A.bos(); M = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]; kip = 0; sal = 0;
  const on = (x, y, z, k = 4) => [x + K.f[0] * k, y + K.f[1] * k, z + K.f[2] * k]; // kameraya yaklaştır: önündeki şeyler kapatmasın
  const yem = S.ev.yem > 0, zpl = Math.round(Math.sin(t * 3)) * .06;
  for (const h of CF.hay) {
    if (!CF.bolum.has(ESYAK[h.no2.replace(/\d+$/, '')].b)) continue;
    const zy = h.sevin > 0 && !az() ? Math.abs(Math.sin(h.t * 9)) * .28 : 0; al(() => { it(h.x, h.y + zy, h.z); dY(h.yon); HAYVAN[h.tur](h); });
    if (h.uyku) kipte(KIP.isikli, 0, () => { const p = (h.t * .5) % 1; res(...on(h.x + .4, .9 + p, h.z), .4, .4, 'zz', '#eaf2ff', false); });
    let b = null; if (h.tur === 'horoz' && horozSus() && !h.sis) b = 'b_sus'; else if (h.lider && !h.uyku) { const d = urunDurum(h.grup); b = d === 'hazir' ? TUR[h.grup].ik : d === 'ac' && N >= 7 && Math.sin(h.t * .8 + h.no) > 0 ? 'b_uzgun' : d === 'ac' && S.ev.yem >= TUR[h.grup].yem ? 'b_yem' : null; }
    if (b) kipte(KIP.isikli, 0, () => res(...on(h.x, ({ at: 3, inek: 2.5, geyik: 2.9, koyun: 2, horoz: 1.9, keci: 2.1 }[h.tur] || 1.5) + .6 + zpl, h.z), 1.35, 1.35, b, '#ffffff', false));
  }
  if (sahip('ari')) { const d = urunDurum('ari'); if (d === 'hazir' || d === 'ac' && S.ev.yem > 0) kipte(KIP.isikli, 0, () => res(...on(19, 3 + zpl, 10.2), 1.5, 1.5, d === 'hazir' ? 'b_bal' : 'b_yem', '#ffffff', false)); if (gece < .5 && !CF.yagis) for (let i = 0; i < 5; i++) { const a = t * (1.1 + i * .2) + i * 2; al(() => { it(18.9 + Math.cos(a) * (1.1 + i * .25), 1.3 + Math.sin(a * 2.3) * .4, 10.3 + Math.sin(a) * 1.2); kutu(0, 0, 0, .16, .12, .12, i % 2 ? '#3a2a14' : '#ffd23f'); }); } }
  if (CF.top) al(() => { it(CF.top.tut ? CF.hay.find(h => h.top)?.x ?? CF.top.x : CF.top.x, CF.top.tut ? .85 : CF.top.y + .15, CF.top.z); yum(0, 0, 0, .18, .18, .18, '#ff5f6d', 'duz', 1); });
  if (sahip('degirmen')) al(() => { it(0, 6.2, -12.62); dZ(CF.ac); kutu(0, -.2, 0, .4, .4, .24, '#6b4527'); for (let i = 0; i < 4; i++) al(() => { dZ(i * Math.PI / 2); kutu(0, .1, 0, .13, 3.3, .1, '#7a4f2f'); if (N < 18 || i % 2) for (let j = 0; j < 5; j++) kutu(.42, .65 + j * .52, 0, .74, .46, .06, j % 2 ? '#fdf8ee' : '#f1e7d2'); }); });
  if (sahip('salincak')) al(() => { it(12.35, 2.98, 11.02); dX(Math.sin(t * 2.1) * CF.sal); for (const s of [-.38, .38]) kutu(s, -2.15, 0, .06, 2.2, .06, '#d9c9a0'); kutu(0, -2.25, 0, 1, .1, .42, '#c4543f'); });
  if (sahip('cesme') && N < 10) kipte(KIP.isikli, 0, () => { for (let i = 0; i < 9; i++) { const p = (t * .9 + i / 9) % 1, a = i * 2.4; res(-4.6 + Math.cos(a) * p * .72, 1.5 + p * .7 - p * p * 1.75, 2.1 + Math.sin(a) * p * .72, .14, .24, 'damla', krs('#bfeaff', '#4f7fae', gece * .7), false); } });
  if (sahip('kampates') && (gece > .15 || CF.ates)) kipte(KIP.isikli, 0, () => { for (let i = 0; i < 7; i++) { const p = (t * 1.5 + i * .37) % 1, b = (1 - p) * .8; al(() => { it(12.6 + Math.sin(i * 5 + t * 2) * .22, .2 + p * 1.3, -11.4 + Math.cos(i * 3) * .22); dY(i); kutu(0, 0, 0, b * .6, b * .7, b * .6, p < .3 ? '#fff1a8' : p < .6 ? '#ffb63d' : '#f2662e'); }); } });
  if (sahip('balon')) { const a = t * .03 + 1, bx = CF.bx = Math.cos(a) * 9 + 2, bz = CF.bz = Math.sin(a) * 9 - 5, by = CF.by = 12.5 + Math.sin(t * .4) * .5; al(() => { it(bx, by, bz); dY(a); balonKur(CF.balonR ? ['#7f8ae0', '#fff6e0', '#5fc7b0'] : ['#f2566a', '#fff3d6', '#f7b13d']); for (const x of [-.45, .45]) for (const z of [-.45, .45]) kutu(x, -1.1, z, .06, 1.3, .06, '#5a3a24'); kutu(0, -1.9, 0, 1.2, .85, 1.2, '#b98450', 'orgu'); kutu(0, -1.1, 0, 1.35, .12, 1.35, '#7a4f2f'); kipte(KIP.isikli, 0, () => kutu(0, -.6, 0, .25, .5 + Math.sin(t * 9) * .12, .25, '#ffc34d')); }); }
  if (sahip('baykus')) al(() => { it(9.2, 0, -13); sil(0, 0, 0, .5, .42, .9, '#8a5c3a', 'post', 8, { ust: '#d9b483' }); });
  const Lb = evSeviye('baca'); if (Lb >= 7 && Lb <= 8 && N < 21) al(() => { const [x, y, z] = bacaYer(); it(x, y + .3, z); dY(.6 + Math.sin(t * .2) * .8); HAYVAN.leylek({ t, tak: CF.leylek > 0 }); });
  // duman
  if (N < 14 && !az() && (CF.sayac.duman = (CF.sayac.duman || 0) - dt) < 0) { CF.sayac.duman = Lb > 9 ? 1.1 : .45; const [x, y, z] = bacaYer(); parca(x, y + (Lb >= 4 ? .7 : .3), z, Lb === 10 ? 'kalp' : Lb === 11 ? 'yildiz' : 'duman', { vx: .35, vy: 1.05, vz: -.1, b: Lb > 9 ? .7 : .45, bb: Lb > 9 ? .1 : .65, omur: 3.6, kip: Lb > 9 ? KIP.isikli : KIP.hayal, c: Lb > 9 ? '#ffffff' : '#f0eef2' }); }
  // gündüz kelebekler, gece ateşböcekleri, gökte kuşlar
  if (!az()) {
    if (gece > .5 && !CF.yagis) kipte(KIP.isikli, 0, () => { for (let i = 0; i < 16; i++) { const k = .5 + .5 * Math.sin(t * 1.4 + i * 2.1); if (k < .35) continue; const x = Math.sin(i * 7.3 + t * .13) * 12 + (i % 2 ? 6 : -2), z = Math.cos(i * 4.1 + t * .11) * 9 + 5; res(x, 1 + Math.sin(t * .7 + i) * .5, z, .2, .2, 'duz1', krs('#8aa63a', '#f6ff9a', k), false); } });
    if (gece < .25 && !CF.yagis && N < 18) for (let i = 0; i < 7; i++) { const x = Math.sin(i * 5.1 + t * (.16 + i * .013)) * 5 + [13, 14, 0, -12, 13, -14, 3][i], z = Math.cos(i * 3.3 + t * .19) * 3.4 + [3, 5, 5, 4, 14, 12, 14][i]; kipte(KIP.ot, 0, () => res(x, 1.1 + Math.sin(t * 1.9 + i * 2) * .45, z, .55, .4, Math.sin(t * 11 + i) > 0 ? 'kelA' : 'kelB', ['#ffffff', '#ffd95e', '#ff9dbb', '#a9c8ff', '#ffb36b', '#d3b5ee', '#fff1c9'][i], false)); }
    if (gece < .4 && !CF.yagis) { const a = t * .045 % 1.6; for (let i = 0; i < 5; i++) { const s = (i % 2 ? 1 : -1) * Math.ceil(i / 2); res(-34 + a * 50 - Math.abs(s) * 1.1, 14 + Math.sin(t * .5) * .6, 6 - a * 24 + s * 1.1, .95, .42, Math.sin(t * 7 + i) > 0 ? 'kusA' : 'kusB', '#ffffff', false); } }
    if (CF.yagis) { const kr = CF.yagis === 'kar', n = kr ? 170 : 200, px = 1 / CF.K.o, w = kr ? Math.max(.24, px * 1.6) : Math.max(.07, px); kipte(kr ? KIP.isikli : KIP.hayal, 0, () => { for (let i = 0; i < n; i++) { const hz = kr ? 2 + hs(i, 1) : 15 + hs(i, 1) * 5, y = 16 - ((t * hz + hs(i, 2) * 40) % 17), x = CF.x + (hs(i, 3) - .5) * 46 + (kr ? Math.sin(t + i) * .8 : y * .12), z = CF.z + (hs(i, 4) - .5) * 46; kr ? res(x, y, z, w, w, 'duz1', krs('#ffffff', '#8fa3cf', gece * .6), false) : res(x, y, z, w, 1.1, 'duz1', '#dcecf8', false); } }); }
  }
  // günün pırıltısı: her gün başka yerde küçük bir armağan
  if (!cfGun().sur.pir) { const [x, z] = CF.pir; kipte(KIP.isikli, 0, () => { const k = .5 + .5 * Math.sin(t * 4); res(...on(x, .7, z, 1.5), .5 + k * .5, .5 + k * .5, 'pirilti', '#fff6b8', false); }); }
  for (const p of CF.par) { p.t += dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const k = p.t / p.omur, b = p.b + (p.bb || 0) * k - (k > .75 ? p.b * (k - .75) * 3 : 0); if (b > .05) kipte(p.kip, 0, () => res(...(p.kip === KIP.isikli ? on(p.x, p.y, p.z, 3) : [p.x, p.y, p.z]), b, b, p.doku, p.c, false)); }
  CF.par = CF.par.filter(p => p.t < p.omur && p.y > -3); ag = null; CF.mesh.oynak = G3.yukle(A, CF.mesh.oynak, true);
}

// ---------- Kare ----------
function lambalar() {
  const g = CF.isik.gece, L = []; if (g < .12) return L; const e = CF.N >= 16 ? 0 : 1, y = (x, yy, z, r, c, k = 1) => L.push([x, yy, z, r, c.map(v => v * k * Math.min(1, g * 1.2))]), S1 = [1.1, .72, .34];
  if (e) { y(EVX - 2.7, 1.6, 1.6, 5, S1); y(EVX + 2.7, 1.6, 1.6, 5, S1); y(EVX + EW / 2 + 1.2, 1.8, EVZ, 5.5, S1); y(EVX, 2, 2.2, 4, S1, .8); }
  if (sahip('fenerler')) for (const [x, z] of [[-3, 2.2], [-.05, 6.1], [-3, 6.1], [2.2, 3.4]]) y(x, 2, z, 4.6, S1, .9);
  if (sahip('kampates')) y(12.6, 1.4, -11.4, 9 + Math.sin(CF.t * 11) * .5, [1.3, .62, .22], 1.1);
  if (sahip('isikzincir')) { y(4.4, 2.4, 3.6, 5, [1, .7, .6], .8); y(-6, 2.2, 3.6, 4, [1, .7, .6], .7); } if (sahip('agacev')) y(17.4, 3.6, -14.8, 6, S1); if (sahip('sera')) y(18.3, 1.8, -3.8, 5, [.9, .9, .6], .8); if (sahip('degirmen')) y(0, 3.8, -11.9, 5, S1, .8); if (sahip('ahir')) y(-17, 1.6, -15.6, 5, S1, .7);
  return L;
}
function kameraGuncelle(dt) {
  const hy = Math.PI / 4 + CF.yon * Math.PI / 2; let d = hy - CF.yonA; CF.yonA += Math.abs(d) < .01 || az() ? d : d * Math.min(1, dt * 9);
  if (CF.uc) { const k = az() ? 1 : Math.min(1, dt * 3.5); CF.x += (CF.uc[0] - CF.x) * k; CF.z += (CF.uc[1] - CF.z) * k; if (Math.hypot(CF.uc[0] - CF.x, CF.uc[1] - CF.z) < .05) CF.uc = null; }
  else if (!CF.suruk && (Math.abs(CF.vx || 0) > .02 || Math.abs(CF.vz || 0) > .02)) { CF.x += CF.vx * dt; CF.z += CF.vz * dt; const s = Math.pow(.02, dt); CF.vx *= s; CF.vz *= s; }
  { const s = [5, 13, 20][CF.oi], k = az() ? 1 : Math.min(1, dt * 6), a = kis(CF.x, -s, s), b = kis(CF.z, -s, s); CF.x += (a - CF.x) * k; CF.z += (b - CF.z) * k; if (CF.uc) { CF.uc[0] = kis(CF.uc[0], -s, s); CF.uc[1] = kis(CF.uc[1], -s, s); } } // uzaktan bakınca ada ortada kalır
  const o = OLCEK[CF.oi], K = kamera(CF.yonA, 0, 0, 0, o), y0 = 1.2, P = [CF.x, y0, CF.z], dt3 = a => a[0] * P[0] + a[1] * P[1] + a[2] * P[2], cr = Math.round(dt3(K.r) * o) / o, cu = Math.round(dt3(K.u) * o) / o, cf = dt3(K.f);
  [K.x, K.y, K.z] = [0, 1, 2].map(i => K.r[i] * cr + K.u[i] * cu + K.f[i] * cf); CF.K = K; CF.cr = cr; CF.cu = cu;
}
const ekrana = (x, y, z) => { const K = CF.K, a = x - K.x, b = y - K.y, c = z - K.z; return [CF.T.w / 2 + (K.r[0] * a + K.r[1] * b + K.r[2] * c) * K.o, CF.T.h / 2 - (K.u[0] * a + K.u[1] * b + K.u[2] * c) * K.o]; }; // dünya → tuval pikseli
const yere = (sx, sy) => { const K = CF.K, a = (sx - CF.T.w / 2) / K.o, b = (CF.T.h / 2 - sy) / K.o, p = [0, 1, 2].map(i => [K.x, K.y, K.z][i] + K.r[i] * a + K.u[i] * b), t = p[1] / K.f[1]; return [p[0] - K.f[0] * t, p[2] - K.f[2] * t]; }; // tuval pikseli → yer düzlemi
function kare(dt) {
  const h = simdiSaat(), I = CF.isik = isikDurum(h), T = CF.T, N = CF.N; CF.t += az() ? 0 : dt; CF.yagis = hava();
  const ruya = az() ? 0 : 1; kameraGuncelle(dt); for (const a of CF.hay) hayvanGuncelle(a, dt, I.gece);
  if (CF.top && !CF.top.tut) { const p = CF.top; p.vy -= 12 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy) > 1.2 ? Math.abs(p.vy) * .5 : 0; p.vx *= .6; p.vz *= .6; } } else if (CF.top) { const k = CF.hay.find(q => q.top); if (k) { CF.top.x = k.x + Math.sin(k.yon) * .7; CF.top.z = k.z + Math.cos(k.yon) * .7; } }
  CF.hizD += ((N >= 18 ? .12 : CF.yagis ? 1.1 : .55) - CF.hizD) * dt * .25; CF.ac += CF.hizD * dt * ruya; CF.sal = Math.max(.06 * ruya, (CF.sal || 0) - dt * .06); CF.leylek = Math.max(0, (CF.leylek || 0) - dt); CF.ates = Math.max(0, (CF.ates || 0) - dt);
  oynakKur(dt);
  Object.assign(I, { t: CF.t, ruz: ruya * (CF.yagis === 'yagmur' ? 1.7 : 1), sol: kis((N - 5) / 32, 0, .6), kar: CF.yagis === 'kar' ? .46 : 0, bul: I.gece > .5 ? 0 : CF.yagis ? .45 : .22, gece: N >= 16 ? 0 : I.gece, lamba: lambalar(), orta: [0, 0, 0], yar: 32, kam: [CF.cr * CF.K.o, CF.cu * CF.K.o] });
  if (CF.yagis) { const g = CF.yagis === 'kar' ? .72 : .8, gri = krs('#9aa8bc', '#2a3150', isikDurum(h).gece); I.g1 = krs(I.g1, gri, g); I.g2 = krs(I.g2, krs(gri, '#ffffff', .25 * (1 - isikDurum(h).gece)), g); I.gr = I.gr.map(v => v * .75); I.bc = krs(gri, '#ffffff', .35 * (1 - isikDurum(h).gece)); }
  I.gp = [T.w * (.1 + .8 * I.f), T.h * (.7 + .13 * Math.sin(I.f * Math.PI)), Math.max(8, Math.min(T.w, T.h) * .055)]; if (CF.yagis) I.gp = [-9999, -9999, 8]; // yağışta güneş ve ay bulutun arkasında
  G3.ciz(CF.K, I, [...Object.keys(BOLUM).map(b => CF.mesh[b]), CF.mesh.aglar, CF.mesh.kilit, CF.mesh.ekin, CF.mesh.oynak], T);
  const oran = CF.css / 1, E = $('#cfKilit'); // yazılar: kilitli bölge tabelası ve konuşma balonu
  if (E) { if (CF.kilit) { const [cx, cz] = BOLUM[CF.kilit].c.map(v => v * KB), [x, y] = ekrana(cx, 3.9, cz), g = x > 20 && x < T.w - 20 && y > 40 && y < T.h - 30; E.hidden = !g; const gn = E.offsetWidth / 2 || 80; E.style.transform = `translate(${kis(x * oran, gn + 8, T.w * oran - gn - 62)}px,${y * oran}px) translate(-50%,-100%)`; } else E.hidden = true; }
  const B = $('#pkBalon'); if (B && CF.bal) { const b = CF.bal; if ((b.ms -= dt * 1000) < 0) { B.hidden = true; CF.bal = null; } else { const [x, y] = ekrana(b.h.x, (b.h.y || 0) + (b.y || 2.1), b.h.z); B.hidden = false; B.style.left = kis(x * oran, 60, T.w * oran - 60) + 'px'; B.style.top = Math.max(90, y * oran) + 'px'; } }
  // kendi kendine olanlar
  const say = (k, ara, f) => { if ((CF.sayac[k] = (CF.sayac[k] ?? ara * .5) - dt) < 0) { CF.sayac[k] = ara * (.7 + Math.random() * .6); f(); } };
  say('ortam', 6, ortamSes); if (h >= 5 && h < 10.5 && !CF.sabah) { CF.sabah = gunNo(); CF.sayac.ot = 1.6; } if (h >= 5 && h < 10.5 || horozSus()) say('ot', horozSus() ? 26 : 70, horozOt);
}
function dongu(ts) {
  CF.raf = requestAnimationFrame(dongu); if (!CF.T || document.hidden || !$('#tam').hidden || !$('#perde').hidden && CF.kareN > 2) { CF.son = ts; return; }
  const dt = (ts - CF.son) / 1000; if (dt < .03) return; CF.son = ts; CF.kareN = (CF.kareN || 0) + 1;
  try { kare(Math.min(.1, dt)); } catch (e) { if (G3.gl && G3.gl.isContextLost()) return; ciftlikDur(); console.error(e); cfHata(); }
}
function ciftlikDur() { if (CF.raf) cancelAnimationFrame(CF.raf); CF.raf = 0; if (CF.goz) { CF.goz.disconnect(); CF.goz = null; } CF.suruk = null; }
const cfHata = () => { const k = $('#cfKap'); if (k) k.innerHTML = '<p class="cf-yok">Bu cihaz 3B sahneyi açamadı. Çarşı, ev, görevler ve defter yine de çalışıyor.</p>'; };
function tuvalKur() {
  if (CF.gl) return CF.gl > 0; const c = CF.tuval = document.createElement('canvas'); c.id = 'pkTuval';
  try { CF.gl = G3.kur(c) ? 1 : -1; } catch (e) { console.error(e); CF.gl = -1; }
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); CF.T = null; });
  c.addEventListener('webglcontextrestored', () => { G3.P = {}; G3.kur(c); CF.mesh = {}; CF.anah = {}; CF.dyn = null; CF.T = null; if (sekme === 'ciftlik') ciz(); });
  // sürükle: gez, iki parmak: yakınlaş, dokun: etkileşim
  const P = new Map(); let bas = null, kis2 = 0;
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); sesHazir(); if (P.size === 1) { bas = { x: e.clientX, y: e.clientY, t: performance.now(), g: 0 }; CF.vx = CF.vz = 0; } else { bas = null; const [a, b] = [...P.values()]; kis2 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  c.addEventListener('pointermove', e => {
    const o = P.get(e.pointerId); if (!o || !CF.K) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; P.set(e.pointerId, [e.clientX, e.clientY]);
    if (P.size === 2) { const [a, b] = [...P.values()], m = Math.hypot(a[0] - b[0], a[1] - b[1]); if (kis2 && m / kis2 > 1.35) { yakin(1); kis2 = m; } else if (kis2 && m / kis2 < .74) { yakin(-1); kis2 = m; } return; }
    if (!bas) return; if (!bas.g && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) < 9) return; bas.g = 1; CF.suruk = 1; CF.uc = null;
    const K = CF.K, k = 1 / CF.css / K.o, a = -dx * k, b = -dy * k * 2, s = Math.sin(CF.yonA), q = Math.cos(CF.yonA), mx = K.r[0] * a + s * b, mz = K.r[2] * a + q * b; CF.x += mx; CF.z += mz; const z = Math.max(8, e.timeStamp - (bas.son || e.timeStamp - 16)) / 1000; bas.son = e.timeStamp; CF.vx = mx / z * .5; CF.vz = mz / z * .5;
  });
  const birak = e => { P.delete(e.pointerId); CF.suruk = null; if (bas && !bas.g && e.type === 'pointerup' && performance.now() - bas.t < 700) { const r = c.getBoundingClientRect(); dokun((e.clientX - r.left) / CF.css, (e.clientY - r.top) / CF.css); } if (bas && bas.g && e.timeStamp - (bas.son || 0) > 90) CF.vx = CF.vz = 0; bas = null; };
  c.addEventListener('pointerup', birak); c.addEventListener('pointercancel', birak);
  c.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaY) > 8 && performance.now() - (CF.tek || 0) > 220) { CF.tek = performance.now(); yakin(e.deltaY < 0 ? 1 : -1); } }, { passive: false });
  return CF.gl > 0;
}
const yakin = d => { CF.oi = kis(CF.oi + d, 0, OLCEK.length - 1); };
IS.cfYakin = v => yakin(+v); IS.cfDon = () => { CF.yon++; };
const git = (x, z, oi) => { CF.uc = [x, z]; if (oi != null) CF.oi = oi; };
function boyutla() {
  const k = $('#cfKap'); if (!k || CF.gl < 1) return; const W = k.clientWidth, H = k.clientHeight, dpr = devicePixelRatio || 1, p = Math.max(1, Math.round(1.55 * dpr)); if (!W || !H) return;
  const w = Math.ceil(W * dpr / p), h = Math.ceil(H * dpr / p); CF.css = p / dpr; if (CF.T && CF.T.w === w && CF.T.h === h) return;
  G3.hedefSil(CF.T); CF.tuval.width = w; CF.tuval.height = h; CF.tuval.style.width = w * CF.css + 'px'; CF.tuval.style.height = h * CF.css + 'px'; CF.T = G3.hedefYap(w, h); CF.kareN = 0;
}
function balon(h, metin, ms = 1800) { const b = $('#pkBalon'); if (!b) return; b.textContent = metin; CF.bal = { h, ms, y: { at: 3.2, inek: 2.7, geyik: 3, horoz: 2.3, leylek: 1.5 }[h.tur] || h.yy || 2 }; }

// ---------- Dokunma ----------
const SOZ = ['Bugün çözdüğün bir soru, sınavda tanıdık gelen bir sorudur.', 'Yavaş gitmek durmaktan iyidir.', 'Her yanlış, sınavda yapmayacağın bir hatadır.', 'Az ama her gün: çiftlik de böyle büyür.', 'Bir test daha, sonra çay.', 'Emek unutmaz.', 'Yorulduysan mola ver; bırakma.'];
function dokun(sx, sy) {
  if (!CF.K) return; const V = [], ekle = (x, y, z, r, on, f) => { const [a, b] = ekrana(x, y, z), m = Math.hypot(a - sx, b - sy) / Math.max(r * CF.K.o, 13 / CF.css); if (m < 1) V.push([m - on, f]); }, var_ = k => sahip(k) && CF.bolum.has(ESYAK[k].b);
  for (const h of CF.hay) ekle(h.x, ({ at: 1.5, inek: 1.2, geyik: 1.3, koyun: .9 }[h.tur] || .6) * (h.boy || 1), h.z, { at: 1.5, inek: 1.4 }[h.tur] || .9, 2, () => hayvanDokun(h)); if (var_('ari')) ekle(19, 1.2, 10.2, 1.7, 1.5, () => hayvanDokun({ tur: 'ari', grup: 'ari', x: 19, z: 10.2, t: 0 }));
  agVar().forEach(i => { const [x, y, z] = AGLAR[i][1]; ekle(x, y, z, 1, 1.6, () => agSupur(i)); });
  if (!cfGun().sur.pir) ekle(CF.pir[0], .7, CF.pir[1], 1, 2.2, pirAl);
  for (const e of ESYA) if (var_(e.k) && ESD[e.k]) { const y = e.k === 'balon' ? [CF.bx, CF.by + 1, CF.bz] : e.y; ekle(...y, e.r, 1, () => ESD[e.k](e)); }
  ekle(.35, 1.1, 6, .9, 1.4, () => IS.cfGorev()); for (const b of CF.bolum) for (const q of CF.kayit[b] || []) ekle(q.x, q.tur === 'agac' ? 2.4 * q.s + yerY(q.x, q.z) : .8, q.z, q.tur === 'agac' ? 1.5 * q.s : .8, .4, () => bitkiDokun(q));
  if (evSeviye('baca') >= 7 && evSeviye('baca') <= 8) { const [x, y, z] = bacaYer(); ekle(x, y + .8, z, 1, 1.3, () => { CF.leylek = 1.4; hayvanSes('leylek'); balon({ x, y, z, tur: 'leylek' }, SES_AD.leylek); }); }
  ekle(EVX, 2, EVZ + 1, 3.3, .6, () => { cinla(); IS.cfEv(); }); ekle(EVX, 4.6, EVZ, 3, .5, () => { cinla(); IS.cfEv(); });
  V.sort((a, b) => a[0] - b[0]); if (V.length && V[0][0] < -.9) return V[0][1]();
  const [x, z] = yere(sx, sy); if (x > TARLA.x0 && x < TARLA.x1 && z > TARLA.z0 && z < TARLA.z1) return hasat(x, z);
  if (V.length) return V[0][1](); if (CF.bolum.has('golet') && golUz(x, z) < 1) { sac(x, 0, z, 9, ['damla'], { b: .3 }); hisirt(.3, 1400, .1); return; }
  if (CF.kilit) { const [a, b] = BOLUM[CF.kilit].c; if (Math.abs(x - a * KB) < 7 && Math.abs(z - b * KB) < 7) return IS.cfKilit(); }
  parca(x, .2, z, 'toz', { b: .5, omur: .4, vy: .6 });
}
function hayvanDokun(h) {
  if (h.tur === 'horoz') return horozDokun(h);
  const g = h.grup, T = g && TUR[g], d = T && urunDurum(g); h.uyku = false; h.sevin = 1.6;
  if (d === 'hazir') { cfGun().bes[g] = -1; S.ev.kaz = (S.ev.kaz || 0) + T.em; saydir('urun'); evYaz(); cinla(); sac(h.x, 1.4, h.z, 6, ['yildiz', 'pirilti'], { b: .45 }); balon(h, `+${T.em} Emek · ${T.u}`); hudCiz(); return; }
  if (d === 'ac' && (S.ev.yem || 0) >= T.yem) { S.ev.yem -= T.yem; cfGun().bes[g] = Date.now(); saydir('besle'); evYaz(); hayvanSes(h.tur); balon(h, 'Nam nam nam'); CF.hay.filter(q => q.grup === g).forEach(q => { q.d = 'ye'; q.t2 = 5; }); sac(h.x, .6, h.z, 5, ['yapr'], { c: '#f2c84b', b: .25 }); hudCiz(); return; }
  hayvanSes(h.tur); saydir('sev'); kalpler(h, 3); balon(h, d === 'ac' && Math.random() < .5 ? (olgun() ? 'Acıktım, tarladan başak topla!' : 'Soru çözersen başak büyür!') : SES_AD[h.tur]);
  if (h.tur === 'kopek' && !CF.top && !az()) { const a = Math.random() * 6.28; CF.top = { x: h.x, y: 1, z: h.z, vx: Math.cos(a) * 1.5, vy: 6, vz: Math.sin(a) * .8 }; const q = [kis(h.x + (Math.random() - .5) * 7, -5.8, 3), kis(4 + Math.random() * 2, 3.7, 6)]; CF.top.vx = (q[0] - h.x) / 1.3; CF.top.vz = (q[1] - h.z) / 1.3; h.ex = h.x; h.ez = h.z; h.top = 1; }
}
function hasat(x, z, hepsi) {
  let n = 0; const y0 = CF.ekin.some(v => v); EKY.forEach(([a, b], i) => { if (CF.ekin[i] && (hepsi || Math.abs(a - x) < 2.1 && Math.abs(b - z) < 2.4)) { CF.ekin[i] = 0; n++; if (n < 26) for (let j = 0; j < 2; j++) parca(a + (Math.random() - .5), 1, b + (Math.random() - .5), 'basak', { vy: 3 + Math.random() * 2, vx: (Math.random() - .5) * 2, g: 7, b: .7, omur: .9 }); } });
  if (!n) { hisirt(.12, 1800, .06); balon({ x, z, yy: 1.6 }, y0 ? 'Sarı başaklara dokun' : 'Çözdüğün her soru bir başak olgunlaştırır'); return 0; }
  S.ev.hasat = (S.ev.hasat || 0) + n; S.ev.yem = (S.ev.yem || 0) + n; saydir('hasat', n); evYaz(); hisirt(.28, 3200, .16); cinla(); balon({ x, z, yy: 2 }, `+${n} başak`); if (!CF.ekin.some(v => v)) ekinDoldur(); ekinKur(); hudCiz(); return n;
}
function agSupur(i) {
  const [x, y, z] = AGLAR[i][1]; cfGun().ag.push(i); saydir('ag'); evYaz(); hisirt(.3, 1200, .14); for (let j = 0; j < 8; j++) parca(x + (Math.random() - .5), y + (Math.random() - .5), z + .3, 'toz', { vx: (Math.random() - .5) * 2, vy: Math.random(), g: 1.5, b: .3, omur: .9, c: '#e8edf5' });
  sahneKur(); const k = agVar().length; if (!k) bildir('Bugünlük bütün ağları süpürdün! Kalıcı onarım için birkaç soru çöz.', 4500); else balon({ x, y: y - 1.6, z }, `Süpürüldü, ${k} kaldı`, 1300); hudCiz();
}
function pirAl() { const g = cfGun(), y = zar('pir' + gunNo())() < .5; g.sur.pir = 1; if (y) S.ev.yem = (S.ev.yem || 0) + 5; else S.ev.kaz = (S.ev.kaz || 0) + 3; evYaz(); zafer(); sac(CF.pir[0], .6, CF.pir[1], 14, ['yildiz', 'pirilti']); bildir(y ? 'Günün pırıltısını buldun: +5 başak!' : 'Günün pırıltısını buldun: +3 Emek!', 3500); hudCiz(); }
function bitkiDokun(q) { hisirt(.35, 2400, .1); saydir('agac'); for (let j = 0; j < 9; j++) parca(q.x + (Math.random() - .5) * 2.2 * q.s, (q.tur === 'agac' ? 2.6 * q.s : 1) + yerY(q.x, q.z), q.z + (Math.random() - .5) * 2.2 * q.s, 'yapr', { vx: (Math.random() - .5) * 1.5, vy: Math.random(), vz: (Math.random() - .5), g: 1.8, b: .32, omur: 1.7, c: q.c || '#ff9dbb', kip: KIP.hayal }); if (q.id) balon({ x: q.x, z: q.z, yy: q.id && BITKI[q.id].tur === 'agac' ? 3.2 : 1.8 }, BITKI[q.id].ad); }
// Yapılara dokununca olanlar
const gunluk = (k, f, tekrar) => { const g = cfGun(); if (g.sur[k]) return tekrar && tekrar(); g.sur[k] = 1; f(); evYaz(); hudCiz(); };
const noktaBal = (e, m, ms = 3600) => balon({ x: e.y[0], z: e.y[2], yy: e.y[1] + 1.2 }, m, ms);
const ESD = {
  kumes: e => { hayvanSes('tavuk'); noktaBal(e, 'Gıt gıt gıdak!', 1500); sac(e.y[0], 1.4, e.y[2] + 1, 5, ['tuy'], { b: .35, g: 1 }); }, korkuluk: () => { hisirt(); const a = Object.keys(IPUCU); IS.cfIpucu(a[Math.floor(Math.random() * a.length)]); },
  kulube: () => { const h = CF.hay.find(q => q.tur === 'kopek'); if (h) hayvanDokun(h); }, fenerler: e => { cinla(); noktaBal(e, CF.isik.gece > .3 ? 'Avlu ışıl ışıl' : 'Akşam olunca yanacak', 1800); },
  kuyu: e => { hisirt(.4, 900, .16); sac(e.y[0], 1.2, e.y[2], 8, ['damla'], { b: .32 }); gunluk('kuyu', () => { S.ev.yem = (S.ev.yem || 0) + 2; noktaBal(e, '+2 başak: tarlayı suladın', 2400); }, () => noktaBal(e, 'Bugünlük suladın', 1500)); },
  iskele: e => { hisirt(.35, 1300, .14); sac(-13.4, 0, 14.4, 12, ['damla'], { b: .32 }); noktaBal(e, 'Şıp! Balık zıpladı', 1600); }, ambar: e => { calNota(['square', 110, 90, .2, 0, .06]); noktaBal(e, `Ambarda ${S.ev.yem || 0} başak var`, 2200); },
  salincak: () => { CF.sal = .75; calNota(['triangle', 500, 700, .3, 0, .06], ['triangle', 700, 480, .3, .35, .06]); }, degirmen: () => { CF.hizD = 5; hisirt(.7, 500, .16); }, piknik: e => { noktaBal(e, 'Bir test daha, sonra mola!', 2400); cinla(); },
  cesme: e => { hisirt(.4, 1700, .1); noktaBal(e, SOZ[gunNo() % SOZ.length], 5200); }, havuc: e => { hisirt(.2); noktaBal(e, 'Lahanalar büyüyor', 1600); }, sera: e => gunluk('sera', () => { S.ev.yem = (S.ev.yem || 0) + 3; cinla(); noktaBal(e, '+3 başaklık sebze', 2200); }, () => noktaBal(e, 'Yarın yine olgunlaşacak', 1600)),
  ahir: () => { const h = CF.hay.find(q => q.tur === 'at'); if (h) { hayvanSes('at'); h.sevin = 1.5; } }, isikzincir: () => cinla(), traktor: e => { calNota(...[0, .12, .24, .36, .48].map(s => ['sawtooth', 70, 62, .1, s, .12, 0, 700])); for (let i = 0; i < 6; i++) parca(5.6, 2, 20, 'duman', { vy: 1 + i * .2, b: .6, bb: .5, omur: 1.6, kip: KIP.hayal }); if (!hasat(0, 15, true)) noktaBal(e, 'Toplanacak başak yok', 1700); },
  kampates: () => { CF.ates = 40; hisirt(.5, 700, .14); sac(12.6, .8, -11.4, 12, ['duz1'], { c: '#ffb63d', b: .16, g: -1 }); }, cadir: e => noktaBal(e, CF.isik.gece > .5 ? 'Horrr…' : 'Gece kampı için hazır', 1800), kupa: () => { zafer(); IS.cfDefter(); },
  teleskop: e => noktaBal(e, CF.isik.gece > .5 ? 'Bir yıldız kaydı, dilek tut!' : 'Gündüz bulut izliyoruz', 2400), balon: e => { CF.balonR = !CF.balonR; cinla(); sac(CF.bx, CF.by + 2, CF.bz, 10, ['kalp', 'yildiz']); }, agacev: e => { hayvanSes('baykus'); noktaBal(e, 'Tık tık! Kim o?', 1700); }
};

// ---------- Görevler ----------
const GOREV = {
  soru10: ['Bugün 10 soru çöz', 'soru', 10, 8], soru20: ['Bugün 20 soru çöz', 'soru', 20, 14], dogru: ['8 doğru cevap ver', 'd', 8, 8],
  par: ['5 paragraf sorusu çöz', 'par', 5, 8], cum: ['5 cümle ve anlatım sorusu çöz', 'cum', 5, 8], kel: ['8 sözcük bilgisi sorusu çöz', 'kel', 8, 8], soz: ['Bir mantık bulmacası çöz (4 soru)', 'soz', 4, 8], odak: ['25 dakika odaklan', 'dk', 25, 8], hat: ['Hatırla bölümünden bir test bitir', 'hat', 1, 8],
  hasat: ['Tarladan 10 başak topla', 'hasat', 10, 4], besle: ['Bir hayvan grubunu besle', 'besle', 1, 4], sev: ['3 kez hayvan sev', 'sev', 3, 3], agac: ['Üç ağaç ya da çiçek salla', 'agac', 3, 3]
};
const gunGorev = () => { const r = zar('gorev' + gunNo()); return [r.sec(['soru10', 'soru20', 'dogru']), r.sec(['par', 'cum', 'kel', 'soz', 'odak', 'hat']), r.sec(['hasat', 'besle', 'sev', 'agac'])]; };
function gunVeri() {
  const g = gunNo(), v = { soru: 0, d: 0, par: 0, cum: 0, kel: 0, soz: 0, dk: 0, hat: 0, ...cfGun().say };
  for (const t of Object.values(S.test)) if (gunNo(new Date(t.t)) === g) { v.soru += t.d + t.y; v.d += t.d; if (t.tur === 'hat') v.hat++; for (const k in t.k || {}) v[k] = (v[k] || 0) + t.k[k][1]; }
  for (const o of Object.values(S.odak)) if (gunNo(new Date(o.t)) === g) v.dk += o.dk; return v;
}
const gorevAlinir = () => { const v = gunVeri(), g = cfGun().gor; return gunGorev().filter(k => !g[k] && (v[GOREV[k][1]] || 0) >= GOREV[k][2]).length; };
IS.cfOdul = k => { const g = cfGun(), G = GOREV[k]; if (!G || g.gor[k] || (gunVeri()[G[1]] || 0) < G[2]) return; g.gor[k] = 1; let e = G[3]; const hepsi = gunGorev().every(q => g.gor[q]); if (hepsi) e += 10; S.ev.kaz = (S.ev.kaz || 0) + e; evYaz(); zafer(); bildir(hepsi ? `Bütün görevler tamam! +${e} Emek` : `+${e} Emek`, 2800); hudCiz(); IS.cfGorev(); };

// ---------- Ekran ----------
const sureMetin = sn => { const dk = Math.round(sn / 60), h = Math.floor(dk / 60); return h ? `${h} sa ${dk % 60} dk` : `${dk} dk`; };
function svBilgi(n = toplamSoru()) { const L = cfSeviye(n), a = svEsik(L), b = svEsik(L + 1); return { L, n, ic: n - a, top: b - a, kal: b - n, ac: svAcilan(L + 1) }; }
function hudCiz() {
  const s = svBilgi(), g = $('#cfHud'); if (!g) return; const N = CF.N, al2 = gorevAlinir(), o = olgun(), alb = ESYA.filter(e => !sahip(e.k) && e.sv <= s.L && e.f <= bakiye()).length;
  g.innerHTML = `<div class="cf-sol"><button type="button" class="pk-tabela" data-is="ciftlikAdi" aria-label="${esc(ciftlikAd())}, adını değiştir">${esc(ciftlikAd())}</button>
    <button type="button" class="cf-sv" data-is="cfSeviye" aria-label="Seviye ${s.L}. Sonraki seviyeye ${s.kal} soru kaldı"><b class="sayi">${s.L}</b><span><i class="cf-svb"><i style="width:${yuzde(s.ic, s.top)}%"></i></i><small>${s.kal} soru sonra ${esc(s.ac[0] || 'yeni seviye')}</small></span></button></div>
    <div class="cf-sag"><span class="pk-hap" title="Emek Puanı">${PARA}<b class="sayi">${bakiye()}</b></span><span class="pk-hap" title="Başak">${pxIkon('yem', 'pk-ik')}<b class="sayi">${S.ev.yem || 0}</b></span></div>`;
  const u = $('#cfUyari'); u.hidden = N < 3; if (N >= 3) u.innerHTML = `${pxIkon('supurge', 'pk-ik')}<span><b>${bakimMetin(N)}</b> ${Math.ceil(Math.max(2, (N - 2) * 2) / 5) * 5} soru çözersen toparlanır.</span>`;
  const r = (k, n) => { const e = $(`#cfAlt [data-is=${k}] em`); if (e) { e.hidden = !n; e.textContent = n > 99 ? '99+' : n; } }; r('cfGorev', al2); r('cfCarsi', alb); const t = $('#cfTopla'); if (t) { t.hidden = !o; t.innerHTML = `${pxIkon('yem', 'pk-ik')}${o} olgun başak`; }
  const c = $('#pkTuval'); if (c) c.setAttribute('aria-label', `${ciftlikAd()}, seviye ${s.L}. ${dilimAd(simdiSaat())}. ${CF.hay.length} hayvan, ${CF.bolum ? CF.bolum.size : 3} bölüm. ${bakimMetin(N) || 'Çiftlik bakımlı.'}`);
}
function ekranCiftlik() {
  if (S.ev.hasat == null) S.ev.hasat = Math.max(0, toplamSoru() - EKY.length); // ilk gelişte tarla en çok bir hasatlık dolu başlar
  CF.N = bakimsiz(); const ok = tuvalKur(), kap = $('#cfKap');
  if (!kap) {
    $('#ekran').innerHTML = `<div class="cf" id="cf"><div class="cf-kap" id="cfKap"></div><button type="button" class="cf-kilit" id="cfKilit" data-is="cfKilit" hidden></button><p id="pkBalon" class="pk-balon" aria-live="polite" hidden></p>
      <div class="cf-hud" id="cfHud"></div><button type="button" class="cf-uyari" id="cfUyari" data-is="cfBakim" hidden></button>
      <div class="cf-yan"><button type="button" id="cfSes" data-is="cfSes"></button><button type="button" data-is="cfDon" aria-label="Çiftliği döndür">${pxIkon('dondur')}</button><button type="button" data-is="cfYakin" data-v="1" aria-label="Yaklaş">${pxIkon('arti')}</button><button type="button" data-is="cfYakin" data-v="-1" aria-label="Uzaklaş">${pxIkon('eksi')}</button></div>
      <div class="cf-dip"><div class="cf-orta"><button type="button" class="pk-dug cf-coz" data-is="cfCoz"></button><button type="button" class="pk-hap cf-topla" id="cfTopla" data-is="cfTarla" hidden></button></div>
      <div class="cf-alt" id="cfAlt">${[['cfCarsi', 'carsi', 'Çarşı'], ['cfEv', 'ev', 'Ev'], ['cfGorev', 'gorev', 'Görevler'], ['cfDefter', 'grafik', 'Defter']].map(([i, p, a]) => `<button type="button" data-is="${i}">${pxIkon(p)}<span>${a}</span><em hidden></em></button>`).join('')}</div></div></div>`;
    if (ok) $('#cfKap').appendChild(CF.tuval); else cfHata(); sesDugme();
  }
  $('.cf-coz').textContent = S.aktif.test ? 'Teste devam et' : 'Soru çöz, çiftliği büyüt';
  if (ok) { ekinDoldur(); hayvanKur(); const r = zar('piril' + gunNo()), ay = [[4.4, 5.6], [-5.6, 5.4], [7.6, 5.8], [-6.2, 8.4], [6.4, 17], [9, 4.9], [-5.2, 4.6]]; CF.pir = r.sec(ay); G3.gl.isContextLost() || sahneKur(); boyutla(); if (!CF.goz) { CF.goz = new ResizeObserver(boyutla); CF.goz.observe($('#cfKap')); } if (!CF.raf) { CF.son = performance.now(); CF.kareN = 0; CF.raf = requestAnimationFrame(dongu); } }
  const kb = sonrakiBolum(), E = $('#cfKilit'); if (kb && E) E.innerHTML = `${pxIkon('kilit', 'pk-ik')}<span>${esc(BOLUM[kb].ad)}<small>${svEsik(BOLUM[kb].sv) - toplamSoru()} soru sonra</small></span>`;
  hudCiz(); gelis();
}
// Son gelişten bu yana neler değişti: yeni seviye, olgunlaşan başak, onarılan yerler
function gelis() {
  let o = {}; try { o = JSON.parse(localStorage.getItem('fidan-cf-gor')) || {}; } catch (e) { /* ilk geliş */ } const s = svBilgi(), y = { n: s.n, L: s.L, N: CF.N };
  if (o.n === y.n && o.N === y.N && o.L === y.L) return; try { localStorage.setItem('fidan-cf-gor', JSON.stringify(y)); } catch (e) { /* önemsiz */ }
  if (o.n == null) { if ($('#perde').hidden) yaprakAc(`<h2 class="pk-baslik">${pxIkon('ev', 'pk-ik')}Çiftliğin yeni hâli</h2>${filizBalon('mutlu', `<b class="giris">Burası artık senin adan!</b><p>Çözdüğün her soru tarlada bir başak olgunlaştırır ve çiftliği seviye atlatır. Yeni bölümler, hayvanlar ve yapılar böyle açılır.</p>`)}
    <ul class="cf-liste"><li>${pxIkon('yem', 'pk-ik')}<span>Sarı başaklara dokunup topla, hayvanlarını besle, ürünlerini Emek'e çevir.</span></li><li>${pxIkon('carsi', 'pk-ik')}<span>Çarşıdan köpek, kedi, ağıl, değirmen al.</span></li><li>${pxIkon('supurge', 'pk-ik')}<span>Üç gün soru çözmezsen örümcek ağları başlar. Çözdükçe her yer toparlanır.</span></li></ul>
    <button type="button" class="pk-dug buyuk" data-is="kapat">Çiftliği gez</button>`); return; }
  if (y.L > o.L) { const yb = Object.values(BOLUM).find(b => b.sv > o.L && b.sv <= y.L), ac = []; for (let L = o.L + 1; L <= y.L; L++) ac.push(...svAcilan(L)); zafer(); if (yb) git(yb.c[0] * KB, yb.c[1] * KB, 0);
    if ($('#perde').hidden) yaprakAc(`<h2 class="pk-baslik">${pxIkon('yildiz', 'pk-ik')}Seviye ${y.L}!</h2>${filizBalon('mutlu', `<b class="giris">Çiftliğin büyüdü!</b><p>${y.n - o.n} soruyla buraya geldin.</p>`)}${ac.length ? `<p><b>Açılanlar</b></p><ul class="cf-liste">${ac.map(a => `<li>${pxIkon('yildiz', 'pk-ik')}<span>${esc(a)}</span></li>`).join('')}</ul>` : ''}<button type="button" class="pk-dug buyuk" data-is="cfCarsi">Çarşıya bak</button><button type="button" class="yan" data-is="kapat">Çiftliğe dön</button>`); return; }
  if (o.N >= 3 && y.N < o.N) { zafer(); sac(EVX, 3, 1, 16, ['yildiz', 'pirilti']); bildir(y.N < 3 ? 'Eline sağlık! Ağlar gitti, çiftlik yine pırıl pırıl.' : 'Çiftlik toparlanıyor. Birkaç soru daha, eskisi gibi olacak.', 5000); }
  else if (y.n > o.n) bildir(`${y.n - o.n} yeni başak olgunlaştı. Tarladan topla!`, 3600);
}
IS.cfCoz = () => S.aktif.test ? IS.devam() : IS.basla();
IS.cfKilit = () => { if (!CF.kilit) return; const b = BOLUM[CF.kilit], k = svEsik(b.sv) - toplamSoru(); yaprakAc(`<h2 class="pk-baslik">${pxIkon('kilit', 'pk-ik')}${esc(b.ad)}</h2><p>Bu bölüm <b>${b.sv}. seviyede</b> adana ekleniyor. ${k} soru kaldı.</p><div class="pk-bar"><i style="width:${yuzde(toplamSoru(), svEsik(b.sv))}%"></i></div><p class="soluk">Gelince alabileceklerin: ${esc(ESYA.filter(e => e.b === CF.kilit).map(e => e.ad).join(', '))}.</p><button type="button" class="pk-dug buyuk" data-is="cfKilitCoz">Soru çöz</button><button type="button" class="yan" data-is="kapat">Kapat</button>`); };
IS.cfKilitCoz = () => { yaprakKapat(); IS.cfCoz(); };
IS.cfTarla = () => { git(0, 14.5, 1); if (sahip('traktor')) return ESD.traktor(ESYAK.traktor); bildir('Sarı başaklara dokunarak topla.', 2400); };
IS.cfIpucu = a => yaprakAc(`<h2 class="pk-baslik">Korkuluğun fısıltısı</h2>${filizBalon('dusun', `<b class="giris">${esc(a)}</b><p>${esc(IPUCU[a])}</p>`)}${calisilir(a) ? `<button type="button" class="pk-dug buyuk" data-is="cfCalis" data-v="${esc(a)}">Bu konuyu çalış</button>` : ''}<button type="button" class="yan" data-is="kapat">Kapat</button>`);
IS.cfCalis = a => { yaprakKapat(); IS.calis(a); };
IS.cfBakim = () => { const N = CF.N; yaprakAc(`<h2 class="pk-baslik">${pxIkon('supurge', 'pk-ik')}Çiftlik seni özledi</h2>${filizBalon('sefkat', `<b class="giris">${bakimMetin(N)}</b><p>Hiçbir şey kaybolmadı. Çözdüğün her iki soru bir günlük yıpranmayı onarır.</p>`)}<ul class="cf-liste">${BAKIM.slice(1).map(([g, m]) => `<li class="${N >= g ? 'on' : ''}"><b class="sayi">${g}</b><span>gün: ${m}</span></li>`).join('')}</ul>${tatilHtml()}<p class="soluk kucuk">Dinlenme günlerin sayılmaz. Ağlara dokunarak süpürebilirsin ama ertesi gün yine örülürler.</p><button type="button" class="pk-dug buyuk" data-is="cfKilitCoz">Soru çöz ve onar</button><button type="button" class="yan" data-is="kapat">Kapat</button>`); };
IS.cfSeviye = () => { const s = svBilgi(), sira = []; for (let L = s.L + 1; L <= 18 && sira.length < 5; L++) { const a = svAcilan(L); if (a.length) sira.push([L, a]); }
  yaprakAc(`<h2 class="pk-baslik">${pxIkon('yildiz', 'pk-ik')}Seviye ${s.L}</h2><p>Toplam <b>${s.n}</b> soru çözdün. Sonraki seviyeye <b>${s.kal}</b> soru var.</p><div class="pk-bar" role="img" aria-label="${s.ic}/${s.top}"><i style="width:${yuzde(s.ic, s.top)}%"></i></div>${sira.length ? `<p><b>Yolda olanlar</b></p><ul class="cf-liste">${sira.map(([L, a]) => `<li><b class="sayi">${L}</b><span>${esc(a.join(', '))}<small>${svEsik(L) - s.n} soru sonra</small></span></li>`).join('')}</ul>` : '<p>Bütün bölümleri açtın! Seviyen yine de yükselmeye devam eder.</p>'}<button type="button" class="pk-dug buyuk" data-is="cfKilitCoz">Soru çöz</button><button type="button" class="yan" data-is="kapat">Kapat</button>`); };
IS.cfGorev = () => { const v = gunVeri(), g = cfGun(), L = gunGorev(), o = olgun(), ac = Object.keys(TUR).filter(t => sahip(TUR[t].e) && urunDurum(t) === 'ac'), hz = Object.keys(TUR).filter(t => sahip(TUR[t].e) && urunDurum(t) === 'hazir');
  yaprakAc(`<h2 class="pk-baslik">${pxIkon('gorev', 'pk-ik')}Bugünün görevleri</h2><div class="cf-gor">${L.map(k => { const [a, t, h, e] = GOREV[k], n = Math.min(h, v[t] || 0), b = g.gor[k]; return `<div class="${b ? 'bitti' : ''}"><span><b>${a}</b><i class="pk-bar"><i style="width:${yuzde(n, h)}%"></i></i><small>${n}/${h}</small></span>${b ? `<em>${pxIkon('dogru', 'pk-ik')}Alındı</em>` : `<button type="button" class="pk-dug" data-is="cfOdul" data-v="${k}" ${n < h ? 'disabled' : ''}>+${e} ${PARA}</button>`}</div>`; }).join('')}</div><p class="soluk kucuk">Üçünü de tamamlarsan fazladan 10 Emek. Görevler her gece yenilenir.</p>
  <h3 class="pk-h3">Hayvan bakımı</h3><p class="soluk">${S.ev.yem || 0} başağın var${o ? `, tarlada ${o} tane olgun` : ''}. ${ac.length ? `Aç olanlar: ${ac.map(t => TUR[t].ad.toLocaleLowerCase('tr')).join(', ')}.` : 'Bugün herkes doydu.'}</p><div class="iki"><button type="button" class="pk-dug" data-is="cfHepsiTopla" ${o ? '' : 'disabled'}>Başakları topla</button>${hz.length ? '<button type="button" class="pk-dug" data-is="cfHepsiAl">Ürünleri al</button>' : `<button type="button" class="pk-dug" data-is="cfHepsiBesle" ${ac.some(t => TUR[t].yem <= (S.ev.yem || 0)) ? '' : 'disabled'}>Açları besle</button>`}</div><button type="button" class="yan" data-is="kapat">Kapat</button>`); };
IS.cfHepsiTopla = () => { const n = Math.min(olgun(), 200); S.ev.hasat = (S.ev.hasat || 0) + n; S.ev.yem = (S.ev.yem || 0) + n; saydir('hasat', n); evYaz(); hisirt(); if (CF.gl > 0) { ekinDoldur(); ekinKur(); } hudCiz(); IS.cfGorev(); };
IS.cfHepsiBesle = () => { const g = cfGun(); for (const t of Object.keys(TUR)) if (sahip(TUR[t].e) && urunDurum(t) === 'ac' && S.ev.yem >= TUR[t].yem) { S.ev.yem -= TUR[t].yem; g.bes[t] = Date.now(); saydir('besle'); } evYaz(); cinla(); hudCiz(); IS.cfGorev(); setTimeout(() => { if ($('.cf-gor')) IS.cfGorev(); }, 6200); };
IS.cfHepsiAl = () => { const g = cfGun(); let e = 0; for (const t of Object.keys(TUR)) if (sahip(TUR[t].e) && urunDurum(t) === 'hazir') { g.bes[t] = -1; e += TUR[t].em; saydir('urun'); } S.ev.kaz = (S.ev.kaz || 0) + e; evYaz(); zafer(); hudCiz(); bildir(`Ürünlerden +${e} Emek`, 2400); IS.cfGorev(); };
IS.cfDefter = () => { yaprakAc(`${defterHtml()}<button type="button" class="yan" data-is="kapat">Kapat</button>`); defterSonra(); };

// ---- Çarşı ----
let carsiTur = 'h';
const HRES = { kumes: 'tavuk', kulube: 'kopek', agil: 'koyun', suru: 'koyun', camur: 'domuz', ahir: 'at' };
const esyaResim = e => G3.resim('e:' + e.k, () => { const h = HRES[e.k] || e.k; if (e.tur === 'h' && HAYVAN[h]) { dY(.35); HAYVAN[h]({ t: 1, f: .5, e: 0, no: 0, goz: 1, sevin: h === 'tavus' ? 1 : 0 }); } else if (e.k === 'balon') { balonKur(['#f2566a', '#fff3d6', '#f7b13d']); kutu(0, -1.9, 0, 1.2, .85, 1.2, '#b98450', 'orgu'); } else if (YAPI[e.k]) YAPI[e.k](); if (e.k === 'degirmen') al(() => { it(0, 6.2, -12.62); dZ(.5); for (let i = 0; i < 4; i++) al(() => { dZ(i * Math.PI / 2); kutu(0, .1, 0, .13, 3.3, .1, '#7a4f2f'); for (let j = 0; j < 5; j++) kutu(.42, .65 + j * .52, 0, .74, .46, .06, '#fdf8ee'); }); }); }, 64, 56, { enb: 24 });
IS.cfCarsi = v => {
  if (typeof v === 'string') carsiTur = v; const L = cfSeviye(), b = bakiye(), n = toplamSoru(), liste = ESYA.filter(e => e.tur === carsiTur && e.f), y = !$('#perde').hidden && $('.cf-carsi') ? $('#yaprak').scrollTop : 0;
  const kart = e => { const v2 = sahip(e.k), ac = e.sv <= L, r = CF.gl > 0 ? esyaResim(e) : ''; return `<div class="cf-kart ${v2 ? 'var' : ac ? '' : 'kapali'}">${r ? `<img src="${r}" width="96" height="84" alt="">` : pxIkon('ev', 'pk-ik2')}<b>${esc(e.ad)}</b><span>${esc(e.s)}</span>${v2 ? `<button type="button" class="pk-dug yesil" data-is="cfGit" data-v="${e.k}">Senin, göster</button>` : ac ? `<button type="button" class="pk-dug ${b < e.f ? 'az' : ''}" data-is="cfAl" data-v="${e.k}">${b < e.f ? `${e.f - b} eksik` : 'Al'} ${PARA}<b class="sayi">${e.f}</b></button>` : `<p class="cf-kil">${pxIkon('kilit', 'pk-ik')}Seviye ${e.sv}<small>${svEsik(e.sv) - n} soru sonra</small></p>`}</div>`; };
  yaprakAc(`<div class="cf-cbas"><h2 class="pk-baslik">${pxIkon('carsi', 'pk-ik')}Çarşı</h2><span class="pk-hap">${PARA}<b class="sayi">${b}</b></span></div><div class="sec cf-carsi">${[['h', 'Hayvanlar'], ['y', 'Yapılar'], ['s', 'Süsler']].map(([k, a]) => `<button type="button" data-is="cfCarsi" data-v="${k}" aria-pressed="${k === carsiTur}">${a}</button>`).join('')}</div><div class="cf-kartlar">${liste.sort((p, q) => sahip(p.k) - sahip(q.k) || p.sv - q.sv).map(kart).join('')}</div><button type="button" class="yan" data-is="kapat">Kapat</button>`); $('#yaprak').scrollTop = y;
};
IS.cfAl = k => {
  const e = ESYAK[k]; if (!e || sahip(k) || e.sv > cfSeviye()) return; if (bakiye() < e.f) return bildir(`${e.f - bakiye()} Emek daha gerekiyor. 10 soruluk bir test ortalama 25–35 Emek getirir.`, 4200);
  S.ev.al = { ...S.ev.al, [k]: e.f }; evYaz(); yaprakKapat(); ciz(); zafer(); IS.cfGit(k); sac(e.y[0], e.y[1] + .5, e.y[2], 22, ['yildiz', 'pirilti', 'kalp']); bildir(`${e.ad} artık çiftliğinde!`, 3800);
};
IS.cfGit = k => { yaprakKapat(); const e = ESYAK[k]; if (e.k === 'balon') return git(CF.bx || 0, CF.bz || 0, 0); git(e.y[0], e.y[2] + (e.y[1] > 3 ? -2 : 0), e.r > 2 ? 1 : 2); };

// ---- Ev ----
const evResim = (p, k) => { const P = { ...S.ev.p, [p]: k }; return G3.resim(`v:${p}:${JSON.stringify(P)}`, () => {
  if (p === 'cit') { citCek(k, -3.2, 0, 1.6, 0); citCek(k, 1.6, 0, 1.6, -3.2); if (k === 11) kemer(-.8, 1.4); return; }
  if (p === 'yol') { const [c, d] = YOLM[k]; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = -2.25 + i * .5, z = -2.25 + j * .5, y = Math.abs(x + z * .15) < 1.05 && (k !== 2 || hs(i, j, 74) < .7); kutu(x, -.3, z, .5, .3, .5, '#b07c4e', 'toprak', { ust: y ? c : (i + j) % 3 ? '#84cc5a' : '#78c04f', ustd: y ? d : 'cim' }); } if (k === 7 || k === 11) for (const s of [-1, 1]) for (let z = -1.8; z < 2; z += .9) res(s * 1.35, 0, z, .5, .6, s > 0 ? 'lale' : 'papatya'); if (k >= 10) for (const s of [-1, 1]) fener(s * 1.5, 1.4, 1.2); if (k === 11) kemer(0, -.6); return; }
  evKur(P, 0); }, 108, 100, {}); };
function evKart(e) {
  const L = evSeviye(e.k), son = L >= 11, f = son ? 0 : evFiyat(e.k, L + 1), b = bakiye();
  return `<div class="pk-kart"><div class="pk-kbas">${pxIkon(e.ikon, 'pk-ik')}<div><b>${e.ad}</b><span>${esc(e.k12[L])}</span></div></div><div class="pk-pip" role="img" aria-label="Kademe ${L + 1}/12">${Array.from({ length: 12 }, (_, i) => `<i class="${i <= L ? 'on' : ''}"></i>`).join('')}</div>${son ? '<span class="pk-tamam">Son kademe!</span>' : `<button type="button" class="pk-dug ${b < f ? 'az' : ''}" data-is="evBak" data-v="${e.k}">Yükselt ${PARA}<b class="sayi">${f}</b></button>`}</div>`;
}
IS.cfEv = () => yaprakAc(`<div class="cf-cbas"><h2 class="pk-baslik">${pxIkon('ev', 'pk-ik')}Çiftlik evi</h2><span class="pk-hap">${PARA}<b class="sayi">${bakiye()}</b></span></div><p class="soluk">Sekiz parça, her birinin 12 kademesi var. Emek Puanı testlerden, görevlerden ve hayvan ürünlerinden gelir.</p><div class="pk-parcalar">${EV.map(evKart).join('')}</div><button type="button" class="yan" data-is="kapat">Kapat</button>`);
IS.evBak = p => {
  const e = EVK[p], L = evSeviye(p); if (!e || L >= 11) return; const f = evFiyat(p, L + 1), b = bakiye(), im = k => CF.gl > 0 ? `<img src="${evResim(p, k)}" width="162" height="150" alt="">` : '';
  yaprakAc(`<h2 class="pk-baslik">${pxIkon(e.ikon, 'pk-ik')}${e.ad}</h2><div class="cf-once"><figure>${im(L)}<figcaption>Şimdi<b>${esc(e.k12[L])}</b></figcaption></figure><figure class="yeni">${im(L + 1)}<figcaption>${L + 2}. kademe<b>${esc(e.k12[L + 1])}</b></figcaption></figure></div>
  <div class="bilgi"><span>${PARA}Bedel <b>${f}</b></span><span>${PARA}Sende <b>${b}</b></span></div><button type="button" class="pk-dug buyuk" data-is="evAl" data-v="${p}" ${b < f ? 'disabled' : ''}>Yükselt · ${f} Emek</button>${b < f ? `<p class="soluk kucuk">${f - b} Emek Puanı daha gerekiyor. 10 soruluk bir test ortalama 25–35 Emek getirir.</p>` : ''}<button type="button" class="yan" data-is="cfEv">Geri</button>`);
};
IS.evAl = p => {
  const L = evSeviye(p), f = evFiyat(p, L + 1); if (L >= 11 || bakiye() < f) return; S.ev.p[p] = L + 1; evYaz(); yaprakKapat(); ciz(); zafer();
  const y = { cit: [3, 6.6], yol: [-1.5, 5] }[p] || [EVX, EVZ + 2]; git(y[0], y[1], 1); sac(y[0], p === 'cati' || p === 'baca' ? 5.5 : 2, y[1] + 1, 22, ['yildiz', 'pirilti']); bildir(`Yeni ${EVK[p].ad.toLocaleLowerCase('tr')}: ${EVK[p].k12[L + 1]}!`, 4000);
};
IS.ciftlikAdi = () => yaprakAc(`<h2 class="pk-baslik">${pxIkon('ev', 'pk-ik')}Çiftliğinin adı</h2><p class="soluk">Tabelada yazacak ad. Boş bırakırsan adından türetilir.</p><input type="text" id="ciftlikDegis" maxlength="32" autocomplete="off" enterkeyhint="done" value="${esc(ciftlikAd())}" data-elle="1"><button type="button" class="pk-dug buyuk" data-is="ciftlikKaydet">Tabelaya yaz</button><button type="button" class="yan" data-is="kapat">Vazgeç</button>`);
IS.ciftlikKaydet = () => { const c = temizAd($('#ciftlikDegis').value, 32); S.ayar.ciftlik = c && c !== varsayilanCiftlik(S.ayar.ad) ? c : ''; S.ayar.t = Date.now(); Depo.yaz('ayar'); yaprakKapat(); ciz(); bildir(`Tabelada artık “${ciftlikAd()}” yazıyor.`); };

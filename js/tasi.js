// İlerlemeyi taşıma ve yedekleme. Kayıt tek bir metin koduna sığar; başka bir telefonda ya da
// ana ekrana kurulan uygulamada yapıştırılınca oradaki kayıtla birleşir, hiçbir şey silinmez.

const KURULU = window.FIDAN_KURULU || ''; // kendi adresinden kurulan sürümde paket numarası
const UYGULAMA_ADRESI = ''; // kurulabilir uygulamanın bağlantısı

const Tasi = {
  async kodla(o) {
    const ham = new TextEncoder().encode(JSON.stringify(o)); let b = ham, tur = 0;
    if (window.CompressionStream) try { b = new Uint8Array(await new Response(new Blob([ham]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); tur = 1; } catch (e) { b = ham; }
    let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
    const k = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `FIDAN${tur}.${k}.${tohum(k).toString(36)}`;
  },
  // Kodu açar; eksik ya da bozuksa nedenini söyleyen bir hata verir.
  async coz(metin) {
    const m = String(metin).replace(/\s+/g, '').match(/FIDAN([01])\.([\w-]+)(?:\.([0-9a-z]+))?/);
    if (!m) throw new Error('Bu metinde Fidan kodu yok. Kod “FIDAN” ile başlar.');
    if (!m[3] || tohum(m[2]).toString(36) !== m[3]) throw new Error('Kod eksik kopyalanmış. Baştan sona kopyalayıp yeniden dene.');
    let b = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    if (m[1] === '1') {
      if (!window.DecompressionStream) throw new Error('Bu telefonun yazılımı kodu açamıyor. iOS 16.4 ya da üstü gerekir.');
      b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    }
    const j = JSON.parse(new TextDecoder().decode(b), (k, v) => k === '__proto__' || /[<>"]/.test(k) ? undefined : typeof v === 'string' ? v.replace(/[<>]/g, '') : v), S2 = j && j.S;
    const nesne = x => x && typeof x === 'object' && !Array.isArray(x);
    if (!S2 || !nesne(S2.ayar) || !['test', 'odak', 'kart'].every(k => nesne(S2[k]))) throw new Error('Kodun içinde ilerleme kaydı bulunamadı.');
    return j;
  },
  paket: () => ({ v: 1, z: Date.now(), S }),
  // Gelen kaydı eldekiyle birleştirir. Burada henüz çalışma yoksa gelen kayıt olduğu gibi alınır.
  al(gelen) {
    const g = Depo.tamamla(structuredClone(gelen)); g.nesil = Math.max(g.nesil || 0, NESIL);
    if (!Object.keys(S.test).length && !Object.keys(S.odak).length) { g.nesil = Math.max(g.nesil, S.nesil); S = g; }
    else {
      Depo.birlestir('ana', { n: S.nesil, ayar: g.ayar, plan: g.plan, aktif: S.aktif.test ? null : g.aktif, tohum: g.tohum, ev: g.ev, pdf: g.pdf });
      const z = x => Array.isArray(x) ? x[5] : x.t;
      for (const tur of ['test', 'odak', 'kart']) for (const k in g[tur]) if (!S[tur][k] || z(g[tur][k]) > z(S[tur][k])) S[tur][k] = g[tur][k];
    }
    this.alindi(); gosterilen = toplamDamla();
    try { localStorage.setItem('fidan-damla', gosterilen); localStorage.setItem('fidan-surum', SURUM); } catch (e) { /* önemsiz */ }
    Depo.yerel(); Depo.kirli.add('ana'); for (const tur of ['test', 'odak', 'kart']) for (const k in S[tur]) Depo.kirli.add(Depo.belge(tur, k)); Depo.sirala(200);
  },
  // Son yedekten bu yana geçen gün; hiç alınmadıysa null
  gun() { try { const t = +localStorage.getItem('fidan-yedek-gun'); return t ? gunNo() - t : null; } catch (e) { return null; } },
  alindi() { try { localStorage.setItem('fidan-yedek-gun', gunNo()); } catch (e) { /* önemsiz */ } }
};

const kayitOzet = s => { const n = Object.values(s.test).reduce((p, t) => p + (+t.d || 0) + (+t.y || 0), 0), k = Object.keys(s.kart).length; return `${n} soru, ${cfSeviye(n)}. seviye çiftlik, ${k} Hatırla kartı`; };
const yedekNe = () => { const g = Tasi.gun(); return g === null ? 'Henüz yedek almadın.' : g < 1 ? 'Son yedek: bugün.' : `Son yedek: ${g} gün önce.`; };
// Kurulu uygulamada kayıt yalnızca telefondadır; yirmi soruyu geçince iki haftada bir hatırlatılır.
const yedekSatir = () => { if (!KURULU || toplamSoru() < 20) return ''; const g = Tasi.gun(); return g !== null && g < 14 ? '' : `<button type="button" class="satir" data-is="tasi"><b>İlerlemeni yedekle</b><span>${yedekNe()} Bir dokunuş yeter</span><em>›</em></button>`; };

let tasiKod = '', gelenKayit = null;
IS.tasi = async () => {
  tasiKod = await Tasi.kodla(Tasi.paket());
  yaprakAc(`<h2 style="margin:0">İlerlemeni yedekle ya da taşı</h2>
  ${filizBalon('merhaba', `<p><b>${esc(S.ayar.ad)}</b>: ${kayitOzet(S)}. Hepsi bu kodun içinde. Kodu sakla ya da ${KURULU ? 'yeni telefonunda' : 'ana ekrana kurduğun uygulamada'} yapıştır.</p>`)}
  <textarea id="tasiKod" readonly rows="4" aria-label="İlerleme kodu">${tasiKod}</textarea>
  <button type="button" class="ana" data-is="tasiKopya">Kodu kopyala</button>
  ${KURULU ? '<button type="button" class="yan" data-is="tasiDosya">Yedeği Dosyalar\'a kaydet</button>' : ''}
  <button type="button" class="yan" data-is="tasiAl">Başka yerdeki ilerlemeyi getir</button>
  <p class="kucuk soluk">${KURULU ? yedekNe() + ' ' : ''}Kod yalnızca çalışma kaydını içerir. Kopyalamak buradaki ilerlemeyi değiştirmez.</p>
  <button type="button" class="yan" data-is="kapat">Kapat</button>`);
};
IS.tasiKopya = async () => {
  const t = $('#tasiKod'); t.focus(); t.select(); let ok = false;
  try { await navigator.clipboard.writeText(tasiKod); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) { /* elle kopyalanır */ } }
  if (ok) Tasi.alindi(); bildir(ok ? 'Kod kopyalandı.' : 'Metin seçildi; basılı tutup Kopyala de.');
};
IS.tasiDosya = async () => {
  const d = new Date(), ad = `fidan-yedek-${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}.txt`, f = new File([tasiKod], ad, { type: 'text/plain' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f] });
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = ad; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
    Tasi.alindi(); bildir('Yedek dosyan hazırlandı.');
  } catch (e) { if (e.name !== 'AbortError') bildir('Dosya kaydedilemedi. Kodu kopyalayıp bir nota yapıştırabilirsin.', 5000); }
};
// Claude'daki sürümden kurulabilir uygulamaya geçiş: önce kur, sonra kodu götür.
const gecisAc = () => yaprakAc(`<h2 style="margin:0">Fidan'ı telefonuna kur</h2>
  ${filizBalon('mutlu', `<b class="giris">Artık gerçek bir uygulamayım!</b><p>Kendi simgemle açılırım, internetsiz de çalışırım.${toplamSoru() ? ` ${toplamSoru()} soruluk ilerlemen de benimle gelir.` : ''}</p>`)}
  <ol class="kurulum"><li><b>Bağlantıyı Safari'de aç.</b> Oradaki adımlarla ana ekrana ekle.
  <span class="adres">${UYGULAMA_ADRESI.replace(/^https:\/\/|\/$/g, '')}</span><span class="ikili"><button type="button" class="yan" data-is="adresAl">Kopyala</button><a class="yan" href="${UYGULAMA_ADRESI}" target="_blank" rel="noopener">Aç</a></span></li>
  <li><b>Buraya dön, ilerleme kodunu kopyala.</b><button type="button" class="yan" data-is="tasi" style="margin-top:8px">İlerleme kodum</button></li>
  <li><b>Ana ekrandaki Fidan'ı aç.</b> “Kayıtlı ilerlemem var”a dokun ve kodu yapıştır.</li></ol>
  <p class="soluk kucuk">Taşındıktan sonra hep yeni uygulamayı kullan; iki uygulama birbirini görmez. Buradaki ilerlemen de silinmez.</p>
  <button type="button" class="ana" data-is="kapat">Tamam</button>`);
IS.adresAl = async () => { let ok = false; try { await navigator.clipboard.writeText(UYGULAMA_ADRESI); ok = true; } catch (e) { /* elle yazılır */ } bildir(ok ? 'Bağlantı kopyalandı. Safari\'ye yapıştır.' : 'Kopyalanamadı. Adresi Safari\'ye elle yazabilirsin.', 4500); };
IS.tasiAl = () => { gelenKayit = null; yaprakAc(`<h2 style="margin:0">İlerlemeni getir</h2>
  ${filizBalon('merhaba', '<p>Kodu eski uygulamadan al: <b>Bahçe › ayarlar › İlerlemeni yedekle ya da taşı › Kodu kopyala.</b> Sonra buraya yapıştır.</p>')}
  <textarea id="tasiGir" rows="4" aria-label="İlerleme kodu" placeholder="FIDAN1. ile başlayan kod" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
  ${navigator.clipboard && navigator.clipboard.readText && KURULU ? '<button type="button" class="yan" data-is="tasiYapistir">Panodan yapıştır</button>' : ''}
  <button type="button" class="ana" data-is="tasiBak">Devam</button>
  ${KURULU ? '<label class="yan dosyasec">Yedek dosyası seç<input type="file" id="tasiSec" accept=".txt,text/plain"></label>' : ''}
  <button type="button" class="yan" data-is="kapat">Vazgeç</button>`); };
IS.tasiYapistir = async () => { try { $('#tasiGir').value = await navigator.clipboard.readText(); IS.tasiBak(); } catch (e) { $('#tasiGir').focus(); bildir('Kutuya basılı tutup Yapıştır de.', 4000); } };
IS.tasiBak = async () => {
  const v = $('#tasiGir').value; if (!v.trim()) return bildir('Önce kodu yapıştır.');
  let j; try { j = await Tasi.coz(v); } catch (e) { return bildir(e instanceof SyntaxError || e instanceof TypeError ? 'Kod okunamadı. Yeniden kopyalayıp dene.' : e.message, 5000); }
  gelenKayit = Depo.tamamla(j.S); const var_ = Object.keys(S.test).length > 0, g = gelenKayit, baska = var_ && g.ayar.ad && S.ayar.ad && g.ayar.ad !== S.ayar.ad;
  yaprakAc(`<h2 style="margin:0">Bu ilerleme mi?</h2>
  ${filizBalon('mutlu', `<b class="giris">${esc(g.ayar.ad || 'Adsız kayıt')}</b><p>${kayitOzet(g)}. ${new Date(+j.z || Date.now()).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })} günü alınmış.</p>`)}
  ${baska ? `<p><b>Dikkat:</b> Bu kayıt ${esc(g.ayar.ad)} adına, buradaki ise ${esc(S.ayar.ad)} adına. Devam edersen iki kişinin çalışması birbirine karışır.</p>` : var_ ? '<p class="soluk">Buradaki ilerlemenle birleşecek, hiçbir şey silinmeyecek.</p>' : ''}
  <button type="button" class="ana" data-is="tasiTamam">${var_ ? 'Birleştir' : 'Getir'}</button><button type="button" class="yan" data-is="kapat">Vazgeç</button>`);
};
IS.tasiTamam = () => { if (!gelenKayit) return; Tasi.al(gelenKayit); gelenKayit = null; $('#tam').hidden = true; $('#tam').innerHTML = ''; document.body.style.overflow = ''; kayitDegisti(); ciz(true); bildir(`Hoş geldin, ${S.ayar.ad}! İlerlemen yerinde.`, 4500); };
document.addEventListener('change', async e => { if (e.target.id !== 'tasiSec' || !e.target.files[0]) return; $('#tasiGir').value = (await e.target.files[0].text()).slice(0, 4e6); IS.tasiBak(); });

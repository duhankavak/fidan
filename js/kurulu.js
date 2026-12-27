// Yalnızca kendi adresinden kurulan sürümde bulunur: kurulum ekranı, çevrimdışı çalışma, kendiliğinden güncelleme.
{
  const ua = navigator.userAgent, elma = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const kurulmus = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  // Safari'de açılan sayfanın kaydı ana ekrandaki uygulamaya geçmez; bu yüzden iPhone'da önce kurulum gösterilir.
  const kurEkran = () => {
    if ($('#kurEkran')) return;
    const safari = /Version\/[\d.]+.*Safari\//.test(ua), e = document.createElement('section'); e.id = 'kurEkran'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-labelledby', 'kurBas');
    e.innerHTML = `<div class="bas"><img src="ikon-180.png" width="84" height="84" alt=""><div><h1 id="kurBas">Fidan'ı telefonuna kur</h1><p class="soluk">Bir kez yapılır, bir dakika sürmez.</p></div></div>
    ${safari ? '' : `<div class="uyari"><b>Bu sayfa Safari'de açılmamış görünüyor.</b><p>Bağlantıyı kopyala, Safari'yi aç ve adres çubuğuna yapıştır.</p><button type="button" class="yan" data-is="adresKopya">Bağlantıyı kopyala</button></div>`}
    <ol><li>Adres çubuğunun yanındaki <span class="nokta">•••</span> düğmesine, sonra ${PAYLAS} <b>Paylaş</b>'a dokun.<small>••• yoksa doğrudan ${PAYLAS} simgesine dokun.</small></li>
    <li>Listeyi aşağı kaydır, ${EKLE} <b>Ana Ekrana Ekle</b>'yi seç.<small>Görünmüyorsa en alttaki “Eylemleri Düzenle”den ekleyebilirsin.</small></li>
    <li><b>Web Uygulaması Olarak Aç</b> açık olsun, <b>Ekle</b>'ye dokun.<small>Bu anahtar iOS 26 ve sonrasında görünür.</small></li>
    <li>Safari'den çık, ana ekrandaki <b>Fidan</b> simgesine dokun.<small>Eski ilerlemeni orada, ilk ekrandaki “Kayıtlı ilerlemem var” düğmesiyle getirirsin.</small></li></ol>
    <button type="button" class="yan" data-is="kurGec">Kurmadan tarayıcıda dene</button>`;
    document.body.append(e);
  };
  IS.kurEkran = kurEkran;
  IS.kurGec = () => { $('#kurEkran').remove(); try { sessionStorage.setItem('fidan-kurgec', '1'); } catch (e) { /* önemsiz */ } };
  IS.adresKopya = async () => { const a = location.origin + location.pathname; try { await navigator.clipboard.writeText(a); bildir('Bağlantı kopyalandı.'); } catch (e) { prompt('Bağlantı', a); } };
  IS.kur = kurEkran;
  let gec = false; try { gec = !!sessionStorage.getItem('fidan-kurgec'); } catch (e) { /* önemsiz */ }
  if (elma && !kurulmus && !gec) kurEkran();

  // Saat ve pil çubuğunun rengi açık ekranla aynı olsun
  const renk = document.querySelector('meta[name=theme-color]'), olc = document.createElement('i'); olc.hidden = true; document.body.append(olc);
  const boya = () => { olc.style.color = $('#tam').hidden && G === null ? { bahce: 'var(--gok1)', ciftlik: '#63b3ee' }[sekme] || 'var(--zemin)' : 'var(--zemin)'; const c = getComputedStyle(olc).color; if (renk.content !== c) renk.content = c; };
  new MutationObserver(boya).observe($('#tam'), { attributes: true, attributeFilter: ['hidden'] }); addEventListener('hashchange', () => setTimeout(boya, 50)); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', boya); setTimeout(boya, 100);

  // iOS'tan bu kaydı yer açmak için silmemesi istenir
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { /* tarayıcı karar verir */ });

  // Güncelleme: yeni paket arkada iner; test ya da açık bir pencere yokken geçilir. Kayıt telefonda durduğu için ilerleme etkilenmez.
  let kayit = null, bekleyen = null, sonBakis = Date.now();
  const bosta = () => $('#tam').hidden && $('#perde').hidden && G === null;
  const gecis = () => { if (bekleyen && bosta()) { Depo.yerel(); bekleyen.postMessage('gec'); } };
  if ('serviceWorker' in navigator) {
    let vardi = !!navigator.serviceWorker.controller, yenilendi = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (vardi && !yenilendi) { yenilendi = true; Depo.yerel(); location.reload(); } vardi = true; });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
      kayit = r; const hazir = () => { if (r.waiting && navigator.serviceWorker.controller) { bekleyen = r.waiting; if (performance.now() < 15000 || document.hidden) gecis(); } };
      hazir(); r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') hazir(); }); });
    }).catch(() => { /* çevrimdışı kopya kurulamadı; uygulama internetle çalışır */ });
    document.addEventListener('visibilitychange', () => { gecis(); if (!document.hidden && kayit && Date.now() - sonBakis > 18e5) { sonBakis = Date.now(); kayit.update().catch(() => { /* internet yok */ }); } });
  }
  IS.surumBak = async () => {
    if (!kayit) return bildir('Güncelleme şu an denetlenemiyor.');
    bildir('Bakıyorum…'); try { await kayit.update(); } catch (e) { return bildir('İnternete ulaşamadım. Bağlanınca kendiliğinden güncellenir.', 4500); }
    if (!kayit.installing && !kayit.waiting) return bildir('En yeni sürümü kullanıyorsun.');
    const w = kayit.installing || kayit.waiting, bitir = () => { bekleyen = kayit.waiting || w; yaprakKapat(); gecis(); };
    if (w.state === 'installed') bitir(); else w.addEventListener('statechange', () => { if (w.state === 'installed') bitir(); else if (w.state === 'redundant') bildir('Yeni sürüm tam inmedi. Biraz sonra yeniden dene.', 4500); });
  };
  try { const o = localStorage.getItem('fidan-paket'); localStorage.setItem('fidan-paket', KURULU); if (o && o !== KURULU) setTimeout(() => bildir('Fidan güncellendi. İlerlemen yerinde.', 4500), 1200); } catch (e) { /* önemsiz */ }
}

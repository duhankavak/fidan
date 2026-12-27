// Olayları bağlar ve uygulamayı açar.
{
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-is]');
    if (b) { if (!b.disabled && IS[b.dataset.is]) IS[b.dataset.is](b.dataset.v); return; }
    if (e.target.id === 'perde') perdeKapat();
  });
  // Dışına dokununca yaprak kapanır; ara verilmiş test varsa teste dönülür.
  function perdeKapat() { const test = S.aktif.test && !$('#tam').hidden && !Z && !sonuc && G === null; yaprakKapat(); if (test) testEkran(true); }
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'adGir' && $('#ciftlikGir')) { e.preventDefault(); return $('#ciftlikGir').focus(); }
    if (e.key === 'Enter' && ['adGir', 'adDegis', 'ciftlikGir', 'ciftlikDegis'].includes(e.target.id)) { e.preventDefault(); return $('#adGir') || $('#adDegis') ? IS.adKaydet() : IS.ciftlikKaydet(); }
    if (e.key === 'Escape' && !$('#perde').hidden) return perdeKapat();
    if (!$('#perde').hidden || e.target.matches('input,select,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const T = !$('#tam').hidden && !sonuc && S.aktif.test && !Z ? S.aktif.test : null; if (!T) return;
    const h = HARF.indexOf(e.key.toLocaleUpperCase('en'));
    if (h >= 0 && e.key.length === 1) { if (!(T.mod === 'ogren' && T.c[T.i] !== null)) IS.isaretle(h); }
    else if (e.key === 'ArrowRight' && T.i < T.ids.length - 1) IS.git(T.i + 1); else if (e.key === 'ArrowLeft' && T.i) IS.git(T.i - 1);
  });
  // Ad yazıldıkça çiftlik adı da dolar; kişi çiftlik adını elle değiştirdiyse dokunulmaz.
  document.addEventListener('input', e => {
    const id = e.target.id, ci = $('#ciftlikGir') || $('#ciftlikDegis');
    if ((id === 'adGir' || id === 'adDegis') && ci && !ci.dataset.elle) ci.value = varsayilanCiftlik(temizAd(e.target.value, 24));
    if (id === 'ciftlikGir' || id === 'ciftlikDegis') { if (e.target.value.trim()) e.target.dataset.elle = '1'; else delete e.target.dataset.elle; }
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'sinavSec') { const oz = e.target.value === 'ozel'; $('#ozelTarih').hidden = !oz; if (!oz) { S.ayar.sinav = e.target.value; ayarYaz(); } }
    if (e.target.id === 'sinavTarih' && /^\d{4}-\d\d-\d\d$/.test(e.target.value)) { S.ayar.sinav = e.target.value; ayarYaz(); }
    if (e.target.dataset.mola) { S.plan.b[+e.target.dataset.mola][2] = e.target.value; planYaz(); }
  });
  addEventListener('hashchange', () => { if (!$('#tam').hidden) return; rota(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { odakTik(); if (O && O.son) uyanikTut(true); } else Depo.bosalt(); });
  addEventListener('pagehide', () => { Depo.yerel(); Depo.bosalt(); });
  Depo.degisti = tur => {
    if (tur === 'veri' && G !== null && !girisGerek()) { G = null; girisBitir(); return; }
    if (tur === 'veri' && $('#tam').hidden && $('#perde').hidden) ciz();
    if (tur === 'durum' && Depo.durum === 'dolu') bildir(DURUM.dolu, 6000);
  };
  // Çiftlik sekmesinde alt menü piksel simgelere döner
  document.querySelectorAll('#alt button').forEach(b => b.insertAdjacentHTML('afterbegin', pxIkon('n_' + b.dataset.v, 'pxn')));
  Depo.oku(); rota(); odakTik(); setInterval(odakTik, 500); Depo.baglan();
}

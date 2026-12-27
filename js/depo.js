// Veri: önce telefona (localStorage), sonra Claude hesabına (db) yazılır.
// Her kayıt kendi zaman damgasını taşır; iki cihaz aynı anda kullanılsa da kayıtlar birleşir.

const ANAHTAR = 'fidan-v1', PARCA = 8;
// Kaydın nesli: her "baştan başla" bir artırır. Yüksek nesil geçerlidir; eskisi silinmez, yedeğe ayrılır.
// NESIL sabitinden eski bütün kayıtlar bir kez yedeğe ayrılır ve uygulama isim ekranından açılır.
const NESIL = 1, YEDEK = 'fidan-yedek';
const GUNMS = 864e5;
const gunNo = (d = new Date()) => Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12) - new Date(2020, 0, 1, 12)) / GUNMS + .5);
const gunTarih = n => new Date(2020, 0, 1 + n, 12);
const uid = () => Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);

const BOS = () => ({
  nesil: NESIL,
  // ad: kayıt adı, bas: ilk seçilen çalışma, acik: açıklamalar soru soru mu (ogren) test sonunda mı (sinav)
  ayar: { t: 0, soru: 20, dk: 50, sinav: '2027-04-18', dinlenme: [], ses: true, ad: '', ciftlik: '', bas: 'karisik', acik: 'ogren', hatali: {}, tatil: [] },
  plan: { t: 0, oto: true, b: [['o', 25], ['m', 5, 'Su iç'], ['o', 25], ['m', 10, 'Yürüyüş'], ['o', 25]] },
  aktif: { t: 0, test: null },
  test: {},  // id: {t, ad, tur, n, d, y, b, sn, k: {konu: [doğru, toplam]}}
  odak: {},  // id: {t, dk}
  kart: {},  // soru kimliği: [kutu, sıradaki gün, son sonuç (1 doğru, 0 yanlış, 2 boş), işaret, görülme, zaman]
  pdf: {},   // id: {t, ad, b: [bölüm soru sayıları], dk, key: [harfler], son: {...}, sil}
  tohum: { t: 0, s: [] },  // seçilen tohumların sırası; damla bu sırayla bitkilere dağılır
  // p: ev parçalarının kademesi, al: çarşıdan alınanlar (ödenen bedel), yem: eldeki başak, hasat: toplanan başak,
  // kaz: çiftlikte kazanılan Emek, gun: o günün besleme, görev ve süpürme kaydı
  ev: { t: 0, p: {}, al: {}, yem: 0, hasat: null, kaz: 0, gun: null }
});

let S = BOS();
// Çiftlik kaydı iki cihazdan gelirse hiçbir alışveriş kaybolmaz: kademelerin ve sayaçların büyüğü, alınanların birleşimi kalır.
const duzYazi = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort((a, b) => a[0] < b[0] ? -1 : 1)) : v);
function evBirlestir(a, b) {
  const y = (a.t || 0) >= (b.t || 0) ? a : b, r = { ...BOS().ev, ...structuredClone(y) }, bk = (p, q) => { const o = { ...p }; for (const k in q) o[k] = Math.max(o[k] ?? -1, q[k]); return o; };
  r.p = bk(a.p, b.p); r.al = bk(a.al, b.al); r.kaz = Math.max(a.kaz || 0, b.kaz || 0); r.hasat = a.hasat == null ? b.hasat ?? null : b.hasat == null ? a.hasat : Math.max(a.hasat, b.hasat);
  return r;
}
const Depo = {
  db: null, kok: null, hazir: false, kirli: new Set(), yaziyor: false, zaman: 0, durum: 'yerel', belgeler: new Set(), yedekler: {}, yedekli: new Set(), eskiSay: {}, degisti: () => {},

  oku() {
    try {
      const j = JSON.parse(localStorage.getItem(ANAHTAR)); if (!j) return; j.nesil = j.nesil || 0; S = this.tamamla(j);
      if (S.nesil < NESIL) this.bastan(NESIL);
    } catch (e) { /* ilk açılış ya da depolama kapalı */ }
  },
  tamamla(j) { const b = BOS(); return Object.assign(b, j, { ayar: Object.assign(b.ayar, j.ayar), ev: Object.assign(b.ev, j.ev) }); },

  // Eldeki kaydı yedeğe ayırır, boş bir kayıtla baştan başlar. Damgalar 0 kalır ki başka cihazdaki yeni kayıt ezilmesin.
  bastan(nesil = S.nesil + 1) {
    try {
      if (S.ayar.ad || Object.keys(S.test).length) localStorage.setItem(YEDEK, JSON.stringify(S));
      ['fidan-odak', 'fidan-damla', 'fidan-cf-gor', 'fidan-kur', 'fidan-horoz-sus'].forEach(k => localStorage.removeItem(k));
    } catch (e) { /* depolama kapalı */ }
    this.yedekli = new Set(); if (this.hazir && S.ayar.ad) { this.ayir(); this.yedekli = new Set([...this.belgeler, 'ana']); }
    O = null; gosterilen = 0; // açık odak sayacı ve büyüme göstergesi de sıfırlanır
    S = BOS(); S.nesil = nesil; this.eskiSay = {}; this.yerel();
    if (this.hazir) { this.belgeler.forEach(ad => this.kirli.add(ad)); this.kirli.add('ana'); this.sirala(200); }
  },
  // Hesaptaki belgelerin bir kopyası "eski-" önekiyle saklanır.
  ayir() {
    for (const ad in this.yedekler) { delete this.yedekler[ad]; if (this.kok) this.kok.doc('eski-' + ad).delete().catch(() => { /* bir sonraki yedek üstüne yazar */ }); }
    for (const ad of [...this.belgeler, 'ana']) { const v = JSON.parse(JSON.stringify(this.icerik(ad))); if (v.ayar ? v.ayar.ad : Object.keys(v.k || {}).length) this.yedekle(ad, v); }
  },
  yedekle(ad, v) { this.yedekler[ad] = v; if (this.kok) this.kok.doc('eski-' + ad).set(v).catch(() => { /* yerel yedek duruyor */ }); },
  yedekVar() { if (this.yedekler.ana) return this.yedekler.ana.ayar || {}; try { return JSON.parse(localStorage.getItem(YEDEK)).ayar; } catch (e) { return null; } },
  // Yedeği geri getirir; şimdiki kayıt onun yerine yedeğe geçer.
  geriGetir() {
    const n = S.nesil + 1; let y = null, H = { ...this.yedekler }; try { y = JSON.parse(localStorage.getItem(YEDEK)); } catch (e) { /* hesaptakine bakılır */ }
    if (!y && !H.ana) return false;
    this.bastan(n); if (y) { S = this.tamamla(y); S.nesil = n; } for (const ad in H) this.birlestir(ad, { ...H[ad], n });
    this.yerel(); if (this.hazir) { this.kirli.add('ana'); for (const tur of ['test', 'odak', 'kart']) for (const k in S[tur]) this.kirli.add(this.belge(tur, k)); this.sirala(200); }
    return true;
  },
  yerel() { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { /* depolama kapalı: hesap kaydı sürer */ } },

  // Kayıt türü ve kimliğine göre hangi belgeye yazılacağı
  belge(tur, id) { return tur === 'kart' ? 'kart-' + tohum(id) % PARCA : tur === 'test' || tur === 'odak' ? tur + '-' + new Date(S[tur][id].t).getFullYear() : 'ana'; },
  yaz(tur, id) { this.yerel(); this.kirli.add(this.belge(tur, id)); this.sirala(); },
  sirala(ms = 1500) { clearTimeout(this.zaman); this.zaman = setTimeout(() => this.bosalt(), ms); },

  icerik(ad) {
    if (ad === 'ana') return { n: S.nesil, ayar: S.ayar, plan: S.plan, aktif: S.aktif, pdf: S.pdf, tohum: S.tohum, ev: S.ev };
    const tur = ad.split('-')[0], k = {};
    for (const id in S[tur]) if (this.belge(tur, id) === ad) k[id] = S[tur][id];
    return { n: S.nesil, k };
  },
  async bosalt() {
    if (!this.hazir || this.yaziyor || !this.kirli.size) return;
    this.yaziyor = true;
    for (const ad of [...this.kirli]) {
      this.kirli.delete(ad);
      try { await this.kok.doc(ad).set(JSON.parse(JSON.stringify(this.icerik(ad)))); this.isaret('hesap'); }
      catch (e) {
        this.kirli.add(ad);
        if (e && e.code === 'quota_exceeded') this.isaret('dolu');
        else if (e && (e.code === 'invalid_argument' || e.code === 'revoked' || e.code === 'not_granted')) { this.hazir = false; this.isaret('yerel'); }
        else { this.isaret('bekliyor'); this.sirala(15000); }
        break;
      }
    }
    this.yaziyor = false;
    if (this.kirli.size && this.hazir && this.durum === 'hesap') this.sirala(400);
  },
  isaret(d) { if (this.durum !== d) { this.durum = d; this.degisti('durum'); } },

  // Hesaptan gelen belgeyi yereldekiyle birleştirir; yerelde daha yeni bir şey varsa belge kirli kalır.
  birlestir(ad, v) {
    let yeni = false, eski = false; const n = v.n || 0;
    if (n < S.nesil) { // eski nesil: bir kez yedekle, üstüne yenisini yaz (açık kalmış eski bir sayfayla yarışma)
      if (v.ayar ? v.ayar.ad : Object.keys(v.k || {}).length) { if (!this.yedekli.has(ad)) { this.yedekli.add(ad); this.yedekle(ad, structuredClone(v)); } if (!this.kirli.has(ad) && (this.eskiSay[ad] = (this.eskiSay[ad] || 0) + 1) <= 4) this.kirli.add(ad); }
      return false;
    }
    if (n > S.nesil) { const h = this.hazir; this.hazir = false; this.bastan(n); this.hazir = h; this.kirli.clear(); yeni = true; }
    if (ad === 'ana') {
      for (const k of ['ayar', 'plan', 'aktif', 'tohum']) if (v[k]) { if ((v[k].t || 0) > (S[k].t || 0)) { S[k] = Object.assign(BOS()[k], structuredClone(v[k])); yeni = true; } else if ((v[k].t || 0) < (S[k].t || 0)) eski = true; }
      if (v.ev) { const m = evBirlestir(S.ev, v.ev), d = duzYazi(m); if (d !== duzYazi(S.ev)) { S.ev = m; yeni = true; } if (d !== duzYazi(v.ev)) eski = true; } else if (S.ev.t) eski = true;
      const p = v.pdf || {};
      for (const id in p) if (!S.pdf[id] || p[id].t > S.pdf[id].t) { S.pdf[id] = structuredClone(p[id]); yeni = true; }
      for (const id in S.pdf) if (!p[id] || p[id].t < S.pdf[id].t) eski = true;
    } else {
      const tur = ad.split('-')[0], k = v.k || {}, z = x => Array.isArray(x) ? x[5] : x.t;
      if (!S[tur]) return false;
      for (const id in k) if (!S[tur][id] || z(k[id]) > z(S[tur][id])) { S[tur][id] = structuredClone(k[id]); yeni = true; }
      for (const id in S[tur]) if (this.belge(tur, id) === ad && (!k[id] || z(k[id]) < z(S[tur][id]))) { eski = true; break; }
    }
    if (eski) this.kirli.add(ad);
    return yeni;
  },

  async baglan() {
    const c = window.claude; if (!c || !c.use) return;
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]), id = db && user && await user.id();
      if (!id) return;
      this.kok = db.collection('data/users/' + id);
      this.kok.onSnapshot(s => {
        if (s.metadata.fromCache) return;
        let yeni = false; const var_ = new Set();
        const L = s.docs.map(d => [d.id, d.data()]); L.filter(([ad]) => ad.startsWith('eski-')).forEach(([ad, v]) => { this.yedekler[ad.slice(5)] = v; });
        const D = L.filter(([ad]) => !ad.startsWith('eski-')).sort((a, b) => (b[1].n || 0) - (a[1].n || 0)); // önce en yeni nesil
        D.forEach(([ad, v]) => { var_.add(ad); this.belgeler.add(ad); if (this.birlestir(ad, v)) yeni = true; });
        if (!this.hazir) {
          // Hesapta hiç olmayan ama telefonda bulunan kayıtları gönder
          if (!var_.has('ana') && (S.ayar.t || S.plan.t || S.aktif.t || S.tohum.t || S.ev.t || Object.keys(S.pdf).length)) this.kirli.add('ana');
          for (const tur of ['test', 'odak', 'kart']) for (const k in S[tur]) { const b = this.belge(tur, k); if (!var_.has(b)) this.kirli.add(b); }
          this.hazir = true; this.isaret('hesap');
        }
        if (yeni) { this.yerel(); this.degisti('veri'); }
        if (this.kirli.size) this.sirala(300);
      }, () => { this.hazir = false; this.isaret('yerel'); });
    } catch (e) { /* hesap kaydı yok: telefonda çalışmayı sürdür */ }
  }
};

// Komşuya emanet günleri: [ilk gün, son gün]. Bu günlerde çiftlik yıpranmaz, seri bozulmaz.
const tatilde = g => (S.ayar.tatil || []).some(([a, b]) => g >= a && g <= b);
const izinGunu = g => S.ayar.dinlenme.includes(gunTarih(g).getDay()) || tatilde(g);
// ---- Ölçüler ----
const ARALIK = [1, 3, 7, 16, 35, 90]; // hatırlama kutularının gün aralıkları
const gunDizisi = () => {
  const g = {}; const al = n => g[n] || (g[n] = { soru: 0, dk: 0 });
  for (const t of Object.values(S.test)) al(gunNo(new Date(t.t))).soru += t.d + t.y;
  for (const o of Object.values(S.odak)) al(gunNo(new Date(o.t))).dk += o.dk;
  return g;
};
const testDamla = t => 1 + Math.floor((t.d + t.y) / 5), odakDamla = dk => Math.floor(dk / 12);
// Damla kayıtlardan hesaplanır, ayrıca saklanmaz. Doğru sayısına değil emeğe bağlıdır.
function toplamDamla() {
  let d = 0; for (const t of Object.values(S.test)) d += testDamla(t);
  for (const o of Object.values(S.odak)) d += odakDamla(o.dk);
  return d;
}
const hedefTamam = g => !!g && g.soru >= S.ayar.soru && g.dk >= S.ayar.dk;
function seri() {
  const g = gunDizisi(); let n = gunNo(), s = 0; const calis = x => g[x] && (g[x].soru >= 5 || g[x].dk >= 10);
  if (!calis(n)) n--;
  for (let i = 0; i < 2000; i++, n--) { if (calis(n)) s++; else if (!izinGunu(n)) break; }
  return s;
}
function kartIsle(id, sonuc) {
  const e = S.kart[id], bugun = gunNo(); let kutu;
  if (sonuc === 1) kutu = e ? Math.min(e[0] + 1, 5) : 2; else kutu = 0;
  S.kart[id] = [kutu, bugun + ARALIK[kutu], sonuc, e ? e[3] : 0, e ? e[4] + 1 : 1, Date.now()];
  Depo.kirli.add(Depo.belge('kart', id));
}
const hatirla = {
  bugun: () => Object.entries(S.kart).filter(([, k]) => k[1] <= gunNo()).sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1]).map(x => x[0]),
  yanlis: () => Object.entries(S.kart).filter(([, k]) => k[2] === 0).sort((a, b) => b[1][5] - a[1][5]).map(x => x[0]),
  bos: () => Object.entries(S.kart).filter(([, k]) => k[2] === 2).sort((a, b) => b[1][5] - a[1][5]).map(x => x[0]),
  isaret: () => Object.entries(S.kart).filter(([, k]) => k[3]).map(x => x[0]),
  karisik: () => Object.keys(S.kart).sort(() => Math.random() - .5)
};
function konuDurum() {
  const k = {}; for (const t of Object.values(S.test)) for (const x in t.k || {}) { const z = k[x] || (k[x] = [0, 0]); z[0] += t.k[x][0]; z[1] += t.k[x][1]; }
  return k;
}

// ---- Emek Puanı: uygulamanın parası ----
// Her doğru zorluğa göre 2, 3 ya da 4; her yanlış 1 puan (emek boşa gitmez). Biten teste zorluğuna göre ek puan.
const EMEK_DOGRU = [0, 2, 3, 4], EMEK_BITIR = [0, 3, 5, 8], EMEK_DENEME = 15;
const testEmek = t => t.e != null ? t.e : t.d * 3 + t.y; // eski kayıtlar ortalama zorlukla sayılır
const toplamEmek = () => Object.values(S.test).reduce((p, t) => p + testEmek(t), 0);
const harcanan = () => Object.entries(S.ev.p).reduce((p, [k, n]) => { for (let i = 1; i <= n; i++) p += evFiyat(k, i); return p; }, 0) + Object.values(S.ev.al || {}).reduce((p, f) => p + (+f || 0), 0);
const bakiye = () => Math.max(0, toplamEmek() + (S.ev.kaz || 0) - harcanan());
const testSay = () => Object.values(S.test).filter(t => t.n >= 3).length;
// Alt konu başarısı: [doğru, cevaplanan, yanlış]
function altDurum() {
  const a = {}; for (const t of Object.values(S.test)) for (const x in t.a || {}) { const z = a[x] || (a[x] = [0, 0, 0]); z[0] += t.a[x][0]; z[1] += t.a[x][1]; z[2] += t.a[x][1] - t.a[x][0]; }
  return a;
}

// ---- Çiftlik seviyesi: yalnızca cevaplanan soru sayısıyla yükselir ----
const toplamSoru = () => Object.values(S.test).reduce((p, t) => p + t.d + t.y, 0);
const svEsik = L => (L - 1) * (L + 2) * 2.5; // 2. seviye 10, 3. 25, 5. 70, 10. 270 soru
const cfSeviye = (n = toplamSoru()) => { let L = 1; while (svEsik(L + 1) <= n) L++; return L; };

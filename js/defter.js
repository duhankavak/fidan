// Ambar defteri: çiftlik sayfasındaki istatistikler ve net gelişim grafiği.

const netYuzde = t => t.n ? (t.d - t.y / 4) / t.n * 100 : 0;
const tarihKisa = ms => new Date(ms).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
const grafikTestler = () => Object.values(S.test).filter(t => t.n >= 5).sort((a, b) => a.t - b.t).slice(-30);
const denemeMi = t => t.tur === 'den' || t.tur === 'pdf' || t.n >= 25;
const calisilir = alt => alt === 'Sözel mantık' || alt === 'Paragraf' || alt === 'Uzun metin' || !!KEL_ON[alt] || CUMLE.some(c => c.n === alt);

// Odak süresinin konulara dağılımı (konu seçilen oturumlardan)
function odakDagilim() {
  const a = {}; for (const o of Object.values(S.odak)) { const k = KONU[o.k] ? KONU[o.k].ad : 'Karışık'; a[k] = (a[k] || 0) + o.dk; }
  const L = Object.entries(a).sort((p, q) => q[1] - p[1]); if (L.length < 2) return '';
  return `<h3 class="pk-h3">Neye odaklandın?</h3><div class="pk-zor">${L.map(([k, dk]) => `<div class="pk-zsat"><div class="pk-zust"><b>${esc(k)}</b><span>${sureMetin(dk * 60)}</span></div><div class="pk-zcub"><i class="iyi" style="width:${Math.max(4, yuzde(dk, L[0][1]))}%"></i></div></div>`).join('')}</div>`;
}
// Türlere göre soru başına süre (süre kaydı bu güncellemeyle başladı; eski testlerde yoktur)
function hizHtml() {
  const a = {}; for (const t of Object.values(S.test)) for (const x in t.az || {}) { const z = a[x] || (a[x] = [0, 0]); z[0] += t.az[x][0]; z[1] += t.az[x][1]; }
  const L = Object.entries(a).filter(([, v]) => v[1] >= 3).map(([k, v]) => [k, v[0] / v[1], v[1]]).sort((p, q) => q[1] - p[1]).slice(0, 6); if (!L.length) return '';
  return `<h3 class="pk-h3">Soru başına geçen süre</h3><div class="pk-zor">${L.map(([k, sn, n]) => `<div class="pk-zsat"><div class="pk-zust"><b>${esc(k)}</b><span>${Math.round(sn)} sn · ${n} soru</span></div><div class="pk-zcub"><i class="${sn <= 90 ? 'iyi' : ''}" style="width:${Math.max(4, yuzde(sn, L[0][1]))}%"></i></div></div>`).join('')}</div><p class="pk-alt">Sınavda soru başına ortalama 90 saniye düşer. Uzun metinde ve mantıkta ilk soru metni okuduğun için uzun sürer.</p>`;
}
function defterHtml() {
  const T = Object.values(S.test), say = k => T.reduce((p, t) => p + (t[k] || 0), 0);
  const n = say('n'), d = say('d'), y = say('y'), b = say('b'), sn = say('sn'), odk = Object.values(S.odak).reduce((p, o) => p + o.dk, 0);
  const ort = n ? Math.round((d - y / 4) / n * 100) : 0;
  const A = Object.entries(altDurum()).filter(([, v]) => v[2] > 0).sort((p, q) => q[1][2] - p[1][2] || p[1][0] / p[1][1] - q[1][0] / q[1][1]).slice(0, 5);
  const enY = A.length ? A[0][1][2] : 1;
  const tas = (ik, deger, ad, c = '') => `<div class="pk-tas ${c}">${pxIkon(ik, 'pk-ik')}<b class="sayi">${deger}</b><span>${ad}</span></div>`;
  const G = grafikTestler();
  return `<section class="pk-panel" id="pkDefter"><h2>${pxIkon('grafik', 'pk-ik')}Ambar defteri</h2>
  ${!T.length ? `<p class="pk-alt">İlk testini çözünce burası dolmaya başlar: kaç soru çözdüğün, ne kadar çalıştığın, en çok nerede zorlandığın.</p>` : `
  <div class="pk-taslar">
    ${tas('soru', n.toLocaleString('tr-TR'), 'çözülen soru')}${tas('ev', testSay(), 'biten test')}
    ${tas('saat', sureMetin(sn), 'test süresi')}${tas('hedef', sureMetin(odk * 60), 'odak süresi')}
    ${tas('yildiz', '%' + ort, 'net başarın')}${tas('kalp', `${seri()}<small> gün</small>`, 'aralıksız çalışma')}
    ${tas('dogru', `${d}<small> doğru</small> · ${y}<small> yanlış</small> · ${b}<small> boş</small>`, 'cevapların', 'genis')}
  </div>
  ${odakDagilim()}
  <h3 class="pk-h3">En çok zorlandığın konular</h3>
  ${A.length ? `<div class="pk-zor">${A.map(([alt, v]) => `<div class="pk-zsat"><div class="pk-zust"><b>${esc(alt)}</b><span>${v[2]} yanlış · ${v[1]} sorudan %${yuzde(v[0], v[1])} doğru</span></div>
      <div class="pk-zcub"><i style="width:${Math.max(4, yuzde(v[2], enY))}%"></i></div>
      ${calisilir(alt) ? `<button type="button" class="pk-dug kucuk" data-is="calis" data-v="${esc(alt)}">Çalış</button>` : ''}</div>`).join('')}</div>
    <p class="pk-alt">Sıralama yanlış sayısına göre. “Çalış” eski yanlışlarınla aynı konudan yeni soruları karıştırır.</p>` : '<p class="pk-alt">Henüz yanlışın yok. Böyle devam!</p>'}
  ${hizHtml()}
  <h3 class="pk-h3">Net gelişim grafiği</h3>
  ${G.length >= 2 ? `<p class="pk-alt">Her nokta en az 5 soruluk bir test: netin soru sayısına oranı. Yuvarlak çerçeveli noktalar deneme; yanlarında gerçek netleri yazar.</p>
    <div class="pk-grafik" id="pkGrafik"><svg id="pkSvg" role="img" aria-label="Son ${G.length} testte net yüzdesi"></svg><div class="pk-ipucu" id="pkIpucu" hidden></div></div>
    <details class="pk-tablo"><summary>Tablo olarak gör</summary><div class="pk-tsar"><table><thead><tr><th>#</th><th>Tarih</th><th>Test</th><th>Soru</th><th>Net</th><th>%</th></tr></thead><tbody>${G.map((t, i) => `<tr><td>${i + 1}</td><td>${tarihKisa(t.t)}</td><td>${esc(t.ad)}</td><td>${t.n}</td><td>${netYaz(t.d - t.y / 4)}</td><td>${Math.round(netYuzde(t))}</td></tr>`).join('')}</tbody></table></div></details>`
    : '<p class="pk-alt">İki test çözünce netinin nasıl değiştiğini burada çizgi olarak göreceksin.</p>'}
  <h3 class="pk-h3">Son testler</h3>
  <div class="pk-liste">${T.sort((p, q) => q.t - p.t).slice(0, 6).map(t => `<div><b>${esc(t.ad)}</b><span>${tarihKisa(t.t)} · ${t.n} soru · ${netYaz(t.d - t.y / 4)} net · ${sureMetin(t.sn)}</span><em class="sayi">${PARA}${testEmek(t)}</em></div>`).join('')}</div>`}
  </section>`;
}

// Grafik, genişliği bilinince çizilir; ekran döndüğünde yeniden çizilir.
let grafikGozcu = null;
function defterSonra() {
  const kap = $('#pkGrafik'); if (!kap) return;
  if (grafikGozcu) grafikGozcu.disconnect();
  let sonW = 0; grafikGozcu = new ResizeObserver(() => { const w = Math.round(kap.clientWidth); if (w && w !== sonW) { sonW = w; grafikCiz(kap, w); } });
  grafikGozcu.observe(kap);
}
function grafikCiz(kap, W) {
  const G = grafikTestler(), svg = $('#pkSvg'), ip = $('#pkIpucu'), H = 210, sol = 34, sag = 64, ust = 14, alt = 26;
  const v = G.map(netYuzde), ort = v.reduce((p, x) => p + x, 0) / v.length;
  const enAz = Math.min(0, Math.floor(Math.min(...v) / 25) * 25), Y0 = enAz, Y1 = 100;
  const X = i => sol + (G.length === 1 ? 0 : i / (G.length - 1)) * (W - sol - sag), Yp = val => ust + (Y1 - val) / (Y1 - Y0) * (H - ust - alt);
  const ns = 'http://www.w3.org/2000/svg', el = (ad, at, ebeveyn = svg) => { const e = document.createElementNS(ns, ad); for (const k in at) e.setAttribute(k, at[k]); ebeveyn.appendChild(e); return e; };
  svg.innerHTML = ''; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
  // ızgara ve eksen yazıları
  for (let g = Y0; g <= Y1; g += 25) { el('line', { x1: sol, x2: W - sag + 8, y1: Yp(g), y2: Yp(g), class: g === 0 ? 'gr-sifir' : 'gr-izgara' }); const t = el('text', { x: sol - 6, y: Yp(g) + 4, class: 'gr-eksen', 'text-anchor': 'end' }); t.textContent = '%' + g; }
  const ilk = el('text', { x: X(0), y: H - 6, class: 'gr-eksen', 'text-anchor': 'start' }); ilk.textContent = tarihKisa(G[0].t);
  const son = el('text', { x: X(G.length - 1), y: H - 6, class: 'gr-eksen', 'text-anchor': 'end' }); son.textContent = tarihKisa(G[G.length - 1].t);
  // ortalama çizgisi: kesikli, sonunda adı ve değeri
  el('line', { x1: sol, x2: W - sag + 4, y1: Yp(ort), y2: Yp(ort), class: 'gr-ort' });
  const ot = el('text', { x: W - sag + 8, y: Yp(ort) + 5, class: 'gr-etiket gr-ikinci' }); ot.textContent = `ort. %${Math.round(ort)}`;
  // çizgi ve noktalar
  el('polyline', { points: v.map((x, i) => `${X(i)},${Yp(x)}`).join(' '), class: 'gr-cizgi' });
  const denemeler = G.map((t, i) => denemeMi(t) ? i : -1).filter(i => i >= 0), yazili = new Set(denemeler.slice(-3));
  G.forEach((t, i) => {
    const dm = denemeMi(t); el('circle', { cx: X(i), cy: Yp(v[i]), r: dm ? 5.5 : 4, class: dm ? 'gr-nokta gr-den' : 'gr-nokta' });
    if (yazili.has(i)) { const yt = el('text', { x: X(i), y: Yp(v[i]) - 11, class: 'gr-etiket', 'text-anchor': i === 0 ? 'start' : i === G.length - 1 ? 'end' : 'middle' }); yt.textContent = netYaz(t.d - t.y / 4) + ' net'; }
  });
  // son nokta: değerini yazar (deneme değilse)
  const sI = G.length - 1;
  if (!yazili.has(sI)) { const yak = Math.abs(Yp(v[sI]) - Yp(ort)) < 14, st = el('text', yak ? { x: X(sI), y: Yp(v[sI]) + (v[sI] >= ort ? -10 : 20), class: 'gr-etiket', 'text-anchor': 'end' } : { x: X(sI) + 8, y: Yp(v[sI]) + 5, class: 'gr-etiket' }); st.textContent = '%' + Math.round(v[sI]); }
  // dokununca / üstüne gelince: dikey çizgi, vurgulu nokta, ipucu
  const dik = el('line', { y1: ust, y2: H - alt, class: 'gr-dik', visibility: 'hidden' }), vur = el('circle', { r: 6, class: 'gr-vurgu', visibility: 'hidden' });
  const goster = e => {
    const b = svg.getBoundingClientRect(), mx = (e.clientX - b.left) / b.width * W;
    let i = 0, enk = Infinity; G.forEach((_, j) => { const dx = Math.abs(X(j) - mx); if (dx < enk) { enk = dx; i = j; } });
    const t = G[i], x = X(i), y = Yp(v[i]);
    dik.setAttribute('x1', x); dik.setAttribute('x2', x); dik.setAttribute('visibility', 'visible'); vur.setAttribute('cx', x); vur.setAttribute('cy', y); vur.setAttribute('visibility', 'visible');
    ip.replaceChildren(); const ad = document.createElement('b'); ad.textContent = `${i + 1}. test · ${t.ad}`; const s1 = document.createElement('span'); s1.textContent = `${tarihKisa(t.t)} · ${t.n} soru`; const s2 = document.createElement('span'); s2.textContent = `${netYaz(t.d - t.y / 4)} net · %${Math.round(v[i])}`;
    ip.append(ad, s1, s2); ip.hidden = false;
    const kw = kap.clientWidth, iw = ip.offsetWidth, px = x / W * kw; ip.style.left = kis(px - iw / 2, 0, kw - iw) + 'px'; ip.style.top = Math.max(0, y / H * svg.clientHeight - ip.offsetHeight - 14) + 'px';
  };
  const gizle = () => { dik.setAttribute('visibility', 'hidden'); vur.setAttribute('visibility', 'hidden'); ip.hidden = true; };
  svg.onpointermove = goster; svg.onpointerdown = goster; svg.onpointerleave = e => { if (e.pointerType === 'mouse') gizle(); };
}

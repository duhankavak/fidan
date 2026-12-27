// Odak oturumları: odak ve mola blokları, zil, ekran uyanık kalsın.

// ---------- Odak ----------
let O = (() => { try { return JSON.parse(localStorage.getItem('fidan-odak')); } catch (e) { return null; } })(), ses = null, uyanik = null;
// Pomodoro: 25 dakika odak, 5 dakika mola; dört turun sonunda uzun mola.
const POMODORO = [['o', 25], ['m', 5, 'Su iç'], ['o', 25], ['m', 5, 'Esneme'], ['o', 25], ['m', 5, 'Gözünü dinlendir'], ['o', 25], ['m', 20, 'Yürüyüş']];
const HAZIR = { 'Pomodoro · 4×25': POMODORO, 'Kısa · 2×25': [['o', 25], ['m', 5, 'Su iç'], ['o', 25]], 'Derin · 2×50': [['o', 50], ['m', 10, 'Yürüyüş'], ['o', 50]], 'Sınav provası': [['o', 150]] };
const MOLA = ['Su iç', 'Esneme', 'Yürüyüş', 'Gözünü dinlendir', 'Atıştır', 'Yemek', 'Serbest'];
const odakYaz = () => { try { O ? localStorage.setItem('fidan-odak', JSON.stringify(O)) : localStorage.removeItem('fidan-odak'); } catch (e) { /* yalnız bellekte */ } };
const odakKalan = () => O.son ? O.son - Date.now() : O.kalan, blokMs = i => O.b[i][1] * 6e4;
// Sesi bir dokunuşla açar; iPhone sesi ancak dokunuşla başlatır.
function sesHazir() { try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); if (ses.state !== 'running') ses.resume(); } catch (e) { ses = null; } }
function cal() {
  if (!S.ayar.ses) return;
  try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); ses.resume(); [523, 659, 784].forEach((f, i) => { const o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime + .05 + i * .22; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .7); o.connect(g).connect(ses.destination); o.start(t); o.stop(t + .75); }); } catch (e) { /* ses açılamadı */ }
}
async function uyanikTut(v) { try { if (v && navigator.wakeLock && !uyanik) uyanik = await navigator.wakeLock.request('screen'); else if (!v && uyanik) { await uyanik.release(); uyanik = null; } if (uyanik) uyanik.onrelease = () => uyanik = null; } catch (e) { uyanik = null; } }
function odakKaydet(dk, t) { if (dk < 1) return; if (O) O.top = (O.top || 0) + dk; const id = uid() + Math.floor(Math.random() * 99); S.odak[id] = { t, dk }; if (O && KONU[O.k]) S.odak[id].k = O.k; Depo.yaz('odak', id); }
// 25 dakika ve üstü her odak bir domates sayılır.
const domates = (dolu, ad = '') => `<svg class="domates ${dolu}" viewBox="0 0 24 24" ${ad ? `role="img" aria-label="${ad}"` : 'aria-hidden="true"'}><path class="g" d="M12 6.2c5.6-1.6 9.6 1.7 9.6 6.7 0 4.9-4.1 8.9-9.6 8.9s-9.6-4-9.6-8.9c0-5 4-8.3 9.6-6.7z"/><path class="y" d="M12 7.4 8.2 9l.4-2.9L5.7 4.7l4 .1L12 1.8l2.3 3 4-.1-2.9 1.4.4 2.9z"/></svg>`;
const bugunDomates = () => Object.values(S.odak).filter(x => x.dk >= 25 && gunNo(new Date(x.t)) === gunNo()).reduce((p, x) => p + Math.floor(x.dk / 25), 0);
function odakTik() {
  if (!O) return; let gecti = false;
  while (O && O.son && Date.now() >= O.son) {
    const bitti = O.son, [tur, dk] = O.b[O.i]; gecti = true;
    if (tur === 'o') odakKaydet(dk, bitti);
    if (O.i + 1 >= O.b.length) { const top = O.top || 0; O = null; bildir(`Oturum bitti: ${top} dakika odaklandın. Ağacın büyüdü.`, 6000); uyanikTut(false); }
    else { O.i++; if (O.oto) O.son = bitti + blokMs(O.i); else { O.son = null; O.kalan = blokMs(O.i); O.bekle = true; } }
  }
  if (gecti) { cal(); odakYaz(); if (O) bildir(O.b[O.i][0] === 'o' ? 'Mola bitti, odak zamanı.' : O.i === O.b.length - 1 ? `Bütün odaklar tamam! Uzun molanı hak ettin: ${(O.b[O.i][2] || 'Serbest').toLocaleLowerCase('tr')}.` : `Mola zamanı: ${O.b[O.i][2] || 'Serbest'}`, 5000); if ($('#tam').hidden) ciz(); }
  odakGoster();
}
function odakGoster() {
  hapCiz(); if (!O) return; const k = Math.max(0, odakKalan()), e = $('#osure'); if (e) { e.textContent = sureYaz(Math.ceil(k / 1000)); $('#ohalka').style.strokeDashoffset = 816.8 * (1 - k / blokMs(O.i)); }
}
function hapCiz() { const h = $('#hap'); h.hidden = !O || sekme === 'odak'; if (!O) return; const m = O.b[O.i][0] === 'm'; h.className = m ? 'mola' : ''; h.textContent = `${m ? 'Mola' : 'Odak'} ${sureYaz(Math.ceil(Math.max(0, odakKalan()) / 1000))}${O.son ? '' : ' · durdu'}`; }
// Odaklanılacak konu: süre bu konuya yazılır, oturumdaki düğme de doğrudan onun testini açar.
const odakKonuHtml = () => `<div><b class="kucuk">Ne çalışacaksın?</b><div class="sec">${[['', 'Karışık'], ['par', 'Paragraf'], ['cum', 'Cümle'], ['kel', 'Sözcük'], ['soz', 'Mantık']].map(([k, a]) => `<button type="button" data-is="odakKonu" data-v="${k}" aria-pressed="${(S.plan.konu || '') === k}">${a}</button>`).join('')}</div></div>`;
IS.odakKonu = k => { S.plan.konu = k; planYaz(); };
IS.odakSoru = () => { if (S.aktif.test) return testEkran(); O && KONU[O.k] ? IS.konuSec(O.k) : IS.karisik(); };
function ekranOdak() {
  if (O) {
    const b = O.b[O.i], m = b[0] === 'm', sn = O.b[O.i + 1], no = O.b.slice(0, O.i + 1).filter(x => x[0] === 'o').length, tp = O.b.filter(x => x[0] === 'o').length;
    $('#ekran').innerHTML = `<h1 style="text-align:center">${m ? esc(b[2] || 'Mola') : 'Odaklan'}</h1><p class="soluk" style="text-align:center">${m ? 'Mola' : `${O.k ? KONU[O.k].ad + ' · ' : ''}${no}. odak, toplam ${tp}`}${O.bekle ? ', başlamaya hazır' : O.son ? '' : ', duraklatıldı'}</p>
    <div class="halka ${m ? 'mola' : ''}"><svg viewBox="0 0 280 280"><circle class="arka" cx="140" cy="140" r="130"/><circle class="on" id="ohalka" cx="140" cy="140" r="130" stroke-dasharray="816.8"/></svg><div><strong id="osure"></strong><span class="soluk">${O.son ? `bitiş ${saatYaz(O.son)}` : 'bekliyor'}</span></div></div>
    <div class="domatesler" role="img" aria-label="${tp} odaktan ${O.b.slice(0, O.i).filter(x => x[0] === 'o').length} tanesi bitti">${O.b.map((x, i) => x[0] === 'o' ? domates(i < O.i ? 'dolu' : i === O.i ? 'simdi' : '') : '').join('')}</div>
    <div class="serit" aria-hidden="true">${O.b.map((x, i) => `<i class="${x[0]} ${i < O.i ? 'gecti' : ''}" style="flex-grow:${x[1]}"></i>`).join('')}</div>
    <p class="soluk" style="text-align:center;margin-bottom:16px">${sn ? `Sırada: ${sn[0] === 'm' ? `${sn[1]} dk mola, ${esc((sn[2] || 'Serbest').toLocaleLowerCase('tr'))}` : `${sn[1]} dk odak`}` : 'Son bölüm'}</p>
    <div class="yigin"><button type="button" class="ana" data-is="${O.son ? 'odakDur' : 'odakSur'}">${O.son ? 'Duraklat' : O.bekle ? (m ? 'Molayı başlat' : 'Odağı başlat') : 'Sürdür'}</button>
    <div class="iki"><button type="button" class="yan" data-is="odakAtla">${m ? 'Molayı atla' : 'Sonrakine geç'}</button><button type="button" class="yan kirmizi" data-is="odakBitir">Oturumu bitir</button></div>
    ${m ? '' : `<button type="button" class="yan" data-is="odakSoru">${S.aktif.test ? 'Yarım teste dön' : O.k ? `Bu sürede ${KONU[O.k].ad.toLocaleLowerCase('tr')} çöz` : 'Bu sürede soru çöz'}</button>`}</div>`;
    return odakGoster();
  }
  const P = S.plan, top = P.b.reduce((p, x) => p + x[1], 0), od = P.b.filter(x => x[0] === 'o').reduce((p, x) => p + x[1], 0);
  $('#ekran').innerHTML = `<h1 style="margin-bottom:16px">Odak oturumu</h1>
  <div class="pomo"><div class="domatesler" aria-hidden="true">${domates('dolu').repeat(4)}</div><div><b>Pomodoro oturumu</b><p>Tek bir konu seç. 25 dakika yalnız ona çalış, 5 dakika ara ver. Dört turdan sonra 20 dakikalık uzun mola gelir.</p>${bugunDomates() ? `<p class="bugun">Bugün ${bugunDomates()} domates tamamladın.</p>` : ''}</div>
  ${odakKonuHtml()}<button type="button" class="ana" data-is="pomodoro">Pomodoro başlat</button></div>
  <h2>Kendi planın</h2><p class="soluk" style="margin:-4px 0 12px">${od} dakika odak, ${top - od} dakika mola. Şimdi başlarsan ${saatYaz(Date.now() + top * 6e4)} gibi biter.</p><div class="sec">${Object.keys(HAZIR).map(a => `<button type="button" data-is="hazir" data-v="${a}" aria-pressed="${JSON.stringify(HAZIR[a]) === JSON.stringify(P.b)}">${a}</button>`).join('')}</div>
  <div class="serit" aria-hidden="true">${P.b.map(x => `<i class="${x[0]}" style="flex-grow:${x[1]}"></i>`).join('')}</div>
  <button type="button" class="yan" data-is="odakBasla" ${P.b.length ? '' : 'disabled'}>Bu planı başlat</button>
  <h2>Bölümler</h2>${P.b.map((x, i) => `<div class="blk">${x[0] === 'o' ? '<b>Odak</b>' : `<select id="mola${i}" data-mola="${i}" aria-label="Mola türü">${MOLA.map(a => `<option ${a === x[2] ? 'selected' : ''}>${a}</option>`).join('')}</select>`}<div class="adim"><button type="button" data-is="blokDk" data-v="${i},-5" aria-label="5 dakika azalt">−</button><span>${x[1]} dk</span><button type="button" data-is="blokDk" data-v="${i},5" aria-label="5 dakika artır">+</button></div><button type="button" class="sil" data-is="blokSil" data-v="${i}" aria-label="Bölümü sil">×</button></div>`).join('')}
  <div class="iki" style="margin-top:12px"><button type="button" class="yan" data-is="blokEkle" data-v="o">Odak ekle</button><button type="button" class="yan kirmizi" data-is="blokEkle" data-v="m">Mola ekle</button></div>
  <div class="etiketli" style="margin-top:10px"><span><b>Bölümler kendiliğinden başlasın</b></span><div class="sec"><button type="button" data-is="oto" aria-pressed="${P.oto}">${P.oto ? 'Açık' : 'Kapalı'}</button></div></div>
  <p class="soluk kucuk">Ekran kilitlense de süre doğru işler, ama zil yalnızca uygulama ekrandayken çalar.</p>`;
}
const planYaz = () => { S.plan.t = Date.now(); Depo.yaz('plan'); ciz(); };
IS.hazir = v => { S.plan.b = HAZIR[v].map(x => [...x]); planYaz(); };
IS.blokDk = v => { const [i, d] = v.split(',').map(Number), x = S.plan.b[i]; x[1] = kis(x[1] + d, 5, 180); planYaz(); };
IS.blokSil = v => { S.plan.b.splice(+v, 1); planYaz(); };
IS.blokEkle = v => { if (S.plan.b.length >= 16) return bildir('Bir oturumda en çok 16 bölüm olabilir.'); S.plan.b.push(v === 'o' ? ['o', 25] : ['m', 5, 'Su iç']); planYaz(); };
IS.oto = () => { S.plan.oto = !S.plan.oto; planYaz(); };
IS.pomodoro = () => odakAc(POMODORO, true); IS.odakBasla = () => odakAc(S.plan.b, S.plan.oto);
const odakAc = (b, oto) => { O = { b: b.map(x => [...x]), i: 0, oto, son: 0, k: S.plan.konu || '' }; O.son = Date.now() + blokMs(0); odakYaz(); cal(); uyanikTut(true); ciz(true); };
IS.odakDur = () => { O.kalan = Math.max(0, O.son - Date.now()); O.son = null; O.bekle = false; odakYaz(); uyanikTut(false); ciz(); };
IS.odakSur = () => { O.son = Date.now() + O.kalan; O.bekle = false; odakYaz(); uyanikTut(true); ciz(); };
const kismi = () => { if (O.b[O.i][0] === 'o') odakKaydet(Math.floor((blokMs(O.i) - Math.max(0, odakKalan())) / 6e4), Date.now()); };
IS.odakAtla = () => { kismi(); if (O.i + 1 >= O.b.length) { O = null; uyanikTut(false); } else { O.i++; O.son = Date.now() + blokMs(O.i); O.bekle = false; } odakYaz(); ciz(); };
IS.odakBitir = () => { kismi(); O = null; odakYaz(); uyanikTut(false); bildir('Oturum bitti. Odaklandığın süre kaydedildi.'); ciz(true); };

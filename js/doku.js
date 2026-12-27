// Piksel dokular: 32×32'lik küçük desenler (tahta, taş, kiremit…) ve saydam zeminli resimler (yaprak, çiçek, örümcek ağı…).
// Bir desen f(x, y) sayı döndürürse yüzeyin kendi rengini açıp koyultur, [r, g, b] döndürürse rengi kendisi verir. y aşağıdan yukarı sayılır.

const DK = {}, DOKULAR = [];
const dok = (ad, f, w = 32, h = 32) => { DK[ad] = { i: DOKULAR.length, w, h }; DOKULAR.push(f); };
const hs = (x, y = 0, z = 0) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul((z | 0) + 17, 974634533); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// Kenarları birleşen hücre deseni: [hücre no, en yakın uzaklık, ikinci uzaklık]
function vor(x, y, b, s) {
  const n = 32 / b, cx = Math.floor(x / b), cy = Math.floor(y / b); let d1 = 99, d2 = 99, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const a = ((cx + i) % n + n) % n, c = ((cy + j) % n + n) % n, px = (cx + i + .2 + hs(a, c, s) * .6) * b, py = (cy + j + .2 + hs(a, c, s + 1) * .6) * b, d = Math.hypot(x + .5 - px, y + .5 - py);
    if (d < d1) { d2 = d1; d1 = d; id = a * 31 + c; } else if (d < d2) d2 = d;
  }
  return [id, d1, d2];
}
const tasDoku = (b, s, koyu = .62, bosluk = null) => (x, y) => { const [id, a, c] = vor(x, y, b, s); if (c - a < 1.15) return bosluk || koyu; const ust = vor(x, y + 1, b, s); return (.88 + hs(id, s) * .24) * (ust[2] - ust[1] < 1.15 ? 1.12 : 1); };
const cgr = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

// ---- Yüzeyler ----
dok('duz', () => 1);
dok('cim', (x, y) => hs(x, y, 1) < .05 ? .9 : hs(x, y, 2) < .05 ? 1.09 : 1 + (hs(x >> 2, y >> 2, 3) - .5) * .05);
dok('toprak', (x, y) => hs(x, y, 4) < .05 ? 1.14 : hs(x, y, 5) < .07 ? .84 : 1 + (hs(x >> 1, y >> 1, 6) - .5) * .1);
dok('surum', (x, y) => [.7, .8, .96, 1.1, 1.12, 1, .88, .76][y & 7] * (hs(x, y, 7) < .08 ? .9 : 1));
dok('tahtaD', (x, y) => { const p = x >> 2; if ((x & 3) === 3) return .62; if (y === Math.floor(hs(p, 1, 8) * 32)) return .66; return .92 + hs(p, 2, 8) * .15 - (hs(x, y >> 2, 9) < .16 ? .1 : 0); });
dok('tahtaY', (x, y) => { const p = y >> 2, k = y & 3; if (k === 0) return .62; if (x === Math.floor(hs(p, 3, 8) * 32)) return .7; return (k === 3 ? 1.08 : .97) + (hs(p, 4, 8) - .5) * .1 - (hs(x >> 2, y, 10) < .12 ? .08 : 0); });
dok('kutuk', (x, y) => [.58, .9, 1.1, 1][y & 3] * (hs(x >> 1, y >> 2, 11) < .08 ? .86 : 1));
dok('orgu', (x, y) => ((x >> 1) + (y >> 1)) & 1 ? ((y & 1) ? 1.08 : .95) : ((x & 1) ? .7 : .8));
dok('siva', (x, y) => hs(x, y, 12) < .05 ? .93 : hs(x, y, 13) < .04 ? 1.05 : 1);
dok('moloz', tasDoku(8, 20));
dok('kesme', (x, y) => { const r = y >> 3, xx = x + (r & 1) * 8, k = y & 7; if (k === 0 || (xx & 15) === 15) return .7; return (k === 7 ? 1.1 : 1) * (.93 + hs((xx & 31) >> 4, r, 14) * .12); });
dok('tugla', (x, y) => { const r = y >> 2, xx = (x + (r & 1) * 4) & 31, k = y & 3; if (k === 0 || (xx & 7) === 7) return [.86, .77, .68]; const t = (.86 + hs(xx >> 3, r, 15) * .28) * (k === 3 ? 1.1 : 1); return [.74 * t, .35 * t, .26 * t]; });
dok('kiremit', (x, y) => { const r = y >> 2, xx = (x + (r & 1) * 2) & 31, k = y & 3; if (k === 0) return .58; return (k === 3 ? 1.12 : k === 2 ? 1.02 : .93) * ((xx & 3) === 0 ? .8 : 1) * (.93 + hs(xx >> 2, r, 16) * .14); });
dok('pul', (x, y) => { const r = y >> 2, xx = (x + (r % 3) * 2) & 31, w = Math.floor(xx / 3), k = y & 3; if (k === 0) return .6; if (xx % 3 === 2) return .74; return .86 + hs(w, r, 17) * .28; });
dok('arduvaz', (x, y) => { const r = y >> 2, xx = (x + (r & 1) * 3) & 31, k = y & 3; if (k === 0) return .62; if (xx % 6 === 5) return .7; return (k === 3 ? 1.1 : 1) * (.84 + hs(Math.floor(xx / 6), r, 18) * .3); });
dok('saman', (x, y) => ((y & 7) === 0 ? .66 : (y & 7) === 1 ? .82 : 1) * (.86 + hs(x, y >> 2, 19) * .28));
dok('bakir', (x, y) => ((x & 7) === 0 ? 1.22 : (x & 7) === 7 ? .7 : 1) * ((y & 15) === 0 ? .84 : 1) * (hs(x >> 1, y >> 1, 21) < .1 ? .93 : 1));
dok('mermer', (x, y) => Math.abs(((x + y * 2 + Math.round(Math.sin(y * .39) * 3)) & 31) - 16) < 1 ? .88 : hs(x, y, 22) < .04 ? .95 : 1);
const CINI = ['bbbbbbbb', 'bwwbbwwb', 'bwbwwbwb', 'bbwyywbb', 'bbwyywbb', 'bwbwwbwb', 'bwwbbwwb', 'bbbbbbbb'], CR = { b: [.16, .42, .7], w: [.97, .97, .95], y: [.93, .72, .22] };
dok('cini', (x, y) => CR[CINI[y & 7][x & 7]]);
const MOZ = ['#e2665a', '#f2c14e', '#3f8fc0', '#f6ead2', '#4fae8a', '#e79aa6'].map(cgr);
dok('mozaik', (x, y) => { if ((x & 3) === 3 || (y & 3) === 3) return [.55, .5, .46]; return MOZ[Math.floor(hs(x >> 2, y >> 2, 23) * MOZ.length)]; });
dok('parke', tasDoku(4, 24, .66));
dok('cakil', (x, y) => [.78, .92, 1.03, 1.15][Math.floor(hs(x, y, 25) * 4)]);
dok('kayrak', tasDoku(8, 26, .7, [.47, .62, .36]));
dok('cam', (x, y) => ((x + y) & 15) < 3 ? [.93, .98, 1] : y < 5 ? [.45, .68, .84] : [.55, .79, .93]);
dok('vitray', (x, y) => { const [id, a, c] = vor(x, y, 8, 27); return c - a < 1.3 ? [.16, .14, .2] : [[.85, .25, .3], [.95, .73, .22], [.25, .5, .82], [.3, .66, .45], [.7, .45, .8]][id % 5]; });
dok('yun', (x, y) => { const k = hs(x >> 1, y >> 1, 28); return ((x + (y >> 1)) % 4 === 0 && k < .5) ? .84 : k > .8 ? 1.07 : .98; });
dok('benek', (x, y) => { const s = (a, b, z) => { const i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, q = (m, n) => hs(m & 3, n & 3, z); return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; }; return s(x / 8, y / 8, 29) > .54 ? [.2, .18, .2] : [.99, .97, .94]; });
dok('post', (x, y) => .95 + hs(x, y >> 1, 30) * .1);
dok('kaya', (x, y) => { const [id, a, c] = vor(x, y, 16, 31); return (c - a < 1.4 ? .74 : .92 + hs(id, 2, 3) * .14) * (hs(x, y, 32) < .08 ? .9 : hs(x, y, 33) < .05 ? 1.1 : 1) * ((y & 7) === 0 ? .9 : 1); });
dok('kitap', (x, y) => { const k = x >> 2; if ((x & 3) === 3) return [.25, .16, .1]; return [[.8, .3, .28], [.25, .45, .7], [.9, .7, .3], [.3, .55, .4]][Math.floor(hs(k, y >> 4, 34) * 4)]; });

// ---- Resimler (saydam zeminli) ----
const RP = { k: '#2a1c14', w: '#ffffff', W: '#d9dfe6', g: '#5cab4a', G: '#3b7d3a', l: '#93cf6c', y: '#ffd23f', Y: '#e0a020', o: '#f28a2e', r: '#e2385a', R: '#a81d35', p: '#ff9dbb', P: '#ff6f97', b: '#5fb4e8', B: '#2f6fb3', v: '#9b7ad6', V: '#6a4ea8', t: '#a8774a', T: '#6b4226', c: '#fff3d6', s: '#b9bfc6', S: '#7d858f', n: '#f6c9a0' };
const RPK = Object.fromEntries(Object.entries(RP).map(([k, v]) => [k, cgr(v)]));
const resim = (ad, rows, pal) => { const h = rows.length, w = Math.max(...rows.map(r => r.length)); dok(ad, (x, y) => { const c = y < h && x < w ? (rows[h - 1 - y][x] || '.') : '.'; if (c === '.') return null; return pal && pal[c] != null ? pal[c] : RPK[c] || +c / 8 + .1; }, w, h); };
// Rakamlı resimler gri tondadır; rengi yüzeyden alır: 5 en koyu, 9 en açık.
dok('yaprak', (x, y) => { if (x > 11 || y > 11) return null; const d = Math.hypot(x - 5.5, y - 5.5); if (d > 5.9 - hs(x, y, 40) * 2.1) return null; const k = hs(x >> 1, (y + (x & 1)) >> 1, 41); return k < .22 ? .8 : k > .76 ? 1.16 : 1; }, 12, 12);
dok('igne', (x, y) => { if (x > 9 || y > 9) return null; if (Math.abs(x - 4.5) > (10 - y) * .55 + .3) return null; if (y < 2 && hs(x, y, 42) < .5) return null; return hs(x, y, 43) < .3 ? .78 : hs(x, y, 44) > .8 ? 1.18 : 1; }, 10, 10);
resim('cimT', ['...8....', '.8.8...8', '.7.8..8.', '.77.8.7.', '8.7.7.7.', '.776776.', '.666676.'], {});
resim('cimU', ['..8.....', '..8..8..', '8.7..7.8', '.7776677', '.676676.'], {});
resim('otT', ['....8.....', '..8.7..8..', '..7.7.87..', '8.77778..8', '.7.777..7.', '.778767.7.', '..77677777', '.8.7676.7.', '..77767...', '...6667...', '...666....'], {});
resim('basak', ['...9...', '..989..', '.98.8..', '..989..', '.98.89.', '..989..', '.98.8..', '...7...', '...7...', '..67...', '...7.6.', '...76..'], {});
resim('fide', ['.8...8.', '.88.88.', '..878..', '...7...', '...6...'], {});
resim('papatya', ['...www...', '..wwWww..', '.wwyyyww.', '.wWyYyWw.', '.wwyyyww.', '..wwWww..', '...wgw...', '....G....', '.l..g..l.', '..lgGgl..', '....G....', '....G....']);
resim('lale', ['..P..P..', '.PPrPPr.', '.PrrPrr.', '.PrrrrR.', '.rrrrrR.', '..rrrR..', '...gG...', 'l..gG...', 'lg.gG..l', '.lggG.lg', '..lgGlg.', '...gG...']);
resim('lavanta', ['.v..v..v.', '.vV.vV.vV', '.vV.vV.vV', '.Vv.Vv.Vv', '.vV.vV.vV', '.Vv.Vv.Vv', '.vV.vV.vV', '..g..g..g', '..g..g.g.', '..gg.g.g.', '...gggg..', '....gg...']);
resim('gul', ['...PPrr..', '..PPrrrR.', '.PPrRrrR.', '.PrRPrrR.', '.PrrRrRR.', '..rrrRR..', '...gGG...', '.ll.g....', '.lgg g.ll', '...ggGgg.', '....gG...', '....gG...']);
resim('aycicegi', ['...Y.y.Y...', '..yyyyyyy..', '.YyyTTTyyY.', '.yyTTkTTyy.', '.yyTkTTTyy.', '.YyyTTTyyY.', '..yyyyyyy..', '...Y.y.Y...', '.....G.....', '..ll.G.....', '.lgggG.ll..', '....gGgggl.', '.....Ggg...', '.....G.....', '.....G.....', '.....G.....']);
resim('kaktus', ['....pP....', '...pyyP...', '...gglG...', '...glgG...', '.g.gglG...', 'gl.glgG.g.', 'gl.gglG.gG', 'gggglgG.gG', '.ggGglGggG', '...glgGgG.', '...gglG...', '...glgG...']);
resim('kirA', ['.w.', 'wyw', '.w.', '.g.']); resim('kirB', ['.y.', 'yoy', '.y.', '.g.']); resim('kirC', ['p.p', 'pPp', '.g.', '.g.']); resim('kirD', ['.v.', 'vVv', '.g.', '.g.']);
resim('mantar', ['.rrrr.', 'rwrrwr', 'rrrwrR', '..cc..', '..cc..']);
resim('lahana', ['..lggl..', '.lgllgl.', 'lgllllgl', 'GglllgG.', '.GgggG..']);
resim('kabak', ['...gG...', '.ooGoo..', 'oYoooYoo', 'oYooYYoo', 'oYoooYoo', '.oooooo.']);
resim('sarmasik', ['8.7..8..7..8.7..', '77677.767.776776', '.7687767.67.8767', '676.7.76776.7.76', '.77.67.767.77.7.', '7.6..76..6..76.7', '.7...7..7...7...', '6...6....6...6..'], {});
resim('agK', ['99999999999999999', '9.8....8......8..', '98.8..8.....8....', '9.8888....88.....', '9..8.8..88.......', '98.8..888........', '9.88.888.........', '9..888.8.........', '9.88.8..8........', '98....8..........', '9.8...8..........', '9..8.8...........', '98..8............', '9..8.............', '9.8..............', '98...............', '9................'], {});
dok('agT', (x, y) => { if (x > 21 || y > 21) return null; const a = x - 10.5, b = y - 10.5, d = Math.hypot(a, b), t = Math.atan2(b, a); const m = ((t / Math.PI * 4) % 1 + 1) % 1, isin = Math.min(m, 1 - m) * d * .785 < .5; const hal = (d + Math.cos(t * 8) * .7) % 3.4 < .95; return d < 10.6 && (isin || (hal && d > 1.5)) ? (hs(x, y, 50) < .15 ? .85 : 1) : null; }, 22, 22);
dok('agS', (x, y) => { // sarkan, kopuk ağ örtüsü
  const s = 31 - y, k = 7 + hs(x >> 2, 0, 51) * 24; if (s > k) return null; const dik = (x + Math.round(Math.sin(y * .4) * 1.2)) % 6 === 0, yat = (y + Math.round(Math.sin(x * .52) * 2) + 64) % 6 === 0, cap = (x + y) % 11 === 0 && hs(x >> 2, y >> 2, 52) < .5; return dik || yat || cap ? .95 : hs(x, y, 53) < .06 ? .8 : null; });
resim('orumcek', ['k..k..k..k', '.k..kk..k.', '..kkkkkk..', 'kkkkrrkkkk', '..kkkkkk..', '.k..kk..k.', 'k..k..k..k']);
resim('kalp', ['.PP.PP.', 'PprPrrP', 'PrrrrrP', '.PrrrP.', '..PrP..', '...P...'], { p: [1, .8, .86] });
resim('yildiz', ['...y...', '...y...', 'yyycyyy', '.yyyyy.', '..yyy..', '.yy.yy.', '.y...y.']);
resim('pirilti', ['..w..', '..c..', 'wcwcw', '..c..', '..w..']);
dok('duman', (x, y) => { if (x > 9 || y > 9) return null; const d = Math.hypot(x - 4.5, y - 4.5); return d > 4.6 - hs(x, y, 54) * .8 ? null : y > 5 ? 1.05 : y < 3 ? .86 : .97; }, 10, 10);
resim('zz', ['wwww.', '..w..', '.w...', 'wwww.']); resim('nota', ['..kkk', '..k.k', '..k.k', '.kk..', 'kkk..', '.k...']);
resim('damla', ['.b.', '.b.', 'bwb', 'bbb', '.b.']); resim('tuy', ['..rr', '.rR.', 'rR..', 'R...']); resim('toz', ['.c.', 'ccc', '.c.']); resim('yapr', ['.8.', '887', '.7.'], {});
resim('kelA', ['88...88', '988.889', '998k899', '.88k88.', '..8k8..'], {}); resim('kelB', ['...8...', '..88...', '..8k...', '..8k...', '...k...'], {});
resim('kusA', ['k.......k', '.kk...kk.', '..kk.kk..', '...kkk...']); resim('kusB', ['...kkk...', '..kk.kk..', '.kk...kk.', 'k.......k']);
dok('duz1', (x, y) => x < 4 && y < 4 ? 1 : null, 4, 4);
dok('bulut', (x, y) => { const T = [[7, 6, 6], [15, 8, 7.5], [24, 6, 6], [11, 5, 5], [20, 5, 5.5]]; if (y > 15) return null; const ic = T.some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.05) < r) && y > 1; return ic ? (y < 4 ? .84 : y < 7 ? .93 : 1.06) : null; }, 32, 16);
resim('topak', ['.88.', '8998', '8898', '.77.'], {}); resim('damlaY', ['8', '8', '8', '8', '7'], {});
const bubl = ic => { const o = ['..wwwwwwwwwww..', '.wwwwwwwwwwwww.']; for (let i = 0; i < 9; i++) { const r = ic[i] || '.........'; o.push('www' + [...r.padEnd(9, '.')].map(c => c === '.' ? 'w' : c).join('') + 'www'); } return o.concat(['.wwwwwwwwwwwww.', '..wwwwwwwwwww..', '......www......', '.......w.......']); };
resim('b_yem', bubl(['....y....', '...yYy...', '..yY.Yy..', '...yYy...', '..yY.Yy..', '...yYy...', '....Y....', '....Y....', '....Y....']));
resim('b_yumurta', bubl(['.........', '...SSS...', '..ScccS..', '.SccccnS.', '.ScccccS.', '.ScccnnS.', '..SnnnS..', '...SSS...']));
resim('b_sut', bubl(['...SSS...', '...bbb...', '...ScS...', '..ScccS..', '.ScccccS.', '.SbbbbbS.', '.ScccccS.', '.ScccccS.', '..SSSSS..']));
resim('b_yun', bubl(['.........', '..PPPPP..', '.PpPpPpP.', '.pPpPpPp.', '.PpPpPpP.', '.pPpPpPp.', '..PPPPP..', '......P..', '.......PP']));
resim('b_bal', bubl(['..TTTTT..', '..tttttt.', '.YyyyyyY.', '.YyccyyY.', '.YycyyyY.', '.YyyyyyY.', '.YyyyyyY.', '..YYYYY..']));
resim('b_peynir', bubl(['.........', '......yy.', '....yycy.', '..yyccYy.', '.ycccccy.', '.yyyyyyy.', '.yYyyyYy.', '.yyyYyyy.', '.YYYYYYY.']));
resim('b_kalp', bubl(['.........', '..rr.rr..', '.rprrrrR.', '.rrrrrrR.', '.rrrrrrR.', '..rrrrR..', '...rrR...', '....R....']));
resim('b_uzgun', bubl(['.........', '..k...k..', '..k...k..', '.........', '.b.kkk...', '.bk...k..', '.b.......']));
resim('b_sus', bubl(['.........', '...k..r.r', '..kk...r.', 'kkkk..r.r', 'kkkk.....', 'kkkk.....', '..kk.....', '...k.....']));

function dokuVeri() {
  const N = DOKULAR.length, d = new Uint8Array(N * 32 * 32 * 4);
  DOKULAR.forEach((f, i) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const c = f(x, y), o = (i * 1024 + y * 32 + x) * 4; if (c == null) continue; const v = Array.isArray(c) ? c : [c, c, c]; for (let k = 0; k < 3; k++) d[o + k] = Math.max(0, Math.min(255, Math.round(v[k] * 204))); d[o + 3] = 255; } });
  return d;
}

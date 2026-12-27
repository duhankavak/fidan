// Piksel sanatı: harf haritalarından SVG simgeler.
// Haritada '.' boşluk; öbür her harf palette bir renge karşılık gelir.

function pxSvg(rows, pal, cls = '') {
  const w = Math.max(...rows.map(r => r.length)), h = rows.length; let s = '';
  rows.forEach((r, y) => { let x = 0; while (x < r.length) { const c = r[x]; if (c === '.' || !pal[c]) { x++; continue; } let n = 1; while (r[x + n] === c) n++; s += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${pal[c]}"/>`; x += n; } });
  return `<svg class="px ${cls}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
}

const PP = { o: '#8a4f12', y: '#ffd23f', l: '#fff3b0', d: '#d9930f', k: '#4a2c14', w: '#fffaf0', r: '#d9483b', R: '#9c2c22', g: '#4caf50', G: '#2e7d32', b: '#7ec8f0', B: '#2f6fb3', t: '#a8774a', T: '#6b4226', s: '#a9a9a0', S: '#6d6d66', p: '#f59aa3', P: '#c9566a', c: '#e9dcc0', v: '#8c6cc8', n: '#ffb347', z: '#222222' };
const PX = {
  para: ['..oooooo..', '.oyyyyyyo.', 'oyllyyyddo', 'oylyyyddyo', 'oyyyydddyo', 'oyyyddyyyo', 'oyyydyyyyo', 'oyyyyyyyyo', '.oyyyyyyo.', '..oooooo..'],
  ev: ['.....rr.....', '....rrrr....', '...rrRRrr...', '..rrRRRRrr..', '.rrRRRRRRrr.', 'rrrrrrrrrrrr', '.cccccccccc.', '.cbbcttcbbc.', '.cbbcttcbbc.', '.cccctTcccc.', '.cccctTcccc.', '.kkkkkkkkkk.'],
  duvar: ['rrrrrcrrrrrc', 'RRRRRcRRRRRc', 'cccccccccccc', 'rrcrrrrrcrrr', 'RRcRRRRRcRRR', 'cccccccccccc', 'rrrrrcrrrrrc', 'RRRRRcRRRRRc', 'cccccccccccc', 'rrcrrrrrcrrr', 'RRcRRRRRcRRR', 'cccccccccccc'],
  cati: ['.....RR.....', '....RrrR....', '...RrrrrR...', '..RrRrrRrR..', '.RrrrrrrrrR.', 'RrRrrRrrRrrR', 'RrrrrrrrrrrR', 'RRRRRRRRRRRR', '.cccccccccc.', '.cccccccccc.', '.cccccccccc.', '.cccccccccc.'],
  pencere: ['tttttttttttt', 'tbbbbtbbbbbt', 'tbwbbtbbbbbt', 'twbbbtbbbbbt', 'tbbbbtbbbbbt', 'tttttttttttt', 'tbbbbtbbbbbt', 'tbbbbtbbbbbt', 'tbbbbtbbbbbt', 'tttttttttttt', 'TTTTTTTTTTTT', '.gPg.gPg.gPg'],
  kapi: ['...TTTTTT...', '..TttttttT..', '.TttttttttT.', '.TtTtttTttT.', '.TtTtttTttT.', '.TttttttttT.', '.TttttttyyT.', '.TttttttyyT.', '.TtTtttTttT.', '.TtTtttTttT.', '.TttttttttT.', 'ssssssssssss'],
  merdiven: ['........tttt', '........TTTT', '........t...', '......tttttt', '......TTTTTT', '......t.....', '....tttttttt', '....TTTTTTTT', '....t.......', '..tttttttttt', '..TTTTTTTTTT', 'ssssssssssss'],
  cit: ['.w...w...w..', 'www.www.www.', 'www.www.www.', 'wwwwwwwwwwww', 'cccccccccccc', 'www.www.www.', 'www.www.www.', 'wwwwwwwwwwww', 'cccccccccccc', 'www.www.www.', 'www.www.www.', 'gggggggggggg'],
  baca: ['....ss.ss...', '...s..s..s..', '....ss..ss..', '...ss......', '..rrrrrr....', '..cccccc....', '..rrcrrr....', '..RRcRRR....', '..rrrrcr....', 'rrRRRRcRrrrr', 'RRRRRRRRRRRR', 'RRRRRRRRRRRR'],
  yol: ['gggggsSggggg', 'ggggsssSgggg', 'gggggssggggg', 'ggggssSsgggg', 'gggsssssSggg', 'gggggsSsgggg', 'ggggsssssggg', 'gggsssSsssgg', 'ggssssssSsgg', 'gggssSsssSgg', 'gsssssssssSg', 'gssSssssssSg'],
  saat: ['...kkkkkk...', '..kwwwwwwk..', '.kwwwkwwwwk.', 'kwwwwkwwwwwk', 'kwwwwkwwwwwk', 'kwwwwkkkkwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kwwwwwwwwk.', '..kwwwwwwk..', '...kkkkkk...', '............'],
  soru: ['.kkkkkkkk...', '.kwwwwwwkk..', '.kwBBBBwwkk.', '.kwwwwwwwwk.', '.kwBBBBBBwk.', '.kwwwwwwwwk.', '.kwBBBBBwwk.', '.kwwwwwwwwk.', '.kwBBBBBBwk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.', '............'],
  dogru: ['............', '..........G.', '.........GG.', '........GG..', '.G.....GG...', '.GG...GG....', '..GG.GG.....', '...GGG......', '....G.......', '............', '............', '............'],
  hedef: ['....rrrr....', '..rrwwwwrr..', '.rwwrrrrwwr.', '.rwrwwwwrwr.', 'rwrwwrrwwrwr', 'rwrwrrrrwrwr', 'rwrwrrrrwrwr', 'rwrwwrrwwrwr', '.rwrwwwwrwr.', '.rwwrrrrwwr.', '..rrwwwwrr..', '....rrrr....'],
  grafik: ['............', '.........gg.', '.........gg.', '......gg.gg.', '......gg.gg.', '...gg.gg.gg.', '...gg.gg.gg.', 'g..gg.gg.gg.', 'gg.gg.gg.gg.', 'gg.gg.gg.gg.', 'kkkkkkkkkkkk', '............'],
  kilit: ['....kkkk....', '...k....k...', '..k......k..', '..k......k..', '.oooooooooo.', '.oyyyyyyyyo.', '.oyyykkyyyo.', '.oyyykkyyyo.', '.oyyyykyyyo.', '.oyyyyyyyyo.', '.oooooooooo.', '............'],
  kalp: ['............', '.PP....PP...', 'PppP..PppP..', 'PpwpPPpppP..', 'PpppppppppP.', '.PpppppppP..', '..PpppppP...', '...PpppP....', '....PpP.....', '.....P......', '............', '............'],
  yildiz: ['.....o......', '.....yo.....', '....yyyo....', 'oooyyyyyoooo', '.oyyyyyyyyo.', '..oyyyyyyo..', '...yyyyyy...', '..yyyooyyy..', '..yyo..oyy..', '.yo......oy.', '............', '............'],
  tohum: ['....kkkk....', '...kccccK...', '....kkkk....', '...kccccck..', '..kccccccck.', '.kccgggccck.', '.kccgPgcccck', '.kcccgccccck', '.kcccgGccccK', '.kccccccccck', '..kkkkkkkkk.', '............'],
  damla: ['.....B......', '.....B......', '....BbB.....', '....BbB.....', '...BbbbB....', '..BbwbbbB...', '..BwbbbbB...', '..BbbbbbB...', '...BbbbB....', '....BBB.....', '............', '............'],
  // Alt menünün piksel simgeleri
  // çiftlik arayüzü
  ses2: ['.....k......', '....kk...k..', '...kwk....k.', 'kkkkwk.k..k.', 'kwwwwk..k.k.', 'kwwwwk..k.k.', 'kwwwwk..k.k.', 'kkkkwk.k..k.', '...kwk....k.', '....kk...k..', '.....k......', '............'],
  ses1: ['.....k......', '....kk......', '...kwk......', 'kkkkwk.k....', 'kwwwwk..k...', 'kwwwwk..k...', 'kwwwwk..k...', 'kkkkwk.k....', '...kwk......', '....kk......', '.....k......', '............'],
  ses0: ['.....k......', '....kk......', '...kwk......', 'kkkkwk.r...r', 'kwwwwk..r.r.', 'kwwwwk...r..', 'kwwwwk..r.r.', 'kkkkwk.r...r', '...kwk......', '....kk......', '.....k......', '............'],
  carsi: ['...kkkkkk...', '..k......k..', '..k......k..', 'kkkkkkkkkkkk', 'kttTttTttTtk', 'kTttTttTttTk', '.kttTttTttk.', '.kTttTttTtk.', '.kttTttTttk.', '..kttTttTk..', '..kkkkkkkk..', '............'],
  gorev: ['............', 'kkkkkkkkkkkk', 'kwkwwwwwwkwk', 'kwwkwwwwkwwk', 'kwwwkwwkwwwk', 'kwwwwkkwwwwk', 'kwwkwwwwkwwk', 'kwkwwwwwwkwk', 'kkkkkkkkkkkk', '............', '............', '............'],
  yem: ['.....oo.....', '....oyyo....', '.oo.oyyo.oo.', '.oyoolyoyyo.', '..oyyooyyo..', '.oo.oyyo.oo.', '.oyyolyoyyo.', '..oyyooyyo..', '...oogGoo...', '.....gG.....', '.....gG.....', '.....gG.....'],
  dondur: ['...kkkkk....', '..k.....k.k.', '.k.......kk.', '.k......kkk.', 'k...........', 'k...........', 'k..........k', '...........k', '.kkk......k.', '.kk.......k.', '.k.k.....k..', '....kkkkk...'],
  arti: ['............', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '............'],
  eksi: ['............', '............', '............', '............', '............', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '............', '............', '............', '............', '............'],
  pati: ['............', '...kk..kk...', '..kttkkttk..', '..kttkkttk..', '.kkkk..kkkk.', 'kttk.kk.kttk', 'kttkkttkkttk', '.kkkttttkkk.', '..kttttttk..', '..kttttttk..', '...kkkkkk...', '............'],
  supurge: ['..........kk', '.........ktk', '........ktk.', '.......ktk..', '......ktk...', '.....ktk....', '...kkkk.....', '..kyyrk.....', '.kyyyyk.....', 'kyoyoyk.....', 'kyoyok......', 'kkkkk.......'],
  n_bahce: ['............', '......GG....', '.gg..GgGG...', 'gGGg.GGgg...', '.gGGgGG.....', '...ggG......', '.....G......', '.....G......', '...ttttt....', '..tTtTtTt...', '...ttttt....', '............'],
  n_sorular: ['.kkkkkkk....', '.kwwwwwkk...', '.kwBBwwwkk..', '.kwwwwwwwk..', '.kwBBBBBwk..', '.kwwwwwwwk..', '.kwBBBBwwk..', '.kwwwwwwwk..', '.kwBBBBBwk..', '.kwwwwwwwk..', '.kkkkkkkkk..', '............'],
  n_ciftlik: ['.....RR.....', '....RrrR....', '...RrrrrR...', '..RrrrrrrR..', '.RRRRRRRRRR.', '..cccccccc..', '..cbbcTTcc..', '..cbbcTTcc..', '..cccctTcc..', '..cccctTcc..', 'gggggggggggg', '............'],
  n_odak: ['....kkkk....', '.....kk.....', '...kkkkkk...', '..kwwwwwwk..', '.kwwwkwwwwk.', '.kwwwkwwwwk.', '.kwwwkkkwwk.', '.kwwwwwwwwk.', '.kwwwwwwwwk.', '..kwwwwwwk..', '...kkkkkk...', '............'],
  n_hatirla: ['....kkkkk...', '..kk.....k..', '.k........k.', 'kkk.......k.', '.k...kk...k.', '.....k....k.', '.....kkk..k.', '..........k.', '.k.......k..', '..kk...kk...', '....kkk.....', '............']
};
const pxIkon = (ad, cls) => pxSvg(PX[ad], PP, cls);
const PARA = pxIkon('para', 'para');

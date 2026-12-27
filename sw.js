// Fidan'ı telefonda saklar: internet olmadan da açılır. Yeni paket eksiksiz inmeden eskisi bırakılmaz.
const SURUM = '2026.12.27-5f99', DOSYA = {"js/util.js": "94ae9be2744b9a589cd617431a7c47d5f83f7284f6466331a738c950a0627fa1", "js/mantik.js": "032128dc789430a4c3a8ebdbc2cf1cf6d500ae218bbdbb2142c86e4ac703eedf", "js/mantik2.js": "d8a2c5564bc83a2401701cd2b96fb6d9c501107835413de52b3f958c1286cdeb", "js/sozel.js": "3d66494d1c414aba37289e2feb04ec6a55219b9199f14540882111d394bdc20c", "js/sozcuk.js": "ed6d5ae2ff1a7c7d5a49065f08e268124de98ce36ce67a686d72e07dd212cf8f", "js/sozel2.js": "a7e92e73c88c17691c3bc8ab6e857f0feaef6d6d39050acc20daa49288ef69ac", "js/sozel3.js": "7eb92c1dbcbac5ca249440db1bd0dbc9bca88278ec2b7774373308d69940f029", "js/sozel4.js": "c737e436b501bab0c533a514b1acd67b6eaadda6b83e617521e6fca16b52b593", "js/sozel5.js": "789d1fd84af053e2bc15457e21da26e36ad07687bffeea6db205618e9b81917c", "js/sozel6.js": "7c4110448ceac216623429a5d0aa9e2f7db4edf59c9f78342db114c49b478acb", "js/sozel7.js": "02ddd6e948802e53d52c336a4f879eb331e4492eb1993db6063f8c76c3b7a046", "js/banka.js": "737143cbf2e23c4765d0b4262a82a65e4c511e5b19d712d17e3420912f57e2ae", "js/agac.js": "e45f516b08c1db20e77d8af435b363b8a46f1a533255354f5b89de778746c484", "js/bitki.js": "a0f0860a18a2178aafba8eb87baf73564ebdd59e1271c22b6d53f6d24641c196", "js/depo.js": "16b3ed1403a132d34d190b92d6da76a0ace4f80238df6642845461a72e60da7f", "js/piksel.js": "b3086ba45cd8e0df42d9cac9b9f1cf04ce0cb7cd4cfc4e7777fec3db30145a6c", "js/app.js": "a74338c888e00e08995e2e0ed78f227f72d9c89728e76cdb6d59a62de46a4925", "js/odak.js": "4764dbf34011264e6921825a2435481c5bb2321daef7877e1f3a6b75f228391f", "js/doku.js": "293c4e952fa58f3f5c7b6cd710eaa405ec6d3119ec518d51d2daa0ab322f1c03", "js/gl3.js": "a34d227c86ac265a7d0366bcc72722abcbbb120033cddde45399c1ce7cffa6f4", "js/ev.js": "696e7e0547266d046704fa96fcc32bdb619c68060b41746fbcd24ced3f65bb8b", "js/yapi.js": "50d2440fb52673323b4814b641ace4a76d7e7e35524d07036d41db7d0c114342", "js/ciftlik.js": "c44f6756c812f59cef1973f2156c8a10402d54dc65a4f0cb2f0e0343c272b5ce", "js/defter.js": "b4bc190acd9aeda89eb8633511dad3fe8054be00979eff8b90103f4404beb9d0", "js/kitapcik.js": "75910c08de0e500cd08d8fd0d8019851b6fb315f459b140c1c18c7e2c9645a6a", "js/tasi.js": "88e79f00416b59318453e18869242bcfff50c9e8488ae3b2eb1415042b90ad61", "js/basla.js": "d76343de3ad08a11c4a900d070c3e1bdfcd2615d3705c2fe2790c5a69fbb8d2d", "app.css": "f0dc6fd1f1ce185ef78548afcde321c3166a1eb4bbe4116273ad23d16050c7f5", "js/kurulu.js": "edd0e904bd0569a6cfb2ab30e500b572d13e5a2a87afe44e64d112cf25467537", "ikon-180.png": "33f6d0e4793934226390b255353108847c7de10783ac4390bb24336b10635c26", "ikon-192.png": "d5aa51182feefef6946ff9501e27d2dd59bab2abf284f24687e2b8df334d1d9f", "ikon-512.png": "68054c9331e0355d34d14b1b28d115c4f70dfd2c925699d8b4b572433ef134e4", "index.html": "fe7e4d27bb626d500ae016b460a98b9b693bf09493b8e68b42641e44408f5f1b", "manifest.webmanifest": "3ee94643d6d66ec167d6549c02c6b11a216b7a83ec5c24a99dc090fde7e81122"};
const ON = 'fidan-' + SURUM, DIS = 'fidan-dis';
const DIS_ADRES = ['https://fonts.googleapis.com/', 'https://fonts.gstatic.com/', 'https://cdnjs.cloudflare.com/'];
const YAZI = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Nunito:wght@500;700;800&family=Jersey+10&display=swap';

async function indir(c, yol, oz) {
  const r = await fetch(new Request(`${yol}?s=${SURUM}`, { cache: 'reload' })); if (!r.ok) throw new Error(yol + ' ' + r.status);
  const b = await r.arrayBuffer();
  // Sayfa sürümünden, öteki dosyalar özetinden tanınır; yarım yayımlanmış bir paket kurulmaz.
  if (yol === 'index.html') { if (!new TextDecoder().decode(b).includes(SURUM)) throw new Error('eski sayfa'); }
  else if ([...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('') !== oz) throw new Error(yol + ' eski');
  await c.put(yol, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
}
async function yazilar() {
  const c = await caches.open(DIS), r = await fetch(YAZI); if (!r.ok) return; await c.put(YAZI, r.clone());
  const css = await r.text(), L = [...css.matchAll(/\/\* latin(?:-ext)? \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m => m[1]).concat(["https://fonts.gstatic.com/s/jersey10/v4/GftH7vZKsggXMf9n_J5n_5jh.woff2", "https://fonts.gstatic.com/s/jersey10/v4/GftH7vZKsggXMf9n_J5n8Zjh-1w.woff2"]);
  await Promise.all([...new Set(L)].map(async u => { if (!await c.match(u)) { const y = await fetch(u); if (y.ok) await c.put(u, y); } }));
}
addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(ON); try { await Promise.all(Object.entries(DOSYA).map(([y, o]) => indir(c, y, o))); } catch (h) { await caches.delete(ON); throw h; }
  await yazilar().catch(() => { /* yazı tipleri sonra da iner */ });
})()));
addEventListener('message', e => { if (e.data === 'gec') skipWaiting(); });
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('fidan-') && k !== ON && k !== DIS) await caches.delete(k); await clients.claim(); })()));
addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (!q.url.startsWith(registration.scope)) return;
    const yol = q.mode === 'navigate' ? 'index.html' : u.pathname.slice(new URL(registration.scope).pathname.length); if (!(yol in DOSYA)) return;
    e.respondWith(caches.open(ON).then(c => c.match(yol)).then(r => r || fetch(q)));
  } else if (DIS_ADRES.some(a => q.url.startsWith(a))) {
    e.respondWith(caches.open(DIS).then(async c => { const v = await c.match(q.url, { ignoreVary: true }); if (v) return v; const r = await fetch(q); if (r.ok || r.type === 'opaque') c.put(q.url, r.clone()).catch(() => { /* yer yok */ }); return r; }));
  }
});

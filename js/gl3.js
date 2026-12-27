// 3B piksel sanatı çizicisi (WebGL2). Sahne küçük çözünürlükte çizilir: güneş gölgesi, basamaklı ışık, gece lambaları,
// sonra piksel kalınlığında kenar çizgisi ve gökyüzü eklenir. Ekrana büyütülünce izometrik piksel sanatı gibi görünür.

// ---------- Ağ kurucu: modeller bu işlevlerle örülür ----------
// Köşe düzeni (16 sayı): konum 3, normal 3, doku yeri 2, renk 3, doku no 1, tabela kayması 2, sallanma 1, tür 1
const KIP = { kati: 0, ot: 1, isikli: 2, su: 3, yaprak: 4, hayal: 5 }; // ot ve hayal: kenar çizgisi yok
class Ag { constructor(k = 2048) { this.v = new Float32Array(16 * k); this.n = 0; } bos() { this.n = 0; return this; } yer(k) { if ((this.n + k) * 16 > this.v.length) { const y = new Float32Array(Math.max(this.v.length * 2, (this.n + k) * 16)); y.set(this.v); this.v = y; } } }
let ag = null, M = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], kip = 0, sal = 0, golgeAz = 1;
const MY = [];
const al = f => { MY.push(M.slice()); f(); M = MY.pop(); };
const it = (x, y, z) => { const m = M; m[9] += m[0] * x + m[3] * y + m[6] * z; m[10] += m[1] * x + m[4] * y + m[7] * z; m[11] += m[2] * x + m[5] * y + m[8] * z; };
const dnd = (i, j, a) => { const c = Math.cos(a), s = Math.sin(a), m = M; for (let k = 0; k < 3; k++) { const p = m[i + k], q = m[j + k]; m[i + k] = p * c + q * s; m[j + k] = q * c - p * s; } };
const dX = a => dnd(3, 6, a), dY = a => dnd(6, 0, a), dZ = a => dnd(0, 3, a);
const ol = (x, y = x, z = x) => { for (let k = 0; k < 3; k++) { M[k] *= x; M[3 + k] *= y; M[6 + k] *= z; } };
const RKB = {}; const rk = c => Array.isArray(c) ? c : RKB[c] || (RKB[c] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255));
const ton = (c, k) => rk(c).map(v => v * k), krs = (a, b, t) => { a = rk(a); b = rk(b); return a.map((v, i) => v + (b[i] - v) * t); };
const kipte = (k, s, f) => { const a = kip, b = sal; kip = k; sal = s; f(); kip = a; sal = b; };

function kose(x, y, z, nx, ny, nz, u, v, c, d, bx = 0, by = 0, s = 0) {
  const a = ag.v, m = M; let o = ag.n++ * 16;
  a[o++] = m[0] * x + m[3] * y + m[6] * z + m[9]; a[o++] = m[1] * x + m[4] * y + m[7] * z + m[10]; a[o++] = m[2] * x + m[5] * y + m[8] * z + m[11];
  a[o++] = m[0] * nx + m[3] * ny + m[6] * nz; a[o++] = m[1] * nx + m[4] * ny + m[7] * nz; a[o++] = m[2] * nx + m[5] * ny + m[8] * nz;
  a[o++] = u; a[o++] = v; a[o++] = c[0]; a[o++] = c[1]; a[o++] = c[2]; a[o++] = d; a[o++] = bx; a[o++] = by; a[o++] = s; a[o++] = kip;
}
// Dört köşeli yüz; normal köşelerden hesaplanır. uv: [[u,v]×4] (doku birimi: 4 dünya birimi = 1 tekrar)
function yuz(p, uv, c, doku = 'duz', n) {
  c = rk(c); const d = DK[doku].i; ag.yer(4);
  if (!n) { const [a, b, , e] = p, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - a[0], vy = e[1] - a[1], vz = e[2] - a[2]; n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l); }
  for (let i = 0; i < 4; i++) kose(p[i][0], p[i][1], p[i][2], n[0], n[1], n[2], uv[i][0], uv[i][1], c, d);
}
// Kutu: x,z ortası, y tabanı. o.yan / o.ust ayrı renk ya da doku verir.
function kutu(x, y, z, w, h, d, c, doku = 'duz', o) {
  const a = x - w / 2, b = x + w / 2, e = y + h, f = z - d / 2, g = z + d / 2, C = rk(c), t = DK[doku].i, q = .25, U = o && o.ust ? rk(o.ust) : C, ut = o && o.ustd ? DK[o.ustd].i : o && o.ust ? DK.duz.i : t, A = o && o.ao ? C.map(v => v * .8) : C;
  ag.yer(20);
  const y0 = (o && o.v0) || 0, v0 = y0 * q, v1 = (y0 + h) * q;
  kose(a, y, g, 0, 0, 1, a * q, v0, A, t); kose(b, y, g, 0, 0, 1, b * q, v0, A, t); kose(b, e, g, 0, 0, 1, b * q, v1, C, t); kose(a, e, g, 0, 0, 1, a * q, v1, C, t);
  kose(b, y, g, 1, 0, 0, -g * q, v0, A, t); kose(b, y, f, 1, 0, 0, -f * q, v0, A, t); kose(b, e, f, 1, 0, 0, -f * q, v1, C, t); kose(b, e, g, 1, 0, 0, -g * q, v1, C, t);
  kose(b, y, f, 0, 0, -1, -b * q, v0, A, t); kose(a, y, f, 0, 0, -1, -a * q, v0, A, t); kose(a, e, f, 0, 0, -1, -a * q, v1, C, t); kose(b, e, f, 0, 0, -1, -b * q, v1, C, t);
  kose(a, y, f, -1, 0, 0, f * q, v0, A, t); kose(a, y, g, -1, 0, 0, g * q, v0, A, t); kose(a, e, g, -1, 0, 0, g * q, v1, C, t); kose(a, e, f, -1, 0, 0, f * q, v1, C, t);
  kose(a, e, g, 0, 1, 0, a * q, -g * q, U, ut); kose(b, e, g, 0, 1, 0, b * q, -g * q, U, ut); kose(b, e, f, 0, 1, 0, b * q, -f * q, U, ut); kose(a, e, f, 0, 1, 0, a * q, -f * q, U, ut);
}
// Silindir ya da kesik koni
function sil(x, y, z, r0, r1, h, c, doku = 'duz', n = 8, o) {
  const C = rk(c), t = DK[doku].i, q = .25, U = o && o.ust ? rk(o.ust) : C, ut = o && o.ust ? DK.duz.i : t, e = (r0 - r1) / Math.max(.01, h); ag.yer(n * 8);
  for (let i = 0; i < n; i++) {
    const a0 = i / n * 6.2832, a1 = (i + 1) / n * 6.2832, c0 = Math.sin(a0), s0 = Math.cos(a0), c1 = Math.sin(a1), s1 = Math.cos(a1), u0 = a0 * r0 * q, u1 = a1 * r0 * q;
    kose(x + c0 * r0, y, z + s0 * r0, c0, e, s0, u0, 0, C, t); kose(x + c1 * r0, y, z + s1 * r0, c1, e, s1, u1, 0, C, t); kose(x + c1 * r1, y + h, z + s1 * r1, c1, e, s1, u1, h * q, C, t); kose(x + c0 * r1, y + h, z + s0 * r1, c0, e, s0, u0, h * q, C, t);
    if (r1 > .02) { kose(x, y + h, z, 0, 1, 0, 0, 0, U, ut); kose(x + c0 * r1, y + h, z + s0 * r1, 0, 1, 0, c0 * r1 * q, s0 * r1 * q, U, ut); kose(x + c1 * r1, y + h, z + s1 * r1, 0, 1, 0, c1 * r1 * q, s1 * r1 * q, U, ut); kose(x, y + h, z, 0, 1, 0, 0, 0, U, ut); }
  }
}
// Yumuşak köşeli top: e = 1 küre, küçüldükçe kutuya benzer. y ortasıdır.
const YUMB = {};
function yum(x, y, z, rx, ry, rz, c, doku = 'duz', e = .7) {
  const na = 9, nb = 6, K = YUMB[e] || (YUMB[e] = (() => { const g = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p), P = []; for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) { const b = (j / nb - .5) * Math.PI, a = i / na * 6.2832, cb = Math.cos(b), sb = Math.sin(b), ca = Math.cos(a), sa = Math.sin(a); P.push([g(cb, e) * g(sa, e), g(sb, e), g(cb, e) * g(ca, e), g(cb, 2 - e) * g(sa, 2 - e), g(sb, 2 - e), g(cb, 2 - e) * g(ca, 2 - e), i / na, j / nb]); } return P; })());
  const C = rk(c), t = DK[doku].i, us = (rx + rz) * .78, vs = ry * .75; ag.yer(na * nb * 4);
  const at = p => kose(x + p[0] * rx, y + p[1] * ry, z + p[2] * rz, p[3] / rx, p[4] / ry, p[5] / rz, p[6] * us, p[7] * vs, C, t);
  for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) { const a = j * (na + 1) + i; at(K[a]); at(K[a + 1]); at(K[a + na + 2]); at(K[a + na + 1]); }
}
// Ekrana dönük resim: g/yk dünya birimi. dik: true ise dünyada dik durur (ot, çiçek), değilse tamamen kameraya döner.
function res(x, y, z, g, yk, doku, c = '#ffffff', dik = true, n = [0, 1, 0]) {
  const D = DK[doku], C = rk(c), t = D.i, u = D.w / 32 - .0008, v = D.h / 32 - .0008, a = .0008; ag.yer(4);
  if (dik) { kose(x, y, z, ...n, a, a, C, t, -g / 2, 0, 0); kose(x, y, z, ...n, u, a, C, t, g / 2, 0, 0); kose(x, y + yk, z, ...n, u, v, C, t, g / 2, 0, sal); kose(x, y + yk, z, ...n, a, v, C, t, -g / 2, 0, sal); }
  else { kose(x, y, z, ...n, a, a, C, t, -g / 2, -yk / 2, sal); kose(x, y, z, ...n, u, a, C, t, g / 2, -yk / 2, sal); kose(x, y, z, ...n, u, v, C, t, g / 2, yk / 2, sal); kose(x, y, z, ...n, a, v, C, t, -g / 2, yk / 2, sal); }
}
// Dünyada sabit duran saydam levha (örümcek ağı, sarmaşık): p üç köşe — sol alt, sağ alt, sol üst
function levha(p, eu, ev, doku, c = '#ffffff', n, tu = 1, tv = 1) {
  const D = DK[doku], C = rk(c), u = D.w / 32 * tu - .0008, v = D.h / 32 * tv - .0008, t = D.i; ag.yer(8);
  const q = [p, p.map((a, i) => a + eu[i]), p.map((a, i) => a + eu[i] + ev[i]), p.map((a, i) => a + ev[i])], w = [[.0008, .0008], [u, .0008], [u, v], [.0008, v]];
  if (!n) { n = [eu[1] * ev[2] - eu[2] * ev[1], eu[2] * ev[0] - eu[0] * ev[2], eu[0] * ev[1] - eu[1] * ev[0]]; const l = Math.hypot(...n) || 1; n = n.map(a => a / l); }
  q.forEach((a, i) => kose(...a, ...n, ...w[i], C, t));
}
// Yaprak topu: küre yüzeyine dizilmiş yaprak resimleri
function yaprakTop(x, y, z, r, c, o = {}) {
  const n = o.n || Math.round(16 + r * r * 16), s = o.s || 1.15, sd = o.sd || Math.round(x * 31 + z * 57 + y * 7), C = c.map(rk);
  kipte(KIP.yaprak, o.sal ?? .5, () => {
    for (let i = 0; i < n; i++) {
      const yy = 1 - (i + .5) / n * 1.75, rr = Math.sqrt(Math.max(0, 1 - yy * yy)), a = i * 2.39996 + sd, d = [Math.cos(a) * rr, yy, Math.sin(a) * rr], k = hs(i, sd, 60), q = r * (.86 + k * .2);
      const ren = krs(C[0], C[1], kis(yy * .5 + .5 + (k - .5) * .5));
      res(x + d[0] * q, y + d[1] * q * (o.b || .85), z + d[2] * q, s, s, o.d || 'yaprak', k > .84 ? C[2] : ren, false, [d[0], d[1] + .25, d[2]]);
      if (o.meyve && k < o.meyveK && yy > -.55) kipte(KIP.kati, 0, () => yum(x + d[0] * (q + .28), y + d[1] * (q + .15) * .85, z + d[2] * (q + .28), .15, .15, .15, o.meyve, 'duz', 1));
      if (o.cicek && k > .5 && k < .5 + o.cicekK) res(x + d[0] * (q + .25), y + d[1] * (q + .2) * .85, z + d[2] * (q + .25), .4, .4, 'topak', o.cicek, false, [d[0], d[1] + .4, d[2]]);
    }
  });
}

// ---------- Gölgelendiriciler ----------
const V_ORTAK = `#version 300 es
precision highp float;
layout(location=0) in vec3 a_p;layout(location=1) in vec3 a_n;layout(location=2) in vec2 a_uv;layout(location=3) in vec3 a_c;layout(location=4) in float a_d;layout(location=5) in vec2 a_y;layout(location=6) in vec2 a_o;
uniform vec3 u_kay,u_sag,u_ust;uniform float u_t,u_ruz;
vec3 yer(){vec3 p=a_p+u_kay+u_sag*a_y.x+u_ust*a_y.y;float s=a_o.x*u_ruz;if(s>0.){float w=sin(u_t*1.6+a_p.x*.55+a_p.z*.4)+.5*sin(u_t*3.1+a_p.x*1.3);p.x+=w*s*.09;p.z-=w*s*.06;}return p;}`;
const V_ANA = V_ORTAK + `
uniform mat4 u_vp,u_im;out vec3 v_p,v_n,v_c;out vec2 v_uv;out vec3 v_g;flat out float v_d;flat out float v_k;
void main(){vec3 p=yer();v_p=p;v_n=a_n;v_uv=a_uv;v_c=a_c;v_d=a_d;v_k=a_o.y;float o=a_o.y>3.5&&a_o.y<4.5?.55:a_o.y==1.?.3:.09;v_g=(u_im*vec4(p+normalize(a_n)*o,1.)).xyz*.5+.5;gl_Position=u_vp*vec4(p,1.);}`;
const F_ANA = `#version 300 es
precision highp float;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform sampler2DArray u_dok;uniform sampler2DShadow u_gol;uniform vec3 u_gun,u_gr,u_ou,u_oa,u_s1,u_s2,u_sc;uniform float u_t,u_sol,u_kar,u_bul,u_gc;uniform vec4 u_l[14];uniform vec3 u_lc[14];uniform int u_ln;
in vec3 v_p,v_n,v_c,v_g;in vec2 v_uv;flat in float v_d;flat in float v_k;
layout(location=0) out vec4 o_r;layout(location=1) out vec4 o_n;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float g(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
const int B[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
void main(){
 vec4 t=texture(u_dok,vec3(v_uv,v_d));if(t.a<.5)discard;
 vec3 n=normalize(v_n),c=t.rgb*1.25*v_c;int k=int(v_k+.5);
 ivec2 q=ivec2(gl_FragCoord.xy);float by=(float(B[(q.y&3)*4+(q.x&3)])+.5)/16.;
 float gl=1.;if(v_g.x>0.&&v_g.x<1.&&v_g.y>0.&&v_g.y<1.)gl=step(.5,texture(u_gol,vec3(v_g.xy,v_g.z-.0012)));
 float bl=1.;if(u_bul>0.){float w=g(v_p.xz*.07+vec2(u_t*.035,u_t*.02))*.7+g(v_p.xz*.19+vec2(u_t*.05,0.))*.3;bl=1.-u_bul*smoothstep(.52,.6,w+(by-.5)*.05);}
 if(k==3){
  vec2 p=floor(v_p.xz*7.)/7.;float w;
  if(n.y<.5){vec2 a=vec2(floor(v_uv.x*30.),floor(v_uv.y*30.+u_t*9.));w=.55+.65*g(vec2(a.x*.9,a.y*.22));c=w>.98?vec3(1.):w>.8?u_s1*1.2:u_s2*1.1;}
  else{w=g(p*.9+vec2(u_t*.22,u_t*.1))+.55*g(p*2.1-vec2(u_t*.2,-u_t*.13));c=w>1.13?mix(u_s1,vec3(1.),.45):w>.86?u_s1:u_s2;float kp=v_c.r+.16*sin(u_t*1.3+p.x*2.+p.y);if(kp>.82)c=mix(c,vec3(.97,1.,1.),.85);}
  c*=u_ou*.75+u_gr*.75*gl*bl+.12;if(n.y>.5&&h(p+floor(u_t*2.))>.985)c+=u_gr*.7*gl;
  c+=u_sc*.1;
 }else{
  if(u_kar>0.&&n.y>.55&&k!=2){float w=g(v_p.xz*1.7)*.6+g(v_p.xz*5.)*.4;if(w<u_kar)c=vec3(.93,.96,1.)*(w>u_kar-.05?.9:1.);}
  if(u_sol>0.&&k!=2){float l=dot(c,vec3(.33,.5,.17));c=mix(c,vec3(l)*vec3(1.02,.96,.82),u_sol);}
  if(k!=2){
   float nl=k==1?max(.75,dot(n,u_gun)):dot(n,u_gun),b=smoothstep(-.1,.95,nl);
   if(k==4)b=smoothstep(-.35,.95,nl);
   b*=mix(gl,1.,k==4?.3:0.)*bl;b=floor(b*5.+(k==4||k==1?by*.5+.25:.5))/5.;
   vec3 is=mix(u_oa,u_ou,n.y*.5+.5)+u_gr*b;
   for(int i=0;i<u_ln;i++){vec3 d=u_l[i].xyz-v_p;float m=length(d),a=clamp(1.-m/u_l[i].w,0.,1.);if(a>0.){a=floor(a*a*5.+by)/5.;is+=u_lc[i]*a*(max(dot(n,d/m),0.)*.75+.35);}}
   c*=is;if(k==6)c=mix(c,vec3(1.,.82,.45)*(.86+.2*by),u_gc);
  }
 }
 o_r=vec4(c,1.);o_n=vec4(n*.5+.5,k==0||k==3||k==6?1.:k==4?.5:0.);
}`;
const V_GOL = V_ORTAK + `
uniform mat4 u_im;out vec2 v_uv;flat out float v_d;flat out float v_k;void main(){v_uv=a_uv;v_d=a_d;v_k=a_o.y;gl_Position=u_im*vec4(yer(),1.);}`;
const F_GOL = `#version 300 es
precision highp float;precision highp sampler2DArray;uniform sampler2DArray u_dok;in vec2 v_uv;flat in float v_d;flat in float v_k;
void main(){if(v_k>1.5&&v_k<3.5||v_k>4.5&&v_k<5.5)discard;if(texture(u_dok,vec3(v_uv,v_d)).a<.5)discard;}`;
const V_SON = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
const F_SON = `#version 300 es
precision highp float;uniform sampler2D u_r,u_n,u_d;uniform vec2 u_boy,u_kam;uniform vec3 u_g1,u_g2,u_gc,u_bc;uniform vec3 u_gp;uniform float u_yil,u_t,u_say,u_ay;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float g(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return g(p)*.55+g(p*2.1+3.)*.28+g(p*4.3+7.)*.17;}
const int B[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
float dr(ivec2 q){return texelFetch(u_d,clamp(q,ivec2(0),ivec2(u_boy)-1),0).r*220.;}
vec3 gok(ivec2 q,float by){
 vec2 p=vec2(q),v=p/u_boy;float y=clamp(v.y*1.15-.12,0.,1.);y=floor(y*14.+by)/14.;vec3 c=mix(u_g2,u_g1,y);
 if(u_yil>0.){vec2 s=floor((p+u_kam*.12)/1.);float w=h(s*.731+3.);if(w>.9965)c+=vec3(.9,.95,1.)*u_yil*(.55+.45*sin(u_t*2.+w*9000.));}
 float d=distance(p,u_gp.xy);
 if(u_ay>.5){if(d<u_gp.z){float e=distance(p,u_gp.xy+vec2(u_gp.z*.42,u_gp.z*.3));c=e<u_gp.z*.86?mix(c,u_gc,.12):u_gc*(h(floor(p/2.))>.86?.9:1.);}else c+=u_gc*.16*step(d+by*3.,u_gp.z*1.9);}
 else{c=mix(c,u_gc,(d<u_gp.z*2.6+by*5.-2.?.22:0.)+(d<u_gp.z*1.7+by*3.-1.?.25:0.));if(d<u_gp.z)c=mix(u_gc,vec3(1.,.99,.9),.55);}
 vec2 a=vec2((p.x+u_kam.x*.25)/62.+u_t*.012,(p.y+u_kam.y*.25)/26.);float w=fb(floor(a*vec2(62.,26.)/2.)*2./vec2(62.,26.)),e=.62-.14*smoothstep(.45,.0,v.y)+.05*smoothstep(.6,1.,v.y);
 if(w>e)c=mix(c,u_bc*(w>e+.07?1.:.9),w>e+.03?.92:.7);
 return c;}
void main(){
 ivec2 q=ivec2(gl_FragCoord.xy);float by=(float(B[(q.y&3)*4+(q.x&3)])+.5)/16.,d=dr(q);
 if(d>219.9){if(u_say>.5){o=vec4(0.);return;}o=vec4(gok(q,by),1.);return;}
 vec3 c=texelFetch(u_r,q,0).rgb;vec4 n=texelFetch(u_n,q,0);vec3 N=n.xyz*2.-1.;float e=0.,m=0.;
 for(int i=0;i<4;i++){ivec2 k=q+(i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1));float a=dr(k)-d;e=max(e,a);if(abs(a)<.5){vec3 b=texelFetch(u_n,clamp(k,ivec2(0),ivec2(u_boy)-1),0).xyz*2.-1.;vec3 f=N-b;if(dot(f,vec3(.3,1.,.3))>.0)m=max(m,length(f));}}
 if(n.a>.8){if(e>.75)c*=vec3(.5,.45,.55);else if(m>.45)c=min(c*1.2+.02,vec3(1.));}
 else if(n.a>.3){if(e>1.6)c*=vec3(.68,.68,.76);}
 o=vec4(c,1.);
}`;

// ---------- Çizici ----------
const G3 = {
  gl: null, P: {}, w: 0, h: 0, GB: 2048,
  prog(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); }
    return { p, u };
  },
  kur(tuval) {
    const gl = this.gl = tuval.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return false;
    this.P = { ana: this.prog(V_ANA, F_ANA), gol: this.prog(V_GOL, F_GOL), son: this.prog(V_SON, F_SON) };
    const dk = this.dok = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, dk); gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, 32, 32, DOKULAR.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, dokuVeri());
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, b);
    this.gt = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.gt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, this.GB, this.GB, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    this.gf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.gf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.gt, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    this.dizin = gl.createBuffer(); this.dizinN = 0; this.bosV = gl.createVertexArray(); this.hedef = this.oniz = null;
    return true;
  },
  dizinYer(q) { if (q <= this.dizinN) return; const gl = this.gl, n = Math.max(q, 16384, this.dizinN * 2), a = new Uint32Array(n * 6); for (let i = 0; i < n; i++) { const k = i * 4, o = i * 6; a[o] = k; a[o + 1] = k + 1; a[o + 2] = k + 2; a[o + 3] = k; a[o + 4] = k + 2; a[o + 5] = k + 3; } gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.dizin); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, a, gl.STATIC_DRAW); this.dizinN = n; },
  // Ağı ekran kartına yükler. oynak: her karede değişen ağ
  yukle(A, eski, oynak) {
    const gl = this.gl, o = eski || { b: gl.createBuffer(), va: gl.createVertexArray(), kap: 0, n: 0 }; this.dizinYer(A.n / 4);
    gl.bindVertexArray(o.va); gl.bindBuffer(gl.ARRAY_BUFFER, o.b);
    const v = A.v.subarray(0, A.n * 16);
    if (oynak && v.length <= o.kap) gl.bufferSubData(gl.ARRAY_BUFFER, 0, v); else if (oynak) { o.kap = Math.max(v.length * 1.5 | 0, 65536); gl.bufferData(gl.ARRAY_BUFFER, o.kap * 4, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, v); } else gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    if (!o.hazir) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.dizin); [[3, 0], [3, 3], [2, 6], [3, 8], [1, 11], [2, 12], [2, 14]].forEach(([n, k], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 64, k * 4); }); o.hazir = 1; }
    gl.bindVertexArray(null); o.n = A.n / 4 * 6; return o;
  },
  hedefYap(w, h) {
    const gl = this.gl, T = {}, dok2 = (f, i, t) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, t, null); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE); return x; };
    T.r = dok2(gl.RGBA, gl.RGBA8, gl.UNSIGNED_BYTE); T.n = dok2(gl.RGBA, gl.RGBA8, gl.UNSIGNED_BYTE); T.d = dok2(gl.DEPTH_COMPONENT, gl.DEPTH_COMPONENT24, gl.UNSIGNED_INT); T.w = w; T.h = h;
    T.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, T.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, T.r, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, T.n, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T.d, 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    return T;
  },
  hedefSil(T) { if (!T) return; const gl = this.gl; [T.r, T.n, T.d].forEach(x => gl.deleteTexture(x)); gl.deleteFramebuffer(T.f); },
  // K: kamera {r,u,f, x,y,z, o (piksel/birim)}, I: ışık, L: çizilecek [{va,n,kay}], cik: çıktı çerçevesi (yoksa ekran)
  ciz(K, I, L, T, cik, saydam) {
    const gl = this.gl, yolla = (P, o) => { for (const a in o) { const l = P.u[a]; if (l == null) continue; const v = o[a]; if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 3) gl.uniform3fv(l, v); else if (v.length === 2) gl.uniform2fv(l, v); } };
    const mat = (r, u, f, c, sx, sy, R) => { const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; return new Float32Array([r[0] * sx, u[0] * sy, -f[0] / R, 0, r[1] * sx, u[1] * sy, -f[1] / R, 0, r[2] * sx, u[2] * sy, -f[2] / R, 0, -dt(r, c) * sx, -dt(u, c) * sy, dt(f, c) / R, 1]); };
    const g = I.gun, gr = (() => { const l = Math.hypot(g[2], g[0]) || 1; return [g[2] / l, 0, -g[0] / l]; })(), gu = [g[1] * gr[2] - g[2] * gr[1], g[2] * gr[0] - g[0] * gr[2], g[0] * gr[1] - g[1] * gr[0]];
    const im = mat(gr, gu, g, I.orta, 1 / I.yar, 1 / I.yar, 70), vp = mat(K.r, K.u, K.f, [K.x, K.y, K.z], 2 * K.o / T.w, 2 * K.o / T.h, 110);
    const ciz = P => { for (const o of L) { if (!o || !o.n) continue; gl.uniform3fv(P.u.u_kay, o.kay || [0, 0, 0]); gl.bindVertexArray(o.va); gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_INT, 0); } };
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.dok);
    // 1) gölge haritası
    let P = this.P.gol; gl.useProgram(P.p); gl.bindFramebuffer(gl.FRAMEBUFFER, this.gf); gl.viewport(0, 0, this.GB, this.GB); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    gl.uniform1i(P.u.u_dok, 0); yolla(P, { u_im: im, u_sag: gr, u_ust: gu, u_t: I.t, u_ruz: I.ruz }); ciz(P); gl.disable(gl.POLYGON_OFFSET_FILL);
    // 2) sahne
    P = this.P.ana; gl.useProgram(P.p); gl.bindFramebuffer(gl.FRAMEBUFFER, T.f); gl.viewport(0, 0, T.w, T.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1i(P.u.u_dok, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.gt); gl.uniform1i(P.u.u_gol, 1);
    yolla(P, { u_vp: vp, u_im: im, u_sag: K.r, u_ust: K.u, u_t: I.t, u_ruz: I.ruz, u_gun: g, u_gr: I.gr, u_ou: I.ou, u_oa: I.oa, u_s1: I.s1, u_s2: I.s2, u_sc: I.g2, u_sol: I.sol, u_kar: I.kar, u_bul: I.bul, u_gc: I.gece });
    const ln = Math.min(14, I.lamba.length); gl.uniform1i(P.u.u_ln, ln); if (ln) { gl.uniform4fv(P.u.u_l, new Float32Array(I.lamba.slice(0, ln).flatMap(l => l.slice(0, 4)))); gl.uniform3fv(P.u.u_lc, new Float32Array(I.lamba.slice(0, ln).flatMap(l => l[4]))); }
    ciz(P);
    // 3) kenar çizgisi ve gökyüzü
    P = this.P.son; gl.useProgram(P.p); gl.bindFramebuffer(gl.FRAMEBUFFER, cik || null); gl.viewport(0, 0, T.w, T.h); gl.disable(gl.DEPTH_TEST);
    [T.r, T.n, T.d].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.uniform1i(P.u.u_r, 0); gl.uniform1i(P.u.u_n, 1); gl.uniform1i(P.u.u_d, 2);
    yolla(P, { u_boy: [T.w, T.h], u_kam: I.kam || [0, 0], u_g1: I.g1, u_g2: I.g2, u_gc: I.gc, u_bc: I.bc, u_gp: I.gp || [0, 0, 0], u_yil: I.yil, u_t: I.t, u_say: saydam ? 1 : 0, u_ay: I.ay ? 1 : 0 });
    gl.bindVertexArray(this.bosV); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
  },
  // Küçük resim: kur() ile örülen modeli saydam zeminde çizip veri adresi döndürür
  resimler: {},
  resim(anahtar, kur, w = 72, h = 72, o = {}) {
    if (this.resimler[anahtar]) return this.resimler[anahtar]; if (!this.gl || this.gl.isContextLost()) return '';
    const gl = this.gl, eski = ag, eM = M; ag = new Ag(1024); M = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]; kur(); const A = ag; ag = eski; M = eM; if (!A.n) return '';
    const K = kamera(o.yon ?? Math.PI / 4, 0, 0, 0, 1), dt = (a, i) => a[0] * A.v[i] + a[1] * A.v[i + 1] + a[2] * A.v[i + 2]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < A.n * 16; i += 16) { const x = dt(K.r, i) + A.v[i + 12], y = dt(K.u, i) + A.v[i + 13]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (o.kare) [x0, x1, y0, y1] = o.kare;
    K.o = Math.min((w - 4) / (x1 - x0), (h - 4) / (y1 - y0), o.enb || 26); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; [K.x, K.y, K.z] = [0, 1, 2].map(i => K.r[i] * cx + K.u[i] * cy);
    const T = this.hedefYap(w, h), C = this.hedefYap(w, h), Y = this.yukle(A), I = isikDurum(o.saat || 11); Object.assign(I, { t: 1, ruz: 0, sol: o.sol || 0, kar: 0, bul: 0, lamba: [], orta: [K.x, K.y, K.z], yar: Math.max(4, w / K.o * .9) });
    gl.bindFramebuffer(gl.FRAMEBUFFER, C.f); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.NONE]); this.ciz(K, I, [Y], T, C.f, true);
    const px = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, C.f); gl.readBuffer(gl.COLOR_ATTACHMENT0); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0);
    this.hedefSil(T); this.hedefSil(C); gl.deleteBuffer(Y.b); gl.deleteVertexArray(Y.va);
    return this.resimler[anahtar] = c.toDataURL();
  }
};
// Eğik izometrik kamera: 30° yukarıdan bakar, çizgiler 2:1 piksel basamağıyla iner.
function kamera(yon, x, y, z, o) {
  const e = Math.PI / 6, s = Math.sin(yon), c = Math.cos(yon), se = Math.sin(e), ce = Math.cos(e);
  return { r: [c, 0, -s], u: [-s * se, ce, -c * se], f: [s * ce, se, c * ce], x, y, z, o };
}

// ---------- Günün ışığı ----------
// saat, güneş rengi, gökten gelen ortam ışığı, yerden yansıyan, gök üstü, gök altı, yıldız
const IK = [
  [0, [.26, .33, .52], [.3, .36, .62], [.2, .22, .4], '#0b1238', '#2a3670', 1], [4.8, [.26, .33, .52], [.3, .36, .62], [.2, .22, .4], '#0d1540', '#33407a', 1],
  [5.9, [.62, .4, .42], [.5, .46, .66], [.38, .3, .4], '#39478c', '#f0a08c', .4], [7, [.85, .6, .4], [.6, .6, .7], [.46, .42, .44], '#6fa6e2', '#ffd3a8', 0],
  [9, [.66, .6, .46], [.62, .66, .74], [.5, .5, .5], '#5fb2ee', '#d3f0ff', 0], [13, [.62, .58, .48], [.66, .69, .75], [.54, .55, .53], '#4aa6ee', '#c4eaff', 0],
  [16, [.74, .6, .4], [.62, .63, .68], [.5, .48, .46], '#62aee6', '#ffe9bd', 0], [18, [.86, .5, .28], [.55, .5, .6], [.44, .36, .38], '#6a78c6', '#ffb37e', 0],
  [19.3, [.6, .34, .36], [.44, .4, .6], [.32, .27, .4], '#3f468f', '#ee8a80', .25], [20.6, [.3, .3, .48], [.34, .36, .6], [.23, .22, .4], '#1c2560', '#6a558c', .75],
  [21.8, [.26, .33, .52], [.3, .36, .62], [.2, .22, .4], '#0b1238', '#2a3670', 1], [24, [.26, .33, .52], [.3, .36, .62], [.2, .22, .4], '#0b1238', '#2a3670', 1]
];
function isikDurum(h) {
  let i = 0; while (i < IK.length - 2 && h >= IK[i + 1][0]) i++;
  const A = IK[i], B = IK[i + 1], t = (h - A[0]) / (B[0] - A[0]), m = k => krs(A[k], B[k], t), yil = A[6] + (B[6] - A[6]) * t;
  const gunduz = h > 5.6 && h < 19.6, f = gunduz ? (h - 5.6) / 14 : ((h - 19.6 + 24) % 24) / 10, a = .28 + f * (Math.PI - .56);
  const sg = [.7071, 0, -.7071], on = [.7071, 0, .7071], gy = .42 + .62 * Math.sin(f * Math.PI), v = [0, 1, 2].map(k => -sg[k] * Math.cos(a) * -.95 + on[k] * .38 + (k === 1 ? gy : 0)), l = Math.hypot(...v);
  const g1 = m(4), g2 = m(5), gece = kis(yil * 1.3), bc = krs(krs('#ffffff', g2, .25), '#39447c', gece * .82);
  return { gun: v.map(x => x / l), gr: m(1), ou: m(2), oa: m(3), g1, g2, yil, gece, bc, gc: gunduz ? krs('#ffb060', '#fff3b8', kis(Math.sin(f * Math.PI) * 1.6)) : rk('#f7f1cf'), ay: !gunduz, f, s1: krs(krs('#58c3dd', g1, .25), '#5f86d8', gece * .5), s2: krs(krs('#2f8fc0', g1, .25), '#33539e', gece * .5) };
}

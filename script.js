{
const V = window.RIVAYET;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azalt = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = s => String(s ?? '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');
const H = Object.fromEntries(V.hikayeler.map(h => [h.id, h]));
const FOTO = Object.fromEntries(V.fotograflar.map(f => [f.id, f]));
const SIRA = V.hikayeler.map(h => h.id);
const noKisa = h => h.no.split('-').pop();
const yilYaz = y => y == null ? 'Bilinmiyor' : (y < 0 ? 'MÖ ' + (-y) : String(y));
const sayi = n => n.toLocaleString('tr-TR');
const tostEl = $('#toast');
let tostZ;
function tost(m) { tostEl.textContent = m; tostEl.hidden = false; clearTimeout(tostZ); tostZ = setTimeout(() => tostEl.hidden = true, 2600); }

/* ---------- zaman ölçeği ---------- */
const DON = V.donemler;
const TOPW = DON.reduce((a, d) => a + d.agirlik, 0);
let acc = 0;
DON.forEach(d => { d.o = acc / TOPW * 1000; d.w = d.agirlik / TOPW * 1000; acc += d.agirlik; });
function yil2t(y) {
  if (y <= DON[0].bas) return 0;
  for (const d of DON) if (y <= d.bit) return d.o + (y - d.bas) / (d.bit - d.bas) * d.w;
  return 1000;
}
function t2yil(t) {
  for (const d of DON) { if (Math.abs(t - d.o) <= 1.01) return d.bas; if (Math.abs(t - d.o - d.w) <= 1.01) return d.bit; }
  for (const d of DON) if (t <= d.o + d.w + 1e-6) return Math.round(d.bas + (t - d.o) / d.w * (d.bit - d.bas));
  return DON[DON.length - 1].bit;
}
const donemOf = y => DON.find(d => y < d.bit) || DON[DON.length - 1];
const bantArka = (a, b) => 'linear-gradient(90deg,' + DON.map((d, i) => `${i % 2 ? a : b} ${(d.o / 10).toFixed(2)}% ${((d.o + d.w) / 10).toFixed(2)}%`).join(',') + ')';

/* ---------- ortak filtre durumu ---------- */
const F = { t0: 0, t1: 1000, eksen: 'olay', ilce: '', tur: '', kategori: '', kaynak: '', belgelenme: '', q: '' };
const eksenYil = h => F.eksen === 'olay' ? h.olay.yil : h.belge.yil;
function gecer(h) {
  const y = eksenYil(h);
  if (y == null) return false;
  if (F.t0 > 0 && y < t2yil(F.t0)) return false;
  if (F.t1 < 1000 && y > t2yil(F.t1)) return false;
  if (F.ilce && h.ilce !== F.ilce) return false;
  if (F.tur && h.mekanTuru !== F.tur) return false;
  if (F.kategori && h.kategori !== F.kategori) return false;
  if (F.kaynak && !h.kaynakTurleri.includes(F.kaynak)) return false;
  if (F.belgelenme && h.belgelenme !== F.belgelenme) return false;
  if (F.q) {
    const hay = norm([h.baslik, h.alt, h.mekan, h.ilce, h.ozet, h.etiketler.join(' '), h.kategori, h.mekanTuru, h.no].join(' '));
    if (!norm(F.q).split(/\s+/).filter(Boolean).every(w => hay.includes(w))) return false;
  }
  return true;
}
const filtreVar = () => F.t0 > 0 || F.t1 < 1000 || F.ilce || F.tur || F.kategori || F.kaynak || F.belgelenme || F.q;
function filtreSifirla() { Object.assign(F, { t0: 0, t1: 1000, ilce: '', tur: '', kategori: '', kaynak: '', belgelenme: '', q: '' }); }
const benzersiz = arr => [...new Set(arr)].sort((a, b) => a.localeCompare(b, 'tr'));
const SECENEK = {
  ilce: benzersiz(V.hikayeler.map(h => h.ilce)),
  tur: benzersiz(V.hikayeler.map(h => h.mekanTuru)),
  kategori: benzersiz(V.hikayeler.map(h => h.kategori)),
  kaynak: benzersiz(V.hikayeler.flatMap(h => h.kaynakTurleri)),
  belgelenme: Object.keys(V.belgelenmeOlcegi)
};

/* ---------- çizim yer tutucuları (plakalar) ---------- */
const TON = {
  gece: { g1: '#0b0a0c', g2: '#3a2f2b', uz: '#2e2725', orta: '#161412', on: '#0a0908', isik: '#ece6da', vurgu: '#a33644', su1: '#171413', su2: '#090808', tugla: '#3e1d1f', ahsap: '#2c2420' },
  sepya: { g1: '#b59e75', g2: '#e7d8b4', uz: '#a38c66', orta: '#7a6345', on: '#47372a', isik: '#f7edd5', vurgu: '#6e1a25', su1: '#a08a62', su2: '#6c5a3e', tugla: '#6b4b36', ahsap: '#6e563c' },
  gri: { g1: '#6c6862', g2: '#bdb7ab', uz: '#8d8880', orta: '#5a5650', on: '#2b2926', isik: '#f2ede4', vurgu: '#7a2230', su1: '#5f5c57', su2: '#383633', tugla: '#4f3a37', ahsap: '#4a433c' }
};
let pid = 0;
const rng = s => { s = (s % 2147483646) + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const tohum = str => [...String(str)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 2147483646, 7);
const f1 = n => +n.toFixed(1);
const kubbe = (cx, y, r, f, ry) => `<path d="M${f1(cx - r)} ${y}A${r} ${ry || r * .78} 0 0 1 ${f1(cx + r)} ${y}Z" fill="${f}"/><path d="M${cx} ${f1(y - (ry || r * .78))}v-${f1(r * .22)}" stroke="${f}" stroke-width="${Math.max(1.2, r * .05)}"/>`;
function minare(x, y, h, w, f) {
  const k = h * .62, k2 = h * .82;
  return `<rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${w}" height="${h}" fill="${f}"/><rect x="${f1(x - w * .8)}" y="${f1(y - k)}" width="${f1(w * 1.6)}" height="${f1(w * .45)}" fill="${f}"/><rect x="${f1(x - w * .75)}" y="${f1(y - k2)}" width="${f1(w * 1.5)}" height="${f1(w * .4)}" fill="${f}"/><path d="M${f1(x - w * .62)} ${f1(y - h)}L${x} ${f1(y - h - w * 3.4)}L${f1(x + w * .62)} ${f1(y - h)}Z" fill="${f}"/><path d="M${x} ${f1(y - h - w * 3.4)}v-${f1(w * .9)}" stroke="${f}" stroke-width="1"/>`;
}
const pencere = (x, y, w, h, kol, sat, f, r, oran = .3, isik) => {
  let s = '';
  const gx = w / kol, gy = h / sat;
  for (let i = 0; i < kol; i++) for (let j = 0; j < sat; j++) {
    const yan = r() < oran;
    s += `<rect x="${f1(x + i * gx + gx * .3)}" y="${f1(y + j * gy + gy * .25)}" width="${f1(gx * .4)}" height="${f1(gy * .5)}" fill="${yan ? isik : f}" ${yan ? 'opacity=".8"' : ''}/>`;
  }
  return s;
};
const servi = (x, y, h, w, f) => `<path d="M${x} ${f1(y - h)}Q${f1(x + w)} ${f1(y - h * .45)} ${f1(x + w * .45)} ${y}L${f1(x - w * .45)} ${y}Q${f1(x - w)} ${f1(y - h * .45)} ${x} ${f1(y - h)}Z" fill="${f}"/>`;
const ay = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="${c.isik}" opacity=".05"/><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="${c.isik}" opacity=".07"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c.isik}" opacity=".92"/>`;
const yildiz = (r, c, n = 40, ymax = 220) => Array.from({ length: n }, () => `<circle cx="${f1(r() * 800)}" cy="${f1(r() * ymax)}" r="${f1(.4 + r() * 1.1)}" fill="${c.isik}" opacity="${f1(.25 + r() * .5)}"/>`).join('');
const dalga = (r, c, y0, y1, n = 26, op = .18) => Array.from({ length: n }, () => { const y = y0 + r() * (y1 - y0), x = r() * 800, w = 20 + r() * 90 * ((y - y0) / (y1 - y0) + .3); return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="1.2" fill="${c.isik}" opacity="${f1(op * (.4 + r() * .6))}"/>`; }).join('');
let sisN = 0;
const sisB = (y, h, c, cls = 'sis', op = .09) => { const k = 'sf' + (++sisN); return `<defs><linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.isik}" stop-opacity="0"/><stop offset=".5" stop-color="${c.isik}" stop-opacity="${op * 1.6}"/><stop offset="1" stop-color="${c.isik}" stop-opacity="0"/></linearGradient></defs><g class="${cls}"><rect x="-100" y="${y}" width="1000" height="${h}" fill="url(#${k})"/><rect x="140" y="${f1(y + h * .25)}" width="460" height="${f1(h * .6)}" fill="url(#${k})"/></g>`; };
const cizik = r => '<g opacity=".35">' + Array.from({ length: 7 }, () => { const x = r() * 800; return `<path d="M${f1(x)} 0L${f1(x + (r() - .5) * 30)} 500" stroke="#3a2c1c" stroke-width="${f1(.4 + r() * .8)}" opacity="${f1(.2 + r() * .5)}"/>`; }).join('') + Array.from({ length: 22 }, () => `<circle cx="${f1(r() * 800)}" cy="${f1(r() * 500)}" r="${f1(.6 + r() * 2)}" fill="#3a2c1c" opacity=".35"/>`).join('') + '</g>';

const CIZ = {
  skyline(c, r, id) {
    let s = yildiz(r, c, 46, 230) + ay(612, 118, 24, c);
    s += `<path d="M0 318Q120 292 260 300T520 292T800 306V360H0Z" fill="${c.uz}" opacity=".85"/>`;
    const f = c.orta;
    let g = `<path d="M0 362V334Q90 312 180 316Q330 304 470 306Q620 300 800 322V362Z" fill="${f}"/>`;
    g += `<rect x="52" y="226" width="22" height="96" fill="${f}"/><path d="M48 228L63 184L78 228Z" fill="${f}"/><rect x="46" y="232" width="34" height="5" fill="${f}"/>`;
    g += kubbe(185, 300, 46, f) + kubbe(140, 314, 24, f) + kubbe(230, 314, 24, f) + minare(118, 316, 88, 5, f) + minare(132, 316, 72, 4, f) + minare(240, 316, 72, 4, f) + minare(254, 316, 88, 5, f);
    g += `<rect x="352" y="292" width="140" height="22" fill="${f}"/>` + kubbe(422, 294, 40, f) + kubbe(382, 304, 24, f) + kubbe(462, 304, 24, f) + minare(340, 314, 96, 5, f) + minare(356, 314, 104, 5, f) + minare(488, 314, 104, 5, f) + minare(504, 314, 96, 5, f) + minare(326, 316, 78, 4, f) + minare(518, 316, 78, 4, f);
    g += `<rect x="560" y="286" width="96" height="30" fill="${f}"/>` + kubbe(608, 288, 50, f, 30) + minare(552, 316, 92, 6, f) + minare(566, 316, 80, 4, f) + minare(652, 316, 80, 4, f) + minare(666, 316, 92, 6, f);
    for (let i = 0; i < 40; i++) { const x = r() * 800, w = 10 + r() * 22, h = 8 + r() * 18; g += `<rect x="${f1(x)}" y="${f1(334 - h + r() * 10)}" width="${f1(w)}" height="${f1(h + 30)}" fill="${f}"/>`; }
    s += g;
    for (let i = 0; i < 70; i++) s += `<rect x="${f1(r() * 800)}" y="${f1(318 + r() * 34)}" width="1.6" height="2" fill="${c.isik}" opacity="${f1(.3 + r() * .5)}"/>`;
    s += `<rect y="360" width="800" height="140" fill="url(#${id}s)"/>`;
    s += `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.su1}"/><stop offset="1" stop-color="${c.su2}"/></linearGradient></defs>`;
    for (let i = 0; i < 22; i++) { const y = 366 + i * 6 + r() * 3, w = 10 + i * 3.2 + r() * 12; s += `<rect x="${f1(612 - w / 2 + (r() - .5) * 10)}" y="${f1(y)}" width="${f1(w)}" height="1.6" fill="${c.isik}" opacity="${f1(.55 - i * .02)}"/>`; }
    s += dalga(r, c, 364, 498, 34, .14);
    s += `<g transform="translate(232 404)"><path d="M0 0H92L84 12H8Z" fill="${c.on}"/><rect x="18" y="-12" width="52" height="12" fill="${c.on}"/><rect x="36" y="-22" width="8" height="10" fill="${c.on}"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${22 + i * 7}" y="-8" width="3" height="3" fill="${c.isik}" opacity=".8"/>`).join('')}</g>`;
    s += [[150, 150], [190, 130], [700, 200]].map(([x, y]) => `<path d="M${x} ${y}q6 -6 12 0q6 -6 12 0" fill="none" stroke="${c.isik}" stroke-width="1.4" opacity=".55"/>`).join('');
    s += sisB(300, 46, c, 'sis', .07) + sisB(338, 30, c, 'sis2', .06);
    return s;
  },
  sarnic(c, r, id) {
    const vx = 400, vy = 225;
    let s = `<rect width="800" height="500" fill="${c.on}" opacity=".55"/><defs><radialGradient id="${id}l"><stop offset="0" stop-color="#e9b98a" stop-opacity=".55"/><stop offset="1" stop-color="#e9b98a" stop-opacity="0"/></radialGradient></defs>`;
    s += `<ellipse cx="${vx}" cy="${vy + 10}" rx="160" ry="90" fill="url(#${id}l)" opacity=".7"/>`;
    for (let i = 9; i >= 0; i--) {
      const d = 1 / (1 + i * .55), cw = 52 * d, ust = vy - 250 * d, alt = vy + 205 * d, op = .35 + .65 * (1 - i / 10);
      for (const sgn of [-1, 1]) for (const kat of [0, 1]) {
        const x = vx + sgn * (30 + (kat ? 330 : 150) * d);
        if (kat && i < 1) continue;
        s += `<g opacity="${f1(op)}"><rect x="${f1(x - cw / 2)}" y="${f1(ust)}" width="${f1(cw)}" height="${f1(alt - ust)}" fill="${c.orta}"/><rect x="${f1(x - cw / 2 + (sgn < 0 ? cw * .72 : 0))}" y="${f1(ust)}" width="${f1(cw * .28)}" height="${f1(alt - ust)}" fill="${c.isik}" opacity=".13"/><rect x="${f1(x - cw * .75)}" y="${f1(ust - 10 * d)}" width="${f1(cw * 1.5)}" height="${f1(14 * d)}" fill="${c.orta}"/>`;
        s += `<rect x="${f1(x - cw / 2)}" y="${f1(alt + 4 * d)}" width="${f1(cw)}" height="${f1((alt - ust) * .45)}" fill="${c.orta}" opacity=".28"/>`;
        s += `<ellipse cx="${f1(x)}" cy="${f1(alt)}" rx="${f1(cw * 1.4)}" ry="${f1(cw * .5)}" fill="url(#${id}l)"/></g>`;
      }
      s += `<path d="M${f1(vx - 30 - 150 * d)} ${f1(ust - 4 * d)}Q${vx} ${f1(ust - 120 * d)} ${f1(vx + 30 + 150 * d)} ${f1(ust - 4 * d)}" fill="none" stroke="${c.orta}" stroke-width="${f1(16 * d)}" opacity="${f1(op)}"/>`;
    }
    s += `<rect y="${vy + 205}" width="800" height="${500 - vy - 205}" fill="${c.su2}" opacity=".55"/>` + dalga(r, c, vy + 30, 498, 30, .1);
    s += `<g transform="translate(232 400) rotate(180)" opacity=".8"><path d="M-46 0Q-46 -40 0 -44Q46 -40 46 0Z" fill="${c.orta}"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${-36 + i * 12} -30q-8 -10 2 -20q8 -8 -2 -16" stroke="${c.isik}" stroke-width="1.4" fill="none" opacity=".16"/>`).join('')}</g>`;
    return s;
  },
  kule(c, r, id) {
    let s = (c === TON.gece ? yildiz(r, c, 30, 200) : '') + ay(170, 110, 20, c);
    s += `<path d="M0 304Q200 296 400 300T800 298V312H0Z" fill="${c.uz}"/>`;
    s += kubbe(610, 300, 20, c.uz) + minare(580, 300, 40, 3, c.uz) + minare(640, 300, 40, 3, c.uz) + kubbe(700, 302, 14, c.uz);
    s += `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.su1}"/><stop offset="1" stop-color="${c.su2}"/></linearGradient></defs><rect y="310" width="800" height="190" fill="url(#${id}s)"/>`;
    s += dalga(r, c, 316, 498, 40, .16);
    const t = `<path d="M362 352Q380 330 430 334H560Q600 336 612 354Z" fill="${c.on}"/><rect x="452" y="214" width="54" height="128" fill="${c.orta}"/><rect x="452" y="214" width="9" height="128" fill="${c.isik}" opacity=".12"/><rect x="506" y="290" width="62" height="52" fill="${c.orta}"/><path d="M502 290L536 270L572 290Z" fill="${c.orta}"/><rect x="444" y="206" width="70" height="8" fill="${c.orta}"/><rect x="467" y="178" width="24" height="28" fill="${c.isik}" opacity=".82"/><path d="M462 178L479 152L496 178Z" fill="${c.orta}"/><path d="M479 152V134" stroke="${c.orta}" stroke-width="2"/><path d="M466 244a6 6 0 0 1 12 0v14h-12Z M482 244a6 6 0 0 1 12 0v14h-12Z" fill="${c.on}"/><rect x="518" y="304" width="8" height="12" fill="${c.isik}" opacity=".6"/><rect x="540" y="304" width="8" height="12" fill="${c.isik}" opacity=".6"/>`;
    s += t + `<g transform="translate(0 704) scale(1 -1)" opacity=".16">${t}</g>`;
    s += `<rect x="472" y="356" width="14" height="140" fill="${c.isik}" opacity=".06"/>`;
    return s;
  },
  kubbe(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 34, 180) + ay(660, 100, 18, c) : '');
    const f = c.orta;
    s += `<rect x="190" y="300" width="420" height="130" fill="${f}"/><rect x="250" y="262" width="300" height="44" fill="${f}"/>`;
    s += kubbe(300, 268, 52, f) + kubbe(500, 268, 52, f) + `<path d="M292 262A108 64 0 0 1 508 262Z" fill="${f}"/><path d="M400 198v-16" stroke="${f}" stroke-width="3"/>`;
    for (let i = 0; i < 20; i++) s += `<rect x="${304 + i * 10}" y="250" width="4" height="9" fill="${c.isik}" opacity=".35"/>`;
    s += `<rect x="190" y="300" width="420" height="4" fill="${c.isik}" opacity=".12"/><rect x="170" y="330" width="30" height="100" fill="${f}"/><rect x="600" y="330" width="30" height="100" fill="${f}"/>`;
    s += minare(160, 430, 200, 9, f) + minare(208, 430, 170, 6, f) + minare(592, 430, 170, 6, f) + minare(640, 430, 200, 9, f);
    s += `<rect y="428" width="800" height="72" fill="${c.on}"/>`;
    for (let i = 0; i < 16; i++) { const x = r() < .5 ? r() * 190 : 610 + r() * 190; s += `<circle cx="${f1(x)}" cy="${f1(440 + r() * 40)}" r="${f1(22 + r() * 26)}" fill="${c.on}"/>`; }
    s += sisB(380, 40, c, 'sis', .06);
    return s;
  },
  minare(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 30, 160) : '') + ay(120, 90, 16, c);
    const f = c.orta;
    s += `<rect x="215" y="318" width="370" height="100" fill="${f}"/><rect x="335" y="236" width="130" height="40" fill="${f}"/>` + kubbe(400, 240, 66, f) + kubbe(328, 280, 44, f) + kubbe(472, 280, 44, f) + kubbe(272, 318, 30, f) + kubbe(528, 318, 30, f) + kubbe(238, 342, 18, f) + kubbe(562, 342, 18, f);
    for (let i = 0; i < 14; i++) s += `<rect x="${342 + i * 9}" y="226" width="3.5" height="8" fill="${c.isik}" opacity=".35"/>`;
    s += minare(130, 420, 190, 7, f) + minare(670, 420, 190, 7, f) + minare(196, 420, 240, 8, f) + minare(604, 420, 240, 8, f) + minare(250, 420, 260, 8, f) + minare(550, 420, 260, 8, f);
    s += `<rect y="418" width="800" height="82" fill="${c.on}"/>`;
    for (let i = 0; i < 12; i++) s += `<circle cx="${f1(r() * 800)}" cy="${f1(440 + r() * 40)}" r="${f1(16 + r() * 20)}" fill="${c.on}"/>`;
    return s;
  },
  galata(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 40, 260) : '') + ay(140, 96, 18, c);
    s += `<path d="M472 150Q640 120 790 236" fill="none" stroke="${c.isik}" stroke-width="1.6" stroke-dasharray="3 7" opacity=".55"/>`;
    s += `<g transform="translate(640 150) rotate(12)" fill="${c.isik}" opacity=".85"><path d="M0 0L-30 -12L-24 0L-30 10Z"/><path d="M0 0L30 -12L24 0L30 10Z"/><rect x="-1.5" y="-6" width="3" height="16"/></g>`;
    s += `<path d="M0 330Q200 300 470 310T800 360V500H0Z" fill="${c.uz}" opacity=".8"/>`;
    const f = c.orta;
    s += `<rect x="440" y="168" width="64" height="200" fill="${f}"/><rect x="440" y="168" width="12" height="200" fill="${c.isik}" opacity=".12"/><rect x="432" y="204" width="80" height="8" fill="${f}"/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M${446 + i * 12} 196a4 4 0 0 1 8 0v8h-8Z" fill="${c.isik}" opacity=".7"/>`;
    s += `<path d="M436 170L472 70L508 170Z" fill="${f}"/><path d="M472 70V56" stroke="${f}" stroke-width="2"/>`;
    for (let i = 0; i < 60; i++) {
      const x = r() * 840 - 20, y = 330 + r() * 160, w = 30 + r() * 46, h = 30 + r() * 50, ton = r() < .5 ? c.orta : c.on;
      s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h + 80)}" fill="${ton}"/><path d="M${f1(x - 3)} ${f1(y)}L${f1(x + w / 2)} ${f1(y - 12 - r() * 8)}L${f1(x + w + 3)} ${f1(y)}Z" fill="${ton}"/>`;
      if (r() < .5) s += `<rect x="${f1(x + w * .3)}" y="${f1(y + 10)}" width="5" height="7" fill="${c.isik}" opacity=".7"/>`;
    }
    return s;
  },
  hisar(c, r, id) {
    let s = (c === TON.gece ? yildiz(r, c, 30, 200) : '') + ay(110, 90, 16, c);
    s += `<g opacity=".38" stroke="${c.uz}" fill="none"><rect x="690" y="90" width="14" height="330" fill="${c.uz}"/><path d="M0 240H800" stroke-width="5"/><path d="M697 92Q560 230 420 238M697 92Q760 160 800 190" stroke-width="2"/></g>`;
    s += `<path d="M0 170Q250 190 420 320Q540 400 800 410V500H0Z" fill="${c.uz}"/>`;
    const p = [[20, 230], [170, 252], [300, 296], [430, 352], [560, 390], [800, 404]];
    let duvar = '', mer = '';
    for (let i = 0; i < p.length - 1; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[i + 1];
      duvar += `<path d="M${x0} ${y0}L${x1} ${y1}L${x1} ${y1 + 52}L${x0} ${y0 + 52}Z" fill="${c.orta}"/>`;
      for (let x = x0; x < x1; x += 18) { const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0); mer += `<rect x="${x}" y="${f1(y - 9)}" width="10" height="10" fill="${c.orta}"/>`; }
    }
    s += duvar + mer;
    const kule = (x, y, rr, h) => `<rect x="${x - rr}" y="${y - h}" width="${rr * 2}" height="${h + 60}" fill="${c.orta}"/><rect x="${x - rr}" y="${y - h}" width="${f1(rr * .5)}" height="${h + 60}" fill="${c.isik}" opacity=".1"/><path d="M${x - rr - 4} ${y - h}L${x} ${f1(y - h - rr * 1.6)}L${x + rr + 4} ${y - h}Z" fill="${c.orta}"/><rect x="${x - 3}" y="${f1(y - h * .6)}" width="6" height="12" fill="${c.on}"/>`;
    s += kule(150, 250, 48, 150) + kule(430, 352, 38, 110) + kule(640, 396, 28, 80);
    s += `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.su1}"/><stop offset="1" stop-color="${c.su2}"/></linearGradient></defs><rect y="440" width="800" height="60" fill="url(#${id}s)"/>` + dalga(r, c, 444, 498, 14, .16);
    return s;
  },
  zindan(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 40, 200) : '') + ay(640, 96, 20, c);
    const f = c.orta;
    s += `<rect y="276" width="800" height="150" fill="${f}"/>`;
    for (let x = 0; x < 800; x += 20) s += `<rect x="${x}" y="266" width="11" height="11" fill="${f}"/>`;
    const kare = (x, w, ust) => { let k = `<rect x="${x}" y="${ust}" width="${w}" height="${430 - ust}" fill="${f}"/><rect x="${x}" y="${ust}" width="${f1(w * .2)}" height="${430 - ust}" fill="${c.isik}" opacity=".08"/>`; for (let i = 0; i < w; i += 16) k += `<rect x="${x + i}" y="${ust - 10}" width="9" height="10" fill="${f}"/>`; return k; };
    s += kare(70, 90, 190) + kare(640, 90, 190) + kare(270, 80, 214) + kare(450, 80, 214);
    s += `<rect x="190" y="224" width="44" height="210" fill="${f}"/><path d="M186 224L212 176L238 224Z" fill="${f}"/>`;
    s += `<path d="M350 430V330A50 50 0 0 1 450 330V430Z" fill="${c.on}"/><path d="M350 330A50 50 0 0 1 450 330" fill="none" stroke="${c.isik}" stroke-width="1.5" opacity=".2"/>`;
    for (let i = 0; i < 70; i++) s += `<rect x="${f1(r() * 800)}" y="${f1(282 + r() * 140)}" width="${f1(10 + r() * 16)}" height="1" fill="${c.isik}" opacity=".06"/>`;
    s += `<rect y="428" width="800" height="72" fill="${c.on}"/>` + servi(740, 436, 230, 26, c.on) + servi(30, 436, 180, 22, c.on);
    s += sisB(400, 40, c, 'sis', .06);
    return s;
  },
  kosk(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 30, 200) : '') + ay(160, 100, 16, c);
    s += `<g opacity=".4" fill="${c.uz}"><rect x="640" y="40" width="18" height="400"/><rect x="690" y="40" width="18" height="400"/><rect x="630" y="200" width="88" height="10"/><path d="M649 46Q500 220 300 230M699 46Q760 140 800 170" stroke="${c.uz}" stroke-width="2" fill="none"/></g>`;
    s += `<path d="M0 390Q220 350 420 372T800 380V500H0Z" fill="${c.on}"/>`;
    const b = c.tugla;
    s += `<rect x="290" y="160" width="190" height="240" fill="${b}"/><rect x="460" y="96" width="62" height="304" fill="${b}"/><path d="M454 96L491 50L528 96Z" fill="${c.orta}"/><rect x="290" y="150" width="190" height="10" fill="${c.orta}"/>`;
    for (let x = 290; x < 480; x += 14) s += `<rect x="${x}" y="140" width="8" height="10" fill="${b}"/>`;
    for (let y = 166; y < 400; y += 7) s += `<rect x="290" y="${y}" width="232" height=".8" fill="#000" opacity=".18"/>`;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const lit = j > 3 && r() < .3; s += `<path d="M${304 + i * 29} ${f1(186 + j * 31)}a6 6 0 0 1 12 0v14h-12Z" fill="${lit ? c.isik : c.on}" ${lit ? 'opacity=".75"' : ''}/>`; }
    for (let j = 0; j < 9; j++) s += `<path d="M482 ${118 + j * 30}a7 7 0 0 1 14 0v14h-14Z" fill="${c.on}"/>`;
    s += `<rect x="290" y="160" width="10" height="240" fill="${c.isik}" opacity=".08"/>`;
    for (let i = 0; i < 14; i++) s += `<circle cx="${f1(200 + r() * 420)}" cy="${f1(400 + r() * 50)}" r="${f1(18 + r() * 26)}" fill="${c.on}"/>`;
    s += `<rect y="458" width="800" height="42" fill="${c.su2}"/>` + dalga(r, c, 460, 498, 12, .15);
    return s;
  },
  yetimhane(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 24, 160) : '');
    s += `<path d="M0 360Q200 316 400 320T800 352V500H0Z" fill="${c.on}"/>`;
    const w = c.ahsap;
    s += `<rect x="140" y="212" width="520" height="122" fill="${w}"/><rect x="336" y="170" width="128" height="164" fill="${w}"/><path d="M326 172L400 132L474 172Z" fill="${c.orta}"/><path d="M130 214L170 188H630L670 214Z" fill="${c.orta}"/>`;
    s += `<rect x="128" y="196" width="40" height="138" fill="${w}"/><path d="M124 198L148 168L172 198Z" fill="${c.orta}"/><rect x="632" y="196" width="40" height="138" fill="${w}"/><path d="M628 198L652 168L676 198Z" fill="${c.orta}"/>`;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 30; i++) {
      const x = 176 + i * 15.6, y = 222 + j * 22, k = r();
      if (x > 330 && x < 466) continue;
      s += k < .12 ? `<path d="M${f1(x)} ${y}l7 12M${f1(x + 7)} ${y}l-7 12" stroke="${c.on}" stroke-width="1.4"/>` : `<rect x="${f1(x)}" y="${y}" width="7" height="12" fill="${k < .2 ? c.isik : c.on}" ${k < .2 ? 'opacity=".35"' : ''}/>`;
    }
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) s += `<rect x="${348 + i * 19}" y="${184 + j * 21}" width="8" height="12" fill="${c.on}"/>`;
    for (let y = 214; y < 334; y += 5) s += `<rect x="140" y="${y}" width="520" height=".7" fill="#000" opacity=".15"/>`;
    const cam = (x, y, h) => { let t = ''; for (let k = 0; k < 4; k++) t += `<path d="M${x} ${f1(y - h + k * h * .2)}L${f1(x + h * .22)} ${f1(y - h * .62 + k * h * .2)}H${f1(x - h * .22)}Z" fill="${c.on}"/>`; return t + `<rect x="${x - 2}" y="${y - 20}" width="4" height="22" fill="${c.on}"/>`; };
    for (let i = 0; i < 9; i++) s += cam(f1(20 + r() * 110), 350 + r() * 10, 90 + r() * 70) + cam(f1(670 + r() * 120), 356 + r() * 10, 90 + r() * 70);
    s += sisB(150, 50, c, 'sis', .08) + sisB(300, 40, c, 'sis2', .06);
    return s;
  },
  ada(c, r, id) {
    let s = `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.su1}"/><stop offset="1" stop-color="${c.su2}"/></linearGradient></defs>`;
    s += (c === TON.gece ? yildiz(r, c, 22, 150) : '') + `<path d="M520 196Q560 170 610 184Q640 176 680 196Z" fill="${c.uz}"/><path d="M640 196Q700 160 780 196Z" fill="${c.uz}"/>`;
    s += `<rect y="196" width="800" height="304" fill="url(#${id}s)"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${120 + i * 110} 196L${70 + i * 130} 500L${110 + i * 130} 500Z" fill="${c.isik}" opacity=".035"/>`;
    s += `<path d="M0 197Q100 192 200 197T400 197T600 197T800 197" fill="none" stroke="${c.isik}" stroke-width="1.4" opacity=".45"/>`;
    s += `<path d="M262 198Q280 182 300 186Q318 180 338 198Z" fill="${c.on}"/><rect x="296" y="150" width="9" height="36" fill="${c.isik}" opacity=".85"/><rect x="294" y="144" width="13" height="7" fill="${c.vurgu}"/><circle cx="300" cy="140" r="9" fill="${c.isik}" opacity=".12"/>`;
    const k = c.on;
    s += `<path d="M150 500V420A60 60 0 0 1 270 420V500H246V424A36 36 0 0 0 174 424V500Z" fill="${k}" opacity=".85"/>`;
    s += `<rect x="330" y="400" width="34" height="100" fill="${k}" opacity=".8"/><rect x="326" y="394" width="42" height="9" fill="${k}" opacity=".8"/><g transform="rotate(-16 480 470)"><rect x="410" y="456" width="150" height="26" rx="12" fill="${k}" opacity=".8"/></g><rect x="600" y="430" width="30" height="70" fill="${k}" opacity=".7"/>`;
    for (let i = 0; i < 16; i++) s += `<ellipse cx="${f1(r() * 800)}" cy="${f1(470 + r() * 30)}" rx="${f1(18 + r() * 40)}" ry="${f1(8 + r() * 14)}" fill="${k}" opacity=".9"/>`;
    for (let i = 0; i < 14; i++) { const x = r() * 800; s += `<path d="M${f1(x)} 500q-8 -30 4 -60" stroke="${c.orta}" stroke-width="2.5" fill="none" opacity=".7"/>`; }
    for (let i = 0; i < 12; i++) s += `<ellipse cx="${f1(80 + r() * 640)}" cy="${f1(260 + r() * 130)}" rx="5" ry="1.8" fill="${c.isik}" opacity=".3"/>`;
    return s;
  },
  mezarlik(c, r) {
    let s = (c === TON.gece ? yildiz(r, c, 20, 140) + ay(620, 90, 16, c) : '');
    for (let i = 0; i < 22; i++) s += servi(f1(r() * 800), 330, 120 + r() * 60, 14 + r() * 6, c.uz);
    s += sisB(280, 60, c, 'sis', .1);
    s += `<path d="M0 360Q400 330 800 360V500H0Z" fill="${c.orta}"/>`;
    for (let i = 0; i < 12; i++) s += servi(f1(r() * 800), 380, 200 + r() * 90, 22 + r() * 10, c.orta);
    s += sisB(350, 50, c, 'sis2', .08);
    s += `<rect y="420" width="800" height="80" fill="${c.on}"/>`;
    for (let i = 0; i < 26; i++) {
      const x = r() * 820 - 10, h = 40 + r() * 70, w = 10 + r() * 10, a = (r() - .5) * 18, y = 430 + r() * 50, sarik = r() < .45;
      s += `<g transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"><rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" fill="${c.orta}"/><rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w * .3)}" height="${f1(h)}" fill="${c.isik}" opacity=".12"/>${sarik ? `<ellipse cx="${f1(x)}" cy="${f1(y - h - 6)}" rx="${f1(w * .8)}" ry="8" fill="${c.orta}"/>` : `<path d="M${f1(x - w / 2)} ${f1(y - h)}A${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(x + w / 2)} ${f1(y - h)}Z" fill="${c.orta}"/>`}</g>`;
    }
    for (let i = 0; i < 5; i++) s += servi(f1(r() * 800), 500, 320 + r() * 80, 34 + r() * 12, c.on);
    return s;
  },
  fener(c, r, id) {
    let s = (c === TON.gece ? yildiz(r, c, 40, 260) : '');
    s += `<defs><linearGradient id="${id}b" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${c.isik}" stop-opacity=".32"/><stop offset="1" stop-color="${c.isik}" stop-opacity="0"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.su1}"/><stop offset="1" stop-color="${c.su2}"/></linearGradient></defs>`;
    s += `<path d="M650 128L0 46V214Z" fill="url(#${id}b)"/>`;
    s += `<rect y="300" width="800" height="200" fill="url(#${id}s)"/>` + dalga(r, c, 304, 498, 40, .18);
    s += `<path d="M500 500L506 340Q540 300 610 292L800 284V500Z" fill="${c.on}"/><path d="M506 340Q540 300 610 292L800 284" fill="none" stroke="${c.isik}" stroke-width="1.2" opacity=".18"/>`;
    for (let i = 0; i < 8; i++) s += `<ellipse cx="${f1(300 + r() * 220)}" cy="${f1(400 + r() * 90)}" rx="${f1(14 + r() * 26)}" ry="${f1(8 + r() * 10)}" fill="${c.on}"/>`;
    s += `<rect x="668" y="248" width="76" height="44" fill="${c.orta}"/><path d="M662 250L706 228L750 250Z" fill="${c.orta}"/>`;
    for (let i = 0; i < 10; i++) s += `<rect x="632" y="${150 + i * 14.2}" width="36" height="14.2" fill="${i % 2 ? c.isik : c.on}" ${i % 2 ? 'opacity=".78"' : ''}/>`;
    s += `<rect x="624" y="142" width="52" height="8" fill="${c.orta}"/><rect x="638" y="112" width="24" height="30" fill="${c.isik}" opacity=".95"/><path d="M634 112Q650 92 666 112Z" fill="${c.orta}"/><circle cx="650" cy="127" r="26" fill="${c.isik}" opacity=".12"/>`;
    return s;
  },
  tunel(c, r) {
    const vx = 400, vy = 250;
    let s = `<rect width="800" height="500" fill="${c.on}"/>`;
    s += `<ellipse cx="${vx}" cy="${vy}" rx="90" ry="70" fill="${c.isik}" opacity=".12"/>`;
    for (let i = 0; i < 12; i++) {
      const d = 1 / (1 + i * .42), W = 360 * d, ust = vy - 150 * d, alt = vy + 230 * d, renk = i % 2 ? c.orta : c.on;
      s += `<path d="M${f1(vx - W)} ${f1(alt)}V${f1(ust)}A${f1(W)} ${f1(W * .8)} 0 0 1 ${f1(vx + W)} ${f1(ust)}V${f1(alt)}Z" fill="${renk}" opacity="${f1(.9 - i * .03)}"/>`;
      s += `<path d="M${f1(vx - W)} ${f1(ust)}A${f1(W)} ${f1(W * .8)} 0 0 1 ${f1(vx + W)} ${f1(ust)}" fill="none" stroke="${c.isik}" stroke-width="${f1(2 * d)}" stroke-dasharray="${f1(16 * d)} ${f1(5 * d)}" opacity="${f1(.06 + i * .012)}"/>`;
    }
    s += `<path d="M370 ${vy + 34}V${vy - 6}A30 26 0 0 1 430 ${vy - 6}V${vy + 34}Z" fill="${c.isik}" opacity=".7"/>`;
    s += `<path d="M40 500L370 ${vy + 34}H430L760 500Z" fill="${c.su2}" opacity=".7"/><path d="M386 ${vy + 40}L340 500H460L414 ${vy + 40}Z" fill="${c.isik}" opacity=".07"/>`;
    return s;
  },
  sokak(c, r, id) {
    let s = `<defs><radialGradient id="${id}l"><stop offset="0" stop-color="#f0c48a" stop-opacity=".55"/><stop offset="1" stop-color="#f0c48a" stop-opacity="0"/></radialGradient></defs>`;
    s += `<rect x="340" y="120" width="120" height="320" fill="${c.uz}"/><rect x="390" y="300" width="20" height="40" fill="${c.isik}" opacity=".5"/>`;
    s += `<path d="M0 0L340 130V430L0 500Z" fill="${c.orta}"/><path d="M800 0L460 130V430L800 500Z" fill="${c.orta}"/>`;
    s += `<path d="M0 500L340 430H460L800 500Z" fill="${c.on}"/>`;
    for (let i = 0; i < 40; i++) { const y = 436 + r() * 62, sp = (y - 430) / 70; s += `<ellipse cx="${f1(400 + (r() - .5) * 120 * (1 + sp * 5))}" cy="${f1(y)}" rx="${f1(4 + sp * 10)}" ry="${f1(1.5 + sp * 3)}" fill="${c.isik}" opacity=".08"/>`; }
    s += `<path d="M150 150L250 168V250L150 262Z" fill="${c.on}"/><path d="M60 110L150 128V250L60 270Z" fill="${c.uz}" opacity=".7"/><path d="M270 205L320 214V270L270 278Z" fill="${c.on}"/>`;
    s += `<rect x="168" y="182" width="16" height="22" fill="${c.isik}" opacity=".72"/><rect x="200" y="186" width="16" height="22" fill="${c.on}"/><rect x="84" y="150" width="14" height="22" fill="${c.isik}" opacity=".45"/><rect x="636" y="180" width="18" height="26" fill="${c.isik}" opacity=".55"/>`;
    s += `<path d="M560 196H600" stroke="${c.on}" stroke-width="4"/><rect x="552" y="196" width="16" height="22" fill="${c.isik}" opacity=".9"/><circle cx="560" cy="210" r="90" fill="url(#${id}l)"/>`;
    s += `<g transform="translate(250 452)" fill="${c.on}"><ellipse cx="0" cy="0" rx="16" ry="11"/><circle cx="14" cy="-10" r="8"/><path d="M9 -16l3 -8l4 6Z M17 -17l3 -8l3 7Z"/><path d="M-15 2q-14 4 -12 -14" stroke="${c.on}" stroke-width="3" fill="none"/></g>`;
    return s;
  },
  portre(c) {
    let s = `<circle cx="470" cy="210" r="200" fill="${c.isik}" opacity=".06"/>`;
    s += `<path d="M190 500Q210 372 400 352Q590 372 610 500Z" fill="${c.on}"/><rect x="372" y="300" width="56" height="70" fill="${c.on}"/><ellipse cx="400" cy="246" rx="68" ry="86" fill="${c.on}"/>`;
    s += `<path d="M448 180Q476 240 456 310" fill="none" stroke="${c.isik}" stroke-width="3" opacity=".25"/><path d="M520 400Q590 420 604 500" fill="none" stroke="${c.isik}" stroke-width="3" opacity=".18"/>`;
    return s;
  },
  detay(c, r) {
    let s = `<rect width="800" height="500" fill="${c.on}" opacity=".5"/>`;
    s += `<rect x="320" y="290" width="160" height="210" fill="${c.orta}"/>`;
    for (let i = 0; i < 7; i++) s += `<rect x="${328 + i * 22}" y="290" width="6" height="210" fill="${c.on}" opacity=".45"/>`;
    s += `<rect x="320" y="290" width="40" height="210" fill="${c.isik}" opacity=".08"/>`;
    s += `<path d="M300 290L280 196H520L500 290Z" fill="${c.orta}"/><rect x="262" y="176" width="276" height="22" fill="${c.orta}"/><rect x="262" y="176" width="276" height="4" fill="${c.isik}" opacity=".2"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${300 + i * 38} 290Q${284 + i * 38} 240 ${312 + i * 38} 214Q${330 + i * 38} 240 ${318 + i * 38} 290" fill="${c.on}" opacity=".5"/>`;
    for (const x of [276, 524]) for (let k = 0; k < 4; k++) s += `<circle cx="${x}" cy="214" r="${22 - k * 5}" fill="none" stroke="${k % 2 ? c.on : c.isik}" stroke-width="3" opacity="${k % 2 ? .6 : .14}"/>`;
    return s;
  },
  iz(c, r) {
    let s = `<rect width="800" height="500" fill="${c.on}"/><rect x="130" y="80" width="540" height="340" fill="${c.orta}"/><rect x="150" y="100" width="500" height="300" fill="none" stroke="${c.on}" stroke-width="4"/><rect x="130" y="80" width="540" height="6" fill="${c.isik}" opacity=".15"/>`;
    for (let j = 0; j < 5; j++) {
      let d = `M${190} ${150 + j * 52}`;
      for (let i = 0; i < 9; i++) d += `q${f1(10 + r() * 14)} ${f1(-18 - r() * 16)} ${f1(24 + r() * 20)} ${f1((r() - .3) * 8)}`;
      s += `<path d="${d}" fill="none" stroke="${c.on}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.isik}" stroke-width="1.2" opacity=".18" transform="translate(-1.5 -1.5)"/>`;
    }
    let crack = 'M560 80'; for (let i = 0; i < 7; i++) crack += `l${f1((r() - .55) * 40)} ${f1(30 + r() * 20)}`;
    s += `<path d="${crack}" fill="none" stroke="${c.on}" stroke-width="2.2"/>`;
    for (let i = 0; i < 40; i++) s += `<circle cx="${f1(130 + r() * 540)}" cy="${f1(380 + r() * 40)}" r="${f1(1 + r() * 3)}" fill="${c.uz}" opacity=".6"/>`;
    return s;
  }
};
function plaka(motif, ton = 'gece', t = 1) {
  const c = TON[ton] || TON.gece, id = 'p' + (++pid), r = rng(t);
  const ic = (CIZ[motif] || CIZ.skyline)(c, r, id);
  const sep = ton === 'sepya';
  const ic2 = ['sarnic', 'tunel', 'detay', 'iz', 'portre'].includes(motif);
  const isilti = ic2 ? '' : `<radialGradient id="${id}h" cx=".5" cy=".64" r=".62"><stop offset="0" stop-color="${sep ? '#f6e7c4' : ton === 'gri' ? '#efe7da' : '#b4505c'}" stop-opacity="${sep ? .55 : ton === 'gri' ? .35 : .42}"/><stop offset=".55" stop-color="${sep ? '#f6e7c4' : ton === 'gri' ? '#efe7da' : '#c98a5a'}" stop-opacity="${ton === 'gece' ? .08 : .12}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.g1}"/><stop offset="1" stop-color="${c.g2}"/></linearGradient><radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${sep ? .5 : .62}"/></radialGradient>${isilti}</defs><rect width="800" height="500" fill="url(#${id}g)"/>${ic2 ? '' : `<rect width="800" height="500" fill="url(#${id}h)"/>`}${ic}${sep ? cizik(r) : ''}<rect width="800" height="500" fill="url(#${id}v)"/></svg>`;
}
/* Ekranda görünmeyen çizimler, ekrana yaklaşınca üretilir (sayfa daha hızlı açılır). */
const pk = (m, t, sd) => `<span class="pk" data-m="${e(m)}" data-t="${e(t)}" data-s="${+sd}"></span>`;
const plakaIO = new IntersectionObserver(gs => {
  for (const g of gs) if (g.isIntersecting) { const el = g.target; plakaIO.unobserve(el); if (el.isConnected) el.outerHTML = plaka(el.dataset.m, el.dataset.t, +el.dataset.s); }
}, { rootMargin: '600px 0px' });
const pkGozle = () => $$('.pk:not([data-g])').forEach(el => { el.dataset.g = '1'; plakaIO.observe(el); });
new MutationObserver(pkGozle).observe(document.body, { childList: true, subtree: true });
const fotoAlt = f => `${f.baslik}, ${f.konum}`;
const BOY = { oran: [1600, 1000], kare: [1200, 1200], dik: [1200, 1500], yatay: [1600, 800] };
function gorsel(f, cls = 'oran', etiket = true, hemen = false) {
  if (f && f.src) { const [w, h] = BOY[cls] || BOY.oran; return `<div class="plaka ${cls}"><img src="${e(f.src)}" alt="${e(fotoAlt(f))}" width="${w}" height="${h}" ${hemen ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`; }
  const yt = etiket ? `<span class="yt">${f && f.tur === 'tarihi' ? 'Arşiv görseli bekleniyor' : 'Saha fotoğrafı bekleniyor'}</span>` : '';
  const m = f ? f.motif : 'skyline', t = f ? f.ton : 'gece', sd = tohum(f ? f.id : 'x');
  return `<div class="plaka ${cls}" role="img" aria-label="${e((f ? f.baslik + ': ' : '') + 'çizim yer tutucusu')}">${hemen ? plaka(m, t, sd) : pk(m, t, sd)}${yt}</div>`;
}
const hikayeGorsel = (h, cls = 'oran', ton = 'gece', etiket = true, hemen = false) => gorsel({ id: h.id, baslik: h.mekan, konum: h.ilce, motif: h.motif, ton, tur: 'guncel', src: (V.fotograflar.find(f => f.hikaye === h.id && f.tur === 'guncel' && f.src) || {}).src }, cls, etiket, hemen);

/* ---------- küçük yardımcılar ---------- */
const belgeAd = k => V.belgelenmeOlcegi[k].ad;
const rozet = k => { const sv = V.belgelenmeOlcegi[k].seviye; return `<span class="rozet" title="${e(V.belgelenmeOlcegi[k].aciklama)}"><i aria-hidden="true">${[1, 2, 3, 4].map(n => `<b class="${n <= sv ? 'd' : ''}"></b>`).join('')}</i>${e(belgeAd(k))}</span>`; };
const yaklasik = d => d.kesin === false ? '≈ ' : '';
const tarihStr = d => d.yil == null ? 'Bilinmiyor' : yaklasik(d) + yilYaz(d.yil);
function fark(h) {
  if (h.belge.yil == null || h.olay.yil == null) return null;
  return h.belge.yil - h.olay.yil;
}
const farkYaz = h => { const f = fark(h); if (f == null) return 'kayıt yok'; const yk = (h.olay.kesin === false || h.belge.kesin === false) ? '≈ ' : ''; return f <= 0 ? 'eş zamanlı' : yk + sayi(f) + ' yıl'; };
const nokta5 = n => `<span class="nokta5" role="img" aria-label="5 üzerinden ${n}">${[1, 2, 3, 4, 5].map(i => `<b class="${i <= n ? 'd' : ''}"></b>`).join('')}</span>`;
const ikon = {
  ok: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  oynat: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>',
  dur: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>'
};
function kart(h, cls = '', gor = 'oran') {
  return `<a class="kart ${cls}" href="#dosya-${h.id}">${hikayeGorsel(h, gor, 'gece', false)}<div class="kart-govde"><div class="kart-ust"><span>${e(h.no)}</span><span>${e(h.ilce)}</span><span>${e(h.kategori)}</span></div><h3>${e(h.baslik)}</h3><p>${e(h.ozet)}</p><div class="tarihler"><span>Anlatı: <b>${e(tarihStr(h.olay))}</b></span><span>İlk kayıt: <b>${e(tarihStr(h.belge))}</b></span>${rozet(h.belgelenme)}</div></div></a>`;
}

/* ---------- rivayet aralığı grafiği ---------- */
function aralikGrafik(liste, karanlik = false) {
  const sirali = [...liste].sort((a, b) => a.olay.yil - b.olay.yil);
  const arka = bantArka(karanlik ? 'rgba(236,230,218,.035)' : 'rgba(29,25,21,.045)', 'transparent');
  const eksen = `<div class="ga-eksen" aria-hidden="true"><span>Dosya</span><div class="ga-donem">${DON.map(d => `<span style="width:${(d.w / 10).toFixed(2)}%">${e(d.kisa)}</span>`).join('')}</div><span style="text-align:right">Boşluk</span></div>`;
  const satir = h => {
    const o = yil2t(h.olay.yil) / 10;
    let iz;
    if (h.belge.yil == null) iz = `<span class="ga-c yok" style="left:${o}%;width:${(100 - o).toFixed(2)}%"></span><span class="ga-o" style="left:${o}%"></span><span class="ga-q" style="left:99%">?</span>`;
    else { const b = yil2t(h.belge.yil) / 10; iz = `<span class="ga-c" style="left:${Math.min(o, b)}%;width:${Math.abs(b - o).toFixed(2)}%"></span><span class="ga-o" style="left:${o}%"></span><span class="ga-b ${h.belge.kesin === false ? 'yaklasik' : ''}" style="left:${b}%"></span>`; }
    const tanim = `${h.baslik}: anlatı ${tarihStr(h.olay)}, ilk yazılı kayıt ${tarihStr(h.belge)}`;
    return `<li class="ga-sat"><a class="ga-ad" href="#dosya-${h.id}"><b>${e(h.baslik)}</b><span>${e(noKisa(h))} · ${e(h.ilce)}</span></a><div class="ga-iz" role="img" aria-label="${e(tanim)}" style="background:${arka}">${iz}</div><span class="ga-fark">${e(farkYaz(h))}</span></li>`;
  };
  return `<div class="ga">${eksen}<ol class="ga-liste">${sirali.map(satir).join('')}</ol><div class="ga-not"><span><i style="background:var(--vurgu);border-radius:50%"></i>Anlatının geçtiği tarih</span><span><i style="border:2px solid currentColor;transform:rotate(45deg) scale(.8)"></i>Bilinen ilk yazılı kayıt</span><span><i style="border-top:2px dashed currentColor;height:0;margin-top:6px"></i>İlk kayıt henüz bulunamadı</span></div></div>`;
}
function bulguMetni(liste) {
  const bilinmeyen = liste.filter(h => h.belge.yil == null).length;
  const farklar = liste.map(fark).filter(f => f != null && f > 0).sort((a, b) => a - b);
  const orta = farklar.length ? farklar[Math.floor((farklar.length - 1) / 2)] : null;
  if (!liste.length) return 'Bu seçimde dosya yok.';
  let s = `${liste.length} dosyanın <em>${bilinmeyen}</em> tanesinde anlatının ilk yazılı kaydı henüz bulunamadı.`;
  if (orta != null) s += ` Kaydı bilinenlerde olay ile ilk kayıt arasındaki ortanca boşluk <em>≈ ${sayi(orta)} yıl</em>.`;
  return s;
}

/* ---------- harita ---------- */
const HB = { lon0: 28.70, lon1: 29.78, lat0: 40.78, lat1: 41.33 };
const COS = Math.cos(41.05 * Math.PI / 180), KM = 1000 / 111.32;
const P = (lat, lon) => [(lon - HB.lon0) * COS * 1000, (HB.lat1 - lat) * 1000];
const HW = (HB.lon1 - HB.lon0) * COS * 1000, HH = (HB.lat1 - HB.lat0) * 1000;
function egri(q, kapali = true) {
  const n = q.length, g = i => q[(i + n) % n];
  let d = `M${f1(q[0][0])} ${f1(q[0][1])}`;
  for (let i = 0; i < n - (kapali ? 0 : 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + 'Z';
}
const yol = pts => egri(pts.map(([a, o]) => P(a, o)));
function serit(pts) {
  const p = pts.map(([a, o, w]) => [...P(a, o), w * KM / 2]);
  const L = [], R = [];
  p.forEach((q, i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const n = Math.hypot(tx, ty) || 1; tx /= n; ty /= n;
    L.push([q[0] - ty * q[2], q[1] + tx * q[2]]); R.push([q[0] + ty * q[2], q[1] - tx * q[2]]);
  });
  return egri(L.concat(R.reverse()));
}
const elips = (lat, lon, rxkm, rykm, rot = 0) => { const [x, y] = P(lat, lon); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rxkm * KM)}" ry="${f1(rykm * KM)}" transform="rotate(${rot} ${f1(x)} ${f1(y)})"/>`; };
const SU = [
  yol([[41.70, 28.2], [41.31, 28.2], [41.31, 28.6], [41.29, 28.80], [41.27, 28.90], [41.255, 28.98], [41.25, 29.03], [41.242, 29.08], [41.236, 29.11], [41.232, 29.125], [41.226, 29.14], [41.222, 29.15], [41.220, 29.20], [41.226, 29.23], [41.215, 29.30], [41.205, 29.40], [41.195, 29.50], [41.186, 29.57], [41.181, 29.60], [41.182, 29.617], [41.176, 29.64], [41.166, 29.70], [41.16, 29.85], [41.15, 30.3], [41.70, 30.3]]),
  yol([[40.99, 28.2], [40.985, 28.72], [40.975, 28.78], [40.965, 28.81], [40.958, 28.83], [40.972, 28.86], [40.978, 28.88], [40.984, 28.900], [40.989, 28.915], [40.9905, 28.924], [40.995, 28.937], [40.9995, 28.950], [41.0012, 28.965], [41.0025, 28.980], [41.008, 28.986], [41.0135, 28.988], [41.0168, 28.9865], [41.022, 28.995], [41.024, 29.006], [41.012, 29.0135], [41.002, 29.017], [40.996, 29.020], [40.990, 29.023], [40.982, 29.026], [40.973, 29.030], [40.965, 29.035], [40.972, 29.045], [40.966, 29.060], [40.958, 29.085], [40.952, 29.095], [40.946, 29.104], [40.940, 29.115], [40.925, 29.13], [40.905, 29.16], [40.888, 29.19], [40.875, 29.235], [40.840, 29.285], [40.815, 29.31], [40.80, 29.35], [40.79, 29.45], [40.76, 29.85], [40.70, 30.3], [40.4, 30.3], [40.4, 28.2]]),
  serit([[40.998, 28.998, 3.2], [41.010, 28.999, 2.3], [41.020, 28.994, 2.5], [41.030, 29.0005, 2.1], [41.040, 29.018, 2.0], [41.046, 29.033, 1.2], [41.060, 29.047, 1.2], [41.076, 29.052, 1.3], [41.084, 29.0625, .7], [41.093, 29.063, .9], [41.104, 29.061, 1.0], [41.116, 29.071, 1.7], [41.130, 29.083, 2.0], [41.150, 29.073, 2.6], [41.170, 29.075, 2.2], [41.184, 29.083, 1.1], [41.203, 29.110, 2.0], [41.224, 29.130, 3.2], [41.245, 29.135, 4]]),
  serit([[41.016, 28.985, .9], [41.0195, 28.974, .55], [41.0245, 28.962, .45], [41.030, 28.952, .45], [41.036, 28.947, .45], [41.043, 28.940, .35], [41.050, 28.939, .3], [41.058, 28.944, .25]])
];
const ADALAR = [elips(40.910, 29.052, .9, .65), elips(40.880, 29.068, .85, .75), elips(40.876, 29.094, 1.4, 1.0, -20), elips(40.857, 29.120, 1.55, 2.4, 10), elips(40.849, 29.162, .4, .3), elips(40.886, 28.978, .3, .4), elips(40.894, 28.996, .3, .25)].join('');
const GOL = elips(41.005, 28.765, 3.2, 2.0, 15);
const SUR = 'M' + [[40.9905, 28.921], [40.993, 28.922], [41.005, 28.921], [41.017, 28.922], [41.030, 28.930], [41.037, 28.934], [41.042, 28.941]].map(([a, o]) => P(a, o).map(f1).join(' ')).join('L');
const ETIKET = [
  { t: 'Karadeniz', k: 'su', a: 41.275, o: 29.42, s: 20, max: 1e9 },
  { t: 'Marmara Denizi', k: 'su', a: 40.835, o: 28.93, s: 20, max: 1e9 },
  { t: 'İstanbul Boğazı', k: 'su', a: 41.135, o: 29.115, s: 14, max: 360, rot: -62 },
  { t: 'Haliç', k: 'su', a: 41.045, o: 28.957, s: 13, max: 150, rot: -40 },
  { t: 'Küçükçekmece Gölü', k: 'su', a: 41.022, o: 28.765, s: 12, max: 360 },
  { t: 'FATİH', k: 'ilce', a: 41.017, o: 28.948, max: 190 },
  { t: 'BEYOĞLU', k: 'ilce', a: 41.037, o: 28.976, max: 160 },
  { t: 'ÜSKÜDAR', k: 'ilce', a: 41.033, o: 29.035, max: 240 },
  { t: 'KADIKÖY', k: 'ilce', a: 40.988, o: 29.055, max: 260 },
  { t: 'BEŞİKTAŞ', k: 'ilce', a: 41.058, o: 29.002, max: 170 },
  { t: 'SARIYER', k: 'ilce', a: 41.17, o: 29.035, max: 460 },
  { t: 'BEYKOZ', k: 'ilce', a: 41.135, o: 29.125, max: 460 },
  { t: 'MALTEPE', k: 'ilce', a: 40.938, o: 29.145, max: 420 },
  { t: 'ADALAR', k: 'ilce', a: 40.885, o: 29.13, max: 460 },
  { t: 'ŞİLE', k: 'ilce', a: 41.155, o: 29.60, max: 1e9 },
  { t: 'BAKIRKÖY', k: 'ilce', a: 40.988, o: 28.86, max: 460 }
];
const BOLGE = {
  tumu: { ad: 'Tümü', b: [40.80, 28.72, 41.30, 29.74] },
  yarimada: { ad: 'Tarihî Yarımada', b: [40.988, 28.915, 41.048, 29.045] },
  bogaz: { ad: 'Boğaz', b: [41.0, 28.96, 41.24, 29.16] },
  adalar: { ad: 'Adalar ve kıyı', b: [40.835, 29.0, 40.98, 29.2] },
  sile: { ad: 'Şile', b: [41.15, 29.55, 41.20, 29.68] }
};
function zemin(u) {
  let g = '';
  for (let la = 40.5; la <= 41.6; la += .1) { const y = P(la, 28.7)[1]; g += `<path d="M-600 ${f1(y)}H${f1(HW + 600)}"/>`; }
  for (let lo = 28.2; lo <= 30.2; lo += .1) { const x = P(41, lo)[0]; g += `<path d="M${f1(x)} -400V${f1(HH + 400)}"/>`; }
  return `<defs><pattern id="tr${u}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3H6" stroke="#a8987a" stroke-width=".6"/></pattern></defs>
  <rect x="-2000" y="-2000" width="${f1(HW + 4000)}" height="${f1(HH + 4000)}" fill="#e3d8c1"/>
  <g fill="none" stroke="#3e352c" stroke-width="2.4" vector-effect="non-scaling-stroke">${SU.map(d => `<path d="${d}" vector-effect="non-scaling-stroke"/>`).join('')}</g>
  <g fill="#cbbd9f">${SU.map(d => `<path d="${d}"/>`).join('')}</g>
  <g fill="url(#tr${u})" opacity=".7">${SU.map(d => `<path d="${d}"/>`).join('')}</g>
  <g fill="#e3d8c1" stroke="#3e352c" stroke-width="1.2">${ADALAR.replace(/\/>/g, ' vector-effect="non-scaling-stroke"/>')}</g>
  <g fill="#cbbd9f" stroke="#3e352c" stroke-width="1.2">${GOL.replace('/>', ' vector-effect="non-scaling-stroke"/>')}</g>
  <g stroke="#3e352c" stroke-opacity=".12" stroke-width="1" vector-effect="non-scaling-stroke">${g.replace(/"\/>/g, '" vector-effect="non-scaling-stroke"/>')}</g>
  <path d="${SUR}" fill="none" stroke="#6e1a25" stroke-width="2" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" opacity=".7"/>
  <g fill="none" stroke="#6e1a25" stroke-width="1.2" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" opacity=".8">${elips(40.937, 29.098, .35, .25)}</g>`;
}
function etiketler() {
  return ETIKET.map(l => { const [x, y] = P(l.a, l.o); return `<g class="hr-lb" data-x="${f1(x)}" data-y="${f1(y)}" data-max="${l.max}"><text class="${l.k}" text-anchor="middle" font-size="${l.s || 12}" ${l.rot ? `transform="rotate(${l.rot})"` : ''}>${e(l.t)}</text></g>`; }).join('');
}
const PUSULA = `<svg class="hr-pusula" viewBox="-30 -30 60 60" aria-hidden="true"><circle r="22" fill="rgba(239,231,214,.85)" stroke="#3b3229" stroke-width="1"/><path d="M0 -26L5 0L0 4L-5 0Z" fill="#6e1a25"/><path d="M0 26L5 0L0 -4L-5 0Z" fill="#3b3229"/><path d="M-22 0H22" stroke="#3b3229" stroke-width=".8"/><text y="-10" x="9" font-size="9" font-family="Georgia" fill="#3b3229">K</text></svg>`;

function haritaKur(kap, opt = {}) {
  const mod = opt.mod || 'tam', u = ++pid;
  kap.classList.add('hr', mod);
  kap.innerHTML = `<svg class="hr-svg" role="group" aria-label="İstanbul gizem haritası: ${V.hikayeler.length} mekân"><g class="z">${zemin(u)}</g><g class="l">${etiketler()}</g><g class="m"></g></svg>
  ${mod !== 'statik' ? `<div class="hr-ust"><div class="hr-bolge" role="group" aria-label="Bölgeye git">${Object.entries(BOLGE).map(([k, b]) => `<button type="button" data-b="${k}" aria-pressed="${k === 'tumu'}">${e(b.ad)}</button>`).join('')}</div><div class="hr-zoom"><button type="button" data-z="1" aria-label="Yakınlaştır">+</button><button type="button" data-z="-1" aria-label="Uzaklaştır">−</button></div></div>` : ''}
  <div class="hr-kart" aria-hidden="true"><b>İstanbul ve çevresi</b><span>Rivayet haritası · 2026</span><div class="hr-olcek"><i></i><span></span></div></div>${PUSULA}`;
  const svg = $('svg.hr-svg', kap), gZ = $('g.z', svg), gL = $('g.l', svg), gM = $('g.m', svg);
  const vb = { x: 0, y: 0, w: HW, h: HH };
  let secili = opt.secili || null, anim = 0, kumeZ;
  const boyut = () => [svg.clientWidth || 800, svg.clientHeight || 500];
  function uygula() {
    const [cw, ch] = boyut();
    vb.h = vb.w * ch / cw;
    svg.setAttribute('viewBox', `${f1(vb.x)} ${f1(vb.y)} ${f1(vb.w)} ${f1(vb.h)}`);
    const s = vb.w / cw;
    const pt = $('pattern', gZ); if (pt) pt.setAttribute('patternTransform', `scale(${s.toFixed(4)})`);
    $$('.hr-lb', gL).forEach(g => { g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${s.toFixed(4)})`); g.style.display = vb.w <= +g.dataset.max ? '' : 'none'; });
    $$('g[data-x]', gM).forEach(g => g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${s.toFixed(4)})`));
    const pxkm = KM / s, adim = [.5, 1, 2, 5, 10, 20, 50].find(k => k * pxkm >= 60) || 50;
    const ol = $('.hr-olcek', kap); if (ol) { ol.firstElementChild.style.width = f1(adim * pxkm) + 'px'; ol.lastElementChild.textContent = adim + ' km'; }
    clearTimeout(kumeZ); kumeZ = setTimeout(isaretle, 90);
  }
  function sinir() {
    const [cw, ch] = boyut(), cx = vb.x + vb.w / 2, cy = vb.y + (vb.w * ch / cw) / 2, w0 = vb.w;
    vb.w = Math.min(Math.max(vb.w, 9), HW * 1.9); vb.h = vb.w * ch / cw;
    if (vb.w !== w0) { vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; }
    vb.x = Math.min(Math.max(vb.x, -vb.w * .5), HW - vb.w * .5);
    vb.y = Math.min(Math.max(vb.y, -vb.h * .5), HH - vb.h * .5);
  }
  function git(hedef, hizli) {
    cancelAnimationFrame(anim);
    if (hizli || azalt()) { Object.assign(vb, hedef); sinir(); uygula(); return; }
    const bas = { ...vb }, t0 = performance.now(), sure = 520;
    const adim = now => { const k = Math.min(1, (now - t0) / sure), q = 1 - Math.pow(1 - k, 3); for (const a of ['x', 'y', 'w']) vb[a] = bas[a] + (hedef[a] - bas[a]) * q; sinir(); uygula(); if (k < 1) anim = requestAnimationFrame(adim); };
    anim = requestAnimationFrame(adim);
  }
  function sigdir(b, hizli) {
    const [x0, y1] = P(b[0], b[1]), [x1, y0] = P(b[2], b[3]);
    let w = (x1 - x0) * 1.08, h = (y1 - y0) * 1.08;
    const [cw, ch] = boyut();
    if (w / h < cw / ch) w = h * cw / ch;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    git({ x: cx - w / 2, y: cy - (w * ch / cw) / 2, w }, hizli);
  }
  function isaretle() {
    const [cw] = boyut(), s = vb.w / cw;
    const goster = V.hikayeler.map((h, i) => ({ h, i, p: P(...h.konum), ok: opt.hepsi || gecer(h) }));
    const aktif = goster.filter(m => m.ok), kume = [];
    for (const m of aktif) {
      const k = kume.find(k => Math.hypot((k.x - m.p[0]) / s, (k.y - m.p[1]) / s) < 26);
      if (k) { k.u.push(m); k.x = k.u.reduce((a, q) => a + q.p[0], 0) / k.u.length; k.y = k.u.reduce((a, q) => a + q.p[1], 0) / k.u.length; }
      else kume.push({ x: m.p[0], y: m.p[1], u: [m] });
    }
    const odakli = mod === 'statik';
    let html = goster.filter(m => !m.ok).map(m => `<g class="im soluk" data-x="${f1(m.p[0])}" data-y="${f1(m.p[1])}" aria-hidden="true"><circle class="im-d" r="8"/></g>`).join('');
    html += kume.map(k => {
      if (k.u.length === 1 || odakli) return k.u.map(m => { const h = m.h; return `<g class="im ${secili === h.id ? 'sec' : ''} ${odakli && opt.secili !== h.id ? 'soluk' : ''}" data-id="${h.id}" data-x="${f1(m.p[0])}" data-y="${f1(m.p[1])}" tabindex="${odakli ? -1 : 0}" role="button" aria-label="${e(+noKisa(h) + '. ' + h.baslik + ', ' + h.ilce)}"><circle class="im-h" r="12"/><circle class="im-d" r="12"/><text class="im-t" y="4">${+noKisa(h)}</text></g>`; }).join('');
      return `<g class="ik" data-ids="${k.u.map(m => m.h.id).join(',')}" data-x="${f1(k.x)}" data-y="${f1(k.y)}" tabindex="0" role="button" aria-label="${e(k.u.length + ' mekân: ' + k.u.map(m => m.h.mekan).join(', ') + '. Yakınlaştırmak için seçin')}"><circle class="d" r="20"/><circle r="15"/><text y="4">${k.u.length}</text></g>`;
    }).join('');
    const odak = document.activeElement && gM.contains(document.activeElement) ? document.activeElement.dataset.id || document.activeElement.dataset.ids : null;
    gM.innerHTML = html;
    $$('g[data-x]', gM).forEach(g => g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${s.toFixed(4)})`));
    if (odak) { const g = gM.querySelector(`[data-id="${odak}"],[data-ids="${odak}"]`); if (g) g.focus({ preventScroll: true }); }
    if (opt.sayac) opt.sayac(aktif.length);
  }
  function tikla(g) {
    if (!g) return;
    if (g.classList.contains('ik')) {
      const ids = g.dataset.ids.split(','), ps = ids.map(id => H[id].konum);
      const la = ps.map(p => p[0]), lo = ps.map(p => p[1]), pad = .004;
      sigdir([Math.min(...la) - pad, Math.min(...lo) - pad, Math.max(...la) + pad, Math.max(...lo) + pad]);
      return;
    }
    const id = g.dataset.id;
    if (opt.sec) opt.sec(id); else location.hash = 'dosya-' + id;
  }
  gM.addEventListener('click', ev => tikla(ev.target.closest('.im,.ik')));
  gM.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tikla(ev.target.closest('.im,.ik')); } });
  if (mod !== 'statik') {
    kap.addEventListener('click', ev => {
      const b = ev.target.closest('[data-b]'); if (b) { $$('[data-b]', kap).forEach(x => x.setAttribute('aria-pressed', x === b)); sigdir(BOLGE[b.dataset.b].b); }
      const z = ev.target.closest('[data-z]'); if (z) { const k = z.dataset.z === '1' ? .6 : 1.66; const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2, w = vb.w * k; git({ x: cx - w / 2, y: cy - (vb.h * k) / 2, w }); }
    });
    const zoomAt = (px, py, k) => { const [cw, ch] = boyut(); const mx = vb.x + px / cw * vb.w, my = vb.y + py / ch * vb.h; vb.w *= k; sinir(); vb.x = mx - px / cw * vb.w; vb.y = my - py / ch * vb.h; sinir(); uygula(); };
    svg.addEventListener('wheel', ev => {
      if (mod === 'kompakt' && !(ev.ctrlKey || ev.metaKey)) return;
      ev.preventDefault(); const r = svg.getBoundingClientRect(); zoomAt(ev.clientX - r.left, ev.clientY - r.top, Math.exp(ev.deltaY * .0016));
    }, { passive: false });
    const ptr = new Map(); let son = null, mesafe = 0;
    svg.addEventListener('pointerdown', ev => {
      if (ev.target.closest('.im,.ik')) return;
      if (mod === 'kompakt' && ev.pointerType === 'touch') return;
      svg.setPointerCapture(ev.pointerId); ptr.set(ev.pointerId, [ev.clientX, ev.clientY]); son = null; cancelAnimationFrame(anim);
      svg.classList.add('surukle');
    });
    svg.addEventListener('pointermove', ev => {
      if (!ptr.has(ev.pointerId)) return;
      const onceki = ptr.get(ev.pointerId); ptr.set(ev.pointerId, [ev.clientX, ev.clientY]);
      const [cw] = boyut(), s = vb.w / cw;
      if (ptr.size === 1) { vb.x -= (ev.clientX - onceki[0]) * s; vb.y -= (ev.clientY - onceki[1]) * s; sinir(); uygula(); }
      else if (ptr.size === 2) {
        const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (son) { const r = svg.getBoundingClientRect(); zoomAt((a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top, son / d); }
        son = d;
      }
      mesafe++;
    });
    const birak = ev => { ptr.delete(ev.pointerId); if (ptr.size < 2) son = null; if (!ptr.size) svg.classList.remove('surukle'); };
    svg.addEventListener('pointerup', birak); svg.addEventListener('pointercancel', birak);
  }
  const ro = new ResizeObserver(() => { sinir(); uygula(); });
  ro.observe(svg);
  if (opt.odak) { const [a, o] = H[opt.odak].konum, d = opt.yaricap || .035; sigdir([a - d, o - d * 1.3, a + d, o + d * 1.3], true); }
  else sigdir(BOLGE[opt.bolge || 'tumu'].b, true);
  return {
    yenile: isaretle,
    sec(id, yakin) { secili = id; isaretle(); if (id && yakin) { const [a, o] = H[id].konum; sigdir([a - .012, o - .016, a + .012, o + .016]); } },
    sigdir, kapat() { ro.disconnect(); cancelAnimationFrame(anim); }
  };
}

/* ---------- zaman çizelgesi denetimi ---------- */
function zcHTML(kucuk) {
  return `<div class="zc" id="zc">
    <div class="zc-bant" role="group" aria-label="Dönem seç">${DON.map(d => `<button type="button" data-d="${d.id}" style="flex:${d.agirlik}" title="${e(d.ad)}: ${yilYaz(d.bas)}–${d.bit}">${kucuk ? e(d.kisa) : `<span class="u">${e(d.ad)}</span><span class="k">${e(d.kisa)}</span>`}</button>`).join('')}</div>
    <div class="zc-noktalar" aria-hidden="true"></div>
    <div class="zc-sec" aria-hidden="true"></div><div class="zc-tut" title="Aralığı kaydırmak için sürükleyin" aria-hidden="true"></div>
    <label class="gizli" for="zc-bas">Aralık başlangıcı</label><input type="range" id="zc-bas" min="0" max="1000" step="1" value="${F.t0}">
    <label class="gizli" for="zc-bit">Aralık sonu</label><input type="range" id="zc-bit" min="0" max="1000" step="1" value="${F.t1}">
  </div>
  <div class="zc-alt">
    <div><div class="etiket">Seçili aralık</div><div class="zc-aralik" id="zc-yaz" aria-live="polite"></div></div>
    <div class="sira" style="align-items:center">
      <div class="secim" role="radiogroup" aria-label="Zaman ekseni">
        <label><input type="radio" name="eksen" value="olay" ${F.eksen === 'olay' ? 'checked' : ''}><span>Anlatının geçtiği tarih</span></label>
        <label><input type="radio" name="eksen" value="belge" ${F.eksen === 'belge' ? 'checked' : ''}><span>İlk yazılı kayıt</span></label>
      </div>
      <button type="button" class="cip" id="zc-tum">Tüm dönemler</button>
    </div>
  </div>`;
}
function zcBagla(kok, degisti) {
  const bas = $('#zc-bas', kok), bit = $('#zc-bit', kok), sec = $('.zc-sec', kok), tut = $('.zc-tut', kok), yaz = $('#zc-yaz', kok), nk = $('.zc-noktalar', kok), bant = $('.zc-bant', kok);
  const etk = t => t <= 0 ? 'En eski' : t >= 1000 ? 'Bugün' : yilYaz(t2yil(t));
  function ciz() {
    const a = +bas.value, b = +bit.value;
    sec.style.left = tut.style.left = (a / 10) + '%'; sec.style.width = tut.style.width = ((b - a) / 10) + '%';
    yaz.textContent = (a <= 0 && b >= 1000) ? 'Bütün dönemler' : `${etk(a)} – ${etk(b)}`;
    bas.setAttribute('aria-valuetext', etk(a)); bit.setAttribute('aria-valuetext', etk(b));
    nk.innerHTML = V.hikayeler.map(h => { const y = eksenYil(h); if (y == null) return ''; return `<span class="zc-n ${gecer(h) ? 'd' : 'dis'}" style="left:${(yil2t(y) / 10).toFixed(2)}%;bottom:${8 + (SIRA.indexOf(h.id) % 3) * 11}px"></span>`; }).join('');
  }
  function guncelle() { F.t0 = +bas.value; F.t1 = +bit.value; ciz(); degisti(); }
  bas.addEventListener('input', () => { if (+bas.value > +bit.value - 10) bas.value = +bit.value - 10; guncelle(); });
  bit.addEventListener('input', () => { if (+bit.value < +bas.value + 10) bit.value = +bas.value + 10; guncelle(); });
  bant.addEventListener('click', ev => { const b = ev.target.closest('[data-d]'); if (!b) return; const d = DON.find(x => x.id === b.dataset.d); bas.value = Math.round(d.o); bit.value = Math.round(d.o + d.w); guncelle(); });
  $('#zc-tum', kok).addEventListener('click', () => { bas.value = 0; bit.value = 1000; guncelle(); });
  $$('input[name=eksen]', kok).forEach(r => r.addEventListener('change', () => { F.eksen = r.value; ciz(); degisti(); }));
  let surukle = null;
  tut.addEventListener('pointerdown', ev => { tut.setPointerCapture(ev.pointerId); surukle = { x: ev.clientX, a: +bas.value, b: +bit.value, w: bant.clientWidth }; });
  tut.addEventListener('pointermove', ev => { if (!surukle) return; const d = (ev.clientX - surukle.x) / surukle.w * 1000, gen = surukle.b - surukle.a; let a = Math.min(Math.max(surukle.a + d, 0), 1000 - gen); bas.value = Math.round(a); bit.value = Math.round(a + gen); guncelle(); });
  const bitir = () => surukle = null;
  tut.addEventListener('pointerup', bitir); tut.addEventListener('pointercancel', bitir);
  ciz();
  return { ciz };
}

/* ---------- rotalar ---------- */
const main = $('#icerik');
let temizle = [];
function sayfaBasi(etiket, baslik, metin, kagit, sag = '') {
  return `<section class="sayfa-bas ${kagit ? 'kagit' : 'gece'}"><div class="ic"><div><div class="etiket" style="margin-bottom:14px">${etiket}</div><h1 tabindex="-1">${baslik}</h1></div><div>${metin ? `<p>${metin}</p>` : ''}${sag}</div></div></section>`;
}

/* ANA SAYFA */
function anaSayfa() {
  const P0 = V.proje, oneCikan = V.hikayeler.filter(h => h.oneCikan);
  const hero = P0.heroFoto ? `<div class="plaka"><img src="${e(P0.heroFoto)}" alt="İstanbul silueti" width="1920" height="1080" fetchpriority="high"></div>` : `<div class="plaka" role="img" aria-label="Gece İstanbul silueti, çizim yer tutucusu">${plaka('skyline', 'gece', 11)}</div>`;
  const sy = V.donemAnlatisi;
  const vitrin = oneCikan.slice(0, 6).map((h, i) => kart(h, i === 0 ? 'v1' : i < 3 ? 'v2' : 'v3')).join('');
  const sesler = V.roportajlar.slice(0, 3).map(t => tanikKart(t, true)).join('');
  const serit = V.fotograflar.filter(f => f.tur === 'guncel').slice(0, 9).map(f => `<button type="button" class="foto-ac" data-f="${f.id}" data-l="anaserit" style="padding:0;border:0;background:none;text-align:left;cursor:zoom-in;color:inherit">${gorsel(f, 'dik')}<div style="padding-top:10px"><b style="font:500 18px var(--serif)">${e(f.baslik)}</b><div class="ince">${e(f.tema)} · ${e(f.konum)}</div></div></button>`).join('');
  return `
  <section class="giris" aria-labelledby="giris-b">
    ${hero}
    <div class="giris-ic">
      <div>
        <h1 id="giris-b" tabindex="-1">Bu şehirde her taşın bir hikâyesi var. Bazıları hiç anlatılmadı.</h1>
        <p class="alt">Yüzyıllardır İstanbul'un sokaklarında dolaşan rivayetlerin, unutulmuş tanıklıkların ve gizemli mekânların izini sürüyoruz.</p>
        <div class="sira"><a class="dugme dolu" href="#arsiv">Arşive gir ${ikon.ok}</a><a class="dugme" href="#harita">Gizem haritasını aç</a></div>
      </div>
      <div class="dosya-kunye" aria-label="Arşiv künyesi">
        <div>Arşiv no. <b>RİV-İST</b></div>
        <div>Dosya <b>${V.hikayeler.length}</b> · Dönem <b>${DON.length}</b></div>
        <div>Kare <b>${V.fotograflar.length}</b> · Tanık <b>${V.roportajlar.length}</b></div>
        <div>Güncelleme <b>${e(P0.guncelleme)}</b></div>
        <span class="damga ornek">Prototip · örnek içerik</span>
      </div>
    </div>
  </section>

  <section class="band kagit" aria-labelledby="soru-b">
    <div class="ic soru">
      <div><div class="etiket" id="soru-b" style="margin-bottom:18px">Temel araştırma sorusu</div><blockquote>${e(P0.soru)}</blockquote></div>
      <ul class="ilke">
        <li><b>Kanıtlamıyoruz, izini sürüyoruz</b><span>Amaç paranormal olayların gerçekliğini göstermek değil; anlatıların şehrin hafızasına nasıl yerleştiğini görmek.</span></li>
        <li><b>İki tarih, bir boşluk</b><span>Her dosyada hikâyenin geçtiği iddia edilen tarih ile bilinen ilk yazılı kaydı ayrı tutuluyor.</span></li>
        <li><b>Belge ile rivayet ayrı yazılır</b><span>Doğrulanmış bilgi ve doğrulanmamış anlatı her dosyada iki ayrı sütunda.</span></li>
      </ul>
    </div>
  </section>

  <section class="band gece" aria-labelledby="sy-b" style="padding-top:clamp(56px,7vw,100px);padding-bottom:0">
    <div class="ic bas"><div><div class="etiket">Kaydırarak ilerleyin</div><h2 id="sy-b">Dönemlerin içinden</h2></div><p>Bizans'tan bugüne, şehrin rivayetlerinin hangi koşullarda doğup yayıldığını yedi durakta izleyin.</p></div>
    <div class="sy">
      <div class="sy-sahne">
        <div class="sy-gorsel">${sy.map((a, i) => `<div class="sy-katman ${i === 0 ? 'on' : ''}" data-i="${i}"><div class="plaka" role="img" aria-label="${e(a.baslik)}, çizim yer tutucusu">${i === 0 ? plaka(a.motif, a.ton, 31) : pk(a.motif, a.ton, 31 + i)}</div></div>`).join('')}<div class="sy-yil" id="sy-yil" aria-hidden="true">${e(sy[0].yil)}</div></div>
        <div class="sy-alt"><span class="etiket" id="sy-donem">${e(DON.find(d => d.id === sy[0].donem).ad)}</span><div class="sy-cetvel" aria-hidden="true">${sy.map((a, i) => `<span class="${i === 0 ? 'on' : ''}"></span>`).join('')}</div></div>
      </div>
      <ol class="sy-adimlar">${sy.map((a, i) => { const d = DON.find(x => x.id === a.donem); const bag = V.hikayeler.filter(h => (h.olay.yil != null && h.olay.yil >= d.bas && h.olay.yil < d.bit) || (h.belge.yil != null && h.belge.yil >= d.bas && h.belge.yil < d.bit)); return `<li class="sy-adim ${i === 0 ? 'on' : ''}" data-i="${i}"><div><span class="damga bordo">${e(d.ad)} · ${e(a.yil)}</span><h3>${e(a.baslik)}</h3><p>${e(a.metin)}</p>${bag.length ? `<div class="sy-bag">${bag.map(h => `<a href="#dosya-${h.id}">${e(h.baslik)}</a>`).join('')}</div>` : '<p class="ince">Bu dönem için henüz dosya yok; saha araştırmasıyla doldurulacak.</p>'}</div></li>`; }).join('')}</ol>
    </div>
  </section>

  <section class="band kagit" aria-labelledby="one-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">Öne çıkan dosyalar</div><h2 id="one-b">Şehrin en çok anlatılan sırları</h2></div><a class="dugme" href="#arsiv">Bütün dosyalar ${ikon.ok}</a></div>
      <div class="vitrin">${vitrin}</div>
    </div>
  </section>

  <section class="band gece" aria-labelledby="hr-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">İstanbul'un gizem haritası</div><h2 id="hr-b">${V.hikayeler.length} mekân, Tarihî Yarımada'dan Şile'ye</h2></div><p>Bir işaretçiye dokunarak dosyayı açın. Kalabalık noktaları yakınlaştırmak için sayılı dairelere dokunun.</p></div>
      <div id="ana-harita" style="height:clamp(420px,62vh,640px)"></div>
      <div class="sira" style="margin-top:20px"><a class="dugme dolu" href="#harita">Haritayı tam ekran aç ${ikon.ok}</a></div>
    </div>
  </section>

  <section class="band kagit" aria-labelledby="zc-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">Geçmişten günümüze zaman çizelgesi</div><h2 id="zc-b">Anlatılan tarih ile yazılan tarih</h2></div><p class="bulgu">${bulguMetni(V.hikayeler)}</p></div>
      ${aralikGrafik(V.hikayeler)}
      <div class="sira" style="margin-top:24px"><a class="dugme" href="#arsiv">Kronolojik arşivde filtrele ${ikon.ok}</a></div>
    </div>
  </section>

  <section class="band gece2" aria-labelledby="ses-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">Sokaktan sesler</div><h2 id="ses-b">Tanıklıklar burada birikecek</h2></div><p>Henüz hiçbir röportaj yapılmadı. Aşağıdakiler planlanan görüşmelerin profilleridir, gerçek kişiler değildir.</p></div>
      <div class="tanik">${sesler}</div>
      <div class="sira" style="margin-top:24px"><a class="dugme" href="#sesler">Röportaj planı ve sorular ${ikon.ok}</a></div>
    </div>
  </section>

  <section class="band gece" aria-labelledby="ft-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">Fotoğraf arşivi</div><h2 id="ft-b">Saha defterinden kareler</h2></div><div class="sira"><button type="button" class="cip" data-serit="-1" aria-label="Önceki kareler">Önceki</button><button type="button" class="cip" data-serit="1" aria-label="Sonraki kareler">Sonraki</button><a class="dugme" href="#sergi">Sergiyi aç ${ikon.ok}</a></div></div>
      <div class="serit" id="serit" tabindex="0" aria-label="Fotoğraf şeridi">${serit}</div>
    </div>
  </section>

  <section class="band kagit" aria-labelledby="sr-b">
    <div class="ic">
      <div class="bas"><div><div class="etiket">Projenin araştırma süreci</div><h2 id="sr-b">Bir dönem boyunca büyüyen arşiv</h2></div><a class="dugme" href="#surec">Yöntem ve aday mekânlar ${ikon.ok}</a></div>
      ${asamaHTML()}
    </div>
  </section>`;
}
function asamaHTML() {
  const ad = { devam: 'Devam ediyor', planlandi: 'Planlandı', tamam: 'Tamamlandı' };
  return `<ol class="asama">${V.surec.map(a => `<li><span class="hf">${e(a.hafta)}</span><b>${e(a.ad)}</b><p>${e(a.metin)}</p><span class="durum-p ${a.durum === 'tamam' ? 'tamam' : ''}">${ad[a.durum] || e(a.durum)}</span></li>`).join('')}</ol>`;
}
function anaBagla() {
  const hk = haritaKur($('#ana-harita'), { mod: 'kompakt', hepsi: true });
  temizle.push(() => hk.kapat());
  const katman = $$('.sy-katman'), adim = $$('.sy-adim'), cet = $$('.sy-cetvel span'), yil = $('#sy-yil'), dn = $('#sy-donem');
  let aktif = 0;
  const io = new IntersectionObserver(gs => gs.forEach(g => {
    if (!g.isIntersecting) return;
    const i = +g.target.dataset.i; if (i === aktif) return; aktif = i;
    katman.forEach(k => k.classList.toggle('on', +k.dataset.i === i));
    adim.forEach(k => k.classList.toggle('on', +k.dataset.i === i));
    cet.forEach((k, j) => k.classList.toggle('on', j <= i));
    yil.textContent = V.donemAnlatisi[i].yil; dn.textContent = DON.find(d => d.id === V.donemAnlatisi[i].donem).ad;
  }), { rootMargin: '-45% 0px -50% 0px' });
  adim.forEach(a => io.observe(a));
  temizle.push(() => io.disconnect());
  const sr = $('#serit'); sr.setAttribute('role', 'region');
  $$('[data-serit]').forEach(b => b.addEventListener('click', () => sr.scrollBy({ left: +b.dataset.serit * sr.clientWidth * .8, behavior: azalt() ? 'auto' : 'smooth' })));
  sr.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); sr.scrollBy({ left: (ev.key === 'ArrowRight' ? 1 : -1) * sr.clientWidth * .8, behavior: azalt() ? 'auto' : 'smooth' }); } });
}

/* ARŞİV */
function arsivSayfa() {
  const sec = (k, ad) => `<div class="alan"><label for="f-${k}">${ad}</label><select id="f-${k}" data-f="${k}"><option value="">Tümü</option>${SECENEK[k].map(v => `<option value="${e(v)}" ${F[k] === v ? 'selected' : ''}>${e(k === 'belgelenme' ? belgeAd(v) : v)}</option>`).join('')}</select></div>`;
  return sayfaBasi('Kronolojik arşiv', 'Yüzyılların rivayetleri, tek bir çizelgede', 'Tarih aralığını sürükleyin, bir döneme dokunun ya da ekseni değiştirin. Hikâyeler, fotoğraflar ve arşiv belgeleri seçiminize göre güncellenir; harita da aynı seçimi izler.', true) + `
  <section class="band kagit" style="padding-top:0">
    <div class="ic">
      ${zcHTML(false)}
      <div class="fl">
        <div class="alan ara-a"><label for="f-q">Arşivde ara</label><input id="f-q" type="search" value="${e(F.q)}" placeholder="Medusa, kule, Üsküdar…" autocomplete="off"></div>
        ${sec('ilce', 'İlçe')}${sec('tur', 'Mekân türü')}${sec('kategori', 'Hikâye kategorisi')}${sec('kaynak', 'Kaynak türü')}${sec('belgelenme', 'Belgelenme düzeyi')}
      </div>
      <div class="aktif" id="aktif" aria-live="polite"></div>
      <h2 class="gizli">Seçime uyan kayıtlar</h2>
      <div class="bas" style="margin:40px 0 0"><p class="bulgu" id="bulgu"></p><a class="dugme" href="#harita">Seçimi haritada göster ${ikon.ok}</a></div>
      <div id="ga"></div>
      <div class="sekme" role="tablist" aria-label="Sonuç türü">
        <button role="tab" id="tb-d" aria-selected="true" aria-controls="tp" data-s="d"></button>
        <button role="tab" id="tb-f" aria-selected="false" aria-controls="tp" data-s="f"></button>
        <button role="tab" id="tb-b" aria-selected="false" aria-controls="tp" data-s="b"></button>
      </div>
      <div id="tp" role="tabpanel"></div>
    </div>
  </section>`;
}
function arsivBagla() {
  let sekme = 'd';
  const zc = zcBagla(main, sonuc);
  function sonuc() {
    const l = V.hikayeler.filter(gecer), ids = new Set(l.map(h => h.id));
    const fotolar = V.fotograflar.filter(f => ids.has(f.hikaye));
    const belgeler = l.flatMap(h => h.arsiv.map(a => ({ ...a, h })));
    const eksik = F.eksen === 'belge' ? V.hikayeler.filter(h => h.belge.yil == null).length : 0;
    $('#bulgu').innerHTML = bulguMetni(l) + (eksik ? ` <span class="ince" style="display:block;margin-top:8px;font-size:15px">${eksik} dosyanın ilk yazılı kaydı bilinmediği için bu eksende gösterilmiyor.</span>` : '');
    $('#ga').innerHTML = l.length ? aralikGrafik(l) : '';
    $('#tb-d').textContent = `Dosyalar (${l.length})`; $('#tb-f').textContent = `Fotoğraflar (${fotolar.length})`; $('#tb-b').textContent = `Arşiv belgeleri (${belgeler.length})`;
    const tp = $('#tp'), bosY = `<div class="bos">Bu seçime uyan kayıt yok. <button type="button" class="geri" style="color:var(--vurgu);font-size:18px" data-sifirla>Filtreleri temizleyin</button></div>`;
    if (sekme === 'd') tp.innerHTML = l.length ? `<div class="izgara">${l.map(h => kart(h)).join('')}</div>` : bosY;
    if (sekme === 'f') tp.innerHTML = fotolar.length ? `<div class="sergi">${fotolar.map(f => sergiKart(f, 'arsiv')).join('')}</div>` : bosY;
    if (sekme === 'b') tp.innerHTML = belgeler.length ? `<ul class="belge-l">${belgeler.map(belgeKart).join('')}</ul>` : bosY;
    aktifCiz();
    zc.ciz();
  }
  function aktifCiz() {
    const ad = { ilce: 'İlçe', tur: 'Tür', kategori: 'Kategori', kaynak: 'Kaynak', belgelenme: 'Belge', q: 'Arama' };
    const cipler = Object.keys(ad).filter(k => F[k]).map(k => `<button type="button" class="cip" data-kaldir="${k}" aria-label="${ad[k]} filtresini kaldır: ${e(F[k])}">${ad[k]}: ${e(k === 'belgelenme' ? belgeAd(F[k]) : F[k])}<span aria-hidden="true">×</span></button>`);
    $('#aktif').innerHTML = cipler.length || F.t0 > 0 || F.t1 < 1000 ? cipler.join('') + `<button type="button" class="geri" data-sifirla>Tümünü temizle</button>` : '<span class="ince">Filtre yok: bütün dosyalar gösteriliyor.</span>';
  }
  $$('select[data-f]', main).forEach(s => s.addEventListener('change', () => { F[s.dataset.f] = s.value; sonuc(); }));
  const q = $('#f-q'); let qz; q.addEventListener('input', () => { clearTimeout(qz); qz = setTimeout(() => { F.q = q.value.trim(); sonuc(); }, 160); });
  main.addEventListener('click', arsivTik);
  function arsivTik(ev) {
    const k = ev.target.closest('[data-kaldir]'); if (k) { F[k.dataset.kaldir] = ''; const el = $('#f-' + k.dataset.kaldir); if (el) el.value = ''; sonuc(); }
    if (ev.target.closest('[data-sifirla]')) { filtreSifirla(); $$('select[data-f]', main).forEach(s => s.value = ''); q.value = ''; $('#zc-bas').value = 0; $('#zc-bit').value = 1000; sonuc(); }
    const t = ev.target.closest('[role=tab]'); if (t) { sekme = t.dataset.s; $$('[role=tab]', main).forEach(b => b.setAttribute('aria-selected', b === t)); sonuc(); }
  }
  $('.sekme', main).addEventListener('keydown', ev => { if (!['ArrowRight', 'ArrowLeft'].includes(ev.key)) return; const tabs = $$('[role=tab]', main), i = tabs.findIndex(b => b.getAttribute('aria-selected') === 'true'), n = tabs[(i + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); });
  temizle.push(() => main.removeEventListener('click', arsivTik));
  sonuc();
}
function belgeKart(a) {
  const durum = a.durum === 'Erişildi' ? 'erisildi' : 'taranacak';
  return `<li class="belge"><div class="belge-ust"><span>${e(a.tur)}</span><span class="durum ${durum}">${e(a.durum)}</span></div><b>${e(a.baslik)}</b><span class="ince">${e(a.kunye)}</span>${a.h ? `<a href="#dosya-${a.h.id}" class="ince" style="font-size:14px">${e(a.h.no)} · ${e(a.h.baslik)}</a>` : ''}${a.url ? `<a href="${e(a.url)}" target="_blank" rel="noopener" class="ince" style="font-size:14px;overflow-wrap:anywhere">Kaynağa git: ${e(a.url.replace(/^https?:\/\//, '').slice(0, 60))}</a>` : ''}</li>`;
}

/* HARİTA */
function haritaSayfa() {
  return `<h1 class="gizli" tabindex="-1">İstanbul'un gizem haritası</h1>
  <div class="hs">
    <div id="buyuk-harita"></div>
    <aside class="hs-panel" aria-label="Harita paneli">
      <div><div class="etiket">İstanbul'un gizem haritası</div><h2 style="font-size:clamp(28px,2.6vw,36px);margin-top:8px">Rivayetin coğrafyası</h2></div>
      <div class="gece" style="background:none">${zcHTML(true)}</div>
      <div><div class="etiket" style="margin-bottom:8px">Hikâye kategorisi</div><div class="sira" id="kat">${['', ...SECENEK.kategori].map(k => `<button type="button" class="cip" data-k="${e(k)}" aria-pressed="${F.kategori === k}">${k ? e(k) : 'Tümü'}</button>`).join('')}</div></div>
      <div id="hs-ic" aria-live="polite"></div>
    </aside>
  </div>`;
}
function haritaBagla() {
  let secili = null;
  const ic = $('#hs-ic');
  const hk = haritaKur($('#buyuk-harita'), { mod: 'tam', sec: id => { secili = id; panel(); hk.sec(id, true); } });
  temizle.push(() => hk.kapat());
  function panel() {
    if (secili) {
      const h = H[secili], f = V.fotograflar.find(x => x.hikaye === h.id && x.tur === 'guncel');
      ic.innerHTML = `<div class="hs-detay"><button type="button" class="geri" id="hs-geri">Mekân listesine dön</button>${f ? gorsel(f) : hikayeGorsel(h)}<div class="kart-ust" style="margin-top:14px;color:var(--soluk)"><span>${e(h.no)}</span><span>${e(h.ilce)}</span><span>${e(h.kategori)}</span></div><h2>${e(h.baslik)}</h2><div class="tarihler" style="margin-bottom:12px"><span>Anlatı: <b>${e(tarihStr(h.olay))}</b></span><span>İlk kayıt: <b>${e(tarihStr(h.belge))}</b></span></div><p style="font-size:16px;color:var(--kirik2)">${e(h.ozet)}</p><div class="sira"><a class="dugme dolu" href="#dosya-${h.id}">Dosyayı aç ${ikon.ok}</a></div></div>`;
      $('#hs-geri').addEventListener('click', () => { secili = null; hk.sec(null); panel(); });
      return;
    }
    const l = V.hikayeler;
    const gor = l.filter(gecer).length;
    ic.innerHTML = `<div class="sira" style="justify-content:space-between;align-items:center;margin-bottom:6px"><span class="etiket">Gösterilen: ${gor} / ${l.length}</span>${filtreVar() ? '<button type="button" class="geri" id="hs-sif">Filtreleri temizle</button>' : ''}</div><ul class="hs-liste">${l.map(h => `<li><button type="button" data-id="${h.id}" ${gecer(h) ? '' : 'disabled'}><span class="no">${e(noKisa(h))}</span><span><b>${e(h.baslik)}</b><span class="e">${e(h.mekan)} · ${e(h.ilce)}</span></span></button></li>`).join('')}</ul>`;
    $$('.hs-liste button', ic).forEach(b => b.addEventListener('click', () => { secili = b.dataset.id; hk.sec(secili, true); panel(); }));
    const sf = $('#hs-sif'); if (sf) sf.addEventListener('click', () => { filtreSifirla(); location.hash = 'harita'; git(true); });
  }
  const zc = zcBagla(main, () => { hk.yenile(); if (!secili) panel(); });
  $('#kat').addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (!b) return; F.kategori = b.dataset.k; $$('#kat [data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); zc.ciz(); hk.yenile(); if (!secili) panel(); });
  panel();
}

/* HİKÂYE DOSYASI */
const BOLUMLER = [['mekan', 'Mekân'], ['hikaye', 'Hikâye'], ['tarih', 'Tarihsel arka plan'], ['arsiv', 'Arşiv'], ['tanik', 'Tanıklıklar'], ['gb', 'Geçmiş ve bugün'], ['gr', 'Gerçek mi, rivayet mi?'], ['kay', 'Kaynakça']];
function bolumBas(i, baslik, alt = '') { return `<div class="ic bolum-bas"><span class="bolum-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h2>${baslik}</h2>${alt ? `<p class="ince" style="margin-top:10px">${alt}</p>` : ''}</div></div>`; }
function dosyaSayfa(id) {
  const h = H[id];
  if (!h) return sayfaBasi('Dosya bulunamadı', 'Bu dosya arşivde yok', 'Bağlantı eski olabilir. Bütün dosyalar için arşive dönün.', false, '<a class="dugme dolu" href="#arsiv" style="margin-top:20px">Arşive dön</a>');
  const i = SIRA.indexOf(id), onceki = H[SIRA[(i - 1 + SIRA.length) % SIRA.length]], sonraki = H[SIRA[(i + 1) % SIRA.length]];
  const fotolar = V.fotograflar.filter(f => f.hikaye === id && f.tur === 'guncel');
  const tumFoto = V.fotograflar.filter(f => f.hikaye === id);
  const kars = V.karsilastirmalar.find(k => k.hikaye === id);
  const taniklar = V.roportajlar.filter(t => t.hikaye === id);
  const olcek = V.belgelenmeOlcegi;
  return `
  <section class="dz-bas">
    ${hikayeGorsel(h, '', 'gece', false, true)}
    <div class="dz-bas-ic">
      <div class="sira" style="align-items:center"><span class="damga">${e(h.no)}</span><span class="etiket" style="color:var(--kirik2)">${e(h.mekan)} · ${e(h.ilce)} · ${e(h.kategori)}</span></div>
      <h1 tabindex="-1">${e(h.baslik)}</h1>
      <p class="alt">${e(h.alt)}</p>
      <dl class="dz-meta">
        <div><dt>Anlatının geçtiği tarih</dt><dd>${e(h.olay.metin)}</dd></div>
        <div><dt>Bilinen ilk yazılı kayıt</dt><dd>${e(h.belge.metin)}</dd></div>
        <div><dt>Aradaki boşluk</dt><dd>${e(farkYaz(h))}</dd></div>
        <div><dt>Belgelenme düzeyi</dt><dd>${rozet(h.belgelenme)}</dd></div>
      </dl>
    </div>
  </section>
  <nav class="dz-nav" aria-label="Dosya bölümleri"><div class="kaydir">${BOLUMLER.map(([k, ad], j) => `<button type="button" data-git="b-${k}" class="${j === 0 ? 'on' : ''}"><span>${String(j + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</div></nav>

  <section class="bolum kagit" id="b-mekan" aria-labelledby="h-mekan">
    ${bolumBas(0, '<span id="h-mekan">Mekân</span>', 'Öğrencilerin çektiği güncel fotoğraflar, konum bilgileri ve mimari detaylar')}
    <div class="ic iki">
      <div class="foto-izg" data-n="${Math.max(1, fotolar.length)}">${(fotolar.length ? fotolar : [{ id: h.id + '-y', hikaye: id, baslik: h.mekan, konum: h.ilce, motif: h.motif, ton: 'gece', tur: 'guncel', tema: '—', aciklama: 'Saha fotoğrafı eklenecek.', src: null }]).map(f => `<button type="button" class="foto-ac" data-f="${f.id}" data-l="dosya" aria-label="${e(f.baslik)}: büyüt">${gorsel(f)}</button>`).join('')}</div>
      <div style="display:grid;gap:22px">
        <p style="font-size:18px">${e(h.mekanMetni)}</p>
        <dl class="kunye"><dt>Mekân</dt><dd>${e(h.mekan)}</dd><dt>Konum</dt><dd>${e(h.adres)}, ${e(h.ilce)}</dd><dt>Koordinat</dt><dd style="font-family:var(--mono);font-size:14px">${h.konum[0].toFixed(4)}° K, ${h.konum[1].toFixed(4)}° D</dd><dt>Tür</dt><dd>${e(h.mekanTuru)}</dd><dt>Ziyaret</dt><dd>${e(h.ziyaret)}</dd></dl>
        <div id="dz-harita" style="height:240px"></div>
        <div><h3 style="font-size:20px;margin-bottom:8px">Mimari detaylar</h3><ul class="liste-cizgi">${h.mimari.map(m => `<li>${e(m)}</li>`).join('')}</ul></div>
      </div>
    </div>
  </section>

  <section class="bolum gece" id="b-hikaye" aria-labelledby="h-hikaye">
    ${bolumBas(1, '<span id="h-hikaye">Hikâye</span>', 'Mekânla ilişkilendirilen anlatı, anlatıldığı biçimiyle')}
    <div class="ic iki">
      <div class="uzun">${h.hikaye.map(p => `<p>${e(p)}</p>`).join('')}</div>
      <div class="kutu"><h3>Anlatının varyantları</h3><ol class="varyant">${h.varyantlar.map(v => `<li>${e(v)}</li>`).join('')}</ol><p class="ince" style="margin:16px 0 0">Bu bölüm rivayeti aktarır; doğruluğu 07. bölümde ayrıca değerlendirilir.</p></div>
    </div>
  </section>

  <section class="bolum kagit" id="b-tarih" aria-labelledby="h-tarih">
    ${bolumBas(2, '<span id="h-tarih">Tarihsel arka plan</span>', 'Mekânın belgelenmiş geçmişi ve hikâyenin ortaya çıktığı koşullar')}
    <div class="ic iki">
      <div class="uzun">${h.tarihsel.map(p => `<p>${e(p)}</p>`).join('')}</div>
      <div><h3 style="font-size:20px;margin-bottom:8px">Belgelenmiş kronoloji</h3><ol class="kron">${h.kronoloji.map(k => `<li><b>${e(yilYaz(k.yil))}</b><span>${e(k.metin)}</span></li>`).join('')}</ol></div>
    </div>
  </section>

  <section class="bolum kagit" id="b-arsiv" aria-labelledby="h-arsiv" style="background:var(--kagit2)">
    ${bolumBas(3, '<span id="h-arsiv">Arşiv</span>', 'Gazete haberleri, tarihî fotoğraflar, kitaplar ve ulaşılabilir belgeler. "Taranacak" olanlar henüz incelenmedi.')}
    <div class="ic"><ul class="belge-l">${h.arsiv.map(a => belgeKart(a)).join('')}</ul>
    ${tumFoto.some(f => f.tur === 'tarihi') ? `<div class="sira" style="margin-top:24px">${tumFoto.filter(f => f.tur === 'tarihi').map(f => `<button type="button" class="dugme foto-ac" data-f="${f.id}" data-l="dosya">Tarihî görseli aç: ${e(f.baslik)}</button>`).join('')}</div>` : ''}</div>
  </section>

  <section class="bolum gece2" id="b-tanik" aria-labelledby="h-tanik">
    ${bolumBas(4, '<span id="h-tanik">Tanıklıklar</span>', 'Bölge sakinleri, esnaf ve araştırmacılarla yapılacak kısa röportajlar. Burada gerçek röportaj yapılana kadar yalnızca plan yer alır.')}
    <div class="ic">${taniklar.length ? `<div class="tanik">${taniklar.map(t => tanikKart(t)).join('')}</div>` : `<div class="kutu"><h3>Planlanan görüşme yok</h3><p class="ince" style="margin:0">Önerilen görüşmeciler: ${e(h.saha.roportaj)}. Yeni bir röportaj kaydı icerik.js dosyasındaki roportajlar dizisine eklenir.</p></div>`}</div>
  </section>

  <section class="bolum gece" id="b-gb" aria-labelledby="h-gb">
    ${bolumBas(5, '<span id="h-gb">Geçmiş ve bugün</span>', 'Tutamağı sürükleyin ya da odaklanıp ok tuşlarını kullanın. Arşiv fotoğrafı bulunduğunda aynı açıdan yeniden çekim yapılacak.')}
    <div class="ic">${karsilastir(kars ? FOTO[kars.eski] : { id: h.id + 'e', baslik: h.mekan + ', tarihî görünüm', motif: h.motif, ton: 'sepya', tur: 'tarihi' }, kars ? FOTO[kars.yeni] : { id: h.id + 'y', baslik: h.mekan + ', bugün', motif: h.motif, ton: 'gece', tur: 'guncel' })}</div>
  </section>

  <section class="bolum kagit" id="b-gr" aria-labelledby="h-gr">
    ${bolumBas(6, '<span id="h-gr">Gerçek mi, rivayet mi?</span>', 'Belgelenmiş tarihsel bilgiler ile doğrulanmamış anlatılar ayrı ayrı')}
    <div class="ic">
      <div class="dg"><div><h3>Belgelenen</h3><ul>${h.degerlendirme.belgeli.map(x => `<li>${e(x)}</li>`).join('')}</ul></div><div><h3>Doğrulanmamış</h3><ul>${h.degerlendirme.belgesiz.map(x => `<li>${e(x)}</li>`).join('')}</ul></div></div>
      <div class="olcek" role="img" aria-label="Belgelenme düzeyi: ${e(belgeAd(h.belgelenme))}">${['sozlu', 'tek', 'kismi', 'guclu'].map(k => `<div class="${k === h.belgelenme ? 'on' : ''}"><b>${e(olcek[k].ad)}</b>${e(olcek[k].aciklama)}</div>`).join('')}</div>
      <div class="kutu" style="margin-top:26px"><h3>Açık sorular: saha ve arşivde aranacak</h3><ul class="liste-cizgi">${h.degerlendirme.sorular.map(x => `<li>${e(x)}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="bolum kagit" id="b-kay" aria-labelledby="h-kay" style="background:var(--kagit2)">
    ${bolumBas(7, '<span id="h-kay">Kaynakça</span>', 'Erişim tarihi: 3 Aralık 2026. Bütün bağlantılar yeni sekmede açılır.')}
    <div class="ic iki"><ol class="kaynakca">${h.kaynakca.map(k => `<li>${e(k.metin)}${k.url ? `<br><a href="${e(k.url)}" target="_blank" rel="noopener">${e(k.url)}</a>` : ''}</li>`).join('')}</ol>
    <div class="kutu"><h3>Saha notu</h3><dl class="kunye"><dt>Erişim</dt><dd>${e(h.saha.erisim)}</dd><dt>Fotoğraf</dt><dd>${nokta5(h.saha.foto)}</dd><dt>Röportaj</dt><dd>${e(h.saha.roportaj)}</dd><dt>Not</dt><dd>${e(h.saha.not)}</dd></dl></div></div>
  </section>

  <nav class="dz-son" aria-label="Diğer dosyalar"><a href="#dosya-${onceki.id}"><span class="etiket">Önceki dosya · ${e(onceki.no)}</span><b>${e(onceki.baslik)}</b></a><a href="#dosya-${sonraki.id}"><span class="etiket">Sonraki dosya · ${e(sonraki.no)}</span><b>${e(sonraki.baslik)}</b></a></nav>`;
}
function dosyaBagla(id) {
  if (!H[id]) return;
  const mh = haritaKur($('#dz-harita'), { mod: 'statik', odak: id, secili: id, hepsi: true, yaricap: .03 });
  temizle.push(() => mh.kapat());
  const btn = $$('.dz-nav button');
  btn.forEach(b => b.addEventListener('click', () => { const el = document.getElementById(b.dataset.git); el.scrollIntoView({ behavior: azalt() ? 'auto' : 'smooth' }); }));
  const io = new IntersectionObserver(gs => gs.forEach(g => { if (g.isIntersecting) btn.forEach(b => { const on = b.dataset.git === g.target.id; b.classList.toggle('on', on); if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }); }), { rootMargin: '-30% 0px -65% 0px' });
  $$('.bolum').forEach(s => io.observe(s));
  temizle.push(() => io.disconnect());
}

/* karşılaştırma */
function karsilastir(eski, yeni) {
  return `<figure style="margin:0"><div class="ks"><div class="ks-k">${gorsel(yeni, '', false)}</div><div class="ks-k ks-ust">${gorsel(eski, '', false)}</div><div class="ks-cz" aria-hidden="true"></div><span class="ks-e sol">Geçmiş · ${eski.src ? 'arşiv' : 'yer tutucu'}</span><span class="ks-e sag">Bugün · ${yeni.src ? 'saha' : 'yer tutucu'}</span><input class="ks-r" type="range" min="0" max="100" value="50" aria-label="Geçmiş ve bugün karşılaştırması: kaydırıcıyı hareket ettirin" aria-valuetext="Yüzde 50 geçmiş"></div><figcaption class="ince" style="margin-top:10px">${e(eski.baslik)} ve ${e(yeni.baslik)}</figcaption></figure>`;
}
document.addEventListener('input', ev => { const r = ev.target.closest('.ks-r'); if (!r) return; r.closest('.ks').style.setProperty('--k', r.value + '%'); r.setAttribute('aria-valuetext', 'Yüzde ' + r.value + ' geçmiş'); });

/* tanık kartı ve oynatıcı */
function oynatici(m, etiket) {
  if (m && m.tur === 'video' && m.src) return `<div class="vid"><video controls playsinline preload="metadata" src="${e(m.src)}" aria-label="${e(etiket)}"></video></div>`;
  const bos = !(m && m.src);
  return `<div class="oy ${bos ? 'bos' : ''}" data-src="${bos ? '' : e(m.src)}"><button type="button" ${bos ? 'disabled' : ''} aria-label="${bos ? 'Kayıt henüz yok' : 'Oynat: ' + e(etiket)}">${ikon.oynat}</button><input type="range" min="0" max="1000" value="0" ${bos ? 'disabled' : ''} aria-label="Kayıt konumu"><span class="z">${bos ? 'Kayıt bekleniyor' : '0:00 / 0:00'}</span></div>`;
}
function tanikKart(t, kisa) {
  const h = H[t.hikaye], tamam = t.durum === 'tamamlandi';
  const portre = t.portre ? `<div class="plaka oran"><img src="${e(t.portre)}" alt="${e(t.profil)}" width="1600" height="1000" loading="lazy"></div>` : `<div class="plaka oran" role="img" aria-label="Portre yer tutucusu">${pk('portre', 'gece', tohum(t.id))}<span class="yt">Portre: onam sonrası</span></div>`;
  return `<article class="tanik-k">${portre}<div class="tanik-g"><span class="durum-p ${tamam ? 'tamam' : ''}">${tamam ? 'Röportaj tamamlandı' : 'Planlandı · henüz yapılmadı'}</span><b>${e(t.profil)}</b><span class="ince">${e(t.yer)} · <a href="#dosya-${h.id}">${e(h.baslik)}</a></span>${kisa ? '' : `${oynatici(t.medya, t.profil)}<span class="ince">Biçim: ${t.medya.tur === 'video' ? 'kısa video' : 'ses kaydı'} · Onam formu: ${t.onam ? 'alındı' : 'alınmadı'}</span>${t.transkript ? `<details><summary class="ince">Transkript</summary><p style="font-size:16px;margin-top:10px">${e(t.transkript)}</p></details>` : '<span class="ince">Transkript: kayıttan sonra eklenecek</span>'}`}</div></article>`;
}
const sure = s => !isFinite(s) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
document.addEventListener('click', ev => {
  const b = ev.target.closest('.oy button'); if (!b || b.disabled) return;
  const kap = b.closest('.oy');
  if (!kap._a) {
    const a = new Audio(kap.dataset.src); kap._a = a;
    const r = $('input', kap), z = $('.z', kap);
    a.addEventListener('timeupdate', () => { r.value = a.duration ? a.currentTime / a.duration * 1000 : 0; z.textContent = `${sure(a.currentTime)} / ${sure(a.duration)}`; });
    a.addEventListener('loadedmetadata', () => z.textContent = `0:00 / ${sure(a.duration)}`);
    a.addEventListener('ended', () => b.innerHTML = ikon.oynat);
    a.addEventListener('error', () => { z.textContent = 'Dosya açılamadı'; });
    r.addEventListener('input', () => { if (a.duration) a.currentTime = r.value / 1000 * a.duration; });
    temizle.push(() => a.pause());
  }
  const a = kap._a;
  if (a.paused) a.play().then(() => { b.innerHTML = ikon.dur; b.setAttribute('aria-label', 'Duraklat'); }).catch(() => tost('Oynatma bu görünümde engellendi.'));
  else { a.pause(); b.innerHTML = ikon.oynat; b.setAttribute('aria-label', 'Oynat'); }
});

/* SESLER */
function seslerSayfa() {
  return sayfaBasi('Sokaktan sesler', 'Şehrin hikâyesini anlatanlar', 'İstanbul\'da yaşayan insanlarla yapılacak kısa röportajlar burada toplanacak. Henüz hiçbir röportaj yapılmadı; aşağıdaki kartlar planlanan görüşmelerin profilleridir, gerçek kişiler değildir.', false) + `
  <section class="band kagit">
    <div class="ic"><div class="bas"><div><div class="etiket">Her görüşmede sorulacaklar</div><h2>Altı soru</h2></div><p>Sorular açık uçlu; amaç doğrulamak değil, hikâyenin kimden, nasıl ve neden aktarıldığını kaydetmek.</p></div>
    <ol class="sorular">${V.sorular.map(s => `<li>${e(s)}</li>`).join('')}</ol></div>
  </section>
  <section class="band gece2">
    <div class="ic"><div class="bas"><div><div class="etiket">Planlanan görüşmeler</div><h2>${V.roportajlar.length} tanık, ${new Set(V.roportajlar.map(t => t.yer)).size} semt</h2></div><p>Bir röportaj yapıldığında kart, kayıt, portre ve transkriptle birlikte burada yayımlanır.</p></div>
    <div class="tanik">${V.roportajlar.map(t => tanikKart(t)).join('')}</div></div>
  </section>
  <section class="band gece">
    <div class="ic iki">
      <div><div class="etiket">Oynatıcıyı deneyin</div><h2 style="margin:10px 0 16px">Kendi kaydınızla test edin</h2><p style="color:var(--kirik2)">Bilgisayarınızdaki bir ses ya da video dosyasını seçin; site onu yalnızca tarayıcınızda oynatır, hiçbir yere yüklemez. Saha kayıtlarının nasıl görüneceğini önceden görmek için kullanın.</p>
      <div class="dosya-al"><label for="deneme" class="etiket">Ses (mp3, m4a, wav) ya da video (mp4, webm)</label><input type="file" id="deneme" accept="audio/*,video/*"><div id="deneme-o"></div></div></div>
      <div class="kutu"><h3>Röportaj protokolü</h3><ul class="liste-cizgi">
        <li>Kayıttan önce yazılı onam formu alınır; katılımcı adının ya da yüzünün yayımlanmamasını isteyebilir.</li>
        <li>Ses: telefona takılan yaka mikrofonu, rüzgârlıkla. Görüşme 5–10 dakika.</li>
        <li>Transkript zaman damgalı yazılır; ağız özellikleri korunur, yalnızca anlaşılırlık için düzenlenir.</li>
        <li>Anlatılan hikâye doğrulanmaz, olduğu gibi aktarılır; sitede "tanıklık" olarak işaretlenir.</li>
        <li>18 yaş altı katılımcılarla röportaj yapılmaz.</li>
      </ul></div>
    </div>
  </section>`;
}
function seslerBagla() {
  const inp = $('#deneme'), o = $('#deneme-o');
  let url;
  inp.addEventListener('change', () => {
    const f = inp.files[0]; if (!f) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(f);
    o.innerHTML = oynatici({ tur: f.type.startsWith('video') ? 'video' : 'ses', src: url }, f.name) + `<p class="ince" style="margin:10px 0 0">${e(f.name)} · ${(f.size / 1048576).toFixed(1)} MB</p>`;
  });
  temizle.push(() => url && URL.revokeObjectURL(url));
}

/* SERGİ */
const TEMALAR = ['Unutulmuş yapılar', "İstanbul'un gece yüzü", 'Mimari detaylar', 'Şehrin insanları', 'Tarihin izleri', 'Gizemli sokaklar', 'Geçmiş ve bugün'];
let sergiTema = '', sergiMekan = '';
function sergiKart(f, liste, genis) {
  const h = H[f.hikaye];
  return `<button type="button" class="foto-ac ${genis ? 'genis' : ''}" data-f="${f.id}" data-l="${liste}">${gorsel(f, genis ? 'yatay' : 'kare')}<div class="alt-y"><b>${e(f.baslik)}</b><span>${e(f.tema)} · ${e(h ? h.mekan : f.konum)}</span></div></button>`;
}
function sergiSayfa() {
  return sayfaBasi('Fotoğraf sergisi', 'Saha defterinden kareler', 'Fotoğraflar mekâna ve temaya göre sınıflanır. Şu an gördükleriniz, çekilecek karelerin çizim yer tutucularıdır; her karta tıklayınca çekim notu açılır.', false, `<div class="alan" style="margin-top:20px;max-width:340px"><label for="s-mekan">Mekâna göre</label><select id="s-mekan"><option value="">Bütün mekânlar</option>${V.hikayeler.map(h => `<option value="${h.id}" ${sergiMekan === h.id ? 'selected' : ''}>${e(h.mekan)}</option>`).join('')}</select></div>`) + `
  <section class="band gece" style="padding-top:0">
    <div class="ic">
      <div class="kaydir" id="temalar" role="group" aria-label="Temaya göre süz" style="margin-bottom:28px">${['', ...TEMALAR].map(t => `<button type="button" class="cip" data-t="${e(t)}" aria-pressed="${sergiTema === t}">${t ? e(t) : 'Bütün temalar'}</button>`).join('')}</div>
      <div id="sergi-ic" aria-live="polite"></div>
    </div>
  </section>
  <section class="band gece2">
    <div class="ic"><div class="bas"><div><div class="etiket">Geçmiş ve bugün</div><h2>Aynı açı, farklı zaman</h2></div><p>Tarihî bir fotoğraf bulunduğunda aynı noktadan, aynı yükseklikten yeniden çekim yapılır. Tutamağı sürükleyerek karşılaştırın.</p></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:28px">${V.karsilastirmalar.slice(0, 4).map(k => karsilastir(FOTO[k.eski], FOTO[k.yeni])).join('')}</div></div>
  </section>`;
}
function sergiListe() { return V.fotograflar.filter(f => (!sergiTema || f.tema === sergiTema) && (!sergiMekan || f.hikaye === sergiMekan)); }
function sergiBagla() {
  const ic = $('#sergi-ic');
  const ciz = () => { const l = sergiListe(); ic.innerHTML = l.length ? `<p class="ince" style="margin-bottom:16px">${l.length} kare</p><div class="sergi">${l.map((f, i) => sergiKart(f, 'sergi', i % 5 === 0 && l.length > 3)).join('')}</div>` : '<div class="bos">Bu seçime uyan kare yok.</div>'; };
  $('#temalar').addEventListener('click', ev => { const b = ev.target.closest('[data-t]'); if (!b) return; sergiTema = b.dataset.t; $$('#temalar [data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); ciz(); });
  $('#s-mekan').addEventListener('change', ev => { sergiMekan = ev.target.value; ciz(); });
  ciz();
}

/* SÜREÇ */
function surecSayfa() {
  const satir = h => `<tr><td><a href="#dosya-${h.id}">${e(h.mekan)}</a></td><td data-l="İlçe">${e(h.ilce)}</td><td data-l="Erişim">${e(h.saha.erisim)}</td><td data-l="Fotoğraf">${nokta5(h.saha.foto)}</td><td data-l="Röportaj">${e(h.saha.roportaj)}</td><td data-l="Belgelenme">${rozet(h.belgelenme)}</td></tr>`;
  const yet = [['Özgün konsept geliştirme', '', 'Ana sayfa'], ['Fotoğrafçılık ve görsel kompozisyon', 'sergi', 'Sergi'], ['Saha araştırması', 'surec', 'Aday mekânlar'], ['Röportaj ve sözlü tarih', 'sesler', 'Sokaktan sesler'], ['Kaynak doğrulama', 'arsiv', 'Belgelenme filtresi'], ['Dijital hikâye anlatıcılığı', 'dosya-yerebatan', 'Hikâye dosyaları'], ['Web tasarımı', '', 'Bütün site'], ['Kullanıcı deneyimi', 'arsiv', 'Arşiv ve arama'], ['İnteraktif bilgi görselleştirme', 'harita', 'Harita ve zaman çizelgesi'], ["İstanbul'un kültürel mirasının dijitalleştirilmesi", 'sergi', 'Geçmiş ve bugün']];
  const kod = `// icerik.js içinde, fotograflar dizisine:
{ id: "f25", hikaye: "yerebatan", tema: "Mimari detaylar",
  baslik: "Ters Medusa", tarih: "2027-03-14",
  konum: "Yerebatan Sarnıcı, Fatih", fotografci: "Ad Soyad",
  aciklama: "Platformdan, yan ışıkla.",
  motif: "sarnic", ton: "gece", tur: "guncel",
  src: "resimler/yerebatan-medusa.jpg" }`;
  return sayfaBasi('Araştırma süreci', 'Bir rivayeti nasıl izliyoruz?', 'Masa başı araştırma, arşiv taraması, saha ziyaretleri ve röportajlar bir dönem boyunca bu arşivi büyütecek. Bu sayfa yöntemi, aday mekânları ve içerik ekleme kurallarını bir arada tutar.', true) + `
  <section class="band kagit" style="padding-top:0"><div class="ic">${asamaHTML()}</div></section>
  <section class="band gece">
    <div class="ic"><div class="bas"><div><div class="etiket">Kaynak doğrulama</div><h2>Dört belgelenme düzeyi</h2></div><p>Her dosyadaki anlatı, dayandığı kaynakların türüne ve sayısına göre sınıflanır. Mekânın kendisi belgeli olsa bile anlatının düzeyi ayrıca değerlendirilir.</p></div>
    <ul class="asama" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${['guclu', 'kismi', 'tek', 'sozlu'].map(k => `<li><span class="hf">${V.hikayeler.filter(h => h.belgelenme === k).length} dosya</span><b>${e(V.belgelenmeOlcegi[k].ad)}</b><p>${e(V.belgelenmeOlcegi[k].aciklama)}</p>${rozet(k)}</li>`).join('')}</ul></div>
  </section>
  <section class="band kagit" id="adaylar">
    <div class="ic"><div class="bas"><div><div class="etiket">Araştırılacak hikâyeler</div><h2>Aday mekânların değerlendirmesi</h2></div><p>Erişim, fotoğraf potansiyeli ve röportaj imkânı masa başı araştırmayla öngörüldü; ilk saha ziyaretinden sonra güncellenecek.</p></div>
    <div class="scroll" tabindex="0" role="region" aria-label="Aday mekânlar tablosu"><table class="tablo stack"><thead><tr><th>Mekân</th><th>İlçe</th><th>Erişim</th><th>Fotoğraf</th><th>Röportaj imkânı</th><th>Belgelenme</th></tr></thead><tbody>${V.hikayeler.map(satir).join('')}</tbody></table></div></div>
  </section>
  <section class="band gece2" id="arsivler">
    <div class="ic iki">
      <div><div class="etiket">Taranacak arşivler</div><h2 style="margin:10px 0 24px">Nereye bakıyoruz?</h2><ul class="belge-l" style="grid-template-columns:1fr">${V.arsivKaynaklari.map(a => `<li class="belge"><b>${e(a.ad)}</b><span class="ince">${e(a.aciklama)}</span><a class="ince" style="font-size:14px" href="${e(a.url)}" target="_blank" rel="noopener">${e(a.url.replace(/^https?:\/\//, ''))}</a></li>`).join('')}</ul></div>
      <div class="kutu"><h3>Etik ve güvenlik</h3><ul class="liste-cizgi">
        <li>Kapalı, terk edilmiş ya da yıkılma tehlikesi olan yapılara girilmez; Büyükada Yetimhanesi yalnızca dışarıdan çekilir.</li>
        <li>Özel mülke izinsiz girilmez; müzelerde çekim kuralları önceden sorulur.</li>
        <li>Mezarlıklarda cenaze ve ziyaretçiler fotoğraflanmaz.</li>
        <li>Gece çekimleri en az iki kişiyle, önceden paylaşılan bir rotayla yapılır.</li>
        <li>Haber, belge ya da tanıklık uydurulmaz; erişilemeyen kaynak "Taranacak" olarak işaretlenir.</li>
      </ul></div>
    </div>
  </section>
  <section class="band kagit" id="ekle">
    <div class="ic iki">
      <div><div class="etiket">Ekip için</div><h2 style="margin:10px 0 18px">İçerik nasıl eklenir?</h2><p>Bütün hikâyeler, fotoğraflar ve röportajlar <b>icerik.js</b> dosyasında tutulur. Kodun geri kalanına dokunmadan yeni bir kayıt eklemek yeterli; harita, zaman çizelgesi, filtreler ve arama yeni kaydı kendiliğinden gösterir.</p><p>Fotoğrafı en çok 1600 piksel genişliğe küçültüp JPG olarak (kalite 82) <b>resimler/</b> klasörüne koyun ve kayıttaki <b>src</b> alanına yolunu yazın. <b>src</b> boş kalırsa çizim yer tutucusu görünür.</p></div>
      <div class="kod"><button type="button" id="kopya">Kopyala</button><pre tabindex="0" aria-label="Örnek fotoğraf kaydı"><code>${e(kod)}</code></pre></div>
    </div>
  </section>
  <section class="band gece">
    <div class="ic"><div class="bas"><div><div class="etiket">Final sunumu</div><h2>Bu site neyi gösteriyor?</h2></div></div>
    <ul class="yetkinlik" style="--kcizgi:var(--cizgi)">${yet.map(([a, r, ad]) => `<li><b>${e(a)}</b><a href="#${r}">${e(ad)}</a></li>`).join('')}</ul></div>
  </section>`;
}
function surecBagla() {
  $('#kopya').addEventListener('click', async ev => { try { await navigator.clipboard.writeText($('#ekle code').textContent); tost('Örnek kayıt kopyalandı.'); } catch { tost('Kopyalanamadı; metni elle seçin.'); } });
}

/* ---------- ışık kutusu ---------- */
const lb = $('#lb');
let lbListe = [], lbI = 0, lbOnce = null;
function listeIds(l, f) {
  if (l === 'sergi') return sergiListe().map(x => x.id);
  if (l === 'arsiv') { const ids = new Set(V.hikayeler.filter(gecer).map(h => h.id)); return V.fotograflar.filter(x => ids.has(x.hikaye)).map(x => x.id); }
  if (l === 'dosya') return V.fotograflar.filter(x => x.hikaye === (FOTO[f] || {}).hikaye).map(x => x.id);
  if (l === 'anaserit') return V.fotograflar.filter(x => x.tur === 'guncel').slice(0, 9).map(x => x.id);
  return [f];
}
function lbCiz() {
  const f = FOTO[lbListe[lbI]]; if (!f) return;
  const h = H[f.hikaye];
  lb.innerHTML = `<div class="lb-ust"><span class="damga" style="align-self:center">${lbI + 1} / ${lbListe.length}</span><div class="sira"><button type="button" class="ik2" data-lb="-1" aria-label="Önceki kare">Önceki</button><button type="button" class="ik2" data-lb="1" aria-label="Sonraki kare">Sonraki</button><button type="button" class="ik2" data-lb="tam">Tam ekran</button><button type="button" class="ik2" data-lb="kapat">Kapat</button></div></div>
  <div class="lb-g">${gorsel(f, '', true, true)}</div>
  <div class="lb-b"><span class="etiket">${e(f.tema)}</span><h2 id="lb-baslik">${e(f.baslik)}</h2><p style="color:var(--kirik2);font-size:17px">${e(f.aciklama)}</p>
  <dl class="kunye"><dt>Çekim tarihi</dt><dd>${f.tarih ? e(f.tarih) : 'Henüz çekilmedi'}</dd><dt>Konum</dt><dd>${e(f.konum)}</dd><dt>Fotoğrafçı</dt><dd>${f.fotografci ? e(f.fotografci) : 'Ekip üyesi eklenecek'}</dd><dt>Tür</dt><dd>${f.tur === 'tarihi' ? 'Tarihî fotoğraf' : 'Güncel saha fotoğrafı'}</dd><dt>Arşiv no.</dt><dd style="font-family:var(--mono);font-size:14px">${e(h.no)}-${e(f.id.toUpperCase())}</dd></dl>
  ${f.src ? '' : '<p class="ince" style="margin:0">Bu kare bir çizim yer tutucusudur. Çekim yapıldığında icerik.js içindeki src alanına eklenecek.</p>'}
  <a class="dugme" href="#dosya-${h.id}" data-lb="kapat">${e(h.baslik)} dosyası ${ikon.ok}</a></div>`;
}
function lbAc(fid, l) {
  if (!FOTO[fid]) return;
  lbListe = listeIds(l, fid); if (!lbListe.length) lbListe = [fid]; lbI = Math.max(0, lbListe.indexOf(fid));
  lbOnce = document.activeElement; lbCiz(); lb.hidden = false; document.body.style.overflow = 'hidden';
  $('[data-lb=kapat]', lb).focus();
}
function lbKapat() { lb.hidden = true; lb.innerHTML = ''; document.body.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); if (lbOnce && document.contains(lbOnce)) lbOnce.focus(); }
lb.addEventListener('click', ev => {
  const b = ev.target.closest('[data-lb]'); if (!b) return;
  const k = b.dataset.lb;
  if (k === 'kapat') { lbKapat(); return; }
  if (k === 'tam') { (lb.requestFullscreen ? lb.requestFullscreen() : Promise.reject()).catch(() => tost('Tam ekran bu görünümde kullanılamıyor.')); return; }
  lbI = (lbI + +k + lbListe.length) % lbListe.length; lbCiz(); $(`[data-lb="${k}"]`, lb).focus();
});
document.addEventListener('click', ev => { const b = ev.target.closest('.foto-ac'); if (b) { ev.preventDefault(); lbAc(b.dataset.f, b.dataset.l); } });

/* ---------- arama ---------- */
const ara = $('#ara'), araG = $('#ara-g'), araS = $('#ara-s');
let araOnce = null;
function araAc() { araOnce = document.activeElement; ara.hidden = false; araG.value = ''; araCiz(); araG.focus(); document.body.style.overflow = 'hidden'; }
function araKapat() { ara.hidden = true; document.body.style.overflow = ''; if (araOnce && document.contains(araOnce)) araOnce.focus(); }
function vurgula(t, q) { const s = e(t); if (!q) return s; const n = norm(t), i = n.indexOf(norm(q)); return i < 0 ? s : e(t.slice(0, i)) + '<mark>' + e(t.slice(i, i + q.length)) + '</mark>' + e(t.slice(i + q.length)); }
function araCiz() {
  const q = araG.value.trim(), w = norm(q).split(/\s+/).filter(Boolean);
  const uy = str => w.every(x => norm(str).includes(x));
  if (!w.length) { araS.innerHTML = `<h2>Önerilen</h2>${V.hikayeler.slice(0, 6).map(h => `<a href="#dosya-${h.id}"><b>${e(h.baslik)}</b><span>${e(h.mekan)} · ${e(h.ilce)}</span></a>`).join('')}`; return; }
  const hs = V.hikayeler.filter(h => uy([h.baslik, h.alt, h.mekan, h.ilce, h.ozet, h.etiketler.join(' '), h.kategori, h.no, h.hikaye.join(' '), h.tarihsel.join(' ')].join(' ')));
  const fs = V.fotograflar.filter(f => uy([f.baslik, f.tema, f.konum, f.aciklama].join(' ')));
  const ts = V.roportajlar.filter(t => uy([t.profil, t.yer, H[t.hikaye].mekan].join(' ')));
  const ks = V.hikayeler.flatMap(h => h.kaynakca.map(k => ({ k, h }))).filter(x => uy(x.k.metin));
  let s = '';
  if (hs.length) s += `<h2>Dosyalar (${hs.length})</h2>` + hs.map(h => `<a href="#dosya-${h.id}"><b>${vurgula(h.baslik, q)}</b><span>${e(h.no)} · ${e(h.mekan)} · ${e(h.ilce)}</span></a>`).join('');
  if (fs.length) s += `<h2>Fotoğraflar (${fs.length})</h2>` + fs.slice(0, 6).map(f => `<a href="#sergi" data-foto="${f.id}"><b>${vurgula(f.baslik, q)}</b><span>${e(f.tema)} · ${e(f.konum)}</span></a>`).join('');
  if (ts.length) s += `<h2>Tanıklıklar (${ts.length})</h2>` + ts.map(t => `<a href="#sesler"><b>${vurgula(t.profil, q)}</b><span>${e(t.yer)} · planlandı</span></a>`).join('');
  if (ks.length) s += `<h2>Kaynaklar (${ks.length})</h2>` + ks.slice(0, 6).map(x => `<a href="#dosya-${x.h.id}"><b>${vurgula(x.k.metin, q)}</b><span>${e(x.h.baslik)}</span></a>`).join('');
  araS.innerHTML = s || `<p class="ince" style="padding:12px 22px">"${e(q)}" için sonuç yok. Mekân, ilçe ya da dönem adı deneyin.</p>`;
}
araG.addEventListener('input', araCiz);
araG.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const a = $('a', araS); if (a) a.click(); } if (ev.key === 'ArrowDown') { ev.preventDefault(); const a = $('a', araS); if (a) a.focus(); } });
araS.addEventListener('keydown', ev => { const l = $$('a', araS), i = l.indexOf(document.activeElement); if (ev.key === 'ArrowDown' && i < l.length - 1) { ev.preventDefault(); l[i + 1].focus(); } if (ev.key === 'ArrowUp') { ev.preventDefault(); (i > 0 ? l[i - 1] : araG).focus(); } });
araS.addEventListener('click', ev => { const a = ev.target.closest('a'); if (!a) return; const fid = a.dataset.foto; araKapat(); if (fid) setTimeout(() => lbAc(fid, 'tek'), 420); });
ara.addEventListener('click', ev => { if (ev.target === ara) araKapat(); });
$('#ara-ac').addEventListener('click', araAc);
document.addEventListener('keydown', ev => {
  if (!lb.hidden) {
    if (ev.key === 'Escape') lbKapat();
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { lbI = (lbI + (ev.key === 'ArrowRight' ? 1 : -1) + lbListe.length) % lbListe.length; lbCiz(); $('[data-lb=kapat]', lb).focus(); }
    if (ev.key === 'Tab') { const f = $$('button,a', lb); if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); } else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); } }
    return;
  }
  if (!ara.hidden) { if (ev.key === 'Escape') araKapat(); return; }
  const yaz = /input|textarea|select/i.test(document.activeElement.tagName);
  if (!yaz && (ev.key === '/' || ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k'))) { ev.preventDefault(); araAc(); }
});

/* EKİP */
function ekipSayfa() {
  const P0 = V.proje;
  const baglanti = l => (l || []).filter(b => b && b.url).map(b => `<li><a href="${e(b.url)}" target="_blank" rel="noopener">${e(b.ad || b.url)}</a></li>`).join('');
  const ekip = P0.ekip.length ? `<ul class="ekip-l">${P0.ekip.map(k => `<li class="ekip-k"><b>${e(k.ad)}</b>${k.rol ? `<span>${e(k.rol)}</span>` : ''}${k.bolum ? `<span class="ince">${e(k.bolum)}</span>` : ''}${k.beceriler && k.beceriler.length ? `<span class="ince">${k.beceriler.map(e).join(' · ')}</span>` : ''}${baglanti(k.baglantilar) ? `<ul>${baglanti(k.baglantilar)}</ul>` : ''}</li>`).join('')}</ul>`
    : `<div class="kutu"><h3>Ekip bilgileri henüz eklenmedi</h3><p class="ince" style="margin-bottom:14px">Her ekip üyesi için icerik.js dosyasındaki <b>proje.ekip</b> dizisine şu bilgiler girilir:</p><ul class="bosluk-l"><li><span>Ad soyad</span><span>Sitede görünecek adınız</span></li><li><span>Bölüm ve sınıf</span><span>Örnek: Yönetim Bilişim Sistemleri, 3. sınıf</span></li><li><span>Projedeki rol</span><span>Örnek: saha fotoğrafı ve harita</span></li><li><span>Üç beceri</span><span>Öne çıkarmak istediğiniz beceriler</span></li><li><span>Bağlantılar</span><span>LinkedIn, GitHub ya da portfolyo</span></li></ul><p class="ince" style="margin:14px 0 0">Telefon numarası, ev adresi, öğrenci numarası ve doğum tarihi bu siteye yazılmaz.</p></div>`;
  const isler = [
    ['Dijital belgesel platformu', 'İstanbul rivayetlerini kronolojik arşiv, harita ve hikâye dosyalarıyla sunan bu site.', '', 'Ana sayfa'],
    ['Kronolojik arşiv ve gizem haritası', 'Anlatının geçtiği tarih ile ilk yazılı kaydını ayıran, filtrelenebilir bir zaman çizelgesi ve harita.', 'arsiv', 'Arşivi aç'],
    ['Saha fotoğrafları', 'Mekânların temalara göre sınıflanan güncel fotoğrafları ve geçmiş-bugün karşılaştırmaları.', 'sergi', 'Sergiyi aç'],
    ['Sözlü tarih röportajları', 'Bölge sakinleriyle onam formuyla yapılan kısa röportajlar ve transkriptleri.', 'sesler', 'Sokaktan sesler'],
    ['Kaynak doğrulama', 'Her iddianın belgelenme düzeyine göre sınıflandığı ve kaynakçalandığı yöntem.', 'surec', 'Araştırma süreci']
  ];
  return sayfaBasi('Proje ve ekip', 'Bu arşivi kimler hazırlıyor?', 'Rivayet İstanbul, bir dönem boyunca saha araştırması, fotoğraf ve sözlü tarih çalışmasıyla büyüyen bir üniversite projesi.', true) + `
  <section class="band kagit" style="padding-top:0">
    <div class="ic iki">
      <div><h2 style="margin-bottom:16px">Proje</h2><p style="font-size:18px">İstanbul'un şehir efsanelerini ve gizemli mekânlarını kronolojik ve interaktif bir arşivde topluyoruz. Mekânları ziyaret edip fotoğraflıyor, bölgede yaşayanlarla kısa röportajlar yapıyor ve her anlatıyı yayımlanmış kaynaklarla karşılaştırıyoruz. Amacımız bu hikâyelerin doğruluğunu kanıtlamak değil, şehrin hafızasına nasıl yerleştiklerini göstermek.</p></div>
      <dl class="kunye kutu"><dt>Kurum ve ders</dt><dd>${P0.kurum ? e(P0.kurum) : 'Eklenecek'}</dd><dt>Dönem</dt><dd>${P0.donem ? e(P0.donem) : 'Eklenecek'}</dd><dt>Durum</dt><dd>${e(P0.durum)}</dd><dt>Bağlantılar</dt><dd>${baglanti(P0.baglantilar) ? `<ul style="list-style:none;padding:0;margin:0">${baglanti(P0.baglantilar)}</ul>` : 'Eklenecek (örneğin projenin GitHub deposu)'}</dd></dl>
    </div>
  </section>
  <section class="band gece2" aria-labelledby="ekip-b"><div class="ic"><div class="bas"><div><div class="etiket">Ekip</div><h2 id="ekip-b">Projeyi hazırlayanlar</h2></div></div>${ekip}</div></section>
  <section class="band kagit" aria-labelledby="is-b"><div class="ic"><div class="bas"><div><div class="etiket">Yaptıklarımız</div><h2 id="is-b">Bu projede neler ürettik?</h2></div><p>Saha çalışması ilerledikçe her başlığın altı gerçek içerikle dolacak.</p></div>
    <ul class="isler">${isler.map(([b, a, r, l]) => `<li><b>${e(b)}</b><p>${e(a)}</p><a href="#${r}">${e(l)}</a></li>`).join('')}</ul></div></section>
  <section class="band gece" aria-labelledby="il-b"><div class="ic iki"><div><div class="etiket">İletişim</div><h2 id="il-b" style="margin-top:10px">Bir hikâye mi biliyorsunuz?</h2><p style="color:var(--kirik2);margin-top:14px">Röportaj vermek ya da bir rivayeti paylaşmak isterseniz aşağıdaki kanallardan ulaşabilirsiniz.</p></div>
    <div class="kutu">${baglanti(P0.iletisim) ? `<ul class="liste-cizgi">${baglanti(P0.iletisim)}</ul>` : '<p class="ince" style="margin:0">İletişim bağlantıları (proje e-postası ya da sosyal medya hesabı) icerik.js dosyasındaki <b>proje.iletisim</b> alanından eklenecek.</p>'}</div></div></section>`;
}

/* 404 */
function bulunamadiSayfa() {
  return `<section class="band gece"><div class="ic yok"><div><div class="etiket">Hata 404</div><h1 tabindex="-1" style="margin:14px 0 18px">Aradığınız sayfa burada değil.</h1><p style="color:var(--kirik2)">Bağlantı eski ya da yanlış yazılmış olabilir. Belki de bu sayfa da bir rivayettir.</p><div class="sira" style="margin-top:24px"><a class="dugme dolu" href="#">Ana sayfaya dön ${ikon.ok}</a><a class="dugme" href="#arsiv">Arşivde ara</a></div></div><div class="plaka" role="img" aria-label="Gece, tek lambayla aydınlanan dar bir sokak; çizim">${plaka('sokak', 'gece', 404)}</div></div></section>`;
}

/* ---------- tema ---------- */
const kok = document.documentElement, temaD = $('#tema-d');
const sistemKoyu = matchMedia('(prefers-color-scheme: dark)');
let temaKayit = null;
try { temaKayit = localStorage.getItem('rivayet-tema'); } catch { }
function temaBul() { if (temaKayit) return temaKayit; const v = kok.getAttribute('data-theme'); if (v === 'dark') return 'gece'; if (v === 'light') return 'gunduz'; return sistemKoyu.matches ? 'gece' : 'gunduz'; }
function temaUygula() { const t = temaBul(); kok.setAttribute('data-tema', t); temaD.setAttribute('aria-pressed', String(t === 'gece')); }
temaD.addEventListener('click', () => { temaKayit = temaBul() === 'gece' ? 'gunduz' : 'gece'; try { localStorage.setItem('rivayet-tema', temaKayit); } catch { } temaUygula(); });
sistemKoyu.addEventListener('change', temaUygula);
new MutationObserver(temaUygula).observe(kok, { attributes: true, attributeFilter: ['data-theme'] });
temaUygula();

/* ---------- gizli sürpriz: logodaki elmasa üç kez dokunun ---------- */
const elmas = $('.ust .elmas'), surprizEl = $('#surpriz');
let tik = 0, tikZ, surprizZ;
elmas.addEventListener('click', ev => {
  ev.preventDefault();
  tik++; clearTimeout(tikZ); tikZ = setTimeout(() => tik = 0, 1500);
  if (tik < 3) return;
  tik = 0;
  if (!azalt()) { elmas.classList.remove('don'); void elmas.offsetWidth; elmas.classList.add('don'); }
  surprizEl.textContent = V.proje.surprizMesaji || 'Rivayet odur ki bu elmasa üç kez dokunan, şehrin bir hikâyesini daha duyar.';
  surprizEl.hidden = false; clearTimeout(surprizZ);
  surprizZ = setTimeout(() => { surprizEl.hidden = true; elmas.classList.remove('don'); }, 3000);
});

/* ---------- yönlendirici ---------- */
const menu = $('#menu-d'), nav = $('#nav');
menu.addEventListener('click', () => { const a = !nav.classList.contains('acik'); nav.classList.toggle('acik', a); menu.setAttribute('aria-expanded', a); menu.textContent = a ? 'Kapat' : 'Menü'; });
const ROTA = { '': [anaSayfa, anaBagla], arsiv: [arsivSayfa, arsivBagla], harita: [haritaSayfa, haritaBagla], sesler: [seslerSayfa, seslerBagla], sergi: [sergiSayfa, sergiBagla], surec: [surecSayfa, surecBagla], ekip: [ekipSayfa, () => { }] };
const BASLIK = { '': 'Rivayet İstanbul', arsiv: 'Kronolojik arşiv', harita: 'Gizem haritası', sesler: 'Sokaktan sesler', sergi: 'Fotoğraf sergisi', surec: 'Araştırma süreci', ekip: 'Proje ve ekip' };
let gecis = 0, bekleyenKaydir = null;
async function git(ilk) {
  const r = location.hash.slice(1);
  if (r === 'icerik') return;
  const no = ++gecis;
  nav.classList.remove('acik'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menü';
  if (!lb.hidden) lbKapat();
  const dosya = r.startsWith('dosya-') ? r.slice(6) : null;
  const bilinmiyor = !dosya && !(r in ROTA);
  const [ciz, bagla] = dosya ? [() => dosyaSayfa(dosya), () => dosyaBagla(dosya)] : bilinmiyor ? [bulunamadiSayfa, () => { }] : ROTA[r];
  const yap = () => {
    temizle.forEach(f => { try { f(); } catch { } }); temizle = [];
    main.innerHTML = ciz();
    document.title = dosya && H[dosya] ? H[dosya].baslik + ' · Rivayet İstanbul' : bilinmiyor ? 'Sayfa bulunamadı · Rivayet İstanbul' : (r ? BASLIK[r] + ' · Rivayet İstanbul' : 'Rivayet İstanbul');
    $$('.nav a').forEach(a => a.toggleAttribute('aria-current', false) || (a.dataset.r === r && a.setAttribute('aria-current', 'page')));
    window.scrollTo(0, 0);
    try { bagla(); } catch (err) { console.error(err); }
  };
  if (!ilk && !azalt() && document.startViewTransition) {
    const vt = document.startViewTransition(yap);
    try { await vt.updateCallbackDone; } catch { }
  } else if (!ilk && !azalt()) {
    main.classList.add('cik'); await new Promise(z => setTimeout(z, 170)); if (no !== gecis) return;
    yap(); main.classList.remove('cik');
  } else yap();
  if (bekleyenKaydir) { const el = document.getElementById(bekleyenKaydir); bekleyenKaydir = null; if (el) setTimeout(() => el.scrollIntoView(), 60); }
  else if (!ilk) { const h = $('h1', main); if (h) h.focus({ preventScroll: true }); }
}
document.addEventListener('click', ev => { const a = ev.target.closest('[data-kaydir]'); if (!a) return; if (a.getAttribute('href') === location.hash) { ev.preventDefault(); const el = document.getElementById(a.dataset.kaydir); if (el) el.scrollIntoView({ behavior: azalt() ? 'auto' : 'smooth' }); } else bekleyenKaydir = a.dataset.kaydir; });
addEventListener('hashchange', () => git(false));
$('.atla').addEventListener('click', ev => { ev.preventDefault(); main.focus(); main.scrollIntoView(); });
const P0 = V.proje;
$('#ekip-yaz').textContent = P0.ekip.length ? 'Ekip: ' + P0.ekip.map(k => k.ad + (k.rol ? ' (' + k.rol + ')' : '')).join(', ') + (P0.kurum ? ' · ' + P0.kurum : '') : 'Ekip ve kurum bilgileri icerik.js dosyasındaki proje alanından eklenecek.';
$('#guncel').textContent = 'Son güncelleme: ' + P0.guncelleme;
git(true);
}

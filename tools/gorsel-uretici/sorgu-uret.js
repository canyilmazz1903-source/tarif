// Referans araması için TR başlık + EN tanım (+ kategori, alt başlık) sorgu listesi üretir.
// Kullanım: node tools/gorsel-uretici/sorgu-uret.js
const fs = require('fs');
const path = require('path');

const KOK = path.resolve(__dirname, '..', '..');
const TARIFLER = path.join(KOK, 'src', 'data', 'tarifler');

// 'x' ya da "x" — iki tırnak türünü de destekler.
const alan = (blok, ad) => {
  const m = blok.match(new RegExp(ad + ":\\s*\\r?\\n?\\s*(['\"])((?:\\\\.|(?!\\1).)*)\\1"));
  return m ? m[2].replace(/\\(['"])/g, '$1') : '';
};

const bilgi = {};
for (const f of fs.readdirSync(TARIFLER)) {
  if (f === 'index.ts' || !f.endsWith('.ts')) continue;
  const icerik = fs.readFileSync(path.join(TARIFLER, f), 'utf8');
  const bloklar = icerik.split(/\n\s{4}id: '/).slice(1);
  for (const b of bloklar) {
    const id = b.split("'")[0];
    bilgi[id] = { baslik: alan(b, 'baslik'), altBaslik: alan(b, 'altBaslik'), kategori: alan(b, 'kategori') };
  }
}

const liste = JSON.parse(fs.readFileSync(path.join(__dirname, 'is-listesi.json'), 'utf8'));
const sorgular = [];
for (const k of liste) {
  if (k.tip !== 'tarif' || k.slug === '_fallback') continue;
  const en = k.prompt
    .split(',')[0]
    .replace(/\(|\)|:[\d.]+/g, '')
    .trim();
  const b = bilgi[k.slug] || {};
  sorgular.push({
    slug: k.slug,
    tr: b.baslik || k.slug.replace(/-/g, ' '),
    en,
    kategori: b.kategori || '',
    altBaslik: b.altBaslik || '',
  });
}
fs.writeFileSync(path.join(__dirname, 'sorgu-listesi.json'), JSON.stringify(sorgular, null, 1), 'utf8');
const eksik = sorgular.filter((s) => !s.kategori).length;
console.log('SORGU LISTESI:', sorgular.length, '| kategorisiz:', eksik);

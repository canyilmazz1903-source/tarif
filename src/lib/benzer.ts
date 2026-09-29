import type { Tarif } from '@/types/tarif';

// Her tarifte geçen ama ayırt edici olmayan temel malzemeler benzerlik puanına katılmaz;
// aksi halde "tuz + yağ + soğan" ortaklığı her şeyi her şeye benzetir.
const TEMEL = new Set([
  'tuz',
  'su',
  'karabiber',
  'sıvı yağ',
  'zeytinyağı',
  'tereyağı',
  'soğan',
  'sarımsak',
  'şeker',
  'un',
  'pul biber',
  'salça',
  'domates salçası',
  'biber salçası',
  'sıcak su',
]);

function ayirtEdiciMalzemeler(t: Tarif): Set<string> {
  return new Set(t.malzemeler.map((m) => m.ad.toLocaleLowerCase('tr')).filter((ad) => !TEMEL.has(ad)));
}

/**
 * Detay sayfasının "Benzer tarifler" rayı. Puan: ayırt edici malzeme Jaccard
 * benzerliği (ağırlıklı) + aynı kategori + ortak koleksiyon. Aynı kategoriden
 * en fazla `adet - 2` tarif alınır ki ray tekdüze olmasın (ör. bir çorbanın
 * altında yalnız çorba değil, onunla iyi gidecek pilav/salata da görünsün).
 */
export function benzerTarifler(hedef: Tarif, tarifler: Tarif[], adet = 8): Tarif[] {
  const hm = ayirtEdiciMalzemeler(hedef);
  const puanli = tarifler
    .filter((t) => t.id !== hedef.id)
    .map((t) => {
      const tm = ayirtEdiciMalzemeler(t);
      let ortak = 0;
      for (const ad of tm) if (hm.has(ad)) ortak++;
      const birlesim = hm.size + tm.size - ortak;
      const jaccard = birlesim > 0 ? ortak / birlesim : 0;
      const ortakKoleksiyon = t.koleksiyonlar.filter((k) => hedef.koleksiyonlar.includes(k)).length;
      const puan =
        jaccard * 10 + (t.kategori === hedef.kategori ? 3 : 0) + Math.min(ortakKoleksiyon, 2) * 1.5;
      return { t, puan };
    })
    .filter((x) => x.puan > 1)
    .sort((a, b) => b.puan - a.puan || a.t.id.localeCompare(b.t.id));

  const ayniKategoriSiniri = Math.max(1, adet - 2);
  const sonuc: Tarif[] = [];
  let ayniKategori = 0;
  for (const { t } of puanli) {
    if (t.kategori === hedef.kategori) {
      if (ayniKategori >= ayniKategoriSiniri) continue;
      ayniKategori++;
    }
    sonuc.push(t);
    if (sonuc.length >= adet) break;
  }
  return sonuc;
}

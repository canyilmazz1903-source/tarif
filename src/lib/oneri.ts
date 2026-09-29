import { malzemeBul } from '@/data/malzemeler';
import type { BeslenmeEtiketi, Kategori, Tarif } from '@/types/tarif';

// Servis/süsleme grubu malzemeler (üzeri için nar, yanına limon...) tarifin mevsimini belirlemez.
const SUS_GRUPLARI = /servis|üzeri|süs|yanına/i;
// Hemen her yemekte yardımcı olarak geçen sebzeler: yalnız tarifin İLK malzemesiyse
// (ör. domates çorbası) mevsim belirler; et sotedeki biber tarifi yaz yemeği yapmaz.
const YARDIMCI_SEBZE = new Set([
  'domates', 'sivri biber', 'kırmızı biber', 'salçalık biber', 'salatalık', 'limon',
  'maydanoz', 'dereotu', 'taze nane', 'taze soğan', 'marul', 'roka',
]);
const mevsimOnbellek = new Map<string, number[] | undefined>();

/**
 * Tarifin mevsim ayları. Veride açıkça yazılıysa o; yoksa ilk 4 asıl malzeme
 * arasındaki ilk mevsimlik sebze/meyvenin (sözlükteki mevsimAylari) ayları —
 * karnıyarığın patlıcanı, bamyanın bamyası gibi. Mevsimlik malzeme yoksa
 * (kuru bakliyat, un, et...) tarif yıl boyu sayılır: undefined.
 */
export function tarifMevsimi(t: Tarif): number[] | undefined {
  if (t.mevsimAylari?.length) return t.mevsimAylari;
  if (mevsimOnbellek.has(t.id)) return mevsimOnbellek.get(t.id);
  const asil = t.malzemeler.filter((m) => !(m.grup && SUS_GRUPLARI.test(m.grup))).slice(0, 4);
  const mevsimlik = asil
    .map((m, i) => (i > 0 && YARDIMCI_SEBZE.has(m.ad) ? undefined : malzemeBul(m.ad)))
    .find((m) => m?.mevsimAylari?.length);
  const sonuc = mevsimlik?.mevsimAylari;
  mevsimOnbellek.set(t.id, sonuc);
  return sonuc;
}

/** Saat + mevsim + beslenme tercihine göre "Bugün ne pişirsem?" önerileri. */
export function gunlukOneriler(
  tarifler: Tarif[],
  simdi: Date,
  tercihler: BeslenmeEtiketi[],
  adet = 3,
): Tarif[] {
  const saat = simdi.getHours();
  const ay = simdi.getMonth() + 1;

  // Ana yemek her saat diliminde önde: kullanıcıların çoğu "akşama ne pişirsem" arar.
  const oncelikliKategoriler: Kategori[] =
    saat < 11
      ? ['kahvaltilik', 'ana-yemek', 'hamur-isi']
      : saat < 16
        ? ['ana-yemek', 'corba', 'salata']
        : ['ana-yemek', 'pilav-bakliyat', 'zeytinyagli'];

  const puanla = (t: Tarif): number => {
    let puan = 0;
    const kIdx = oncelikliKategoriler.indexOf(t.kategori);
    puan += kIdx >= 0 ? (3 - kIdx) * 10 : 0;
    const mevsim = tarifMevsimi(t);
    if (mevsim?.includes(ay)) puan += 8;
    if (mevsim && !mevsim.includes(ay)) puan -= 20;
    if (tercihler.length > 0 && tercihler.every((p) => t.beslenmeEtiketleri.includes(p))) puan += 12;
    if (t.editorOnayli) puan += 3;
    // Gün içinde deterministik ama günden güne değişen çeşitlilik.
    puan += hash(`${t.id}-${simdi.getFullYear()}-${simdi.getMonth()}-${simdi.getDate()}`) % 7;
    return puan;
  };

  return [...tarifler].sort((a, b) => puanla(b) - puanla(a)).slice(0, adet);
}

/** Ay bazlı "Mevsiminde" koleksiyonu. */
export function mevsimindekiler(tarifler: Tarif[], simdi: Date): Tarif[] {
  const ay = simdi.getMonth() + 1;
  return tarifler.filter((t) => tarifMevsimi(t)?.includes(ay));
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// Malzeme sözlüğünün "mutfak yönetimi" katmanı: nerede saklanır, ne kadar dayanır,
// markette hangi boyda alınır, tarifte ne kadar belirleyicidir, neyle ikame edilir.
// Dolap (stok), market listesi ve öneri motoru hep bu tek kaynaktan beslenir.

import { MALZEMELER, malzemeBul } from '@/data/malzemeler';
import type { Malzeme } from '@/types/tarif';

export type Yer = 'buzdolabi' | 'dondurucu' | 'kiler';

export const YERLER: Array<{ key: Yer; ad: string; ikon: 'snow-outline' | 'thermometer-outline' | 'file-tray-stacked-outline' }> = [
  { key: 'buzdolabi', ad: 'Buzdolabı', ikon: 'thermometer-outline' },
  { key: 'dondurucu', ad: 'Dondurucu', ikon: 'snow-outline' },
  { key: 'kiler', ad: 'Kiler', ikon: 'file-tray-stacked-outline' },
];

export interface MalzemeBilgi {
  yer: Yer;
  /** Varsayılan saklama yerinde kaç gün dayanır; null = uzun ömürlü (SKT takibi yok). */
  rafOmruGun: number | null;
  /** Markette tipik alım miktarı (gram ya da ml-eşdeğeri gram). */
  paketGram: number;
  /** Eşleşme ağırlığı: tarifte ne kadar belirleyici (et 3 … baharat 0.3). */
  agirlik: number;
}

type Kategori = Malzeme['kategori'];

const KATEGORI_VARSAYILAN: Record<Kategori, MalzemeBilgi> = {
  sebze: { yer: 'buzdolabi', rafOmruGun: 7, paketGram: 500, agirlik: 2 },
  meyve: { yer: 'buzdolabi', rafOmruGun: 7, paketGram: 1000, agirlik: 2 },
  'et-tavuk-balik': { yer: 'buzdolabi', rafOmruGun: 2, paketGram: 500, agirlik: 3 },
  'sut-urunu': { yer: 'buzdolabi', rafOmruGun: 10, paketGram: 500, agirlik: 1.5 },
  'bakliyat-tahil': { yer: 'kiler', rafOmruGun: null, paketGram: 1000, agirlik: 2 },
  kuruyemis: { yer: 'kiler', rafOmruGun: null, paketGram: 150, agirlik: 1 },
  'sos-temel': { yer: 'kiler', rafOmruGun: null, paketGram: 250, agirlik: 0.8 },
  baharat: { yer: 'kiler', rafOmruGun: null, paketGram: 50, agirlik: 0.3 },
};

/** [ad, yer?, rafÖmrü?(gün | 0 = uzun ömürlü), paket?(gram), ağırlık?] — yalnız varsayılandan sapanlar. */
type Satir = [string, Yer | null, number | null, number | null, number?];

// prettier-ignore
const OZEL: Satir[] = [
  // — Sebze —
  ['soğan', 'kiler', 30, 1000, 1], ['kırmızı soğan', 'kiler', 30, 500, 1], ['sarımsak', 'kiler', 60, 50, 0.8],
  ['patates', 'kiler', 30, 2000], ['domates', null, 6, 1000], ['salçalık biber', null, 7, 1000],
  ['sivri biber', null, 7, 250, 1], ['kırmızı biber', null, 8, 500], ['dolmalık biber', null, 7, 1000],
  ['patlıcan', null, 6, 1000], ['kabak', null, 6, 800], ['havuç', null, 18, 1000, 1.5],
  ['ıspanak', null, 4, 1000], ['pırasa', null, 8, 800], ['karnabahar', null, 7, 800],
  ['taze fasulye', null, 5, 500], ['enginar', null, 5, 480], ['bakla', null, 5, 500],
  ['salatalık', null, 6, 600, 1.5], ['marul', null, 5, 400, 1.5], ['roka', null, 4, 100, 1],
  ['maydanoz', null, 5, 80, 0.8], ['dereotu', null, 5, 60, 0.8], ['taze nane', null, 5, 50, 0.6],
  ['taze soğan', null, 6, 150, 0.8], ['taze fesleğen', null, 5, 40, 0.8], ['semizotu', null, 4, 300],
  ['brokoli', null, 5, 400], ['kereviz', null, 14, 400], ['beyaz lahana', null, 14, 1200],
  ['kırmızı lahana', null, 14, 1000], ['karalahana', null, 5, 500], ['pazı', null, 4, 400],
  ['ısırgan otu', null, 3, 200], ['taze mısır', null, 4, 500], ['pancar', null, 14, 600],
  ['mantar', null, 4, 400], ['zencefil', null, 21, 100, 0.6], ['bamya', null, 4, 500],
  ['bezelye', 'dondurucu', 180, 450], ['asma yaprağı', 'kiler', 0, 400],
  ['mısır (konserve)', 'kiler', 0, 220, 1.5], ['kuru dolmalık patlıcan', 'kiler', 0, 100],
  ['kuru dolmalık biber', 'kiler', 0, 100],
  // — Meyve —
  ['limon', null, 21, 500, 0.6], ['elma', null, 21, 1000], ['portakal', null, 14, 1000],
  ['muz', 'kiler', 5, 720], ['avokado', null, 4, 400], ['çilek', null, 3, 500],
  ['vişne', null, 3, 500], ['kayısı', null, 5, 500], ['ayva', null, 21, 900],
  ['karpuz', null, 5, 3000], ['kabak (bal kabağı)', null, 14, 1000],
  // — Et, tavuk, balık —
  ['kıyma', null, 2, 500], ['kuşbaşı et', null, 2, 500], ['dana bonfile', null, 2, 500],
  ['kuzu incik', null, 2, 800], ['kuzu ciğeri', null, 1, 500], ['işkembe', null, 2, 500],
  ['tavuk göğsü', null, 2, 500], ['tavuk but', null, 2, 700], ['tavuk kanat', null, 2, 1000],
  ['bütün tavuk', null, 2, 1500], ['hamsi', null, 1, 500], ['levrek', null, 1, 800],
  ['çipura', null, 1, 800], ['somon', null, 2, 400], ['midye', null, 1, 500],
  ['sucuk', null, 21, 250, 2], ['pastırma', null, 14, 100, 2],
  ['ton balığı (konserve)', 'kiler', 0, 160, 2.5],
  // — Süt ürünleri —
  ['süt', null, 5, 1000], ['yoğurt', null, 10, 1000], ['süzme yoğurt', null, 10, 500],
  ['tereyağı', null, 45, 250, 0.8], ['krema', null, 7, 200], ['labne', null, 14, 200],
  ['beyaz peynir', null, 21, 500], ['kaşar peyniri', null, 21, 400], ['lor peyniri', null, 5, 500],
  ['yumurta', null, 28, 600, 1.5], ['kaymak', null, 5, 150], ['cheddar peyniri', null, 21, 200],
  ['mozzarella', null, 10, 250], ['parmesan', null, 60, 100, 1], ['krem peynir', null, 14, 200],
  ['mascarpone', null, 7, 250], ['hellim peyniri', null, 30, 250],
  // — Bakliyat, tahıl, unlu —
  ['un', null, 0, 1000, 1], ['toz şeker', null, 0, 1000, 0.6], ['pudra şekeri', null, 0, 250, 0.6],
  ['nişasta', null, 0, 200, 0.6], ['irmik', null, 0, 500, 1], ['galeta unu', null, 0, 250, 0.8],
  ['mısır unu', null, 0, 500], ['yulaf ezmesi', null, 0, 500], ['şehriye', null, 0, 500, 1],
  ['arpa şehriye', null, 0, 500], ['makarna', null, 0, 500], ['spagetti', null, 0, 500],
  ['erişte', null, 0, 500], ['noodle', null, 0, 140], ['kuskus', null, 0, 500],
  ['lazanya yaprağı', null, 0, 250], ['mısır cipsi', null, 0, 150], ['kedidili bisküvi', null, 0, 200],
  ['burçak bisküvi', null, 0, 150], ['güllaç yaprağı', null, 0, 400], ['keşkeklik buğday', null, 0, 500],
  ['buğday (aşurelik)', null, 0, 500], ['firik bulguru', null, 0, 500],
  ['yufka', 'buzdolabi', 5, 450], ['kadayıf', 'buzdolabi', 5, 500], ['milföy hamuru', 'dondurucu', 90, 480],
  ['ekmek', 'kiler', 3, 300, 1], ['bayat ekmek', 'kiler', 5, 300, 1], ['lavaş', 'kiler', 5, 450],
  ['tortilla', 'kiler', 14, 480], ['hamburger ekmeği', 'kiler', 4, 320], ['sandviç ekmeği', 'kiler', 4, 360],
  // — Temel, sos —
  ['zeytinyağı', null, 0, 1000, 0.5], ['ayçiçek yağı', null, 0, 1000, 0.5], ['sirke', null, 0, 500, 0.4],
  ['nar ekşisi', null, 0, 250, 0.6], ['bal', null, 0, 450], ['pekmez', null, 0, 400],
  ['tahin', null, 0, 300, 1], ['domates salçası', null, 0, 700], ['biber salçası', null, 0, 650],
  ['kabartma tozu', null, 0, 50, 0.5], ['instant maya', null, 0, 30, 0.8], ['zeytin', 'buzdolabi', 60, 250, 1],
  ['çikolata (bitter)', null, 0, 80, 1.5], ['beyaz çikolata', null, 0, 80, 1.5], ['damla çikolata', null, 0, 150, 1],
  ['kakao', null, 0, 100, 1], ['mayonez', 'buzdolabi', 60, 250], ['ketçap', 'buzdolabi', 90, 400],
  ['hardal', 'buzdolabi', 90, 200, 0.5], ['soya sosu', null, 0, 150], ['acı sos', null, 0, 100, 0.4],
  ['kornişon turşu', null, 0, 300], ['filtre kahve', null, 0, 250, 1.5], ['siyah çay', null, 0, 500, 1.5],
  ['türk kahvesi', null, 0, 100, 1.5], ['ıhlamur', null, 0, 30, 1.5], ['kuşburnu (kuru)', null, 0, 100, 1.5],
  ['adaçayı', null, 0, 30, 1.5], ['salep tozu', null, 0, 20, 1.5], ['damla sakızı', null, 0, 10, 0.5],
  ['hindistan cevizi sütü', null, 0, 400, 1.5], ['krem şanti (toz)', null, 0, 75, 1],
  ['gül suyu', null, 0, 100, 0.4], ['guar/jelatin (toz)', null, 0, 20, 0.5], ['maden suyu', null, 0, 1000, 1],
  ['su', null, 0, 1000, 0], ['buz', 'dondurucu', 0, 500, 0],
  // — Baharat —
  ['tuz', null, 0, 750, 0], ['karabiber', null, 0, 50, 0], ['vanilin', null, 0, 25],
  ['safran', null, 0, 1], ['karanfil', null, 0, 20], ['haşhaş', null, 0, 100, 1],
  // — Kuruyemiş —
  ['susam', null, 0, 100, 0.5], ['çörek otu', null, 0, 50, 0.4], ['kuru kayısı', null, 0, 200],
  ['kuru incir', null, 0, 200], ['hurma', null, 0, 250], ['ceviz içi', null, 0, 200, 1.2],
  ['antep fıstığı', null, 0, 100, 1.2], ['çam fıstığı', null, 0, 50, 0.6], ['kuş üzümü', null, 0, 100, 0.5],
  ['hindistan cevizi', null, 0, 100, 0.5], ['yer fıstığı ezmesi', null, 0, 350, 1.5],
];

const OZEL_INDEKS = new Map(OZEL.map((s) => [s[0], s]));

const onbellek = new Map<string, MalzemeBilgi>();

/** Malzemenin saklama/alım bilgisi; sözlükte olmayan (elle yazılmış) kalemler için kiler varsayılır. */
export function malzemeBilgi(ad: string): MalzemeBilgi {
  const anahtar = ad.toLocaleLowerCase('tr');
  const hazir = onbellek.get(anahtar);
  if (hazir) return hazir;
  const m = malzemeBul(anahtar);
  const taban: MalzemeBilgi = m
    ? { ...KATEGORI_VARSAYILAN[m.kategori] }
    : { yer: 'kiler', rafOmruGun: null, paketGram: 500, agirlik: 1 };
  const ozel = OZEL_INDEKS.get(anahtar);
  if (ozel) {
    if (ozel[1]) taban.yer = ozel[1];
    if (ozel[2] != null) taban.rafOmruGun = ozel[2] === 0 ? null : ozel[2];
    if (ozel[3] != null) taban.paketGram = ozel[3];
    if (ozel[4] != null) taban.agirlik = ozel[4];
  }
  onbellek.set(anahtar, taban);
  return taban;
}

/** Saklama yerine göre raf ömrü: dondurucu bozulmayı ~3 aya yayar, kiler/buzdolabı varsayılanı korur. */
export function rafOmru(ad: string, yer: Yer): number | null {
  const b = malzemeBilgi(ad);
  if (b.rafOmruGun == null) return null;
  if (yer === 'dondurucu') return Math.max(90, b.rafOmruGun);
  if (yer === 'kiler' && b.yer === 'buzdolabi') return Math.max(1, Math.round(b.rafOmruGun / 3));
  return b.rafOmruGun;
}

/** Her evde olduğu varsayılan, eşleşmede hiç sorgulanmayan malzemeler. */
export const HEP_VAR = new Set(['su', 'buz', 'tuz', 'karabiber']);

/**
 * "Temel kiler" hızlı kurulumu: ilk açılışta tek dokunuşla dolaba eklenen,
 * hemen her evde bulunan malzemeler. Kullanıcı istemediklerinin seçimini kaldırır.
 */
export const TEMEL_KILER: string[] = [
  'un', 'toz şeker', 'pirinç', 'bulgur', 'makarna', 'kırmızı mercimek',
  'zeytinyağı', 'ayçiçek yağı', 'tereyağı', 'domates salçası', 'biber salçası',
  'soğan', 'sarımsak', 'patates', 'limon', 'yumurta', 'süt', 'yoğurt',
  'pul biber', 'kuru nane', 'kekik', 'kimyon', 'sirke',
];

/**
 * İkame grupları: aynı gruptaki malzemeler birbirinin yerine kullanılabilir
 * ("zeytinyağı yok ama ayçiçek yağı var" → tarif yine pişer).
 */
// prettier-ignore
const IKAME_GRUPLARI: string[][] = [
  ['ayçiçek yağı', 'zeytinyağı'],
  ['soğan', 'kırmızı soğan'],
  ['yoğurt', 'süzme yoğurt'],
  ['domates salçası', 'biber salçası'],
  ['tavuk göğsü', 'tavuk but'],
  ['pul biber', 'isot', 'tatlı toz biber'],
  ['kaşar peyniri', 'mozzarella', 'cheddar peyniri'],
  ['beyaz peynir', 'lor peyniri'],
  ['makarna', 'spagetti'],
  ['bayat ekmek', 'ekmek'],
  ['labne', 'krem peynir'],
  ['sarımsak', 'sarımsak tozu'],
  ['lavaş', 'tortilla'],
  ['şehriye', 'arpa şehriye'],
  ['bulgur', 'ince bulgur'],
  ['kuru üzüm', 'kuş üzümü'],
];

const IKAME_INDEKS = new Map<string, string[]>();
for (const grup of IKAME_GRUPLARI) {
  for (const ad of grup) {
    IKAME_INDEKS.set(ad, [...(IKAME_INDEKS.get(ad) ?? []), ...grup.filter((x) => x !== ad)]);
  }
}

/** Verilen malzemenin yerine kullanılabilecek alternatifler (yoksa boş dizi). */
export function ikameler(ad: string): string[] {
  return IKAME_INDEKS.get(ad.toLocaleLowerCase('tr')) ?? [];
}

/** Dolap ekleme ekranındaki sekmeler — markette dolaşma sırasıyla. */
export const MALZEME_REYONLARI: Array<{ key: string; ad: string; kategoriler: Kategori[] }> = [
  { key: 'manav', ad: 'Sebze & Meyve', kategoriler: ['sebze', 'meyve'] },
  { key: 'kasap', ad: 'Et & Balık', kategoriler: ['et-tavuk-balik'] },
  { key: 'sut', ad: 'Süt & Kahvaltılık', kategoriler: ['sut-urunu'] },
  { key: 'bakliyat', ad: 'Bakliyat & Unlu', kategoriler: ['bakliyat-tahil'] },
  { key: 'temel', ad: 'Temel & Sos', kategoriler: ['sos-temel'] },
  { key: 'baharat', ad: 'Baharat & Kuruyemiş', kategoriler: ['baharat', 'kuruyemis'] },
];

export const REYON_ADI: Record<Kategori | 'diger', string> = {
  sebze: 'Manav · Sebze',
  meyve: 'Manav · Meyve',
  'et-tavuk-balik': 'Kasap & Balık',
  'sut-urunu': 'Süt & Kahvaltılık',
  'bakliyat-tahil': 'Bakliyat & Unlu Mamul',
  kuruyemis: 'Kuruyemiş',
  'sos-temel': 'Temel Gıda & Sos',
  baharat: 'Baharat',
  diger: 'Diğer',
};

export const REYON_SIRASI: Array<Kategori | 'diger'> = [
  'sebze',
  'meyve',
  'et-tavuk-balik',
  'sut-urunu',
  'bakliyat-tahil',
  'sos-temel',
  'baharat',
  'kuruyemis',
  'diger',
];

/** Dolaba eklenebilen (takibi anlamlı) sözlük malzemeleri — su ve buz hariç. */
export const DOLAP_MALZEMELERI: Malzeme[] = MALZEMELER.filter((m) => m.ad !== 'su' && m.ad !== 'buz');

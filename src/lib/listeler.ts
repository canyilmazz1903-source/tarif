import { DUNYA_TARIFLER, KATEGORILER, YORESEL_TARIFLER } from '@/data/tarifler';
import { porsiyonMaliyeti } from '@/lib/maliyet';
import { tarifMevsimi } from '@/lib/oneri';
import { adAnahtari } from '@/lib/stok';
import type { Koleksiyon, Tarif } from '@/types/tarif';

type Ikon =
  | 'flash' | 'wallet' | 'leaf' | 'restaurant' | 'people' | 'list' | 'sunny' | 'map' | 'earth'
  | 'flame' | 'ice-cream' | 'cafe' | 'school' | 'moon' | 'fitness' | 'cube' | 'refresh' | 'star' | 'fast-food';

export interface ListeTanimi {
  slug: string;
  baslik: string;
  aciklama: string;
  ikon: Ikon;
  /** Kapakta gösterilecek tarif (koleksiyon kartları). */
  kapakId?: string;
}

/** Ana sayfadaki "niyet" kısayolları: kullanıcının o anki ihtiyacına tek dokunuşla liste. */
export const NIYETLER: ListeTanimi[] = [
  { slug: 'hizli', baslik: '20 dk’da hazır', aciklama: 'Hazırlığı ve pişmesiyle 20 dakikayı geçmeyenler', ikon: 'flash' },
  { slug: 'ekonomik', baslik: 'Ekonomik', aciklama: 'Porsiyonu en uyguna gelen tarifler', ikon: 'wallet' },
  { slug: 'hafif', baslik: 'Hafif', aciklama: 'Porsiyonu 300 kalorinin altında, doyurucu seçenekler', ikon: 'leaf' },
  { slug: 'tek-tencere', baslik: 'Tek tencere', aciklama: 'Az bulaşık, tek kapta pişenler', ikon: 'restaurant' },
  { slug: 'az-malzeme', baslik: 'Az malzemeli', aciklama: 'En fazla 6 malzemeyle çıkan tarifler', ikon: 'list' },
  { slug: 'misafir', baslik: 'Misafir sofrası', aciklama: 'Kalabalık sofraya yakışan tarifler', ikon: 'people' },
];

export const KOLEKSIYONLAR: ListeTanimi[] = [
  { slug: 'osmanli-saray', baslik: 'Osmanlı Saray Mutfağı', aciklama: 'Saray defterlerinden bugüne uyarlanan lezzetler', ikon: 'star', kapakId: 'hunkar-begendi' },
  { slug: 'yeni-nesil', baslik: 'Yeni Nesil', aciklama: 'Son yılların sevilen tarifleri', ikon: 'flame', kapakId: 'tavuk-sote' },
  { slug: 'viral-tatli', baslik: 'Yeni Tatlılar', aciklama: 'Sosyal medyanın konuşulan tatlıları', ikon: 'ice-cream' },
  { slug: 'airfryer', baslik: 'Airfryer', aciklama: 'Az yağla, kısa sürede çıtır sonuçlar', ikon: 'fast-food' },
  { slug: 'demlik-fincan', baslik: 'Demlik & Fincan', aciklama: 'Çay saati ve kahve keyfi', ikon: 'cafe' },
  { slug: 'sokak-lezzeti', baslik: 'Sokak Lezzetleri', aciklama: 'Tezgâhtan sofraya', ikon: 'fast-food' },
  { slug: '101', baslik: 'Mutfak 101', aciklama: 'Yeni başlayanlar için şaşmayan temel tarifler', ikon: 'school' },
  { slug: 'ramazan', baslik: 'Ramazan Sofrası', aciklama: 'İftar ve sahur için', ikon: 'moon' },
  { slug: 'fit', baslik: 'Fit Tarifler', aciklama: 'Dengeli ve protein ağırlıklı', ikon: 'fitness' },
  { slug: 'meal-prep', baslik: 'Hafta Hazırlığı', aciklama: 'Bir kez pişir, hafta boyu ye', ikon: 'cube' },
  { slug: 'artan', baslik: 'Artanları Değerlendir', aciklama: 'Bayat ekmekten artan pilava', ikon: 'refresh' },
];

const KOLEKSIYON_SLUGLARI = new Set<string>([
  ...KOLEKSIYONLAR.map((k) => k.slug),
  '15-dakika', 'tek-tencere', 'osmanli', 'misafir',
]);

export interface CozulmusListe {
  baslik: string;
  aciklama: string;
  tarifler: Tarif[];
}

const YORESEL_IDLER = new Set(YORESEL_TARIFLER.map((t) => t.id));
const DUNYA_IDLER = new Set(DUNYA_TARIFLER.map((t) => t.id));

const sure = (t: Tarif) => t.hazirlikDk + t.pisirmeDk;
const OGUN_YEMEGI = new Set(['corba', 'ana-yemek', 'pilav-bakliyat', 'zeytinyagli', 'salata', 'kahvaltilik']);

/** Rota slug'ını başlık + tarif listesine çevirir. Bilinmeyen slug'da null. */
export function listeCoz(slug: string, tarifler: Tarif[], simdi: Date): CozulmusListe | null {
  const kategori = KATEGORILER.find((k) => k.key === slug);
  if (kategori) {
    return {
      baslik: kategori.ad,
      aciklama: '',
      tarifler: tarifler.filter((t) => t.kategori === kategori.key),
    };
  }

  const niyet = NIYETLER.find((n) => n.slug === slug);
  switch (slug) {
    case 'hizli':
      return { ...niyet!, tarifler: tarifler.filter((t) => sure(t) <= 20).sort((a, b) => sure(a) - sure(b)) };
    case 'ekonomik':
      return {
        ...niyet!,
        tarifler: tarifler
          .filter((t) => OGUN_YEMEGI.has(t.kategori))
          .map((t) => ({ t, tl: porsiyonMaliyeti(t) }))
          .filter((x) => x.tl > 0 && x.tl <= 40)
          .sort((a, b) => a.tl - b.tl)
          .map((x) => x.t),
      };
    case 'hafif':
      return {
        ...niyet!,
        tarifler: tarifler
          .filter((t) => OGUN_YEMEGI.has(t.kategori) && t.kaloriPerPorsiyon <= 300)
          .sort((a, b) => a.kaloriPerPorsiyon - b.kaloriPerPorsiyon),
      };
    case 'az-malzeme':
      return {
        ...niyet!,
        tarifler: tarifler
          .filter((t) => t.malzemeler.length <= 6)
          .sort((a, b) => a.malzemeler.length - b.malzemeler.length),
      };
    case 'mevsim': {
      const ay = simdi.getMonth() + 1;
      return {
        baslik: 'Mevsiminde',
        aciklama: 'Bu ay tezgâhta en taze ve en uygun olanlarla',
        tarifler: tarifler.filter((t) => tarifMevsimi(t)?.includes(ay)),
      };
    }
    case 'yoresel':
      return {
        baslik: 'Yöresel Lezzetler',
        aciklama: 'Anadolu’nun dört bir yanından',
        tarifler: tarifler.filter((t) => YORESEL_IDLER.has(t.id)),
      };
    case 'dunya':
      return {
        baslik: 'Dünya Mutfağı',
        aciklama: 'Evde yapılabilen dünya klasikleri',
        tarifler: tarifler.filter((t) => DUNYA_IDLER.has(t.id)),
      };
    case 'tum':
      return { baslik: 'Tüm tarifler', aciklama: '', tarifler };
  }

  if (slug.startsWith('malzeme-')) {
    const ad = adAnahtari(decodeURIComponent(slug.slice('malzeme-'.length)));
    return {
      baslik: `${ad.slice(0, 1).toLocaleUpperCase('tr')}${ad.slice(1)} ile`,
      aciklama: 'Bu malzemeyi kullanan tarifler',
      tarifler: tarifler.filter((t) => t.malzemeler.some((m) => adAnahtari(m.ad) === ad)),
    };
  }

  if (KOLEKSIYON_SLUGLARI.has(slug)) {
    const tanim = KOLEKSIYONLAR.find((k) => k.slug === slug) ?? niyet;
    return {
      baslik: tanim?.baslik ?? slug,
      aciklama: tanim?.aciklama ?? '',
      tarifler: tarifler.filter((t) => t.koleksiyonlar.includes(slug as Koleksiyon)),
    };
  }
  return null;
}

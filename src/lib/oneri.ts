// Öneri motoru v2 — "Bugün ne pişirsem?" sorusuna KİŞİYE ve MUTFAĞA göre cevap.
//
// Sinyaller (önem sırasıyla):
//  1. Dolap: elindekilerle pişen tarif öne gelir (ağırlıklı kapsama).
//  2. Bozulacaklar: son kullanma tarihi yaklaşan malzemeyi kullanan tarif öne gelir.
//  3. Öğün: sabah kahvaltılık, öğlen hafif, akşam ana yemek, gece tatlı/atıştırmalık.
//  4. Zevk: kaydettiklerin, pişirdiklerin ve baktıklarından çıkan profil.
//  5. Mevsim, süre (hafta içi akşamı kısa tarif), çeşitlilik (dün pişen bugün gelmez).
// Her öneri "neden" etiketleriyle döner — kullanıcı önerinin gerekçesini görür.

import { malzemeBul } from '@/data/malzemeler';
import { dolapIndeksi, eslestir, type DolapIndeksi, type Eslesme } from '@/lib/eslesme';
import { adAnahtari, GUN_MS, sktBilgisi, type DolapKalemi } from '@/lib/stok';
import type { BeslenmeEtiketi, Kategori, Tarif } from '@/types/tarif';

// ————— Mevsim —————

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

/** Ay bazlı "Mevsiminde" koleksiyonu. */
export function mevsimindekiler(tarifler: Tarif[], simdi: Date): Tarif[] {
  const ay = simdi.getMonth() + 1;
  return tarifler.filter((t) => tarifMevsimi(t)?.includes(ay));
}

// ————— Öğün —————

export type OneriOgunu = 'kahvalti' | 'ogle' | 'aksam' | 'gece';

export function ogunBelirle(simdi: Date): OneriOgunu {
  const saat = simdi.getHours();
  if (saat >= 5 && saat < 11) return 'kahvalti';
  if (saat >= 11 && saat < 15) return 'ogle';
  if (saat >= 15 && saat < 21) return 'aksam';
  return 'gece';
}

export const OGUN_BASLIGI: Record<OneriOgunu, { selam: string; soru: string }> = {
  kahvalti: { selam: 'Günaydın', soru: 'Kahvaltıda ne yapsak?' },
  ogle: { selam: 'İyi günler', soru: 'Öğlen ne yesek?' },
  aksam: { selam: 'İyi akşamlar', soru: 'Bu akşam ne pişirsem?' },
  gece: { selam: 'İyi geceler', soru: 'Canın ne çekiyor?' },
};

/** Öğüne göre kategori uygunluğu (0–30). Ana yemek her öğünde makul: çoğu kişi akşamı planlar. */
const OGUN_KATEGORI_PUANI: Record<OneriOgunu, Partial<Record<Kategori, number>>> = {
  kahvalti: { kahvaltilik: 30, 'hamur-isi': 20, icecek: 8, 'ana-yemek': 8, tatli: 4 },
  ogle: { 'ana-yemek': 26, corba: 20, salata: 18, 'pilav-bakliyat': 18, zeytinyagli: 15, 'hamur-isi': 12 },
  aksam: { 'ana-yemek': 30, zeytinyagli: 16, 'pilav-bakliyat': 14, corba: 12, salata: 9, 'hamur-isi': 8, tatli: 5 },
  gece: { tatli: 24, icecek: 18, salata: 8, 'ana-yemek': 10, kahvaltilik: 8, 'hamur-isi': 8 },
};

// ————— Zevk profili —————

// Her tarifte geçen, zevki ayırt etmeyen malzemeler profile katılmaz.
const AYIRT_ETMEZ = new Set([
  'tuz', 'su', 'karabiber', 'ayçiçek yağı', 'zeytinyağı', 'tereyağı', 'soğan', 'sarımsak',
  'toz şeker', 'un', 'pul biber', 'domates salçası', 'biber salçası', 'limon',
]);

export interface ZevkProfili {
  kategori: Map<Kategori, number>;
  malzeme: Map<string, number>;
  /** Profil kaç sinyalden kuruldu; 0 ise kişiselleştirme devre dışı. */
  sinyal: number;
}

export interface ZevkSinyalleri {
  kayitliIdler: string[];
  pisirilenIdler: string[];
  sonBakilanIdler: string[];
}

/** Kaydet (3) > pişir (2) > bak (1) ağırlıklarıyla kategori ve malzeme eğilimi. */
export function zevkProfiliKur(
  tarifBul: (id: string) => Tarif | undefined,
  s: ZevkSinyalleri,
): ZevkProfili {
  const kategori = new Map<Kategori, number>();
  const malzeme = new Map<string, number>();
  let sinyal = 0;
  const isle = (idler: string[], agirlik: number) => {
    for (const id of idler) {
      const t = tarifBul(id);
      if (!t) continue;
      sinyal += 1;
      kategori.set(t.kategori, (kategori.get(t.kategori) ?? 0) + agirlik);
      for (const m of t.malzemeler) {
        const ad = adAnahtari(m.ad);
        if (AYIRT_ETMEZ.has(ad)) continue;
        malzeme.set(ad, (malzeme.get(ad) ?? 0) + agirlik);
      }
    }
  };
  isle(s.kayitliIdler, 3);
  isle(s.pisirilenIdler, 2);
  isle(s.sonBakilanIdler, 1);
  return { kategori, malzeme, sinyal };
}

/** Tarifin profile uyumu 0..1. */
export function zevkUyumu(t: Tarif, p: ZevkProfili): number {
  if (p.sinyal === 0) return 0;
  const enKat = Math.max(1, ...p.kategori.values());
  const enMalz = Math.max(1, ...p.malzeme.values());
  const kat = (p.kategori.get(t.kategori) ?? 0) / enKat;
  let malz = 0;
  let sayi = 0;
  for (const m of t.malzemeler) {
    const ad = adAnahtari(m.ad);
    if (AYIRT_ETMEZ.has(ad)) continue;
    sayi += 1;
    malz += (p.malzeme.get(ad) ?? 0) / enMalz;
  }
  return 0.45 * kat + 0.55 * (sayi > 0 ? malz / sayi : 0);
}

// ————— Motor —————

export type NedenTipi = 'dolap' | 'skt' | 'mevsim' | 'hizli' | 'zevk' | 'ogun' | 'kolay';

export interface OneriNedeni {
  tip: NedenTipi;
  metin: string;
}

export interface Oneri {
  tarif: Tarif;
  puan: number;
  nedenler: OneriNedeni[];
  eslesme: Eslesme | null;
}

export interface OneriBaglami {
  simdi: Date;
  tercihler: BeslenmeEtiketi[];
  dolap: DolapKalemi[];
  /** Pişirme geçmişi (en yeni başta olması gerekmez). */
  pisirilenler: Array<{ tarifId: string; tarihMs: number }>;
  zevk?: ZevkProfili;
  /** Öğünü elle sabitle (planlayıcı, "akşam için öner"). */
  ogun?: OneriOgunu;
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function gunTohumu(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** Tarifin ana proteini/kahramanı — çeşitlilik için (art arda iki tavuk yemeği gelmesin). */
export function anaMalzeme(t: Tarif): string {
  const et = t.malzemeler.find((m) => malzemeBul(m.ad)?.kategori === 'et-tavuk-balik');
  return adAnahtari((et ?? t.malzemeler[0]).ad);
}

export function oneriPuanla(
  t: Tarif,
  b: OneriBaglami,
  dolap: DolapIndeksi,
  acilMalzemeler: Map<string, number>,
  sonPisirilen: Map<string, number>,
): Oneri {
  const ogun = b.ogun ?? ogunBelirle(b.simdi);
  const ay = b.simdi.getMonth() + 1;
  const sure = t.hazirlikDk + t.pisirmeDk;
  const nedenler: OneriNedeni[] = [];
  let puan = 0;

  // Öğün uygunluğu
  puan += OGUN_KATEGORI_PUANI[ogun][t.kategori] ?? 0;

  // Dolap kapsaması
  let eslesme: Eslesme | null = null;
  if (dolap.size > 0) {
    eslesme = eslestir(t, dolap);
    puan += eslesme.oran * 34;
    if (eslesme.hazir) {
      puan += 10;
      nedenler.push({ tip: 'dolap', metin: 'Malzemeler dolabında' });
    } else if (eslesme.eksikler.length <= 2 && eslesme.oran >= 0.55) {
      nedenler.push({
        tip: 'dolap',
        metin: eslesme.eksikler.length === 1 ? `Tek eksik: ${eslesme.eksikler[0]}` : `${eslesme.eksikler.length} eksikle hazır`,
      });
    }
  }

  // Bozulacak malzemeyi değerlendirme
  if (acilMalzemeler.size > 0) {
    let acilPuan = 0;
    let enAcil: { ad: string; gun: number } | null = null;
    for (const m of t.malzemeler) {
      const ad = adAnahtari(m.ad);
      const gun = acilMalzemeler.get(ad);
      if (gun == null) continue;
      acilPuan += gun <= 1 ? 16 : gun <= 3 ? 11 : 6;
      if (!enAcil || gun < enAcil.gun) enAcil = { ad, gun };
    }
    if (enAcil) {
      puan += Math.min(30, acilPuan);
      nedenler.unshift({ tip: 'skt', metin: `${enAcil.ad[0].toLocaleUpperCase('tr')}${enAcil.ad.slice(1)} bozulmadan` });
    }
  }

  // Mevsim
  const mevsim = tarifMevsimi(t);
  if (mevsim?.includes(ay)) {
    puan += 8;
    nedenler.push({ tip: 'mevsim', metin: 'Tam mevsiminde' });
  } else if (mevsim) {
    puan -= 18;
  }

  // Beslenme tercihi: uymayan tarif önerilmez (liste dışı bırakmak çağıranın işi; burada ağır ceza).
  if (b.tercihler.length > 0) {
    if (b.tercihler.every((p) => t.beslenmeEtiketleri.includes(p))) puan += 6;
    else puan -= 200;
  }

  // Zevk
  if (b.zevk && b.zevk.sinyal >= 3) {
    const uyum = zevkUyumu(t, b.zevk);
    puan += uyum * 18;
    if (uyum >= 0.5) nedenler.push({ tip: 'zevk', metin: 'Sevdiklerine benziyor' });
  }

  // Süre: hafta içi akşamı ve sabah kısa tarifler değerlidir.
  const haftaIci = b.simdi.getDay() >= 1 && b.simdi.getDay() <= 5;
  if (sure <= 30) {
    puan += haftaIci || ogun === 'kahvalti' ? 7 : 3;
    nedenler.push({ tip: 'hizli', metin: `${sure} dakikada hazır` });
  } else if (sure > 90 && haftaIci && ogun !== 'gece') {
    puan -= 8;
  }
  if (t.zorluk === 'kolay' && nedenler.length < 2) nedenler.push({ tip: 'kolay', metin: 'Kolay tarif' });
  if (t.zorluk === 'zor') puan -= 3;

  if (t.editorOnayli) puan += 2;

  // Çeşitlilik: yakın zamanda pişen geri gelmesin.
  const gunOnce = sonPisirilen.get(t.id);
  if (gunOnce != null) puan -= gunOnce <= 3 ? 60 : gunOnce <= 10 ? 25 : gunOnce <= 21 ? 8 : 0;

  // Gün içinde sabit, günden güne değişen hafif rotasyon.
  puan += hash(`${t.id}-${gunTohumu(b.simdi)}`) % 9;

  return { tarif: t, puan, nedenler: nedenler.slice(0, 2), eslesme };
}

/** Tüm tarifleri bağlama göre puanlar ve sıralar. */
export function onerileriHesapla(tarifler: Tarif[], b: OneriBaglami): Oneri[] {
  const dolap = dolapIndeksi(b.dolap);
  const simdiMs = b.simdi.getTime();
  const acil = new Map<string, number>();
  for (const k of b.dolap) {
    const s = sktBilgisi(k, simdiMs);
    if (s && s.gun <= 5 && s.gun >= -1) acil.set(k.ad, s.gun);
  }
  const sonPisirilen = new Map<string, number>();
  for (const p of b.pisirilenler) {
    const gun = Math.floor((simdiMs - p.tarihMs) / GUN_MS);
    const onceki = sonPisirilen.get(p.tarifId);
    if (onceki == null || gun < onceki) sonPisirilen.set(p.tarifId, gun);
  }
  return tarifler
    .map((t) => oneriPuanla(t, b, dolap, acil, sonPisirilen))
    .sort((x, y) => y.puan - x.puan || x.tarif.id.localeCompare(y.tarif.id));
}

/**
 * Sıralı önerilerden çeşitli bir vitrin seçer: aynı kategoriden en fazla `kategoriSiniri`,
 * aynı ana malzemeden (tavuk, kıyma…) en fazla 1 tarif. Liste yetmezse kurallar gevşer.
 */
export function cesitliSec(oneriler: Oneri[], adet: number, kategoriSiniri = 2): Oneri[] {
  const secilen: Oneri[] = [];
  const kategoriSayaci = new Map<Kategori, number>();
  const anaMalzemeler = new Set<string>();
  for (const o of oneriler) {
    if (secilen.length >= adet) break;
    const k = kategoriSayaci.get(o.tarif.kategori) ?? 0;
    const ana = anaMalzeme(o.tarif);
    if (k >= kategoriSiniri || anaMalzemeler.has(ana)) continue;
    secilen.push(o);
    kategoriSayaci.set(o.tarif.kategori, k + 1);
    anaMalzemeler.add(ana);
  }
  for (const o of oneriler) {
    if (secilen.length >= adet) break;
    if (!secilen.includes(o)) secilen.push(o);
  }
  return secilen;
}

/** Geriye dönük sade arayüz: saat + mevsim + tercihe göre ilk `adet` öneri. */
export function gunlukOneriler(
  tarifler: Tarif[],
  simdi: Date,
  tercihler: BeslenmeEtiketi[],
  adet = 3,
): Tarif[] {
  const sirali = onerileriHesapla(tarifler, { simdi, tercihler, dolap: [], pisirilenler: [] });
  return cesitliSec(sirali, adet).map((o) => o.tarif);
}

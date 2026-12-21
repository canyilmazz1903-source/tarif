// Market listesi çekirdeği — saf fonksiyonlar.
// Tarif/plan ihtiyacı TOPLANIR, sonra dolaptaki stok bir kez düşülür; kalan miktar
// market diline çevrilir ("2 yemek kaşığı salça" değil "salça", "450 g kıyma" → "500 g").

import { malzemeBul } from '@/data/malzemeler';
import { HEP_VAR, ikameler, malzemeBilgi, REYON_ADI, REYON_SIRASI } from '@/data/malzeme-bilgi';
import { gramaCevir, kesirYazi, miktarYazi, SU_BARDAGI_ML } from '@/lib/olcu-motoru';
import { adAnahtari, kiloylaYazilir, ustuneEkle, yeniKalem, type DolapKalemi } from '@/lib/stok';
import type { Birim, Malzeme, Tarif } from '@/types/tarif';

export interface AlisverisKalemi {
  id: string;
  /** Sözlük adı (küçük harf) ya da kullanıcının yazdığı serbest metin. */
  ad: string;
  /** Gereken toplam miktar (gram); bilinmiyorsa null. */
  gram: number | null;
  /** Grama çevrilemeyen ham ölçü (ör. 2 paket vanilin). */
  miktar?: number;
  birim?: Birim;
  alindi: boolean;
  /** Bu kalemi isteyen tariflerin id'leri (boşsa elle eklenmiş). */
  kaynaklar: string[];
}

export type YeniKalem = Omit<AlisverisKalemi, 'id' | 'alindi'>;

/** Aynı adlı kalemleri birleştirir; miktarlar toplanır, kaynaklar birleşir. */
export function kalemleriBirlestir(
  mevcut: AlisverisKalemi[],
  yeni: YeniKalem[],
  idUret: () => string,
): AlisverisKalemi[] {
  const sonuc = mevcut.map((k) => ({ ...k }));
  for (const y of yeni) {
    const ad = adAnahtari(y.ad);
    if (!ad) continue;
    const ayni = sonuc.find((x) => !x.alindi && x.ad === ad);
    if (!ayni) {
      sonuc.push({ ...y, ad, id: idUret(), alindi: false, kaynaklar: [...y.kaynaklar] });
      continue;
    }
    if (y.gram != null) ayni.gram = Math.round((ayni.gram ?? 0) + y.gram);
    if (y.miktar != null && y.birim) {
      if (ayni.birim === y.birim && ayni.miktar != null) ayni.miktar = Math.round((ayni.miktar + y.miktar) * 100) / 100;
      else if (ayni.miktar == null && ayni.gram == null) {
        ayni.miktar = y.miktar;
        ayni.birim = y.birim;
      }
    }
    ayni.kaynaklar = [...new Set([...ayni.kaynaklar, ...y.kaynaklar])];
  }
  return sonuc;
}

export interface AlisverisPlani {
  /** Listeye eklenecekler. */
  alinacak: YeniKalem[];
  /** Dolapta zaten yeterince olanlar (listeye girmedi). */
  dolaptan: string[];
  /** Dolaptaki ikamesiyle karşılananlar. */
  ikameyle: Array<{ istenen: string; eldeki: string }>;
}

/**
 * Bir ya da birden çok tarifin (haftalık plan) alışveriş ihtiyacı.
 * Önce tüm tariflerin ihtiyacı malzeme bazında toplanır, sonra dolap stoğu düşülür —
 * böylece 3 tarif toplam 900 g kıyma istiyor ve dolapta 400 g varsa listeye 500 g yazılır.
 */
export function alisverisPlani(
  girdiler: Array<{ tarif: Tarif; porsiyon?: number }>,
  dolap: DolapKalemi[],
): AlisverisPlani {
  const gramIhtiyac = new Map<string, number>();
  const hamIhtiyac = new Map<string, { miktar: number; birim: Birim }>();
  const kaynaklar = new Map<string, Set<string>>();

  for (const { tarif, porsiyon } of girdiler) {
    const carpan = tarif.porsiyon > 0 ? (porsiyon ?? tarif.porsiyon) / tarif.porsiyon : 1;
    for (const m of tarif.malzemeler) {
      const ad = adAnahtari(m.ad);
      if (HEP_VAR.has(ad)) continue;
      if (!kaynaklar.has(ad)) kaynaklar.set(ad, new Set());
      kaynaklar.get(ad)!.add(tarif.id);
      const g = gramaCevir(m.miktar * carpan, m.birim, m.ad);
      if (g != null) gramIhtiyac.set(ad, (gramIhtiyac.get(ad) ?? 0) + g);
      else {
        const onceki = hamIhtiyac.get(ad);
        if (!onceki) hamIhtiyac.set(ad, { miktar: m.miktar * carpan, birim: m.birim });
        else if (onceki.birim === m.birim) onceki.miktar += m.miktar * carpan;
      }
    }
  }

  const stok = new Map(dolap.map((k) => [k.ad, k]));
  const alinacak: YeniKalem[] = [];
  const dolaptan: string[] = [];
  const ikameyle: AlisverisPlani['ikameyle'] = [];

  for (const [ad, kaynak] of kaynaklar) {
    const ihtiyac = gramIhtiyac.get(ad) ?? null;
    const ham = hamIhtiyac.get(ad);
    const k = stok.get(ad);
    const idler = [...kaynak];
    if (k) {
      if (k.gram != null && ihtiyac != null) {
        const eksik = ihtiyac - k.gram;
        // %20'ye kadar açık göz kararıyla kapanır; fazlası listeye yazılır.
        if (eksik > ihtiyac * 0.2) alinacak.push({ ad, gram: Math.round(eksik), kaynaklar: idler });
        else dolaptan.push(ad);
      } else if (k.az) {
        alinacak.push({ ad, gram: ihtiyac != null ? Math.round(ihtiyac) : null, ...ham, kaynaklar: idler });
      } else {
        dolaptan.push(ad);
      }
      continue;
    }
    const eldeki = ikameler(ad).find((x) => stok.has(x));
    if (eldeki) {
      ikameyle.push({ istenen: ad, eldeki });
      continue;
    }
    alinacak.push({ ad, gram: ihtiyac != null ? Math.round(ihtiyac) : null, ...(ihtiyac == null ? ham : {}), kaynaklar: idler });
  }

  // Belirleyici malzemeler başta (liste ilk bakışta anlamlı görünsün).
  alinacak.sort((a, b) => malzemeBilgi(b.ad).agirlik - malzemeBilgi(a.ad).agirlik);
  return { alinacak, dolaptan, ikameyle };
}

// ————— Gösterim —————

function ondalik(v: number): string {
  const y = Math.round(v * 10) / 10;
  return Number.isInteger(y) ? String(y) : String(y).replace('.', ',');
}

/**
 * Gereken miktarı market diliyle yazar: adetler yukarı yuvarlanır, gramlar 50'lik
 * adımlara çıkar, baharat ve çok küçük miktarlar yazılmaz (boş döner).
 */
export function marketMiktari(ad: string, gram: number): string {
  const m = malzemeBul(ad);
  if (!m) return gram >= 1000 ? `${ondalik(gram / 1000)} kg` : `${Math.ceil(gram / 10) * 10} g`;
  if (m.kategori === 'baharat' || gram < 15) return '';
  if (m.gramPerAdet && ['adet', 'diş', 'demet', 'dilim'].includes(m.varsayilanBirim) && !kiloylaYazilir(ad, gram)) {
    const adet = gram / m.gramPerAdet;
    const yuvarlak = m.varsayilanBirim === 'demet' ? Math.max(0.5, Math.ceil(adet * 2 - 0.2) / 2) : Math.max(1, Math.ceil(adet - 0.15));
    return `${kesirYazi(yuvarlak)} ${m.varsayilanBirim}`;
  }
  if (m.varsayilanBirim === 'ml') {
    const ml = gram / (m.gramPerSuBardagi ? m.gramPerSuBardagi / SU_BARDAGI_ML : 1);
    if (ml >= 1000) return `${ondalik(Math.ceil(ml / 100) / 10)} lt`;
    return `${Math.ceil(ml / 50) * 50} ml`;
  }
  if (gram >= 1000) return `${ondalik(Math.ceil(gram / 100) / 10)} kg`;
  return `${Math.ceil(gram / 50) * 50} g`;
}

/** Liste satırındaki miktar metni (boş olabilir). */
export function kalemMiktarYazi(k: Pick<AlisverisKalemi, 'ad' | 'gram' | 'miktar' | 'birim'>): string {
  if (k.gram != null) return marketMiktari(k.ad, k.gram);
  if (k.miktar != null && k.birim) return miktarYazi(k.miktar, k.birim);
  return '';
}

const PAKETLI: Array<Malzeme['kategori']> = ['bakliyat-tahil', 'sos-temel', 'baharat', 'kuruyemis', 'sut-urunu'];

/**
 * Kalem satın alınınca dolaba girecek miktar. Paketli ürünler paket boyuna yuvarlanır
 * (20 g salça için 700 g'lık kavanoz alınır); manav/kasap ürünleri gereken kadar alınır.
 * Sözlükte olmayan serbest kalemlerde miktar bilinmez → null.
 */
export function satinAlinanGram(k: Pick<AlisverisKalemi, 'ad' | 'gram'>): number | null {
  const m = malzemeBul(k.ad);
  if (!m) return null;
  const paket = malzemeBilgi(k.ad).paketGram;
  if (k.gram == null || k.gram <= 0) return paket;
  if (PAKETLI.includes(m.kategori)) return Math.ceil(k.gram / paket) * paket;
  if (m.gramPerAdet) return Math.max(1, Math.ceil(k.gram / m.gramPerAdet - 0.15)) * m.gramPerAdet;
  return Math.ceil(k.gram / 50) * 50;
}

/** Kalemin kasadaki tahmini tutarı (TL); fiyatı bilinmiyorsa null. */
export function kalemFiyati(k: Pick<AlisverisKalemi, 'ad' | 'gram'>): number | null {
  const m = malzemeBul(k.ad);
  if (!m?.fiyatTlPerKg) return null;
  const gram = satinAlinanGram(k);
  if (gram == null) return null;
  return (gram / 1000) * m.fiyatTlPerKg;
}

export type ReyonAnahtari = Malzeme['kategori'] | 'diger';

export interface Reyon {
  reyon: ReyonAnahtari;
  ad: string;
  kalemler: AlisverisKalemi[];
}

/** Kalemleri markette dolaşma sırasına göre reyonlara böler; alınanlar reyon içinde sona düşer. */
export function reyonlaraBol(kalemler: AlisverisKalemi[]): Reyon[] {
  const gruplar = new Map<ReyonAnahtari, AlisverisKalemi[]>();
  for (const k of kalemler) {
    const reyon: ReyonAnahtari = malzemeBul(k.ad)?.kategori ?? 'diger';
    gruplar.set(reyon, [...(gruplar.get(reyon) ?? []), k]);
  }
  return REYON_SIRASI.filter((r) => gruplar.has(r)).map((r) => ({
    reyon: r,
    ad: REYON_ADI[r],
    kalemler: [...(gruplar.get(r) ?? [])].sort(
      (a, b) => Number(a.alindi) - Number(b.alindi) || a.ad.localeCompare(b.ad, 'tr'),
    ),
  }));
}

export function buyukHarfle(ad: string): string {
  return ad ? ad[0].toLocaleUpperCase('tr') + ad.slice(1) : ad;
}

/** Paylaşılabilir düz metin liste (WhatsApp'tan eşe/çocuğa göndermek için). */
export function listeMetni(kalemler: AlisverisKalemi[]): string {
  const satirlar: string[] = ['🛒 Market listesi'];
  for (const r of reyonlaraBol(kalemler.filter((k) => !k.alindi))) {
    satirlar.push('', `${r.ad}`);
    for (const k of r.kalemler) {
      const miktar = kalemMiktarYazi(k);
      satirlar.push(`▫️ ${buyukHarfle(k.ad)}${miktar ? ` — ${miktar}` : ''}`);
    }
  }
  satirlar.push('', 'Tencere ile hazırlandı');
  return satirlar.join('\n');
}

/**
 * Dolap + market listesindeki (henüz alınmamış) ürünler = "yolda olanlarla birlikte stok".
 * Alışveriş planı bu sanal dolaba göre hesaplanınca "eksikleri ekle" eylemi yinelenebilir olur:
 * ikinci kez basıldığında zaten listede olan miktar tekrar eklenmez.
 */
export function listeyleBirlikteDolap(dolap: DolapKalemi[], liste: AlisverisKalemi[], simdiMs: number): DolapKalemi[] {
  const indeks = new Map(dolap.map((k) => [k.ad, k]));
  for (const l of liste) {
    if (l.alindi) continue;
    const ad = adAnahtari(l.ad);
    const mevcut = indeks.get(ad);
    indeks.set(ad, mevcut ? ustuneEkle(mevcut, l.gram, simdiMs) : yeniKalem(ad, l.gram, simdiMs));
  }
  return [...indeks.values()];
}

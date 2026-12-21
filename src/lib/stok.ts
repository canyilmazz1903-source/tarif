// Dolap (stok) çekirdeği — saf fonksiyonlar. Store yalnızca bunları sarar; testler doğrudan çağırır.
// Stok tek birimde tutulur: GRAM (sıvılar için gram-eşdeğeri). Gösterimde malzemenin doğal
// birimine çevrilir ("6 adet yumurta", "1,5 kg patates", "750 ml süt").

import { malzemeBul } from '@/data/malzemeler';
import { HEP_VAR, malzemeBilgi, rafOmru, type Yer } from '@/data/malzeme-bilgi';
import { gramaCevir, kesirYazi, SU_BARDAGI_ML } from '@/lib/olcu-motoru';
import type { Tarif } from '@/types/tarif';

export const GUN_MS = 24 * 60 * 60 * 1000;

export interface DolapKalemi {
  /** Sözlük adı (küçük harf) ya da serbest metin. */
  ad: string;
  /** Kalan miktar (gram). null: miktar takip edilmiyor, yalnızca "var". */
  gram: number | null;
  /** Son doldurulduğundaki miktar — seviye çubuğunun %100'ü. */
  doluGram: number | null;
  /** Kullanıcının elle "azaldı" işareti (miktarsız kalemlerde tek sinyal). */
  az: boolean;
  yer: Yer;
  eklenmeMs: number;
  /** Tahmini son kullanma zamanı; null: uzun ömürlü. */
  sktMs: number | null;
}

export function adAnahtari(ad: string): string {
  return ad.trim().toLocaleLowerCase('tr');
}

/** Yeni dolap kalemi: yer ve son kullanma tarihi malzeme bilgisinden türetilir. */
export function yeniKalem(
  ad: string,
  gram: number | null,
  simdiMs: number,
  secenek: { yer?: Yer; sktMs?: number | null } = {},
): DolapKalemi {
  const anahtar = adAnahtari(ad);
  const yer = secenek.yer ?? malzemeBilgi(anahtar).yer;
  const omur = rafOmru(anahtar, yer);
  return {
    ad: anahtar,
    gram: gram != null ? Math.max(0, Math.round(gram)) : null,
    doluGram: gram != null ? Math.max(0, Math.round(gram)) : null,
    az: false,
    yer,
    eklenmeMs: simdiMs,
    sktMs: secenek.sktMs !== undefined ? secenek.sktMs : omur != null ? simdiMs + omur * GUN_MS : null,
  };
}

/**
 * Var olan kaleme yeni alım ekler: miktar toplanır, "azaldı" işareti kalkar.
 * SKT yeni alımınkine çekilir — eski, bayatlamış stok bitmek üzere sayılır.
 */
export function ustuneEkle(mevcut: DolapKalemi, gram: number | null, simdiMs: number): DolapKalemi {
  const omur = rafOmru(mevcut.ad, mevcut.yer);
  const yeniGram =
    gram == null ? mevcut.gram : Math.round((mevcut.gram ?? 0) + Math.max(0, gram));
  return {
    ...mevcut,
    gram: yeniGram,
    doluGram: yeniGram,
    az: false,
    eklenmeMs: simdiMs,
    sktMs: omur != null ? simdiMs + omur * GUN_MS : null,
  };
}

/** Saklama yeri değişince (ör. kıymayı dondurucuya atmak) SKT yeniden hesaplanır. */
export function yerDegistir(k: DolapKalemi, yer: Yer, simdiMs: number): DolapKalemi {
  if (k.yer === yer) return k;
  const omur = rafOmru(k.ad, yer);
  return { ...k, yer, sktMs: omur != null ? simdiMs + omur * GUN_MS : null };
}

// ————— Gösterim —————

function binlik(v: number): string {
  const yuvarlak = Math.round(v * 10) / 10;
  return Number.isInteger(yuvarlak) ? String(yuvarlak) : String(yuvarlak).replace('.', ',');
}

/**
 * Tezgâhtan kiloyla alınan sebze/meyveler (patates, domates, soğan…) 1 kg'ı geçince
 * adet yerine kiloyla yazılır: "8½ adet patates" değil "1,5 kg".
 */
export function kiloylaYazilir(ad: string, gram: number): boolean {
  const m = malzemeBul(ad);
  if (!m?.gramPerAdet || m.varsayilanBirim !== 'adet') return false;
  return (m.kategori === 'sebze' || m.kategori === 'meyve') && m.gramPerAdet <= 300 && gram >= 1000;
}

/** Gram cinsinden miktarı malzemenin doğal birimiyle yazar. */
export function gramYazi(ad: string, gram: number): string {
  const m = malzemeBul(ad);
  const g = Math.max(0, gram);
  if (m && m.gramPerAdet && ['adet', 'diş', 'demet', 'dilim'].includes(m.varsayilanBirim) && !kiloylaYazilir(ad, g)) {
    const adet = g / m.gramPerAdet;
    return `${kesirYazi(Math.max(0.5, Math.round(adet * 2) / 2))} ${m.varsayilanBirim}`;
  }
  if (m?.varsayilanBirim === 'ml') {
    const yogunluk = m.gramPerSuBardagi ? m.gramPerSuBardagi / SU_BARDAGI_ML : 1;
    const ml = g / yogunluk;
    if (ml >= 1000) return `${binlik(ml / 1000)} lt`;
    return `${Math.round(ml / 10) * 10} ml`;
  }
  if (g >= 1000) return `${binlik(g / 1000)} kg`;
  return `${g >= 100 ? Math.round(g / 10) * 10 : Math.round(g)} g`;
}

/** Dolap satırında görünen miktar metni. */
export function stokYazi(k: DolapKalemi): string {
  if (k.gram == null) return k.az ? 'Azaldı' : 'Var';
  if (k.gram <= 0) return 'Bitti';
  return gramYazi(k.ad, k.gram);
}

/** 0..1 doluluk; miktar bilinmiyorsa "azaldı" işaretine göre kaba değer. */
export function seviye(k: DolapKalemi): number {
  if (k.gram == null || !k.doluGram) return k.az ? 0.2 : 1;
  return Math.max(0, Math.min(1, k.gram / k.doluGram));
}

/** Azalıyor mu? Elle işaret ya da son dolumun ¼'ünün altı. */
export function azMi(k: DolapKalemi): boolean {
  if (k.az) return true;
  if (k.gram == null || !k.doluGram) return false;
  return k.gram / k.doluGram <= 0.25;
}

export type SktDurumu = 'gecti' | 'acil' | 'yakin' | 'iyi';

/** Son kullanma durumu: gecti (<0 gün), acil (≤2), yakin (≤5), iyi. Uzun ömürlüde null. */
export function sktBilgisi(
  k: DolapKalemi,
  simdiMs: number,
): { gun: number; durum: SktDurumu; metin: string } | null {
  if (k.sktMs == null) return null;
  const gun = Math.ceil((k.sktMs - simdiMs) / GUN_MS);
  const durum: SktDurumu = gun < 0 ? 'gecti' : gun <= 2 ? 'acil' : gun <= 5 ? 'yakin' : 'iyi';
  const metin =
    gun < 0
      ? 'Süresi geçmiş olabilir'
      : gun === 0
        ? 'Bugün tüket'
        : gun === 1
          ? 'Yarına kadar'
          : gun < 14
            ? `${gun} gün`
            : gun < 60
              ? `${Math.round(gun / 7)} hafta`
              : `${Math.round(gun / 30)} ay`;
  return { gun, durum, metin };
}

/** Yakında bozulacaklar (≤ `gunEsigi` gün), en acili başta. */
export function yakindaBozulacaklar(kalemler: DolapKalemi[], simdiMs: number, gunEsigi = 3): DolapKalemi[] {
  return kalemler
    .filter((k) => {
      const s = sktBilgisi(k, simdiMs);
      return s != null && s.gun <= gunEsigi;
    })
    .sort((a, b) => (a.sktMs ?? 0) - (b.sktMs ?? 0));
}

// ————— Tarif ihtiyacı ve kullanım —————

/**
 * Tarifin malzeme ihtiyacı: ad → gram (çevrilemeyen satırlar null).
 * Aynı malzeme birkaç grupta geçiyorsa (hamuru + üzeri) toplanır.
 */
export function tarifIhtiyaci(tarif: Tarif, porsiyon: number = tarif.porsiyon): Map<string, number | null> {
  const carpan = tarif.porsiyon > 0 ? porsiyon / tarif.porsiyon : 1;
  const sonuc = new Map<string, number | null>();
  for (const m of tarif.malzemeler) {
    const ad = adAnahtari(m.ad);
    const g = gramaCevir(m.miktar * carpan, m.birim, m.ad);
    if (!sonuc.has(ad)) sonuc.set(ad, g);
    else {
      const onceki = sonuc.get(ad);
      sonuc.set(ad, onceki == null || g == null ? (onceki ?? g) : onceki + g);
    }
  }
  return sonuc;
}

export type KullanimDurumu = 'var' | 'az' | 'bitti';

export interface KullanimSatiri {
  ad: string;
  /** Tarifin kullandığı miktar (gram); çevrilemiyorsa null. */
  kullanilanGram: number | null;
  /** Kullanım sonrası tahmini kalan (gram); stok miktarsızsa null. */
  kalanGram: number | null;
  /** Önerilen yeni durum — kullanıcı pişirme sonu ekranında değiştirebilir. */
  durum: KullanimDurumu;
}

/**
 * "Pişirdim" sonrası dolap tahmini: tarifin kullandığı, dolapta bulunan her kalem için
 * kalan miktarı ve önerilen durumu hesaplar. Miktarsız kalemlerde et/balık gibi tek
 * seferde tüketilenler "bitti", diğerleri "var" önerilir; son söz kullanıcıdadır.
 */
export function kullanimTahmini(
  kalemler: DolapKalemi[],
  tarif: Tarif,
  porsiyon: number = tarif.porsiyon,
): KullanimSatiri[] {
  const indeks = new Map(kalemler.map((k) => [k.ad, k]));
  const sonuc: KullanimSatiri[] = [];
  for (const [ad, ihtiyac] of tarifIhtiyaci(tarif, porsiyon)) {
    if (HEP_VAR.has(ad)) continue;
    const k = indeks.get(ad);
    if (!k) continue;
    if (k.gram != null && ihtiyac != null) {
      const kalan = Math.max(0, Math.round(k.gram - ihtiyac));
      const oran = k.doluGram ? kalan / k.doluGram : 1;
      // Bir "kullanımlık"tan azı kaldıysa pratikte bitmiştir (20 g kıyma stok sayılmaz).
      const bitti = kalan <= Math.max(1, ihtiyac * 0.15);
      sonuc.push({ ad, kullanilanGram: ihtiyac, kalanGram: bitti ? 0 : kalan, durum: bitti ? 'bitti' : oran <= 0.25 ? 'az' : 'var' });
    } else {
      const tekSeferlik = malzemeBul(ad)?.kategori === 'et-tavuk-balik' && malzemeBilgi(ad).rafOmruGun != null;
      sonuc.push({
        ad,
        kullanilanGram: ihtiyac,
        kalanGram: null,
        durum: tekSeferlik ? 'bitti' : k.az ? 'az' : 'var',
      });
    }
  }
  // Belirleyici (ağır) malzemeler üstte: kullanıcı önce onlara bakar.
  return sonuc.sort((a, b) => malzemeBilgi(b.ad).agirlik - malzemeBilgi(a.ad).agirlik);
}

/** Kullanım sonuçlarını dolaba uygular; biten kalemler listeden çıkar. */
export function kullanimiUygula(
  kalemler: DolapKalemi[],
  satirlar: Array<Pick<KullanimSatiri, 'ad' | 'kalanGram' | 'durum'>>,
): DolapKalemi[] {
  const degisim = new Map(satirlar.map((s) => [s.ad, s]));
  const sonuc: DolapKalemi[] = [];
  for (const k of kalemler) {
    const s = degisim.get(k.ad);
    if (!s) {
      sonuc.push(k);
      continue;
    }
    if (s.durum === 'bitti') continue;
    sonuc.push({
      ...k,
      gram: k.gram != null && s.kalanGram != null ? s.kalanGram : k.gram,
      az: s.durum === 'az',
    });
  }
  return sonuc;
}

/** Elle miktar ayarı için adım: adetli üründe 1 adet, ağırlıkta paket boyuna göre 50–250 g. */
export function miktarAdimi(ad: string): number {
  const m = malzemeBul(ad);
  if (m?.gramPerAdet && ['adet', 'diş', 'demet', 'dilim'].includes(m.varsayilanBirim)) return m.gramPerAdet;
  const paket = malzemeBilgi(ad).paketGram;
  if (paket <= 60) return 10;
  if (paket <= 300) return 50;
  if (paket <= 600) return 100;
  return 250;
}

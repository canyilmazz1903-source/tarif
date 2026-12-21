// Dolap ↔ tarif eşleşmesi. "Bu dolapla ne pişer?" sorusunun cevabı ve tarif
// detayındaki malzeme durum noktaları buradan gelir.
//
// Kapsama AĞIRLIKLIDIR: kıyma eksikse tarif pişmez, kimyon eksikse pişer. Her malzemenin
// ağırlığı malzeme-bilgi'den gelir (et 3 … baharat 0.3); servis/süsleme grubundakiler yarıya iner.

import { HEP_VAR, ikameler, malzemeBilgi } from '@/data/malzeme-bilgi';
import { adAnahtari, azMi, tarifIhtiyaci, type DolapKalemi } from '@/lib/stok';
import type { Tarif } from '@/types/tarif';

const SUS_GRUBU = /servis|üzeri|üstü|süs|yanı/i;
/** Bu ağırlığın altındaki eksikler (baharat, süs) tarifi "pişmez" yapmaz. */
const KRITIK_ESIK = 0.5;

export type MalzemeDurumu = 'var' | 'ikame' | 'yetersiz' | 'yok' | 'hep-var';

export interface MalzemeEslesmesi {
  ad: string;
  durum: MalzemeDurumu;
  agirlik: number;
  /** durum 'ikame' ise dolaptaki karşılığı. */
  ikame?: string;
  /** Tarifin istediği miktar (gram) — alışveriş için. */
  ihtiyacGram: number | null;
  /** Dolaptaki miktar (gram) — biliniyorsa. */
  stokGram: number | null;
}

export interface Eslesme {
  tarif: Tarif;
  /** Ağırlıklı kapsama 0..1. */
  oran: number;
  satirlar: MalzemeEslesmesi[];
  /** Tarifi engelleyen eksikler (ağırlık ≥ eşik), en belirleyicisi başta. */
  eksikler: string[];
  /** Olmasa da olur eksikler (baharat, süsleme). */
  ufakEksikler: string[];
  ikameler: Array<{ istenen: string; eldeki: string }>;
  /** Dolapta var ama miktarı tarife yetmeyebilir. */
  yetersizler: string[];
  /** Kritik eksik yok: hemen pişirilebilir. */
  hazir: boolean;
}

export type DolapIndeksi = Map<string, DolapKalemi>;

export function dolapIndeksi(kalemler: DolapKalemi[]): DolapIndeksi {
  return new Map(kalemler.map((k) => [k.ad, k]));
}

// Tarif başına satır ağırlıkları değişmez; her eşleştirmede yeniden hesaplamamak için saklanır.
const agirlikOnbellek = new WeakMap<Tarif, Map<string, number>>();

function satirAgirliklari(tarif: Tarif): Map<string, number> {
  const hazir = agirlikOnbellek.get(tarif);
  if (hazir) return hazir;
  const sonuc = new Map<string, number>();
  tarif.malzemeler.forEach((m, i) => {
    const ad = adAnahtari(m.ad);
    let a = malzemeBilgi(ad).agirlik;
    if (m.grup && SUS_GRUBU.test(m.grup)) a *= 0.5;
    if (i === 0) a *= 1.3; // ilk malzeme çoğunlukla yemeğin kahramanıdır
    sonuc.set(ad, Math.max(sonuc.get(ad) ?? 0, a));
  });
  agirlikOnbellek.set(tarif, sonuc);
  return sonuc;
}

export function eslestir(tarif: Tarif, dolap: DolapIndeksi, porsiyon: number = tarif.porsiyon): Eslesme {
  const ihtiyac = tarifIhtiyaci(tarif, porsiyon);
  const agirliklar = satirAgirliklari(tarif);
  const satirlar: MalzemeEslesmesi[] = [];
  let toplam = 0;
  let kazanilan = 0;

  for (const [ad, ihtiyacGram] of ihtiyac) {
    const agirlik = agirliklar.get(ad) ?? 1;
    if (HEP_VAR.has(ad)) {
      satirlar.push({ ad, durum: 'hep-var', agirlik: 0, ihtiyacGram, stokGram: null });
      continue;
    }
    toplam += agirlik;
    const k = dolap.get(ad);
    if (k) {
      const yetersiz = k.gram != null && ihtiyacGram != null && k.gram < ihtiyacGram * 0.8;
      kazanilan += agirlik * (yetersiz ? 0.6 : 1);
      satirlar.push({ ad, durum: yetersiz ? 'yetersiz' : 'var', agirlik, ihtiyacGram, stokGram: k.gram });
      continue;
    }
    const eldeki = ikameler(ad).find((x) => dolap.has(x));
    if (eldeki) {
      kazanilan += agirlik * 0.75;
      satirlar.push({ ad, durum: 'ikame', agirlik, ikame: eldeki, ihtiyacGram, stokGram: null });
      continue;
    }
    satirlar.push({ ad, durum: 'yok', agirlik, ihtiyacGram, stokGram: null });
  }

  const yoklar = satirlar.filter((s) => s.durum === 'yok').sort((a, b) => b.agirlik - a.agirlik);
  const eksikler = yoklar.filter((s) => s.agirlik >= KRITIK_ESIK).map((s) => s.ad);
  return {
    tarif,
    oran: toplam > 0 ? kazanilan / toplam : 1,
    satirlar,
    eksikler,
    ufakEksikler: yoklar.filter((s) => s.agirlik < KRITIK_ESIK).map((s) => s.ad),
    ikameler: satirlar
      .filter((s) => s.durum === 'ikame')
      .map((s) => ({ istenen: s.ad, eldeki: s.ikame as string })),
    yetersizler: satirlar.filter((s) => s.durum === 'yetersiz').map((s) => s.ad),
    hazir: eksikler.length === 0,
  };
}

/**
 * Dolaptakilerle pişebilecek tarifler: önce hemen hazır olanlar, sonra en az eksikliler.
 * `enFazlaEksik` üstündeki tarifler (dolapla ilgisi zayıf) listeye girmez.
 */
export function dolaplaPisenler(
  tarifler: Tarif[],
  kalemler: DolapKalemi[],
  enFazlaEksik = 3,
): Eslesme[] {
  if (kalemler.length === 0) return [];
  const dolap = dolapIndeksi(kalemler);
  return tarifler
    .map((t) => eslestir(t, dolap))
    .filter((e) => e.eksikler.length <= enFazlaEksik && e.oran >= 0.4)
    .sort(
      (a, b) =>
        a.eksikler.length - b.eksikler.length ||
        b.oran - a.oran ||
        a.tarif.hazirlikDk + a.tarif.pisirmeDk - (b.tarif.hazirlikDk + b.tarif.pisirmeDk),
    );
}

/** Seçilen malzemelerin (ör. bozulmak üzere olanlar) en çok kullanıldığı tarifler. */
export function malzemeyiKullananlar(tarifler: Tarif[], adlar: string[], dolap: DolapIndeksi): Eslesme[] {
  const hedef = new Set(adlar.map(adAnahtari));
  return tarifler
    .filter((t) => t.malzemeler.some((m) => hedef.has(adAnahtari(m.ad))))
    .map((t) => ({
      e: eslestir(t, dolap),
      kullanilan: new Set(t.malzemeler.map((m) => adAnahtari(m.ad)).filter((a) => hedef.has(a))).size,
    }))
    .sort((a, b) => b.kullanilan - a.kullanilan || a.e.eksikler.length - b.e.eksikler.length || b.e.oran - a.e.oran)
    .map((x) => x.e);
}

/** Dolaptan azalan ve bitmek üzere olanlar — market listesine öneri. */
export function azalanlar(kalemler: DolapKalemi[]): DolapKalemi[] {
  return kalemler.filter(azMi);
}

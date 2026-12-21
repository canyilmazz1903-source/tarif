import { buyukHarfle } from '@/lib/alisveris-motoru';
import { GUN_MS, type DolapKalemi } from '@/lib/stok';

export interface SktUyarisi {
  /** Bildirimin gösterileceği an. */
  tarihMs: number;
  baslik: string;
  govde: string;
  adlar: string[];
}

/** Uyarı saati: sabah, akşam yemeği kararından önce. */
const UYARI_SAATI = 10;

function gunBasi(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function adlariYaz(adlar: string[]): string {
  if (adlar.length === 1) return buyukHarfle(adlar[0]);
  if (adlar.length === 2) return `${buyukHarfle(adlar[0])} ve ${adlar[1]}`;
  return `${buyukHarfle(adlar[0])}, ${adlar[1]} ve ${adlar.length - 2} ürün daha`;
}

/**
 * Son kullanma tarihi yaklaşan ürünler için yerel bildirim planı.
 * Her ürün, bozulmasından bir gün önceki sabah hatırlatılır; aynı güne düşenler tek
 * bildirimde toplanır. Saati geçmiş uyarılar atlanır (ana sayfa zaten gösteriyor).
 */
export function sktBildirimPlani(kalemler: DolapKalemi[], simdiMs: number, enFazla = 3): SktUyarisi[] {
  const gunler = new Map<number, string[]>();
  for (const k of kalemler) {
    if (k.sktMs == null || k.sktMs <= simdiMs) continue;
    let uyari = gunBasi(k.sktMs - GUN_MS) + UYARI_SAATI * 60 * 60 * 1000;
    // Yarın bozulacak ürünün uyarı saati bugün geçtiyse artık geç; bugün bozulacaksa sabah uyar.
    if (uyari <= simdiMs) {
      const bugun = gunBasi(simdiMs) + UYARI_SAATI * 60 * 60 * 1000;
      if (bugun <= simdiMs) continue;
      uyari = bugun;
    }
    gunler.set(uyari, [...(gunler.get(uyari) ?? []), k.ad]);
  }
  return [...gunler.entries()]
    .sort((a, b) => a[0] - b[0])
    .slice(0, enFazla)
    .map(([tarihMs, adlar]) => ({
      tarihMs,
      adlar,
      baslik: 'Bozulmadan değerlendir',
      govde: `${adlariYaz(adlar)} son günlerinde. Bugün ne pişireceğine bakalım mı?`,
    }));
}

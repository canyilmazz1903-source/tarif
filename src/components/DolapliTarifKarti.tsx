import { EslesmeRozeti, TarifKarti } from '@/components/TarifKarti';
import { eslestir, type DolapIndeksi, type Eslesme } from '@/lib/eslesme';
import type { Tarif } from '@/types/tarif';

/**
 * Liste kartı + dolap durumu: dolap doluysa tarif "Dolabınla hazır" ya da "2 eksik: …"
 * rozetiyle gelir. İlgisiz tariflerde (çok eksik) rozet gösterilmez — gürültü olmasın.
 */
export function DolapliTarifKarti({
  tarif,
  indeks,
  eslesme,
  hepGoster = false,
}: {
  tarif: Tarif;
  indeks: DolapIndeksi;
  eslesme?: Eslesme;
  hepGoster?: boolean;
}) {
  if (indeks.size === 0) return <TarifKarti tarif={tarif} />;
  const e = eslesme ?? eslestir(tarif, indeks);
  const goster = hepGoster || e.hazir || (e.eksikler.length <= 2 && e.oran >= 0.5);
  return <TarifKarti tarif={tarif} alt={goster ? <EslesmeRozeti eslesme={e} /> : undefined} />;
}

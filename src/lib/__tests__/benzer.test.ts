import { TARIFLER, tarifBul } from '@/data/tarifler';
import { benzerTarifler } from '@/lib/benzer';

describe('benzer tarifler', () => {
  it('her tarif için kendisi hariç, tekrarsız öneri üretir', () => {
    for (const t of TARIFLER) {
      const oneriler = benzerTarifler(t, TARIFLER);
      expect(oneriler.find((o) => o.id === t.id)).toBeUndefined();
      expect(new Set(oneriler.map((o) => o.id)).size).toBe(oneriler.length);
      expect(oneriler.length).toBeLessThanOrEqual(8);
    }
  });

  it('tarif kataloğunun en az %95inde ray dolu (>= 4 öneri) çıkar', () => {
    const dolu = TARIFLER.filter((t) => benzerTarifler(t, TARIFLER).length >= 4).length;
    expect(dolu / TARIFLER.length).toBeGreaterThanOrEqual(0.95);
  });

  it('aynı kategoriden en fazla 6 öneri — ray tekdüze olmaz', () => {
    for (const t of TARIFLER) {
      const ayni = benzerTarifler(t, TARIFLER).filter((o) => o.kategori === t.kategori).length;
      expect(ayni).toBeLessThanOrEqual(6);
    }
  });

  it('mercimek çorbasının ilk önerileri mercimek/çorba ailesinden gelir', () => {
    const mercimek = tarifBul('mercimek-corbasi');
    expect(mercimek).toBeDefined();
    const ilk3 = benzerTarifler(mercimek!, TARIFLER).slice(0, 3);
    expect(
      ilk3.some((t) => t.kategori === 'corba' || t.malzemeler.some((m) => m.ad.includes('mercimek'))),
    ).toBe(true);
  });
});

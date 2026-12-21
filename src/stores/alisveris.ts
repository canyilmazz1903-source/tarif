import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { kalemleriBirlestir, type AlisverisKalemi, type YeniKalem } from '@/lib/alisveris-motoru';
import { gramaCevir } from '@/lib/olcu-motoru';
import { adAnahtari } from '@/lib/stok';
import type { Birim } from '@/types/tarif';

export type { AlisverisKalemi } from '@/lib/alisveris-motoru';

interface AlisverisState {
  kalemler: AlisverisKalemi[];
  /** Elle tek kalem ekle (miktarsız). */
  ekle: (ad: string) => void;
  topluEkle: (kalemler: YeniKalem[]) => void;
  toggle: (id: string) => void;
  sil: (id: string) => void;
  alinanlariTemizle: () => void;
  hepsiniTemizle: () => void;
}

let sayac = 0;
function yeniId(): string {
  sayac += 1;
  return `k${Date.now().toString(36)}-${sayac}`;
}

interface EskiKalem {
  id: string;
  ad: string;
  miktar?: number;
  birim?: Birim;
  alindi: boolean;
  kaynakTarifId?: string;
}

/** v1 → v2: ham ölçüler grama çevrilir, tek kaynak id'si diziye taşınır. */
export function alisverisGocu(eski: unknown): { kalemler: AlisverisKalemi[] } {
  const kalemler = ((eski as { kalemler?: EskiKalem[] })?.kalemler ?? []).map((k): AlisverisKalemi => {
    const gram = k.miktar != null && k.birim ? gramaCevir(k.miktar, k.birim, k.ad) : null;
    return {
      id: k.id,
      ad: adAnahtari(k.ad),
      gram: gram != null ? Math.round(gram) : null,
      ...(gram == null && k.miktar != null && k.birim ? { miktar: k.miktar, birim: k.birim } : {}),
      alindi: k.alindi,
      kaynaklar: k.kaynakTarifId ? [k.kaynakTarifId] : [],
    };
  });
  return { kalemler };
}

export const useAlisveris = create<AlisverisState>()(
  persist(
    (set) => ({
      kalemler: [],
      ekle: (ad) =>
        set((s) => ({ kalemler: kalemleriBirlestir(s.kalemler, [{ ad, gram: null, kaynaklar: [] }], yeniId) })),
      topluEkle: (kalemler) => set((s) => ({ kalemler: kalemleriBirlestir(s.kalemler, kalemler, yeniId) })),
      toggle: (id) =>
        set((s) => ({
          kalemler: s.kalemler.map((k) => (k.id === id ? { ...k, alindi: !k.alindi } : k)),
        })),
      sil: (id) => set((s) => ({ kalemler: s.kalemler.filter((k) => k.id !== id) })),
      alinanlariTemizle: () => set((s) => ({ kalemler: s.kalemler.filter((k) => !k.alindi) })),
      hepsiniTemizle: () => set({ kalemler: [] }),
    }),
    {
      name: 'tencere-alisveris',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (eski, surum) => (surum < 2 ? alisverisGocu(eski) : (eski as AlisverisState)),
    },
  ),
);

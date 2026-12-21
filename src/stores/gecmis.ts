import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface PisirmeKaydi {
  tarifId: string;
  tarihMs: number;
}

/** Tutulan en fazla pişirme kaydı (yaklaşık 1 yıl, günde 1 tarif). */
const SINIR = 400;

interface GecmisState {
  /** En yeni başta. Öneri çeşitliliği ("dün pişen bugün gelmez") ve zevk profili buradan beslenir. */
  pisirilenler: PisirmeKaydi[];
  pisirildi: (tarifId: string) => void;
  temizle: () => void;
}

export const useGecmis = create<GecmisState>()(
  persist(
    (set) => ({
      pisirilenler: [],
      pisirildi: (tarifId) =>
        set((s) => ({ pisirilenler: [{ tarifId, tarihMs: Date.now() }, ...s.pisirilenler].slice(0, SINIR) })),
      temizle: () => set({ pisirilenler: [] }),
    }),
    { name: 'tencere-gecmis', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

/** Tarif kaç kez pişirildi. */
export function pisirmeSayisi(kayitlar: PisirmeKaydi[], tarifId: string): number {
  let n = 0;
  for (const k of kayitlar) if (k.tarifId === tarifId) n += 1;
  return n;
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/** Keşfet'teki "Son baktıkların" rayı için tutulan en fazla kayıt. */
export const SON_BAKILAN_SINIR = 15;

interface SonBakilanlarState {
  /** En yeni başta; tekrar açılan tarif başa taşınır. */
  idler: string[];
  ekle: (tarifId: string) => void;
  temizle: () => void;
}

export const useSonBakilanlar = create<SonBakilanlarState>()(
  persist(
    (set) => ({
      idler: [],
      ekle: (tarifId) =>
        set((s) =>
          s.idler[0] === tarifId
            ? s
            : {
                idler: [tarifId, ...s.idler.filter((id) => id !== tarifId)].slice(0, SON_BAKILAN_SINIR),
              },
        ),
      temizle: () => set({ idler: [] }),
    }),
    {
      name: 'tencere-son-bakilanlar',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

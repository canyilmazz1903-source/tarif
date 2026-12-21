import { create } from 'zustand';

export interface TostMesaji {
  id: number;
  metin: string;
  ikon?: 'checkmark-circle' | 'cart' | 'file-tray-full' | 'bookmark' | 'alert-circle' | 'calendar';
  eylem?: { ad: string; calistir: () => void };
}

interface TostState {
  mesaj: TostMesaji | null;
  goster: (m: Omit<TostMesaji, 'id'>) => void;
  kapat: () => void;
}

let sira = 0;

/** Ekranın altında kısa süre görünen geri bildirim ("3 ürün listeye eklendi · Listeye git"). */
export const useTost = create<TostState>()((set) => ({
  mesaj: null,
  goster: (m) => set({ mesaj: { ...m, id: ++sira } }),
  kapat: () => set({ mesaj: null }),
}));

/** Bileşen dışından (store eylemleri, yardımcılar) çağırmak için. */
export function tost(metin: string, secenek: Omit<TostMesaji, 'id' | 'metin'> = {}) {
  useTost.getState().goster({ metin, ...secenek });
}

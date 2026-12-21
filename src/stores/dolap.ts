import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Yer } from '@/data/malzeme-bilgi';
import {
  adAnahtari,
  kullanimiUygula,
  ustuneEkle,
  yeniKalem,
  yerDegistir,
  type DolapKalemi,
  type KullanimSatiri,
} from '@/lib/stok';

export type { DolapKalemi } from '@/lib/stok';

interface DolapState {
  kalemler: DolapKalemi[];
  /** Dolaba ekle; zaten varsa miktarın üstüne koyar ve tazeler. gram null: miktarsız "var". */
  ekle: (ad: string, gram?: number | null) => void;
  topluEkle: (girdiler: Array<{ ad: string; gram?: number | null }>) => void;
  cikar: (ad: string) => void;
  /** Miktarı doğrudan ayarla (elle düzeltme). 0 ve altı kalemi siler. */
  miktarAyarla: (ad: string, gram: number | null) => void;
  azIsaretle: (ad: string, az: boolean) => void;
  yerAyarla: (ad: string, yer: Yer) => void;
  /** Son kullanma tarihini elle ayarla (bugünden `gun` gün sonra); null: takip etme. */
  sktAyarla: (ad: string, gun: number | null) => void;
  /** Pişirme sonrası kullanım sonuçlarını uygula. */
  kullanimiIsle: (satirlar: Array<Pick<KullanimSatiri, 'ad' | 'kalanGram' | 'durum'>>) => void;
  temizle: () => void;
}

const GUN_MS = 24 * 60 * 60 * 1000;

function ekleVeyaTazele(kalemler: DolapKalemi[], ad: string, gram: number | null, simdi: number): DolapKalemi[] {
  const anahtar = adAnahtari(ad);
  if (!anahtar) return kalemler;
  const idx = kalemler.findIndex((k) => k.ad === anahtar);
  if (idx === -1) return [...kalemler, yeniKalem(anahtar, gram, simdi)];
  const kopya = [...kalemler];
  kopya[idx] = ustuneEkle(kopya[idx], gram, simdi);
  return kopya;
}

const degistir = (kalemler: DolapKalemi[], ad: string, f: (k: DolapKalemi) => DolapKalemi): DolapKalemi[] => {
  const anahtar = adAnahtari(ad);
  return kalemler.map((k) => (k.ad === anahtar ? f(k) : k));
};

/** v1 → v2: yalnız ad listesi tutan eski dolap, miktarsız "var" kalemlerine çevrilir. */
export function dolapGocu(eski: unknown, simdiMs: number): { kalemler: DolapKalemi[] } {
  const adlar = (eski as { malzemeler?: string[] })?.malzemeler ?? [];
  return { kalemler: [...new Set(adlar.map(adAnahtari))].filter(Boolean).map((ad) => yeniKalem(ad, null, simdiMs)) };
}

export const useDolap = create<DolapState>()(
  persist(
    (set) => ({
      kalemler: [],
      ekle: (ad, gram = null) => set((s) => ({ kalemler: ekleVeyaTazele(s.kalemler, ad, gram, Date.now()) })),
      topluEkle: (girdiler) =>
        set((s) => {
          const simdi = Date.now();
          let kalemler = s.kalemler;
          for (const g of girdiler) kalemler = ekleVeyaTazele(kalemler, g.ad, g.gram ?? null, simdi);
          return { kalemler };
        }),
      cikar: (ad) => set((s) => ({ kalemler: s.kalemler.filter((k) => k.ad !== adAnahtari(ad)) })),
      miktarAyarla: (ad, gram) =>
        set((s) => {
          if (gram != null && gram <= 0) return { kalemler: s.kalemler.filter((k) => k.ad !== adAnahtari(ad)) };
          return {
            kalemler: degistir(s.kalemler, ad, (k) => ({
              ...k,
              gram: gram == null ? null : Math.round(gram),
              doluGram: gram == null ? null : Math.max(k.doluGram ?? 0, Math.round(gram)),
              az: false,
            })),
          };
        }),
      azIsaretle: (ad, az) => set((s) => ({ kalemler: degistir(s.kalemler, ad, (k) => ({ ...k, az })) })),
      yerAyarla: (ad, yer) =>
        set((s) => ({ kalemler: degistir(s.kalemler, ad, (k) => yerDegistir(k, yer, Date.now())) })),
      sktAyarla: (ad, gun) =>
        set((s) => ({
          kalemler: degistir(s.kalemler, ad, (k) => ({ ...k, sktMs: gun == null ? null : Date.now() + gun * GUN_MS })),
        })),
      kullanimiIsle: (satirlar) => set((s) => ({ kalemler: kullanimiUygula(s.kalemler, satirlar) })),
      temizle: () => set({ kalemler: [] }),
    }),
    {
      name: 'tencere-dolap',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (eski, surum) => (surum < 2 ? dolapGocu(eski, Date.now()) : (eski as DolapState)),
    },
  ),
);

import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';

import { tarifBul } from '@/data/tarifler';
import { useTarifler } from '@/hooks/use-tarifler';
import { dolapIndeksi } from '@/lib/eslesme';
import { onerileriHesapla, zevkProfiliKur, type OneriOgunu } from '@/lib/oneri';
import { useAyarlar } from '@/stores/ayarlar';
import { useDolap } from '@/stores/dolap';
import { useGecmis } from '@/stores/gecmis';
import { useKayitli } from '@/stores/kayitli';
import { useSonBakilanlar } from '@/stores/son-bakilanlar';

const ON_DAKIKA = 10 * 60 * 1000;

/** Ekrana her dönüşte tazelenen "şimdi" — öğün/SKT hesapları gün içinde eskimesin. */
export function useSimdiTarih(): Date {
  const [simdi, setSimdi] = useState(() => new Date());
  useFocusEffect(
    useCallback(() => {
      setSimdi((onceki) => (Date.now() - onceki.getTime() > ON_DAKIKA ? new Date() : onceki));
    }, []),
  );
  return simdi;
}

/** Kaydedilen, pişirilen ve bakılan tariflerden çıkarılan zevk profili. */
export function useZevkProfili() {
  const listeler = useKayitli((s) => s.listeler);
  const pisirilenler = useGecmis((s) => s.pisirilenler);
  const sonBakilanlar = useSonBakilanlar((s) => s.idler);
  return useMemo(
    () =>
      zevkProfiliKur(tarifBul, {
        kayitliIdler: [...new Set(Object.values(listeler).flat())],
        pisirilenIdler: pisirilenler.map((p) => p.tarifId),
        sonBakilanIdler: sonBakilanlar,
      }),
    [listeler, pisirilenler, sonBakilanlar],
  );
}

/**
 * Öneri motorunu uygulamanın gerçek durumuyla (dolap, tercih, geçmiş, zevk) çalıştırır.
 * Dönen liste puana göre sıralıdır; vitrin için `cesitliSec` ile daraltılır.
 */
export function useOneriler(ogun?: OneriOgunu) {
  const tarifler = useTarifler();
  const simdi = useSimdiTarih();
  const tercihler = useAyarlar((s) => s.beslenmeTercihleri);
  const dolap = useDolap((s) => s.kalemler);
  const pisirilenler = useGecmis((s) => s.pisirilenler);
  const zevk = useZevkProfili();

  const oneriler = useMemo(
    () => onerileriHesapla(tarifler, { simdi, tercihler, dolap, pisirilenler, zevk, ogun }),
    [tarifler, simdi, tercihler, dolap, pisirilenler, zevk, ogun],
  );
  const indeks = useMemo(() => dolapIndeksi(dolap), [dolap]);
  return { oneriler, tarifler, simdi, dolap, indeks, zevk };
}

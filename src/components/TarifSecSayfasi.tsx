import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import { MiniKapak, sureYazi, tarifSuresi, zorlukYazi } from '@/components/TarifKarti';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { AramaKutusu } from '@/components/ui/AramaKutusu';
import { Basilir } from '@/components/ui/Basilir';
import { Rozet } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';
import { tarifAra } from '@/lib/ara';
import type { Oneri } from '@/lib/oneri';
import type { Kategori, Tarif } from '@/types/tarif';

interface Props {
  acik: boolean;
  kapat: () => void;
  baslik: string;
  /** Puan sırasına dizilmiş öneriler (öğüne göre hesaplanmış). */
  oneriler: Oneri[];
  /** Arama yokken yalnız bu kategoriler listelenir (öğüne uygunlar). */
  kategoriler: Kategori[];
  onSec: (t: Tarif) => void;
}

/** Plan öğününe tarif seçme: öğüne uygun öneriler başta, arama tüm tariflerde. */
export function TarifSecSayfasi({ acik, kapat, baslik, oneriler, kategoriler, onSec }: Props) {
  const { palet } = useTema();
  const [sorgu, setSorgu] = useState('');

  const liste = useMemo(() => {
    if (sorgu.trim()) return tarifAra(oneriler.map((o) => o.tarif), sorgu).slice(0, 60).map((tarif) => ({ tarif, eslesme: undefined as Oneri['eslesme'] | undefined }));
    return oneriler.filter((o) => kategoriler.includes(o.tarif.kategori)).slice(0, 60).map((o) => ({ tarif: o.tarif, eslesme: o.eslesme }));
  }, [sorgu, oneriler, kategoriler]);

  const kapatVeSifirla = () => {
    setSorgu('');
    kapat();
  };

  return (
    <AltSayfa acik={acik} kapat={kapatVeSifirla} baslik={baslik} uzun kaydirma={false}>
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.m }}>
          <AramaKutusu deger={sorgu} onDegis={setSorgu} yerTutucu="Tarif ya da malzeme ara" />
        </View>
        <FlatList
          data={liste}
          keyExtractor={(x) => x.tarif.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.l }}
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: palet.cizgi }} />}
          renderItem={({ item }) => (
            <Basilir
              onPress={() => {
                onSec(item.tarif);
                kapatVeSifirla();
              }}
              olcek={0.99}
              accessibilityLabel={`${item.tarif.baslik} seç`}
              style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, paddingVertical: Bosluk.s + 2 }}
            >
              <MiniKapak tarif={item.tarif} boy={56} />
              <View style={{ flex: 1, gap: 3 }}>
                <Yazi varyant="altBaslik" numberOfLines={1} style={{ fontSize: 15 }}>
                  {item.tarif.baslik}
                </Yazi>
                <Yazi varyant="kucuk" renk="metinIkincil">
                  {sureYazi(tarifSuresi(item.tarif))} · {zorlukYazi(item.tarif.zorluk)} · {item.tarif.kaloriPerPorsiyon} kcal
                </Yazi>
              </View>
              {item.eslesme?.hazir ? <Rozet metin="Hazır" ton="ikincil" ikon="checkmark-circle" /> : null}
            </Basilir>
          )}
          ListEmptyComponent={
            <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center', paddingVertical: Bosluk.xl }}>
              Eşleşen tarif yok.
            </Yazi>
          }
          initialNumToRender={10}
        />
      </View>
    </AltSayfa>
  );
}

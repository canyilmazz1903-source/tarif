import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';

import { BosDurum } from '@/components/BosDurum';
import { DolapliTarifKarti } from '@/components/DolapliTarifKarti';
import { UstBar } from '@/components/UstBar';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { Bosluk } from '@/constants/theme';
import { useOneriler } from '@/hooks/use-oneriler';
import { dolaplaPisenler, type Eslesme } from '@/lib/eslesme';
import { listeCoz } from '@/lib/listeler';
import type { Tarif } from '@/types/tarif';

const SURELER = [20, 40, 60] as const;

export default function ListeEkrani() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { tarifler, simdi, dolap, indeks } = useOneriler();
  const [maksSure, setMaksSure] = useState<number | null>(null);
  const [kolay, setKolay] = useState(false);
  const [sadeceHazir, setSadeceHazir] = useState(false);

  const dolapListesi = slug === 'dolap';

  const { baslik, aciklama, satirlar } = useMemo(() => {
    let satirlar: Array<{ tarif: Tarif; eslesme?: Eslesme }>;
    let baslik: string;
    let aciklama: string;
    if (dolapListesi) {
      satirlar = dolaplaPisenler(tarifler, dolap, 3).map((e) => ({ tarif: e.tarif, eslesme: e }));
      baslik = 'Dolabınla pişenler';
      aciklama = 'Önce hemen hazır olanlar, sonra en az eksikliler';
    } else {
      const cozum = listeCoz(slug ?? '', tarifler, simdi);
      satirlar = (cozum?.tarifler ?? []).map((tarif) => ({ tarif }));
      baslik = cozum?.baslik ?? 'Liste';
      aciklama = cozum?.aciklama ?? '';
    }
    satirlar = satirlar.filter(({ tarif, eslesme }) => {
      if (maksSure != null && tarif.hazirlikDk + tarif.pisirmeDk > maksSure) return false;
      if (kolay && tarif.zorluk !== 'kolay') return false;
      if (sadeceHazir && eslesme && !eslesme.hazir) return false;
      return true;
    });
    return { baslik, aciklama, satirlar };
  }, [dolapListesi, slug, tarifler, simdi, dolap, maksSure, kolay, sadeceHazir]);

  const filtreAktif = maksSure != null || kolay || sadeceHazir;

  return (
    <Ekran>
      <UstBar baslik={baslik} aciklama={`${satirlar.length} tarif${aciklama ? ` · ${aciklama}` : ''}`} />
      <FlatList
        data={satirlar}
        keyExtractor={(s) => s.tarif.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: Bosluk.l }}>
            <DolapliTarifKarti tarif={item.tarif} indeks={indeks} eslesme={item.eslesme} hepGoster={dolapListesi} />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: Bosluk.m }} />}
        ListHeaderComponent={
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s, paddingBottom: Bosluk.m }}>
            {dolapListesi ? <Cip baslik="Yalnız hazır olanlar" ikon="checkmark-circle" secili={sadeceHazir} onPress={() => setSadeceHazir((v) => !v)} /> : null}
            {SURELER.map((s) => (
              <Cip key={s} baslik={`${s} dk'ya kadar`} secili={maksSure === s} onPress={() => setMaksSure((v) => (v === s ? null : s))} />
            ))}
            <Cip baslik="Kolay" secili={kolay} onPress={() => setKolay((v) => !v)} />
          </ScrollView>
        }
        ListEmptyComponent={
          dolapListesi && dolap.length === 0 ? (
            <BosDurum ikon="file-tray-outline" baslik="Dolabın boş" aciklama="Evdeki malzemeleri ekle; onlarla pişebilecek tarifleri burada sıralayalım.">
              <Buton baslik="Dolabıma git" ikon="add" onPress={() => router.push('/dolap')} />
            </BosDurum>
          ) : (
            <BosDurum
              ikon="search-outline"
              baslik={filtreAktif ? 'Bu filtreyle tarif yok' : 'Burada henüz tarif yok'}
              aciklama={filtreAktif ? 'Süre ya da zorluk filtresini gevşetmeyi dene.' : 'Başka bir listeye göz at.'}
            />
          )
        }
        contentContainerStyle={{ paddingBottom: Bosluk.xxl }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        windowSize={7}
      />
    </Ekran>
  );
}

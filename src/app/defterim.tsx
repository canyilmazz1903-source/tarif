import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import { BosDurum } from '@/components/BosDurum';
import { IzgaraKarti, MiniKapak } from '@/components/TarifKarti';
import { UstBar } from '@/components/UstBar';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Ekran } from '@/components/ui/Ekran';
import { Kart } from '@/components/ui/Kart';
import { Rozet } from '@/components/ui/Rozet';
import { Segment } from '@/components/ui/Segment';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { tarifBul } from '@/data/tarifler';
import { useGecmis } from '@/stores/gecmis';
import { useKayitli } from '@/stores/kayitli';
import type { Tarif } from '@/types/tarif';

type Sekme = 'kayitli' | 'pisirilen';

const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

function tarihYazi(ms: number): string {
  const gun = Math.floor((Date.now() - ms) / (24 * 60 * 60 * 1000));
  if (gun <= 0) return 'bugün';
  if (gun === 1) return 'dün';
  if (gun < 7) return `${gun} gün önce`;
  const d = new Date(ms);
  return `${d.getDate()} ${AYLAR[d.getMonth()]}`;
}

export default function Defterim() {
  const router = useRouter();
  const listeler = useKayitli((s) => s.listeler);
  const pisirilenler = useGecmis((s) => s.pisirilenler);
  const [sekme, setSekme] = useState<Sekme>('kayitli');

  const kayitlilar = useMemo(
    () =>
      [...new Set(Object.values(listeler).flat())]
        .reverse()
        .map((id) => tarifBul(id))
        .filter((t): t is Tarif => t != null),
    [listeler],
  );

  const gecmis = useMemo(() => {
    const m = new Map<string, { tarif: Tarif; adet: number; sonMs: number }>();
    for (const p of pisirilenler) {
      const tarif = tarifBul(p.tarifId);
      if (!tarif) continue;
      const mevcut = m.get(p.tarifId);
      if (mevcut) {
        mevcut.adet += 1;
        mevcut.sonMs = Math.max(mevcut.sonMs, p.tarihMs);
      } else m.set(p.tarifId, { tarif, adet: 1, sonMs: p.tarihMs });
    }
    return [...m.values()].sort((a, b) => b.sonMs - a.sonMs);
  }, [pisirilenler]);

  const ust = (
    <View style={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.l }}>
      <Segment
        secenekler={[
          { key: 'kayitli', ad: `Kaydettiklerim${kayitlilar.length ? ` · ${kayitlilar.length}` : ''}` },
          { key: 'pisirilen', ad: `Pişirdiklerim${gecmis.length ? ` · ${gecmis.length}` : ''}` },
        ]}
        secili={sekme}
        onSec={setSekme}
      />
    </View>
  );

  return (
    <Ekran>
      <UstBar baslik="Defterim" />
      {sekme === 'kayitli' ? (
        <FlatList
          key="kayitli"
          data={kayitlilar}
          keyExtractor={(t) => t.id}
          numColumns={2}
          columnWrapperStyle={{ gap: Bosluk.m, paddingHorizontal: Bosluk.l }}
          renderItem={({ item, index }) => (
            <>
              <IzgaraKarti tarif={item} />
              {kayitlilar.length % 2 === 1 && index === kayitlilar.length - 1 ? <View style={{ flex: 1 }} /> : null}
            </>
          )}
          ItemSeparatorComponent={() => <View style={{ height: Bosluk.l }} />}
          ListHeaderComponent={ust}
          ListEmptyComponent={
            <BosDurum ikon="bookmark-outline" baslik="Defterin boş" aciklama="Beğendiğin tarifin köşesindeki işarete dokun; burada biriksin.">
              <Buton baslik="Tariflere göz at" varyant="yumusak" onPress={() => router.push('/tarifler')} />
            </BosDurum>
          }
          contentContainerStyle={{ paddingBottom: Bosluk.xxl }}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          key="pisirilen"
          data={gecmis}
          keyExtractor={(g) => g.tarif.id}
          renderItem={({ item }) => (
            <View style={{ paddingHorizontal: Bosluk.l }}>
              <Kart dolgu={Bosluk.s + 2}>
                <Basilir
                  onPress={() => router.push({ pathname: '/tarif/[id]', params: { id: item.tarif.id } })}
                  accessibilityLabel={`${item.tarif.baslik}, ${item.adet} kez pişirildi`}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}
                >
                  <MiniKapak tarif={item.tarif} boy={60} />
                  <View style={{ flex: 1, gap: 4 }}>
                    <Yazi varyant="altBaslik" numberOfLines={1}>
                      {item.tarif.baslik}
                    </Yazi>
                    <Yazi varyant="kucuk" renk="metinIkincil">
                      Son pişirme: {tarihYazi(item.sonMs)}
                    </Yazi>
                  </View>
                  <Rozet metin={`${item.adet} kez`} ton="ikincil" ikon="flame" />
                </Basilir>
              </Kart>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: Bosluk.s }} />}
          ListHeaderComponent={ust}
          ListEmptyComponent={
            <BosDurum ikon="flame-outline" baslik="Henüz pişirme kaydı yok" aciklama="Pişirme modunu bitirdiğin tarifler burada birikir; öneriler de buna göre şekillenir." />
          }
          contentContainerStyle={{ paddingBottom: Bosluk.xxl }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Ekran>
  );
}

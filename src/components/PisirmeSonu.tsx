import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MalzemeGorseli } from '@/components/TarifKarti';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Ekran } from '@/components/ui/Ekran';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { TEMEL_KILER } from '@/data/malzeme-bilgi';
import { useTema } from '@/hooks/use-tema';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { gramYazi, kullanimTahmini, type KullanimDurumu } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useDolap } from '@/stores/dolap';
import { useKayitli } from '@/stores/kayitli';
import { tost } from '@/stores/tost';
import type { Tarif } from '@/types/tarif';

const TEMEL = new Set(TEMEL_KILER);

const DURUMLAR: Array<{ key: KullanimDurumu; ad: string }> = [
  { key: 'var', ad: 'Var' },
  { key: 'az', ad: 'Azaldı' },
  { key: 'bitti', ad: 'Bitti' },
];

/**
 * Pişirme bitti ekranı: kullanılan malzemeleri dolaptan düşer.
 * Motor her kalem için durumu tahmin eder; kullanıcı tek dokunuşla düzeltir, sonra onaylar.
 */
export function PisirmeSonu({ tarif, porsiyon }: { tarif: Tarif; porsiyon: number }) {
  const { palet } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const kalemler = useDolap((s) => s.kalemler);
  const kullanimiIsle = useDolap((s) => s.kullanimiIsle);
  const markete = useAlisveris((s) => s.topluEkle);
  const kayitliMi = useKayitli((s) => Object.values(s.listeler).some((ids) => ids.includes(tarif.id)));
  const kaydet = useKayitli((s) => s.kaydet);

  // Ekran açıldığı andaki tahmin sabitlenir; dolap güncellenince liste kaymasın.
  const [tahmin] = useState(() => kullanimTahmini(kalemler, tarif, porsiyon));
  const [secimler, setSecimler] = useState<Record<string, KullanimDurumu>>(() =>
    Object.fromEntries(tahmin.map((s) => [s.ad, s.durum])),
  );
  const [marketeEkle, setMarketeEkle] = useState(true);

  // Yalnızca evde hep bulunması beklenen temel ürünler listeye döner; tarife özel alınanlar dönmez.
  const bitenler = useMemo(
    () => tahmin.filter((s) => secimler[s.ad] !== 'var' && TEMEL.has(s.ad)).map((s) => s.ad),
    [tahmin, secimler],
  );

  const kapat = () => router.dismissTo('/');

  const onayla = () => {
    kullanimiIsle(
      tahmin.map((s) => ({
        ad: s.ad,
        durum: secimler[s.ad],
        // Motor "bitti" dedi ama kullanıcı "var/azaldı" seçtiyse kalan bilinmez: mevcut miktar korunur.
        kalanGram: s.kalanGram != null && s.kalanGram > 0 ? s.kalanGram : null,
      })),
    );
    const eklenecek = marketeEkle ? bitenler : [];
    if (eklenecek.length > 0) markete(eklenecek.map((ad) => ({ ad, gram: null, kaynaklar: [] })));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    tost(eklenecek.length > 0 ? `Dolap güncellendi · ${eklenecek.length} ürün market listesinde` : 'Dolabın güncellendi', {
      ikon: 'file-tray-full',
    });
    kapat();
  };

  return (
    <Ekran>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: Bosluk.l, paddingBottom: Bosluk.xl, gap: Bosluk.l }}>
        <View style={{ alignItems: 'center', gap: Bosluk.s, paddingTop: Bosluk.xl }}>
          <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: palet.ikincilYumusak, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="checkmark-circle" size={52} color={palet.ikincil} />
          </View>
          <Yazi varyant="vitrin" style={{ textAlign: 'center' }}>
            Afiyet olsun!
          </Yazi>
          <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center' }}>
            {tarif.baslik} hazır.
          </Yazi>
          {!kayitliMi ? (
            <Buton baslik="Deftere kaydet" varyant="yumusak" kucuk ikon="bookmark-outline" onPress={() => kaydet(tarif.id)} />
          ) : (
            <Yazi varyant="kucuk" renk="ikincil" style={{ fontFamily: 'Inter_600SemiBold' }}>
              Defterinde kayıtlı
            </Yazi>
          )}
        </View>

        {tahmin.length > 0 ? (
          <View style={{ gap: Bosluk.s }}>
            <View style={{ gap: 2 }}>
              <Yazi varyant="baslik">Dolabını güncelleyelim</Yazi>
              <Yazi varyant="kucuk" renk="metinIkincil" style={{ fontSize: 13, lineHeight: 18 }}>
                Kullandıklarını düştük. Tahminimiz tutmadıysa dokunarak düzelt.
              </Yazi>
            </View>
            <Kart dolgu={0}>
              {tahmin.map((s, i) => {
                const secim = secimler[s.ad];
                const altYazi =
                  s.kalanGram != null && s.kalanGram > 0 && secim !== 'bitti'
                    ? `${gramYazi(s.ad, s.kalanGram)} kaldı`
                    : s.kullanilanGram != null
                      ? `${gramYazi(s.ad, s.kullanilanGram)} kullanıldı`
                      : 'kullanıldı';
                return (
                  <View
                    key={s.ad}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Bosluk.m,
                      paddingVertical: Bosluk.s + 2,
                      paddingHorizontal: Bosluk.m,
                      borderTopWidth: i === 0 ? 0 : 1,
                      borderTopColor: palet.cizgi,
                    }}
                  >
                    <MalzemeGorseli ad={s.ad} boy={40} />
                    <View style={{ flex: 1, gap: 1 }}>
                      <Yazi varyant="altBaslik" numberOfLines={1} style={{ fontSize: 15 }}>
                        {buyukHarfle(s.ad)}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
                        {altYazi}
                      </Yazi>
                    </View>
                    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', backgroundColor: palet.kartIkincil, borderRadius: Yaricap.s, padding: 3 }}>
                      {DURUMLAR.map((d) => {
                        const aktif = secim === d.key;
                        const renk = d.key === 'var' ? palet.ikincil : d.key === 'az' ? palet.amber : palet.hata;
                        return (
                          <Basilir
                            key={d.key}
                            onPress={() => setSecimler((eski) => ({ ...eski, [s.ad]: d.key }))}
                            titresim
                            accessibilityRole="radio"
                            accessibilityState={{ selected: aktif }}
                            accessibilityLabel={`${s.ad}: ${d.ad}`}
                            style={{ paddingHorizontal: 10, minHeight: 36, justifyContent: 'center', borderRadius: 8, backgroundColor: aktif ? palet.kart : 'transparent' }}
                          >
                            <Yazi varyant="kucuk" style={{ color: aktif ? renk : palet.metinIkincil, fontFamily: aktif ? 'Inter_600SemiBold' : 'Inter_500Medium' }}>
                              {d.ad}
                            </Yazi>
                          </Basilir>
                        );
                      })}
                    </View>
                  </View>
                );
              })}
            </Kart>

            {bitenler.length > 0 ? (
              <Basilir
                onPress={() => setMarketeEkle((v) => !v)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: marketeEkle }}
                accessibilityLabel="Biten temel ürünleri market listesine ekle"
                style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, paddingVertical: Bosluk.s, minHeight: 44 }}
              >
                <Ionicons name={marketeEkle ? 'checkbox' : 'square-outline'} size={24} color={marketeEkle ? palet.birincil : palet.metinIkincil} />
                <View style={{ flex: 1 }}>
                  <Yazi varyant="etiket">Biten temel ürünleri market listesine ekle</Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
                    {bitenler.map(buyukHarfle).join(', ')}
                  </Yazi>
                </View>
              </Basilir>
            ) : null}
          </View>
        ) : null}
      </ScrollView>

      <View style={{ paddingHorizontal: Bosluk.l, paddingBottom: insets.bottom + Bosluk.m, paddingTop: Bosluk.s, gap: Bosluk.s }}>
        {tahmin.length > 0 ? (
          <>
            <Buton baslik="Dolabı güncelle ve bitir" ikon="checkmark" buyuk onPress={onayla} />
            <Buton baslik="Dolaba dokunma" varyant="notr" onPress={kapat} />
          </>
        ) : (
          <Buton baslik="Tamam" buyuk onPress={kapat} />
        )}
      </View>
    </Ekran>
  );
}

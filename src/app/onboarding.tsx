import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Kapak, MalzemeGorseli } from '@/components/TarifKarti';
import { Adimlayici } from '@/components/ui/Adimlayici';
import { Basilir } from '@/components/ui/Basilir';
import { Buton, type IkonAdi } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { TEMEL_KILER } from '@/data/malzeme-bilgi';
import { TARIFLER, tarifBul } from '@/data/tarifler';
import { useTema } from '@/hooks/use-tema';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { useAyarlar } from '@/stores/ayarlar';
import { useDolap } from '@/stores/dolap';
import type { BeslenmeEtiketi } from '@/types/tarif';

const BESLENMELER: Array<{ key: BeslenmeEtiketi; ad: string }> = [
  { key: 'vejetaryen', ad: 'Vejetaryen' },
  { key: 'vegan', ad: 'Vegan' },
  { key: 'glutensiz', ad: 'Glutensiz' },
  { key: 'laktozsuz', ad: 'Laktozsuz' },
  { key: 'diyabetik-dostu', ad: 'Diyabetik dostu' },
];

const VAATLER: Array<{ ikon: IkonAdi; baslik: string; aciklama: string }> = [
  { ikon: 'sparkles', baslik: 'Bugün ne pişirsem?', aciklama: 'Saatine, mevsime ve dolabına göre öneri.' },
  { ikon: 'file-tray-full', baslik: 'Dolabın hep güncel', aciklama: 'Pişirdikçe düşer, bozulmadan haber verir.' },
  { ikon: 'cart', baslik: 'Market listesi kendiliğinden', aciklama: 'Eksikler listeye, alınanlar dolaba.' },
];

const VITRIN_IDLERI = ['karniyarik', 'mercimek-corbasi', 'menemen'];
const ADIM_SAYISI = 3;

export default function Onboarding() {
  const { palet } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ayarlar = useAyarlar();
  const dolabaEkle = useDolap((s) => s.topluEkle);
  const dolapDolu = useDolap((s) => s.kalemler.length > 0);

  const [adim, setAdim] = useState(0);
  const [kiler, setKiler] = useState<string[]>(TEMEL_KILER);

  const vitrin = VITRIN_IDLERI.map((id) => tarifBul(id)).filter((t) => t != null);

  const bitir = (kilerle: boolean) => {
    if (kilerle && kiler.length > 0) dolabaEkle(kiler.map((ad) => ({ ad })));
    ayarlar.setOnboardingTamam();
    router.replace('/');
  };

  const ileri = () => {
    if (adim < ADIM_SAYISI - 1) setAdim(adim + 1);
    else bitir(true);
  };

  return (
    <Ekran>
      <View style={{ flex: 1, paddingBottom: insets.bottom + Bosluk.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, minHeight: 48 }}>
          {adim > 0 ? (
            <Basilir onPress={() => setAdim(adim - 1)} accessibilityLabel="Önceki adım" hitSlop={10}>
              <Ionicons name="chevron-back" size={24} color={palet.metin} />
            </Basilir>
          ) : null}
          <View style={{ flex: 1 }} />
          <Basilir onPress={() => bitir(false)} accessibilityLabel="Tanıtımı atla" hitSlop={10}>
            <Yazi varyant="etiket" renk="metinIkincil">
              Atla
            </Yazi>
          </Basilir>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: Bosluk.xl, paddingTop: Bosluk.s, gap: Bosluk.xl }}>
          {adim === 0 ? (
            <>
              <View style={{ flexDirection: 'row', gap: Bosluk.s, height: 210 }}>
                {vitrin[0] ? (
                  <View style={{ flex: 1.5, borderRadius: Yaricap.xl, boxShadow: golge(palet, 'm') }}>
                    <Kapak tarif={vitrin[0]} yukseklik={210} yaricap={Yaricap.xl} />
                  </View>
                ) : null}
                <View style={{ flex: 1, gap: Bosluk.s }}>
                  {vitrin.slice(1).map((t) => (
                    <View key={t.id} style={{ flex: 1, borderRadius: Yaricap.l, boxShadow: golge(palet, 's') }}>
                      <Kapak tarif={t} yukseklik="100%" yaricap={Yaricap.l} />
                    </View>
                  ))}
                </View>
              </View>
              <View style={{ gap: Bosluk.s }}>
                <Yazi varyant="vitrin">Mutfağın tek yerde.</Yazi>
                <Yazi varyant="govde" renk="metinIkincil" style={{ fontSize: 16, lineHeight: 24 }}>
                  {Math.floor(TARIFLER.length / 100) * 100}’den fazla denenmiş tarif; dolabın, market listen ve haftalık planınla birlikte çalışır. İnternet gerekmez.
                </Yazi>
              </View>
              <View style={{ gap: Bosluk.m }}>
                {VAATLER.map((v) => (
                  <View key={v.baslik} style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                    <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: palet.birincilYumusak, alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name={v.ikon} size={20} color={palet.birincil} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                        {v.baslik}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil" style={{ fontSize: 13, lineHeight: 18 }}>
                        {v.aciklama}
                      </Yazi>
                    </View>
                  </View>
                ))}
              </View>
            </>
          ) : adim === 1 ? (
            <>
              <View style={{ gap: Bosluk.s }}>
                <Yazi varyant="vitrin">Sofranı tanıyalım</Yazi>
                <Yazi varyant="govde" renk="metinIkincil">
                  Ölçüleri ve önerileri sana göre ayarlayalım. Hepsini sonra Ayarlar’dan değiştirebilirsin.
                </Yazi>
              </View>
              <Kart style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Yazi varyant="altBaslik">Kaç kişilik pişiriyorsun?</Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil">
                    Tarif ölçüleri ve market miktarları buna göre.
                  </Yazi>
                </View>
                <Adimlayici
                  deger={`${ayarlar.kisiSayisi}`}
                  altYazi="kişi"
                  onAzalt={() => ayarlar.setKisiSayisi(ayarlar.kisiSayisi - 1)}
                  onArtir={() => ayarlar.setKisiSayisi(ayarlar.kisiSayisi + 1)}
                  azaltEtiket="Kişi sayısını azalt"
                  artirEtiket="Kişi sayısını artır"
                  azaltPasif={ayarlar.kisiSayisi <= 1}
                  artirPasif={ayarlar.kisiSayisi >= 12}
                />
              </Kart>
              <View style={{ gap: Bosluk.m }}>
                <View style={{ gap: 2 }}>
                  <Yazi varyant="altBaslik">Beslenme tercihin var mı?</Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil">
                    Yoksa boş bırak.
                  </Yazi>
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
                  {BESLENMELER.map((b) => (
                    <Cip key={b.key} baslik={b.ad} secili={ayarlar.beslenmeTercihleri.includes(b.key)} onPress={() => ayarlar.toggleBeslenme(b.key)} />
                  ))}
                </View>
              </View>
            </>
          ) : (
            <>
              <View style={{ gap: Bosluk.s }}>
                <Yazi varyant="vitrin">Dolabında neler var?</Yazi>
                <Yazi varyant="govde" renk="metinIkincil">
                  Çoğu evde bulunanları işaretledik. Sende olmayanlara dokunup çıkar; gerisini sonra eklersin.
                </Yazi>
              </View>
              <View style={{ gap: Bosluk.s }}>
                {Array.from({ length: Math.ceil(TEMEL_KILER.length / 4) }, (_, i) => TEMEL_KILER.slice(i * 4, i * 4 + 4)).map((sira) => (
                  <View key={sira[0]} style={{ flexDirection: 'row', gap: Bosluk.s }}>
                    {sira.map((ad) => {
                      const secili = kiler.includes(ad);
                      return (
                        <Basilir
                          key={ad}
                          onPress={() => setKiler((k) => (k.includes(ad) ? k.filter((x) => x !== ad) : [...k, ad]))}
                          titresim
                          olcek={0.93}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: secili }}
                          accessibilityLabel={ad}
                          style={{
                            flex: 1,
                            alignItems: 'center',
                            gap: 4,
                            paddingVertical: Bosluk.s + 2,
                            paddingHorizontal: 2,
                            borderRadius: Yaricap.m,
                            backgroundColor: secili ? palet.birincilYumusak : palet.kart,
                            borderWidth: 1.5,
                            borderColor: secili ? palet.birincil : 'transparent',
                            opacity: secili ? 1 : 0.6,
                          }}
                        >
                          <MalzemeGorseli ad={ad} boy={44} />
                          <Yazi varyant="kucuk" numberOfLines={2} style={{ textAlign: 'center', fontSize: 11, lineHeight: 14, minHeight: 28, fontFamily: 'Inter_500Medium' }}>
                            {buyukHarfle(ad)}
                          </Yazi>
                          {secili ? (
                            <View style={{ position: 'absolute', top: 4, right: 4 }}>
                              <Ionicons name="checkmark-circle" size={16} color={palet.birincil} />
                            </View>
                          ) : null}
                        </Basilir>
                      );
                    })}
                    {sira.length < 4 ? Array.from({ length: 4 - sira.length }, (_, j) => <View key={j} style={{ flex: 1 }} />) : null}
                  </View>
                ))}
              </View>
            </>
          )}
        </ScrollView>

        <View style={{ paddingHorizontal: Bosluk.xl, gap: Bosluk.m }}>
          <View style={{ flexDirection: 'row', gap: 6, justifyContent: 'center' }}>
            {Array.from({ length: ADIM_SAYISI }, (_, i) => (
              <View key={i} style={{ width: i === adim ? 22 : 8, height: 8, borderRadius: 4, backgroundColor: i === adim ? palet.birincil : palet.cizgi }} />
            ))}
          </View>
          <Buton
            baslik={adim < ADIM_SAYISI - 1 ? 'Devam' : dolapDolu ? 'Mutfağa gir' : `${kiler.length} ürünle dolabımı kur`}
            sagIkon={adim < ADIM_SAYISI - 1 ? 'arrow-forward' : undefined}
            buyuk
            onPress={ileri}
          />
        </View>
      </View>
    </Ekran>
  );
}

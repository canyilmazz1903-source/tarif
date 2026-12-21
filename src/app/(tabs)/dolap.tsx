import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { BosDurum } from '@/components/BosDurum';
import { MalzemeGorseli } from '@/components/TarifKarti';
import { EkleSayfasi } from '@/components/dolap/EkleSayfasi';
import { KalemSayfasi } from '@/components/dolap/KalemSayfasi';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Rozet } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { TEMEL_KILER, YERLER, type Yer } from '@/data/malzeme-bilgi';
import { useSimdiTarih } from '@/hooks/use-oneriler';
import { useTarifler } from '@/hooks/use-tarifler';
import { useTema } from '@/hooks/use-tema';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { dolaplaPisenler } from '@/lib/eslesme';
import { azMi, seviye, sktBilgisi, stokYazi, yakindaBozulacaklar, type DolapKalemi } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useDolap } from '@/stores/dolap';
import { tost } from '@/stores/tost';

function SeviyeCubugu({ oran, az }: { oran: number; az: boolean }) {
  const { palet } = useTema();
  return (
    <View style={{ width: 54, height: 5, borderRadius: 3, backgroundColor: palet.kartIkincil, overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(8, Math.round(oran * 100))}%`, height: '100%', borderRadius: 3, backgroundColor: az ? palet.amber : palet.ikincil }} />
    </View>
  );
}

function KalemSatiri({ k, simdiMs, ilk, onPress }: { k: DolapKalemi; simdiMs: number; ilk: boolean; onPress: () => void }) {
  const { palet } = useTema();
  const skt = sktBilgisi(k, simdiMs);
  const az = azMi(k);
  return (
    <Basilir
      onPress={onPress}
      olcek={0.99}
      accessibilityLabel={`${k.ad}, ${stokYazi(k)}${az ? ', azaldı' : ''}${skt ? `, ${skt.metin}` : ''}. Düzenle`}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: Bosluk.m,
        paddingVertical: Bosluk.s + 2,
        paddingHorizontal: Bosluk.m,
        borderTopWidth: ilk ? 0 : 1,
        borderTopColor: palet.cizgi,
      }}
    >
      <MalzemeGorseli ad={k.ad} boy={44} />
      <View style={{ flex: 1, gap: 4 }}>
        <Yazi varyant="altBaslik" style={{ fontSize: 15 }} numberOfLines={1}>
          {buyukHarfle(k.ad)}
        </Yazi>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.s }}>
          <Yazi varyant="kucuk" renk={az ? 'amber' : 'metinIkincil'} style={az ? { fontFamily: 'Inter_600SemiBold' } : undefined}>
            {az && k.gram == null ? 'Azaldı' : stokYazi(k)}
          </Yazi>
          {k.gram != null ? <SeviyeCubugu oran={seviye(k)} az={az} /> : null}
        </View>
      </View>
      {skt && skt.durum !== 'iyi' ? (
        <Rozet metin={skt.metin} ton={skt.durum === 'yakin' ? 'amber' : 'hata'} ikon="hourglass-outline" />
      ) : skt ? (
        <Yazi varyant="kucuk" renk="metinSoluk">
          {skt.metin}
        </Yazi>
      ) : null}
      <Ionicons name="chevron-forward" size={16} color={palet.metinSoluk} />
    </Basilir>
  );
}

export default function Dolap() {
  const { palet, koyu } = useTema();
  const router = useRouter();
  const kalemler = useDolap((s) => s.kalemler);
  const topluEkle = useDolap((s) => s.topluEkle);
  const marketKalemleri = useAlisveris((s) => s.kalemler);
  const markete = useAlisveris((s) => s.topluEkle);
  const tarifler = useTarifler();
  const simdiMs = useSimdiTarih().getTime();

  const [yer, setYer] = useState<Yer | 'tum'>('tum');
  const [ekleAcik, setEkleAcik] = useState(false);
  const [seciliAd, setSeciliAd] = useState<string | null>(null);

  const secili = kalemler.find((k) => k.ad === seciliAd) ?? null;
  const mevcutlar = useMemo(() => new Set(kalemler.map((k) => k.ad)), [kalemler]);
  const bozulacaklar = useMemo(() => yakindaBozulacaklar(kalemler, simdiMs), [kalemler, simdiMs]);
  const azalan = useMemo(() => kalemler.filter(azMi), [kalemler]);
  const markette = useMemo(() => new Set(marketKalemleri.filter((k) => !k.alindi).map((k) => k.ad)), [marketKalemleri]);
  const markettOlmayanAzalan = azalan.filter((k) => !markette.has(k.ad));

  const pisenler = useMemo(() => dolaplaPisenler(tarifler, kalemler, 1), [tarifler, kalemler]);
  const hazirSayisi = pisenler.filter((e) => e.hazir).length;
  const birEksikSayisi = pisenler.length - hazirSayisi;

  const gruplar = useMemo(() => {
    const sirala = (liste: DolapKalemi[]) =>
      [...liste].sort((a, b) => {
        const sa = sktBilgisi(a, simdiMs);
        const sb = sktBilgisi(b, simdiMs);
        const acilA = sa && sa.durum !== 'iyi' ? sa.gun : 999;
        const acilB = sb && sb.durum !== 'iyi' ? sb.gun : 999;
        return acilA - acilB || Number(azMi(b)) - Number(azMi(a)) || a.ad.localeCompare(b.ad, 'tr');
      });
    return YERLER.filter((y) => yer === 'tum' || y.key === yer)
      .map((y) => ({ ...y, kalemler: sirala(kalemler.filter((k) => k.yer === y.key)) }))
      .filter((g) => g.kalemler.length > 0);
  }, [kalemler, yer, simdiMs]);

  const ozet = [
    `${kalemler.length} ürün`,
    azalan.length > 0 ? `${azalan.length} azalıyor` : null,
    bozulacaklar.length > 0 ? `${bozulacaklar.length} bozulmak üzere` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const ekle = (adlar: string[]) => {
    topluEkle(adlar.map((ad) => ({ ad })));
    tost(`${adlar.length} ürün dolaba eklendi`, { ikon: 'file-tray-full' });
  };

  return (
    <Ekran>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Bosluk.xxl, gap: Bosluk.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, paddingTop: Bosluk.m, gap: Bosluk.m }}>
          <View style={{ flex: 1 }}>
            <Yazi varyant="devBaslik" accessibilityRole="header">
              Dolabım
            </Yazi>
            {kalemler.length > 0 ? (
              <Yazi varyant="etiket" renk="metinIkincil">
                {ozet}
              </Yazi>
            ) : null}
          </View>
          {kalemler.length > 0 ? <IkonDugme ikon="add" etiket="Dolaba ürün ekle" varyant="birincil" boy={46} onPress={() => setEkleAcik(true)} /> : null}
        </View>

        {kalemler.length === 0 ? (
          <BosDurum
            ikon="file-tray-full-outline"
            baslik="Dolabını bir kez kur"
            aciklama="Evde ne olduğunu bilirsek ne pişeceğini, neyin eksik olduğunu ve neyin bozulmak üzere olduğunu sana söyleriz."
          >
            <Buton
              baslik="Temel kileri tek dokunuşla ekle"
              ikon="flash"
              buyuk
              onPress={() => {
                topluEkle(TEMEL_KILER.map((ad) => ({ ad })));
                tost(`${TEMEL_KILER.length} temel ürün eklendi — olmayanları çıkarabilirsin`, { ikon: 'file-tray-full' });
              }}
            />
            <Buton baslik="Kendim seçeyim" varyant="yumusak" ikon="add" onPress={() => setEkleAcik(true)} />
            <Yazi varyant="kucuk" renk="metinSoluk" style={{ textAlign: 'center', paddingTop: Bosluk.xs }}>
              Temel kiler: un, şeker, pirinç, yağ, salça, soğan, yumurta, süt gibi {TEMEL_KILER.length} ürün.
            </Yazi>
          </BosDurum>
        ) : (
          <>
            {/* Bu dolapla ne pişer? */}
            <Basilir
              onPress={() => router.push({ pathname: '/liste/[slug]', params: { slug: 'dolap' } })}
              accessibilityLabel={`Bu dolapla ${hazirSayisi} tarif hemen pişer. Tarifleri gör`}
              olcek={0.985}
              style={{ marginHorizontal: Bosluk.l, borderRadius: Yaricap.l, overflow: 'hidden', boxShadow: golge(palet, 'm') }}
            >
              <LinearGradient
                colors={koyu ? ['#1F3A28', '#18301F'] : ['#2B7A4B', '#3F9A63']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, padding: Bosluk.l }}
              >
                <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="restaurant" size={24} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Yazi varyant="baslik" style={{ color: '#FFFFFF', fontSize: 19, lineHeight: 24 }}>
                    {hazirSayisi > 0 ? `${hazirSayisi} tarif hemen pişer` : 'Bu dolapla ne pişer?'}
                  </Yazi>
                  <Yazi varyant="kucuk" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, lineHeight: 18 }}>
                    {birEksikSayisi > 0 ? `${birEksikSayisi} tarif de tek eksikle` : 'Birkaç ürün daha ekle, seçenekler artsın'}
                  </Yazi>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
              </LinearGradient>
            </Basilir>

            {/* Azalanlar → market */}
            {markettOlmayanAzalan.length > 0 ? (
              <Kart dolgu={Bosluk.m} style={{ marginHorizontal: Bosluk.l, flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: palet.amberYumusak, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="alert-circle" size={22} color={palet.amber} />
                </View>
                <View style={{ flex: 1 }}>
                  <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                    {markettOlmayanAzalan.length} ürün azalıyor
                  </Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
                    {markettOlmayanAzalan.map((k) => k.ad).join(', ')}
                  </Yazi>
                </View>
                <Buton
                  baslik="Markete ekle"
                  kucuk
                  varyant="yumusak"
                  onPress={() => {
                    markete(markettOlmayanAzalan.map((k) => ({ ad: k.ad, gram: null, kaynaklar: [] })));
                    tost(`${markettOlmayanAzalan.length} ürün market listesine eklendi`, {
                      ikon: 'cart',
                      eylem: { ad: 'Listeye git', calistir: () => router.push('/market') },
                    });
                  }}
                />
              </Kart>
            ) : null}

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
              <Cip baslik={`Tümü · ${kalemler.length}`} secili={yer === 'tum'} onPress={() => setYer('tum')} />
              {YERLER.map((y) => {
                const adet = kalemler.filter((k) => k.yer === y.key).length;
                return <Cip key={y.key} baslik={`${y.ad} · ${adet}`} ikon={y.ikon} secili={yer === y.key} onPress={() => setYer(y.key)} />;
              })}
            </ScrollView>

            {gruplar.map((g) => (
              <View key={g.key} style={{ gap: Bosluk.s, paddingHorizontal: Bosluk.l }}>
                {yer === 'tum' ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Ionicons name={g.ikon} size={15} color={palet.metinIkincil} />
                    <Yazi varyant="mini" renk="metinIkincil">
                      {g.ad.toLocaleUpperCase('tr')} · {g.kalemler.length}
                    </Yazi>
                  </View>
                ) : null}
                <Kart dolgu={0}>
                  {g.kalemler.map((k, i) => (
                    <KalemSatiri key={k.ad} k={k} simdiMs={simdiMs} ilk={i === 0} onPress={() => setSeciliAd(k.ad)} />
                  ))}
                </Kart>
              </View>
            ))}

            {gruplar.length === 0 ? (
              <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center', padding: Bosluk.xl }}>
                Burada henüz ürün yok.
              </Yazi>
            ) : null}

            <View style={{ paddingHorizontal: Bosluk.l }}>
              <Buton baslik="Ürün ekle" varyant="cizgili" ikon="add" onPress={() => setEkleAcik(true)} />
            </View>
          </>
        )}
      </ScrollView>

      <EkleSayfasi acik={ekleAcik} kapat={() => setEkleAcik(false)} mevcutlar={mevcutlar} onEkle={ekle} />
      <KalemSayfasi kalem={secili} kapat={() => setSeciliAd(null)} simdiMs={simdiMs} />
    </Ekran>
  );
}

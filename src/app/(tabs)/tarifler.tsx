import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';

import { BolumBasligi } from '@/components/BolumBasligi';
import { BosDurum } from '@/components/BosDurum';
import { DolapliTarifKarti } from '@/components/DolapliTarifKarti';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { AramaKutusu } from '@/components/ui/AramaKutusu';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { KATEGORI_GORSELLERI } from '@/data/gorseller';
import { KATEGORILER } from '@/data/tarifler';
import { useOneriler } from '@/hooks/use-oneriler';
import { useTema } from '@/hooks/use-tema';
import { tarifAra, type AramaFiltresi } from '@/lib/ara';
import { eslestir } from '@/lib/eslesme';
import { KOLEKSIYONLAR, NIYETLER } from '@/lib/listeler';
import { porsiyonMaliyeti } from '@/lib/maliyet';
import type { BeslenmeEtiketi, Kategori, Tarif } from '@/types/tarif';

type Siralama = 'onerilen' | 'hizli' | 'ekonomik' | 'kalori';

const SIRALAMALAR: Array<{ key: Siralama; ad: string; aciklama: string }> = [
  { key: 'onerilen', ad: 'Önerilen', aciklama: 'Saatine, dolabına ve zevkine göre' },
  { key: 'hizli', ad: 'En hızlı', aciklama: 'Toplam süresi en kısa olan başta' },
  { key: 'ekonomik', ad: 'En ekonomik', aciklama: 'Porsiyon maliyeti en düşük olan başta' },
  { key: 'kalori', ad: 'En hafif', aciklama: 'Kalorisi en düşük olan başta' },
];

const BESLENMELER: Array<{ key: BeslenmeEtiketi; ad: string }> = [
  { key: 'vejetaryen', ad: 'Vejetaryen' },
  { key: 'vegan', ad: 'Vegan' },
  { key: 'glutensiz', ad: 'Glutensiz' },
  { key: 'laktozsuz', ad: 'Laktozsuz' },
];

function KategoriKarosu({ k, adet, onPress }: { k: (typeof KATEGORILER)[number]; adet: number; onPress: () => void }) {
  const { palet } = useTema();
  const gorsel = KATEGORI_GORSELLERI[k.key];
  return (
    <Basilir
      onPress={onPress}
      accessibilityLabel={`${k.ad}, ${adet} tarif`}
      style={{ flex: 1, borderRadius: Yaricap.l, overflow: 'hidden', backgroundColor: palet.kartIkincil, boxShadow: golge(palet, 's') }}
    >
      <View style={{ aspectRatio: 1.45 }}>
        {gorsel != null ? <Image source={gorsel} contentFit="cover" style={{ width: '100%', height: '100%' }} transition={150} /> : null}
        <LinearGradient
          colors={['transparent', 'rgba(18,10,4,0.82)']}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 36, paddingHorizontal: Bosluk.m, paddingBottom: Bosluk.s + 2 }}
        >
          <Yazi varyant="altBaslik" style={{ color: '#FFFFFF' }} numberOfLines={1}>
            {k.ad}
          </Yazi>
          <Yazi varyant="kucuk" style={{ color: 'rgba(255,255,255,0.8)' }}>
            {adet} tarif
          </Yazi>
        </LinearGradient>
      </View>
    </Basilir>
  );
}

export default function Tarifler() {
  const { palet } = useTema();
  const router = useRouter();
  const { oneriler, tarifler, dolap, indeks } = useOneriler();

  const [sorgu, setSorgu] = useState('');
  const [maksSure, setMaksSure] = useState<number | null>(null);
  const [kolay, setKolay] = useState(false);
  const [beslenme, setBeslenme] = useState<BeslenmeEtiketi[]>([]);
  const [dolabaUygun, setDolabaUygun] = useState(false);
  const [kategori, setKategori] = useState<Kategori | null>(null);
  const [siralama, setSiralama] = useState<Siralama>('onerilen');
  const [siralamaAcik, setSiralamaAcik] = useState(false);

  const filtreAktif = maksSure != null || kolay || beslenme.length > 0 || dolabaUygun || kategori != null;
  const aramaModu = sorgu.trim().length > 0 || filtreAktif;

  const sonuclar = useMemo(() => {
    if (!aramaModu) return [];
    const filtre: AramaFiltresi = {
      maksSureDk: maksSure ?? undefined,
      zorluk: kolay ? 'kolay' : undefined,
      beslenme,
      kategori: kategori ?? undefined,
    };
    let liste = tarifAra(oneriler.map((o) => o.tarif), sorgu, filtre);
    if (dolabaUygun) {
      liste = liste
        .map((t) => ({ t, e: eslestir(t, indeks) }))
        .filter((x) => x.e.eksikler.length <= 2 && x.e.oran >= 0.5)
        .sort((a, b) => a.e.eksikler.length - b.e.eksikler.length || b.e.oran - a.e.oran)
        .map((x) => x.t);
    }
    const sure = (t: Tarif) => t.hazirlikDk + t.pisirmeDk;
    if (siralama === 'hizli') liste = [...liste].sort((a, b) => sure(a) - sure(b));
    else if (siralama === 'ekonomik') liste = [...liste].sort((a, b) => porsiyonMaliyeti(a) - porsiyonMaliyeti(b));
    else if (siralama === 'kalori') liste = [...liste].sort((a, b) => a.kaloriPerPorsiyon - b.kaloriPerPorsiyon);
    return liste;
  }, [aramaModu, oneriler, sorgu, maksSure, kolay, beslenme, kategori, dolabaUygun, indeks, siralama]);

  const kategoriSayilari = useMemo(() => {
    const m = new Map<Kategori, number>();
    for (const t of tarifler) m.set(t.kategori, (m.get(t.kategori) ?? 0) + 1);
    return m;
  }, [tarifler]);

  const temizle = () => {
    setSorgu('');
    setMaksSure(null);
    setKolay(false);
    setBeslenme([]);
    setDolabaUygun(false);
    setKategori(null);
  };
  const listeyeGit = (slug: string) => router.push({ pathname: '/liste/[slug]', params: { slug } });
  const beslenmeToggle = (b: BeslenmeEtiketi) => setBeslenme((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]));

  const ust = (
    <View style={{ gap: Bosluk.m, paddingBottom: Bosluk.m }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, paddingTop: Bosluk.m, gap: Bosluk.m }}>
        <View style={{ flex: 1 }}>
          <Yazi varyant="devBaslik" accessibilityRole="header">
            Tarifler
          </Yazi>
        </View>
        <IkonDugme ikon="bookmark-outline" etiket="Defterim" onPress={() => router.push('/defterim')} />
      </View>
      <View style={{ paddingHorizontal: Bosluk.l }}>
        <AramaKutusu deger={sorgu} onDegis={setSorgu} yerTutucu="Tarif ya da malzeme ara" />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
        {dolap.length > 0 ? (
          <Cip baslik="Dolabıma uygun" ikon="file-tray-full" secili={dolabaUygun} onPress={() => setDolabaUygun((v) => !v)} />
        ) : null}
        <Cip baslik="20 dk" ikon="flash" secili={maksSure === 20} onPress={() => setMaksSure((v) => (v === 20 ? null : 20))} />
        <Cip baslik="40 dk" secili={maksSure === 40} onPress={() => setMaksSure((v) => (v === 40 ? null : 40))} />
        <Cip baslik="Kolay" secili={kolay} onPress={() => setKolay((v) => !v)} />
        {BESLENMELER.map((b) => (
          <Cip key={b.key} baslik={b.ad} secili={beslenme.includes(b.key)} onPress={() => beslenmeToggle(b.key)} />
        ))}
      </ScrollView>

      {aramaModu ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
          <Yazi varyant="etiket" renk="metinIkincil" style={{ flex: 1 }}>
            {sonuclar.length} tarif{kategori ? ` · ${KATEGORILER.find((k) => k.key === kategori)?.ad}` : ''}
          </Yazi>
          <Basilir
            onPress={() => setSiralamaAcik(true)}
            accessibilityLabel={`Sıralama: ${SIRALAMALAR.find((s) => s.key === siralama)?.ad}`}
            hitSlop={8}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
          >
            <Ionicons name="swap-vertical" size={15} color={palet.birincil} />
            <Yazi varyant="etiket" renk="birincil" style={{ fontFamily: 'Inter_600SemiBold' }}>
              {SIRALAMALAR.find((s) => s.key === siralama)?.ad}
            </Yazi>
          </Basilir>
          <Basilir onPress={temizle} accessibilityLabel="Aramayı ve filtreleri temizle" hitSlop={8} style={{ paddingLeft: Bosluk.s }}>
            <Yazi varyant="etiket" renk="metinIkincil">
              Temizle
            </Yazi>
          </Basilir>
        </View>
      ) : (
        <View style={{ gap: Bosluk.xl, paddingTop: Bosluk.s }}>
          <View style={{ gap: Bosluk.m }}>
            <BolumBasligi baslik="Kategoriler" />
            <View style={{ paddingHorizontal: Bosluk.l, gap: Bosluk.m }}>
              {Array.from({ length: Math.ceil(KATEGORILER.length / 2) }, (_, i) => KATEGORILER.slice(i * 2, i * 2 + 2)).map((cift) => (
                <View key={cift[0].key} style={{ flexDirection: 'row', gap: Bosluk.m }}>
                  {cift.map((k) => (
                    <KategoriKarosu key={k.key} k={k} adet={kategoriSayilari.get(k.key) ?? 0} onPress={() => listeyeGit(k.key)} />
                  ))}
                  {cift.length === 1 ? (
                    <Basilir
                      onPress={() => listeyeGit('tum')}
                      accessibilityLabel={`Tüm tarifler, ${tarifler.length} tarif`}
                      style={{ flex: 1, borderRadius: Yaricap.l, backgroundColor: palet.birincilYumusak, alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    >
                      <Ionicons name="grid" size={24} color={palet.birincil} />
                      <Yazi varyant="altBaslik" renk="birincil">
                        Tüm tarifler
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil">
                        {tarifler.length} tarif
                      </Yazi>
                    </Basilir>
                  ) : null}
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: Bosluk.m }}>
            <BolumBasligi baslik="İhtiyaca göre" />
            <View style={{ paddingHorizontal: Bosluk.l }}>
              <Kart dolgu={0}>
                {[...NIYETLER, { slug: 'mevsim', baslik: 'Mevsiminde', aciklama: 'Bu ay en taze ve en uygun olanlarla', ikon: 'sunny' as const }].map((n, i) => (
                  <Basilir
                    key={n.slug}
                    onPress={() => listeyeGit(n.slug)}
                    accessibilityLabel={`${n.baslik}: ${n.aciklama}`}
                    olcek={0.99}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Bosluk.m,
                      paddingVertical: Bosluk.m,
                      paddingHorizontal: Bosluk.l,
                      borderTopWidth: i === 0 ? 0 : 1,
                      borderTopColor: palet.cizgi,
                    }}
                  >
                    <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: palet.birincilYumusak, alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name={n.ikon} size={19} color={palet.birincil} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                        {n.baslik}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
                        {n.aciklama}
                      </Yazi>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={palet.metinSoluk} />
                  </Basilir>
                ))}
              </Kart>
            </View>
          </View>

          <View style={{ gap: Bosluk.m }}>
            <BolumBasligi baslik="Koleksiyonlar" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s, paddingHorizontal: Bosluk.l }}>
              {[...KOLEKSIYONLAR, { slug: 'yoresel', baslik: 'Yöresel', ikon: 'map' as const }, { slug: 'dunya', baslik: 'Dünya Mutfağı', ikon: 'earth' as const }].map((k) => (
                <Cip key={k.slug} baslik={k.baslik} ikon={k.ikon} onPress={() => listeyeGit(k.slug)} />
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <Ekran>
      <FlatList
        data={sonuclar}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: Bosluk.l }}>
            <DolapliTarifKarti tarif={item} indeks={indeks} hepGoster={dolabaUygun} />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: Bosluk.m }} />}
        ListHeaderComponent={ust}
        ListEmptyComponent={
          aramaModu ? (
            <BosDurum ikon="search-outline" baslik="Sonuç bulunamadı" aciklama="Farklı bir kelime dene ya da filtreleri gevşet.">
              <Buton baslik="Filtreleri temizle" varyant="yumusak" onPress={temizle} />
            </BosDurum>
          ) : null
        }
        contentContainerStyle={{ paddingBottom: Bosluk.xxl }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        windowSize={7}
      />

      <AltSayfa acik={siralamaAcik} kapat={() => setSiralamaAcik(false)} baslik="Sırala">
        <View style={{ gap: Bosluk.s, paddingBottom: Bosluk.s }}>
          {SIRALAMALAR.map((s) => {
            const secili = s.key === siralama;
            return (
              <Basilir
                key={s.key}
                onPress={() => {
                  setSiralama(s.key);
                  setSiralamaAcik(false);
                }}
                accessibilityLabel={s.ad}
                accessibilityState={{ selected: secili }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: Bosluk.m,
                  padding: Bosluk.m,
                  borderRadius: Yaricap.m,
                  backgroundColor: secili ? palet.birincilYumusak : palet.kart,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Yazi varyant="altBaslik" renk={secili ? 'birincil' : 'metin'}>
                    {s.ad}
                  </Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil">
                    {s.aciklama}
                  </Yazi>
                </View>
                {secili ? <Ionicons name="checkmark-circle" size={22} color={palet.birincil} /> : null}
              </Basilir>
            );
          })}
        </View>
      </AltSayfa>
    </Ekran>
  );
}

import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Share, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BosDurum } from '@/components/BosDurum';
import { PlanaEkleSayfasi } from '@/components/PlanaEkleSayfasi';
import { Ray } from '@/components/Ray';
import { Kapak, KaydetDugmesi, MiniTarifKarti, sureYazi, zorlukYazi } from '@/components/TarifKarti';
import { Adimlayici } from '@/components/ui/Adimlayici';
import { Basilir } from '@/components/ui/Basilir';
import { Buton, type IkonAdi } from '@/components/ui/Buton';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Rozet } from '@/components/ui/Rozet';
import { Segment } from '@/components/ui/Segment';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { kategoriAdi, tarifBul } from '@/data/tarifler';
import { useTarifler } from '@/hooks/use-tarifler';
import { useTema } from '@/hooks/use-tema';
import { tarifEngelleri } from '@/lib/alerji';
import { alisverisPlani, listeyleBirlikteDolap } from '@/lib/alisveris-motoru';
import { benzerTarifler } from '@/lib/benzer';
import { dolapIndeksi, eslestir, type MalzemeDurumu } from '@/lib/eslesme';
import { maliyetYazi, porsiyonMaliyeti } from '@/lib/maliyet';
import { varsayilanPorsiyon } from '@/lib/menu-oner';
import { cevir, miktarYazi, porsiyonla } from '@/lib/olcu-motoru';
import { adAnahtari } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useAyarlar } from '@/stores/ayarlar';
import { useDolap } from '@/stores/dolap';
import { pisirmeSayisi, useGecmis } from '@/stores/gecmis';
import { useSonBakilanlar } from '@/stores/son-bakilanlar';
import { tost } from '@/stores/tost';
import type { BeslenmeEtiketi } from '@/types/tarif';

type Sekme = 'malzeme' | 'yapilis';
type Olcu = 'olcu' | 'gram';

const BESLENME_ADI: Record<BeslenmeEtiketi, string> = {
  vegan: 'Vegan',
  vejetaryen: 'Vejetaryen',
  glutensiz: 'Glutensiz',
  laktozsuz: 'Laktozsuz',
  'diyabetik-dostu': 'Diyabetik dostu',
};

function OzetSeridi({ ogeler }: { ogeler: Array<{ ikon: IkonAdi; deger: string; etiket: string }> }) {
  const { palet } = useTema();
  return (
    <Kart dolgu={0} style={{ flexDirection: 'row', paddingVertical: Bosluk.m }}>
      {ogeler.map((o, i) => (
        <View
          key={o.etiket}
          accessible
          accessibilityLabel={`${o.etiket}: ${o.deger}`}
          style={{ flex: 1, alignItems: 'center', gap: 2, borderLeftWidth: i === 0 ? 0 : 1, borderLeftColor: palet.cizgi, paddingHorizontal: 2 }}
        >
          <Ionicons name={o.ikon} size={19} color={palet.birincil} />
          <Yazi varyant="altBaslik" style={{ fontSize: 15 }} numberOfLines={1} adjustsFontSizeToFit>
            {o.deger}
          </Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
            {o.etiket}
          </Yazi>
        </View>
      ))}
    </Kart>
  );
}

/** Malzeme satırının solundaki dolap durumu işareti. */
function DurumIsareti({ durum, elle }: { durum: MalzemeDurumu; elle: boolean }) {
  const { palet } = useTema();
  const ortak = { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' } as const;
  if (elle || durum === 'var') {
    return (
      <View style={{ ...ortak, backgroundColor: palet.ikincil }}>
        <Ionicons name="checkmark" size={15} color={palet.kart} />
      </View>
    );
  }
  if (durum === 'hep-var') {
    return (
      <View style={{ ...ortak, backgroundColor: palet.kartIkincil }}>
        <Ionicons name="checkmark" size={15} color={palet.metinIkincil} />
      </View>
    );
  }
  if (durum === 'ikame') {
    return (
      <View style={{ ...ortak, backgroundColor: palet.maviYumusak }}>
        <Ionicons name="swap-horizontal" size={14} color={palet.mavi} />
      </View>
    );
  }
  if (durum === 'yetersiz') {
    return (
      <View style={{ ...ortak, backgroundColor: palet.amberYumusak }}>
        <Ionicons name="remove" size={15} color={palet.amber} />
      </View>
    );
  }
  return <View style={{ ...ortak, borderWidth: 2, borderColor: palet.metinSoluk }} />;
}

export default function TarifDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tarif = tarifBul(id ?? '');
  const { palet } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tumTarifler = useTarifler();
  const sonBakilanaEkle = useSonBakilanlar((s) => s.ekle);
  const kisi = useAyarlar((s) => s.kisiSayisi);
  const dolap = useDolap((s) => s.kalemler);
  const liste = useAlisveris((s) => s.kalemler);
  const listeyeEkle = useAlisveris((s) => s.topluEkle);
  const pisirilenler = useGecmis((s) => s.pisirilenler);

  const [porsiyon, setPorsiyon] = useState(() => (tarif ? varsayilanPorsiyon(tarif, kisi) : 4));
  const [olcu, setOlcu] = useState<Olcu>('olcu');
  const [elleVar, setElleVar] = useState<Set<string>>(new Set());
  const [sekme, setSekme] = useState<Sekme>('malzeme');
  const [planAcik, setPlanAcik] = useState(false);

  useEffect(() => {
    if (tarif) sonBakilanaEkle(tarif.id);
  }, [tarif, sonBakilanaEkle]);

  const maliyet = useMemo(() => (tarif ? porsiyonMaliyeti(tarif) : 0), [tarif]);
  const benzerler = useMemo(() => (tarif ? benzerTarifler(tarif, tumTarifler) : []), [tarif, tumTarifler]);
  const eslesme = useMemo(() => (tarif ? eslestir(tarif, dolapIndeksi(dolap), porsiyon) : null), [tarif, dolap, porsiyon]);

  // Eksikler: dolap + listede bekleyenler düşülür; "bende var" diye işaretlenenler çıkarılır.
  const eksikler = useMemo(() => {
    if (!tarif) return [];
    const sanal = listeyleBirlikteDolap(dolap, liste, Date.now());
    return alisverisPlani([{ tarif, porsiyon }], sanal).alinacak.filter((k) => !elleVar.has(k.ad));
  }, [tarif, porsiyon, dolap, liste, elleVar]);

  const yiyemedikleri = useAyarlar((s) => s.yiyemedikleri);
  const kacinmaGruplari = useAyarlar((s) => s.kacinmaGruplari);
  const alerjiFiltresiAcik = useAyarlar((s) => s.alerjiFiltresiAcik);
  const engeller = useMemo(
    () => (tarif && alerjiFiltresiAcik ? tarifEngelleri(tarif, { yiyemedikleri, kacinmaGruplari, alerjiFiltresiAcik }) : []),
    [tarif, yiyemedikleri, kacinmaGruplari, alerjiFiltresiAcik],
  );

  if (!tarif || !eslesme) {
    return (
      <Ekran>
        <BosDurum ikon="help-circle-outline" baslik="Tarif bulunamadı" aciklama="Bu tarif kaldırılmış olabilir.">
          <Buton baslik="Ana sayfaya dön" varyant="yumusak" onPress={() => router.replace('/')} />
        </BosDurum>
      </Ekran>
    );
  }

  const sure = tarif.hazirlikDk + tarif.pisirmeDk;
  const durumlar = new Map(eslesme.satirlar.map((s) => [s.ad, s]));
  const kacKez = pisirmeSayisi(pisirilenler, tarif.id);
  const dolapKullaniliyor = dolap.length > 0;
  const kritikEksikler = eslesme.eksikler.filter((a) => !elleVar.has(a));
  const hazir = kritikEksikler.length === 0;

  const satirYazi = (i: number): string => {
    const m = tarif.malzemeler[i];
    const miktar = porsiyonla(m.miktar, tarif.porsiyon, porsiyon);
    if (olcu === 'gram') {
      const donusum = cevir(miktar, m.birim, 'gram', m.ad);
      if (donusum) return miktarYazi(donusum.miktar, donusum.birim);
    }
    return miktarYazi(miktar, m.birim);
  };

  const gruplar = [...new Set(tarif.malzemeler.map((m) => m.grup ?? 'Malzemeler'))];

  const eksikleriEkle = () => {
    if (eksikler.length === 0) return;
    listeyeEkle(eksikler);
    tost(`${eksikler.length} ürün market listesine eklendi`, {
      ikon: 'cart',
      eylem: { ad: 'Listeye git', calistir: () => router.push('/market') },
    });
  };

  const pisir = () => router.push({ pathname: '/pisirme/[id]', params: { id: tarif.id, porsiyon: String(porsiyon) } });

  const durumOzeti = hazir
    ? eslesme.ikameler.length > 0
      ? `${eslesme.ikameler[0].istenen} yerine ${eslesme.ikameler[0].eldeki} kullanabilirsin`
      : eslesme.yetersizler.length > 0
        ? `${eslesme.yetersizler.join(', ')} az kalmış olabilir`
        : 'Ana malzemelerin hepsi elinde'
    : kritikEksikler.join(', ');

  return (
    <Ekran ustBosluk={false}>
      <ScrollView contentContainerStyle={{ paddingBottom: 112 + insets.bottom }} showsVerticalScrollIndicator={false}>
        <Kapak
          tarif={tarif}
          oran={4 / 3}
          yaricap={0}
          ust={
            <View style={{ position: 'absolute', top: insets.top + Bosluk.s, left: Bosluk.l, right: Bosluk.l, flexDirection: 'row', justifyContent: 'space-between' }}>
              <IkonDugme ikon="chevron-back" etiket="Geri dön" varyant="kart" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
              <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
                <IkonDugme
                  ikon="share-outline"
                  etiket="Paylaş"
                  varyant="kart"
                  onPress={() => Share.share({ message: `${tarif.baslik} — Tencere uygulamasında: tencere://tarif/${tarif.id}` }).catch(() => {})}
                />
                <KaydetDugmesi tarifId={tarif.id} boy={42} />
              </View>
            </View>
          }
        />

        <View
          style={{
            marginTop: -Yaricap.xl,
            borderTopLeftRadius: Yaricap.xl,
            borderTopRightRadius: Yaricap.xl,
            backgroundColor: palet.zemin,
            paddingTop: Bosluk.xl,
            paddingHorizontal: Bosluk.l,
            gap: Bosluk.l,
          }}
        >
          <View style={{ gap: Bosluk.s }}>
            <Yazi varyant="vitrin" accessibilityRole="header" style={{ fontSize: 30, lineHeight: 36 }}>
              {tarif.baslik}
            </Yazi>
            <Yazi varyant="govde" renk="metinIkincil">
              {tarif.altBaslik}
            </Yazi>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingTop: 2 }}>
              <Rozet metin={kategoriAdi(tarif.kategori)} />
              {tarif.beslenmeEtiketleri.map((b) => (
                <Rozet key={b} metin={BESLENME_ADI[b]} ton="ikincil" ikon="leaf" />
              ))}
              {kacKez > 0 ? <Rozet metin={`${kacKez} kez pişirdin`} ton="birincil" ikon="flame" /> : null}
            </View>
          </View>

          <OzetSeridi
            ogeler={[
              { ikon: 'time-outline', deger: sureYazi(sure), etiket: `${tarif.hazirlikDk} dk hazırlık` },
              { ikon: 'speedometer-outline', deger: zorlukYazi(tarif.zorluk), etiket: 'zorluk' },
              { ikon: 'flame-outline', deger: `${tarif.kaloriPerPorsiyon}`, etiket: 'kcal/porsiyon' },
              { ikon: 'wallet-outline', deger: maliyetYazi(maliyet), etiket: 'porsiyon' },
            ]}
          />

          {engeller.length > 0 ? (
            <View accessibilityRole="alert" style={{ backgroundColor: palet.hataYumusak, borderRadius: Yaricap.m, padding: Bosluk.m, flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
              <Ionicons name="warning" size={22} color={palet.hata} />
              <Yazi varyant="etiket" renk="hata" style={{ flex: 1 }}>
                Bu tarif yiyemediklerinden {engeller.join(', ')} içeriyor.
              </Yazi>
            </View>
          ) : null}

          {dolapKullaniliyor ? (
            <View
              style={{
                backgroundColor: hazir ? palet.ikincilYumusak : palet.amberYumusak,
                borderRadius: Yaricap.m,
                padding: Bosluk.m,
                flexDirection: 'row',
                alignItems: 'center',
                gap: Bosluk.m,
              }}
            >
              <Ionicons name={hazir ? 'checkmark-circle' : 'cart'} size={24} color={hazir ? palet.ikincil : palet.amber} />
              <View style={{ flex: 1 }}>
                <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                  {hazir ? 'Dolabınla pişirebilirsin' : `${kritikEksikler.length} malzeme eksik`}
                </Yazi>
                <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={2}>
                  {durumOzeti}
                </Yazi>
              </View>
            </View>
          ) : null}

          <Segment
            secenekler={[
              { key: 'malzeme', ad: `Malzemeler · ${tarif.malzemeler.length}` },
              { key: 'yapilis', ad: `Yapılış · ${tarif.adimlar.length} adım` },
            ]}
            secili={sekme}
            onSec={setSekme}
          />

          {sekme === 'malzeme' ? (
            <View style={{ gap: Bosluk.m }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                <Adimlayici
                  deger={`${porsiyon}`}
                  altYazi="kişilik"
                  onAzalt={() => setPorsiyon((p) => Math.max(1, p - 1))}
                  onArtir={() => setPorsiyon((p) => Math.min(24, p + 1))}
                  azaltEtiket="Porsiyonu azalt"
                  artirEtiket="Porsiyonu artır"
                  azaltPasif={porsiyon <= 1}
                />
                <View style={{ flex: 1 }} />
                <View style={{ width: 150 }}>
                  <Segment
                    secenekler={[
                      { key: 'olcu', ad: 'Ölçü' },
                      { key: 'gram', ad: 'Gram' },
                    ]}
                    secili={olcu}
                    onSec={setOlcu}
                  />
                </View>
              </View>

              {gruplar.map((grup) => (
                <View key={grup} style={{ gap: Bosluk.s }}>
                  {gruplar.length > 1 ? (
                    <Yazi varyant="mini" renk="metinIkincil" style={{ paddingTop: Bosluk.xs }}>
                      {grup.toLocaleUpperCase('tr')}
                    </Yazi>
                  ) : null}
                  <Kart dolgu={0}>
                    {tarif.malzemeler.map((m, i) => {
                      if ((m.grup ?? 'Malzemeler') !== grup) return null;
                      const ad = adAnahtari(m.ad);
                      const s = durumlar.get(ad);
                      const durum: MalzemeDurumu = s?.durum ?? 'yok';
                      const elle = elleVar.has(ad);
                      const ilk = tarif.malzemeler.findIndex((x) => (x.grup ?? 'Malzemeler') === grup) === i;
                      const dolapNotu =
                        !elle && durum === 'ikame'
                          ? `Dolabında ${s?.ikame} var, onunla olur`
                          : !elle && durum === 'yetersiz'
                            ? 'Dolabındaki miktar yetmeyebilir'
                            : null;
                      const altNot = dolapNotu ?? m.not;
                      return (
                        <Basilir
                          key={i}
                          olcek={0.995}
                          onPress={() => {
                            if (durum === 'var' || durum === 'hep-var') return;
                            setElleVar((eski) => {
                              const yeni = new Set(eski);
                              if (yeni.has(ad)) yeni.delete(ad);
                              else yeni.add(ad);
                              return yeni;
                            });
                          }}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: elle || durum === 'var' || durum === 'hep-var' }}
                          accessibilityLabel={`${satirYazi(i)} ${m.ad}`}
                          accessibilityHint={durum === 'yok' ? 'Evde varsa işaretle' : undefined}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: Bosluk.m,
                            minHeight: 52,
                            paddingVertical: Bosluk.s,
                            paddingHorizontal: Bosluk.m,
                            borderTopWidth: ilk ? 0 : 1,
                            borderTopColor: palet.cizgi,
                          }}
                        >
                          <DurumIsareti durum={durum} elle={elle} />
                          <View style={{ flex: 1 }}>
                            <Yazi varyant="govde">
                              <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                                {satirYazi(i)}
                              </Yazi>{' '}
                              {m.ad}
                            </Yazi>
                            {altNot ? (
                              <Yazi varyant="kucuk" renk={dolapNotu ? (durum === 'ikame' ? 'mavi' : 'amber') : 'metinIkincil'}>
                                {altNot}
                              </Yazi>
                            ) : null}
                          </View>
                        </Basilir>
                      );
                    })}
                  </Kart>
                </View>
              ))}

              <Yazi varyant="kucuk" renk="metinIkincil">
                {dolapKullaniliyor
                  ? 'Yeşil işaretliler dolabında. Evde olup dolaba eklemediklerine dokunarak işaretleyebilirsin.'
                  : 'Evde olanlara dokunarak işaretle; kalanlar tek dokunuşla market listene gitsin.'}
              </Yazi>

              <Buton
                baslik={eksikler.length === 0 ? 'Market listesine eklenecek eksik yok' : `${eksikler.length} eksiği market listesine ekle`}
                varyant="yumusak"
                ikon={eksikler.length === 0 ? 'checkmark' : 'cart'}
                onPress={eksikleriEkle}
                disabled={eksikler.length === 0}
              />
            </View>
          ) : (
            <View style={{ gap: Bosluk.m }}>
              {tarif.adimlar.map((a, i) => (
                <Kart key={i} dolgu={Bosluk.m} style={{ flexDirection: 'row', gap: Bosluk.m }}>
                  <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: palet.birincilYumusak, alignItems: 'center', justifyContent: 'center' }}>
                    <Yazi varyant="etiket" renk="birincil" style={{ fontFamily: 'Inter_600SemiBold' }}>
                      {i + 1}
                    </Yazi>
                  </View>
                  <View style={{ flex: 1, gap: Bosluk.xs }}>
                    <Yazi varyant="altBaslik">{a.baslik}</Yazi>
                    <Yazi varyant="govde" renk="metinIkincil">
                      {a.aciklama}
                    </Yazi>
                    {a.sureSn ? (
                      <View style={{ flexDirection: 'row', paddingTop: 2 }}>
                        <Rozet
                          metin={`${a.sureSn >= 3600 ? `${Math.round(a.sureSn / 360) / 10} sa` : `${Math.round(a.sureSn / 60)} dk`}${a.beklemeAdimi ? ' · bekleme' : ''}`}
                          ton="birincil"
                          ikon="timer-outline"
                        />
                      </View>
                    ) : null}
                  </View>
                </Kart>
              ))}

              {tarif.pufNoktasi ? (
                <View style={{ backgroundColor: palet.amberYumusak, borderRadius: Yaricap.m, padding: Bosluk.l, gap: Bosluk.xs }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Ionicons name="bulb" size={16} color={palet.amber} />
                    <Yazi varyant="etiket" renk="amber" style={{ fontFamily: 'Inter_600SemiBold' }}>
                      Püf noktası
                    </Yazi>
                  </View>
                  <Yazi varyant="govde">{tarif.pufNoktasi}</Yazi>
                </View>
              ) : null}
            </View>
          )}
        </View>

        {benzerler.length > 0 ? (
          <View style={{ paddingTop: Bosluk.xl }}>
            <Ray baslik="Bunları da sevebilirsin">
              {benzerler.map((t) => (
                <MiniTarifKarti key={t.id} tarif={t} />
              ))}
            </Ray>
          </View>
        ) : null}
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingHorizontal: Bosluk.l,
          paddingTop: Bosluk.m,
          paddingBottom: insets.bottom + Bosluk.m,
          backgroundColor: palet.zemin,
          boxShadow: golge(palet, 'm'),
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.s }}>
          <IkonDugme ikon="calendar-outline" etiket="Plana ekle" varyant="yumusak" boy={56} onPress={() => setPlanAcik(true)} />
          <Buton baslik="Pişirmeye başla" ikon="flame" buyuk style={{ flex: 1 }} onPress={pisir} />
        </View>
      </View>

      <PlanaEkleSayfasi tarif={tarif} acik={planAcik} kapat={() => setPlanAcik(false)} />
    </Ekran>
  );
}

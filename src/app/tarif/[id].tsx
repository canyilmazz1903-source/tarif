import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Share, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BosDurum } from '@/components/BosDurum';
import { Kapak, KaydetDugmesi, MiniTarifKarti, zorlukYazi } from '@/components/TarifKarti';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { Rozet } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, DokunmaHedefi, Yaricap } from '@/constants/theme';
import { kategoriAdi, tarifBul } from '@/data/tarifler';
import { useTarifler } from '@/hooks/use-tarifler';
import { useTema } from '@/hooks/use-tema';
import { tarifEngelleri } from '@/lib/alerji';
import { benzerTarifler } from '@/lib/benzer';
import { useAyarlar } from '@/stores/ayarlar';
import { maliyetYazi, porsiyonMaliyeti } from '@/lib/maliyet';
import { cevir, miktarYazi, porsiyonla } from '@/lib/olcu-motoru';
import { useAlisveris } from '@/stores/alisveris';
import { useSonBakilanlar } from '@/stores/son-bakilanlar';

type Sekme = 'malzeme' | 'yapilis';

/** Kapak görselinin üzerinde yüzen yuvarlak düğme (geri, paylaş). */
function YuzenDugme({
  ikon,
  etiket,
  onPress,
}: {
  ikon: keyof typeof Ionicons.glyphMap;
  etiket: string;
  onPress: () => void;
}) {
  const { palet } = useTema();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiket}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => ({
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: palet.kart,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.8 : 0.96,
      })}
    >
      <Ionicons name={ikon} size={22} color={palet.metin} />
    </Pressable>
  );
}

/** Rozet yığını yerine tek bakışta okunan 4 sütunlu özet şeridi. */
function OzetSeridi({
  ogeler,
}: {
  ogeler: Array<{
    ikon: keyof typeof Ionicons.glyphMap;
    deger: string;
    etiket: string;
  }>;
}) {
  const { palet } = useTema();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: palet.kart,
        borderRadius: Yaricap.m,
        borderWidth: 1,
        borderColor: palet.cizgi,
        paddingVertical: Bosluk.m,
      }}
    >
      {ogeler.map((o, i) => (
        <View
          key={o.etiket}
          accessible
          accessibilityLabel={`${o.etiket}: ${o.deger}`}
          style={{
            flex: 1,
            alignItems: 'center',
            gap: 2,
            borderLeftWidth: i === 0 ? 0 : 1,
            borderLeftColor: palet.cizgi,
          }}
        >
          <Ionicons name={o.ikon} size={20} color={palet.birincil} />
          <Yazi varyant="altBaslik" style={{ fontSize: 15 }} numberOfLines={1} adjustsFontSizeToFit>
            {o.deger}
          </Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil">
            {o.etiket}
          </Yazi>
        </View>
      ))}
    </View>
  );
}

/** Malzemeler / Yapılış sekme seçici — uzun tariflerde kaydırmayı yarıya indirir. */
function SekmeSecici({
  secili,
  onSec,
  adimSayisi,
}: {
  secili: Sekme;
  onSec: (s: Sekme) => void;
  adimSayisi: number;
}) {
  const { palet } = useTema();
  const sekmeler: Array<{ key: Sekme; ad: string }> = [
    { key: 'malzeme', ad: 'Malzemeler' },
    { key: 'yapilis', ad: `Yapılış · ${adimSayisi} adım` },
  ];
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        backgroundColor: palet.kartIkincil,
        borderRadius: Yaricap.m,
        padding: 4,
      }}
    >
      {sekmeler.map((s) => {
        const aktif = s.key === secili;
        return (
          <Pressable
            key={s.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: aktif }}
            onPress={() => onSec(s.key)}
            style={{
              flex: 1,
              minHeight: DokunmaHedefi - 4,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: Yaricap.s,
              backgroundColor: aktif ? palet.kart : 'transparent',
            }}
          >
            <Yazi
              varyant="etiket"
              style={{
                fontFamily: aktif ? 'Inter_600SemiBold' : 'Inter_500Medium',
                color: aktif ? palet.metin : palet.metinIkincil,
              }}
            >
              {s.ad}
            </Yazi>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TarifDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tarif = tarifBul(id ?? '');
  const { palet } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const alisveris = useAlisveris();
  const tumTarifler = useTarifler();
  const sonBakilanaEkle = useSonBakilanlar((s) => s.ekle);

  const [porsiyon, setPorsiyon] = useState(tarif?.porsiyon ?? 4);
  const [gramModu, setGramModu] = useState(false);
  const [isaretliler, setIsaretliler] = useState<Set<number>>(new Set());
  const [sekme, setSekme] = useState<Sekme>('malzeme');

  useEffect(() => {
    if (tarif) sonBakilanaEkle(tarif.id);
  }, [tarif, sonBakilanaEkle]);

  const maliyet = useMemo(() => (tarif ? porsiyonMaliyeti(tarif) : 0), [tarif]);
  const benzerler = useMemo(() => (tarif ? benzerTarifler(tarif, tumTarifler) : []), [tarif, tumTarifler]);

  // Doğrudan link/paylaşımla açılan tarif gizlenmez; kırmızı uyarı bandı gösterilir.
  const yiyemedikleri = useAyarlar((s) => s.yiyemedikleri);
  const kacinmaGruplari = useAyarlar((s) => s.kacinmaGruplari);
  const alerjiFiltresiAcik = useAyarlar((s) => s.alerjiFiltresiAcik);
  const engeller = useMemo(
    () =>
      tarif && alerjiFiltresiAcik
        ? tarifEngelleri(tarif, {
            yiyemedikleri,
            kacinmaGruplari,
            alerjiFiltresiAcik,
          })
        : [],
    [tarif, yiyemedikleri, kacinmaGruplari, alerjiFiltresiAcik],
  );

  if (!tarif) {
    return (
      <Ekran>
        <BosDurum emoji="🤔" baslik="Tarif bulunamadı" aciklama="Bu tarif kaldırılmış olabilir." />
      </Ekran>
    );
  }

  const sure = tarif.hazirlikDk + tarif.pisirmeDk;

  const satirYazi = (i: number): string => {
    const m = tarif.malzemeler[i];
    const miktar = porsiyonla(m.miktar, tarif.porsiyon, porsiyon);
    if (gramModu) {
      const donusum = cevir(miktar, m.birim, 'gram', m.ad);
      if (donusum) return miktarYazi(donusum.miktar, donusum.birim);
    }
    return miktarYazi(miktar, m.birim);
  };

  const gruplar = [...new Set(tarif.malzemeler.map((m) => m.grup ?? 'Malzemeler'))];

  const eksikleriListeyeEkle = () => {
    const eksikler = tarif.malzemeler
      .map((m, i) => ({ m, i }))
      .filter(({ i }) => !isaretliler.has(i))
      .map(({ m }) => ({
        ad: m.ad,
        miktar: porsiyonla(m.miktar, tarif.porsiyon, porsiyon),
        birim: m.birim,
        kaynakTarifId: tarif.id,
      }));
    alisveris.topluEkle(eksikler);
    router.push('/alisveris');
  };

  const eksikSayisi = tarif.malzemeler.length - isaretliler.size;

  return (
    <Ekran ustBosluk={false}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {/* Kenardan kenara kapak + yüzen düğmeler */}
        <Kapak
          tarif={tarif}
          oran={3 / 2}
          yaricap={0}
          ust={
            <View
              style={{
                position: 'absolute',
                top: insets.top + Bosluk.s,
                left: Bosluk.l,
                right: Bosluk.l,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <YuzenDugme ikon="chevron-back" etiket="Geri dön" onPress={() => router.back()} />
              <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
                <YuzenDugme
                  ikon="share-outline"
                  etiket="Paylaş"
                  onPress={() =>
                    Share.share({
                      message: `${tarif.baslik} — Tencere uygulamasında: tencere://tarif/${tarif.id}`,
                    })
                  }
                />
                <KaydetDugmesi tarifId={tarif.id} boy={40} />
              </View>
            </View>
          }
        />

        {/* İçerik, kapağın üzerine hafifçe biner */}
        <View
          style={{
            marginTop: -Bosluk.xl,
            borderTopLeftRadius: Yaricap.l + 4,
            borderTopRightRadius: Yaricap.l + 4,
            backgroundColor: palet.zemin,
            paddingTop: Bosluk.xl,
            paddingHorizontal: Bosluk.l,
            gap: Bosluk.l,
          }}
        >
          <View style={{ gap: Bosluk.s }}>
            <Yazi varyant="devBaslik">{tarif.baslik}</Yazi>
            <Yazi varyant="govde" renk="metinIkincil">
              {tarif.altBaslik}
            </Yazi>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
              {tarif.editorOnayli ? <Rozet metin="Editör Onaylı ✓" ton="ikincil" /> : null}
              <Rozet metin={kategoriAdi(tarif.kategori)} />
              {tarif.beslenmeEtiketleri.map((b) => (
                <Rozet key={b} metin={b} ton="ikincil" />
              ))}
            </View>
          </View>

          <OzetSeridi
            ogeler={[
              {
                ikon: 'time-outline',
                deger: `${sure} dk`,
                etiket: `${tarif.hazirlikDk}+${tarif.pisirmeDk} dk`,
              },
              {
                ikon: 'speedometer-outline',
                deger: zorlukYazi(tarif.zorluk),
                etiket: 'Zorluk',
              },
              {
                ikon: 'flame-outline',
                deger: `${tarif.kaloriPerPorsiyon}`,
                etiket: 'kcal/porsiyon',
              },
              {
                ikon: 'wallet-outline',
                deger: maliyetYazi(maliyet),
                etiket: 'porsiyon',
              },
            ]}
          />

          {engeller.length > 0 ? (
            <View
              accessibilityRole="alert"
              style={{
                backgroundColor: palet.hata,
                borderRadius: Yaricap.m,
                padding: Bosluk.l,
                flexDirection: 'row',
                alignItems: 'center',
                gap: Bosluk.m,
              }}
            >
              <Ionicons name="warning" size={22} color="#FFFFFF" />
              <Yazi varyant="etiket" style={{ color: '#FFFFFF', flex: 1 }}>
                Bu tarif yiyemediklerinden {engeller.join(', ')} içeriyor.
              </Yazi>
            </View>
          ) : null}

          <SekmeSecici secili={sekme} onSec={setSekme} adimSayisi={tarif.adimlar.length} />

          {sekme === 'malzeme' ? (
            <View style={{ gap: Bosluk.m }}>
              {/* Porsiyon + ölçü değiştirici */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: palet.kart,
                  borderRadius: Yaricap.m,
                  borderWidth: 1,
                  borderColor: palet.cizgi,
                  padding: Bosluk.m,
                  gap: Bosluk.m,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: Bosluk.m,
                    flex: 1,
                  }}
                >
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Porsiyonu azalt"
                    onPress={() => setPorsiyon((p) => Math.max(1, p - 1))}
                    style={{
                      width: DokunmaHedefi,
                      height: DokunmaHedefi,
                      borderRadius: Yaricap.s,
                      backgroundColor: palet.kartIkincil,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="remove" size={22} color={palet.metin} />
                  </Pressable>
                  <View style={{ alignItems: 'center' }}>
                    <Yazi varyant="altBaslik">{porsiyon}</Yazi>
                    <Yazi varyant="kucuk" renk="metinIkincil">
                      porsiyon
                    </Yazi>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Porsiyonu artır"
                    onPress={() => setPorsiyon((p) => Math.min(24, p + 1))}
                    style={{
                      width: DokunmaHedefi,
                      height: DokunmaHedefi,
                      borderRadius: Yaricap.s,
                      backgroundColor: palet.kartIkincil,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="add" size={22} color={palet.metin} />
                  </Pressable>
                </View>
                <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
                  <Cip baslik="Ölçü" secili={!gramModu} onPress={() => setGramModu(false)} />
                  <Cip baslik="Gram" secili={gramModu} onPress={() => setGramModu(true)} />
                </View>
              </View>

              <Yazi varyant="kucuk" renk="metinIkincil">
                Evde olanları işaretle — kalanlar tek dokunuşla alışveriş listesine gider.
              </Yazi>

              {gruplar.map((grup) => (
                <View key={grup} style={{ gap: Bosluk.s }}>
                  {gruplar.length > 1 ? (
                    <Yazi varyant="etiket" renk="metinIkincil">
                      {grup}
                    </Yazi>
                  ) : null}
                  {tarif.malzemeler.map((m, i) => {
                    if ((m.grup ?? 'Malzemeler') !== grup) return null;
                    const isaretli = isaretliler.has(i);
                    return (
                      <Pressable
                        key={i}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: isaretli }}
                        accessibilityLabel={`${satirYazi(i)} ${m.ad}`}
                        onPress={() =>
                          setIsaretliler((s) => {
                            const yeni = new Set(s);
                            if (yeni.has(i)) yeni.delete(i);
                            else yeni.add(i);
                            return yeni;
                          })
                        }
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: Bosluk.m,
                          minHeight: DokunmaHedefi,
                          backgroundColor: palet.kart,
                          borderRadius: Yaricap.s,
                          borderWidth: 1,
                          borderColor: palet.cizgi,
                          paddingHorizontal: Bosluk.m,
                          paddingVertical: Bosluk.s,
                        }}
                      >
                        <Ionicons
                          name={isaretli ? 'checkbox' : 'square-outline'}
                          size={22}
                          color={isaretli ? palet.ikincil : palet.metinIkincil}
                        />
                        <View style={{ flex: 1 }}>
                          <Yazi
                            varyant="govde"
                            style={
                              isaretli
                                ? {
                                    textDecorationLine: 'line-through',
                                    opacity: 0.6,
                                  }
                                : undefined
                            }
                          >
                            <Yazi varyant="altBaslik">{satirYazi(i)}</Yazi> {m.ad}
                            {m.not ? ` (${m.not})` : ''}
                          </Yazi>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
              <Buton
                baslik={
                  eksikSayisi === 0
                    ? 'Tüm malzemeler hazır ✓'
                    : `Eksik ${eksikSayisi} malzemeyi alışveriş listesine ekle`
                }
                varyant="yumusak"
                onPress={eksikleriListeyeEkle}
                disabled={eksikSayisi === 0}
              />
            </View>
          ) : (
            <View style={{ gap: Bosluk.m }}>
              {tarif.adimlar.map((a, i) => (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    gap: Bosluk.m,
                    backgroundColor: palet.kart,
                    borderRadius: Yaricap.s,
                    borderWidth: 1,
                    borderColor: palet.cizgi,
                    padding: Bosluk.m,
                  }}
                >
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: palet.birincilYumusak,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Yazi
                      varyant="etiket"
                      style={{
                        color: palet.birincil,
                        fontFamily: 'Inter_600SemiBold',
                      }}
                    >
                      {i + 1}
                    </Yazi>
                  </View>
                  <View style={{ flex: 1, gap: Bosluk.xs }}>
                    <Yazi varyant="altBaslik">{a.baslik}</Yazi>
                    <Yazi varyant="govde" renk="metinIkincil">
                      {a.aciklama}
                    </Yazi>
                    {a.sureSn ? (
                      <Rozet
                        metin={`⏲ ${a.sureSn >= 3600 ? `${Math.round(a.sureSn / 360) / 10} sa` : `${Math.round(a.sureSn / 60)} dk`}${a.beklemeAdimi ? ' · bekleme' : ''}`}
                        ton="birincil"
                      />
                    ) : null}
                  </View>
                </View>
              ))}

              {tarif.pufNoktasi ? (
                <View
                  style={{
                    backgroundColor: palet.amberYumusak,
                    borderRadius: Yaricap.m,
                    padding: Bosluk.l,
                    gap: Bosluk.xs,
                  }}
                >
                  <Yazi varyant="etiket" style={{ color: palet.amber }}>
                    💡 Püf noktası
                  </Yazi>
                  <Yazi varyant="govde">{tarif.pufNoktasi}</Yazi>
                </View>
              ) : null}
            </View>
          )}
        </View>

        {benzerler.length > 0 ? (
          <View style={{ gap: Bosluk.s, paddingTop: Bosluk.xl }}>
            <Yazi varyant="baslik" style={{ paddingHorizontal: Bosluk.l }}>
              Bunları da sevebilirsin
            </Yazi>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: Bosluk.l,
                gap: Bosluk.m,
              }}
            >
              {benzerler.map((t) => (
                <MiniTarifKarti key={t.id} tarif={t} />
              ))}
            </ScrollView>
          </View>
        ) : null}
      </ScrollView>

      {/* Sabit alt buton */}
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: Bosluk.l,
          paddingBottom: insets.bottom + Bosluk.m,
          backgroundColor: palet.zemin,
          borderTopWidth: 1,
          borderTopColor: palet.cizgi,
        }}
      >
        <Buton
          baslik="🔥 PİŞİRMEYE BAŞLA"
          buyuk
          onPress={() =>
            router.push({
              pathname: '/pisirme/[id]',
              params: { id: tarif.id, porsiyon: String(porsiyon) },
            })
          }
        />
      </View>
    </Ekran>
  );
}

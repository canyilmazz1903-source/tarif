import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';

import { BolumBasligi } from '@/components/BolumBasligi';
import { Ray } from '@/components/Ray';
import { Kapak, MalzemeGorseli, MiniKapak, MiniTarifKarti, VitrinKarti, sureYazi, tarifSuresi } from '@/components/TarifKarti';
import { Basilir } from '@/components/ui/Basilir';
import { Buton, type IkonAdi } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Rozet } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { DUNYA_TARIFLER, YORESEL_TARIFLER, tarifBul } from '@/data/tarifler';
import { useOneriler } from '@/hooks/use-oneriler';
import { useTema } from '@/hooks/use-tema';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { dolaplaPisenler, malzemeyiKullananlar } from '@/lib/eslesme';
import { KOLEKSIYONLAR, NIYETLER } from '@/lib/listeler';
import { OGUN_ETIKETI } from '@/lib/menu-oner';
import { OGUN_BASLIGI, cesitliSec, ogunBelirle, tarifMevsimi, zevkUyumu } from '@/lib/oneri';
import { adAnahtari, azMi, sktBilgisi, yakindaBozulacaklar } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { OGUNLER, tarihKey, usePlan } from '@/stores/plan';
import { useSonBakilanlar } from '@/stores/son-bakilanlar';
import type { Tarif } from '@/types/tarif';

const YORESEL = new Set(YORESEL_TARIFLER.map((t) => t.id));
const DUNYA = new Set(DUNYA_TARIFLER.map((t) => t.id));

/** Dolap · Market · Plan: uygulamanın üç takip alanı tek bakışta. */
function DurumSeridi({
  ogeler,
}: {
  ogeler: Array<{ ikon: IkonAdi; sayi: number; etiket: string; not?: string; notRengi?: 'amber' | 'ikincil' | 'metinIkincil'; onPress: () => void }>;
}) {
  const { palet } = useTema();
  return (
    <Kart dolgu={0} style={{ flexDirection: 'row', marginHorizontal: Bosluk.l }}>
      {ogeler.map((o, i) => (
        <Basilir
          key={o.etiket}
          onPress={o.onPress}
          accessibilityLabel={`${o.etiket}: ${o.sayi}${o.not ? `, ${o.not}` : ''}`}
          style={{
            flex: 1,
            paddingVertical: Bosluk.m + 2,
            paddingHorizontal: Bosluk.s,
            alignItems: 'center',
            gap: 2,
            borderLeftWidth: i === 0 ? 0 : 1,
            borderLeftColor: palet.cizgi,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name={o.ikon} size={18} color={palet.birincil} />
            <Yazi varyant="baslik" style={{ fontSize: 22, lineHeight: 26 }}>
              {o.sayi}
            </Yazi>
          </View>
          <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
            {o.etiket}
          </Yazi>
          {o.not ? (
            <Yazi varyant="kucuk" renk={o.notRengi ?? 'metinIkincil'} numberOfLines={1} style={{ fontFamily: 'Inter_600SemiBold' }}>
              {o.not}
            </Yazi>
          ) : null}
        </Basilir>
      ))}
    </Kart>
  );
}

function KoleksiyonKarti({ baslik, aciklama, kapak, onPress }: { baslik: string; aciklama: string; kapak?: Tarif; onPress: () => void }) {
  const { palet } = useTema();
  return (
    <Basilir onPress={onPress} accessibilityLabel={`${baslik} koleksiyonu`} style={{ width: 232, borderRadius: Yaricap.l, boxShadow: golge(palet, 's') }}>
      {kapak ? (
        <Kapak
          tarif={kapak}
          yukseklik={136}
          yaricap={Yaricap.l}
          alt={
            <View style={{ padding: Bosluk.m, gap: 1 }}>
              <Yazi varyant="altBaslik" style={{ color: '#FFFFFF' }} numberOfLines={1}>
                {baslik}
              </Yazi>
              <Yazi varyant="kucuk" style={{ color: 'rgba(255,255,255,0.82)' }} numberOfLines={1}>
                {aciklama}
              </Yazi>
            </View>
          }
        />
      ) : null}
    </Basilir>
  );
}

export default function Bugun() {
  const { palet, koyu } = useTema();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { oneriler, tarifler, simdi, dolap, indeks, zevk } = useOneriler();
  const sonBakilanlar = useSonBakilanlar((s) => s.idler);
  const alinacak = useAlisveris((s) => s.kalemler.filter((k) => !k.alindi).length);
  const planKayitlari = usePlan((s) => s.kayitlar);
  const eskileriTemizle = usePlan((s) => s.eskileriTemizle);

  const simdiMs = simdi.getTime();
  const bugunKey = tarihKey(simdi);
  const ogun = ogunBelirle(simdi);
  const baslik = OGUN_BASLIGI[ogun];

  useEffect(() => {
    eskileriTemizle(bugunKey);
  }, [bugunKey, eskileriTemizle]);

  const vitrin = useMemo(() => cesitliSec(oneriler, 5), [oneriler]);
  const vitrinIdleri = useMemo(() => new Set(vitrin.map((o) => o.tarif.id)), [vitrin]);

  const bozulacaklar = useMemo(() => yakindaBozulacaklar(dolap, simdiMs), [dolap, simdiMs]);
  const kurtaranlar = useMemo(() => {
    if (bozulacaklar.length === 0) return [];
    const adlar = bozulacaklar.map((k) => k.ad);
    const hedef = new Set(adlar);
    return malzemeyiKullananlar(tarifler, adlar, indeks)
      .filter((e) => e.eksikler.length <= 3)
      .slice(0, 12)
      .map((e) => ({
        tarif: e.tarif,
        kullanilan: e.tarif.malzemeler.map((m) => adAnahtari(m.ad)).find((a) => hedef.has(a)) ?? adlar[0],
      }));
  }, [bozulacaklar, tarifler, indeks]);

  const dolaplaHazir = useMemo(() => dolaplaPisenler(tarifler, dolap, 2).slice(0, 14), [tarifler, dolap]);
  const azalanSayisi = useMemo(() => dolap.filter(azMi).length, [dolap]);

  const ay = simdi.getMonth() + 1;
  const mevsimlikler = useMemo(
    () => oneriler.filter((o) => tarifMevsimi(o.tarif)?.includes(ay) && !vitrinIdleri.has(o.tarif.id)).slice(0, 12),
    [oneriler, ay, vitrinIdleri],
  );
  const seninIcin = useMemo(() => {
    if (zevk.sinyal < 3) return [];
    return [...tarifler]
      .map((t) => ({ t, u: zevkUyumu(t, zevk) }))
      .filter((x) => x.u > 0.2 && !vitrinIdleri.has(x.t.id))
      .sort((a, b) => b.u - a.u)
      .slice(0, 12)
      .map((x) => x.t);
  }, [tarifler, zevk, vitrinIdleri]);
  const yoreseller = useMemo(() => oneriler.filter((o) => YORESEL.has(o.tarif.id)).slice(0, 12), [oneriler]);
  const dunyadan = useMemo(() => oneriler.filter((o) => DUNYA.has(o.tarif.id)).slice(0, 12), [oneriler]);
  const sonlar = useMemo(
    () => sonBakilanlar.map((id) => tarifBul(id)).filter((t): t is Tarif => t != null).slice(0, 10),
    [sonBakilanlar],
  );

  const bugununPlani = useMemo(
    () =>
      OGUNLER.flatMap((o) =>
        planKayitlari
          .filter((k) => k.tarih === bugunKey && k.ogun === o.key)
          .map((k) => ({ ogun: o.key, tarif: tarifBul(k.tarifId) })),
      ).filter((x): x is { ogun: (typeof OGUNLER)[number]['key']; tarif: Tarif } => x.tarif != null),
    [planKayitlari, bugunKey],
  );
  const haftalikOgun = useMemo(() => planKayitlari.filter((k) => k.tarih >= bugunKey).length, [planKayitlari, bugunKey]);

  const icGenislik = Math.min(width, 720);
  const vitrinGenislik = Math.min(icGenislik - Bosluk.l * 2 - 26, 520);
  const vitrinYukseklik = Math.round(Math.min(420, Math.max(330, vitrinGenislik * 1.12)));
  const listeyeGit = (slug: string) => router.push({ pathname: '/liste/[slug]', params: { slug } });

  return (
    <Ekran>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Bosluk.xxl, gap: Bosluk.xl }}>
        {/* Karşılama */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: Bosluk.l, paddingTop: Bosluk.m, gap: Bosluk.m }}>
          <View style={{ flex: 1, gap: 2 }}>
            <Yazi varyant="etiket" renk="metinIkincil">
              {baslik.selam}
            </Yazi>
            <Yazi varyant="vitrin" accessibilityRole="header" style={{ fontSize: 30, lineHeight: 36 }}>
              {baslik.soru}
            </Yazi>
          </View>
          <IkonDugme ikon="bookmark-outline" etiket="Defterim" onPress={() => router.push('/defterim')} />
          <IkonDugme ikon="settings-outline" etiket="Ayarlar" onPress={() => router.push('/ayarlar')} />
        </View>

        {/* Vitrin: günün önerileri */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={vitrinGenislik + Bosluk.m}
          snapToAlignment="start"
          contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.m, paddingBottom: Bosluk.s }}
          style={{ marginTop: -Bosluk.s }}
        >
          {vitrin.map((o) => (
            <VitrinKarti key={o.tarif.id} tarif={o.tarif} nedenler={o.nedenler.slice(0, 2)} genislik={vitrinGenislik} yukseklik={vitrinYukseklik} />
          ))}
        </ScrollView>

        {/* Mutfağın durumu */}
        {dolap.length === 0 ? (
          <View style={{ marginHorizontal: Bosluk.l, borderRadius: Yaricap.l, overflow: 'hidden', boxShadow: golge(palet, 's') }}>
            <LinearGradient
              colors={koyu ? ['#3B2315', '#2A1A10'] : ['#FFE9DC', '#FFF4E8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ padding: Bosluk.l, gap: Bosluk.m }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: palet.kart, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="file-tray-full" size={24} color={palet.birincil} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Yazi varyant="baslik" style={{ fontSize: 19, lineHeight: 24 }}>
                    Dolabında ne var?
                  </Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil" style={{ fontSize: 13, lineHeight: 18 }}>
                    Evdekileri bir kez işaretle; ne pişeceğini, neyin eksik olduğunu ve neyin bozulmak üzere olduğunu biz söyleyelim.
                  </Yazi>
                </View>
              </View>
              <Buton baslik="Dolabımı kur" ikon="add" onPress={() => router.push('/dolap')} />
            </LinearGradient>
          </View>
        ) : (
          <DurumSeridi
            ogeler={[
              {
                ikon: 'file-tray-full',
                sayi: dolap.length,
                etiket: 'dolapta',
                not: bozulacaklar.length > 0 ? `${bozulacaklar.length} bozulacak` : azalanSayisi > 0 ? `${azalanSayisi} azalıyor` : 'hepsi yerinde',
                notRengi: bozulacaklar.length > 0 || azalanSayisi > 0 ? 'amber' : 'ikincil',
                onPress: () => router.push('/dolap'),
              },
              {
                ikon: 'cart',
                sayi: alinacak,
                etiket: 'alınacak',
                not: alinacak > 0 ? 'listeyi aç' : 'liste boş',
                onPress: () => router.push('/market'),
              },
              {
                ikon: 'calendar',
                sayi: haftalikOgun,
                etiket: 'planlı öğün',
                not: haftalikOgun > 0 ? 'bu hafta' : 'menü öner',
                onPress: () => router.push('/plan'),
              },
            ]}
          />
        )}

        {/* Bugünün planı */}
        {bugununPlani.length > 0 ? (
          <View style={{ gap: Bosluk.m }}>
            <BolumBasligi baslik="Bugünün planı" eylem={{ ad: 'Haftayı gör', onPress: () => router.push('/plan') }} />
            <View style={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
              {bugununPlani.map(({ ogun: o, tarif }) => (
                <Kart key={`${o}-${tarif.id}`} dolgu={Bosluk.s + 2} style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                  <Basilir
                    onPress={() => router.push({ pathname: '/tarif/[id]', params: { id: tarif.id } })}
                    accessibilityLabel={`${OGUN_ETIKETI[o]}: ${tarif.baslik}`}
                    style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}
                  >
                    <MiniKapak tarif={tarif} boy={60} />
                    <View style={{ flex: 1, gap: 3 }}>
                      <Yazi varyant="mini" renk="birincil">
                        {OGUN_ETIKETI[o].toLocaleUpperCase('tr')}
                      </Yazi>
                      <Yazi varyant="altBaslik" numberOfLines={1}>
                        {tarif.baslik}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil">
                        {sureYazi(tarifSuresi(tarif))}
                      </Yazi>
                    </View>
                  </Basilir>
                  <Buton
                    baslik="Pişir"
                    kucuk
                    ikon="flame"
                    onPress={() => router.push({ pathname: '/pisirme/[id]', params: { id: tarif.id } })}
                  />
                </Kart>
              ))}
            </View>
          </View>
        ) : null}

        {/* Bozulmadan değerlendir */}
        {bozulacaklar.length > 0 ? (
          <View style={{ gap: Bosluk.m }}>
            <BolumBasligi baslik="Bozulmadan değerlendir" aciklama="Dolabında son günlerine yaklaşanlar" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
              {bozulacaklar.map((k) => {
                const s = sktBilgisi(k, simdiMs);
                return (
                  <Basilir
                    key={k.ad}
                    onPress={() => listeyeGit(`malzeme-${encodeURIComponent(k.ad)}`)}
                    accessibilityLabel={`${k.ad}, ${s?.metin}. Tarifleri gör`}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Bosluk.s,
                      backgroundColor: palet.amberYumusak,
                      borderRadius: Yaricap.m,
                      paddingVertical: 6,
                      paddingLeft: 6,
                      paddingRight: Bosluk.m,
                    }}
                  >
                    <MalzemeGorseli ad={k.ad} boy={36} />
                    <View>
                      <Yazi varyant="etiket" style={{ fontFamily: 'Inter_600SemiBold' }}>
                        {buyukHarfle(k.ad)}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="amber">
                        {s?.metin}
                      </Yazi>
                    </View>
                  </Basilir>
                );
              })}
            </ScrollView>
            {kurtaranlar.length > 0 ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.m }}>
                {kurtaranlar.map(({ tarif, kullanilan }) => (
                  <MiniTarifKarti key={tarif.id} tarif={tarif} not={`${kullanilan} kullanır`} notTonu="amber" />
                ))}
              </ScrollView>
            ) : null}
          </View>
        ) : null}

        {/* Dolabınla hazır */}
        {dolaplaHazir.length > 0 ? (
          <Ray
            baslik="Dolabındakilerle"
            aciklama="Alışverişe çıkmadan ya da bir iki eksikle"
            eylem={{ ad: 'Tümü', onPress: () => listeyeGit('dolap') }}
          >
            {dolaplaHazir.map((e) => (
              <MiniTarifKarti
                key={e.tarif.id}
                tarif={e.tarif}
                not={e.hazir ? 'Hazır' : `${e.eksikler.length} eksik`}
                notTonu={e.hazir ? 'ikincil' : 'amber'}
              />
            ))}
          </Ray>
        ) : null}

        {/* Niyet kısayolları */}
        <View style={{ gap: Bosluk.m }}>
          <BolumBasligi baslik="Nasıl bir şey arıyorsun?" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
            {NIYETLER.map((n) => (
              <Cip key={n.slug} baslik={n.baslik} ikon={n.ikon} onPress={() => listeyeGit(n.slug)} />
            ))}
          </ScrollView>
        </View>

        {seninIcin.length >= 4 ? (
          <Ray baslik="Senin için" aciklama="Kaydettiklerine ve pişirdiklerine göre">
            {seninIcin.map((t) => (
              <MiniTarifKarti key={t.id} tarif={t} />
            ))}
          </Ray>
        ) : null}

        {mevsimlikler.length >= 3 ? (
          <Ray baslik="Mevsiminde" aciklama="Bu ay en taze, en uygun" eylem={{ ad: 'Tümü', onPress: () => listeyeGit('mevsim') }}>
            {mevsimlikler.map((o) => (
              <MiniTarifKarti key={o.tarif.id} tarif={o.tarif} />
            ))}
          </Ray>
        ) : null}

        <Ray baslik="Koleksiyonlar">
          {KOLEKSIYONLAR.map((k) => {
            const kapak = (k.kapakId ? tarifBul(k.kapakId) : undefined) ?? tarifler.find((t) => t.koleksiyonlar.includes(k.slug as Tarif['koleksiyonlar'][number]));
            return <KoleksiyonKarti key={k.slug} baslik={k.baslik} aciklama={k.aciklama} kapak={kapak} onPress={() => listeyeGit(k.slug)} />;
          })}
        </Ray>

        {yoreseller.length > 0 ? (
          <Ray baslik="Yöresel lezzetler" aciklama="Anadolu’nun dört bir yanından" eylem={{ ad: 'Tümü', onPress: () => listeyeGit('yoresel') }}>
            {yoreseller.map((o) => (
              <MiniTarifKarti key={o.tarif.id} tarif={o.tarif} />
            ))}
          </Ray>
        ) : null}

        {dunyadan.length > 0 ? (
          <Ray baslik="Dünya mutfağı" eylem={{ ad: 'Tümü', onPress: () => listeyeGit('dunya') }}>
            {dunyadan.map((o) => (
              <MiniTarifKarti key={o.tarif.id} tarif={o.tarif} />
            ))}
          </Ray>
        ) : null}

        {sonlar.length > 0 ? (
          <Ray baslik="Son baktıkların">
            {sonlar.map((t) => (
              <MiniTarifKarti key={t.id} tarif={t} genislik={132} />
            ))}
          </Ray>
        ) : null}

        <View style={{ paddingHorizontal: Bosluk.l }}>
          <Rozet metin={`${tarifler.length} tarif · tamamı internetsiz`} ikon="cloud-offline-outline" />
        </View>
      </ScrollView>
    </Ekran>
  );
}

import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { View, type DimensionValue } from 'react-native';

import { Basilir } from '@/components/ui/Basilir';
import type { IkonAdi } from '@/components/ui/Buton';
import { Rozet, type RozetTonu } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { malzemeGorseli, tarifGorseli } from '@/data/gorseller';
import { useTema } from '@/hooks/use-tema';
import type { Eslesme } from '@/lib/eslesme';
import type { OneriNedeni } from '@/lib/oneri';
import { useKayitli } from '@/stores/kayitli';
import { tost } from '@/stores/tost';
import type { Kategori, Tarif } from '@/types/tarif';

/** Kategoriye göre kapak zemin tonları (açık/koyu) — görsel yüklenene dek ve görselsiz kartlarda. */
export const KATEGORI_TON: Record<Kategori, [string, string]> = {
  corba: ['#FFE8CC', '#4A2E14'],
  'ana-yemek': ['#FFD8C2', '#4A2418'],
  'pilav-bakliyat': ['#F5E5C8', '#3F3216'],
  'hamur-isi': ['#FDEBC8', '#453317'],
  tatli: ['#FCE0EC', '#43222F'],
  zeytinyagli: ['#D8F0DC', '#1E3A26'],
  kahvaltilik: ['#FFF3BF', '#403A15'],
  salata: ['#DEF3D8', '#243A1E'],
  icecek: ['#DCEAF5', '#1E2E3A'],
};

export function zorlukYazi(z: Tarif['zorluk']): string {
  return z === 'kolay' ? 'Kolay' : z === 'orta' ? 'Orta' : 'Zor';
}

export function sureYazi(dk: number): string {
  if (dk < 60) return `${dk} dk`;
  const sa = Math.floor(dk / 60);
  const kalan = dk % 60;
  return kalan === 0 ? `${sa} sa` : `${sa} sa ${kalan} dk`;
}

export function tarifSuresi(t: Tarif): number {
  return t.hazirlikDk + t.pisirmeDk;
}

/**
 * Tarif kapak görseli. En-boy oranıyla boyutlanır; `alt` görselin altından yükselen koyu
 * geçişin üstüne (başlık, etiketler), `ust` görselin üst köşelerine yerleşir.
 */
export function Kapak({
  tarif,
  oran = 16 / 9,
  yaricap = Yaricap.m,
  ust,
  alt,
  yukseklik,
}: {
  tarif: Tarif;
  oran?: number;
  yaricap?: number;
  ust?: ReactNode;
  alt?: ReactNode;
  yukseklik?: DimensionValue;
}) {
  const { koyu } = useTema();
  const ton = KATEGORI_TON[tarif.kategori][koyu ? 1 : 0];
  const gorsel = tarifGorseli(tarif.id) ?? tarifGorseli('_fallback');
  return (
    <View
      accessibilityLabel={`${tarif.baslik} görseli`}
      style={{
        aspectRatio: yukseklik == null ? oran : undefined,
        height: yukseklik,
        borderRadius: yaricap,
        backgroundColor: ton,
        overflow: 'hidden',
      }}
    >
      {gorsel != null ? (
        <Image
          source={gorsel}
          contentFit="cover"
          transition={180}
          style={{ width: '100%', height: '100%' }}
          accessibilityIgnoresInvertColors
        />
      ) : null}
      {alt ? (
        <LinearGradient
          colors={['transparent', 'rgba(18,10,4,0.55)', 'rgba(18,10,4,0.9)']}
          locations={[0, 0.55, 1]}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 56 }}
        >
          {alt}
        </LinearGradient>
      ) : null}
      {ust}
    </View>
  );
}

/** Liste satırları için küçük kare kapak. */
export function MiniKapak({ tarif, boy = 36 }: { tarif: Tarif; boy?: number }) {
  return (
    <View style={{ width: boy }}>
      <Kapak tarif={tarif} oran={1} yaricap={boy >= 72 ? Yaricap.m : boy >= 48 ? 12 : 8} />
    </View>
  );
}

/** Yuvarlak malzeme görseli; görseli olmayan (elle yazılmış) kalemde baş harf. */
export function MalzemeGorseli({ ad, boy = 44 }: { ad: string; boy?: number }) {
  const { palet } = useTema();
  const gorsel = malzemeGorseli(ad);
  return (
    <View
      style={{
        width: boy,
        height: boy,
        borderRadius: boy * 0.32,
        backgroundColor: palet.kartIkincil,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {gorsel != null ? (
        <Image
          source={gorsel}
          contentFit="cover"
          style={{ width: '100%', height: '100%' }}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Yazi varyant="altBaslik" renk="metinIkincil" style={{ fontSize: boy * 0.4, lineHeight: boy * 0.5 }}>
          {ad.slice(0, 1).toLocaleUpperCase('tr')}
        </Yazi>
      )}
    </View>
  );
}

/** Görsel üstü yarı saydam etiket: koyu zemin her görselde okunur kalır. */
export function GorselEtiketi({ metin, ikon }: { metin: string; ikon?: IkonAdi }) {
  return (
    <View
      style={{
        backgroundColor: 'rgba(20,14,10,0.6)',
        borderRadius: Yaricap.tam,
        paddingHorizontal: Bosluk.s + 2,
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {ikon ? <Ionicons name={ikon} size={12} color="#FFFFFF" /> : null}
      <Yazi varyant="kucuk" style={{ color: '#FFFFFF', fontFamily: 'Inter_600SemiBold' }}>
        {metin}
      </Yazi>
    </View>
  );
}

/** Kartın köşesindeki kaydet düğmesi — detaya girmeden tek dokunuşla deftere ekleme. */
export function KaydetDugmesi({ tarifId, boy = 36 }: { tarifId: string; boy?: number }) {
  const { palet } = useTema();
  const kayitliMi = useKayitli((s) => Object.values(s.listeler).some((ids) => ids.includes(tarifId)));
  const toggle = useKayitli((s) => s.toggle);
  return (
    <Basilir
      accessibilityLabel={kayitliMi ? 'Defterden çıkar' : 'Deftere kaydet'}
      accessibilityState={{ selected: kayitliMi }}
      hitSlop={Math.max(4, (44 - boy) / 2 + 2)}
      olcek={0.85}
      onPress={() => {
        Haptics.impactAsync(
          kayitliMi ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium,
        ).catch(() => {});
        toggle(tarifId);
        if (!kayitliMi) tost('Defterine kaydedildi', { ikon: 'bookmark' });
      }}
      style={{
        width: boy,
        height: boy,
        borderRadius: boy / 2,
        backgroundColor: palet.kart,
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: golge(palet, 's'),
      }}
    >
      <Ionicons
        name={kayitliMi ? 'bookmark' : 'bookmark-outline'}
        size={boy * 0.5}
        color={kayitliMi ? palet.birincil : palet.metin}
      />
    </Basilir>
  );
}

/** Kaydet düğmesi kart düğmesinin İÇİNDE değil kardeşi olarak durur (iç içe button yok). */
function KoseKaydet({ tarifId, boy }: { tarifId: string; boy: number }) {
  return (
    <View style={{ position: 'absolute', top: Bosluk.s, right: Bosluk.s }}>
      <KaydetDugmesi tarifId={tarifId} boy={boy} />
    </View>
  );
}

function useTarifeGit(tarif: Tarif) {
  const router = useRouter();
  return () => router.push({ pathname: '/tarif/[id]', params: { id: tarif.id } });
}

/** Süre · zorluk · kalori — ikonlu tek satır. */
export function TarifMeta({ tarif, renk }: { tarif: Tarif; renk?: string }) {
  const { palet } = useTema();
  const r = renk ?? palet.metinIkincil;
  const oge = (ikon: IkonAdi, metin: string) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
      <Ionicons name={ikon} size={13} color={r} />
      <Yazi varyant="kucuk" style={{ color: r, fontFamily: 'Inter_500Medium' }}>
        {metin}
      </Yazi>
    </View>
  );
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, flexWrap: 'wrap' }}>
      {oge('time-outline', sureYazi(tarifSuresi(tarif)))}
      {oge('speedometer-outline', zorlukYazi(tarif.zorluk))}
      {oge('flame-outline', `${tarif.kaloriPerPorsiyon} kcal`)}
    </View>
  );
}

const NEDEN_GORUNUMU: Record<OneriNedeni['tip'], { ikon: IkonAdi; ton: RozetTonu }> = {
  dolap: { ikon: 'file-tray-full', ton: 'ikincil' },
  skt: { ikon: 'hourglass-outline', ton: 'amber' },
  mevsim: { ikon: 'leaf', ton: 'ikincil' },
  hizli: { ikon: 'flash', ton: 'birincil' },
  zevk: { ikon: 'heart', ton: 'birincil' },
  ogun: { ikon: 'restaurant', ton: 'notr' },
  kolay: { ikon: 'thumbs-up', ton: 'notr' },
};

export function NedenRozetleri({ nedenler }: { nedenler: OneriNedeni[] }) {
  if (nedenler.length === 0) return null;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {nedenler.map((n) => (
        <Rozet key={n.tip} metin={n.metin} ikon={NEDEN_GORUNUMU[n.tip].ikon} ton={NEDEN_GORUNUMU[n.tip].ton} />
      ))}
    </View>
  );
}

/** Dolap eşleşmesi özeti: "Hazır" ya da "2 eksik: kıyma, patlıcan". */
export function EslesmeRozeti({ eslesme }: { eslesme: Eslesme }) {
  if (eslesme.hazir) {
    return <Rozet metin={eslesme.ikameler.length > 0 ? 'İkameyle hazır' : 'Dolabınla hazır'} ikon="checkmark-circle" ton="ikincil" />;
  }
  const ilkIki = eslesme.eksikler.slice(0, 2).join(', ');
  const fazla = eslesme.eksikler.length - 2;
  return (
    <Rozet
      metin={`${eslesme.eksikler.length} eksik: ${ilkIki}${fazla > 0 ? ` +${fazla}` : ''}`}
      ikon="cart-outline"
      ton="amber"
    />
  );
}

/**
 * Vitrin kartı: ana sayfanın kahramanı. Görsel kartı tamamen doldurur, başlık ve
 * gerekçeler görselin üstünde okunur.
 */
export function VitrinKarti({
  tarif,
  nedenler = [],
  genislik,
  yukseklik = 380,
}: {
  tarif: Tarif;
  nedenler?: OneriNedeni[];
  genislik?: number;
  yukseklik?: number;
}) {
  const { palet } = useTema();
  const git = useTarifeGit(tarif);
  return (
    <View style={{ width: genislik, borderRadius: Yaricap.xl, boxShadow: golge(palet, 'l') }}>
      <Basilir
        accessibilityLabel={`${tarif.baslik}, ${sureYazi(tarifSuresi(tarif))}, ${zorlukYazi(tarif.zorluk)}`}
        onPress={git}
        olcek={0.98}
      >
        <Kapak
          tarif={tarif}
          yukseklik={yukseklik}
          yaricap={Yaricap.xl}
          alt={
            <View style={{ padding: Bosluk.l, gap: Bosluk.s }}>
              {nedenler.length > 0 ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {nedenler.map((n) => (
                    <GorselEtiketi key={n.tip} metin={n.metin} ikon={NEDEN_GORUNUMU[n.tip].ikon} />
                  ))}
                </View>
              ) : null}
              <Yazi varyant="devBaslik" numberOfLines={2} style={{ color: '#FFFFFF' }}>
                {tarif.baslik}
              </Yazi>
              <Yazi varyant="kucuk" numberOfLines={2} style={{ color: 'rgba(255,255,255,0.82)', fontSize: 13, lineHeight: 18 }}>
                {tarif.altBaslik}
              </Yazi>
              <TarifMeta tarif={tarif} renk="rgba(255,255,255,0.9)" />
            </View>
          }
        />
      </Basilir>
      <KoseKaydet tarifId={tarif.id} boy={40} />
    </View>
  );
}

/**
 * Liste kartı: solda kare görsel, sağda başlık + özet. Arama sonuçları, kategori ve
 * dolap listelerinde ekrana daha çok tarif sığdırır; `alt` ile eşleşme rozeti eklenir.
 */
export function TarifKarti({ tarif, alt }: { tarif: Tarif; alt?: ReactNode }) {
  const { palet, koyu } = useTema();
  const git = useTarifeGit(tarif);
  return (
    <View
      style={{
        backgroundColor: palet.kart,
        borderRadius: Yaricap.l,
        boxShadow: golge(palet, 's'),
        borderWidth: koyu ? 1 : 0,
        borderColor: palet.cizgi,
      }}
    >
      <Basilir
        accessibilityLabel={`${tarif.baslik}, ${sureYazi(tarifSuresi(tarif))}, ${zorlukYazi(tarif.zorluk)}`}
        onPress={git}
        olcek={0.985}
        style={{ flexDirection: 'row', gap: Bosluk.m, padding: Bosluk.s + 2 }}
      >
        <MiniKapak tarif={tarif} boy={104} />
        <View style={{ flex: 1, gap: 5, paddingVertical: 2, paddingRight: 34, justifyContent: 'center' }}>
          <Yazi varyant="baslik" numberOfLines={2} style={{ fontSize: 18, lineHeight: 23 }}>
            {tarif.baslik}
          </Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={alt ? 1 : 2}>
            {tarif.altBaslik}
          </Yazi>
          <TarifMeta tarif={tarif} />
          {alt}
        </View>
      </Basilir>
      <KoseKaydet tarifId={tarif.id} boy={34} />
    </View>
  );
}

/** Izgara kartı (2 sütun): görsel ağırlıklı göz atma. */
export function IzgaraKarti({ tarif }: { tarif: Tarif }) {
  const git = useTarifeGit(tarif);
  return (
    <View style={{ flex: 1 }}>
      <Basilir
        accessibilityLabel={`${tarif.baslik}, ${sureYazi(tarifSuresi(tarif))}`}
        onPress={git}
        style={{ gap: Bosluk.s }}
      >
        <Kapak
          tarif={tarif}
          oran={1}
          yaricap={Yaricap.l}
          ust={
            <View style={{ position: 'absolute', left: Bosluk.s, bottom: Bosluk.s }}>
              <GorselEtiketi metin={sureYazi(tarifSuresi(tarif))} ikon="time-outline" />
            </View>
          }
        />
        <View style={{ gap: 2, paddingHorizontal: 2 }}>
          <Yazi varyant="altBaslik" numberOfLines={2} style={{ fontSize: 15, lineHeight: 20 }}>
            {tarif.baslik}
          </Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil">
            {zorlukYazi(tarif.zorluk)} · {tarif.kaloriPerPorsiyon} kcal
          </Yazi>
        </View>
      </Basilir>
      <KoseKaydet tarifId={tarif.id} boy={34} />
    </View>
  );
}

/** Yatay raylar için kompakt kart; `not` görselin altında tek satır vurgu (ör. "1 eksik"). */
export function MiniTarifKarti({
  tarif,
  genislik = 156,
  not,
  notTonu = 'ikincil',
}: {
  tarif: Tarif;
  genislik?: number;
  not?: string;
  notTonu?: RozetTonu;
}) {
  const git = useTarifeGit(tarif);
  return (
    <View style={{ width: genislik }}>
      <Basilir
        accessibilityLabel={`${tarif.baslik}, ${sureYazi(tarifSuresi(tarif))}${not ? `, ${not}` : ''}`}
        onPress={git}
        style={{ gap: Bosluk.s }}
      >
        <Kapak
          tarif={tarif}
          oran={1}
          yaricap={Yaricap.l}
          ust={
            <View style={{ position: 'absolute', left: Bosluk.s, bottom: Bosluk.s }}>
              <GorselEtiketi metin={sureYazi(tarifSuresi(tarif))} ikon="time-outline" />
            </View>
          }
        />
        <View style={{ gap: 3, paddingHorizontal: 2 }}>
          <Yazi varyant="altBaslik" numberOfLines={2} style={{ fontSize: 14, lineHeight: 19, minHeight: 38 }}>
            {tarif.baslik}
          </Yazi>
          {not ? (
            <Rozet metin={not} ton={notTonu} />
          ) : (
            <Yazi varyant="kucuk" renk="metinIkincil">
              {zorlukYazi(tarif.zorluk)} · {tarif.kaloriPerPorsiyon} kcal
            </Yazi>
          )}
        </View>
      </Basilir>
      <KoseKaydet tarifId={tarif.id} boy={32} />
    </View>
  );
}

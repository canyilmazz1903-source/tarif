import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Image, Pressable, View } from 'react-native';

import { tarifGorseli } from '@/data/gorseller';

import { Rozet } from '@/components/ui/Rozet';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, DokunmaHedefi, Yaricap } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';
import { maliyetRozeti } from '@/lib/maliyet';
import { useKayitli } from '@/stores/kayitli';
import type { Kategori, Tarif } from '@/types/tarif';

/** Kategoriye göre kapak zemin tonları (açık/koyu). */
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

/**
 * Tarif kapak görseli. Yükseklik yerine en-boy oranıyla boyutlanır: görseller
 * 3:2 üretiliyor (tools/gorsel-uretici/uret.py), kart 16:9, detay 3:2 — kırpma
 * en aza iner ve her ekran genişliğinde aynı kompozisyon görünür.
 * `ust`: görselin üzerine yerleşen katman (kaydet düğmesi, süre etiketi).
 */
export function Kapak({
  tarif,
  oran = 16 / 9,
  yaricap = Yaricap.m,
  ust,
}: {
  tarif: Tarif;
  oran?: number;
  yaricap?: number;
  ust?: ReactNode;
}) {
  const { koyu } = useTema();
  const ton = KATEGORI_TON[tarif.kategori][koyu ? 1 : 0];
  // Emoji fallback yok (v1.1.1 G-2): görsel haritada yoksa nötr _fallback görseli,
  // o da yoksa (üretim öncesi geliştirme hali) düz kategori tonlu zemin kalır.
  const gorsel = tarifGorseli(tarif.id) ?? tarifGorseli('_fallback');
  return (
    <View
      accessibilityLabel={`${tarif.baslik} görseli`}
      style={{
        aspectRatio: oran,
        borderRadius: yaricap,
        backgroundColor: ton,
        overflow: 'hidden',
      }}
    >
      {gorsel != null ? (
        <Image
          source={gorsel}
          resizeMode="cover"
          style={{ width: '100%', height: '100%' }}
          accessibilityIgnoresInvertColors
        />
      ) : null}
      {ust}
    </View>
  );
}

/** Liste satırları için küçük kare kapak (öneri kartları, plan satırları, tarif seçici). */
export function MiniKapak({ tarif, boy = 36 }: { tarif: Tarif; boy?: number }) {
  return (
    <View style={{ width: boy }}>
      <Kapak tarif={tarif} oran={1} yaricap={boy >= 56 ? Yaricap.s : 8} />
    </View>
  );
}

/** Görsel üstü yarı saydam etiket: koyu zemin her görselde okunur kalır. */
export function GorselEtiketi({ metin }: { metin: string }) {
  return (
    <View
      style={{
        backgroundColor: 'rgba(20,14,10,0.62)',
        borderRadius: Yaricap.tam,
        paddingHorizontal: Bosluk.s + 2,
        paddingVertical: 3,
      }}
    >
      <Yazi varyant="kucuk" style={{ color: '#FFFFFF', fontFamily: 'Inter_600SemiBold' }}>
        {metin}
      </Yazi>
    </View>
  );
}

/**
 * Kartın köşesindeki kaydet düğmesi — tarif detayına girmeden tek dokunuşla
 * deftere ekleme (Tasty/Pinterest kalıbı). Haptik geri bildirim onay hissi verir.
 */
export function KaydetDugmesi({ tarifId, boy = 36 }: { tarifId: string; boy?: number }) {
  const { palet } = useTema();
  const kayitliMi = useKayitli((s) => Object.values(s.listeler).some((ids) => ids.includes(tarifId)));
  const toggle = useKayitli((s) => s.toggle);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={kayitliMi ? 'Defterden çıkar' : 'Deftere kaydet'}
      accessibilityState={{ selected: kayitliMi }}
      hitSlop={(DokunmaHedefi - boy) / 2 + 4}
      onPress={() => {
        Haptics.impactAsync(
          kayitliMi ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium,
        );
        toggle(tarifId);
      }}
      style={({ pressed }) => ({
        width: boy,
        height: boy,
        borderRadius: boy / 2,
        backgroundColor: palet.kart,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.8 : 0.96,
        transform: [{ scale: pressed ? 0.92 : 1 }],
      })}
    >
      <Ionicons
        name={kayitliMi ? 'bookmark' : 'bookmark-outline'}
        size={boy * 0.52}
        color={kayitliMi ? palet.birincil : palet.metin}
      />
    </Pressable>
  );
}

function kapakUstKatmani(tarif: Tarif, zorlukGoster: boolean) {
  const sure = tarif.hazirlikDk + tarif.pisirmeDk;
  return (
    <View
      style={{
        position: 'absolute',
        left: Bosluk.s,
        bottom: Bosluk.s,
        flexDirection: 'row',
        gap: Bosluk.xs,
      }}
    >
      <GorselEtiketi metin={`⏱ ${sure} dk`} />
      {zorlukGoster ? <GorselEtiketi metin={zorlukYazi(tarif.zorluk)} /> : null}
    </View>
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

export function TarifKarti({ tarif }: { tarif: Tarif }) {
  const { palet } = useTema();
  const router = useRouter();
  const sure = tarif.hazirlikDk + tarif.pisirmeDk;

  return (
    <View
      style={{
        backgroundColor: palet.kart,
        borderRadius: Yaricap.l,
        borderWidth: 1,
        borderColor: palet.cizgi,
        overflow: 'hidden',
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${tarif.baslik}, ${sure} dakika, ${zorlukYazi(tarif.zorluk)}`}
        onPress={() => router.push({ pathname: '/tarif/[id]', params: { id: tarif.id } })}
        style={({ pressed }) => ({ opacity: pressed ? 0.94 : 1 })}
      >
        {/* Görsel kartın üst kenarına tam oturur: içerik önce göze çarpar. */}
        <Kapak tarif={tarif} yaricap={0} ust={kapakUstKatmani(tarif, true)} />
        <View style={{ padding: Bosluk.m, gap: Bosluk.xs }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: Bosluk.s,
            }}
          >
            <Yazi varyant="baslik" style={{ flex: 1, fontSize: 20, lineHeight: 26 }} numberOfLines={1}>
              {tarif.baslik}
            </Yazi>
            {tarif.editorOnayli ? <Rozet metin="Editör ✓" ton="ikincil" /> : null}
          </View>
          <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={2}>
            {tarif.altBaslik}
          </Yazi>
          <View
            style={{
              flexDirection: 'row',
              gap: Bosluk.s,
              flexWrap: 'wrap',
              paddingTop: Bosluk.xs,
            }}
          >
            <Rozet metin={`${tarif.kaloriPerPorsiyon} kcal`} />
            <Rozet metin={maliyetRozeti(tarif)} ton="amber" />
            <Rozet metin={`${tarif.porsiyon} kişilik`} />
          </View>
        </View>
      </Pressable>
      <KoseKaydet tarifId={tarif.id} boy={38} />
    </View>
  );
}

/** Yatay raylar için kompakt kart. */
export function MiniTarifKarti({ tarif, genislik = 164 }: { tarif: Tarif; genislik?: number }) {
  const { palet } = useTema();
  const router = useRouter();
  return (
    <View
      style={{
        width: genislik,
        backgroundColor: palet.kart,
        borderRadius: Yaricap.m,
        borderWidth: 1,
        borderColor: palet.cizgi,
        overflow: 'hidden',
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${tarif.baslik}, ${tarif.hazirlikDk + tarif.pisirmeDk} dakika`}
        onPress={() => router.push({ pathname: '/tarif/[id]', params: { id: tarif.id } })}
        style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}
      >
        <Kapak tarif={tarif} oran={4 / 3} yaricap={0} ust={kapakUstKatmani(tarif, false)} />
        <View style={{ padding: Bosluk.s, gap: 2 }}>
          <Yazi varyant="etiket" numberOfLines={2} style={{ minHeight: 36, fontFamily: 'Inter_600SemiBold' }}>
            {tarif.baslik}
          </Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil">
            {zorlukYazi(tarif.zorluk)} · {tarif.kaloriPerPorsiyon} kcal
          </Yazi>
        </View>
      </Pressable>
      <KoseKaydet tarifId={tarif.id} boy={32} />
    </View>
  );
}

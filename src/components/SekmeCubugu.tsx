import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import type { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Yazi } from '@/components/ui/Yazi';
import { SekmeCubuguYuksekligi } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';
import { useAlisveris } from '@/stores/alisveris';
import { useDolap } from '@/stores/dolap';
import { GUN_MS } from '@/lib/stok';

type Props = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];
type IkonAdi = keyof typeof Ionicons.glyphMap;

const SEKMELER: Record<string, { ad: string; ikon: IkonAdi; dolu: IkonAdi }> = {
  index: { ad: 'Bugün', ikon: 'home-outline', dolu: 'home' },
  tarifler: { ad: 'Tarifler', ikon: 'search-outline', dolu: 'search' },
  dolap: { ad: 'Dolap', ikon: 'file-tray-full-outline', dolu: 'file-tray-full' },
  market: { ad: 'Market', ikon: 'cart-outline', dolu: 'cart' },
  plan: { ad: 'Plan', ikon: 'calendar-outline', dolu: 'calendar' },
};

/** Alt sekme çubuğu: aktif sekme renkli hapla vurgulanır; Market ve Dolap canlı rozet taşır. */
export function SekmeCubugu({ state, navigation }: Props) {
  const { palet, koyu } = useTema();
  const insets = useSafeAreaInsets();
  const alinacak = useAlisveris((s) => s.kalemler.filter((k) => !k.alindi).length);
  // Bozulmak üzere (≤1 gün) ürün varsa Dolap sekmesinde uyarı noktası.
  const acilVar = useDolap((s) => {
    const esik = Date.now() + GUN_MS;
    return s.kalemler.some((k) => k.sktMs != null && k.sktMs <= esik);
  });

  return (
    <View
      style={{
        backgroundColor: palet.kart,
        borderTopWidth: koyu ? 1 : 0,
        borderTopColor: palet.cizgi,
        paddingBottom: insets.bottom,
        boxShadow: koyu ? undefined : '0 -4px 20px rgba(60,35,10,0.07)',
      }}
    >
      <View
        accessibilityRole="tablist"
        style={{
          flexDirection: 'row',
          height: SekmeCubuguYuksekligi,
          width: '100%',
          maxWidth: 720,
          alignSelf: 'center',
          paddingHorizontal: 6,
        }}
      >
        {state.routes.map((rota, i) => {
          const tanim = SEKMELER[rota.name];
          if (!tanim) return null;
          const odak = state.index === i;
          const rozet = rota.name === 'market' && alinacak > 0 ? alinacak : 0;
          const nokta = rota.name === 'dolap' && acilVar;
          return (
            <Pressable
              key={rota.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: odak }}
              accessibilityLabel={rozet ? `${tanim.ad}, ${rozet} ürün` : tanim.ad}
              onPress={() => {
                const olay = navigation.emit({ type: 'tabPress', target: rota.key, canPreventDefault: true });
                if (!odak && !olay.defaultPrevented) {
                  Haptics.selectionAsync().catch(() => {});
                  navigation.navigate(rota.name, rota.params);
                }
              }}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 }}
            >
              <View
                style={{
                  width: 56,
                  height: 30,
                  borderRadius: 15,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: odak ? palet.birincilYumusak : 'transparent',
                }}
              >
                <Ionicons name={odak ? tanim.dolu : tanim.ikon} size={21} color={odak ? palet.birincil : palet.metinIkincil} />
                {rozet > 0 ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: -3,
                      right: 4,
                      minWidth: 18,
                      height: 18,
                      borderRadius: 9,
                      paddingHorizontal: 4,
                      backgroundColor: palet.birincil,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderWidth: 2,
                      borderColor: palet.kart,
                    }}
                  >
                    <Yazi varyant="mini" style={{ color: palet.birincilUstu, fontSize: 10, lineHeight: 12 }}>
                      {rozet > 99 ? '99+' : rozet}
                    </Yazi>
                  </View>
                ) : null}
                {nokta ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: 1,
                      right: 12,
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: palet.amber,
                      borderWidth: 2,
                      borderColor: palet.kart,
                    }}
                  />
                ) : null}
              </View>
              <Yazi
                varyant="mini"
                style={{
                  color: odak ? palet.birincil : palet.metinIkincil,
                  fontFamily: odak ? 'Inter_600SemiBold' : 'Inter_500Medium',
                  fontSize: 11,
                  lineHeight: 14,
                }}
              >
                {tanim.ad}
              </Yazi>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

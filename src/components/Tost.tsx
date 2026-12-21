import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, SekmeCubuguYuksekligi, Yaricap, golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';
import { useTost } from '@/stores/tost';

/** Kök layout'ta bir kez yerleşir; her yeni mesajda yukarı kayarak belirir, ~2,6 sn sonra kaybolur. */
export function Tost() {
  const { palet } = useTema();
  const insets = useSafeAreaInsets();
  const mesaj = useTost((s) => s.mesaj);
  const kapat = useTost((s) => s.kapat);
  const gorunurluk = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!mesaj) return;
    const yerel = Platform.OS !== 'web';
    Animated.spring(gorunurluk, { toValue: 1, useNativeDriver: yerel, speed: 18, bounciness: 6 }).start();
    const zamanlayici = setTimeout(
      () => {
        Animated.timing(gorunurluk, { toValue: 0, duration: 180, useNativeDriver: yerel }).start(() => kapat());
      },
      mesaj.eylem ? 4200 : 2600,
    );
    return () => clearTimeout(zamanlayici);
  }, [mesaj, gorunurluk, kapat]);

  if (!mesaj) return null;
  return (
    <Animated.View
      pointerEvents="box-none"
      accessibilityLiveRegion="polite"
      style={{
        position: 'absolute',
        left: Bosluk.l,
        right: Bosluk.l,
        bottom: insets.bottom + SekmeCubuguYuksekligi + Bosluk.m,
        alignItems: 'center',
        opacity: gorunurluk,
        transform: [{ translateY: gorunurluk.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: Bosluk.s,
          maxWidth: 520,
          backgroundColor: palet.metin,
          borderRadius: Yaricap.m,
          paddingVertical: Bosluk.m,
          paddingHorizontal: Bosluk.l,
          boxShadow: golge(palet, 'l'),
        }}
      >
        <Ionicons name={mesaj.ikon ?? 'checkmark-circle'} size={20} color={palet.zemin} />
        <Yazi varyant="etiket" style={{ color: palet.zemin, flexShrink: 1 }}>
          {mesaj.metin}
        </Yazi>
        {mesaj.eylem ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={mesaj.eylem.ad}
            hitSlop={10}
            onPress={() => {
              mesaj.eylem?.calistir();
              kapat();
            }}
            style={{ paddingLeft: Bosluk.s }}
          >
            <Yazi varyant="etiket" style={{ color: palet.birincilYumusak, fontFamily: 'Inter_600SemiBold' }}>
              {mesaj.eylem.ad}
            </Yazi>
          </Pressable>
        ) : null}
      </View>
    </Animated.View>
  );
}

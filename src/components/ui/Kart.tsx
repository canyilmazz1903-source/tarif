import type { PropsWithChildren } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { Bosluk, Yaricap, golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

/** Beyaz, yumuşak gölgeli yüzey. Çizgi yerine derinlikle ayrışır. */
export function Kart({
  children,
  style,
  dolgu = Bosluk.l,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle>; dolgu?: number }>) {
  const { palet, koyu } = useTema();
  return (
    <View
      style={[
        {
          backgroundColor: palet.kart,
          borderRadius: Yaricap.l,
          padding: dolgu,
          boxShadow: golge(palet, 's'),
          borderWidth: koyu ? 1 : 0,
          borderColor: palet.cizgi,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

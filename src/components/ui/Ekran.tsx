import type { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTema } from '@/hooks/use-tema';

/** Ekran zemini + üst güvenli alan. Geniş ekranda (tablet/web) içerik ortalanır. */
export function Ekran({ children, ustBosluk = true }: PropsWithChildren<{ ustBosluk?: boolean }>) {
  const { palet } = useTema();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: palet.zemin, paddingTop: ustBosluk ? insets.top : 0 }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center' }}>{children}</View>
    </View>
  );
}

import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { IkonDugme } from '@/components/ui/IkonDugme';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';

/** Yığın (stack) ekranlarının üst barı: geri düğmesi + başlık + isteğe bağlı sağ eylemler. */
export function UstBar({ baslik, aciklama, sag }: { baslik: string; aciklama?: string; sag?: ReactNode }) {
  const router = useRouter();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, paddingHorizontal: Bosluk.l, paddingTop: Bosluk.s, paddingBottom: Bosluk.m }}>
      <IkonDugme
        ikon="chevron-back"
        etiket="Geri dön"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
      <View style={{ flex: 1 }}>
        <Yazi varyant="baslik" accessibilityRole="header" numberOfLines={1}>
          {baslik}
        </Yazi>
        {aciklama ? (
          <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
            {aciklama}
          </Yazi>
        ) : null}
      </View>
      {sag}
    </View>
  );
}

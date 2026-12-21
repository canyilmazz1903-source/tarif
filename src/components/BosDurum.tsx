import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { IkonAdi } from '@/components/ui/Buton';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  ikon?: IkonAdi;
  /** Geriye dönük: emoji verilirse ikon yerine o gösterilir. */
  emoji?: string;
  baslik: string;
  aciklama: string;
  children?: ReactNode;
}

export function BosDurum({ ikon = 'restaurant-outline', emoji, baslik, aciklama, children }: Props) {
  const { palet } = useTema();
  return (
    <View style={{ alignItems: 'center', gap: Bosluk.s, paddingVertical: Bosluk.xxl, paddingHorizontal: Bosluk.xl }}>
      <View
        style={{
          width: 84,
          height: 84,
          borderRadius: 42,
          backgroundColor: palet.birincilYumusak,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: Bosluk.s,
        }}
      >
        {emoji ? (
          <Yazi style={{ fontSize: 36, lineHeight: 44 }}>{emoji}</Yazi>
        ) : (
          <Ionicons name={ikon} size={38} color={palet.birincil} />
        )}
      </View>
      <Yazi varyant="baslik" style={{ textAlign: 'center' }}>
        {baslik}
      </Yazi>
      <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center', maxWidth: 320 }}>
        {aciklama}
      </Yazi>
      {children ? <View style={{ paddingTop: Bosluk.m, gap: Bosluk.s, alignSelf: 'stretch' }}>{children}</View> : null}
    </View>
  );
}

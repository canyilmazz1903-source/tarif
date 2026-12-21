import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  baslik: string;
  aciklama?: string;
  /** Sağdaki "Tümü" bağlantısı. */
  eylem?: { ad: string; onPress: () => void };
  dolgu?: boolean;
}

export function BolumBasligi({ baslik, aciklama, eylem, dolgu = true }: Props) {
  const { palet } = useTema();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: Bosluk.m,
        paddingHorizontal: dolgu ? Bosluk.l : 0,
      }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Yazi varyant="baslik" accessibilityRole="header">
          {baslik}
        </Yazi>
        {aciklama ? (
          <Yazi varyant="kucuk" renk="metinIkincil">
            {aciklama}
          </Yazi>
        ) : null}
      </View>
      {eylem ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${baslik}: ${eylem.ad}`}
          onPress={eylem.onPress}
          hitSlop={12}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 2, paddingBottom: 3 }}
        >
          <Yazi varyant="etiket" renk="birincil" style={{ fontFamily: 'Inter_600SemiBold' }}>
            {eylem.ad}
          </Yazi>
          <Ionicons name="chevron-forward" size={14} color={palet.birincil} />
        </Pressable>
      ) : null}
    </View>
  );
}

import { Pressable, View } from 'react-native';

import { Yazi } from '@/components/ui/Yazi';
import { Yaricap, golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props<T extends string> {
  secenekler: Array<{ key: T; ad: string }>;
  secili: T;
  onSec: (k: T) => void;
}

/** iOS tarzı bölmeli seçici — iki-üç görünüm arasında geçiş. */
export function Segment<T extends string>({ secenekler, secili, onSec }: Props<T>) {
  const { palet } = useTema();
  return (
    <View
      accessibilityRole="tablist"
      style={{ flexDirection: 'row', backgroundColor: palet.kartIkincil, borderRadius: Yaricap.m, padding: 4 }}
    >
      {secenekler.map((s) => {
        const aktif = s.key === secili;
        return (
          <Pressable
            key={s.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: aktif }}
            accessibilityLabel={s.ad}
            onPress={() => onSec(s.key)}
            style={{
              flex: 1,
              minHeight: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: Yaricap.m - 4,
              backgroundColor: aktif ? palet.kart : 'transparent',
              boxShadow: aktif ? golge(palet, 's') : undefined,
              paddingHorizontal: 6,
            }}
          >
            <Yazi
              varyant="etiket"
              numberOfLines={1}
              style={{
                fontFamily: aktif ? 'Inter_600SemiBold' : 'Inter_500Medium',
                color: aktif ? palet.metin : palet.metinIkincil,
              }}
            >
              {s.ad}
            </Yazi>
          </Pressable>
        );
      })}
    </View>
  );
}

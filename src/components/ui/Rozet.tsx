import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import type { IkonAdi } from '@/components/ui/Buton';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

export type RozetTonu = 'notr' | 'birincil' | 'ikincil' | 'amber' | 'hata' | 'mavi';

interface Props {
  metin: string;
  ton?: RozetTonu;
  ikon?: IkonAdi;
}

export function Rozet({ metin, ton = 'notr', ikon }: Props) {
  const { palet } = useTema();
  const zemin = {
    notr: palet.kartIkincil,
    birincil: palet.birincilYumusak,
    ikincil: palet.ikincilYumusak,
    amber: palet.amberYumusak,
    hata: palet.hataYumusak,
    mavi: palet.maviYumusak,
  }[ton];
  const renk = {
    notr: palet.metinIkincil,
    birincil: palet.birincil,
    ikincil: palet.ikincil,
    amber: palet.amber,
    hata: palet.hata,
    mavi: palet.mavi,
  }[ton];
  return (
    <View
      style={{
        backgroundColor: zemin,
        borderRadius: Yaricap.tam,
        paddingHorizontal: Bosluk.s + 2,
        paddingVertical: 4,
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {ikon ? <Ionicons name={ikon} size={12} color={renk} /> : null}
      <Yazi varyant="kucuk" numberOfLines={1} style={{ color: renk, fontFamily: 'Inter_600SemiBold' }}>
        {metin}
      </Yazi>
    </View>
  );
}

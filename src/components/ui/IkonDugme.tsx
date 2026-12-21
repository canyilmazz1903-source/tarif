import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { Basilir } from '@/components/ui/Basilir';
import type { IkonAdi } from '@/components/ui/Buton';
import { Yazi } from '@/components/ui/Yazi';
import { golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  ikon: IkonAdi;
  etiket: string;
  onPress: () => void;
  boy?: number;
  /** 'kart': beyaz yuvarlak (görsel üstü), 'duz': zeminsiz, 'yumusak': ikincil zemin. */
  varyant?: 'kart' | 'duz' | 'yumusak' | 'birincil';
  renk?: string;
  rozet?: number;
}

export function IkonDugme({ ikon, etiket, onPress, boy = 42, varyant = 'yumusak', renk, rozet }: Props) {
  const { palet } = useTema();
  const zemin =
    varyant === 'kart'
      ? palet.kart
      : varyant === 'yumusak'
        ? palet.kartIkincil
        : varyant === 'birincil'
          ? palet.birincil
          : 'transparent';
  return (
    <Basilir
      accessibilityLabel={etiket}
      onPress={onPress}
      hitSlop={Math.max(0, (44 - boy) / 2)}
      olcek={0.9}
      titresim
      style={{
        width: boy,
        height: boy,
        borderRadius: boy / 2,
        backgroundColor: zemin,
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: varyant === 'kart' ? golge(palet, 's') : undefined,
      }}
    >
      <Ionicons
        name={ikon}
        size={Math.round(boy * 0.5)}
        color={renk ?? (varyant === 'birincil' ? palet.birincilUstu : palet.metin)}
      />
      {rozet != null && rozet > 0 ? (
        <View
          style={{
            position: 'absolute',
            top: -2,
            right: -2,
            minWidth: 18,
            height: 18,
            borderRadius: 9,
            paddingHorizontal: 4,
            backgroundColor: palet.birincil,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Yazi varyant="mini" style={{ color: palet.birincilUstu, fontSize: 10, lineHeight: 12 }}>
            {rozet > 99 ? '99+' : rozet}
          </Yazi>
        </View>
      ) : null}
    </Basilir>
  );
}

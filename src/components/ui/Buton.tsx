import Ionicons from '@expo/vector-icons/Ionicons';
import type { StyleProp, ViewStyle } from 'react-native';

import { Basilir } from '@/components/ui/Basilir';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, DokunmaHedefi, Yaricap, golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

export type IkonAdi = keyof typeof Ionicons.glyphMap;

interface Props {
  baslik: string;
  onPress: () => void;
  varyant?: 'dolu' | 'yumusak' | 'cizgili' | 'notr' | 'yesil';
  buyuk?: boolean;
  kucuk?: boolean;
  ikon?: IkonAdi;
  sagIkon?: IkonAdi;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Buton({
  baslik,
  onPress,
  varyant = 'dolu',
  buyuk = false,
  kucuk = false,
  ikon,
  sagIkon,
  disabled = false,
  style,
  accessibilityLabel,
}: Props) {
  const { palet } = useTema();
  const zemin =
    varyant === 'dolu'
      ? palet.birincil
      : varyant === 'yesil'
        ? palet.ikincil
        : varyant === 'yumusak'
          ? palet.birincilYumusak
          : varyant === 'notr'
            ? palet.kartIkincil
            : 'transparent';
  const metinRengi =
    varyant === 'dolu' || varyant === 'yesil'
      ? palet.birincilUstu
      : varyant === 'notr'
        ? palet.metin
        : palet.birincil;
  const boy = buyuk ? 56 : kucuk ? 38 : DokunmaHedefi + 4;

  return (
    <Basilir
      accessibilityLabel={accessibilityLabel ?? baslik}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      titresim
      style={[
        {
          minHeight: boy,
          borderRadius: buyuk ? Yaricap.l : Yaricap.m,
          backgroundColor: zemin,
          borderWidth: varyant === 'cizgili' ? 1.5 : 0,
          borderColor: palet.birincil,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Bosluk.s,
          paddingHorizontal: kucuk ? Bosluk.l : Bosluk.xl,
          paddingVertical: kucuk ? Bosluk.s : Bosluk.m,
          boxShadow: varyant === 'dolu' && !disabled ? golge(palet, 'm') : undefined,
        },
        style,
      ]}
    >
      {ikon ? <Ionicons name={ikon} size={buyuk ? 22 : 18} color={metinRengi} /> : null}
      <Yazi
        varyant={buyuk ? 'altBaslik' : 'etiket'}
        numberOfLines={1}
        style={{ color: metinRengi, fontSize: buyuk ? 17 : kucuk ? 13 : 15, fontFamily: 'Inter_600SemiBold' }}
      >
        {baslik}
      </Yazi>
      {sagIkon ? <Ionicons name={sagIkon} size={buyuk ? 22 : 18} color={metinRengi} /> : null}
    </Basilir>
  );
}

import { Text, type TextProps } from 'react-native';

import { Font, type Palet } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

type Varyant = 'vitrin' | 'devBaslik' | 'baslik' | 'altBaslik' | 'govde' | 'etiket' | 'kucuk' | 'mini';

const STILLER: Record<
  Varyant,
  { fontFamily: string; fontSize: number; lineHeight: number; letterSpacing?: number }
> = {
  vitrin: { fontFamily: Font.baslikKalin, fontSize: 34, lineHeight: 40, letterSpacing: -0.5 },
  devBaslik: { fontFamily: Font.baslikKalin, fontSize: 28, lineHeight: 34, letterSpacing: -0.3 },
  baslik: { fontFamily: Font.baslik, fontSize: 21, lineHeight: 27, letterSpacing: -0.2 },
  altBaslik: { fontFamily: Font.govdeKalin, fontSize: 16, lineHeight: 22 },
  govde: { fontFamily: Font.govde, fontSize: 15, lineHeight: 22 },
  etiket: { fontFamily: Font.govdeOrta, fontSize: 13, lineHeight: 18 },
  kucuk: { fontFamily: Font.govde, fontSize: 12, lineHeight: 16 },
  mini: { fontFamily: Font.govdeKalin, fontSize: 11, lineHeight: 14, letterSpacing: 0.6 },
};

export type YaziRengi = keyof Pick<
  Palet,
  'metin' | 'metinIkincil' | 'metinSoluk' | 'birincil' | 'ikincil' | 'hata' | 'amber' | 'mavi'
>;

interface Props extends TextProps {
  varyant?: Varyant;
  renk?: YaziRengi;
}

export function Yazi({ varyant = 'govde', renk = 'metin', style, ...rest }: Props) {
  const { palet } = useTema();
  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={1.35}
      style={[STILLER[varyant], { color: palet[renk] }, style]}
      {...rest}
    />
  );
}

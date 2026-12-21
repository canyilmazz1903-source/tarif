import Ionicons from '@expo/vector-icons/Ionicons';

import { Basilir } from '@/components/ui/Basilir';
import type { IkonAdi } from '@/components/ui/Buton';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  baslik: string;
  secili?: boolean;
  onPress?: () => void;
  ikon?: IkonAdi;
  /** Seçiliyken sağda ✕ göster (kaldırılabilir çip). */
  kaldirilabilir?: boolean;
  kucuk?: boolean;
  disabled?: boolean;
}

export function Cip({ baslik, secili = false, onPress, ikon, kaldirilabilir, kucuk, disabled }: Props) {
  const { palet } = useTema();
  const renk = secili ? palet.birincilUstu : palet.metin;
  return (
    <Basilir
      accessibilityState={{ selected: secili, disabled }}
      accessibilityLabel={baslik}
      onPress={onPress}
      disabled={disabled}
      titresim
      olcek={0.95}
      style={{
        minHeight: kucuk ? 32 : 38,
        paddingHorizontal: kucuk ? Bosluk.m : Bosluk.l,
        borderRadius: Yaricap.tam,
        backgroundColor: secili ? palet.birincil : palet.kart,
        borderWidth: 1,
        borderColor: secili ? palet.birincil : palet.cizgi,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
      }}
    >
      {ikon ? <Ionicons name={ikon} size={kucuk ? 14 : 16} color={secili ? renk : palet.birincil} /> : null}
      <Yazi varyant={kucuk ? 'kucuk' : 'etiket'} style={{ color: renk, fontFamily: 'Inter_500Medium' }}>
        {baslik}
      </Yazi>
      {kaldirilabilir && secili ? <Ionicons name="close" size={14} color={renk} /> : null}
    </Basilir>
  );
}

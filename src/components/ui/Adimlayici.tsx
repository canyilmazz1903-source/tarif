import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { Basilir } from '@/components/ui/Basilir';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  deger: string;
  altYazi?: string;
  onAzalt: () => void;
  onArtir: () => void;
  azaltEtiket: string;
  artirEtiket: string;
  azaltPasif?: boolean;
  artirPasif?: boolean;
  boy?: number;
}

/** − değer + : porsiyon, kişi, stok miktarı için ortak kontrol. */
export function Adimlayici({
  deger,
  altYazi,
  onAzalt,
  onArtir,
  azaltEtiket,
  artirEtiket,
  azaltPasif,
  artirPasif,
  boy = 40,
}: Props) {
  const { palet } = useTema();
  const dugme = (ikon: 'remove' | 'add', onPress: () => void, etiket: string, pasif?: boolean) => (
    <Basilir
      accessibilityLabel={etiket}
      onPress={onPress}
      disabled={pasif}
      titresim
      olcek={0.9}
      hitSlop={(44 - boy) / 2}
      style={{
        width: boy,
        height: boy,
        borderRadius: boy / 2,
        backgroundColor: palet.kartIkincil,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={ikon} size={20} color={palet.metin} />
    </Basilir>
  );
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
      {dugme('remove', onAzalt, azaltEtiket, azaltPasif)}
      <View style={{ alignItems: 'center', minWidth: 56 }} accessibilityLiveRegion="polite">
        <Yazi varyant="altBaslik">{deger}</Yazi>
        {altYazi ? (
          <Yazi varyant="kucuk" renk="metinIkincil">
            {altYazi}
          </Yazi>
        ) : null}
      </View>
      {dugme('add', onArtir, artirEtiket, artirPasif)}
    </View>
  );
}

import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, TextInput, View } from 'react-native';

import { Bosluk, Font, Yaricap, golge } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  deger: string;
  onDegis: (s: string) => void;
  yerTutucu: string;
  onGonder?: () => void;
  otomatikOdak?: boolean;
  ikon?: keyof typeof Ionicons.glyphMap;
}

export function AramaKutusu({ deger, onDegis, yerTutucu, onGonder, otomatikOdak, ikon = 'search' }: Props) {
  const { palet } = useTema();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: palet.kart,
        borderRadius: Yaricap.m,
        paddingLeft: Bosluk.m,
        minHeight: 48,
        boxShadow: golge(palet, 's'),
        borderWidth: 1,
        borderColor: palet.cizgi,
      }}
    >
      <Ionicons name={ikon} size={20} color={palet.metinSoluk} />
      <TextInput
        value={deger}
        onChangeText={onDegis}
        placeholder={yerTutucu}
        placeholderTextColor={palet.metinSoluk}
        accessibilityLabel={yerTutucu}
        returnKeyType={onGonder ? 'done' : 'search'}
        onSubmitEditing={onGonder}
        autoCorrect={false}
        autoFocus={otomatikOdak}
        style={[
          {
            flex: 1,
            paddingHorizontal: Bosluk.s,
            minHeight: 48,
            color: palet.metin,
            fontFamily: Font.govde,
            fontSize: 15,
          },
          // Web'de tarayıcının mavi odak çerçevesi kartın köşesini bozmasın.
          { outlineStyle: 'none' } as object,
        ]}
      />
      {deger.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Temizle"
          onPress={() => onDegis('')}
          style={{ width: 44, height: 48, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="close-circle" size={20} color={palet.metinSoluk} />
        </Pressable>
      ) : null}
    </View>
  );
}

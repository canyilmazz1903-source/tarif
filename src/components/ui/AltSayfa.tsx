import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IkonDugme } from '@/components/ui/IkonDugme';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { useTema } from '@/hooks/use-tema';

interface Props {
  acik: boolean;
  kapat: () => void;
  baslik?: string;
  aciklama?: string;
  children: ReactNode;
  /** Sabit alt bölüm (onay düğmeleri) — kaydırılan içeriğin dışında kalır. */
  alt?: ReactNode;
  /** true: ekranın %92'sine kadar uzar (uzun listeler). */
  uzun?: boolean;
  kaydirma?: boolean;
}

/** Alttan açılan sayfa: hızlı düzenleme ve seçimler için — ekran değiştirmeden iş bitirir. */
export function AltSayfa({ acik, kapat, baslik, aciklama, children, alt, uzun = false, kaydirma = true }: Props) {
  const { palet } = useTema();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={acik} transparent animationType="slide" onRequestClose={kapat} statusBarTranslucent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end' }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kapat"
          onPress={kapat}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,10,6,0.45)' }}
        />
        <View
          style={{
            backgroundColor: palet.zemin,
            borderTopLeftRadius: Yaricap.xl,
            borderTopRightRadius: Yaricap.xl,
            maxHeight: uzun ? '92%' : '85%',
            height: uzun ? '92%' : undefined,
            width: '100%',
            maxWidth: 720,
            alignSelf: 'center',
            paddingBottom: insets.bottom + Bosluk.m,
          }}
        >
          <View style={{ alignItems: 'center', paddingTop: Bosluk.s }}>
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: palet.cizgi }} />
          </View>
          {baslik ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: Bosluk.m,
                paddingHorizontal: Bosluk.l,
                paddingTop: Bosluk.m,
                paddingBottom: Bosluk.s,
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
              <IkonDugme ikon="close" etiket="Kapat" onPress={kapat} boy={36} />
            </View>
          ) : null}
          {kaydirma ? (
            <ScrollView
              style={{ flexGrow: uzun ? 1 : 0 }}
              contentContainerStyle={{ padding: Bosluk.l, paddingTop: Bosluk.s, gap: Bosluk.l }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          ) : (
            <View style={{ flex: uzun ? 1 : undefined }}>{children}</View>
          )}
          {alt ? (
            <View style={{ paddingHorizontal: Bosluk.l, paddingTop: Bosluk.s, gap: Bosluk.s }}>{alt}</View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

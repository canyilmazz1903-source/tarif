import * as Haptics from 'expo-haptics';
import { useRef, type ReactNode } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  type AccessibilityRole,
  type AccessibilityState,
  type Insets,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

interface Props {
  onPress?: () => void;
  onLongPress?: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  /** Basılınca küçülme oranı (1 = kapalı). */
  olcek?: number;
  /** Dokunuşta hafif titreşim. */
  titresim?: boolean;
  hitSlop?: number | Insets;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  accessibilityHint?: string;
  testID?: string;
}

/** Dış kutuya (Pressable) taşınması gereken yerleşim özellikleri; görünüm içteki animasyonlu katmanda kalır. */
const DIS_ANAHTARLAR = [
  'flex',
  'flexGrow',
  'flexShrink',
  'flexBasis',
  'alignSelf',
  'position',
  'top',
  'left',
  'right',
  'bottom',
  'zIndex',
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginHorizontal',
  'marginVertical',
] as const;

function stilAyir(style: StyleProp<ViewStyle>): { dis: ViewStyle; ic: ViewStyle } {
  const duz = (StyleSheet.flatten(style) ?? {}) as Record<string, unknown>;
  const dis: Record<string, unknown> = {};
  const ic: Record<string, unknown> = {};
  for (const [anahtar, deger] of Object.entries(duz)) {
    if ((DIS_ANAHTARLAR as readonly string[]).includes(anahtar)) dis[anahtar] = deger;
    else if ((anahtar === 'width' || anahtar === 'height') && typeof deger === 'string') {
      // Yüzdelik ölçü dış kutuya göre hesaplanmalı; iç katman onu doldurur.
      dis[anahtar] = deger;
      ic[anahtar] = '100%';
    } else ic[anahtar] = deger;
  }
  // Dış kutu esniyorsa iç katman da onu doldursun (içeriğe göre çökmeden).
  if (dis.flex != null || dis.flexGrow != null) ic.flexGrow = 1;
  return { dis: dis as ViewStyle, ic: ic as ViewStyle };
}

/** Tüm dokunulabilir yüzeylerin ortak davranışı: yaylı küçülme + isteğe bağlı haptik. */
export function Basilir({
  onPress,
  onLongPress,
  children,
  style,
  disabled = false,
  olcek = 0.97,
  titresim = false,
  hitSlop,
  accessibilityRole = 'button',
  ...erisilebilirlik
}: Props) {
  const deger = useRef(new Animated.Value(1)).current;
  const { dis, ic } = stilAyir(style);
  const git = (hedef: number) =>
    Animated.spring(deger, {
      toValue: hedef,
      useNativeDriver: Platform.OS !== 'web',
      speed: 40,
      bounciness: 6,
    }).start();

  return (
    <Pressable
      accessibilityRole={accessibilityRole}
      disabled={disabled}
      hitSlop={hitSlop}
      style={dis}
      onPressIn={() => git(olcek)}
      onPressOut={() => git(1)}
      onLongPress={onLongPress}
      onPress={() => {
        if (titresim) Haptics.selectionAsync().catch(() => {});
        onPress?.();
      }}
      {...erisilebilirlik}
    >
      <Animated.View style={[ic, { transform: [{ scale: deger }] }, disabled ? { opacity: 0.45 } : null]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

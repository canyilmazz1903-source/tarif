// Web önizlemesi için react-native-pager-view yedeği (paket yalnız native çalışır;
// metro.config.js web'de bu dosyaya yönlendirir). Yalnız aktif sayfayı gösterir,
// setPage ile değiştirilir — geliştirme sırasında arayüzü tarayıcıda görmek için yeterli.
import { Children, forwardRef, useImperativeHandle, useState, type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

interface Props {
  style?: StyleProp<ViewStyle>;
  initialPage?: number;
  onPageSelected?: (e: { nativeEvent: { position: number } }) => void;
  children?: ReactNode;
}

export interface PagerViewHandle {
  setPage: (i: number) => void;
}

const PagerView = forwardRef<PagerViewHandle, Props>(function PagerView(
  { style, initialPage = 0, onPageSelected, children },
  ref,
) {
  const [sayfa, setSayfa] = useState(initialPage);
  useImperativeHandle(ref, () => ({
    setPage: (i: number) => {
      setSayfa(i);
      onPageSelected?.({ nativeEvent: { position: i } });
    },
  }));
  return <View style={style}>{Children.toArray(children)[sayfa]}</View>;
});

export default PagerView;

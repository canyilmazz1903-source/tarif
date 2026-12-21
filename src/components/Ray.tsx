import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { BolumBasligi } from '@/components/BolumBasligi';
import { Bosluk } from '@/constants/theme';

interface Props {
  baslik: string;
  aciklama?: string;
  eylem?: { ad: string; onPress: () => void };
  children: ReactNode;
}

/** Başlıklı yatay kaydırmalı bölüm (tarif rayları). */
export function Ray({ baslik, aciklama, eylem, children }: Props) {
  return (
    <View style={{ gap: Bosluk.m }}>
      <BolumBasligi baslik={baslik} aciklama={aciklama} eylem={eylem} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.m, paddingBottom: 4 }}
      >
        {children}
      </ScrollView>
    </View>
  );
}

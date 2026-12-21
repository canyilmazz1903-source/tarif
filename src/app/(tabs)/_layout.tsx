import { Redirect, Tabs } from 'expo-router';

import { SekmeCubugu } from '@/components/SekmeCubugu';
import { useSktBildirimleri } from '@/hooks/use-skt-bildirimleri';
import { useTema } from '@/hooks/use-tema';
import { useAyarlar } from '@/stores/ayarlar';

export default function SekmeLayout() {
  const { palet } = useTema();
  const onboardingTamam = useAyarlar((s) => s.onboardingTamam);
  useSktBildirimleri();

  if (!onboardingTamam) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs
      tabBar={(props) => <SekmeCubugu {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: palet.zemin } }}
    >
      <Tabs.Screen name="index" options={{ title: 'Bugün' }} />
      <Tabs.Screen name="tarifler" options={{ title: 'Tarifler' }} />
      <Tabs.Screen name="dolap" options={{ title: 'Dolap' }} />
      <Tabs.Screen name="market" options={{ title: 'Market' }} />
      <Tabs.Screen name="plan" options={{ title: 'Plan' }} />
    </Tabs>
  );
}

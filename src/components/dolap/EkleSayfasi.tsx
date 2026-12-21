import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { MalzemeGorseli } from '@/components/TarifKarti';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { AramaKutusu } from '@/components/ui/AramaKutusu';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { DOLAP_MALZEMELERI, MALZEME_REYONLARI, TEMEL_KILER } from '@/data/malzeme-bilgi';
import { useTema } from '@/hooks/use-tema';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { normalize } from '@/lib/ara';
import { adAnahtari } from '@/lib/stok';

interface Props {
  acik: boolean;
  kapat: () => void;
  /** Zaten dolapta (ya da listede) olan adlar — işaretli ve pasif gösterilir. */
  mevcutlar: Set<string>;
  onEkle: (adlar: string[]) => void;
  baslik?: string;
  eylemAdi?: (n: number) => string;
  mevcutEtiketi?: string;
}

function Karo({ ad, secili, mevcut, mevcutEtiketi, onPress }: { ad: string; secili: boolean; mevcut: boolean; mevcutEtiketi: string; onPress: () => void }) {
  const { palet } = useTema();
  return (
    <Basilir
      onPress={onPress}
      disabled={mevcut}
      titresim
      olcek={0.94}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: secili || mevcut, disabled: mevcut }}
      accessibilityLabel={mevcut ? `${ad}, ${mevcutEtiketi}` : ad}
      style={{
        flex: 1,
        alignItems: 'center',
        gap: 6,
        paddingVertical: Bosluk.m,
        paddingHorizontal: 4,
        borderRadius: Yaricap.m,
        backgroundColor: secili ? palet.birincilYumusak : palet.kart,
        borderWidth: 1.5,
        borderColor: secili ? palet.birincil : 'transparent',
        opacity: mevcut ? 0.55 : 1,
      }}
    >
      <MalzemeGorseli ad={ad} boy={52} />
      <Yazi varyant="kucuk" numberOfLines={2} style={{ textAlign: 'center', fontFamily: 'Inter_500Medium', minHeight: 32 }}>
        {buyukHarfle(ad)}
      </Yazi>
      {secili || mevcut ? (
        <View style={{ position: 'absolute', top: 6, right: 6 }}>
          <Ionicons name="checkmark-circle" size={20} color={mevcut ? palet.ikincil : palet.birincil} />
        </View>
      ) : null}
    </Basilir>
  );
}

/** Görselli, reyonlara ayrılmış çoklu ürün seçici. Dolap ve market ekleme ekranlarının ortağı. */
export function EkleSayfasi({
  acik,
  kapat,
  mevcutlar,
  onEkle,
  baslik = 'Dolaba ekle',
  eylemAdi = (n) => (n === 0 ? 'Ürün seç' : `${n} ürünü dolaba ekle`),
  mevcutEtiketi = 'dolapta',
}: Props) {
  const [sorgu, setSorgu] = useState('');
  const [reyon, setReyon] = useState<string>('sik');
  const [secilenler, setSecilenler] = useState<string[]>([]);

  const adlar = useMemo(() => {
    const q = normalize(sorgu.trim());
    if (q) return DOLAP_MALZEMELERI.filter((m) => normalize(m.ad).includes(q)).map((m) => m.ad);
    if (reyon === 'sik') return TEMEL_KILER;
    const tanim = MALZEME_REYONLARI.find((r) => r.key === reyon);
    return DOLAP_MALZEMELERI.filter((m) => tanim?.kategoriler.includes(m.kategori))
      .map((m) => m.ad)
      .sort((a, b) => a.localeCompare(b, 'tr'));
  }, [sorgu, reyon]);

  const serbest = adAnahtari(sorgu);
  const serbestGoster = serbest.length >= 2 && !adlar.includes(serbest) && !mevcutlar.has(serbest);

  const toggle = (ad: string) => setSecilenler((s) => (s.includes(ad) ? s.filter((x) => x !== ad) : [...s, ad]));
  const kapatVeSifirla = () => {
    setSecilenler([]);
    setSorgu('');
    kapat();
  };
  const temelEksikleri = TEMEL_KILER.filter((a) => !mevcutlar.has(a));

  return (
    <AltSayfa
      acik={acik}
      kapat={kapatVeSifirla}
      baslik={baslik}
      uzun
      kaydirma={false}
      alt={
        <Buton
          baslik={eylemAdi(secilenler.length)}
          ikon="add"
          buyuk
          disabled={secilenler.length === 0}
          onPress={() => {
            onEkle(secilenler);
            kapatVeSifirla();
          }}
        />
      }
    >
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.m }}>
          <AramaKutusu deger={sorgu} onDegis={setSorgu} yerTutucu="Ürün ara (ör. domates, kıyma)" />
        </View>
        {sorgu.trim() ? null : (
          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s, paddingBottom: Bosluk.m }}>
              <Cip baslik="Sık kullanılan" ikon="star" secili={reyon === 'sik'} onPress={() => setReyon('sik')} />
              {MALZEME_REYONLARI.map((r) => (
                <Cip key={r.key} baslik={r.ad} secili={reyon === r.key} onPress={() => setReyon(r.key)} />
              ))}
            </ScrollView>
          </View>
        )}
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.l, gap: Bosluk.s }}>
          {reyon === 'sik' && !sorgu.trim() && temelEksikleri.length > 3 ? (
            <Buton
              baslik={`Hepsini seç (${temelEksikleri.length})`}
              varyant="yumusak"
              kucuk
              ikon="checkmark-done"
              onPress={() => setSecilenler((s) => [...new Set([...s, ...temelEksikleri])])}
            />
          ) : null}
          {serbestGoster ? (
            <Buton
              baslik={secilenler.includes(serbest) ? `“${serbest}” seçildi` : `“${serbest}” olarak ekle`}
              varyant={secilenler.includes(serbest) ? 'yumusak' : 'cizgili'}
              ikon={secilenler.includes(serbest) ? 'checkmark' : 'add'}
              onPress={() => toggle(serbest)}
            />
          ) : null}
          {Array.from({ length: Math.ceil(adlar.length / 3) }, (_, i) => adlar.slice(i * 3, i * 3 + 3)).map((sira) => (
            <View key={sira[0]} style={{ flexDirection: 'row', gap: Bosluk.s }}>
              {sira.map((ad) => (
                <Karo key={ad} ad={ad} secili={secilenler.includes(ad)} mevcut={mevcutlar.has(ad)} mevcutEtiketi={mevcutEtiketi} onPress={() => toggle(ad)} />
              ))}
              {sira.length < 3 ? Array.from({ length: 3 - sira.length }, (_, j) => <View key={j} style={{ flex: 1 }} />) : null}
            </View>
          ))}
          {adlar.length === 0 && !serbestGoster ? (
            <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center', paddingVertical: Bosluk.xl }}>
              Eşleşen ürün yok.
            </Yazi>
          ) : null}
        </ScrollView>
      </View>
    </AltSayfa>
  );
}

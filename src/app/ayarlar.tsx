import Ionicons from '@expo/vector-icons/Ionicons';
import Constants from 'expo-constants';
import { useMemo, useState, type ReactNode } from 'react';
import { Platform, ScrollView, Switch, View } from 'react-native';

import { UstBar } from '@/components/UstBar';
import { Adimlayici } from '@/components/ui/Adimlayici';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { AramaKutusu } from '@/components/ui/AramaKutusu';
import { Basilir } from '@/components/ui/Basilir';
import { Buton, type IkonAdi } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { Kart } from '@/components/ui/Kart';
import { Segment } from '@/components/ui/Segment';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { FIYAT_GUNCELLEME_TARIHI, MALZEMELER } from '@/data/malzemeler';
import { TARIFLER } from '@/data/tarifler';
import { useTema } from '@/hooks/use-tema';
import { KACINMA_GRUPLARI } from '@/lib/alerji';
import { normalize } from '@/lib/ara';
import { bildirimIzniIste } from '@/lib/bildirim';
import { useAlisveris } from '@/stores/alisveris';
import { useAyarlar, type PisirmeGorunumu, type TemaModu } from '@/stores/ayarlar';
import { useDolap } from '@/stores/dolap';
import { useGecmis } from '@/stores/gecmis';
import { usePlan } from '@/stores/plan';
import { tost } from '@/stores/tost';
import type { BeslenmeEtiketi } from '@/types/tarif';

const BESLENMELER: Array<{ key: BeslenmeEtiketi; ad: string }> = [
  { key: 'vejetaryen', ad: 'Vejetaryen' },
  { key: 'vegan', ad: 'Vegan' },
  { key: 'glutensiz', ad: 'Glutensiz' },
  { key: 'laktozsuz', ad: 'Laktozsuz' },
  { key: 'diyabetik-dostu', ad: 'Diyabetik dostu' },
];

function Bolum({ baslik, aciklama, children }: { baslik: string; aciklama?: string; children: ReactNode }) {
  return (
    <View style={{ gap: Bosluk.s }}>
      <View style={{ gap: 2, paddingHorizontal: Bosluk.xs }}>
        <Yazi varyant="mini" renk="metinIkincil">
          {baslik.toLocaleUpperCase('tr')}
        </Yazi>
        {aciklama ? (
          <Yazi varyant="kucuk" renk="metinIkincil">
            {aciklama}
          </Yazi>
        ) : null}
      </View>
      <Kart style={{ gap: Bosluk.m }}>{children}</Kart>
    </View>
  );
}

function AnahtarSatiri({ baslik, aciklama, deger, onDegis }: { baslik: string; aciklama: string; deger: boolean; onDegis: (v: boolean) => void }) {
  const { palet } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
          {baslik}
        </Yazi>
        <Yazi varyant="kucuk" renk="metinIkincil">
          {aciklama}
        </Yazi>
      </View>
      <Switch
        value={deger}
        onValueChange={onDegis}
        accessibilityLabel={baslik}
        trackColor={{ false: palet.cizgi, true: palet.birincil }}
        thumbColor={Platform.OS === 'android' ? palet.kart : undefined}
      />
    </View>
  );
}

function VeriSatiri({ ikon, baslik, deger, onSil }: { ikon: IkonAdi; baslik: string; deger: string; onSil?: () => void }) {
  const { palet } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, minHeight: 40 }}>
      <Ionicons name={ikon} size={20} color={palet.metinIkincil} />
      <View style={{ flex: 1 }}>
        <Yazi varyant="etiket">{baslik}</Yazi>
        <Yazi varyant="kucuk" renk="metinIkincil">
          {deger}
        </Yazi>
      </View>
      {onSil ? (
        <Basilir onPress={onSil} accessibilityLabel={`${baslik}: temizle`} hitSlop={10}>
          <Yazi varyant="etiket" renk="hata">
            Temizle
          </Yazi>
        </Basilir>
      ) : null}
    </View>
  );
}

export default function Ayarlar() {
  const ayarlar = useAyarlar();
  const dolapAdet = useDolap((s) => s.kalemler.length);
  const dolapTemizle = useDolap((s) => s.temizle);
  const listeAdet = useAlisveris((s) => s.kalemler.length);
  const listeTemizle = useAlisveris((s) => s.hepsiniTemizle);
  const planAdet = usePlan((s) => s.kayitlar.length);
  const planTemizle = usePlan((s) => s.hepsiniTemizle);
  const gecmisAdet = useGecmis((s) => s.pisirilenler.length);
  const gecmisTemizle = useGecmis((s) => s.temizle);

  const [malzemeAra, setMalzemeAra] = useState('');
  const [onay, setOnay] = useState<{ baslik: string; aciklama: string; calistir: () => void } | null>(null);

  const yiyemedikleriListesi = useMemo(() => {
    const q = normalize(malzemeAra.trim());
    if (!q) return ayarlar.yiyemedikleri;
    const eslesenler = MALZEMELER.filter((m) => normalize(m.ad).includes(q))
      .map((m) => m.ad)
      .slice(0, 12);
    return [...new Set([...ayarlar.yiyemedikleri, ...eslesenler])];
  }, [malzemeAra, ayarlar.yiyemedikleri]);

  const sktDegis = async (acik: boolean) => {
    if (!acik) {
      ayarlar.setSktBildirimleri(false);
      return;
    }
    if (Platform.OS === 'web') {
      tost('Hatırlatmalar telefonda çalışır', { ikon: 'alert-circle' });
      return;
    }
    const izin = await bildirimIzniIste();
    if (!izin) {
      tost('Bildirim izni verilmedi; telefon ayarlarından açabilirsin', { ikon: 'alert-circle' });
      return;
    }
    ayarlar.setSktBildirimleri(true);
  };

  const sor = (baslik: string, aciklama: string, calistir: () => void) => setOnay({ baslik, aciklama, calistir });

  return (
    <Ekran>
      <UstBar baslik="Ayarlar" />
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: Bosluk.l, paddingBottom: Bosluk.xxxl, gap: Bosluk.xl }}>
        <Bolum baslik="Sofra">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Yazi varyant="altBaslik" style={{ fontSize: 15 }}>
                Kaç kişilik pişiriyorsun?
              </Yazi>
              <Yazi varyant="kucuk" renk="metinIkincil">
                Tarif ölçüleri, haftalık plan ve market miktarları buna göre hesaplanır.
              </Yazi>
            </View>
            <Adimlayici
              deger={`${ayarlar.kisiSayisi}`}
              altYazi="kişi"
              onAzalt={() => ayarlar.setKisiSayisi(ayarlar.kisiSayisi - 1)}
              onArtir={() => ayarlar.setKisiSayisi(ayarlar.kisiSayisi + 1)}
              azaltEtiket="Kişi sayısını azalt"
              artirEtiket="Kişi sayısını artır"
              azaltPasif={ayarlar.kisiSayisi <= 1}
              artirPasif={ayarlar.kisiSayisi >= 12}
            />
          </View>
        </Bolum>

        <Bolum baslik="Beslenme tercihleri" aciklama="Öneriler ve haftalık menü bu tercihlere uyan tariflerden seçilir.">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
            {BESLENMELER.map((b) => (
              <Cip key={b.key} baslik={b.ad} secili={ayarlar.beslenmeTercihleri.includes(b.key)} onPress={() => ayarlar.toggleBeslenme(b.key)} />
            ))}
          </View>
        </Bolum>

        <Bolum baslik="Yiyemediklerim" aciklama="Bunları içeren tarifler hiçbir listede görünmez.">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
            {KACINMA_GRUPLARI.map((g) => (
              <Cip key={g.key} baslik={g.ad} secili={ayarlar.kacinmaGruplari.includes(g.key)} onPress={() => ayarlar.toggleKacinmaGrubu(g.key)} />
            ))}
          </View>
          <AramaKutusu deger={malzemeAra} onDegis={setMalzemeAra} yerTutucu="Malzeme ara (ör. patlıcan)" />
          {yiyemedikleriListesi.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
              {yiyemedikleriListesi.map((ad) => (
                <Cip key={ad} baslik={ad} secili={ayarlar.yiyemedikleri.includes(ad)} kaldirilabilir onPress={() => ayarlar.toggleYiyemedigi(ad)} />
              ))}
            </View>
          ) : null}
          <AnahtarSatiri
            baslik="Filtre açık"
            aciklama="Misafir için pişirirken geçici olarak kapatabilirsin."
            deger={ayarlar.alerjiFiltresiAcik}
            onDegis={ayarlar.setAlerjiFiltresiAcik}
          />
        </Bolum>

        <Bolum baslik="Görünüm">
          <Segment<TemaModu>
            secenekler={[
              { key: 'sistem', ad: 'Sistem' },
              { key: 'acik', ad: 'Açık' },
              { key: 'koyu', ad: 'Koyu' },
            ]}
            secili={ayarlar.temaModu}
            onSec={ayarlar.setTemaModu}
          />
        </Bolum>

        <Bolum baslik="Pişirme modu" aciklama="Tarifi pişirirken nasıl takip etmek istersin?">
          <Segment<PisirmeGorunumu>
            secenekler={[
              { key: 'adim', ad: 'Adım adım' },
              { key: 'sayfa', ad: 'Tek sayfada' },
            ]}
            secili={ayarlar.pisirmeGorunumu}
            onSec={ayarlar.setPisirmeGorunumu}
          />
        </Bolum>

        <Bolum baslik="Hatırlatmalar">
          <AnahtarSatiri
            baslik="Bozulmadan haber ver"
            aciklama="Dolabındaki ürünlerin son günü yaklaşınca sabah bir hatırlatma gelir."
            deger={ayarlar.sktBildirimleri}
            onDegis={sktDegis}
          />
        </Bolum>

        <Bolum baslik="Verilerim" aciklama="Tüm veriler yalnızca bu telefonda saklanır.">
          <VeriSatiri
            ikon="file-tray-full-outline"
            baslik="Dolap"
            deger={`${dolapAdet} ürün`}
            onSil={dolapAdet > 0 ? () => sor('Dolap boşaltılsın mı?', `${dolapAdet} ürün ve miktar bilgileri silinir.`, dolapTemizle) : undefined}
          />
          <VeriSatiri
            ikon="cart-outline"
            baslik="Market listesi"
            deger={`${listeAdet} ürün`}
            onSil={listeAdet > 0 ? () => sor('Market listesi silinsin mi?', `${listeAdet} ürün listeden kaldırılır.`, listeTemizle) : undefined}
          />
          <VeriSatiri
            ikon="calendar-outline"
            baslik="Haftalık plan"
            deger={`${planAdet} öğün`}
            onSil={planAdet > 0 ? () => sor('Plan temizlensin mi?', `${planAdet} planlı öğün silinir.`, planTemizle) : undefined}
          />
          <VeriSatiri
            ikon="flame-outline"
            baslik="Pişirme geçmişi"
            deger={`${gecmisAdet} kayıt`}
            onSil={gecmisAdet > 0 ? () => sor('Geçmiş silinsin mi?', 'Öneriler pişirdiklerini unutur; kişiselleştirme baştan başlar.', gecmisTemizle) : undefined}
          />
        </Bolum>

        <View style={{ alignItems: 'center', gap: 4 }}>
          <Yazi varyant="altBaslik">Tencere</Yazi>
          <Yazi varyant="kucuk" renk="metinIkincil" style={{ textAlign: 'center' }}>
            Sürüm {Constants.expoConfig?.version ?? '2.0.0'} · {TARIFLER.length} tarif · tamamı internetsiz
          </Yazi>
          <Yazi varyant="kucuk" renk="metinSoluk" style={{ textAlign: 'center' }}>
            Maliyetler {FIYAT_GUNCELLEME_TARIHI} ortalama market fiyatlarıyla tahminidir.
          </Yazi>
        </View>
      </ScrollView>

      <AltSayfa
        acik={onay != null}
        kapat={() => setOnay(null)}
        baslik={onay?.baslik}
        aciklama={onay?.aciklama}
        alt={
          <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
            <Buton baslik="Vazgeç" varyant="notr" style={{ flex: 1 }} onPress={() => setOnay(null)} />
            <Buton
              baslik="Evet, sil"
              ikon="trash-outline"
              style={{ flex: 1 }}
              onPress={() => {
                onay?.calistir();
                setOnay(null);
                tost('Silindi', { ikon: 'checkmark-circle' });
              }}
            />
          </View>
        }
      >
        <Yazi varyant="govde" renk="metinIkincil">
          Bu işlem geri alınamaz.
        </Yazi>
      </AltSayfa>
    </Ekran>
  );
}

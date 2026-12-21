import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { MalzemeGorseli } from '@/components/TarifKarti';
import { Adimlayici } from '@/components/ui/Adimlayici';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { YERLER, malzemeBilgi } from '@/data/malzeme-bilgi';
import { buyukHarfle } from '@/lib/alisveris-motoru';
import { azMi, gramYazi, miktarAdimi, sktBilgisi, stokYazi, type DolapKalemi } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useDolap } from '@/stores/dolap';
import { tost } from '@/stores/tost';

const SKT_SECENEKLERI: Array<{ gun: number; ad: string }> = [
  { gun: 2, ad: '2 gün' },
  { gun: 5, ad: '5 gün' },
  { gun: 7, ad: '1 hafta' },
  { gun: 14, ad: '2 hafta' },
  { gun: 30, ad: '1 ay' },
];

function Bolum({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: Bosluk.s }}>
      <Yazi varyant="mini" renk="metinIkincil">
        {baslik.toLocaleUpperCase('tr')}
      </Yazi>
      {children}
    </View>
  );
}

/** Dolaptaki tek ürünün düzenleme sayfası: miktar, durum, yer, tazelik ve hızlı eylemler. */
export function KalemSayfasi({ kalem, kapat, simdiMs }: { kalem: DolapKalemi | null; kapat: () => void; simdiMs: number }) {
  const router = useRouter();
  const dolap = useDolap();
  const markete = useAlisveris((s) => s.ekle);

  if (!kalem) return <AltSayfa acik={false} kapat={kapat}>{null}</AltSayfa>;

  const ad = kalem.ad;
  const adim = miktarAdimi(ad);
  const skt = sktBilgisi(kalem, simdiMs);
  const az = azMi(kalem);

  const marketeEkle = () => {
    markete(ad);
    tost(`${buyukHarfle(ad)} market listesine eklendi`, { ikon: 'cart' });
  };

  return (
    <AltSayfa
      acik
      kapat={kapat}
      alt={
        <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
          <Buton
            baslik="Bitti"
            varyant="notr"
            ikon="close-circle-outline"
            style={{ flex: 1 }}
            onPress={() => {
              dolap.cikar(ad);
              kapat();
              tost(`${buyukHarfle(ad)} dolaptan çıkarıldı`, {
                ikon: 'file-tray-full',
                eylem: { ad: 'Markete ekle', calistir: () => markete(ad) },
              });
            }}
          />
          <Buton baslik="Markete ekle" varyant="yumusak" ikon="cart" style={{ flex: 1.3 }} onPress={marketeEkle} />
        </View>
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
        <MalzemeGorseli ad={ad} boy={64} />
        <View style={{ flex: 1, gap: 2 }}>
          <Yazi varyant="devBaslik" style={{ fontSize: 24, lineHeight: 30 }}>
            {buyukHarfle(ad)}
          </Yazi>
          <Yazi varyant="etiket" renk={skt && skt.durum !== 'iyi' ? 'amber' : 'metinIkincil'}>
            {stokYazi(kalem)}
            {skt ? ` · ${skt.metin}` : ''}
          </Yazi>
        </View>
      </View>

      <Bolum baslik="Miktar">
        {kalem.gram == null ? (
          <Kart dolgu={Bosluk.m} style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
            <Yazi varyant="kucuk" renk="metinIkincil" style={{ flex: 1, fontSize: 13, lineHeight: 18 }}>
              Miktar girersen tarifler için yetip yetmediğini ve pişirdikçe ne kaldığını takip ederiz.
            </Yazi>
            <Buton baslik="Miktar gir" kucuk varyant="yumusak" onPress={() => dolap.miktarAyarla(ad, malzemeBilgi(ad).paketGram)} />
          </Kart>
        ) : (
          <Kart dolgu={Bosluk.m} style={{ gap: Bosluk.s, alignItems: 'center' }}>
            <Adimlayici
              deger={gramYazi(ad, kalem.gram)}
              onAzalt={() => dolap.miktarAyarla(ad, Math.max(adim, kalem.gram! - adim))}
              onArtir={() => dolap.miktarAyarla(ad, kalem.gram! + adim)}
              azaltEtiket="Miktarı azalt"
              artirEtiket="Miktarı artır"
              azaltPasif={kalem.gram <= adim}
              boy={46}
            />
            <Buton baslik="Miktarı takip etme" kucuk varyant="notr" onPress={() => dolap.miktarAyarla(ad, null)} />
          </Kart>
        )}
      </Bolum>

      <Bolum baslik="Durum">
        <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
          <Cip baslik="Yeterli" ikon="checkmark-circle" secili={!az} onPress={() => dolap.azIsaretle(ad, false)} />
          <Cip baslik="Azaldı" ikon="alert-circle" secili={az} onPress={() => dolap.azIsaretle(ad, true)} />
        </View>
      </Bolum>

      <Bolum baslik="Nerede duruyor?">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
          {YERLER.map((y) => (
            <Cip key={y.key} baslik={y.ad} ikon={y.ikon} secili={kalem.yer === y.key} onPress={() => dolap.yerAyarla(ad, y.key)} />
          ))}
        </View>
      </Bolum>

      <Bolum baslik="Ne zamana kadar dayanır?">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
          {SKT_SECENEKLERI.map((s) => (
            <Cip key={s.gun} baslik={s.ad} secili={skt?.gun === s.gun} onPress={() => dolap.sktAyarla(ad, s.gun)} />
          ))}
          <Cip baslik="Takip etme" secili={kalem.sktMs == null} onPress={() => dolap.sktAyarla(ad, null)} />
        </View>
      </Bolum>

      <Buton
        baslik="Bu malzemeyle tarifler"
        varyant="cizgili"
        sagIkon="chevron-forward"
        onPress={() => {
          kapat();
          router.push({ pathname: '/liste/[slug]', params: { slug: `malzeme-${encodeURIComponent(ad)}` } });
        }}
      />
    </AltSayfa>
  );
}

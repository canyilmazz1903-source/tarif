import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, Share, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BosDurum } from '@/components/BosDurum';
import { MalzemeGorseli } from '@/components/TarifKarti';
import { EkleSayfasi } from '@/components/dolap/EkleSayfasi';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { AramaKutusu } from '@/components/ui/AramaKutusu';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, golge } from '@/constants/theme';
import { DOLAP_MALZEMELERI } from '@/data/malzeme-bilgi';
import { malzemeBul } from '@/data/malzemeler';
import { tarifBul } from '@/data/tarifler';
import { useTema } from '@/hooks/use-tema';
import {
  buyukHarfle,
  kalemFiyati,
  kalemMiktarYazi,
  listeMetni,
  reyonlaraBol,
  satinAlinanGram,
  type AlisverisKalemi,
} from '@/lib/alisveris-motoru';
import { normalize } from '@/lib/ara';
import { adAnahtari, azMi } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useDolap } from '@/stores/dolap';
import { tost } from '@/stores/tost';

function kaynakYazi(k: AlisverisKalemi): string {
  const adlar = k.kaynaklar.map((id) => tarifBul(id)?.baslik).filter(Boolean) as string[];
  if (adlar.length === 0) return '';
  return adlar.length === 1 ? adlar[0] : `${adlar[0]} +${adlar.length - 1}`;
}

function KalemSatiri({ k, ilk, onToggle, onSil }: { k: AlisverisKalemi; ilk: boolean; onToggle: () => void; onSil: () => void }) {
  const { palet } = useTema();
  const miktar = kalemMiktarYazi(k);
  const kaynak = kaynakYazi(k);
  const alt = [miktar, kaynak].filter(Boolean).join(' · ');
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: ilk ? 0 : 1,
        borderTopColor: palet.cizgi,
      }}
    >
      <Basilir
        onPress={onToggle}
        olcek={0.99}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: k.alindi }}
        accessibilityLabel={`${k.ad}${miktar ? `, ${miktar}` : ''}`}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, paddingVertical: Bosluk.s + 3, paddingLeft: Bosluk.m, minHeight: 60 }}
      >
        <View
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            borderWidth: 2,
            borderColor: k.alindi ? palet.ikincil : palet.metinSoluk,
            backgroundColor: k.alindi ? palet.ikincil : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {k.alindi ? <Ionicons name="checkmark" size={18} color={palet.kart} /> : null}
        </View>
        <View style={{ opacity: k.alindi ? 0.5 : 1 }}>
          <MalzemeGorseli ad={k.ad} boy={40} />
        </View>
        <View style={{ flex: 1, gap: 2, opacity: k.alindi ? 0.5 : 1 }}>
          <Yazi varyant="altBaslik" numberOfLines={1} style={{ fontSize: 15, textDecorationLine: k.alindi ? 'line-through' : 'none' }}>
            {buyukHarfle(k.ad)}
          </Yazi>
          {alt ? (
            <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={1}>
              {alt}
            </Yazi>
          ) : null}
        </View>
      </Basilir>
      <Basilir onPress={onSil} accessibilityLabel={`${k.ad} listeden sil`} hitSlop={6} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="close" size={18} color={palet.metinSoluk} />
      </Basilir>
    </View>
  );
}

export default function Market() {
  const { palet } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const kalemler = useAlisveris((s) => s.kalemler);
  const al = useAlisveris();
  const dolap = useDolap((s) => s.kalemler);
  const dolabaEkle = useDolap((s) => s.topluEkle);

  const [yeni, setYeni] = useState('');
  const [seciciAcik, setSeciciAcik] = useState(false);
  const [menuAcik, setMenuAcik] = useState(false);
  const [alinanlarAcik, setAlinanlarAcik] = useState(false);

  const alinacaklar = useMemo(() => kalemler.filter((k) => !k.alindi), [kalemler]);
  const alinanlar = useMemo(() => kalemler.filter((k) => k.alindi), [kalemler]);
  const reyonlar = useMemo(() => reyonlaraBol(alinacaklar), [alinacaklar]);
  const listedekiler = useMemo(() => new Set(alinacaklar.map((k) => k.ad)), [alinacaklar]);
  const toplam = useMemo(() => alinacaklar.reduce((t, k) => t + (kalemFiyati(k) ?? 0), 0), [alinacaklar]);
  const azalanOneriler = useMemo(() => dolap.filter((k) => azMi(k) && !listedekiler.has(k.ad)), [dolap, listedekiler]);

  const oneriler = useMemo(() => {
    const q = normalize(yeni.trim());
    if (q.length < 2) return [];
    return DOLAP_MALZEMELERI.filter((m) => normalize(m.ad).includes(q) && !listedekiler.has(m.ad))
      .sort((a, b) => Number(normalize(b.ad).startsWith(q)) - Number(normalize(a.ad).startsWith(q)))
      .slice(0, 6)
      .map((m) => m.ad);
  }, [yeni, listedekiler]);

  const ekle = (ad: string) => {
    const temiz = adAnahtari(ad);
    if (!temiz) return;
    al.ekle(temiz);
    setYeni('');
    Haptics.selectionAsync().catch(() => {});
  };

  const dolabaAktar = () => {
    const gidalar = alinanlar.filter((k) => malzemeBul(k.ad) != null);
    dolabaEkle(gidalar.map((k) => ({ ad: k.ad, gram: satinAlinanGram(k) })));
    al.alinanlariTemizle();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    tost(gidalar.length > 0 ? `${gidalar.length} ürün dolabına yerleşti` : 'Alınanlar listeden kaldırıldı', {
      ikon: 'file-tray-full',
      eylem: gidalar.length > 0 ? { ad: 'Dolaba git', calistir: () => router.push('/dolap') } : undefined,
    });
  };

  const bos = kalemler.length === 0;
  const ilerleme = kalemler.length > 0 ? alinanlar.length / kalemler.length : 0;

  return (
    <Ekran>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: alinanlar.length > 0 ? 120 : Bosluk.xxl, gap: Bosluk.l }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, paddingTop: Bosluk.m, gap: Bosluk.s }}>
          <View style={{ flex: 1 }}>
            <Yazi varyant="devBaslik" accessibilityRole="header">
              Market listesi
            </Yazi>
            {!bos ? (
              <Yazi varyant="etiket" renk="metinIkincil">
                {alinacaklar.length} ürün kaldı{toplam > 0 ? ` · yaklaşık ${Math.round(toplam / 10) * 10} TL` : ''}
              </Yazi>
            ) : null}
          </View>
          {!bos ? (
            <>
              <IkonDugme ikon="share-outline" etiket="Listeyi paylaş" onPress={() => Share.share({ message: listeMetni(kalemler) }).catch(() => {})} />
              <IkonDugme ikon="ellipsis-horizontal" etiket="Liste seçenekleri" onPress={() => setMenuAcik(true)} />
            </>
          ) : null}
        </View>

        {/* Hızlı ekleme */}
        <View style={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
          <View style={{ flexDirection: 'row', gap: Bosluk.s, alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <AramaKutusu deger={yeni} onDegis={setYeni} yerTutucu="Listeye ekle (ör. süt, ekmek)" ikon="add" onGonder={() => ekle(yeni)} />
            </View>
            <IkonDugme ikon="grid-outline" etiket="Ürünleri görsellerle seç" varyant="birincil" boy={48} onPress={() => setSeciciAcik(true)} />
          </View>
          {yeni.trim().length >= 2 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: Bosluk.s }}>
              {oneriler.map((ad) => (
                <Cip key={ad} baslik={buyukHarfle(ad)} ikon="add" onPress={() => ekle(ad)} />
              ))}
              {!oneriler.includes(adAnahtari(yeni)) ? <Cip baslik={`“${yeni.trim()}” ekle`} ikon="add" onPress={() => ekle(yeni)} /> : null}
            </ScrollView>
          ) : null}
        </View>

        {/* Dolapta azalanlar */}
        {azalanOneriler.length > 0 ? (
          <View style={{ gap: Bosluk.s }}>
            <Yazi varyant="mini" renk="metinIkincil" style={{ paddingHorizontal: Bosluk.l }}>
              DOLAPTA AZALANLAR
            </Yazi>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: Bosluk.l, gap: Bosluk.s }}>
              {azalanOneriler.map((k) => (
                <Cip key={k.ad} baslik={buyukHarfle(k.ad)} ikon="add" onPress={() => ekle(k.ad)} />
              ))}
            </ScrollView>
          </View>
        ) : null}

        {bos ? (
          <BosDurum ikon="cart-outline" baslik="Listen boş" aciklama="Yukarıdan ürün ekle ya da bir tarifin eksiklerini tek dokunuşla buraya gönder. Haftalık planın varsa eksikleri biz hesaplarız.">
            <Buton baslik="Haftalık plandan oluştur" ikon="calendar" onPress={() => router.push('/plan')} />
            <Buton baslik="Tariflere göz at" varyant="yumusak" onPress={() => router.push('/tarifler')} />
          </BosDurum>
        ) : (
          <>
            {alinanlar.length > 0 ? (
              <View style={{ paddingHorizontal: Bosluk.l, gap: 6 }}>
                <View style={{ height: 6, borderRadius: 3, backgroundColor: palet.kartIkincil, overflow: 'hidden' }}>
                  <View style={{ width: `${Math.round(ilerleme * 100)}%`, height: '100%', backgroundColor: palet.ikincil, borderRadius: 3 }} />
                </View>
                <Yazi varyant="kucuk" renk="metinIkincil">
                  {alinanlar.length} / {kalemler.length} alındı
                </Yazi>
              </View>
            ) : null}

            {alinacaklar.length === 0 ? (
              <View style={{ alignItems: 'center', gap: Bosluk.xs, paddingVertical: Bosluk.l }}>
                <Ionicons name="checkmark-done-circle" size={44} color={palet.ikincil} />
                <Yazi varyant="baslik">Hepsi tamam!</Yazi>
                <Yazi varyant="govde" renk="metinIkincil" style={{ textAlign: 'center', paddingHorizontal: Bosluk.xl }}>
                  Aldıklarını dolaba aktar; stokların ve önerilerin güncellensin.
                </Yazi>
              </View>
            ) : null}

            {reyonlar.map((r) => (
              <View key={r.reyon} style={{ gap: Bosluk.s, paddingHorizontal: Bosluk.l }}>
                <Yazi varyant="mini" renk="metinIkincil">
                  {r.ad.toLocaleUpperCase('tr')} · {r.kalemler.length}
                </Yazi>
                <Kart dolgu={0}>
                  {r.kalemler.map((k, i) => (
                    <KalemSatiri key={k.id} k={k} ilk={i === 0} onToggle={() => { Haptics.selectionAsync().catch(() => {}); al.toggle(k.id); }} onSil={() => al.sil(k.id)} />
                  ))}
                </Kart>
              </View>
            ))}

            {alinanlar.length > 0 ? (
              <View style={{ gap: Bosluk.s, paddingHorizontal: Bosluk.l }}>
                <Basilir
                  onPress={() => setAlinanlarAcik((v) => !v)}
                  accessibilityLabel={`Alınanlar, ${alinanlar.length} ürün. ${alinanlarAcik ? 'Gizle' : 'Göster'}`}
                  hitSlop={8}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
                >
                  <Yazi varyant="mini" renk="metinIkincil">
                    ALINANLAR · {alinanlar.length}
                  </Yazi>
                  <Ionicons name={alinanlarAcik ? 'chevron-up' : 'chevron-down'} size={14} color={palet.metinIkincil} />
                </Basilir>
                {alinanlarAcik ? (
                  <Kart dolgu={0}>
                    {alinanlar.map((k, i) => (
                      <KalemSatiri key={k.id} k={k} ilk={i === 0} onToggle={() => al.toggle(k.id)} onSil={() => al.sil(k.id)} />
                    ))}
                  </Kart>
                ) : null}
              </View>
            ) : null}
          </>
        )}
      </ScrollView>

      {/* Alınanları dolaba aktar */}
      {alinanlar.length > 0 ? (
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: Bosluk.l,
            paddingBottom: Bosluk.m + (insets.bottom > 0 ? 0 : 0),
            backgroundColor: palet.zemin,
            boxShadow: golge(palet, 'm'),
          }}
        >
          <Buton baslik={`Alınan ${alinanlar.length} ürünü dolaba aktar`} varyant="yesil" ikon="file-tray-full" buyuk onPress={dolabaAktar} />
        </View>
      ) : null}

      <EkleSayfasi
        acik={seciciAcik}
        kapat={() => setSeciciAcik(false)}
        mevcutlar={listedekiler}
        baslik="Listeye ekle"
        mevcutEtiketi="listede"
        eylemAdi={(n) => (n === 0 ? 'Ürün seç' : `${n} ürünü listeye ekle`)}
        onEkle={(adlar) => {
          al.topluEkle(adlar.map((ad) => ({ ad, gram: null, kaynaklar: [] })));
          tost(`${adlar.length} ürün listeye eklendi`, { ikon: 'cart' });
        }}
      />

      <AltSayfa acik={menuAcik} kapat={() => setMenuAcik(false)} baslik="Liste seçenekleri">
        <View style={{ gap: Bosluk.s, paddingBottom: Bosluk.s }}>
          <Buton
            baslik="Listeyi paylaş"
            varyant="yumusak"
            ikon="share-outline"
            onPress={() => {
              setMenuAcik(false);
              Share.share({ message: listeMetni(kalemler) }).catch(() => {});
            }}
          />
          <Buton
            baslik={`Alınanları sil (${alinanlar.length})`}
            varyant="notr"
            ikon="checkmark-done"
            disabled={alinanlar.length === 0}
            onPress={() => {
              al.alinanlariTemizle();
              setMenuAcik(false);
            }}
          />
          <Buton
            baslik="Listeyi tamamen boşalt"
            varyant="cizgili"
            ikon="trash-outline"
            onPress={() => {
              al.hepsiniTemizle();
              setMenuAcik(false);
              tost('Liste boşaltıldı', { ikon: 'cart' });
            }}
          />
        </View>
      </AltSayfa>
    </Ekran>
  );
}

import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { PlanGunu, planGunleri } from '@/components/PlanaEkleSayfasi';
import { EslesmeRozeti, MiniKapak, sureYazi, tarifSuresi } from '@/components/TarifKarti';
import { TarifSecSayfasi } from '@/components/TarifSecSayfasi';
import { AltSayfa } from '@/components/ui/AltSayfa';
import { Basilir } from '@/components/ui/Basilir';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Ekran } from '@/components/ui/Ekran';
import { IkonDugme } from '@/components/ui/IkonDugme';
import { Kart } from '@/components/ui/Kart';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk, Yaricap } from '@/constants/theme';
import { tarifBul } from '@/data/tarifler';
import { useOneriler } from '@/hooks/use-oneriler';
import { useTema } from '@/hooks/use-tema';
import { alisverisPlani, kalemFiyati, listeyleBirlikteDolap } from '@/lib/alisveris-motoru';
import { eslestir } from '@/lib/eslesme';
import { OGUN_ETIKETI, alternatifOner, haftalikMenuOner, ogunUygunlukSirasi, varsayilanPorsiyon } from '@/lib/menu-oner';
import { onerileriHesapla } from '@/lib/oneri';
import { GUN_MS, yakindaBozulacaklar } from '@/lib/stok';
import { useAlisveris } from '@/stores/alisveris';
import { useAyarlar } from '@/stores/ayarlar';
import { useGecmis } from '@/stores/gecmis';
import { OGUNLER, usePlan, type Ogun } from '@/stores/plan';
import { tost } from '@/stores/tost';
import type { Tarif } from '@/types/tarif';

const SURE_SECENEKLERI: Array<{ dk: number | null; ad: string }> = [
  { dk: null, ad: 'Fark etmez' },
  { dk: 30, ad: '30 dk' },
  { dk: 45, ad: '45 dk' },
  { dk: 60, ad: '1 saat' },
];

function GunSeridi({ gunler, secili, onSec, doluluk }: { gunler: PlanGunu[]; secili: string; onSec: (k: string) => void; doluluk: Map<string, number> }) {
  const { palet } = useTema();
  return (
    <View style={{ flexDirection: 'row', gap: 6, paddingHorizontal: Bosluk.l }}>
      {gunler.map((g) => {
        const aktif = g.key === secili;
        const adet = doluluk.get(g.key) ?? 0;
        return (
          <Basilir
            key={g.key}
            onPress={() => onSec(g.key)}
            titresim
            olcek={0.94}
            accessibilityRole="tab"
            accessibilityState={{ selected: aktif }}
            accessibilityLabel={`${g.ad} ${g.gunNo}, ${adet} öğün planlı`}
            style={{
              flex: 1,
              alignItems: 'center',
              gap: 3,
              paddingVertical: Bosluk.s + 2,
              borderRadius: Yaricap.m,
              backgroundColor: aktif ? palet.birincil : palet.kart,
            }}
          >
            <Yazi varyant="mini" style={{ color: aktif ? palet.birincilUstu : palet.metinIkincil, letterSpacing: 0, fontSize: 10 }} numberOfLines={1}>
              {g.kisa.toLocaleUpperCase('tr')}
            </Yazi>
            <Yazi varyant="altBaslik" style={{ color: aktif ? palet.birincilUstu : palet.metin, fontSize: 17 }}>
              {g.gunNo}
            </Yazi>
            <View style={{ flexDirection: 'row', gap: 2, height: 5 }}>
              {Array.from({ length: Math.min(3, adet) }, (_, i) => (
                <View key={i} style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: aktif ? palet.birincilUstu : palet.birincil }} />
              ))}
            </View>
          </Basilir>
        );
      })}
    </View>
  );
}

export default function Plan() {
  const { palet } = useTema();
  const router = useRouter();
  const { tarifler, simdi, dolap, indeks, zevk } = useOneriler();
  const kayitlar = usePlan((s) => s.kayitlar);
  const plan = usePlan();
  const kisi = useAyarlar((s) => s.kisiSayisi);
  const tercihler = useAyarlar((s) => s.beslenmeTercihleri);
  const pisirilenler = useGecmis((s) => s.pisirilenler);
  const liste = useAlisveris((s) => s.kalemler);
  const listeyeEkle = useAlisveris((s) => s.topluEkle);

  const gunler = useMemo(() => planGunleri(simdi, 7), [simdi]);
  const [seciliGun, setSeciliGun] = useState(gunler[0].key);
  const gun = gunler.find((g) => g.key === seciliGun) ?? gunler[0];

  const [secici, setSecici] = useState<Ogun | null>(null);
  const [sihirbazAcik, setSihirbazAcik] = useState(false);
  const [menuAcik, setMenuAcik] = useState(false);
  const [ogunSecimi, setOgunSecimi] = useState<Ogun[]>(['aksam']);
  const [maksSure, setMaksSure] = useState<number | null>(null);
  const [dolapOncelik, setDolapOncelik] = useState(true);

  const haftaKeyleri = useMemo(() => new Set(gunler.map((g) => g.key)), [gunler]);
  const haftaKayitlari = useMemo(() => kayitlar.filter((k) => haftaKeyleri.has(k.tarih)), [kayitlar, haftaKeyleri]);
  const doluluk = useMemo(() => {
    const m = new Map<string, number>();
    for (const k of haftaKayitlari) m.set(k.tarih, (m.get(k.tarih) ?? 0) + 1);
    return m;
  }, [haftaKayitlari]);

  // Haftanın alışveriş ihtiyacı: dolap + listede bekleyenler düşülerek.
  const ihtiyac = useMemo(() => {
    const girdiler = haftaKayitlari
      .map((k) => tarifBul(k.tarifId))
      .filter((t): t is Tarif => t != null)
      .map((tarif) => ({ tarif, porsiyon: varsayilanPorsiyon(tarif, kisi) }));
    if (girdiler.length === 0) return null;
    const sanal = listeyleBirlikteDolap(dolap, liste, simdi.getTime());
    const sonuc = alisverisPlani(girdiler, sanal);
    const tutar = sonuc.alinacak.reduce((t, k) => t + (kalemFiyati(k) ?? 0), 0);
    return { ...sonuc, tutar, tarifSayisi: girdiler.length };
  }, [haftaKayitlari, kisi, dolap, liste, simdi]);

  const seciciOnerileri = useMemo(
    () => (secici ? onerileriHesapla(tarifler, { simdi, tercihler, dolap, pisirilenler, zevk, ogun: secici }) : []),
    [secici, tarifler, simdi, tercihler, dolap, pisirilenler, zevk],
  );

  const dolapAdlari = useMemo(() => dolap.map((k) => k.ad), [dolap]);
  const planIdleri = haftaKayitlari.map((k) => k.tarifId);

  const oner = (ogun: Ogun) => {
    const t = alternatifOner(tarifler, ogun, planIdleri, dolapAdlari, Date.now());
    if (!t) return;
    Haptics.selectionAsync().catch(() => {});
    plan.yerlestir({ tarih: gun.key, ogun, tarifId: t.id });
  };

  const menuOlustur = () => {
    const onGunOnce = simdi.getTime() - 10 * GUN_MS;
    const sonuc = haftalikMenuOner(
      tarifler,
      {
        ogunler: OGUNLER.map((o) => o.key).filter((o) => ogunSecimi.includes(o)),
        dolaptakiler: dolapOncelik ? dolapAdlari : [],
        kisi,
        acilMalzemeler: yakindaBozulacaklar(dolap, simdi.getTime(), 4).map((k) => k.ad),
        yakinPisirilenler: pisirilenler.filter((p) => p.tarihMs >= onGunOnce).map((p) => p.tarifId),
        tercihler,
        maksSureDk: maksSure ?? undefined,
      },
      simdi,
    );
    plan.topluYerlestir(sonuc);
    setSihirbazAcik(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    tost(`${sonuc.length} öğünlük menü hazır`, { ikon: 'calendar' });
  };

  return (
    <Ekran>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Bosluk.xxl, gap: Bosluk.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: Bosluk.l, paddingTop: Bosluk.m, gap: Bosluk.s }}>
          <View style={{ flex: 1 }}>
            <Yazi varyant="devBaslik" accessibilityRole="header">
              Haftalık plan
            </Yazi>
            <Yazi varyant="etiket" renk="metinIkincil">
              {haftaKayitlari.length > 0 ? `${haftaKayitlari.length} öğün planlı · ${kisi} kişilik` : 'Ne pişireceğini önceden bil, alışverişi tek seferde yap'}
            </Yazi>
          </View>
          {haftaKayitlari.length > 0 ? <IkonDugme ikon="ellipsis-horizontal" etiket="Plan seçenekleri" onPress={() => setMenuAcik(true)} /> : null}
        </View>

        <GunSeridi gunler={gunler} secili={gun.key} onSec={setSeciliGun} doluluk={doluluk} />

        <View style={{ paddingHorizontal: Bosluk.l, gap: Bosluk.m }}>
          {OGUNLER.map((o) => {
            const tarifleri = kayitlar
              .filter((k) => k.tarih === gun.key && k.ogun === o.key)
              .map((k) => tarifBul(k.tarifId))
              .filter((t): t is Tarif => t != null);
            if (tarifleri.length === 0) {
              return (
                <View
                  key={o.key}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: Bosluk.s,
                    borderRadius: Yaricap.l,
                    borderWidth: 1.5,
                    borderStyle: 'dashed',
                    borderColor: palet.cizgi,
                    paddingVertical: Bosluk.s,
                    paddingLeft: Bosluk.l,
                    paddingRight: Bosluk.s,
                    minHeight: 64,
                  }}
                >
                  <Basilir
                    onPress={() => setSecici(o.key)}
                    accessibilityLabel={`${gun.ad} ${o.ad} için tarif seç`}
                    style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: Bosluk.m, minHeight: 44 }}
                  >
                    <Ionicons name="add-circle-outline" size={24} color={palet.metinIkincil} />
                    <View>
                      <Yazi varyant="mini" renk="metinIkincil">
                        {o.ad.toLocaleUpperCase('tr')}
                      </Yazi>
                      <Yazi varyant="etiket" renk="metinIkincil">
                        Tarif seç
                      </Yazi>
                    </View>
                  </Basilir>
                  <Buton baslik="Öner" kucuk varyant="yumusak" ikon="sparkles" onPress={() => oner(o.key)} accessibilityLabel={`${o.ad} için tarif öner`} />
                </View>
              );
            }
            return tarifleri.map((t) => {
              const e = dolap.length > 0 ? eslestir(t, indeks, varsayilanPorsiyon(t, kisi)) : null;
              return (
                <Kart key={`${o.key}-${t.id}`} dolgu={Bosluk.s + 2} style={{ gap: Bosluk.s }}>
                  <Basilir
                    onPress={() => router.push({ pathname: '/tarif/[id]', params: { id: t.id } })}
                    accessibilityLabel={`${o.ad}: ${t.baslik}`}
                    olcek={0.99}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}
                  >
                    <MiniKapak tarif={t} boy={76} />
                    <View style={{ flex: 1, gap: 4 }}>
                      <Yazi varyant="mini" renk="birincil">
                        {o.ad.toLocaleUpperCase('tr')}
                      </Yazi>
                      <Yazi varyant="altBaslik" numberOfLines={2}>
                        {t.baslik}
                      </Yazi>
                      <Yazi varyant="kucuk" renk="metinIkincil">
                        {sureYazi(tarifSuresi(t))} · {t.kaloriPerPorsiyon} kcal
                      </Yazi>
                      {e ? <EslesmeRozeti eslesme={e} /> : null}
                    </View>
                  </Basilir>
                  <View style={{ flexDirection: 'row', gap: Bosluk.s, alignItems: 'center' }}>
                    <Buton
                      baslik="Pişir"
                      kucuk
                      ikon="flame"
                      style={{ flex: 1 }}
                      onPress={() => router.push({ pathname: '/pisirme/[id]', params: { id: t.id, porsiyon: String(varsayilanPorsiyon(t, kisi)) } })}
                    />
                    <Buton baslik="Değiştir" kucuk varyant="notr" ikon="shuffle" style={{ flex: 1 }} onPress={() => oner(o.key)} accessibilityLabel={`${t.baslik} yerine başka tarif öner`} />
                    <IkonDugme ikon="search" etiket="Kendim seçeyim" boy={38} onPress={() => setSecici(o.key)} />
                    <IkonDugme ikon="trash-outline" etiket={`${t.baslik} plandan kaldır`} boy={38} onPress={() => plan.cikar({ tarih: gun.key, ogun: o.key, tarifId: t.id })} />
                  </View>
                </Kart>
              );
            });
          })}
        </View>

        {/* Menü önerisi */}
        <View style={{ paddingHorizontal: Bosluk.l }}>
          <Buton
            baslik={haftaKayitlari.length > 0 ? 'Haftayı yeniden öner' : 'Haftalık menümü oluştur'}
            ikon="sparkles"
            varyant={haftaKayitlari.length > 0 ? 'cizgili' : 'dolu'}
            buyuk={haftaKayitlari.length === 0}
            onPress={() => setSihirbazAcik(true)}
          />
        </View>

        {/* Haftanın alışverişi */}
        {ihtiyac ? (
          <View style={{ paddingHorizontal: Bosluk.l }}>
            <Kart style={{ gap: Bosluk.m }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Bosluk.m }}>
                <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: palet.birincilYumusak, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="cart" size={22} color={palet.birincil} />
                </View>
                <View style={{ flex: 1 }}>
                  <Yazi varyant="altBaslik">
                    {ihtiyac.alinacak.length > 0 ? `${ihtiyac.alinacak.length} ürün eksik` : 'Alışveriş tamam'}
                  </Yazi>
                  <Yazi varyant="kucuk" renk="metinIkincil">
                    {ihtiyac.alinacak.length > 0
                      ? `${ihtiyac.tarifSayisi} tarif için${ihtiyac.tutar > 0 ? ` · yaklaşık ${Math.round(ihtiyac.tutar / 10) * 10} TL` : ''}`
                      : 'Planın için gerekenler dolabında ya da listende'}
                  </Yazi>
                </View>
              </View>
              {ihtiyac.dolaptan.length > 0 ? (
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'flex-start' }}>
                  <Ionicons name="checkmark-circle" size={15} color={palet.ikincil} style={{ marginTop: 1 }} />
                  <Yazi varyant="kucuk" renk="metinIkincil" style={{ flex: 1 }} numberOfLines={2}>
                    {ihtiyac.dolaptan.length} ürün dolabından karşılanıyor: {ihtiyac.dolaptan.slice(0, 5).join(', ')}
                    {ihtiyac.dolaptan.length > 5 ? '…' : ''}
                  </Yazi>
                </View>
              ) : null}
              {ihtiyac.alinacak.length > 0 ? (
                <>
                  <Yazi varyant="kucuk" renk="metinIkincil" numberOfLines={2}>
                    {ihtiyac.alinacak.slice(0, 8).map((k) => k.ad).join(', ')}
                    {ihtiyac.alinacak.length > 8 ? ` +${ihtiyac.alinacak.length - 8}` : ''}
                  </Yazi>
                  <Buton
                    baslik="Eksikleri market listesine ekle"
                    ikon="add"
                    onPress={() => {
                      const adet = ihtiyac.alinacak.length;
                      listeyeEkle(ihtiyac.alinacak);
                      tost(`${adet} ürün market listesine eklendi`, { ikon: 'cart', eylem: { ad: 'Listeye git', calistir: () => router.push('/market') } });
                    }}
                  />
                </>
              ) : null}
            </Kart>
          </View>
        ) : null}
      </ScrollView>

      <TarifSecSayfasi
        acik={secici != null}
        kapat={() => setSecici(null)}
        baslik={secici ? `${gun.ad} · ${OGUN_ETIKETI[secici]}` : ''}
        oneriler={seciciOnerileri}
        kategoriler={secici ? ogunUygunlukSirasi(secici) : []}
        onSec={(t) => {
          if (secici) plan.yerlestir({ tarih: gun.key, ogun: secici, tarifId: t.id });
        }}
      />

      <AltSayfa
        acik={sihirbazAcik}
        kapat={() => setSihirbazAcik(false)}
        baslik="Haftalık menü"
        aciklama="Bugünden başlayarak 7 gün"
        alt={<Buton baslik="Menümü oluştur" ikon="sparkles" buyuk disabled={ogunSecimi.length === 0} onPress={menuOlustur} />}
      >
        <View style={{ gap: Bosluk.s }}>
          <Yazi varyant="mini" renk="metinIkincil">
            HANGİ ÖĞÜNLER?
          </Yazi>
          <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
            {OGUNLER.map((o) => (
              <Cip
                key={o.key}
                baslik={o.ad}
                secili={ogunSecimi.includes(o.key)}
                onPress={() => setOgunSecimi((s) => (s.includes(o.key) ? s.filter((x) => x !== o.key) : [...s, o.key]))}
              />
            ))}
          </View>
        </View>
        <View style={{ gap: Bosluk.s }}>
          <Yazi varyant="mini" renk="metinIkincil">
            EN FAZLA NE KADAR SÜRSÜN?
          </Yazi>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Bosluk.s }}>
            {SURE_SECENEKLERI.map((s) => (
              <Cip key={s.ad} baslik={s.ad} secili={maksSure === s.dk} onPress={() => setMaksSure(s.dk)} />
            ))}
          </View>
        </View>
        {dolap.length > 0 ? (
          <View style={{ gap: Bosluk.s }}>
            <Yazi varyant="mini" renk="metinIkincil">
              DOLAP
            </Yazi>
            <View style={{ flexDirection: 'row' }}>
              <Cip baslik="Dolabımdakileri önce kullan" ikon="file-tray-full" secili={dolapOncelik} onPress={() => setDolapOncelik((v) => !v)} />
            </View>
          </View>
        ) : null}
        <Yazi varyant="kucuk" renk="metinIkincil">
          {kisi} kişilik hesaplanır; beslenme tercihlerin ve yakında pişirdiklerin dikkate alınır. Seçtiğin öğünlerdeki mevcut plan yenisiyle değişir.
        </Yazi>
      </AltSayfa>

      <AltSayfa acik={menuAcik} kapat={() => setMenuAcik(false)} baslik="Plan seçenekleri">
        <View style={{ gap: Bosluk.s, paddingBottom: Bosluk.s }}>
          <Buton
            baslik={`${gun.ad} gününü temizle`}
            varyant="notr"
            ikon="today-outline"
            onPress={() => {
              plan.gunuTemizle(gun.key);
              setMenuAcik(false);
            }}
          />
          <Buton
            baslik="Tüm planı temizle"
            varyant="cizgili"
            ikon="trash-outline"
            onPress={() => {
              plan.hepsiniTemizle();
              setMenuAcik(false);
              tost('Plan temizlendi', { ikon: 'calendar' });
            }}
          />
        </View>
      </AltSayfa>
    </Ekran>
  );
}

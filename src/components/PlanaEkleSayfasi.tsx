import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { AltSayfa } from '@/components/ui/AltSayfa';
import { Buton } from '@/components/ui/Buton';
import { Cip } from '@/components/ui/Cip';
import { Yazi } from '@/components/ui/Yazi';
import { Bosluk } from '@/constants/theme';
import { OGUNLER, tarihKey, usePlan, type Ogun } from '@/stores/plan';
import { tost } from '@/stores/tost';
import type { Tarif } from '@/types/tarif';

const GUN_ADLARI = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const KISA_GUN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

export interface PlanGunu {
  tarih: Date;
  key: string;
  ad: string;
  kisa: string;
  gunNo: number;
}

/** Bugünden başlayarak `adet` gün (plan şeridi ve gün seçiciler için). */
export function planGunleri(bugun: Date, adet = 7): PlanGunu[] {
  return Array.from({ length: adet }, (_, i) => {
    const d = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + i);
    return {
      tarih: d,
      key: tarihKey(d),
      ad: i === 0 ? 'Bugün' : i === 1 ? 'Yarın' : GUN_ADLARI[d.getDay()],
      kisa: i === 0 ? 'Bugün' : KISA_GUN[d.getDay()],
      gunNo: d.getDate(),
    };
  });
}

function varsayilanOgun(t: Tarif): Ogun {
  return t.kategori === 'kahvaltilik' ? 'kahvalti' : 'aksam';
}

/** Tarifi haftalık plana ekleme: gün + öğün seç, tek dokunuşla yerleşsin. */
export function PlanaEkleSayfasi({ tarif, acik, kapat }: { tarif: Tarif; acik: boolean; kapat: () => void }) {
  const gunler = planGunleri(new Date());
  const [gun, setGun] = useState(gunler[0].key);
  const [ogun, setOgun] = useState<Ogun>(varsayilanOgun(tarif));
  const kayitlar = usePlan((s) => s.kayitlar);
  const yerlestir = usePlan((s) => s.yerlestir);
  const dolu = kayitlar.some((k) => k.tarih === gun && k.ogun === ogun && k.tarifId !== tarif.id);
  const seciliGun = gunler.find((g) => g.key === gun) ?? gunler[0];

  return (
    <AltSayfa
      acik={acik}
      kapat={kapat}
      baslik="Plana ekle"
      aciklama={tarif.baslik}
      alt={
        <Buton
          baslik={`${seciliGun.ad} · ${OGUNLER.find((o) => o.key === ogun)?.ad} için ekle`}
          ikon="calendar"
          buyuk
          onPress={() => {
            yerlestir({ tarih: gun, ogun, tarifId: tarif.id });
            kapat();
            tost(`${seciliGun.ad} ${OGUNLER.find((o) => o.key === ogun)?.ad.toLocaleLowerCase('tr')} planına eklendi`, {
              ikon: 'calendar',
            });
          }}
        />
      }
    >
      <View style={{ gap: Bosluk.l, paddingBottom: Bosluk.s }}>
        <View style={{ gap: Bosluk.s }}>
          <Yazi varyant="etiket" renk="metinIkincil">
            Hangi gün?
          </Yazi>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Bosluk.s }}>
            {gunler.map((g) => (
              <Cip key={g.key} baslik={`${g.kisa} ${g.gunNo}`} secili={g.key === gun} onPress={() => setGun(g.key)} />
            ))}
          </ScrollView>
        </View>
        <View style={{ gap: Bosluk.s }}>
          <Yazi varyant="etiket" renk="metinIkincil">
            Hangi öğün?
          </Yazi>
          <View style={{ flexDirection: 'row', gap: Bosluk.s }}>
            {OGUNLER.map((o) => (
              <Cip key={o.key} baslik={o.ad} secili={o.key === ogun} onPress={() => setOgun(o.key)} />
            ))}
          </View>
        </View>
        {dolu ? (
          <Yazi varyant="kucuk" renk="amber">
            Bu öğünde başka bir tarif var; eklersen onun yerine geçer.
          </Yazi>
        ) : null}
      </View>
    </AltSayfa>
  );
}

import { useEffect } from 'react';

import { sktBildirimleriniIptal, sktBildirimleriniKur } from '@/lib/bildirim';
import { sktBildirimPlani } from '@/lib/skt-plani';
import { useAyarlar } from '@/stores/ayarlar';
import { useDolap } from '@/stores/dolap';

/** Dolap her değiştiğinde SKT hatırlatmalarını yeniden planlar (ayar açıksa). */
export function useSktBildirimleri() {
  const acik = useAyarlar((s) => s.sktBildirimleri);
  const kalemler = useDolap((s) => s.kalemler);

  useEffect(() => {
    if (!acik) {
      sktBildirimleriniIptal();
      return;
    }
    // Art arda düzenlemelerde (toplu ekleme, miktar ayarı) tek kez planla.
    const zamanlayici = setTimeout(() => {
      sktBildirimleriniKur(sktBildirimPlani(kalemler, Date.now()));
    }, 1500);
    return () => clearTimeout(zamanlayici);
  }, [acik, kalemler]);
}

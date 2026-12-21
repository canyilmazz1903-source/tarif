import { TARIFLER, tarifBul } from '@/data/tarifler';
import { mevsimindekiler, tarifMevsimi } from '@/lib/oneri';

describe('mevsim türetme', () => {
  it('veride yazılı mevsim aynen kullanılır', () => {
    const bamya = tarifBul('etli-bamya-yemegi')!;
    expect(tarifMevsimi(bamya)).toEqual([7, 8, 9]);
  });

  it('mevsimi yazılmamış tarif ana sebzesinden mevsim alır', () => {
    const turetilen = TARIFLER.filter((t) => !t.mevsimAylari?.length && tarifMevsimi(t));
    expect(turetilen.length).toBeGreaterThan(10);
    for (const t of turetilen) {
      const ay = tarifMevsimi(t)!;
      expect(ay.length).toBeGreaterThan(0);
      expect(ay.every((a) => a >= 1 && a <= 12)).toBe(true);
    }
  });

  it('kuru bakliyat / hamur işi gibi mevsimsiz tarifler yıl boyu kalır', () => {
    expect(tarifMevsimi(tarifBul('mercimek-corbasi')!)).toBeUndefined();
  });

  it('her ay "Mevsiminde" rayı en az 20 tarifle dolar', () => {
    for (let ay = 0; ay < 12; ay++) {
      expect(mevsimindekiler(TARIFLER, new Date(2026, ay, 15)).length).toBeGreaterThanOrEqual(20);
    }
  });
});

describe('öneri motoru v2', () => {
  // Deferred import: dosyanın üstündeki importlar eski testlerle paylaşılır.
  const { cesitliSec, onerileriHesapla, ogunBelirle, zevkProfiliKur, zevkUyumu, anaMalzeme } =
    require('@/lib/oneri') as typeof import('@/lib/oneri');
  const { yeniKalem, GUN_MS } = require('@/lib/stok') as typeof import('@/lib/stok');

  const aksam = new Date(2026, 11, 21, 18, 0); // Pazartesi akşamı, Aralık
  const bos = { tercihler: [], dolap: [], pisirilenler: [] };

  it('saat öğünü belirler', () => {
    expect(ogunBelirle(new Date(2026, 0, 5, 8))).toBe('kahvalti');
    expect(ogunBelirle(new Date(2026, 0, 5, 13))).toBe('ogle');
    expect(ogunBelirle(new Date(2026, 0, 5, 19))).toBe('aksam');
    expect(ogunBelirle(new Date(2026, 0, 5, 23))).toBe('gece');
  });

  it('akşam vitrininde ana yemek ağırlıklıdır, sabah kahvaltılık', () => {
    const a = cesitliSec(onerileriHesapla(TARIFLER, { ...bos, simdi: aksam }), 5);
    expect(a.filter((o) => o.tarif.kategori === 'ana-yemek').length).toBeGreaterThanOrEqual(2);
    const s = cesitliSec(onerileriHesapla(TARIFLER, { ...bos, simdi: new Date(2026, 11, 21, 8) }), 5);
    expect(s[0].tarif.kategori).toBe('kahvaltilik');
  });

  it('vitrin çeşitlidir: aynı ana malzeme tekrar etmez', () => {
    const v = cesitliSec(onerileriHesapla(TARIFLER, { ...bos, simdi: aksam }), 6);
    const analar = v.map((o) => anaMalzeme(o.tarif));
    expect(new Set(analar).size).toBe(analar.length);
  });

  it('mevsim dışı tarif kışın vitrine girmez', () => {
    const v = cesitliSec(onerileriHesapla(TARIFLER, { ...bos, simdi: aksam }), 8);
    for (const o of v) {
      const m = tarifMevsimi(o.tarif);
      expect(!m || m.includes(12)).toBe(true);
    }
  });

  it('dolaptakilerle pişen tarif öne gelir ve gerekçesi yazılır', () => {
    const simdiMs = aksam.getTime();
    const dolap = ['kıyma', 'patates', 'soğan', 'domates salçası', 'yumurta', 'un', 'ayçiçek yağı', 'pirinç', 'tereyağı', 'sarımsak', 'maydanoz', 'galeta unu', 'bayat ekmek', 'kimyon', 'pul biber']
      .map((ad) => yeniKalem(ad, null, simdiMs));
    const v = onerileriHesapla(TARIFLER, { ...bos, simdi: aksam, dolap }).slice(0, 5);
    expect(v.filter((o) => o.eslesme!.oran >= 0.7).length).toBeGreaterThanOrEqual(4);
    expect(v.some((o) => o.nedenler.some((n) => n.tip === 'dolap'))).toBe(true);
  });

  it('bozulmak üzere olan malzemeyi kullanan tarif en üste çıkar', () => {
    const simdiMs = aksam.getTime();
    const ispanak = { ...yeniKalem('ıspanak', 500, simdiMs), sktMs: simdiMs + GUN_MS };
    const v = onerileriHesapla(TARIFLER, { ...bos, simdi: aksam, dolap: [ispanak] }).slice(0, 3);
    expect(v.every((o) => o.tarif.malzemeler.some((m) => m.ad === 'ıspanak'))).toBe(true);
    expect(v[0].nedenler[0]).toMatchObject({ tip: 'skt' });
  });

  it('dün pişirilen tarif bugün önerilmez', () => {
    const ilk = onerileriHesapla(TARIFLER, { ...bos, simdi: aksam })[0].tarif.id;
    const sonra = onerileriHesapla(TARIFLER, {
      ...bos,
      simdi: aksam,
      pisirilenler: [{ tarifId: ilk, tarihMs: aksam.getTime() - GUN_MS }],
    });
    expect(sonra.slice(0, 20).map((o) => o.tarif.id)).not.toContain(ilk);
  });

  it('beslenme tercihi vitrini süzer', () => {
    const v = cesitliSec(onerileriHesapla(TARIFLER, { ...bos, simdi: aksam, tercihler: ['vegan'] }), 8);
    expect(v.every((o) => o.tarif.beslenmeEtiketleri.includes('vegan'))).toBe(true);
  });

  it('zevk profili sevilen malzemeleri öne çıkarır', () => {
    const tatlilar = TARIFLER.filter((t) => t.kategori === 'tatli').slice(0, 6).map((t) => t.id);
    const profil = zevkProfiliKur(tarifBul, { kayitliIdler: tatlilar, pisirilenIdler: [], sonBakilanIdler: [] });
    expect(profil.sinyal).toBe(6);
    const tatli = TARIFLER.find((t) => t.kategori === 'tatli' && !tatlilar.includes(t.id))!;
    const corba = tarifBul('mercimek-corbasi')!;
    expect(zevkUyumu(tatli, profil)).toBeGreaterThan(zevkUyumu(corba, profil));
  });

  it('eski sade arayüz çalışmaya devam eder', () => {
    const { gunlukOneriler } = require('@/lib/oneri') as typeof import('@/lib/oneri');
    expect(gunlukOneriler(TARIFLER, aksam, [], 3)).toHaveLength(3);
  });
});

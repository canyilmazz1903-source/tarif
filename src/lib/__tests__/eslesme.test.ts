import { TARIFLER, tarifBul } from '@/data/tarifler';
import { dolapIndeksi, dolaplaPisenler, eslestir, malzemeyiKullananlar } from '@/lib/eslesme';
import { yeniKalem } from '@/lib/stok';

const SIMDI = new Date(2026, 11, 21, 12).getTime();
const dolap = (...adlar: string[]) => adlar.map((ad) => yeniKalem(ad, null, SIMDI));

describe('dolap ↔ tarif eşleşmesi', () => {
  const menemen = tarifBul('menemen')!;

  it('tüm ana malzemeler varsa tarif hazırdır; tuz/karabiber sorulmaz', () => {
    const adlar = menemen.malzemeler.map((m) => m.ad).filter((a) => !['tuz', 'karabiber', 'su'].includes(a));
    const e = eslestir(menemen, dolapIndeksi(dolap(...adlar)));
    expect(e.hazir).toBe(true);
    expect(e.oran).toBeCloseTo(1, 5);
    expect(e.eksikler).toEqual([]);
  });

  it('boş dolapta kapsama 0, eksikler ağırlığa göre sıralı', () => {
    const karniyarik = tarifBul('karniyarik')!;
    const e = eslestir(karniyarik, dolapIndeksi([]));
    expect(e.oran).toBe(0);
    expect(e.hazir).toBe(false);
    expect(e.eksikler.slice(0, 2)).toEqual(['kıyma', 'patlıcan']);
  });

  it('eti olmayan tarif, baharatı olmayan tariften çok daha düşük kapsar', () => {
    const karniyarik = tarifBul('karniyarik')!;
    const hepsi = karniyarik.malzemeler.map((m) => m.ad);
    const etsiz = eslestir(karniyarik, dolapIndeksi(dolap(...hepsi.filter((a) => a !== 'kıyma'))));
    const maydanozsuz = eslestir(karniyarik, dolapIndeksi(dolap(...hepsi.filter((a) => a !== 'maydanoz'))));
    expect(etsiz.oran).toBeLessThan(maydanozsuz.oran);
    expect(etsiz.hazir).toBe(false);
  });

  it('ikame malzeme tarifi kurtarır ve raporlanır', () => {
    const t = TARIFLER.find((x) => x.malzemeler.some((m) => m.ad === 'ayçiçek yağı') && !x.malzemeler.some((m) => m.ad === 'zeytinyağı'))!;
    const adlar = t.malzemeler.map((m) => m.ad).filter((a) => a !== 'ayçiçek yağı');
    const e = eslestir(t, dolapIndeksi(dolap(...adlar, 'zeytinyağı')));
    expect(e.ikameler).toEqual([{ istenen: 'ayçiçek yağı', eldeki: 'zeytinyağı' }]);
    expect(e.hazir).toBe(true);
    expect(e.oran).toBeLessThan(1);
  });

  it('miktar yetmiyorsa "yetersiz" işaretlenir', () => {
    const karniyarik = tarifBul('karniyarik')!;
    const stok = [...dolap(...karniyarik.malzemeler.map((m) => m.ad).filter((a) => a !== 'kıyma')), yeniKalem('kıyma', 100, SIMDI)];
    const e = eslestir(karniyarik, dolapIndeksi(stok));
    expect(e.yetersizler).toEqual(['kıyma']);
    expect(e.hazir).toBe(true);
  });

  it('gerçekçi bir dolapla pişen tarifler bulunur ve hazır olanlar başta gelir', () => {
    const stok = dolap(
      'yumurta', 'domates', 'sivri biber', 'soğan', 'sarımsak', 'tereyağı', 'zeytinyağı', 'ayçiçek yağı',
      'un', 'süt', 'yoğurt', 'pirinç', 'kırmızı mercimek', 'domates salçası', 'patates', 'limon',
      'beyaz peynir', 'maydanoz', 'makarna', 'toz şeker', 'pul biber', 'kuru nane', 'havuç',
    );
    const sonuc = dolaplaPisenler(TARIFLER, stok);
    expect(sonuc.length).toBeGreaterThan(20);
    expect(sonuc[0].hazir).toBe(true);
    const ilkEksikli = sonuc.findIndex((e) => !e.hazir);
    expect(sonuc.slice(ilkEksikli).every((e) => !e.hazir)).toBe(true);
    expect(sonuc.some((e) => e.tarif.id === 'mercimek-corbasi' && e.hazir)).toBe(true);
  });

  it('bozulacak malzemeyi kullanan tarifler getirilir', () => {
    const stok = dolap('ıspanak', 'yumurta', 'soğan');
    const sonuc = malzemeyiKullananlar(TARIFLER, ['ıspanak'], dolapIndeksi(stok));
    expect(sonuc.length).toBeGreaterThan(3);
    expect(sonuc.every((e) => e.tarif.malzemeler.some((m) => m.ad === 'ıspanak'))).toBe(true);
  });
});

import { tarifBul } from '@/data/tarifler';
import { malzemeBilgi, rafOmru, TEMEL_KILER } from '@/data/malzeme-bilgi';
import { malzemeBul } from '@/data/malzemeler';
import {
  azMi,
  gramYazi,
  GUN_MS,
  kullanimiUygula,
  kullanimTahmini,
  sktBilgisi,
  stokYazi,
  tarifIhtiyaci,
  ustuneEkle,
  yakindaBozulacaklar,
  yeniKalem,
  yerDegistir,
} from '@/lib/stok';

const SIMDI = new Date(2026, 11, 21, 12).getTime();

describe('malzeme bilgisi', () => {
  it('yer ve raf ömrü kategoriden türetilir, özel kayıtlar ezilir', () => {
    expect(malzemeBilgi('kıyma')).toMatchObject({ yer: 'buzdolabi', rafOmruGun: 2 });
    expect(malzemeBilgi('pirinç')).toMatchObject({ yer: 'kiler', rafOmruGun: null });
    expect(malzemeBilgi('soğan').yer).toBe('kiler');
    expect(malzemeBilgi('ıspanak').rafOmruGun).toBe(4);
  });

  it('dondurucu raf ömrünü uzatır', () => {
    expect(rafOmru('kıyma', 'dondurucu')).toBeGreaterThanOrEqual(90);
    expect(rafOmru('pirinç', 'dondurucu')).toBeNull();
  });

  it('temel kiler listesinin tamamı sözlükte var', () => {
    for (const ad of TEMEL_KILER) expect(malzemeBul(ad)).toBeDefined();
  });
});

describe('dolap kalemi', () => {
  it('yeni kalem SKT ve yeri otomatik alır', () => {
    const k = yeniKalem('Kıyma', 500, SIMDI);
    expect(k.ad).toBe('kıyma');
    expect(k.yer).toBe('buzdolabi');
    expect(k.sktMs).toBe(SIMDI + 2 * GUN_MS);
    expect(yeniKalem('pirinç', 1000, SIMDI).sktMs).toBeNull();
  });

  it('üstüne ekleme miktarı toplar, azaldı işaretini kaldırır', () => {
    const k = { ...yeniKalem('süt', 200, SIMDI - 4 * GUN_MS), az: true };
    const yeni = ustuneEkle(k, 1000, SIMDI);
    expect(yeni.gram).toBe(1200);
    expect(yeni.doluGram).toBe(1200);
    expect(yeni.az).toBe(false);
    expect(yeni.sktMs).toBe(SIMDI + 5 * GUN_MS);
  });

  it('dondurucuya taşıyınca SKT uzar', () => {
    const k = yeniKalem('kıyma', 500, SIMDI);
    const d = yerDegistir(k, 'dondurucu', SIMDI);
    expect(d.sktMs! - SIMDI).toBeGreaterThanOrEqual(90 * GUN_MS);
  });

  it('miktar doğal birimle yazılır', () => {
    expect(gramYazi('yumurta', 360)).toBe('6 adet');
    expect(gramYazi('patates', 1500)).toBe('1,5 kg');
    expect(gramYazi('süt', 750)).toBe('750 ml');
    expect(gramYazi('süt', 2000)).toBe('2 lt');
    expect(gramYazi('kıyma', 450)).toBe('450 g');
    expect(stokYazi(yeniKalem('tuz', null, SIMDI))).toBe('Var');
  });

  it('azalma: elle işaret ya da ¼ altı', () => {
    const k = yeniKalem('pirinç', 1000, SIMDI);
    expect(azMi(k)).toBe(false);
    expect(azMi({ ...k, gram: 200 })).toBe(true);
    expect(azMi({ ...yeniKalem('tuz', null, SIMDI), az: true })).toBe(true);
  });

  it('SKT durumu gün sayısına göre sınıflanır', () => {
    const k = yeniKalem('ıspanak', 500, SIMDI);
    expect(sktBilgisi(k, SIMDI)).toMatchObject({ gun: 4, durum: 'yakin' });
    expect(sktBilgisi(k, SIMDI + 3 * GUN_MS)).toMatchObject({ gun: 1, durum: 'acil', metin: 'Yarına kadar' });
    expect(sktBilgisi(k, SIMDI + 6 * GUN_MS)?.durum).toBe('gecti');
    expect(sktBilgisi(yeniKalem('un', 1000, SIMDI), SIMDI)).toBeNull();
  });

  it('yakında bozulacaklar en acilden başlar', () => {
    const liste = [yeniKalem('yoğurt', 500, SIMDI), yeniKalem('kıyma', 500, SIMDI), yeniKalem('hamsi', 500, SIMDI), yeniKalem('un', 1000, SIMDI)];
    expect(yakindaBozulacaklar(liste, SIMDI).map((k) => k.ad)).toEqual(['hamsi', 'kıyma']);
  });
});

describe('tarif kullanımı', () => {
  const karniyarik = tarifBul('karniyarik')!;

  it('ihtiyaç porsiyona göre ölçeklenir', () => {
    const dort = tarifIhtiyaci(karniyarik);
    const sekiz = tarifIhtiyaci(karniyarik, 8);
    expect(dort.get('kıyma')).toBe(300);
    expect(sekiz.get('kıyma')).toBe(600);
    expect(dort.get('patlıcan')).toBe(1000);
  });

  it('pişirme sonrası stok düşer; biten çıkar, azalan işaretlenir', () => {
    const dolap = [
      yeniKalem('kıyma', 300, SIMDI),
      yeniKalem('patlıcan', 2000, SIMDI),
      yeniKalem('domates salçası', 100, SIMDI),
      yeniKalem('soğan', null, SIMDI),
      yeniKalem('pirinç', 1000, SIMDI),
    ];
    const tahmin = kullanimTahmini(dolap, karniyarik);
    const durum = Object.fromEntries(tahmin.map((s) => [s.ad, s.durum]));
    expect(durum['kıyma']).toBe('bitti');
    expect(durum['patlıcan']).toBe('var');
    expect(durum['soğan']).toBe('var');
    expect(durum['pirinç']).toBeUndefined(); // tarifte yok
    expect(tahmin.find((s) => s.ad === 'tuz')).toBeUndefined(); // hep var

    const yeni = kullanimiUygula(dolap, tahmin);
    expect(yeni.find((k) => k.ad === 'kıyma')).toBeUndefined();
    expect(yeni.find((k) => k.ad === 'patlıcan')!.gram).toBe(1000);
    expect(yeni.find((k) => k.ad === 'pirinç')!.gram).toBe(1000);
  });

  it('miktarsız et tek seferde biter, miktarsız sebze kalır', () => {
    const dolap = [yeniKalem('kıyma', null, SIMDI), yeniKalem('patlıcan', null, SIMDI)];
    const tahmin = kullanimTahmini(dolap, karniyarik);
    expect(tahmin.find((s) => s.ad === 'kıyma')!.durum).toBe('bitti');
    expect(tahmin.find((s) => s.ad === 'patlıcan')!.durum).toBe('var');
  });
});

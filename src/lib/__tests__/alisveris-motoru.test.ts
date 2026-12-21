import { tarifBul } from '@/data/tarifler';
import {
  alisverisPlani,
  kalemFiyati,
  kalemleriBirlestir,
  kalemMiktarYazi,
  listeMetni,
  marketMiktari,
  reyonlaraBol,
  satinAlinanGram,
  type AlisverisKalemi,
} from '@/lib/alisveris-motoru';
import { yeniKalem } from '@/lib/stok';
import { alisverisGocu } from '@/stores/alisveris';
import { dolapGocu } from '@/stores/dolap';

const SIMDI = new Date(2026, 11, 21, 12).getTime();
let n = 0;
const id = () => `t${++n}`;

describe('alışveriş planı', () => {
  const karniyarik = tarifBul('karniyarik')!;

  it('boş dolapta tuz/su/karabiber hariç her şey listeye girer', () => {
    const p = alisverisPlani([{ tarif: karniyarik }], []);
    const adlar = p.alinacak.map((k) => k.ad);
    expect(adlar).toContain('kıyma');
    expect(adlar).toContain('patlıcan');
    expect(adlar).not.toContain('tuz');
    expect(adlar).not.toContain('su');
    expect(p.alinacak.find((k) => k.ad === 'kıyma')!.gram).toBe(300);
    expect(p.alinacak[0].ad).toBe('kıyma'); // en belirleyici başta
  });

  it('dolaptaki stok düşülür: yeten listeye girmez, yetmeyenin farkı yazılır', () => {
    const dolap = [yeniKalem('kıyma', 100, SIMDI), yeniKalem('patlıcan', 2000, SIMDI), yeniKalem('soğan', null, SIMDI)];
    const p = alisverisPlani([{ tarif: karniyarik }], dolap);
    expect(p.alinacak.find((k) => k.ad === 'kıyma')!.gram).toBe(200);
    expect(p.alinacak.find((k) => k.ad === 'patlıcan')).toBeUndefined();
    expect(p.dolaptan).toEqual(expect.arrayContaining(['patlıcan', 'soğan']));
  });

  it('birden çok tarifin ihtiyacı önce toplanır, stok bir kez düşülür', () => {
    const p = alisverisPlani([{ tarif: karniyarik }, { tarif: karniyarik, porsiyon: 8 }], [yeniKalem('kıyma', 400, SIMDI)]);
    expect(p.alinacak.find((k) => k.ad === 'kıyma')!.gram).toBe(500); // 300 + 600 − 400
  });

  it('ikamesi dolapta olan malzeme listeye girmez', () => {
    const p = alisverisPlani([{ tarif: karniyarik }], [yeniKalem('zeytinyağı', null, SIMDI)]);
    expect(p.alinacak.find((k) => k.ad === 'ayçiçek yağı')).toBeUndefined();
    expect(p.ikameyle).toContainEqual({ istenen: 'ayçiçek yağı', eldeki: 'zeytinyağı' });
  });
});

describe('market gösterimi', () => {
  it('miktarlar market diline yuvarlanır', () => {
    expect(marketMiktari('kıyma', 430)).toBe('450 g');
    expect(marketMiktari('patlıcan', 1000)).toBe('1 kg');
    expect(marketMiktari('patlıcan', 500)).toBe('2 adet');
    expect(marketMiktari('domates', 380)).toBe('3 adet');
    expect(marketMiktari('maydanoz', 40)).toBe('½ demet');
    expect(marketMiktari('süt', 1200)).toBe('1,2 lt');
    expect(marketMiktari('kimyon', 6)).toBe('');
    expect(marketMiktari('pirinç', 1500)).toBe('1,5 kg');
  });

  it('paketli ürün paket boyuna, manav ürünü gerektiği kadar alınır', () => {
    expect(satinAlinanGram({ ad: 'domates salçası', gram: 40 })).toBe(700);
    expect(satinAlinanGram({ ad: 'kıyma', gram: 430 })).toBe(450);
    expect(satinAlinanGram({ ad: 'domates', gram: 380 })).toBe(450);
    expect(satinAlinanGram({ ad: 'süt', gram: null })).toBe(1000);
    expect(satinAlinanGram({ ad: 'çöp poşeti', gram: null })).toBeNull();
    expect(kalemFiyati({ ad: 'kıyma', gram: 500 })).toBeCloseTo(275, 0);
  });

  it('aynı kalem birleşir, kaynaklar toplanır', () => {
    let liste: AlisverisKalemi[] = [];
    liste = kalemleriBirlestir(liste, [{ ad: 'Kıyma', gram: 300, kaynaklar: ['a'] }], id);
    liste = kalemleriBirlestir(liste, [{ ad: 'kıyma', gram: 200, kaynaklar: ['b'] }, { ad: 'ekmek', gram: null, kaynaklar: [] }], id);
    expect(liste).toHaveLength(2);
    expect(liste[0]).toMatchObject({ ad: 'kıyma', gram: 500, kaynaklar: ['a', 'b'] });
    expect(kalemMiktarYazi(liste[0])).toBe('500 g');
    expect(kalemMiktarYazi(liste[1])).toBe('');
  });

  it('alınmış kalemle birleşmez (yeni ihtiyaç ayrı satır)', () => {
    const liste: AlisverisKalemi[] = [{ id: 'x', ad: 'süt', gram: 1000, alindi: true, kaynaklar: [] }];
    expect(kalemleriBirlestir(liste, [{ ad: 'süt', gram: 500, kaynaklar: [] }], id)).toHaveLength(2);
  });

  it('reyonlar market sırasıyla gelir, paylaşım metni alınmamışları içerir', () => {
    const liste: AlisverisKalemi[] = [
      { id: '1', ad: 'pirinç', gram: 500, alindi: false, kaynaklar: [] },
      { id: '2', ad: 'kıyma', gram: 300, alindi: false, kaynaklar: [] },
      { id: '3', ad: 'domates', gram: 450, alindi: true, kaynaklar: [] },
      { id: '4', ad: 'peçete', gram: null, alindi: false, kaynaklar: [] },
    ];
    expect(reyonlaraBol(liste).map((r) => r.reyon)).toEqual(['sebze', 'et-tavuk-balik', 'bakliyat-tahil', 'diger']);
    const metin = listeMetni(liste);
    expect(metin).toContain('Kıyma — 300 g');
    expect(metin).toContain('Peçete');
    expect(metin).not.toContain('Domates');
  });
});

describe('eski sürüm verisinin taşınması', () => {
  it('v1 dolap (ad listesi) miktarsız kalemlere dönüşür', () => {
    const { kalemler } = dolapGocu({ malzemeler: ['kıyma', 'Pirinç', 'kıyma'] }, SIMDI);
    expect(kalemler.map((k) => k.ad)).toEqual(['kıyma', 'pirinç']);
    expect(kalemler[0]).toMatchObject({ gram: null, yer: 'buzdolabi' });
  });

  it('v1 alışveriş kalemleri grama çevrilir', () => {
    const { kalemler } = alisverisGocu({
      kalemler: [
        { id: 'a', ad: 'pirinç', miktar: 2, birim: 'su bardağı', alindi: false, kaynakTarifId: 'pilav' },
        { id: 'b', ad: 'vanilin', miktar: 1, birim: 'paket', alindi: true },
        { id: 'c', ad: 'Deterjan', alindi: false },
      ],
    });
    expect(kalemler[0]).toMatchObject({ ad: 'pirinç', gram: 400, kaynaklar: ['pilav'] });
    expect(kalemler[1]).toMatchObject({ gram: null, miktar: 1, birim: 'paket', alindi: true });
    expect(kalemler[2]).toMatchObject({ ad: 'deterjan', gram: null, kaynaklar: [] });
  });

  it('boş/bozuk eski veri çökmeden boş listeye düşer', () => {
    expect(dolapGocu(undefined, SIMDI).kalemler).toEqual([]);
    expect(alisverisGocu(null).kalemler).toEqual([]);
  });
});

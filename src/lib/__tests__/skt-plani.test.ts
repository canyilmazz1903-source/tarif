import { sktBildirimPlani } from '@/lib/skt-plani';
import { GUN_MS, yeniKalem } from '@/lib/stok';

const sabah8 = new Date(2026, 11, 21, 8).getTime();
const oglen = new Date(2026, 11, 21, 13).getTime();
const saat = (gun: number, s: number) => new Date(2026, 11, gun, s).getTime();

const kalem = (ad: string, sktMs: number | null) => ({ ...yeniKalem(ad, null, sabah8), sktMs });

describe('SKT bildirim planı', () => {
  it('bozulmadan bir gün önce sabah 10:00 uyarır', () => {
    const plan = sktBildirimPlani([kalem('ıspanak', saat(24, 12))], sabah8);
    expect(plan).toHaveLength(1);
    expect(plan[0].tarihMs).toBe(saat(23, 10));
    expect(plan[0].govde).toContain('Ispanak');
  });

  it('aynı güne düşen ürünler tek bildirimde toplanır', () => {
    const plan = sktBildirimPlani(
      [kalem('ıspanak', saat(24, 9)), kalem('yoğurt', saat(24, 20)), kalem('kıyma', saat(24, 12)), kalem('süt', saat(26, 12))],
      sabah8,
    );
    expect(plan).toHaveLength(2);
    expect(plan[0].adlar).toEqual(['ıspanak', 'yoğurt', 'kıyma']);
    expect(plan[0].govde).toBe('Ispanak, yoğurt ve 1 ürün daha son günlerinde. Bugün ne pişireceğine bakalım mı?');
    expect(plan[1].tarihMs).toBe(saat(25, 10));
  });

  it('yarın bozulacak ürün için sabah bugün uyarır; saat geçtiyse atlar', () => {
    const yarin = [kalem('hamsi', saat(22, 9))];
    expect(sktBildirimPlani(yarin, sabah8)[0].tarihMs).toBe(saat(21, 10));
    expect(sktBildirimPlani(yarin, oglen)).toEqual([]);
  });

  it('süresi geçmiş ve takipsiz ürünler plana girmez; en fazla 3 gün planlanır', () => {
    const liste = [
      kalem('un', null),
      kalem('marul', sabah8 - GUN_MS),
      ...[3, 4, 5, 6, 7].map((g, i) => kalem(`ürün${i}`, sabah8 + g * GUN_MS)),
    ];
    const plan = sktBildirimPlani(liste, sabah8);
    expect(plan).toHaveLength(3);
    expect(plan.flatMap((p) => p.adlar)).toEqual(['ürün0', 'ürün1', 'ürün2']);
  });
});

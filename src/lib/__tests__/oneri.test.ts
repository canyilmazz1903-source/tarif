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

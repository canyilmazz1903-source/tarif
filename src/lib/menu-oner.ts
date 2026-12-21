import type { BeslenmeEtiketi, Kategori, Tarif } from '@/types/tarif';
import { normalize } from '@/lib/ara';
import { anaMalzeme, tarifMevsimi } from '@/lib/oneri';
import { porsiyonMaliyeti } from '@/lib/maliyet';
import { tarihKey, type Ogun, type PlanKaydi } from '@/stores/plan';

export interface MenuSecenekleri {
  /** Planlanacak öğünler ('sadece akşam' → ['aksam']). */
  ogunler: Ogun[];
  /** Dolaptaki malzeme adları; doluysa bunları kullanan tarifler öncelenir. */
  dolaptakiler: string[];
  kisi: number;
  /** Haftalık bütçe (TL); doluysa pahalı seçenekler elenmeye çalışılır. */
  butceTl?: number;
  /** Son kullanma tarihi yaklaşan malzemeler: haftanın ilk günlerinde bunları kullanan tarifler öne alınır. */
  acilMalzemeler?: string[];
  /** Yakın zamanda pişirilen tarifler: bu hafta tekrar önerilmez. */
  yakinPisirilenler?: string[];
  /** Beslenme tercihleri: uymayan tarifler plana girmez (yeterli aday varsa). */
  tercihler?: BeslenmeEtiketi[];
  /** En fazla hazırlık+pişirme süresi (dk) — hafta içi akşamları için. */
  maksSureDk?: number;
}

/**
 * Öğün-kategori uygunluğu (v1.2.2 düzeltmesi):
 * `temel` = öğünün olağan seçimi; `degisiklik` = haftada EN FAZLA bir kez
 * araya girebilen çeşit (zeytinyağlı günü, öğlen çorba-börek günü gibi).
 * Eski sürümdeki hata: akşam havuzuna çorba eşit ağırlıkla giriyordu ve
 * hafta planında 3-4 akşam çorba çıkabiliyordu — akşam sofrasının temeli
 * ana yemektir, çorba akşamda ancak yan rol oynar.
 */
const OGUN_KURALLARI: Record<Ogun, { temel: Kategori[]; degisiklik: Kategori[] }> = {
  kahvalti: { temel: ['kahvaltilik'], degisiklik: ['hamur-isi'] },
  ogle: { temel: ['ana-yemek', 'pilav-bakliyat'], degisiklik: ['corba', 'hamur-isi', 'salata'] },
  aksam: { temel: ['ana-yemek'], degisiklik: ['zeytinyagli', 'pilav-bakliyat'] },
};

/** Haftada öğün başına en fazla kaç "değişiklik" günü olabilir. */
const HAFTALIK_DEGISIKLIK_SINIRI = 1;

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

interface PuanEkleri {
  /** Bozulacak malzemeler ve o gün için aciliyet çarpanı (haftanın başında yüksek). */
  acil?: Set<string>;
  acilCarpani?: number;
  /** Önceki günlerin ana malzemeleri (en yeni başta) — art arda iki tavuk/kıyma yemeği gelmesin. */
  oncekiAnaMalzemeler?: string[];
  ay?: number;
}

function puanla(
  t: Tarif,
  dolap: Set<string>,
  kullanildi: Set<string>,
  oncekiBasliklar: string[],
  tohum: string,
  ek: PuanEkleri = {},
): number {
  let puan = 0;
  if (ek.acil && ek.acil.size > 0) {
    let acilSayisi = 0;
    for (const m of t.malzemeler) if (ek.acil.has(normalize(m.ad))) acilSayisi += 1;
    puan += Math.min(2, acilSayisi) * 14 * (ek.acilCarpani ?? 1);
  }
  if (ek.oncekiAnaMalzemeler?.length) {
    const ana = anaMalzeme(t);
    if (ek.oncekiAnaMalzemeler[0] === ana) puan -= 14;
    else if (ek.oncekiAnaMalzemeler[1] === ana) puan -= 5;
  }
  if (ek.ay != null) {
    const mevsim = tarifMevsimi(t);
    if (mevsim) puan += mevsim.includes(ek.ay) ? 4 : -12;
  }
  // Dolap kullanımı: israfı azaltan kombinasyon öne (brief P1-6).
  for (const m of t.malzemeler) {
    if (dolap.has(normalize(m.ad))) puan += 10;
  }
  if (t.editorOnayli) puan += 2;
  if (kullanildi.has(t.id)) puan -= 1000; // hafta içinde tekrarlama
  // Çeşitlilik: dünkü/önceki günlerin yemeğiyle aynı ilk kelime (Kıymalı X,
  // Tavuklu Y kalıpları) art arda gelmesin.
  const ilkKelime = normalize(t.baslik).split(' ')[0];
  for (let g = 0; g < oncekiBasliklar.length; g++) {
    if (normalize(oncekiBasliklar[g]).split(' ')[0] === ilkKelime) {
      puan -= g === 0 ? 12 : 5; // dün aynıysa ağır, daha eskiyse hafif ceza
    }
  }
  puan += hash(`${t.id}-${tohum}`) % 5; // hafif gün-bazlı çeşitlilik
  return puan;
}

/**
 * Kural motoru: 7 günlük dengeli menü.
 * - Akşamlar ana yemek; haftada en fazla 1 akşam zeytinyağlı/pilav "değişiklik" günü.
 * - Tatlı ve içecek öğün planına asla girmez.
 * - Bütçe aşımında güne en ucuz uygun alternatif seçilir.
 */
export function haftalikMenuOner(
  tarifler: Tarif[],
  sec: MenuSecenekleri,
  baslangic: Date,
): PlanKaydi[] {
  const dolap = new Set(sec.dolaptakiler.map((a) => normalize(a)));
  const acil = new Set((sec.acilMalzemeler ?? []).map((a) => normalize(a)));
  const kullanildi = new Set<string>(sec.yakinPisirilenler ?? []);
  const plan: PlanKaydi[] = [];
  const oncekiAksamlar: string[] = [];
  const oncekiAnaMalzemeler: string[] = [];
  const ay = baslangic.getMonth() + 1;

  // Tercihe ve süreye uyan havuz; bir öğüne aday kalmazsa tam listeye geri dönülür.
  const uygunlar = tarifler.filter(
    (t) =>
      (!sec.tercihler?.length || sec.tercihler.every((p) => t.beslenmeEtiketleri.includes(p))) &&
      (sec.maksSureDk == null || t.hazirlikDk + t.pisirmeDk <= sec.maksSureDk),
  );
  const degisiklikSayaci: Record<Ogun, number> = { kahvalti: 0, ogle: 0, aksam: 0 };
  let toplamMaliyet = 0;

  for (let g = 0; g < 7; g++) {
    const gun = new Date(baslangic);
    gun.setDate(baslangic.getDate() + g);
    const tarih = tarihKey(gun);

    for (const ogun of sec.ogunler) {
      const kural = OGUN_KURALLARI[ogun];
      const degisiklikHakki = degisiklikSayaci[ogun] < HAFTALIK_DEGISIKLIK_SINIRI;

      let havuz = uygunlar;
      if (havuz.filter((t) => kural.temel.includes(t.kategori) && !kullanildi.has(t.id)).length < 3) {
        havuz = tarifler;
      }
      const temelAdaylar = havuz.filter((t) => kural.temel.includes(t.kategori));
      const digerAdaylar = degisiklikHakki
        ? havuz.filter((t) => kural.degisiklik.includes(t.kategori))
        : [];
      if (temelAdaylar.length === 0 && digerAdaylar.length === 0) continue;

      const oncekiler = ogun === 'aksam' ? oncekiAksamlar : [];
      const puanHesapla = (t: Tarif) => {
        let p = puanla(t, dolap, kullanildi, oncekiler, tarih, {
          acil,
          // Bozulacaklar haftanın ilk üç gününde tüketilmeli; sonrasında etkisi söner.
          acilCarpani: g <= 1 ? 1 : g === 2 ? 0.6 : 0.15,
          oncekiAnaMalzemeler: ogun === 'aksam' ? oncekiAnaMalzemeler : undefined,
          ay,
        });
        // Temel kategori her zaman önde: değişiklik ancak dolap eşleşmesi
        // güçlüyse veya çeşitlilik gerektiğinde araya girer.
        if (!kural.temel.includes(t.kategori)) p -= 15;
        return p;
      };

      const sirali = [...temelAdaylar, ...digerAdaylar].sort(
        (a, b) => puanHesapla(b) - puanHesapla(a),
      );

      let secilen = sirali[0];
      if (sec.butceTl != null) {
        const kalanButce = sec.butceTl - toplamMaliyet;
        const kalanOgun = Math.max(1, (7 - g) * sec.ogunler.length - sec.ogunler.indexOf(ogun));
        const ogunButcesi = kalanButce / kalanOgun;
        const uygun = sirali.find((t) => porsiyonMaliyeti(t) * sec.kisi <= ogunButcesi);
        if (uygun) secilen = uygun;
        else secilen = [...sirali].sort((a, b) => porsiyonMaliyeti(a) - porsiyonMaliyeti(b))[0];
      }

      kullanildi.add(secilen.id);
      if (!kural.temel.includes(secilen.kategori)) degisiklikSayaci[ogun] += 1;
      if (ogun === 'aksam') {
        oncekiAksamlar.unshift(secilen.baslik);
        oncekiAnaMalzemeler.unshift(anaMalzeme(secilen));
      }
      toplamMaliyet += porsiyonMaliyeti(secilen) * sec.kisi;
      plan.push({ tarih, ogun, tarifId: secilen.id });
    }
  }
  return plan;
}

/**
 * Bir öğün için alternatif öner: öğünün TEMEL kategorisinden, planda
 * kullanılmamış en iyi aday (akşam alternatifi her zaman ana yemektir).
 */
export function alternatifOner(
  tarifler: Tarif[],
  ogun: Ogun,
  mevcutPlanIdleri: string[],
  dolaptakiler: string[],
  tohum: number,
): Tarif | undefined {
  const dolap = new Set(dolaptakiler.map((a) => normalize(a)));
  const kullanildi = new Set(mevcutPlanIdleri);
  const adaylar = tarifler.filter(
    (t) => OGUN_KURALLARI[ogun].temel.includes(t.kategori) && !kullanildi.has(t.id),
  );
  return [...adaylar].sort(
    (a, b) =>
      puanla(b, dolap, kullanildi, [], String(tohum)) -
      puanla(a, dolap, kullanildi, [], String(tohum)),
  )[0];
}

/** Elle tarif seçme ekranında listeyi öğüne uygunluğa göre sıralamak için. */
export function ogunUygunlukSirasi(ogun: Ogun): Kategori[] {
  const k = OGUN_KURALLARI[ogun];
  return [...k.temel, ...k.degisiklik];
}

/** Planlayıcıda öğünlerin görünen adı ve sırası. */
export const OGUN_ETIKETI: Record<Ogun, string> = { kahvalti: 'Kahvaltı', ogle: 'Öğle', aksam: 'Akşam' };

/**
 * Hane büyüklüğüne göre varsayılan porsiyon. Öğün yemekleri kişi sayısına ölçeklenir;
 * tatlı, hamur işi ve içecekler tarifin kendi ölçüsünde kalır (yarım kek pişmez).
 */
export function varsayilanPorsiyon(t: Tarif, kisi: number): number {
  if (t.kategori === 'tatli' || t.kategori === 'hamur-isi' || t.kategori === 'icecek') return t.porsiyon;
  return Math.max(1, kisi);
}

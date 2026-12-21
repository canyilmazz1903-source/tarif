// Tencere tasarım sistemi v2 — sıcak kâğıt zemin, yemek dergisi tipografisi,
// yumuşak gölgeli kartlar. Çizgi yerine derinlik; görsel her zaman başrolde.

export interface Palet {
  zemin: string;
  kart: string;
  kartIkincil: string;
  metin: string;
  metinIkincil: string;
  metinSoluk: string;
  cizgi: string;
  birincil: string;
  birincilKoyu: string;
  birincilYumusak: string;
  ikincil: string;
  ikincilYumusak: string;
  amber: string;
  amberYumusak: string;
  hata: string;
  hataYumusak: string;
  mavi: string;
  maviYumusak: string;
  /** Birincil renk üstündeki metin. */
  birincilUstu: string;
  /** Kart gölgesinin rengi (boxShadow içinde kullanılır). */
  golge: string;
}

export const Renkler: { light: Palet; dark: Palet } = {
  light: {
    zemin: '#FAF6F0',
    kart: '#FFFFFF',
    kartIkincil: '#F3ECE2',
    metin: '#221A14',
    metinIkincil: '#75675B',
    metinSoluk: '#A89B8F',
    cizgi: '#ECE3D7',
    birincil: '#D9480F',
    birincilKoyu: '#B23A0A',
    birincilYumusak: '#FCE8DB',
    ikincil: '#2B7A4B',
    ikincilYumusak: '#E0F1E6',
    amber: '#A86A0B',
    amberYumusak: '#FBEFD2',
    hata: '#C92A2A',
    hataYumusak: '#FBE3E3',
    mavi: '#2A69AC',
    maviYumusak: '#E0ECF8',
    birincilUstu: '#FFFFFF',
    golge: 'rgba(74, 44, 20, 0.10)',
  },
  dark: {
    zemin: '#14100D',
    kart: '#201A15',
    kartIkincil: '#2B231C',
    metin: '#F6EEE5',
    metinIkincil: '#B3A597',
    metinSoluk: '#7E7266',
    cizgi: '#352C24',
    birincil: '#FF7A3D',
    birincilKoyu: '#E8590C',
    birincilYumusak: '#3B2315',
    ikincil: '#5FD08A',
    ikincilYumusak: '#18301F',
    amber: '#F5C04E',
    amberYumusak: '#382D12',
    hata: '#FF7B7B',
    hataYumusak: '#3B1B1B',
    mavi: '#7DB5F2',
    maviYumusak: '#15283B',
    birincilUstu: '#1B0E06',
    golge: 'rgba(0, 0, 0, 0.45)',
  },
};

export const Bosluk = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Yaricap = {
  s: 10,
  m: 16,
  l: 22,
  xl: 28,
  tam: 999,
} as const;

export const Font = {
  baslik: 'Fraunces_600SemiBold',
  baslikKalin: 'Fraunces_700Bold',
  govde: 'Inter_400Regular',
  govdeOrta: 'Inter_500Medium',
  govdeKalin: 'Inter_600SemiBold',
} as const;

/** Kart derinliği — RN 0.86 `boxShadow` (iOS/Android/web ortak). */
export function golge(palet: Palet, seviye: 's' | 'm' | 'l' = 'm'): string {
  switch (seviye) {
    case 's':
      return `0px 1px 3px ${palet.golge}`;
    case 'l':
      return `0px 12px 32px ${palet.golge}, 0px 2px 6px ${palet.golge}`;
    default:
      return `0px 4px 14px ${palet.golge}`;
  }
}

// Dokunma hedefleri (≥44pt; pişirme ve market modunda ≥64pt — ıslak/unlu el).
export const DokunmaHedefi = 44;
export const PisirmeDokunmaHedefi = 64;

/** Sekme çubuğunun (güvenli alan hariç) yüksekliği — kayan içerik alt boşluğu için. */
export const SekmeCubuguYuksekligi = 64;

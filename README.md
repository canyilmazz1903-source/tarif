# 🍲 Tencere — Türk Yemek Tarifleri

**"Bugün ne pişirsem?" sorusunu 10 saniyede cevaplayan, mutfakta eller serbest kullanılan, israfı ve maliyeti düşünen tarif uygulaması.**

Expo (React Native) ile geliştirildi. **500 denenmiş, ölçülü tarif** uygulamaya gömülüdür — internet bağlantısı olmadan tüm özellikler çalışır. v1.2 ile eklenen: **Yöresel Lezzetler** (Karadeniz, Ege, Güneydoğu, İç Anadolu — 53 tarif), **Dünya Mutfağı** (ev usulü İtalyan, Uzakdoğu, Meksika/Amerika — 40 tarif) ve çeşit derinliği (yeni çorbalar, köfte-kebap, dolma-sarma, tatlılar, kurabiyeler, mezeler — 107 tarif). Katmanlar (v1.1):

- **Günlük Türk Mutfağı (180):** çorbalar, etli/sebzeli ana yemekler, pilav & bakliyat, hamur işleri, kahvaltılıklar, salata & mezeler, pratik makarnalar
- **Klasik Tatlılar (~50):** sütlü, şerbetli, kek-kurabiye ve meyveli tatlılar
- **Osmanlı Saray Mutfağı (25):** mutancana, mahmudiye, zerde, elmasiye gibi saray klasikleri (tarihi notlarıyla)
- **Yeni Nesil / Trend (80):** sokak lezzetleri, one-pot makarnalar, airfryer, brunch, fit & meal-prep, viral tatlılar
- **Demlik & Fincan (15):** Türk kahvesi çeşitleri, salep, kış çayları, limonatalar

## Özellikler (v2)

v2 ile uygulama baştan tasarlandı. Beş sekme tek bir döngüyü kapatır: **Plan → Market listesi → Dolap → Pişir → dolaptan düş → eksilen tekrar Market.**

- **Bugün** — saate göre öğün ("Bu akşam ne pişirsem?"), dolabındaki malzeme, bozulmak üzere olanlar, mevsim, beslenme tercihi, zevk profili ve yakın zamanda pişirdiklerine bakan öneri motoru; her önerinin *neden* seçildiği rozetle yazar
- **Tarifler** — arama + filtreler (dolabıma uygun, süre, zorluk, beslenme), kategori ızgarası, ihtiyaca göre listeler (20 dk'da hazır, ekonomik, tek tencere…) ve koleksiyonlar
- **Dolap** — gram bazlı stok, saklama yeri (buzdolabı/dondurucu/kiler), otomatik raf ömrü ve "bozulmadan değerlendir" uyarıları, azalan/biten işaretleme, "N tarif hemen pişer"
- **Market** — reyona göre gruplu liste, market diline çevrilmiş miktarlar (1 kg, 2 adet, ½ demet), tahmini tutar, paylaşma; **alınanlar tek dokunuşla dolaba aktarılır**
- **Plan** — 7 günlük öğün planı, tek dokunuşla haftalık menü önerisi (dolaptakileri önce kullanır), haftanın eksiklerini stoktan düşerek market listesine ekler
- **Tarif detayı** — porsiyon ve ölçü/gram çevirici, malzeme satırlarında dolap durumu (var / ikame / yetersiz / eksik), eksikleri markete ekle, plana ekle
- **Pişirme modu** — kararmayan ekran, adım başına zamanlayıcı, sesli okuma; bitince **kullanılan malzemeler dolaptan düşülür** (tahmin tek dokunuşla düzeltilir)
- **Defterim / Ayarlar** — kayıtlı ve pişirilen tarifler; hane büyüklüğü, yiyemediklerim, tema, son kullanma hatırlatmaları
- Tamamı çevrimdışı; açık/koyu tema; Fraunces + Inter tipografi

### Mimari notu

- `src/lib/stok.ts` (dolap kalemleri, raf ömrü, kullanım tahmini), `src/lib/eslesme.ts` (dolap ↔ tarif eşleşmesi, ikameler), `src/lib/oneri.ts` (öneri motoru), `src/lib/alisveris-motoru.ts` (ihtiyaç birleştirme, stok düşme, reyonlar), `src/lib/menu-oner.ts` (haftalık menü) saf fonksiyonlardır ve `src/lib/__tests__` altında testlidir.
- Durum `src/stores` altında zustand + AsyncStorage ile tutulur; dolap ve market depoları v1 verisini `migrate` ile v2'ye taşır.

## Kurulum (yerel geliştirme)

```bash
npm install
npx expo start
```

Testler ve tip kontrolü:

```bash
npm run typecheck
npm test
```

## Codemagic ile build

Repo kökündeki [codemagic.yaml](codemagic.yaml) üç workflow içerir:

| Workflow | Gereksinim | Çıktı |
|---|---|---|
| `android-onizleme` | **Hiçbir kurulum gerektirmez** | Test APK'sı |
| `ios-appstore` | App Store Connect API anahtarı (ad: `tencere-asc`) | TestFlight'a otomatik IPA |
| `android-playstore` | Keystore (referans adı: `tencere_keystore`) | İmzalı AAB |

İlk denemede `android-onizleme` çalıştırarak pipeline'ın yeşil olduğunu doğrula; sonra mağaza workflow'larını kur. Adım adım kurulum rehberi için Claude artifact'ine bak.

- **Bundle ID / Package:** `com.canyilmaz.tencere`
- Native klasörler (`ios/`, `android/`) repoda tutulmaz; her build'de `npx expo prebuild` ile üretilir (CNG).

## App Store gizlilik beyanı (özet)

Uygulama **hiçbir kişisel veri toplamaz**: hesap yok, analitik yok, reklam SDK'sı yok, ağ çağrısı yok. Tüm veriler (kayıtlı tarifler, dolap, plan, alışveriş listesi) cihazda AsyncStorage'da saklanır.

- App Privacy: **"Data Not Collected"**
- ATT (App Tracking Transparency): **gerekmez**
- Şifreleme beyanı: `ITSAppUsesNonExemptEncryption = false` (app.json'da hazır)

## Proje yapısı

```
src/
  app/                  # expo-router ekranları
    (tabs)/             # Keşfet, Ara, Planlayıcı, Defterim, Profil
    tarif/[id].tsx      # Tarif detay (porsiyon + ölçü toggle)
    pisirme/[id].tsx    # Tam ekran Pişirme Modu
    alisveris.tsx       # Alışveriş listesi (modal)
    onboarding.tsx
  components/           # TarifKarti, ui/ (Buton, Cip, Rozet, Yazi, Ekran)
  data/
    malzemeler.ts       # 125+ malzeme sözlüğü (dönüşüm katsayıları + fiyatlar)
    tarifler/           # 105 tarif: klasik paket (7 dosya) + yeni nesil paket (5 dosya)
  lib/                  # olcu-motoru, maliyet, ara, oneri (+testler)
  stores/               # zustand persist: ayarlar, kayitli, dolap, plan, alisveris
  types/tarif.ts
```

## v1.1 yenilikleri

- **Kategoriler ızgarası + kategori sayfaları** — Ara sekmesinde görsel kartlar, canlı tarif sayılarıyla
- **Marketteyim modu** — reyon reyon ilerleyen tam ekran alışveriş; canlı "12/23 alındı · kalan ₺" sayacı; satır fiyatları, grup alt toplamları ve "fiyatlar {tarih}" notu
- **Akıllı dolap filtresi** — kategori sekmeli görsel malzeme ızgarası; seçimle sonuçlar anında daralır; 0 sonuca götürecek malzemeler otomatik pasifleşir
- **Yiyemediklerim** — malzeme + hızlı grup (gluten, laktoz, deniz, fındık-fıstık) bazlı global filtre; paylaşılan linkler uyarı bandıyla açılır; "misafir için pişiriyorum" geçici kapatma
- **Pişirme Modu 2.0** — swipe ile adım geçişi (pager), Sayfa modu (tüm tarif tek scroll'da, ≥17pt), timestamp tabanlı sayaç (kilitte durmaz) + süre dolunca yerel bildirim
- **Menümü Oluştur sihirbazı** — 3 soru: öğünler (sadece akşam desteği) / dolabımdan başla / bütçe & kişi → haftalık plan + alternatif değiştirme + dolaptakileri düşen alışveriş listesi
- **Görsel üretim hattı** — tools/gorsel-uretici/ (SD 1.5 + DreamShaper v8, ComfyUI); ayrıntı için klasördeki README

### Live Activity notu (iOS kilit ekranı canlı sayacı)

Sayacın kilit ekranında canlı geri sayımı (ActivityKit / Dynamic Island) **custom native modül + widget extension** gerektirir; Expo managed akışta hazır-bakımlı bir paket olmadığından bu sürümde eklenmedi. Temel işlev native modülsüz tamamlandı: sayaç bitiş zamanı timestamp olarak saklanır (kilitte geçen süre kaybolmaz) ve süre dolunca `expo-notifications` yerel bildirimi ses ile uyarır. İleride eklenecekse: EAS dev build + küçük bir Swift ActivityKit modülü + config plugin gerekir.

## Kritik akış (manuel test senaryosu — v1.1)

1. Uygulamayı aç → onboarding'i geç
2. Ara → Dolapta Ne Var → görsel ızgaradan 2-3 malzeme seç (sonuç başlığı canlı daralır, uyumsuz malzemeler pasifleşir)
3. Planlayıcı → "Menümü Oluştur" → Sadece akşam + Dolabımdan başla + bütçe → planı kaydet → "Alışveriş Listesini Çıkar" (dolaptakiler düşer, bilgi satırı görünür)
4. Alışveriş → satır fiyatları + genel toplam → "Marketteyim" → reyon reyon işaretle
5. Keşfet → tarif → porsiyon 4 → 6, "Gram" toggle
6. "PİŞİRMEYE BAŞLA" → mod segmentinden Sayfa/Adım geçişi → sayacı başlat → ekranda saniye saniye aktığını gör → telefonu kilitle 30 sn → aç → değerin ~30 azaldığını gör (sıçramasız) → duraklat/devam et → bitişte "✓ Süre doldu" + haptik titreşim; süre kilitliyken dolarsa bildirim gelir
7. Bitir → deftere kaydet → uçak modunda Defterim'den aç (tam çalışır)
8. Profil → Yiyemediklerim'e "yumurta" ekle → menemen hiçbir listede görünmez; tarif linki uyarı bandıyla açılır

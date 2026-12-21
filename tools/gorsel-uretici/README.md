# Görsel Üretim Hattı

## v2: FLUX hattı (güncel)

v2.0'dan itibaren tarif görselleri **FLUX.2 [klein]** ile metinden üretilir; aşağıdaki SD 1.5 hattı yalnızca arşiv içindir.

1. `sahneler.json`: her tarif için İngilizce sahne tarifi (`slug`, `kategori`, `sahne`). Yemeğin görünüşünü ve servis kabını anlatır; ışık, zemin ve kadraj `flux_uret.py` tarafından eklenir (kategoriye ve slug'a göre çeşitlenir).
2. Üretim: anahtarlar kullanıcı ortam değişkenlerinden okunur, repoya girmez.
   ```bash
   python tools/gorsel-uretici/flux_uret.py tools/gorsel-uretici/sahneler.json --arka pollinations   # POLLINATIONS_API_KEY
   python tools/gorsel-uretici/flux_uret.py tools/gorsel-uretici/sahneler.json --arka cloudflare    # CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN (günlük ücretsiz kota)
   ```
   Kota dolunca durur; aynı komut ertesi gün kaldığı yerden sürer. Çıktı: `flux/tarif/<slug>.jpg` (1152×768).
3. Gözle denetim: `flux/tarif` kontakt sayfasıyla; beğenilmeyenler `python flux_isle.py --reddet a,b` ile silinip yeniden üretilir.
4. `python tools/gorsel-uretici/flux_isle.py` → `webp/tarif/*.webp` (768×512), ardından `node tools/gorsel-uretici/entegre.js`.

---

# Arşiv: SD 1.5 + Deliberate v2, referanslı img2img

Tarif, kategori ve malzeme görsellerini tek tutarlı stille üretir. v1.2.1'den itibaren tarif görselleri **referanslı img2img (i2i)** ile üretiliyor: lisansı temiz bir fotoğraf referans alınıp stil dönüşümü uygulanıyor — bu, yalnızca metinden üretime göre yemeğin gerçek görünüşüyle çok daha yüksek örtüşme sağlıyor. Referansı bulunamayan tarifler otomatik olarak txt2img'e düşer (boş görsel kalmaz). GTX 1050 Ti / 4 GB VRAM hedeflenerek SD 1.5 seçildi; SDXL/Flux/ControlNet kullanılmıyor.

## Kurulum (bir kez)

1. `D:\tencere-gorsel\ComfyUI_windows_portable\` — ComfyUI portable kurulu.
2. `Deliberate_v2.safetensors` → `ComfyUI\models\checkpoints\` içinde.
3. ComfyUI'yi başlat (port 8188): `python_embeded\python.exe -s ComfyUI\main.py --port 8188`.
4. İsteğe bağlı: `PEXELS_API_KEY` ortam değişkeni tanımlarsan referans bulma oranı artar (Wikimedia + Openverse anahtarsız çalışır, Pexels üçüncü sırada devreye girer).

## v1.3: referans bulucu v2 (her tarife garantili referans)

`referans_bul.py` eski `referans_indir.py`'nin yerini alır. Metin eşleşmesine güvenmek yerine her aday fotoğrafı **CLIP (openai/clip-vit-base-patch16)** ile görüntünün kendisine bakarak puanlar:

- **p_yemek**: yemek/içecek mi, yoksa kuş, mücevher, harita, vitrin ya da çiğ malzeme mi (28 sınıflı sıfır-atış)
- **benzerlik**: görüntü ↔ tarifin EN görsel tanımı (0.6) + yemeğin adı (0.4)
- **sıra**: görüntü tüm tarif tanımları arasında kendi tarifini kaçıncı buluyor; **kategori_sira**: çorba/tatlı/içecek... uyumu

Kaynaklar sırayla: Wikipedia makale görseli (tr/en, başlık eşleşmeli) → Commons → Pexels/Pixabay/Unsplash → Openverse; hepsi lisansı temiz. Katmanlar:

| Katman | Anlamı | i2i denoise (ayar-varsayilan.json) |
|---|---|---|
| tam | sıkı eşiği geçti, aynı yemek | 0.58 |
| benzer | gevşek eşik, benzer yemek | 0.66 |
| komsu | bulunamadı; tanımı en yakın "tam" tarifin referansı ödünç | tanım benzerliği ≥0.85: 0.68 · 0.70–0.85: 0.80 (yalnız renk/kompozisyon ipucu) · <0.70: i2i yok, txt2img |

Kapsama %100'dür. Eşikler 32 elle etiketlenmiş örnekle ayarlandı ("tam" 20 yanlışın hiçbirini geçirmedi). Metin kara listesi tek başına yetmedi: v1.2.3'te "denetlenmiş" sanılan 294 referansın önemli kısmı yanlış yemekti (avokadolu tost → humus, dana rosto → çiğ et). **Otomatik puan yine de son söz değildir; kontakt sayfasıyla gözle denetim şart.**

```bash
# gömülü python (torch+cuda+transformers): D:\tencere-gorsel\ComfyUI_windows_portable\python_embeded\python.exe
python tools/gorsel-uretici/referans_bul.py                 # tümü, kaldığı yerden (referans/_durum.json)
python tools/gorsel-uretici/referans_bul.py --kalibre       # mevcut referansların puan dağılımı
python tools/gorsel-uretici/kontakt_sayfa.py --secim        # en şüpheliler başta, katman etiketli ızgara
python tools/gorsel-uretici/referans_bul.py --reddet a,b    # gözle yanlış bulunanları reddet + yeniden ara
```

Çıktılar: `referans/LISANS.csv` (katman + skor sütunlu), `referans/SECIM.csv` (tüm puanlar), `referans/reddedilen.json`.

## v1.3: mobil görünüme göre çözünürlük

Tarif görseli uygulamada hep yatay görünür (kart 16:9, detay kapağı 3:2). 512×512 kare üretimin üst/alt kısmı kırpılıp atılıyordu. Şimdi **576×384 (3:2) + 20 adım** üretiliyor. Bu, eskisine göre yaklaşık 1.8x hızlı. `isle.py` görseli 768×512 webp'e büyütüp hafif keskinleştirir (2x ekranda net). Kategori ve malzeme ikonları 448 kare üretilip 256 px'e indirilir. Boyutlar `ayar-varsayilan.json` içindedir: `tarif_boyut`, `kare_boyut`, `adim`.

Stil ön ayarı: `--stil guas` (onaylı varsayılan) ya da `--stil cizgi` (el çizimi mürekkep hatları + düz gölgeleme; fotoğrafa sadakati düşürür). Stili değiştirmeden önce pilot + kullanıcı onayı gerekir.

## Akış: referans → hazırla → pilot → onay → tam batch → entegre

```bash
# 0. Sorgu listesi (is-listesi.json'daki promptlardan TR+EN arama terimi üretir)
node tools/gorsel-uretici/sorgu-uret.js

# 1. Referans bul (v2, CLIP doğrulamalı; kaldığı yerden devam) + kontakt sayfasıyla gözle denetle
python tools/gorsel-uretici/referans_bul.py
#   Pilot/tekil: --sluglar slug1,slug2

# 2. Ön işleme: 3:2 merkez kırpma + 576x384 (+ isteğe bağlı vinyet zemin karışımı)
python tools/gorsel-uretici/referans_hazirla.py --vinyet

# 3. PİLOT ZORUNLU (ilk kurulumda / stil değişikliğinde): 20 tariflik örneklemi
#    birkaç denoise değeriyle üret, QC sayfasında karşılaştır, kullanıcı onayı al.
python tools/gorsel-uretici/uret.py --sadece <20-slug> --denoise 0.55 --hedef cikti-pilot\d55
python tools/gorsel-uretici/qc_sayfasi.py --pilot
# Onaylanan ayar ayar-varsayilan.json'a yazılır. ONAYSIZ TAM BATCH'E GEÇME.

# 4. Tam batch (yalnız referansı olan slug'ları zorla i2i ile üretir/günceller)
set COMFY_OUTPUT=D:\tencere-gorsel\ComfyUI_windows_portable\ComfyUI\output
python tools/gorsel-uretici/uret.py --sadece <referans-hazir'daki tüm slug'lar>

# 5. webp'e çevir (tarif 768x512, ikon 256; boyut bütçesi otomatik kademeli)
python tools/gorsel-uretici/isle.py

# 6. Uygulamaya entegre et (assets/gorseller + src/data/gorseller.ts haritası)
node tools/gorsel-uretici/entegre.js
```

## Ayarlar

- `ayar-varsayilan.json` — onaylanmış küresel ayar: `{"denoise": 0.55, "vinyet": true}` (18.08.2026 pilot onayı).
- `ayar-override.json` — slug bazlı istisna: `{"yalanci-dolma": {"denoise": 0.45}}` ya da `{"salep": {"txt2img": true}}` (referansı yok say). v1.3 gözle denetiminde kötü çıkan 41 görsel için A (txt2img) / B (d0.45) alternatiflerinden seçilen burada kayıtlı; sarma/dolma ailesi düşük denoise ile düzeldi.
- Denoise önceliği: `ayar-override.json[slug]` > `--denoise` bayrağı > `katman_denoise[referans katmanı]` > `denoise` > 0.62.
- Sabitler: tarif 576×384, ikon 448² · CFG 7 · 20 adım · DPM++ 2M Karras · seed = sha256(slug) ilk 8 hex (yeniden üretilebilir).

Prompt şablonu (pozitif, i2i ve txt2img aynı): `{yemeğin görsel tanımı — bileşen/renk/kap}, appetizing food illustration, soft painterly gouache style, warm inviting colors, (plain light cream background:1.3), soft shadow under dish, centered composition, no text`

Negatif: `photo, photorealistic, cartoon, anime, flat vector, sticker, text, watermark, letters, words, hands, people, faces, cluttered, multiple dishes, dark, harsh shadows, blurry, frame, border, ugly, deformed, extra objects, 3d render`

## Lisans defteri

`referans/LISANS.csv` — kullanılan her referansın kaynak URL'si, yazarı, lisansı ve indirme tarihi. Kaydı olmayan referans kullanılamaz (script zorlar). `referans/referanssiz.json` — referans bulunamayan tarif listesi (bunlar txt2img'de kalır). Referans jpg'leri ve ham çıktı/webp çalışma klasörleri (`referans/`, `referans-hazir/`, `cikti/`, `webp/`, `qc/`, `cikti-pilot/`) `.gitignore`'da — repoya yalnızca `LISANS.csv`, `referanssiz.json` ve nihai `assets/gorseller/*.webp` girer.

## Beğenilmeyen görseli yeniden üretme

Seed slug'dan türediği için aynı komut aynı görseli verir. Önce `ayar-override.json`'a o slug için farklı bir `denoise` ekle (veya referans değiştir), sonra:

```bash
python tools/gorsel-uretici/uret.py --sadece <slug>
python tools/gorsel-uretici/isle.py && node tools/gorsel-uretici/entegre.js
```

## Yeni tarif eklenince

`is-listesi.json`'a `{"tip":"tarif","slug":"<id>","prompt":"<EN prompt>"}` ekle, `sorgu-uret.js`'yi tekrar çalıştır, sonra referans indir → hazırla → üret → işle → entegre adımlarını o slug için tekrarla (`--sluglar`/`--sadece` bayraklarıyla).

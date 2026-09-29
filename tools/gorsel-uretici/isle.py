# Üretilen PNG'leri uygulamadaki GÖRÜNÜM boyutuna göre indirger/büyütür ve webp'e çevirir.
#
# v1.3 hedef boyutlar (mobil görünüm ölçümü, @2x ekran esas; @3x'te ince fark görünmez):
#   tarif    : kart 16:9 (~334 pt genişlik), detay kapağı 3:2 (~358 pt) -> 768x512 (3:2)
#              576x384 üretim 1.33x LANCZOS + hafif keskinleştirme ile büyütülür.
#              Eski kare (512x512) çıktılar kare kalır; uygulama "cover" ile kırpar.
#   kategori : 64 pt ızgara ikonu (@3x 192 px)  -> 256x256
#   malzeme  : 36-44 pt satır ikonu              -> 256x256
# Boyut bütçesi: kart webp ortalama <= 45 KB, toplam <= 25 MB; aşılırsa kalite kademeli düşer.
# Gereksinim: Pillow (ComfyUI gömülü Python'da mevcut).

import os

from PIL import Image, ImageFilter

BURASI = os.path.dirname(os.path.abspath(__file__))
CIKTI = os.path.join(BURASI, "cikti")
WEBP = os.path.join(BURASI, "webp")

TARIF_GENISLIK = 768
IKON_KENAR = 256
HEDEF_ORT_KART_KB = 45
HEDEF_TOPLAM_MB = 25


def tum_pngler():
    isler = []
    for tip in sorted(os.listdir(CIKTI)):
        klasor = os.path.join(CIKTI, tip)
        if not os.path.isdir(klasor):
            continue
        for dosya in sorted(os.listdir(klasor)):
            if dosya.endswith(".png"):
                isler.append((tip, dosya[:-4]))
    return isler


def boyutla(img: Image.Image, tip: str) -> Image.Image:
    en, boy = img.size
    if tip != "tarif":
        kisa = min(en, boy)
        img = img.crop(((en - kisa) // 2, (boy - kisa) // 2, (en + kisa) // 2, (boy + kisa) // 2))
        return img.resize((IKON_KENAR, IKON_KENAR), Image.LANCZOS)
    if en == boy:  # eski kare üretim
        return img.resize((512, 512), Image.LANCZOS) if en != 512 else img
    yeni_boy = round(TARIF_GENISLIK * boy / en)
    buyuk = img.resize((TARIF_GENISLIK, yeni_boy), Image.LANCZOS)
    # Büyütmenin yumuşattığı çizgileri geri kazandırır (illüstrasyonda hale oluşturmayacak kadar hafif).
    return buyuk.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


def isle(kalite: int) -> tuple[int, int]:
    """Hepsini dönüştürür; (tarif_toplam_bayt, tarif_sayisi) döner."""
    kart_toplam = 0
    say = 0
    for tip, slug in tum_pngler():
        hedef_klasor = os.path.join(WEBP, tip)
        os.makedirs(hedef_klasor, exist_ok=True)
        img = Image.open(os.path.join(CIKTI, tip, slug + ".png")).convert("RGB")
        hedef = os.path.join(hedef_klasor, slug + ".webp")
        boyutla(img, tip).save(hedef, "WEBP", quality=kalite, method=6)
        if tip == "tarif":
            kart_toplam += os.path.getsize(hedef)
            say += 1
    return kart_toplam, say


def main():
    for kalite in (80, 72, 64):
        kart_toplam, say = isle(kalite)
        if say == 0:
            print("Islenecek tarif PNG'si yok.")
            return
        ort_kb = kart_toplam / say / 1024
        toplam_mb = sum(
            os.path.getsize(os.path.join(kok, f))
            for kok, _, dosyalar in os.walk(WEBP)
            for f in dosyalar
            if not f.endswith("_ikon.webp")
        ) / (1024 * 1024)
        print(f"kalite={kalite}: {say} tarif gorseli, ort {ort_kb:.1f} KB, toplam {toplam_mb:.1f} MB")
        if ort_kb <= HEDEF_ORT_KART_KB and toplam_mb <= HEDEF_TOPLAM_MB:
            print("Butce tutturuldu.")
            return
        print("Butce asildi, kalite bir kademe dusuruluyor...")
    print("UYARI: en dusuk kademede de butce asildi; eldeki sonuc kullanilacak.")


if __name__ == "__main__":
    main()

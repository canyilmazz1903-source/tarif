# Referans fotoğrafları i2i girişine hazırlar: üretim boyutunun oranında (varsayılan 3:2)
# merkez kırpma + 576x384 (ayar-varsayilan.json "tarif_boyut").
# --vinyet: kenarlara %10 krem vinyet karıştırır (stil dönüşümünü kolaylaştırma denemesi;
# pilotta aç/kapa karşılaştırılır).
# Kullanım: python referans_hazirla.py [--vinyet] [--sluglar a,b,c]
# Çıktı: referans-hazir/{slug}.png

import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter

BURASI = os.path.dirname(os.path.abspath(__file__))
REFERANS = os.path.join(BURASI, "referans")
HAZIR = os.path.join(BURASI, "referans-hazir")
KREM = (253, 249, 244)


def vinyet_uygula(img: Image.Image) -> Image.Image:
    """Kenarlarda kreme karışan yumuşak maske (kısa kenarın %10'u bant)."""
    en, boy = img.size
    maske = Image.new("L", (en, boy), 0)
    ciz = ImageDraw.Draw(maske)
    kenar = int(min(en, boy) * 0.10)
    ciz.rounded_rectangle([kenar, kenar, en - kenar, boy - kenar], radius=kenar, fill=255)
    maske = maske.filter(ImageFilter.GaussianBlur(kenar // 2))
    zemin = Image.new("RGB", (en, boy), KREM)
    return Image.composite(img, zemin, maske)


def main():
    vinyet = "--vinyet" in sys.argv
    secili = None
    if "--sluglar" in sys.argv:
        secili = set(sys.argv[sys.argv.index("--sluglar") + 1].split(","))

    ayar_yol = os.path.join(BURASI, "ayar-varsayilan.json")
    ayar = json.load(open(ayar_yol, encoding="utf-8")) if os.path.exists(ayar_yol) else {}
    hedef_en, hedef_boy = ayar.get("tarif_boyut", [576, 384])
    oran = hedef_en / hedef_boy

    os.makedirs(HAZIR, exist_ok=True)
    say = 0
    for dosya in sorted(os.listdir(REFERANS)):
        if not dosya.endswith(".jpg"):
            continue
        slug = dosya[:-4]
        if secili and slug not in secili:
            continue
        try:
            img = Image.open(os.path.join(REFERANS, dosya)).convert("RGB")
        except Exception:
            print(f"BOZUK: {dosya}")
            continue
        en, boy = img.size
        # Hedef oranda en büyük merkez dikdörtgen.
        k_en, k_boy = (en, int(en / oran)) if en / boy < oran else (int(boy * oran), boy)
        img = img.crop(((en - k_en) // 2, (boy - k_boy) // 2, (en + k_en) // 2, (boy + k_boy) // 2))
        img = img.resize((hedef_en, hedef_boy), Image.LANCZOS)
        if vinyet:
            img = vinyet_uygula(img)
        img.save(os.path.join(HAZIR, slug + ".png"))
        say += 1
    print(f"{say} referans hazırlandı -> {HAZIR} (vinyet: {'açık' if vinyet else 'kapalı'})")


if __name__ == "__main__":
    main()

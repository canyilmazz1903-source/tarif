# flux/tarif/*.jpg -> webp/tarif/<slug>.webp (768x512, 3:2), ardından `node entegre.js` haritayı yeniler.
# Yalnızca jpg'si webp'inden yeni olanları dönüştürür; yarım kalan üretimle de güvenle çalıştırılır.
# --reddet a,b : gözle beğenilmeyenlerin jpg'sini siler (flux_uret.py onları yeniden üretir).

import argparse
import os

from PIL import Image, ImageFilter

BURASI = os.path.dirname(os.path.abspath(__file__))
KAYNAK = os.path.join(BURASI, "flux", "tarif")
HEDEF = os.path.join(BURASI, "webp", "tarif")
EN, BOY = 768, 512


def donustur(slug, kalite):
    img = Image.open(os.path.join(KAYNAK, slug + ".jpg")).convert("RGB")
    w, h = img.size
    oran = EN / BOY
    if w / h > oran:
        yeni = int(h * oran)
        img = img.crop(((w - yeni) // 2, 0, (w - yeni) // 2 + yeni, h))
    else:
        yeni = int(w / oran)
        img = img.crop((0, (h - yeni) // 2, w, (h - yeni) // 2 + yeni))
    img = img.resize((EN, BOY), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=0.8, percent=40, threshold=2))
    img.save(os.path.join(HEDEF, slug + ".webp"), "WEBP", quality=kalite, method=6)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--kalite", type=int, default=74)
    p.add_argument("--reddet", default="")
    a = p.parse_args()
    for slug in filter(None, a.reddet.split(",")):
        yol = os.path.join(KAYNAK, slug + ".jpg")
        if os.path.exists(yol):
            os.remove(yol)
            print("silindi", slug)
    os.makedirs(HEDEF, exist_ok=True)
    say = 0
    for dosya in sorted(os.listdir(KAYNAK)):
        if not dosya.endswith(".jpg"):
            continue
        slug = dosya[:-4]
        webp = os.path.join(HEDEF, slug + ".webp")
        if os.path.exists(webp) and os.path.getmtime(webp) >= os.path.getmtime(os.path.join(KAYNAK, dosya)):
            continue
        donustur(slug, a.kalite)
        say += 1
    boyutlar = [os.path.getsize(os.path.join(HEDEF, f)) for f in os.listdir(HEDEF) if f.endswith(".webp")]
    print(f"{say} dönüştürüldü; webp/tarif: {len(boyutlar)} dosya, ort {sum(boyutlar) / max(1, len(boyutlar)) / 1024:.0f} KB")


if __name__ == "__main__":
    main()

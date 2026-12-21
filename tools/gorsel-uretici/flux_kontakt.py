# flux/tarif görsellerinden gözle denetim için kontakt sayfaları üretir (flux/kontakt/sayfa-NN.jpg).
# Her sayfa 4x5 = 20 görsel, altında slug. Kullanım: python flux_kontakt.py [--sadece a,b]

import argparse
import os

from PIL import Image, ImageDraw, ImageFont

BURASI = os.path.dirname(os.path.abspath(__file__))
KAYNAK = os.path.join(BURASI, "flux", "tarif")
HEDEF = os.path.join(BURASI, "flux", "kontakt")
W, H, SUTUN, SATIR = 400, 267, 4, 5


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--sadece", default="")
    a = p.parse_args()
    sluglar = sorted(f[:-4] for f in os.listdir(KAYNAK) if f.endswith(".jpg"))
    if a.sadece:
        secim = set(a.sadece.split(","))
        sluglar = [s for s in sluglar if s in secim]
    os.makedirs(HEDEF, exist_ok=True)
    for f in os.listdir(HEDEF):
        os.remove(os.path.join(HEDEF, f))
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 17)
    except OSError:
        font = ImageFont.load_default()
    adet = SUTUN * SATIR
    for n in range(0, len(sluglar), adet):
        sayfa = Image.new("RGB", (W * SUTUN, (H + 24) * SATIR), (250, 246, 240))
        d = ImageDraw.Draw(sayfa)
        for i, s in enumerate(sluglar[n : n + adet]):
            im = Image.open(os.path.join(KAYNAK, s + ".jpg")).convert("RGB").resize((W, H), Image.LANCZOS)
            x, y = (i % SUTUN) * W, (i // SUTUN) * (H + 24)
            sayfa.paste(im, (x, y))
            d.text((x + 6, y + H + 2), s, fill=(60, 40, 30), font=font)
        sayfa.save(os.path.join(HEDEF, f"sayfa-{n // adet + 1:02d}.jpg"), quality=85)
    print(f"{len(sluglar)} görsel, {(len(sluglar) + adet - 1) // adet} sayfa")


if __name__ == "__main__":
    main()

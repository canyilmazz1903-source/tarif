# Tüm referans/*.jpg dosyalarını etiketli ızgara (kontakt sayfası) halinde
# birleştirir; Claude'un görsel olarak hızlıca tarayıp yemekle alakasız
# fotoğrafları (kuş, tablo, heykel, histoloji vb.) tespit etmesi için.
# Kullanım: python kontakt_sayfa.py            # alfabetik, LISANS.csv'deki tümü
#           python kontakt_sayfa.py --secim    # referans_bul.py SECIM.csv'sine göre: önce
#                                              # komşu/benzer, sonra düşük benzerlikli "tam";
#                                              # etikette katman gösterilir (en şüpheliler başta)
# Çıktı: kontakt/sayfa-001.jpg, sayfa-002.jpg, ...
# Yanlış bulunanlar: python referans_bul.py --reddet slug1,slug2

import csv
import os
import sys

from PIL import Image, ImageDraw, ImageFont

BURASI = os.path.dirname(os.path.abspath(__file__))
REFERANS = os.path.join(BURASI, "referans")
KONTAKT = os.path.join(BURASI, "kontakt")
SUTUN, SATIR = 5, 5
HUCRE = 180
ETIKET_YUKSEKLIK = 22
KATMAN_RENGI = {"tam": (20, 20, 20), "benzer": (150, 90, 0), "komsu": (160, 30, 30)}
KATMAN_SIRASI = {"komsu": 0, "benzer": 1, "tam": 2}

os.makedirs(KONTAKT, exist_ok=True)
for eski in os.listdir(KONTAKT):
    if eski.startswith("sayfa-"):
        os.remove(os.path.join(KONTAKT, eski))

katman = {}
if "--secim" in sys.argv:
    # _durum.json koşu sırasında da güncel (her 5 tarifte yazılır); SECIM.csv yalnız sonda.
    import json

    with open(os.path.join(REFERANS, "_durum.json"), encoding="utf-8") as f:
        satirlar = [{"slug": s, **d} for s, d in json.load(f).items()]
    satirlar.sort(key=lambda r: (KATMAN_SIRASI.get(r["katman"], 3), float(r.get("benzerlik") or 0)))
    sluglar = [r["slug"] for r in satirlar if os.path.exists(os.path.join(REFERANS, r["slug"] + ".jpg"))]
    katman = {r["slug"]: r["katman"] for r in satirlar}
else:
    sluglar = sorted(
        r["slug"] for r in csv.DictReader(open(os.path.join(REFERANS, "LISANS.csv"), encoding="utf-8"))
    )

if "--sluglar" in sys.argv:  # yalnız verilenler (ör. yeni eklenen/yeniden aranan referanslar)
    istenen = set(sys.argv[sys.argv.index("--sluglar") + 1].split(","))
    sluglar = [s for s in sluglar if s in istenen]

sayfa_boyut = SUTUN * SATIR
try:
    font = ImageFont.truetype("arial.ttf", 13)
except Exception:
    font = ImageFont.load_default()

for sayfa_no in range(0, len(sluglar), sayfa_boyut):
    grup = sluglar[sayfa_no : sayfa_no + sayfa_boyut]
    genislik = SUTUN * HUCRE
    yukseklik = SATIR * (HUCRE + ETIKET_YUKSEKLIK)
    sayfa = Image.new("RGB", (genislik, yukseklik), (255, 255, 255))
    ciz = ImageDraw.Draw(sayfa)
    for i, slug in enumerate(grup):
        x = (i % SUTUN) * HUCRE
        y = (i // SUTUN) * (HUCRE + ETIKET_YUKSEKLIK)
        yol = os.path.join(REFERANS, slug + ".jpg")
        try:
            img = Image.open(yol).convert("RGB")
            kisa = min(img.size)
            img = img.crop(
                (
                    (img.size[0] - kisa) // 2,
                    (img.size[1] - kisa) // 2,
                    (img.size[0] + kisa) // 2,
                    (img.size[1] + kisa) // 2,
                )
            ).resize((HUCRE, HUCRE), Image.LANCZOS)
            sayfa.paste(img, (x, y))
        except Exception:
            ciz.rectangle([x, y, x + HUCRE, y + HUCRE], fill=(230, 230, 230))
        k = katman.get(slug, "")
        ciz.rectangle([x, y + HUCRE, x + HUCRE, y + HUCRE + ETIKET_YUKSEKLIK], fill=KATMAN_RENGI.get(k, (20, 20, 20)))
        etiket = slug[:22] + (f" [{k[0].upper()}]" if k else "")
        ciz.text((x + 3, y + HUCRE + 4), etiket, fill=(255, 255, 255), font=font)
    no = sayfa_no // sayfa_boyut + 1
    sayfa.save(os.path.join(KONTAKT, f"sayfa-{no:03d}.jpg"), quality=78)

print(f"{len(sluglar)} referans, {(len(sluglar) + sayfa_boyut - 1)//sayfa_boyut} sayfa -> {KONTAKT}")

# Tencere görsel üretim hattı — ComfyUI API'sine batch iş gönderir.
# v1.2.1: referanslı img2img. referans-hazir/{slug}.png varsa i2i (LoadImage ->
# VAEEncode -> KSampler, denoise ayarlı), yoksa txt2img'e düşer.
# v1.3: mobil görünüm boyutuna göre çözünürlük + referans katmanına göre denoise + stil ön ayarı.
#
# Çözünürlük gerekçesi (v1.3): tarif görseli uygulamada hep YATAY gösteriliyor
# (kart 16:9, detay kapağı 3:2); 512x512 kare üretimin üst/alt ~%35'i kırpılıp
# atılıyordu. 576x384 (3:2) aynı yatay alanı %16 daha az pikselle üretir, 20 adım
# DPM++ 2M Karras 30 adımla görsel olarak aynı -> toplamda ~1.8x hızlı.
# Kategori/malzeme görselleri 36-44 pt ikon olarak görünür (@3x ~132 px): 448 kare yeter.
#
# Kullanım (ComfyUI 127.0.0.1:8188 çalışırken, COMFY_OUTPUT tanımlı):
#   python uret.py                          # tüm iş listesi (kaldığı yerden devam)
#   python uret.py --sadece slug1,slug2     # yalnız verilenler (varsa üstüne yazar)
#   python uret.py --denoise 0.62           # i2i denoise (katman ayarını ezer)
#   python uret.py --stil cizgi             # stil ön ayarı (guas | cizgi)
#   python uret.py --hedef cikti-pilot\d62  # çıktı alt klasörü (pilot koşuları)
#   python uret.py --sadece-tip tarif       # tek tip
#   python uret.py --sadece a,b --txt2img   # referansı yok say, yalnız prompttan üret
#
# Denoise önceliği: ayar-override.json[slug] > --denoise >
#                   ayar-varsayilan.json katman_denoise[LISANS katmanı] > denoise > 0.62

import csv
import hashlib
import json
import os
import shutil
import sys
import time
import urllib.request

COMFY = "http://127.0.0.1:8188"
BURASI = os.path.dirname(os.path.abspath(__file__))
HAZIR = os.path.join(BURASI, "referans-hazir")
CHECKPOINT = "Deliberate_v2.safetensors"

# is-listesi.json promptları "{yemeğin görsel tanımı}, appetizing food illustration, ..."
# biçiminde; stil ön ayarı bu ayraçtan sonrasını değiştirir, yemek tanımına dokunmaz.
STIL_AYRACI = ", appetizing food illustration"
STILLER = {
    "guas": {
        "ek": ", appetizing food illustration, soft painterly gouache style, warm inviting colors, "
              "(plain light cream background:1.3), soft shadow under dish, centered composition, no text",
        "negatif": "photo, photorealistic, cartoon, anime, flat vector, sticker, text, watermark, "
                   "letters, words, hands, people, faces, cluttered, multiple dishes, dark, "
                   "harsh shadows, blurry, frame, border, ugly, deformed, extra objects, 3d render",
    },
    # Çizgisel/animasyon stili: fotoğrafa sadakati düşürür, el çizimi hissini artırır.
    # "storybook/cute" kelimeleri içeriği ezdiği için (v1.1.2 dersi) kullanılmıyor.
    "cizgi": {
        "ek": ", appetizing hand-drawn food illustration, clean confident ink outlines, "
              "flat cel shading with soft gradients, warm vibrant colors, "
              "(plain light cream background:1.3), centered composition, no text",
        "negatif": "photo, photorealistic, 3d render, text, watermark, letters, words, hands, "
                   "people, faces, cluttered, multiple dishes, dark, harsh shadows, blurry, "
                   "frame, border, ugly, deformed, extra objects, messy lines, signature, handwriting, scribbles",
    },
}


def seed_uret(slug: str) -> int:
    return int(hashlib.sha256(slug.encode("utf-8")).hexdigest()[:8], 16)


def json_oku(ad: str, varsayilan):
    yol = os.path.join(BURASI, ad)
    if os.path.exists(yol):
        with open(yol, encoding="utf-8") as f:
            return json.load(f)
    return varsayilan


def stille(prompt: str, stil: str) -> str:
    tanim = prompt.split(STIL_AYRACI)[0]
    return tanim + STILLER[stil]["ek"]


def temel_workflow(prompt: str, negatif: str, seed: int, on_ek: str, adim: int) -> dict:
    return {
        "1": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": CHECKPOINT}},
        "2": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["1", 1], "text": prompt}},
        "3": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["1", 1], "text": negatif}},
        "5": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["1", 0], "positive": ["2", 0], "negative": ["3", 0],
                "seed": seed, "steps": adim, "cfg": 7,
                "sampler_name": "dpmpp_2m", "scheduler": "karras", "denoise": 1.0,
            },
        },
        "6": {"class_type": "VAEDecode", "inputs": {"samples": ["5", 0], "vae": ["1", 2]}},
        "7": {"class_type": "SaveImage", "inputs": {"images": ["6", 0], "filename_prefix": on_ek}},
    }


def txt2img_workflow(prompt, negatif, seed, on_ek, adim, en, boy) -> dict:
    wf = temel_workflow(prompt, negatif, seed, on_ek, adim)
    wf["4"] = {"class_type": "EmptyLatentImage", "inputs": {"width": en, "height": boy, "batch_size": 1}}
    wf["5"]["inputs"]["latent_image"] = ["4", 0]
    return wf


def i2i_workflow(prompt, negatif, seed, on_ek, adim, giris_dosyasi: str, denoise: float) -> dict:
    # Giriş boyutu referans-hazir'da zaten hedef boyuta (576x384) getirildi.
    wf = temel_workflow(prompt, negatif, seed, on_ek, adim)
    wf["8"] = {"class_type": "LoadImage", "inputs": {"image": giris_dosyasi}}
    wf["9"] = {"class_type": "VAEEncode", "inputs": {"pixels": ["8", 0], "vae": ["1", 2]}}
    wf["5"]["inputs"]["latent_image"] = ["9", 0]
    wf["5"]["inputs"]["denoise"] = denoise
    return wf


def gonder(wf: dict) -> str:
    veri = json.dumps({"prompt": wf}).encode("utf-8")
    istek = urllib.request.Request(f"{COMFY}/prompt", data=veri, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(istek, timeout=30) as y:
        cevap = json.loads(y.read())
    if cevap.get("node_errors"):
        raise RuntimeError(f"Node hatası: {cevap['node_errors']}")
    return cevap["prompt_id"]


def bekle(prompt_id: str, zaman_asimi_sn: int = 600):
    baslangic = time.time()
    while time.time() - baslangic < zaman_asimi_sn:
        try:
            with urllib.request.urlopen(f"{COMFY}/history/{prompt_id}", timeout=30) as y:
                gecmis = json.loads(y.read())
            if prompt_id in gecmis:
                kayit = gecmis[prompt_id]
                durum = kayit.get("status", {})
                if durum.get("status_str") == "error":
                    raise RuntimeError(f"{prompt_id} yürütme hatası")
                if kayit.get("outputs"):
                    return kayit
        except urllib.error.URLError:
            pass
        time.sleep(1)
    raise TimeoutError(f"{prompt_id} zaman aşımı")


def main():
    with open(os.path.join(BURASI, "is-listesi.json"), encoding="utf-8") as f:
        isler = json.load(f)

    argv = sys.argv
    sadece_tip = argv[argv.index("--sadece-tip") + 1] if "--sadece-tip" in argv else None
    sadece = set(argv[argv.index("--sadece") + 1].split(",")) if "--sadece" in argv else None
    cli_denoise = float(argv[argv.index("--denoise") + 1]) if "--denoise" in argv else None
    zorla_t2i = "--txt2img" in argv  # referansı yok say (denetimde i2i sonucu kötü çıkanlar için alternatif)
    hedef_kok = os.path.join(BURASI, argv[argv.index("--hedef") + 1]) if "--hedef" in argv else os.path.join(BURASI, "cikti")

    override = json_oku("ayar-override.json", {})
    varsayilan = json_oku("ayar-varsayilan.json", {})
    stil = argv[argv.index("--stil") + 1] if "--stil" in argv else varsayilan.get("stil", "guas")
    varsayilan_denoise = varsayilan.get("denoise", 0.62)
    katman_denoise = varsayilan.get("katman_denoise", {})
    adim = varsayilan.get("adim", 20)
    tarif_en, tarif_boy = varsayilan.get("tarif_boyut", [576, 384])
    kare = varsayilan.get("kare_boyut", 448)

    # Referans güven katmanı (referans_bul.py): tam / benzer / komsu.
    katmanlar = {}
    lisans_csv = os.path.join(BURASI, "referans", "LISANS.csv")
    if os.path.exists(lisans_csv):
        with open(lisans_csv, encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                katman = r.get("katman", "")
                # Komşu referansın skoru = tanım benzerliği. Uzak komşu (< 0.85) yalnız renk/kompozisyon
                # ipucu verir: fotoğraf başka yemek olabilir, prompt baskın kalsın (komsu_uzak denoise).
                if katman == "komsu" and float(r.get("skor") or 0) < 0.70:
                    katman = "komsu_cok_uzak"  # ör. brokoli sote <- kuş yuvası tatlısı: i2i yapılmaz
                elif katman == "komsu" and float(r.get("skor") or 0) < 0.85:
                    katman = "komsu_uzak"
                katmanlar[r["slug"]] = katman

    cikti_klasoru = os.environ.get("COMFY_OUTPUT")
    if not cikti_klasoru:
        raise SystemExit("COMFY_OUTPUT ortam değişkenini ComfyUI output klasörüne ayarla")
    comfy_input = os.path.abspath(os.path.join(cikti_klasoru, "..", "input"))
    os.makedirs(comfy_input, exist_ok=True)

    yapilan_i2i, yapilan_t2i, atlanan = 0, 0, 0
    baslangic = time.time()
    for kalem in isler:
        if sadece_tip and kalem["tip"] != sadece_tip:
            continue
        if sadece is not None and kalem["slug"] not in sadece:
            continue
        hedef_klasor = os.path.join(hedef_kok, kalem["tip"])
        os.makedirs(hedef_klasor, exist_ok=True)
        hedef = os.path.join(hedef_klasor, kalem["slug"] + ".png")
        if sadece is None and os.path.exists(hedef):
            atlanan += 1
            continue

        referans = os.path.join(HAZIR, kalem["slug"] + ".png")
        tarif_mi = kalem["tip"] == "tarif"
        i2i = (
            tarif_mi and not zorla_t2i and not override.get(kalem["slug"], {}).get("txt2img")
            and os.path.exists(referans)
            and katmanlar.get(kalem["slug"]) != "komsu_cok_uzak"
        )
        on_ek = f"tencere_{kalem['tip']}_{kalem['slug']}"
        prompt = stille(kalem["prompt"], stil)
        negatif = STILLER[stil]["negatif"]
        seed = seed_uret(kalem["slug"])

        if i2i:
            katman = katmanlar.get(kalem["slug"], "")
            denoise = (
                override.get(kalem["slug"], {}).get("denoise")
                or cli_denoise
                or katman_denoise.get(katman)
                or varsayilan_denoise
            )
            giris_adi = f"ref_{kalem['slug']}.png"
            shutil.copyfile(referans, os.path.join(comfy_input, giris_adi))
            wf = i2i_workflow(prompt, negatif, seed, on_ek, adim, giris_adi, denoise)
        else:
            en, boy = (tarif_en, tarif_boy) if tarif_mi else (kare, kare)
            wf = txt2img_workflow(prompt, negatif, seed, on_ek, adim, en, boy)

        try:
            sonuc = bekle(gonder(wf))
        except Exception as e:
            print(f"HATA {kalem['slug']}: {e}", flush=True)
            continue

        for cikti in sonuc.get("outputs", {}).values():
            for img in cikti.get("images", []):
                kaynak = os.path.join(cikti_klasoru, img.get("subfolder", ""), img["filename"])
                if os.path.exists(kaynak):
                    shutil.move(kaynak, hedef)
        if i2i:
            yapilan_i2i += 1
        else:
            yapilan_t2i += 1
        yapilan = yapilan_i2i + yapilan_t2i
        ort = (time.time() - baslangic) / yapilan
        print(f"[{yapilan + atlanan}/{len(isler)}] {kalem['tip']}/{kalem['slug']} tamam "
              f"({'i2i d=' + str(denoise) if i2i else 'txt2img'}, {stil}, ort {ort:.1f} sn/görsel)", flush=True)

    print(f"Bitti: {yapilan_i2i} i2i + {yapilan_t2i} txt2img üretildi, {atlanan} atlandı.")


if __name__ == "__main__":
    main()

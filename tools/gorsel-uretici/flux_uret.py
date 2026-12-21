# v2 görsel hattı: FLUX.2 [klein] ile tarif görseli üretir (bkz. README "v2: FLUX hattı").
#
# Arka uçlar (ikisi de aynı model, aynı stil):
#   pollinations : gen.pollinations.ai, POLLINATIONS_API_KEY (Quest bakiyesi)
#   cloudflare   : Workers AI ücretsiz günlük kota, CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN
# Windows'ta değişkenler kullanıcı ortamından (HKCU\Environment) da okunur.
#
# Kullanım:
#   python flux_uret.py sahneler.json [--arka pollinations|cloudflare] [--limit 150] [--paralel 4]
# sahneler.json: [{"slug": "karniyarik", "kategori": "ana-yemek", "sahne": "İngilizce yemek tarifi"}]
# Çıktı: flux/tarif/<slug>.jpg. Var olan dosyalar atlanır; kota bitince (402/429) durur, ertesi gün
# aynı komut kaldığı yerden sürer.

import argparse
import base64
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from concurrent.futures import ThreadPoolExecutor

BURASI = os.path.dirname(os.path.abspath(__file__))
CIKTI = os.path.join(BURASI, "flux", "tarif")
MODEL_POLL = "black-forest-labs/flux.2-klein-4b"
MODEL_CF = "@cf/black-forest-labs/flux-2-klein-4b"

# Ortak ışık/renk dili: uygulamanın krem-terrakota paletine oturur.
ISIK = (
    "Professional editorial food photograph for a cookbook. Soft natural window light, gentle shadows, "
    "realistic textures, appetizing, warm cozy color palette, shallow depth of field. "
    "No text, no letters, no logo, no watermark, no hands, no people."
)
# Kadraj ve zemin kategoriye ve slug'a göre değişir; ızgarada her kart aynı görünmesin.
ACI = {
    "corba": ["Shot from directly above", "Three-quarter overhead angle"],
    "salata": ["Shot from directly above", "Three-quarter overhead angle"],
    "tatli": ["Low 30-degree side angle, close-up", "Three-quarter overhead angle, close-up"],
    "icecek": ["Eye-level side view", "Low 20-degree side angle"],
    "hamur-isi": ["Three-quarter overhead angle", "Shot from directly above"],
    "kahvaltilik": ["Three-quarter overhead angle", "Shot from directly above"],
}
ACI_VARSAYILAN = ["Three-quarter overhead angle", "Low 35-degree side angle"]
ZEMIN = [
    "on a rustic light oak wooden table with a natural linen napkin",
    "on a pale warm beige stone countertop with a folded linen cloth",
    "on a weathered dark walnut wooden table with a cream linen napkin",
    "on a light wooden table with a terracotta-colored linen napkin",
]
TABAK = "served in handmade cream or terracotta ceramics unless another vessel is described"


def istem_kur(is_):
    h = int(hashlib.md5(is_["slug"].encode()).hexdigest(), 16)
    acilar = ACI.get(is_.get("kategori", ""), ACI_VARSAYILAN)
    return (
        f"{is_['sahne'].rstrip('. ')}. {acilar[h % len(acilar)]}, {ZEMIN[(h // 7) % len(ZEMIN)]}, "
        f"{TABAK}. The whole dish is visible and centered with breathing room. {ISIK}"
    )


def ortam(ad, zorunlu=True):
    v = os.environ.get(ad)
    if not v and sys.platform == "win32":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as h:
                v = winreg.QueryValueEx(h, ad)[0]
        except OSError:
            v = None
    if not v and zorunlu:
        sys.exit(f"{ad} ortam değişkeni yok")
    return v


class KotaBitti(Exception):
    pass


def pollinations(istem, tohum, gen, yuk):
    key = ortam("POLLINATIONS_API_KEY")
    q = urllib.parse.urlencode({"model": MODEL_POLL, "width": gen, "height": yuk, "seed": tohum, "nologo": "true"})
    url = "https://gen.pollinations.ai/image/" + urllib.parse.quote(istem) + "?" + q
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + key, "User-Agent": "tencere-gorsel/2"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read(), r.headers.get("Content-Type", "")


def cloudflare(istem, tohum, gen, yuk):
    hesap, token = ortam("CLOUDFLARE_ACCOUNT_ID"), ortam("CLOUDFLARE_API_TOKEN")
    sinir = uuid.uuid4().hex
    parcalar = []
    for ad, deger in (("prompt", istem), ("width", str(gen)), ("height", str(yuk)), ("seed", str(tohum))):
        parcalar.append(f'--{sinir}\r\nContent-Disposition: form-data; name="{ad}"\r\n\r\n{deger}\r\n')
    govde = ("".join(parcalar) + f"--{sinir}--\r\n").encode("utf-8")
    url = f"https://api.cloudflare.com/client/v4/accounts/{hesap}/ai/run/{MODEL_CF}"
    req = urllib.request.Request(url, data=govde, method="POST", headers={
        "Authorization": "Bearer " + token, "Content-Type": f"multipart/form-data; boundary={sinir}"})
    with urllib.request.urlopen(req, timeout=180) as r:
        yanit = json.loads(r.read())
    return base64.b64decode(yanit["result"]["image"]), "image/jpeg"


def uret(is_, arka, gen, yuk):
    hedef = os.path.join(CIKTI, is_["slug"] + ".jpg")
    if os.path.exists(hedef) and os.path.getsize(hedef) > 10000:
        return "var"
    istem = istem_kur(is_)
    tohum = int(hashlib.md5(is_["slug"].encode()).hexdigest()[:6], 16) + is_.get("tohum_ek", 0)
    son = ""
    for deneme in range(4):
        try:
            veri, tip = (pollinations if arka == "pollinations" else cloudflare)(istem, tohum, gen, yuk)
            if not tip.startswith("image/") or len(veri) < 10000:
                raise RuntimeError(f"beklenmeyen yanıt {tip} {len(veri)}")
            with open(hedef, "wb") as f:
                f.write(veri)
            return "ok"
        except urllib.error.HTTPError as e:
            son = f"{e.code} {e.read()[:200].decode('utf-8', 'replace')}"
            if e.code in (402, 429) or "quota" in son.lower() or "neuron" in son.lower():
                raise KotaBitti(son)
            if e.code in (400, 401, 403):
                return "HATA " + son
        except Exception as e:  # ağ hatası, zaman aşımı
            son = str(e)
        time.sleep(6 * (deneme + 1))
    return "HATA " + son


def main():
    p = argparse.ArgumentParser()
    p.add_argument("sahneler")
    p.add_argument("--arka", choices=["pollinations", "cloudflare"], default="pollinations")
    p.add_argument("--limit", type=int, default=0, help="bu çalıştırmada en fazla kaç yeni görsel")
    p.add_argument("--genislik", type=int, default=1152)
    p.add_argument("--yukseklik", type=int, default=768)
    p.add_argument("--paralel", type=int, default=4)
    p.add_argument("--sadece", default="", help="virgüllü slug listesi")
    a = p.parse_args()
    isler = json.load(open(a.sahneler, encoding="utf-8"))
    if a.sadece:
        secim = set(a.sadece.split(","))
        isler = [i for i in isler if i["slug"] in secim]
    os.makedirs(CIKTI, exist_ok=True)
    bekleyen = [i for i in isler if not os.path.exists(os.path.join(CIKTI, i["slug"] + ".jpg"))]
    if a.limit:
        bekleyen = bekleyen[: a.limit]
    print(f"{len(isler)} sahne, {len(bekleyen)} üretilecek ({a.arka})", flush=True)
    ok = hata = 0
    durdu = False

    def calis(is_):
        nonlocal durdu
        if durdu:
            return is_["slug"], "atlandı"
        try:
            return is_["slug"], uret(is_, a.arka, a.genislik, a.yukseklik)
        except KotaBitti as e:
            durdu = True
            return is_["slug"], "KOTA " + str(e)[:160]

    with ThreadPoolExecutor(max_workers=a.paralel) as ex:
        for slug, durum in ex.map(calis, bekleyen):
            print(slug, durum, flush=True)
            ok += durum == "ok"
            hata += durum.startswith("HATA")
    kalan = sum(not os.path.exists(os.path.join(CIKTI, i["slug"] + ".jpg")) for i in isler)
    print(f"bitti: {ok} yeni, {hata} hata, {'KOTA DOLDU, ' if durdu else ''}kalan {kalan}")


if __name__ == "__main__":
    main()

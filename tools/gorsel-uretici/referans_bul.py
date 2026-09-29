# Referans bulucu v2 — HER tarif için bir referans garanti eder, yemekle alakasız
# fotoğrafı CLIP ile anlamsal olarak eler.
#
# Neden: v1 (referans_indir.py) metin eşleşmesine + kara listeye güveniyordu;
# ~%30 yanlış pozitif (kuş, mücevher, histoloji kesiti...) çıktı ve 206 tarif
# referanssız kaldı. v2 her adayı görüntünün KENDİSİNE bakarak puanlar:
#   p_yemek : CLIP sıfır-atış sınıflaması (yemek/içecek vs. 20 yemek-dışı sınıf)
#   benzerlik: görüntü ↔ tarifin EN görsel tanımı (kosinüs)
#   sira    : görüntü 500 tarifin tanımı arasında kendi tarifini kaçıncı sırada buluyor
#
# Katmanlar (ilk tutan kazanır; hepsi lisansı temiz kaynaklardan):
#   tam    : Wikipedia makale görseli / Commons / Pexels / Pixabay / Openverse — sıkı eşik
#   benzer : aynı kaynaklarda genişletilmiş (tanım tabanlı) sorgu — gevşek eşik
#   komsu  : hâlâ yoksa, tanımı en benzer tarifin kabul edilmiş referansı ödünç alınır
#            -> kapsama %100. (i2i'de yüksek denoise ile yalnız kompozisyon/renk ipucu olur.)
#
# Kullanım (ComfyUI'nin gömülü python'u: torch+cuda+transformers hazır):
#   python referans_bul.py                   # tümü (kaldığı yerden devam: referans/_durum.json)
#   python referans_bul.py --sluglar a,b     # yalnız verilenler (durumu yok sayar)
#   python referans_bul.py --kalibre         # mevcut (gözle denetlenmiş) referansları puanla, eşik öner
#   python referans_bul.py --yeniden         # durum dosyasını yok say, hepsini baştan değerlendir
#
# Çıktı: referans/{slug}.jpg, referans/LISANS.csv (katman+skor sütunlu),
#        referans/SECIM.csv (tüm puanlar), kontakt sayfası için kontakt_sayfa.py --secim

import csv
import hashlib
import io
import json
import os
import sys
import time
import urllib.parse
import urllib.request

BURASI = os.path.dirname(os.path.abspath(__file__))
if BURASI not in sys.path:
    sys.path.insert(0, BURASI)  # gömülü python'un ._pth'i betik dizinini eklemiyor

from referans_indir import UA, IZINLI_LISANSLAR, baslik_temiz_mi  # noqa: E402

import torch  # noqa: E402
from PIL import Image  # noqa: E402

REFERANS = os.path.join(BURASI, "referans")
HAVUZ = os.path.join(REFERANS, "_havuz")
LISANS_CSV = os.path.join(REFERANS, "LISANS.csv")
SECIM_CSV = os.path.join(REFERANS, "SECIM.csv")
DURUM = os.path.join(REFERANS, "_durum.json")
LISANS_ALANLARI = ["slug", "kaynak_url", "yazar", "lisans", "kaynak", "tarih", "katman", "skor"]

CLIP_MODEL = "openai/clip-vit-base-patch16"

# Eşikler 32 elle etiketlenmiş referansla ayarlandı (29.09.2026): "tam" 20 yanlışın
# hiçbirini geçirmiyor; "benzer" yalnız benzer-yemek düzeyinde hataya (tavuk sote ->
# başka tavuk yemeği) izin veriyor. Eşik gevşetmeden önce kontakt sayfasıyla denetle.
ESIK = {
    "tam": {"p_yemek": 0.70, "benzerlik": 0.265, "sira": 40, "kategori_sira": 3},
    "benzer": {"p_yemek": 0.70, "benzerlik": 0.250, "sira": 60, "kategori_sira": 2},
}

YEMEK_ETIKETLERI = [
    "a photo of a cooked dish of food",
    "a photo of a plate of food",
    "a photo of a bowl of soup",
    "a photo of a dessert",
    "a photo of baked pastry or bread",
    "a photo of a drink in a glass or cup",
    "a photo of a salad",
    "a photo of breakfast food",
]
YEMEK_DISI_ETIKETLER = [
    "a photo of a bird", "a photo of an animal", "a photo of a dog or cat",
    "a photo of jewelry", "a painting or drawing", "an old document, book page or newspaper",
    "a map", "a statue or sculpture", "a microscope image of tissue",
    "a photo of flowers", "a photo of a building", "a photo of people",
    "a photo of a person's face", "a landscape photo", "a photo of plants growing in a field",
    "a photo of a crowded market stall", "a logo or text", "a photo of a christmas tree",
    "a photo of a restaurant sign or menu", "a photo of raw meat at a butcher",
    "a photo of raw uncooked vegetables", "hands holding fresh produce",
    "a bakery or shop display window", "steel trays in a cafeteria buffet",
    "a photo of seeds or grains on a tray", "a photo of a kitchen or cooking equipment",
]

# Uygulama kategorisi -> CLIP sıfır-atış tanımı. Aday görüntünün en olası 3
# kategorisi arasında tarifin kendi kategorisi yoksa (ör. ayran için cappuccino
# değil ama mercimek çorbası için kek) aday elenir.
KATEGORI_TANIM = {
    "corba": "a bowl of soup",
    "ana-yemek": "a cooked main course of meat, chicken, fish or vegetables",
    "pilav-bakliyat": "a dish of rice, bulgur, pasta or beans",
    "hamur-isi": "a savory pastry, pie, bread or dumpling dish",
    "tatli": "a sweet dessert, cake or pudding",
    "zeytinyagli": "vegetables cooked in olive oil, stuffed vegetables",
    "kahvaltilik": "breakfast food such as eggs, cheese, spreads or toast",
    "salata": "a salad, dip or cold appetizer",
    "icecek": "a drink in a glass or cup",
}


# ---------------------------------------------------------------- ağ yardımcıları

# Kota aşımında (429) o kaynak bir süre atlanır; bekleyip tüm koşuyu durdurmaktansa
# diğer kaynaklarla devam etmek daha verimli (Pexels: 200 istek/saat).
KAPALI_KADAR: dict[str, float] = {}


def json_al(url: str, basliklar: dict | None = None, zaman_asimi: int = 30):
    host = urllib.parse.urlparse(url).netloc
    if KAPALI_KADAR.get(host, 0) > time.time():
        return None
    h = {"User-Agent": UA}
    if basliklar:
        h.update(basliklar)
    for deneme in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=zaman_asimi) as y:
                return json.loads(y.read())
        except urllib.error.HTTPError as e:
            if e.code == 429:
                KAPALI_KADAR[host] = time.time() + 900
                print(f"  (kota: {host} 15 dk atlanıyor)", flush=True)
                return None
            return None
        except Exception:
            time.sleep(2)
    return None


def bayt_al(url: str):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as y:
            veri = y.read()
        return veri if len(veri) > 8_000 else None
    except Exception:
        return None


def ascii_tr(s: str) -> str:
    return s.translate(str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosuCGIOSUaiu"))


# ---------------------------------------------------------------- kaynaklar
# Her aday: dict(url, yazar, lisans, kaynak, kaynak_url, baslik)

def _commons_bilgi(dosya_adlari: list[str], api="https://commons.wikimedia.org/w/api.php"):
    if not dosya_adlari:
        return []
    basliklar = "|".join("File:" + d for d in dosya_adlari)
    veri = json_al(
        f"{api}?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size"
        f"&iiurlwidth=640&titles={urllib.parse.quote(basliklar)}"
    )
    sonuc = []
    for sayfa in ((veri or {}).get("query", {}).get("pages", {}) or {}).values():
        for info in sayfa.get("imageinfo", []):
            meta = info.get("extmetadata", {})
            lisans = (meta.get("LicenseShortName", {}).get("value", "") or "").lower()
            if not any(x in lisans for x in IZINLI_LISANSLAR):
                continue
            if min(info.get("width", 0), info.get("height", 0)) < 400:
                continue
            sonuc.append({
                "url": info.get("thumburl") or info.get("url"),
                "yazar": (meta.get("Artist", {}).get("value", "") or "")[:120],
                "lisans": lisans,
                "kaynak_url": info.get("descriptionurl", ""),
                "baslik": sayfa.get("title", ""),
            })
    return sonuc


def wikipedia_ara(sorgu: str, dil: str):
    """Makalenin ana görseli — yemek adıyla eşleşen makalede neredeyse her zaman doğru yemektir."""
    veri = json_al(
        f"https://{dil}.wikipedia.org/w/api.php?action=query&format=json&generator=search"
        f"&gsrsearch={urllib.parse.quote(sorgu)}&gsrlimit=3&prop=pageimages&piprop=name&pilicense=free"
    )
    # Makale başlığı sorgunun anlamlı bir kelimesini içermeli: "Ev Ayranı" araması
    # "Türk kahvesi" makalesini de döndürüp onun görselini getirmişti.
    # Önek eşleşmesi Türkçe ekleri tolere eder: "ayranı" ~ "ayran".
    kelimeler = [k for k in ascii_tr(sorgu).lower().split() if len(k) >= 4 and k != "food"]

    def baslik_uyar(baslik: str) -> bool:
        tw = [t for t in ascii_tr(baslik).lower().replace("-", " ").split() if len(t) >= 4]
        return any(k.startswith(t) or t.startswith(k) for k in kelimeler for t in tw)

    adlar = [
        s["pageimage"] for s in ((veri or {}).get("query", {}).get("pages", {}) or {}).values()
        if s.get("pageimage") and not s["pageimage"].lower().endswith((".svg", ".gif"))
        and baslik_uyar(s.get("title", ""))
    ]
    adaylar = _commons_bilgi(adlar)
    for a in adaylar:
        a["kaynak"] = f"Wikipedia ({dil})"
    return adaylar


def commons_ara(sorgu: str, adet: int = 12):
    veri = json_al(
        "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search"
        f"&gsrsearch={urllib.parse.quote(sorgu)}%20filetype:bitmap&gsrlimit={adet}&gsrnamespace=6"
        "&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=640"
    )
    sonuc = []
    for sayfa in ((veri or {}).get("query", {}).get("pages", {}) or {}).values():
        for info in sayfa.get("imageinfo", []):
            meta = info.get("extmetadata", {})
            lisans = (meta.get("LicenseShortName", {}).get("value", "") or "").lower()
            if not any(x in lisans for x in IZINLI_LISANSLAR):
                continue
            if min(info.get("width", 0), info.get("height", 0)) < 400:
                continue
            aciklama = meta.get("ImageDescription", {}).get("value", "") or ""
            if not baslik_temiz_mi(sayfa.get("title", ""), aciklama):
                continue
            sonuc.append({
                "url": info.get("thumburl") or info.get("url"),
                "yazar": (meta.get("Artist", {}).get("value", "") or "")[:120],
                "lisans": lisans, "kaynak": "Wikimedia Commons",
                "kaynak_url": info.get("descriptionurl", ""), "baslik": sayfa.get("title", ""),
            })
    return sonuc


def pexels_ara(sorgu: str, adet: int = 15):
    anahtar = os.environ.get("PEXELS_API_KEY")
    if not anahtar:
        return []
    veri = json_al(
        f"https://api.pexels.com/v1/search?query={urllib.parse.quote(sorgu)}&per_page={adet}",
        {"Authorization": anahtar},
    )
    return [{
        "url": f["src"]["medium"], "yazar": f.get("photographer", ""), "lisans": "Pexels License",
        "kaynak": "Pexels", "kaynak_url": f.get("url", ""), "baslik": f.get("alt", ""),
    } for f in (veri or {}).get("photos", [])]


def pixabay_ara(sorgu: str, adet: int = 20):
    anahtar = os.environ.get("PIXABAY_API_KEY")
    if not anahtar:
        return []
    veri = json_al(
        f"https://pixabay.com/api/?key={anahtar}&q={urllib.parse.quote(sorgu)}&image_type=photo"
        f"&category=food&safesearch=true&per_page={adet}"
    )
    return [{
        "url": r.get("webformatURL"), "yazar": r.get("user", ""), "lisans": "Pixabay License",
        "kaynak": "Pixabay", "kaynak_url": r.get("pageURL", ""), "baslik": r.get("tags", ""),
    } for r in (veri or {}).get("hits", []) if baslik_temiz_mi(r.get("tags", ""))]


def unsplash_ara(sorgu: str, adet: int = 10):
    anahtar = os.environ.get("UNSPLASH_ACCESS_KEY")
    if not anahtar:
        return []
    veri = json_al(
        f"https://api.unsplash.com/search/photos?query={urllib.parse.quote(sorgu)}&per_page={adet}",
        {"Authorization": f"Client-ID {anahtar}"},
    )
    return [{
        "url": r["urls"]["small"], "yazar": ((r.get("user") or {}).get("name", "") or "")[:120],
        "lisans": "Unsplash License", "kaynak": "Unsplash",
        "kaynak_url": (r.get("links") or {}).get("html", ""), "baslik": r.get("alt_description") or "",
    } for r in (veri or {}).get("results", [])]


def openverse_ara(sorgu: str, adet: int = 10):
    veri = json_al(
        f"https://api.openverse.org/v1/images/?q={urllib.parse.quote(sorgu)}"
        f"&license=cc0,by,by-sa&page_size={adet}"
    )
    sonuc = []
    for r in (veri or {}).get("results", []):
        etiket = " ".join(t.get("name", "") for t in (r.get("tags") or []) if isinstance(t, dict))
        if not baslik_temiz_mi(r.get("title", ""), etiket):
            continue
        sonuc.append({
            "url": r.get("thumbnail") or r.get("url"), "yazar": r.get("creator", ""),
            "lisans": r.get("license", ""), "kaynak": "Openverse",
            "kaynak_url": r.get("foreign_landing_url", ""), "baslik": r.get("title", ""),
        })
    return sonuc


# Kategori -> stok fotoğraf sitelerinde genişletilmiş aramaya eklenen kelime.
KATEGORI_EN = {
    "corba": "soup", "ana-yemek": "dish", "pilav-bakliyat": "", "hamur-isi": "pastry",
    "tatli": "dessert", "zeytinyagli": "olive oil dish", "kahvaltilik": "breakfast",
    "salata": "salad", "icecek": "drink",
}


def asamalar(s: dict):
    """(katman, [(fonksiyon, sorgu), ...]) listesi — sırayla denenir, tutan aşamada durulur."""
    tr = s["tr"].split("(")[0].strip()
    en = s["en"]
    en_kisa = " ".join(en.split()[:5])
    kat = KATEGORI_EN.get(s.get("kategori", ""), "")
    return [
        ("tam", [(wikipedia_ara, (tr, "tr")), (wikipedia_ara, (ascii_tr(tr) + " food", "en"))]),
        ("tam", [(commons_ara, (tr,)), (commons_ara, (ascii_tr(tr),))]),
        ("tam", [(pexels_ara, (en_kisa,)), (pixabay_ara, (en_kisa,)), (unsplash_ara, (en_kisa,))]),
        ("tam", [(openverse_ara, (tr,)), (commons_ara, (en_kisa,))]),
        ("benzer", [(pexels_ara, (en,)), (pixabay_ara, (f"{' '.join(en.split()[:3])} {kat}".strip(),)),
                    (openverse_ara, (en_kisa,))]),
    ]


# ---------------------------------------------------------------- CLIP puanlayıcı

def _ozellik(cikti):
    # transformers 5.x get_*_features çıktı nesnesi döner (projeksiyon pooler_output'ta); 4.x tensör.
    return cikti if isinstance(cikti, torch.Tensor) else cikti.pooler_output


class Puanlayici:
    """sorgular: sorgu-listesi.json kayıtları (slug, tr, en, kategori)."""

    def __init__(self, sorgular: list[dict]):
        tanimlar = [s["en"] for s in sorgular]
        from transformers import CLIPModel, CLIPProcessor
        self.cihaz = "cuda" if torch.cuda.is_available() else "cpu"
        self.tip = torch.float16 if self.cihaz == "cuda" else torch.float32
        self.model = CLIPModel.from_pretrained(CLIP_MODEL, torch_dtype=self.tip).to(self.cihaz).eval()
        self.islem = CLIPProcessor.from_pretrained(CLIP_MODEL)
        etiketler = YEMEK_ETIKETLERI + YEMEK_DISI_ETIKETLER
        self.etiket_emb = self.metin(etiketler)
        self.n_yemek = len(YEMEK_ETIKETLERI)
        # Her tarif için 3 şablonun ortalaması -> daha kararlı tanım gömmesi.
        sablonlar = ["a photo of {}.", "{}, food photography.", "a close-up photo of {}, a traditional dish."]
        embs = [self.metin([t.format(d) for d in tanimlar]) for t in sablonlar]
        ort = torch.stack(embs).mean(0)
        self.tanim_emb = ort / ort.norm(dim=-1, keepdim=True)
        # Yemeğin ADI: CLIP ünlü yemekleri (manti, hunkar begendi, ayran) adından tanır.
        self.ad_emb = self.metin([
            f"a photo of {ascii_tr(s['tr'].split('(')[0].strip())}, Turkish food" for s in sorgular
        ])
        self.kategori_adlari = list(KATEGORI_TANIM)
        self.kategori_emb = self.metin([f"a photo of {KATEGORI_TANIM[k]}" for k in self.kategori_adlari])
        self.kategoriler = [s.get("kategori", "") for s in sorgular]

    @torch.no_grad()
    def metin(self, metinler: list[str]):
        parca = []
        for i in range(0, len(metinler), 64):
            g = self.islem(text=metinler[i:i + 64], return_tensors="pt", padding=True, truncation=True, max_length=77)
            e = _ozellik(self.model.get_text_features(**{k: v.to(self.cihaz) for k, v in g.items()}))
            parca.append(e / e.norm(dim=-1, keepdim=True))
        return torch.cat(parca)

    @torch.no_grad()
    def goruntu(self, imgler: list[Image.Image]):
        g = self.islem(images=imgler, return_tensors="pt")
        e = _ozellik(self.model.get_image_features(pixel_values=g["pixel_values"].to(self.cihaz, self.tip)))
        return e / e.norm(dim=-1, keepdim=True)

    def puanla(self, img_emb, idx: int) -> dict:
        olasilik = (100 * img_emb @ self.etiket_emb.T).float().softmax(-1)
        p_yemek = float(olasilik[: self.n_yemek].sum())
        sim_tanim = (img_emb @ self.tanim_emb.T).float()
        sim_ad = (img_emb @ self.ad_emb.T).float()
        sim_hepsi = 0.6 * sim_tanim + 0.4 * sim_ad
        benzerlik = float(sim_hepsi[idx])
        sira = int((sim_hepsi > benzerlik).sum()) + 1
        kat_sira = (img_emb @ self.kategori_emb.T).float().argsort(descending=True).tolist()
        kat = self.kategoriler[idx]
        kategori_sira = kat_sira.index(self.kategori_adlari.index(kat)) + 1 if kat in self.kategori_adlari else 1
        return {"p_yemek": round(p_yemek, 3), "benzerlik": round(benzerlik, 4), "sira": sira,
                "tanim": round(float(sim_tanim[idx]), 4), "ad": round(float(sim_ad[idx]), 4),
                "kategori_sira": kategori_sira}


def gecer_mi(p: dict, katman: str) -> bool:
    e = ESIK[katman]
    return (p["p_yemek"] >= e["p_yemek"] and p["benzerlik"] >= e["benzerlik"]
            and p["sira"] <= e["sira"] and p.get("kategori_sira", 1) <= e["kategori_sira"])


def skor(p: dict) -> float:
    # Sıralama için tek sayı: benzerlik ağırlıklı, sıra ve yemeklik cezası.
    return round(p["benzerlik"] * 10 + p["p_yemek"] - min(p["sira"], 200) / 200, 4)


def img_ac(veri: bytes):
    try:
        img = Image.open(io.BytesIO(veri)).convert("RGB")
        en, boy = img.size
        if min(en, boy) < 256 or max(en, boy) / min(en, boy) > 2.2:
            return None
        return img
    except Exception:
        return None


# ---------------------------------------------------------------- ana akış

def csv_oku(yol):
    if not os.path.exists(yol):
        return {}
    with open(yol, encoding="utf-8", newline="") as f:
        return {r["slug"]: r for r in csv.DictReader(f)}


def csv_yaz(yol, kayitlar: dict, alanlar):
    with open(yol, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=alanlar)
        w.writeheader()
        for k in sorted(kayitlar):
            w.writerow({a: kayitlar[k].get(a, "") for a in alanlar})


def kalibre(pu: Puanlayici, sorgular: list[dict]):
    satirlar = []
    for i, s in enumerate(sorgular):
        yol = os.path.join(REFERANS, s["slug"] + ".jpg")
        if not os.path.exists(yol):
            continue
        img = img_ac(open(yol, "rb").read())
        if img is None:
            continue
        p = pu.puanla(pu.goruntu([img])[0], i)
        satirlar.append((s["slug"], p))
    import statistics as st
    for alan in ("p_yemek", "benzerlik", "sira"):
        v = sorted(p[alan] for _, p in satirlar)
        q = lambda x: v[int(x * (len(v) - 1))]  # noqa: E731
        print(f"{alan:10s} n={len(v)} min={v[0]} p05={q(.05)} p10={q(.10)} p25={q(.25)} med={st.median(v)} p90={q(.9)} max={v[-1]}")
    print("\nEn zayıf 25 (benzerlik):")
    for slug, p in sorted(satirlar, key=lambda x: x[1]["benzerlik"])[:25]:
        print(f"  {slug:40s} {p}")
    print("\nEn düşük p_yemek 15:")
    for slug, p in sorted(satirlar, key=lambda x: x[1]["p_yemek"])[:15]:
        print(f"  {slug:40s} {p}")


def main():
    argv = sys.argv
    with open(os.path.join(BURASI, "sorgu-listesi.json"), encoding="utf-8") as f:
        sorgular = json.load(f)
    print(f"CLIP yükleniyor ({CLIP_MODEL})...", flush=True)
    pu = Puanlayici(sorgular)
    print(f"Hazır ({pu.cihaz}).", flush=True)

    if "--kalibre" in argv:
        kalibre(pu, sorgular)
        return

    os.makedirs(HAVUZ, exist_ok=True)
    lisans = csv_oku(LISANS_CSV)
    secim = csv_oku(SECIM_CSV)
    durum = {} if "--yeniden" in argv or not os.path.exists(DURUM) else json.load(open(DURUM, encoding="utf-8"))
    secili = set(argv[argv.index("--sluglar") + 1].split(",")) if "--sluglar" in argv else None

    # Gözle denetimde reddedilen görseller: slug -> [kaynak_url]. Bu adaylar bir
    # daha seçilmez. `--reddet a,b` mevcut seçimi listeye ekler ve o slug'ları yeniden arar.
    red_yol = os.path.join(REFERANS, "reddedilen.json")
    reddedilen = json.load(open(red_yol, encoding="utf-8")) if os.path.exists(red_yol) else {}
    if "--reddet" in argv:
        secili = set(argv[argv.index("--reddet") + 1].split(","))
        for sl in secili:
            if sl in lisans:
                reddedilen.setdefault(sl, []).append(lisans[sl]["kaynak_url"])
                lisans.pop(sl)
            durum.pop(sl, None)
            if os.path.exists(os.path.join(REFERANS, sl + ".jpg")):
                os.remove(os.path.join(REFERANS, sl + ".jpg"))
        json.dump(reddedilen, open(red_yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # Stok sitelerinde karşılığı olmayan yöresel yemekler (tavuk göğsü tatlısı, kazandibi...)
    # tekrar tekrar yanlış eşleşiyor: `--zorla-komsu a,b` aramayı atlayıp doğrudan komşu atar.
    zorla_komsu = set(argv[argv.index("--zorla-komsu") + 1].split(",")) if "--zorla-komsu" in argv else set()
    if zorla_komsu:
        secili = (secili or set()) | zorla_komsu
        for sl in zorla_komsu:
            if sl in lisans:
                reddedilen.setdefault(sl, []).append(lisans[sl]["kaynak_url"])
                lisans.pop(sl)
            durum[sl] = {"katman": "bekliyor", "zorla_komsu": True}
        json.dump(reddedilen, open(red_yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # Aynı fotoğrafın iki tarife "tam/benzer" olarak atanmasını engellemek için
    # kabul edilen görsellerin gömmeleri (kosinüs > 0.96 = aynı/çok yakın kare).
    kabul_emb: dict[str, torch.Tensor] = {}

    def yinelenen_mi(emb, slug):
        for diger, e in kabul_emb.items():
            if diger != slug and float(emb @ e) > 0.96:
                return diger
        return None

    # Önceden kabul edilenlerin gömmelerini yükle (devam eden koşular için).
    for slug, d in durum.items():
        yol = os.path.join(REFERANS, slug + ".jpg")
        if d.get("katman") in ("tam", "benzer") and os.path.exists(yol):
            img = img_ac(open(yol, "rb").read())
            if img is not None:
                kabul_emb[slug] = pu.goruntu([img])[0]

    for i, s in enumerate(sorgular):
        slug = s["slug"]
        if secili is not None and slug not in secili:
            continue
        if secili is None and slug in durum:
            continue
        if slug in zorla_komsu:
            continue
        adaylar = []  # (puan, skor, aday_meta, img)

        def degerlendir(meta_listesi, katman):
            gorulen = {a[2]["url"] for a in adaylar} | set(reddedilen.get(slug, []))
            yeni = [m for m in meta_listesi if m.get("url") and m["url"] not in gorulen
                    and m.get("kaynak_url") not in gorulen][:15]
            imgler, metalar = [], []
            for m in yeni:
                veri = bayt_al(m["url"])
                img = img_ac(veri) if veri else None
                if img is not None:
                    imgler.append(img)
                    metalar.append((m, veri))
            if not imgler:
                return None
            embs = pu.goruntu(imgler)
            en_iyi = None
            for emb, img, (m, veri) in zip(embs, imgler, metalar):
                p = pu.puanla(emb, i)
                m = dict(m, _veri=veri)
                adaylar.append((p, skor(p), m, emb))
                if gecer_mi(p, katman) and not yinelenen_mi(emb, slug):
                    if en_iyi is None or skor(p) > en_iyi[1]:
                        en_iyi = (p, skor(p), m, emb)
            return en_iyi

        secilen, katman = None, None

        # 0) Mevcut referans "tam" eşiğini geçiyorsa aramadan koru; geçmiyorsa
        #    aday havuzuna girer (daha iyisi bulunamazsa "benzer" olarak kalabilir).
        mevcut = os.path.join(REFERANS, slug + ".jpg")
        if os.path.exists(mevcut) and slug in lisans and lisans[slug].get("katman", "") != "komsu":
            img = img_ac(open(mevcut, "rb").read())
            if img is not None:
                emb = pu.goruntu([img])[0]
                p = pu.puanla(emb, i)
                aday = (p, skor(p), dict(lisans[slug], url=lisans[slug]["kaynak_url"], _mevcut=True), emb)
                adaylar.append(aday)
                if gecer_mi(p, "tam") and not yinelenen_mi(emb, slug):
                    secilen, katman = aday, "tam"

        if secilen is None:
            for asama_katman, cagrilar in asamalar(s):
                bulunan = []
                for fn, arg in cagrilar:
                    bulunan += fn(*arg) or []
                    time.sleep(0.4)
                sonuc = degerlendir(bulunan, asama_katman)
                if sonuc:
                    secilen, katman = sonuc, asama_katman
                    break
            # Hiçbir aşama "tam"da tutmadıysa: toplanan tüm adaylar arasında "benzer" eşiğini geçen en iyisi.
            if secilen is None:
                gecenler = [a for a in adaylar if gecer_mi(a[0], "benzer") and not yinelenen_mi(a[3], slug)]
                if gecenler:
                    secilen, katman = max(gecenler, key=lambda a: a[1]), "benzer"

        if secilen is not None:
            p, sk, m, emb = secilen
            if not m.get("_mevcut"):
                with open(mevcut, "wb") as f:
                    f.write(m["_veri"])
                lisans[slug] = {
                    "slug": slug, "kaynak_url": m.get("kaynak_url") or m["url"], "yazar": m.get("yazar", ""),
                    "lisans": m.get("lisans", ""), "kaynak": m.get("kaynak", ""), "tarih": time.strftime("%Y-%m-%d"),
                }
            lisans[slug].update({"katman": katman, "skor": sk})
            kabul_emb[slug] = emb
            durum[slug] = {"katman": katman, **p}
        else:
            durum[slug] = {"katman": "bekliyor", "aday_sayisi": len(adaylar)}
            if os.path.exists(mevcut) and lisans.get(slug, {}).get("katman", "") != "komsu":
                os.remove(mevcut)  # geçmeyen eski referans: yanlış referans referanssızdan kötüdür
                lisans.pop(slug, None)

        secim[slug] = {"slug": slug, **durum[slug], "kaynak": lisans.get(slug, {}).get("kaynak", "")}
        print(f"[{i+1}/{len(sorgular)}] {slug}: {durum[slug]['katman']} "
              f"{ {k: v for k, v in durum[slug].items() if k != 'katman'} } "
              f"({lisans.get(slug, {}).get('kaynak', '-')}, {len(adaylar)} aday)", flush=True)

        # Her 5 tarifte bir durumu diske yaz (kesintide kaldığı yerden devam).
        if i % 5 == 0:
            json.dump(durum, open(DURUM, "w", encoding="utf-8"), ensure_ascii=False)
            csv_yaz(LISANS_CSV, lisans, LISANS_ALANLARI)

    # ------------------------------------------------ komşu katmanı: kapsama %100
    # Bağışçı yalnız "tam" katmandan: gözle denetimde "benzer" katmanın yaklaşık yarısı
    # yanlış yemekti, ondan ödünç almak hatayı çoğaltıyordu. Reddedilmiş bağışçı atlanır.
    idx = {s["slug"]: i for i, s in enumerate(sorgular)}
    kabul = [sl for sl, d in durum.items() if d.get("katman") == "tam" and sl in lisans and sl in idx]
    if kabul:
        kabul_t = torch.stack([pu.tanim_emb[idx[sl]] for sl in kabul])
        for sl in [s["slug"] for s in sorgular if durum.get(s["slug"], {}).get("katman") in (None, "bekliyor")]:
            if secili is not None and sl not in secili:
                continue
            benzerlikler = (pu.tanim_emb[idx[sl]] @ kabul_t.T).float()
            yasak = set(reddedilen.get(sl, []))
            j = next(
                int(k) for k in benzerlikler.argsort(descending=True).tolist()
                if lisans[kabul[k]]["kaynak_url"] not in yasak
            )
            verici = kabul[j]
            with open(os.path.join(REFERANS, verici + ".jpg"), "rb") as f:
                veri = f.read()
            with open(os.path.join(REFERANS, sl + ".jpg"), "wb") as f:
                f.write(veri)
            lisans[sl] = dict(lisans[verici], slug=sl, katman="komsu",
                              skor=round(float(benzerlikler[j]), 4), tarih=time.strftime("%Y-%m-%d"))
            durum[sl] = {"katman": "komsu", "verici": verici, "tanim_benzerligi": round(float(benzerlikler[j]), 4)}
            secim[sl] = {"slug": sl, **durum[sl], "kaynak": lisans[sl].get("kaynak", "")}
            print(f"KOMSU {sl} <- {verici} ({durum[sl]['tanim_benzerligi']})", flush=True)

    json.dump(durum, open(DURUM, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    csv_yaz(LISANS_CSV, lisans, LISANS_ALANLARI)
    alanlar = ["slug", "katman", "p_yemek", "benzerlik", "tanim", "ad", "sira", "kategori_sira", "verici", "tanim_benzerligi", "aday_sayisi", "kaynak"]
    csv_yaz(SECIM_CSV, secim, alanlar)

    sayac = {}
    for d in durum.values():
        sayac[d.get("katman")] = sayac.get(d.get("katman"), 0) + 1
    eksik = [s["slug"] for s in sorgular if not os.path.exists(os.path.join(REFERANS, s["slug"] + ".jpg"))]
    print(f"\nBitti. Katmanlar: {sayac} | referanssız: {len(eksik)} {eksik[:10]}")


if __name__ == "__main__":
    main()

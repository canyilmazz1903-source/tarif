import type { Tarif } from '@/types/tarif';

// v2 viral & trend paketi — TikTok/Instagram'da merak edilen, "bunu da mı evde yaparız"
// dedirten tarifler: Dubai çikolatasından birria tacoya, tanghuludan patsoya. Domuz ürünü ve
// alkol içermez; özgün metinler, ev mutfağında denenmiş oranlar.
export const VIRAL_TREND: Tarif[] = [
  // ————————————————————————————————— VİRAL TATLILAR
  {
    id: 'dubai-cikolatasi',
    baslik: 'Dubai Çikolatası',
    altBaslik: 'Kırınca çıtırdayan kadayıflı fıstık dolgusuyla dünyanın konuştuğu çikolata barı',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', 'misafir'],
    emoji: '🍫',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'çikolata (bitter)', miktar: 250, birim: 'g', grup: 'Kabuk için', not: 'en az %55 kakaolu' },
      { ad: 'beyaz çikolata', miktar: 30, birim: 'g', grup: 'Kabuk için', not: 'üst desen için, isteğe bağlı' },
      { ad: 'kadayıf', miktar: 100, birim: 'g', grup: 'Dolgu için', not: 'ince kıyılmış' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Dolgu için' },
      { ad: 'antep fıstığı', miktar: 120, birim: 'g', grup: 'Dolgu için', not: 'kabuksuz, çiğ' },
      { ad: 'tahin', miktar: 1, birim: 'yemek kaşığı', grup: 'Dolgu için' },
      { ad: 'pudra şekeri', miktar: 2, birim: 'yemek kaşığı', grup: 'Dolgu için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı', grup: 'Dolgu için' },
    ],
    adimlar: [
      {
        baslik: 'Fıstık kremasını hazırla',
        aciklama:
          'Antep fıstığını rondoda önce un gibi, sonra yağını salıp kremsi bir macun olana kadar çek. Ayçiçek yağı, tahin ve pudra şekerini ekleyip pürüzsüzleşene dek karıştır.',
        sureSn: 300,
      },
      {
        baslik: 'Kadayıfı tereyağında kavur',
        aciklama:
          'Tereyağını geniş tavada erit, kadayıfı ekle ve sürekli karıştırarak altın rengi alıp çıtırlaşana kadar kavur. Soğuması için tabağa yay.',
        sureSn: 480,
      },
      {
        baslik: 'Dolguyu karıştır',
        aciklama:
          'Soğuyan kadayıfı fıstık kremasıyla harmanla. Kaşıkla bastırınca bir arada duran, tanecikli ve çıtır bir dolgu elde etmelisin.',
      },
      {
        baslik: 'Kalıbı çikolatayla kapla',
        aciklama:
          'Bitter çikolatanın 3’te 2’sini benmaride erit, ocaktan alıp kalanını içinde eriterek ısısını düşür. Silikon bar kalıbının iç yüzeyini fırçayla kapla, buzdolabında 10 dakika sertleştir.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Doldur ve kapat',
        aciklama:
          'Dolguyu kalıba bastırarak yerleştir, kenarlarda 2-3 mm boşluk bırak. Üzerini kalan erimiş çikolatayla kapatıp spatulayla düzle.',
      },
      {
        baslik: 'Sertleşmeye bırak',
        aciklama:
          'İstersen erimiş beyaz çikolatayla üstüne ince çizgiler çek. Buzdolabında tamamen donana kadar beklet, kalıptan çıkarıp 8 parçaya böl.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kırılınca o meşhur çıtırtıyı duymak için kadayıfı iyice kızart ve dolguyu tamamen soğumuş kadayıfla karıştır; sıcakken birleşirse fıstık kreması onu yumuşatır.',
  },
  {
    id: 'dubai-cilek-kupu',
    baslik: 'Dubai Usulü Çilek Kupu',
    altBaslik: 'Taze çilek, çıtır fıstıklı kadayıf ve akışkan çikolata; videoların yeni gözdesi',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', 'misafir', '15-dakika'],
    emoji: '🍓',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 8,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6, 7],
    malzemeler: [
      { ad: 'çilek', miktar: 400, birim: 'g', not: 'yıkanıp kurulanmış, ikiye bölünmüş' },
      { ad: 'kadayıf', miktar: 60, birim: 'g', not: 'ince kıyılmış' },
      { ad: 'tereyağı', miktar: 20, birim: 'g' },
      { ad: 'antep fıstığı', miktar: 80, birim: 'g', not: 'kabuksuz' },
      { ad: 'beyaz çikolata', miktar: 40, birim: 'g' },
      { ad: 'çikolata (bitter)', miktar: 150, birim: 'g' },
      { ad: 'krema', miktar: 100, birim: 'ml', not: 'sıvı krema' },
    ],
    adimlar: [
      {
        baslik: 'Kadayıfı kavur',
        aciklama:
          'Tereyağını tavada erit, kadayıfı ekleyip sürekli çevirerek altın rengi ve çıtır olana kadar kavur. Tabağa alıp soğut.',
        sureSn: 420,
      },
      {
        baslik: 'Fıstıklı kremayı yap',
        aciklama:
          'Antep fıstığını rondoda krema kıvamına gelene dek çek. Benmaride eritilmiş beyaz çikolatayı ekle, soğumuş kadayıfla harmanla.',
      },
      {
        baslik: 'Ganajı hazırla',
        aciklama:
          'Kremayı kaynamaya yakın ısıt, doğranmış bitter çikolatanın üzerine dök. Bir dakika bekleyip parlak ve akışkan olana kadar karıştır.',
        sureSn: 120,
      },
      {
        baslik: 'Kupları kat kat diz',
        aciklama:
          'Çilekleri dört kupa ya da kaseye paylaştır. Üzerine fıstıklı kadayıfı yay, en üste ılık ganajı gezdir ve hemen servis et.',
      },
    ],
    pufNoktasi:
      'Çileklerin suyunu kâğıt havluyla iyice al; ıslak çilek hem ganajı kaydırır hem kadayıfın çıtırlığını birkaç dakikada yok eder.',
  },
  {
    id: 'tanghulu',
    baslik: 'Tanghulu',
    altBaslik: 'Isırınca cam gibi çatırdayan şeker kabuklu meyve şişi; Çin sokaklarından TikTok’a',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', 'sokak-lezzeti', '15-dakika'],
    emoji: '🍡',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 12,
    zorluk: 'orta',
    kaloriPerPorsiyon: 230,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'çilek', miktar: 12, birim: 'adet', not: 'sert ve orta boy' },
      { ad: 'üzüm', miktar: 1, birim: 'su bardağı', not: 'çekirdeksiz yeşil üzüm' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı' },
      { ad: 'su', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'buz', miktar: 1, birim: 'su bardağı', not: 'buzlu su kâsesi için' },
    ],
    adimlar: [
      {
        baslik: 'Meyveleri kurula ve şişle',
        aciklama:
          'Meyveleri yıka ve kâğıt havluyla tamamen kurula. Tahta şişlere 3-4’er tane diz, buzdolabında soğuk tut.',
      },
      {
        baslik: 'Buzlu suyu hazırla',
        aciklama: 'Geniş bir kaseye buz ve soğuk su koy; şekeri test etmek ve kabuğu dondurmak için kullanacaksın.',
      },
      {
        baslik: 'Şekeri karıştırmadan kaynat',
        aciklama:
          'Şeker ve suyu küçük bir tencerede orta ateşe al. Şeker eriyince hiç karıştırmadan, çok açık bir saman rengine dönene kadar kaynat.',
        sureSn: 600,
      },
      {
        baslik: 'Kıvamı test et',
        aciklama:
          'Bir damla şurubu buzlu suya damlat; hemen sertleşip parmakta cam gibi kırılıyorsa hazır. Yumuşak kalıyorsa bir dakika daha kaynat.',
      },
      {
        baslik: 'Şişleri kapla ve dondur',
        aciklama:
          'Tencereyi hafif eğip şişleri şurupta hızla bir tur çevir, fazlasını süzdür. Hemen buzlu suya 5 saniye daldır ya da yağlı kâğıda koy; kabuk saniyeler içinde sertleşir.',
      },
    ],
    pufNoktasi:
      'Kabuğun yapış yapış değil çıtır olması için havanın nemsiz olması ve meyvenin kupkuru olması şart; tek damla su şurubu şekerlendirip bulanıklaştırır.',
  },
  {
    id: 'crookie',
    baslik: 'Crookie',
    altBaslik: 'Kruvasanın içine ve üstüne kurabiye hamuru; Paris’ten yayılan çılgın melez',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli'],
    emoji: '🥐',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 14,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kruvasan', miktar: 4, birim: 'adet', not: 'sade, bir gün bekletilmiş olabilir' },
      { ad: 'tereyağı', miktar: 60, birim: 'g', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 60, birim: 'g' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', not: 'küçük boy' },
      { ad: 'un', miktar: 100, birim: 'g' },
      { ad: 'kabartma tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'damla çikolata', miktar: 80, birim: 'g' },
    ],
    adimlar: [
      {
        baslik: 'Kurabiye hamurunu hazırla',
        aciklama:
          'Tereyağı ile şekeri krema gibi olana kadar çırp, yumurta ve vanilini ekle. Un, kabartma tozu ve tuzu ilave edip yalnızca birleşene dek karıştır, damla çikolatanın çoğunu kat.',
        sureSn: 240,
      },
      {
        baslik: 'Kruvasanları doldur',
        aciklama:
          'Fırını 180°C’ye ısıt. Kruvasanları yandan ikiye aç, iç kısmına birer yemek kaşığı hamur sür ve kapat.',
      },
      {
        baslik: 'Üstünü hamurla kapla',
        aciklama:
          'Kalan hamuru dörde böl, avucunda yassılaştırıp her kruvasanın üst yüzeyine bastır. Kalan damla çikolataları üstüne serp.',
      },
      {
        baslik: 'Fırınla',
        aciklama:
          'Yağlı kâğıt serili tepside kurabiye kısmı kenarlardan kızarıp ortası hafif yumuşak kalana kadar pişir.',
        sureSn: 840,
      },
      {
        baslik: 'Ilınmaya bırak',
        aciklama: 'Kurabiye kabuğu oturması için 10 dakika tepside bekle, ılıkken servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Taze kruvasan yerine bir gün bekletilmişini kullan; hafif kurumuş katlar hamurun yağını emer ve dip kısmı hamurlaşmadan çıtır kalır.',
  },
  {
    id: 'kroffle',
    baslik: 'Kroffle',
    altBaslik: 'Waffle makinesinde karamelleşen kruvasan hamuru; Seul kafelerinin çıtır icadı',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', '15-dakika'],
    emoji: '🧇',
    porsiyon: 4,
    hazirlikDk: 8,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'milföy hamuru', miktar: 4, birim: 'adet', not: 'kare, buzdolabında çözülmüş' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 10, birim: 'g', not: 'waffle makinesi için' },
      { ad: 'çilek', miktar: 8, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'pudra şekeri', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'bal', miktar: 2, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru kruvasan gibi sar',
        aciklama:
          'Her milföy karesini köşeden köşeye üçgen kesip geniş kenarından sivri ucuna doğru sıkıca rulo yap.',
      },
      {
        baslik: 'Şekere bula',
        aciklama: 'Ruloların her yüzünü toz şekere bastırarak bula; şeker makinede karamel kabuğu oluşturacak.',
      },
      {
        baslik: 'Waffle makinesinde pişir',
        aciklama:
          'Makineyi ısıtıp plakaları tereyağıyla sil. Ruloları yerleştir, kapağı bastırarak kapat ve koyu altın rengi olana kadar pişir.',
        sureSn: 240,
      },
      {
        baslik: 'Süsle ve servis et',
        aciklama:
          'Kroffle’ları tel ızgarada bir dakika dinlendir ki çıtırlaşsın. Çilek dilimleri, pudra şekeri ve bir tur balla sıcak servis et.',
        sureSn: 60,
      },
    ],
    pufNoktasi:
      'Makineden çıkar çıkmaz tabağa değil tel ızgaraya al; buhar altta sıkışırsa karamel kabuk yumuşar ve o çatırtı kaybolur.',
  },
  {
    id: 'bomba-tatli',
    baslik: 'Bomba Tatlı',
    altBaslik: 'İçinden fındıklı çikolata kreması fışkıran kabarık hamur topları; pastanelerin yıldızı',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', 'misafir'],
    emoji: '🍩',
    porsiyon: 12,
    hazirlikDk: 30,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 400, birim: 'g', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 200, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 50, birim: 'g', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', grup: 'Hamuru için', not: 'yumuşak' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', grup: 'Kızartmak için' },
      { ad: 'fındık içi', miktar: 100, birim: 'g', grup: 'Kreması için', not: 'kavrulmuş' },
      { ad: 'çikolata (bitter)', miktar: 120, birim: 'g', grup: 'Kreması için' },
      { ad: 'krema', miktar: 150, birim: 'ml', grup: 'Kreması için' },
      { ad: 'pudra şekeri', miktar: 3, birim: 'yemek kaşığı', grup: 'Kreması için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Ilık süt, maya ve şekeri karıştır. Un, yumurta ve tuzu ekleyip yoğur, en son tereyağını katıp ele yapışmayan, ipeksi bir hamur olana kadar 8-10 dakika yoğur.',
        sureSn: 600,
      },
      {
        baslik: 'Mayalanmaya bırak',
        aciklama: 'Hamurun üzerini kapatıp ılık bir yerde iki katına çıkana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kremayı hazırla',
        aciklama:
          'Kavrulmuş fındığı rondoda yağını salana kadar çek. Kremayı ısıtıp doğranmış çikolatanın üzerine dök, eriyince fındık ezmesi ve pudra şekeriyle pürüzsüzleştir. Buzdolabında koyulaştır.',
        sureSn: 1800,
      },
      {
        baslik: 'Topları şekillendir',
        aciklama:
          'Hamuru 12 eşit parçaya böl, pürüzsüz toplar yapıp unlanmış tepsiye diz. Üzerini örtüp 20 dakika daha kabart.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kısık ateşte kızart',
        aciklama:
          'Yağı 160-165°C’ye ısıt. Topları 3’er 4’er atıp her yüzü 2-3 dakika, altın rengi olana kadar çevirerek kızart. Kâğıt havluya al.',
        sureSn: 900,
      },
      {
        baslik: 'Kremayla doldur',
        aciklama:
          'Ilınan topların yanına kalemle küçük bir delik aç. Kremayı sıkma torbasıyla, top ağırlaşıp delikten taşana kadar doldur.',
      },
    ],
    pufNoktasi:
      'Yağ fazla kızgın olursa dış kabuk hemen koyulaşır, içi çiğ kalır; ilk topu ikiye bölüp kontrol et ve ısıyı ona göre ayarla.',
  },
  // ————————————————————————————————— İÇECEKLER
  {
    id: 'dalgona-kahve',
    baslik: 'Dalgona Kahve',
    altBaslik: 'Evde kalınan günlerin efsanesi: üç malzemeyle çırpılan bulut gibi kahve köpüğü',
    kategori: 'icecek',
    koleksiyonlar: ['yeni-nesil', 'demlik-fincan', '15-dakika'],
    emoji: '☕',
    porsiyon: 2,
    hazirlikDk: 8,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 170,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'granül kahve', miktar: 2, birim: 'yemek kaşığı', not: 'hazır kahve' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 2, birim: 'yemek kaşığı', not: 'sıcak' },
      { ad: 'süt', miktar: 400, birim: 'ml', not: 'soğuk' },
      { ad: 'buz', miktar: 1, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Malzemeleri kaseye al',
        aciklama: 'Granül kahve, şeker ve sıcak suyu derin bir kasede birleştir; oran hep eşit ölçü olmalı.',
      },
      {
        baslik: 'Köpük olana kadar çırp',
        aciklama:
          'Mikserle yüksek devirde, renk karamel tonundan açık kahveye dönüp çırpıcının izi dağılmayan kıvamlı bir köpük olana kadar çırp.',
        sureSn: 240,
      },
      {
        baslik: 'Bardakları hazırla',
        aciklama: 'İki bardağa buzları paylaştır, soğuk sütü bardakların 3’te 2’sine kadar doldur.',
      },
      {
        baslik: 'Köpüğü üstüne kaşıkla',
        aciklama: 'Kahve köpüğünü kaşıkla sütün üzerine yığ. İçmeden önce karıştırarak köpüğü sütle buluştur.',
      },
    ],
    pufNoktasi:
      'Filtre ya da Türk kahvesiyle olmaz; köpüğü tutan, granül kahvenin içindeki işlenmiş yapıdır. Elle çırpacaksan 5-6 dakikayı göze al.',
  },
  {
    id: 'cilekli-matcha-latte',
    baslik: 'Çilekli Matcha Latte',
    altBaslik: 'Pembe çilek püresi, beyaz süt, yeşil matcha; Instagram akışlarının üç renkli bardağı',
    kategori: 'icecek',
    koleksiyonlar: ['yeni-nesil', 'demlik-fincan', '15-dakika'],
    emoji: '🍵',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 180,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6, 7],
    malzemeler: [
      { ad: 'çilek', miktar: 150, birim: 'g' },
      { ad: 'bal', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'matcha tozu', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 60, birim: 'ml', not: '75-80°C' },
      { ad: 'süt', miktar: 350, birim: 'ml', not: 'soğuk' },
      { ad: 'buz', miktar: 1, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Çilek püresini yap',
        aciklama:
          'Çilekleri balla birlikte çatalla ezip kaba bir püre yap ya da blenderdan kısa bir tur geçir. Tanecikli kalması bardağa doku katar.',
      },
      {
        baslik: 'Matchayı çırp',
        aciklama:
          'Matcha tozunu süzgeçten küçük bir kaseye ele. Sıcak suyu ekleyip bambu çırpıcı ya da mini mikserle topak kalmayana ve üstü köpürene kadar “W” çizerek çırp.',
        sureSn: 60,
      },
      {
        baslik: 'Katları oluştur',
        aciklama:
          'Çilek püresini iki bardağın dibine paylaştır, üzerine buzları koy. Soğuk sütü buzların üzerine yavaşça dök.',
      },
      {
        baslik: 'Matchayı en üste gezdir',
        aciklama: 'Matchayı kaşığın sırtından yavaşça akıtarak sütün üstüne bırak; katlar ayrı dursun. Karıştırıp iç.',
      },
    ],
    pufNoktasi:
      'Matchayı kaynar suyla açma; 80°C’yi geçen su acılaştırır. Su ısıtıcısından aldıktan sonra 2-3 dakika beklemek yeter.',
  },
  // ————————————————————————————————— KAHVALTI & BRUNCH
  {
    id: 'bulut-ekmek',
    baslik: 'Bulut Ekmek',
    altBaslik: 'Sadece yumurta akı, şeker ve nişastayla fırında kabaran pamuk gibi viral “ekmek”',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '☁️',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 90,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 3, birim: 'adet', not: 'yalnızca akı, soğuk' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', not: 'mısır nişastası' },
      { ad: 'vanilin', miktar: 0.5, birim: 'paket', not: 'isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Fırını ısıt, akları ayır',
        aciklama:
          'Fırını 150°C’ye ısıt. Yumurtaların akını sarısından tek damla sarı kaçırmadan, tertemiz ve yağsız bir kaseye ayır.',
      },
      {
        baslik: 'Akları köpürt',
        aciklama: 'Akları mikserle orta devirde beyaz ve köpüklü olana kadar çırp.',
        sureSn: 90,
      },
      {
        baslik: 'Şekeri azar azar ekle',
        aciklama:
          'Şekeri kaşık kaşık eklerken devri yükselt, ardından nişasta ve vanilini ilave et. Kaseyi ters çevirince akmayan, parlak ve sert bir beze olana kadar çırp.',
        sureSn: 240,
      },
      {
        baslik: 'Kubbe şeklinde fırınla',
        aciklama:
          'Bezeyi yağlı kâğıt serili tepsiye tek ve yüksek bir kubbe olarak yığ. Üstü açık altın rengi alana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Sıcakken kopar',
        aciklama: 'Fırından çıkar çıkmaz ortadan ikiye ayır; içi pamuk gibi lif lif açılır. Hemen servis et, beklerse söner.',
      },
    ],
    pufNoktasi:
      'Kasede iz kadar yağ ya da sarı varsa aklar kabarmaz; kaseyi önceden bir dilim limonla silmek garanti sağlar.',
  },
  {
    id: 'katlamali-tortilla-tost',
    baslik: 'Katlamalı Tortilla Tost',
    altBaslik: 'Tek kesik, dört katlama: dört farklı lezzeti tek lokmada buluşturan viral wrap hilesi',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', '15-dakika'],
    emoji: '🌯',
    porsiyon: 1,
    hazirlikDk: 5,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tortilla', miktar: 1, birim: 'adet', not: 'büyük boy' },
      { ad: 'krem peynir', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'pastırma', miktar: 3, birim: 'dilim' },
      { ad: 'kaşar peyniri', miktar: 40, birim: 'g', not: 'rendelenmiş' },
      { ad: 'domates', miktar: 0.5, birim: 'adet', not: 'ince dilimlenmiş' },
      { ad: 'roka', miktar: 1, birim: 'tutam' },
      { ad: 'tereyağı', miktar: 5, birim: 'g' },
    ],
    adimlar: [
      {
        baslik: 'Tortillayı kes',
        aciklama:
          'Tortillayı tezgâha ser ve tam ortasından alt kenarına doğru tek düz bir kesik at. Hayalî olarak dört çeyreğe böl.',
      },
      {
        baslik: 'Çeyrekleri doldur',
        aciklama:
          'Kesiğin solundaki alt çeyreğe krem peynir sürüp pastırmayı koy; sol üste roka, sağ üste kaşar, sağ alta domates yerleştir.',
      },
      {
        baslik: 'Saat yönünde katla',
        aciklama:
          'Pastırmalı çeyreği yukarı rokanın üstüne katla, sonra sağa kaşarın üstüne, en son aşağı domatesin üstüne katlayıp üçgen bir paket elde et.',
      },
      {
        baslik: 'Tavada kızart',
        aciklama:
          'Tereyağını tavada erit, paketi koyup üstüne bir kapakla bastır. Her yüzü altın rengi olup peynir eriyene kadar pişir.',
        sureSn: 240,
      },
    ],
    pufNoktasi:
      'Peyniri ortadaki iki kata yakın koy; eridiğinde katları birbirine yapıştırır ve paket kesince dağılmaz.',
  },
  {
    id: 'pestolu-yumurta',
    baslik: 'Pestolu Yumurta',
    altBaslik: 'Yağ yerine pestoda pişen göz yumurta; kenarları çıtır, kokusu mutfağı saran trend',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', '15-dakika'],
    emoji: '🍳',
    porsiyon: 2,
    hazirlikDk: 8,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 390,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'taze fesleğen', miktar: 1, birim: 'demet', grup: 'Pesto için', not: 'yalnızca yaprakları' },
      { ad: 'parmesan', miktar: 20, birim: 'g', grup: 'Pesto için', not: 'rendelenmiş' },
      { ad: 'çam fıstığı', miktar: 1, birim: 'yemek kaşığı', grup: 'Pesto için' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Pesto için' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı', grup: 'Pesto için' },
      { ad: 'yumurta', miktar: 4, birim: 'adet' },
      { ad: 'ekmek', miktar: 2, birim: 'dilim', not: 'ekşi mayalı, kızartılmış' },
      { ad: 'labne', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tutam' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Hızlı pesto yap',
        aciklama:
          'Fesleğen, parmesan, çam fıstığı, sarımsak ve zeytinyağını rondoda kısa turlarla, hafif tanecikli kalacak şekilde çek. Tuzunu ayarla.',
      },
      {
        baslik: 'Pestoyu tavada ısıt',
        aciklama:
          'Pestonun 3 yemek kaşığını yapışmaz tavaya yay ve orta ateşte cızırdamaya başlayana kadar ısıt.',
        sureSn: 60,
      },
      {
        baslik: 'Yumurtaları kır',
        aciklama:
          'Yumurtaları pestonun üzerine kır. Akları pişip kenarları çıtırlaşana, sarıları akışkan kalana kadar pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Ekmekle servis et',
        aciklama:
          'Kızarmış ekmeklere labne sür, yumurtaları üstüne kaydır. Kalan pestoyu gezdirip pul biber serperek servis et.',
      },
    ],
    pufNoktasi:
      'Tavayı çok kızdırma; pestodaki parmesan ve sarımsak yüksek ateşte acılaşır. Orta ateş, çıtır kenar için yeterli.',
  },
  {
    id: 'firinda-yulaf',
    baslik: 'Fırında Yulaf',
    altBaslik: 'Blenderdan geçip kâsede kek gibi kabaran, şekersiz ve doyurucu fit kahvaltı',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', 'fit'],
    emoji: '🥣',
    porsiyon: 1,
    hazirlikDk: 5,
    pisirmeDk: 22,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yulaf ezmesi', miktar: 45, birim: 'g' },
      { ad: 'muz', miktar: 0.5, birim: 'adet', not: 'olgun' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'süt', miktar: 60, birim: 'ml' },
      { ad: 'kabartma tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'bal', miktar: 1, birim: 'tatlı kaşığı', not: 'isteğe bağlı' },
      { ad: 'damla çikolata', miktar: 1, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Fırını ısıt',
        aciklama: 'Fırını 180°C’ye ısıt, fırına dayanıklı tek kişilik bir kâseyi hafifçe yağla.',
      },
      {
        baslik: 'Blenderdan geçir',
        aciklama:
          'Yulaf, muz, yumurta, süt, kabartma tozu, tarçın ve balı blenderda pürüzsüz bir kek hamuru kıvamına gelene dek çek.',
        sureSn: 45,
      },
      {
        baslik: 'Kâseye dök',
        aciklama: 'Hamuru kâseye aktar, damla çikolataları üstüne serp; istersen ortasına bir kaşık fıstık ezmesi göm.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Ortasına batırdığın kürdan temiz çıkana, üstü kabarıp hafif kızarana kadar pişir. 5 dakika ılıtıp kâseden ye.',
        sureSn: 1320,
      },
    ],
    pufNoktasi:
      'Muz ne kadar kahverengi benekliyse o kadar tatlı olur; bal eklemeden de tatlı gibi yemenin sırrı bu.',
  },
  {
    id: 'japon-sufle-pankek',
    baslik: 'Japon Sufle Pankek',
    altBaslik: 'Tabağa konunca titreyen, üç parmak kalınlığında bulut gibi Tokyo pankeki',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli'],
    emoji: '🥞',
    porsiyon: 2,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'zor',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 2, birim: 'adet', not: 'akı ve sarısı ayrılmış, soğuk' },
      { ad: 'süt', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'un', miktar: 30, birim: 'g' },
      { ad: 'kabartma tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'vanilin', miktar: 0.5, birim: 'paket' },
      { ad: 'toz şeker', miktar: 25, birim: 'g' },
      { ad: 'limon', miktar: 1, birim: 'çay kaşığı', not: 'suyu' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'pudra şekeri', miktar: 1, birim: 'tatlı kaşığı', not: 'servis için' },
      { ad: 'bal', miktar: 2, birim: 'yemek kaşığı', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Sarı karışımı hazırla',
        aciklama:
          'Yumurta sarılarını süt ve vanilinle çırp. Un ve kabartma tozunu eleyerek ekle, pürüzsüz ve koyu bir krema olana kadar karıştır.',
      },
      {
        baslik: 'Sert beze çırp',
        aciklama:
          'Akları limon suyuyla köpürene kadar çırp, şekeri üç seferde ekleyerek parlak ve tepesi hafif eğilen sert bir beze yap.',
        sureSn: 240,
      },
      {
        baslik: 'Bezeyi nazikçe kat',
        aciklama:
          'Bezenin üçte birini sarı karışıma iyice karıştır, kalanı spatulayla alttan üste hareketlerle, sönmesine izin vermeden kat.',
      },
      {
        baslik: 'Tavaya yüksek yığ',
        aciklama:
          'Yapışmaz tavayı en kısık ateşte ısıt, ince yağla. Karışımı kaşıkla 2 yüksek yığın halinde koy, aralarına 1 yemek kaşığı su damlatıp kapağı kapat.',
        sureSn: 300,
      },
      {
        baslik: 'Üstüne ekle ve çevir',
        aciklama:
          'Her yığına bir kaşık daha karışım ekleyip yükselt. Kapağı kapatıp 2 dakika daha pişir, spatulayla dikkatle ters çevir.',
        sureSn: 120,
      },
      {
        baslik: 'Buharda pişirmeyi bitir',
        aciklama:
          'Tavaya birkaç damla su daha ekle, kapağı kapatıp pankeklerin içi pişene kadar beklet. Pudra şekeri ve balla hemen servis et.',
        sureSn: 300,
      },
    ],
    pufNoktasi:
      'Sırrı buhar ve sabır: ateşi asla açma, kapağı kaldırıp durma. Elinde halka kalıp varsa içini yağlı kâğıtla kaplayıp kullan, pankekler dik yükselir.',
  },
  {
    id: 'kore-yumurta-ekmegi',
    baslik: 'Kore Usulü Yumurta Ekmeği',
    altBaslik: 'Seul’ün kış sokak atıştırmalığı gyeran-ppang: tatlı kek içinde bütün bir yumurta',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti'],
    emoji: '🥚',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 18,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 100, birim: 'g' },
      { ad: 'süt', miktar: 120, birim: 'ml' },
      { ad: 'yumurta', miktar: 5, birim: 'adet', not: '1’i hamura, 4’ü üstüne' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', not: 'eritilmiş' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'mozzarella', miktar: 40, birim: 'g', not: 'rendelenmiş' },
      { ad: 'maydanoz', miktar: 1, birim: 'tutam', not: 'ince kıyılmış' },
      { ad: 'karabiber', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Kek hamurunu karıştır',
        aciklama:
          'Fırını 200°C’ye ısıt. Bir yumurtayı şeker, süt ve eritilmiş tereyağıyla çırp; un, kabartma tozu ve tuzu ekleyip pürüzsüz bir hamur yap.',
      },
      {
        baslik: 'Kalıplara paylaştır',
        aciklama:
          'Dört muffin kalıbını ya da küçük oval kâseyi yağla. Hamuru kalıpların yarısına kadar doldur, üstüne biraz mozzarella serp.',
      },
      {
        baslik: 'Yumurtaları üstüne kır',
        aciklama:
          'Her kalıbın ortasına bir yumurta kır. Sarısını kürdanla bir kez del ki fırında patlamasın; karabiber ve maydanoz serp.',
      },
      {
        baslik: 'Fırınla',
        aciklama: 'Kek kabarıp kenarları kızarana, yumurta akı tamamen pişene kadar pişir. Sıcak sıcak ye.',
        sureSn: 1080,
      },
    ],
    pufNoktasi:
      'Sarısının yarı akışkan kalmasını istiyorsan son 5 dakikada üstünü folyoyla ört; kek pişmeye devam eder, yumurta fazla katılaşmaz.',
  },
  {
    id: 'mini-pankek-gevregi',
    baslik: 'Mini Pankek Gevreği',
    altBaslik: 'Kaşıkla sütün içinden yenen bozuk para boyunda yüzlerce pankek; sabır isteyen keyif',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli'],
    emoji: '🥞',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 0.75, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 15, birim: 'g', grup: 'Hamuru için', not: 'eritilmiş, tava için biraz fazlası' },
      { ad: 'vanilin', miktar: 0.5, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Servis için', not: 'soğuk' },
      { ad: 'bal', miktar: 2, birim: 'yemek kaşığı', grup: 'Servis için' },
      { ad: 'çilek', miktar: 4, birim: 'adet', grup: 'Servis için', not: 'küçük doğranmış' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru çırp',
        aciklama:
          'Yumurta, süt, şeker, vanilin ve eritilmiş tereyağını çırp. Un ve kabartma tozunu ekleyip topaksız, akışkan ama koyu bir hamur yap.',
      },
      {
        baslik: 'Sıkma torbasına doldur',
        aciklama:
          'Hamuru buzdolabı poşetine ya da sıkma torbasına doldurup ucundan 3-4 mm’lik küçük bir delik kes.',
      },
      {
        baslik: 'Minik damlalar sık',
        aciklama:
          'Yapışmaz tavayı kısık-orta ateşte ısıtıp tereyağıyla sil. Tavaya nohut büyüklüğünde, birbirine değmeyen damlalar sık.',
      },
      {
        baslik: 'Kabarcıklanınca çevir',
        aciklama:
          'Üstlerinde kabarcıklar belirince hepsini tek seferde geniş bir spatulayla çevir ya da tavayı sallayarak kaydır. 30 saniye daha pişirip al; hamur bitene kadar tekrarla.',
        sureSn: 90,
      },
      {
        baslik: 'Gevrek gibi servis et',
        aciklama: 'Pankekleri kâselere doldur, soğuk süt dök, bal gezdir ve çilekle süsleyip kaşıkla ye.',
      },
    ],
    pufNoktasi:
      'Damlaları dikey tutulan torbadan, tavaya değmeden sık; böylece hepsi yuvarlak ve aynı boyda olur, aynı anda pişer.',
  },
  // ————————————————————————————————— SALATA & YAN LEZZETLER
  {
    id: 'viral-salatalik-salatasi',
    baslik: 'Viral Salatalık Salatası',
    altBaslik: 'Kavanozda çalkalanan soya-susamlı salatalık; koca bir salatalığı tek başına bitirten trend',
    kategori: 'salata',
    koleksiyonlar: ['yeni-nesil', '15-dakika'],
    emoji: '🥒',
    porsiyon: 1,
    hazirlikDk: 8,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 140,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [5, 6, 7, 8, 9],
    malzemeler: [
      { ad: 'salatalık', miktar: 1, birim: 'adet', not: 'büyük, ince dilimlenmiş' },
      { ad: 'soya sosu', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sirke', miktar: 1, birim: 'tatlı kaşığı', not: 'pirinç ya da elma sirkesi' },
      { ad: 'susam yağı', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'susam', miktar: 1, birim: 'tatlı kaşığı', not: 'kavrulmuş' },
      { ad: 'taze soğan', miktar: 1, birim: 'dal', not: 'ince kıyılmış' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Salatalığı ince dilimle',
        aciklama:
          'Salatalığı kabuğuyla birlikte mandolin ya da keskin bıçakla 2 mm inceliğinde yuvarlak dilimle.',
      },
      {
        baslik: 'Tuzlayıp suyunu al',
        aciklama: 'Dilimleri bir tutam tuzla karıştırıp süzgeçte beklet, sonra kâğıt havluyla hafifçe bastırarak kurula.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu kavanozda karıştır',
        aciklama:
          'Soya sosu, sirke, susam yağı, şeker, sarımsak ve pul biberi kapaklı bir kavanozda şeker eriyene kadar karıştır.',
      },
      {
        baslik: 'Kapağı kapatıp çalkala',
        aciklama:
          'Salatalıkları kavanoza ekle, susam ve taze soğanı serp. Kapağı kapatıp 15-20 saniye kuvvetlice çalkala, hemen ye.',
      },
    ],
    pufNoktasi:
      'Tuzlayıp suyunu almayı atlama; salatalık suyunu salmazsa sos sulanır ve dilimler lezzeti emmez.',
  },
  {
    id: 'firinda-ezme-patates',
    baslik: 'Fırında Ezme Patates',
    altBaslik: 'Haşlanıp ezilen, fırında kenarları çatırdayan smashed potatoes; içi püre kadar yumuşak',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 50,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 1, birim: 'kg', not: 'küçük boy, kabuklu' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', not: 'eritilmiş' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ezilmiş' },
      { ad: 'parmesan', miktar: 30, birim: 'g', not: 'rendelenmiş' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri haşla',
        aciklama:
          'Patatesleri kabuklarıyla tuzlu soğuk suya koyup kaynat. Çatal kolayca batana ama dağılmayana kadar haşla, süzüp 5 dakika buharını uçur.',
        sureSn: 1200,
      },
      {
        baslik: 'Tepsiye diz ve ez',
        aciklama:
          'Fırını 220°C’ye ısıt. Tepsiye 2 yemek kaşığı zeytinyağı sür, patatesleri aralıklı diz. Bir bardağın dibiyle her birini 1,5 cm kalınlığa kadar bastır.',
      },
      {
        baslik: 'Sarımsaklı yağı sür',
        aciklama:
          'Kalan zeytinyağı, tereyağı ve sarımsağı karıştırıp patateslerin üstüne fırçala. Tuz, karabiber ve pul biber serp.',
      },
      {
        baslik: 'Çıtırlaşana kadar fırınla',
        aciklama:
          'Fırının üst rafında, kenarlar koyu altın rengi ve çıtır olana kadar pişir. Son 5 dakikada parmesanı serpip eriyene kadar fırında bırak.',
        sureSn: 1800,
      },
      {
        baslik: 'Maydanozla servis et',
        aciklama: 'Fırından alır almaz maydanoz serp, yoğurtlu sos ya da sarımsaklı mayonezle sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Haşladığın patatesi ezmeden önce buharını iyice uçur; kuru yüzey yağı emer ve fırında cips gibi çıtır bir kabuk olur.',
  },
  {
    id: 'hasselback-patates',
    baslik: 'Hasselback Patates',
    altBaslik: 'Yelpaze gibi ince dilimlenmiş, aralarına sarımsaklı tereyağı işlemiş İsveç usulü patates',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 60,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 4, birim: 'adet', not: 'orta boy, oval' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', not: 'eritilmiş' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'parmesan', miktar: 30, birim: 'g', not: 'rendelenmiş' },
      { ad: 'maydanoz', miktar: 1, birim: 'tutam', not: 'kıyılmış' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri yelpaze kes',
        aciklama:
          'Fırını 200°C’ye ısıt. Her patatesi iki tahta kaşık sapının arasına yatır; kaşıklar bıçağı durdursun diye 3 mm arayla, alta kadar inmeden dilimle.',
      },
      {
        baslik: 'Sarımsaklı yağı hazırla',
        aciklama: 'Eritilmiş tereyağı, zeytinyağı, sarımsak, kekik, tuz ve karabiberi karıştır.',
      },
      {
        baslik: 'İlk kez fırınla',
        aciklama:
          'Patatesleri tepsiye diz, yağın yarısını üzerlerine fırçala. Dilimler hafifçe açılmaya başlayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Aralara yağ işle',
        aciklama:
          'Patatesleri fırından al, kalan yağı açılan dilimlerin arasına kaşıkla gezdir ve fırına geri sür.',
      },
      {
        baslik: 'Çıtırlaşana kadar pişir',
        aciklama:
          'Dış kenarlar çıtır, içi yumuşacık olana kadar pişir. Son 5 dakikada parmesanı serp, maydanozla servis et.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Kesmeden önce patatesin altından ince bir şerit dilimle; patates tezgâhta yuvarlanmaz, dilimler de eşit derinlikte olur.',
  },
  // ————————————————————————————————— ANA YEMEKLER
  {
    id: 'kremali-domatesli-penne',
    baslik: 'Kremalı Acı Domatesli Penne',
    altBaslik: 'Ünlü “vodka pasta”nın alkolsüz hali; salçayla derinleşen pembe, kadifemsi sos',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🍝',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'makarna', miktar: 400, birim: 'g', not: 'penne' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'çok ince kıyılmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ince kıyılmış' },
      { ad: 'domates salçası', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'sirke', miktar: 1, birim: 'tatlı kaşığı', not: 'üzüm sirkesi' },
      { ad: 'krema', miktar: 200, birim: 'ml' },
      { ad: 'parmesan', miktar: 50, birim: 'g', not: 'rendelenmiş' },
      { ad: 'taze fesleğen', miktar: 1, birim: 'tutam' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Makarnayı haşla',
        aciklama:
          'Bol tuzlu kaynar suda penneyi paketteki süreden 1 dakika az haşla. Süzmeden önce 1 su bardağı makarna suyunu ayır.',
        sureSn: 600,
      },
      {
        baslik: 'Soğan ve sarımsağı yumuşat',
        aciklama:
          'Tereyağı ve zeytinyağını geniş tavada ısıt. Soğanı renk almadan yumuşayana kadar, sarımsağı ekleyip bir dakika daha çevir.',
        sureSn: 300,
      },
      {
        baslik: 'Salçayı koyulaştır',
        aciklama:
          'Salça ve pul biberi ekle, sürekli karıştırarak salça koyu kiremit rengine dönüp tavaya hafif yapışana kadar kavur. Sirkeyi döküp dibini sıyır.',
        sureSn: 240,
      },
      {
        baslik: 'Kremayı ekle',
        aciklama:
          'Kremayı ilave edip kısık ateşte karıştır; sos pembe ve kadifemsi olunca tuzunu ayarla.',
        sureSn: 120,
      },
      {
        baslik: 'Makarnayla birleştir',
        aciklama:
          'Makarnayı tavaya al, parmesanı ve birkaç kaşık makarna suyunu ekleyip sos her taneye parlak bir şekilde tutunana kadar çevir. Fesleğenle servis et.',
        sureSn: 90,
      },
    ],
    pufNoktasi:
      'Votkanın yaptığı işi, iyi kavrulmuş salça ve bir tatlı kaşığı sirke üstlenir: salçayı acele etmeden koyulaştır, sosun derinliği oradan gelir.',
  },
  {
    id: 'marry-me-tavuk',
    baslik: 'Marry Me Tavuk',
    altBaslik: 'Tadına bakan evlilik teklif eder diye ünlenen kremalı, kurutulmuş domatesli tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'misafir', 'tek-tencere'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 470,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 600, birim: 'g', not: 'ortadan yatay ikiye açılmış' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 20, birim: 'g' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ince kıyılmış' },
      { ad: 'kurutulmuş domates', miktar: 60, birim: 'g', not: 'yağda, şerit doğranmış' },
      { ad: 'krema', miktar: 200, birim: 'ml' },
      { ad: 'su', miktar: 120, birim: 'ml', not: 'sıcak ya da tavuk suyu' },
      { ad: 'parmesan', miktar: 40, birim: 'g', not: 'rendelenmiş' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'taze fesleğen', miktar: 1, birim: 'tutam' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Tavukları mühürle',
        aciklama:
          'Tavukları tuz ve karabiberle ovala. Zeytinyağını geniş tavada kızdır, tavukların her yüzünü altın rengi kabuk oluşana kadar pişirip tabağa al.',
        sureSn: 480,
      },
      {
        baslik: 'Sarımsak ve domatesi çevir',
        aciklama:
          'Aynı tavada tereyağını erit, sarımsak ve kurutulmuş domatesi ekleyip kokusu çıkana kadar bir dakika çevir.',
        sureSn: 60,
      },
      {
        baslik: 'Sosu bağla',
        aciklama:
          'Sıcak suyu dökerek tavanın dibindeki kızarmış izleri sıyır. Krema, kekik ve pul biberi ekle, parmesanı karıştırarak erit.',
        sureSn: 180,
      },
      {
        baslik: 'Tavukları sosta pişir',
        aciklama:
          'Tavukları suyuyla birlikte sosa geri koy. Kısık ateşte, sos koyulaşıp tavukların içi tamamen pişene kadar ara ara sosu üstlerine gezdir.',
        sureSn: 600,
      },
      {
        baslik: 'Fesleğenle servis et',
        aciklama: 'Üzerine taze fesleğen yaprakları serp; makarna, pilav ya da kıtır ekmekle servis et.',
      },
    ],
    pufNoktasi:
      'Kurutulmuş domatesin kavanozundaki yağdan bir kaşığı mühürleme yağına ekle; sosun o derin, güneşli tadı buradan gelir.',
  },
  {
    id: 'birria-taco',
    baslik: 'Birria Taco',
    altBaslik: 'Saatlerce pişen baharatlı dana, eriyen peynir, batırmalık et suyu; Meksika’dan viral taco',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti', 'misafir'],
    emoji: '🌮',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 210,
    zorluk: 'zor',
    kaloriPerPorsiyon: 690,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 1, birim: 'kg', grup: 'Et için', not: 'dana döş ya da incik, iri parça' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Et için', not: 'iri doğranmış' },
      { ad: 'sarımsak', miktar: 6, birim: 'diş', grup: 'Et için' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'Et için' },
      { ad: 'biber salçası', miktar: 2, birim: 'yemek kaşığı', grup: 'Et için' },
      { ad: 'isot', miktar: 1, birim: 'yemek kaşığı', grup: 'Et için' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'yemek kaşığı', grup: 'Et için' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı', grup: 'Et için' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', grup: 'Et için' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı', grup: 'Et için' },
      { ad: 'karanfil', miktar: 2, birim: 'adet', grup: 'Et için' },
      { ad: 'sirke', miktar: 2, birim: 'yemek kaşığı', grup: 'Et için', not: 'elma sirkesi' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı', grup: 'Et için' },
      { ad: 'su', miktar: 1.5, birim: 'lt', grup: 'Et için' },
      { ad: 'tortilla', miktar: 12, birim: 'adet', grup: 'Servis için', not: 'küçük boy, mısır ya da buğday' },
      { ad: 'mozzarella', miktar: 200, birim: 'g', grup: 'Servis için', not: 'rendelenmiş' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'ince kıyılmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'Servis için', not: 'ya da kişniş' },
      { ad: 'limon', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'dilimlenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Baharatlı sosu hazırla',
        aciklama:
          'Domates, sarımsak, yarım soğan, biber salçası, isot, toz biber, kimyon, kekik, tarçın, sirke ve 1 su bardağı suyu blenderda pürüzsüz bir sos haline getir.',
      },
      {
        baslik: 'Etleri mühürle',
        aciklama:
          'Etleri tuzla ovala. Kalın dipli tencerede az yağda, her yüzü koyu kahverengi olana kadar partiler halinde kızart.',
        sureSn: 600,
      },
      {
        baslik: 'Sosla ağır ateşte pişir',
        aciklama:
          'Kalan soğanı ve karanfili ekle, sosu ve kalan suyu dök. Kaynayınca kapağı kapat, et çatalla lif lif ayrılana kadar en kısık ateşte pişir.',
        sureSn: 10800,
      },
      {
        baslik: 'Eti didikle, suyu ayır',
        aciklama:
          'Etleri çıkarıp çatalla didikle. Tencerede kalan kırmızı et suyunun (consommé) üstündeki yağı kepçeyle ayrı bir kaseye al, suyu sıcak tut.',
      },
      {
        baslik: 'Tortillaları yağa batır',
        aciklama:
          'Her tortillanın bir yüzünü ayırdığın kırmızı yağa batır, yağlı yüzü alta gelecek şekilde kızgın tavaya koy.',
      },
      {
        baslik: 'Doldur, katla ve kızart',
        aciklama:
          'Tortillanın yarısına mozzarella ve et koy, ikiye katla. Her yüzü çıtır ve kırmızımsı olup peynir eriyene kadar bastırarak kızart.',
        sureSn: 240,
      },
      {
        baslik: 'Et suyuyla servis et',
        aciklama:
          'Kaselere sıcak et suyu koy, üstüne kırmızı soğan ve maydanoz serp. Tacoları limonla birlikte, et suyuna batırarak ye.',
      },
    ],
    pufNoktasi:
      'Tortillayı batırdığın o kırmızı yağ tacoya hem rengini hem çıtırlığını verir; et suyunun yağını sakın atma, ayrı kasede sakla.',
  },
  {
    id: 'smash-burger-taco',
    baslik: 'Smash Burger Taco',
    altBaslik: 'Kıymayı doğrudan tortillaya ezip tavada kızartan, burger tadında çıtır taco hilesi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', '15-dakika'],
    emoji: '🌮',
    porsiyon: 2,
    hazirlikDk: 8,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 300, birim: 'g', not: '%20 yağlı dana' },
      { ad: 'tortilla', miktar: 4, birim: 'adet', not: 'küçük boy' },
      { ad: 'cheddar peyniri', miktar: 4, birim: 'dilim' },
      { ad: 'marul', miktar: 4, birim: 'adet', not: 'yaprak, ince kıyılmış' },
      { ad: 'kornişon turşu', miktar: 3, birim: 'adet', not: 'ince dilimlenmiş' },
      { ad: 'kırmızı soğan', miktar: 0.5, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'mayonez', miktar: 3, birim: 'yemek kaşığı', grup: 'Burger sosu için' },
      { ad: 'ketçap', miktar: 1, birim: 'yemek kaşığı', grup: 'Burger sosu için' },
      { ad: 'hardal', miktar: 1, birim: 'tatlı kaşığı', grup: 'Burger sosu için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Burger sosunu karıştır',
        aciklama:
          'Mayonez, ketçap, hardal ve bir kaşık ince kıyılmış turşuyu karıştır; servise kadar buzdolabında beklet.',
      },
      {
        baslik: 'Kıymayı tortillaya ez',
        aciklama:
          'Kıymayı 4 eşit topa ayır. Her topu bir tortillanın üzerine koyup kaşığın sırtıyla kenarlara kadar ince bir tabaka halinde yay, tuz ve karabiber serp.',
      },
      {
        baslik: 'Et tarafını kızart',
        aciklama:
          'Döküm ya da kalın tavayı iyice kızdır. Tortillaları et tarafı alta gelecek şekilde koy, spatulayla bastır ve et koyu kahverengi kabuk tutana kadar pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Çevir, peyniri erit',
        aciklama:
          'Çevirip etin üstüne cheddar dilimini koy. Tortilla altı çıtırlaşıp peynir eriyene kadar pişir.',
        sureSn: 90,
      },
      {
        baslik: 'Doldur ve katla',
        aciklama: 'Üzerine marul, turşu, kırmızı soğan ve burger sosunu koy; taco gibi ikiye katlayıp sıcak ye.',
      },
    ],
    pufNoktasi:
      'Kıymayı tortillaya ince ve kenarlara kadar yay; kızgın tavada et, tortillaya yapışarak tek parça çıtır bir kabuk oluşturur.',
  },
  {
    id: 'sushi-bake',
    baslik: 'Fırında Suşi',
    altBaslik: 'Sarmadan suşi keyfi: tepside pirinç ve kremalı somon, nori yapraklarına sarılan lokmalar',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🍣',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', grup: 'Pirinç için', not: 'osmanlık ya da suşi pirinci' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', grup: 'Pirinç için' },
      { ad: 'sirke', miktar: 3, birim: 'yemek kaşığı', grup: 'Pirinç için', not: 'pirinç ya da elma sirkesi' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Pirinç için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Pirinç için' },
      { ad: 'somon', miktar: 350, birim: 'g', grup: 'Somon katı için', not: 'derisiz fileto' },
      { ad: 'krem peynir', miktar: 100, birim: 'g', grup: 'Somon katı için' },
      { ad: 'mayonez', miktar: 3, birim: 'yemek kaşığı', grup: 'Somon katı için' },
      { ad: 'acı sos', miktar: 1, birim: 'yemek kaşığı', grup: 'Somon katı için', not: 'sriracha tipi' },
      { ad: 'soya sosu', miktar: 1, birim: 'yemek kaşığı', grup: 'Somon katı için' },
      { ad: 'nori', miktar: 6, birim: 'adet', grup: 'Servis için', not: 'yaprak; 2’si ufalanmış, 4’ü dörde kesilmiş' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Servis için' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'ince çubuk' },
      { ad: 'avokado', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'dilimlenmiş' },
      { ad: 'taze soğan', miktar: 2, birim: 'dal', grup: 'Servis için', not: 'ince kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Pirinci pişir ve tatlandır',
        aciklama:
          'Pirinci suyu berraklaşana kadar yıka, ölçülü suyla kapağı kapalı kısık ateşte pişirip 10 dakika demlendir. Sirke, şeker ve tuzu karıştırıp sıcak pirince kesme hareketleriyle kat.',
        sureSn: 1200,
      },
      {
        baslik: 'Somonu pişir ve didikle',
        aciklama:
          'Fırını 200°C’ye ısıt. Somonu soya sosuyla fırçalayıp tepside 12 dakika pişir, çatalla iri parçalara ayır.',
        sureSn: 720,
      },
      {
        baslik: 'Kremalı somon karışımı yap',
        aciklama: 'Didiklenmiş somonu krem peynir, mayonezin yarısı ve acı sosun yarısıyla harmanla.',
      },
      {
        baslik: 'Tepside katları diz',
        aciklama:
          'Pirinci orta boy fırın kabına bastırarak yay, ufalanmış noriyi serp. Somon karışımını üstüne eşit şekilde dağıt.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Kalan mayonez ve acı sosu karıştırıp üstte zikzak çiz, susam serp. Üstü hafif kızarana kadar fırının üst rafında pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Nori yapraklarıyla ye',
        aciklama:
          'Taze soğan serp. Herkes bir nori karesine bir kaşık sıcak karışım, salatalık ve avokado koyup dürüm gibi sarsın.',
      },
    ],
    pufNoktasi:
      'Pirinci sirkeli karışımla sıcakken tatlandır; soğuyunca tatlandırılan pirinç sosu emmez ve tepside yapışkan değil kuru kalır.',
  },
  {
    id: 'ramen-hack',
    baslik: 'Peynirli Yumurtalı Ramen Hack',
    altBaslik: 'Hazır noodle’ı mayonezli yumurta ve eriyen cheddarla kremamsı bir kâseye çeviren hile',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', '15-dakika', 'tek-tencere'],
    emoji: '🍜',
    porsiyon: 1,
    hazirlikDk: 3,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'noodle', miktar: 1, birim: 'paket', not: 'hazır, baharat paketi ayrı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'mayonez', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'soya sosu', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'cheddar peyniri', miktar: 1, birim: 'dilim' },
      { ad: 'tereyağı', miktar: 10, birim: 'g' },
      { ad: 'taze soğan', miktar: 1, birim: 'dal', not: 'ince kıyılmış' },
      { ad: 'susam', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Kâsede sosu çırp',
        aciklama:
          'Servis kâsesinde yumurta, mayonez, sarımsak, soya sosu ve baharat paketinin yarısını çatalla iyice çırp.',
      },
      {
        baslik: 'Noodle’ı haşla',
        aciklama: 'Suyu kaynat, noodle’ı ekleyip paketteki süre kadar, telleri ayırarak pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Sıcak suyu yavaşça ekle',
        aciklama:
          'Noodle’ın kaynar suyundan kepçeyle azar azar alıp sürekli çırparak kâseye ekle; yumurta pişerek kremamsı bir çorbaya dönüşür.',
      },
      {
        baslik: 'Noodle ve peyniri koy',
        aciklama:
          'Noodle’ı kâseye aktar, tereyağı ve cheddar dilimini üstüne koyup 30 saniye bekle, eriyince karıştır.',
        sureSn: 30,
      },
      {
        baslik: 'Süsle ve ye',
        aciklama: 'Taze soğan, susam ve pul biber serpip sıcakken ye.',
      },
    ],
    pufNoktasi:
      'Suyu bir seferde boşaltırsan yumurta pıhtılaşır; ilk iki kepçeyi damla damla ekleyip çırpmak sosu ipek gibi yapar.',
  },
  // ————————————————————————————————— SOKAK LEZZETLERİ & ATIŞTIRMALIK
  {
    id: 'mozzarella-corn-dog',
    baslik: 'Kore Usulü Mozzarella Corn Dog',
    altBaslik: 'Isırınca metrelerce uzayan peynir, çıtır galeta kabuğu; Seul sokaklarının yıldızı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti'],
    emoji: '🧀',
    porsiyon: 6,
    hazirlikDk: 25,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'mozzarella', miktar: 300, birim: 'g', grup: 'İç için', not: 'blok, 6 parmak çubuk' },
      { ad: 'sosis', miktar: 3, birim: 'adet', grup: 'İç için', not: 'dana ya da hindi; sadece peynirli için atla' },
      { ad: 'un', miktar: 200, birim: 'g', grup: 'Hamuru için' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 180, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'galeta unu', miktar: 1.5, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', grup: 'Kızartmak için' },
      { ad: 'ketçap', miktar: 3, birim: 'yemek kaşığı', grup: 'Servis için' },
      { ad: 'hardal', miktar: 1, birim: 'yemek kaşığı', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Yoğun hamuru hazırla',
        aciklama:
          'Un, maya, 1 yemek kaşığı şeker ve tuzu karıştır. Yumurta ve ılık sütü ekleyip kaşıkla çırpınca uzayan, koyu ve yapışkan bir hamur yap.',
      },
      {
        baslik: 'Mayalanmaya bırak',
        aciklama: 'Kâsenin üzerini kapatıp hamur iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'Çubukları hazırla',
        aciklama:
          'Tahta şişlere mozzarella çubuklarını tak; sosis kullanıyorsan yarım sosisi alta, peyniri üste diz. Hamur mayalanırken şişleri dondurucuda tut.',
      },
      {
        baslik: 'Hamura bula, galetaya sar',
        aciklama:
          'Hamuru uzun bir bardağa aktar. Şişleri hamura daldırıp çevirerek her yanını kapla, sonra galeta ununda bastırarak yuvarla.',
      },
      {
        baslik: 'Kızart',
        aciklama:
          'Yağı 170°C’ye ısıt. Çubukları ikişer ikişer, sürekli çevirerek her yanı koyu altın rengi olana kadar kızart, kâğıt havluya al.',
        sureSn: 240,
      },
      {
        baslik: 'Şekerle ve servis et',
        aciklama:
          'Sıcakken kalan şekerde hafifçe yuvarla, üstüne ketçap ve hardal çiz. Peynir uzarken hemen ye.',
      },
    ],
    pufNoktasi:
      'Peyniri dondurucuda soğutmak şart; soğuk peynir hamur kızarana kadar erir ama dışarı taşmaz.',
  },
  {
    id: 'mozzarella-cubuklari',
    baslik: 'Mozzarella Çubukları',
    altBaslik: 'Çift kat galetalı, dışı çıtır içi uzayan peynir çubukları; maç gecelerinin vazgeçilmezi',
    kategori: 'zeytinyagli',
    koleksiyonlar: ['yeni-nesil', 'misafir', 'airfryer'],
    emoji: '🧀',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'mozzarella', miktar: 250, birim: 'g', not: 'blok, 1,5 cm kalın çubuklar' },
      { ad: 'un', miktar: 50, birim: 'g' },
      { ad: 'yumurta', miktar: 2, birim: 'adet' },
      { ad: 'galeta unu', miktar: 1, birim: 'su bardağı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'sarımsak tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'ayçiçek yağı', miktar: 500, birim: 'ml', not: 'kızartmak için' },
      { ad: 'ketçap', miktar: 4, birim: 'yemek kaşığı', not: 'ya da domates sos, servis için' },
    ],
    adimlar: [
      {
        baslik: 'Üç kâse hazırla',
        aciklama:
          'Bir kâseye un, birine tuzla çırpılmış yumurta, üçüncüsüne kekik ve sarımsak tozuyla karıştırılmış galeta unu koy.',
      },
      {
        baslik: 'Çift kat kapla',
        aciklama:
          'Çubukları sırayla una, yumurtaya ve galetaya bula; ardından yeniden yumurta ve galetadan geçirerek ikinci katı oluştur.',
      },
      {
        baslik: 'Dondurucuda dinlendir',
        aciklama: 'Çubukları tepsiye aralıklı dizip dondurucuda sertleşene kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kızart ya da airfryer’a at',
        aciklama:
          'Yağı 180°C’ye ısıtıp çubukları altın rengi olana kadar 1-2 dakika kızart. Airfryer’da yapacaksan üstlerine yağ püskürtüp 200°C’de 6-7 dakika pişir.',
        sureSn: 120,
      },
      {
        baslik: 'Sosla servis et',
        aciklama: 'Kâğıt havluda bir dakika süzdürüp ketçap ya da domates sosla sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Çift kat kaplama ve dondurucu molası, peynirin kızartırken kabuğu patlatıp dışarı akmasını önleyen iki altın kuraldır.',
  },
  {
    id: 'makarna-cipsi',
    baslik: 'Makarna Cipsi',
    altBaslik: 'Haşlanıp airfryer’da çıtırlaşan parmesanlı makarna; videolarda “bu nasıl cips” dedirten',
    kategori: 'zeytinyagli',
    koleksiyonlar: ['yeni-nesil', 'airfryer', 'misafir'],
    emoji: '🥨',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 22,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'makarna', miktar: 250, birim: 'g', not: 'burgu, kelebek ya da penne' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'parmesan', miktar: 40, birim: 'g', not: 'ince rendelenmiş' },
      { ad: 'sarımsak tozu', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kekik', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ketçap', miktar: 3, birim: 'yemek kaşığı', not: 'ya da yoğurtlu sos, batırmak için' },
    ],
    adimlar: [
      {
        baslik: 'Makarnayı tam haşla',
        aciklama:
          'Makarnayı tuzlu kaynar suda paketteki sürenin tamamı kadar haşla; al dente bırakırsan fırında sertleşir, çıtırlaşmaz.',
        sureSn: 600,
      },
      {
        baslik: 'Süzüp kurut',
        aciklama: 'İyice süzüp temiz bir bezin üzerine yay, yüzeyindeki suyu 2-3 dakika uçur.',
        sureSn: 150,
      },
      {
        baslik: 'Baharatla harmanla',
        aciklama:
          'Makarnayı zeytinyağı, parmesan, sarımsak tozu, toz biber ve kekikle her tanesi kaplanana kadar karıştır.',
      },
      {
        baslik: 'Airfryer’da çıtırlaştır',
        aciklama:
          'Airfryer sepetine tek kat yay. 200°C’de, 4 dakikada bir sepeti sallayarak altın rengi ve kıtır olana kadar pişir. Fırında 210°C’de 18-20 dakika sürer.',
        sureSn: 720,
      },
      {
        baslik: 'Soğuyunca servis et',
        aciklama: 'Birkaç dakika soğuyunca daha da çıtırlaşır; sosla birlikte atıştırmalık olarak sun.',
      },
    ],
    pufNoktasi:
      'Sepeti doldurma, iki seferde pişir: üst üste binen makarnalar buharlanır ve çıtır yerine sakızımsı kalır.',
  },
  {
    id: 'ayvalik-tostu',
    baslik: 'Ayvalık Tostu',
    altBaslik: 'Kaşar, sucuk, turşu ve sosların uzun ekmekte buluştuğu Ege’nin efsane tostu',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti'],
    emoji: '🥪',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 8,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 720,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'sandviç ekmeği', miktar: 2, birim: 'adet', not: 'uzun, Ayvalık tost ekmeği varsa o' },
      { ad: 'kaşar peyniri', miktar: 150, birim: 'g', not: 'rendelenmiş' },
      { ad: 'sucuk', miktar: 12, birim: 'dilim', not: 'ince' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'ince dilimlenmiş' },
      { ad: 'kornişon turşu', miktar: 4, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'mayonez', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'ketçap', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 15, birim: 'g', not: 'yumuşak' },
      { ad: 'pul biber', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Sucukları hafif pişir',
        aciklama: 'Sucuk dilimlerini yağsız tavada yağını salana kadar kısa süre çevir, kâğıt havluya al.',
        sureSn: 90,
      },
      {
        baslik: 'Ekmekleri aç ve kaşarla',
        aciklama:
          'Ekmekleri boydan ikiye aç. Alt yarılara kaşarın yarısını yay, üzerine sucuk dilimlerini diz.',
      },
      {
        baslik: 'Kat kat doldur',
        aciklama:
          'Sucukların üstüne domates ve turşuyu yerleştir, pul biber serp. Kalan kaşarı en üste yayıp üst ekmekle kapat.',
      },
      {
        baslik: 'Tost makinesinde bas',
        aciklama:
          'Ekmeklerin dış yüzlerine tereyağı sür. Tost makinesinde ekmek çıtır ve altın rengi, kaşar tamamen eriyene kadar bas.',
        sureSn: 300,
      },
      {
        baslik: 'Sosları sürüp kes',
        aciklama:
          'Tostu hafifçe aralayıp içine mayonez ve ketçap gezdir ya da üstüne sür. Çaprazlama kesip sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Kaşarı hem en alta hem en üste koy; eriyince malzemeleri iki yandan kilitler ve tost dilimlenince dağılmaz.',
  },
  {
    id: 'patso',
    baslik: 'Patso',
    altBaslik: 'Zonguldak’ın efsanesi: ekmek arasında patates kızartması, sosis ve bol sos',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti'],
    emoji: '🍟',
    porsiyon: 2,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 780,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'büyük, parmak doğranmış' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', not: 'kızartmak için' },
      { ad: 'sosis', miktar: 2, birim: 'adet', not: 'dana, ince halka doğranmış' },
      { ad: 'sandviç ekmeği', miktar: 2, birim: 'adet', not: 'ya da yarım ekmek' },
      { ad: 'ketçap', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'mayonez', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kornişon turşu', miktar: 2, birim: 'adet', not: 'isteğe bağlı, dilimlenmiş' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri ıslat',
        aciklama:
          'Parmak doğranmış patatesleri soğuk suda beklet, nişastası gidince süzüp kâğıt havluyla iyice kurula.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'İki aşamada kızart',
        aciklama:
          'Patatesleri 160°C yağda renk almadan yumuşayana kadar kızartıp çıkar. Yağı 180°C’ye çıkarıp ikinci kez, altın rengi ve çıtır olana kadar kızart, tuzla.',
        sureSn: 600,
      },
      {
        baslik: 'Sosisleri kızart',
        aciklama: 'Sosis halkalarını aynı yağda ya da tavada kenarları kıvrılıp kızarana kadar çevir.',
        sureSn: 120,
      },
      {
        baslik: 'Ekmeği hazırla',
        aciklama:
          'Ekmekleri bir yanı bağlı kalacak şekilde boydan aç, içini hafifçe oy. İç yüzlere ketçap ve mayonez sür.',
      },
      {
        baslik: 'Doldur ve hemen ye',
        aciklama:
          'Sıcak patatesleri ve sosisleri ekmeğe tıka basa doldur, istersen turşu ekle, üstüne bir tur daha sos gezdir. Kâğıda sarıp sıcakken ye.',
      },
    ],
    pufNoktasi:
      'Patatesi çift kızartmak, ekmeğe girip sosla buluştuğunda bile çıtırlığını korumasını sağlar; tek kızartılan patates hemen pörsür.',
  },
];

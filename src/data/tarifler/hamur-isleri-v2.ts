import type { Tarif } from '@/types/tarif';

// v2 hamur işleri genişletmesi — evde en çok yapılan gözleme, börek, poğaça ve pideler;
// mayalı ekmekler (ekşi maya dahil), yöresel hamurlar ve dünyadan sevilen klasikler
// (kruvasan, naan, pretzel, haçapuri...). Mayalanma adımları zamanlayıcılı bekleme adımıdır.
export const HAMUR_ISLERI_V2: Tarif[] = [
  // ————————————————————————————————— GÖZLEMELER
  {
    id: 'peynirli-gozleme',
    baslik: 'Peynirli Gözleme',
    altBaslik: 'İncecik açılmış hamurda maydanozlu beyaz peynir; tereyağıyla parlayan köy kahvaltısı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'sokak-lezzeti'],
    emoji: '🫓',
    porsiyon: 4,
    hazirlikDk: 40,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'beyaz peynir', miktar: 250, birim: 'g', grup: 'İçi için', not: 'ufalanmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İçi için', not: 'ince kıyılmış' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Üzeri için', not: 'eritilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Unu, tuzu, yağı ve ılık suyu bir kapta birleştir. Kulak memesi yumuşaklığında, ele yapışmayan bir hamur olana dek 5-6 dakika yoğur.',
        sureSn: 360,
      },
      {
        baslik: 'Hamuru dinlendir',
        aciklama:
          'Hamuru 4 eşit beze ayır, üzerlerini nemli bezle örtüp dinlendir. Gluten gevşedikçe hamur yırtılmadan incecik açılır.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı hazırla',
        aciklama: 'Beyaz peyniri çatalla ufala, kıyılmış maydanozla karıştır. Peynir çok tuzluysa tuz ekleme.',
      },
      {
        baslik: 'Bezeleri ince aç',
        aciklama:
          'Unlanmış tezgâhta her bezeyi oklavayla yaklaşık 40 cm çapında, arkası görünecek kadar ince aç.',
      },
      {
        baslik: 'Doldur ve katla',
        aciklama:
          'Peynirli harcı hamurun ortasına yay. Dört kenarı ortaya doğru katlayıp zarf şekli ver, kenarlara hafifçe bastırarak kapat.',
      },
      {
        baslik: 'Tavada iki yüzünü pişir',
        aciklama:
          'Geniş tavayı ya da sacı yağsız iyice ısıt. Gözlemeyi orta ateşte her iki yüzü kahverengi benekler alana dek 3-4 dakika pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Tereyağı sür',
        aciklama: 'Tavadan alır almaz üstüne eritilmiş tereyağı sür, dörde kesip sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Pişmiş gözlemeleri üst üste koyup temiz bir bezle ört; kendi buharında yumuşar ve kenarları kâğıt gibi kırılmaz.',
  },
  {
    id: 'patatesli-gozleme',
    baslik: 'Patatesli Gözleme',
    altBaslik: 'Kimyon ve pul biberle tatlanan patates harcı; çayın yanında doyuran sıcak dilimler',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'sokak-lezzeti'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 40,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'patates', miktar: 4, birim: 'adet', grup: 'İçi için', not: 'orta boy' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'ince doğranmış' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı', grup: 'İçi için' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İçi için', not: 'kıyılmış' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', not: 'yarısı harç, yarısı üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve dinlendir',
        aciklama:
          'Un, tuzun yarısı, yağ ve ılık suyu yumuşak bir hamur olana dek yoğur. 4 bezeye ayırıp nemli bezle örterek dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Patatesleri haşla',
        aciklama: 'Patatesleri kabuklarıyla, bıçak rahatça batana kadar haşla. Sıcakken soyup çatalla ez.',
        sureSn: 1200,
      },
      {
        baslik: 'Soğanı tereyağında kavur',
        aciklama:
          'Tereyağının yarısında soğanı pembeleşene kadar kavur. Ezilmiş patatese ekle; baharatları, kalan tuzu ve maydanozu katıp karıştır.',
        sureSn: 300,
      },
      {
        baslik: 'Bezeleri aç ve doldur',
        aciklama:
          'Her bezeyi ince aç, harcın dörtte birini yarısına yay. Diğer yarıyı üzerine kapatıp yarım ay şekli ver, kenarlarını bastır.',
      },
      {
        baslik: 'Tavada pişir',
        aciklama:
          'Kızgın, yağsız tavada orta ateşte her yüzünü 3-4 dakika, benekler oluşana kadar pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Yağla ve servis et',
        aciklama: 'Kalan tereyağını eritip sıcak gözlemelerin üstüne sür, dilimleyip ayranla servis et.',
      },
    ],
    pufNoktasi:
      'Patatesi ezdikten sonra 5 dakika açıkta buharını attır; nemli harç hamuru ıslatır ve tavada yırtılmasına yol açar.',
  },
  {
    id: 'ispanakli-peynirli-gozleme',
    baslik: 'Ispanaklı Peynirli Gözleme',
    altBaslik: 'Kış ıspanağı ile tuzlu beyaz peynirin klasik ikilisi, sac tadında tavada',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'sokak-lezzeti'],
    emoji: '🥬',
    porsiyon: 4,
    hazirlikDk: 45,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2, 3, 4],
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı', not: '2 kaşığı hamura' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ıspanak', miktar: 400, birim: 'g', grup: 'İçi için', not: 'yıkanıp ince kıyılmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'ince doğranmış' },
      { ad: 'beyaz peynir', miktar: 200, birim: 'g', grup: 'İçi için', not: 'ufalanmış' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Üzeri için', not: 'eritilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru hazırla ve dinlendir',
        aciklama:
          'Un, tuz, 2 kaşık yağ ve ılık suyu yumuşak bir hamur olana dek yoğur. 4 bezeye bölüp nemli bezle örterek dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Ispanağı söndür',
        aciklama:
          'Kalan yağda soğanı 2 dakika çevir, ıspanağı ekleyip yalnızca sönene kadar karıştır. Süzgece alıp suyunu kaşıkla bastırarak iyice akıt.',
        sureSn: 240,
      },
      {
        baslik: 'Peynirle karıştır',
        aciklama: 'Soğuyan ıspanağı ufalanmış beyaz peynir ve pul biberle karıştır.',
      },
      {
        baslik: 'Aç, doldur, kapat',
        aciklama:
          'Bezeleri incecik aç. Harcı ortaya yay, kenarları ortaya katlayarak kare zarf şekli ver.',
      },
      {
        baslik: 'Tavada çıtırlat',
        aciklama: 'Kızgın, yağsız tavada orta ateşte her yüzünü 3-4 dakika benek benek pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Tereyağıyla servis et',
        aciklama: 'Sıcakken tereyağı sür, dilimleyip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Ispanağın suyunu sıkmak şart: çiğ ıspanak koyarsan tavada su salar, hamurun içi hamur gibi kalır.',
  },
  // ————————————————————————————————— BÖREKLER
  {
    id: 'talas-boregi',
    baslik: 'Kıymalı Talaş Böreği',
    altBaslik: 'Pul pul açılan milföy içinde sebzeli kıyma; davet sofralarının şık böreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥮',
    porsiyon: 6,
    hazirlikDk: 25,
    pisirmeDk: 45,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'milföy hamuru', miktar: 12, birim: 'adet', not: 'kare, buzluktan 15 dk önce çıkarılmış' },
      { ad: 'kıyma', miktar: 300, birim: 'g', grup: 'İçi için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'patates', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük küp' },
      { ad: 'havuç', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük küp' },
      { ad: 'bezelye', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'su', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için', not: 'sıcak' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Üzeri için', not: 'sarısı' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Kıymayı kavur',
        aciklama:
          'Yağı tavada ısıt, soğanı yumuşat. Kıymayı ekleyip suyunu salıp tekrar çekene kadar yüksek ateşte kavur.',
        sureSn: 480,
      },
      {
        baslik: 'Sebzeleri pişir',
        aciklama:
          'Salçayı ekleyip kokusu çıkana dek çevir. Patates, havuç, bezelye, tuz, karabiber ve sıcak suyu ilave et; sebzeler yumuşayıp su çekilene kadar kapağı kapalı pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Harcı soğut',
        aciklama: 'İç harcı geniş bir tabağa yayıp tamamen soğut. Sıcak harç milföyün yağını eritir, katlar kabarmaz.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Milföyleri doldur',
        aciklama:
          'Her milföy karenin ortasına bir yemek kaşığı harç koy. Dört köşeyi ortada birleştirip bohça yap, kenarları bastırarak kapat.',
      },
      {
        baslik: 'Yumurta sür, susam serp',
        aciklama:
          'Böreklerin ağzı alta gelecek şekilde yağlı kâğıtlı tepsiye aralıklı diz. Üstlerine yumurta sarısı sürüp susam serp.',
      },
      {
        baslik: 'Fırında kabart',
        aciklama:
          'Önceden 200°C ısıtılmış fırında katlar ayrılıp üstü altın rengi olana kadar pişir. Ilık servis et.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Fırının ilk 15 dakikası kapağı açma; milföyün katları buharla kabarır, erken açılan kapak börekleri söndürür.',
  },
  {
    id: 'kurt-boregi',
    baslik: 'Kat Kat Kürt Böreği',
    altBaslik: 'Tereyağıyla katlanıp burulan hamurdan tavada pul pul açılan sade kahvaltı böreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101'],
    emoji: '🥐',
    porsiyon: 6,
    hazirlikDk: 50,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 4, birim: 'su bardağı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tereyağı', miktar: 80, birim: 'g', grup: 'Katlar için', not: 'eritilmiş' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'çay bardağı', grup: 'Katlar için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Un, maya, şeker, tuz ve ılık suyu yumuşak, hafif yapışkan bir hamur olana dek yoğur. Üstünü örtüp kabarmaya bırak.',
        sureSn: 2400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yağ karışımını hazırla',
        aciklama: 'Eritilmiş tereyağı ile ayçiçek yağını karıştır. Bu karışım katların ayrılmasını sağlayacak.',
      },
      {
        baslik: 'Bezeleri ince aç ve yağla',
        aciklama:
          'Hamuru 6 bezeye böl. Yağlanmış tezgâhta her bezeyi elinle ya da oklavayla ince aç, yüzeyine bolca yağ karışımı sür.',
      },
      {
        baslik: 'Akordeon katla ve bur',
        aciklama:
          'Hamuru bir uçtan akordeon gibi kıvırarak şerit haline getir. Şeridi hafifçe burup salyangoz gibi kendi etrafına sar, ucunu alta sıkıştır.',
      },
      {
        baslik: 'Salyangozları dinlendir',
        aciklama: 'Sarılı bezelerin üstünü örtüp dinlendir; bu sürede hamur gevşer ve tekrar açılmaya hazır olur.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Elle bastırarak yay',
        aciklama: 'Her salyangozu yağlı avuç içiyle bastırarak tava büyüklüğünde, 1 cm kalınlıkta yuvarlak yay.',
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Az yağlı tavada orta-kısık ateşte, kapağı kapalı her yüzünü 4-5 dakika pişir. Tavadan alırken kenarlardan sıkıştırıp katları aç.',
        sureSn: 540,
      },
    ],
    pufNoktasi:
      'Pişen böreği iki elinle kenarlarından içe doğru bastır; içteki katlar kabarıp ayrılır, pul pul görüntü buradan gelir.',
  },
  {
    id: 'arnavut-boregi',
    baslik: 'Arnavut Böreği',
    altBaslik: 'El açması incecik yufkaların bol tereyağıyla kat kat dizildiği Balkan usulü peynirli börek',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥧',
    porsiyon: 8,
    hazirlikDk: 60,
    pisirmeDk: 45,
    zorluk: 'zor',
    kaloriPerPorsiyon: 470,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1.25, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 150, birim: 'g', grup: 'Katlar için', not: 'eritilmiş' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'çay bardağı', grup: 'Katlar için' },
      { ad: 'beyaz peynir', miktar: 300, birim: 'g', grup: 'İçi için', not: 'ufalanmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İçi için', not: 'kıyılmış' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Sosu için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Sosu için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve dinlendir',
        aciklama:
          'Un, tuz, sirke ve ılık suyu pürüzsüz, yumuşak bir hamur olana dek 8-10 dakika yoğur. 8 bezeye ayırıp yağlayarak örtülü dinlendir.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yağı ve içi hazırla',
        aciklama:
          'Tereyağını ayçiçek yağıyla birlikte erit. Peyniri maydanozla karıştır; yumurta ile sütü ayrı bir kapta çırp.',
      },
      {
        baslik: 'Bezeleri incecik aç',
        aciklama:
          'Bezeleri oklavayla tepsi büyüklüğünde, ışık geçirecek kadar ince aç. Yırtıklar dert değil, katların arasında kaybolur.',
      },
      {
        baslik: 'Kat kat diz',
        aciklama:
          'Yağlı tepsiye ilk yufkayı ser, bolca yağ sür. Sonraki yufkaları yağlayarak hafif buruşturup üst üste koy; dördüncü kattan sonra peynirli içi yay, kalan yufkaları aynı şekilde diz.',
      },
      {
        baslik: 'Dilimle ve sosu dök',
        aciklama:
          'Böreği bıçakla kare dilimlere kes. Yumurtalı sütü üstüne ve dilim aralarına gezdir, kalan yağı en üste sür.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Önceden 190°C ısıtılmış fırında üstü koyu altın rengi, altı çıtır olana kadar pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Örterek dinlendir',
        aciklama: 'Fırından çıkınca üstüne temiz bir bez ört; 10 dakika dinlenince katlar yumuşar, dilimler dağılmaz.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Hamura giren bir kaşık sirke glutenin esnekliğini artırır; yufkalar oklavada daha ince açılır ve kolay yırtılmaz.',
  },
  {
    id: 'pirasali-borek',
    baslik: 'Pırasalı Börek',
    altBaslik: 'Tatlımsı kış pırasası ve havuçla hazırlanan, sütlü sosuyla yumuşacık tepsi böreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101'],
    emoji: '🥬',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 45,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'yufka', miktar: 3, birim: 'adet' },
      { ad: 'pırasa', miktar: 3, birim: 'adet', grup: 'İçi için', not: 'ince halka doğranmış' },
      { ad: 'havuç', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'beyaz peynir', miktar: 100, birim: 'g', grup: 'İçi için', not: 'ufalanmış, isteğe bağlı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Sosu için' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Sosu için', not: '1 sarısı üzerine ayrılacak' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'çay bardağı', grup: 'Sosu için' },
      { ad: 'çörek otu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Pırasayı kavur',
        aciklama:
          'Zeytinyağında pırasa ve havucu orta ateşte, pırasalar sönüp tatlanana kadar kavur. Tuz ve baharatları ekleyip ocaktan al.',
        sureSn: 600,
      },
      {
        baslik: 'Harcı ılıt',
        aciklama: 'Harcı ılımaya bırak, istersen peyniri karıştır.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu çırp',
        aciklama: 'Süt, 1 yumurta, 1 yumurta akı ve ayçiçek yağını çırp. Sarıyı üzeri için ayır.',
      },
      {
        baslik: 'Yufkaları sosla',
        aciklama:
          'Yağlanmış tepsiye ilk yufkayı taşırarak ser, sos sür. İkinci yufkayı parçalara bölerek sosa bulayıp buruşturarak üste yerleştir.',
      },
      {
        baslik: 'İçi yay ve kapat',
        aciklama:
          'Pırasalı harcı eşitçe yay. Üçüncü yufkayı soslayarak kapat, taşan kenarları üste katla. Kalan sosu yüzeye dök.',
      },
      {
        baslik: 'Dilimle ve dinlendir',
        aciklama: 'Böreği dilimle, üstüne yumurta sarısı sürüp çörek otu serp. Sosu çekmesi için bekle.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden 180°C ısıtılmış fırında üstü kızarana kadar pişir.',
        sureSn: 2400,
      },
    ],
    pufNoktasi:
      'Pırasanın halkaları arasına toprak dolar: doğradıktan sonra bol suda yıka ve süzdür, kumlu börek tüm emeği boşa çıkarır.',
  },
  {
    id: 'kiymali-rulo-borek',
    baslik: 'Kıymalı Rulo Börek',
    altBaslik: 'Sosa bulanmış yufkalarla sarılan salyangoz rulolar; dışı çıtır, içi sulu kıymalı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🌀',
    porsiyon: 8,
    hazirlikDk: 35,
    pisirmeDk: 40,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yufka', miktar: 3, birim: 'adet' },
      { ad: 'kıyma', miktar: 300, birim: 'g', grup: 'İçi için' },
      { ad: 'soğan', miktar: 2, birim: 'adet', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'tatlı kaşığı', grup: 'İçi için' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İçi için', not: 'kıyılmış' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Sosu için' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'çay bardağı', grup: 'Sosu için' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Sosu için', not: '1 sarısı üzerine' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Kıymalı harcı pişir',
        aciklama:
          'Kıymayı yağsız tavada suyunu çekene kadar kavur. Soğanı ekleyip yumuşat, salça ve baharatları kat. Ocaktan alıp maydanozu karıştır.',
        sureSn: 720,
      },
      {
        baslik: 'Harcı soğut',
        aciklama: 'Harcı tamamen soğumaya bırak; ılık harç yufkayı yumuşatıp sararken yırtar.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama: 'Süt, yağ, 1 tam yumurta ve 1 yumurta akını çırp.',
      },
      {
        baslik: 'Yufkaları sar',
        aciklama:
          'Her yufkayı 4 üçgene kes. Üçgenlere fırçayla sos sür, geniş kenara bir sıra harç dizip ince uca doğru sıkıca rulo yap.',
      },
      {
        baslik: 'Salyangoz yap',
        aciklama:
          'Ruloları kendi etrafında kıvırarak gül şekli ver ve yağlı kâğıtlı tepsiye aralıklı diz. Üzerlerine sarı sürüp susam serp.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama: 'Önceden 190°C ısıtılmış fırında altı ve üstü kızarana kadar pişir.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Ruloyu sararken uçları içe kıvırma; tek yönde sıkı sarmak, kıvrılırken çatlamayan pürüzsüz bir salyangoz verir.',
  },
  // ————————————————————————————————— POĞAÇALAR
  {
    id: 'zeytinli-pogaca',
    baslik: 'Zeytinli Poğaça',
    altBaslik: 'Mayasız, yoğurtlu, ağızda dağılan hamur; içinde kekikli siyah zeytin',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🫒',
    porsiyon: 16,
    hazirlikDk: 25,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 190,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3.5, birim: 'su bardağı', not: 'aldığı kadar' },
      { ad: 'yoğurt', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', not: 'oda sıcaklığında' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', not: 'akı hamura, sarısı üzerine' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'zeytin', miktar: 1, birim: 'su bardağı', grup: 'İçi için', not: 'siyah, çekirdeksiz, doğranmış' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'çörek otu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Zeytinleri hazırla',
        aciklama:
          'Doğranmış zeytinleri kâğıt havluyla kurula, kekik ve pul biberle karıştır. Çok tuzluysa 10 dakika suda bekletip süzebilirsin.',
      },
      {
        baslik: 'Sıvıları karıştır',
        aciklama: 'Yoğurt, ayçiçek yağı, yumuşak tereyağı, yumurta akı ve tuzu bir kapta çırpma teliyle birleştir.',
      },
      {
        baslik: 'Hamuru topla',
        aciklama:
          'Kabartma tozunu unla karıştırıp azar azar ekle. Ele yapışmayan, yağlı ve yumuşak bir hamur olunca dur; fazla yoğurma.',
      },
      {
        baslik: 'Şekil ver',
        aciklama:
          'Ceviz büyüklüğünde parçalar kopar, avucunda yassılaştır. Ortasına zeytinli harçtan koy, ikiye katlayıp kenarını bastırarak kapat.',
      },
      {
        baslik: 'Sarı sür, çörek otu serp',
        aciklama: 'Poğaçaları yağlı kâğıtlı tepsiye diz, yumurta sarısını sürüp çörek otu serp.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden 180°C ısıtılmış fırında üstleri altın rengi olana kadar pişir.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Kabartma tozlu hamur bekletilmez ve fazla yoğrulmaz; un tam ele yapışmayı kestiği anda şekillendirmeye başla, poğaça kumlu ve yumuşak kalır.',
  },
  {
    id: 'patatesli-pogaca',
    baslik: 'Mayalı Patatesli Poğaça',
    altBaslik: 'Pamuk gibi mayalı hamurun içinde baharatlı patates; pastane poğaçası evde',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'meal-prep'],
    emoji: '🥯',
    porsiyon: 16,
    hazirlikDk: 30,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 200,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 4, birim: 'su bardağı', not: 'aldığı kadar' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', not: 'ılık' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'yoğurt', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', not: 'akı hamura, sarısı üzerine' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', not: '10 g' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'patates', miktar: 3, birim: 'adet', grup: 'İçi için', not: 'haşlanıp ezilmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İçi için', not: 'kıyılmış' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Mayayı aktifleştir',
        aciklama: 'Ilık süte maya ve şekeri ekleyip karıştır, üstü köpürene kadar beklet.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Mayalı süte yağ, yoğurt, yumurta akı ve tuzu ekle. Unu azar azar katarak ele hafif yapışan yumuşak bir hamur yoğur.',
        sureSn: 420,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Kabın üstünü streçle kapatıp ılık bir yerde hacmi iki katına çıkana kadar beklet.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'Patatesli içi hazırla',
        aciklama:
          'Soğanı az yağda pembeleştir, ezilmiş patatese ekle. Baharatlar, bir tutam tuz ve maydanozla karıştırıp soğut.',
        sureSn: 300,
      },
      {
        baslik: 'Doldur ve şekil ver',
        aciklama:
          'Hamurdan mandalina büyüklüğünde bezeler kopar. Avucunda açıp patatesli içten koy, kenarları toplayıp yuvarla; kapanan kısım alta gelecek şekilde diz.',
      },
      {
        baslik: 'İkinci kez mayala',
        aciklama: 'Üzerlerine sarı sürüp susam serp, tepside örtülü olarak biraz kabarmaya bırak.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden 180°C ısıtılmış fırında üstleri kızarana kadar pişir. Çıkınca bezle örterek yumuşat.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Fırından çıkan poğaçaları sıcakken bir bezle örtüp 10 dakika beklet; buhar içeride kalır, ertesi gün bile yumuşacık olur.',
  },
  // ————————————————————————————————— PİDELER
  {
    id: 'ramazan-pidesi',
    baslik: 'Ramazan Pidesi',
    altBaslik: 'Yumurtalı yoğurt sosu ve baklava desenli yüzüyle iftar sofrasının ilk ışıltısı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['ramazan', '101'],
    emoji: '🫓',
    porsiyon: 8,
    hazirlikDk: 25,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 270,
    beslenmeEtiketleri: ['vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g' },
      { ad: 'su', miktar: 1.75, birim: 'su bardağı', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', not: '10 g' },
      { ad: 'toz şeker', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Sosu için', not: 'sarısı' },
      { ad: 'su', miktar: 1, birim: 'yemek kaşığı', grup: 'Sosu için' },
      { ad: 'un', miktar: 1, birim: 'çay kaşığı', grup: 'Sosu için' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
      { ad: 'çörek otu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Cıvık hamuru yoğur',
        aciklama:
          'Un, maya, şeker ve ılık suyu karıştır, 5 dakika yoğurduktan sonra tuz ve zeytinyağını ekleyip 5 dakika daha yoğur. Hamur ele yapışacak kadar yumuşak olmalı.',
        sureSn: 600,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Yağlanmış kapta üstü örtülü olarak hacmi iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'İkiye böl ve dinlendir',
        aciklama:
          'Hamuru unlu tezgâhta söndürmeden ikiye ayır, yuvarla. Örtüp kısa süre dinlendir; bu sırada fırını 240°C’ye ısıt.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama: 'Yumurta sarısını su ve unla pürüzsüz olana kadar çırp.',
      },
      {
        baslik: 'Desen ver',
        aciklama:
          'Bezeleri yağlı kâğıtlı tepside elle yuvarlak ya da oval yay. Sosu sür, ıslak parmak uçlarıyla kenardan 2 cm içeride bir çerçeve çiz, ortaya çapraz çizgilerle baklava deseni yap.',
      },
      {
        baslik: 'Susam serp ve pişir',
        aciklama: 'Susam ve çörek otu serp. Fırının alt-orta rafında üstü kızarana kadar pişir.',
        sureSn: 960,
      },
      {
        baslik: 'Bezle ört',
        aciklama: 'Fırından çıkan pideyi hemen temiz bir bezle ört; kabuğu yumuşar, içi nemli kalır.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Desen verirken parmaklarını hamurun dibine kadar bastır; çukurlar fırında kapanmaz ve pide o tanıdık kabarık-çukur görüntüsünü alır.',
  },
  {
    id: 'kusbasili-pide',
    baslik: 'Kuşbaşılı Pide',
    altBaslik: 'Tereyağında sotelenmiş kuşbaşı et, domates ve biberle kayık pide; fırın tadında',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir', 'sokak-lezzeti'],
    emoji: '🥖',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 620,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'süt', miktar: 0.25, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'kuşbaşı et', miktar: 400, birim: 'g', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'İçi için', not: 'kabuğu soyulup küp doğranmış' },
      { ad: 'sivri biber', miktar: 3, birim: 'adet', grup: 'İçi için', not: 'halka doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', not: 'yarısı harç, yarısı üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve mayala',
        aciklama:
          'Hamur malzemelerini yumuşak bir hamur olana dek yoğur. Üstünü örtüp ılık yerde iki katına çıkana kadar beklet.',
        sureSn: 3000,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kuşbaşıyı sotele',
        aciklama:
          'Tereyağının yarısını kızgın tavada erit. Eti yüksek ateşte suyunu salıp çekene kadar çevir, soğanı ekleyip 3 dakika daha kavur.',
        sureSn: 720,
      },
      {
        baslik: 'Domates ve biberi ekle',
        aciklama:
          'Domates, biber, tuz ve karabiberi ekleyip domatesin suyu çekilene kadar pişir. Harç sulu kalmamalı; ocaktan alıp ılıt.',
        sureSn: 420,
      },
      {
        baslik: 'Pideleri aç',
        aciklama:
          'Fırını 250°C’ye ısıt. Hamuru 4 bezeye böl, her birini 35x15 cm oval aç. İçi ortaya yay, uzun kenarları içe katlayıp uçları burarak kayık şekli ver.',
      },
      {
        baslik: 'Yüksek ısıda pişir',
        aciklama:
          'Pideleri yağlı kâğıtlı tepsiye al, fırının en alt rafında kenarları kızarana kadar pişir.',
        sureSn: 660,
      },
      {
        baslik: 'Tereyağı sür',
        aciklama: 'Kalan tereyağını erit, sıcak pidelerin kenarlarına sürüp dilimleyerek servis et.',
      },
    ],
    pufNoktasi:
      'Ev fırınında taş fırın etkisi için boş tepsiyi fırınla birlikte ısıt, pideyi kâğıdıyla birlikte kızgın tepsinin üstüne kaydır; alt çıtır olur.',
  },
  {
    id: 'karisik-yumurtali-pide',
    baslik: 'Karışık Yumurtalı Pide',
    altBaslik: 'Kıyma, sucuk ve kaşarın üstüne kırılan yumurta; Karadeniz usulü kapalı ağızlı pide',
    kategori: 'hamur-isi',
    koleksiyonlar: ['sokak-lezzeti', 'misafir'],
    emoji: '🍳',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 690,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'süt', miktar: 0.25, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'kıyma', miktar: 200, birim: 'g', grup: 'İçi için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'küçük doğranmış' },
      { ad: 'sucuk', miktar: 120, birim: 'g', grup: 'İçi için', not: 'ince dilimlenmiş' },
      { ad: 'kaşar peyniri', miktar: 200, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'yumurta', miktar: 4, birim: 'adet', grup: 'Üzeri için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Üzeri için', not: 'eritilmiş' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru mayala',
        aciklama:
          'Hamur malzemelerini yumuşak bir hamur olana dek yoğur, örtüp iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3000,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kıymayı kavur',
        aciklama:
          'Kıymayı yağsız tavada suyunu çekene kadar kavur, soğanı ekleyip yumuşat. Bir tutam tuzla tatlandırıp ılıt.',
        sureSn: 600,
      },
      {
        baslik: 'Pideleri aç ve doldur',
        aciklama:
          'Fırını 250°C’ye ısıt. Hamuru 4 bezeye böl, oval aç. Ortaya kaşarın yarısını, kıymayı ve sucukları yay; kenarları katlayıp uçları bur.',
      },
      {
        baslik: 'İlk pişirme',
        aciklama: 'Pideleri en alt rafta kenarları hafif renk alana kadar pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Yumurtayı kır',
        aciklama:
          'Pideleri çıkar, kalan kaşarı serp, her birinin ortasına bir yumurta kır. Yumurta akı pişip sarısı akışkan kalana dek fırına geri ver.',
        sureSn: 240,
      },
      {
        baslik: 'Tereyağı gezdir',
        aciklama: 'Eritilmiş tereyağına pul biber kat, pidelerin kenarına sür ve hemen servis et.',
      },
    ],
    pufNoktasi:
      'Yumurtayı en başta kırma; hamur pişene kadar sarısı katılaşır. Son 4 dakikada eklemek, kesince akan o sarıyı garanti eder.',
  },
  // ————————————————————————————————— EKMEKLER
  {
    id: 'tam-bugday-ekmegi',
    baslik: 'Tam Buğday Ekmeği',
    altBaslik: 'Ballı, lifli, kalıpta kolayca kabaran ev ekmeği; dilimlerken çıtır kabuğu duyulur',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'fit', 'meal-prep'],
    emoji: '🍞',
    porsiyon: 12,
    hazirlikDk: 20,
    pisirmeDk: 40,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 160,
    beslenmeEtiketleri: ['vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tam buğday unu', miktar: 350, birim: 'g' },
      { ad: 'un', miktar: 150, birim: 'g', not: 'ekmeklik' },
      { ad: 'su', miktar: 360, birim: 'ml', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', not: '10 g' },
      { ad: 'bal', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', not: 'üzeri için, isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Unu suyla dinlendir',
        aciklama:
          'İki unu ılık suyun 300 ml’siyle karıştırıp örtülü beklet. Kepek suyu emer, hamur sonra çok daha kolay yoğrulur.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Maya, bal ve tuzu ekle',
        aciklama:
          'Mayayı ve balı kalan ılık suda erit, hamura ekle. Tuz ve zeytinyağını katıp pürüzsüz ve esnek olana kadar 10 dakika yoğur.',
        sureSn: 600,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Yağlanmış kapta, üstü örtülü olarak hacmi iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Somun yap',
        aciklama:
          'Hamuru söndürüp dikdörtgen yay, kısa kenardan sıkıca rulo yap. Ek yeri alta gelecek şekilde yağlı baton kek kalıbına yerleştir.',
      },
      {
        baslik: 'Kalıpta kabart',
        aciklama: 'Üstüne su sürüp susam serp. Hamur kalıp kenarını 1-2 cm geçene kadar örtülü beklet.',
        sureSn: 2400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buharla pişir',
        aciklama:
          'Fırının altına içinde sıcak su olan bir kap koy. Önceden 200°C ısıtılmış fırında, vurunca boş ses verene kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Telde soğut',
        aciklama: 'Ekmeği kalıptan çıkarıp tel ızgarada tamamen soğut, ondan sonra dilimle.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tam buğday unu beyaz undan daha çok su çeker; hamur ilk başta yapışkan gelirse un ekleme, 20 dakikalık dinlenme onu kendiliğinden toparlar.',
  },
  {
    id: 'eksi-mayali-ekmek',
    baslik: 'Ekşi Mayalı Ekmek',
    altBaslik: 'Kendi ekşi mayanı başlatıp beslediğin, çıtır kabuklu ve delikli içli köy somunu',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🍞',
    porsiyon: 12,
    hazirlikDk: 60,
    pisirmeDk: 45,
    zorluk: 'zor',
    kaloriPerPorsiyon: 170,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tam buğday unu', miktar: 100, birim: 'g', grup: 'Ekşi maya için', not: 'başlangıç' },
      { ad: 'un', miktar: 300, birim: 'g', grup: 'Ekşi maya için', not: 'beslemeler için toplam' },
      { ad: 'su', miktar: 400, birim: 'ml', grup: 'Ekşi maya için', not: 'klorsuz, ılık; beslemeler dahil' },
      { ad: 'un', miktar: 500, birim: 'g', grup: 'Ekmek için', not: 'ekmeklik (tip 1 ya da 550)' },
      { ad: 'su', miktar: 350, birim: 'ml', grup: 'Ekmek için', not: 'ılık' },
      { ad: 'tuz', miktar: 10, birim: 'g', grup: 'Ekmek için' },
    ],
    adimlar: [
      {
        baslik: 'Ekşi mayayı başlat (1. gün)',
        aciklama:
          'Temiz bir kavanozda 50 g tam buğday unu ile 50 ml ılık klorsuz suyu koyu boza kıvamında karıştır. Kapağı gevşek kapatıp 24-26°C’lik bir köşede beklet.',
        sureSn: 86400,
        beklemeAdimi: true,
      },
      {
        baslik: 'İkinci gün besle',
        aciklama:
          'Karışıma 50 g tam buğday unu ve 50 ml su daha ekle, karıştır. Yüzeyde ilk küçük kabarcıklar ve hafif ekşi bir koku belirebilir.',
        sureSn: 86400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Her gün besle (3.-6. gün)',
        aciklama:
          'Her gün mayanın yarısını at, kalan kısma 50 g un ve 50 ml su ekle. Besledikten 4-8 saat içinde hacmini ikiye katlayıp yoğurt gibi ekşi kokmaya başladığında maya hazırdır (genelde 5-7. gün).',
        sureSn: 86400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Mayayı aktif hale getir',
        aciklama:
          'Ekmek gününün sabahı mayayı besle ve tepe noktasına çıkmasını bekle. Bir çay kaşığını suya bırak; yüzüyorsa 100 g’ını ekmek için ayır, kalanı buzdolabında sakla.',
        sureSn: 18000,
        beklemeAdimi: true,
      },
      {
        baslik: 'Otoliz yap',
        aciklama:
          'Ekmeklik unu 330 ml suyla kuru un kalmayana kadar karıştır, örtüp beklet. Bu sürede un suyu emer ve gluten kendiliğinden gelişmeye başlar.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Mayayı ve tuzu işle',
        aciklama:
          '100 g aktif ekşi mayayı hamura ekleyip ıslak elle sıkıştırarak yedir. Ardından tuzu ve kalan 20 ml suyu ekleyip birkaç dakika daha sıkıştır.',
        sureSn: 300,
      },
      {
        baslik: 'Katlayarak mayala',
        aciklama:
          'İlk 2 saatte her 30 dakikada bir hamuru kenarından tutup yukarı esnetip ortaya katla (4 tur). Sonra dokunmadan, hacmi yüzde 50-70 artıp yüzeyi kabarcıklanana kadar beklet.',
        sureSn: 16200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şekil ver',
        aciklama:
          'Hamuru hafif unlu tezgâha al, kenarları ortaya katlayarak gergin bir top yap. Unlanmış bezli bir kaseye ek yeri üstte kalacak şekilde koy.',
      },
      {
        baslik: 'Buzdolabında soğuk mayala',
        aciklama:
          'Kaseyi poşetle örtüp buzdolabında beklet. Soğuk mayalanma ekşi aromayı derinleştirir ve hamuru çizmeyi kolaylaştırır.',
        sureSn: 50400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kapaklı tencerede pişir',
        aciklama:
          'Döküm tencereyi kapağıyla 250°C fırında 45 dakika ısıt. Hamuru yağlı kâğıda ters çevir, jiletle bir çizik at ve tencereye indir. Kapaklı 20 dakika pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Kapağı açıp kızart',
        aciklama:
          'Kapağı kaldır, ısıyı 230°C’ye düşür ve kabuk koyu kestane rengi olana kadar pişirmeye devam et.',
        sureSn: 1500,
      },
      {
        baslik: 'Soğumadan kesme',
        aciklama: 'Ekmeği tel ızgarada en az 2 saat soğut; içi hâlâ pişmeye devam ediyor, erken kesersen hamurlaşır.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Maya ilk günlerde çok köpürüp sonra durgunlaşırsa paniğe kapılma; bu normal bir evre. Beslemeye devam et, gerçek ekşi maya bakterileri 4-5. günde devreye girer.',
  },
  // ————————————————————————————————— YÖRESEL HAMURLAR
  {
    id: 'ev-yapimi-eriste',
    baslik: 'Ev Yapımı Erişte',
    altBaslik: 'Yumurtalı hamurdan kesilip kurutulan, kışa saklanan anneanne eriştesi',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'meal-prep'],
    emoji: '🍜',
    porsiyon: 8,
    hazirlikDk: 60,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', not: 'aldığı kadar' },
      { ad: 'yumurta', miktar: 3, birim: 'adet' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'su', miktar: 0.25, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Sert hamur yoğur',
        aciklama:
          'Yumurta, süt, su ve tuzu çırp. Unu azar azar ekleyerek ele yapışmayan, kulak memesinden sert bir hamur yoğur.',
        sureSn: 600,
      },
      {
        baslik: 'Hamuru dinlendir',
        aciklama: 'Hamuru 4 bezeye ayır, streçe sarıp dinlendir; sert hamur ancak böyle incecik açılır.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yufka gibi aç',
        aciklama: 'Her bezeyi unlayarak oklavayla 1-2 mm kalınlığında, geniş yufkalar halinde aç.',
      },
      {
        baslik: 'Yufkaları kurut',
        aciklama:
          'Yufkaları temiz bir örtünün üstüne serip yüzeyleri kuruyana, ama hâlâ esneyecek kıvamda kalana kadar beklet. Arada bir çevir.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şeritler halinde kes',
        aciklama:
          'Yufkaları üst üste unlayarak koy, 5-6 cm genişliğinde şeritlere kes. Şeritleri üst üste dizip keskin bıçakla 3-4 mm eninde ince kes.',
      },
      {
        baslik: 'Tamamen kurut',
        aciklama:
          'Erişteleri unlayıp ayır, örtü üzerinde gölgede 1-2 gün tamamen kurut. Kuruyunca bez torbada ya da kavanozda serin yerde sakla.',
        sureSn: 86400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Pişirmek için haşla',
        aciklama:
          'Taze erişteyi kaynar tuzlu suda 3-4, kuru erişteyi 8-10 dakika haşla. Tereyağında kavrulup ceviz ve peynirle servis edebilirsin.',
        sureSn: 540,
      },
    ],
    pufNoktasi:
      'Erişteyi kesmeden önce yufkayı yarı kurutmak şart: ıslakken kesilen şeritler yapışır, tam kuruyan yufka ise kırılır. Kıvamı dokunduğunda ele yapışmayan deri hissi.',
  },
  {
    id: 'hingel',
    baslik: 'Hingel',
    altBaslik: 'Kars ve Erzurum’un patatesli mantısı; sarımsaklı yoğurt ve tereyağlı soğanla',
    kategori: 'hamur-isi',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🥟',
    porsiyon: 4,
    hazirlikDk: 50,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'su', miktar: 0.75, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'patates', miktar: 3, birim: 'adet', grup: 'İçi için', not: 'haşlanıp ezilmiş' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'yoğurt', miktar: 1.5, birim: 'su bardağı', grup: 'Sosu için' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Sosu için', not: 'ezilmiş' },
      { ad: 'tereyağı', miktar: 60, birim: 'g', grup: 'Sosu için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Sosu için', not: 'ince yarım ay' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve dinlendir',
        aciklama:
          'Un, yumurta, ılık su ve yarım çay kaşığı tuzu orta sertlikte bir hamur olana dek yoğur. Üstünü örtüp dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Patatesli içi hazırla',
        aciklama: 'Ezilmiş patatese kalan tuzu, karabiberi ve pul biberi ekleyip pürüzsüz olana kadar karıştır.',
      },
      {
        baslik: 'Hamuru aç ve kes',
        aciklama:
          'Hamuru 2 mm kalınlıkta aç. 8 cm çaplı bir bardakla yuvarlaklar kes ya da 7-8 cm’lik kareler halinde dilimle.',
      },
      {
        baslik: 'Doldur ve kapat',
        aciklama:
          'Her parçanın ortasına bir tatlı kaşığı patates koy, ikiye katlayıp kenarlarını iyice bastır. İstersen iki ucu birleştirerek büzgü ver.',
      },
      {
        baslik: 'Kaynar suda haşla',
        aciklama:
          'Geniş tencerede tuzlu suyu kaynat. Hingelleri ekle, yüzeye çıktıktan sonra 3-4 dakika daha pişirip delikli kepçeyle al.',
        sureSn: 480,
      },
      {
        baslik: 'Soğanlı tereyağı hazırla',
        aciklama: 'Tereyağında soğanı kısık ateşte koyu altın rengi olana kadar ağır ağır kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Kat kat servis et',
        aciklama:
          'Hingelleri tabağa al, sarımsaklı yoğurdu üstüne dök ve tereyağlı soğanı gezdir. Sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Kenarları kapatmadan önce parmağını suya batırıp hamurun kenarına sür; haşlarken açılan hingel olmaz, patates suya karışmaz.',
  },
  {
    id: 'paskalya-coregi',
    baslik: 'Paskalya Çöreği',
    altBaslik: 'Mahlep ve damla sakızı kokan, tel tel ayrılan örgü çörek; İstanbul pastanelerinin klasiği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥖',
    porsiyon: 12,
    hazirlikDk: 40,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 600, birim: 'g' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', not: '10 g' },
      { ad: 'toz şeker', miktar: 0.75, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', not: '1 sarısı üzerine ayrılacak' },
      { ad: 'tereyağı', miktar: 125, birim: 'g', not: 'eritilip ılıtılmış' },
      { ad: 'mahlep', miktar: 1, birim: 'tatlı kaşığı', not: 'çekilmiş' },
      { ad: 'damla sakızı', miktar: 0.5, birim: 'çay kaşığı', not: 'şekerle dövülmüş' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'badem', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için', not: 'dilimlenmiş ya da susam' },
    ],
    adimlar: [
      {
        baslik: 'Mayayı uyandır',
        aciklama: 'Ilık süte maya ve bir kaşık şekeri karıştır, köpürene kadar beklet.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yumuşak hamur yoğur',
        aciklama:
          'Mayalı süte 2 yumurta ile 1 yumurta akını, kalan şekeri, mahlep, damla sakızı, vanilin ve tuzu ekle. Unu azar azar katarak yoğur, sonra eritilmiş tereyağını parça parça yedirerek parlak ve esnek bir hamur elde et.',
        sureSn: 720,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Üstü örtülü kapta, ılık bir yerde hacmi iki katına çıkana kadar beklet.',
        sureSn: 4500,
        beklemeAdimi: true,
      },
      {
        baslik: 'Üçlü örgü ör',
        aciklama:
          'Hamuru 6 parçaya bölüp her birini 35 cm’lik ip haline getir. Üçlü iki örgü yap, uçlarını alta kıvırıp yağlı kâğıtlı tepsiye al.',
      },
      {
        baslik: 'Tepside kabart',
        aciklama: 'Çörekleri örtüp ikinci kez, hafifçe kabarana kadar mayala.',
        sureSn: 2400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sarı sür ve pişir',
        aciklama:
          'Ayrılan yumurta sarısını bir kaşık sütle çırpıp sür, badem serp. Önceden 170°C ısıtılmış fırında koyu altın rengi olana kadar pişir.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Tereyağını hamur toplandıktan sonra azar azar yedir; en başta eklenen yağ glutenin gelişmesini engeller ve çörek tel tel ayrılmaz.',
  },
  {
    id: 'ay-coregi',
    baslik: 'Ay Çöreği',
    altBaslik: 'Cevizli, tarçınlı, üzümlü harçla sarılıp hilal şekli verilen, fırın kokulu pastane çöreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🌙',
    porsiyon: 12,
    hazirlikDk: 40,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 4, birim: 'su bardağı', grup: 'Hamuru için', not: 'aldığı kadar' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', grup: 'Hamuru için', not: '10 g' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için', not: 'sarısı üzerine ayrılacak' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ceviz içi', miktar: 1.5, birim: 'su bardağı', grup: 'İçi için', not: 'iri çekilmiş' },
      { ad: 'kuru üzüm', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için' },
      { ad: 'tarçın', miktar: 1, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'galeta unu', miktar: 2, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'İçi için', not: 'eritilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Ilık süt, maya ve şekeri karıştır. Yumurta akı, yağ ve tuzu ekleyip unu azar azar katarak yumuşak bir hamur yoğur.',
        sureSn: 480,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Örtülü kapta, hacmi iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3000,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı karıştır',
        aciklama: 'Ceviz, üzüm, şeker, tarçın ve galeta ununu bir kapta karıştır.',
      },
      {
        baslik: 'Hamuru aç ve harcı yay',
        aciklama:
          'Hamuru ikiye böl, her birini 30x40 cm dikdörtgen aç. Eritilmiş tereyağı sür, harcın yarısını kenarlarda 2 cm boşluk bırakarak serp.',
      },
      {
        baslik: 'Sar ve hilal yap',
        aciklama:
          'Uzun kenardan sıkı bir rulo yap. Ruloyu hilal gibi kıvırıp tepsiye al, dış kenarına makasla 2 cm arayla derin olmayan çentikler aç.',
      },
      {
        baslik: 'Kabart ve sarı sür',
        aciklama: 'Çörekleri örtüp 20 dakika kabarmaya bırak, ardından yumurta sarısını sür.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden 180°C ısıtılmış fırında üstü kızarana kadar pişir, ılıyınca dilimle.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Harca giren iki kaşık galeta unu cevizin yağını ve tereyağını emer; dilimlerken iç harç dökülmez, çörek nemli kalır.',
  },
  {
    id: 'kibris-pilavunasi',
    baslik: 'Kıbrıs Pilavunası',
    altBaslik: 'Hellim, nane ve kuru üzümle doldurulup susama bulanan Kıbrıs’ın bayram çöreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🧀',
    porsiyon: 12,
    hazirlikDk: 45,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 60, birim: 'g', grup: 'Hamuru için', not: 'eritilmiş' },
      { ad: 'toz şeker', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'hellim peyniri', miktar: 400, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'irmik', miktar: 3, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', grup: 'İçi için', not: '1 sarısı üzerine' },
      { ad: 'kuru nane', miktar: 2, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'kuru üzüm', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'susam', miktar: 1, birim: 'su bardağı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru mayala',
        aciklama:
          'Ilık süt, maya, şeker, tereyağı, tuz ve unu yumuşak bir hamur olana dek yoğur. Örtüp ılık yerde iki katına çıkana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Peynirli harcı hazırla',
        aciklama:
          'Rendelenmiş hellime irmik, 2 yumurta ile 1 yumurta akını, nane, üzüm ve kabartma tozunu ekleyip el yordamıyla karıştır. Harç koyu ve şekil alabilir olmalı.',
      },
      {
        baslik: 'Harcı dinlendir',
        aciklama: 'İrmiğin peynirin suyunu çekmesi için harcı buzdolabında beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Aç ve susama bula',
        aciklama:
          'Hamuru 3 mm kalınlıkta aç, 12-14 cm çaplı yuvarlaklar kes. Bir yüzünü suyla ıslatıp susamın üzerine bastır; susamlı yüz dışarıda kalacak.',
      },
      {
        baslik: 'Doldur ve kenarları katla',
        aciklama:
          'Susamsız yüze bolca harç koy. Dört kenarı ortaya doğru hafifçe katla, ortası açık kalan kare bir çörek şekli ver.',
      },
      {
        baslik: 'Sarı sür ve pişir',
        aciklama:
          'Açıkta kalan harca yumurta sarısı sür. Önceden 190°C ısıtılmış fırında hamur kızarıp peynir kabarana kadar pişir.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Hellim çok tuzluysa rendelemeden önce bir gece suda beklet; harçta ayrıca tuz kullanma, nane ve üzüm tuzu dengeler.',
  },
  // ————————————————————————————————— DÜNYA HAMUR İŞLERİ
  {
    id: 'kruvasan',
    baslik: 'Ev Yapımı Kruvasan',
    altBaslik: 'Tereyağı katlarıyla açılan, dışı kıtır, içi bal peteği gibi delikli Fransız klasiği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🥐',
    porsiyon: 12,
    hazirlikDk: 90,
    pisirmeDk: 20,
    zorluk: 'zor',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', grup: 'Hamuru için', not: 'ekmeklik' },
      { ad: 'süt', miktar: 140, birim: 'ml', grup: 'Hamuru için', not: 'soğuk' },
      { ad: 'su', miktar: 120, birim: 'ml', grup: 'Hamuru için', not: 'soğuk' },
      { ad: 'toz şeker', miktar: 55, birim: 'g', grup: 'Hamuru için' },
      { ad: 'instant maya', miktar: 10, birim: 'g', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 10, birim: 'g', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Hamuru için', not: 'yumuşak' },
      { ad: 'tereyağı', miktar: 280, birim: 'g', grup: 'Katlama için', not: 'soğuk, yağ oranı yüksek' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Un, şeker, maya, tuz, soğuk süt ve suyu yoğur; 40 g yumuşak tereyağını ekleyip pürüzsüz olana kadar 6-7 dakika daha yoğur. Hamur sıkı olmalı.',
        sureSn: 600,
      },
      {
        baslik: 'Buzdolabında dinlendir',
        aciklama:
          'Hamuru 2 cm kalınlıkta kare yassılaştır, streçe sarıp bir gece buzdolabında beklet. Soğuk hamur yağla aynı kıvamda olur.',
        sureSn: 28800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yağ plakası hazırla',
        aciklama:
          '280 g soğuk tereyağını yağlı kâğıt arasına koyup oklavayla döverek 17x17 cm düzgün bir kare yap. Esnek ama soğuk kalması için buzdolabına koy.',
      },
      {
        baslik: 'Yağı hamura kilitle',
        aciklama:
          'Hamuru 25x25 cm aç, yağ plakasını 45 derece çevirip ortaya koy. Hamurun köşelerini zarf gibi yağın üstüne katlayıp ek yerlerini bastır.',
      },
      {
        baslik: 'Birinci tek kat',
        aciklama:
          'Paketi tek yönde 20x60 cm uzunluğa aç, mektup gibi üçe katla. Streçe sarıp buzdolabında soğut.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'İkinci ve üçüncü kat',
        aciklama:
          'Açma ve üçe katlama işlemini iki kez daha tekrarla, her kat arasında 30 dakika buzdolabında dinlendir. Her seferinde hamuru 90 derece çevirerek aç.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Üçgenler kes ve sar',
        aciklama:
          'Hamuru 4 mm kalınlıkta 25x100 cm aç, tabanı 9 cm olan uzun üçgenler kes. Tabanından ucuna doğru gevşekçe sarıp ucu alta gelecek şekilde tepsiye diz.',
      },
      {
        baslik: 'Oda ısısında kabart',
        aciklama:
          'Kruvasanları örtüp 24-26°C’de, sallayınca jöle gibi titreyene ve katlar belirginleşene kadar mayala. Ortam 27°C’yi geçerse katlardaki yağ erir, kruvasan kabarmaz.',
        sureSn: 9000,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yumurta sür ve pişir',
        aciklama:
          'Yumurtayı bir tutam tuzla çırpıp katlara değdirmeden sür. Önceden 200°C ısıtılmış fırında koyu altın rengi olana kadar pişir.',
        sureSn: 1080,
      },
    ],
    pufNoktasi:
      'Açarken yağ hamurdan taşıyor ya da kırılıyorsa hemen 15 dakika buzdolabına kaldır; kruvasanın sırrı yağ ile hamurun hep aynı soğuklukta kalmasıdır.',
  },
  {
    id: 'brios-ekmek',
    baslik: 'Brioş Ekmek',
    altBaslik: 'Yumurta ve tereyağıyla zenginleşen, pamuk gibi tel tel ayrılan tatlımsı ekmek',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'meal-prep'],
    emoji: '🍞',
    porsiyon: 12,
    hazirlikDk: 30,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g' },
      { ad: 'süt', miktar: 120, birim: 'ml', not: 'ılık' },
      { ad: 'yumurta', miktar: 5, birim: 'adet', not: '1’i üzerine' },
      { ad: 'toz şeker', miktar: 60, birim: 'g' },
      { ad: 'instant maya', miktar: 10, birim: 'g' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tereyağı', miktar: 200, birim: 'g', not: 'oda sıcaklığında, küp' },
    ],
    adimlar: [
      {
        baslik: 'Yumurtalı hamuru yoğur',
        aciklama:
          'Un, şeker, maya, tuz, ılık süt ve 4 yumurtayı mikserin yoğurma ucuyla orta hızda, hamur kabın kenarından ayrılana kadar yoğur.',
        sureSn: 600,
      },
      {
        baslik: 'Tereyağını parça parça yedir',
        aciklama:
          'Tereyağını küp küp ekle, her parça tamamen emilmeden yenisini atma. Hamur parlak, esnek ve ince bir zar gibi gerilebilir hale gelene kadar yoğurmaya devam et.',
        sureSn: 720,
      },
      {
        baslik: 'Oda ısısında mayala',
        aciklama: 'Hamuru yağlı kaba al, örtüp hacmi belirgin şekilde artana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buzdolabında dinlendir',
        aciklama:
          'Hamuru bir kez bastırıp söndür, örtüp bir gece buzdolabında beklet. Soğuyan tereyağı hamuru şekillendirilebilir hale getirir.',
        sureSn: 36000,
        beklemeAdimi: true,
      },
      {
        baslik: 'Toplar yapıp kalıba diz',
        aciklama:
          'Soğuk hamuru 6 eşit parçaya böl, gergin toplar yap. Yağlı baton kek kalıbına ikili sıra halinde yan yana diz.',
      },
      {
        baslik: 'Kalıpta kabart',
        aciklama: 'Örtüp hamur kalıbın kenarına ulaşana kadar ılık yerde mayala.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yumurta sür ve pişir',
        aciklama:
          'Kalan yumurtayı çırpıp nazikçe sür. Önceden 180°C ısıtılmış fırında üstü koyu kızarıp içi 92°C olana kadar pişir; çok çabuk renk alırsa üstünü folyoyla ört.',
        sureSn: 2100,
      },
    ],
    pufNoktasi:
      'Brioşun ertesi günü bayatlamaz, aksine bir gün bekleyen dilimler en iyi yumurtalı ekmeği ve hamburger ekmeğini verir.',
  },
  {
    id: 'naan-ekmegi',
    baslik: 'Tavada Naan Ekmeği',
    altBaslik: 'Yoğurtlu mayalı hamurdan kabarcık kabarcık şişen, sarımsaklı tereyağlı Hint ekmeği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🫓',
    porsiyon: 6,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 300, birim: 'g' },
      { ad: 'yoğurt', miktar: 0.5, birim: 'su bardağı', not: 'oda sıcaklığında' },
      { ad: 'süt', miktar: 100, birim: 'ml', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kabartma tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Üzeri için', not: 'eritilmiş' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Üzeri için', not: 'ince kıyılmış' },
      { ad: 'maydanoz', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Ilık süte maya ve şekeri karıştır. Un, kabartma tozu, tuz, yoğurt ve yağı ekleyip yumuşak, hafif yapışkan bir hamur olana kadar 5 dakika yoğur.',
        sureSn: 300,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Örtülü kapta hacmi iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sarımsaklı yağı hazırla',
        aciklama: 'Eritilmiş tereyağına sarımsak ve maydanozu karıştır.',
      },
      {
        baslik: 'Damla şeklinde aç',
        aciklama: 'Hamuru 6 bezeye böl, her birini elle ya da oklavayla 5 mm kalınlıkta damla şeklinde aç.',
      },
      {
        baslik: 'Kızgın tavada pişir',
        aciklama:
          'Döküm tavayı yağsız, dumanı tütene kadar ısıt. Hamurun bir yüzünü hafifçe ıslatıp ıslak yüz alta gelecek şekilde koy; kabarcıklar oluşunca çevir, toplam 2-3 dakika pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Tereyağı sür',
        aciklama: 'Tavadan alınca hemen sarımsaklı tereyağı sür, bezle örtülü bir sepette sakla.',
      },
    ],
    pufNoktasi:
      'Tava ne kadar kızgınsa naan o kadar kabarır; ilk pişen mat çıkarsa ısıyı artır ve hamuru tavaya koyar koymaz kapağı 30 saniye kapat.',
  },
  {
    id: 'ev-yapimi-tortilla',
    baslik: 'Ev Yapımı Tortilla',
    altBaslik: 'Beş malzemeyle yumuşacık, katlanınca kırılmayan dürüm ve wrap ekmeği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'meal-prep'],
    emoji: '🌯',
    porsiyon: 8,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 210,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 300, birim: 'g' },
      { ad: 'su', miktar: 180, birim: 'ml', not: 'sıcak' },
      { ad: 'ayçiçek yağı', miktar: 50, birim: 'ml' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Un, tuz ve kabartma tozunu karıştır. Yağı ve sıcak suyu ekleyip pürüzsüz, yumuşak bir hamur olana kadar 3-4 dakika yoğur.',
        sureSn: 240,
      },
      {
        baslik: 'Bezeleri dinlendir',
        aciklama: 'Hamuru 8 eşit bezeye ayır, üstlerini örtüp dinlendir; dinlenen hamur geri büzülmeden açılır.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'İncecik aç',
        aciklama: 'Her bezeyi az unlu tezgâhta 22-24 cm çapında, 1-2 mm kalınlıkta yuvarlak aç.',
      },
      {
        baslik: 'Kuru tavada pişir',
        aciklama:
          'Yağsız tavayı orta-yüksek ateşte ısıt. Tortillayı koy, yüzeyinde kabarcıklar belirince çevir; her yüzü 30-40 saniye pişsin, fazla kurutma.',
        sureSn: 80,
      },
      {
        baslik: 'Bezde sakla',
        aciklama:
          'Pişenleri üst üste koyup temiz bir bezle sar. Soğuyunca kilitli poşette buzdolabında 4 gün, dondurucuda 2 ay saklanır.',
      },
    ],
    pufNoktasi:
      'Suyu sıcak kullan: un nişastası hafif pişer, hamur daha yumuşak olur ve tortillalar katlanınca çatlamaz.',
  },
  {
    id: 'pretzel',
    baslik: 'Pretzel',
    altBaslik: 'Karbonatlı suda haşlanıp fırınlanan, koyu kabuklu, iri tuzlu Alman simidi',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'sokak-lezzeti'],
    emoji: '🥨',
    porsiyon: 8,
    hazirlikDk: 40,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g' },
      { ad: 'su', miktar: 300, birim: 'ml', not: 'ılık' },
      { ad: 'instant maya', miktar: 7, birim: 'g' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', not: 'eritilmiş' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'su', miktar: 2, birim: 'lt', grup: 'Haşlama için' },
      { ad: 'karbonat', miktar: 100, birim: 'g', grup: 'Haşlama için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Üzeri için', not: 'sarısı' },
      { ad: 'tuz', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için', not: 'iri taneli kaya tuzu' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Un, maya, şeker, tuz, tereyağı ve ılık suyu sıkı ve pürüzsüz bir hamur olana kadar 8 dakika yoğur.',
        sureSn: 480,
      },
      {
        baslik: 'Hamuru mayala',
        aciklama: 'Örtülü kapta hacmi iki katına çıkana kadar ılık yerde beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'İp yap ve düğümle',
        aciklama:
          'Hamuru 8 parçaya böl, her birini ortası kalın uçları ince 60 cm’lik ip haline getir. U şekli ver, uçları iki kez birbirine dolayıp U’nun tabanına bastır.',
      },
      {
        baslik: 'Kısa süre soğut',
        aciklama: 'Pretzelleri tepside açıkta beklet ya da buzdolabına koy; yüzeyi kuruyan hamur haşlarken dağılmaz.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Karbonatlı suda haşla',
        aciklama:
          'Geniş, çelik bir tencerede suyu kaynat, karbonatı azar azar ekle (köpürür). Her pretzeli 30 saniye haşlayıp delikli kepçeyle yağlı kâğıtlı tepsiye al.',
        sureSn: 30,
      },
      {
        baslik: 'Sarı sür, tuz serp',
        aciklama: 'Üzerlerine yumurta sarısı sür, iri tuz serp ve kalın kısmına bıçakla yatay bir çizik at.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden 220°C ısıtılmış fırında koyu kestane rengini alana kadar pişir.',
        sureSn: 900,
      },
    ],
    pufNoktasi:
      'Pretzele o koyu kahve kabuğu ve kendine has tadı karbonatlı su verir; alüminyum tencere kullanma, karbonat alüminyumla tepkimeye girer.',
  },
  {
    id: 'kis-lorraine',
    baslik: 'Pastırmalı Kiş Lorraine',
    altBaslik: 'Çıtır tart hamurunda pastırma, soğan ve kaşarlı kremalı dolgu; brunch sofrasının yıldızı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥧',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 50,
    zorluk: 'orta',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 200, birim: 'g', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 100, birim: 'g', grup: 'Hamuru için', not: 'buz gibi soğuk, küp' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'su', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için', not: 'buzlu' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pastırma', miktar: 100, birim: 'g', grup: 'İçi için', not: 'şeritler halinde' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'ince yarım ay' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', grup: 'İçi için' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'İçi için' },
      { ad: 'süt', miktar: 100, birim: 'ml', grup: 'İçi için' },
      { ad: 'kaşar peyniri', miktar: 100, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
    ],
    adimlar: [
      {
        baslik: 'Tart hamurunu hazırla',
        aciklama:
          'Unu, tuzun yarısını ve soğuk tereyağını parmak uçlarınla kum gibi ufala. Yumurta ve buzlu suyu ekleyip yoğurmadan topla.',
      },
      {
        baslik: 'Hamuru soğut',
        aciklama: 'Hamuru disk şeklinde yassılaştırıp streçe sar, buzdolabında dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kalıba yerleştir',
        aciklama:
          'Hamuru 3 mm aç, 24 cm tart kalıbına yerleştirip kenarlarını bastır. Tabanı çatalla del, üzerine yağlı kâğıt ve kuru nohut koy.',
      },
      {
        baslik: 'Tabanı ön pişir',
        aciklama:
          '190°C fırında 15 dakika pişir, kâğıdı ve nohutları alıp 5 dakika daha, taban kuruyana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Pastırma ve soğanı sotele',
        aciklama:
          'Soğanı az yağda yumuşayıp hafif karamelize olana kadar kavur. Pastırmayı ekleyip 1 dakika çevir, ocaktan al.',
        sureSn: 480,
      },
      {
        baslik: 'Dolguyu dök',
        aciklama:
          'Yumurta, krema, süt, kalan tuz ve karabiberi çırp. Tart tabanına soğanlı pastırma ve kaşarı yay, kremalı karışımı üstüne dök.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Fırını 170°C’ye düşür, ortası hafif titreyecek kadar pıhtılaşıp üstü renk alana kadar pişir. 15 dakika dinlendirip dilimle.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Pastırma zaten tuzlu; dolguya çok az tuz koy. Tabanı ön pişirmeden geçme, yoksa sıvı dolgu hamuru ıslatır ve alt kısım çiğ kalır.',
  },
  {
    id: 'ciabatta',
    baslik: 'Ciabatta',
    altBaslik: 'Yüksek sulu hamurdan iri delikli, ince kabuklu İtalyan terlik ekmeği; yoğurmadan',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🥖',
    porsiyon: 8,
    hazirlikDk: 25,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 230,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', not: 'ekmeklik' },
      { ad: 'su', miktar: 400, birim: 'ml', not: 'ılık' },
      { ad: 'instant maya', miktar: 3, birim: 'g' },
      { ad: 'tuz', miktar: 10, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı', not: 'kap ve el için' },
    ],
    adimlar: [
      {
        baslik: 'Malzemeleri karıştır',
        aciklama:
          'Un, maya ve suyun 370 ml’sini kuru un kalmayana dek karıştır, 20 dakika beklet. Ardından tuzu ve kalan suyu ekleyip ıslak elle sıkıştırarak yedir.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Esnet ve katla',
        aciklama:
          'Hamuru zeytinyağlı geniş bir kaba al. 30 dakika arayla 4 kez, ıslak elle hamuru kenarından esnetip ortaya katla; her turda hamur daha pürüzsüz olacak.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Dokunmadan mayala',
        aciklama:
          'Son katlamadan sonra hacmi iki katına çıkıp yüzeyi kabarcıklanana kadar beklet. İstersen bu aşamada bir gece buzdolabında da bekletebilirsin.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Söndürmeden böl',
        aciklama:
          'Hamuru bolca unlanmış tezgâha dikkatle dök. Hava kabarcıklarını patlatmadan spatulayla 2 dikdörtgene böl, kenarlarını hafifçe toparla.',
      },
      {
        baslik: 'Kısa süre kabart',
        aciklama: 'Unlu bezin ya da yağlı kâğıdın üzerine al, örtüp son kez kabarmaya bırak.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buharlı fırında pişir',
        aciklama:
          'Fırını içinde tepsiyle 240°C’ye ısıt. Ekmekleri kızgın tepsiye kaydır, fırının altına bir bardak su dök ve kabuk altın rengi olana kadar pişir.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Hamur ele çok yapışacak, bu normal: un eklemek yerine ellerini ıslat. Ciabattanın iri delikleri yüzde 80 sudan gelir.',
  },
  {
    id: 'calzone',
    baslik: 'Ispanaklı Mantarlı Calzone',
    altBaslik: 'İçi lor, mozzarella, ıspanak ve mantarla dolu, yarım ay şeklinde kapalı pizza',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🥟',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 300, birim: 'g', grup: 'Hamuru için' },
      { ad: 'su', miktar: 190, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 5, birim: 'g', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', not: '2 kaşığı hamura' },
      { ad: 'lor peyniri', miktar: 150, birim: 'g', grup: 'İçi için' },
      { ad: 'mozzarella', miktar: 150, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'ıspanak', miktar: 150, birim: 'g', grup: 'İçi için', not: 'iri kıyılmış' },
      { ad: 'mantar', miktar: 150, birim: 'g', grup: 'İçi için', not: 'dilimlenmiş' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'İçi için', not: 'ezilmiş' },
      { ad: 'parmesan', miktar: 30, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'Sosu için', not: 'rendelenmiş' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', grup: 'Sosu için' },
    ],
    adimlar: [
      {
        baslik: 'Pizza hamurunu mayala',
        aciklama:
          'Un, maya, şeker, ılık su, 1 çay kaşığı tuz ve 2 kaşık zeytinyağını pürüzsüz olana dek yoğur. Örtüp iki katına çıkana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sebzeleri sotele',
        aciklama:
          'Kalan zeytinyağında mantarları suyunu çekene kadar yüksek ateşte sotele. Sarımsak ve ıspanağı ekleyip ıspanak sönene kadar çevir, süzüp soğut.',
        sureSn: 420,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama: 'Rendelenmiş domatesi kekik ve bir tutam tuzla koyulaşana kadar pişir.',
        sureSn: 480,
      },
      {
        baslik: 'Peynirli içi karıştır',
        aciklama: 'Lor, mozzarella, parmesan, karabiber ve soğuyan sebzeleri karıştır.',
      },
      {
        baslik: 'Aç, doldur, kapat',
        aciklama:
          'Fırını 240°C’ye ısıt. Hamuru 4 bezeye bölüp 22 cm çapında aç. Yarısına ince bir kat sos ve içten sür, diğer yarıyı kapatıp kenarları kıvırarak sıkıca mühürle.',
      },
      {
        baslik: 'Buhar deliği aç ve pişir',
        aciklama:
          'Üstüne zeytinyağı sür, bıçakla iki küçük delik aç. Yağlı kâğıtlı tepside altın rengi olana kadar pişir.',
        sureSn: 960,
      },
    ],
    pufNoktasi:
      'İç harcın sulu olmaması her şey demek: mantar ve ıspanağın suyunu iyice uçur, yoksa calzone içten ıslanır ve dibi hamur kalır.',
  },
  {
    id: 'haciapuri',
    baslik: 'Acara Haçapuri',
    altBaslik: 'Erimiş peynir ve tereyağıyla dolu kayık ekmeğin ortasında akan yumurta sarısı',
    kategori: 'hamur-isi',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🧀',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 400, birim: 'g', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 200, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'su', miktar: 50, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 7, birim: 'g', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'tatlı kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'mozzarella', miktar: 250, birim: 'g', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'beyaz peynir', miktar: 200, birim: 'g', grup: 'İçi için', not: 'ufalanmış, tam yağlı' },
      { ad: 'yumurta', miktar: 5, birim: 'adet', not: '1’i harca, 4 sarısı üzerine' },
      { ad: 'tereyağı', miktar: 60, birim: 'g', grup: 'Üzeri için', not: '4 parça' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru mayala',
        aciklama:
          'Ilık süt, su, maya ve şekeri karıştır. Un, tuz ve yağı ekleyip yumuşak bir hamur yoğur, örtüp iki katına çıkana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Peynir harcını hazırla',
        aciklama:
          'Mozzarella ve beyaz peyniri bir yumurtayla karıştır. Harç kuru görünüyorsa bir iki kaşık süt ekle.',
      },
      {
        baslik: 'Oval aç ve kenarları rulo yap',
        aciklama:
          'Fırını 240°C’ye ısıt. Hamuru 4 bezeye bölüp 25x15 cm oval aç. Uzun kenarları içe doğru rulo yapıp uçları birbirine bükerek kayık şekli ver.',
      },
      {
        baslik: 'Peyniri doldur ve pişir',
        aciklama:
          'Kayıkları yağlı kâğıtlı tepsiye al, ortalarını peynir harcıyla doldur. Hamur kızarıp peynir köpürene kadar pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Yumurta sarısını ekle',
        aciklama:
          'Fırından çıkar, peynirin ortasında kaşıkla çukur aç ve birer yumurta sarısı koy. Sarı sadece ısınacak kadar fırına geri ver.',
        sureSn: 120,
      },
      {
        baslik: 'Tereyağıyla servis et',
        aciklama:
          'Her kayığın üstüne bir parça tereyağı koy. Masada ekmeğin ucunu koparıp sarı, tereyağı ve peyniri karıştırarak bandırarak ye.',
      },
    ],
    pufNoktasi:
      'Gürcistan’daki sulguni-imeruli tadına en yakın sonuç, esneyen mozzarella ile tuzlu beyaz peyniri yarı yarıya karıştırmaktan gelir.',
  },
  {
    id: 'sucuklu-karisik-pizza',
    baslik: 'Sucuklu Karışık Pizza',
    altBaslik: 'Ev fırınında çıtır tabanlı, sucuk, mantar, biber ve zeytinle bol malzemeli pizza',
    kategori: 'hamur-isi',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🍕',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 650,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 350, birim: 'g', grup: 'Hamuru için' },
      { ad: 'su', miktar: 220, birim: 'ml', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 5, birim: 'g', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', not: '2 kaşığı hamura' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'Sosu için', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'Sosu için' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Sosu için', not: 'ezilmiş' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', grup: 'Sosu için' },
      { ad: 'mozzarella', miktar: 200, birim: 'g', grup: 'Üzeri için', not: 'rendelenmiş' },
      { ad: 'kaşar peyniri', miktar: 100, birim: 'g', grup: 'Üzeri için', not: 'rendelenmiş' },
      { ad: 'sucuk', miktar: 150, birim: 'g', grup: 'Üzeri için', not: 'ince dilim' },
      { ad: 'mantar', miktar: 100, birim: 'g', grup: 'Üzeri için', not: 'dilimlenmiş' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', grup: 'Üzeri için', not: 'halka' },
      { ad: 'zeytin', miktar: 10, birim: 'adet', grup: 'Üzeri için', not: 'siyah, halka' },
      { ad: 'mısır (konserve)', miktar: 3, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve mayala',
        aciklama:
          'Un, maya, şeker, 1 çay kaşığı tuz, ılık su ve 2 kaşık zeytinyağını pürüzsüz bir hamur olana dek 8 dakika yoğur. Örtüp iki katına çıkana kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Pizza sosunu pişir',
        aciklama:
          'Kalan zeytinyağında sarımsağı 30 saniye çevir. Salça, rendelenmiş domates, kekik ve bir tutam tuzu ekleyip koyulaşana kadar pişir, soğut.',
        sureSn: 600,
      },
      {
        baslik: 'Fırını çok iyi ısıt',
        aciklama: 'Fırını tepsisiyle birlikte en yüksek ısıya (250-275°C) en az 30 dakika ısıt.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Hamuru aç',
        aciklama:
          'Hamuru ikiye böl, yağlı kâğıt üstünde parmak uçlarınla ortadan dışa doğru 28-30 cm açarak kenarlarda kalın bir şerit bırak.',
      },
      {
        baslik: 'Malzemeleri diz',
        aciklama:
          'İnce bir kat sos sür, peynirlerin yarısını serp. Sucuk, mantar, biber, zeytin ve mısırı dağıt, kalan peyniri en üste serp.',
      },
      {
        baslik: 'Kızgın tepside pişir',
        aciklama:
          'Pizzayı kâğıdıyla kızgın tepsiye kaydır, kenarlar kabarıp peynir yer yer kızarana kadar pişir.',
        sureSn: 600,
      },
    ],
    pufNoktasi:
      'Sosu az sür ve malzemeyi üst üste yığma; ev fırınında bol sulu sebze tabanı ıslatır. Mantarları önceden kuru tavada 2 dakika çevirmek de işe yarar.',
  },
];

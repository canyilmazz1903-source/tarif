import type { Tarif } from '@/types/tarif';

// v2 katalog genişletmesi — eksik çorbalar (dünya klasikleri + Anadolu'nun yoğurtlu çorbaları),
// günlük pilav ve bakliyat çeşitleri, sıcak/soğuk içecekler ve saray şerbetleri. Özgün metinler.
export const CORBA_PILAV_ICECEK_EK: Tarif[] = [
  // ————————————————————————————————— ÇORBALAR
  {
    id: 'gazpacho',
    baslik: 'Gazpacho',
    altBaslik: 'Endülüs yazlarının buz gibi domates çorbası; ocak yakmadan, blenderda hazır',
    kategori: 'corba',
    koleksiyonlar: ['fit', 'misafir'],
    emoji: '🍅',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 160,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'domates', miktar: 1, birim: 'kg', not: 'iyice olgun' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', not: 'kabuğu soyulmuş' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'kapya, çekirdeksiz' },
      { ad: 'kırmızı soğan', miktar: 0.5, birim: 'adet' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş' },
      { ad: 'bayat ekmek', miktar: 1, birim: 'dilim', not: 'kabuksuz' },
      { ad: 'zeytinyağı', miktar: 5, birim: 'yemek kaşığı' },
      { ad: 'sirke', miktar: 2, birim: 'yemek kaşığı', not: 'üzüm sirkesi' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 0.5, birim: 'su bardağı', not: 'buz gibi' },
    ],
    adimlar: [
      {
        baslik: 'Ekmeği ıslat',
        aciklama: 'Bayat ekmeği yarım su bardağı soğuk suda birkaç dakika beklet; çorbaya kıvam verecek.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sebzeleri iri doğra',
        aciklama:
          'Domatesleri, salatalığı, biberi ve soğanı iri parçalara böl. Süslemek için her birinden birer kaşık ince küp ayır.',
      },
      {
        baslik: 'Blenderda pürüzsüz çek',
        aciklama:
          'Sebzeleri, sarımsağı, ıslak ekmeği, sirkeyi ve tuzu blendera al. 1-2 dakika pürüzsüz olana kadar çek; çalışırken zeytinyağını ince ince akıt.',
        sureSn: 120,
      },
      {
        baslik: 'Süzgeçten geçir',
        aciklama:
          'Kadifemsi bir doku istersen tel süzgeçten kaşıkla bastırarak süz. Tadına bak; gerekirse biraz sirke ya da tuz ekle.',
      },
      {
        baslik: 'Buzdolabında soğut',
        aciklama: 'Kapağı kapalı bir kapta en az 2 saat buzdolabında beklet. Çorba ne kadar soğuksa o kadar lezzetli.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Garnitürle servis et',
        aciklama: 'Kâselere paylaştır, ayırdığın küp sebzeleri üzerine serp ve birkaç damla zeytinyağı gezdir.',
      },
    ],
    pufNoktasi:
      'Gazpacho domatesin kendisidir: kışın sulu sera domatesiyle değil, temmuz-ağustosun kokulu domatesiyle yap. Tadı sönük kalırsa bir tutam şeker değil, bir kaşık sirke dengeler.',
  },
  {
    id: 'tom-yum',
    baslik: 'Tom Yum',
    altBaslik: 'Tayland’ın limon otlu, karidesli ekşi-acı çorbası; ilk kaşıkta burnunu açar',
    kategori: 'corba',
    koleksiyonlar: ['yeni-nesil', 'tek-tencere'],
    emoji: '🦐',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 150,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'karides', miktar: 300, birim: 'g', not: 'ayıklanmış, kabukları ayrı' },
      { ad: 'limon otu', miktar: 2, birim: 'dal', not: 'ezilip 4 cm doğranmış' },
      { ad: 'zencefil', miktar: 20, birim: 'g', not: 'ince dilimlenmiş' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ezilmiş' },
      { ad: 'mantar', miktar: 150, birim: 'g', not: 'ikiye bölünmüş' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'acı, halka doğranmış' },
      { ad: 'acı sos', miktar: 1, birim: 'yemek kaşığı', not: 'sriracha ya da chili' },
      { ad: 'soya sosu', miktar: 2, birim: 'yemek kaşığı', not: 'balık sosu yerine' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 2, birim: 'adet', not: 'suyu' },
      { ad: 'taze kişniş', miktar: 0.5, birim: 'demet' },
      { ad: 'su', miktar: 5, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Kabuklardan hızlı suyu çıkar',
        aciklama:
          'Karides kabuklarını 5 su bardağı suyla kaynat, 10 dakika pişirip süz. Kabuk yoksa düz su da olur, ama bu su çorbanın derinliğidir.',
        sureSn: 600,
      },
      {
        baslik: 'Aromatikleri demle',
        aciklama:
          'Süzdüğün suya limon otunu, zencefili ve sarımsağı ekle. Kısık ateşte 5 dakika kaynatıp kokusunu suya geçir.',
        sureSn: 300,
      },
      {
        baslik: 'Mantar ve domatesi ekle',
        aciklama: 'Mantarı, domatesi ve acı biberi ilave et; mantarlar yumuşayana kadar 3 dakika pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Karidesleri pişir',
        aciklama:
          'Karidesleri ekle, pembeleşip kıvrılana kadar en fazla 2-3 dakika pişir. Fazla kalırsa lastik gibi olur.',
        sureSn: 150,
      },
      {
        baslik: 'Ekşi-tuzlu-acıyı dengele',
        aciklama:
          'Ocağı kapat. Soya sosunu, acı sosu, şekeri ve limon suyunu ekleyip karıştır. Tadına bak: ekşi ve acı önde, tuz ve şeker arkada olmalı.',
      },
      {
        baslik: 'Kişnişle servis et',
        aciklama: 'Kâselere paylaştır, bolca taze kişniş serp. Limon otu parçaları yenmez, kaşıkla kenara ayır.',
      },
    ],
    pufNoktasi:
      'Limon suyunu asla kaynarken ekleme; ısıyla acılaşır ve ferahlığını kaybeder. Ocağı kapattıktan sonra ekle, kremamsı "nam khon" versiyonu için de sonunda yarım su bardağı hindistan cevizi sütü kat.',
  },
  {
    id: 'fransiz-sogan-corbasi',
    baslik: 'Fransız Soğan Çorbası',
    altBaslik: 'Saatlerce karamelize soğan, koyu et suyu ve üstünde eriyen peynirli ekmek',
    kategori: 'corba',
    koleksiyonlar: ['misafir'],
    emoji: '🧅',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 390,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'soğan', miktar: 1, birim: 'kg', not: 'ince yarım ay' },
      { ad: 'tereyağı', miktar: 50, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'et suyu', miktar: 6, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', not: 'üzüm sirkesi, şarap yerine' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'ekmek', miktar: 4, birim: 'dilim', not: 'baget, kızartılmış' },
      { ad: 'kaşar peyniri', miktar: 120, birim: 'g', not: 'rendelenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Soğanları yağda yumuşat',
        aciklama:
          'Geniş, kalın tabanlı bir tencerede tereyağı ile zeytinyağını erit. Soğanları ekle, kapağı kapalı orta ateşte suyunu salıp yumuşayana dek pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Sabırla karamelize et',
        aciklama:
          'Kapağı aç, şekeri ve yarım çay kaşığı tuzu ekle. Kısık ateşte ara ara karıştırarak soğanlar koyu kehribar rengine dönene kadar pişir. Dibe tutarsa bir kaşık su ekleyip kazı.',
        sureSn: 2400,
      },
      {
        baslik: 'Unu kavur, sirkeyle söndür',
        aciklama:
          'Unu serpip 1 dakika çevir. Sirkeyi ekle ve tencerenin dibindeki kahverengi tabakayı kaşıkla kazıyarak çözdür.',
        sureSn: 90,
      },
      {
        baslik: 'Et suyuyla kaynat',
        aciklama:
          'Sıcak et suyunu, kekiği ve karabiberi ilave et. Kısık ateşte 20 dakika kaynat; tuzunu kontrol et.',
        sureSn: 1200,
      },
      {
        baslik: 'Peynirli ekmekle gratine et',
        aciklama:
          'Çorbayı fırına dayanıklı kâselere paylaştır. Üzerine kızarmış ekmek dilimlerini koy, kaşarı bolca serp. 220°C fırının üst ızgarasında peynir köpürüp kızarana kadar tut.',
        sureSn: 300,
      },
    ],
    pufNoktasi:
      'Bu çorbanın tamamı soğanın rengindedir: acele edip ateşi açarsan soğan yanar, acılaşır. 40 dakikayı göze al; koyu karamel rengi geldiğinde çorba zaten pişmiş sayılır.',
  },
  {
    id: 'paca-corbasi',
    baslik: 'Paça Çorbası',
    altBaslik: 'Saatlerce kaynayan kuzu paçasından jöle gibi koyu, sarımsaklı sirkeli kış çorbası',
    kategori: 'corba',
    koleksiyonlar: ['sokak-lezzeti', 'osmanli'],
    emoji: '🍲',
    porsiyon: 6,
    hazirlikDk: 20,
    pisirmeDk: 240,
    zorluk: 'zor',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'kuzu paça', miktar: 4, birim: 'adet', not: 'temizlenmiş, ütülenmiş' },
      { ad: 'su', miktar: 3, birim: 'lt' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı', grup: 'Terbiyesi için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Terbiyesi için', not: 'sarısı' },
      { ad: 'limon', miktar: 1, birim: 'adet', grup: 'Terbiyesi için', not: 'suyu' },
      { ad: 'sarımsak', miktar: 5, birim: 'diş', grup: 'Sarımsaklı sirke için', not: 'dövülmüş' },
      { ad: 'sirke', miktar: 5, birim: 'yemek kaşığı', grup: 'Sarımsaklı sirke için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Üzeri için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Paçaları haşla, köpüğünü al',
        aciklama:
          'Paçaları büyük tencereye al, üzerini geçecek kadar su ekleyip 5 dakika kaynat. Bu ilk suyu dök, paçaları yıka ve 3 litre temiz suyla yeniden ocağa koy.',
        sureSn: 300,
      },
      {
        baslik: 'Kısık ateşte uzun pişir',
        aciklama:
          'Kaynayınca köpüğünü topla, ateşi kıs ve kapağı aralık bırakıp etler kemikten tamamen ayrılana kadar pişir. Düdüklü tencerede bu süre 1,5 saate iner.',
        sureSn: 12600,
      },
      {
        baslik: 'Etleri ayıkla',
        aciklama:
          'Paçaları sudan al, ılınınca kemikleri ve kıkırdakları ayıkla, etleri küçük parçalara böl. Suyunu tel süzgeçten süzüp tencereye geri dök, etleri ekle, tuz ve karabiberle tatlandır.',
      },
      {
        baslik: 'Terbiyeyi hazırla',
        aciklama:
          'Unu, yumurta sarısını ve limon suyunu bir kâsede çırp, yarım su bardağı soğuk su ekleyip pürüzsüz yap. Kaynayan çorbadan birkaç kepçe ekleyerek ılıştır.',
      },
      {
        baslik: 'Terbiyeli çorbayı kaynat',
        aciklama:
          'Terbiyeyi sürekli karıştırarak tencereye dök. Kısık ateşte 10 dakika, koyulaşıp kıvam alana kadar kaynat.',
        sureSn: 600,
      },
      {
        baslik: 'Sarımsaklı sirke ve tereyağı',
        aciklama:
          'Dövülmüş sarımsağı sirkeyle karıştır. Tereyağını kızdırıp pul biberi ekle. Çorbayı kâselere al, üzerine pul biberli yağı gezdir; sarımsaklı sirkeyi masada herkes kendi ekler.',
        sureSn: 60,
      },
    ],
    pufNoktasi:
      'Paçayı aldığın kasaba ütülemesini ve ikiye yarmasını söyle; yarılmış paça iliğini ve jelatinini suya daha çabuk verir, çorba kendiliğinden koyulaşır.',
  },
  {
    id: 'toyga-corbasi',
    baslik: 'Toyga Çorbası',
    altBaslik: 'Orta Anadolu düğünlerinin buğdaylı, nohutlu, naneli yoğurt çorbası',
    kategori: 'corba',
    koleksiyonlar: ['ramazan'],
    emoji: '🥣',
    porsiyon: 6,
    hazirlikDk: 10,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 230,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'buğday (aşurelik)', miktar: 0.5, birim: 'su bardağı', not: 'önceden haşlanmış' },
      { ad: 'nohut', miktar: 0.5, birim: 'su bardağı', not: 'haşlanmış' },
      { ad: 'yoğurt', miktar: 2, birim: 'su bardağı' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', not: 'sarısı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Üzeri için' },
      { ad: 'kuru nane', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Buğday ve nohudu kaynat',
        aciklama: 'Haşlanmış buğdayı ve nohudu 5 su bardağı suyla tencereye al, kaynayınca 10 dakika pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Yoğurt terbiyesini çırp',
        aciklama:
          'Yoğurdu, unu, yumurta sarısını ve kalan 1 su bardağı suyu bir kâsede topaksız olana kadar çırp.',
      },
      {
        baslik: 'Terbiyeyi ılıştır',
        aciklama:
          'Tencereden 2-3 kepçe sıcak suyu, sürekli çırparak terbiyeye ekle. Bu adım yoğurdun kesilmesini önler.',
      },
      {
        baslik: 'Hep aynı yöne karıştır',
        aciklama:
          'Terbiyeyi tencereye dök ve kaynayana kadar tahta kaşıkla hep aynı yöne karıştır. Kaynayınca ateşi kıs, tuzunu ekleyip 10 dakika daha pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Naneli yağı gezdir',
        aciklama:
          'Tereyağını küçük tavada erit, köpürünce kuru naneyi ve pul biberi ekleyip ocaktan al. Çorbayı kâselere paylaştırıp yağı üzerine gezdir.',
        sureSn: 60,
      },
    ],
    pufNoktasi:
      'Yoğurt çorbaları kaynayana kadar asla bırakılmaz: karıştırmayı kesersen dipte yoğurt topaklanır. Bir kez kaynadıktan sonra artık rahatsın, kesilme riski kalmaz.',
  },
  {
    id: 'lebeniye-corbasi',
    baslik: 'Lebeniye Çorbası',
    altBaslik: 'Antep usulü süzme yoğurtlu, nohutlu ve fındık kadar kıymalı köfteli çorba',
    kategori: 'corba',
    koleksiyonlar: ['misafir'],
    emoji: '🥣',
    porsiyon: 6,
    hazirlikDk: 30,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 200, birim: 'g', grup: 'Köfteleri için', not: 'az yağlı' },
      { ad: 'ince bulgur', miktar: 3, birim: 'yemek kaşığı', grup: 'Köfteleri için' },
      { ad: 'soğan', miktar: 0.5, birim: 'adet', grup: 'Köfteleri için', not: 'rendelenmiş' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Köfteleri için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'Köfteleri için' },
      { ad: 'süzme yoğurt', miktar: 2, birim: 'su bardağı', grup: 'Çorbası için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Çorbası için' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı', grup: 'Çorbası için' },
      { ad: 'pirinç', miktar: 0.25, birim: 'su bardağı', grup: 'Çorbası için', not: 'yıkanmış' },
      { ad: 'nohut', miktar: 0.5, birim: 'su bardağı', grup: 'Çorbası için', not: 'haşlanmış' },
      { ad: 'su', miktar: 6, birim: 'su bardağı', grup: 'Çorbası için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Üzeri için' },
      { ad: 'kuru nane', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Kıymayı, ince bulguru, rendelenmiş soğanı, tuzu ve karabiberi 5 dakika iyice yoğur. Harç ele yapışmayacak kadar sıkı olmalı.',
        sureSn: 300,
      },
      {
        baslik: 'Minik köfteler yuvarla',
        aciklama:
          'Elini ıslatarak harçtan nohut-fındık büyüklüğünde köfteler yuvarla. Unlu bir tepsiye dizerek birbirine yapışmalarını önle.',
      },
      {
        baslik: 'Pirinç ve nohudu pişir',
        aciklama: 'Pirinci ve nohudu 5 su bardağı suyla tencereye al, pirinç yumuşayana kadar 12 dakika pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Köfteleri suya bırak',
        aciklama:
          'Köfteleri kaynayan suya tek tek bırak, karıştırmadan 8 dakika pişir; yüzeye çıktıklarında pişmiş demektir.',
        sureSn: 480,
      },
      {
        baslik: 'Yoğurdu terbiye et',
        aciklama:
          'Süzme yoğurdu, yumurtayı, unu ve 1 su bardağı suyu çırp. Çorbadan birkaç kepçe ekleyerek ılıştır, sonra tencereye dök ve kaynayana dek aynı yöne karıştır. 5 dakika kaynat.',
        sureSn: 300,
      },
      {
        baslik: 'Naneli tereyağıyla bitir',
        aciklama: 'Tereyağını eritip kuru naneyi ekle, hemen çorbanın üzerine gezdir ve sıcak servis et.',
        sureSn: 45,
      },
    ],
    pufNoktasi:
      'Antep’te bu çorba süzme yoğurtla yapılır; sulu yoğurt kullanırsan kıvamı ve o hafif ekşi derinliği yakalayamazsın. Evde süzme yoksa yoğurdu tülbentte 2 saat süzmen yeter.',
  },
  {
    id: 'ayran-asi',
    baslik: 'Ayran Aşı',
    altBaslik: 'Buğdaylı, nohutlu, bol yeşillikli soğuk yoğurt çorbası; sıcak yaz öğlenlerinin ilacı',
    kategori: 'corba',
    koleksiyonlar: ['fit'],
    emoji: '🥒',
    porsiyon: 6,
    hazirlikDk: 15,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 200,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8],
    malzemeler: [
      { ad: 'buğday (aşurelik)', miktar: 1, birim: 'su bardağı', not: 'haşlanmış, soğumuş' },
      { ad: 'nohut', miktar: 0.5, birim: 'su bardağı', not: 'haşlanmış' },
      { ad: 'yoğurt', miktar: 3, birim: 'su bardağı' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', not: 'soğuk' },
      { ad: 'salatalık', miktar: 2, birim: 'adet', not: 'küçük küp' },
      { ad: 'taze nane', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'kuru nane', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'buz', miktar: 8, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'Ayranı çırp',
        aciklama: 'Yoğurdu geniş bir kâsede soğuk su ve tuzla pürüzsüz ve hafif köpüklü olana kadar çırp.',
      },
      {
        baslik: 'Buğday ve nohudu ekle',
        aciklama: 'Haşlanmış ve tamamen soğumuş buğdayı ve nohudu ayrana kat, karıştır.',
      },
      {
        baslik: 'Yeşillik ve salatalığı kat',
        aciklama:
          'Küp doğranmış salatalığı, kıyılmış nane, dereotu ve maydanozu ekle. Kuru naneyi avuçlarında ovarak üzerine serp.',
      },
      {
        baslik: 'Soğumaya bırak',
        aciklama: 'Buzdolabında en az 1 saat dinlendir; buğday ayranın tadını çeker, yeşillikler kokusunu verir.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buzla servis et',
        aciklama: 'Kâselere paylaştır, her kâseye birkaç buz küpü at. Kıvamı koyu gelirse biraz soğuk su ekle.',
      },
    ],
    pufNoktasi:
      'Buğdayı bir gün önceden haşlayıp dolapta beklet; tamamen soğuk olmazsa yoğurdu ılıtır ve çorba bayatlar. Haşlarken bir tutam tuz atarsan taneler daha lezzetli olur.',
  },
  {
    id: 'kremali-kabak-corbasi',
    baslik: 'Kremalı Kabak Çorbası',
    altBaslik: 'Sakız kabağının hafif tatlılığı, dereotu ve bir parmak kremayla kadife kıvam',
    kategori: 'corba',
    koleksiyonlar: ['101'],
    emoji: '🥒',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 190,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'kabak', miktar: 4, birim: 'adet', not: 'orta boy, doğranmış' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'doğranmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 4, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'krema', miktar: 100, birim: 'ml' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Soğan ve sarımsağı yumuşat',
        aciklama: 'Zeytinyağı ve tereyağını tencerede ısıt, soğanı ve sarımsağı renk vermeden 4 dakika kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Kabak ve patatesi çevir',
        aciklama: 'Kabakları ve patatesi ekle, kabaklar hafif suyunu salana kadar 5 dakika karıştırarak pişir.',
        sureSn: 300,
      },
      {
        baslik: 'Suyla haşla',
        aciklama: 'Sıcak suyu ve tuzu ekle. Kaynayınca kapağı kapatıp patatesler dağılacak kıvama gelene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Blenderdan geçir',
        aciklama: 'Ocaktan alıp el blenderıyla pürüzsüz olana kadar çek. Dereotunun yarısını da bu aşamada kat.',
      },
      {
        baslik: 'Süt ve kremayla bağla',
        aciklama:
          'Sütü ve kremayı ekleyip karıştırarak bir taşım kaynat. Karabiberi ekle, üzerine kalan dereotunu serperek servis et.',
        sureSn: 180,
      },
    ],
    pufNoktasi:
      'Kabakları soyma: kabuk çorbaya o güzel açık yeşil rengi verir. Patates de un yerine kıvam sağladığı için çorba glutensiz kalır.',
  },
  {
    id: 'koz-biber-corbasi',
    baslik: 'Köz Biber Çorbası',
    altBaslik: 'Ocakta közlenmiş kapya biberin isli tatlılığı; kremalı, turuncu ve dumanlı',
    kategori: 'corba',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🫑',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 180,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9, 10],
    malzemeler: [
      { ad: 'kırmızı biber', miktar: 5, birim: 'adet', not: 'kapya' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'kabuğu soyulmuş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'doğranmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'küçük, küp' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 4, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'krema', miktar: 100, birim: 'ml' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'kekik', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Biberleri közle',
        aciklama:
          'Biberleri ocağın alevinde ya da 240°C fırının ızgarasında, maşayla çevirerek her yüzü kararana kadar közle.',
        sureSn: 600,
      },
      {
        baslik: 'Terlet ve kabuğunu soy',
        aciklama:
          'Közlenen biberleri kapaklı bir kaba ya da poşete al, 10 dakika terlet. Yanık kabuklarını soy, çekirdeklerini ayıkla; suyla yıkama, is tadı gider.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Soğan ve sarımsağı kavur',
        aciklama: 'Zeytinyağında soğanı ve sarımsağı yumuşayana kadar 4 dakika kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Sebzeleri pişir',
        aciklama:
          'Doğranmış domatesi, patatesi ve köz biberleri ekle, 2 dakika çevir. Sıcak su ve tuzu ilave edip patatesler yumuşayana kadar 15 dakika kaynat.',
        sureSn: 900,
      },
      {
        baslik: 'Pürüzsüz çek, kremayı kat',
        aciklama:
          'El blenderıyla iyice pürüzsüz yap. Kremanın çoğunu ekleyip bir taşım kaynat, pul biber ve kekikle tatlandır.',
        sureSn: 120,
      },
      {
        baslik: 'Krema çizgisiyle servis et',
        aciklama: 'Kâselere al, ayırdığın kremayı kaşıkla üzerine gezdir, birkaç damla zeytinyağı damlat.',
      },
    ],
    pufNoktasi:
      'Biber kabukları gerçekten kömür gibi kararmalı; yarım közlenmiş biberin kabuğu soyulmaz, dumanlı tat da gelmez. Kavanoz köz biber de kullanabilirsin ama sirkesini iyice süzdür.',
  },

  // ————————————————————————————————— PİLAV & BAKLİYAT
  {
    id: 'tavuklu-biryani',
    baslik: 'Tavuklu Biryani',
    altBaslik: 'Baharatlı yoğurtta marine tavuk, safranlı basmati ve kızarmış soğan; kat kat demlenir',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir', 'yeni-nesil'],
    emoji: '🍛',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 60,
    zorluk: 'zor',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 600, birim: 'g', grup: 'Marinasyon için', not: 'kemiksiz, iri parça' },
      { ad: 'yoğurt', miktar: 1, birim: 'su bardağı', grup: 'Marinasyon için' },
      { ad: 'zencefil', miktar: 20, birim: 'g', grup: 'Marinasyon için', not: 'rendelenmiş' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', grup: 'Marinasyon için', not: 'ezilmiş' },
      { ad: 'köri', miktar: 1, birim: 'yemek kaşığı', grup: 'Marinasyon için', not: 'garam masala yerine' },
      { ad: 'zerdeçal', miktar: 1, birim: 'çay kaşığı', grup: 'Marinasyon için' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı', grup: 'Marinasyon için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Marinasyon için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'Marinasyon için', not: 'suyu' },
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', grup: 'Pilavı için', not: 'basmati' },
      { ad: 'tarçın', miktar: 1, birim: 'adet', grup: 'Pilavı için', not: 'çubuk' },
      { ad: 'karanfil', miktar: 4, birim: 'adet', grup: 'Pilavı için' },
      { ad: 'tuz', miktar: 3, birim: 'çay kaşığı', grup: 'Pilavı için' },
      { ad: 'soğan', miktar: 3, birim: 'adet', grup: 'Katlar için', not: 'ince yarım ay' },
      { ad: 'ayçiçek yağı', miktar: 6, birim: 'yemek kaşığı', grup: 'Katlar için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Katlar için', not: 'eritilmiş' },
      { ad: 'safran', miktar: 1, birim: 'tutam', grup: 'Katlar için' },
      { ad: 'süt', miktar: 3, birim: 'yemek kaşığı', grup: 'Katlar için', not: 'ılık' },
      { ad: 'taze nane', miktar: 0.5, birim: 'demet', grup: 'Katlar için' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu marine et',
        aciklama:
          'Tavuğu yoğurt, zencefil, sarımsak, köri, zerdeçal, kimyon, pul biber, limon suyu ve 1 çay kaşığı tuzla harmanla. Kapağı kapalı en az 1 saat dolapta beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Soğanları çıtır kızart',
        aciklama:
          'Ayçiçek yağını geniş tavada ısıt, soğanları ara ara karıştırarak koyu altın rengi ve çıtır olana kadar kızart. Kâğıt havluya al; kalan yağı atma, ayır.',
        sureSn: 1200,
      },
      {
        baslik: 'Safranı sütte beklet',
        aciklama: 'Safranı ılık sütte ezerek beklet; rengi ve kokusu süte geçsin.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Pirinci yarı pişir',
        aciklama:
          'Bol suyu tarçın, karanfil ve kalan tuzla kaynat. Yıkanmış pirinci ekle, 5-6 dakika, taneler dışı yumuşak ortası diri olana kadar haşla ve süz.',
        sureSn: 360,
      },
      {
        baslik: 'Tavuğu tencerede pişir',
        aciklama:
          'Kalın tabanlı tencereye soğanların yağından 2 kaşık koy. Tavuğu marinasıyla ekle, orta ateşte ara ara karıştırarak sosu koyulaşana kadar 15 dakika pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Katları diz',
        aciklama:
          'Tavuğun üzerine kızarmış soğanın yarısını ve koparılmış nane yapraklarını serp. Pirinci üstüne yay, kalan soğanı, safranlı sütü ve eritilmiş tereyağını gezdir.',
      },
      {
        baslik: 'Kapağı kapat, demle',
        aciklama:
          'Tencerenin ağzını alüminyum folyo ve kapakla sıkıca kapat. En kısık ateşte 25 dakika demle; ardından ocaktan alıp 10 dakika açmadan beklet.',
        sureSn: 1500,
      },
      {
        baslik: 'Dipten karıştırmadan servis et',
        aciklama:
          'Kepçeyi dibe kadar daldırıp katları bozmadan servis tabağına al; her porsiyonda hem safranlı beyaz pirinç hem tavuklu alt kat olsun.',
      },
    ],
    pufNoktasi:
      'Biryaninin sırrı pirinci yarı pişmiş süzmekte: tamamen pişirirsen demlenirken lapa olur. Kızarmış soğan da süs değil, yemeğin tatlı-isli omurgasıdır; bol yap.',
  },
  {
    id: 'domatesli-pirinc-pilavi',
    baslik: 'Domatesli Pirinç Pilavı',
    altBaslik: 'Rendelenmiş domatesle pembeleşen, tereyağı kokulu tane tane pilav',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['101'],
    emoji: '🍅',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'baldo, ıslatılıp süzülmüş' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Pirinci ıslat ve yıka',
        aciklama: 'Pirinci ılık tuzlu suda 20 dakika beklet, suyu berraklaşana kadar yıkayıp süzdür.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Domatesi yağda pişir',
        aciklama:
          'Tereyağı ve ayçiçek yağını tencerede ısıt. Salçayı ekleyip kokusu çıkana kadar çevir, rendelenmiş domatesi katıp suyunu biraz çekene kadar 4 dakika pişir.',
        sureSn: 240,
      },
      {
        baslik: 'Pirinci kavur',
        aciklama: 'Süzülmüş pirinci ekle, domatesli yağla iyice kaplanana kadar 2 dakika karıştır.',
        sureSn: 120,
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Sıcak suyu ve tuzu ilave et. Kaynayınca ateşi en kısığa al, kapağını açmadan suyunu çekene kadar pişir.',
        sureSn: 840,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Kapağın altına kâğıt havlu koyup 10 dakika demlendir, servisten önce çatalla havalandır.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Domatesin kendi suyu da sıvıya dahil; bu yüzden pirinç kadar değil biraz eksik su koyarız. Fazla su verirsen domates pilavı kolayca lapalaşır.',
  },
  {
    id: 'ispanakli-bulgur-pilavi',
    baslik: 'Ispanaklı Bulgur Pilavı',
    altBaslik: 'Bir demet ıspanakla tek tencerede biten, yanına yoğurtla tam öğün olan pilav',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'fit'],
    emoji: '🥬',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3, 4],
    malzemeler: [
      { ad: 'bulgur', miktar: 1.5, birim: 'su bardağı', not: 'pilavlık' },
      { ad: 'ıspanak', miktar: 500, birim: 'g', not: 'yıkanıp iri doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'doğranmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Soğanı kavur',
        aciklama: 'Zeytinyağında soğanı pembeleşene kadar kavur, sarımsağı ekleyip 1 dakika daha çevir.',
        sureSn: 300,
      },
      {
        baslik: 'Salça ve bulguru ekle',
        aciklama: 'Salçayı ve pul biberi kokusu çıkana kadar kavur, bulguru ilave edip 2 dakika karıştır.',
        sureSn: 120,
      },
      {
        baslik: 'Ispanağı söndür',
        aciklama: 'Ispanakları ekle; kapağı kapatıp 2-3 dakika içinde sönmesini bekle, bir kez karıştır.',
        sureSn: 180,
      },
      {
        baslik: 'Suyla pişir',
        aciklama:
          'Sıcak suyu ve tuzu ekle. Kaynayınca kısık ateşte bulgur suyunu çekene kadar kapağı kapalı pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Limonla demlendir',
        aciklama: 'Limon suyunu gezdir, kapağın altına havlu koyup 10 dakika demlendir. Yanına yoğurtla servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Ispanak çok su salar; ölçüdeki suyu ıspanak söndükten sonra tencereye bakarak ayarla. Bulgur görünür derecede ıslaksa yarım bardak su eksik koy.',
  },
  {
    id: 'kiymali-bulgur-pilavi',
    baslik: 'Kıymalı Bulgur Pilavı',
    altBaslik: 'Biberli, salçalı ve kıymalı; tek başına doyuran, ertesi gün daha güzel pilav',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'meal-prep'],
    emoji: '🍚',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 440,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'bulgur', miktar: 2, birim: 'su bardağı', not: 'pilavlık' },
      { ad: 'kıyma', miktar: 250, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'doğranmış' },
      { ad: 'sivri biber', miktar: 3, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'biber salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kıymayı suyunu çekene dek kavur',
        aciklama:
          'Zeytinyağını ısıt, kıymayı ekleyip önce suyunu salmasını, sonra suyunu çekip hafif kızarmasını bekle.',
        sureSn: 480,
      },
      {
        baslik: 'Soğan ve biberi ekle',
        aciklama: 'Soğanı ve biberleri ekleyip yumuşayana kadar 4 dakika kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Salça ve domatesi pişir',
        aciklama: 'Biber salçasını ve rendelenmiş domatesi ekle, 3 dakika pişirip baharatları kat.',
        sureSn: 180,
      },
      {
        baslik: 'Bulguru kavur, suyu ekle',
        aciklama:
          'Bulguru ekleyip 2 dakika karıştır. Sıcak suyu ve tuzu koy, kaynayınca kısık ateşte suyunu çekene kadar pişir.',
        sureSn: 960,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan alıp kapağın altına havlu koy, 10-15 dakika demlendir.',
        sureSn: 720,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kıymayı tencereye ekleyince hemen karıştırma; bir dakika dokunmadan bırak ki tabanı kızarsın. Kızaran kıyma pilava et suyu gibi derin bir tat verir.',
  },
  {
    id: 'misirli-pirinc-pilavi',
    baslik: 'Mısırlı Pirinç Pilavı',
    altBaslik: 'Tereyağlı pirincin arasında tatlı mısır taneleri; çocukların ilk sevdiği pilav',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['15-dakika'],
    emoji: '🌽',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 350,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', not: 'yıkanıp süzülmüş' },
      { ad: 'mısır (konserve)', miktar: 1, birim: 'su bardağı', not: 'süzülmüş' },
      { ad: 'tereyağı', miktar: 35, birim: 'g' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.25, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.25, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Mısırı tereyağında çevir',
        aciklama: 'Tereyağını tencerede erit, süzülmüş mısırı ekleyip hafif renk alana kadar 2 dakika çevir.',
        sureSn: 120,
      },
      {
        baslik: 'Pirinci kavur',
        aciklama: 'Pirinci ekle, taneler parlaklaşıp yağı emene kadar 3 dakika karıştırarak kavur.',
        sureSn: 180,
      },
      {
        baslik: 'Sıcak suyla pişir',
        aciklama:
          'Sıcak suyu, tuzu ve karabiberi ekle. Kaynayınca kısık ateşte kapağı kapalı suyunu çekene dek pişir.',
        sureSn: 780,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Kapağın altına kâğıt havlu koyup 10 dakika dinlendir, çatalla havalandırarak servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Mısırı pirinçten önce tereyağında hafifçe kızartmak şekerini karamelize eder; pilav sadece renkli değil, gerçekten mısır kokulu olur.',
  },
  {
    id: 'meksika-pilavi',
    baslik: 'Meksika Pilavı',
    altBaslik: 'Kimyonlu, domatesli ve renk renk sebzeli; tavuk ve fajitanın yanına',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['meal-prep', 'tek-tencere'],
    emoji: '🌶️',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', not: 'uzun taneli, yıkanmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küçük küp' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küçük küp' },
      { ad: 'bezelye', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'mısır (konserve)', miktar: 0.5, birim: 'su bardağı', not: 'süzülmüş' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Pirinci yağda kızart',
        aciklama:
          'Zeytinyağını ısıt, süzülmüş pirinci ekleyip taneler açık altın rengine dönene kadar 4 dakika karıştırarak kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Soğan, sarımsak ve havucu ekle',
        aciklama: 'Soğanı, sarımsağı ve havucu ekleyip 3 dakika daha çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Baharat ve domatesi kat',
        aciklama:
          'Salçayı, kimyonu, tatlı toz biberi ve pul biberi ekle, kokusu çıkınca rendelenmiş domatesi ilave edip 2 dakika pişir.',
        sureSn: 120,
      },
      {
        baslik: 'Sebzelerle pişir',
        aciklama:
          'Kırmızı biberi, bezelyeyi, mısırı, sıcak suyu ve tuzu ekle. Kaynayınca kısık ateşte kapağı kapalı suyunu çekene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Demle, limonla servis et',
        aciklama: 'Ocaktan alıp 10 dakika demlendir. Çatalla havalandır, limon dilimleriyle servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Meksika usulünde pirinç önce yağda kızartılır, sonra domatesle buluşur; bu sayede taneler domatesi emerken dağılmaz. Kişniş seviyorsan servisten önce bir avuç kıyıp serp.',
  },
  {
    id: 'etli-yesil-mercimek',
    baslik: 'Etli Yeşil Mercimek Yemeği',
    altBaslik: 'Kuşbaşı etle uzun uzun pişen, salçalı ve kimyonlu; pilavla kış akşamlarının sofrası',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'meal-prep'],
    emoji: '🫘',
    porsiyon: 5,
    hazirlikDk: 15,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'yeşil mercimek', miktar: 1.5, birim: 'su bardağı', not: 'yıkanmış' },
      { ad: 'kuşbaşı et', miktar: 300, birim: 'g', not: 'dana ya da kuzu' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'doğranmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'dilimlenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Mercimeği yarım haşla',
        aciklama:
          'Mercimeği bol suda 10 dakika haşla, süzüp ayır. Bu ön haşlama hem pişmeyi eşitler hem gaz yapmasını azaltır.',
        sureSn: 600,
      },
      {
        baslik: 'Eti mühürle',
        aciklama:
          'Tereyağı ve ayçiçek yağını tencerede kızdır. Etleri ekle, önce suyunu salıp sonra çekene ve kızarana kadar kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Soğan ve salçayı kavur',
        aciklama:
          'Soğanı ve sarımsağı ekleyip yumuşat. Salçaları, kimyonu ve pul biberi ekleyerek kokusu çıkana kadar 2 dakika kavur.',
        sureSn: 360,
      },
      {
        baslik: 'Eti önden pişir',
        aciklama: '3 su bardağı sıcak su ekle, kapağı kapalı kısık ateşte etler yumuşamaya başlayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Mercimeği ekle ve pişir',
        aciklama:
          'Haşlanmış mercimeği, kalan sıcak suyu, tuzu ve karabiberi ekle. Kısık ateşte mercimekler yumuşayıp suyu hafif koyulaşana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 10 dakika dinlendir; yanına bulgur ya da pirinç pilavı, turşu ve yoğurt yakışır.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tuzu en sona sakla: mercimek tuzlu suda pişerse kabuğu sertleşir ve geç yumuşar. Yemeğin suyu az gelirse mutlaka sıcak su ekle, soğuk su bakliyatı taşlaştırır.',
  },

  // ————————————————————————————————— İÇECEKLER
  {
    id: 'ihlamur',
    baslik: 'Ihlamur',
    altBaslik: 'Tarçın ve karanfille demlenen, ballı limonlu kış akşamı ıhlamuru',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', '15-dakika', '101'],
    emoji: '🍵',
    porsiyon: 4,
    hazirlikDk: 2,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 30,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'ıhlamur', miktar: 2, birim: 'yemek kaşığı', not: 'kuru, yapraklı çiçek' },
      { ad: 'su', miktar: 4, birim: 'su bardağı' },
      { ad: 'tarçın', miktar: 1, birim: 'adet', not: 'çubuk' },
      { ad: 'karanfil', miktar: 3, birim: 'adet' },
      { ad: 'limon', miktar: 4, birim: 'dilim' },
      { ad: 'bal', miktar: 4, birim: 'tatlı kaşığı', not: 'isteğe göre' },
    ],
    adimlar: [
      {
        baslik: 'Suyu baharatla kaynat',
        aciklama: 'Suyu tarçın çubuğu ve karanfille birlikte demliğin altında ya da küçük bir tencerede kaynat.',
        sureSn: 300,
      },
      {
        baslik: 'Ihlamuru ekle, ateşi kapat',
        aciklama:
          'Su kaynayınca ateşi kapat ve ıhlamuru ekle. Ihlamur kaynatılmaz, sıcak suda demlenir; kaynarsa acılaşır.',
      },
      {
        baslik: 'Kapağı kapalı demle',
        aciklama: 'Kapağını kapatıp 5-7 dakika demlenmeye bırak; renk koyu bal tonuna gelmeli.',
        sureSn: 420,
        beklemeAdimi: true,
      },
      {
        baslik: 'Süz, balla tatlandır',
        aciklama:
          'Bardaklara süz, her bardağa bir dilim limon koy. Balı ıhlamur biraz ılınınca ekle ki aroması kaybolmasın.',
      },
    ],
    pufNoktasi:
      'Aktardan alırken yaprağı az, sarı çiçeği bol ıhlamuru seç; kokunun ve o tatlımsı tadın tamamı çiçektedir. Tozlaşmış, kırık ıhlamur bulanık ve acı demlenir.',
  },
  {
    id: 'gul-serbeti',
    baslik: 'Gül Şerbeti',
    altBaslik: 'Saray sofralarının gül kokulu, pembe ve buz gibi şerbeti; iftarın en zarif kadehi',
    kategori: 'icecek',
    koleksiyonlar: ['osmanli-saray', 'osmanli', 'ramazan', 'demlik-fincan'],
    emoji: '🌹',
    porsiyon: 6,
    hazirlikDk: 10,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 120,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'su', miktar: 1, birim: 'lt' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı' },
      { ad: 'gül suyu', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'kurutulmuş gül yaprağı', miktar: 2, birim: 'yemek kaşığı', not: 'yenilebilir, ilaçsız' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'vişne', miktar: 10, birim: 'adet', not: 'renk için, isteğe göre' },
      { ad: 'buz', miktar: 12, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'Şekerli suyu kaynat',
        aciklama: 'Suyu ve şekeri tencereye al, şeker eriyene kadar karıştırarak bir taşım kaynat.',
        sureSn: 240,
      },
      {
        baslik: 'Gül yapraklarını demle',
        aciklama:
          'Ocağı kapat, gül yapraklarını ve renk vermesi için ezilmiş vişneleri ekle. Kapağı kapalı 20 dakika demlendir.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Süz ve gül suyunu ekle',
        aciklama:
          'Şerbeti ince süzgeçten geçir. Limon suyunu ve gül suyunu ekleyip karıştır; limon şerbetin rengini pembeye çevirir.',
      },
      {
        baslik: 'Buzdolabında soğut',
        aciklama: 'Sürahiye alıp en az 2 saat buzdolabında soğut.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buzla servis et',
        aciklama: 'Kadehlere buz koyup şerbeti doldur, üzerine bir iki gül yaprağı bırak.',
      },
    ],
    pufNoktasi:
      'Gül suyunu kaynayan şerbete asla ekleme; ısı o uçucu kokuyu yok eder. Şerbet tamamen ılındıktan sonra ekle, tadına bakarak kaşık kaşık art; fazlası sabun gibi gelir.',
  },
  {
    id: 'kizilcik-serbeti',
    baslik: 'Kızılcık Şerbeti',
    altBaslik: 'Osmanlı şerbetçilerinin mayhoş, yakut kırmızısı yaz serinletici',
    kategori: 'icecek',
    koleksiyonlar: ['osmanli-saray', 'osmanli', 'ramazan', 'demlik-fincan'],
    emoji: '🍒',
    porsiyon: 8,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 130,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [8, 9, 10],
    malzemeler: [
      { ad: 'kızılcık', miktar: 500, birim: 'g', not: 'taze ya da dondurulmuş' },
      { ad: 'su', miktar: 2, birim: 'lt' },
      { ad: 'toz şeker', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'karanfil', miktar: 4, birim: 'adet' },
      { ad: 'tarçın', miktar: 1, birim: 'adet', not: 'çubuk' },
      { ad: 'buz', miktar: 16, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'Kızılcıkları yıka',
        aciklama: 'Kızılcıkların saplarını ayıkla, bol suda yıkayıp süzdür.',
      },
      {
        baslik: 'Kızılcıkları haşla',
        aciklama:
          'Kızılcıkları 2 litre suyla tencereye al. Kaynayınca kısık ateşte meyveler çatlayıp dağılana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Ez ve süz',
        aciklama:
          'Meyveleri kaşıkla hafifçe ezip suyunu tel süzgeçten, sonra tülbentten geçir. Çekirdekler ve posa süzgeçte kalsın.',
      },
      {
        baslik: 'Şeker ve baharatla kaynat',
        aciklama:
          'Süzülen suyu şeker, karanfil ve tarçınla yeniden ocağa koy; şeker eriyip bir taşım kaynayana kadar 5 dakika pişir.',
        sureSn: 300,
      },
      {
        baslik: 'Soğut ve servis et',
        aciklama: 'Baharatları çıkar, şerbeti şişelere doldurup buzdolabında soğut. Buzlu bardaklarda servis et.',
        sureSn: 10800,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kızılcık ekşiliği yıldan yıla çok değişir; şekeri iki seferde ekle ve soğuduktan sonra son kararı ver, çünkü soğuk şerbet sıcakken tadıldığından daha az tatlı gelir.',
  },
  {
    id: 'altin-sut',
    baslik: 'Zerdeçallı Altın Süt',
    altBaslik: 'Zerdeçal, tarçın ve zencefille ısıtan, uykudan önce içilen sarı süt',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', '15-dakika', 'yeni-nesil'],
    emoji: '🥛',
    porsiyon: 2,
    hazirlikDk: 2,
    pisirmeDk: 6,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 160,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'süt', miktar: 2, birim: 'su bardağı' },
      { ad: 'zerdeçal', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'zencefil', miktar: 5, birim: 'g', not: 'taze rendelenmiş' },
      { ad: 'karabiber', miktar: 1, birim: 'tutam' },
      { ad: 'bal', miktar: 2, birim: 'tatlı kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Baharatları sütle çırp',
        aciklama:
          'Sütü küçük bir cezveye ya da sos tenceresine al. Zerdeçalı, tarçını, zencefili ve karabiberi ekleyip topaksız olana kadar çırp.',
      },
      {
        baslik: 'Kısık ateşte ısıt',
        aciklama:
          'Ara ara çırparak buhar çıkana kadar ısıt; kaynatma, ilk kabarcıklar görününce ateşi kapat.',
        sureSn: 300,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Kapağını kapatıp 2 dakika beklet ki baharatlar sütü iyice renklendirsin.',
        sureSn: 120,
        beklemeAdimi: true,
      },
      {
        baslik: 'Süz, balla tatlandır',
        aciklama: 'İnce süzgeçten fincanlara süz, balı ekleyip karıştır. Üstüne bir tutam tarçın serp.',
      },
    ],
    pufNoktasi:
      'Karabiberi atlama: zerdeçalın etken maddesi karabiberle birlikte vücut tarafından çok daha iyi emilir. Bir tutam yeter, tadını hissettirmez.',
  },
  {
    id: 'chai-latte',
    baslik: 'Chai Latte',
    altBaslik: 'Hint usulü baharatlı demleme çay ve sütle köpüklü, kafe usulü bir fincan',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', 'yeni-nesil'],
    emoji: '☕',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 150,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'siyah çay', miktar: 2, birim: 'tatlı kaşığı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı' },
      { ad: 'süt', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'tarçın', miktar: 1, birim: 'adet', not: 'çubuk' },
      { ad: 'karanfil', miktar: 4, birim: 'adet' },
      { ad: 'kakule', miktar: 4, birim: 'adet', not: 'hafifçe ezilmiş' },
      { ad: 'zencefil', miktar: 10, birim: 'g', not: 'ince dilimlenmiş' },
      { ad: 'karabiber', miktar: 1, birim: 'tutam', not: 'tane, ezilmiş' },
      { ad: 'bal', miktar: 2, birim: 'tatlı kaşığı', not: 'ya da toz şeker' },
    ],
    adimlar: [
      {
        baslik: 'Baharatları suda kaynat',
        aciklama:
          'Suyu tarçın, karanfil, kakule, zencefil ve karabiberle küçük bir tencereye al. Kaynayınca kısık ateşte 5 dakika pişir.',
        sureSn: 300,
      },
      {
        baslik: 'Çayı ekleyip demle',
        aciklama: 'Siyah çayı ekle, 2 dakika kaynat; su koyu kehribar rengini alsın.',
        sureSn: 120,
      },
      {
        baslik: 'Sütü ekle',
        aciklama: 'Sütü ilave edip kabarana kadar ısıt, taşmasın diye başında dur.',
        sureSn: 180,
      },
      {
        baslik: 'Süz ve köpürt',
        aciklama:
          'Fincanlara süz, balla tatlandır. Köpük istersen süzdüğün çayı kavanozda sıkıca kapatıp 20 saniye çalkala ya da süt köpürtücüden geçir.',
      },
    ],
    pufNoktasi:
      'Çayı sütten önce suyla demle: süt tanenleri bağladığı için doğrudan sütte demlenen çay sönük kalır. Kakule bulamazsan bir tutam muskat da iyi gider.',
  },
  {
    id: 'ev-usulu-latte',
    baslik: 'Ev Usulü Latte',
    altBaslik: 'Makine yok, sorun yok: kavanozda köpürtülen sıcak süt ve yoğun kahveyle latte',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', '15-dakika'],
    emoji: '☕',
    porsiyon: 1,
    hazirlikDk: 3,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 120,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'filtre kahve', miktar: 2, birim: 'yemek kaşığı', not: 'ince çekilmiş' },
      { ad: 'su', miktar: 0.5, birim: 'çay bardağı', not: 'kaynamış, hafif ılınmış' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', not: 'tam yağlı, soğuk' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', not: 'isteğe göre' },
    ],
    adimlar: [
      {
        baslik: 'Yoğun kahveyi demle',
        aciklama:
          'Kahveyi küçük bir french press ya da bardağa koy, üzerine 90°C civarındaki suyu dök. 4 dakika demledikten sonra ince süzgeçten süz; espresso kadar koyu olmalı.',
        sureSn: 240,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sütü kavanozda çalkala',
        aciklama:
          'Soğuk sütü kapaklı bir cam kavanozun yarısına kadar doldur. Kapağı sıkıca kapat ve hacmi iki katına çıkana kadar 30-40 saniye kuvvetlice çalkala.',
      },
      {
        baslik: 'Köpüğü ısıtıp sabitle',
        aciklama:
          'Kapağı açıp kavanozu mikrodalgada 30 saniye ısıt; köpük yükselir ve sabitlenir. Mikrodalga yoksa sütü önce ısıtıp sonra french pressin pistonuyla pompala.',
        sureSn: 30,
      },
      {
        baslik: 'Fincanda birleştir',
        aciklama:
          'Kahveyi fincana al, isteğe göre şekeri karıştır. Köpüğü kaşıkla tutarak sıcak sütü dök, en son köpüğü üstüne kaşıkla yerleştir.',
      },
    ],
    pufNoktasi:
      'Köpük için yağlı süt şart: tam yağlı süt kadifemsi ve kalıcı köpük yapar, yağsız süt hızlı köpürür ama bir dakikada söner. Kavanozu yarıdan fazla doldurma, süte hareket alanı kalsın.',
  },
  {
    id: 'frappe',
    baslik: 'Frappe',
    altBaslik: 'Granül kahve, şeker ve buzla çalkalanan Yunan usulü köpük köpük soğuk kahve',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', '15-dakika', 'yeni-nesil'],
    emoji: '🧋',
    porsiyon: 1,
    hazirlikDk: 5,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 110,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [5, 6, 7, 8, 9],
    malzemeler: [
      { ad: 'granül kahve', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'toz şeker', miktar: 2, birim: 'çay kaşığı', not: 'isteğe göre azalt' },
      { ad: 'su', miktar: 1, birim: 'çay bardağı', not: 'buz gibi' },
      { ad: 'buz', miktar: 5, birim: 'adet' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı', not: 'soğuk' },
    ],
    adimlar: [
      {
        baslik: 'Kahve ve şekeri karıştır',
        aciklama:
          'Granül kahveyi ve şekeri kapaklı bir kavanoza ya da shaker’a koy, üzerine 3 yemek kaşığı soğuk su ekle.',
      },
      {
        baslik: 'Kuvvetlice çalkala',
        aciklama:
          'Kapağı sıkıca kapat ve karışım açık kahverengi, kalın bir köpüğe dönüşene kadar 30-40 saniye çalkala. Mikser kullanıyorsan 1 dakika yeter.',
        sureSn: 40,
      },
      {
        baslik: 'Buzlu bardağa dök',
        aciklama: 'Uzun bir bardağı buzla doldur, köpüğü üzerine dök; köpük bardağın yarısını kaplamalı.',
      },
      {
        baslik: 'Süt ve suyla tamamla',
        aciklama:
          'Soğuk sütü ve kalan suyu yavaşça ekle; köpük yükselip en üstte kalsın. Kalın pipetle karıştırarak iç.',
      },
    ],
    pufNoktasi:
      'Frappe yalnızca granül (instant) kahveyle köpürür; filtre ya da Türk kahvesi bu köpüğü vermez. Su ne kadar soğuksa köpük o kadar sıkı olur.',
  },
  {
    id: 'mango-lassi',
    baslik: 'Mango Lassi',
    altBaslik: 'Hindistan’ın yoğurtlu, kakuleli, kadifemsi mango içeceği; ayranın tatlı kuzeni',
    kategori: 'icecek',
    koleksiyonlar: ['15-dakika', 'yeni-nesil'],
    emoji: '🥭',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 220,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'mango', miktar: 1, birim: 'adet', not: 'iyice olgun, soyulmuş' },
      { ad: 'yoğurt', miktar: 1, birim: 'su bardağı', not: 'soğuk' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı', not: 'soğuk' },
      { ad: 'bal', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'kakule', miktar: 1, birim: 'tutam', not: 'toz' },
      { ad: 'buz', miktar: 4, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'Mangoyu doğra',
        aciklama: 'Mangonun kabuğunu soy, çekirdeğin etrafındaki etli kısmı keserek iri parçalara ayır.',
      },
      {
        baslik: 'Hepsini blenderda çek',
        aciklama:
          'Mangoyu, yoğurdu, sütü, balı, kakuleyi ve buzu blendera al. Köpüklü ve pürüzsüz olana kadar 1 dakika çek.',
        sureSn: 60,
      },
      {
        baslik: 'Kıvamı ayarla, servis et',
        aciklama:
          'Çok koyu gelirse birkaç kaşık süt ekle. Bardaklara paylaştır, üzerine bir tutam kakule serp ve hemen iç.',
      },
    ],
    pufNoktasi:
      'Taze mango bulamazsan dondurulmuş mango küpleri kullan; hem buza gerek kalmaz hem de lassi daha kremsi olur. Olgun olmayan mango ekşi ve lifli bir sonuç verir.',
  },
  {
    id: 'yesil-smoothie',
    baslik: 'Yeşil Smoothie',
    altBaslik: 'Ispanak, yeşil elma, muz ve zencefil; meyve tatlılığında enerji veren yeşil bardak',
    kategori: 'icecek',
    koleksiyonlar: ['fit', '15-dakika', 'yeni-nesil'],
    emoji: '🥬',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 150,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'ıspanak', miktar: 50, birim: 'g', not: 'bir avuç taze yaprak' },
      { ad: 'muz', miktar: 1, birim: 'adet', not: 'dilimlenip dondurulmuş' },
      { ad: 'elma', miktar: 1, birim: 'adet', not: 'yeşil, çekirdeksiz' },
      { ad: 'salatalık', miktar: 0.5, birim: 'adet' },
      { ad: 'zencefil', miktar: 5, birim: 'g', not: 'soyulmuş' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'soğuk' },
    ],
    adimlar: [
      {
        baslik: 'Sebze ve meyveyi hazırla',
        aciklama: 'Ispanağı yıka, elmayı ve salatalığı iri doğra. Zencefili ince dilimle.',
      },
      {
        baslik: 'Önce yeşillikleri çek',
        aciklama:
          'Blendera önce suyu, ıspanağı ve salatalığı koy; yapraklar tamamen kaybolana kadar 30 saniye çek.',
        sureSn: 30,
      },
      {
        baslik: 'Meyveleri ekle',
        aciklama:
          'Donmuş muzu, elmayı, zencefili ve limon suyunu ekleyip pürüzsüz ve kremsi olana kadar 1 dakika daha çek.',
        sureSn: 60,
      },
      {
        baslik: 'Hemen servis et',
        aciklama: 'Bardaklara dök ve bekletmeden iç; beklerse rengi koyulaşır ve ayrışır.',
      },
    ],
    pufNoktasi:
      'Smoothie’ye buz yerine donmuş muz koy: hem kremsi bir doku verir hem de ıspanağın ot tadını tamamen kapatır. Yeşil tadı yeni deniyorsan ıspanakla başla, karalahanaya sonra geç.',
  },
  {
    id: 'menengic-kahvesi',
    baslik: 'Menengiç Kahvesi',
    altBaslik: 'Antep’in yabani fıstığından, kafeinsiz, sütlü ve fıstık aromalı kadife kahvesi',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', '15-dakika'],
    emoji: '☕',
    porsiyon: 2,
    hazirlikDk: 2,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 150,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'menengiç ezmesi', miktar: 2, birim: 'tatlı kaşığı' },
      { ad: 'süt', miktar: 2, birim: 'çay bardağı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', not: 'isteğe göre' },
    ],
    adimlar: [
      {
        baslik: 'Ezmeyi sütle aç',
        aciklama:
          'Menengiç ezmesini cezveye al, sütün birkaç kaşığıyla topak kalmayana kadar ez. Ardından kalan sütü ve isteğe göre şekeri ekle.',
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Cezveyi kısık ateşe koy, sürekli karıştırarak ısıt. Süt kabarmaya başlayıp yüzeyde köpük toplandığında ateşten al.',
        sureSn: 240,
      },
      {
        baslik: 'Köpüğüyle fincana al',
        aciklama:
          'Önce köpüğü kaşıkla fincanlara paylaştır, sonra kahveyi yavaşça doldur. Yanında bir bardak suyla sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Menengiç ezmesinin yağı yüzeye çıkar; kavanozu kullanmadan önce iyice karıştır. Kaynamaya bırakırsan süt kesilmiş gibi tanelenir, ilk kabarmada ocaktan al.',
  },
  {
    id: 'seftalili-buzlu-cay',
    baslik: 'Şeftalili Buzlu Çay',
    altBaslik: 'Evde demlenen siyah çay ve taze şeftali şurubuyla, şişedekinden çok daha ferah',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', 'yeni-nesil'],
    emoji: '🍑',
    porsiyon: 6,
    hazirlikDk: 10,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 90,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'siyah çay', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 1, birim: 'lt' },
      { ad: 'şeftali', miktar: 3, birim: 'adet', not: 'olgun, dilimlenmiş' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'taze nane', miktar: 4, birim: 'dal' },
      { ad: 'buz', miktar: 18, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'Şeftali şurubunu pişir',
        aciklama:
          'İki şeftaliyi şeker ve yarım su bardağı suyla küçük bir tencereye al. Şeftaliler dağılana kadar 10 dakika pişir, kaşıkla ezip süz.',
        sureSn: 600,
      },
      {
        baslik: 'Çayı demle',
        aciklama:
          'Kalan suyu kaynatıp ocaktan al, çayı ekle ve 5 dakika demlendir. Fazla bekletme; buzlu çay acı olmamalı.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Birleştir ve soğut',
        aciklama:
          'Çayı süzüp şeftali şurubu ve limon suyuyla karıştır. Oda sıcaklığına gelince sürahiye alıp buzdolabında 2 saat soğut.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Buz, şeftali ve naneyle servis et',
        aciklama:
          'Bardaklara buz, kalan şeftali dilimleri ve nane yaprakları koy, buzlu çayı üzerine doldur.',
      },
    ],
    pufNoktasi:
      'Sıcak çayı doğrudan buzdolabına koyma, bulanıklaşır. Önce tezgâhta oda sıcaklığına gelsin; berrak, parlak bir buzlu çay için sabırlı ol.',
  },
  {
    id: 'cilekli-milkshake',
    baslik: 'Çilekli Milkshake',
    altBaslik: 'Taze çilek ve vanilyalı dondurmayla pembe, köpüklü ve kalın pipetlik',
    kategori: 'icecek',
    koleksiyonlar: ['15-dakika'],
    emoji: '🍓',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6, 7],
    malzemeler: [
      { ad: 'çilek', miktar: 250, birim: 'g', not: 'sapları ayıklanmış' },
      { ad: 'vanilyalı dondurma', miktar: 250, birim: 'g', not: '3-4 top' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', not: 'soğuk' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', not: 'çilek ekşiyse' },
    ],
    adimlar: [
      {
        baslik: 'Çilekleri hazırla',
        aciklama: 'Çilekleri yıka, saplarını ayıkla. Süslemek için bir iki tanesini ayır.',
      },
      {
        baslik: 'Blenderda çek',
        aciklama:
          'Çilekleri, dondurmayı, sütü ve gerekiyorsa şekeri blendera al. Pürüzsüz ve köpüklü olana kadar 40-50 saniye çek.',
        sureSn: 45,
      },
      {
        baslik: 'Bardaklara dök',
        aciklama:
          'Soğutulmuş bardaklara doldur, kenarına bir çilek tak ve kalın pipetle hemen servis et.',
      },
    ],
    pufNoktasi:
      'Bardakları 10 dakika dondurucuda tut; milkshake daha uzun süre kalın kalır. Fazla blenderda çekme: dondurma ısınırsa kıvam incelir, köpük söner.',
  },
];

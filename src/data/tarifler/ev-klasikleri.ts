import type { Tarif } from '@/types/tarif';

// v2 ev klasikleri paketi — Türk evlerinde her hafta pişen tavuk, kuzu/dana ve kıymalı
// sebze yemekleri. "Annemin yaptığı" lezzetler; özgün metinler, denenmiş ev oranları.
export const EV_KLASIKLERI: Tarif[] = [
  // ————————————————————————————————— TAVUK
  {
    id: 'firinda-butun-tavuk',
    baslik: 'Fırında Bütün Tavuk',
    altBaslik: 'Limonlu kekikli tereyağıyla deri altından tatlanan, patates yatağında çıtır tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', '101'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 80,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'bütün tavuk', miktar: 1, birim: 'adet', not: 'yaklaşık 1,5 kg' },
      { ad: 'patates', miktar: 6, birim: 'adet', not: 'orta boy, iri dilimli' },
      { ad: 'limon', miktar: 1, birim: 'adet' },
      { ad: 'sarımsak', miktar: 6, birim: 'diş' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', not: 'oda sıcaklığında' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1, birim: 'çay bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu kurula',
        aciklama:
          'Tavuğu yıkamadan kâğıt havluyla içini dışını iyice kurula; deri ne kadar kuru olursa o kadar çıtır kızarır. Fırını 200°C\'ye ısıt.',
      },
      {
        baslik: 'Tereyağlı harcı hazırla',
        aciklama:
          'Yumuşak tereyağını 2 diş ezilmiş sarımsak, limon kabuğu rendesi, kekik, toz biber, 1 çay kaşığı tuz ve karabiberle ezerek karıştır.',
      },
      {
        baslik: 'Harcı deri altına sür',
        aciklama:
          'Parmaklarınla göğüs ve but derisini etten nazikçe ayır, harcın yarısını deri altına yay. Kalanını derinin üstüne sür. Limonu ikiye kesip kalan sarımsaklarla tavuğun içine yerleştir.',
      },
      {
        baslik: 'Patatesleri tepsiye diz',
        aciklama:
          'Patatesleri zeytinyağı, kalan tuz ve biraz karabiberle harmanlayıp tepsiye yay, suyu ekle. Tavuğu göğsü yukarı bakacak şekilde patateslerin ortasına oturt.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Orta rafta yaklaşık 70 dakika pişir. Yarı yolda tepsideki suyla tavuğun üstünü bir kez yağla. Butun en kalın yerine bıçak batırınca berrak su çıkıyorsa tamamdır.',
        sureSn: 4200,
      },
      {
        baslik: 'Dinlendir ve parçala',
        aciklama:
          'Tavuğu tahtaya alıp üstünü gevşekçe folyoyla ört, 10 dakika dinlendir. Bu arada patatesleri fırında birkaç dakika daha kızart. Tavuğu parçalayıp patateslerle servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Mümkünse tavuğu bir gece önceden tuzlayıp buzdolabında üstü açık beklet; deri kurur, et suyunu içinde tutar ve fırından cam gibi çıtır bir kabukla çıkar.',
  },
  {
    id: 'tavuk-sinitzel',
    baslik: 'Tavuk Şinitzel',
    altBaslik: 'İncecik dövülmüş göğüs, altın rengi galeta kabuğu; limon sıkıp sıcak sıcak ye',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 600, birim: 'g', not: '2 bütün göğüs' },
      { ad: 'un', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 2, birim: 'adet' },
      { ad: 'süt', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'galeta unu', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'kızartmak için' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'servis için dilimli' },
    ],
    adimlar: [
      {
        baslik: 'Göğüsleri incelt',
        aciklama:
          'Her göğsü yatay olarak ikiye bölüp 4 parça elde et. Streç film arasında et döveceği ya da tencere dibiyle yarım santim kalınlığa gelene kadar eşit şekilde dövüp incelt.',
      },
      {
        baslik: 'Baharatla',
        aciklama: 'Etlerin iki yüzüne tuz, karabiber ve toz biber serp.',
      },
      {
        baslik: 'Pane istasyonunu kur',
        aciklama:
          'Üç ayrı tabak hazırla: birinde un, ikincisinde sütle çırpılmış yumurta, üçüncüsünde galeta unu.',
      },
      {
        baslik: 'Etleri kapla',
        aciklama:
          'Her parçayı önce una bulayıp fazlasını silkele, sonra yumurtaya batır, en son galeta ununa bastırmadan, hafifçe bula. Kaplananları tek kat halinde bir tepside beklet.',
      },
      {
        baslik: 'Kızgın yağda kızart',
        aciklama:
          'Geniş tavada yağı orta-yüksek ateşte ısıt (yağa attığın bir tutam galeta hemen cızırdamalı). Şinitzelleri tavayı kalabalık etmeden her yüzü 3-4 dakika, altın rengi olana kadar kızart.',
        sureSn: 420,
      },
      {
        baslik: 'Süzdür ve servis et',
        aciklama:
          'Kızaranları tel ızgara ya da kâğıt havlu üzerine al. Limon dilimleri, patates püresi veya yeşil salatayla hemen servis et.',
      },
    ],
    pufNoktasi:
      'Kızartırken tavayı hafifçe sallayıp sıcak yağı etin üstüne gezdir; galeta kabuğu etten ayrılıp kabarır ve restoranlardaki gibi dalgalı, çıtır bir görünüm alır.',
  },
  {
    id: 'kremali-mantarli-tavuk',
    baslik: 'Kremalı Mantarlı Tavuk',
    altBaslik: 'Sotelenmiş mantar ve kremanın sardığı yumuşacık tavuk; pilav ya da makarnayla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🍄',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 600, birim: 'g', not: 'şerit doğranmış' },
      { ad: 'mantar', miktar: 400, birim: 'g', not: 'dilimlenmiş' },
      { ad: 'krema', miktar: 200, birim: 'ml' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'ince kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu mühürle',
        aciklama:
          'Geniş tavada zeytinyağını iyice kızdır. Tavukları tek kat yay, suyunu salıp çekene ve kenarları hafif kızarana kadar yüksek ateşte çevir. Tuzunun yarısını serpip bir kaba al.',
        sureSn: 420,
      },
      {
        baslik: 'Mantarları sotele',
        aciklama:
          'Aynı tavaya tereyağını ekle, mantarları koy ve ilk 2 dakika karıştırmadan bırak. Saldıkları su tamamen çekilip mantarlar kızarmaya başlayana kadar pişir.',
        sureSn: 360,
      },
      {
        baslik: 'Soğan ve sarımsağı ekle',
        aciklama: 'Soğanı ekleyip yumuşayana kadar çevir, sarımsağı ve kekiği ekleyip kokusu çıkınca geç.',
        sureSn: 240,
      },
      {
        baslik: 'Kremayla buluştur',
        aciklama:
          'Tavukları tavaya geri al, kremayı, kalan tuzu ve karabiberi ekle. Kısık ateşte sos hafifçe koyulaşana kadar 5 dakika kaynat.',
        sureSn: 300,
      },
      {
        baslik: 'Maydanozla servis et',
        aciklama: 'Ocaktan alıp maydanozu serp. Tereyağlı pirinç pilavı ya da makarnayla sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Mantarları tuzlamadan ve kalabalık etmeden pişir; tuz erken girerse mantar suyunu salıp haşlanır, kızarmaz ve sos sulanır.',
  },
  {
    id: 'tavuk-kavurma',
    baslik: 'Biberli Tavuk Kavurma',
    altBaslik: 'Yüksek ateşte tavada kavrulan but etleri, sivri biber ve kekik; sossuz, kokulu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫑',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 700, birim: 'g', not: 'kemiksiz, kuşbaşı' },
      { ad: 'sivri biber', miktar: 5, birim: 'adet', not: 'halka doğranmış' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'kapya, şerit' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'yarım ay doğranmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu suyunu çekene dek kavur',
        aciklama:
          'Geniş tavada ya da sacda yağı dumanlanana kadar kızdır. Tavukları ekleyip önce saldığı suyu tamamen çektir, ardından her yanı kızarana kadar kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Soğanı ekle',
        aciklama: 'Soğanları ekle, yüksek ateşte sürekli çevirerek kenarları hafif yanık renge dönene kadar kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Biberleri kat',
        aciklama:
          'Sivri ve kapya biberleri ekle. Diriliklerini kaybetmeden, hafif ölene kadar 3 dakika çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Domates ve baharatı ekle',
        aciklama:
          'Domatesi, tuzu, karabiberi, pul biberi ve kekiği ekle. Domates suyunu çekene kadar 2-3 dakika daha çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Tereyağıyla parlat',
        aciklama: 'Ocağı kapatmadan hemen önce tereyağını ekleyip karıştır. Lavaş ya da bulgur pilavıyla servis et.',
      },
    ],
    pufNoktasi:
      'But eti göğüs gibi kurumaz; kavurmayı mutlaka butla yap ve tavayı çok kalabalık etme, gerekirse iki seferde kavur ki tavuk haşlanmasın.',
  },
  {
    id: 'tavuklu-patates-yemegi',
    baslik: 'Tavuklu Patates Yemeği',
    altBaslik: 'Salçalı suyunda pişen tavuk ve patates; ekmek banmalık, tencere yemeği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', '101'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 500, birim: 'g', not: 'kemiksiz, kuşbaşı' },
      { ad: 'patates', miktar: 4, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu kavur',
        aciklama: 'Tencerede yağı ısıt, tavukları suyunu salıp çekene ve hafif renk alana kadar kavur.',
        sureSn: 480,
      },
      {
        baslik: 'Soğan ve biberi ekle',
        aciklama: 'Soğanı ve biberi ekleyip soğan pembeleşene kadar çevir.',
        sureSn: 240,
      },
      {
        baslik: 'Salçaları kavur',
        aciklama: 'Domates ve biber salçasını ekle, kokusu çıkıp yağ kızıllaşana kadar 1-2 dakika kavur.',
        sureSn: 90,
      },
      {
        baslik: 'Patatesi ve suyu ekle',
        aciklama:
          'Patatesleri ekleyip salçaya bula. Sıcak suyu, tuzu ve baharatları ekle; su patateslerin üstünü ancak geçmeli.',
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Kaynayınca kapağı kapat, ateşi kıs. Patatesler yumuşayıp suyu hafif koyulaşana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 5 dakika kapağı kapalı beklet; suyu patateslere oturur. Pilav ve turşuyla servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Patatesleri doğradıktan sonra yıkama; üzerindeki nişasta pişerken suyu bağlar ve yemeğin sosu kendiliğinden kıvam alır.',
  },
  {
    id: 'sebzeli-tavuk-haslama',
    baslik: 'Sebzeli Tavuk Haşlama',
    altBaslik: 'Kemikli tavuk, havuç, patates ve kerevizle; hem çorba hem yemek, şifa niyetine',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', 'fit'],
    emoji: '🍲',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 55,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 800, birim: 'g', not: 'kemikli, 4 parça' },
      { ad: 'patates', miktar: 2, birim: 'adet', not: 'iri küp' },
      { ad: 'havuç', miktar: 2, birim: 'adet', not: 'iri halka' },
      { ad: 'kereviz', miktar: 0.5, birim: 'adet', not: 'küçük, iri küp' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ikiye kesilmiş' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı', not: 'tane ya da çekilmiş' },
      { ad: 'su', miktar: 2, birim: 'lt' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu soğuk suya koy',
        aciklama:
          'Tavuk parçalarını soğuk suyla tencereye al ve orta ateşte kaynamaya bırak. Yüzeyde biriken köpüğü kaşıkla topla.',
        sureSn: 600,
      },
      {
        baslik: 'Soğan ve sarımsağı ekle',
        aciklama:
          'Köpük bitince soğanı, sarımsakları ve karabiberi ekle. Kapağı aralık bırakıp kısık ateşte 25 dakika pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Sebzeleri ekle',
        aciklama:
          'Önce havuç ve kerevizi, 5 dakika sonra patatesi ekle. Tuzu ilave edip sebzeler yumuşayana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Limon ve maydanozla bitir',
        aciklama:
          'Soğanı çıkar, limon suyunu ekle. Tavukları ve sebzeleri derin tabaklara paylaştır, üzerine bolca suyundan koyup maydanoz serp.',
      },
    ],
    pufNoktasi:
      'Suyu hiç fokurdatmadan, hafif titreyecek kadar kısık ateşte pişir; et suyu bulanmaz, tavuk da lif lif dağılmadan yumuşacık olur.',
  },
  {
    id: 'tavuklu-bezelye',
    baslik: 'Tavuklu Bezelye Yemeği',
    altBaslik: 'Taze bezelye, havuç ve küp tavukla bahar tenceresi; dereotuyla tatlanır',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫛',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6],
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 400, birim: 'g', not: 'küp doğranmış' },
      { ad: 'bezelye', miktar: 500, birim: 'g', not: 'taze ya da dondurulmuş' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu ve soğanı kavur',
        aciklama:
          'Yağı tencerede ısıt, tavukları suyunu çekene kadar kavur. Soğanı ekleyip yumuşayana dek çevir.',
        sureSn: 480,
      },
      {
        baslik: 'Salçayı ekle',
        aciklama: 'Salçayı ekleyip 1 dakika kavur, ardından havuç ve patatesi ilave edip 2 dakika çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Bezelye ve suyu ekle',
        aciklama:
          'Bezelyeyi, sıcak suyu, tuzu, şekeri ve karabiberi ekle. Kaynayınca ateşi kısıp kapağı kapat.',
      },
      {
        baslik: 'Yumuşayana kadar pişir',
        aciklama: 'Bezelyeler ve havuçlar yumuşayana kadar kısık ateşte pişir; dondurulmuş bezelyede süre kısalır.',
        sureSn: 1200,
      },
      {
        baslik: 'Dereotuyla bitir',
        aciklama: 'Ocaktan almadan dereotunu ekle, 1 dakika sonra kapat. Pilav ve yoğurtla servis et.',
      },
    ],
    pufNoktasi:
      'Bir çay kaşığı şeker bezelyenin tatlılığını öne çıkarır ve salçanın ekşiliğini dengeler; tadı değil, rengi ve aroması değişir.',
  },
  {
    id: 'firinda-tavuk-tandir',
    baslik: 'Fırında Tavuk Tandır',
    altBaslik: 'Folyo altında saatlerce kendi suyunda pişen, kemikten kendiliğinden ayrılan but',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'meal-prep'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 90,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 1200, birim: 'g', not: '4 bütün but, kemikli derili' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'kalın halka' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', not: 'eritilmiş' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ezilmiş' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1, birim: 'çay bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Sosu hazırla',
        aciklama:
          'Salçayı, eritilmiş tereyağını, zeytinyağını, sarımsağı ve tüm baharatları bir kasede karıştırıp sürülebilir bir sos yap.',
      },
      {
        baslik: 'Butları marine et',
        aciklama:
          'Butların her yanına, özellikle deri altına sosu iyice sür. Üstünü kapatıp buzdolabında en az 30 dakika beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Soğan yatağı kur',
        aciklama:
          'Fırını 170°C\'ye ısıt. Soğan halkalarını fırın kabının dibine yay, suyu ekle ve butları deri yukarı bakacak şekilde üstüne diz.',
      },
      {
        baslik: 'Folyo altında pişir',
        aciklama:
          'Kabın üstünü folyoyla sıkıca, buhar kaçmayacak şekilde kapat. Et kemikten kolayca ayrılana kadar pişir.',
        sureSn: 4500,
      },
      {
        baslik: 'Folyoyu açıp kızart',
        aciklama:
          'Folyoyu kaldır, fırını 220°C\'ye çıkar. Kaptaki suyu butların üstüne gezdirip derileri kızarana kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Didikle ve servis et',
        aciklama:
          'Butları isteğe göre bütün ya da kemiklerinden ayırıp iri didiklenmiş olarak pirinç pilavının üstüne koy, kaptaki sostan gezdir.',
      },
    ],
    pufNoktasi:
      'Tandır kıvamının sırrı folyonun sızdırmazlığı: kenarları iki kat kıvırarak kapat; buhar kaçarsa et kurur, kemikten ayrılmaz.',
  },
  {
    id: 'izgara-tavuk-kofte',
    baslik: 'Izgara Tavuk Köfte',
    altBaslik: 'Baharatlı, maydanozlu, sulu tavuk köfteler; hafif akşamlar ve beslenme kutusu için',
    kategori: 'ana-yemek',
    koleksiyonlar: ['fit', 'meal-prep'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 500, birim: 'g', not: 'kıyma makinesinden çekilmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'galeta unu', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı', not: 'tavayı yağlamak için' },
    ],
    adimlar: [
      {
        baslik: 'Harcı yoğur',
        aciklama:
          'Tavuk kıymasını soğan, sarımsak, galeta unu, yumurta, maydanoz ve tüm baharatlarla bir kaba al. 3-4 dakika, harç birbirine bağlanana kadar yoğur.',
      },
      {
        baslik: 'Buzdolabında dinlendir',
        aciklama:
          'Tavuk harcı yumuşaktır; üstünü kapatıp en az 30 dakika buzdolabında beklet ki kolay şekil alsın.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şekil ver',
        aciklama:
          'Ellerini ıslatarak harçtan ceviz büyüklüğünde parçalar al, parmak kalınlığında yassı köfteler yap.',
      },
      {
        baslik: 'Izgarada pişir',
        aciklama:
          'Döküm ızgara tavasını iyice ısıt, zeytinyağıyla hafifçe yağla. Köfteleri her yüzü 4-5 dakika, içi beyazlaşana kadar pişir.',
        sureSn: 540,
      },
      {
        baslik: 'Servis et',
        aciklama: 'Közlenmiş biber, yoğurt ve bulgur pilavı ya da bol yeşillikli salatayla servis et.',
      },
    ],
    pufNoktasi:
      'Göğüs etine bir parça but karıştırırsan (yarı yarıya) köfteler çok daha sulu olur; sadece göğüsle yapıyorsan pişirme süresini uzatma.',
  },
  {
    id: 'limonlu-izgara-tavuk-gogsu',
    baslik: 'Limonlu Izgara Tavuk Göğsü',
    altBaslik: 'Limon kabuğu ve kekikle marine edilmiş, kurumayan, sulu ızgara göğüs',
    kategori: 'ana-yemek',
    koleksiyonlar: ['fit', 'meal-prep'],
    emoji: '🍋',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 240,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 600, birim: 'g', not: '2 bütün göğüs' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'kabuğu rendelenmiş, suyu sıkılmış' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tatlı toz biber', miktar: 0.5, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Göğüsleri eşit kalınlıkta yap',
        aciklama:
          'Göğüsleri yatay ikiye bölüp 4 parça yap ya da streç arasında hafifçe dövüp her yerini 1,5 cm kalınlığa getir; böylece eşit pişer.',
      },
      {
        baslik: 'Marine et',
        aciklama:
          'Limon kabuğu ve suyu, zeytinyağı, sarımsak, kekik, toz biber, tuz ve karabiberi karıştır. Etleri bu sosa bulayıp buzdolabında 30 dakika beklet; 2 saati geçirme.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Izgara tavasını kızdır',
        aciklama: 'Döküm ızgara tavasını ya da kalın tabanlı tavayı orta-yüksek ateşte iyice ısıt.',
        sureSn: 180,
      },
      {
        baslik: 'Göğüsleri pişir',
        aciklama:
          'Etlerin fazla sosunu sıyırıp tavaya koy. Her yüzü 5-6 dakika, ızgara izleri belirginleşene ve içi beyazlaşana kadar pişir; sık sık çevirme.',
        sureSn: 660,
      },
      {
        baslik: 'Dinlendir ve dilimle',
        aciklama:
          'Etleri tahtaya alıp 5 dakika dinlendir, sonra lifine ters dilimle. Salata, bulgur ya da haşlanmış sebzeyle servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Pişirmeden önce göğüsleri 1 litre suya 1 yemek kaşığı tuz kattığın salamurada 30 dakika bekletirsen, fırın ya da ızgarada asla kuru lastik gibi olmaz.',
  },

  // ————————————————————————————————— KUZU & DANA
  {
    id: 'kuzu-tandir',
    baslik: 'Kuzu Tandır',
    altBaslik: 'Fırında folyo altında saatlerce pişen, çatalla dağılan ev usulü kuzu kol',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'ramazan'],
    emoji: '🍖',
    porsiyon: 6,
    hazirlikDk: 20,
    pisirmeDk: 240,
    zorluk: 'orta',
    kaloriPerPorsiyon: 620,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 1.5, birim: 'kg', not: 'kuzu kol, kemikli, 4-5 iri parça' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'kalın halka' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'sarımsak', miktar: 6, birim: 'diş', not: 'bütün' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti oda sıcaklığına getir',
        aciklama:
          'Eti pişirmeden 30 dakika önce buzdolabından çıkar. Kâğıt havluyla kurulayıp tuz, karabiber, kimyon ve kekikle her yanını ov.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sebze yatağını hazırla',
        aciklama:
          'Fırını 160°C\'ye ısıt. Derin fırın kabının dibine soğan ve domates dilimlerini yay, sarımsakları aralara serpiştir.',
      },
      {
        baslik: 'Eti yerleştir',
        aciklama:
          'Et parçalarını sebzelerin üstüne yağlı tarafları yukarı gelecek şekilde diz, tereyağını parçalar halinde üstlerine bırak. Sıcak suyu kabın kenarından dök.',
      },
      {
        baslik: 'Folyo altında yavaş pişir',
        aciklama:
          'Kabı iki kat folyoyla kenarlarını sıkıca kıvırarak kapat. Et kemikten kendiliğinden ayrılacak kıvama gelene kadar fırında pişir.',
        sureSn: 12600,
      },
      {
        baslik: 'Folyoyu açıp kızart',
        aciklama:
          'Folyoyu kaldır, fırını 220°C\'ye çıkar. Kaptaki suyu etin üstüne gezdirerek yüzeyi kızarana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Dinlendir ve servis et',
        aciklama:
          'Eti 10 dakika dinlendir, kemiklerinden ayırıp iri parçalar halinde pirinç pilavının üstüne koy; kaptaki sosu süzüp üstüne gezdir.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tandıra tuzunu bir gece önceden ver: tuzlanıp buzdolabında bekleyen et pişerken suyunu kaybetmez, lezzet kemiğe kadar işler.',
  },
  {
    id: 'firinda-kuzu-incik',
    baslik: 'Fırında Kuzu İncik',
    altBaslik: 'Sebzelerle birlikte fırında ağır ağır pişen, kemikten sıyrılan yumuşacık incik',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍖',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 180,
    zorluk: 'orta',
    kaloriPerPorsiyon: 580,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuzu incik', miktar: 4, birim: 'adet' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'iri doğranmış' },
      { ad: 'havuç', miktar: 2, birim: 'adet', not: 'iri halka' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'iri küp' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'sarımsak', miktar: 6, birim: 'diş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'İncikleri mühürle',
        aciklama:
          'İncikleri tuz ve karabiberle ov. Geniş tencerede zeytinyağını kızdırıp incikleri her yanı kızarana kadar çevirerek mühürle, bir kenara al.',
        sureSn: 600,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama:
          'Aynı tencerede soğan ve sarımsağı yumuşat. Salçayı ekleyip kavur, rendelenmiş domatesi, kekiği ve sıcak suyu ekleyip bir taşım kaynat; dipteki kızarmış parçaları kazı.',
        sureSn: 420,
      },
      {
        baslik: 'Fırın kabına diz',
        aciklama:
          'Fırını 170°C\'ye ısıt. Havuç ve patatesi fırın kabına yay, incikleri üstlerine oturt, sosu üzerlerine dök.',
      },
      {
        baslik: 'Folyo altında pişir',
        aciklama:
          'Kabı folyoyla sıkıca kapat. Et kemikten kolayca sıyrılana kadar pişir; arada bir kez inciklerin altını üstüne çevir.',
        sureSn: 9000,
      },
      {
        baslik: 'Açıp kızart',
        aciklama: 'Folyoyu kaldır, 200°C\'de incikler parlak bir renk alana ve sos koyulaşana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Servis et',
        aciklama: 'Her tabağa bir incik ve sebzelerden koy, sosunu gezdir. Yanına pirinç pilavı ya da patates püresi yakışır.',
      },
    ],
    pufNoktasi:
      'Mühürleme adımını atlama: eti kızartmak hem tencerede lezzetli bir taban bırakır hem de fırında uzun pişerken etin dağılmadan yumuşamasını sağlar.',
  },
  {
    id: 'kuzu-pirzola-izgara',
    baslik: 'Kuzu Pirzola',
    altBaslik: 'Soğan suyu ve kekikle marine, kızgın tavada mühürlenen içi pembe pirzolalar',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🥩',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 800, birim: 'g', not: 'kuzu pirzola, yaklaşık 12 adet' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', not: 'pişince' },
    ],
    adimlar: [
      {
        baslik: 'Marine sosunu hazırla',
        aciklama:
          'Soğan suyunu, zeytinyağını, sarımsağı, kekiği, karabiberi ve pul biberi karıştır. Tuz ekleme; tuz eti marinede kurutur.',
      },
      {
        baslik: 'Pirzolaları marine et',
        aciklama:
          'Pirzolaları sosa bula, üstünü kapatıp buzdolabında en az 1 saat beklet. Pişirmeden 20 dakika önce dışarı al.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavayı çok iyi kızdır',
        aciklama:
          'Döküm ızgara tavasını ya da kalın tabanlı tavayı yağ eklemeden, dumanlanmaya başlayana kadar yüksek ateşte ısıt.',
        sureSn: 240,
      },
      {
        baslik: 'Pirzolaları pişir',
        aciklama:
          'Pirzolaları tavaya aralıklı diz, her yüzü 3-4 dakika pişir. İçi pembe kalsın istiyorsan 3 dakikada çevir; iyi pişmiş seviyorsan bir dakika ekle. Yağlı kenarlarını da tavaya dayayıp kızart.',
        sureSn: 420,
      },
      {
        baslik: 'Tuzla ve dinlendir',
        aciklama:
          'Pirzolaları tabağa alıp tuzla, 3 dakika dinlendir. Közlenmiş domates-biber ve sumaklı soğanla servis et.',
        sureSn: 180,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Pirzolayı ilk dakikalarda kıpırdatma; tavadan kendiliğinden ayrıldığında çevirme zamanı gelmiştir. Zorla kaldırırsan kabuk tavada kalır.',
  },
  {
    id: 'etli-patates-yemegi',
    baslik: 'Etli Patates Yemeği',
    altBaslik: 'Kuşbaşı etin suyunda yumuşayan patatesler; salçalı, kıvamlı bir kış tenceresi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', '101'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 75,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 400, birim: 'g', not: 'dana' },
      { ad: 'patates', miktar: 5, birim: 'adet', not: 'iri küp' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 4, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti kavur',
        aciklama:
          'Tencerede yağları ısıt, eti ekle. Önce saldığı suyu çekene, sonra hafif kızarana kadar orta-yüksek ateşte kavur.',
        sureSn: 720,
      },
      {
        baslik: 'Soğan ve salçayı ekle',
        aciklama: 'Soğanı ekleyip pembeleşene kadar çevir. Salçaları ekleyip kokusu çıkana kadar 1-2 dakika kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Eti yumuşat',
        aciklama:
          'Sıcak suyun 3 bardağını ekle, kaynayınca kapağı kapatıp kısık ateşte et yumuşayana kadar pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Patatesleri ekle',
        aciklama:
          'Patatesleri, kalan suyu, tuzu ve baharatları ekle. Kapağı kapalı, patatesler yumuşayıp suyu kıvamlanana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan alıp kapağı kapalı 5-10 dakika dinlendir. Pirinç pilavı ve cacıkla servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Eti kavururken tuz atma; tuz erken girerse et sertleşir. Tuzu patateslerle birlikte ekle.',
  },
  {
    id: 'etli-taze-fasulye',
    baslik: 'Etli Taze Fasulye',
    altBaslik: 'Kuşbaşı etle demlenen yaz fasulyesi; domatesli, salçalı, tam kıvamında',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', '101'],
    emoji: '🫘',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 70,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'taze fasulye', miktar: 750, birim: 'g', not: 'ayıklanıp doğranmış' },
      { ad: 'kuşbaşı et', miktar: 300, birim: 'g', not: 'dana' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'yarım ay doğranmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti kavur ve yumuşat',
        aciklama:
          'Yağı tencerede ısıt, eti suyunu çekip hafif kızarana kadar kavur. 1 su bardağı sıcak su ekleyip kapağı kapalı, et yarı yumuşayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Soğanı ve salçayı ekle',
        aciklama: 'Etin suyu azalınca soğanı ekleyip yumuşat, salçayı ekleyip 1 dakika kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Fasulyeyi çevir',
        aciklama: 'Fasulyeleri ekleyip rengi canlanana kadar 3-4 dakika karıştırarak çevir.',
        sureSn: 240,
      },
      {
        baslik: 'Domates ve suyla pişir',
        aciklama:
          'Rendelenmiş domatesi, kalan sıcak suyu, tuzu ve şekeri ekle. Kaynayınca ateşi kıs, kapağı kapalı fasulyeler yumuşayana kadar pişir.',
        sureSn: 2100,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 15 dakika dinlendir; fasulye sosunu çekip lezzetlenir. Pilav ve yoğurtla servis et.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Fasulyeyi tencereye koyduktan sonra kapağı ilk 10 dakika açma ve karıştırma; buharda kendi kendine pişen fasulye yeşilliğini korur, ezilmez.',
  },
  {
    id: 'etli-turlu',
    baslik: 'Etli Türlü',
    altBaslik: 'Patlıcan, kabak, biber, fasulye ve etin aynı tencerede buluştuğu yaz bereketi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🍆',
    porsiyon: 6,
    hazirlikDk: 30,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 400, birim: 'g', not: 'dana ya da kuzu' },
      { ad: 'patlıcan', miktar: 2, birim: 'adet', not: 'alacalı soyulmuş, iri küp' },
      { ad: 'kabak', miktar: 2, birim: 'adet', not: 'iri küp' },
      { ad: 'patates', miktar: 2, birim: 'adet', not: 'iri küp' },
      { ad: 'taze fasulye', miktar: 200, birim: 'g', not: 'doğranmış' },
      { ad: 'sivri biber', miktar: 3, birim: 'adet', not: 'iri doğranmış' },
      { ad: 'domates', miktar: 3, birim: 'adet', not: 'ikisi küp, biri dilim' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Patlıcanın acısını al',
        aciklama:
          'Patlıcan küplerini tuzlu suda bekletip acısını al, ardından sıkıp kurula.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Eti kavur',
        aciklama:
          'Geniş tencerede yağın yarısını ısıt, eti suyunu çekip kızarana kadar kavur. Soğan ve sarımsağı ekleyip yumuşat, salçayı ekleyip 1 dakika çevir.',
        sureSn: 900,
      },
      {
        baslik: 'Eti önden pişir',
        aciklama:
          'Sıcak suyu ekle, kapağı kapalı kısık ateşte et yarı yumuşayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Sebzeleri sırayla katla',
        aciklama:
          'Tencerenin dibine önce fasulye ve patatesi, sonra patlıcan, kabak ve biberi kat kat yerleştir. Aralara tuz ve karabiber serp, küp domatesleri ekle, en üste domates dilimlerini kapat ve kalan yağı gezdir.',
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Kapağı kapalı, karıştırmadan, sebzeler yumuşayana kadar kısık ateşte pişir. Su azalırsa yarım bardak sıcak su ekle.',
        sureSn: 2400,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 15 dakika dinlendir; türlü ılıyınca lezzetleri birbirine geçer. Pilav ve yoğurtla servis et.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Türlüyü karıştırma, tencereyi tutup sağa sola salla; sebzeler kat kat bütün kalır, lapaya dönmez.',
  },
  {
    id: 'kusbasi-kavurma',
    baslik: 'Kuşbaşı Et Kavurma',
    altBaslik: 'Önce kendi suyunda yumuşayan, sonra tereyağında kavrulan biberli soğanlı et',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', '101'],
    emoji: '🥩',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 60,
    zorluk: 'orta',
    kaloriPerPorsiyon: 470,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 800, birim: 'g', not: 'dana kol ya da kuzu, az yağlı' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'yarım ay doğranmış' },
      { ad: 'sivri biber', miktar: 4, birim: 'adet', not: 'halka' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Eti kendi suyunda pişir',
        aciklama:
          'Eti yağ eklemeden geniş, kalın tabanlı bir tavaya ya da tencereye al. Kapağı kapalı orta ateşte et suyunu salsın; ardından ateşi kısıp et kendi suyunda yumuşayana kadar pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Suyunu çektir',
        aciklama:
          'Kapağı aç, ateşi yükselt. Kalan suyu tamamen çektirip eti kendi yağında hafif kızarana kadar çevir.',
        sureSn: 420,
      },
      {
        baslik: 'Soğanı ve biberi kavur',
        aciklama:
          'Tereyağını ekle, soğanı ekleyip pembeleşene kadar çevir. Biberleri ekleyip 2-3 dakika daha kavur.',
        sureSn: 360,
      },
      {
        baslik: 'Domates ve baharatı ekle',
        aciklama:
          'Domatesleri, tuzu, karabiberi, pul biberi ve kekiği ekle. Domatesler suyunu çekene kadar çevirip ocaktan al.',
        sureSn: 240,
      },
      {
        baslik: 'Sıcak servis et',
        aciklama: 'Bakır sahan ya da ısıtılmış tabakta, bulgur pilavı ve közlenmiş biberle servis et.',
      },
    ],
    pufNoktasi:
      'Eti pişirmeden 1 saat önce dolaptan çıkar ve kâğıt havluyla iyice kurula; soğuk ve ıslak et tavaya girince haşlanır, kavrulmaz.',
  },
  {
    id: 'etli-bezelye',
    baslik: 'Etli Bezelye',
    altBaslik: 'Kuşbaşı etle demlenen taze bezelye, havuç ve patates; dereotuyla bahar tadı',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫛',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 60,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6],
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 300, birim: 'g', not: 'dana, küçük kuşbaşı' },
      { ad: 'bezelye', miktar: 500, birim: 'g', not: 'taze ya da dondurulmuş' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Eti kavur',
        aciklama: 'Yağları tencerede ısıt, eti suyunu salıp çekene ve hafif kızarana kadar kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Soğan ve salçayı ekle',
        aciklama: 'Soğanı ekleyip yumuşat, salçayı ekleyip 1 dakika kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Eti yumuşat',
        aciklama: '2 su bardağı sıcak su ekle, kapağı kapalı kısık ateşte et yumuşayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Sebzeleri ekle',
        aciklama:
          'Havuç, patates ve bezelyeyi, kalan suyu, tuzu ve karabiberi ekle. Sebzeler yumuşayana kadar kapağı kapalı pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Dereotuyla bitir',
        aciklama: 'Dereotunu ekleyip 1 dakika sonra ocağı kapat. Pirinç pilavıyla servis et.',
      },
    ],
    pufNoktasi:
      'Bezelyeyi et iyice yumuşadıktan sonra ekle; birlikte başlarsan bezelye ezilip kabuk bağlar, et ise hâlâ sert kalır.',
  },
  {
    id: 'ciftlik-kebabi',
    baslik: 'Çiftlik Kebabı',
    altBaslik: 'Sote et, bezelye, havuç ve en son eklenen çıtır patates küplerle lokanta klasiği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍖',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 70,
    zorluk: 'orta',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 500, birim: 'g', not: 'dana, küçük kuşbaşı' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'küçük küp' },
      { ad: 'bezelye', miktar: 1, birim: 'su bardağı' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küçük küp' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'patatesi kızartmak için' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti kavur',
        aciklama:
          'Tencerede tereyağı ve 1 yemek kaşığı ayçiçek yağını ısıt. Eti suyunu salıp çekene ve kızarana kadar kavur.',
        sureSn: 720,
      },
      {
        baslik: 'Soğan, biber ve salçayı ekle',
        aciklama: 'Soğan ve biberi ekleyip yumuşat, salçayı ekleyip kokusu çıkana kadar kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Eti yumuşat',
        aciklama: 'Sıcak suyu ekle, kapağı kapalı kısık ateşte et yumuşayana kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Havuç ve bezelyeyi ekle',
        aciklama:
          'Havucu ve bezelyeyi, tuzu, karabiberi ve kekiği ekle. Sebzeler yumuşayıp sos koyulaşana kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Patatesleri kızart',
        aciklama:
          'Bu arada patates küplerini kızgın yağda altın rengi ve çıtır olana kadar kızart, kâğıt havluya alıp tuzla.',
        sureSn: 480,
      },
      {
        baslik: 'Birleştir ve servis et',
        aciklama:
          'Servisten hemen önce patatesleri tencereye ekleyip bir kez karıştır, 1-2 dakika ısıt. Pilavla sıcak servis et.',
        sureSn: 120,
      },
    ],
    pufNoktasi:
      'Kızarmış patatesi ancak servis anında sosa kat; erken eklersen çıtırlığını kaybedip yumuşar ve kebap sıradan bir tencere yemeğine döner.',
  },
  {
    id: 'kuzu-sis',
    baslik: 'Kuzu Şiş',
    altBaslik: 'Soğan suyunda dinlenmiş kuzu but, közde ya da ızgara tavada; lokum gibi yumuşak',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍢',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 800, birim: 'g', not: 'kuzu but, iri kuşbaşı, hafif yağlı' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'biri rendelenip suyu sıkılmış, biri iri dilim' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'sivri biber', miktar: 4, birim: 'adet', not: 'iri parçalar' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'küçük, dörde bölünmüş' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', not: 'pişince' },
      { ad: 'sumak', miktar: 1, birim: 'tatlı kaşığı', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Eti marine et',
        aciklama:
          'Eti soğan suyu, zeytinyağı, kekik, pul biber ve karabiberle harmanla. Üstünü kapatıp buzdolabında en az 3 saat, mümkünse bir gece beklet.',
        sureSn: 10800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şişlere diz',
        aciklama:
          'Eti pişirmeden 30 dakika önce dolaptan çıkar. Et parçalarını arada bir soğan ve biber parçasıyla şişlere sıkıca ama bastırmadan diz. Domatesleri ayrı bir şişe tak.',
      },
      {
        baslik: 'Ateşi hazırla',
        aciklama:
          'Mangalda közün beyazlaşmasını bekle ya da döküm ızgara tavasını dumanlanana kadar ısıt; fırında yapacaksan ızgara modunu 230°C\'ye ayarla.',
        sureSn: 300,
      },
      {
        baslik: 'Şişleri pişir',
        aciklama:
          'Şişleri her 2-3 dakikada bir çevirerek toplam 10-12 dakika pişir. Dışı kızarıp içi hafif pembe kaldığında ateşten al; domatesleri de yanında közle.',
        sureSn: 660,
      },
      {
        baslik: 'Tuzla ve servis et',
        aciklama:
          'Şişleri tabağa alıp tuzla, sumak serp. Bulgur pilavı, sumaklı soğan ve közlenmiş domatesle servis et.',
      },
    ],
    pufNoktasi:
      'Tuzu ancak pişince ver; marinedeki soğan suyu eti yumuşatırken tuz suyunu çeker. Kuzunun hafif yağlı kısmı da şişi kurumaktan korur, tamamen yağsız et seçme.',
  },

  // ————————————————————————————————— KIYMALI SEBZE & KÖFTE
  {
    id: 'kiymali-patlican-oturtma',
    baslik: 'Kıymalı Patlıcan Oturtma',
    altBaslik: 'Kızarmış patlıcan halkalarının üstüne oturan kıymalı harç; fırında, salçalı sosuyla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101'],
    emoji: '🍆',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 50,
    zorluk: 'orta',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'patlıcan', miktar: 5, birim: 'adet', not: 'alacalı soyulmuş, 2 cm halka' },
      { ad: 'kıyma', miktar: 300, birim: 'g', not: 'orta yağlı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'sivri biber', miktar: 3, birim: 'adet', not: 'biri doğranmış, ikisi şerit' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'biri rendelenmiş, biri dilim' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'kızartmak için' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Patlıcanların acısını al',
        aciklama: 'Patlıcan halkalarını tuzlu suda beklet, sonra suyunu sıkıp kâğıt havluyla iyice kurula.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Patlıcanları kızart',
        aciklama:
          'Halkaları kızgın yağda iki yüzü kızarana kadar kızart, kâğıt havluya alıp yağını süzdür. Daha hafif istersen yağla fırçalayıp 200°C fırında 20 dakika pişirebilirsin.',
        sureSn: 600,
      },
      {
        baslik: 'Kıymalı harcı hazırla',
        aciklama:
          'Tavada 1 yemek kaşığı yağda kıymayı suyunu çekene kadar kavur. Soğanı ve doğranmış biberi ekleyip yumuşat, rendelenmiş domatesi, tuzun yarısını ve baharatları ekleyip 3 dakika pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Tepsiye oturt',
        aciklama:
          'Patlıcanları fırın kabına yan yana diz, her birinin üstüne bir kaşık kıymalı harç koy. Üstlerine domates dilimi ve biber şeridi yerleştir.',
      },
      {
        baslik: 'Salçalı suyu ekle',
        aciklama: 'Salçayı sıcak su ve kalan tuzla açıp patlıcanların aralarına dök; üstlerine değil, kenardan.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Önceden ısıtılmış 180°C fırında, domatesler hafif kızarıp sos koyulaşana kadar pişir. 10 dakika dinlendirip pilavla servis et.',
        sureSn: 1800,
      },
    ],
    pufNoktasi:
      'Patlıcanı kızartmadan önce mutlaka kurula; ıslak patlıcan yağı sünger gibi çeker ve hem ağır hem de dağılan bir oturtma çıkar.',
  },
  {
    id: 'islim-kebabi',
    baslik: 'İslim Kebabı',
    altBaslik: 'Kızarmış patlıcan dilimlerine sarılan köfteler, domates ve biberle fırında taçlanır',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍆',
    porsiyon: 4,
    hazirlikDk: 40,
    pisirmeDk: 50,
    zorluk: 'zor',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'patlıcan', miktar: 4, birim: 'adet', not: 'uzun, boyuna 4\'er dilim' },
      { ad: 'kıyma', miktar: 400, birim: 'g', not: 'orta yağlı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'kalın dilim' },
      { ad: 'sivri biber', miktar: 4, birim: 'adet', not: 'ikiye bölünmüş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'kızartmak için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Patlıcanları dilimle',
        aciklama:
          'Patlıcanları alacalı soyup boyuna yarım santim kalınlıkta dilimle (16 dilim). Tuzlu suda bekletip suyunu sıkarak kurula.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Dilimleri kızart',
        aciklama:
          'Dilimleri kızgın yağda iki yüzü hafif kızarana ve yumuşayana kadar kızart; kırılmamaları için fazla pişirme. Kâğıt havluda süzdür.',
        sureSn: 720,
      },
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Kıymayı soğan, maydanoz, kimyon, tuzun çoğu ve karabiberle 3-4 dakika yoğur. Harçtan 8 eşit top yapıp hafifçe yassılaştır.',
      },
      {
        baslik: 'Köfteleri sar',
        aciklama:
          'İki patlıcan dilimini artı şeklinde çapraz koy, ortasına bir köfte yerleştir ve dilimlerin uçlarını köftenin üstüne kapat. Üstüne bir domates dilimi ve yarım biber koyup kürdanla sabitle.',
      },
      {
        baslik: 'Salçalı sosu ekle',
        aciklama:
          'Sarmaları fırın kabına diz. Salçayı sıcak su ve kalan tuzla açıp kabın kenarından dök.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Üstünü folyoyla kapatıp 180°C fırında 30 dakika pişir; folyoyu kaldırıp domatesler kızarana kadar 15 dakika daha pişir.',
        sureSn: 2700,
      },
    ],
    pufNoktasi:
      'Kızarmış patlıcan dilimleri sıcakken kırılgandır; ılımasını bekle, sonra sar. Dilimlerin uçları biraz üst üste binerse köfte pişerken açılmaz.',
  },
  {
    id: 'sultanahmet-koftesi',
    baslik: 'Sultanahmet Köftesi',
    altBaslik: 'Az malzemeli, sade ve sulu İstanbul köftesi; yanında zeytinyağlı piyazıyla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', grup: 'Köfte için', not: 'dana, orta yağlı, iki kez çekilmiş' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', grup: 'Köfte için', not: 'kabuksuz, ufalanmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Köfte için', not: 'rendelenip suyu sıkılmış' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Köfte için', not: 'rendelenmiş' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', grup: 'Köfte için' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı', grup: 'Köfte için' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı', grup: 'Köfte için' },
      { ad: 'kuru fasulye', miktar: 2, birim: 'su bardağı', grup: 'Piyaz için', not: 'haşlanmış' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', grup: 'Piyaz için', not: 'yarım ay doğranmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'Piyaz için', not: 'kıyılmış' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'Piyaz için' },
      { ad: 'sirke', miktar: 2, birim: 'yemek kaşığı', grup: 'Piyaz için', not: 'üzüm sirkesi' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Piyaz için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Piyaz için' },
    ],
    adimlar: [
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Kıyma, ufalanmış bayat ekmek, soğan, sarımsak, tuz ve baharatları bir kaba al. Harç ele yapışan, macun gibi bir kıvam alana kadar en az 10 dakika yoğur.',
      },
      {
        baslik: 'Harcı dinlendir',
        aciklama:
          'Üstünü kapatıp buzdolabında en az 1 saat, mümkünse bir gece dinlendir; köfte bu sürede sıkılaşır ve lezzet oturur.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Piyazı hazırla',
        aciklama:
          'Kırmızı soğanı bir tutam tuzla ovup yıka ve süz. Fasulye, soğan ve maydanozu bir kaba al; zeytinyağı, sirke, tuz ve pul biberle harmanla.',
      },
      {
        baslik: 'Köftelere şekil ver',
        aciklama:
          'Ellerini ıslatarak harçtan ceviz büyüklüğünde parçalar al, parmak kalınlığında, hafif dikdörtgen yassı köfteler yap.',
      },
      {
        baslik: 'Kızgın tavada pişir',
        aciklama:
          'Döküm tavayı ya da ızgarayı çok iyi kızdır, birkaç damla yağla sil. Köfteleri her yüzü 3-4 dakika, dışı kabuk bağlayıp içi sulu kalacak şekilde pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Piyazla servis et',
        aciklama: 'Köfteleri sıcak sıcak piyaz, közlenmiş sivri biber ve bir dilim ekmekle servis et.',
      },
    ],
    pufNoktasi:
      'Sultanahmet köftesinin sırrı sadelikte ve uzun yoğurmada: harca maydanoz ya da yumurta katma, sadece iyi yoğur ve dinlendir; köfte kendi suyunu içinde tutar.',
  },
  {
    id: 'kiymali-patates-yemegi',
    baslik: 'Kıymalı Patates Yemeği',
    altBaslik: 'Kıymayla salçada pişen küp patatesler; hızlı, ucuz ve herkesin sevdiği tencere',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', '101'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 370,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 250, birim: 'g' },
      { ad: 'patates', miktar: 5, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kıymayı kavur',
        aciklama: 'Tencerede yağı ısıt, kıymayı ekle ve topaklarını dağıtarak suyunu çekene kadar kavur.',
        sureSn: 420,
      },
      {
        baslik: 'Soğan ve biberi ekle',
        aciklama: 'Soğanı ve biberi ekleyip soğan yumuşayana kadar çevir.',
        sureSn: 240,
      },
      {
        baslik: 'Salçayı kavur',
        aciklama: 'Salçayı ekleyip 1 dakika kavur.',
        sureSn: 60,
      },
      {
        baslik: 'Patates ve suyu ekle',
        aciklama:
          'Patatesleri, sıcak suyu, tuzu ve baharatları ekle. Kaynayınca ateşi kıs, kapağı kapalı patatesler yumuşayana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Dinlendir ve servis et',
        aciklama: 'Ocaktan alıp 5 dakika dinlendir. Yoğurt, turşu ve pilavla servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Patatesleri küçük ve eşit doğra; hem çabuk pişer hem de bir kısmı hafifçe dağılarak sosu kendiliğinden koyulaştırır.',
  },
  {
    id: 'kabak-musakka',
    baslik: 'Kabak Musakka',
    altBaslik: 'Kat kat kabak ve kıymalı harç fırında buluşur; hafif, sulu bir yaz musakkası',
    kategori: 'ana-yemek',
    koleksiyonlar: [],
    emoji: '🥒',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 45,
    zorluk: 'orta',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'kabak', miktar: 5, birim: 'adet', not: 'yarım santim halka' },
      { ad: 'kıyma', miktar: 250, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'biri rendelenmiş, biri dilim' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kabakları ön pişir',
        aciklama:
          'Kabak halkalarını 2 yemek kaşığı zeytinyağı ve bir tutam tuzla harmanlayıp tepsiye yay. 200°C fırında kenarları hafif renk alana kadar pişir; suyunu atar, musakka sulanmaz.',
        sureSn: 900,
      },
      {
        baslik: 'Kıymalı harcı hazırla',
        aciklama:
          'Tavada kalan yağda kıymayı suyunu çekene kadar kavur. Soğanı ve biberi ekleyip yumuşat, rendelenmiş domatesi, tuzu ve karabiberi ekleyip 3 dakika pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Kat kat diz',
        aciklama:
          'Fırın kabına kabakların yarısını diz, üstüne kıymalı harcı yay, kalan kabakları kapat. En üste domates dilimlerini yerleştir.',
      },
      {
        baslik: 'Salçalı suyu dök',
        aciklama: 'Salçayı sıcak suyla açıp musakkanın kenarlarından dök.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '180°C fırında sos çekilip üstü hafif kızarana kadar pişir. 10 dakika dinlendirip yoğurtla servis et.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Kabak çok su salan bir sebzedir; fırında ön pişirme adımını atlarsan tepsinin dibinde su birikir, kıymalı harç lezzetini kaybeder.',
  },
  {
    id: 'patates-musakka',
    baslik: 'Patates Musakka',
    altBaslik: 'Kızarmış patates halkaları ve kıymanın salçalı sosta fırınlandığı doyurucu klasik',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 50,
    zorluk: 'orta',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 5, birim: 'adet', not: 'yarım santim halka' },
      { ad: 'kıyma', miktar: 300, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri yarı kızart',
        aciklama:
          'Patates halkalarını kızgın yağda iki yüzü hafif renk alana kadar kızart; içleri tam pişmesin. Kâğıt havluya alıp hafifçe tuzla.',
        sureSn: 600,
      },
      {
        baslik: 'Kıymalı harcı hazırla',
        aciklama:
          'Tavada 1 yemek kaşığı yağda kıymayı kavur. Soğanı ve biberi ekleyip yumuşat, domatesi, tuzu ve baharatları ekleyip suyunu çekene kadar pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Kat kat diz',
        aciklama:
          'Fırın kabına patateslerin yarısını yay, üstüne kıymalı harcı serp, kalan patatesleri hafif üst üste bindirerek kapat.',
      },
      {
        baslik: 'Salçalı suyu ekle',
        aciklama: 'Salçayı sıcak suyla açıp kabın kenarlarından eşit şekilde dök.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '190°C fırında patatesler yumuşayıp üstü kızarana ve suyu çekilene kadar pişir. Dinlendirip cacıkla servis et.',
        sureSn: 2100,
      },
    ],
    pufNoktasi:
      'Daha hafif bir musakka için patatesleri kızartmak yerine yağlayıp 200°C fırında 15 dakika ön pişirebilirsin; tadı değişmez, yağı yarıya iner.',
  },
  {
    id: 'kasarli-kofte',
    baslik: 'Kaşarlı Köfte',
    altBaslik: 'İçinden eriyen kaşar akan, fırında pişen sulu köfteler; çocukların favorisi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🧀',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 490,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', not: 'orta yağlı' },
      { ad: 'bayat ekmek', miktar: 1, birim: 'dilim', not: 'ıslatılıp sıkılmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'kaşar peyniri', miktar: 120, birim: 'g', not: '12 küçük küp' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı', not: 'tepsiyi yağlamak için' },
    ],
    adimlar: [
      {
        baslik: 'Harcı yoğur',
        aciklama:
          'Kıyma, ekmek, soğan, yumurta, maydanoz, tuz ve baharatları ele yapışmayan bir kıvam alana kadar 5 dakika yoğur.',
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Üstünü kapatıp buzdolabında 30 dakika beklet; soğuk harç daha kolay kapanır.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kaşarı içine yerleştir',
        aciklama:
          'Harcı 12 eşit parçaya böl. Her parçayı avucunda yassılaştır, ortasına bir küp kaşar koy ve kenarlarını kapatıp hiç boşluk kalmayacak şekilde yuvarla, hafifçe bastırarak yassılaştır.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Köfteleri yağlanmış tepsiye aralıklı diz. Önceden ısıtılmış 200°C fırında üstleri kızarana kadar pişir.',
        sureSn: 1080,
      },
      {
        baslik: 'Servis et',
        aciklama: 'Fırından çıkınca 2-3 dakika bekletip patates kızartması ya da pilavla servis et.',
      },
    ],
    pufNoktasi:
      'Kaşarı dondurucuda 15 dakika bekletip öyle kullan; köfte pişerken peynir geç erir, kabuktan dışarı sızmaz ve içerde akışkan kalır.',
  },
  {
    id: 'kapuska',
    baslik: 'Kıymalı Kapuska',
    altBaslik: 'Kış lahanasının kıyma ve bir avuç pirinçle salçada piştiği, mütevazı ve doyurucu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', '101'],
    emoji: '🥬',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 40,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'beyaz lahana', miktar: 1, birim: 'kg', not: 'iri şerit doğranmış' },
      { ad: 'kıyma', miktar: 200, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'pirinç', miktar: 2, birim: 'yemek kaşığı', not: 'yıkanmış' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kıymayı kavur',
        aciklama: 'Geniş tencerede yağı ısıt, kıymayı suyunu çekene kadar kavur. Soğanı ekleyip yumuşat.',
        sureSn: 480,
      },
      {
        baslik: 'Salçaları ekle',
        aciklama: 'Salçaları ekleyip kokusu çıkana kadar 1-2 dakika kavur.',
        sureSn: 90,
      },
      {
        baslik: 'Lahanayı söndür',
        aciklama:
          'Lahanayı parça parça ekle, her eklemede karıştırarak hacmi yarıya inene kadar söndür.',
        sureSn: 420,
      },
      {
        baslik: 'Pirinç ve suyla pişir',
        aciklama:
          'Pirinci, sıcak suyu, tuzu ve baharatları ekle. Kaynayınca ateşi kıs, kapağı kapalı lahana ve pirinç yumuşayana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 10 dakika dinlendir. Bol pul biberle, yoğurt ve ekmekle servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kapuskanın asıl lezzeti ertesi gün çıkar; bir gece dinlenen lahana salçayı iyice emer. Bir tutam pul biber ve sıkılmış limonla tadı açılır.',
  },
  {
    id: 'tavuklu-mantarli-guvec',
    baslik: 'Kaşarlı Tavuk Mantar Güveç',
    altBaslik: 'Tavuk, mantar ve biberler güveçte kaşarla gratine; tek tek kaplarda fırından',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🧀',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 500, birim: 'g', not: 'küp doğranmış' },
      { ad: 'mantar', miktar: 300, birim: 'g', not: 'dörde bölünmüş' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'kapya, küp' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kaşar peyniri', miktar: 120, birim: 'g', not: 'rendelenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu mühürle',
        aciklama:
          'Geniş tavada zeytinyağını kızdır, tavukları suyunu çekip hafif renk alana kadar yüksek ateşte çevir, bir kaba al.',
        sureSn: 420,
      },
      {
        baslik: 'Mantarları kızart',
        aciklama:
          'Aynı tavada tereyağını erit, mantarları ekleyip suyunu salıp çekene ve kızarmaya başlayana kadar sotele.',
        sureSn: 360,
      },
      {
        baslik: 'Sebzeleri ve sosu ekle',
        aciklama:
          'Soğanı ve biberleri ekleyip 3 dakika çevir. Salçayı, rendelenmiş domatesi, tuzu, karabiberi ve kekiği ekle; tavukları geri al ve 3 dakika birlikte pişir.',
        sureSn: 360,
      },
      {
        baslik: 'Güveçlere paylaştır',
        aciklama:
          'Fırını 200°C\'ye ısıt. Karışımı 4 küçük güveç kabına ya da tek bir fırın kabına paylaştır, üstlerine kaşarı bolca serp.',
      },
      {
        baslik: 'Fırında gratine et',
        aciklama: 'Kaşar eriyip yer yer kızarana kadar fırında pişir. Güveçleri sıcak sıcak, ekmek ya da pilavla servis et.',
        sureSn: 900,
      },
    ],
    pufNoktasi:
      'Güveci fırına vermeden önce karışımın suyu az olmalı; sulu kalırsa kaşar yüzeyde kızarmaz, sosun içine çöker. Gerekirse tavada 2 dakika daha çektir.',
  },
];

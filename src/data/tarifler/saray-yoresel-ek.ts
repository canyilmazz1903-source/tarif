import type { Tarif } from '@/types/tarif';

// v2 katalog genişletmesi — Osmanlı saray mutfağından eksik kalan klasikler ve Anadolu'nun
// yöresel derinliği (Edirne'den Van'a, Sinop'tan Adana'ya). Ayrı bir bölüm değil; kullanıcı
// keşfederken karşılaşsın diye kökenler alt başlıklarda anlatılıyor. Özgün metinler.
export const SARAY_YORESEL_EK: Tarif[] = [
  // ————————————————————————————————— SARAY MUTFAĞI
  {
    id: 'kuzu-kapama',
    baslik: 'Kuzu Kapama',
    altBaslik: 'Saray mutfağının bahar yemeği: marul ve taze soğan yatağında ağır ağır pişen kuzu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['osmanli', 'osmanli-saray', 'tek-tencere', 'misafir'],
    emoji: '🍖',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 120,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    mevsimAylari: [3, 4, 5],
    malzemeler: [
      { ad: 'kuzu incik', miktar: 1, birim: 'kg', not: 'ya da kuzu kol, iri parçalar' },
      { ad: 'taze soğan', miktar: 2, birim: 'demet', not: 'iri doğranmış' },
      { ad: 'marul', miktar: 1, birim: 'adet', not: 'yaprakları ayrılmış' },
      { ad: 'dereotu', miktar: 1, birim: 'demet', not: 'kıyılmış' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti mühürle',
        aciklama:
          'Tereyağını geniş bir tencerede erit. Kuzu parçalarını ekleyip her yüzü hafifçe renk alana kadar orta-yüksek ateşte çevir.',
        sureSn: 480,
      },
      {
        baslik: 'Kendi suyunda pişir',
        aciklama:
          'Kapağı kapat, ateşi kıs. Et önce suyunu salıp sonra çekecek; çektiğinde sıcak suyu ekleyip kısık ateşte yumuşamaya bırak.',
        sureSn: 4200,
      },
      {
        baslik: 'Sebzeleri kat kat diz',
        aciklama:
          'Etin üzerine önce taze soğanları, ardından dereotunun yarısını ve marul yapraklarını diz. Tuzu, karabiberi ve şekeri serp.',
      },
      {
        baslik: 'Kapağı kapalı demle',
        aciklama:
          'Kapağı sıkıca kapat ve hiç karıştırmadan kısık ateşte pişir. Marul çökmüş, et kemikten ayrılır hale gelmeli.',
        sureSn: 1800,
      },
      {
        baslik: 'Dereotuyla servis et',
        aciklama:
          'Ocaktan alıp 5 dakika dinlendir. Eti sebzelerle birlikte tabağa al, kalan dereotunu üzerine serpip sıcak servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      '"Kapama" adı kapağın hiç açılmamasından gelir; marul ve soğanın buharı eti kendi suyunda pişirir. Su eklemeyi abartma, sebzeler zaten bol su salar.',
  },
  {
    id: 'acem-pilavi',
    baslik: 'Acem Pilavı',
    altBaslik: 'Saray sofralarının etli, kuş üzümlü, tarçın kokulu pilavı; misafir için birebir',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['osmanli', 'osmanli-saray', 'misafir'],
    emoji: '🍚',
    porsiyon: 6,
    hazirlikDk: 25,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'baldo, ıslatılmış' },
      { ad: 'kuşbaşı et', miktar: 400, birim: 'g', not: 'kuzu, küçük doğranmış' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'tereyağı', miktar: 60, birim: 'g' },
      { ad: 'kuş üzümü', miktar: 2, birim: 'yemek kaşığı', not: 'ılık suda bekletilmiş' },
      { ad: 'çam fıstığı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'badem', miktar: 2, birim: 'yemek kaşığı', not: 'kabuğu soyulmuş' },
      { ad: 'tarçın', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti haşla',
        aciklama:
          'Kuşbaşı eti 2 yemek kaşığı tereyağında suyunu çekene kadar çevir. 2 su bardağı sıcak su ekleyip kısık ateşte yumuşayana kadar pişir; suyunu ayır.',
        sureSn: 2700,
      },
      {
        baslik: 'Soğanı karamelize et',
        aciklama:
          'Ayrı bir tavada kalan tereyağının yarısında soğanları kısık ateşte, ara ara karıştırarak koyu altın rengi alana kadar kavur.',
        sureSn: 900,
      },
      {
        baslik: 'Fıstık ve bademi kavur',
        aciklama:
          'Pilav tenceresinde kalan tereyağını erit, bademi ve çam fıstığını pembeleşene kadar çevir. Süzülmüş pirinci ekleyip parlayana kadar kavur.',
        sureSn: 360,
      },
      {
        baslik: 'Et suyuyla pişir',
        aciklama:
          'Et suyunu sıcak suyla 3 su bardağına tamamla ve pirince dök. Eti, soğanın yarısını, kuş üzümünü, tarçını, karabiberi ve tuzu ekle; kaynayınca kısık ateşte suyunu çektir.',
        sureSn: 900,
      },
      {
        baslik: 'Demlendir ve süsle',
        aciklama:
          'Kapağın altına kâğıt havlu koyup 15 dakika demlendir. Pilavı tabağa alıp kalan karamelize soğanı üzerine yay.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Pilavın derin rengi ve tatlımsı aroması soğandan gelir; acele edip yüksek ateşte yakarsan acılaşır. Sabırla, kısık ateşte karamelize et.',
  },
  {
    id: 'lalanga',
    baslik: 'Lalanga',
    altBaslik: 'Osmanlı saray kahvaltısının pankeki; balla, pekmezle ya da peynirle sıcak sıcak',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['osmanli', 'osmanli-saray', '15-dakika'],
    emoji: '🥞',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 2, birim: 'adet' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', not: 'pişirmek için' },
      { ad: 'bal', miktar: 4, birim: 'yemek kaşığı', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru çırp',
        aciklama:
          'Yumurtaları şeker ve tuzla çırp, sütü ekle. Unu ve kabartma tozunu eleyerek katıp pürüzsüz, kaşıktan akan koyulukta bir hamur elde et.',
      },
      {
        baslik: 'Hamuru dinlendir',
        aciklama: 'Kabın üzerini örtüp hamuru oda sıcaklığında beklet; un suyunu çeker, lalangalar daha yumuşak olur.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavada pişir',
        aciklama:
          'Tavayı orta ateşte ısıt, ince bir tereyağı sür. Bir kepçe hamur dök; üstü göz göz olunca çevir ve diğer yüzünü de altın rengi pişir.',
        sureSn: 120,
      },
      {
        baslik: 'Sıcak servis et',
        aciklama: 'Pişenleri üst üste koyup üzerini örterek sıcak tut. Bal ya da pekmez gezdirerek servis et.',
      },
    ],
    pufNoktasi:
      'Tuzlu sevenler şekeri atlayıp hamura bir avuç ufalanmış beyaz peynir ve kıyılmış maydanoz katabilir; saray mutfağında iki türlüsü de yapılırdı.',
  },
  {
    id: 'bademli-saray-tavugu',
    baslik: 'Bademli Saray Tavuğu',
    altBaslik: 'Saray aşçılarının bademle koyulaştırdığı ipeksi soslu, tarçın dokunuşlu tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['osmanli', 'osmanli-saray', 'misafir'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 45,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 800, birim: 'g', not: 'kemiksiz, iri parçalar' },
      { ad: 'badem', miktar: 1, birim: 'su bardağı', not: 'yarısı ince çekilmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'bal', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Bademi hazırla',
        aciklama:
          'Bademlerin yarısını rondoda un kıvamına getir. Kalan yarısını kuru tavada pembeleşene kadar kavurup kenara al.',
        sureSn: 240,
      },
      {
        baslik: 'Tavuğu tereyağında çevir',
        aciklama:
          'Tereyağını tencerede erit, tavuk parçalarını her yüzü hafifçe renk alana kadar çevir. Rendelenmiş soğanı ekleyip 3 dakika daha kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Baharatla pişir',
        aciklama:
          'Tarçın, karabiber ve tuzu ekle, sıcak suyu dök. Kaynayınca kapağı kapat ve tavuklar yumuşayana kadar kısık ateşte pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Sosu bademle koyulaştır',
        aciklama:
          'Çekilmiş bademi biraz pişirme suyuyla açıp tencereye ekle. Balı da katıp karıştırarak sos kremamsı kıvama gelene kadar pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Limonla dengele',
        aciklama:
          'Ocaktan almadan limon suyunu ekle. Servis tabağına alıp kavrulmuş bademleri üzerine serp; yanına sade pilav yakışır.',
      },
    ],
    pufNoktasi:
      'Çekilmiş bademi sosa doğrudan atarsan topaklanır; önce bir kepçe sıcak pişirme suyuyla açıp öyle ekle. Krema kullanmadan kadifemsi kıvam böyle gelir.',
  },
  {
    id: 'elbasan-tava',
    baslik: 'Elbasan Tava',
    altBaslik: 'Arnavutluk’tan Osmanlı mutfağına geçen, yoğurtlu sufle kabuklu fırın kuzu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['osmanli', 'misafir'],
    emoji: '🥘',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 90,
    zorluk: 'orta',
    kaloriPerPorsiyon: 610,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 600, birim: 'g', not: 'kuzu' },
      { ad: 'tereyağı', miktar: 60, birim: 'g' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'yoğurt', miktar: 2, birim: 'su bardağı', not: 'tam yağlı, oda sıcaklığında' },
      { ad: 'yumurta', miktar: 3, birim: 'adet' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti yumuşat',
        aciklama:
          'Eti yarım tereyağında suyunu çekene kadar kavur. Sıcak suyu, tuzun yarısını ve karabiberi ekle; et yumuşayana kadar kısık ateşte pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Eti fırın kabına al',
        aciklama:
          'Fırını 190°C’ye ısıt. Eti suyuyla birlikte orta boy bir fırın kabına yay; yaklaşık yarım su bardağı suyu kalsın.',
      },
      {
        baslik: 'Beşamel yap',
        aciklama:
          'Kalan tereyağını erit, unu kokusu çıkana kadar kavur. Sütü yavaşça ekleyip çırparak koyulaştır ve ocaktan al, ılımaya bırak.',
        sureSn: 300,
      },
      {
        baslik: 'Yoğurtlu sosu hazırla',
        aciklama:
          'Yoğurdu yumurtalar, kalan tuz ve kekikle iyice çırp. Ilımış beşameli azar azar ekleyerek pürüzsüz bir sos elde et.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Sosu etin üzerine dök ve fırına ver. Üstü kabarıp kahverengi benekler oluşana kadar pişir; 10 dakika dinlendirip servis et.',
        sureSn: 2100,
      },
    ],
    pufNoktasi:
      'Yoğurt soğuksa ve beşamel sıcaksa sos kesilir. İkisini de ılık tut, beşameli yoğurda azar azar karıştır.',
  },
  {
    id: 'kestaneli-ic-pilav',
    baslik: 'Kestaneli İç Pilav',
    altBaslik: 'Kış sofralarının kestaneyle zenginleşen, fıstıklı üzümlü baharatlı iç pilavı',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['osmanli', 'misafir'],
    emoji: '🌰',
    porsiyon: 6,
    hazirlikDk: 25,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1],
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'ıslatılıp süzülmüş' },
      { ad: 'kestane', miktar: 250, birim: 'g', not: 'haşlanıp soyulmuş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'tereyağı', miktar: 50, birim: 'g' },
      { ad: 'çam fıstığı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kuş üzümü', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kestaneleri hazırla',
        aciklama:
          'Kestanelerin düz yüzüne çentik at, kaynar suda haşla. Sıcakken kabuklarını ve içteki zarı soy, iri parçalara böl.',
        sureSn: 1200,
      },
      {
        baslik: 'Fıstık ve soğanı kavur',
        aciklama:
          'Tereyağında çam fıstığını pembeleşene kadar çevir, soğanı ekleyip yumuşayana kadar kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Pirinci ekle',
        aciklama: 'Süzülmüş pirinci ekleyip taneler şeffaflaşana kadar karıştırarak kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Baharatla pişir',
        aciklama:
          'Kuş üzümü, şeker, tarçın, karabiber ve tuzu ekle, sıcak suyu dök. Kestaneleri üzerine yay; kaynayınca kısık ateşte suyunu çekene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Dereotuyla demlendir',
        aciklama:
          'Dereotunu serpip kapağın altına kâğıt havlu koy, 15 dakika demlendir. Kestaneleri ezmeden, alttan hafifçe karıştırarak servis et.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kestaneyi pirinçle birlikte karıştırarak pişirirsen dağılır; pirincin üstüne yay ve buharda pişsin. Hazır vakumlu kestane de iş görür.',
  },
  // ————————————————————————————————— KÖFTELER & KEBAPLAR
  {
    id: 'pasa-koftesi',
    baslik: 'Paşa Köftesi',
    altBaslik: 'Patates püresi yatağında domates soslu, kaşarla gratinlenmiş fırın köftesi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', not: 'orta yağlı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', not: 'ıslatılıp sıkılmış' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'patates', miktar: 4, birim: 'adet', not: 'iri' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı', not: 'ılık' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'kaşar peyniri', miktar: 100, birim: 'g', not: 'rendelenmiş' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri haşla',
        aciklama: 'Patatesleri soyup iri doğra ve tuzlu suda çatal kolayca batana kadar haşla.',
        sureSn: 1200,
      },
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Kıyma, soğan, ekmek, kimyon, tuzun yarısı ve karabiberi 5 dakika yoğur. Ceviz büyüklüğünde yuvarlayıp hafifçe bastır.',
      },
      {
        baslik: 'Köfteleri mühürle',
        aciklama: 'Köfteleri yağsız, kızgın bir tavada iki yüzü kızarana kadar mühürle; içi fırında pişecek.',
        sureSn: 360,
      },
      {
        baslik: 'Püreyi hazırla',
        aciklama:
          'Haşlanan patatesleri süzüp ez. Tereyağı, ılık süt ve kalan tuzla pürüzsüz bir püre yap; fırın kabının tabanına yay.',
      },
      {
        baslik: 'Sosla ve kaşarla',
        aciklama:
          'Köfteleri pürenin üzerine diz. Domates ve salçayı yarım su bardağı suyla karıştırıp üzerine gezdir, kaşarı serp.',
      },
      {
        baslik: 'Fırında gratinle',
        aciklama: '200°C fırında kaşar eriyip kızarana kadar pişir. 5 dakika dinlendirip servis et.',
        sureSn: 1200,
      },
    ],
    pufNoktasi:
      'Püreyi fırın kabına yayarken ortasını hafif çukur bırak; domates sosu orada toplanır ve püre kurumaz.',
  },
  {
    id: 'tokat-kebabi',
    baslik: 'Tokat Kebabı',
    altBaslik: 'Tokat’ın meşhur kebabı ev usulü: kuzu, patlıcan, patates ve bütün sarımsak tepside',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍆',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 590,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 600, birim: 'g', not: 'kuzu, iri doğranmış' },
      { ad: 'patlıcan', miktar: 3, birim: 'adet', not: 'kalın halkalar' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'kalın halkalar' },
      { ad: 'domates', miktar: 3, birim: 'adet', not: 'ikiye bölünmüş' },
      { ad: 'sivri biber', miktar: 6, birim: 'adet' },
      { ad: 'sarımsak', miktar: 12, birim: 'diş', not: 'kabuklu' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', not: 'eritilmiş' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Eti marine et',
        aciklama: 'Eti zeytinyağı, kekik, karabiber ve tuzun yarısıyla harmanla, üzerini örtüp buzdolabında beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Patlıcanın acısını al',
        aciklama:
          'Patlıcan halkalarını tuzlu suda beklet, sonra sıkıp kurula. Patateslerin de üzerine biraz tuz serp.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tepsiye sırayla diz',
        aciklama:
          'Geniş bir tepsiye patates, patlıcan ve et parçalarını sıra sıra, birbirine yaslayarak diz. Aralara biberleri ve sarımsakları yerleştir.',
      },
      {
        baslik: 'Kapalı pişir',
        aciklama: 'Eritilmiş tereyağını gezdir, tepsinin üzerini folyoyla kapat. 200°C fırında et yumuşayana kadar pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Domatesle kızart',
        aciklama:
          'Folyoyu aç, domatesleri kesik yüzleri üste gelecek şekilde ekle. Üzeri kızarıp domatesler suyunu salana kadar açık pişir.',
        sureSn: 1200,
      },
    ],
    pufNoktasi:
      'Tokat’ta et şişte, patlıcanın üstünde pişer ki yağı sebzeye damlasın. Evde eti hep sebzelerin bir sıra üstüne yerleştir; aynı etkiyi verir.',
  },
  {
    id: 'kaburga-dolmasi',
    baslik: 'Kaburga Dolması',
    altBaslik: 'Diyarbakır ve Mardin’in bayram yemeği: iç pilavla doldurulup saatlerce pişen kuzu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍖',
    porsiyon: 6,
    hazirlikDk: 40,
    pisirmeDk: 180,
    zorluk: 'zor',
    kaloriPerPorsiyon: 720,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuzu kaburga', miktar: 1.5, birim: 'kg', not: 'kasaba cep açtır' },
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', not: 'yıkanıp süzülmüş' },
      { ad: 'kıyma', miktar: 200, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'badem', miktar: 0.5, birim: 'su bardağı', not: 'kabuğu soyulmuş' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'tereyağı', miktar: 50, birim: 'g' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 3, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 8, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'İç harcı kavur',
        aciklama:
          'Tereyağının yarısında bademi pembeleştir, kıymayı ve soğanı ekleyip kavur. Pirinci, domatesi, baharatları ve 1 çay kaşığı tuzu ekleyip 3 dakika çevir.',
        sureSn: 600,
      },
      {
        baslik: 'Kaburgayı doldur',
        aciklama:
          'Harcı kaburga cebine sıkıştırmadan, şişme payı bırakarak doldur. Ağzını kalın iğne ve iple dik ya da kürdanlarla kapat.',
      },
      {
        baslik: 'Haşlayarak pişir',
        aciklama:
          'Kaburgayı geniş tencereye al, suyu ve kalan tuzu ekle. Kaynayınca köpüğünü al; kapağı kapalı kısık ateşte pişir.',
        sureSn: 5400,
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Kaburgayı fırın kabına al, bir su bardağı haşlama suyunu ekle, kalan tereyağını üstüne sür. 200°C fırında üzeri kızarana kadar pişir.',
        sureSn: 3600,
      },
      {
        baslik: 'Dinlendir ve dilimle',
        aciklama:
          'İplerini çıkar, 10 dakika dinlendir. Kemik aralarından keserek dilimle; harç her dilimde görünsün.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Cebi ağzına kadar doldurma: pirinç pişerken neredeyse iki katına çıkar, dikişleri patlatır. Üçte biri boş kalacak kadar doldur.',
  },
  {
    id: 'akcaabat-koftesi',
    baslik: 'Akçaabat Köftesi',
    altBaslik: 'Trabzon sahilinin sarımsaklı, ince uzun köftesi; yanında piyaz ve közlenmiş biber',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', not: 'dana, iki kez çekilmiş' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', not: 'kabuksuz, ufalanmış' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ezilmiş' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı', not: 'tava için' },
      { ad: 'sivri biber', miktar: 4, birim: 'adet', not: 'yanına közlemek için' },
    ],
    adimlar: [
      {
        baslik: 'Harcı yoğur',
        aciklama:
          'Kıyma, ufalanmış ekmek, sarımsak, karabiber, pul biber ve tuzu yapışkan bir kıvam alana kadar en az 5 dakika yoğur.',
      },
      {
        baslik: 'Buzdolabında dinlendir',
        aciklama: 'Harcın üzerini streçle örtüp buzdolabında beklet; baharatlar ete işler, köfte dağılmaz.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Köfteleri şekillendir',
        aciklama: 'Elini ıslatarak harçtan parmak uzunluğunda, hafif yassı ve ince köfteler yap.',
      },
      {
        baslik: 'Kızgın tavada pişir',
        aciklama:
          'Döküm tavayı iyice ısıt, ince yağla. Köfteleri her yüzü 3-4 dakika, bastırmadan pişir. Aynı tavada biberleri de köz.',
        sureSn: 480,
      },
    ],
    pufNoktasi:
      'Akçaabat köftesinin kokusu bol sarımsaktan gelir, kimyon koyma. Kıymayı iki kez çektirmek köfteye o sıkı, sulu dokuyu verir.',
  },
  {
    id: 'edirne-tava-cigeri',
    baslik: 'Edirne Tava Ciğeri',
    altBaslik: 'Kâğıt inceliğinde dilimlenip çıtır kızaran Edirne ciğeri; yanında kuru acı biber',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', '15-dakika'],
    emoji: '🥩',
    porsiyon: 3,
    hazirlikDk: 15,
    pisirmeDk: 8,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'dana ciğeri', miktar: 500, birim: 'g', not: 'zarı alınmış' },
      { ad: 'un', miktar: 1, birim: 'su bardağı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'su bardağı', not: 'kızartmak için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kuru acı biber', miktar: 6, birim: 'adet' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'piyazlık' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Ciğeri dondurup dilimle',
        aciklama:
          'Ciğeri dondurucuda hafif sertleşene kadar beklet. Keskin bıçakla neredeyse şeffaf, ince ve geniş dilimler halinde kes.',
        sureSn: 2400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Una bula',
        aciklama:
          'Dilimleri una bula, fazla ununu süzgeçte silkele. Tuzu şimdi ekleme; ciğeri sertleştirir.',
      },
      {
        baslik: 'Yağı kızdır',
        aciklama: 'Yağı derin bir tavada iyice kızdır; bir tutam un attığında hemen cızırdamalı.',
        sureSn: 240,
      },
      {
        baslik: 'Çıtır kızart',
        aciklama:
          'Ciğerleri az az atıp her yüzünü 30-40 saniye kızart, kâğıt havluya al ve tuzla. Aynı yağda kuru biberleri birkaç saniye çevir.',
        sureSn: 90,
      },
      {
        baslik: 'Hemen servis et',
        aciklama: 'Ciğeri kırmızı soğan, domates ve kızarmış kuru biberle sıcakken servis et.',
      },
    ],
    pufNoktasi:
      'Edirne usulünün sırrı inceliktir: yarı donmuş ciğer kolayca kâğıt gibi kesilir. Kalın dilim içi çiğ kalırken dışı yanar.',
  },
  {
    id: 'tekirdag-koftesi',
    baslik: 'Tekirdağ Köftesi',
    altBaslik: 'Trakya’nın soğansız, kimyonlu, yumuşacık köftesi; yanında piyaz ve acı biber',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', not: 'dana, orta yağlı' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', not: 'ıslatılıp sıkılmış' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'karbonat', miktar: 0.25, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'kuru fasulye', miktar: 1, birim: 'su bardağı', not: 'piyaz için, haşlanmış' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'piyaz için' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'piyaz için' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', not: 'piyaz için' },
    ],
    adimlar: [
      {
        baslik: 'Harcı uzun yoğur',
        aciklama:
          'Kıyma, ekmek, kimyon, karbonat, tuz ve karabiberi en az 8 dakika yoğur; harç ele yapışır hale gelmeli.',
      },
      {
        baslik: 'Harcı dinlendir',
        aciklama: 'Üzerini örtüp buzdolabında beklet. Bir gece bekletebilirsen daha da iyi olur.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Piyazı hazırla',
        aciklama:
          'Fasulyeyi ince doğranmış kırmızı soğan, maydanoz, sirke, tuz ve biraz suyla karıştır.',
      },
      {
        baslik: 'Köfteleri şekillendir',
        aciklama: 'Islak elle yumurta büyüklüğünde parçalar al, oval ve hafif yassı şekil ver.',
      },
      {
        baslik: 'Izgarada pişir',
        aciklama:
          'Kızgın ızgara ya da döküm tavada her yüzünü 4-5 dakika pişir. Piyaz ve közlenmiş biberle servis et.',
        sureSn: 540,
      },
    ],
    pufNoktasi:
      'Tekirdağ köftesine soğan girmez; soğan suyu köfteyi gevşetir. Yumuşaklık ekmekten ve uzun yoğurmaktan gelir.',
  },
  {
    id: 'inegol-koftesi',
    baslik: 'İnegöl Köftesi',
    altBaslik: 'Bursa İnegöl’ün yalnızca et, soğan ve tuzla yapılan, bir gece dinlenen köftesi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 400,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 600, birim: 'g', not: 'dana ve kuzu karışık, yağlı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'karbonat', miktar: 0.25, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'sivri biber', miktar: 4, birim: 'adet', not: 'yanına' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'yanına' },
    ],
    adimlar: [
      {
        baslik: 'Harcı hazırla',
        aciklama:
          'Kıymayı soğan posası, karbonat ve tuzla birlikte iyice yoğur. Başka baharat ekleme.',
      },
      {
        baslik: 'Bir gece dinlendir',
        aciklama: 'Harcın üzerini örtüp buzdolabında beklet; İnegöl köftesinin dokusu bu bekleyişte oluşur.',
        sureSn: 28800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Küçük köfteler yap',
        aciklama: 'Harçtan ceviz büyüklüğünde parçalar alıp parmak boyunda, kalın ve uçları yuvarlak köfteler şekillendir.',
      },
      {
        baslik: 'Izgarada pişir',
        aciklama:
          'Köfteleri çok kızgın ızgarada ya da döküm tavada her yüzü 3-4 dakika pişir. Biber ve domatesleri de yanında köz.',
        sureSn: 420,
      },
    ],
    pufNoktasi:
      'Soğanı rendeleyip suyunu iyice sık; suyu harca girerse köfte ızgarada dağılır. Posa ise aroması için yeter.',
  },
  {
    id: 'harput-koftesi',
    baslik: 'Harput Köftesi',
    altBaslik: 'Elazığ’ın bulgurlu iri köfteleri, salçalı nohutlu sulu sosunda ağır ağır pişer',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🥘',
    porsiyon: 4,
    hazirlikDk: 40,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'ince bulgur', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'kıyma', miktar: 250, birim: 'g', not: 'yağsız' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'biri rendelenmiş, biri doğranmış' },
      { ad: 'biber salçası', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'nohut', miktar: 1, birim: 'su bardağı', not: 'haşlanmış' },
      { ad: 'kuru nane', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'taze fesleğen', miktar: 1, birim: 'dal', not: 'ince kıyılmış' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Bulguru ıslat',
        aciklama: 'Bulgura 1 su bardağı sıcak su döküp üzerini kapat, suyunu çekip şişmesini bekle.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Bulgur, kıyma, rendelenmiş soğan, 1 yemek kaşığı biber salçası, nane, fesleğen, pul biber ve tuzun yarısını hamur gibi iyice yoğur.',
      },
      {
        baslik: 'İri köfteler yap',
        aciklama: 'Islak elle ceviz ile mandalina arası büyüklükte pürüzsüz toplar yap, başparmağınla ortasına hafif çukur aç.',
      },
      {
        baslik: 'Salçalı sosu hazırla',
        aciklama:
          'Doğranmış soğanı yağda kavur, kalan salçaları ekleyip kokusu çıkana kadar çevir. Sıcak suyu, nohudu ve kalan tuzu ekleyip kaynat.',
        sureSn: 420,
      },
      {
        baslik: 'Köfteleri sosta pişir',
        aciklama:
          'Köfteleri kaynayan sosa tek tek bırak, karıştırmadan tencereyi hafifçe salla. Kısık ateşte köfteler yüzeye çıkıp sos koyulaşana kadar pişir.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Köfteleri sosa ekledikten sonra kaşıkla karıştırma, dağılırlar. Tencereyi tutup çevirerek salla; nohutla birlikte nazlı nazlı pişsinler.',
  },
  // ————————————————————————————————— HAMUR İŞLERİ
  {
    id: 'sinop-mantisi',
    baslik: 'Sinop Mantısı',
    altBaslik: 'Karadeniz’in ağzı açık kıymalı mantısı; yoğurt yerine cevizli kızgın tereyağıyla',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥟',
    porsiyon: 4,
    hazirlikDk: 60,
    pisirmeDk: 15,
    zorluk: 'zor',
    kaloriPerPorsiyon: 620,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'su', miktar: 0.75, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'kıyma', miktar: 250, birim: 'g', grup: 'İçi için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'rendelenmiş' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'ceviz içi', miktar: 1, birim: 'su bardağı', grup: 'Üzeri için', not: 'iri kırılmış' },
      { ad: 'tereyağı', miktar: 80, birim: 'g', grup: 'Üzeri için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve dinlendir',
        aciklama:
          'Un, yumurta, tuz ve ılık suyu kulak memesi kıvamında, sert bir hamur olacak şekilde yoğur. Üzerini örtüp dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı hazırla',
        aciklama: 'Kıymayı rendelenmiş soğan, karabiber ve bir tutam tuzla iyice karıştır.',
      },
      {
        baslik: 'İnce aç ve kes',
        aciklama:
          'Hamuru bezelerin yarımlar halinde, merdaneyle 1-2 mm inceliğinde aç. 4 cm’lik kareler halinde kes.',
      },
      {
        baslik: 'Ağzı açık kapat',
        aciklama:
          'Her karenin ortasına nohut kadar iç koy. İki karşı köşeyi birleştirip kenarları bastır, uçları açık bırakarak kayık gibi şekillendir.',
      },
      {
        baslik: 'Mantıları haşla',
        aciklama: 'Bol tuzlu kaynar suya mantıları at, yüzeye çıktıktan sonra 3-4 dakika daha haşla ve süz.',
        sureSn: 480,
      },
      {
        baslik: 'Cevizli yağı dök',
        aciklama:
          'Tereyağını kızdırıp cevizleri 1 dakika çevir, pul biberi ekle. Mantıları tabağa alıp cevizli yağı hemen üzerine gezdir.',
        sureSn: 90,
      },
    ],
    pufNoktasi:
      'Sinop mantısı yoğurtsuz yenir; lezzet cevizli tereyağından gelir. Yine de yoğurt seven için yanına ayrı bir kâse sarımsaklı yoğurt koyabilirsin.',
  },
  {
    id: 'bursa-cantik',
    baslik: 'Bursa Cantık',
    altBaslik: 'Bursa fırınlarının kenarları kıvrık, domatesli kıymalı küçük pidesi',
    kategori: 'hamur-isi',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🫓',
    porsiyon: 6,
    hazirlikDk: 30,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 500, birim: 'g', grup: 'Hamuru için' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'kıyma', miktar: 300, birim: 'g', grup: 'İçi için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İçi için', not: 'ince kıyılmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'İçi için', not: 'küçük küp' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', grup: 'İçi için', not: 'ince doğranmış' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı', grup: 'İçi için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Üzeri için', not: 'eritilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama: 'Un, maya, şeker, tuz ve ılık suyu yumuşak, ele yapışmayan bir hamur olana kadar yoğur.',
      },
      {
        baslik: 'Mayalanmaya bırak',
        aciklama: 'Üzerini örtüp ılık bir yerde iki katına çıkana kadar beklet.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı karıştır',
        aciklama: 'Kıyma, soğan, domates, biber, karabiber ve bir tutam tuzu çiğ olarak karıştır; suyunu hafifçe süz.',
      },
      {
        baslik: 'Hamuru bezele ve aç',
        aciklama:
          'Fırını en yüksek ısıya (250°C) getir. Hamuru 6 bezeye ayır; her birini avuç büyüklüğünde, oval ve ince aç.',
      },
      {
        baslik: 'Kenarları kıvırıp doldur',
        aciklama:
          'Harcı ortaya ince yay, kenarlarını içe doğru kıvırıp bastırarak tekne biçimi ver. Yağlı kâğıt serili tepsiye al.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Kenarlar kızarana kadar pişir. Fırından çıkar çıkmaz kenarlara eritilmiş tereyağı sür.',
        sureSn: 660,
      },
    ],
    pufNoktasi:
      'Cantığın içi çiğ konur ve fırında pişer; harcı önceden kavurma. Fırın ne kadar kızgınsa kıyma o kadar sulu kalır.',
  },
  // ————————————————————————————————— ZEYTİNYAĞLILAR & OTLAR
  {
    id: 'kabak-cicegi-dolmasi',
    baslik: 'Kabak Çiçeği Dolması',
    altBaslik: 'Ege yazının narin çiçekleri, nane ve dereotlu pirinçle doldurulup zeytinyağında',
    kategori: 'zeytinyagli',
    koleksiyonlar: ['misafir'],
    emoji: '🌼',
    porsiyon: 4,
    hazirlikDk: 40,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vegan', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [5, 6, 7, 8],
    malzemeler: [
      { ad: 'kabak çiçeği', miktar: 20, birim: 'adet', not: 'taze, sabah toplanmış' },
      { ad: 'pirinç', miktar: 1, birim: 'su bardağı', not: 'ıslatılıp süzülmüş' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'taze nane', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'zeytinyağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Çiçekleri temizle',
        aciklama:
          'Çiçeklerin içindeki sarı başçığı ve dıştaki sapa yakın yeşil yaprakçıkları nazikçe çıkar. Akan suda değil, bir kap suda çalkalayıp süzdür.',
      },
      {
        baslik: 'İç harcı hazırla',
        aciklama:
          'Soğanı zeytinyağının yarısında yumuşat. Pirinç, domates, şeker, pul biber ve tuzu ekleyip 3 dakika çevir; ocaktan alıp dereotu ve naneyi kat.',
        sureSn: 420,
      },
      {
        baslik: 'Çiçekleri doldur',
        aciklama:
          'Her çiçeğe bir tatlı kaşığı harç koy, yaprakların uçlarını içe katlayarak kapat. Fazla doldurma; pirinç şişecek.',
      },
      {
        baslik: 'Dik dizerek pişir',
        aciklama:
          'Çiçekleri geniş bir tencereye ağızları alta gelecek şekilde sıkıca diz. Kalan zeytinyağı, limon suyu ve sıcak suyu ekle, üzerine ters tabak kapat; kısık ateşte pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Soğumaya bırak',
        aciklama: 'Tencerede ılınmasını bekle, sonra servis tabağına al. Oda sıcaklığında servis et.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kabak çiçeği sabah açıkken toplanır ve öğlen kapanır; kapanmış çiçeği doldurmak zordur. Aynı gün kullan, buzdolabında bile bir günden fazla dayanmaz.',
  },
  {
    id: 'sevketi-bostan',
    baslik: 'Zeytinyağlı Şevketi Bostan',
    altBaslik: 'İzmir pazarlarının dikenli kış otu; limonlu terbiyeyle tatlı ve hafif ekşi',
    kategori: 'zeytinyagli',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🌿',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 210,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [1, 2, 3, 4],
    malzemeler: [
      { ad: 'şevketi bostan', miktar: 1, birim: 'kg', not: 'ayıklanmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'pirinç', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 0.33, birim: 'su bardağı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu, ayrıca ayıklarken' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Terbiyesi için', not: 'sarısı' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı', grup: 'Terbiyesi için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kökleri ayıkla',
        aciklama:
          'Eldiven takarak dikenli yaprakları kes, kökleri bıçakla kazıyıp parmak boyunda doğra. Kararmasın diye limonlu suya at.',
      },
      {
        baslik: 'Sebzeleri kavur',
        aciklama: 'Zeytinyağında soğanı yumuşat, havucu ekleyip 2 dakika çevir. Süzülmüş şevketi bostanı ilave et.',
        sureSn: 360,
      },
      {
        baslik: 'Pirinçle pişir',
        aciklama:
          'Pirinç, tuz ve sıcak suyu ekle. Kapağı kapalı, kısık ateşte kökler yumuşayana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Terbiyeyi hazırla',
        aciklama:
          'Yumurta sarısı, un ve limon suyunu çırp. Tencereden birkaç kepçe sıcak suyu azar azar ekleyerek ılıştır.',
      },
      {
        baslik: 'Terbiyeyi bağla',
        aciklama:
          'Terbiyeyi tencereye dökerken sürekli karıştır, 2-3 dakika kaynatıp ocaktan al. Ilık ya da oda sıcaklığında servis et.',
        sureSn: 180,
      },
    ],
    pufNoktasi:
      'Ayıklarken eldiven şart, dikenleri sert. Doğradıkça limonlu suya atmazsan kökler enginar gibi kararır.',
  },
  {
    id: 'ebegumeci-yemegi',
    baslik: 'Ebegümeci Yemeği',
    altBaslik: 'Anadolu’nun bahar otu bulgurla, salçayla pişer; köylerin şifalı tencere yemeği',
    kategori: 'zeytinyagli',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🌿',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 220,
    beslenmeEtiketleri: ['vegan', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [3, 4, 5],
    malzemeler: [
      { ad: 'ebegümeci', miktar: 750, birim: 'g', not: 'yaprak ve körpe sapları' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'yemeklik doğranmış' },
      { ad: 'bulgur', miktar: 0.5, birim: 'su bardağı', not: 'pilavlık' },
      { ad: 'biber salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Otu ayıkla ve doğra',
        aciklama:
          'Sert sapları ayıkla, yaprakları bol suda birkaç kez yıka. Süzüp iri iri doğra.',
      },
      {
        baslik: 'Soğanı kavur',
        aciklama: 'Zeytinyağında soğanı pembeleşene kadar kavur, sarımsak ve salçayı ekleyip kokusu çıkana kadar çevir.',
        sureSn: 420,
      },
      {
        baslik: 'Otu söndür',
        aciklama: 'Ebegümecini ekleyip karıştırarak hacmi yarıya inene kadar söndür.',
        sureSn: 240,
      },
      {
        baslik: 'Bulgurla pişir',
        aciklama:
          'Bulgur, pul biber, tuz ve sıcak suyu ekle. Kapağı kapalı kısık ateşte bulgur suyunu çekene kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Dinlendirip servis et',
        aciklama: 'Ocaktan alıp 10 dakika demlendir. Limon sıkarak, yanında yoğurtla servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Ebegümeci pişince hafif sümüksü bir doku verir; limonu servis anında sıkmak bunu dengeler. Yol kenarından değil, temiz tarlalardan ya da pazardan al.',
  },
  // ————————————————————————————————— KAHVALTI, BAKLİYAT & PİLAV
  {
    id: 'van-murtuga',
    baslik: 'Van Murtuğası',
    altBaslik: 'Van kahvaltısının tereyağında kavrulan unlu yumurtası; ekmekle bandırmalık',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['15-dakika'],
    emoji: '🍳',
    porsiyon: 2,
    hazirlikDk: 3,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tereyağı', miktar: 60, birim: 'g' },
      { ad: 'un', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'yumurta', miktar: 3, birim: 'adet' },
      { ad: 'tuz', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı', not: 'isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Unu tereyağında kavur',
        aciklama:
          'Tereyağını tavada erit, unu ekle. Kısık ateşte sürekli karıştırarak un açık kahve rengi alıp fındık gibi kokana kadar kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Yumurtaları çırp',
        aciklama: 'Un kavrulurken yumurtaları tuzla bir çatalla kısaca çırp.',
      },
      {
        baslik: 'Yumurtayı ekle ve karıştır',
        aciklama:
          'Yumurtayı una dök ve tahta kaşıkla karıştırarak pişir. Topaklı, iri taneli bir dokuya gelince ocaktan al.',
        sureSn: 120,
      },
      {
        baslik: 'Sıcak servis et',
        aciklama: 'Üzerine pul biber serp, tavada sıcak sıcak ekmekle servis et.',
      },
    ],
    pufNoktasi:
      'Murtuğanın tadı kavrulan undan gelir; un çiğ kalırsa hamur gibi olur, fazla koyulaşırsa acılaşır. Kokusu fındığa döndüğü an yumurtayı ekle.',
  },
  {
    id: 'pastirmali-kuru-fasulye',
    baslik: 'Pastırmalı Kuru Fasulye',
    altBaslik: 'Kayseri usulü: tereyağlı salçalı fasulyeye son anda pastırma, çemeni sosa karışır',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫘',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 75,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuru fasulye', miktar: 2, birim: 'su bardağı', not: 'bir gece ıslatılmış' },
      { ad: 'pastırma', miktar: 120, birim: 'g', not: 'ince dilim' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'yemeklik doğranmış' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Fasulyeyi ön haşla',
        aciklama: 'Islatılmış fasulyeyi süz, bol suda kaynat ve köpüğünü alıp 10 dakika haşla; suyunu dök.',
        sureSn: 600,
      },
      {
        baslik: 'Soğan ve salçayı kavur',
        aciklama:
          'Tereyağında soğanı pembeleştir, iki salçayı ekleyip kokusu çıkana kadar çevir.',
        sureSn: 360,
      },
      {
        baslik: 'Fasulyeyi pişir',
        aciklama:
          'Fasulyeyi ve sıcak suyu ekle. Kaynayınca ateşi kıs, fasulyeler parmak arasında ezilene kadar kapağı aralık pişir. Tuzu ve karabiberi son 15 dakikada ekle.',
        sureSn: 3600,
      },
      {
        baslik: 'Pastırmayı ekle',
        aciklama:
          'Pastırmaları şeritler halinde kesip tencereye ekle, 5 dakika daha kaynat. Pastırma uzun pişerse sertleşir.',
        sureSn: 300,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp sosu otursun diye beklet; pilav ve turşuyla servis et.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Pastırmanın çemenini tamamen sıyırma; bir kısmı sosa karışınca Kayseri usulünün o baharatlı derinliği gelir.',
  },
  {
    id: 'kabune-pilavi',
    baslik: 'Kabune Pilavı',
    altBaslik: 'Isparta düğünlerinin kuzu etli, havuçlu, kuş üzümlü ve tarçınlı şölen pilavı',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir'],
    emoji: '🍚',
    porsiyon: 6,
    hazirlikDk: 25,
    pisirmeDk: 80,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'ıslatılıp süzülmüş' },
      { ad: 'kuşbaşı et', miktar: 500, birim: 'g', not: 'kuzu' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'yemeklik doğranmış' },
      { ad: 'havuç', miktar: 2, birim: 'adet', not: 'kibrit çöpü' },
      { ad: 'kuş üzümü', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'badem', miktar: 3, birim: 'yemek kaşığı', not: 'kabuğu soyulmuş' },
      { ad: 'tereyağı', miktar: 60, birim: 'g' },
      { ad: 'tarçın', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti yumuşat',
        aciklama:
          'Eti tereyağının yarısında suyunu çekene kadar kavur, soğanı ekle. 2 su bardağı sıcak su ekleyip kısık ateşte yumuşayana kadar pişir.',
        sureSn: 3000,
      },
      {
        baslik: 'Havuç ve bademi çevir',
        aciklama: 'Ayrı tavada kalan tereyağında bademi pembeleştir, havuçları ekleyip 3 dakika sotele.',
        sureSn: 300,
      },
      {
        baslik: 'Pirinci etle buluştur',
        aciklama:
          'Etin suyunu ölç, sıcak suyla 3 su bardağına tamamla. Pirinci etin üzerine ekle, havuçlu bademi, kuş üzümünü, tarçını, karabiberi ve tuzu ilave et.',
      },
      {
        baslik: 'Suyunu çektir',
        aciklama: 'Suyu ekleyip kaynat, ardından en kısık ateşte kapağı açmadan suyunu çekene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Kapağın altına kâğıt havlu koyup 15 dakika demlendir. Servis tabağına ters çevirerek kalıp halinde çıkar.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kabune’nin altının hafif kızarması makbuldür; son 5 dakika ateşi bir kademe aç, sonra kapat. Ters çevirdiğinde üstü altın rengi bir kabuk olur.',
  },
  // ————————————————————————————————— TATLILAR
  {
    id: 'pepecura',
    baslik: 'Pepeçura',
    altBaslik: 'Artvin ve Hemşin’in üzüm pekmezli, cevizli pelte tatlısı; şekersiz ve hafif',
    kategori: 'tatli',
    koleksiyonlar: [],
    emoji: '🍇',
    porsiyon: 6,
    hazirlikDk: 5,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 230,
    beslenmeEtiketleri: ['vegan', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11],
    malzemeler: [
      { ad: 'pekmez', miktar: 1, birim: 'su bardağı', not: 'üzüm pekmezi' },
      { ad: 'su', miktar: 4, birim: 'su bardağı' },
      { ad: 'nişasta', miktar: 0.5, birim: 'su bardağı', not: 'mısır nişastası' },
      { ad: 'ceviz içi', miktar: 0.5, birim: 'su bardağı', not: 'iri kırılmış' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı', not: 'isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Nişastayı çöz',
        aciklama: 'Nişastayı 1 su bardağı soğuk suda topaksız çöz.',
      },
      {
        baslik: 'Pekmezi ısıt',
        aciklama: 'Pekmezi kalan 3 su bardağı suyla tencerede karıştırıp ılıyana kadar ısıt.',
        sureSn: 180,
      },
      {
        baslik: 'Koyulaşana kadar pişir',
        aciklama:
          'Nişastalı suyu pekmeze dök, orta ateşte sürekli karıştırarak pişir. Kaynadıktan sonra 5 dakika daha karıştır; parlak ve kaşığı kaplayan bir pelte olmalı.',
        sureSn: 600,
      },
      {
        baslik: 'Cevizi ekle ve paylaştır',
        aciklama: 'Cevizlerin yarısını karıştırıp kâselere paylaştır, kalanını üzerine serp.',
      },
      {
        baslik: 'Soğut',
        aciklama: 'Oda sıcaklığına gelince buzdolabında soğut; isteyen tarçın serpip servis etsin.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Bağ bozumu mevsiminde taze üzüm suyu (şıra) kullanırsan pekmezi atla, 5 su bardağı şırayla aynı yöntemi uygula; bu Hemşin’in asıl usulüdür.',
  },
  {
    id: 'haytali',
    baslik: 'Haytalı',
    altBaslik: 'Adana ve Hatay sokaklarının buzlu gül şerbetinde nişasta küpleri; yazın serinliği',
    kategori: 'tatli',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🍧',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 210,
    beslenmeEtiketleri: ['vegan', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'nişasta', miktar: 0.5, birim: 'su bardağı', grup: 'Peltesi için', not: 'mısır nişastası' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', grup: 'Peltesi için' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı', grup: 'Peltesi için' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', grup: 'Şerbeti için', not: 'soğuk' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'gül suyu', miktar: 2, birim: 'yemek kaşığı', grup: 'Şerbeti için' },
      { ad: 'buz', miktar: 2, birim: 'su bardağı', not: 'kırılmış' },
      { ad: 'antep fıstığı', miktar: 2, birim: 'yemek kaşığı', not: 'toz' },
    ],
    adimlar: [
      {
        baslik: 'Peltesini pişir',
        aciklama:
          'Nişasta, şeker ve suyu soğukken karıştır. Orta ateşte sürekli karıştırarak şeffaflaşıp koyulaşana kadar pişir.',
        sureSn: 480,
      },
      {
        baslik: 'Kalıpta dondur',
        aciklama: 'Pelteyi ıslatılmış düz bir kaba 2 cm kalınlıkta dök, soğuyunca buzdolabında iyice sertleşmeye bırak.',
        sureSn: 10800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Gül şerbetini hazırla',
        aciklama: 'Şekeri soğuk suda eritip gül suyunu ekle, servise kadar buzdolabında tut.',
      },
      {
        baslik: 'Küp küp kes',
        aciklama: 'Sertleşen pelteyi ıslak bıçakla 2 cm’lik küplere kes.',
      },
      {
        baslik: 'Buzla servis et',
        aciklama:
          'Kâselere kırık buz ve nişasta küplerini koy, üzerine soğuk gül şerbeti dök. Antep fıstığı serpip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Adana’da üstüne bir top kaymaklı dondurma da konur. Pelteyi kesmeden önce bıçağı her seferinde ıslat; küpler yapışmadan, keskin köşeli çıkar.',
  },
];

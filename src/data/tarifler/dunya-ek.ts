import type { Tarif } from '@/types/tarif';

// v2 dünya mutfağı ek paketi — Fransa'dan Kore'ye, Meksika'dan Fas'a evde yapılabilen,
// ufuk açıcı klasikler. Malzemeler Türkiye'de bulunabilir; bulunması zor olanların
// yerine ne kullanılacağı alt başlıkta ya da püf noktasında yazılı. Domuz ve alkol yok.
export const DUNYA_EK: Tarif[] = [
  // ————————————————————————————————— AVRUPA
  {
    id: 'ratatouille',
    baslik: 'Ratatouille',
    altBaslik: 'Provence\'ın yaz tenceresi: ince dilim sebzeler, domatesli sos üstünde fırında',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'fit'],
    emoji: '🍆',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 60,
    zorluk: 'orta',
    kaloriPerPorsiyon: 210,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'patlıcan', miktar: 2, birim: 'adet', not: 'ince uzun olanlardan' },
      { ad: 'kabak', miktar: 2, birim: 'adet' },
      { ad: 'domates', miktar: 3, birim: 'adet', grup: 'Dilimler için' },
      { ad: 'kırmızı biber', miktar: 2, birim: 'adet', grup: 'Sos için', not: 'kapya' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'Sos için', not: 'rendelenmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Sos için', not: 'ince kıyılmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', grup: 'Sos için' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'zeytinyağı', miktar: 5, birim: 'yemek kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'taze fesleğen', miktar: 0.5, birim: 'demet' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Biberli sosu hazırla',
        aciklama:
          'Biberleri küçük doğra. 2 yemek kaşığı zeytinyağında soğanı ve biberleri 8 dakika yumuşat, sarımsağı ekle. Salçayı ve rendelenmiş domatesi ilave edip koyulaşana kadar pişir; tuzla.',
        sureSn: 900,
      },
      {
        baslik: 'Sebzeleri ince dilimle',
        aciklama:
          'Patlıcan, kabak ve domatesleri 3-4 mm kalınlığında yuvarlak dilimle. Mümkünse aynı çapta sebzeler seç, dizerken düzgün dursun.',
      },
      {
        baslik: 'Sosu yay, dilimleri diz',
        aciklama:
          'Sosu 24-26 cm\'lik fırın kabının tabanına yay. Patlıcan, domates, kabak sırasıyla dilimleri birbirine yaslayarak dışarıdan içe doğru spiral şeklinde diz.',
      },
      {
        baslik: 'Baharatla ve üstünü ört',
        aciklama:
          'Kalan zeytinyağını kekik, tuz ve karabiberle karıştırıp sebzelerin üstüne gezdir. Kabın ağzını yağlı kâğıtla, sebzelere değecek şekilde ört.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '180°C fırında 45 dakika kâğıtla, ardından kâğıdı alıp 15 dakika daha pişir; kenarları hafif kızarsın.',
        sureSn: 3600,
      },
      {
        baslik: 'Fesleğenle servis et',
        aciklama: 'Fırından alıp 10 dakika dinlendir, yırtılmış fesleğen yapraklarıyla süsle. Yanına ekmek ya da pilav yakışır.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Ertesi gün daha lezzetli olur: buzdolabında bir gece bekleyen ratatouille, oda sıcaklığında üstüne bir kaşık süzme yoğurtla harika bir öğlen yemeği olur.',
  },
  {
    id: 'paella',
    baslik: 'Tavuklu Karidesli Paella',
    altBaslik: 'İspanya\'nın safranlı geniş tava pilavı; dibinde çıtır kabuğuyla sofranın yıldızı',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir', 'tek-tencere'],
    emoji: '🥘',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'kısa taneli osmanlık ya da baldo, yıkanmadan' },
      { ad: 'tavuk but', miktar: 400, birim: 'g', not: 'kemiksiz, iri kuşbaşı' },
      { ad: 'karides', miktar: 300, birim: 'g', not: 'temizlenmiş, çözdürülmüş' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'şerit doğranmış' },
      { ad: 'bezelye', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'safran', miktar: 1, birim: 'tutam', not: '3 yemek kaşığı ılık suda bekletilmiş' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 4.5, birim: 'su bardağı', not: 'sıcak tavuk suyu ya da su' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu mühürle',
        aciklama:
          'Geniş ve sığ bir tavada zeytinyağını kızdır. Tuzladığın tavukları her yüzü altın rengi olana kadar çevir, kenara al.',
        sureSn: 420,
      },
      {
        baslik: 'Sofritoyu hazırla',
        aciklama:
          'Aynı yağda soğanı ve biberi 5 dakika soteleyip sarımsağı ekle. Rendelenmiş domatesi ve toz biberi ilave et, suyu çekilip koyu bir sos olana kadar pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Pirinci kavur, suyu ekle',
        aciklama:
          'Pirinci sosa ekleyip 1 dakika çevir. Tavukları geri koy, sıcak suyu, safranı suyuyla birlikte ve tuzu ekle. Tavayı bir kez sallayıp pirinci düzgün yay.',
        sureSn: 120,
      },
      {
        baslik: 'Karıştırmadan pişir',
        aciklama:
          'Orta ateşte 10 dakika, ardından kısık ateşte 8 dakika pişir. Bu aşamada asla karıştırma; pirinç tabanda eşit pişmeli.',
        sureSn: 1080,
      },
      {
        baslik: 'Karides ve bezelyeyi göm',
        aciklama:
          'Karidesleri ve bezelyeyi pirincin içine hafifçe bastırarak yerleştir. Su tamamen çekilene ve karidesler pembeleşene kadar 6-7 dakika daha pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Kabuk bağlat ve dinlendir',
        aciklama:
          'Son 1 dakika ateşi açıp tabandan gelen hafif çıtırtıyı dinle. Ocaktan al, üstünü bezle örtüp 5 dakika beklet; limon ve maydanozla servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Paellayı pilav gibi karıştırma: dipte oluşan karamelize kabuk (socarrat) en değerli kısmıdır. Safran yoksa yarım çay kaşığı zerdeçal rengi verir ama aroması değil.',
  },
  {
    id: 'tortilla-espanola',
    baslik: 'Tortilla Española',
    altBaslik: 'İspanyolların kalın, sulu patatesli omleti; yağda yavaşça pişen patatesin sırrı',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['misafir', 'meal-prep'],
    emoji: '🍳',
    porsiyon: 6,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 4, birim: 'adet', not: 'orta boy, ince dilimlenmiş' },
      { ad: 'yumurta', miktar: 6, birim: 'adet' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'su bardağı', not: 'pişirme için, sonra süzülecek' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri yağda yumuşat',
        aciklama:
          'Zeytinyağını 24 cm\'lik tavada ılıt. Patates ve soğanı ekleyip kısık-orta ateşte, kızartmadan, ara ara çevirerek bıçak rahat girecek kadar yumuşat.',
        sureSn: 1200,
      },
      {
        baslik: 'Süz ve yumurtayla buluştur',
        aciklama:
          'Patatesleri süzgece alıp yağını ayır. Yumurtaları tuzla çırp, sıcak patatesleri ekleyip karıştır ve 10 dakika beklet; patates yumurtayı emsin.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavada bir yüzünü pişir',
        aciklama:
          'Tavaya 2 yemek kaşığı ayırdığın yağdan koy, iyice ısıt. Karışımı dök, kenarları spatulayla toparlayarak orta-kısık ateşte alt yüzü tutana kadar pişir.',
        sureSn: 360,
      },
      {
        baslik: 'Tabakla ters çevir',
        aciklama:
          'Tavanın üstüne geniş bir tabak kapat, tek hamlede ters çevir. Omleti çiğ yüzü alta gelecek şekilde tavaya geri kaydır.',
      },
      {
        baslik: 'Diğer yüzünü pişir',
        aciklama:
          'Kenarları içe doğru bastırarak 3-4 dakika daha pişir; ortası hafif sulu kalsın. Tabağa al, 5 dakika dinlendirip dilimle.',
        sureSn: 240,
      },
    ],
    pufNoktasi:
      'Süzdüğün patates yağını atma: soğan ve patates aromasını almış bu yağ ertesi gün yumurta ya da sebze kavurmak için çok lezzetlidir. Soğuk dilimler ekmek arasında da harikadır.',
  },
  {
    id: 'patatas-bravas',
    baslik: 'Patatas Bravas',
    altBaslik: 'Madrid barlarının çıtır patatesi; acılı kırmızı sos ve sarımsaklı aioli ile',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', 'misafir'],
    emoji: '🥔',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 40,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'patates', miktar: 5, birim: 'adet', not: 'iri küp' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'Patates için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', grup: 'Patates için' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Brava sos için' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı', grup: 'Brava sos için' },
      { ad: 'tatlı toz biber', miktar: 2, birim: 'tatlı kaşığı', grup: 'Brava sos için' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı', grup: 'Brava sos için' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'Brava sos için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Brava sos için', not: 'sıcak' },
      { ad: 'sirke', miktar: 1, birim: 'tatlı kaşığı', grup: 'Brava sos için' },
      { ad: 'mayonez', miktar: 4, birim: 'yemek kaşığı', grup: 'Aioli için' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Aioli için', not: 'ezilmiş' },
      { ad: 'limon', miktar: 0.25, birim: 'adet', grup: 'Aioli için', not: 'suyu' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri ön haşla',
        aciklama:
          'Küp patatesleri tuzlu kaynar suda 5 dakika haşla, süz ve tencerede bir kez çalkalayıp kenarlarını pürüzlendir. 5 dakika buharını atsınlar.',
        sureSn: 300,
      },
      {
        baslik: 'Fırında çıtırlat',
        aciklama:
          'Patatesleri zeytinyağı ve tuzla harmanla, yağlı kâğıt serili tepsiye tek kat yay. 220°C fırında yarısında bir kez çevirerek altın rengi olana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Brava sosu pişir',
        aciklama:
          'Zeytinyağında unu 1 dakika kavur, toz biber, pul biber ve salçayı ekle. Sıcak suyu çırparak ilave et, koyulaşana kadar 4-5 dakika kaynat; sirke ve tuzla tatlandır.',
        sureSn: 360,
      },
      {
        baslik: 'Aioliyi karıştır',
        aciklama: 'Mayonezi ezilmiş sarımsak ve limon suyuyla pürüzsüz olana kadar karıştır.',
      },
      {
        baslik: 'Soslarla servis et',
        aciklama:
          'Sıcak patatesleri tabağa al, üstüne önce kırmızı sosu sonra aioliyi gezdir. Kürdanla, bekletmeden servis et.',
      },
    ],
    pufNoktasi:
      'Ön haşlama ve pürüzlendirme çıtırlığın anahtarı: yüzeyde oluşan nişastalı tabaka fırında kabuk olur. Airfryer\'da 200°C\'de 18-20 dakika da aynı sonucu verir.',
  },
  // ————————————————————————————————— HİNDİSTAN
  {
    id: 'butter-chicken',
    baslik: 'Butter Chicken',
    altBaslik: 'Delhi\'nin tereyağlı, kremalı domates soslu tavuğu; Hint mutfağına en tatlı giriş',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'yeni-nesil'],
    emoji: '🍛',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 700, birim: 'g', grup: 'Marine için', not: 'kemiksiz, iri kuşbaşı' },
      { ad: 'yoğurt', miktar: 0.5, birim: 'su bardağı', grup: 'Marine için' },
      { ad: 'garam masala', miktar: 1, birim: 'tatlı kaşığı', grup: 'Marine için' },
      { ad: 'zerdeçal', miktar: 0.5, birim: 'çay kaşığı', grup: 'Marine için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Marine için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', grup: 'Sos için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Sos için', not: 'ince kıyılmış' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', grup: 'Sos için' },
      { ad: 'zencefil', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için', not: 'taze, rendelenmiş' },
      { ad: 'domates', miktar: 4, birim: 'adet', grup: 'Sos için', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'garam masala', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı', grup: 'Sos için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Sos için' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'Sos için' },
      { ad: 'bal', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu marine et',
        aciklama:
          'Tavukları yoğurt, garam masala, zerdeçal ve tuzla harmanla. Buzdolabında en az 30 dakika, vaktin varsa bir gece beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavukları kızart',
        aciklama:
          'Döküm ya da kalın tabanlı tavayı iyice ısıt. Tavukları marinesinin fazlasını silkeleyerek koy, yer yer kararana kadar iki yüzünü pişir; kenara al.',
        sureSn: 480,
      },
      {
        baslik: 'Sos tabanını hazırla',
        aciklama:
          'Tereyağının yarısında soğanı 6-7 dakika yumuşat. Sarımsak, zencefil ve baharatları ekleyip kokusu çıkana kadar 1 dakika çevir.',
        sureSn: 480,
      },
      {
        baslik: 'Domatesle koyulaştır',
        aciklama:
          'Salçayı ve rendelenmiş domatesi ekle. Kısık ateşte yağı yüzeye çıkana kadar 12 dakika pişir. İpeksi doku istiyorsan blenderdan geçir.',
        sureSn: 720,
      },
      {
        baslik: 'Krema ve tavuğu ekle',
        aciklama:
          'Kremayı, balı ve tavukları sosa ekle. Kalan tereyağını küp küp ilave edip 8-10 dakika, tavuklar sosu çekene kadar kısık ateşte pişir.',
        sureSn: 540,
      },
    ],
    pufNoktasi:
      'Garam masala bulamazsan 1 tatlı kaşığı kimyon, yarım çay kaşığı tarçın, 2 ezilmiş karanfil ve yarım çay kaşığı karabiberi karıştır. Yanına tereyağlı pirinç pilavı ya da sıcak lavaş çok yakışır.',
  },
  {
    id: 'chana-masala',
    baslik: 'Chana Masala',
    altBaslik: 'Hindistan\'ın baharatlı nohut yemeği; bizim salçalı nohudun ekşi, aromatik kuzeni',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'fit', 'meal-prep'],
    emoji: '🫘',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'nohut', miktar: 3, birim: 'su bardağı', not: 'haşlanmış' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'domates', miktar: 3, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'zencefil', miktar: 1, birim: 'yemek kaşığı', not: 'rendelenmiş' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'garam masala', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'zerdeçal', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Soğanı koyu renge kavur',
        aciklama:
          'Yağda soğanı orta ateşte, sık karıştırarak koyu altın rengine dönene kadar kavur. Yemeğin derin lezzeti buradan gelir, acele etme.',
        sureSn: 720,
      },
      {
        baslik: 'Aromatikleri ekle',
        aciklama: 'Sarımsak, zencefil ve sivri biberi ekleyip 1 dakika çevir. Tüm baharatları ilave et, 30 saniye kokusu çıksın.',
        sureSn: 90,
      },
      {
        baslik: 'Domatesi pişir',
        aciklama: 'Rendelenmiş domatesi ekle, yağı kenarlardan ayrılana kadar 6-7 dakika pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Nohutla kaynat',
        aciklama:
          'Nohutları ve suyu ekle, tuzla. Bir kepçe nohudu tencerede kaşıkla ezerek sosu koyulaştır. Kısık ateşte 12 dakika pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Limonla bitir',
        aciklama: 'Ocaktan alırken limon suyunu ve maydanozu ekle. Pilav ya da lavaşla servis et.',
      },
    ],
    pufNoktasi:
      'Konserve nohut kullanıyorsan iyice yıka. Hindistan\'da kullanılan kurutulmuş mango tozu (amchur) yerine limon suyu ve bir tutam sumak aynı ekşiliği verir.',
  },
  {
    id: 'hint-usulu-dal',
    baslik: 'Hint Usulü Mercimek Dal',
    altBaslik: 'Kırmızı mercimek, zerdeçal ve üstüne cızırdayan baharatlı tereyağı: Hint ev yemeği',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'meal-prep', 'fit'],
    emoji: '🍲',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kırmızı mercimek', miktar: 1.5, birim: 'su bardağı', not: 'yıkanmış' },
      { ad: 'su', miktar: 4, birim: 'su bardağı' },
      { ad: 'zerdeçal', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Tadka için' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı', grup: 'Tadka için', not: 'tane kimyon varsa onu kullan' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Tadka için', not: 'ince kıyılmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', grup: 'Tadka için', not: 'ince dilimlenmiş' },
      { ad: 'zencefil', miktar: 1, birim: 'tatlı kaşığı', grup: 'Tadka için', not: 'rendelenmiş' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Tadka için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
    ],
    adimlar: [
      {
        baslik: 'Mercimeği haşla',
        aciklama:
          'Mercimeği su, zerdeçal ve domatesle tencereye al. Kaynayınca köpüğünü al, kısık ateşte mercimekler dağılıp kremamsı olana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Kıvamını ayarla',
        aciklama:
          'Bir çırpma teliyle hafifçe karıştırarak pürüzsüzleştir; çorbadan koyu, püreden sulu olmalı. Gerekirse sıcak su ekle, tuzla.',
      },
      {
        baslik: 'Tadkayı hazırla',
        aciklama:
          'Küçük bir tavada tereyağını kızdır. Kimyonu ekle, çıtırdayınca soğanı koyup kızarana kadar kavur; sarımsak, zencefil ve pul biberi ekleyip 1 dakika daha çevir.',
        sureSn: 420,
      },
      {
        baslik: 'Cızırdat ve servis et',
        aciklama:
          'Sıcak tadkayı dalın üstüne dök, cızırdarken kapağı kapatıp 2 dakika beklet. Limon suyunu ekleyip pilav ya da lavaşla servis et.',
        sureSn: 120,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tadkayı en son ve sıcakken dökmek her şeydir; baharat aroması yağda açılır ve tencereye hapsolur. Vegan versiyon için tereyağı yerine ayçiçek yağı kullan.',
  },
  // ————————————————————————————————— UZAK DOĞU
  {
    id: 'bibimbap',
    baslik: 'Bibimbap',
    altBaslik: 'Kore\'nin renkli pilav kâsesi: sotelenmiş sebzeler, kıyma, yumurta ve acı sos',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'meal-prep'],
    emoji: '🥢',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', not: 'baldo' },
      { ad: 'kıyma', miktar: 250, birim: 'g' },
      { ad: 'ıspanak', miktar: 200, birim: 'g' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'kibrit çöpü doğranmış' },
      { ad: 'kabak', miktar: 1, birim: 'adet', not: 'kibrit çöpü doğranmış' },
      { ad: 'mantar', miktar: 150, birim: 'g', not: 'dilimlenmiş' },
      { ad: 'yumurta', miktar: 4, birim: 'adet' },
      { ad: 'soya sosu', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', not: 'kavrulmuş' },
      { ad: 'biber salçası', miktar: 2, birim: 'yemek kaşığı', grup: 'Acı sos için', not: 'acı' },
      { ad: 'bal', miktar: 1, birim: 'yemek kaşığı', grup: 'Acı sos için' },
      { ad: 'sirke', miktar: 1, birim: 'tatlı kaşığı', grup: 'Acı sos için' },
      { ad: 'soya sosu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Acı sos için' },
    ],
    adimlar: [
      {
        baslik: 'Pirinci pişir',
        aciklama:
          'Pirinci yıkayıp 2,5 su bardağı suyla kapağı kapalı, kısık ateşte suyunu çekene kadar pişir ve demlendir. Yapışkan, nemli bir pilav olmalı.',
        sureSn: 1080,
      },
      {
        baslik: 'Acı sosu karıştır',
        aciklama: 'Biber salçası, bal, sirke ve soya sosunu pürüzsüz olana dek karıştır; gerekirse bir kaşık suyla aç.',
      },
      {
        baslik: 'Sebzeleri ayrı ayrı sotele',
        aciklama:
          'Az yağda havucu, kabağı ve mantarı ayrı ayrı 2-3\'er dakika sotele, her birini hafif tuzla. Ispanağı 1 dakika söndürüp suyunu sık, sarımsak ve susamla harmanla.',
        sureSn: 600,
      },
      {
        baslik: 'Kıymayı soya sosuyla kavur',
        aciklama: 'Kıymayı suyunu çekene kadar kavur, 2 yemek kaşığı soya sosu ve kalan sarımsağı ekleyip 2 dakika daha çevir.',
        sureSn: 480,
      },
      {
        baslik: 'Yumurtaları sahanda pişir',
        aciklama: 'Yumurtaları akı pişip sarısı akışkan kalacak şekilde sahanda pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Kâseleri dizip karıştır',
        aciklama:
          'Pilavı kâselere paylaştır, üstüne sebzeleri ve kıymayı bölmeler halinde diz. Ortaya yumurtayı koy, acı sos ve susamla servis et; yemeden önce hepsini karıştır.',
      },
    ],
    pufNoktasi:
      'Gochujang bulamazsan acı biber salçası, bal ve sirke çok yakın bir tat verir. Sebzeleri ve kıymayı önceden hazırlayıp saklarsan hafta içi akşamları 5 dakikada kâse kurarsın.',
  },
  {
    id: 'bulgogi',
    baslik: 'Dana Bulgogi',
    altBaslik: 'Kore usulü tatlı-tuzlu marineli ince dana; rendelenmiş meyveyle yumuşayan et',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🥩',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'dana bonfile', miktar: 500, birim: 'g', not: 'çok ince dilimlenmiş (antrikot da olur)' },
      { ad: 'soya sosu', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'elma', miktar: 0.5, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'bal', miktar: 1.5, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ezilmiş' },
      { ad: 'zencefil', miktar: 1, birim: 'tatlı kaşığı', not: 'rendelenmiş' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'taze soğan', miktar: 3, birim: 'dal', not: 'doğranmış' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Eti ince dilimle',
        aciklama:
          'Eti 20 dakika dondurucuda sertleştir, sonra lifine ters olarak kâğıt inceliğinde dilimle. İnce kesim bulgoginin özüdür.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Marineyi hazırla',
        aciklama: 'Soya sosu, rendelenmiş elma, bal, sarımsak, zencefil ve karabiberi bir kâsede karıştır.',
      },
      {
        baslik: 'Eti marine et',
        aciklama:
          'Etleri ve soğanı marineyle iyice ov, taze soğanın yarısını ekle. Buzdolabında en az 30 dakika, en fazla bir gece beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yüksek ateşte pişir',
        aciklama:
          'Tavayı dumanı çıkana kadar ısıt, yağı ekle. Eti iki seferde, tavayı doldurmadan koy; kenarları karamelize olana kadar 2-3 dakika çevir.',
        sureSn: 360,
      },
      {
        baslik: 'Susamla servis et',
        aciklama: 'Kalan taze soğan ve susamla süsle. Sade pilav ve marul yapraklarıyla, dürüm gibi sararak ye.',
      },
    ],
    pufNoktasi:
      'Kore\'de marineye armut rendesi konur; elmada olduğu gibi meyvedeki enzimler eti yumuşatır. Ama bir geceden uzun bekletirsen et lapalaşır.',
  },
  {
    id: 'tayland-yesil-kori',
    baslik: 'Tayland Usulü Yeşil Köri',
    altBaslik: 'Evde dövülen yeşil köri ezmesi ve hindistan cevizi sütüyle ferah, acılı tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'tek-tencere'],
    emoji: '🍜',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'sivri biber', miktar: 4, birim: 'adet', grup: 'Köri ezmesi için', not: 'acı olanlardan' },
      { ad: 'taze soğan', miktar: 3, birim: 'dal', grup: 'Köri ezmesi için' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', grup: 'Köri ezmesi için' },
      { ad: 'zencefil', miktar: 1, birim: 'yemek kaşığı', grup: 'Köri ezmesi için', not: 'rendelenmiş' },
      { ad: 'taze fesleğen', miktar: 1, birim: 'demet', grup: 'Köri ezmesi için' },
      { ad: 'limon', miktar: 1, birim: 'adet', grup: 'Köri ezmesi için', not: 'kabuğu rendesi ve suyu' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı', grup: 'Köri ezmesi için' },
      { ad: 'tavuk göğsü', miktar: 500, birim: 'g', not: 'ince şerit' },
      { ad: 'hindistan cevizi sütü', miktar: 400, birim: 'ml' },
      { ad: 'patlıcan', miktar: 1, birim: 'adet', not: 'küçük küp' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'şerit' },
      { ad: 'soya sosu', miktar: 1.5, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Köri ezmesini çek',
        aciklama:
          'Biberleri, taze soğanı, sarımsağı, zencefili, fesleğenin yarısını, limon kabuğunu ve kimyonu blenderda 2 yemek kaşığı suyla koyu bir ezme olana kadar çek.',
      },
      {
        baslik: 'Ezmeyi yağda kavur',
        aciklama:
          'Tencerede yağı ısıt, ezmeyi ekleyip 3 dakika kokusu çıkana kadar kavur. Hindistan cevizi sütünün koyu kısmından 3 kaşık ekleyip yağ ayrılana kadar çevir.',
        sureSn: 240,
      },
      {
        baslik: 'Tavuğu mühürle',
        aciklama: 'Tavuk şeritlerini ekle, ezmeyle kaplanıp rengi dönene kadar 4 dakika çevir.',
        sureSn: 240,
      },
      {
        baslik: 'Sebze ve sütle pişir',
        aciklama:
          'Kalan hindistan cevizi sütünü, yarım su bardağı suyu, patlıcanı ve biberi ekle. Kısık ateşte patlıcanlar yumuşayana kadar 10 dakika pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Tadını dengele',
        aciklama:
          'Soya sosu, şeker ve limon suyuyla tuzlu-tatlı-ekşi dengesini ayarla. Ocaktan alırken kalan fesleğeni ekle, sade pilavla servis et.',
      },
    ],
    pufNoktasi:
      'Tayland\'da tuzluluğu balık sosu verir; soya sosu güzel bir karşılıktır. Hazır yeşil köri ezmesi bulursan 3 yemek kaşığı yeterli, adım 1\'i atla. Patlıcanı kabak ya da brokoliyle değiştirebilirsin.',
  },
  {
    id: 'kung-pao-tavuk',
    baslik: 'Kung Pao Tavuk',
    altBaslik: 'Çin\'in Sichuan mutfağından fıstıklı, acılı, tatlı-ekşi soslu tavuk sote',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🥜',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 500, birim: 'g', not: 'küçük küp' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', grup: 'Tavuk için' },
      { ad: 'soya sosu', miktar: 1, birim: 'yemek kaşığı', grup: 'Tavuk için' },
      { ad: 'soya sosu', miktar: 2, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için', not: 'üzüm ya da elma sirkesi' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'nişasta', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'su', miktar: 0.5, birim: 'çay bardağı', grup: 'Sos için' },
      { ad: 'yer fıstığı', miktar: 0.5, birim: 'su bardağı', not: 'tuzsuz, kavrulmuş' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı', not: 'ya da 6-8 kuru acı biber' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ince kıyılmış' },
      { ad: 'zencefil', miktar: 1, birim: 'tatlı kaşığı', not: 'rendelenmiş' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'küp' },
      { ad: 'taze soğan', miktar: 4, birim: 'dal', not: '2 cm\'lik parçalar' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu nişastayla kapla',
        aciklama: 'Tavuk küplerini nişasta ve soya sosuyla harmanla, 10 dakika beklet. Bu kaplama tavuğu sulu tutar.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu çırp',
        aciklama: 'Soya sosu, sirke, şeker, nişasta ve suyu küçük bir kâsede pürüzsüz olana kadar karıştır.',
      },
      {
        baslik: 'Tavuğu yüksek ateşte pişir',
        aciklama:
          'Wok ya da geniş tavada 2 yemek kaşığı yağı dumanlanana kadar ısıt. Tavukları tek kat yayıp kızarana kadar 5-6 dakika çevir, tabağa al.',
        sureSn: 360,
      },
      {
        baslik: 'Aromatikleri sotele',
        aciklama:
          'Kalan yağda pul biberi 10 saniye çevir, sarımsak, zencefil, biber ve taze soğanın beyaz kısımlarını ekleyip 2 dakika sotele.',
        sureSn: 120,
      },
      {
        baslik: 'Sos ve fıstıkla bağla',
        aciklama:
          'Tavuğu geri koy, sosu karıştırıp dök. Parlak ve koyu olana kadar 1 dakika çevir; fıstıkları ve taze soğanın yeşillerini ekleyip hemen servis et.',
        sureSn: 90,
      },
    ],
    pufNoktasi:
      'Orijinalindeki uyuşturan Sichuan biberi yerine servis ederken bir tutam taze çekilmiş karabiber ve az limon kabuğu rendesi ilginç bir canlılık katar. Fıstıkları en son ekle ki çıtır kalsın.',
  },
  {
    id: 'banh-mi',
    baslik: 'Tavuklu Banh Mi',
    altBaslik: 'Vietnam\'ın Fransız bagetinden doğan sokak sandviçi; turşu havuç ve acılı mayonez',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', 'yeni-nesil'],
    emoji: '🥖',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'sandviç ekmeği', miktar: 4, birim: 'adet', not: 'baget ya da çıtır kabuklu' },
      { ad: 'tavuk but', miktar: 400, birim: 'g', not: 'kemiksiz' },
      { ad: 'soya sosu', miktar: 2, birim: 'yemek kaşığı', grup: 'Marine için' },
      { ad: 'bal', miktar: 1, birim: 'yemek kaşığı', grup: 'Marine için' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Marine için', not: 'ezilmiş' },
      { ad: 'havuç', miktar: 2, birim: 'adet', grup: 'Hızlı turşu için', not: 'kibrit çöpü' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', grup: 'Hızlı turşu için', not: 'ince uzun dilim' },
      { ad: 'sirke', miktar: 4, birim: 'yemek kaşığı', grup: 'Hızlı turşu için' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Hızlı turşu için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hızlı turşu için' },
      { ad: 'mayonez', miktar: 4, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'acı sos', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'sivri biber', miktar: 1, birim: 'adet', not: 'ince halka' },
      { ad: 'taze kişniş', miktar: 0.5, birim: 'demet', not: 'yoksa taze nane ve maydanoz' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Hızlı turşuyu kur',
        aciklama:
          'Sirke, şeker, tuz ve 4 yemek kaşığı ılık suyu karıştır. Havuç ve salatalığı ekleyip en az 20 dakika beklet.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavuğu marine et',
        aciklama: 'Tavukları soya sosu, bal ve sarımsakla harmanla; turşu beklerken sen de 15-20 dakika beklet.',
      },
      {
        baslik: 'Tavuğu kızart',
        aciklama:
          'Tavada yağı ısıt, tavukları her yüzü 5-6 dakika, bal karamelize olup kenarlar koyulaşana kadar pişir. Dinlendirip ince dilimle.',
        sureSn: 720,
      },
      {
        baslik: 'Ekmeği çıtırlat',
        aciklama: 'Ekmekleri uzunlamasına, bir kenarı bağlı kalacak şekilde kes ve sıcak fırında 3-4 dakika çıtırlat.',
        sureSn: 210,
      },
      {
        baslik: 'Sandviçi kur',
        aciklama:
          'Mayonezi acı sosla karıştırıp ekmeğin içine sür. Tavuk, süzülmüş turşu, biber halkaları ve bolca kişnişle doldur; hemen servis et.',
      },
    ],
    pufNoktasi:
      'Banh mi\'nin karakteri zıtlıktan gelir: sıcak, tatlı-tuzlu tavuk ile soğuk, ekşi turşu. Turşuyu bir gün önceden yaparsan buzdolabında bir hafta dayanır, salataya da yakışır.',
  },
  {
    id: 'tavuk-satay',
    baslik: 'Fıstık Soslu Tavuk Satay',
    altBaslik: 'Endonezya ve Malezya\'nın sokak şişleri; zerdeçallı tavuk ve kremamsı fıstık sosu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', 'misafir'],
    emoji: '🍢',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 600, birim: 'g', not: 'kemiksiz, ince uzun şerit' },
      { ad: 'hindistan cevizi sütü', miktar: 100, birim: 'ml', grup: 'Marine için' },
      { ad: 'soya sosu', miktar: 1, birim: 'yemek kaşığı', grup: 'Marine için' },
      { ad: 'zerdeçal', miktar: 1, birim: 'çay kaşığı', grup: 'Marine için' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı', grup: 'Marine için' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Marine için', not: 'ezilmiş' },
      { ad: 'bal', miktar: 1, birim: 'tatlı kaşığı', grup: 'Marine için' },
      { ad: 'yer fıstığı ezmesi', miktar: 4, birim: 'yemek kaşığı', grup: 'Fıstık sosu için' },
      { ad: 'hindistan cevizi sütü', miktar: 150, birim: 'ml', grup: 'Fıstık sosu için' },
      { ad: 'soya sosu', miktar: 1, birim: 'yemek kaşığı', grup: 'Fıstık sosu için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'Fıstık sosu için', not: 'suyu' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Fıstık sosu için' },
      { ad: 'bal', miktar: 1, birim: 'tatlı kaşığı', grup: 'Fıstık sosu için' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', not: 'servis için, dilimlenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu marine et',
        aciklama:
          'Marine malzemelerini karıştırıp tavuk şeritlerini iyice bula. Buzdolabında en az 1 saat beklet. Ahşap şişleri de bu sürede suda ıslat.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şişlere dalgalı geçir',
        aciklama: 'Şeritleri şişlere akordeon gibi dalgalı geçir; ince ve düz olmaları hızlı ve eşit pişmelerini sağlar.',
      },
      {
        baslik: 'Fıstık sosunu ısıt',
        aciklama:
          'Tüm sos malzemelerini küçük bir sos tenceresinde kısık ateşte çırparak 3-4 dakika ısıt; kaşığı kaplayan kıvama gelsin. Çok koyulaşırsa su ekle.',
        sureSn: 240,
      },
      {
        baslik: 'Izgarada pişir',
        aciklama:
          'Izgara tavayı iyice ısıt. Şişleri her yüzü 3-4 dakika, kenarları yer yer kararana kadar pişir. Airfryer\'da 200°C\'de 10-12 dakika da olur.',
        sureSn: 480,
      },
      {
        baslik: 'Sosla servis et',
        aciklama: 'Sıcak şişleri fıstık sosu ve soğuk salatalık dilimleriyle servis et.',
      },
    ],
    pufNoktasi:
      'Sosun kıvamı her fıstık ezmesinde farklıdır; ılık suyla azar azar açarak ayarla. Fıstık sosu buzdolabında 4 gün dayanır, noodle ya da çiğ sebzeye de çok yakışır.',
  },
  // ————————————————————————————————— ORTA & DOĞU AVRUPA
  {
    id: 'macar-gulasi',
    baslik: 'Macar Gulaşı',
    altBaslik: 'Macaristan\'ın bol kırmızı biberli, patatesli et yahnisi; soğuk günlerin kurtarıcısı',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', 'meal-prep'],
    emoji: '🥘',
    porsiyon: 6,
    hazirlikDk: 20,
    pisirmeDk: 120,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'kuşbaşı et', miktar: 800, birim: 'g', not: 'dana, iri kuşbaşı' },
      { ad: 'soğan', miktar: 3, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'tatlı toz biber', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'kırmızı biber', miktar: 2, birim: 'adet', not: 'kapya, küp' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'iri küp' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'halka' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Soğanları uzun kavur',
        aciklama:
          'Kalın tabanlı tencerede yağı ısıt, soğanları orta ateşte altın rengi ve yumuşacık olana kadar kavur. Gulaşın kıvamı bu soğanlardan gelir.',
        sureSn: 720,
      },
      {
        baslik: 'Eti ekle ve suyunu çektir',
        aciklama: 'Etleri ekleyip suyunu salıp tekrar çekene kadar orta-yüksek ateşte çevir.',
        sureSn: 600,
      },
      {
        baslik: 'Toz biberi ateşten uzakta ekle',
        aciklama:
          'Tencereyi ocaktan al, toz biberi, kimyonu ve salçayı ekleyip hızla karıştır. Toz biber yanarsa acılaşır; bu yüzden ateşten uzakta ekle.',
      },
      {
        baslik: 'Kısık ateşte ağır pişir',
        aciklama:
          'Sarımsağı ve sıcak suyu ekleyip tencereyi ocağa geri koy. Kaynayınca kısık ateşte, kapak aralık, etler yumuşayana kadar pişir.',
        sureSn: 4800,
      },
      {
        baslik: 'Sebzeleri ekle',
        aciklama:
          'Patates, havuç ve biberleri ekle, tuz ve karabiberle tatlandır. Patatesler yumuşayana kadar 25-30 dakika daha pişir.',
        sureSn: 1680,
      },
      {
        baslik: 'Dinlendirip servis et',
        aciklama: 'Ocaktan alıp 10 dakika beklet. Kâselerde, yanında taze ekmekle servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Macar mutfağında gulaş aslında sulu bir çorba-yahnidir; daha koyu istersen son 15 dakika kapağı aç. Acı seviyorsan toz biberin yarısını acı toz biberle değiştir.',
  },
  {
    id: 'isvec-koftesi',
    baslik: 'İsveç Köftesi',
    altBaslik: 'İsveç\'in minik, yumuşacık köfteleri; kremalı kahverengi sos ve patates püresiyle',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🧆',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 500, birim: 'g', grup: 'Köfte için', not: 'orta yağlı' },
      { ad: 'galeta unu', miktar: 0.5, birim: 'su bardağı', grup: 'Köfte için' },
      { ad: 'süt', miktar: 1, birim: 'çay bardağı', grup: 'Köfte için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Köfte için' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Köfte için', not: 'rendelenip suyu sıkılmış' },
      { ad: 'yenibahar', miktar: 0.5, birim: 'çay kaşığı', grup: 'Köfte için', not: 'yoksa bir tutam tarçın' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Köfte için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'Köfte için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Sos için' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', grup: 'Sos için', not: 'sıcak et suyu ya da su' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'Sos için' },
      { ad: 'soya sosu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'hardal', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Galetayı sütle ıslat',
        aciklama: 'Galeta ununu sütle karıştırıp 5 dakika beklet; bu karışım köfteleri yumuşacık yapar.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Kıyma, ıslak galeta, yumurta, soğan, yenibahar, tuz ve karabiberi 2-3 dakika yoğur. Islak elle ceviz büyüklüğünde yaklaşık 30 köfte yuvarla.',
      },
      {
        baslik: 'Köfteleri kızart',
        aciklama:
          'Geniş tavada yağı ve 1 parça tereyağını ısıt. Köfteleri sallayarak her yanı kızarana dek 8-10 dakika pişir, tabağa al.',
        sureSn: 540,
      },
      {
        baslik: 'Unu tavada kavur',
        aciklama: 'Aynı tavaya kalan tereyağını ekle, unu tavanın dibindeki kızarmış parçalarla birlikte açık kahverengi olana dek kavur.',
        sureSn: 120,
      },
      {
        baslik: 'Kremalı sosu yap',
        aciklama:
          'Sıcak et suyunu çırparak ekle, koyulaşınca krema, soya sosu ve hardalı ilave et. Tuz ve karabiberle tatlandırıp 3 dakika kaynat.',
        sureSn: 300,
      },
      {
        baslik: 'Köfteleri sosta pişir',
        aciklama: 'Köfteleri sosa geri koy, kısık ateşte 5 dakika pişirip sosla iyice kapla. Patates püresiyle servis et.',
        sureSn: 300,
      },
    ],
    pufNoktasi:
      'İsveç\'te bu köftenin yanına mutlaka ekşi-tatlı yaban mersini reçeli konur; bizde vişne ya da kızılcık reçeli aynı dengeyi kurar. Soya sosu sosa koyu renk ve derinlik verir, tuzunu ona göre ayarla.',
  },
  {
    id: 'dana-stroganoff',
    baslik: 'Dana Stroganoff',
    altBaslik: 'Rus aristokrat mutfağının mantarlı, kremalı şerit eti; pilav ya da makarnayla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍄',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'dana bonfile', miktar: 500, birim: 'g', not: 'parmak kalınlığında şerit' },
      { ad: 'mantar', miktar: 250, birim: 'g', not: 'dilimlenmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', not: 'sıcak et suyu ya da su' },
      { ad: 'krema', miktar: 200, birim: 'ml' },
      { ad: 'hardal', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Eti hızlıca mühürle',
        aciklama:
          'Tavayı çok iyi ısıt, yağı ekle. Etleri iki seferde tek kat yay; her yüzü 1 dakika kızarsın, içi pembe kalsın. Tabağa al.',
        sureSn: 240,
      },
      {
        baslik: 'Mantar ve soğanı sotele',
        aciklama:
          'Tereyağında soğanı 3 dakika yumuşat, mantarları ekleyip suyunu salıp çekene ve kızarmaya başlayana kadar pişir. Sarımsağı ekle.',
        sureSn: 480,
      },
      {
        baslik: 'Unu ve biberi kavur',
        aciklama: 'Unu ve toz biberi serpip 1 dakika çevir, ardından sıcak et suyunu karıştırarak ekle; sos koyulaşsın.',
        sureSn: 120,
      },
      {
        baslik: 'Krema ve hardalı ekle',
        aciklama: 'Ateşi kıs, kremayı ve hardalı ilave et. Kaynatmadan 2-3 dakika ısıt, tuz ve karabiberle tatlandır.',
        sureSn: 180,
      },
      {
        baslik: 'Eti sosa geri koy',
        aciklama: 'Etleri biriken suyuyla sosa ekle, 1-2 dakika ısıtıp maydanozla bitir. Tereyağlı pilav ya da erişteyle servis et.',
        sureSn: 90,
      },
    ],
    pufNoktasi:
      'Etin sert olmaması için iki kural: tavayı doldurma ve sosa döndükten sonra uzun pişirme. Orijinal tarifteki ekşi krema tadını istersen kremaya 2 yemek kaşığı süzme yoğurt karıştır.',
  },
  {
    id: 'pelmeni',
    baslik: 'Pelmeni',
    altBaslik: 'Rusya\'nın Sibirya kökenli etli mantısı; tereyağı, ekşi krema ve dereotuyla',
    kategori: 'hamur-isi',
    koleksiyonlar: ['meal-prep', 'misafir'],
    emoji: '🥟',
    porsiyon: 6,
    hazirlikDk: 60,
    pisirmeDk: 10,
    zorluk: 'zor',
    kaloriPerPorsiyon: 470,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3, birim: 'su bardağı', grup: 'Hamur için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamur için' },
      { ad: 'su', miktar: 150, birim: 'ml', grup: 'Hamur için', not: 'ılık' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamur için' },
      { ad: 'kıyma', miktar: 400, birim: 'g', grup: 'İç için', not: 'dana-kuzu karışık, yağlı' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'İç için', not: 'rendelenmiş' },
      { ad: 'su', miktar: 3, birim: 'yemek kaşığı', grup: 'İç için', not: 'buz gibi' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'İç için' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı', grup: 'İç için' },
      { ad: 'tereyağı', miktar: 40, birim: 'g', grup: 'Servis için' },
      { ad: 'yoğurt', miktar: 1, birim: 'su bardağı', grup: 'Servis için', not: 'ya da ekşi krema' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', grup: 'Servis için', not: 'ince kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve dinlendir',
        aciklama:
          'Un, yumurta, ılık su ve tuzu sert ama pürüzsüz bir hamur olana kadar 8-10 dakika yoğur. Streç filme sarıp 30 dakika dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı hazırla',
        aciklama:
          'Kıyma, rendelenmiş soğan, buzlu su, tuz ve karabiberi macun kıvamına gelene kadar yoğur. Su, içi haşlanırken sulu tutar.',
      },
      {
        baslik: 'Hamuru açıp yuvarlak kes',
        aciklama:
          'Hamuru 2 mm inceliğinde aç, 5-6 cm çaplı bir bardakla daireler kes. Artan hamuru toplayıp tekrar aç.',
      },
      {
        baslik: 'Pelmenileri kapat',
        aciklama:
          'Her dairenin ortasına fındık kadar iç koy, yarım ay şeklinde katla ve kenarlarını bastır. İki ucu birbirine yapıştırıp küçük bir halka yap.',
      },
      {
        baslik: 'Tuzlu suda haşla',
        aciklama:
          'Bol tuzlu kaynar suya pelmenileri azar azar at. Yüzeye çıktıktan sonra 4-5 dakika daha haşla, delikli kepçeyle al.',
        sureSn: 420,
      },
      {
        baslik: 'Tereyağıyla servis et',
        aciklama: 'Sıcak pelmenileri eritilmiş tereyağıyla harmanla. Üstüne yoğurt ve bolca dereotuyla servis et.',
      },
    ],
    pufNoktasi:
      'Pelmeni dondurucu dostudur: kapattığın pelmenileri tepside tek tek dondurup poşete al, donukken doğrudan kaynar suya at; 2-3 dakika fazla haşlaman yeterli.',
  },
  // ————————————————————————————————— KUZEY AFRİKA & ORTA DOĞU
  {
    id: 'fas-tavuk-tajin',
    baslik: 'Fas Usulü Tavuk Tajin',
    altBaslik: 'Fas\'ın zeytinli, limonlu, safranlı tavuk yahnisi; ağır ateşte kendi suyunda',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', 'misafir'],
    emoji: '🍋',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 55,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 1, birim: 'kg', not: 'kemikli, derisi alınmış' },
      { ad: 'soğan', miktar: 2, birim: 'adet', not: 'rendelenmiş ya da ince kıyılmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ezilmiş' },
      { ad: 'zencefil', miktar: 1, birim: 'tatlı kaşığı', not: 'rendelenmiş' },
      { ad: 'zerdeçal', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'safran', miktar: 1, birim: 'tutam', not: 'ılık suda bekletilmiş' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'zeytin', miktar: 0.5, birim: 'su bardağı', not: 'yeşil, çekirdekli' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'kabuğuyla ince dilim' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış; kişniş de olur' },
      { ad: 'su', miktar: 1, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu baharatla ov',
        aciklama:
          'Zeytinyağı, sarımsak, zencefil, zerdeçal, kimyon, tarçın, toz biber ve tuzu karıştır. Tavukları bu karışımla ovup 20 dakika beklet.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavuğu soğanla kavur',
        aciklama:
          'Geniş, kalın tabanlı tencerede tavukları her yanı hafif renk alana kadar çevir. Soğanları ekleyip yumuşayana kadar 5 dakika birlikte kavur.',
        sureSn: 600,
      },
      {
        baslik: 'Safranlı suyla demle',
        aciklama:
          'Safranı suyuyla birlikte ve 1 su bardağı suyu ekle. Kapağı kapatıp kısık ateşte, ara sıra çevirerek tavuklar kemikten ayrılacak kıvama gelene dek pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Zeytin ve limonu ekle',
        aciklama:
          'Limon dilimlerini ve zeytinleri tavukların arasına yerleştir. Kapak açık, sos koyulaşıp soğanlar eriyene kadar 10 dakika daha pişir.',
        sureSn: 600,
      },
      {
        baslik: 'Maydanozla servis et',
        aciklama: 'Bolca maydanoz serp. Kuskus, pilav ya da sıcak ekmekle servis et.',
      },
    ],
    pufNoktasi:
      'Fas\'ta tuzda fermente edilmiş limon kullanılır; en yakın tat için limon dilimlerini bir gece önceden bol tuz ve limon suyuyla kavanozda beklet. Tajin kabın yoksa döküm tencere aynı işi görür.',
  },
  {
    id: 'maklube',
    baslik: 'Maklube',
    altBaslik: 'Arap mutfağının ters çevrilen pilavı: kızarmış patlıcan, karnabahar ve tavuk katları',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir', 'ramazan'],
    emoji: '🍚',
    porsiyon: 6,
    hazirlikDk: 40,
    pisirmeDk: 60,
    zorluk: 'zor',
    kaloriPerPorsiyon: 590,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9, 10],
    malzemeler: [
      { ad: 'pirinç', miktar: 2.5, birim: 'su bardağı', not: 'baldo, ıslatılıp süzülmüş' },
      { ad: 'tavuk but', miktar: 700, birim: 'g', not: 'kemikli' },
      { ad: 'patlıcan', miktar: 3, birim: 'adet', not: 'kalın halka' },
      { ad: 'karnabahar', miktar: 0.5, birim: 'adet', not: 'çiçeklerine ayrılmış' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'kalın halka' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'halka' },
      { ad: 'soğan', miktar: 1, birim: 'adet' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'zerdeçal', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 3, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'kızartma için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'su', miktar: 6, birim: 'su bardağı' },
      { ad: 'badem', miktar: 0.33, birim: 'su bardağı', grup: 'Üzeri için' },
      { ad: 'çam fıstığı', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu baharatlı suda haşla',
        aciklama:
          'Tavukları soğan, sarımsak, yarım kimyon, tarçın ve tuzla 6 su bardağı suda yumuşayana dek haşla. Suyunu süz, tavukları iri parçalara ayır.',
        sureSn: 2100,
      },
      {
        baslik: 'Sebzeleri kızart',
        aciklama:
          'Patlıcanları tuzlu suda 15 dakika bekletip kurula. Patlıcan, karnabahar ve patatesi kızgın yağda altın rengi olana kadar kızartıp kâğıt havluya al.',
        sureSn: 900,
      },
      {
        baslik: 'Katları tencereye diz',
        aciklama:
          'Geniş bir tencerenin dibine domates halkalarını, üstüne tavukları, sonra patates, patlıcan ve karnabaharı sıkıca diz.',
      },
      {
        baslik: 'Pirinci baharatla ekle',
        aciklama:
          'Pirinci kalan kimyon, zerdeçal ve karabiberle harmanlayıp sebzelerin üstüne düzgünce yay. Elinle hafifçe bastır.',
      },
      {
        baslik: 'Tavuk suyuyla pişir',
        aciklama:
          'Tavuk suyundan pirincin 2 parmak üstüne çıkacak kadar yavaşça dök. Kaynayınca en kısık ateşte, kapağı açmadan suyunu çekene kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Dinlendir ve ters çevir',
        aciklama:
          'Ocaktan alıp 15 dakika beklet. Geniş bir servis tabağını kapatıp tek hamlede ters çevir, tencereyi birkaç saniye tıklatıp yavaşça kaldır.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kuruyemişle süsle',
        aciklama: 'Bademi ve çam fıstığını tereyağında kızartıp maklubenin üstüne serp. Yanında yoğurt ya da salatayla servis et.',
        sureSn: 180,
      },
    ],
    pufNoktasi:
      'Ters çevirmeden önceki 15 dakikalık dinlenme şart; pilav oturur ve kalıp dağılmadan çıkar. Daha hafif istersen sebzeleri fırında, yağla fırçalayarak 200°C\'de kızart.',
  },
  // ————————————————————————————————— MEKSİKA & AMERİKA
  {
    id: 'tavuk-enchilada',
    baslik: 'Tavuk Enchilada',
    altBaslik: 'Meksika\'nın soslu, peynirli fırın dürümleri; didiklenmiş tavuk ve baharatlı domates',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'artan'],
    emoji: '🌯',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 620,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tortilla', miktar: 8, birim: 'adet' },
      { ad: 'tavuk göğsü', miktar: 500, birim: 'g', not: 'haşlanıp didiklenmiş' },
      { ad: 'mısır (konserve)', miktar: 0.5, birim: 'su bardağı', not: 'süzülmüş' },
      { ad: 'cheddar peyniri', miktar: 200, birim: 'g', not: 'rendelenmiş; kaşar da olur' },
      { ad: 'soğan', miktar: 1, birim: 'adet', grup: 'Sos için', not: 'ince kıyılmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Sos için' },
      { ad: 'domates', miktar: 3, birim: 'adet', grup: 'Sos için', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 2, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı', grup: 'Sos için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Sos için' },
      { ad: 'kekik', miktar: 0.5, birim: 'çay kaşığı', grup: 'Sos için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Sos için', not: 'tavuğun haşlama suyu' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', grup: 'Sos için' },
      { ad: 'süzme yoğurt', miktar: 4, birim: 'yemek kaşığı', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Enchilada sosunu pişir',
        aciklama:
          'Yağda soğanı yumuşat, sarımsağı ve baharatları ekleyip 30 saniye çevir. Salça, domates ve haşlama suyunu ekleyip 10 dakika koyulaştır; tuzla.',
        sureSn: 780,
      },
      {
        baslik: 'İç harcı hazırla',
        aciklama:
          'Didiklenmiş tavuğu mısırla, bir kepçe sosla ve peynirin üçte biriyle karıştır.',
      },
      {
        baslik: 'Tortillaları sar',
        aciklama:
          'Fırın kabının tabanına birkaç kaşık sos yay. Tortillaları kısa süre ısıtıp yumuşat, ortalarına harç koyup sıkıca rulo yap ve ek yeri alta gelecek şekilde diz.',
      },
      {
        baslik: 'Sos ve peynirle kapla',
        aciklama: 'Kalan sosu ruloların üstüne tamamen kaplayacak şekilde dök, kalan peyniri serp.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '190°C fırında peynir eriyip kenarları kabarcıklanana kadar pişir. 5 dakika dinlendirip süzme yoğurtla servis et.',
        sureSn: 1200,
      },
    ],
    pufNoktasi:
      'Artan fırın tavuğu ya da tavuk dönerle de harika olur. Meksika\'daki ekşi krema yerine süzme yoğurda bir tutam tuz ve birkaç damla limon karıştır.',
  },
  {
    id: 'tavuk-fajita',
    baslik: 'Tavuk Fajita',
    altBaslik: 'Tex-Mex klasiği: cızırdayan baharatlı tavuk ve renkli biberler, sıcak tortillayla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'fit'],
    emoji: '🫑',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 490,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 600, birim: 'g', not: 'ince şerit' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'şerit' },
      { ad: 'dolmalık biber', miktar: 1, birim: 'adet', not: 'şerit' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'kalın piyazlık' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'tatlı kaşığı', grup: 'Baharat için' },
      { ad: 'kimyon', miktar: 1, birim: 'tatlı kaşığı', grup: 'Baharat için' },
      { ad: 'sarımsak tozu', miktar: 1, birim: 'çay kaşığı', grup: 'Baharat için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Baharat için' },
      { ad: 'kekik', miktar: 0.5, birim: 'çay kaşığı', grup: 'Baharat için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Baharat için' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tortilla', miktar: 8, birim: 'adet' },
      { ad: 'avokado', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'dilimlenmiş' },
      { ad: 'süzme yoğurt', miktar: 4, birim: 'yemek kaşığı', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu baharatla',
        aciklama:
          'Tavuk şeritlerini tüm baharatlar, yarım limonun suyu ve 1 yemek kaşığı yağla harmanla. 15 dakika beklet.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tavuğu yüksek ateşte pişir',
        aciklama: 'Döküm tavayı dumanı çıkana kadar ısıt. Tavukları tek kat yay, kızarana dek 5-6 dakika çevir, kenara al.',
        sureSn: 360,
      },
      {
        baslik: 'Biber ve soğanı cızırdat',
        aciklama:
          'Kalan yağda biber ve soğanı yüksek ateşte, hafif kararıp diri kalacak şekilde 4-5 dakika çevir.',
        sureSn: 300,
      },
      {
        baslik: 'Hepsini birleştir',
        aciklama: 'Tavuğu tavaya geri koy, kalan limon suyunu sıkıp 1 dakika çevir.',
        sureSn: 60,
      },
      {
        baslik: 'Sıcak tortillayla servis et',
        aciklama:
          'Tortillaları kuru tavada ısıt. Fajitayı tavasıyla masaya getir; herkes kendi dürümünü avokado ve yoğurtla kursun.',
      },
    ],
    pufNoktasi:
      'Fajitanın ruhu yüksek ısıdır: tavayı kalabalık edersen sebzeler buharda pişip yumuşar. İki partide pişirmek, tek partide haşlamaktan iyidir.',
  },
  {
    id: 'elote',
    baslik: 'Elote',
    altBaslik: 'Meksika sokak mısırı: közlenmiş koçan, mayonez, ufalanmış peynir, limon ve acı biber',
    kategori: 'salata',
    koleksiyonlar: ['sokak-lezzeti', 'yeni-nesil', '15-dakika'],
    emoji: '🌽',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'taze mısır', miktar: 4, birim: 'adet', not: 'haşlanmış ya da çiğ koçan' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', not: 'eritilmiş' },
      { ad: 'mayonez', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'beyaz peynir', miktar: 80, birim: 'g', not: 'ufalanmış, tuzlu ve kuru olanı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tatlı toz biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'sarımsak tozu', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'ince kıyılmış; kişniş de olur' },
    ],
    adimlar: [
      {
        baslik: 'Mısırları közle',
        aciklama:
          'Koçanları ızgara tavada ya da mangalda çevirerek, taneler yer yer kararana kadar közle. Çiğ mısırsa önce 10 dakika haşla.',
        sureSn: 600,
      },
      {
        baslik: 'Sosu karıştır',
        aciklama: 'Mayonezi eritilmiş tereyağı ve sarımsak tozuyla karıştır.',
      },
      {
        baslik: 'Sosla kapla',
        aciklama: 'Sıcak mısırları fırçayla sosla tamamen kapla.',
      },
      {
        baslik: 'Peynir ve biberle bitir',
        aciklama:
          'Koçanları ufalanmış peynire bulayarak çevir. Pul biber, toz biber ve maydanoz serp, limon dilimleriyle servis et.',
      },
    ],
    pufNoktasi:
      'Meksika\'daki cotija peyniri yerine iyice süzülmüş, tuzlu beyaz peynir ya da rendelenmiş tulum çok iyi gider. Taneleri koçandan kesip aynı malzemelerle kâsede karıştırırsan bardakta yenen esquites olur.',
  },
  {
    id: 'huevos-rancheros',
    baslik: 'Huevos Rancheros',
    altBaslik: 'Meksika çiftlik kahvaltısı: tortilla üstünde yumurta, acılı domates sosu ve fasulye',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🍳',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 4, birim: 'adet' },
      { ad: 'tortilla', miktar: 4, birim: 'adet', not: 'küçük boy' },
      { ad: 'domates', miktar: 3, birim: 'adet', grup: 'Ranchero sos için', not: 'rendelenmiş' },
      { ad: 'soğan', miktar: 0.5, birim: 'adet', grup: 'Ranchero sos için', not: 'ince kıyılmış' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', grup: 'Ranchero sos için', not: 'acı, ince doğranmış' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Ranchero sos için' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı', grup: 'Ranchero sos için' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı', grup: 'Ranchero sos için' },
      { ad: 'kuru fasulye', miktar: 1, birim: 'su bardağı', not: 'haşlanmış ya da konserve' },
      { ad: 'avokado', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'beyaz peynir', miktar: 50, birim: 'g', not: 'ufalanmış' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 2, birim: 'dal', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Ranchero sosunu pişir',
        aciklama:
          '1 yemek kaşığı yağda soğan, biber ve sarımsağı 4 dakika sotele. Domates, kimyon, pul biber ve tuzu ekleyip koyulaşana dek 8 dakika pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Fasulyeyi ezip ısıt',
        aciklama:
          'Fasulyeyi bir kaşık yağ ve 2-3 kaşık suyla küçük tavada ısıt, çatalla kaba ezip tuzla.',
        sureSn: 240,
      },
      {
        baslik: 'Tortillaları kızart',
        aciklama: 'Tortillaları az yağda her yüzü 30 saniye, kenarları hafif çıtırlaşana kadar kızart.',
        sureSn: 120,
      },
      {
        baslik: 'Yumurtaları sahanda pişir',
        aciklama: 'Kalan yağda yumurtaları akı pişip sarısı akışkan kalacak şekilde pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Tabakta kat kat kur',
        aciklama:
          'Tortillalara fasulye sür, üstüne yumurtayı koy, sosu yumurtanın çevresine dök. Avokado, peynir ve maydanozla servis et.',
      },
    ],
    pufNoktasi:
      'Ranchero sos aslında bizim menemenin tabanına çok benzer; fazla yapıp buzdolabında saklarsan ertesi sabah 5 dakikada hazır. Barbunya da fasulye yerine çok iyi olur.',
  },
  {
    id: 'guney-usulu-citir-tavuk',
    baslik: 'Güney Usulü Çıtır Tavuk',
    altBaslik: 'Amerika\'nın güney eyaletlerinin efsanesi: ayranda yumuşayan, kat kat çıtır tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', 'misafir'],
    emoji: '🍗',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 680,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'bütün tavuk', miktar: 1, birim: 'adet', not: '8 parçaya ayrılmış (ya da 1 kg baget-but)' },
      { ad: 'yoğurt', miktar: 1, birim: 'su bardağı', grup: 'Ayranlı marine için' },
      { ad: 'su', miktar: 0.5, birim: 'su bardağı', grup: 'Ayranlı marine için' },
      { ad: 'acı sos', miktar: 1, birim: 'yemek kaşığı', grup: 'Ayranlı marine için' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı', grup: 'Ayranlı marine için' },
      { ad: 'un', miktar: 2, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'nişasta', miktar: 0.5, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Kaplama için' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'yemek kaşığı', grup: 'Kaplama için' },
      { ad: 'sarımsak tozu', miktar: 2, birim: 'çay kaşığı', grup: 'Kaplama için' },
      { ad: 'karabiber', miktar: 2, birim: 'çay kaşığı', grup: 'Kaplama için' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı', grup: 'Kaplama için' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', grup: 'Kaplama için' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı', grup: 'Kaplama için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', not: 'kızartma için' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu ayranda beklet',
        aciklama:
          'Yoğurt, su, acı sos ve tuzu çırpıp ayran yap. Tavuk parçalarını içine gömüp ağzı kapalı kapta buzdolabında en az 4 saat, ideali bir gece beklet.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kaplama ununu hazırla',
        aciklama:
          'Un, nişasta, kabartma tozu ve tüm baharatları geniş bir kapta karıştır. Üstüne 3 yemek kaşığı marine gezdirip parmak uçlarınla ovarak küçük topaklar oluştur.',
      },
      {
        baslik: 'Parçaları una bula',
        aciklama:
          'Tavukları marineden sıyırıp una bastırarak bula, her girintiye un girsin. Tel ızgara üstünde 10 dakika beklet; kaplama nemlenip yapışsın.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Orta ısıda kızart',
        aciklama:
          'Yağı derin tencerede 165-170°C\'ye ısıt. Tavukları kalabalık etmeden ekle, ara ara çevirerek koyu altın rengi olana ve iç sıcaklık 75°C\'yi bulana kadar 12-15 dakika kızart.',
        sureSn: 840,
      },
      {
        baslik: 'Telde süzdür',
        aciklama:
          'Kâğıt havlu yerine tel ızgara üstüne al ki alt yüzü buharlanıp yumuşamasın. Hafif tuz serpip 5 dakika dinlendir.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Amerikan tarifindeki buttermilk yerine ayran birebir çalışır; ekşiliği eti yumuşatır. Yağ çok sıcak olursa dışı yanar içi çiğ kalır: kalın parçaları ince olanlardan önce at.',
  },
  // ————————————————————————————————— AKDENİZ & İTALYA
  {
    id: 'souvlaki',
    baslik: 'Tavuk Souvlaki',
    altBaslik: 'Yunanistan\'ın limonlu, kekikli tavuk şişi; tzatziki ve sıcak pideyle',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', 'misafir', 'fit'],
    emoji: '🍢',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 470,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 600, birim: 'g', grup: 'Şiş için', not: 'kemiksiz, iri küp' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'Şiş için' },
      { ad: 'limon', miktar: 1, birim: 'adet', grup: 'Şiş için', not: 'kabuk rendesi ve suyu' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', grup: 'Şiş için', not: 'ezilmiş' },
      { ad: 'kekik', miktar: 2, birim: 'tatlı kaşığı', grup: 'Şiş için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Şiş için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'Şiş için' },
      { ad: 'süzme yoğurt', miktar: 1, birim: 'su bardağı', grup: 'Tzatziki için' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', grup: 'Tzatziki için', not: 'rendelenip suyu sıkılmış' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', grup: 'Tzatziki için' },
      { ad: 'dereotu', miktar: 3, birim: 'dal', grup: 'Tzatziki için', not: 'kıyılmış' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı', grup: 'Tzatziki için' },
      { ad: 'lavaş', miktar: 4, birim: 'adet', grup: 'Servis için', not: 'ya da pide' },
      { ad: 'domates', miktar: 2, birim: 'adet', grup: 'Servis için', not: 'dilimlenmiş' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', grup: 'Servis için', not: 'ince halka' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu marine et',
        aciklama:
          'Zeytinyağı, limon kabuğu ve suyu, sarımsak, kekik, tuz ve karabiberi karıştır. Tavukları ekleyip buzdolabında en az 1 saat beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tzatzikiyi hazırla',
        aciklama:
          'Salatalığın suyunu iyice sık. Süzme yoğurt, sarımsak, dereotu, tuz ve zeytinyağıyla karıştırıp buzdolabına koy.',
      },
      {
        baslik: 'Şişlere geçir',
        aciklama: 'Tavuk küplerini sıkıştırmadan şişlere diz; parçalar arasında az boşluk kalsın ki her yanı kızarsın.',
      },
      {
        baslik: 'Izgarada pişir',
        aciklama:
          'Izgara tavayı ya da mangalı iyice ısıt. Şişleri ara ara çevirerek her yanı kızarana ve içi pişene kadar 10-12 dakika pişir.',
        sureSn: 660,
      },
      {
        baslik: 'Pideyle servis et',
        aciklama:
          'Lavaşları ızgarada ısıt. Tavukları domates, soğan ve bolca tzatzikiyle lavaşa yerleştirip sar ya da tabakta servis et.',
      },
    ],
    pufNoktasi:
      'Kekik Yunan mutfağının imzasıdır; Ege kekiği bulursan çok daha kokulu olur. Tavuk but, göğse göre ızgarada çok daha sulu kalır.',
  },
  {
    id: 'croque-monsieur',
    baslik: 'Croque Monsieur',
    altBaslik: 'Paris kafelerinin beşamelli, eritilmiş peynirli fırın tostu; jambon yerine hindi füme',
    kategori: 'kahvaltilik',
    koleksiyonlar: ['misafir'],
    emoji: '🥪',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'ekmek', miktar: 8, birim: 'dilim', not: 'tost ekmeği ya da bayatlamış pain de mie' },
      { ad: 'hindi füme', miktar: 200, birim: 'g', not: 'ince dilim' },
      { ad: 'kaşar peyniri', miktar: 150, birim: 'g', not: 'rendelenmiş' },
      { ad: 'hardal', miktar: 2, birim: 'tatlı kaşığı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Beşamel için' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı', grup: 'Beşamel için' },
      { ad: 'süt', miktar: 1.5, birim: 'su bardağı', grup: 'Beşamel için' },
      { ad: 'tuz', miktar: 0.5, birim: 'çay kaşığı', grup: 'Beşamel için' },
      { ad: 'karabiber', miktar: 0.25, birim: 'çay kaşığı', grup: 'Beşamel için' },
    ],
    adimlar: [
      {
        baslik: 'Koyu beşamel yap',
        aciklama:
          'Tereyağında unu 1 dakika kavur, soğuk sütü çırparak ekle. Koyu ve sürülebilir kıvama gelene kadar 4-5 dakika pişir; tuz, karabiber ve peynirin üçte birini ekle.',
        sureSn: 360,
      },
      {
        baslik: 'Ekmekleri hardalla',
        aciklama: 'Ekmeklerin 4\'ünün tek yüzüne ince hardal sür. Fırını 200°C\'ye ısıt.',
      },
      {
        baslik: 'Sandviçleri kur',
        aciklama:
          'Hardallı ekmeklere hindi füme ve peynirin bir kısmını koy, her birine bir kaşık beşamel sürüp kalan ekmeklerle kapat.',
      },
      {
        baslik: 'Üstünü beşamelle kapla',
        aciklama: 'Sandviçleri yağlı kâğıt serili tepsiye diz. Üstlerine kalın bir kat beşamel yay ve kalan peyniri serp.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Fırında 8-10 dakika pişir, son 2 dakika ızgara modunda üstü kabarcıklanıp yer yer kızarana kadar bırak. Sıcak servis et.',
        sureSn: 600,
      },
    ],
    pufNoktasi:
      'Üstüne bir de sahanda yumurta koyarsan adı croque madame olur. Gruyère yerine eski kaşar ya da yarı yarıya kaşar-mozzarella çok yakın sonuç verir.',
  },
  {
    id: 'cacio-e-pepe',
    baslik: 'Cacio e Pepe',
    altBaslik: 'Roma\'nın üç malzemeli efsane makarnası: peynir, karabiber ve nişastalı makarna suyu',
    kategori: 'ana-yemek',
    koleksiyonlar: ['15-dakika', 'yeni-nesil'],
    emoji: '🍝',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 12,
    zorluk: 'orta',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'spagetti', miktar: 320, birim: 'g' },
      { ad: 'parmesan', miktar: 120, birim: 'g', not: 'çok ince rendelenmiş; pecorino varsa yarı yarıya' },
      { ad: 'karabiber', miktar: 2, birim: 'tatlı kaşığı', not: 'taneden iri çekilmiş' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', not: 'isteğe bağlı, sosu garantiler' },
      { ad: 'tuz', miktar: 1, birim: 'tatlı kaşığı', not: 'haşlama suyu için' },
      { ad: 'su', miktar: 2, birim: 'lt' },
    ],
    adimlar: [
      {
        baslik: 'Makarnayı az suda haşla',
        aciklama:
          'Makarnayı her zamankinden az, 2 litre tuzlu suda haşla; böylece su daha nişastalı olur. Paket süresinden 2 dakika erken süz, 2 su bardağı suyunu ayır.',
        sureSn: 540,
      },
      {
        baslik: 'Karabiberi kavur',
        aciklama: 'Geniş tavada karabiberi kuru olarak 1 dakika kokusu çıkana kadar ısıt, yarım su bardağı makarna suyu ekle.',
        sureSn: 60,
      },
      {
        baslik: 'Peynir kremasını yap',
        aciklama:
          'Peyniri bir kâsede 3-4 yemek kaşığı ılık (kaynar değil) makarna suyuyla çatalla ezerek pürüzsüz bir krema haline getir.',
      },
      {
        baslik: 'Makarnayı tavada bitir',
        aciklama:
          'Makarnayı tavaya al, tereyağını ekle ve biraz daha su ilave ederek 1-2 dakika çevirip pişirmeyi tamamla.',
        sureSn: 120,
      },
      {
        baslik: 'Ateşten alıp peynirle bağla',
        aciklama:
          'Tavayı ocaktan al, 30 saniye bekle. Peynir kremasını ekleyip maşayla hızlıca çevir; gerekirse kaşık kaşık makarna suyu ekleyerek ipeksi bir sos elde et. Hemen servis et.',
      },
    ],
    pufNoktasi:
      'Topaklanmanın tek sebebi sıcaklık: peynir kaynar tavaya düşerse ip ip olur. Ocaktan alınmış tavada ve peyniri önceden suyla kremaya çevirerek çalışırsan her seferinde tutar.',
  },
  {
    id: 'arancini',
    baslik: 'Arancini',
    altBaslik: 'Sicilya\'nın içi mozzarellalı, safranlı kızarmış risotto topları; dışı çıtır içi akışkan',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir', 'sokak-lezzeti', 'artan'],
    emoji: '🧀',
    porsiyon: 6,
    hazirlikDk: 40,
    pisirmeDk: 45,
    zorluk: 'zor',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', grup: 'Risotto için', not: 'osmanlık ya da arborio' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Risotto için' },
      { ad: 'soğan', miktar: 0.5, birim: 'adet', grup: 'Risotto için', not: 'ince kıyılmış' },
      { ad: 'su', miktar: 4, birim: 'su bardağı', grup: 'Risotto için', not: 'sıcak sebze suyu ya da su' },
      { ad: 'safran', miktar: 1, birim: 'tutam', grup: 'Risotto için' },
      { ad: 'parmesan', miktar: 50, birim: 'g', grup: 'Risotto için', not: 'rendelenmiş' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Risotto için' },
      { ad: 'mozzarella', miktar: 100, birim: 'g', grup: 'İç için', not: 'küçük küp' },
      { ad: 'un', miktar: 0.5, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Kaplama için', not: 'çırpılmış' },
      { ad: 'galeta unu', miktar: 1.5, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', not: 'kızartma için' },
    ],
    adimlar: [
      {
        baslik: 'Safranlı risotto pişir',
        aciklama:
          'Tereyağında soğanı yumuşat, pirinci ekleyip 2 dakika kavur. Safranlı sıcak suyu kepçe kepçe, her seferinde çekmesini bekleyerek ekle; pirinç yumuşayıp koyulaşana dek karıştırarak pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Parmesanla bağla ve soğut',
        aciklama:
          'Parmesanı ve tuzu ekleyip karıştır. Risottoyu bir tepsiye yay, üstünü örtüp buzdolabında tamamen soğuyup sertleşene kadar beklet.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Topları mozzarellayla doldur',
        aciklama:
          'Islak elle mandalina büyüklüğünde risotto al, avucunda yassılaştır. Ortasına 1-2 küp mozzarella koyup kapat ve sıkı bir top yap.',
      },
      {
        baslik: 'Üç aşamada kapla',
        aciklama: 'Topları sırasıyla una, çırpılmış yumurtaya ve galeta ununa bula. Daha çıtır kabuk için yumurta ve galetayı bir kez daha tekrarla.',
      },
      {
        baslik: 'Altın rengine kızart',
        aciklama:
          'Yağı 175°C\'ye ısıt. Topları 3-4\'erli gruplar halinde, her yanı koyu altın rengi olana kadar 4-5 dakika kızart; tel ızgarada süzdür.',
        sureSn: 1200,
      },
    ],
    pufNoktasi:
      'Arancini en iyi bir gün önceden pişirilmiş risottoyla olur; artan risotto ya da yapışkan pilav burada ikinci hayatını bulur. Airfryer\'da yağla fırçalayıp 200°C\'de 12-14 dakika da pişirebilirsin.',
  },
];

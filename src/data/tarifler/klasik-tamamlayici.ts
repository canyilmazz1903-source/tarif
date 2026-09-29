import type { Tarif } from '@/types/tarif';

// v1.3 klasik tamamlayıcı paket — katalog analizinde eksik çıkan çok aranan klasikler
// (beyti, bamya, ekmek kadayıfı, boza...), zayıf kalan pilav-bakliyat kategorisi ve
// israfı önleyen "artan" koleksiyonu. Özgün metinler; denenmiş ev tarifi kalitesinde.
export const KLASIK_TAMAMLAYICI: Tarif[] = [
  // ————————————————————————————————— PİLAV & BAKLİYAT
  {
    id: 'sokak-usulu-nohutlu-tavuk-pilavi',
    baslik: 'Nohutlu Tavuk Pilav',
    altBaslik: 'Seyyar tezgâhların tereyağlı, tane tane pilavı; üstünde didiklenmiş tavuk',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['sokak-lezzeti', 'tek-tencere', '101'],
    emoji: '🍚',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 50,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk but', miktar: 500, birim: 'g', not: 'kemikli, derili' },
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'baldo' },
      { ad: 'nohut', miktar: 1, birim: 'su bardağı', not: 'haşlanmış' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Tavuğu haşla',
        aciklama:
          'Tavuk butlarını 6 su bardağı suyla tencereye al, kaynayınca köpüğünü topla. Kısık ateşte kemikten kolayca ayrılana kadar pişir; suyunu süzüp ayır.',
        sureSn: 2100,
      },
      {
        baslik: 'Pirinci ıslat',
        aciklama:
          'Tavuk pişerken pirinci ılık tuzlu suda beklet, ardından nişastası gidene kadar birkaç kez yıka ve iyice süzdür.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Pirinci yağda kavur',
        aciklama:
          'Tereyağı ile ayçiçek yağını tencerede erit. Pirinci ekleyip taneler şeffaflaşıp birbirinden ayrılana kadar orta ateşte çevir.',
        sureSn: 300,
      },
      {
        baslik: 'Tavuk suyuyla demle',
        aciklama:
          'Nohudu ekle, 3 su bardağı sıcak tavuk suyunu, tuzu ve karabiberi ilave et. Kaynayınca ateşi en kısığa al, suyunu çekene kadar kapağı açmadan pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Tavuğu didikle ve dinlendir',
        aciklama:
          'Tavuğun derisini ve kemiklerini ayıklayıp iri lifler halinde didikle. Pilavın kapağına kâğıt havlu koyup 10 dakika demlendir; tabağa alıp üzerine tavukları diz.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tezgâh lezzetinin sırrı suyun kendisi: pilavı mutlaka tavuk suyuyla pişir ve servisten hemen önce bir kepçe sıcak suyu tavukların üzerine gezdir, kurumadan parlak kalsın.',
  },
  {
    id: 'bezelyeli-pirinc-pilavi',
    baslik: 'Bezelyeli Pirinç Pilavı',
    altBaslik: 'Taze bezelyenin tatlılığıyla renklenen, köftenin ve etin sadık yol arkadaşı',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['15-dakika'],
    emoji: '🫛',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [4, 5, 6],
    malzemeler: [
      { ad: 'pirinç', miktar: 1.5, birim: 'su bardağı', not: 'yıkanıp süzülmüş' },
      { ad: 'bezelye', miktar: 1, birim: 'su bardağı', not: 'taze ya da dondurulmuş' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'soğan', miktar: 0.5, birim: 'adet', not: 'ince kıyılmış' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Soğanı tereyağında yumuşat',
        aciklama: 'Tereyağını tencerede erit, soğanı ekleyip renk almadan yumuşayana dek çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Bezelye ve pirinci kavur',
        aciklama:
          'Bezelyeyi ekleyip bir dakika çevir, ardından pirinci ilave et. Pirinç taneleri parlaklaşana kadar karıştırarak kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Sıcak suyla pişir',
        aciklama:
          'Sıcak suyu ve tuzu ekle. Kaynayınca kısık ateşte suyunu çekene kadar kapağı kapalı pişir.',
        sureSn: 780,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan al, kapağın altına kâğıt havlu koyup 10 dakika dinlendir. Hafifçe karıştırıp servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Dondurulmuş bezelye kullanıyorsan çözdürme; doğrudan tencereye at. Çözülünce suyunu salıp pilavı lapa yapar.',
  },
  {
    id: 'mantarli-bulgur-pilavi',
    baslik: 'Mantarlı Bulgur Pilavı',
    altBaslik: 'Kavrulmuş mantarın toprak aromasıyla derinleşen, kekikli pilavlık bulgur',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'fit'],
    emoji: '🍄',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'bulgur', miktar: 1.5, birim: 'su bardağı', not: 'pilavlık' },
      { ad: 'mantar', miktar: 250, birim: 'g', not: 'dilimlenmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'yemeklik doğranmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'domates salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Mantarı yüksek ateşte sotele',
        aciklama:
          'Tavayı iyice ısıt, 1 kaşık zeytinyağıyla mantarları tek kat yay. Suyunu salıp çekene ve kenarları kızarana kadar karıştırmadan pişir, sonra al.',
        sureSn: 420,
      },
      {
        baslik: 'Soğan ve salçayı kavur',
        aciklama:
          'Tencerede kalan yağla soğanı pembeleştir, sarımsağı ve salçayı ekleyip salçanın kokusu çıkana dek kavur.',
        sureSn: 300,
      },
      {
        baslik: 'Bulguru ekle ve pişir',
        aciklama:
          'Bulguru, mantarı, kekiği, tuzu ve karabiberi ekleyip bir dakika çevir. Sıcak suyu dök, kaynayınca kısık ateşte suyunu çekene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Kapağın altına kâğıt havlu koyup 10 dakika demlendir, çatalla kabartarak servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Mantarı pilava çiğ ekleme: önce ayrı tavada suyunu uçurup kızartmak, pilavı sulandırmadan o yoğun "et suyu" tadını verir.',
  },
  {
    id: 'kavurmali-bulgur-pilavi',
    baslik: 'Kavurmalı Bulgur Pilavı',
    altBaslik: 'Kış kavurmasının yağıyla pişen, Anadolu sofrasının en doyurucu pilavı',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['misafir', 'tek-tencere'],
    emoji: '🥘',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 480,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'bulgur', miktar: 1.5, birim: 'su bardağı', not: 'pilavlık' },
      { ad: 'kuşbaşı et', miktar: 250, birim: 'g', not: 'hazır kavurma da olur' },
      { ad: 'soğan', miktar: 1, birim: 'adet' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'biber salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Eti kendi yağında kavur',
        aciklama:
          'Kuşbaşı eti yağ eklemeden tencereye al. Önce suyunu salar; suyu çekip et kendi yağında kızarana kadar orta ateşte kavur. Hazır kavurma kullanıyorsan yalnızca eritmen yeterli.',
        sureSn: 1200,
      },
      {
        baslik: 'Sebzeleri ekle',
        aciklama:
          'Doğranmış soğanı ve biberleri ekleyip yumuşayana kadar çevir. Salçayı ve rendelenmiş domatesi ilave edip suyunu biraz çektir.',
        sureSn: 360,
      },
      {
        baslik: 'Bulguru pişir',
        aciklama:
          'Bulguru ekleyip karıştır, sıcak suyu, tuzu ve karabiberi ilave et. Kaynayınca kısık ateşte suyunu çekene dek pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan alıp 10 dakika kapağı kapalı dinlendir; yanına yoğurt ve turşuyla servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Hazır kavurma tuzlu olur; tuzu en son, pilavın suyunu tattıktan sonra ekle.',
  },
  {
    id: 'arpa-sehriyeli-tereyagli-pilav',
    baslik: 'Arpa Şehriyeli Pilav',
    altBaslik: 'Kavrulmuş arpa şehriyenin fındıksı tadıyla, pirinç pilavına pratik alternatif',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['15-dakika', '101'],
    emoji: '🍝',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'arpa şehriye', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2.5, birim: 'su bardağı', not: 'kaynar' },
    ],
    adimlar: [
      {
        baslik: 'Şehriyeyi kızart',
        aciklama:
          'Yağları tencerede erit, arpa şehriyeyi ekle. Sürekli karıştırarak taneler koyu altın rengine dönene kadar kavur; renk ne kadar dengeliyse tat o kadar derin olur.',
        sureSn: 300,
      },
      {
        baslik: 'Kaynar suyu ekle',
        aciklama:
          'Kaynar suyu ve tuzu dikkatle ekle (sıçrar). Bir kez karıştırıp kaynamaya bırak.',
        sureSn: 60,
      },
      {
        baslik: 'Suyunu çektir',
        aciklama: 'Kısık ateşte, kapağı kapalı olarak suyunu tamamen çekene kadar pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Ocaktan alıp 10 dakika demlendir, çatalla kabartıp servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Suyu mutlaka kaynar ekle: soğuk su kızarmış şehriyenin yüzeyini yumuşatıp birbirine yapıştırır.',
  },
  {
    id: 'mucadara',
    baslik: 'Mücadara',
    altBaslik: 'Hatay usulü yeşil mercimekli pilav; üzerinde çıtır karamelize soğan',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere', 'fit'],
    emoji: '🧅',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 45,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yeşil mercimek', miktar: 1, birim: 'su bardağı' },
      { ad: 'pirinç', miktar: 1, birim: 'su bardağı', not: 'yıkanmış' },
      { ad: 'soğan', miktar: 3, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'zeytinyağı', miktar: 5, birim: 'yemek kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 4, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Mercimeği yarı haşla',
        aciklama:
          'Mercimeği 3 su bardağı suyla tencereye al, diri kalacak şekilde yarı yumuşayana kadar haşla. Suyunu dökme.',
        sureSn: 900,
      },
      {
        baslik: 'Soğanları karamelize et',
        aciklama:
          'Geniş tavada zeytinyağını ısıt, soğanları ekle. Ara ara karıştırarak koyu kahverengi ve çıtır olana kadar sabırla pişir. Yarısını pilav için ayır.',
        sureSn: 1200,
      },
      {
        baslik: 'Pirinçle birleştir',
        aciklama:
          'Pirinci, soğanların yarısını, kimyonu, tuzu ve karabiberi mercimeğe ekle. Su pirincin bir parmak üstünde kalmalı; gerekirse sıcak su tamamla.',
      },
      {
        baslik: 'Suyunu çekene dek pişir',
        aciklama: 'Kısık ateşte kapağı kapalı suyunu çekene kadar pişir, ardından 10 dakika demlendir.',
        sureSn: 1080,
      },
      {
        baslik: 'Çıtır soğanla servis et',
        aciklama: 'Tabaklara paylaştır, ayırdığın çıtır soğanları üzerine yığ. Yanına yoğurt ya da çoban salata çok yakışır.',
      },
    ],
    pufNoktasi:
      'Soğanın çıtırlığı için tavayı kalabalıklaştırma; iki seferde kızartırsan buharda pişmez, gerçekten kıtırlaşır.',
  },
  {
    id: 'sulu-kuru-borulce',
    baslik: 'Sulu Kuru Börülce',
    altBaslik: 'Kuru fasulyenin hafif kardeşi; salçalı, sarımsaklı, pilavla tamamlanan tencere',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫘',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 60,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'kuru börülce', miktar: 1.5, birim: 'su bardağı', not: 'akşamdan ıslatılmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'biber salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 5, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Börülceyi ıslat',
        aciklama: 'Börülceyi bol suda gece boyu beklet; sabah suyunu dök ve durula.',
        sureSn: 28800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kısa haşla',
        aciklama: 'Börülceyi kaynar suda 10 dakika haşlayıp süz. Bu adım gaz yapıcı etkiyi azaltır.',
        sureSn: 600,
      },
      {
        baslik: 'Harcı kavur',
        aciklama:
          'Zeytinyağında soğanı pembeleştir, sarımsağı, salçaları ve pul biberi ekleyip salçanın kokusu çıkana dek kavur.',
        sureSn: 360,
      },
      {
        baslik: 'Yumuşayana dek pişir',
        aciklama:
          'Börülceyi ve sıcak suyu ekle. Kaynayınca kısık ateşte taneler dağılmadan yumuşayana kadar pişir; tuzu son 10 dakikada at.',
        sureSn: 2700,
      },
    ],
    pufNoktasi:
      'Börülce kuru fasulyeden çabuk pişer ve kolay dağılır; son yarım saatte birkaç tane ezip yokla, çatalla ezilir kıvama gelince ocağı kapat.',
  },
  {
    id: 'domatesli-kuskus-pilavi',
    baslik: 'Domatesli Kuskus Pilavı',
    altBaslik: 'Minik kuskus tanelerinin domates ve biberle buluştuğu hızlı garnitür',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['15-dakika'],
    emoji: '🍅',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kuskus', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'kırmızı biber', miktar: 0.5, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'tereyağı', miktar: 25, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Kuskusu kavur',
        aciklama: 'Yağları tencerede erit, kuskusu ekleyip hafif kızarana kadar karıştırarak kavur.',
        sureSn: 240,
      },
      {
        baslik: 'Domates ve biberi ekle',
        aciklama: 'Biberi ve rendelenmiş domatesi ekle, domatesin suyu biraz çekilene kadar pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Suyla pişir',
        aciklama: 'Sıcak suyu ve tuzu ekle. Kaynayınca kısık ateşte suyunu çekene kadar pişir.',
        sureSn: 480,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan alıp 10 dakika dinlendir; çatalla tanelerini ayırarak servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi: 'Kuskus çok su çekmez; sıvıyı ölçüye sadık kal, fazla su pilavı hamurlaştırır.',
  },
  {
    id: 'artan-pilavdan-pilav-koftesi',
    baslik: 'Artan Pilavdan Pilav Köftesi',
    altBaslik: 'Dünden kalan pilav çıtır köfteye dönüşüyor; içi yumuşak, dışı kıtır',
    kategori: 'pilav-bakliyat',
    koleksiyonlar: ['artan', '15-dakika'],
    emoji: '🧆',
    porsiyon: 3,
    hazirlikDk: 10,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 2, birim: 'su bardağı', not: 'pişmiş, bir gün bekletilmiş pilav' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'kaşar peyniri', miktar: 60, birim: 'g', not: 'rendelenmiş' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'galeta unu', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 4, birim: 'yemek kaşığı', not: 'kızartmak için' },
    ],
    adimlar: [
      {
        baslik: 'Harcı yoğur',
        aciklama:
          'Pilavı yumurta, kaşar, maydanoz, pul biber ve 2 kaşık galeta unuyla karıştır. Avucunda şekil alacak kıvama gelene kadar hafifçe bastırarak yoğur.',
      },
      {
        baslik: 'Köfteleri şekillendir',
        aciklama: 'Ceviz büyüklüğünde parçalar alıp yassı köfteler yap, kalan galeta ununa bula.',
      },
      {
        baslik: 'Tavada kızart',
        aciklama:
          'Yağı tavada ısıt, köfteleri iki yüzü altın rengi olana kadar orta ateşte kızart. Kâğıt havluda yağını süzdürüp yoğurtla servis et.',
        sureSn: 480,
      },
    ],
    pufNoktasi:
      'Taze pilav dağılır; buzdolabında bir gece bekleyen pilavın nişastası sertleşir ve köfte tutunur.',
  },

  // ————————————————————————————————— ANA YEMEK
  {
    id: 'beyti-kebabi',
    baslik: 'Beyti Kebabı',
    altBaslik: 'Lavaşa sarılı zırh kıyması, üstünde tereyağlı domates sos ve süzme yoğurt',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🌯',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 25,
    zorluk: 'orta',
    kaloriPerPorsiyon: 690,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kıyma', miktar: 600, birim: 'g', not: 'orta yağlı dana-kuzu' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'rendelenip suyu sıkılmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'pul biber', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kimyon', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'lavaş', miktar: 4, birim: 'adet' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı', grup: 'Sos için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', grup: 'Sos için' },
      { ad: 'su', miktar: 1, birim: 'su bardağı', grup: 'Sos için' },
      { ad: 'süzme yoğurt', miktar: 1.5, birim: 'su bardağı', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Kıymayı baharatla yoğur',
        aciklama:
          'Kıymayı soğan, ezilmiş sarımsak, pul biber, kimyon ve tuzla 5 dakika yoğur; harç yapışkan ve tek parça olmalı. 20 dakika buzdolabında dinlendir.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Uzun kebaplar şekillendir',
        aciklama:
          'Harcı dörde böl, ıslak elle parmak kalınlığında uzun silindirler yap. İstersen şişe geçir, istersen doğrudan fırın tepsisine diz.',
      },
      {
        baslik: 'Kebapları pişir',
        aciklama:
          'Izgarada ya da 230 derece fırının üst rafında, arada bir çevirerek kebapların dışı kızarıp içi pişene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Lavaşa sar ve dilimle',
        aciklama:
          'Her kebabı bir lavaşın kenarına koyup sıkıca rulo yap. 3-4 cm genişliğinde dilimleyip tabağa diz.',
      },
      {
        baslik: 'Sos ve yoğurtla bitir',
        aciklama:
          'Salçayı suyla açıp tereyağının yarısıyla 2 dakika kaynat, dilimlerin üzerine gezdir. Yanına yoğurdu koy, kalan tereyağını kızdırıp her yerin üstüne dök.',
        sureSn: 180,
      },
    ],
    pufNoktasi:
      'Soğanın suyunu mutlaka sık: su kalan harç ızgarada çatlar, dağılır. Kebabı lavaşa sıcakken sar ki ekmek etin suyunu içsin.',
  },
  {
    id: 'etli-bamya-yemegi',
    baslik: 'Etli Bamya',
    altBaslik: 'Limonla sümüksüz pişen minik bamyalar, kuşbaşı etle ekşili domates sosunda',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🫑',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 70,
    zorluk: 'orta',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [7, 8, 9],
    malzemeler: [
      { ad: 'bamya', miktar: 500, birim: 'g', not: 'taze, küçük boy' },
      { ad: 'kuşbaşı et', miktar: 300, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet' },
      { ad: 'domates', miktar: 3, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'sirke', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'zeytinyağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', not: 'sıcak' },
    ],
    adimlar: [
      {
        baslik: 'Bamyaları ayıkla',
        aciklama:
          'Bamyaların sap kısmını tepesinden koni şeklinde yont; içini açmadan sadece kabuğu soy. İçi açılırsa salya salar.',
      },
      {
        baslik: 'Sirkeli suda beklet',
        aciklama:
          'Ayıklanan bamyaları sirkeli suda 20 dakika beklet, sonra bol suyla durulayıp süzdür.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Eti pişir',
        aciklama:
          'Eti zeytinyağıyla tencereye al, suyunu salıp çekene kadar kavur. Soğanı ekleyip yumuşat, salçayı ilave edip kokusu çıkana dek çevir.',
        sureSn: 900,
      },
      {
        baslik: 'Eti yumuşat',
        aciklama: 'Domatesi ve sıcak suyu ekle, kısık ateşte et yumuşayana kadar pişir.',
        sureSn: 2100,
      },
      {
        baslik: 'Bamyaları ekle ve pişir',
        aciklama:
          'Bamyaları, tuzu ve limon suyunu ekle. Karıştırmadan, tencereyi arada sallayarak bamyalar yumuşayana kadar kısık ateşte pişir.',
        sureSn: 1200,
      },
    ],
    pufNoktasi:
      'Bamya pişerken kaşık girmesin; karıştırmak ezilip salya salmasına yol açar. Limon ve sirke hem rengini korur hem de kıvamı temiz tutar.',
  },
  {
    id: 'firinda-limonlu-cipura',
    baslik: 'Fırında Limonlu Çipura',
    altBaslik: 'Karnı kekik ve limonla dolu bütün balık; altında fırında çıtırlaşan patates',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', 'fit'],
    emoji: '🐟',
    porsiyon: 2,
    hazirlikDk: 15,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'çipura', miktar: 2, birim: 'adet', not: 'temizlenmiş, bütün' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'ince dilimli' },
      { ad: 'limon', miktar: 1, birim: 'adet' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'kekik', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri ön pişir',
        aciklama:
          'Patates dilimlerini 2 kaşık zeytinyağı, tuz ve kekikle harmanlayıp tepsiye yay. 220 derece fırında balıktan önce yalnız pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Balığı çiz ve tatlandır',
        aciklama:
          'Balıkların kurulanmış derisine her iki yüzden 3 çapraz çizik at. İçini ve dışını tuz, karabiber, kalan yağla ov; karınlarına limon dilimi, sarımsak ve maydanoz sapı doldur.',
      },
      {
        baslik: 'Balıkları fırınla',
        aciklama:
          'Balıkları patateslerin üzerine yerleştir. Gözleri beyazlayıp sırt yüzgeci kolayca çıkana kadar pişir.',
        sureSn: 1080,
      },
      {
        baslik: 'Limonla servis et',
        aciklama: 'Kıyılmış maydanoz serpip taze limon sıkarak sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Balığın derisini fırından önce kâğıt havluyla iyice kurula: nemli deri buharda pişer, kurusu çıtırlaşır ve tepsiye yapışmaz.',
  },
  {
    id: 'tereyagli-tavada-biftek',
    baslik: 'Tereyağlı Tavada Biftek',
    altBaslik: 'Döküm tavada mühürlenen bonfile; sarımsaklı, kekikli tereyağıyla harlanır',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir', '15-dakika'],
    emoji: '🥩',
    porsiyon: 2,
    hazirlikDk: 30,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 520,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'dana bonfile', miktar: 400, birim: 'g', not: 'iki adet 3 cm kalınlığında' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'kabuğuyla ezilmiş' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı', not: 'mümkünse taze dal' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', not: 'iri taneli' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı', not: 'taze çekilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Eti oda sıcaklığına getir',
        aciklama: 'Etleri buzdolabından çıkarıp tezgâhta beklet, kâğıt havluyla iyice kurula ve tuzla.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Yüksek ateşte mühürle',
        aciklama:
          'Döküm tavayı dumanı tütene kadar ısıt, yağı ekle. Etleri koy ve kıpırdatmadan her yüzünü koyu kabuk oluşana kadar pişir.',
        sureSn: 240,
      },
      {
        baslik: 'Tereyağıyla harla',
        aciklama:
          'Ateşi orta seviyeye indir. Tereyağı, sarımsak ve kekiği ekle; tavayı eğip köpüren tereyağını kaşıkla sürekli etlerin üstüne dök.',
        sureSn: 120,
      },
      {
        baslik: 'Dinlendir ve dilimle',
        aciklama:
          'Etleri tahtaya alıp üzerini örtmeden dinlendir. Karabiber serpip liflerin tersine dilimleyerek servis et.',
        sureSn: 300,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      '3 cm kalınlıkta orta pişmiş için her yüze 3-4 dakika yeter. Dinlendirmeyi atlama: hemen kesilen etin suyu tahtaya akar ve et kurur.',
  },
  {
    id: 'spagetti-bolonez',
    baslik: 'Spagetti Bolonez',
    altBaslik: 'Havuç ve kerevizle ağır ağır pişen kıymalı ragù; parmesanla tamamlanır',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', 'meal-prep'],
    emoji: '🍝',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 60,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 640,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'spagetti', miktar: 400, birim: 'g' },
      { ad: 'kıyma', miktar: 400, birim: 'g' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'küçük küp' },
      { ad: 'kereviz', miktar: 0.25, birim: 'adet', not: 'küçük küp' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'domates', miktar: 4, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'domates salçası', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'parmesan', miktar: 50, birim: 'g', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Sebze tabanını pişir',
        aciklama:
          'Zeytinyağında soğan, havuç ve kerevizi kısık ateşte, renk almadan tamamen yumuşayana kadar pişir. Sarımsağı ekleyip bir dakika çevir.',
        sureSn: 600,
      },
      {
        baslik: 'Kıymayı kavur',
        aciklama:
          'Ateşi açıp kıymayı ekle, kaşıkla ufalayarak suyunu çekip hafif kızarana dek kavur. Salçayı ekleyip bir dakika daha çevir.',
        sureSn: 480,
      },
      {
        baslik: 'Sütle yumuşat',
        aciklama: 'Sütü ekleyip tamamen çekilene kadar pişir; bu adım kıymayı ipeksi yapar.',
        sureSn: 300,
      },
      {
        baslik: 'Sosu ağır ağır pişir',
        aciklama:
          'Domatesleri, tuzu, karabiberi ve yarım su bardağı suyu ekle. Kapağı aralık, en kısık ateşte ara ara karıştırarak koyulaşana kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Makarnayı sosla buluştur',
        aciklama:
          'Spagettiyi tuzlu suda paketteki süreden 1 dakika az haşla. Süzüp sosun içine al, bir kepçe haşlama suyuyla 1 dakika çevir; parmesanla servis et.',
        sureSn: 600,
      },
    ],
    pufNoktasi:
      'Sosu buzdolabında bir gece dinlendirirsen tatlar oturur; 4 güne kadar saklanır, porsiyonlayıp dondurulabilir.',
  },
  {
    id: 'tavuklu-fettuccine-alfredo',
    baslik: 'Tavuklu Fettuccine Alfredo',
    altBaslik: 'Kremalı parmesan sosa sarılan geniş makarna ve tavada kızarmış tavuk',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'tek-tencere'],
    emoji: '🧀',
    porsiyon: 4,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 720,
    beslenmeEtiketleri: [],
    editorOnayli: true,
    malzemeler: [
      { ad: 'makarna', miktar: 400, birim: 'g', not: 'fettuccine ya da tagliatelle' },
      { ad: 'tavuk göğsü', miktar: 400, birim: 'g', not: 'ince şeritler' },
      { ad: 'krema', miktar: 200, birim: 'ml' },
      { ad: 'parmesan', miktar: 80, birim: 'g', not: 'rendelenmiş' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet' },
    ],
    adimlar: [
      {
        baslik: 'Makarnayı haşla',
        aciklama:
          'Makarnayı bol tuzlu suda al dente haşla. Süzmeden önce 1 su bardağı haşlama suyunu ayır.',
        sureSn: 600,
      },
      {
        baslik: 'Tavuğu kızart',
        aciklama:
          'Tavuğu tuz ve karabiberle tatlandır. Tereyağının yarısında yüksek ateşte, dışı kızarıp içi pişene dek sotele ve tabağa al.',
        sureSn: 420,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama:
          'Aynı tavada kalan tereyağını erit, sarımsağı 30 saniye çevir. Kremayı ekle ve hafifçe koyulaşana kadar kaynat, ocağı kıs.',
        sureSn: 240,
      },
      {
        baslik: 'Parmesanı erit',
        aciklama:
          'Parmesanı azar azar ekleyip karıştırarak erit; sos kaba gelirse ayırdığın haşlama suyundan ekleyerek aç.',
        sureSn: 60,
      },
      {
        baslik: 'Hepsini birleştir',
        aciklama: 'Makarnayı ve tavuğu sosa ekleyip iyice sarılana kadar çevir. Maydanoz ve karabiberle hemen servis et.',
      },
    ],
    pufNoktasi:
      'Parmesanı kaynayan sosa atma, topaklanır; ocağı kısıp azar azar ekle. Haşlama suyundaki nişasta sosu pürüzsüz bağlar.',
  },

  // ————————————————————————————————— ÇORBA
  {
    id: 'ev-usulu-tavuklu-ramen',
    baslik: 'Ev Usulü Tavuklu Ramen',
    altBaslik: 'Zencefilli, soyalı tavuk suyunda noodle; üstünde rafadan yumurta ve taze soğan',
    kategori: 'corba',
    koleksiyonlar: ['yeni-nesil', 'tek-tencere'],
    emoji: '🍜',
    porsiyon: 2,
    hazirlikDk: 15,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'noodle', miktar: 200, birim: 'g' },
      { ad: 'tavuk göğsü', miktar: 250, birim: 'g' },
      { ad: 'yumurta', miktar: 2, birim: 'adet' },
      { ad: 'soya sosu', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'zencefil', miktar: 20, birim: 'g', not: 'ince dilimli' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş' },
      { ad: 'mantar', miktar: 100, birim: 'g', not: 'dilimli' },
      { ad: 'taze soğan', miktar: 3, birim: 'adet' },
      { ad: 'susam', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı' },
    ],
    adimlar: [
      {
        baslik: 'Aromalı et suyunu kaynat',
        aciklama:
          'Suyu tavuk göğsü, zencefil, ezilmiş sarımsak ve taze soğanların beyaz kısımlarıyla kaynat. Kısık ateşte tavuk pişene dek pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Rafadan yumurta hazırla',
        aciklama:
          'Yumurtaları kaynar suda 6,5 dakika haşla, hemen buzlu suya al. Soyup soya sosunun yarısında bekletirsen rengi ve tadı güzelleşir.',
        sureSn: 390,
      },
      {
        baslik: 'Tavuğu dilimle, suyu tatlandır',
        aciklama:
          'Tavuğu çıkarıp ince dilimle. Suyu süz, kalan soya sosu ve mantarla tekrar kaynat; mantar yumuşayınca ocağı kapat.',
        sureSn: 300,
      },
      {
        baslik: 'Noodle haşla',
        aciklama: 'Noodle\'ı ayrı tencerede paketteki süre kadar haşla ve süzüp kaselere paylaştır.',
        sureSn: 240,
      },
      {
        baslik: 'Kaseleri kur',
        aciklama:
          'Sıcak suyu noodle\'ın üzerine dök. Tavuk dilimlerini, ikiye kesilmiş yumurtayı, kıyılmış taze soğan yeşilini ve susamı yerleştirip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Noodle\'ı et suyunda haşlama; nişastası suyu bulandırır. Ayrı haşlayıp kasede buluşturmak berrak ve lezzetli bir su bırakır.',
  },
  {
    id: 'balkabagi-corbasi',
    baslik: 'Balkabağı Çorbası',
    altBaslik: 'Kadife kıvamlı, zencefil ve tarçınla ısınan sonbahar çorbası',
    kategori: 'corba',
    koleksiyonlar: ['fit'],
    emoji: '🎃',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 190,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12, 1],
    malzemeler: [
      { ad: 'kabak (bal kabağı)', miktar: 700, birim: 'g', not: 'soyulmuş, küp' },
      { ad: 'patates', miktar: 1, birim: 'adet' },
      { ad: 'soğan', miktar: 1, birim: 'adet' },
      { ad: 'havuç', miktar: 1, birim: 'adet' },
      { ad: 'zencefil', miktar: 10, birim: 'g', not: 'rendelenmiş' },
      { ad: 'tereyağı', miktar: 25, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'tarçın', miktar: 0.25, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 4, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'kabak çekirdeği (iç)', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Sebzeleri kavur',
        aciklama:
          'Yağları tencerede ısıt, soğanı yumuşat. Balkabağı, patates, havuç ve zencefili ekleyip 5 dakika çevir.',
        sureSn: 420,
      },
      {
        baslik: 'Yumuşayana dek pişir',
        aciklama: 'Sıcak suyu ve tuzu ekle. Kısık ateşte sebzeler çatalla ezilecek kadar yumuşayana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Pürüzsüzleştir',
        aciklama: 'El blenderıyla tamamen pürüzsüz olana dek çek. Sütü ve tarçını ekleyip bir taşım kaynat.',
        sureSn: 180,
      },
      {
        baslik: 'Çekirdekle servis et',
        aciklama: 'Kabak çekirdeklerini kuru tavada çıtırlaştırıp çorbanın üzerine serp.',
        sureSn: 120,
      },
    ],
    pufNoktasi:
      'Balkabağının tatlılığı değişkendir; tadına bakıp gerekirse bir sıkım limonla dengele, çorba tatlıdan lezzetliye döner.',
  },

  // ————————————————————————————————— HAMUR İŞİ
  {
    id: 'erzurum-ketesi',
    baslik: 'Erzurum Ketesi',
    altBaslik: 'Katları arasında tereyağlı un kavurması saklayan, çay saatinin yumuşak çöreği',
    kategori: 'hamur-isi',
    koleksiyonlar: ['misafir'],
    emoji: '🥯',
    porsiyon: 10,
    hazirlikDk: 40,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 4, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'instant maya', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'yoğurt', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'çay bardağı', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 100, birim: 'g', grup: 'İç harcı için' },
      { ad: 'un', miktar: 1, birim: 'su bardağı', grup: 'İç harcı için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Üzeri için', not: 'sarısı' },
      { ad: 'çörek otu', miktar: 1, birim: 'tatlı kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur ve mayala',
        aciklama:
          'Hamur malzemelerini yumuşak, ele yapışmayan bir hamur olana kadar yoğur. Üzerini örtüp ılık yerde iki katına çıkana kadar beklet.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'İç harcı kavur',
        aciklama:
          'Tereyağını tavada erit, unu ekle. Kısık ateşte sürekli karıştırarak açık kahve rengi alıp kokusu çıkana kadar kavur, soğumaya bırak.',
        sureSn: 600,
      },
      {
        baslik: 'Aç, harcı yay ve sar',
        aciklama:
          'Hamuru 10 bezeye böl. Her birini tabak büyüklüğünde aç, bir kaşık iç harcı yay. Rulo yapıp salyangoz gibi kendi etrafında sar ve hafifçe bastırarak yuvarla.',
      },
      {
        baslik: 'Üzerini süsle',
        aciklama:
          'Ketelerin üzerine çatalla desen çiz, yumurta sarısı sür ve çörek otu serp. Tepside 15 dakika dinlendir.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden ısıtılmış 180 derece fırında üzerleri altın rengi olana kadar pişir.',
        sureSn: 1500,
      },
    ],
    pufNoktasi:
      'Kavurma iç harcı sıcakken yayarsan hamuru eritir; tamamen soğuyup kum kıvamına gelmesini bekle, katlar ancak böyle belirgin olur.',
  },

  // ————————————————————————————————— TATLI
  {
    id: 'kaymakli-ekmek-kadayifi',
    baslik: 'Kaymaklı Ekmek Kadayıfı',
    altBaslik: 'Şerbeti iliğine kadar çeken Afyon usulü kadayıf; üzerinde bol kaymak',
    kategori: 'tatli',
    koleksiyonlar: ['misafir', 'ramazan'],
    emoji: '🍯',
    porsiyon: 8,
    hazirlikDk: 10,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'ekmek', miktar: 1, birim: 'adet', not: 'hazır ekmek kadayıfı tablası (400 g)' },
      { ad: 'toz şeker', miktar: 2.5, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'limon', miktar: 0.25, birim: 'adet', grup: 'Şerbeti için', not: 'suyu' },
      { ad: 'kaymak', miktar: 200, birim: 'g', grup: 'Servis için' },
      { ad: 'antep fıstığı', miktar: 2, birim: 'yemek kaşığı', grup: 'Servis için', not: 'toz' },
    ],
    adimlar: [
      {
        baslik: 'Şerbeti kaynat',
        aciklama:
          'Şeker ve suyu kaynat, 10 dakika kısık ateşte pişir. Limon suyunu ekleyip 2 dakika daha kaynat.',
        sureSn: 720,
      },
      {
        baslik: 'Kadayıfı şerbetle ıslat',
        aciklama:
          'Kadayıf tablasını geniş, derin bir tencereye yerleştir. Sıcak şerbeti yavaş yavaş üzerine dök; bir süre sonra ters çevir ki iki yüzü de şerbet çeksin.',
      },
      {
        baslik: 'Kısık ateşte şerbeti çektir',
        aciklama:
          'Tencereyi en kısık ateşe al, kadayıf şerbeti tamamen emip parlak ve koyu kehribar rengi alana kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Soğut ve servis et',
        aciklama:
          'Tepsiye alıp tamamen soğut. Dilimleyip her dilimin üzerine kaymak koy, fıstık serperek servis et.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kadayıfı ters çevirirken iki geniş spatula kullan; şerbeti çekmiş tabla çok yumuşar ve ortadan kırılabilir.',
  },
  {
    id: 'elmali-tarcinli-turta',
    baslik: 'Elmalı Tarçınlı Turta',
    altBaslik: 'Kıtır tereyağlı hamurun içinde tarçınlı, hafif karamelize elma dilimleri',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🥧',
    porsiyon: 8,
    hazirlikDk: 40,
    pisirmeDk: 45,
    zorluk: 'orta',
    kaloriPerPorsiyon: 390,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12],
    malzemeler: [
      { ad: 'un', miktar: 2.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 200, birim: 'g', grup: 'Hamuru için', not: 'soğuk, küp' },
      { ad: 'pudra şekeri', miktar: 3, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Hamuru için' },
      { ad: 'elma', miktar: 5, birim: 'adet', grup: 'İç harcı için', not: 'ekşimsi, ince dilimli' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'İç harcı için' },
      { ad: 'tarçın', miktar: 2, birim: 'çay kaşığı', grup: 'İç harcı için' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', grup: 'İç harcı için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'İç harcı için', not: 'suyu' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru hazırla',
        aciklama:
          'Un, pudra şekeri ve tuzu karıştır, soğuk tereyağını parmak uçlarınla kum kıvamına getir. Yumurtayı ekleyip hamuru yoğurmadan toparla, streç filmle sarıp buzdolabında dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Elmaları hazırla',
        aciklama: 'Elma dilimlerini şeker, tarçın, nişasta ve limon suyuyla harmanla; 10 dakika suyunu salsın.',
        sureSn: 600,
      },
      {
        baslik: 'Kalıbı kaplat',
        aciklama:
          'Hamurun üçte ikisini açıp turta kalıbına yerleştir, tabanını çatalla del. Elmaları suyunu süzerek içine doldur.',
      },
      {
        baslik: 'Kafes örtüyü yap',
        aciklama:
          'Kalan hamuru açıp şeritler kes, elmaların üzerine kafes şeklinde ör. Kenarları bastırarak kapat.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '180 derece fırında hamur altın rengi olup elma suyu kenarlardan kabarcıklanana kadar pişir. Ilıyınca dilimle.',
        sureSn: 2700,
      },
    ],
    pufNoktasi:
      'Elmaların saldığı suyu kalıba koyma; turtanın tabanı hamurlaşır. O suyu tavada 3 dakika kaynatıp karamel sos olarak dilimlerin üzerine gezdirebilirsin.',
  },
  {
    id: 'kakaolu-ev-pudingi',
    baslik: 'Kakaolu Ev Pudingi',
    altBaslik: 'Paket karışımı aratmayan, gerçek kakaolu ve ipeksi 15 dakikalık puding',
    kategori: 'tatli',
    koleksiyonlar: ['15-dakika', '101'],
    emoji: '🍫',
    porsiyon: 4,
    hazirlikDk: 5,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'süt', miktar: 3, birim: 'su bardağı' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'kakao', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'nişasta', miktar: 2.5, birim: 'yemek kaşığı' },
      { ad: 'çikolata (bitter)', miktar: 40, birim: 'g', not: 'doğranmış' },
      { ad: 'tereyağı', miktar: 10, birim: 'g' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
    ],
    adimlar: [
      {
        baslik: 'Kuru malzemeleri karıştır',
        aciklama: 'Tencerede şeker, kakao ve nişastayı topak kalmayacak şekilde karıştır.',
      },
      {
        baslik: 'Sütle çırparak pişir',
        aciklama:
          'Sütü azar azar ekleyip pürüzsüz olana dek çırp. Orta ateşte sürekli karıştırarak koyulaşıp göz göz kaynayana kadar pişir.',
        sureSn: 480,
      },
      {
        baslik: 'Çikolatayı erit',
        aciklama: 'Ocaktan al; çikolata, tereyağı ve vanilini ekleyip parlak ve pürüzsüz olana kadar karıştır.',
        sureSn: 60,
      },
      {
        baslik: 'Kaselere paylaştır',
        aciklama:
          'Kaselere döküp yüzeyine streç film değdir (kaymak tutmaz). Ilıkken ya da buzdolabında soğutarak servis et.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Nişastalı karışım bir kez kaynamadan ocaktan alınırsa soğuyunca sulanır; ilk büyük kabarcıkları gördükten sonra bir dakika daha pişir.',
  },
  {
    id: 'bayat-ekmek-pudingi',
    baslik: 'Bayat Ekmek Pudingi',
    altBaslik: 'Kurumuş ekmekler sütlü, tarçınlı bir fırın tatlısında yeniden hayat buluyor',
    kategori: 'tatli',
    koleksiyonlar: ['artan'],
    emoji: '🍞',
    porsiyon: 6,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'bayat ekmek', miktar: 6, birim: 'dilim', not: 'küp doğranmış' },
      { ad: 'süt', miktar: 2.5, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 3, birim: 'adet' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', not: 'eritilmiş' },
      { ad: 'tarçın', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kuru üzüm', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
    ],
    adimlar: [
      {
        baslik: 'Ekmekleri kaba diz',
        aciklama: 'Fırın kabını tereyağıyla yağla, ekmek küplerini ve üzümleri kaba yay.',
      },
      {
        baslik: 'Sütlü karışımı çırp',
        aciklama: 'Süt, yumurta, şeker, vanilin, tarçın ve eritilmiş tereyağını iyice çırp.',
      },
      {
        baslik: 'Ekmekleri ıslat',
        aciklama:
          'Karışımı ekmeklerin üzerine dök, kaşıkla hafifçe bastırarak ekmeklerin sütü emmesini sağla ve 15 dakika beklet.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          '175 derece fırında ortası sallanmayacak kadar tutup üzeri kızarana kadar pişir. Ilık ya da soğuk servis et.',
        sureSn: 2100,
      },
    ],
    pufNoktasi:
      'Ne kadar bayat o kadar iyi: kurumuş ekmek sütü sünger gibi emer ve dağılmadan muhallebimsi bir iç oluşturur.',
  },

  // ————————————————————————————————— İÇECEK
  {
    id: 'ev-yapimi-boza',
    baslik: 'Ev Yapımı Boza',
    altBaslik: 'Bulgur ve pirinçten mayalanan mayhoş kış içeceği; üzerinde tarçın ve leblebi',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan'],
    emoji: '🥛',
    porsiyon: 6,
    hazirlikDk: 20,
    pisirmeDk: 60,
    zorluk: 'orta',
    kaloriPerPorsiyon: 240,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2],
    malzemeler: [
      { ad: 'ince bulgur', miktar: 1, birim: 'su bardağı' },
      { ad: 'pirinç', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'su', miktar: 8, birim: 'su bardağı' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı' },
      { ad: 'instant maya', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tarçın', miktar: 1, birim: 'çay kaşığı', grup: 'Servis için' },
      { ad: 'nohut', miktar: 3, birim: 'yemek kaşığı', grup: 'Servis için', not: 'sarı leblebi' },
    ],
    adimlar: [
      {
        baslik: 'Tahılları lapa gibi pişir',
        aciklama:
          'Bulgur ve pirinci 8 su bardağı suyla tencereye al. Kısık ateşte, dibi tutmasın diye sık sık karıştırarak tamamen dağılıp lapa olana kadar pişir.',
        sureSn: 3000,
      },
      {
        baslik: 'Pürüzsüzleştir ve süz',
        aciklama:
          'Lapayı blenderdan geçir, ardından ince süzgeçten bastırarak süz; kabuklar kalsın, pürüzsüz kısım aşağı insin.',
      },
      {
        baslik: 'Mayayı ekle',
        aciklama:
          'Karışım ılıyınca (parmağını yakmayacak sıcaklıkta) şekerin yarısını ve mayayı ekleyip karıştır. Üzerini örtüp oda sıcaklığında mayalan.',
        sureSn: 43200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tatlandır ve soğut',
        aciklama:
          'Hafif ekşimsi koku ve yüzeyde kabarcıklar oluşunca kalan şekeri ekle. Kıvamı çok koyuysa biraz soğuk su ile aç, buzdolabında soğut.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tarçınla servis et',
        aciklama: 'Bardaklara doldurup tarçın serp, yanına leblebi koyarak servis et.',
      },
    ],
    pufNoktasi:
      'Ekşilik zevke göre: 12 saatte mayhoş, 24 saatte belirgin ekşi olur. İstediğin noktada buzdolabına al; soğuk mayalanmayı neredeyse durdurur.',
  },
  {
    id: 'visne-serbeti',
    baslik: 'Vişne Şerbeti',
    altBaslik: 'Taze vişneden kaynatılan, karanfil kokulu serinletici Osmanlı içeceği',
    kategori: 'icecek',
    koleksiyonlar: ['demlik-fincan', 'ramazan'],
    emoji: '🍒',
    porsiyon: 6,
    hazirlikDk: 10,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 120,
    beslenmeEtiketleri: ['vegan', 'vejetaryen', 'glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7],
    malzemeler: [
      { ad: 'vişne', miktar: 500, birim: 'g', not: 'çekirdekli' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı' },
      { ad: 'su', miktar: 6, birim: 'su bardağı' },
      { ad: 'karanfil', miktar: 3, birim: 'adet' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'buz', miktar: 1, birim: 'su bardağı', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Vişneleri kaynat',
        aciklama:
          'Vişneleri yıkayıp saplarını ayıkla. Su, şeker ve karanfille birlikte kaynat, kısık ateşte vişneler renk verene kadar pişir.',
        sureSn: 900,
      },
      {
        baslik: 'Demlendir',
        aciklama: 'Ocaktan alıp limon suyunu ekle, kapağı kapalı soğumaya bırak.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Süz ve soğut',
        aciklama:
          'Vişneleri kaşıkla hafifçe bastırarak süz. Şerbeti sürahiye alıp buzdolabında iyice soğut, buzla servis et.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Süzgeçte kalan vişneleri atma: kahvaltıda yoğurdun ya da sütlacın üzerine kaşıklarsan hızlı bir komposto olur.',
  },

  // ————————————————————————————————— SALATA (artan)
  {
    id: 'artan-tavuktan-tavuk-salatasi',
    baslik: 'Artan Tavuktan Tavuk Salatası',
    altBaslik: 'Dünkü tavuk; yoğurtlu, hardallı sosla sandviçlik ya da marul yatağında salata',
    kategori: 'salata',
    koleksiyonlar: ['artan', 'meal-prep', '15-dakika'],
    emoji: '🥗',
    porsiyon: 3,
    hazirlikDk: 12,
    pisirmeDk: 0,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 280,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tavuk göğsü', miktar: 300, birim: 'g', not: 'pişmiş, didiklenmiş' },
      { ad: 'süzme yoğurt', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'mayonez', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'hardal', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kornişon turşu', miktar: 3, birim: 'adet', not: 'küçük doğranmış' },
      { ad: 'mısır (konserve)', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'dereotu', miktar: 0.25, birim: 'demet' },
      { ad: 'tuz', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'marul', miktar: 0.5, birim: 'adet', grup: 'Servis için' },
    ],
    adimlar: [
      {
        baslik: 'Sosu karıştır',
        aciklama: 'Yoğurt, mayonez, hardal, tuz ve karabiberi bir kasede pürüzsüz olana dek karıştır.',
      },
      {
        baslik: 'Malzemeleri ekle',
        aciklama:
          'Didiklenmiş tavuğu, turşuyu, mısırı ve kıyılmış dereotunu sosa ekleyip her yeri kaplanana kadar harmanla.',
      },
      {
        baslik: 'Dinlendir ve servis et',
        aciklama:
          'Buzdolabında 10 dakika dinlendir. Marul yapraklarının üzerinde salata ya da ekmek arasında sandviç olarak servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kapalı kapta buzdolabında 2 gün dayanır; ekmeği ıslatmasın diye sandviçi yemeden hemen önce hazırla.',
  },
];

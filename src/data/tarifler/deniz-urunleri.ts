import type { Tarif } from '@/types/tarif';

// v2 deniz ürünleri paketi — mevsim balıkları (palamut, lüfer, hamsi dışı klasikler),
// balıkçı-meyhane mezeleri (kalamar, midye, ahtapot) ve yeni nesil deniz tabakları.
// Özgün metinler; ev mutfağında denenmiş oranlar.
export const DENIZ_URUNLERI: Tarif[] = [
  // ————————————————————————————————— ANA YEMEKLER
  {
    id: 'tavada-levrek',
    baslik: 'Tavada Levrek',
    altBaslik: 'Derisi çıtır, içi sulu fileto; tereyağı, limon ve sarımsakla tavada sos',
    kategori: 'ana-yemek',
    koleksiyonlar: ['15-dakika', 'misafir'],
    emoji: '🐟',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['glutensiz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'levrek', miktar: 2, birim: 'adet', not: 'fileto, derili, kılçıkları alınmış' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'ezilmiş' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu ve rendelenmiş kabuğu' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Filetoları kurula',
        aciklama:
          'Levrek filetolarını kâğıt havluyla iyice kurula, deri tarafını bıçak ucuyla 2-3 yerden hafifçe çiz. İki yüzüne tuz ve karabiber serp.',
      },
      {
        baslik: 'Deri tarafını kızart',
        aciklama:
          'Tavayı zeytinyağıyla iyice ısıt. Filetoları derisi alta gelecek şekilde koy, ilk 20 saniye spatulayla hafifçe bastır ki kıvrılmasın. Deri altın rengi ve çıtır olana dek dokunmadan pişir.',
        sureSn: 240,
      },
      {
        baslik: 'Çevir ve tereyağını ekle',
        aciklama:
          'Filetoları çevir, ateşi orta seviyeye indir. Tereyağı ve sarımsağı tavaya ekle; köpüren tereyağını kaşıkla balığın üzerine gezdirerek pişir.',
        sureSn: 120,
      },
      {
        baslik: 'Limonla sosu bağla',
        aciklama:
          'Balıkları tabağa al. Tavadaki tereyağına limon suyu ve kabuğunu ekleyip 30 saniye çevir, maydanozu at ve sosu filetoların üzerine dök.',
        sureSn: 30,
      },
    ],
    pufNoktasi:
      'Balığın derisi ancak kupkuru olursa çıtırlaşır; tavaya koymadan hemen önce bir kez daha kâğıt havluyla bastır ve tava duman almadan balığı koyma.',
  },
  {
    id: 'firinda-sebzeli-somon',
    baslik: 'Fırında Sebzeli Somon',
    altBaslik: 'Tek tepside somon, patates, brokoli ve biber; limonlu dereotlu bir akşam yemeği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere', 'fit', 'meal-prep'],
    emoji: '🍣',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'somon', miktar: 600, birim: 'g', not: '4 parça fileto' },
      { ad: 'patates', miktar: 3, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'brokoli', miktar: 300, birim: 'g', not: 'küçük çiçeklere ayrılmış' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'iri doğranmış' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'ay dilim' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'yarısı suyu, yarısı dilim' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'tatlı toz biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri önden pişir',
        aciklama:
          'Fırını 210 °C\'ye ısıt. Patatesleri 2 yemek kaşığı zeytinyağı, tuzun yarısı ve toz biberle harmanlayıp tepsiye yay; diğer sebzelerden önce fırına ver.',
        sureSn: 900,
      },
      {
        baslik: 'Sosu hazırla',
        aciklama:
          'Kalan zeytinyağını limon suyu, sarımsak, dereotunun yarısı, kalan tuz ve karabiberle çırp. Somon filetolarını bu sosun yarısıyla ovala.',
      },
      {
        baslik: 'Sebzeleri ekle',
        aciklama:
          'Tepsiyi çıkar, brokoli, biber ve soğanı kalan sosla karıştırıp patateslerin arasına yay. Somonları ortaya derisi alta gelecek şekilde yerleştir, üzerine limon dilimleri koy.',
      },
      {
        baslik: 'Birlikte fırınla',
        aciklama:
          'Tepsiyi yeniden fırına ver. Somon kolayca yaprak yaprak ayrılınca ve brokoli uçları hafif kızarınca çıkar.',
        sureSn: 1080,
      },
      {
        baslik: 'Dereotuyla servis et',
        aciklama: 'Kalan dereotunu üzerine serp, tepsiden doğrudan servis et.',
      },
    ],
    pufNoktasi:
      'Patatesi somondan 15 dakika önce fırına vermek her şeyin aynı anda pişmesini sağlar; aksi halde ya patates çiğ kalır ya somon kurur.',
  },
  {
    id: 'palamut-tava',
    baslik: 'Palamut Tava',
    altBaslik: 'Mısır ununa bulanıp kızgın yağda çıtırlaşan sonbahar palamudu, soğan salatasıyla',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12],
    malzemeler: [
      { ad: 'palamut', miktar: 2, birim: 'adet', not: 'orta boy, temizlenip 3-4 cm dilimlenmiş' },
      { ad: 'mısır unu', miktar: 1, birim: 'su bardağı' },
      { ad: 'ayçiçek yağı', miktar: 1.5, birim: 'su bardağı', not: 'kızartmalık' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'kırmızı soğan', miktar: 2, birim: 'adet', not: 'piyazlık' },
      { ad: 'sumak', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
    ],
    adimlar: [
      {
        baslik: 'Soğan salatasını yap',
        aciklama:
          'Kırmızı soğanları ince piyazlık doğra, bir tutam tuzla ovup acısını al. Sumak ve maydanozla karıştırıp bir kenara ayır.',
      },
      {
        baslik: 'Balığı tuzla ve kurula',
        aciklama:
          'Palamut dilimlerinin içini soğuk suyla durula, kâğıt havluyla kurula. Tuzla ovup 10 dakika beklet, çıkan suyu yeniden kurula.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Mısır ununa bula',
        aciklama:
          'Dilimleri mısır ununa her yüzü kaplanacak şekilde bula, fazlasını silkele. Una bulayınca hemen kızartmaya geç ki un nemlenmesin.',
      },
      {
        baslik: 'Kızgın yağda kızart',
        aciklama:
          'Yağı geniş tavada iyice kızdır. Palamutları aralarında boşluk kalacak şekilde diz, her yüzünü kızarana kadar 3-4 dakika pişir. Kâğıt havlu üzerine al.',
        sureSn: 420,
      },
      {
        baslik: 'Sıcak servis et',
        aciklama: 'Soğan salatası ve limon dilimleriyle hemen servis et.',
      },
    ],
    pufNoktasi:
      'Palamudu tavaya kalabalık koyma; yağın ısısı düşünce balık yağ çeker. Gerekirse iki partide kızart ve ilk partiyi 100 °C fırında sıcak tut.',
  },
  {
    id: 'lufer-izgara',
    baslik: 'Izgara Lüfer',
    altBaslik: 'Boğaz\'ın en sevilen balığı; zeytinyağı-limon sosuyla bütün halde ızgarada',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🐟',
    porsiyon: 2,
    hazirlikDk: 10,
    pisirmeDk: 14,
    zorluk: 'orta',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12],
    malzemeler: [
      { ad: 'lüfer', miktar: 2, birim: 'adet', not: 'orta boy (çinekop/sarıkanat), temizlenmiş' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'roka', miktar: 1, birim: 'demet', not: 'yanında' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'halka doğranmış, yanında' },
    ],
    adimlar: [
      {
        baslik: 'Balığı çiz ve tuzla',
        aciklama:
          'Lüferleri kurula, iki yanından kılçığa değmeden 3 çapraz çizik at. İçini ve dışını tuz, karabiber ve kekikle ovala.',
      },
      {
        baslik: 'Izgarayı iyice ısıt',
        aciklama:
          'Döküm ızgara tavayı ya da mangal ızgarasını çok iyi ısıt, ızgara tellerini yağlı bir kâğıt havluyla sil. Balığı da ince bir kat zeytinyağıyla fırçala.',
      },
      {
        baslik: 'İlk yüzü pişir',
        aciklama:
          'Lüferleri ızgaraya koy ve kendiliğinden kalkana kadar hiç oynatma. Deri kabarıp ızgara izleri belirince çevirmeye hazırdır.',
        sureSn: 420,
      },
      {
        baslik: 'Çevir ve bitir',
        aciklama:
          'Geniş bir spatulayla tek hamlede çevir, diğer yüzünü de aynı süre pişir. Sırt yüzgecini çektiğinde kolayca çıkıyorsa balık olmuştur.',
        sureSn: 420,
      },
      {
        baslik: 'Sosla servis et',
        aciklama:
          'Kalan zeytinyağını limon suyuyla çırp, sıcak balığın üzerine gezdir. Roka ve soğanla servis et.',
      },
    ],
    pufNoktasi:
      'Lüfer yağlı ve narin bir balıktır; ızgara yeterince sıcak değilse derisi yapışır. Ellerini ızgaranın 10 cm üzerinde 3 saniyeden fazla tutamıyorsan doğru ısıdır.',
  },
  {
    id: 'mezgit-tava',
    baslik: 'Mezgit Tava',
    altBaslik: 'Kılçığı az, eti yumuşacık mezgit; ince un kaplamasıyla çocukların da sevdiği tava',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101', '15-dakika'],
    emoji: '🐟',
    porsiyon: 3,
    hazirlikDk: 10,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [11, 12, 1, 2, 3],
    malzemeler: [
      { ad: 'mezgit', miktar: 750, birim: 'g', not: 'kafası alınmış, temizlenmiş' },
      { ad: 'un', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'mısır unu', miktar: 0.25, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'su bardağı', not: 'kızartmalık' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'roka', miktar: 1, birim: 'demet' },
    ],
    adimlar: [
      {
        baslik: 'Balıkları hazırla',
        aciklama:
          'Mezgitleri durula ve kâğıt havluyla tek tek kurula. Tuzu üzerlerine serp, balıklar küçükse bütün, büyükse ortadan ikiye kes.',
      },
      {
        baslik: 'Una bula',
        aciklama:
          'Un ile mısır ununu geniş bir tabakta karıştır. Mezgitleri her yüzü kaplanacak şekilde bula, fazlasını silkele.',
      },
      {
        baslik: 'Kızart',
        aciklama:
          'Yağı tavada kızdır. Balıkları sırt sırta dizip her yüzünü 2-3 dakika, altın rengi olana kadar kızart. Kâğıt havluya al.',
        sureSn: 300,
      },
      {
        baslik: 'Servis et',
        aciklama: 'Roka yatağına yerleştir, limonla sıcak sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Mezgit eti çok yumuşaktır, uzun pişince dağılır. Kaplamaya katılan biraz mısır unu hem kabuğu çıtırlaştırır hem balığın şeklini korur.',
  },
  {
    id: 'istavrit-tava',
    baslik: 'İstavrit Tava',
    altBaslik: 'Kızgın yağda çıtır çıtır, bütün yenen küçük istavritler; ucuz ve bol balık keyfi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['101'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 390,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9, 10],
    malzemeler: [
      { ad: 'istavrit', miktar: 1, birim: 'kg', not: 'küçük boy, ayıklanmış' },
      { ad: 'mısır unu', miktar: 1, birim: 'su bardağı' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1.5, birim: 'su bardağı', not: 'kızartmalık' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'piyazlık' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
      { ad: 'limon', miktar: 1, birim: 'adet' },
    ],
    adimlar: [
      {
        baslik: 'İstavritleri ayıkla',
        aciklama:
          'Balıkların kafasını kopararak bağırsaklarıyla birlikte çek, solungaç kısmını temizle. Bol suda durulayıp süzgeçte suyunu iyice süzdür.',
      },
      {
        baslik: 'Tuzla ve una bula',
        aciklama:
          'Süzülen balıkları tuzla karıştır. Mısır ununu bir poşete koy, balıkları ekleyip ağzını kapat ve iyice çalkala; fazla unu silkele.',
      },
      {
        baslik: 'Tavaya diz ve kızart',
        aciklama:
          'Yağı geniş tavada kızdır. İstavritleri yelpaze gibi yan yana diz, alt yüzü kızarınca tabak yardımıyla bütün halde çevir. İki partide kızart.',
        sureSn: 600,
      },
      {
        baslik: 'Soğanla servis et',
        aciklama:
          'Kâğıt havluda yağını süzdür. Maydanozlu soğan ve limonla, yanında taze ekmekle servis et.',
      },
    ],
    pufNoktasi:
      'Küçük istavritte kılçık ayıklamakla uğraşma; yeterince kızarırsa ince kılçıklar çıtırlaşır ve balık bütün halde yenir.',
  },
  {
    id: 'firinda-sardalya',
    baslik: 'Fırında Sardalya',
    altBaslik: 'Domates, biber ve sarımsak yatağında zeytinyağıyla pişen Ege usulü yaz sardalyası',
    kategori: 'ana-yemek',
    koleksiyonlar: ['fit', 'tek-tencere'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    mevsimAylari: [6, 7, 8, 9],
    malzemeler: [
      { ad: 'sardalya', miktar: 800, birim: 'g', not: 'ayıklanmış, kelebek açılmış' },
      { ad: 'domates', miktar: 3, birim: 'adet', not: 'yarım ay doğranmış' },
      { ad: 'sivri biber', miktar: 3, birim: 'adet', not: 'halka doğranmış' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ince dilimlenmiş' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu ve birkaç dilim' },
      { ad: 'kekik', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Sardalyaları temizle',
        aciklama:
          'Kafasını kopar, karnını parmağınla açıp orta kılçığı kuyruğa kadar çekerek çıkar. Durulayıp kâğıt havluyla kurula.',
      },
      {
        baslik: 'Sebze yatağını hazırla',
        aciklama:
          'Fırını 200 °C\'ye ısıt. Domates, biber ve sarımsağı fırın kabına yay; 2 yemek kaşığı zeytinyağı, tuzun yarısı ve kekikle karıştır.',
      },
      {
        baslik: 'Balıkları diz',
        aciklama:
          'Sardalyaları derisi üste gelecek şekilde sebzelerin üzerine sık sık diz. Kalan tuz, karabiber, zeytinyağı ve limon suyunu gezdir, aralarına limon dilimleri koy.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Sardalyaların derisi hafif kızarıp domatesler suyunu salana kadar pişir.',
        sureSn: 1320,
      },
      {
        baslik: 'Maydanozla servis et',
        aciklama: 'Fırından çıkınca maydanoz serp; ılık ya da soğuk servis edebilirsin.',
      },
    ],
    pufNoktasi:
      'Sardalyanın tazesi gözünden anlaşılır: parlak ve dolgun gözlü, pulları yerinde olanı seç. Taze sardalya fırında dağılmaz.',
  },
  {
    id: 'balik-ekmek',
    baslik: 'Balık Ekmek',
    altBaslik: 'Eminönü teknelerinin efsanesi: ızgara uskumru, soğan, marul ve limonla yarım ekmek',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti', '15-dakika'],
    emoji: '🥖',
    porsiyon: 2,
    hazirlikDk: 8,
    pisirmeDk: 10,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'uskumru', miktar: 2, birim: 'adet', not: 'fileto, kılçıkları alınmış' },
      { ad: 'ekmek', miktar: 1, birim: 'adet', not: 'somun, ortadan ikiye bölünmüş' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'marul', miktar: 4, birim: 'adet', not: 'yaprak, ince kıyılmış' },
      { ad: 'domates', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'limon', miktar: 1, birim: 'adet' },
      { ad: 'sumak', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Soğanı sumakla ovala',
        aciklama:
          'Piyazlık soğanı bir tutam tuz ve sumakla ovup birkaç dakika beklet; acısı gidip yumuşasın.',
      },
      {
        baslik: 'Uskumruyu pişir',
        aciklama:
          'Döküm tavayı ya da ızgarayı iyice ısıt, ince yağla sil. Filetoları tuzlayıp derisi alta gelecek şekilde koy, derisi çıtırlaşınca çevirip kısa süre pişir.',
        sureSn: 360,
      },
      {
        baslik: 'Ekmeği ısıt',
        aciklama:
          'Yarım ekmekleri iç kısmı alta gelecek şekilde balığın yağında 1 dakika bastırarak ısıt; balığın yağını emsin.',
        sureSn: 60,
      },
      {
        baslik: 'Ekmeği doldur',
        aciklama:
          'Ekmeğin içine marul ve domates yerleştir, üzerine balığı koy. Soğanı bolca ekle, limonu sık ve pul biber serpip sıcak servis et.',
      },
    ],
    pufNoktasi:
      'Ekmeği balık pişen tavada ısıtmak tezgâh tadını veren asıl dokunuştur. Yanına bir bardak turşu suyu koyarsan Eminönü tamam olur.',
  },
  {
    id: 'kalamar-tava',
    baslik: 'Kalamar Tava',
    altBaslik: 'Maden sulu hafif hamurda çıtır halkalar; cevizli tarator sosla balıkçı mezesi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🦑',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 450,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kalamar', miktar: 600, birim: 'g', not: 'temizlenmiş, halka doğranmış' },
      { ad: 'un', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'nişasta', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'maden suyu', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'buz gibi soğuk' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'su bardağı', not: 'kızartmalık' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', grup: 'Tarator için', not: 'kabuksuz' },
      { ad: 'ceviz içi', miktar: 0.5, birim: 'su bardağı', grup: 'Tarator için' },
      { ad: 'sarımsak', miktar: 2, birim: 'diş', grup: 'Tarator için' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', grup: 'Tarator için', not: 'üzüm sirkesi' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'Tarator için' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Taratoru hazırla',
        aciklama:
          'Bayat ekmeği ıslatıp sık. Ceviz, sarımsak, sirke, bir tutam tuz ve zeytinyağıyla rondoda pürüzsüz bir sos olana kadar çek; gerekirse bir iki kaşık su ekle.',
      },
      {
        baslik: 'Kalamarı kurula',
        aciklama:
          'Kalamar halkalarını kâğıt havluyla iyice kurula; ıslak kalamar hamuru tutmaz ve yağı sıçratır.',
      },
      {
        baslik: 'Hamuru çırp',
        aciklama:
          'Un, nişasta ve tuzu karıştır, soğuk maden suyunu ekleyip birkaç hamlede çırp. Hamurun hafif topaklı kalması sorun değil, fazla çırpma.',
      },
      {
        baslik: 'Kalamarı kızart',
        aciklama:
          'Yağı derin tencerede 180 °C\'ye ısıt. Halkaları hamura batırıp fazlasını süzdür, birer birer yağa bırak. Açık altın rengi olunca, en fazla 2 dakikada çıkar.',
        sureSn: 120,
      },
      {
        baslik: 'Tarator ile servis et',
        aciklama: 'Kâğıt havluda süzdür, limon ve tarator sosla hemen servis et.',
      },
    ],
    pufNoktasi:
      'Kalamarı 2 dakikadan fazla kızartırsan lastik gibi olur. Yağı partiler arasında yeniden ısınmaya bırak, böylece her halka kısa sürede çıtırlaşır.',
  },
  {
    id: 'karides-guvec',
    baslik: 'Karides Güveç',
    altBaslik: 'Domatesli biberli sosta pişen karidesler, üstü kaşarla gratine; meyhane klasiği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🦐',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 330,
    beslenmeEtiketleri: ['glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'karides', miktar: 500, birim: 'g', not: 'ayıklanmış, orta boy' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'mantar', miktar: 150, birim: 'g', not: 'dilimlenmiş' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'küçük, ince kıyılmış' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', not: 'ezilmiş' },
      { ad: 'tereyağı', miktar: 30, birim: 'g' },
      { ad: 'domates salçası', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'kaşar peyniri', miktar: 120, birim: 'g', not: 'rendelenmiş' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'kekik', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Sebzeleri kavur',
        aciklama:
          'Tereyağını tavada erit, soğan ve biberi yumuşayana kadar kavur. Mantarı ekleyip suyunu salıp çekene kadar çevir.',
        sureSn: 360,
      },
      {
        baslik: 'Sosu pişir',
        aciklama:
          'Sarımsak ve salçayı ekleyip kokusu çıkana dek kavur. Rendelenmiş domatesi, tuzu, pul biberi ve kekiği ekleyip sos hafif koyulaşana kadar pişir.',
        sureSn: 300,
      },
      {
        baslik: 'Karidesi ekle',
        aciklama:
          'Karidesleri sosa ekle ve sadece pembeleşene kadar 1-2 dakika çevir; fırında pişmeye devam edecekler.',
        sureSn: 90,
      },
      {
        baslik: 'Güveçlere paylaştır',
        aciklama:
          'Fırını 220 °C\'ye ısıt. Karışımı 4 küçük güveç kabına paylaştır, üzerlerine kaşarı bolca serp.',
      },
      {
        baslik: 'Gratine et',
        aciklama: 'Kaşar eriyip yer yer kızarana kadar fırının üst rafında pişir, cızırdarken servis et.',
        sureSn: 480,
      },
    ],
    pufNoktasi:
      'Dondurulmuş karidesi buzdolabında yavaşça çözdür ve iyice süzdür; suyunu salarsa sos sulanır, güveç haşlama gibi olur.',
  },
  {
    id: 'tereyagli-sarimsakli-karides',
    baslik: 'Tereyağlı Sarımsaklı Karides',
    altBaslik: 'Köpüren tereyağında sarımsak ve pul biberle 5 dakikada pişen, ekmek bandırmalık',
    kategori: 'ana-yemek',
    koleksiyonlar: ['15-dakika', 'misafir'],
    emoji: '🦐',
    porsiyon: 2,
    hazirlikDk: 5,
    pisirmeDk: 6,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 310,
    beslenmeEtiketleri: ['glutensiz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'karides', miktar: 400, birim: 'g', not: 'ayıklanmış, iri boy' },
      { ad: 'tereyağı', miktar: 40, birim: 'g' },
      { ad: 'zeytinyağı', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'sarımsak', miktar: 5, birim: 'diş', not: 'ince dilimlenmiş' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'maydanoz', miktar: 0.25, birim: 'demet', not: 'kıyılmış' },
      { ad: 'tuz', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Karidesleri kurula',
        aciklama: 'Karidesleri kâğıt havluyla iyice kurula ve tuzla.',
      },
      {
        baslik: 'Sarımsağı yağda demle',
        aciklama:
          'Zeytinyağı ve tereyağını tavada orta ateşte erit. Sarımsak dilimlerini ekle, renk almaya başlayana dek çevir; yakma.',
        sureSn: 60,
      },
      {
        baslik: 'Karidesleri sotele',
        aciklama:
          'Ateşi açıp karidesleri tek kat halinde yay. Bir yüzü pembeleşince çevir, pul biberi ekle ve toplam 3 dakikayı geçmeden pişir.',
        sureSn: 180,
      },
      {
        baslik: 'Limon ve maydanozla bitir',
        aciklama:
          'Ocaktan al, limon suyunu ve maydanozu ekleyip sallayarak karıştır. Tavanın sosuna bandırmak için yanına taze ekmek koy.',
      },
    ],
    pufNoktasi:
      'Karides "C" harfi şeklini alınca pişmiştir; "O" gibi tamamen kıvrıldıysa fazla pişmiş ve sertleşmiştir.',
  },
  {
    id: 'midye-tava',
    baslik: 'Midye Tava',
    altBaslik: 'Şişe dizili, çıtır hamurlu midyeler; sarımsaklı tarator sosla Beyoğlu sokak lezzeti',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🦪',
    porsiyon: 4,
    hazirlikDk: 30,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [9, 10, 11, 12, 1, 2, 3, 4],
    malzemeler: [
      { ad: 'midye', miktar: 400, birim: 'g', not: 'ayıklanmış iç midye (yaklaşık 40 adet)' },
      { ad: 'un', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'maden suyu', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'soğuk' },
      { ad: 'kabartma tozu', miktar: 0.5, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 3, birim: 'su bardağı', not: 'kızartmalık' },
      { ad: 'bayat ekmek', miktar: 2, birim: 'dilim', grup: 'Tarator için', not: 'kabuksuz' },
      { ad: 'ceviz içi', miktar: 0.5, birim: 'su bardağı', grup: 'Tarator için' },
      { ad: 'sarımsak', miktar: 3, birim: 'diş', grup: 'Tarator için' },
      { ad: 'sirke', miktar: 1.5, birim: 'yemek kaşığı', grup: 'Tarator için' },
      { ad: 'zeytinyağı', miktar: 3, birim: 'yemek kaşığı', grup: 'Tarator için' },
    ],
    adimlar: [
      {
        baslik: 'Taratoru hazırla',
        aciklama:
          'Islatılıp sıkılmış bayat ekmeği ceviz, sarımsak, sirke, zeytinyağı ve bir tutam tuzla rondoda koyu bir sos olana dek çek. Buzdolabında beklet.',
      },
      {
        baslik: 'Midyeleri kurula ve şişle',
        aciklama:
          'Midyelerin sakallarını kontrol et, kâğıt havluyla iyice kurula. Tahta şişlere 5-6\'şar tane, aralarında az boşluk bırakarak diz.',
      },
      {
        baslik: 'Hamuru hazırla',
        aciklama:
          'Un, kabartma tozu ve tuzu karıştır, soğuk maden suyunu ekleyip boza kıvamında bir hamur çırp.',
      },
      {
        baslik: 'Una bula, hamura batır',
        aciklama:
          'Şişleri önce kuru una bulayıp silkele, sonra hamura batır. Bu çift kat kaplama hamurun midyeye yapışmasını sağlar.',
      },
      {
        baslik: 'Kızart',
        aciklama:
          'Yağı 180 °C\'ye ısıt, şişleri ikişer üçer kızgın yağa daldır. Altın rengi olunca çıkarıp süzdür.',
        sureSn: 150,
      },
      {
        baslik: 'Sosla servis et',
        aciklama: 'Sıcak midye tavaları soğuk taratorla, yanında limonla servis et.',
      },
    ],
    pufNoktasi:
      'Önce kuru una bulamak şart; ıslak midyeye hamur tutunmaz, kızartırken soyulur. Hamurun soğuk olması da kabuğu daha çıtır yapar.',
  },
  {
    id: 'balik-koftesi',
    baslik: 'Balık Köftesi',
    altBaslik: 'Dereotlu, limon kabuklu yumuşak köfteler; balık sevmeyenlere bile sevdiren tarif',
    kategori: 'ana-yemek',
    koleksiyonlar: ['meal-prep'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'levrek', miktar: 500, birim: 'g', not: 'fileto, derisiz (mezgit de olur)' },
      { ad: 'patates', miktar: 1, birim: 'adet', not: 'orta boy, haşlanmış' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'galeta unu', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'taze soğan', miktar: 3, birim: 'dal', not: 'ince kıyılmış' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', not: 'rendelenmiş' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'kabuğu rendelenmiş, servis için dilim' },
      { ad: 'kimyon', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 4, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Balığı buharda pişir',
        aciklama:
          'Filetoları kapaklı tavaya koy, yarım çay bardağı su ekleyip kısık ateşte buharda pişir. Süzüp soğut, parmaklarınla didiklerken gözden kaçan kılçıkları ayıkla.',
        sureSn: 480,
      },
      {
        baslik: 'Köfte harcını yoğur',
        aciklama:
          'Haşlanmış patatesi çatalla ez. Balık, yumurta, galeta ununun yarısı, taze soğan, sarımsak, dereotu, limon kabuğu ve baharatlarla birlikte yoğur.',
      },
      {
        baslik: 'Harcı dinlendir',
        aciklama:
          'Harcı buzdolabında beklet; soğuyan harç kolay şekil alır ve pişerken dağılmaz.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Köfteleri şekillendir',
        aciklama:
          'Islak elle ceviz büyüklüğünde parçalar alıp yassı köfteler yap, kalan galeta ununa hafifçe bula.',
      },
      {
        baslik: 'Tavada kızart',
        aciklama:
          'Yağı yapışmaz tavada ısıt, köfteleri her yüzü 3-4 dakika, altın rengi olana kadar orta ateşte pişir. Limonla servis et.',
        sureSn: 420,
      },
    ],
    pufNoktasi:
      'Pişmiş köfteleri buzdolabında 3 gün saklayabilirsin; çiğ şekillendirilmiş köfteleri tepside dondurup poşete alırsan 1 ay dayanır, çözdürmeden pişir.',
  },
  {
    id: 'deniz-mahsullu-linguine',
    baslik: 'Deniz Mahsullü Linguine',
    altBaslik: 'Karides, midye ve kalamarla zeytinyağlı sarımsaklı domates sosunda İtalyan makarnası',
    kategori: 'ana-yemek',
    koleksiyonlar: ['misafir'],
    emoji: '🍝',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'spagetti', miktar: 400, birim: 'g', not: 'linguine' },
      { ad: 'karides', miktar: 250, birim: 'g', not: 'ayıklanmış' },
      { ad: 'kalamar', miktar: 200, birim: 'g', not: 'halka doğranmış' },
      { ad: 'midye', miktar: 200, birim: 'g', not: 'ayıklanmış iç midye' },
      { ad: 'domates', miktar: 4, birim: 'adet', not: 'kabuğu soyulmuş, küp doğranmış' },
      { ad: 'sarımsak', miktar: 4, birim: 'diş', not: 'ince dilimlenmiş' },
      { ad: 'zeytinyağı', miktar: 5, birim: 'yemek kaşığı' },
      { ad: 'pul biber', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu ve kabuğu' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'ince kıyılmış' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 4, birim: 'lt', not: 'makarna için' },
    ],
    adimlar: [
      {
        baslik: 'Makarnayı haşla',
        aciklama:
          'Bol tuzlu kaynar suda makarnayı paketteki süreden 2 dakika eksik haşla. Süzmeden önce 1 su bardağı makarna suyunu ayır.',
        sureSn: 540,
      },
      {
        baslik: 'Sarımsağı yağda demle',
        aciklama:
          'Makarna haşlanırken geniş tavada zeytinyağını ısıt, sarımsak ve pul biberi ekleyip sarımsak hafifçe sararana dek çevir.',
        sureSn: 60,
      },
      {
        baslik: 'Domates sosunu pişir',
        aciklama: 'Domatesleri ekle, tuzla ve domatesler dağılıp sos koyulaşana kadar pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Deniz ürünlerini ekle',
        aciklama:
          'Ateşi açıp kalamarı ekle, 1 dakika sonra karides ve midyeyi ilave et. Karidesler pembeleşene kadar, toplamda 3 dakika çevir.',
        sureSn: 180,
      },
      {
        baslik: 'Makarnayı sosla buluştur',
        aciklama:
          'Süzülen makarnayı tavaya al, ayırdığın makarna suyundan azar azar ekleyerek sos parlak bir kıvam alana kadar 1-2 dakika çevir.',
        sureSn: 90,
      },
      {
        baslik: 'Limon ve maydanozla bitir',
        aciklama: 'Limon suyu, kabuğu ve maydanozu ekle, bir tur zeytinyağı gezdirip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Makarnayı sosun içinde nişastalı suyuyla bitirmek, şarapsız da restoran kıvamı verir; sos makarnaya yapışır, tabakta su bırakmaz.',
  },
  {
    id: 'somon-poke-bowl',
    baslik: 'Somon Poke Bowl',
    altBaslik: 'Sirkeli pirinç, soya marineli somon, avokado ve renkli sebzeler; Hawaii kasesi',
    kategori: 'ana-yemek',
    koleksiyonlar: ['yeni-nesil', 'fit'],
    emoji: '🥗',
    porsiyon: 2,
    hazirlikDk: 25,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 620,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pirinç', miktar: 1, birim: 'su bardağı', not: 'osmancık ya da suşi pirinci', grup: 'Pirinç için' },
      { ad: 'su', miktar: 1.25, birim: 'su bardağı', grup: 'Pirinç için' },
      { ad: 'sirke', miktar: 2, birim: 'yemek kaşığı', not: 'elma ya da pirinç sirkesi', grup: 'Pirinç için' },
      { ad: 'toz şeker', miktar: 1, birim: 'tatlı kaşığı', grup: 'Pirinç için' },
      { ad: 'tuz', miktar: 0.5, birim: 'çay kaşığı', grup: 'Pirinç için' },
      { ad: 'somon', miktar: 250, birim: 'g', not: 'suşilik, derisiz, küp doğranmış', grup: 'Marine için' },
      { ad: 'soya sosu', miktar: 3, birim: 'yemek kaşığı', grup: 'Marine için' },
      { ad: 'bal', miktar: 1, birim: 'çay kaşığı', grup: 'Marine için' },
      { ad: 'zencefil', miktar: 1, birim: 'çay kaşığı', not: 'taze rendelenmiş', grup: 'Marine için' },
      { ad: 'susam', miktar: 1, birim: 'yemek kaşığı', grup: 'Marine için', not: 'kavrulmuş' },
      { ad: 'avokado', miktar: 1, birim: 'adet', not: 'dilimlenmiş' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', not: 'ince dilimlenmiş' },
      { ad: 'havuç', miktar: 1, birim: 'adet', not: 'jülyen' },
      { ad: 'kırmızı lahana', miktar: 1, birim: 'su bardağı', not: 'ince kıyılmış' },
      { ad: 'taze soğan', miktar: 2, birim: 'dal', not: 'halka doğranmış' },
      { ad: 'mayonez', miktar: 2, birim: 'yemek kaşığı', grup: 'Acı mayonez için' },
      { ad: 'acı sos', miktar: 1, birim: 'tatlı kaşığı', grup: 'Acı mayonez için', not: 'sriracha tipi' },
    ],
    adimlar: [
      {
        baslik: 'Pirinci pişir',
        aciklama:
          'Pirinci suyu berraklaşana kadar yıka. Ölçülü suyla kapaklı tencerede kaynat, en kısık ateşte suyunu çekene kadar pişir ve 10 dakika demlendir.',
        sureSn: 900,
      },
      {
        baslik: 'Pirinci sirkele',
        aciklama:
          'Sirke, şeker ve tuzu şeker eriyene kadar karıştır. Sıcak pirince dökeceğin bu karışımı spatulayla keserek yedir ve oda sıcaklığına soğut.',
      },
      {
        baslik: 'Somonu marine et',
        aciklama:
          'Soya sosu, bal ve zencefili karıştır. Küp somonu bu sosla harmanlayıp buzdolabında beklet.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Acı mayonezi karıştır',
        aciklama: 'Mayonezi acı sosla karıştır; daha akışkan istersen birkaç damla limon ekle.',
      },
      {
        baslik: 'Kaseleri kur',
        aciklama:
          'Pirinci iki kaseye paylaştır. Üzerine somonu, avokadoyu, salatalığı, havucu ve lahanayı dilim dilim yan yana diz.',
      },
      {
        baslik: 'Süsle ve servis et',
        aciklama: 'Susam ve taze soğan serp, acı mayonezi ince ince gezdirip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Çiğ tüketeceğin somonun mutlaka suşilik etiketli olsun. Çiğ istemiyorsan küpleri kızgın tavada 1 dakika mühürle; tadı yine harika olur.',
  },
  {
    id: 'uskumru-dolmasi',
    baslik: 'Uskumru Dolması',
    altBaslik: 'Derisi bütün kalan uskumru, fıstıklı kuş üzümlü harçla dolup kızarır; İstanbul klasiği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['osmanli', 'misafir'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 60,
    pisirmeDk: 30,
    zorluk: 'zor',
    kaloriPerPorsiyon: 540,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    mevsimAylari: [10, 11, 12, 1],
    malzemeler: [
      { ad: 'uskumru', miktar: 4, birim: 'adet', not: 'iri, taze, karnı kesilmemiş' },
      { ad: 'soğan', miktar: 3, birim: 'adet', grup: 'İç harcı için', not: 'ince kıyılmış' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı', grup: 'İç harcı için' },
      { ad: 'çam fıstığı', miktar: 2, birim: 'yemek kaşığı', grup: 'İç harcı için' },
      { ad: 'kuş üzümü', miktar: 2, birim: 'yemek kaşığı', grup: 'İç harcı için', not: 'ılık suda ıslatılmış' },
      { ad: 'ceviz içi', miktar: 0.25, birim: 'su bardağı', grup: 'İç harcı için', not: 'iri çekilmiş' },
      { ad: 'tarçın', miktar: 0.5, birim: 'çay kaşığı', grup: 'İç harcı için' },
      { ad: 'yenibahar', miktar: 0.5, birim: 'çay kaşığı', grup: 'İç harcı için' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı', grup: 'İç harcı için' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'İç harcı için' },
      { ad: 'dereotu', miktar: 0.5, birim: 'demet', grup: 'İç harcı için', not: 'ince kıyılmış' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', grup: 'İç harcı için', not: 'ince kıyılmış' },
      { ad: 'un', miktar: 0.5, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Kaplama için' },
      { ad: 'galeta unu', miktar: 1, birim: 'su bardağı', grup: 'Kaplama için' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'su bardağı', not: 'kızartmalık' },
    ],
    adimlar: [
      {
        baslik: 'Balığı yumuşat',
        aciklama:
          'Uskumruların solungaçlarını çekip çıkar, karnını kesme. Balığı tahtada hafifçe yuvarlayıp elinle bastırarak etini deriden gevşet.',
      },
      {
        baslik: 'Kılçığı ve eti çıkar',
        aciklama:
          'Kuyruğun hemen üstünden orta kılçığı içeriden kır. Kafayı tutarak kılçığı çek, ardından eti kafa açıklığından sıkarak dışarı al; derisi bütün kalsın. Etin kılçıklarını ayıkla.',
      },
      {
        baslik: 'Soğanı kavur',
        aciklama:
          'Zeytinyağında soğanı pembeleşene kadar kavur, çam fıstığını ekleyip birlikte rengi dönene dek çevir.',
        sureSn: 600,
      },
      {
        baslik: 'İç harcı pişir',
        aciklama:
          'Ayıkladığın balık etini, kuş üzümü, ceviz, tarçın, yenibahar, karabiber ve tuzu ekle. Et beyazlayıp dağılana kadar pişir, ocaktan alıp yeşillikleri karıştır ve ılıt.',
        sureSn: 300,
      },
      {
        baslik: 'Derileri doldur',
        aciklama:
          'Harcı kafa açıklığından derinin içine kaşıkla doldur ve balığın şeklini elle düzelt; fazla sıkıştırma, derisi yırtılır.',
      },
      {
        baslik: 'Kaplayıp kızart',
        aciklama:
          'Dolmaları sırayla una, çırpılmış yumurtaya ve galeta ununa bula. Orta ısıdaki yağda her yüzünü 3-4 dakika, kabuk koyu altın rengi olana kadar kızart.',
        sureSn: 480,
      },
      {
        baslik: 'Dilimleyip servis et',
        aciklama: 'Kâğıt havluda süzdür, biraz ılınınca keskin bıçakla 2 cm\'lik dilimler halinde kesip limonla servis et.',
      },
    ],
    pufNoktasi:
      'Deriyi bütün çıkarmak için uskumrunun buz gibi soğuk ve çok taze olması gerekir. İlk denemede balıkçıdan karnını kesmeden temizlemesini iste.',
  },
  {
    id: 'balik-pilaki',
    baslik: 'Balık Pilakisi',
    altBaslik: 'Zeytinyağında havuç, kereviz ve patatesle pişen levrek; soğuk yenen meyhane yemeği',
    kategori: 'ana-yemek',
    koleksiyonlar: ['tek-tencere'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'levrek', miktar: 600, birim: 'g', not: 'fileto, iri parçalar (palamut da olur)' },
      { ad: 'patates', miktar: 2, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'havuç', miktar: 2, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'kereviz', miktar: 0.5, birim: 'adet', not: 'küçük, küp doğranmış' },
      { ad: 'soğan', miktar: 1, birim: 'adet', not: 'yarım ay doğranmış' },
      { ad: 'sarımsak', miktar: 5, birim: 'diş', not: 'ikiye bölünmüş' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'rendelenmiş' },
      { ad: 'zeytinyağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'toz şeker', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1.5, birim: 'çay kaşığı' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', not: 'sıcak' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'yarısı suyu, yarısı dilim' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
    ],
    adimlar: [
      {
        baslik: 'Soğan ve sarımsağı çevir',
        aciklama:
          'Zeytinyağını geniş, kalın tabanlı tencerede ısıt. Soğan ve sarımsağı renk almadan yumuşayana kadar çevir.',
        sureSn: 300,
      },
      {
        baslik: 'Kök sebzeleri pişir',
        aciklama:
          'Havuç, kereviz ve patatesi ekleyip 3-4 dakika çevir. Domates, şeker, tuzun yarısı ve sıcak suyu ekle; kapağı kapalı sebzeler yumuşayana kadar pişir.',
        sureSn: 1200,
      },
      {
        baslik: 'Balığı sebzelere yerleştir',
        aciklama:
          'Balık parçalarını kalan tuzla tuzlayıp sebzelerin üzerine tek kat diz, aralarına limon dilimleri koy. Tencereyi sallayarak sosu balığın altına geçir.',
      },
      {
        baslik: 'Kısık ateşte pişir',
        aciklama:
          'Kapağı kapatıp kısık ateşte balık beyazlayıp kolayca ayrılana kadar pişir; karıştırma, sadece tencereyi salla.',
        sureSn: 600,
      },
      {
        baslik: 'Soğumaya bırak',
        aciklama:
          'Limon suyunu gezdirip ocaktan al. Tencerede oda sıcaklığına soğut, maydanoz serperek servis et.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Pilaki ertesi gün daha lezzetlidir; balığı sebzeler tamamen yumuşadıktan sonra ekle ki dağılmasın, servis tabağına geniş spatulayla aktar.',
  },
  {
    id: 'fish-and-chips',
    baslik: 'Fish and Chips',
    altBaslik: 'İngiliz klasiği: maden sulu çıtır hamurda balık, kalın kesim patates ve tartar sos',
    kategori: 'ana-yemek',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🐟',
    porsiyon: 4,
    hazirlikDk: 25,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 720,
    beslenmeEtiketleri: ['laktozsuz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'levrek', miktar: 600, birim: 'g', not: 'kalın fileto, derisiz (mezgit ya da morina da olur)' },
      { ad: 'patates', miktar: 4, birim: 'adet', not: 'iri, kalın çubuk kesilmiş' },
      { ad: 'un', miktar: 1.25, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'nişasta', miktar: 2, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'maden suyu', miktar: 1.25, birim: 'su bardağı', grup: 'Hamuru için', not: 'buz gibi soğuk' },
      { ad: 'tuz', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', not: 'kızartmalık' },
      { ad: 'mayonez', miktar: 4, birim: 'yemek kaşığı', grup: 'Tartar sos için' },
      { ad: 'kornişon turşu', miktar: 3, birim: 'adet', grup: 'Tartar sos için', not: 'ince kıyılmış' },
      { ad: 'maydanoz', miktar: 2, birim: 'dal', grup: 'Tartar sos için', not: 'ince kıyılmış' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'yarısı sos için, yarısı servis' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', not: 'servis için' },
    ],
    adimlar: [
      {
        baslik: 'Patatesleri ıslat',
        aciklama:
          'Kesilen patatesleri soğuk suda beklet, nişastasını bıraksın. Süzüp temiz bir bezle iyice kurula.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Tartar sosu hazırla',
        aciklama:
          'Mayonez, kornişon, maydanoz ve yarım limonun suyunu karıştırıp buzdolabına koy.',
      },
      {
        baslik: 'Patatesleri ön kızart',
        aciklama:
          'Yağı 150 °C\'ye ısıt. Patatesleri renk almadan yumuşayana kadar kızart, çıkarıp süzgeçte beklet.',
        sureSn: 420,
      },
      {
        baslik: 'Hamuru çırp',
        aciklama:
          'Un, nişasta, kabartma tozu ve tuzun yarısını karıştır. Soğuk maden suyunu ekleyip kısa sürede çırp; hamur krema kıvamında olsun.',
      },
      {
        baslik: 'Balığı kızart',
        aciklama:
          'Yağı 180 °C\'ye çıkar. Kurulanmış filetoları kalan tuzla tuzla, ince una bulayıp hamura batır. Yağa kendinden uzağa doğru yavaşça bırak, kabuk koyu altın rengi olana dek kızart.',
        sureSn: 360,
      },
      {
        baslik: 'Patatesleri çıtırlaştır',
        aciklama:
          'Aynı sıcak yağda patatesleri ikinci kez, kızarıp çıtırlaşana kadar kızart. Tuzla ve balıkla birlikte, üzerine birkaç damla sirke, yanında tartar sos ve limonla servis et.',
        sureSn: 180,
      },
    ],
    pufNoktasi:
      'Biranın yaptığı işi buz gibi maden suyu yapar: içindeki gaz hamuru kabartır, soğukluğu kabuğu hafif ve çıtır bırakır. Hamuru kızartmadan hemen önce hazırla.',
  },
  // ————————————————————————————————— SALATALAR & MEZELER
  {
    id: 'ahtapot-salatasi',
    baslik: 'Ahtapot Salatası',
    altBaslik: 'Lokum gibi haşlanmış ahtapot, kırmızı soğan ve biberle zeytinyağlı limonlu meze',
    kategori: 'salata',
    koleksiyonlar: ['misafir', 'fit'],
    emoji: '🐙',
    porsiyon: 4,
    hazirlikDk: 20,
    pisirmeDk: 60,
    zorluk: 'orta',
    kaloriPerPorsiyon: 240,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'ahtapot', miktar: 1, birim: 'kg', not: 'temizlenmiş, tercihen dondurulup çözülmüş' },
      { ad: 'kırmızı soğan', miktar: 1, birim: 'adet', not: 'ince piyazlık' },
      { ad: 'kırmızı biber', miktar: 1, birim: 'adet', not: 'ince şerit' },
      { ad: 'sivri biber', miktar: 2, birim: 'adet', not: 'halka doğranmış' },
      { ad: 'maydanoz', miktar: 1, birim: 'demet', not: 'kıyılmış' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', not: 'ezilmiş' },
      { ad: 'zeytinyağı', miktar: 5, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'sirke', miktar: 1, birim: 'yemek kaşığı', not: 'üzüm sirkesi' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'karabiber', miktar: 0.5, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Kollarını kıvır',
        aciklama:
          'Suyu tencerede kaynat. Ahtapotu kafasından tutup kaynar suya 3 kez daldırıp çıkar; kolları güzelce kıvrılacak.',
      },
      {
        baslik: 'Ahtapotu haşla',
        aciklama:
          'Ahtapotu suya bırak, tuz koymadan kısık ateşte haşla. Varsa bir defne yaprağı ekleyebilirsin. Kolun en kalın yerine kürdan kolayca giriyorsa olmuştur.',
        sureSn: 3000,
      },
      {
        baslik: 'Suyunda ılıt',
        aciklama: 'Ocağı kapat, ahtapotu kendi suyunda ılımaya bırak; böylece eti daha yumuşak kalır.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sosu çırp',
        aciklama: 'Zeytinyağı, limon suyu, sirke, sarımsak, tuz ve karabiberi çırparak emülsiyon hale getir.',
      },
      {
        baslik: 'Doğra ve karıştır',
        aciklama:
          'Ahtapotun kollarını 1 cm\'lik dilimlere kes. Soğan, biberler ve maydanozla birleştirip sosu dök, karıştır.',
      },
      {
        baslik: 'Dinlendir',
        aciklama: 'Salatayı buzdolabında beklet, servis öncesi bir kez daha karıştır.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Ahtapotu önceden dondurmak liflerini kırar ve haşlayınca daha yumuşak olur. Tuzu haşlarken değil, salatada ekle; tuz eti sertleştirir.',
  },
  {
    id: 'kalamar-salatasi',
    baslik: 'Kalamar Salatası',
    altBaslik: 'Kısa sürede haşlanan kalamar, domates, salatalık ve zeytinle ferah limonlu meze',
    kategori: 'salata',
    koleksiyonlar: ['fit', 'misafir'],
    emoji: '🦑',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 5,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 210,
    beslenmeEtiketleri: ['glutensiz', 'laktozsuz', 'diyabetik-dostu'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'kalamar', miktar: 500, birim: 'g', not: 'temizlenmiş, halka doğranmış' },
      { ad: 'domates', miktar: 2, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'salatalık', miktar: 1, birim: 'adet', not: 'küp doğranmış' },
      { ad: 'kırmızı soğan', miktar: 0.5, birim: 'adet', not: 'ince doğranmış' },
      { ad: 'zeytin', miktar: 10, birim: 'adet', not: 'siyah, çekirdeksiz' },
      { ad: 'maydanoz', miktar: 0.5, birim: 'demet', not: 'kıyılmış' },
      { ad: 'dereotu', miktar: 0.25, birim: 'demet', not: 'kıyılmış' },
      { ad: 'zeytinyağı', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'limon', miktar: 1, birim: 'adet', not: 'suyu' },
      { ad: 'sarımsak', miktar: 1, birim: 'diş', not: 'ezilmiş' },
      { ad: 'pul biber', miktar: 0.5, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Kalamarı kısa haşla',
        aciklama:
          'Tuzlu suyu kaynat, kalamar halkalarını at ve beyazlayıp kıvrılır kıvrılmaz süzgece al. Bu süre 90 saniyeyi geçmemeli.',
        sureSn: 90,
      },
      {
        baslik: 'Soğuk suya al',
        aciklama: 'Kalamarı hemen buzlu suya daldır, pişmesi dursun. Süzüp kâğıt havluyla kurula.',
      },
      {
        baslik: 'Sosu hazırla',
        aciklama: 'Zeytinyağı, limon suyu, sarımsak, pul biber ve tuzu bir kasede çırp.',
      },
      {
        baslik: 'Salatayı birleştir',
        aciklama:
          'Kalamarı domates, salatalık, soğan, zeytin ve yeşilliklerle karıştır. Sosu döküp harmanla, 10 dakika dinlendirip servis et.',
      },
    ],
    pufNoktasi:
      'Kalamar ya çok kısa ya çok uzun pişer: 2 dakikadan fazla haşlarsan sertleşir, o noktayı geçtiysen yumuşaması için en az 30 dakika kısık ateşte pişirmen gerekir.',
  },
];

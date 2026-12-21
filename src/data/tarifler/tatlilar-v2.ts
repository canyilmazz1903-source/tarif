import type { Tarif } from '@/types/tarif';

// v2 tatlı genişletmesi — katalogda eksik kalan klasik Türk tatlıları (kandil simidi, lor tatlısı,
// saray sarması), pastane ve ev klasikleri (doğum günü pastası, kuru pasta, bisküvili pasta) ile
// sosyal medyada merak edilen dünya tatlıları (mochi, pavlova, churros, Japon cheesecake).
export const TATLILAR_V2: Tarif[] = [
  // ————————————————————————————————— KLASİK TÜRK TATLILARI
  {
    id: 'kandil-simidi',
    baslik: 'Kandil Simidi',
    altBaslik: 'Mahlep kokulu, susamlı, hafif tatlı; kandil gecelerinin komşulara dağıtılan simidi',
    kategori: 'tatli',
    koleksiyonlar: ['101'],
    emoji: '🥯',
    porsiyon: 20,
    hazirlikDk: 30,
    pisirmeDk: 22,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 150,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 3.5, birim: 'su bardağı' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı', not: 'ılık' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', not: 'eritilmiş' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', not: 'beyazı hamura, sarısı üstüne' },
      { ad: 'toz şeker', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'instant maya', miktar: 10, birim: 'g' },
      { ad: 'mahlep', miktar: 1, birim: 'tatlı kaşığı', not: 'taze çekilmiş' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'susam', miktar: 0.5, birim: 'su bardağı', not: 'üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Mayayı uyandır',
        aciklama:
          'Ilık sütü, şekeri ve instant mayayı bir kapta karıştır. Yüzeyi hafifçe köpürene kadar 5 dakika beklet.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Ayçiçek yağını, eritilmiş tereyağını, yumurta beyazını, tuzu ve mahlebi ekle. Unu azar azar katıp kulak memesi yumuşaklığında, ele yapışmayan bir hamur yoğur.',
      },
      {
        baslik: 'Hamuru dinlendir',
        aciklama: 'Kabın üzerini örtüp hamuru ılık bir yerde 30 dakika dinlendir; hafifçe kabarması yeterli.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Halka şekli ver',
        aciklama:
          'Ceviz büyüklüğünde parçalar kopar, her birini 15 cm uzunluğunda kalem gibi yuvarla ve uçlarını birleştirerek halka yap. Yağlı kâğıt serili tepsiye aralıklı diz.',
      },
      {
        baslik: 'Yumurta sür, susama bula',
        aciklama:
          'Yumurta sarısını bir kaşık suyla çırp, simitlerin üzerine fırçayla sür. Üst yüzlerini susam dolu tabağa bastırıp yeniden tepsiye yerleştir.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden ısıtılmış 180 °C fırında üstleri altın rengi alana kadar pişir.',
        sureSn: 1320,
      },
    ],
    pufNoktasi:
      'Mahlebi hazır toz almak yerine tane alıp kullanmadan hemen önce havanda dövmek kokuyu ikiye katlar; susamı da hafif kavurursan simit pastane gibi kokar.',
  },
  {
    id: 'halka-tatlisi',
    baslik: 'Halka Tatlısı',
    altBaslik: 'Panayır tezgâhlarının çıtır kabuklu, içi şerbet dolu tırtıklı halkası',
    kategori: 'tatli',
    koleksiyonlar: ['sokak-lezzeti'],
    emoji: '🍩',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 390,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'toz şeker', miktar: 3, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'Şerbeti için', not: 'suyu' },
      { ad: 'su', miktar: 1.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Hamuru için' },
      { ad: 'un', miktar: 2, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'irmik', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', grup: 'Hamuru için', not: 'oda sıcaklığında' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', grup: 'Kızartmak için' },
    ],
    adimlar: [
      {
        baslik: 'Şerbeti kaynat ve soğut',
        aciklama:
          'Şekerle suyu kaynat, 10 dakika kaynadıktan sonra limon suyunu ekleyip ocaktan al. Tatlıyı atacağın sırada tamamen soğumuş olmalı.',
        sureSn: 600,
      },
      {
        baslik: 'Hamuru ocakta pişir',
        aciklama:
          'Suyu, tereyağını ve tuzu kaynat. Ateşi kıs, unu tek seferde ekleyip hamur tencerenin kenarından ayrılana kadar hızlıca karıştır.',
        sureSn: 180,
      },
      {
        baslik: 'Yumurtaları tek tek kat',
        aciklama:
          'Hamuru geniş bir kaba alıp elin yanmayacak kadar ılıt. İrmik ve nişastayı ekle, yumurtaları birer birer katarak her seferinde parlak bir kıvam alana kadar yoğur.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Halkaları sık',
        aciklama:
          'Hamuru yıldız uçlu sıkma torbasına doldur. Avuç içi büyüklüğünde yağlı kâğıt kareler üzerine 8-9 cm çapında halkalar sık.',
      },
      {
        baslik: 'Ilık yağda yavaş kızart',
        aciklama:
          'Yağı ılık ısıya getir (yaklaşık 150 °C), halkaları kâğıtlarıyla birlikte yağa bırak; kâğıt kendiliğinden ayrılınca çıkar. Kısık-orta ateşte iki yüzü koyu altın rengi olana kadar çevirerek kızart.',
        sureSn: 480,
      },
      {
        baslik: 'Soğuk şerbete at',
        aciklama:
          'Kızaran halkaları süzüp sıcakken soğuk şerbete bırak, 3-4 dakika şerbeti çekmesini bekle ve servis tabağına al.',
        sureSn: 210,
      },
    ],
    pufNoktasi:
      'Yağ fazla sıcaksa halkanın dışı hemen kızarır, içi hamur kalır ve şerbeti çekmez. Yağa ilk attığında halka birkaç saniye dipte kalıp yavaşça yüzeye çıkıyorsa ısı doğru demektir.',
  },
  {
    id: 'saray-sarmasi',
    baslik: 'Saray Sarması',
    altBaslik: 'Büzgülü yufka katlarının içinde bol Antep fıstığı; saray mutfağından şerbetli zarafet',
    kategori: 'tatli',
    koleksiyonlar: ['osmanli', 'osmanli-saray', 'misafir'],
    emoji: '🥮',
    porsiyon: 12,
    hazirlikDk: 40,
    pisirmeDk: 45,
    zorluk: 'orta',
    kaloriPerPorsiyon: 410,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'toz şeker', miktar: 2.5, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'su', miktar: 2, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'Şerbeti için', not: 'suyu' },
      { ad: 'yufka', miktar: 3, birim: 'adet', not: 'baklavalık ince yufka da olur' },
      { ad: 'antep fıstığı', miktar: 250, birim: 'g', not: 'iri çekilmiş' },
      { ad: 'tereyağı', miktar: 200, birim: 'g', not: 'eritilmiş' },
    ],
    adimlar: [
      {
        baslik: 'Şerbeti hazırla',
        aciklama:
          'Şekerle suyu kaynat, 12 dakika kısık ateşte kaynattıktan sonra limon suyunu ekle. Ocaktan alıp tamamen soğumaya bırak.',
        sureSn: 720,
      },
      {
        baslik: 'Yufkaları dörde kes',
        aciklama:
          'Her yufkayı dört eşit üçgene kes. Üçgenlerin her birine fırçayla eritilmiş tereyağı sür; geniş kenarına iki parmak eninde fıstık serp.',
      },
      {
        baslik: 'Oklavaya sar ve büzgüle',
        aciklama:
          'Yufkayı fıstıklı kenarından ince bir oklavanın etrafına sıkıca sar. İki ucundan ortaya doğru iterek yufkayı oklavanın üzerinde büzgüle, sonra oklavayı nazikçe çek.',
      },
      {
        baslik: 'Kesip tepsiye diz',
        aciklama:
          'Büzgülü ruloları yağlanmış tepsiye yan yana sıkıca diz ve 4-5 cm uzunluğunda parçalara kes. Kalan tereyağının hepsini üzerlerine kaşıkla gezdir.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Önceden ısıtılmış 170 °C fırının orta rafında, üstü ve altı koyu altın rengi olana kadar pişir.',
        sureSn: 2700,
      },
      {
        baslik: 'Şerbetle ve dinlendir',
        aciklama:
          'Fırından çıkan sıcak tatlının üzerine soğuk şerbeti kepçeyle yavaşça dök. Şerbeti tamamen çekene kadar en az 2 saat oda sıcaklığında beklet, üzerine biraz toz fıstık serpip servis et.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Büzgüyü oklavanın üzerinde fazla sıkıştırma; katlar arasında hava kalırsa tatlı fırında çıtırlaşır, şerbeti katlara eşit dağıtır.',
  },
  {
    id: 'soguk-baklava',
    baslik: 'Soğuk Baklava',
    altBaslik: 'Şerbet yerine soğuk tatlı sütle ıslanan, kakaolu, sosyal medyanın yeni gözdesi',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli', 'misafir'],
    emoji: '🥛',
    porsiyon: 12,
    hazirlikDk: 40,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 380,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yufka', miktar: 500, birim: 'g', not: 'baklavalık, yaklaşık 20 kat' },
      { ad: 'tereyağı', miktar: 200, birim: 'g', not: 'eritilmiş' },
      { ad: 'ceviz içi', miktar: 1.5, birim: 'su bardağı', not: 'iri çekilmiş' },
      { ad: 'süt', miktar: 1, birim: 'lt', grup: 'Sütlü şerbeti için', not: 'soğuk' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı', grup: 'Sütlü şerbeti için' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'Sütlü şerbeti için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Sütlü şerbeti için' },
      { ad: 'kakao', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Yufkaları yağlayarak diz',
        aciklama:
          'Tepsiyi yağla. Yufkaların yarısını, her katı fırçayla tereyağlayarak üst üste ser. Cevizi eşit şekilde yay, kalan yufkaları da aynı şekilde yağlayarak üzerine diz.',
      },
      {
        baslik: 'Dilimle ve yağı gezdir',
        aciklama:
          'Keskin bir bıçakla kare ya da baklava dilimi şeklinde tabana kadar kes. Kalan tereyağını dilimlerin aralarına kaşıkla gezdir.',
      },
      {
        baslik: 'Altın rengine kadar pişir',
        aciklama: 'Önceden ısıtılmış 180 °C fırında üstü iyice kızarıp katlar çıtırlaşana kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Baklavayı ılıt',
        aciklama:
          'Tepsiyi fırından alıp oda sıcaklığına inene kadar beklet. Sıcak baklavaya süt dökersen katlar hamurlaşır.',
        sureSn: 2700,
        beklemeAdimi: true,
      },
      {
        baslik: 'Sütlü şerbeti hazırla',
        aciklama:
          'Soğuk sütü, şekeri, kremayı ve vanilini şeker eriyene kadar çırp. Ocağa koymana gerek yok; şerbet soğuk kalmalı.',
      },
      {
        baslik: 'Sütü dök, soğut',
        aciklama:
          'Sütlü şerbeti baklavanın üzerine yavaşça ve eşit şekilde dök. Tepsiyi buzdolabına koyup sütü çekmesi için en az 4 saat beklet.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kakao serpip servis et',
        aciklama: 'Servisten hemen önce üzerine ince süzgeçten kakao ele. Soğuk olarak servis et.',
      },
    ],
    pufNoktasi:
      'Sütü baklava tamamen soğuduktan sonra dök: ılık yufka sütü hızla emip lapalaşır, oda sıcaklığındaki katlar ise sütü yavaş çekip hem yumuşak hem diri kalır.',
  },
  {
    id: 'lor-tatlisi',
    baslik: 'Lor Tatlısı',
    altBaslik: 'Ege mutfağının lorla yoğrulan, yumuşacık dokulu hafif şerbetli tatlısı',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🍯',
    porsiyon: 10,
    hazirlikDk: 25,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 360,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'toz şeker', miktar: 2.5, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'su', miktar: 3, birim: 'su bardağı', grup: 'Şerbeti için' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', grup: 'Şerbeti için', not: 'suyu' },
      { ad: 'lor peyniri', miktar: 250, birim: 'g', grup: 'Hamuru için', not: 'tuzsuz' },
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 100, birim: 'g', grup: 'Hamuru için', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'irmik', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'un', miktar: 2, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
    ],
    adimlar: [
      {
        baslik: 'Şerbeti kaynat ve ılıt',
        aciklama:
          'Şekerle suyu kaynat, 10 dakika kaynadıktan sonra limon suyunu ekle. Ocaktan alıp ılımaya bırak.',
        sureSn: 600,
      },
      {
        baslik: 'Loru ezip karıştır',
        aciklama:
          'Loru çatalla iyice ez. Yumurtaları, yumuşak tereyağını ve şekeri ekleyip pürüzsüz olana kadar karıştır.',
      },
      {
        baslik: 'Kuru malzemeyi ekle',
        aciklama:
          'İrmiği, vanilini ve kabartma tozunu ekle. Unu azar azar katarak ele yapışmayan yumuşak bir hamur elde et; fazla yoğurma.',
      },
      {
        baslik: 'Şekil ver',
        aciklama:
          'Ceviz büyüklüğünde parçalar alıp yuvarla, yağlanmış tepsiye aralıklı diz. Ortalarını hafifçe çatalla bastırıp desen ver.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama: 'Önceden ısıtılmış 180 °C fırında üstleri pembeleşip altları kızarana kadar pişir.',
        sureSn: 1800,
      },
      {
        baslik: 'Ilık şerbeti dök',
        aciklama:
          'Fırından çıkan sıcak tatlıların üzerine ılık şerbeti dök. Şerbeti çekmesi için en az 1 saat beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Lor sulu ise hamura katmadan önce bir tülbente alıp sık; fazla su hamurun daha çok un istemesine ve tatlının sertleşmesine yol açar.',
  },
  {
    id: 'dondurmali-irmik-helvasi',
    baslik: 'Dondurmalı İrmik Helvası',
    altBaslik: 'Kalıpta sıcacık sütlü helva, üstünde eriyen kaymaklı dondurma ve fıstık',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🍨',
    porsiyon: 6,
    hazirlikDk: 5,
    pisirmeDk: 30,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 560,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'irmik', miktar: 2, birim: 'su bardağı' },
      { ad: 'tereyağı', miktar: 125, birim: 'g' },
      { ad: 'çam fıstığı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'süt', miktar: 2, birim: 'su bardağı' },
      { ad: 'su', miktar: 1, birim: 'su bardağı' },
      { ad: 'toz şeker', miktar: 1.5, birim: 'su bardağı' },
      { ad: 'vanilyalı dondurma', miktar: 6, birim: 'adet', not: 'top; kaymaklı da olur' },
      { ad: 'antep fıstığı', miktar: 2, birim: 'yemek kaşığı', not: 'toz, üzeri için' },
      { ad: 'tarçın', miktar: 1, birim: 'tutam', not: 'isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Şerbeti ısıt',
        aciklama:
          'Sütü, suyu ve şekeri bir tencerede şeker eriyene kadar ısıt; kaynatmana gerek yok, sıcak tutman yeterli.',
        sureSn: 300,
      },
      {
        baslik: 'İrmiği kavur',
        aciklama:
          'Tereyağını geniş bir tencerede erit, irmik ve çam fıstığını ekle. Kısık-orta ateşte sürekli karıştırarak irmik açık kahve rengini alıp güzel kokana kadar kavur.',
        sureSn: 1200,
      },
      {
        baslik: 'Sütlü şerbeti ekle',
        aciklama:
          'Sıcak şerbeti dikkatle (sıçrar) kavrulmuş irmiğe dök. Ateşi kısıp irmik sıvıyı çekene kadar karıştır.',
        sureSn: 180,
      },
      {
        baslik: 'Demlendir',
        aciklama:
          'Ocağı kapat, tencerenin ağzına kâğıt havlu koyup kapağı kapat. Helvayı 10 dakika demlendir.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kalıpla ve dondurmayla sun',
        aciklama:
          'Bir çay fincanını ıslatıp helvayla doldur, bastırıp tabağa ters çevir. Sıcak helvanın üstüne bir top dondurma koy, toz fıstık ve bir tutam tarçın serpip hemen servis et.',
      },
    ],
    pufNoktasi:
      'Helvayı demlendikten sonra 5 dakika daha ılıt; çok sıcakken dondurma saniyeler içinde erir, ılık helva ise sıcak-soğuk kontrastını tabağa kadar korur.',
  },
  // ————————————————————————————————— EV & PASTANE KLASİKLERİ
  {
    id: 'elmali-kurabiye',
    baslik: 'Elmalı Kurabiye',
    altBaslik: 'Ağızda dağılan hamurun içinde tarçınlı elma; pudra şekerli hilal klasiği',
    kategori: 'tatli',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🍎',
    porsiyon: 24,
    hazirlikDk: 40,
    pisirmeDk: 25,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 170,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'elma', miktar: 3, birim: 'adet', grup: 'İçi için', not: 'ekşimsi, rendelenmiş' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'tarçın', miktar: 1, birim: 'tatlı kaşığı', grup: 'İçi için' },
      { ad: 'ceviz içi', miktar: 0.5, birim: 'su bardağı', grup: 'İçi için', not: 'iri çekilmiş' },
      { ad: 'tereyağı', miktar: 125, birim: 'g', grup: 'Hamuru için', not: 'oda sıcaklığında' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'çay bardağı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için', not: 'beyazı hamura, sarısı üstüne' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'un', miktar: 4, birim: 'su bardağı', grup: 'Hamuru için', not: 'aldığı kadar' },
      { ad: 'pudra şekeri', miktar: 0.5, birim: 'su bardağı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Elmalı içi pişir',
        aciklama:
          'Rendelenmiş elmayı suyuyla birlikte tavaya al, şekeri ekleyip suyunu tamamen çekene kadar pişir. Ocaktan alınca tarçın ve cevizi kat, soğumaya bırak.',
        sureSn: 600,
      },
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Tereyağı, sıvı yağ, şeker, yumurta beyazı ve vanilini karıştır. Kabartma tozunu ve unu azar azar ekleyerek ele yapışmayan, yumuşak bir hamur yoğur.',
      },
      {
        baslik: 'Hamuru aç ve dilimle',
        aciklama:
          'Hamuru dört parçaya böl. Her parçayı unlu tezgâhta tabak büyüklüğünde yuvarlak aç, pizza dilimi gibi 8 üçgene kes.',
      },
      {
        baslik: 'Doldurup sar',
        aciklama:
          'Her üçgenin geniş kenarına bir tatlı kaşığı iç koy, geniş kenardan sivri uca doğru sar ve uçlarını hafifçe kıvırarak hilal şekli ver.',
      },
      {
        baslik: 'Yumurta sarısı sür, pişir',
        aciklama:
          'Kurabiyeleri yağlı kâğıt serili tepsiye diz, üzerlerine yumurta sarısı sür. 180 °C fırında altları hafif kızarana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Pudra şekerine bula',
        aciklama: 'Kurabiyeler ılıyınca pudra şekerine bulayarak servis tabağına diz.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'İçin suyunu sonuna kadar çektir; nemli harç fırında hamuru içten yumuşatır ve kurabiyeler sarıldığı yerden açılır.',
  },
  {
    id: 'cikolatali-dogum-gunu-pastasi',
    baslik: 'Çikolatalı Doğum Günü Pastası',
    altBaslik: 'Kakaolu pandispanya, muzlu krem şanti ve parlak ganaj; mumlara hazır ev pastası',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🎂',
    porsiyon: 12,
    hazirlikDk: 45,
    pisirmeDk: 35,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 4, birim: 'adet', grup: 'Keki için', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'un', miktar: 2, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'kakao', miktar: 0.5, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket', grup: 'Keki için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Keki için' },
      { ad: 'süt', miktar: 1.5, birim: 'su bardağı', grup: 'Islatmak için', not: 'ılık' },
      { ad: 'krem şanti (toz)', miktar: 2, birim: 'paket', grup: 'Kreması için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Kreması için', not: 'çok soğuk' },
      { ad: 'muz', miktar: 2, birim: 'adet', grup: 'Kreması için', not: 'dilimlenmiş' },
      { ad: 'çikolata (bitter)', miktar: 150, birim: 'g', grup: 'Ganaj için' },
      { ad: 'krema', miktar: 150, birim: 'ml', grup: 'Ganaj için' },
    ],
    adimlar: [
      {
        baslik: 'Yumurta ve şekeri çırp',
        aciklama:
          'Yumurtaları ve şekeri mikserle rengi açılıp hacmi iki katına çıkana kadar en az 5 dakika çırp. Ardından süt ve yağı ekleyip kısa bir süre karıştır.',
        sureSn: 300,
      },
      {
        baslik: 'Kuru malzemeyi ele',
        aciklama:
          'Un, kakao, kabartma tozu ve vanilini birlikte eleyerek ekle. Spatulayla alttan üste doğru, un görünmeyecek kadar karıştır.',
      },
      {
        baslik: 'Keki pişir',
        aciklama:
          'Tabanına yağlı kâğıt serilmiş 26 cm kelepçeli kalıba dök. 170 °C fırında kürdan kuru çıkana kadar pişir, kalıpta tamamen soğut.',
        sureSn: 2100,
      },
      {
        baslik: 'Kremayı çırp',
        aciklama:
          'Krem şantiyi çok soğuk sütle mikserde sertleşene kadar çırp. Ganaj için kremayı ısıtıp kaynamadan ocaktan al, doğranmış çikolatanın üzerine dök, 2 dakika bekleyip parlayana kadar karıştır.',
        sureSn: 240,
      },
      {
        baslik: 'Keki böl ve ıslat',
        aciklama:
          'Soğuyan keki uzun bir bıçakla yatay olarak ikiye böl. Alt katı ılık sütün yarısıyla kaşık kaşık ıslat.',
      },
      {
        baslik: 'Katları birleştir',
        aciklama:
          'Alt kata kremanın üçte birini sür, muz dilimlerini diz. Üst katı kapatıp kalan sütle ıslat; kalan kremayla pastanın üstünü ve yanlarını düzgünce kapla.',
      },
      {
        baslik: 'Ganajı akıt, soğut',
        aciklama:
          'Ilınmış ganajı pastanın ortasına dök, kenarlara doğru yayıp yanlardan damlamasına izin ver. Buzdolabında en az 4 saat dinlendirip dilimle.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Ganajı pastaya dökmeden önce parmak değdirildiğinde ılık hissedilene kadar beklet; sıcak ganaj kremayı eritir, fazla soğuk ganaj ise damla yapmaz.',
  },
  {
    id: 'cikolatali-muffin',
    baslik: 'Çikolatalı Muffin',
    altBaslik: 'Kubbe gibi kabaran, içi damla çikolatalı, nemli ve yumuşacık kahvaltı keki',
    kategori: 'tatli',
    koleksiyonlar: ['101'],
    emoji: '🧁',
    porsiyon: 12,
    hazirlikDk: 15,
    pisirmeDk: 22,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 250,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 2, birim: 'adet', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 0.75, birim: 'su bardağı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'un', miktar: 2, birim: 'su bardağı' },
      { ad: 'kakao', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'damla çikolata', miktar: 100, birim: 'g' },
    ],
    adimlar: [
      {
        baslik: 'Islak malzemeyi karıştır',
        aciklama: 'Bir kapta yumurta, şeker, süt ve yağı çırpma teliyle şeker eriyene kadar karıştır.',
      },
      {
        baslik: 'Kuru malzemeyi hazırla',
        aciklama:
          'Ayrı bir kapta un, kakao, kabartma tozu ve vanilini ele. Damla çikolatanın üçte ikisini ekleyip una bula.',
      },
      {
        baslik: 'Kısaca birleştir',
        aciklama:
          'Islak karışımı kuru malzemeye dök ve spatulayla en fazla 15-20 tur karıştır. Hamur topaklı görünebilir, bu doğru.',
      },
      {
        baslik: 'Kalıplara paylaştır',
        aciklama:
          'Muffin kalıbına kâğıt kapsülleri yerleştir, hamuru kapsüllerin dörtte üçüne kadar doldur. Kalan damla çikolatayı üstlerine serp.',
      },
      {
        baslik: 'Yüksek ısıda pişir',
        aciklama:
          'Önceden ısıtılmış 190 °C fırında 5 dakika pişir, ısıyı 175 °C\'ye düşürüp kürdan kuru çıkana kadar pişirmeye devam et.',
        sureSn: 1320,
      },
    ],
    pufNoktasi:
      'Muffinin sırrı az karıştırmak: un görünmez olduğu anda dur. Fazla karıştırılan hamur glüten geliştirir, muffin kubbe yerine sert ve tüneli bol çıkar.',
  },
  {
    id: 'milfoy-pasta',
    baslik: 'Milföy Pasta',
    altBaslik: 'Çıtır milföy katları arasında bol kremalı muhallebi; fırınsız kadar kolay',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🍰',
    porsiyon: 12,
    hazirlikDk: 30,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'milföy hamuru', miktar: 500, birim: 'g', not: 'kare, çözdürülmüş' },
      { ad: 'süt', miktar: 1, birim: 'lt', grup: 'Muhallebisi için' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı', grup: 'Muhallebisi için' },
      { ad: 'un', miktar: 2, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'nişasta', miktar: 3, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Muhallebisi için', not: 'sarısı' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', grup: 'Muhallebisi için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Muhallebisi için' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'Muhallebisi için', not: 'soğuk' },
      { ad: 'pudra şekeri', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Milföyleri pişir',
        aciklama:
          'Milföy karelerini yağlı kâğıt serili tepsiye aralıklı diz, çatalla birkaç yerinden del. 200 °C fırında iyice kabarıp altın rengi olana kadar pişir ve soğut.',
        sureSn: 1200,
      },
      {
        baslik: 'Muhallebiyi pişir',
        aciklama:
          'Süt, şeker, un, nişasta ve yumurta sarısını tencerede topak kalmayana kadar çırp. Orta ateşte sürekli karıştırarak koyulaşıp kaynayana kadar pişir.',
        sureSn: 720,
      },
      {
        baslik: 'Tereyağı ve vanilin kat',
        aciklama:
          'Ocaktan alıp tereyağı ve vanilini ekle. Yüzeyine streç film temas ettirerek kapat ve tamamen soğut.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kremayı ekle',
        aciklama:
          'Soğuk kremayı ayrı kapta yumuşak tepe kıvamına gelene kadar çırp. Soğumuş muhallebiyi mikserle pürüzsüzleştirip kremayı spatulayla kat.',
      },
      {
        baslik: 'Kat kat diz',
        aciklama:
          'Dikdörtgen bir cam kaba milföylerin üçte birini hafifçe ezerek ser, üzerine kremanın yarısını yay. Bir kat milföy ve kalan kremayı ekle; en üste son milföyleri ufalayarak serp.',
      },
      {
        baslik: 'Buzdolabında dinlendir',
        aciklama: 'Üzerine pudra şekeri eleyip buzdolabında en az 4 saat dinlendir, kare dilimlerle servis et.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'En üst kattaki milföy kırıntısını servisten 1 saat önce serp; erken eklenirse kremanın nemini çekip çıtırlığını kaybeder.',
  },
  {
    id: 'pastane-kuru-pastasi',
    baslik: 'Pastane Usulü Kakaolu Kuru Pasta',
    altBaslik: 'Sıkma torbasıyla şekillenen, ucu çikolataya batırılmış ağızda dağılan kuru pasta',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🍪',
    porsiyon: 24,
    hazirlikDk: 30,
    pisirmeDk: 15,
    zorluk: 'orta',
    kaloriPerPorsiyon: 145,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'tereyağı', miktar: 250, birim: 'g', not: 'oda sıcaklığında, yumuşamış' },
      { ad: 'pudra şekeri', miktar: 1, birim: 'su bardağı' },
      { ad: 'yumurta', miktar: 1, birim: 'adet' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'kakao', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'nişasta', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'un', miktar: 2.5, birim: 'su bardağı' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı' },
      { ad: 'çikolata (bitter)', miktar: 100, birim: 'g', grup: 'Süslemek için' },
      { ad: 'antep fıstığı', miktar: 2, birim: 'yemek kaşığı', grup: 'Süslemek için', not: 'toz' },
    ],
    adimlar: [
      {
        baslik: 'Tereyağını kremalaştır',
        aciklama:
          'Yumuşamış tereyağını ve pudra şekerini mikserle rengi açılıp krem kıvamına gelene kadar 3-4 dakika çırp. Yumurta ve vanilini ekleyip karıştır.',
        sureSn: 240,
      },
      {
        baslik: 'Kuru malzemeyi kat',
        aciklama:
          'Kakao, nişasta, un ve kabartma tozunu eleyerek ekle; spatulayla sıkılabilecek yumuşaklıkta bir hamur olana kadar karıştır. Hamur çok yumuşaksa bir iki kaşık un ilave et.',
      },
      {
        baslik: 'Şekilleri sık',
        aciklama:
          'Hamuru yıldız uçlu sıkma torbasına doldur. Yağlı kâğıt serili tepsiye gül, çubuk ve S şekilleri sık.',
      },
      {
        baslik: 'Tepsiyi soğut',
        aciklama: 'Şekillerin keskin kalması için tepsiyi 15 dakika buzdolabında beklet.',
        sureSn: 900,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kısa sürede pişir',
        aciklama: 'Önceden ısıtılmış 180 °C fırında altları hafifçe renk alana kadar pişir; fazla pişirme.',
        sureSn: 780,
      },
      {
        baslik: 'Çikolataya batır',
        aciklama:
          'Soğuyan pastaların bir ucunu benmari usulü eritilmiş çikolataya batır, üzerine toz fıstık serp. Çikolata donunca kapaklı kapta sakla.',
      },
    ],
    pufNoktasi:
      'Tereyağı ne buz gibi ne de yağ gibi erimiş olmalı; parmakla bastırınca iz kalacak yumuşaklıktaki tereyağı hamuru hem sıkılabilir hem de fırında desenini koruyan kıvama getirir.',
  },
  {
    id: 'biskuvili-pudingli-pasta',
    baslik: 'Bisküvili Pudingli Pasta',
    altBaslik: 'Annelerin fırınsız klasiği: sütlü bisküvi katları, vanilyalı ve kakaolu muhallebi',
    kategori: 'tatli',
    koleksiyonlar: ['101', 'misafir'],
    emoji: '🍮',
    porsiyon: 12,
    hazirlikDk: 25,
    pisirmeDk: 15,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 290,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'pötibör bisküvi', miktar: 400, birim: 'g' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Islatmak için' },
      { ad: 'süt', miktar: 1, birim: 'lt', grup: 'Muhallebisi için' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı', grup: 'Muhallebisi için' },
      { ad: 'un', miktar: 4, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'nişasta', miktar: 2, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'tereyağı', miktar: 1, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Muhallebisi için' },
      { ad: 'kakao', miktar: 2, birim: 'yemek kaşığı', grup: 'Muhallebisi için' },
      { ad: 'hindistan cevizi', miktar: 3, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Muhallebiyi pişir',
        aciklama:
          'Süt, şeker, un ve nişastayı tencerede çırparak karıştır. Orta ateşte sürekli karıştırarak koyulaşıp kaynayana kadar pişir; tereyağı ve vanilini ekleyip ocaktan al.',
        sureSn: 720,
      },
      {
        baslik: 'Muhallebiyi ikiye ayır',
        aciklama:
          'Muhallebinin üçte birini ayrı bir kaba al ve kakaoyu ekleyip pürüzsüz olana kadar çırp. Kalanı vanilyalı olarak bırak.',
      },
      {
        baslik: 'Bisküvileri ıslat, diz',
        aciklama:
          'Bisküvileri tek tek soğuk süte batırıp hemen çıkar ve dikdörtgen kabın tabanına aralıksız diz.',
      },
      {
        baslik: 'Kat kat yerleştir',
        aciklama:
          'Sıcak vanilyalı muhallebinin yarısını bisküvilerin üzerine yay. Bir kat daha ıslatılmış bisküvi diz, kalan vanilyalı muhallebiyi dök ve son bisküvi katını yerleştir.',
      },
      {
        baslik: 'Kakaolu katı dök',
        aciklama: 'En üste kakaolu muhallebiyi yay, üzerine hindistan cevizi serp.',
      },
      {
        baslik: 'Buzdolabında beklet',
        aciklama: 'Oda sıcaklığına gelince buzdolabına al ve en az 4 saat dinlendirip dilimle.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Bisküviyi süte sadece bir saniye batır; sıcak muhallebi zaten nem verecek. Uzun bekleyen bisküvi dağılır, pasta dilimlenirken kat görüntüsü kaybolur.',
  },
  {
    id: 'tarcinli-elmali-kek',
    baslik: 'Tarçınlı Elmalı Kek',
    altBaslik: 'Evi tarçın kokusuyla dolduran, içi elma küplü, üstü şekerli elma dilimli kek',
    kategori: 'tatli',
    koleksiyonlar: ['101'],
    emoji: '🍏',
    porsiyon: 10,
    hazirlikDk: 20,
    pisirmeDk: 45,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 3, birim: 'adet', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı' },
      { ad: 'ayçiçek yağı', miktar: 0.5, birim: 'su bardağı' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı' },
      { ad: 'un', miktar: 2.5, birim: 'su bardağı' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'paket' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'tarçın', miktar: 2, birim: 'çay kaşığı' },
      { ad: 'elma', miktar: 3, birim: 'adet', not: '2 tanesi küp, 1 tanesi ince dilim' },
      { ad: 'ceviz içi', miktar: 0.5, birim: 'su bardağı', not: 'iri kırılmış' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Elmaları hazırla',
        aciklama:
          'İki elmayı soyup küçük küpler halinde doğra, bir kaşık unla harmanla. Üçüncü elmayı kabuklu olarak ince dilimle.',
      },
      {
        baslik: 'Yumurta ve şekeri çırp',
        aciklama:
          'Yumurtaları şekerle rengi açılıp köpürene kadar 4-5 dakika çırp. Yağ ve sütü ekleyip karıştır.',
        sureSn: 300,
      },
      {
        baslik: 'Kuru malzemeyi kat',
        aciklama:
          'Un, kabartma tozu, vanilin ve tarçının yarısını eleyerek ekle; un kaybolana kadar karıştır. Elma küplerini ve cevizi spatulayla hamura kat.',
      },
      {
        baslik: 'Kalıba dök, süsle',
        aciklama:
          'Hamuru yağlanmış kek kalıbına dök. Elma dilimlerini üzerine yelpaze gibi diz; kalan tarçınla şekeri karıştırıp üzerine serp.',
      },
      {
        baslik: 'Fırında pişir',
        aciklama:
          'Önceden ısıtılmış 175 °C fırında kürdan kuru çıkana kadar pişir. Kalıpta 15 dakika dinlendirip çıkar.',
        sureSn: 2700,
      },
    ],
    pufNoktasi:
      'Elma küplerini una bulamak onların kekin dibine çökmesini engeller; ekşimsi bir elma (granny smith ya da amasya) seçersen tarçınla daha dengeli bir tat alırsın.',
  },
  {
    id: 'hindistan-cevizli-kurabiye',
    baslik: 'Hindistan Cevizli Kurabiye',
    altBaslik: 'Dışı çıtır, içi nemli; yumurta akıyla yapılan unsuz, çikolata tabanlı kurabiye',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🥥',
    porsiyon: 20,
    hazirlikDk: 10,
    pisirmeDk: 20,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 95,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 3, birim: 'adet', not: 'yalnızca beyazı' },
      { ad: 'toz şeker', miktar: 0.75, birim: 'su bardağı' },
      { ad: 'hindistan cevizi', miktar: 200, birim: 'g' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', not: 'mısır nişastası' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'çikolata (bitter)', miktar: 100, birim: 'g', not: 'tabanı için, isteğe bağlı' },
    ],
    adimlar: [
      {
        baslik: 'Yumurta akını çırp',
        aciklama:
          'Yumurta beyazlarını tuzla köpürene kadar çırp. Şekeri yavaş yavaş ekleyip parlak ve yumuşak tepeler oluşana kadar çırpmaya devam et.',
        sureSn: 240,
      },
      {
        baslik: 'Hindistan cevizini kat',
        aciklama:
          'Hindistan cevizi, nişasta ve vanilini karıştırıp beze karışımına spatulayla nazikçe kat. Karışım avuçta şekil alacak kıvamda olmalı.',
      },
      {
        baslik: 'Küçük tepecikler yap',
        aciklama:
          'Islak elle ceviz büyüklüğünde parçalar alıp piramit ya da tepecik şekli ver. Yağlı kâğıt serili tepsiye aralıklı diz.',
      },
      {
        baslik: 'Uçları kızarana dek pişir',
        aciklama: 'Önceden ısıtılmış 160 °C fırında uçları altın rengi olana kadar pişir; tepside soğut.',
        sureSn: 1140,
      },
      {
        baslik: 'Çikolataya batır',
        aciklama:
          'Bitter çikolatayı benmari usulü erit. Soğuyan kurabiyelerin tabanlarını çikolataya batırıp yağlı kâğıda koy, donmaya bırak.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kurabiyeler fırından çıktığında içleri yumuşak görünür, panik yapma; soğudukça sertleşir. Fazla pişirirsen içi kuru ve tozlu olur.',
  },
  // ————————————————————————————————— DÜNYA TATLILARI
  {
    id: 'krem-brule',
    baslik: 'Krem Brüle',
    altBaslik: 'Kaşıkla çıtlatılan karamel kabuğun altında vanilyalı, ipeksi Fransız kreması',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🍮',
    porsiyon: 6,
    hazirlikDk: 15,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'krema', miktar: 500, birim: 'ml' },
      { ad: 'yumurta', miktar: 5, birim: 'adet', not: 'yalnızca sarısı' },
      { ad: 'toz şeker', miktar: 100, birim: 'g' },
      { ad: 'vanilin', miktar: 1, birim: 'paket' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'toz şeker', miktar: 6, birim: 'yemek kaşığı', grup: 'Karamel kabuk için' },
    ],
    adimlar: [
      {
        baslik: 'Kremayı ısıt',
        aciklama: 'Kremayı vanilin ve tuzla birlikte kenarları fokurdamaya başlayana kadar ısıt, kaynatma.',
        sureSn: 300,
      },
      {
        baslik: 'Yumurta sarılarını şekerle çırp',
        aciklama:
          'Yumurta sarılarını 100 g şekerle köpürtmeden, şeker eriyene kadar çırpma teliyle karıştır.',
      },
      {
        baslik: 'Kremayı yavaşça ekle',
        aciklama:
          'Sıcak kremayı ince bir akışla sarılara dökerken sürekli karıştır. Karışımı ince süzgeçten geçirip yüzeydeki köpükleri al.',
      },
      {
        baslik: 'Benmari usulü pişir',
        aciklama:
          'Karışımı 6 küçük fırın kabına paylaştır. Kapları derin bir tepsiye koy, tepsiye kapların yarısına gelecek kadar sıcak su dök. 150 °C fırında kenarlar sabitlenip ortası hafif titreyene kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Soğut ve dinlendir',
        aciklama: 'Kapları sudan çıkarıp oda sıcaklığına getir, ardından buzdolabında en az 4 saat soğut.',
        sureSn: 14400,
        beklemeAdimi: true,
      },
      {
        baslik: 'Şekeri karamelize et',
        aciklama:
          'Servisten hemen önce her kabın yüzeyine 1 yemek kaşığı şekeri ince ve eşit yay. Mutfak şalümosuyla ya da fırının en üst rafında ızgara ayarında şeker koyu amber renk alıp sertleşene kadar karamelize et.',
        sureSn: 120,
      },
    ],
    pufNoktasi:
      'Şalümo yoksa kapları buzdolabından çıkar çıkmaz fırının ızgarasının hemen altına koy ve kapağı aralık tutarak başında bekle; soğuk krema altta sıvılaşmadan şeker yalnızca üstte erir.',
  },
  {
    id: 'pavlova',
    baslik: 'Meyveli Pavlova',
    altBaslik: 'Dışı çıtır, içi marshmallow gibi beze; üstünde krema ve taze meyve bulutu',
    kategori: 'tatli',
    koleksiyonlar: ['misafir', 'yeni-nesil'],
    emoji: '🍓',
    porsiyon: 8,
    hazirlikDk: 20,
    pisirmeDk: 75,
    zorluk: 'orta',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 4, birim: 'adet', grup: 'Bezesi için', not: 'yalnızca beyazı, oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 220, birim: 'g', grup: 'Bezesi için', not: 'ince taneli' },
      { ad: 'nişasta', miktar: 1, birim: 'tatlı kaşığı', grup: 'Bezesi için' },
      { ad: 'sirke', miktar: 1, birim: 'çay kaşığı', grup: 'Bezesi için', not: 'beyaz sirke' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Bezesi için' },
      { ad: 'krema', miktar: 250, birim: 'ml', grup: 'Üzeri için', not: 'soğuk' },
      { ad: 'pudra şekeri', miktar: 1, birim: 'yemek kaşığı', grup: 'Üzeri için' },
      { ad: 'çilek', miktar: 250, birim: 'g', grup: 'Üzeri için' },
      { ad: 'kivi', miktar: 2, birim: 'adet', grup: 'Üzeri için' },
      { ad: 'taze nane', miktar: 3, birim: 'dal', grup: 'Üzeri için', not: 'süs için' },
    ],
    adimlar: [
      {
        baslik: 'Yumurta akını sertleştir',
        aciklama:
          'Tertemiz ve yağsız bir kapta yumurta beyazlarını yumuşak tepe kıvamına gelene kadar çırp. Şekeri kaşık kaşık ekleyerek, her eklemede iyice erimesini bekle.',
        sureSn: 600,
      },
      {
        baslik: 'Parlak beze yap',
        aciklama:
          'Şeker bittiğinde beze parlak ve sert olmalı; parmaklarının arasında ovaladığında taneli hissetmemeli. Nişasta, sirke ve vanilini ekleyip kısaca karıştır.',
      },
      {
        baslik: 'Yuva şekli ver',
        aciklama:
          'Yağlı kâğıda 20 cm çapında bir daire çiz, kâğıdı ters çevir. Bezeyi daireye yığ, kaşıkla ortasını hafif çukurlaştırıp kenarlarını yükselt.',
      },
      {
        baslik: 'Düşük ısıda kurut',
        aciklama:
          'Önceden ısıtılmış 120 °C fırında pişir. Dış yüzey kuru ve hafif krem rengi olmalı, beyaz kalması idealdir.',
        sureSn: 4500,
      },
      {
        baslik: 'Fırında soğut',
        aciklama:
          'Fırını kapat, kapağını hafif aralayıp bezeyi içeride tamamen soğumaya bırak. Ani sıcaklık değişimi çatlatır.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Krema ve meyveyle süsle',
        aciklama:
          'Kremayı pudra şekeriyle yumuşak tepe kıvamında çırp. Servisten hemen önce bezenin çukuruna yay; dilimlenmiş çilek, kivi ve nane yapraklarıyla süsle.',
      },
    ],
    pufNoktasi:
      'Kremayı ve meyveyi en geç 15 dakika önce koy; beze nemle hemen yumuşar. Sade bezeyi kapalı bir kutuda oda sıcaklığında 2 gün saklayabilirsin.',
  },
  {
    id: 'elmali-crumble',
    baslik: 'Elmalı Crumble',
    altBaslik: 'Tarçınlı yumuşak elmaların üstünde tereyağlı, yulaflı çıtır kırıntı; İngiliz klasiği',
    kategori: 'tatli',
    koleksiyonlar: ['101'],
    emoji: '🥧',
    porsiyon: 6,
    hazirlikDk: 15,
    pisirmeDk: 35,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 340,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'elma', miktar: 5, birim: 'adet', not: 'soyulup iri küp doğranmış' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'tarçın', miktar: 1, birim: 'tatlı kaşığı' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı' },
      { ad: 'un', miktar: 1, birim: 'su bardağı', grup: 'Kırıntısı için' },
      { ad: 'yulaf ezmesi', miktar: 0.5, birim: 'su bardağı', grup: 'Kırıntısı için' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'Kırıntısı için' },
      { ad: 'tereyağı', miktar: 100, birim: 'g', grup: 'Kırıntısı için', not: 'buz gibi, küp' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Kırıntısı için' },
    ],
    adimlar: [
      {
        baslik: 'Elmaları harmanla',
        aciklama:
          'Elma küplerini şeker, tarçın, limon suyu ve nişastayla karıştır. Fırın kabına eşit şekilde yay.',
      },
      {
        baslik: 'Kırıntıyı ovala',
        aciklama:
          'Un, yulaf, şeker ve tuzu karıştır. Soğuk tereyağı küplerini ekleyip parmak uçlarınla ovalayarak iri ve ufak topaklı ıslak kum kıvamına getir.',
      },
      {
        baslik: 'Kırıntıyı serp',
        aciklama: 'Kırıntıyı bastırmadan elmaların üzerine gevşek bir tabaka halinde serp.',
      },
      {
        baslik: 'Fırında kızart',
        aciklama:
          'Önceden ısıtılmış 190 °C fırında üstü altın rengi olup kenarlardan elma suyu fokurdayana kadar pişir.',
        sureSn: 2100,
      },
      {
        baslik: 'Ilıtıp servis et',
        aciklama: 'Fırından çıkınca 10 dakika dinlendir; ılık olarak kaseler halinde servis et.',
        sureSn: 600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Tereyağı mutlaka buzdolabı soğukluğunda olsun; eriyen tereyağı kırıntıyı hamurlaştırır. Yanına bir top vanilyalı dondurma, sıcak-soğuk uyumuyla tatlıyı başka bir yere taşır.',
  },
  {
    id: 'churros',
    baslik: 'Churros',
    altBaslik: 'Tarçınlı şekere bulanmış çıtır İspanyol hamur çubukları, yoğun çikolata sosla',
    kategori: 'tatli',
    koleksiyonlar: ['sokak-lezzeti', 'yeni-nesil'],
    emoji: '🍫',
    porsiyon: 4,
    hazirlikDk: 15,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 460,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'su', miktar: 250, birim: 'ml', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 30, birim: 'g', grup: 'Hamuru için' },
      { ad: 'toz şeker', miktar: 1, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Hamuru için' },
      { ad: 'un', miktar: 140, birim: 'g', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', grup: 'Kızartmak için' },
      { ad: 'toz şeker', miktar: 0.5, birim: 'su bardağı', grup: 'Kaplaması için' },
      { ad: 'tarçın', miktar: 1, birim: 'tatlı kaşığı', grup: 'Kaplaması için' },
      { ad: 'çikolata (bitter)', miktar: 100, birim: 'g', grup: 'Sosu için' },
      { ad: 'krema', miktar: 150, birim: 'ml', grup: 'Sosu için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru ocakta pişir',
        aciklama:
          'Su, tereyağı, şeker ve tuzu kaynat. Ateşi kısıp unu tek seferde ekle, hamur top olup tencereden ayrılana kadar tahta kaşıkla karıştır.',
        sureSn: 120,
      },
      {
        baslik: 'Yumurtayı yedir',
        aciklama:
          'Hamuru bir kaba alıp 5 dakika ılıt. Yumurta ve vanilini ekleyip hamur pürüzsüz ve parlak olana kadar güçlüce karıştır.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Çikolata sosunu hazırla',
        aciklama:
          'Kremayı kaynama noktasına kadar ısıt, doğranmış çikolatanın üzerine dök. 2 dakika bekleyip parlak bir sos olana kadar karıştır.',
        sureSn: 120,
      },
      {
        baslik: 'Yağı ısıt, hamuru sık',
        aciklama:
          'Yağı derin bir tencerede 180 °C\'ye ısıt. Hamuru iri yıldız uçlu sıkma torbasına doldur, 10-12 cm uzunluğunda çubukları makasla keserek doğrudan yağa sık.',
      },
      {
        baslik: 'Çıtır kızart',
        aciklama:
          'Çubukları her yüzü koyu altın rengi olana kadar çevirerek kızart; tencereyi kalabalıklaştırma. Kâğıt havluya alıp fazla yağı süzdür.',
        sureSn: 240,
      },
      {
        baslik: 'Tarçınlı şekere bula',
        aciklama:
          'Şekerle tarçını karıştır, churrosları sıcakken bu karışıma bula. Çikolata sosuyla hemen servis et.',
      },
    ],
    pufNoktasi:
      'Yıldız uç şart: düz uçla sıkılan hamur kızarırken içte buhar sıkışır ve churros patlayabilir. Tırtıklar hem buharın çıkmasını sağlar hem de çıtırlık yüzeyini artırır.',
  },
  {
    id: 'mochi',
    baslik: 'Çilekli Mochi',
    altBaslik: 'Japonların uzayan pirinç hamuru; içinde bütün çilek ve çırpılmış krema',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli'],
    emoji: '🍡',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 4,
    zorluk: 'orta',
    kaloriPerPorsiyon: 165,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yapışkan pirinç unu', miktar: 150, birim: 'g', not: 'glutinous / mochiko' },
      { ad: 'toz şeker', miktar: 50, birim: 'g' },
      { ad: 'su', miktar: 200, birim: 'ml' },
      { ad: 'nişasta', miktar: 4, birim: 'yemek kaşığı', not: 'mısır nişastası, serpmek için' },
      { ad: 'krema', miktar: 150, birim: 'ml', grup: 'İçi için', not: 'soğuk' },
      { ad: 'pudra şekeri', miktar: 2, birim: 'yemek kaşığı', grup: 'İçi için' },
      { ad: 'çilek', miktar: 8, birim: 'adet', grup: 'İçi için', not: 'küçük boy, sapları alınmış' },
    ],
    adimlar: [
      {
        baslik: 'Kremayı çırp ve dondur',
        aciklama:
          'Kremayı pudra şekeriyle sert tepe kıvamında çırp. Yağlı kâğıda 8 küçük tepecik halinde kaşıkla, her birinin ortasına bir çilek bastır ve 20 dakika dondurucuya koy.',
        sureSn: 1200,
        beklemeAdimi: true,
      },
      {
        baslik: 'Hamuru karıştır',
        aciklama:
          'Pirinç unu ve şekeri mikrodalgaya uygun cam kapta karıştır. Suyu yavaş yavaş ekleyerek topaksız, akışkan bir karışım elde et.',
      },
      {
        baslik: 'Mikrodalgada aralıklarla pişir',
        aciklama:
          'Kabın üzerini streç filmle gevşekçe kapatıp 800 W\'ta 1 dakika pişir, ıslak bir spatulayla karıştır. 1 dakika daha pişirip karıştır, son olarak 30 saniye pişir. Hamur yarı saydam ve çok elastik olmalı.',
        sureSn: 150,
      },
      {
        baslik: 'Nişastalı tezgâhta aç',
        aciklama:
          'Tezgâha bolca nişasta serp, sıcak hamuru üzerine al ve üstüne de nişasta serp. Elle bastırarak yarım cm kalınlığında açıp hafifçe ılımaya bırak.',
        sureSn: 300,
        beklemeAdimi: true,
      },
      {
        baslik: 'Daireler kes, sar',
        aciklama:
          'Hamurdan 9-10 cm çapında 8 daire kes, fazla nişastayı fırçayla al. Her dairenin ortasına donmuş krema-çileği koy, kenarları yukarı toplayıp büzerek kapat ve ağız kısmı altta kalacak şekilde çevir.',
      },
      {
        baslik: 'Soğutup servis et',
        aciklama: 'Mochileri buzdolabında 15 dakika dinlendir ve aynı gün tüket.',
        sureSn: 900,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Normal pirinç unuyla mochi olmaz; uzayan doku yalnızca "glutinous" ya da "mochiko" yazan yapışkan pirinç unundan gelir. Hamur elinle değil, nişastalı ya da ıslak eldivenle şekillenir.',
  },
  {
    id: 'meyveli-tart',
    baslik: 'Meyveli Tart',
    altBaslik: 'Kıyır tart tabanı, vanilyalı pastacı kreması ve parlak taze meyve mozaiği',
    kategori: 'tatli',
    koleksiyonlar: ['misafir'],
    emoji: '🥝',
    porsiyon: 8,
    hazirlikDk: 50,
    pisirmeDk: 30,
    zorluk: 'orta',
    kaloriPerPorsiyon: 370,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 250, birim: 'g', grup: 'Tart hamuru için' },
      { ad: 'tereyağı', miktar: 125, birim: 'g', grup: 'Tart hamuru için', not: 'soğuk, küp' },
      { ad: 'pudra şekeri', miktar: 0.5, birim: 'su bardağı', grup: 'Tart hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Tart hamuru için' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Tart hamuru için' },
      { ad: 'süt', miktar: 500, birim: 'ml', grup: 'Pastacı kreması için' },
      { ad: 'toz şeker', miktar: 100, birim: 'g', grup: 'Pastacı kreması için' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', grup: 'Pastacı kreması için', not: 'yalnızca sarısı' },
      { ad: 'nişasta', miktar: 2, birim: 'yemek kaşığı', grup: 'Pastacı kreması için' },
      { ad: 'un', miktar: 1, birim: 'yemek kaşığı', grup: 'Pastacı kreması için' },
      { ad: 'tereyağı', miktar: 20, birim: 'g', grup: 'Pastacı kreması için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Pastacı kreması için' },
      { ad: 'çilek', miktar: 200, birim: 'g', grup: 'Üzeri için' },
      { ad: 'kivi', miktar: 2, birim: 'adet', grup: 'Üzeri için' },
      { ad: 'muz', miktar: 1, birim: 'adet', grup: 'Üzeri için' },
      { ad: 'kayısı reçeli', miktar: 2, birim: 'yemek kaşığı', grup: 'Üzeri için', not: 'parlatmak için' },
    ],
    adimlar: [
      {
        baslik: 'Tart hamurunu yoğur',
        aciklama:
          'Un, pudra şekeri ve tuzu karıştır, soğuk tereyağını ekleyip parmak uçlarınla kum kıvamına getir. Yumurtayı ekle ve hamuru yoğurmadan, sadece toparlanana kadar birleştir.',
      },
      {
        baslik: 'Hamuru dinlendir',
        aciklama: 'Hamuru streç filme sarıp buzdolabında 30 dakika dinlendir.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kalıba yerleştir ve pişir',
        aciklama:
          'Hamuru iki yağlı kâğıt arasında açıp 24 cm tart kalıbına yerleştir, tabanını çatalla del. Üzerine yağlı kâğıt koyup kuru fasulye doldur; 180 °C fırında 15 dakika pişir, ağırlığı alıp 10 dakika daha altın rengi olana kadar pişir.',
        sureSn: 1500,
      },
      {
        baslik: 'Pastacı kremasını pişir',
        aciklama:
          'Yumurta sarısı, şeker, nişasta ve unu çırp. Isınmış sütü azar azar ekleyerek karıştır, tencereye alıp sürekli çırparak koyulaşıp birkaç kez fokurdayana kadar pişir.',
        sureSn: 420,
      },
      {
        baslik: 'Kremayı soğut',
        aciklama:
          'Ocaktan alıp tereyağı ve vanilini ekle. Yüzeyine streç film temas ettirerek buzdolabında tamamen soğut.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Doldur ve meyveleri diz',
        aciklama:
          'Soğuk kremayı mikserle 30 saniye çırpıp pürüzsüzleştir, soğuyan tart tabanına yay. Dilimlenmiş çilek, kivi ve muzu dışarıdan içe doğru daireler halinde diz.',
      },
      {
        baslik: 'Reçelle parlat',
        aciklama:
          'Kayısı reçelini bir kaşık suyla ısıtıp süz, meyvelerin üzerine fırçayla ince ince sür. Servise kadar buzdolabında beklet.',
      },
    ],
    pufNoktasi:
      'Muz kararmasın diye en son ve limon suyuna bulayarak diz; reçel tabakası da meyvelerin havayla temasını keserek tartı saatlerce taze gösterir.',
  },
  {
    id: 'lotus-cheesecake',
    baslik: 'Lotus Cheesecake',
    altBaslik: 'Karamelli bisküvi tabanı, kremamsı dolgusu ve akışkan bisküvi kreması kaplamasıyla',
    kategori: 'tatli',
    koleksiyonlar: ['viral-tatli', 'yeni-nesil', 'misafir'],
    emoji: '🍰',
    porsiyon: 10,
    hazirlikDk: 25,
    pisirmeDk: 60,
    zorluk: 'orta',
    kaloriPerPorsiyon: 490,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'karamelli bisküvi', miktar: 250, birim: 'g', grup: 'Tabanı için', not: 'Lotus tipi' },
      { ad: 'tereyağı', miktar: 80, birim: 'g', grup: 'Tabanı için', not: 'eritilmiş' },
      { ad: 'krem peynir', miktar: 600, birim: 'g', grup: 'Dolgusu için', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 150, birim: 'g', grup: 'Dolgusu için' },
      { ad: 'yumurta', miktar: 3, birim: 'adet', grup: 'Dolgusu için', not: 'oda sıcaklığında' },
      { ad: 'krema', miktar: 200, birim: 'ml', grup: 'Dolgusu için' },
      { ad: 'nişasta', miktar: 1, birim: 'yemek kaşığı', grup: 'Dolgusu için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Dolgusu için' },
      { ad: 'karamelli bisküvi kreması', miktar: 200, birim: 'g', grup: 'Üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Tabanı hazırla',
        aciklama:
          'Bisküvileri (süslemek için 4-5 tanesini ayır) robotta ince kum gibi çek, eritilmiş tereyağıyla karıştır. 22 cm kelepçeli kalıbın tabanına bardak altıyla sıkıca bastır ve 10 dakika buzdolabına koy.',
        sureSn: 600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Dolguyu karıştır',
        aciklama:
          'Krem peyniri şekerle düşük devirde pürüzsüzleştir. Yumurtaları tek tek ekle, ardından krema, nişasta ve vanilini kat. Hava almaması için mikseri hızlandırma.',
      },
      {
        baslik: 'Benmari usulü pişir',
        aciklama:
          'Kalıbın dışını iki kat alüminyum folyoyla sar, dolguyu tabanın üzerine dök. Kalıbı sıcak su dolu bir tepsiye koyup 160 °C fırında kenarları sabitlenip ortası hafifçe titreyene kadar pişir.',
        sureSn: 3600,
      },
      {
        baslik: 'Fırında yavaşça soğut',
        aciklama: 'Fırını kapat, kapağını aralayıp cheesecake\'i içeride 1 saat beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Bir gece dinlendir',
        aciklama: 'Oda sıcaklığına gelince buzdolabına al ve en az 6 saat, ideali bir gece dinlendir.',
        sureSn: 21600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Bisküvi kremasıyla kapla',
        aciklama:
          'Bisküvi kremasını kavanozunda 20-30 saniye benmaride ya da mikrodalgada akışkanlaştır. Kalıptan çıkardığın cheesecake\'in üzerine dökerek yay, ayırdığın bisküvileri ufalayıp süsle.',
        sureSn: 30,
      },
    ],
    pufNoktasi:
      'Krem peynir ve yumurtalar mutlaka oda sıcaklığında olsun; soğuk malzeme topak yapar, topakları gidermek için fazla çırpınca da dolguya hava girer ve cheesecake fırında çatlar.',
  },
  {
    id: 'kupta-kek',
    baslik: '2 Dakikada Kupta Kek',
    altBaslik: 'Tatlı krizine mikrodalgada çözüm: tek kupta, yumurtasız, sıcacık çikolatalı kek',
    kategori: 'tatli',
    koleksiyonlar: ['15-dakika', 'viral-tatli', 'yeni-nesil'],
    emoji: '☕',
    porsiyon: 1,
    hazirlikDk: 3,
    pisirmeDk: 2,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 430,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı' },
      { ad: 'kakao', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'kabartma tozu', miktar: 0.25, birim: 'çay kaşığı' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'süt', miktar: 4, birim: 'yemek kaşığı' },
      { ad: 'ayçiçek yağı', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'damla çikolata', miktar: 1, birim: 'yemek kaşığı' },
    ],
    adimlar: [
      {
        baslik: 'Kuruları kupta karıştır',
        aciklama:
          'En az 300 ml\'lik, mikrodalgaya uygun bir kupaya un, şeker, kakao, kabartma tozu ve tuzu koyup çatalla iyice karıştır.',
      },
      {
        baslik: 'Sıvıları ekle',
        aciklama:
          'Süt ve yağı ekleyip kupun dibindeki un da dahil topak kalmayana kadar çatalla karıştır. Damla çikolatayı üstüne serp ve hafifçe bastır.',
      },
      {
        baslik: 'Mikrodalgada pişir',
        aciklama:
          '800 W\'ta pişir. Üstü kabarıp kurumuş görünmeli, ortası hafif nemli kalabilir; fazladan süre keki lastik gibi yapar.',
        sureSn: 75,
      },
      {
        baslik: 'Bir dakika dinlendir',
        aciklama: 'Kek kendi buharında pişmeye devam ettiği için 1 dakika beklet, sıcakken kaşıkla ye.',
        sureSn: 60,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Mikrodalga gücü değişir: ilk denemende 60 saniyede durdurup kontrol et, gerekirse 10\'ar saniye ekle. Üstüne bir top dondurma koyarsan sufle gibi olur.',
  },
  {
    id: 'japon-cheesecake',
    baslik: 'Japon Pamuk Cheesecake',
    altBaslik: 'Bulut kadar hafif, sallandıkça titreyen, sufle dokulu Japon usulü cheesecake',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'viral-tatli'],
    emoji: '☁️',
    porsiyon: 8,
    hazirlikDk: 30,
    pisirmeDk: 75,
    zorluk: 'zor',
    kaloriPerPorsiyon: 260,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'krem peynir', miktar: 250, birim: 'g' },
      { ad: 'tereyağı', miktar: 50, birim: 'g' },
      { ad: 'süt', miktar: 100, birim: 'ml' },
      { ad: 'yumurta', miktar: 6, birim: 'adet', not: 'soğuk, sarısı ve beyazı ayrılmış' },
      { ad: 'un', miktar: 60, birim: 'g' },
      { ad: 'nişasta', miktar: 20, birim: 'g' },
      { ad: 'toz şeker', miktar: 140, birim: 'g' },
      { ad: 'limon', miktar: 0.5, birim: 'adet', not: 'suyu' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
    ],
    adimlar: [
      {
        baslik: 'Kalıbı hazırla',
        aciklama:
          '20 cm yuvarlak kalıbın tabanına ve kenarlarına, kenarlardan 5 cm taşacak şekilde yağlı kâğıt kapla. Fırını 160 °C\'ye ısıt, alttaki tepsiye sıcak su koy.',
      },
      {
        baslik: 'Peynirli tabanı erit',
        aciklama:
          'Krem peynir, tereyağı ve sütü benmaride pürüzsüz olana kadar erit. Ocaktan alıp hafif ılınınca yumurta sarılarını tek tek çırparak ekle.',
        sureSn: 300,
      },
      {
        baslik: 'Un ve nişastayı ele',
        aciklama:
          'Un ve nişastayı karışımın üzerine eleyerek ekle, topak kalmayana kadar çırp. Limon suyunu ekle ve karışımı süzgeçten geçir.',
      },
      {
        baslik: 'Yumuşak beze çırp',
        aciklama:
          'Soğuk yumurta beyazlarını tuzla köpürt, şekeri azar azar ekleyerek çırp. Çırpıcıyı kaldırdığında ucu kıvrılan yumuşak-orta tepe kıvamında dur; sert beze keki çatlatır.',
        sureSn: 420,
      },
      {
        baslik: 'Bezeyi üç seferde kat',
        aciklama:
          'Bezenin üçte birini peynirli karışıma çırpma teliyle kat. Kalanını iki seferde spatulayla, alttan üste hareketlerle sönmeden birleştir. Kalıba dök ve tezgâha birkaç kez vurup hava kabarcıklarını çıkar.',
      },
      {
        baslik: 'İki aşamada pişir',
        aciklama:
          'Kalıbı sıcak sulu tepsinin üstündeki rafa koy. 160 °C\'de 25 dakika pişir, ardından ısıyı 140 °C\'ye düşürüp 50 dakika daha pişir.',
        sureSn: 4500,
      },
      {
        baslik: 'Fırında dinlendir',
        aciklama:
          'Fırını kapat, kapağını açmadan 30 dakika beklet. Kalıptan çıkarıp ılık ya da buzdolabında soğutulmuş olarak servis et.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Yumurta beyazlarını soğukken çırp: soğuk beze daha küçük ve sağlam kabarcıklar oluşturur, kek fırında daha az kabarıp daha az çöker ve yüzeyi pürüzsüz kalır.',
  },
  {
    id: 'donut',
    baslik: 'Ev Yapımı Donut',
    altBaslik: 'Pamuk gibi mayalı hamur, kızartılıp şekerli ya da çikolatalı sırla kaplanır',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil'],
    emoji: '🍩',
    porsiyon: 12,
    hazirlikDk: 30,
    pisirmeDk: 20,
    zorluk: 'orta',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'un', miktar: 450, birim: 'g', grup: 'Hamuru için' },
      { ad: 'instant maya', miktar: 10, birim: 'g', grup: 'Hamuru için' },
      { ad: 'süt', miktar: 1, birim: 'su bardağı', grup: 'Hamuru için', not: 'ılık' },
      { ad: 'toz şeker', miktar: 3, birim: 'yemek kaşığı', grup: 'Hamuru için' },
      { ad: 'yumurta', miktar: 1, birim: 'adet', grup: 'Hamuru için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', grup: 'Hamuru için', not: 'yumuşamış' },
      { ad: 'tuz', miktar: 1, birim: 'çay kaşığı', grup: 'Hamuru için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Hamuru için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'lt', grup: 'Kızartmak için' },
      { ad: 'pudra şekeri', miktar: 1, birim: 'su bardağı', grup: 'Sırı için' },
      { ad: 'süt', miktar: 3, birim: 'yemek kaşığı', grup: 'Sırı için' },
      { ad: 'çikolata (bitter)', miktar: 100, birim: 'g', grup: 'Çikolatalı sır için' },
      { ad: 'krema', miktar: 100, birim: 'ml', grup: 'Çikolatalı sır için' },
    ],
    adimlar: [
      {
        baslik: 'Hamuru yoğur',
        aciklama:
          'Ilık süt, maya ve şekeri karıştır; yumurta, un, tuz ve vanilini ekleyip yoğurmaya başla. Hamur toparlanınca tereyağını ekle ve 10 dakika, ele yapışmayan elastik bir hamur olana kadar yoğur.',
        sureSn: 600,
      },
      {
        baslik: 'İlk mayalanma',
        aciklama: 'Hamuru yağlanmış bir kaba al, üzerini örtüp ılık bir yerde iki katına çıkana kadar mayalandır.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Aç ve kes',
        aciklama:
          'Hamuru 1,5 cm kalınlığında aç. 8 cm\'lik bardakla daireler, ortalarını şişe kapağıyla delerek halkalar kes. Yağlı kâğıt kareler üzerine diz.',
      },
      {
        baslik: 'İkinci mayalanma',
        aciklama: 'Donutların üzerini örtüp kabarıp hafifleşene kadar 30 dakika daha beklet.',
        sureSn: 1800,
        beklemeAdimi: true,
      },
      {
        baslik: 'Kızart',
        aciklama:
          'Yağı 170-175 °C\'ye ısıt. Donutları kâğıtlarıyla birlikte yağa bırak, kâğıdı çek; her yüzü yaklaşık 1 dakika, açık altın rengi olana kadar kızart ve kâğıt havluya al.',
        sureSn: 120,
      },
      {
        baslik: 'Sırla kapla',
        aciklama:
          'Pudra şekerini sütle akışkan bir sır olacak şekilde karıştır; çikolatalı sır için sıcak kremayı doğranmış çikolatanın üzerine döküp karıştır. Ilık donutların üst yüzünü sıra batırıp donmaya bırak.',
      },
    ],
    pufNoktasi:
      'Kızartırken kenarda beyaz bir çizgi kalıyorsa hamur doğru mayalanmış ve yağ doğru ısıda demektir; yağ termometresi yoksa küçük bir hamur parçası 30 saniyede altın rengi oluyorsa hazırsın.',
  },
  {
    id: 'red-velvet-kek',
    baslik: 'Red Velvet Kek',
    altBaslik: 'Kadife dokulu, hafif kakaolu kırmızı kek; üstünde mis gibi krem peynirli krema',
    kategori: 'tatli',
    koleksiyonlar: ['misafir', 'yeni-nesil'],
    emoji: '❤️',
    porsiyon: 10,
    hazirlikDk: 25,
    pisirmeDk: 40,
    zorluk: 'orta',
    kaloriPerPorsiyon: 420,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'yumurta', miktar: 2, birim: 'adet', grup: 'Keki için', not: 'oda sıcaklığında' },
      { ad: 'toz şeker', miktar: 1, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'ayçiçek yağı', miktar: 0.75, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'yoğurt', miktar: 1, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'süt', miktar: 0.5, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'kırmızı gıda boyası', miktar: 1, birim: 'tatlı kaşığı', grup: 'Keki için', not: 'jel tipi' },
      { ad: 'sirke', miktar: 1, birim: 'tatlı kaşığı', grup: 'Keki için' },
      { ad: 'un', miktar: 2.5, birim: 'su bardağı', grup: 'Keki için' },
      { ad: 'kakao', miktar: 1, birim: 'yemek kaşığı', grup: 'Keki için' },
      { ad: 'karbonat', miktar: 1, birim: 'çay kaşığı', grup: 'Keki için' },
      { ad: 'kabartma tozu', miktar: 1, birim: 'çay kaşığı', grup: 'Keki için' },
      { ad: 'vanilin', miktar: 1, birim: 'paket', grup: 'Keki için' },
      { ad: 'krem peynir', miktar: 300, birim: 'g', grup: 'Kreması için', not: 'soğuk' },
      { ad: 'pudra şekeri', miktar: 0.5, birim: 'su bardağı', grup: 'Kreması için' },
      { ad: 'krema', miktar: 100, birim: 'ml', grup: 'Kreması için', not: 'soğuk' },
    ],
    adimlar: [
      {
        baslik: 'Islak malzemeyi çırp',
        aciklama:
          'Yumurta ve şekeri köpürene kadar çırp. Yağ, yoğurt, süt, gıda boyası ve sirkeyi ekleyip renk eşit dağılana kadar karıştır.',
        sureSn: 240,
      },
      {
        baslik: 'Kuru malzemeyi ele',
        aciklama:
          'Un, kakao, karbonat, kabartma tozu ve vanilini eleyerek ekle; spatulayla un görünmeyene kadar karıştır, fazla karıştırma.',
      },
      {
        baslik: 'Keki pişir',
        aciklama:
          'Hamuru yağlı kâğıt serili 24 cm kalıba dök. Önceden ısıtılmış 170 °C fırında kürdan kuru çıkana kadar pişir.',
        sureSn: 2400,
      },
      {
        baslik: 'Tamamen soğut',
        aciklama: 'Keki kalıpta 10 dakika bekletip tel ızgaraya al ve tamamen soğumaya bırak.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Krem peynirli kremayı çırp',
        aciklama:
          'Soğuk krem peyniri pudra şekeriyle kısa süre pürüzsüzleştir, soğuk kremayı ekleyip sürülebilir sıkılığa gelene kadar çırp.',
      },
      {
        baslik: 'Kaplayıp süsle',
        aciklama:
          'Kremayı kekin üzerine kalın bir tabaka halinde yay. Kekin kenarından traşladığın kırıntıları üzerine serpip buzdolabında 1 saat dinlendir.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Sirke ile karbonatın tepkimesi keke o kadifemsi, ince gözenekli dokuyu verir; bu yüzden hamur hazır olur olmaz fırına girmeli, bekletirsen kabarma gücü kaybolur.',
  },
  {
    id: 'brigadeiro',
    baslik: 'Brigadeiro',
    altBaslik: 'Brezilya doğum günlerinin kakaolu, yumuşacık truf topları; üç malzemeyle hazır',
    kategori: 'tatli',
    koleksiyonlar: ['yeni-nesil', 'misafir'],
    emoji: '🟤',
    porsiyon: 20,
    hazirlikDk: 20,
    pisirmeDk: 12,
    zorluk: 'kolay',
    kaloriPerPorsiyon: 75,
    beslenmeEtiketleri: ['vejetaryen', 'glutensiz'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'şekerli yoğunlaştırılmış süt', miktar: 397, birim: 'g', not: '1 kutu' },
      { ad: 'kakao', miktar: 2, birim: 'yemek kaşığı' },
      { ad: 'tereyağı', miktar: 15, birim: 'g' },
      { ad: 'tuz', miktar: 1, birim: 'tutam' },
      { ad: 'çikolata granül', miktar: 100, birim: 'g', not: 'üzeri için' },
    ],
    adimlar: [
      {
        baslik: 'Malzemeleri tencereye al',
        aciklama:
          'Yoğunlaştırılmış süt, kakao, tereyağı ve tuzu kalın tabanlı küçük bir tencereye koyup kısık ateşte topaksız olana kadar karıştır.',
      },
      {
        baslik: 'Sürekli karıştırarak koyulaştır',
        aciklama:
          'Kısık ateşte spatulayla durmadan karıştır. Karışım tencerenin dibinden tek parça halinde kayıp ayrılmaya başladığında ve spatulayla çizdiğin iz kapanmadığında hazırdır.',
        sureSn: 720,
      },
      {
        baslik: 'Soğut',
        aciklama:
          'Karışımı tereyağlı bir tabağa al, yüzeyine streç film temas ettir. Oda sıcaklığında soğuyup ele alınabilir hale gelene kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Topları yuvarla',
        aciklama:
          'Ellerine biraz tereyağı sür, karışımdan tatlı kaşığı kadar parçalar alıp fındık büyüklüğünde toplar yuvarla.',
      },
      {
        baslik: 'Granüle bula',
        aciklama:
          'Topları çikolata granüle bulayıp küçük kâğıt kapsüllere yerleştir. Oda sıcaklığında ya da hafif serin servis et.',
      },
    ],
    pufNoktasi:
      'Ateşi asla yükseltme: dipte yanan süt tüm karışıma acı tat verir. Tam kıvamı yakalamak için tencereyi eğdiğinde karışım yavaşça tek parça kayıyor olmalı.',
  },
  {
    id: 'fistik-ezmeli-karamelli-bar',
    baslik: 'Fıstık Ezmeli Karamelli Bar',
    altBaslik: 'Bisküvi taban, fıstık ezmeli yumuşak karamel ve çikolata kaplama; fırınsız',
    kategori: 'tatli',
    koleksiyonlar: ['viral-tatli', 'yeni-nesil'],
    emoji: '🥜',
    porsiyon: 16,
    hazirlikDk: 30,
    pisirmeDk: 10,
    zorluk: 'orta',
    kaloriPerPorsiyon: 300,
    beslenmeEtiketleri: ['vejetaryen'],
    editorOnayli: true,
    malzemeler: [
      { ad: 'burçak bisküvi', miktar: 200, birim: 'g', grup: 'Tabanı için' },
      { ad: 'tereyağı', miktar: 60, birim: 'g', grup: 'Tabanı için', not: 'eritilmiş' },
      { ad: 'toz şeker', miktar: 200, birim: 'g', grup: 'Karameli için' },
      { ad: 'tereyağı', miktar: 50, birim: 'g', grup: 'Karameli için' },
      { ad: 'krema', miktar: 150, birim: 'ml', grup: 'Karameli için', not: 'oda sıcaklığında' },
      { ad: 'tuz', miktar: 1, birim: 'tutam', grup: 'Karameli için' },
      { ad: 'yer fıstığı ezmesi', miktar: 150, birim: 'g', grup: 'Karameli için' },
      { ad: 'yer fıstığı', miktar: 100, birim: 'g', grup: 'Karameli için', not: 'kavrulmuş, tuzsuz' },
      { ad: 'çikolata (bitter)', miktar: 200, birim: 'g', grup: 'Kaplaması için' },
      { ad: 'ayçiçek yağı', miktar: 1, birim: 'tatlı kaşığı', grup: 'Kaplaması için' },
    ],
    adimlar: [
      {
        baslik: 'Bisküvi tabanı bastır',
        aciklama:
          'Bisküvileri ince çek, eritilmiş tereyağıyla karıştır. Yağlı kâğıt serili 20x20 cm kabın tabanına sıkıca bastırıp buzdolabına koy.',
      },
      {
        baslik: 'Şekeri karamelize et',
        aciklama:
          'Şekeri kalın tabanlı tencerede orta ateşte karıştırmadan, tencereyi çevirerek eritmeye başla. Koyu amber renk aldığında ocağı kıs.',
        sureSn: 420,
      },
      {
        baslik: 'Karameli bağla',
        aciklama:
          'Tereyağını ekleyip karıştır, ardından kremayı dikkatlice (köpürür) dök. Tuzu ve fıstık ezmesini ekleyip pürüzsüz olana kadar çırp, son olarak yer fıstıklarını kat.',
        sureSn: 120,
      },
      {
        baslik: 'Karameli tabana dök',
        aciklama:
          'Karameli bisküvi tabanın üzerine yayıp buzdolabında 1 saat, yüzeyi sertleşene kadar beklet.',
        sureSn: 3600,
        beklemeAdimi: true,
      },
      {
        baslik: 'Çikolatayla kapla',
        aciklama:
          'Çikolatayı yağla birlikte benmari usulü erit, karamelin üzerine dökerek ince bir tabaka halinde düzle.',
      },
      {
        baslik: 'Dondur ve kes',
        aciklama:
          'Buzdolabında en az 2 saat beklet. Sıcak suya batırıp kuruladığın bıçakla 16 kareye kes.',
        sureSn: 7200,
        beklemeAdimi: true,
      },
    ],
    pufNoktasi:
      'Kremayı karamele oda sıcaklığında ekle; soğuk krema karameli anında taşlaştırır. Keserken bıçağı her dilimden sonra sıcak suyla ıslatırsan çikolata kaplama çatlamaz.',
  },
];

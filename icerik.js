/* =====================================================================
   RİVAYET İSTANBUL — MERKEZİ İÇERİK DOSYASI
   ---------------------------------------------------------------------
   Sitedeki bütün hikâyeler, fotoğraflar, röportajlar ve dönemler bu
   dosyadan okunur. Yeni içerik eklemek için index.html'e dokunmanız
   gerekmez; yalnızca bu dosyayı düzenleyin.

   NASIL EKLENİR?
   1) Fotoğraf: fotograflar dizisine bir kayıt ekleyin. Gerçek çekimi en
      çok 1600 piksel genişliğe küçültüp JPG (kalite 82) olarak
      "resimler/" klasörüne koyun ve src: "resimler/dosya-adi.jpg" yazın.
      src boş (null) kalırsa site bir çizim yer tutucusu gösterir.
   2) Röportaj: roportajlar dizisindeki ilgili kaydın durum alanını
      "tamamlandi" yapın; medya.src'ye ses/video dosyasının yolunu,
      transkript'e metni, onam alanına true yazın. Onam formu
      alınmadan hiçbir kayıt yayımlanmamalıdır.
   3) Hikâye: hikayeler dizisine mevcut bir kaydı kopyalayıp yeni bir
      id (yalnızca küçük İngilizce harf, rakam ve tire) verin.

   KURALLAR
   - Tarih alanlarında yıl sayı olarak yazılır; MÖ için eksi (-410).
   - olay  = hikâyenin geçtiği iddia edilen tarih
     belge = hikâyenin bilinen ilk yazılı kaydı (bilinmiyorsa yil: null)
     kesin: false → tarih tahminidir, sitede "≈" ile gösterilir.
   - belgelenme: "guclu" | "kismi" | "tek" | "sozlu"
   - Kaynak uydurmayın. Erişilmemiş kaynakları durum: "Taranacak"
     olarak işaretleyin.

   ÖNEMLİ: Bu prototipteki görseller çizim yer tutucusudur, röportajlar
   henüz yapılmamıştır. Tarihsel bilgiler kaynakçalardaki yayınlardan
   masa başı araştırmasıyla derlenmiştir (erişim: 3 Aralık 2026).
   ===================================================================== */

window.RIVAYET = {

  proje: {
    ad: "Rivayet İstanbul",
    slogan: "Her şehrin bir tarihi, İstanbul'un ise anlatılmamış hikâyeleri vardır.",
    soru: "İstanbul'u İstanbul yapan yalnızca yaşanmış olaylar mı, yoksa insanların yüzyıllardır birbirlerine anlattıkları hikâyeler de şehrin kimliğinin bir parçası mı?",
    heroFoto: null,            // örn. "resimler/kapak.jpg"
    /* Ekip: her üye için bir kayıt. Telefon, adres, öğrenci numarası ve doğum tarihi YAZMAYIN.
       örn. { ad: "Ad Soyad", bolum: "Yönetim Bilişim Sistemleri, 3. sınıf", rol: "Saha fotoğrafı ve harita",
              beceriler: ["Fotoğraf", "Röportaj", "Web tasarımı"],
              baglantilar: [{ ad: "LinkedIn", url: "https://www.linkedin.com/in/..." }, { ad: "GitHub", url: "https://github.com/..." }] } */
    ekip: [],
    kurum: "",                 // örn. "Üniversite adı · Ders kodu"
    donem: "",                 // örn. "2026–2027 güz dönemi"
    baglantilar: [],           // örn. [{ ad: "GitHub deposu", url: "https://github.com/..." }]
    iletisim: [],              // örn. [{ ad: "Proje e-postası", url: "mailto:..." }, { ad: "Instagram", url: "https://instagram.com/..." }]
    surprizMesaji: "Rivayet odur ki bu elmasa üç kez dokunan, şehrin bir hikâyesini daha duyar.",
    guncelleme: "3 Aralık 2026",
    durum: "Prototip · örnek içerik"
  },

  donemler: [
    { id: "bizans",  ad: "Bizans dönemi",     kisa: "Bizans",        bas: -700, bit: 1453, agirlik: 1.35 },
    { id: "osmanli", ad: "Osmanlı dönemi",    kisa: "Osmanlı",       bas: 1453, bit: 1923, agirlik: 1.35 },
    { id: "erken",   ad: "Erken Cumhuriyet",  kisa: "Erken Cumh.",   bas: 1923, bit: 1950, agirlik: 0.8 },
    { id: "d5080",   ad: "1950–1980",         kisa: "1950–80",       bas: 1950, bit: 1980, agirlik: 0.8 },
    { id: "d8000",   ad: "1980–2000",         kisa: "1980–2000",     bas: 1980, bit: 2000, agirlik: 0.8 },
    { id: "d0020",   ad: "2000–2020",         kisa: "2000–20",       bas: 2000, bit: 2020, agirlik: 0.8 },
    { id: "gunumuz", ad: "Günümüz",           kisa: "Günümüz",       bas: 2020, bit: 2027, agirlik: 0.7 }
  ],

  /* Ana sayfadaki kaydırmalı anlatı: her dönem için kısa bir bağlam */
  donemAnlatisi: [
    { donem: "bizans", yil: "532", motif: "sarnic", ton: "gece",
      baslik: "Taşlar başka yerlerden gelir",
      metin: "Şehir, başka kentlerden getirilmiş sütunlar ve devşirme taşlarla kurulur. Yerebatan'daki Medusa başları bile sarnıç için yapılmamıştır. Kökeni unutulan her nesne, bir rivayetin hammaddesi olur." },
    { donem: "osmanli", yil: "1632", motif: "galata", ton: "sepya",
      baslik: "Seyyahlar yazar, şehir anlatır",
      metin: "Evliya Çelebi'nin Seyahatnâme'si, bazı hikâyeler için tek yazılı tanıktır. Galata'dan Üsküdar'a uçan Hezarfen'i bugün bildiğimiz hâliyle yalnızca o kaydetmiştir." },
    { donem: "erken", yil: "1934", motif: "kubbe", ton: "sepya",
      baslik: "Mabetler müzeye, menkıbeler kitaba",
      metin: "Ayasofya 1934'te müzeye dönüştürülür. Yazarlar, kulaktan kulağa dolaşan menkıbeleri yazıya geçirmeye başlar; Terler Direk'in hikâyesi bu kayıtlardan biridir." },
    { donem: "d5080", yil: "1964", motif: "yetimhane", ton: "gri",
      baslik: "Boşalan binalar konuşmaya başlar",
      metin: "Büyükada'daki Rum Yetimhanesi 1964'te kapanır. Kullanılmayan büyük yapılar, sessizliklerini dolduran hikâyelerle yeniden anılır." },
    { donem: "d8000", yil: "1987", motif: "sarnic", ton: "sepya",
      baslik: "Çamurun altından çıkan yüzler",
      metin: "Yerebatan'daki temizlikte tonlarca çamur çıkarılır; Medusa başları görünür olur ve sarnıç 1987'de ziyarete açılır. Bugün anlatılan Medusa hikâyesi büyük ölçüde bu yeniden keşfin ardından yayılır." },
    { donem: "d0020", yil: "2011", motif: "kosk", ton: "gece",
      baslik: "Rivayet bir isme dönüşür",
      metin: "Yarım kaldığı için 'perili' denen Yusuf Ziya Paşa Köşkü, 2011'de Borusan Contemporary adıyla müze olur. İnternet çağında rivayetler forumlarda, videolarda ve haber galerilerinde çoğalır." },
    { donem: "gunumuz", yil: "2026", motif: "skyline", ton: "gece",
      baslik: "Bugün anlatılanlar yarının arşivi",
      metin: "Sosyal medya, eski hikâyelere yeni anlatıcılar kazandırıyor. Bu proje, bugün sokakta anlatılanları kaydederek yarının arşivine bir tanıklık bırakmayı amaçlıyor." }
  ],

  belgelenmeOlcegi: {
    guclu: { ad: "Güçlü belge",   seviye: 4, aciklama: "Olay birden fazla bağımsız yazılı kaynakla doğrulanıyor." },
    kismi: { ad: "Kısmi belge",   seviye: 3, aciklama: "Mekânın ya da olayın bir bölümü belgeli; rivayet katmanı belgesiz." },
    tek:   { ad: "Tek kaynak",    seviye: 2, aciklama: "Anlatı yalnızca bir yazılı tanıklığa dayanıyor." },
    sozlu: { ad: "Sözlü gelenek", seviye: 1, aciklama: "Yazılı kökeni belirsiz; anlatı popüler kültürde ve ağızdan ağıza dolaşıyor." }
  },

  /* =================================================================
     HİKÂYE DOSYALARI
     ================================================================= */
  hikayeler: [

    {
      id: "yerebatan", no: "RİV-İST-001",
      baslik: "Yerebatan'ın ters bakan Medusa'sı",
      alt: "Bir sarnıcın dibindeki iki taş baş ve onları açıklamak için anlatılan hikâyeler",
      mekan: "Yerebatan Sarnıcı", ilce: "Fatih", mekanTuru: "Sarnıç ve yeraltı", kategori: "Efsane ve mitoloji",
      konum: [41.0084, 28.9779], adres: "Alemdar Mah., Sultanahmet",
      olay: { yil: 532, metin: "532 · Sarnıcın inşası, I. Justinianus dönemi", kesin: true },
      belge: { yil: 1987, metin: "1985–1987 · Başlar temizlikte görünür olur; anlatının yaygınlaşması bu tarihten sonra (sınanacak varsayım)", kesin: false },
      belgelenme: "kismi", kaynakTurleri: ["Gazete ve haber", "Resmî kurum", "Seyyah anlatısı"],
      motif: "sarnic", oneCikan: true,
      ozet: "Sarnıcın kuzeybatı köşesinde iki sütun, kaide olarak kullanılmış iki Medusa başına oturur: biri ters, biri yan. Neden böyle yerleştirildikleri bilinmiyor; boşluğu rivayetler dolduruyor.",
      etiketler: ["Medusa", "sarnıç", "Justinianus", "devşirme", "Gyllius"],
      mekanMetni: "Ayasofya'nın güneybatısında, Tarihî Yarımada'nın altında uzanan kapalı sarnıç; yaklaşık 140 metre uzunluğunda ve 10.000 m² civarında bir alanı kaplar. Şehrin altındaki yüzlerce sarnıcın en büyüğüdür ve bugün müze olarak ziyaret edilir.",
      mimari: ["Farklı yapılardan getirilmiş devşirme sütunlar", "Korint üsluplu ve bezemesiz başlıklar bir arada", "Kuzeybatı köşesinde kaide olarak kullanılmış iki Medusa başı", "1987'de açılışla birlikte yapılan gezi platformu"],
      ziyaret: "Müze; biletli. İç mekân loş ve nemli. Tripod ve flaş kullanımı ziyaret öncesi müze yönetimine sorulmalı.",
      hikaye: [
        "Anlatı basittir ve güçlüdür: Medusa'nın bakışı insanı taşa çevirir. Bu yüzden ustalar başı ters ve yan koymuştur ki bakış kimseye değmesin. Bazı anlatıcılar başları, sarnıcın suyunu ve sarayın su yolunu kötü gözden koruyan birer bekçi olarak yorumlar.",
        "İkinci anlatı daha az büyülüdür: Başlar yalnızca doğru yükseklikte bir kaide bulmak için yatırılmıştır. Ziyaretçiye anlatılırken bu sade açıklama bile çoğu zaman bir sır gibi sunulur.",
        "Sarnıca bağlanan bir başka rivayet de dehlizlerdir: Yerebatan'ın Ayasofya ve Topkapı Sarayı ile gizli geçitlerle bağlı olduğu söylenir. Bu anlatının izini ayrı bir dosyada sürüyoruz."
      ],
      varyantlar: ["Koruma tılsımı: bakış suya ve yere çevrilerek etkisizleştirildi.", "Pratik açıklama: başlar kaide yüksekliğine göre yatırıldı.", "Gizli geçit: sarnıç saraya ve Ayasofya'ya tünellerle bağlıydı."],
      tarihsel: [
        "Sarnıç, Doğu Roma İmparatoru I. Justinianus döneminde, 532 yılında Büyük Saray ve çevresinin su ihtiyacı için inşa edildi. Taşıyıcılarının önemli bir bölümü başka yapılardan getirilmiş devşirme parçalardır. Uzmanlar Medusa başlarının da sarnıç için üretilmediğini, Roma dönemine ait başka bir yapıdan alındığını değerlendiriyor.",
        "Fetihten sonra bir süre Topkapı Sarayı için kullanılan sarnıç zamanla unutuldu; üzerine evler kuruldu. 1544–1550 arasında Bizans kalıntılarını araştırmak için şehre gelen Petrus Gyllius, yapıyı yeniden yazının konusu yaptı. Kayıtlara göre mahalle sakinleri sarnıcın varlığından bodrumlarındaki kuyular aracılığıyla haberdardı.",
        "1985–1987 arasındaki temizlikte tonlarca çamur çıkarıldı. Medusa başları bu çalışma sırasında görünür hâle geldi ve sarnıç 9 Eylül 1987'de ziyarete açıldı. Bugün anlatılan Medusa hikâyesinin bu yeniden keşiften sonra yaygınlaştığını düşünüyoruz; bu, arşiv taramasıyla sınanacak bir varsayım."
      ],
      kronoloji: [
        { yil: 532, metin: "I. Justinianus döneminde inşa edilir." },
        { yil: 1453, metin: "Fetihten sonra bir süre Topkapı Sarayı için kullanılır." },
        { yil: 1545, metin: "Petrus Gyllius sarnıcı yeniden tarif eder (1544–1550)." },
        { yil: 1987, metin: "1985–87 temizliği; başlar görünür olur, sarnıç 9 Eylül 1987'de açılır." }
      ],
      arsiv: [
        { tur: "Kitap", baslik: "Petrus Gyllius, De Topographia Constantinopoleos", kunye: "16. yüzyıl · İngilizcede \"The Antiquities of Constantinople\" adıyla bilinir", durum: "Taranacak", url: null },
        { tur: "Gazete", baslik: "Milliyet Gazete Arşivi: 1985–1987 sarnıç temizliği", kunye: "Aranacak sözcükler: Yerebatan, Medusa, sarnıç, temizlik", durum: "Taranacak", url: "https://gazetearsivi.milliyet.com.tr" },
        { tur: "Haber", baslik: "Yerebatan Sarayı: Bir sarnıcın yaşam öyküsü", kunye: "Cüneyt Sadıç · Milliyet Cadde", durum: "Erişildi", url: "https://www.milliyet.com.tr/cadde/cuneyt-sadic/yerabatan-sarayi-bir-sarnicin-yasam-oykusu-6799702" },
        { tur: "Fotoğraf", baslik: "Istanbul Documentation Project: Medusa kaideleri", kunye: "Columbia Üniversitesi · görsel kayıt, Temmuz 2013", durum: "Erişildi", url: "https://mcid.mcah.columbia.edu/node/2213" }
      ],
      degerlendirme: {
        belgeli: ["Sarnıç 532'de I. Justinianus döneminde inşa edildi.", "Medusa başları devşirme malzemedir; sarnıç için üretilmemiştir.", "Başlar 1985–87 temizliğinde görünür oldu; sarnıç 1987'de ziyarete açıldı."],
        belgesiz: ["Başların bakışı etkisizleştirmek için bilinçli olarak ters ve yan yerleştirildiği.", "Sarnıcın Ayasofya ve Topkapı'ya gizli geçitlerle bağlı olduğu."],
        sorular: ["Medusa anlatısının bilinen en eski yazılı kaydı hangi yıla ait?", "1987 öncesi gazetelerde başlardan söz ediliyor mu?", "Rehberler bugün ziyaretçilere hangi versiyonu anlatıyor?"]
      },
      kaynakca: [
        { metin: "Sadıç, C. \"Yerebatan Sarayı: Bir sarnıcın yaşam öyküsü.\" Milliyet Cadde.", url: "https://www.milliyet.com.tr/cadde/cuneyt-sadic/yerabatan-sarayi-bir-sarnicin-yasam-oykusu-6799702" },
        { metin: "\"Yerebatan Sarnıcı: Dehlizlerdeki gizem.\" Habertürk.", url: "https://www.haberturk.com/yerebatan-sarnici-dehlizlerdeki-gizem-3889965" },
        { metin: "\"Medusa'nın başı neden ters duruyor? Yerebatan'ın çözülemeyen sırrı.\" Yeni Ankara.", url: "https://www.yeniankara.com.tr/guncel/medusanin-basi-neden-ters-duruyor-yerebatanin-cozulemeyen-sirri-170865" },
        { metin: "Yerebatan Sarnıcı bilgi levhası, The Historical Marker Database.", url: "https://www.hmdb.org/m.asp?m=84740" },
        { metin: "Istanbul Documentation Project, Columbia University: Yerebatan Sarnıcı.", url: "https://mcid.mcah.columbia.edu/node/2213" }
      ],
      saha: { erisim: "Müze, biletli; iç mekân loş", foto: 5, roportaj: "Rehberler, müze görevlileri, çevre esnafı", not: "Düşük ışık için yüksek ISO ve sabitleme gerekir. Ziyaretçi yoğunluğu sabah ilk saatte en azdır." }
    },

    {
      id: "kizkulesi", no: "RİV-İST-002",
      baslik: "Kız Kulesi ve yılan kehaneti",
      alt: "Boğaz'ın ağzındaki kuleye yüklenen kehanet, aşk ve kaçış hikâyeleri",
      mekan: "Kız Kulesi", ilce: "Üsküdar", mekanTuru: "Kule ve fener", kategori: "Efsane ve mitoloji",
      konum: [41.0211, 29.0041], adres: "Salacak açıkları",
      olay: { yil: 1100, metin: "Belirsiz · Anlatı adsız bir kralın zamanına yerleştirilir", kesin: false },
      belge: { yil: 1640, metin: "17. yüzyıl · Evliya Çelebi kuleyi tarif eder (yılan anlatısını içerip içermediği kontrol edilecek)", kesin: false },
      belgelenme: "sozlu", kaynakTurleri: ["Resmî kurum", "Seyyah anlatısı", "Gazete ve haber"],
      motif: "kule", oneCikan: true,
      ozet: "Bir kahin, kralın kızının yılan sokmasıyla öleceğini söyler. Kral kızını denizin ortasındaki kuleye kapatır; yılan yine de bir meyve sepetinin içinde gelir.",
      etiketler: ["yılan", "kehanet", "Leandros", "Salacak", "Damalis"],
      mekanMetni: "Salacak açıklarında, Boğaz'ın Marmara'ya açıldığı noktada küçük bir adacık üzerindeki kule. Kültür ve Turizm Bakanlığı'nın restorasyonunun ardından yeniden ziyarete açıldı; ulaşım tekneyle sağlanır.",
      mimari: ["Kayalık adacık üzerine oturan kule ve ek yapılar", "Tarih boyunca gözetleme, fener ve karantina gibi farklı işlevler", "Deniz ve hava koşulları nedeniyle sürekli bakım gerektiren yapı"],
      ziyaret: "Tekneyle ulaşılır; hava koşulları seferleri durdurabilir. Güncel saatler için resmî site kontrol edilmeli.",
      hikaye: [
        "En bilinen anlatıda bir kral, kızının yılan sokması sonucu öleceği kehanetini duyar ve onu korumak için Salacak açığındaki kayalıklara bir kule yaptırır. Kız yıllarca orada büyür. On sekizinci doğum gününde gönderilen bir sepet üzümün ya da incirin içinden çıkan yılan, kehaneti gerçekleştirir.",
        "Batı dillerinde kule 'Leandros'un Kulesi' diye anılır. Oysa Hero ile Leandros'un mitolojik aşkı Çanakkale Boğazı'nda geçer; kuleye bağlanması sonradan yapılmış bir yakıştırmadır.",
        "Daha eski bir katman Damalis adını taşır: Atinalı komutan Kharis'in burada ölen eşi için kayalıklara bir anıt diktirdiği anlatılır. Bir başka varyantta Battal Gazi, Tekfur'un kızını kuleden kaçırıp Üsküdar'a uzanan atlarla uzaklaşır."
      ],
      varyantlar: ["Yılan kehaneti: kral kızını kuleye kapatır, yılan bir sepetle gelir.", "Hero ve Leandros: Çanakkale'de geçen mitin kuleye taşınmış hâli.", "Damalis: Atinalı komutan Kharis'in eşi için diktiği anıt.", "Battal Gazi ile Tekfur'un kızı: kuleden Üsküdar'a kaçış."],
      tarihsel: [
        "Kulenin resmî tarihçesine göre adacıkta MÖ 5. yüzyılda, Karadeniz'den gelen gemileri denetlemek ve vergi toplamak için bir gümrük noktası ve kule kurulmuştu. Tarihçe, 1143–1180 arasını, yani I. Manuel Komnenos dönemini, yapının geçmişinde ayrı bir evre olarak işaretler.",
        "Evliya Çelebi 17. yüzyılda kuleyi karadan bir ok menzili uzaklıkta, dört köşe ve yüksek bir kale olarak tarif eder. Osmanlı döneminde yapı fener olarak kullanıldı; 1830–1831 kolera salgınında karantina amacıyla kullanıldığı da aktarılır.",
        "Kule 2000 yılında restoran ve kafe olarak hizmete girdi; Bakanlık'ın kapsamlı restorasyonunun ardından yeniden açıldı ve restorasyon raporları kamuoyuyla resmî sitede paylaşıldı."
      ],
      kronoloji: [
        { yil: -410, metin: "Resmî tarihçeye göre adacıkta gümrük noktası ve kule." },
        { yil: 1143, metin: "1143–1180: I. Manuel Komnenos dönemi evresi." },
        { yil: 1640, metin: "17. yüzyıl: Evliya Çelebi kuleyi tarif eder." },
        { yil: 1830, metin: "1830–31 kolera salgınında karantina işlevi (aktarılan bilgi)." },
        { yil: 2000, metin: "Restoran ve kafe olarak hizmete girer." }
      ],
      arsiv: [
        { tur: "Resmî kurum", baslik: "Kız Kulesi resmî sitesi: Tarihçe", kunye: "T.C. Kültür ve Turizm Bakanlığı", durum: "Erişildi", url: "https://kizkulesi.gov.tr/en/tarihce.html" },
        { tur: "Kitap", baslik: "Evliya Çelebi, Seyahatnâme, İstanbul cildi", kunye: "Kule tarifi ve olası yılan anlatısı kontrol edilecek", durum: "Taranacak", url: null },
        { tur: "Fotoğraf", baslik: "SALT Araştırma: Kız Kulesi kartpostal ve fotoğrafları", kunye: "Koleksiyon taraması", durum: "Taranacak", url: "https://archives.saltresearch.org" }
      ],
      degerlendirme: {
        belgeli: ["Adacıkta antik çağdan beri bir yapı bulunduğu resmî tarihçede kayıtlıdır.", "Kule tarih boyunca fener, gözetleme ve karantina gibi işlevler üstlendi.", "Evliya Çelebi 17. yüzyılda kuleyi tarif etti."],
        belgesiz: ["Bir kralın kızını yılandan korumak için kuleye kapattığı.", "Hero ile Leandros mitinin bu kulede geçtiği; mit Çanakkale Boğazı'na aittir."],
        sorular: ["Yılan anlatısının bilinen ilk yazılı versiyonu hangisi?", "Aynı kehanet motifi başka kıyı kulelerinde de anlatılıyor mu?", "Üsküdar sakinleri hangi versiyonu biliyor?"]
      },
      kaynakca: [
        { metin: "Kız Kulesi resmî sitesi. \"Tarihçe.\" T.C. Kültür ve Turizm Bakanlığı.", url: "https://kizkulesi.gov.tr/en/tarihce.html" },
        { metin: "Kız Kulesi resmî sitesi. \"Efsaneler.\"", url: "https://kizkulesi.gov.tr/en/efsaneler" },
        { metin: "\"Kız Kulesi Efsanesi: Kulenin ardındaki hikâyeler.\" istanbul.com.", url: "https://istanbul.com/tr/blog/imagery-monuments-tower/maidens-tower-legends" },
        { metin: "\"Boğaz'ın iki bin 500 yıllık ev sahibi.\" Star.", url: "https://star.com.tr/yazar/bogazin-iki-bin-500-yillik-ev-sahibi-yazi-1085903" },
        { metin: "\"Kız Kulesi Tarihi.\" İslam ve İhsan.", url: "https://www.islamveihsan.com/kiz-kulesi-tarihi.html" }
      ],
      saha: { erisim: "Tekneyle; Salacak sahilinden rahatça görülür", foto: 5, roportaj: "Salacak çay bahçeleri, kayıkçılar, Üsküdar sakinleri", not: "Gün batımında karşı ışık güçlü; Salacak sahilinden uzun odak önerilir." }
    },

    {
      id: "ayasofya", no: "RİV-İST-003",
      baslik: "Terleyen direk ve duvara giren papaz",
      alt: "Ayasofya'nın taşlarına yerleşmiş menkıbeler",
      mekan: "Ayasofya", ilce: "Fatih", mekanTuru: "İbadet yapısı", kategori: "Halk inancı ve menkıbe",
      konum: [41.0086, 28.9802], adres: "Sultanahmet Meydanı",
      olay: { yil: 1453, metin: "1453 · Anlatılar fetih anına yerleştirilir", kesin: true },
      belge: { yil: 1950, metin: "20. yüzyıl · Yahya Kemal, Terler Direk menkıbesini aktarır (yayın tarihi kontrol edilecek)", kesin: false },
      belgelenme: "sozlu", kaynakTurleri: ["Ansiklopedi", "Gazete ve haber", "Kitap"],
      motif: "kubbe", oneCikan: true,
      ozet: "Kuzeybatı köşesindeki bakır kaplı sütunun oyuğuna parmak sokulup dilek tutulur. Anlatıya göre Hızır, bu sütunu çevirerek yapıyı kıbleye döndürmüştür.",
      etiketler: ["Terler Direk", "Hızır", "papaz", "menkıbe", "dilek"],
      mekanMetni: "537'de bugünkü hâliyle tamamlanan yapı; Bizans'ın büyük kilisesi, fetihten sonra cami, 1934'te müze, 2020'de yeniden cami oldu. Terler Direk, kuzeybatı yönünde, üzeri bakırla kaplı ve ortası oyuk bir sütundur.",
      mimari: ["Mimarlar Miletli İsidoros ve Trallesli Anthemios", "Antik kentlerden getirilmiş sütun ve mermerler", "Alt galeride 40, üst galeride 64, toplam 104 sütun", "Terler Direk: bakır kaplamalı, ortası oyuk sütun"],
      ziyaret: "İbadet saatlerinde ziyaret düzenlemesi değişir; çekim kuralları önceden teyit edilmeli.",
      hikaye: [
        "Yapı kilise olarak inşa edildiği için yönü Kudüs'e dönüktü. Menkıbeye göre fetihten sonra Hızır, caminin kuzeybatısındaki sütunun oyuğuna parmağını sokup çevirmeye başlar ve bütün bina Kâbe'ye doğru döner. Bugün ziyaretçiler aynı oyuğa başparmağını sokup elini tam bir tur döndürmeye çalışarak dilek tutar.",
        "Bir başka rivayet fetih gününe aittir: Ayin yöneten bir papaz, kutsal kaseyi korumak için duvardaki bir kapıdan geçip kaybolur. Anlatıya göre şehir bir gün yeniden el değiştirirse kapı açılacak ve papaz ayinine kaldığı yerden devam edecektir.",
        "Sütunlardan birinin Meryem'in gözyaşlarıyla delindiği, İmparator Kapısı'nın Nuh'un gemisinden kalma kerestelerle yapıldığı da yapıya yüklenen anlatılar arasındadır."
      ],
      varyantlar: ["Hızır'ın parmağı: sütunu çevirerek yapıyı kıbleye döndürür.", "Kaybolan papaz: fetih sırasında kaseyle birlikte duvara girer.", "Meryem'in gözyaşları: gözyaşlarıyla delinmiş sütun.", "Nuh'un gemisi: İmparator Kapısı'nın gemi kerestesinden yapıldığı."],
      tarihsel: [
        "Bugünkü yapı, İmparator Justinianus'un emriyle Miletli İsidoros ve Trallesli Anthemios tarafından inşa edildi ve 537'de tamamlandı. Kullanılan sütunların bir kısmı Efes'teki Artemis Tapınağı ve Baalbek gibi antik yapılardan getirildi.",
        "1453'te camiye çevrilen yapı, 1934'te müzeye dönüştürüldü ve 86 yıl sonra, 2020'de yeniden ibadete açıldı. Her işlev değişikliği, menkıbelerin yeniden anlatılmasına ve tartışılmasına zemin hazırladı.",
        "Menkıbeler Yahya Kemal gibi yazarların metinlerinde ve Dr. Ferhat Aslan'ın İBB Kültür AŞ'den çıkan Ayasofya Efsaneleri kitabında derlenmiştir. Bu derlemeler hikâyelerin kaynağı değil, birikimidir."
      ],
      kronoloji: [
        { yil: 537, metin: "Bugünkü yapı tamamlanır." },
        { yil: 1453, metin: "Fetih; yapı camiye çevrilir." },
        { yil: 1934, metin: "Müzeye dönüştürülür." },
        { yil: 2020, metin: "Yeniden ibadete açılır." }
      ],
      arsiv: [
        { tur: "Kitap", baslik: "Ferhat Aslan, Ayasofya Efsaneleri", kunye: "İBB Kültür AŞ yayını", durum: "Taranacak", url: null },
        { tur: "Kitap", baslik: "Yahya Kemal Beyatlı, Tarih Musahabeleri", kunye: "İstanbul Fetih Cemiyeti · Terler Direk menkıbesi", durum: "Taranacak", url: null },
        { tur: "Ansiklopedi", baslik: "TDV İslâm Ansiklopedisi, \"Ayasofya\"", kunye: "Semavi Eyice", durum: "Erişildi", url: "https://islamansiklopedisi.org.tr/ayasofya" }
      ],
      degerlendirme: {
        belgeli: ["Yapı 537'de tamamlandı; sütunlarının bir kısmı antik yapılardan getirildi.", "Terler Direk, bakır kaplı ve oyuklu bir sütun olarak bugün de yerinde.", "Menkıbeler 20. yüzyıl yazarlarınca kayda geçirildi."],
        belgesiz: ["Sütunun dönerek yapıyı kıbleye çevirdiği.", "Bir papazın kaseyle birlikte duvarda kaybolduğu.", "Kapının Nuh'un gemisinden yapıldığı."],
        sorular: ["Terler Direk menkıbesinin Osmanlı dönemine ait yazılı kaydı var mı?", "Sütundaki nemin, yani 'terlemenin' fiziksel açıklaması ne?", "Ziyaretçiler bugün sütunun önünde ne yapıyor ve neden?"]
      },
      kaynakca: [
        { metin: "Eyice, S. \"Ayasofya.\" TDV İslâm Ansiklopedisi.", url: "https://islamansiklopedisi.org.tr/ayasofya" },
        { metin: "Tekin, T. \"Ayasofya'da mermer sütundaki oyuğun sırrı.\" Yeni Asır.", url: "https://www.yeniasir.com.tr/yasam/2020/10/16/ayasofyada-mermer-sutundaki-oyugun-sirri" },
        { metin: "\"Ayasofya ile ilgili bilmeniz gereken her şey.\" CNN Türk.", url: "https://www.cnnturk.com/seyahat/ayasofya-ile-ilgili-bilmeniz-gereken-her-sey" },
        { metin: "\"The many legends of the Hagia Sophia.\" Hürriyet Daily News.", url: "https://hurriyetdailynews.com/the-many-legends-of-the-hagia-sophia-72796" },
        { metin: "\"Ayasofya'nın ilginç efsaneleri.\" Haber7.", url: "https://www.haber7.com/foto-galeri/31711-ayasofyanin-ilginc-efsaneleri" }
      ],
      saha: { erisim: "Açık; ibadet saatlerine dikkat", foto: 4, roportaj: "Ziyaretçiler, rehberler, çevre esnafı", not: "Sütun önünde kuyruk olur. Ritüeli izin alarak ve yüz göstermeden çekin." }
    },

    {
      id: "tuneller", no: "RİV-İST-004",
      baslik: "Tarihî Yarımada'nın altındaki gizli geçitler",
      alt: "Ayasofya'dan girip Topkapı'dan çıkmak mümkün mü?",
      mekan: "Sultanahmet yeraltı yapıları", ilce: "Fatih", mekanTuru: "Sarnıç ve yeraltı", kategori: "Tarihî gizem",
      konum: [41.0108, 28.9818], adres: "Sultanahmet, Ayasofya ile Topkapı arası",
      olay: { yil: 1400, metin: "Belirsiz · Bizans ve Osmanlı kuşatma zamanları", kesin: false },
      belge: { yil: 2020, metin: "Günümüz · Basında anlatılır (ilk kayıt tespit edilmedi)", kesin: false },
      belgelenme: "sozlu", kaynakTurleri: ["Gazete ve haber", "Uzman görüşü"],
      motif: "tunel", oneCikan: false,
      ozet: "Yerebatan'ın, Ayasofya'nın ve sarayın altının birbirine bağlı olduğu, kuşatmalarda kaçış yolu olarak kullanıldığı anlatılır. Ayasofya'da çalışmış bir kontrol mimarına göre ise zemin altındaki boşluklar iklimlendirme içindir.",
      etiketler: ["tünel", "dehliz", "kaçış yolu", "menfez", "Topkapı"],
      mekanMetni: "Sultanahmet'in altı yüzyıllık sarnıç, su yolu ve temel boşluklarıyla doludur. Bu dosya tek bir mekânı değil, birbirine bağlandığı söylenen yapıların arasındaki boşluğu inceler.",
      mimari: ["Yerebatan Sarnıcı: kapalı su deposu", "Ayasofya: zemin altı menfezler ve havalandırma boşlukları", "Topkapı Sarayı: Bizans Büyük Sarayı'na komşu alan"],
      ziyaret: "Yeraltı yapılarına yalnızca ziyarete açık bölümlerden girilir. Kapalı galeriler ve kapaklar kesinlikle açılmaya çalışılmamalı.",
      hikaye: [
        "Yüzyıllardır anlatılan rivayete göre Yerebatan Sarnıcı, Ayasofya, Topkapı Sarayı ve şehrin altındaki başka boşluklar gizli geçitlerle birbirine bağlıdır. Kuşatma zamanlarında saray halkının bu yollardan kaçabileceği söylenir.",
        "Rivayetin gücü, görünür izlerden gelir: kafesli menfezler, kapatılmış kapılar, kuyular ve yer altına inen merdivenler. Her biri, ötesinde bir yol olduğu duygusunu besler.",
        "Bu dosya, tek tek anlatıların hangi somut noktalara işaret ettiğini haritalamayı hedefliyor: Esnafın gösterdiği kapak nerede, rehberin bahsettiği merdiven hangisi?"
      ],
      varyantlar: ["Kaçış yolu: kuşatmada saray halkı için gizli tünel.", "Sarnıçtan saraya: Yerebatan'ın Topkapı'ya açılan geçidi.", "Ayasofya'dan Topkapı'ya: iki yapı arasında yürünebilir tünel."],
      tarihsel: [
        "Tarihî Yarımada'nın altında yüzlerce antik sarnıç bulunur; Yerebatan bunların en büyüğüdür. Su yapıları, temel boşlukları ve kanallar gerçekten de yoğun bir yeraltı dokusu oluşturur.",
        "Ayasofya'da Kültür ve Turizm Bakanlığı bünyesinde altı yıl kontrol mimarı olarak çalışmış Hasan Fırat Diker, yapının altyapısının iklimlendirmeye yönelik hazırlandığını, Ayasofya'dan girip Topkapı'dan çıkılmadığını söyler; menfezler üç boyutlu olarak taranmıştır.",
        "Yani rivayet gerçek yapılardan beslenir, ama onların işlevini değiştirerek anlatır. Saha çalışmasının sorusu şu: İnsanlar hangi deliğe bakıp bir tünel görüyor?"
      ],
      kronoloji: [
        { yil: 532, metin: "Yerebatan Sarnıcı inşa edilir." },
        { yil: 537, metin: "Ayasofya tamamlanır." },
        { yil: 1465, metin: "1460'lar: Topkapı Sarayı'nın inşası başlar." }
      ],
      arsiv: [
        { tur: "Haber", baslik: "Yerebatan Sarnıcı: Dehlizlerdeki gizem", kunye: "Habertürk", durum: "Erişildi", url: "https://www.haberturk.com/yerebatan-sarnici-dehlizlerdeki-gizem-3889965" },
        { tur: "Haber", baslik: "Menfezler 3 boyutlu tarandı: Ayasofya'nın gizemi", kunye: "CNN Türk · H. F. Diker'in açıklamaları", durum: "Erişildi", url: "https://www.cnnturk.com/turkiye/son-dakika-haberi-menfezler-3-boyutlu-tarandi-ayasofyanin-gizemi" },
        { tur: "Harita", baslik: "İBB Atatürk Kitaplığı: tarihî şehir haritaları ve sarnıç planları", kunye: "Dijital koleksiyon taraması", durum: "Taranacak", url: "https://ataturkkitapligi.ibb.gov.tr" }
      ],
      degerlendirme: {
        belgeli: ["Tarihî Yarımada'nın altında yüzlerce sarnıç ve su yapısı vardır.", "Ayasofya'nın zemini altında menfezler ve iklimlendirme boşlukları bulunur."],
        belgesiz: ["Yapıların birbirine insan geçebilecek tünellerle bağlı olduğu.", "Bu geçitlerin kuşatmalarda kaçış için kullanıldığı."],
        sorular: ["Sultanahmet esnafının anlattığı tünel hikâyeleri hangi kapak, kuyu ya da merdivenlere işaret ediyor?", "Arkeolojik kazı raporlarında bağlantı galerisine dair bir kayıt var mı?"]
      },
      kaynakca: [
        { metin: "\"Yerebatan Sarnıcı: Dehlizlerdeki gizem.\" Habertürk.", url: "https://www.haberturk.com/yerebatan-sarnici-dehlizlerdeki-gizem-3889965" },
        { metin: "\"Menfezler 3 boyutlu tarandı... Ayasofya'nın gizemi.\" CNN Türk.", url: "https://www.cnnturk.com/turkiye/son-dakika-haberi-menfezler-3-boyutlu-tarandi-ayasofyanin-gizemi" },
        { metin: "Yerebatan Sarnıcı bilgi levhası, The Historical Marker Database.", url: "https://www.hmdb.org/m.asp?m=84740" }
      ],
      saha: { erisim: "Yalnızca açık müzeler", foto: 3, roportaj: "Sultanahmet esnafı, rehberler, restorasyon çalışanları", not: "Kapalı alanlara girilmez. Hikâyenin kendisi kadar anlatıldığı noktaları da fotoğraflayın." }
    },

    {
      id: "hezarfen", no: "RİV-İST-005",
      baslik: "Galata'dan Üsküdar'a: Hezarfen'in uçuşu",
      alt: "Tek bir paragrafa dayanan bir şehir efsanesi",
      mekan: "Galata Kulesi", ilce: "Beyoğlu", mekanTuru: "Kule ve fener", kategori: "Tarihî gizem",
      konum: [41.0256, 28.9741], adres: "Bereketzade Mah., Galata",
      olay: { yil: 1632, metin: "≈1630–1632 · IV. Murad dönemi", kesin: false },
      belge: { yil: 1650, metin: "17. yüzyıl · Evliya Çelebi, Seyahatnâme", kesin: false },
      belgelenme: "tek", kaynakTurleri: ["Seyyah anlatısı", "Ansiklopedi", "Akademik"],
      motif: "galata", oneCikan: true,
      ozet: "Evliya Çelebi'ye göre Hezarfen Ahmed Çelebi, lodosta Galata Kulesi'nden havalanıp Üsküdar'da Doğancılar'a indi. Seyahatnâme dışında bu uçuştan söz eden yazılı kaynak bilinmiyor.",
      etiketler: ["Hezarfen", "Evliya Çelebi", "uçuş", "IV. Murad", "Doğancılar"],
      mekanMetni: "Galata'nın tepesinde yükselen taş kule, Ceneviz döneminden kalmadır ve şehrin en tanınan siluet öğelerinden biridir. Bugün müze olarak ziyaret edilir; seyir terasından Üsküdar kıyısı görülür.",
      mimari: ["Ceneviz döneminde inşa edilmiş taş kule", "Konik külah ve seyir terası", "Üsküdar'a ve Doğancılar'a bakan Boğaz manzarası"],
      ziyaret: "Müze; biletli, yoğun saatlerde kuyruk oluşur.",
      hikaye: [
        "Evliya Çelebi'nin anlatısına göre çeşitli fen ve sanatlarla uğraştığı için 'bin fenli' anlamında Hezarfen diye anılan Ahmed Çelebi, uçma üzerine çalışmalar yapar. Bir lodos gününde Galata Kulesi'nin tepesinden havalanır ve Üsküdar'da Doğancılar Meydanı'na iner.",
        "Aynı anlatıya göre Sultan IV. Murad olayı Sarayburnu'ndaki Sinan Paşa Köşkü'nden izler. Hezarfen bir kese altınla ödüllendirilir, ardından tehlikeli bulunarak Cezayir'e sürülür.",
        "Hikâye 20. yüzyılda yeniden doğar: 1996 tarihli İstanbul Kanatlarımın Altında filmi ve Küçük Hezarfen çizgi dizisi, onu bir şehir kahramanına dönüştürür."
      ],
      varyantlar: ["Kahraman mucit: Hezarfen, havacılık tarihinin öncüsü.", "Edebî abartı: Evliya Çelebi'nin renkli anlatımının bir ürünü.", "Sürgün: sultanın gözünde tehlikeli bulunan dâhi."],
      tarihsel: [
        "TDV İslâm Ansiklopedisi'ne göre Hezarfen Ahmed Çelebi hakkındaki bilgiler yalnızca Evliya Çelebi'nin Seyahatnâme'sine dayanır. Koç Üniversitesi ANAMED'in yayınına göre de Seyahatnâme dışında Hezarfen'den ya da Galata Kulesi'nden uçan birinden söz eden yazılı kaynak yoktur.",
        "Galata'dan Doğancılar'a mesafe üç kilometreyi aşar. Böyle bir süzülüşün dönemin malzemeleriyle mümkün olup olmadığı tartışılmaya devam ediyor.",
        "Seyahatnâme, gözlemle abartıyı, tanıklıkla edebiyatı iç içe geçiren bir eserdir. Bu yüzden Hezarfen dosyası, 'tek kaynak' sorununun sitedeki en açık örneğidir."
      ],
      kronoloji: [
        { yil: 1348, metin: "Galata Kulesi Cenevizliler tarafından inşa edilir." },
        { yil: 1632, metin: "Anlatıya göre uçuş (≈1630–1632)." },
        { yil: 1650, metin: "Evliya Çelebi olayı Seyahatnâme'ye yazar (17. yüzyıl)." },
        { yil: 1996, metin: "İstanbul Kanatlarımın Altında filmi." }
      ],
      arsiv: [
        { tur: "Ansiklopedi", baslik: "TDV İslâm Ansiklopedisi, \"Hezarfen Ahmed Çelebi\"", kunye: "Mustafa Kaçar, 1998, c. 17", durum: "Erişildi", url: "https://islamansiklopedisi.org.tr/hezarfen-ahmed-celebi" },
        { tur: "Akademik", baslik: "Koç Üniversitesi ANAMED: Hezârfen Ahmed Çelebi", kunye: "Araştırma yazısı", durum: "Erişildi", url: "https://anamed.ku.edu.tr/?p=9682" },
        { tur: "Kitap", baslik: "Evliya Çelebi, Seyahatnâme", kunye: "Yapı Kredi Yayınları, 2003, s. 318 (Vikipedi'de anılan sayfa)", durum: "Taranacak", url: null }
      ],
      degerlendirme: {
        belgeli: ["Galata Kulesi 14. yüzyıldan beri ayaktadır.", "Uçuş anlatısı Evliya Çelebi'nin Seyahatnâme'sinde yer alır."],
        belgesiz: ["Uçuşun gerçekten gerçekleştiği.", "IV. Murad'ın olayı Sinan Paşa Köşkü'nden izlediği.", "Hezarfen'in sürgüne gönderildiği; bu da aynı tek kaynağa dayanır."],
        sorular: ["Döneme ait Batılı elçi raporlarında benzer bir gösteriden söz ediliyor mu?", "Lodosun yönü ve kulenin yüksekliği anlatıyla tutarlı mı?", "Hikâye okul kitaplarına ne zaman girdi?"]
      },
      kaynakca: [
        { metin: "Kaçar, M. (1998). \"Hezarfen Ahmed Çelebi.\" TDV İslâm Ansiklopedisi, c. 17.", url: "https://islamansiklopedisi.org.tr/hezarfen-ahmed-celebi" },
        { metin: "Koç Üniversitesi ANAMED. \"Hezârfen Ahmed Çelebi.\"", url: "https://anamed.ku.edu.tr/?p=9682" },
        { metin: "\"Hezârfen Ahmed Çelebi.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Hez%C3%A2rfen_Ahmed_%C3%87elebi" },
        { metin: "\"Hezarfen Ahmet Çelebi kimdir?\" Yeni Akit.", url: "https://www.yeniakit.com.tr/biyografi/hezarfen-ahmet-celebi" },
        { metin: "\"Istanbul Beneath My Wings.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Istanbul_Beneath_My_Wings" }
      ],
      saha: { erisim: "Müze, biletli", foto: 4, roportaj: "Galata esnafı, Doğancılar sakinleri, havacılık meraklıları", not: "Kuleden Doğancılar'a ve Doğancılar'dan kuleye karşılıklı iki kare çekin." }
    },

    {
      id: "sultanahmet", no: "RİV-İST-006",
      baslik: "Altın mı, altı mı?",
      alt: "Sultanahmet Camii'nin minareleri ve bir yanlış duyma hikâyesi",
      mekan: "Sultanahmet Camii", ilce: "Fatih", mekanTuru: "İbadet yapısı", kategori: "Şehir efsanesi",
      konum: [41.0054, 28.9768], adres: "At Meydanı, Sultanahmet",
      olay: { yil: 1609, metin: "1609–1616 · İnşa süreci", kesin: true },
      belge: { yil: null, metin: "Bilinmiyor · Güncel rehber ve haber metinlerinde yaygın" },
      belgelenme: "sozlu", kaynakTurleri: ["Gazete ve haber"],
      motif: "minare", oneCikan: false,
      ozet: "Sultan I. Ahmed altın minare ister, mimar 'altı' duyar. Hikâye neredeyse her rehberde anlatılır; yazılı kökeni ise belirsizdir.",
      etiketler: ["minare", "Sedefkâr Mehmed Ağa", "I. Ahmed", "cinas", "Mekke"],
      mekanMetni: "At Meydanı'nın kenarında, Ayasofya'nın karşısında; Mimar Sedefkâr Mehmed Ağa'nın eseri. Altı minaresi ve iç mekânındaki mavi ağırlıklı çinileriyle tanınır.",
      mimari: ["Altı minare, toplam 16 şerefe", "Dört büyük minare üçer, ön cephedeki iki minare ikişer şerefeli", "İç mekânda mavi ağırlıklı çini süsleme"],
      ziyaret: "İbadet saatlerinde ziyaretçi girişi kısıtlanır.",
      hikaye: [
        "Sultan I. Ahmed, minarelerin altından yapılmasını ister. Altının bütçeyi aşacağını gören mimar Sedefkâr Mehmed Ağa emri 'altın' yerine 'altı' olarak duyar ya da duymuş gibi yapar. Sonuç: altı minareli bir cami.",
        "Hikâyenin ikinci perdesi Mekke'de geçer. O dönemde altı minareli tek cami Mescid-i Haram olduğu için yeni camiye itiraz edilir. Rivayete göre çözüm, Mekke'ye yedinci bir minare eklemektir."
      ],
      varyantlar: ["Yanlış duyma: mimar 'altın'ı 'altı' anlar.", "Bilinçli kurnazlık: mimar bütçeyi korumak için duymamış gibi yapar.", "Mekke'nin yedinci minaresi: itirazı yatıştıran çözüm."],
      tarihsel: [
        "Cami 1609'da başlayıp 1616'da tamamlandı; 1617'de ibadete açıldığı da aktarılır. Halk onu ilk yıllarda 'Yeni Cami' diye anıyordu.",
        "Sultan I. Ahmed, cami açıldıktan kısa bir süre sonra 28 yaşında öldü. Altı minare, imparatorluk iddiasının ve tasarım cesaretinin bir ifadesi olarak yorumlanır.",
        "Kelime oyunu çağdaş Türkçede kusursuz işler. Osmanlı yazısında 'altın' ile 'altı'nın farklı yazıldığını düşünürsek, hikâyenin sözlü bir şaka olarak doğmuş olabileceği sorusu araştırmaya değer."
      ],
      kronoloji: [
        { yil: 1609, metin: "İnşaat başlar." },
        { yil: 1616, metin: "Tamamlanır; 1617'de ibadete açıldığı da aktarılır." },
        { yil: 1617, metin: "Sultan I. Ahmed 28 yaşında ölür." }
      ],
      arsiv: [
        { tur: "Haber", baslik: "Sultanahmet Camii'nin tarihi nedir?", kunye: "istanbul.com", durum: "Erişildi", url: "https://istanbul.com/tr/blog/mosques/what-is-the-history-of-the-blue-mosque" },
        { tur: "Gazete", baslik: "Gazete arşivlerinde \"altın minare\" ifadesinin ilk kullanımı", kunye: "Aranacak sözcükler: altın minare, altı minare, Sedefkâr", durum: "Taranacak", url: "https://gazetearsivi.milliyet.com.tr" }
      ],
      degerlendirme: {
        belgeli: ["Cami 1609–1616/17 arasında Sedefkâr Mehmed Ağa tarafından inşa edildi.", "Altı minare ve 16 şerefeye sahiptir."],
        belgesiz: ["Padişahın altın minare istediği ve mimarın yanlış duyduğu.", "Mekke'ye yedinci minarenin bu tartışma üzerine eklendiği."],
        sorular: ["'Altın/altı' cinasının bilinen ilk yazılı kaydı nerede?", "Kelime oyunu Osmanlı yazısında da işler mi, yoksa yalnızca sözlü bir şaka mı?"]
      },
      kaynakca: [
        { metin: "\"Sultan Ahmet Camii'nin tarihi nedir?\" istanbul.com.", url: "https://istanbul.com/tr/blog/mosques/what-is-the-history-of-the-blue-mosque" },
        { metin: "\"Sultanahmet.\" Gazete Vatan arşivi.", url: "https://www.gazetevatan.com/arsiv/sultanahmet-729414" },
        { metin: "\"Osmanlı mimarisinin ilk 6 minareli camisi: Sultanahmet.\" TRT Haber / AA.", url: "https://www.trthaber.com/haber/kultur-sanat/osmanli-mimarisinin-ilk-6-minareli-camisi-sultanahmet-686400.html" },
        { metin: "\"Sultanahmet Camii'nin altı minaresinin sırrı.\" İslam ve İhsan.", url: "https://www.islamveihsan.com/sultanahmet-camiinin-alti-minaresinin-sirri.html" }
      ],
      saha: { erisim: "Açık; ibadet saatleri", foto: 5, roportaj: "Rehberler: hikâyeyi nasıl anlattıklarını kaydedin", not: "At Meydanı'ndan altı minarenin tamamını kadraja alan açıyı arayın." }
    },

    {
      id: "rumelihisari", no: "RİV-İST-007",
      baslik: "Rumeli Hisarı'nın gizli imzası",
      alt: "Kale planının yukarıdan bakınca bir isim okuttuğu rivayeti",
      mekan: "Rumeli Hisarı", ilce: "Sarıyer", mekanTuru: "Kale ve hisar", kategori: "Şehir efsanesi",
      konum: [41.0848, 29.0566], adres: "Rumelihisarı, Yahya Kemal Cad.",
      olay: { yil: 1452, metin: "1452 · Dört ayda inşa", kesin: true },
      belge: { yil: null, metin: "Bilinmiyor" },
      belgelenme: "sozlu", kaynakTurleri: ["Gazete ve haber", "Arşiv çizimi"],
      motif: "hisar", oneCikan: false,
      ozet: "Kalenin kuleleri ve surları yukarıdan bakıldığında eski bir Arap yazısıyla 'Muhammed' adını oluşturuyormuş. Anlatı çok yaygın; sağlam bir belgesi yok.",
      etiketler: ["Boğazkesen", "II. Mehmed", "kufi", "plan", "1452"],
      mekanMetni: "Boğaz'ın en dar noktasında, Anadolu Hisarı'nın tam karşısında. Bugün müze ve açık hava etkinlik alanı olarak kullanılıyor.",
      mimari: ["Halil Paşa, Zağanos Paşa ve Saruca Paşa'ya atfedilen üç büyük kule", "Yamaca tırmanan surlar ve küçük burçlar", "Avlu içinde Osmanlı sarnıcı"],
      ziyaret: "Müze; restorasyon dönemlerinde bazı bölümler kapalı olabilir.",
      hikaye: [
        "Rivayete göre hisarın kuleleri ve surları yukarıdan bakıldığında köşeli kufi yazıyla 'Muhammed' adını, bazı anlatılarda ise padişahın kendi adını da okutur. Kale, taşa yazılmış bir imzadır.",
        "Başka katmanlar da vardır: İlk tuğlanın keçi kanıyla imzalandığı, inşaatı hızlandırmak için Sultan II. Mehmed'in bizzat taş taşıdığı anlatılır."
      ],
      varyantlar: ["Yazı-plan: surlar 'Muhammed' adını yazar.", "Kanla imza: ilk tuğlaya atılan imza.", "Taş taşıyan sultan: işçileri hızlandıran padişah."],
      tarihsel: [
        "II. Mehmed, kalenin inşasını Mart 1452'de başlattı; temelin 15 Nisan 1452'de atıldığı ve yapının Ağustos'ta tamamlandığı kabul edilir. Belgelere göre yüzlerce usta ve binlerce işçi gece gündüz çalıştı.",
        "Kaynaklarda Kulle-i Cedide, Yenice Hisar ve Boğazkesen gibi adlarla anılan hisar, kuşatma sırasında Karadeniz'den gelecek yardımı kesmek için Boğaz'ın en dar noktasına kuruldu.",
        "SALT Araştırma arşivinde hisarın kule planları ve kesit çizimleri bulunuyor. Plan iddiası, bu ölçekli çizimler üzerinden sınanabilir."
      ],
      kronoloji: [
        { yil: 1452, metin: "Mart–Ağustos: hisar inşa edilir." },
        { yil: 1453, metin: "Kuşatma sırasında Boğaz denetlenir." }
      ],
      arsiv: [
        { tur: "Arşiv çizimi", baslik: "Rumeli Hisarı kule planları ve kesit çizimleri", kunye: "SALT Araştırma · kâğıt üzerine çini mürekkebi", durum: "Erişildi", url: "https://archives.saltresearch.org/handle/123456789/72437" },
        { tur: "Kayıt", baslik: "Archnet: Rumeli Hisarı", kunye: "Yapı kaydı, 1452/856", durum: "Erişildi", url: "https://archnet.org/sites/1974" }
      ],
      degerlendirme: {
        belgeli: ["Hisar 1452'de birkaç ay içinde inşa edildi.", "Amacı Boğaz'dan gelecek yardımı kesmekti."],
        belgesiz: ["Planın bir isim yazdığı.", "İlk tuğlanın keçi kanıyla imzalandığı.", "Padişahın bizzat taş taşıdığı."],
        sorular: ["Ölçekli plan gerçekten bir isim okutuyor mu? SALT'taki çizimlerle karşılaştırın.", "Hava fotoğrafı yokken 'yukarıdan bakınca' iddiası nasıl kurulmuş olabilir?"]
      },
      kaynakca: [
        { metin: "\"Rumeli Hisarı tarihi.\" Webtekno.", url: "https://www.webtekno.com/rumeli-hisari-tarihi-h130504.html" },
        { metin: "\"Rumeli Fortress Istanbul: 9 facts worth knowing.\" ListeList.", url: "https://listelist.com/rumeli-fortress-istanbul/" },
        { metin: "Stamper, P. \"Rumeli Fortress.\" History Hit.", url: "https://www.historyhit.com/locations/rumeli-fortress/" },
        { metin: "SALT Araştırma. Rumeli Hisarı kule planları ve kesit çizimleri.", url: "https://archives.saltresearch.org/handle/123456789/72437" }
      ],
      saha: { erisim: "Müze", foto: 5, roportaj: "Rumelihisarı sakinleri, balıkçılar", not: "Plan iddiası için drone yerine arşiv çizimlerini kullanın; drone uçuşu izne tabidir." }
    },

    {
      id: "yedikule", no: "RİV-İST-008",
      baslik: "Yedikule'nin Kanlı Kuyusu",
      alt: "Belgelenmiş bir trajedinin etrafında büyüyen sesler",
      mekan: "Yedikule Hisarı", ilce: "Fatih", mekanTuru: "Kale ve hisar", kategori: "Paranormal anlatı",
      konum: [40.9935, 28.9230], adres: "Yedikule, Kale Sok.",
      olay: { yil: 1622, metin: "1622 · Genç Osman'ın öldürülmesi", kesin: true },
      belge: { yil: null, metin: "Çığlık anlatısının ilk kaydı tespit edilmedi" },
      belgelenme: "kismi", kaynakTurleri: ["Ansiklopedi", "Gazete ve haber", "Akademik"],
      motif: "zindan", oneCikan: true,
      ozet: "II. Osman 1622'de burada öldürüldü; bu belgeli. Kesik başların atıldığı söylenen Kanlı Kuyu'nun yeri ise bilinmiyor, gece duyulduğu anlatılan çığlıklar da.",
      etiketler: ["Genç Osman", "Kanlı Kuyu", "zindan", "yeniçeri", "Altın Kapı"],
      mekanMetni: "Kara surlarının Marmara ucunda, Altın Kapı'yı içine alan yedi kuleli hisar. Kulelerin dördü Bizans surlarından, üçü Osmanlı dönemine ait yuvarlak kulelerdir.",
      mimari: ["Bizans dönemi Altın Kapı", "Köşeli Bizans kuleleri ve yuvarlak Osmanlı kuleleri", "Yazılı Kule: mahkûmların duvar yazıları"],
      ziyaret: "Müze; restorasyonun ilerleyişine göre açık bölümler değişebilir.",
      hikaye: [
        "Yedikule, şehrin 'çığlıkların yükseldiği yer' diye anılan mekânlarından biridir. Gece surların içinden sesler duyulduğu anlatılır.",
        "Anlatının merkezinde Kanlı Kuyu vardır: İdam edilenlerin kesik başlarının atıldığı söylenen kuyu. Pek çok kişi onu Yazılı Kule'de arar.",
        "Uzmanlar ise anlaşamıyor: Bir kısmı kuyunun Genç Osman Kulesi'nde olduğunu düşünüyor, bir kısmı yerinin bilinmediğini söylüyor. Belgelenmiş bir trajedi, belirsiz bir mekânla birleşince rivayet için en verimli zemin oluşuyor."
      ],
      varyantlar: ["Çığlıklar: gece surlardan gelen sesler.", "Kanlı Kuyu: kesik başların atıldığı kuyu.", "Genç Osman'ın odası: padişahın öldürüldüğü hücre."],
      tarihsel: [
        "II. Osman (1604–1622), yeniçeri ocağını denetim altına almak isteyince 1622'deki ayaklanmada tahttan indirildi, Yedikule'ye götürüldü ve 20 Mayıs 1622'de burada öldürüldü.",
        "Hisar uzun süre devlet zindanı olarak kullanıldı; kayıtlara göre 1820'lere kadar burada mahkûm tutuldu. Napolyon savaşları sırasında Fransız esirler de burada kaldı.",
        "Kanlı Kuyu'nun yeri konusunda müze ve kazı uzmanlarının farklı görüşleri basına yansıdı."
      ],
      kronoloji: [
        { yil: 1622, metin: "II. Osman burada öldürülür." },
        { yil: 1800, metin: "Napolyon savaşları sırasında Fransız esirler." },
        { yil: 1820, metin: "Kayıtlara göre 1820'lere kadar mahkûm tutulur." }
      ],
      arsiv: [
        { tur: "Akademik", baslik: "Yazılı Kule: The Yedikule Prison", kunye: "Harvard Üniversitesi sergi sayfası", durum: "Erişildi", url: "https://hum54-15.omeka.fas.harvard.edu/exhibits/show/yedikulefortress/yazilikule" },
        { tur: "Haber", baslik: "A dark fortress that time forgot", kunye: "CTV News · Kanlı Kuyu tartışması", durum: "Erişildi", url: "https://www.ctvnews.ca/lifestyle/article/a-dark-fortress-that-time-forgot-is-rising-from-the-ruins-of-empires/" },
        { tur: "Gazete", baslik: "Gazete arşivlerinde Yedikule ve \"çığlık\" anlatıları", kunye: "Aranacak sözcükler: Yedikule, zindan, Kanlı Kuyu, perili", durum: "Taranacak", url: "https://gazetearsivi.milliyet.com.tr" }
      ],
      degerlendirme: {
        belgeli: ["II. Osman 1622'de Yedikule'de öldürüldü.", "Hisar uzun süre devlet zindanı olarak kullanıldı."],
        belgesiz: ["Kanlı Kuyu'nun kesin yeri.", "Gece çığlıkların duyulduğu."],
        sorular: ["Bekçiler ve çevre sakinleri hangi sesleri anlatıyor, ne zamandan beri?", "Kanlı Kuyu tartışmasında uzmanlar hangi kaynaklara dayanıyor?"]
      },
      kaynakca: [
        { metin: "\"Osman II.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Osman_II" },
        { metin: "\"Yedikule Fortress.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Yedikule_Fortress" },
        { metin: "\"Yazılı Kule: The Yedikule Prison.\" Harvard University.", url: "https://hum54-15.omeka.fas.harvard.edu/exhibits/show/yedikulefortress/yazilikule" },
        { metin: "\"İstanbul'un en eski açık hava müzesi: Yedikule Hisarı.\" NTV.", url: "https://www.ntv.com.tr/seyahat/galeri-istanbulun-en-eski-acik-hava-muzesi-yedikule-hisari,D8ahD0fztkSiaOZa8zz2Fg" },
        { metin: "\"Yedikule Zindanları hakkında bilmeniz gerekenler.\" ListeList.", url: "https://listelist.com/yedikule-zindanlari" }
      ],
      saha: { erisim: "Müze", foto: 5, roportaj: "Müze görevlileri, Yedikule bostancıları, mahalle sakinleri", not: "Surların akşam ışığı güçlü. Gece çekimi için ekip hâlinde ve güvenli bir rota belirleyerek gidin." }
    },

    {
      id: "perilikosk", no: "RİV-İST-009",
      baslik: "Perili Köşk: yarım kalmış bir ev",
      alt: "Bir inşaatın tamamlanamaması nasıl bir hayalet hikâyesine dönüştü?",
      mekan: "Yusuf Ziya Paşa Köşkü", ilce: "Sarıyer", mekanTuru: "Köşk ve konak", kategori: "Paranormal anlatı",
      konum: [41.0892, 29.0544], adres: "Baltalimanı Hisar Cad., Rumelihisarı",
      olay: { yil: 1910, metin: "1910–1914 · İnşaat ve yarım kalış", kesin: true },
      belge: { yil: 2003, metin: "2003 · Basında 'Perili Köşk' adıyla (şimdilik tespit edilen en eski kayıt, ilk kayıt değil)", kesin: false },
      belgelenme: "kismi", kaynakTurleri: ["Resmî kurum", "Gazete ve haber", "Kurum yayını"],
      motif: "kosk", oneCikan: true,
      ozet: "Kırmızı tuğlalı, şatoyu andıran köşkün inşaatı I. Dünya Savaşı yıllarında yarım kaldı; uzun süre boş kalınca adı 'Perili Köşk'e çıktı. Kıskanç bir paşa ve saklanan bir güzel hikâyesi sonradan eklendi.",
      etiketler: ["Yusuf Ziya Paşa", "Borusan", "perili", "Rumelihisarı", "1910"],
      mekanMetni: "Rumelihisarı'nda, Fatih Sultan Mehmet Köprüsü'nün Avrupa ayağının önünde yükselen kırmızı tuğla yapı. Hafta içi Borusan Holding'in yönetim merkezi, hafta sonu Borusan Contemporary müzesi.",
      mimari: ["Kırmızı tuğla, şatoyu andıran kuleli kütle", "Kaynaklara göre 9 ya da 10 katlı", "1995–2000 arasında restore edildi"],
      ziyaret: "Müze hafta sonları açık. 19 Eylül 2026'dan itibaren köşkün adından ilham alan 'Perili' sergisine ev sahipliği yapıyor; güncel saatler kurumun sitesinden kontrol edilmeli.",
      hikaye: [
        "Anlatıya göre Yusuf Ziya Paşa çok güzel bir kadına âşık olur. Kıskançlığından onu kimsenin görmesini istemez ve Rumelihisarı'na masallardaki şatolara benzeyen yüksek bir köşk yaptırır.",
        "Talihsizlikler peş peşe gelir: Paşa'nın ticaret gemileri batar, savaş çıkar. Rivayete göre aile üst katlara yerleşir ama alt katların inşaatı bir türlü bitmez.",
        "On yıllarca yarım ve boş duran dev yapı, mahallede ve Boğaz'dan geçenlerin gözünde 'perili' olur."
      ],
      varyantlar: ["Kıskanç paşa: sevdiği kadını saklamak için yükselen köşk.", "Batan gemiler: servetin kaybı ve yarım kalan inşaat.", "Boş ev: uzun süre kullanılmayan yapının 'perili' sayılması."],
      tarihsel: [
        "Köşkün inşaatı 1910'da başladı. Yusuf Ziya Paşa o dönemde Mısır Hidivi Abbas Hilmi Paşa'nın başmabeyincisiydi ve Osmanlı'nın Washington elçiliğini de yapmıştı.",
        "İnşaat Birinci Dünya Savaşı sırasında yarım kaldı. Kültür Envanteri kaydına göre yapı, uzun süre tamamlanamayıp boş kalınca 'Perili Köşk' olarak adlandırıldı.",
        "Aile köşkü 1990'ların başına kadar elinde tuttu. 1993'te Basri Erdoğan tarafından satın alınan yapı 1995–2000 arasında restore edildi, 2007'de Borusan Holding'in merkezi oldu ve 17 Eylül 2011'de Borusan Contemporary olarak ziyarete açıldı."
      ],
      kronoloji: [
        { yil: 1910, metin: "İnşaat başlar." },
        { yil: 1914, metin: "Birinci Dünya Savaşı; inşaat yarım kalır." },
        { yil: 1993, metin: "Basri Erdoğan tarafından satın alınır." },
        { yil: 1995, metin: "1995–2000: restorasyon." },
        { yil: 2007, metin: "Borusan Holding yönetim merkezi olur." },
        { yil: 2011, metin: "Borusan Contemporary açılır." },
        { yil: 2026, metin: "\"Perili\" sergisi (19 Eylül 2026 – 15 Ağustos 2027)." }
      ],
      arsiv: [
        { tur: "Resmî kurum", baslik: "Kültür Envanteri: Yusuf Ziya Paşa Köşkü", kunye: "Yapı kaydı", durum: "Erişildi", url: "https://kulturenvanteri.com/en/yer/yusuf-ziya-pasa-kosku/" },
        { tur: "Kurum yayını", baslik: "Borusan: Türkiye'nin ilk ofis müzesi", kunye: "Borusan Holding duyurusu", durum: "Erişildi", url: "https://www.borusan.com/en/news/borusan-contemporary-en" },
        { tur: "Gazete", baslik: "Hürriyet, \"En pahalı yapı Perili Köşk\", 5 Temmuz 2003", kunye: "Vikipedi kaynakçasında anılıyor; asıl metin doğrulanacak", durum: "Taranacak", url: null }
      ],
      degerlendirme: {
        belgeli: ["İnşaat 1910'da başladı ve savaş yıllarında yarım kaldı.", "'Perili' adı, yapının uzun süre tamamlanamayıp boş kalmasıyla ilişkilendirilir."],
        belgesiz: ["Paşanın sevdiği kadını saklamak için köşkü yükselttiği.", "Köşkte doğaüstü olaylar yaşandığı."],
        sorular: ["Mahalle sakinleri 'perili' adını ilk kimden duydu?", "Ömer Seyfettin'in Perili Köşk öyküsüyle bu yapı arasında bir bağ var mı, yoksa yalnızca ortak bir ad mı?"]
      },
      kaynakca: [
        { metin: "Kültür Envanteri. \"Yusuf Ziya Paşa Köşkü.\"", url: "https://kulturenvanteri.com/en/yer/yusuf-ziya-pasa-kosku/" },
        { metin: "Borusan Holding. \"Turkey's first office museum.\"", url: "https://www.borusan.com/en/news/borusan-contemporary-en" },
        { metin: "\"Perili Köşk.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Perili_K%C3%B6%C5%9Fk" },
        { metin: "Çelik, M. \"Nil nehrini gören perili köşk.\" Posta.", url: "https://www.posta.com.tr/magazin/pazar-postasi/nil-nehrini-goren-perili-kosk-158752" },
        { metin: "Keskin, B. \"Borusan Contemporary'de 'Perili'.\" Euronews Türkçe, 18 Eylül 2026.", url: "https://tr.euronews.com/2026/09/18/borusan-contemporaryde-perili-yapay-zeka-caginda-goruntu-ve-gerceklik" },
        { metin: "Türkiye Kültür Portalı. \"Borusan Contemporary / Perili Köşk.\"", url: "https://marmaraeah.saglik.gov.tr/EN-1160005/borusan-contemporary--haunted-mansion.html" }
      ],
      saha: { erisim: "Hafta sonu müze", foto: 5, roportaj: "Rumelihisarı sakinleri, müze çalışanları, sergi ekibi", not: "Vapurdan köprüyle birlikte geniş kare; içeride çekim kurallarını önceden sorun." }
    },

    {
      id: "yetimhane", no: "RİV-İST-010",
      baslik: "Büyükada'nın tepesindeki boş yetimhane",
      alt: "Avrupa'nın en büyük ahşap yapısı ve sessizliğine yazılan hikâyeler",
      mekan: "Prinkipo Rum Yetimhanesi", ilce: "Adalar", mekanTuru: "Kurum binası", kategori: "Paranormal anlatı",
      konum: [40.8608, 29.1231], adres: "Büyükada, Hristos Tepesi",
      olay: { yil: 1964, metin: "1964 sonrası · Yapı boşaldıktan sonra", kesin: false },
      belge: { yil: 2010, metin: "2000'ler–2010'lar · İnternet ve basında 'korku filmi gibi' nitelemeleri", kesin: false },
      belgelenme: "kismi", kaynakTurleri: ["Ansiklopedi", "Gazete ve haber", "Hukuki belge"],
      motif: "yetimhane", oneCikan: true,
      ozet: "Otel olarak yapıldı, hiç otel olarak işletilmedi; 1903'ten 1964'e yetimhane oldu, sonra boş kaldı. Hayalet hikâyeleri bu boşluktan doğar; belgelenmiş tarihi ise hikâyelerden daha çarpıcıdır.",
      etiketler: ["Prinkipo", "Vallaury", "ahşap", "Patrikhane", "AİHM"],
      mekanMetni: "Büyükada'nın güneyindeki tepenin üzerinde; beş katlı, 206 odalı ahşap yapı. Avrupa'nın en büyük ahşap binası olarak anılır.",
      mimari: ["Mimar Alexandre Vallaury", "Beş kat, 206 oda", "Yaklaşık 20.000 m² ahşap yapı"],
      ziyaret: "Yıkılma tehlikesi nedeniyle kapalıdır; yalnızca çevre yolundan dışarıdan görülebilir. İçeri girmek hem tehlikeli hem yasaktır.",
      hikaye: [
        "Yapı, Türkçe ve yabancı internet içeriklerinde sıkça 'perili' ya da 'korku filmi gibi' sıfatlarıyla anılıyor. Bu dosyanın ilk saha görevi, adada gerçekte hangi hikâyelerin anlatıldığını kayda geçirmek.",
        "Belgelenmiş hikâye zaten bir romanı andırıyor: Orient Express'i işleten şirket için lüks otel ve kumarhane olarak tasarlanan bina hiç otel olmadı. Bir bankerin eşi Eleni Zarifi binayı satın alıp Rum Patrikhanesi'ne bağışladı.",
        "Altmış yıl boyunca yetim çocukların yurdu olan yapı 1964'te kapandı. Yarım yüzyılı aşan sessizlik, rivayetin asıl yazarı oldu."
      ],
      varyantlar: ["Hiç açılmayan otel: kullanılmadan el değiştiren saray.", "Yetimlerin yurdu: 1903–1964 arası hayat.", "Perili bina: boş kaldıktan sonra yayılan anlatılar."],
      tarihsel: [
        "Bina, Fransız-Osmanlı mimar Alexandre Vallaury tarafından 1898'de, Compagnie Internationale des Wagons-Lits şirketi için Prinkipo Palace adlı lüks otel ve kumarhane olarak tasarlandı.",
        "1903'ten 1964'e kadar yetimhane olarak hizmet verdi; tarihi boyunca yaklaşık 5.800 yetim çocuğa ev sahipliği yaptığı belirtiliyor.",
        "Uzun mülkiyet davası, 2010'da Avrupa İnsan Hakları Mahkemesi'nin binanın Patrikhane'ye iadesine hükmetmesiyle sonuçlandı. Restorasyon projesi 2022'de Koruma Kurulu'ndan onay aldı; yapı Europa Nostra'nın en çok tehlike altındaki yedi miras alanı arasında gösterildi."
      ],
      kronoloji: [
        { yil: 1898, metin: "Prinkipo Palace oteli olarak inşa edilir." },
        { yil: 1903, metin: "Yetimhane olarak açılır." },
        { yil: 1964, metin: "Yetimhane kapanır." },
        { yil: 2010, metin: "AİHM, Patrikhane'ye iadeye hükmeder." },
        { yil: 2022, metin: "Restorasyon projesi onaylanır." }
      ],
      arsiv: [
        { tur: "Ansiklopedi", baslik: "Prinkipo Greek Orthodox Orphanage", kunye: "Wikipedia", durum: "Erişildi", url: "https://en.wikipedia.org/wiki/Prinkipo_Greek_Orthodox_Orphanage" },
        { tur: "Haber", baslik: "Restoration project of historic Greek Prinkipo orphanage approved", kunye: "Greek City Times, 2022", durum: "Erişildi", url: "https://greekcitytimes.com/2022/08/31/restoration-project-of-historic-greek-prinkipo-orphanage-approved/" },
        { tur: "Hukuki belge", baslik: "AİHM kararı (2010)", kunye: "Karar metni HUDOC veritabanında aranacak", durum: "Taranacak", url: null }
      ],
      degerlendirme: {
        belgeli: ["1898'de otel olarak inşa edildi, 1903–1964 arasında yetimhane oldu.", "Tarihi boyunca binlerce yetim çocuğa ev sahipliği yaptı.", "Mülkiyet davası 2010'da AİHM kararıyla sonuçlandı."],
        belgesiz: ["Yapıda doğaüstü olaylar yaşandığı."],
        sorular: ["Adada yaşayan Rum topluluğu yapıyı nasıl hatırlıyor?", "'Perili' anlatısı yetimhane kapandıktan ne kadar sonra ortaya çıktı?", "Adada tur yapan rehberler ziyaretçilere ne anlatıyor?"]
      },
      kaynakca: [
        { metin: "\"Prinkipo Greek Orthodox Orphanage.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Prinkipo_Greek_Orthodox_Orphanage" },
        { metin: "\"Prinkipo Orphanage.\" Atlas Obscura.", url: "https://www.atlasobscura.com/places/prinkipo-orphanage" },
        { metin: "\"Restoration project of historic Greek Prinkipo orphanage approved.\" Greek City Times, 2022.", url: "https://greekcitytimes.com/2022/08/31/restoration-project-of-historic-greek-prinkipo-orphanage-approved/" },
        { metin: "\"First look into Istanbul's Greek orphanage after decades.\" Daily Sabah.", url: "https://www.dailysabah.com/gallery/first-look-into-istanbuls-greek-orphanage-after-decades/images?gallery_image=60314" },
        { metin: "\"The Büyükada Greek Orphanage to be turned into a hotel.\" Bianet.", url: "https://bianet.org/haber/the-buyukada-greek-orphanage-to-be-turned-into-a-hotel-308228" }
      ],
      saha: { erisim: "Yalnızca dışarıdan; yapı kapalı ve tehlikeli", foto: 5, roportaj: "Ada sakinleri, Rum cemaati temsilcileri, ada rehberleri", not: "Çit dışından uzun odakla çekin. Yapıya girmeye çalışmayın." }
    },

    {
      id: "vordonisi", no: "RİV-İST-011",
      baslik: "Kayıp ada Vordonisi",
      alt: "1010 depreminde battığı söylenen manastır ve İstanbul'un onuncu adası",
      mekan: "Vordonisi kayalıkları", ilce: "Maltepe", mekanTuru: "Ada ve kıyı", kategori: "Kayıp yer",
      konum: [40.937, 29.098], adres: "Küçükyalı–Bostancı açıkları",
      olay: { yil: 1010, metin: "1010 · Büyük İstanbul depremi", kesin: true },
      belge: { yil: null, metin: "Bizans kaynakları taranacak" },
      belgelenme: "kismi", kaynakTurleri: ["Gazete ve haber", "Uzman görüşü"],
      motif: "ada", oneCikan: false,
      ozet: "Prens Adaları'nın onuncusu olduğu söylenen Vordonisi, 1010'daki büyük depremle üzerindeki manastırla birlikte sulara gömüldü. Bostancı açığındaki kayalık ve küçük fener, onun kalıntısı olarak anılıyor.",
      etiketler: ["batık ada", "deprem", "manastır", "Bostancı", "su altı"],
      mekanMetni: "Küçükyalı ile Bostancı arasındaki kıyının yaklaşık bir kilometre açığında, Büyük ve Küçük Vordonisi diye anılan kayalıklar. Bostancı'dan adalara giden vapurdan görülen küçük fener bu kayalıkların üzerinde.",
      mimari: ["Su altında manastıra ait olduğu düşünülen kalıntılar", "Kayalık üzerinde seyir feneri", "Bizanslılar 'Küçük Ada', Osmanlılar 'Batık Manastır Kayalıkları' diye anmış"],
      ziyaret: "Yalnızca kıyıdan ya da vapurdan görülür. Dalış yalnızca lisanslı ekiplerle ve resmî izinle yapılabilir.",
      hikaye: [
        "Kıyıdan bakan biri için hikâye çok basit: Adalar dokuz değil, ondur. Onuncusu suyun altında bekler.",
        "Anlatıya göre 1010'daki büyük depremde ada, üzerindeki manastır ve keşişlerle birlikte bir anda sulara gömüldü. Bostancı'dan Büyükada'ya giden vapurun yanından geçtiği küçük fener, kayıp adanın tepesinde durur.",
        "Rivayeti benzerlerinden ayıran şey, bilimle kurduğu ilişki: Deprem uzmanları aynı fay hatlarının bugün de risk taşıdığına dikkat çekiyor."
      ],
      varyantlar: ["Batık manastır: keşişlerle birlikte suya gömülen ada.", "Onuncu ada: haritalardan silinen kardeş.", "Uyarı: diğer adaların da başına gelebilecek bir felaket."],
      tarihsel: [
        "Hürriyet Daily News'ün aktardığına göre Bizanslılar adaya 'Küçük Ada', Osmanlılar 'Batık Manastır Kayalıkları', denizciler 'Bostancı Kayalıkları' dedi. Adanın Bizans döneminde sürgün yeri olarak kullanıldığı da düşünülüyor.",
        "2015'te bir su altı ekibi kayalıkları görüntüledi ve bölgenin su sporları turizmine açılması amacıyla çalışmalar yaptı. Maltepe Belediyesi, Uludağ, İstanbul ve Düzce üniversiteleriyle birlikte bir araştırma girişimi başlattı.",
        "İTÜ'den Prof. Dr. Ahmet Ercan, adanın üzerindeki kırıklar nedeniyle yıkıldığını ve aynı kırıkların başka adaları da etkileyebileceğini söyledi. Diğer adalar granit üzerindeyken Vordonisi'nin alüvyon zemin nedeniyle battığı da aktarılan görüşler arasında."
      ],
      kronoloji: [
        { yil: 1010, metin: "Büyük deprem; adanın battığı aktarılır." },
        { yil: 2015, metin: "Su altı ekibi kayalıkları görüntüler." }
      ],
      arsiv: [
        { tur: "Haber", baslik: "Istanbul's lost island may come to light", kunye: "Hürriyet Daily News", durum: "Erişildi", url: "https://hurriyetdailynews.com/istanbuls-lost-island-may-come-to-light-89914" },
        { tur: "Haber", baslik: "Kayıp ada gibi Heybeli de batabilir", kunye: "Haber7 · Ahmet Ercan'ın görüşleri", durum: "Erişildi", url: "https://www.haber7.com/teknoloji/haber/68088-kayip-ada-gibi-heybeli-de-batabilir" },
        { tur: "Kitap", baslik: "Bizans kaynaklarında Vordonisi manastırı", kunye: "Bizans tarihçileri ve patrikhane kayıtları taranacak", durum: "Taranacak", url: null }
      ],
      degerlendirme: {
        belgeli: ["Kayalıklar ve su altı kalıntıları bugün de mevcut; dalgıçlarca görüntülendi.", "Bölge Marmara'daki fay hatlarına yakındır."],
        belgesiz: ["Adanın tam olarak 1010 depreminde ve tek seferde battığı.", "Manastırın keşişlerle birlikte battığı."],
        sorular: ["Bizans kaynaklarında Vordonisi manastırı nasıl anılıyor?", "Kıyıdaki balıkçılar kayalıklara ne ad veriyor, ne anlatıyor?"]
      },
      kaynakca: [
        { metin: "\"Istanbul's lost island may come to light.\" Hürriyet Daily News.", url: "https://hurriyetdailynews.com/istanbuls-lost-island-may-come-to-light-89914" },
        { metin: "\"Submerged island in Bosphorus sees daylight.\" Daily Sabah, 2015.", url: "https://www.dailysabah.com/life/2015/10/16/submerged-island-in-bosphorus-sees-daylight" },
        { metin: "\"İstanbul'un su altında kalan gizemli adası dalgıçlar tarafından görüntülendi.\" CNN Türk.", url: "https://cnnturk.com/turkiye/istanbulun-su-altinda-kalan-gizemli-adasi-dalgiclar-tarafindan-goruntulendi-1487262" },
        { metin: "\"Kayıp ada gibi Heybeli de batabilir.\" Haber7.", url: "https://www.haber7.com/teknoloji/haber/68088-kayip-ada-gibi-heybeli-de-batabilir" },
        { metin: "\"Kayıp ada Vordonisi gün yüzüne çıkarılacak.\" Türkiye Gazetesi.", url: "https://www.turkiyegazetesi.com.tr/gundem/kayip-ada-vordonisi-gun-yuzune-cikarilacak-349845" },
        { metin: "Gültekin, S. \"İstanbul'un kayıp adası: Vordonisi.\" Posta.", url: "https://www.posta.com.tr/yazarlar/sadik-gultekinle-dogru-tercih/istanbulun-kayip-adasi-vordonisi-2615344" }
      ],
      saha: { erisim: "Kıyıdan ya da vapurdan", foto: 3, roportaj: "Bostancı ve Küçükyalı balıkçıları, dalış kulüpleri", not: "Bostancı–Adalar vapurundan feneri ve kayalığı çekin; sakin denizde kıyıdan uzun odak kullanın." }
    },

    {
      id: "karacaahmet", no: "RİV-İST-012",
      baslik: "Karacaahmet'in servileri arasında",
      alt: "İstanbul'un en eski mezarlıklarından birinde anlatılan hikâyelerin izinde",
      mekan: "Karacaahmet Mezarlığı", ilce: "Üsküdar", mekanTuru: "Mezarlık", kategori: "Halk inancı ve menkıbe",
      konum: [41.0111, 29.0261], adres: "Selimiye–Tunusbağı arası, Üsküdar",
      olay: { yil: 1350, metin: "14. yüzyıl · Karaca Ahmed'in yaşadığı söylenen dönem", kesin: false },
      belge: { yil: null, metin: "Halk anlatılarının yazılı kaydı tespit edilmedi" },
      belgelenme: "sozlu", kaynakTurleri: ["Ansiklopedi", "Akademik", "Gazete ve haber"],
      motif: "mezarlik", oneCikan: false,
      ozet: "Mezarlığa adını veren Karaca Ahmed'in kim olduğu bile tartışmalı. Serviler, eğilmiş mezar taşları ve yüzyıllık yollar, şehrin ölümle kurduğu ilişkiyi anlatan hikâyelerin sahnesi.",
      etiketler: ["mezarlık", "servi", "Ayrılık Çeşmesi", "surre alayı", "Üsküdar"],
      mekanMetni: "Üsküdar'da geniş bir alana yayılan tarihî mezarlık. Servi başta olmak üzere çınar, meşe ve defne ağaçlarıyla bir orman görünümündedir; İstanbul Büyükşehir Belediyesi tarafından yönetilir.",
      mimari: ["Beş büyük bölge: Miskinler, Saraçlar Çeşmesi, Şehitlik, Musalla, Duvardibi", "Çeşmeler, namazgâhlar ve tekkeler", "Mevcut mezar taşlarının büyük kısmı 19. yüzyıla ait"],
      ziyaret: "Açık alan. Defin ve ziyaret yapan ailelere saygı gösterilmeli; mezar taşlarına basılmamalı, cenazeler fotoğraflanmamalı.",
      hikaye: [
        "Mezarlığa adını veren Karaca Ahmed, farklı anlatılarda farklı kimliklerle anılır. Tarihçi İbrahim Hakkı Konyalı onun Orhan Gazi döneminde yaşadığını ve komutanlarından biri olduğunu kaydeder.",
        "Mezarlığın içinden geçen eski yol, ordunun sefere çıktığı ve surre alayının yola koyulduğu güzergâhtı. Yolun ucundaki Ayrılık Çeşmesi'nin adının, burada yapılan vedalaşmalardan geldiği anlatılır.",
        "Bu dosyanın asıl malzemesi henüz toplanmadı: mezarlık görevlilerinin, mezar taşı ustalarının ve Üsküdarlıların belirli mezarlar ve köşeler hakkında anlattıkları."
      ],
      varyantlar: ["Karaca Ahmed'in kimliği: komutan, derviş ya da ikisi birden.", "Ayrılık Çeşmesi: vedalaşmaların yeri.", "Toplanacak: mezarlık çalışanlarının anlatıları."],
      tarihsel: [
        "Mezarlığın 14. yüzyılın ortasından beri kullanıldığı kabul edilir; bir milyonu aşkın defin yapıldığı belirtilir. Alanın büyüklüğü kaynaklarda farklı veriliyor: Bazıları 750 dönüm, bazıları 3 km² diyor.",
        "TDV İslâm Ansiklopedisi'ne göre mezarlık, Cumhuriyet dönemindeki imar faaliyetleriyle küçüldü; Tunusbağı Caddesi'ndeki 1681 tarihli Hacı Fâik Bey Çeşmesi bugün mezarlığın başlangıcını oluşturuyor.",
        "1942'de Türk Tarih Kurumu, mezarlıktaki kitabelerin tespiti için bir çalışma başlattı. Mezarlığın son parçalarından Ayrılık Çeşmesi Mezarlığı'nın harap durumu basına yansıdı."
      ],
      kronoloji: [
        { yil: 1350, metin: "14. yüzyıl ortası: mezarlığın başlangıcı." },
        { yil: 1681, metin: "Hacı Fâik Bey Çeşmesi (1092/1681)." },
        { yil: 1942, metin: "Türk Tarih Kurumu kitabeleri tespit çalışması başlatır." }
      ],
      arsiv: [
        { tur: "Ansiklopedi", baslik: "TDV İslâm Ansiklopedisi, \"Karacaahmet Mezarlığı\"", kunye: "Madde", durum: "Erişildi", url: "https://islamansiklopedisi.org.tr/karacaahmet-mezarligi" },
        { tur: "Akademik", baslik: "Kucur, S. S. \"İstanbul'un tarihî Müslüman mezarlıkları\"", kunye: "Büyük İstanbul Tarihi", durum: "Erişildi", url: "https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-tarihi-musluman-mezarliklari-184.pdf" },
        { tur: "Akademik", baslik: "Karacaahmet Mezarlığı üzerine makale", kunye: "DergiPark · Mustafa Genç", durum: "Erişildi", url: "https://dergipark.org.tr/tr/download/article-file/2633498" }
      ],
      degerlendirme: {
        belgeli: ["Mezarlık 14. yüzyıldan beri kullanılıyor.", "Ordunun ve surre alayının güzergâhı mezarlıktan geçiyordu."],
        belgesiz: ["Karaca Ahmed'in kimliğine dair anlatıların çoğu.", "Ayrılık Çeşmesi adının vedalaşmalardan geldiği."],
        sorular: ["Mezarlık görevlileri ve çevre sakinleri hangi mezarlar hakkında hikâye anlatıyor?", "Hikâyeler mezarlığın hangi bölgelerinde yoğunlaşıyor?"]
      },
      kaynakca: [
        { metin: "\"Karacaahmet Mezarlığı.\" TDV İslâm Ansiklopedisi.", url: "https://islamansiklopedisi.org.tr/karacaahmet-mezarligi" },
        { metin: "\"Karacaahmet Cemetery.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/Karacaahmet_Cemetery" },
        { metin: "Kucur, S. S. \"İstanbul'un tarihî Müslüman mezarlıkları.\" Büyük İstanbul Tarihi.", url: "https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-tarihi-musluman-mezarliklari-184.pdf" },
        { metin: "\"Osmanlı İstanbul'unda tüm camilerin kulağı bu küçük mescitte...\" Habertürk.", url: "https://www.haberturk.com/osmanli-istanbulunda-tum-camilerin-kulagi-bu-kucuk-mescitte-okunan-ezan-sesindeydi-2538837" },
        { metin: "\"400 yıllık Ayrılık Çeşmesi Mezarlığı harabeye döndü.\" Türkiye Gazetesi.", url: "https://www.turkiyegazetesi.com.tr/yasam/817975.aspx" }
      ],
      saha: { erisim: "Açık", foto: 4, roportaj: "Mezarlık görevlileri, Üsküdar sakinleri, mezar taşı ustaları", not: "Cenaze ve ziyaret yapanları çekmeyin. Sabah sisi servilerle güçlü bir atmosfer verir." }
    },

    {
      id: "sile", no: "RİV-İST-013",
      baslik: "Şile'de taşa dönen gözyaşları",
      alt: "Fener, Ağlayan Kaya ve Gelin Kayası: Karadeniz kıyısının anlatıları",
      mekan: "Şile Feneri ve Ağlayan Kaya", ilce: "Şile", mekanTuru: "Kule ve fener", kategori: "Efsane ve mitoloji",
      konum: [41.1780, 29.6165], adres: "Şile Burnu",
      olay: { yil: 1730, metin: "≈1730 · Ağlayan Kaya anlatısının yerleştirildiği yıl (doğrulanmadı)", kesin: false },
      belge: { yil: null, metin: "Bilinmiyor · Çevrimiçi gezi rehberlerinde" },
      belgelenme: "sozlu", kaynakTurleri: ["Gazete ve haber", "Ansiklopedi"],
      motif: "fener", oneCikan: false,
      ozet: "Şile Feneri'nin birkaç yüz metre gerisinde taşların arasından sızan bir kaynak var; akışı gözyaşına benzetildiği için Ağlayan Kaya deniyor. Çevrimiçi metinler bu adı bir aşk hikâyesine bağlıyor; hikâyenin kaynağı belirsiz.",
      etiketler: ["Ağlayan Kaya", "Gelin Kayası", "fener", "Karadeniz", "Abdülmecid"],
      mekanMetni: "Sultan Abdülmecid'in buyruğuyla Fransız mühendislerce 1859'da inşa edilen, siyah-beyaz yatay çizgili sekizgen fener; 1860'ta hizmete girdi. Çevresindeki kıyı, dalgaların biçimlendirdiği kayalarla dolu.",
      mimari: ["Sekizgen taş kule ve bitişik bekçi evi", "19 metre yükseklik", "Gündüz görünürlüğü için yatay siyah-beyaz boyama"],
      ziyaret: "Fener tarihî alan olarak ziyarete açık. Ağlayan Kaya ilçe merkezinden kısa bir yürüyüşle ulaşılır.",
      hikaye: [
        "Şile'nin kıyısında suyun taşların arasından damla damla sızdığı bir yer var. Halk, bu akışı ağlayan birinin gözyaşlarına benzetip yere Ağlayan Kaya adını vermiş.",
        "Bazı çevrimiçi rehberlerde bu adın 1730'da yaşandığı söylenen hüzünlü bir aşk hikâyesinden geldiği yazıyor; hikâyede yörenin zengin ağası Dimitri ve kızı Eftelya'dan söz ediliyor. Hikâyenin hangi kaynağa dayandığı belli değil.",
        "Kıyıda dalgaların biçimlendirdiği başka bir kaya da beyaz duvaklı bir geline benzetildiği için Gelin Kayası diye anılıyor. Şile kıyısı, taşa insan yüzü yakıştıran bir anlatı geleneğinin izlerini taşıyor."
      ],
      varyantlar: ["Su kaynağı: taşların arasından sızan gözyaşı.", "Aşk hikâyesi: Dimitri ve kızı Eftelya (kaynağı belirsiz).", "Gelin Kayası: beyaz duvaklı geline benzeyen kaya."],
      tarihsel: [
        "Şile Feneri, Sultan Abdülmecid'in buyruğuyla Fransız mühendislerce 1859'da inşa edildi ve 1860'ta hizmete girdi. Ağustos 2020'ye kadar kesintisiz çalıştı, ardından yapılan çalışmalarla yeniden açıldı.",
        "Kaynaklar Ağlayan Kaya'yı farklı tarif ediyor: Milliyet'in 2016 tarihli gezi galerisinde fenerin yaklaşık 600 metre gerisinde taşlar arasından çıkan bir su kaynağı olarak anlatılırken, bazı rehberler ağlayan bir kadına benzeyen bir kaya oluşumundan söz ediyor. Bu çelişki, saha çalışmasının ilk sorusu.",
        "Fenerin 150. yılı 2010'da Şile Belediyesi'nin düzenlediği etkinliklerle kutlandı."
      ],
      kronoloji: [
        { yil: 1859, metin: "Fener inşa edilir." },
        { yil: 1860, metin: "Fener hizmete girer." },
        { yil: 2010, metin: "Fenerin 150. yılı kutlanır." },
        { yil: 2020, metin: "Ağustos 2020'ye dek kesintisiz hizmet; ardından çalışmalar." }
      ],
      arsiv: [
        { tur: "Haber", baslik: "Hafta sonu kaçamağı: Şile", kunye: "Milliyet galeri, 27 Nisan 2016", durum: "Erişildi", url: "https://www.milliyet.com.tr/galeri/hafta-sonu-kacamagi-sile-2234760" },
        { tur: "Haber", baslik: "Historic lighthouse in Istanbul reopened after works", kunye: "Hürriyet Daily News", durum: "Erişildi", url: "https://hurriyetdailynews.com/historic-lighthouse-in-istanbul-reopened-after-works-170836" },
        { tur: "Kitap", baslik: "Şile yerel tarih çalışmaları ve belediye yayınları", kunye: "Şile Belediyesi ve ilçe halk kütüphanesi taranacak", durum: "Taranacak", url: null }
      ],
      degerlendirme: {
        belgeli: ["Fener 1859'da Fransız mühendislerce inşa edildi, 1860'ta hizmete girdi.", "Ağlayan Kaya adı Şile kıyısında gerçek bir yeri tanımlar."],
        belgesiz: ["Ağlayan Kaya'nın 1730'da yaşanmış bir aşk hikâyesinden adını aldığı.", "Hikâyedeki kişilerin (Dimitri, Eftelya) gerçekliği."],
        sorular: ["Ağlayan Kaya bir su kaynağı mı, bir kaya biçimi mi? Kaynaklar farklı tarif ediyor.", "Şile'nin yaşlı sakinleri hikâyeyi hangi isimlerle anlatıyor?"]
      },
      kaynakca: [
        { metin: "\"Şile Lighthouse.\" Wikipedia.", url: "https://en.wikipedia.org/wiki/%C5%9Eile_Lighthouse" },
        { metin: "\"Historic lighthouse in Istanbul reopened after works.\" Hürriyet Daily News.", url: "https://hurriyetdailynews.com/historic-lighthouse-in-istanbul-reopened-after-works-170836" },
        { metin: "\"Hafta sonu kaçamağı: Şile.\" Milliyet, 27 Nisan 2016.", url: "https://www.milliyet.com.tr/galeri/hafta-sonu-kacamagi-sile-2234760" },
        { metin: "\"Şile'de gezilecek yerler.\" Enuygun.", url: "https://www.enuygun.com/bilgi/sile-de-gezilecek-yerler/" },
        { metin: "\"Şile gezi rehberi.\" e-Yaşam Rehberi.", url: "https://e-yasamrehberi.com/photo/istanbul/sile-resimleri.htm" },
        { metin: "\"İstanbul'un gizli cennetleri.\" Haber7.", url: "https://www.haber7.com/foto-galeri/18730-istanbulun-gizli-cennetleri" }
      ],
      saha: { erisim: "Açık", foto: 5, roportaj: "Şileli balıkçılar, yaşlı sakinler, Şile bezi dokuyucuları", not: "Gün doğumunu hedefleyin. Fırtınalı havada kayalıklara yaklaşmayın." }
    }
  ],

  /* =================================================================
     FOTOĞRAF ARŞİVİ — src: null olan kayıtlar çizim yer tutucusudur.
     tur: "guncel" (öğrenci çekimi) | "tarihi" (arşiv fotoğrafı)
     ================================================================= */
  fotograflar: [
    { id: "f01", hikaye: "yerebatan", tema: "Mimari detaylar", baslik: "Sütun ormanı", tarih: null, konum: "Yerebatan Sarnıcı, Fatih", fotografci: null, aciklama: "Platformdan sarnıcın derinliğine, ışıkların suya düştüğü uzun perspektif.", motif: "sarnic", ton: "gece", tur: "guncel", src: null },
    { id: "f02", hikaye: "yerebatan", tema: "Tarihin izleri", baslik: "Devşirme başlık", tarih: null, konum: "Yerebatan Sarnıcı, Fatih", fotografci: null, aciklama: "Farklı üsluptaki iki sütun başlığının yan yana durduğu yakın plan.", motif: "detay", ton: "gece", tur: "guncel", src: null },
    { id: "f03", hikaye: "kizkulesi", tema: "İstanbul'un gece yüzü", baslik: "Salacak'tan kule", tarih: null, konum: "Salacak sahili, Üsküdar", fotografci: null, aciklama: "Mavi saatte kule ve arkada Tarihî Yarımada silueti.", motif: "kule", ton: "gece", tur: "guncel", src: null },
    { id: "f04", hikaye: "kizkulesi", tema: "Geçmiş ve bugün", baslik: "Kule, eski kartpostal", tarih: null, konum: "Salacak açıkları", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Aynı açıdan yeniden çekim için referans alınacak tarihî görüntü.", motif: "kule", ton: "sepya", tur: "tarihi", src: null },
    { id: "f05", hikaye: "ayasofya", tema: "Mimari detaylar", baslik: "Kubbe ve minareler", tarih: null, konum: "Sultanahmet, Fatih", fotografci: null, aciklama: "Gülhane yönünden kubbe ve dört minarenin üst üste bindiği kare.", motif: "kubbe", ton: "gri", tur: "guncel", src: null },
    { id: "f06", hikaye: "tuneller", tema: "Gizemli sokaklar", baslik: "Sur dibindeki kemer", tarih: null, konum: "Sultanahmet, Fatih", fotografci: null, aciklama: "Esnafın 'tünel buradan geçer' dediği kapatılmış kemer.", motif: "tunel", ton: "gece", tur: "guncel", src: null },
    { id: "f07", hikaye: "hezarfen", tema: "İstanbul'un gece yüzü", baslik: "Galata'nın külahı", tarih: null, konum: "Galata, Beyoğlu", fotografci: null, aciklama: "Damların arasından yükselen kule ve gökyüzündeki uçuş rotası.", motif: "galata", ton: "gece", tur: "guncel", src: null },
    { id: "f08", hikaye: "hezarfen", tema: "Geçmiş ve bugün", baslik: "Galata, 19. yüzyıl", tarih: null, konum: "Galata, Beyoğlu", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Karşılaştırma için tarihî fotoğraf.", motif: "galata", ton: "sepya", tur: "tarihi", src: null },
    { id: "f09", hikaye: "sultanahmet", tema: "Tarihin izleri", baslik: "Altı minare", tarih: null, konum: "At Meydanı, Fatih", fotografci: null, aciklama: "Altı minarenin tamamını aynı karede gösteren açı.", motif: "minare", ton: "gri", tur: "guncel", src: null },
    { id: "f10", hikaye: "rumelihisari", tema: "Unutulmuş yapılar", baslik: "Surlar ve köprü", tarih: null, konum: "Rumelihisarı, Sarıyer", fotografci: null, aciklama: "Yamaca tırmanan surlar ve arkada köprü ayağı.", motif: "hisar", ton: "gri", tur: "guncel", src: null },
    { id: "f11", hikaye: "yedikule", tema: "Unutulmuş yapılar", baslik: "Altın Kapı", tarih: null, konum: "Yedikule, Fatih", fotografci: null, aciklama: "Akşam ışığında kuleler ve kapı kemeri.", motif: "zindan", ton: "gece", tur: "guncel", src: null },
    { id: "f12", hikaye: "yedikule", tema: "Geçmiş ve bugün", baslik: "Yedikule, eski görünüm", tarih: null, konum: "Yedikule, Fatih", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Tarihî karşılaştırma görüntüsü.", motif: "zindan", ton: "sepya", tur: "tarihi", src: null },
    { id: "f13", hikaye: "perilikosk", tema: "Unutulmuş yapılar", baslik: "Kırmızı köşk", tarih: null, konum: "Rumelihisarı, Sarıyer", fotografci: null, aciklama: "Boğaz'dan, vapurdan köşk ve köprü ayağı.", motif: "kosk", ton: "gece", tur: "guncel", src: null },
    { id: "f14", hikaye: "perilikosk", tema: "Geçmiş ve bugün", baslik: "Yarım köşk", tarih: null, konum: "Rumelihisarı, Sarıyer", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Restorasyon öncesi hâlini gösteren arşiv fotoğrafı aranacak.", motif: "kosk", ton: "sepya", tur: "tarihi", src: null },
    { id: "f15", hikaye: "yetimhane", tema: "Unutulmuş yapılar", baslik: "Tepedeki ahşap dev", tarih: null, konum: "Büyükada, Adalar", fotografci: null, aciklama: "Çit dışından, uzun odakla cephenin tamamı.", motif: "yetimhane", ton: "gri", tur: "guncel", src: null },
    { id: "f16", hikaye: "yetimhane", tema: "Geçmiş ve bugün", baslik: "Prinkipo Palace", tarih: null, konum: "Büyükada, Adalar", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Yapının kullanıldığı yıllara ait arşiv görüntüsü.", motif: "yetimhane", ton: "sepya", tur: "tarihi", src: null },
    { id: "f17", hikaye: "vordonisi", tema: "Tarihin izleri", baslik: "Suyun altındaki ada", tarih: null, konum: "Bostancı açıkları", fotografci: null, aciklama: "Vapurdan fener ve kayalık; dalış görüntüleri izinle eklenecek.", motif: "ada", ton: "gece", tur: "guncel", src: null },
    { id: "f18", hikaye: "karacaahmet", tema: "Gizemli sokaklar", baslik: "Serviler arasında", tarih: null, konum: "Karacaahmet, Üsküdar", fotografci: null, aciklama: "Sabah sisinde servi sırası ve eğik mezar taşları.", motif: "mezarlik", ton: "gri", tur: "guncel", src: null },
    { id: "f19", hikaye: "sile", tema: "İstanbul'un gece yüzü", baslik: "Fenerin ışığı", tarih: null, konum: "Şile Burnu", fotografci: null, aciklama: "Alacakaranlıkta fenerin ilk dönüşü.", motif: "fener", ton: "gece", tur: "guncel", src: null },
    { id: "f20", hikaye: "sile", tema: "Geçmiş ve bugün", baslik: "Şile Feneri, eski kartpostal", tarih: null, konum: "Şile Burnu", fotografci: "Arşiv kaynağı belirlenecek", aciklama: "Karşılaştırma için tarihî görüntü.", motif: "fener", ton: "sepya", tur: "tarihi", src: null },
    { id: "f21", hikaye: "tuneller", tema: "Gizemli sokaklar", baslik: "Cumbalı sokak", tarih: null, konum: "Sultanahmet arka sokakları", fotografci: null, aciklama: "Gece, tek bir sokak lambasıyla aydınlanan dar sokak.", motif: "sokak", ton: "gece", tur: "guncel", src: null },
    { id: "f22", hikaye: "karacaahmet", tema: "Şehrin insanları", baslik: "Mezarlık görevlisi", tarih: null, konum: "Karacaahmet, Üsküdar", fotografci: null, aciklama: "Onam alındıktan sonra çekilecek çevresel portre.", motif: "portre", ton: "gri", tur: "guncel", src: null },
    { id: "f23", hikaye: "kizkulesi", tema: "Şehrin insanları", baslik: "Salacak'ın kayıkçısı", tarih: null, konum: "Salacak, Üsküdar", fotografci: null, aciklama: "Onam alındıktan sonra çekilecek çevresel portre.", motif: "portre", ton: "gece", tur: "guncel", src: null },
    { id: "f24", hikaye: "ayasofya", tema: "Tarihin izleri", baslik: "Taşa kazınmış yazı", tarih: null, konum: "Sultanahmet, Fatih", fotografci: null, aciklama: "Kitabe ve yüzey dokusu; yan ışıkla.", motif: "iz", ton: "gri", tur: "guncel", src: null }
  ],

  /* Geçmiş ve bugün karşılaştırmaları: eski ve yeni fotoğraf id'leri */
  karsilastirmalar: [
    { hikaye: "kizkulesi", eski: "f04", yeni: "f03" },
    { hikaye: "hezarfen", eski: "f08", yeni: "f07" },
    { hikaye: "yetimhane", eski: "f16", yeni: "f15" },
    { hikaye: "yedikule", eski: "f12", yeni: "f11" },
    { hikaye: "perilikosk", eski: "f14", yeni: "f13" },
    { hikaye: "sile", eski: "f20", yeni: "f19" }
  ],

  /* =================================================================
     SOKAKTAN SESLER — henüz hiçbir röportaj yapılmadı.
     Aşağıdakiler planlanan görüşme profilleridir, gerçek kişiler değildir.
     ================================================================= */
  sorular: [
    "İstanbul'da duyduğunuz en ilginç şehir efsanesi nedir?",
    "Çocukluğunuzda size anlatılan gizemli bir İstanbul hikâyesi var mı?",
    "Bu hikâyeyi ilk kimden duydunuz?",
    "Bu bölgede geçmişten beri anlatılan ilginç olaylar var mı?",
    "Sizce insanlar bu hikâyeleri neden anlatmaya devam ediyor?",
    "Bu anlatıların gerçek olduğuna inanıyor musunuz?"
  ],

  roportajlar: [
    { id: "t01", hikaye: "yerebatan",   yer: "Sultanahmet", profil: "Bölgede çalışan bir turist rehberi", durum: "planlandi", medya: { tur: "ses",   src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t02", hikaye: "kizkulesi",   yer: "Salacak",     profil: "Sahildeki bir çay bahçesi işletmecisi", durum: "planlandi", medya: { tur: "video", src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t03", hikaye: "yetimhane",   yer: "Büyükada",    profil: "Uzun süredir adada yaşayan bir sakin", durum: "planlandi", medya: { tur: "ses",   src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t04", hikaye: "perilikosk",  yer: "Rumelihisarı", profil: "Mahallede büyümüş bir sakin", durum: "planlandi", medya: { tur: "video", src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t05", hikaye: "yedikule",    yer: "Yedikule",    profil: "Yedikule bostanlarında çalışan biri", durum: "planlandi", medya: { tur: "ses",   src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t06", hikaye: "vordonisi",   yer: "Bostancı",    profil: "Kıyıda avlanan bir balıkçı", durum: "planlandi", medya: { tur: "ses",   src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t07", hikaye: "karacaahmet", yer: "Üsküdar",     profil: "Mezarlıkta görevli bir çalışan", durum: "planlandi", medya: { tur: "ses",   src: null }, portre: null, transkript: null, onam: false, tarih: null },
    { id: "t08", hikaye: "sile",        yer: "Şile",        profil: "Şileli yaşlı bir balıkçı", durum: "planlandi", medya: { tur: "video", src: null }, portre: null, transkript: null, onam: false, tarih: null }
  ],

  /* =================================================================
     ARAŞTIRMA SÜRECİ
     ================================================================= */
  surec: [
    { ad: "Masa başı araştırma", hafta: "1–3. hafta", durum: "devam", metin: "Aday mekânların seçimi, ansiklopedi ve haber taraması, kaynak listesinin çıkarılması." },
    { ad: "Arşiv taraması", hafta: "3–6. hafta", durum: "planlandi", metin: "Gazete arşivlerinde anahtar sözcük taraması, tarihî fotoğrafların ve kartpostalların bulunması." },
    { ad: "Saha ve fotoğraf", hafta: "4–9. hafta", durum: "planlandi", metin: "Her mekân için en az iki ziyaret: gündüz keşif ve ışığa göre planlanmış çekim." },
    { ad: "Röportaj ve transkript", hafta: "7–11. hafta", durum: "planlandi", metin: "Onam formuyla kısa röportajlar, ses kayıtları ve zaman damgalı transkriptler." },
    { ad: "Doğrulama", hafta: "11–13. hafta", durum: "planlandi", metin: "Her iddianın belgelenme düzeyine göre sınıflanması ve 'Gerçek mi, rivayet mi?' bölümlerinin yazılması." },
    { ad: "Yayın ve sunum", hafta: "14. hafta", durum: "planlandi", metin: "İçeriklerin bu siteye işlenmesi ve final sunumu." }
  ],

  arsivKaynaklari: [
    { ad: "Milliyet Gazete Arşivi", aciklama: "Taranmış gazete sayfaları; anahtar sözcükle arama.", url: "https://gazetearsivi.milliyet.com.tr" },
    { ad: "İBB Atatürk Kitaplığı", aciklama: "Dijitalleştirilmiş süreli yayınlar, haritalar ve fotoğraflar.", url: "https://ataturkkitapligi.ibb.gov.tr" },
    { ad: "SALT Araştırma", aciklama: "Mimarlık çizimleri, fotoğraf ve kartpostal koleksiyonları.", url: "https://archives.saltresearch.org" },
    { ad: "TDV İslâm Ansiklopedisi", aciklama: "Mekân ve kişi maddeleri, kaynakçalarıyla.", url: "https://islamansiklopedisi.org.tr" },
    { ad: "Kültür Envanteri", aciklama: "Tarihî yapıların kayıtları ve kaynakları.", url: "https://kulturenvanteri.com" },
    { ad: "DergiPark", aciklama: "Türkçe akademik dergilerde makale taraması.", url: "https://dergipark.org.tr" }
  ]
};

import type { Section } from "./guide.tr";

const SHOPIFY_PRIVACY: [string, string] = ["Shopify, müşteri gizliliği ayarları", "https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings"];

export const setupTr: Section[] = [
  {
    id: "baslamadan",
    q: "Kuruluma başlamadan ne gerekir?",
    a: [
      "Üç şey gerekir: UCookie panelinde eklenmiş ve doğrulanmış bir alan adı, yayınlanmış bir izin penceresi ve sitenizin head bölümüne kod ekleme yetkisi. Panel yalnız doğrulanmış alan adını tarar, bu yüzden doğrulamayı en başta bitirin.",
      "Panel, Entegrasyonlar sayfasında kodu hazır verir. Google etiketi kullanan siteler için kod iki parçadır. Birinci parça izin sinyallerini kapalı başlatır, ikinci parça pencereyi yükler.",
    ],
    list: {
      ordered: true,
      items: [
        "Birinci parçayı head bölümünün en üstüne, Google kodlarından önce koyun.",
        "İkinci parçayı hemen altına ekleyin.",
        "Google dışındaki her etiketi panelde gösterildiği gibi bir kategoriye bağlayın. Bağlanmayan etiket izin beklemez.",
      ],
    },
    sources: [],
  },
  {
    id: "wordpress",
    q: "WordPress'e nasıl eklenir?",
    a: [
      "WordPress'te en kolay yol, head bölümüne kod ekleyen bir eklenti kullanmaktır. WPCode eklentisinde Code Snippets, ardından Header & Footer ekranını açın ve UCookie kodunu script etiketleriyle birlikte Header alanına yapıştırın. Eklenti bu alanı her sayfanın head bölümüne yazar.",
      "Önbellek eklentiniz varsa kaydettikten sonra önbelleği temizleyin. Script birleştiren ya da geciktiren bir ayar açıksa UCookie kodunu bu ayarın dışında tutun, yoksa pencere geç gelir.",
      "Analitik ya da reklam kodunu ayrı bir eklenti ekliyorsa o etiketi de izne bağlamanız gerekir. Eklentiyi kapatıp etiketi elle eklemek çoğu sitede daha temiz sonuç verir.",
    ],
    sources: [["WPCode, Header & Footer ayarları", "https://wpcode.com/docs/using-the-global-header-footer-settings/"]],
  },
  {
    id: "shopify",
    q: "Shopify mağazasına nasıl eklenir?",
    a: [
      "Shopify yönetiminde Online Store bölümüne girin, temanızın menüsünden Edit code seçeneğini açın. layout klasöründeki theme.liquid dosyasında head etiketinin hemen altına UCookie kodunu yapıştırıp kaydedin. Kod, bu düzeni kullanan mağaza sayfalarında yüklenir.",
      "Shopify'ın kendi izleyicileri ayrı bir ayarla yönetilir. Settings altındaki Customer privacy bölümünde çerez bandı ayarını kontrol edin. UCookie, ziyaretçinin seçimini şu an Shopify'ın bu ayarına aktarmaz; iki ayarın birbiriyle uyumlu olması gerekir.",
      "Değişikliği önce temanın bir kopyasında deneyin. Tema değiştirirseniz kodu yeni temaya yeniden eklemeniz gerekir.",
    ],
    sources: [["Shopify, tema kodunu düzenleme", "https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/edit-theme-code"], SHOPIFY_PRIVACY],
  },
  {
    id: "ikas",
    q: "ikas mağazasına nasıl eklenir?",
    a: [
      "ikas'ta dış script'ler yönetim panelindeki Eklentiler bölümünden eklenir. Satış kanalınızı seçin, Eklentiler altında script ekleme ekranını açın, UCookie kodunu yapıştırıp bir ad verin ve kaydedin. Ardından mağazanızı gizli pencerede açıp izin penceresinin geldiğini kontrol edin.",
      "Uygulama geliştiriyorsanız aynı işi ikas'ın API'siyle de yapabilirsiniz. Belgelerde script'in sayfanın en üstünde çalışmasını isteyen ayrı bir öncelik alanı bulunur. İzin kodu diğer etiketlerden önce çalışmalıdır, bu yüzden o alanı kullanın.",
    ],
    sources: [["ikas, script barındırma ve entegrasyon", "https://builders.ikas.com/docs/storefront-events/hosting"]],
  },
  {
    id: "tsoft",
    q: "T-Soft sitesine nasıl eklenir?",
    a: [
      "T-Soft'ta önerdiğimiz yol Google Etiket Yöneticisi'dir. T-Soft panelinde Bölümler altındaki Uygulama Marketi'nde bu iş için hazır bir uygulama bulunur; uygulamaya GTM kimliğinizi girersiniz. UCookie'yi de aynı GTM kabına şablon olarak eklersiniz ve mağaza koduna dokunmazsınız.",
      "Head bölümüne doğrudan kod eklemek isterseniz panelinizdeki ekranın adı sürüme göre değişebilir. Yerini T-Soft desteğine sorun ve kodu diğer takip kodlarından önceye koydurun.",
    ],
    sources: [["T-Soft Uygulama Marketi", "https://www.tsoftapps.com/"]],
  },
  {
    id: "gtm",
    q: "Google Tag Manager ile nasıl kurulur?",
    a: [
      "GTM kullanıyorsanız UCookie şablonunu kabınıza ekleyin ve etiketi “Consent Initialization - All Pages” tetikleyicisiyle çalıştırın. Google bu tetikleyiciyi izin ayarları diğer etiketlerden önce işlensin diye sunar. Şablon sinyalleri kapalı başlatır, önceki seçimi okur ve pencereyi yükler.",
      "Şablonu kullandığınızda kodu ayrıca siteye eklemeyin, pencere iki kez yüklenir. Google dışındaki etiketlerde Onay Ayarları bölümünden ek onay isteyin: reklam için ad_storage, analitik için analytics_storage.",
    ],
    sources: [["Google, Tag Manager izin modu desteği", "https://support.google.com/tagmanager/answer/10718549?hl=en"]],
  },
  {
    id: "kontrol",
    q: "Kurulum doğru mu, nasıl anlaşılır?",
    a: [
      "Sitenizi gizli pencerede açın ve pencereye dokunmadan çerez listesine bakın. Yalnız zorunlu çerezler görünüyorsa etiketler izni bekliyor demektir. Adresin sonuna ?ucookie_debug=1 eklerseniz UCookie'nin kontrol penceresi açılır ve ayarların doğru sırada çalışıp çalışmadığını gösterir.",
      "Denemeyi ana sayfayla sınırlı tutmayın. Ürün, sepet ve iletişim sayfalarında çoğu zaman farklı etiketler çalışır. Reddet seçeneğini de aynı sayfalarda deneyin.",
    ],
    sources: [],
  },
];

export const switchTr: Section[] = [
  {
    id: "ne-zaman",
    q: "Çerez yönetim aracı ne zaman değiştirilir?",
    a: [
      "Araç, işini yapmadığında ya da size uymadığında değiştirilir. En açık işaret, ziyaretçi reddettiği hâlde yeni çerez yazılmasıdır. Kayıtları dışa aktaramamak, metni değiştirmek için her seferinde destek beklemek ve tarama sonucunun gerçek siteyle uyuşmaması da geçerli nedenlerdir.",
      "Değiştirmeden önce sorunun araçta mı kurulumda mı olduğunu ayırın. Kategoriye bağlanmamış bir etiket her araçta izinsiz çalışır. Bu durumda araç değiştirmek sorunu taşır, çözmez.",
    ],
    sources: [],
  },
  {
    id: "ne-tasinir",
    q: "Neler taşınır, neler taşınmaz?",
    a: [
      "Çerez listeniz, metinleriniz ve bölge kurallarınız taşınır. Eski araçtaki izinler taşınmaz: ziyaretçi yeni pencerede yeniden seçim yapar. Eski kayıtları ise silmeyin. Geçişten önce verilmiş izinleri göstermeniz gerekirse tek kanıtınız onlardır.",
      "Geçişi planlarken aşağıdaki tabloyu kullanın.",
    ],
    table: {
      columns: ["Ne", "Nasıl", "Not"],
      rows: [
        ["Çerez listesi", "CSV ile toplu yüklenir", "Ad, sağlayıcı, süre ve kategori sütunları okunur"],
        ["Pencere metinleri", "Banner Stüdyo'ya girilir", "Geçiş, metni gözden geçirmek için iyi zamandır"],
        ["Bölge kuralları", "Panelde yeniden kurulur", "Sıra önemlidir, ilk eşleşen uygulanır"],
        ["Etiket bağlantıları", "Yeni kategori adlarıyla güncellenir", "En çok burada hata yapılır"],
        ["Eski izin kayıtları", "Eski araçtan dışa aktarılır", "Kendi arşivinizde saklayın"],
      ],
    },
    sources: [],
  },
  {
    id: "sira",
    q: "Geçiş hangi sırayla yapılır?",
    a: [
      "Önce yeni aracı hazırlayın, sonra eskisini aynı anda kaldırın. İki aracın birlikte çalışması ziyaretçiye iki pencere gösterir ve Google'a çelişen sinyal gönderebilir. Yeni kodu eklemek ile eski kodu silmek bu yüzden tek yayında yapılmalıdır.",
      "Sırayı şöyle tutun:",
    ],
    list: {
      ordered: true,
      items: [
        "Eski araçtan çerez listesini ve izin kayıtlarını indirin.",
        "UCookie'de alan adını doğrulayın, taramayı çalıştırın ve eski listeyle karşılaştırın.",
        "Pencereyi, bölge kurallarını ve dilleri hazırlayıp yayınlayın.",
        "Etiketlerdeki eski kategori işaretlerini yeni kategorilerle değiştirin.",
        "Tek yayında eski kodu kaldırın, yeni kodu ekleyin ve önbelleği temizleyin.",
        "Gizli pencerede kabul, ret ve vazgeçme adımlarını deneyin.",
      ],
    },
    sources: [],
  },
  {
    id: "olcum",
    q: "Geçişte Google ölçümü bozulur mu?",
    a: [
      "Sıra doğruysa ölçüm kesilmez, ancak ilk günlerde rakamlar oynar. Her ziyaretçi yeniden seçim yaptığı için izin oranı baştan oluşur. Google etiketleri Consent Mode sinyallerini yeni araçtan almaya başlar; varsayılan sinyallerin Google kodlarından önce çalışması gerekir.",
      "Geçiş tarihini Analytics'te not edin. Öncesi ve sonrası arasındaki farkı kampanya başarısı ya da kaybı gibi okumayın.",
    ],
    sources: [["Google Ads Yardım, Consent Mode", "https://support.google.com/google-ads/answer/10000067?hl=en"]],
  },
  {
    id: "sonra",
    q: "Geçişten sonra neyi güncellemek gerekir?",
    a: [
      "Çerez politikanızı güncelleyin. Eski aracın kendi çerezi listeden çıkar, UCookie'nin kaydı eklenir. Politika sayfasını UCookie'den veriyorsanız çerez tablosu panelden beslenir. Eski aracın adı geçen aydınlatma metinlerini de kontrol edin.",
      "Eski hesabı hemen kapatmayın. Kayıtların indiğini, dosyaların açıldığını ve sözleşmenin veri silme maddesini kontrol ettikten sonra kapatın.",
    ],
    sources: [],
  },
];

export const shopTr: Section[] = [
  {
    id: "hangileri",
    q: "Bir mağazada hangi çerezler izin ister?",
    a: [
      "Sepeti, oturumu ve ödemeyi çalıştıran çerezler zorunludur, izin istemez. Reklam pikselleri, yeniden pazarlama, davranış analizi ve çoğu öneri aracı ise izne bağlıdır. Mağazalarda zorluk, ikisinin aynı sayfada yan yana çalışmasıdır. Her etiketi amacına göre ayırmanız gerekir.",
      "Aşağıdaki ayrım başlangıç içindir. Son karar, aracın sitenizde ne yaptığına bağlıdır.",
    ],
    table: {
      columns: ["Araç", "Kategori", "İzin gelene kadar"],
      rows: [
        ["Sepet ve oturum", "Zorunlu", "Çalışır"],
        ["Ödeme ve dolandırıcılık kontrolü", "Zorunlu", "Çalışır"],
        ["Dil ve para birimi", "İşlevsellik", "Amaca göre değişir"],
        ["Google Analytics, Hotjar", "Analitik", "Bekler"],
        ["Meta, Google Ads, TikTok pikseli", "Reklam", "Bekler"],
      ],
    },
    sources: [["KVKK, Çerez Uygulamaları Hakkında Rehber (Temmuz 2025)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"]],
  },
  {
    id: "donusum",
    q: "İzin verilmezse satış ölçümü ne olur?",
    a: [
      "Satış yine gerçekleşir ve siparişiniz panelde görünür. Eksilen şey, o satışın hangi reklamdan geldiğini gösteren çerezdir. Google Consent Mode'un gelişmiş modunda etiketler, izin yokken çerez yazmadan sınırlı sinyal gönderir ve Google bu sinyalleri dönüşüm modellemede kullanabilir.",
      "Reklam panelindeki satış ile mağaza panelindeki satış bu yüzden eşit çıkmaz. Ciro için mağaza panelini esas alın, reklam panelini kampanyaları birbiriyle karşılaştırmak için kullanın.",
    ],
    sources: [["Google Ads Yardım, Consent Mode", "https://support.google.com/google-ads/answer/10000067?hl=en"]],
  },
  {
    id: "satis",
    q: "İzin penceresi alışverişi yavaşlatır mı?",
    a: [
      "Pencere sayfayı kapatmadan köşede ya da altta durabilir, ziyaretçi alışverişe devam eder. UCookie script'i sıkıştırılmış hâliyle yaklaşık 70 KB'dir ve defer ile yüklenir; sayfanın çizilmesi onu beklemez. İzin verilmeyen etiketler yüklenmediği için o sayfalar daha az dosya indirir.",
      "Telefonda pencerenin “Sepete ekle” düğmesini örtmediğini kontrol edin. Sabit alt çubuk kullanan temalarda pencereyi çubuğun üstüne taşımak gerekebilir.",
    ],
    sources: [],
  },
  {
    id: "eposta",
    q: "Çerez izni kampanya e-postası için de geçerli mi?",
    a: [
      "Hayır. Çerez izni yalnız cihazdaki çerezleri kapsar. Kampanya e-postası ve SMS için ticari elektronik ileti onayı ayrıca alınır, Türkiye'de bu onaylar İleti Yönetim Sistemi'ne (İYS) kaydedilir. İki izni tek kutuda birleştirmeyin.",
      "Üyelik sözleşmesi ve açık rıza da ayrı konulardır. Ziyaretçi alışverişi tamamlamak için reklam çerezine izin vermek zorunda bırakılmamalıdır.",
    ],
    sources: [["İleti Yönetim Sistemi", "https://iys.org.tr"]],
  },
  {
    id: "kontrol-listesi",
    q: "Yayından önce mağazada ne kontrol edilir?",
    a: [
      "Kontrolü ana sayfada bırakmayın, satın alma yolunun tamamını gezin. Pikseller çoğu zaman ürün, sepet ve teşekkür sayfalarına ayrı ayrı eklenir. Ana sayfada izni bekleyen bir etiket, sipariş onay sayfasında beklemeden çalışabilir.",
      "Gizli pencerede şu adımları deneyin:",
    ],
    list: {
      ordered: true,
      items: [
        "Hiçbir şeye basmadan ürün sayfasını açın, reklam çerezi yazılmadığını görün.",
        "Reddedin ve sepete ürün ekleyin. Sepet çalışmalıdır.",
        "Ödeme sayfasında ek bir izin penceresi çıkmadığını kontrol edin.",
        "Test siparişi verin, teşekkür sayfasındaki etiketlere bakın.",
        "Aynı yolu izin vererek tekrarlayın, etiketlerin çalıştığını görün.",
      ],
    },
    sources: [],
  },
];

export const dataTr: Section[] = [
  {
    id: "kayitta-ne-var",
    q: "Bir izin kaydında hangi bilgiler durur?",
    a: [
      "Kayıtta rastgele üretilmiş bir ziyaretçi numarası, seçimin zamanı, bölge, cihaz türü ve kabul edilen kategoriler durur. Seçimin pencereden mi tercihlerden mi yapıldığı, gösterilen dil ve yayındaki pencere sürümü de yazılır. Ad, e-posta, telefon ve IP adresi izin kaydına yazılmaz.",
      "Ziyaretçi size onay numarasıyla gelirse kaydı bu numarayla bulursunuz. Numara olmadan bir kaydın kime ait olduğu panelden anlaşılmaz.",
    ],
    table: {
      columns: ["Bilgi", "Kayıtta", "Neden"],
      rows: [
        ["Ziyaretçi numarası", "Var", "Aynı kişinin seçimlerini sırayla göstermek için"],
        ["Zaman ve bölge", "Var", "Hangi kuralın uygulandığını göstermek için"],
        ["Kategoriler, dil, pencere sürümü", "Var", "Neye, hangi metinle izin verildiğini göstermek için"],
        ["Ad, e-posta, telefon", "Yok", "İspat için gerekmez"],
        ["IP adresi", "Yok", "Ülkeyi bulmak için kullanılır, kayda yazılmaz"],
      ],
    },
    sources: [],
  },
  {
    id: "ip",
    q: "IP adresi ne için kullanılır?",
    a: [
      "IP adresi, ziyaretçinin ülkesini bulup doğru bölge kuralını seçmek için kullanılır. Arama UCookie sunucusundaki yerel bir veritabanında yapılır, adres bu iş için dış bir servise gönderilmez. İzin kaydına adresin kendisi değil, bulunan bölge yazılır.",
      "Ülke bulunamazsa UCookie tahmin yürütmez, listenin sonundaki genel kuralı uygular. Bu kuralı “önce izin” olarak bırakmanızı öneririz.",
    ],
    sources: [],
  },
  {
    id: "erisim",
    q: "Kayıtlara kim erişebilir?",
    a: [
      "Erişim rollere göre ayrılır. Sahip ve yönetici kayıtları dışa aktarabilir, editör site içeriğini düzenler, izleyici yalnız görüntüler. Panelde yapılan değişiklikler ve dışa aktarmalar, işlemi yapan kişi ve zamanıyla denetim kaydına yazılır.",
      "Ekipten ayrılan birinin erişimini üyeler ekranından kaldırırsınız. API anahtarları ayrı tutulur: okuma ya da yazma yetkisiyle açılır, iptal edilince hemen geçersiz olur.",
    ],
    sources: [],
  },
  {
    id: "dogrulama",
    q: "Doğrulama kodu neyi gösterir?",
    a: [
      "İzin makbuzundaki doğrulama kodu, makbuz içeriğinin SHA-256 özetidir. İçerikteki tek bir harf değişirse özet tutmaz. Böylece elinizdeki makbuzun UCookie'nin ürettiği içerikle aynı olup olmadığını kontrol edebilirsiniz.",
      "Bu kod resmî bir zaman damgası değildir. Kurumunuz yetkili bir hizmet sağlayıcıdan zaman damgası istiyorsa bunu görüşmede belirtin.",
    ],
    sources: [],
  },
  {
    id: "disari",
    q: "Verinizi nasıl dışarı alırsınız?",
    a: [
      "İzin kayıtları CSV ya da JSON olarak, çerez listesi CSV olarak indirilir. Yeni izinleri webhook ile kendi sisteminize iletebilir, API anahtarıyla düzenli çekebilirsiniz. Araç değiştirirseniz kayıtlarınızı bu yollarla alırsınız.",
      "Kayıtların tutulduğu ülke, saklama süresi ve veri işleyen sözleşmesi için bize yazın. Bu bilgileri sitenin genel metninden değil, sözleşmenizden takip etmeniz gerekir.",
    ],
    sources: [],
  },
];

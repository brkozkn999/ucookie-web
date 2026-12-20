export type Section = {
  id: string;
  q: string;
  a: string[];
  list?: { ordered: boolean; items: string[] };
  table?: { columns: string[]; rows: string[][] };
  quote?: { text: string; by: string; url: string };
  sources: [string, string][];
};

export const guideTr: Section[] = [
  {
    id: "nedir",
    q: "Çerez izni nedir?",
    a: [
      "Çerez izni, bir web sitesinin zorunlu olmayan çerezleri çalıştırmadan önce ziyaretçiden aldığı onaydır. Ziyaretçi hangi çerezin ne için kullanıldığını görür, kategorilere ayrı ayrı izin verir ya da hepsini reddeder. Site bu yanıta uyar ve yanıtı sonradan gösterebilmek için kaydeder.",
      "Türkiye'de dayanak, 6698 sayılı Kişisel Verilerin Korunması Kanunu'dur (KVKK). Avrupa Birliği'nde iki metin birlikte uygulanır: ePrivacy Direktifi cihaza bilgi yazmayı ve okumayı, GDPR ise iznin hangi koşullarda geçerli sayılacağını düzenler.",
      "KVKK açık rızayı üç unsurla tanımlar. Rıza belirli bir konuya ilişkin olur, önceden bilgilendirmeye dayanır ve özgür iradeyle açıklanır. Bu üç unsurdan biri eksikse “Tamam” düğmesine basılmış olması tek başına yetmez.",
    ],
    quote: { text: "Belirli bir konuya ilişkin, bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rıza", by: "6698 sayılı Kanun, madde 3/1-a", url: "https://www.kvkk.gov.tr/Icerik/2037/Acik-Riza-Alirken-Dikkat-Edilecek-Hususlar" },
    sources: [["KVKK, Açık Rıza Alırken Dikkat Edilecek Hususlar", "https://www.kvkk.gov.tr/Icerik/2037/Acik-Riza-Alirken-Dikkat-Edilecek-Hususlar"]],
  },
  {
    id: "hangi-cerezler",
    q: "Hangi çerezler için izin gerekir?",
    a: [
      "Sitenin çalışması için kesinlikle gerekli olan çerezler izin istemeden kullanılabilir. Reklam, sosyal medya ve davranış takibi çerezleri için açık rıza gerekir. Analitik çerezler de kural olarak izne tabidir. Ayrımı çerezin adı değil, hangi amaçla kullanıldığı belirler.",
      "Örneğin alışveriş sepetini hatırlayan oturum çerezi zorunludur. Aynı ziyaretçiyi başka sitelerde tanıyan reklam çerezi zorunlu değildir. KVKK'nın Çerez Uygulamaları Hakkında Rehberi, davranışsal reklam çerezleri için açık rıza gerektiğini belirtir.",
      "Sınırda kalan durum ölçümdür. Fransa'nın veri koruma kurumu CNIL, dar koşulları sağlayan ziyaretçi ölçümünü izinden muaf tutar. Bu koşullardan biri, izleyicinin ömrünü 13 ayla sınırlamaktır. Muafiyet Fransa'ya özgüdür, başka ülkede kendiliğinden geçerli olmaz.",
    ],
    table: {
      columns: ["Tür", "Örnek", "İzin"],
      rows: [
        ["Zorunlu", "Sepet, oturum açma, güvenlik", "Gerekmez, bilgilendirme beklenir"],
        ["İşlevsellik", "Dil ya da bölge tercihi", "Amaca göre değişir"],
        ["Analitik", "Google Analytics _ga çerezi", "Kural olarak gerekir"],
        ["Reklam", "Meta _fbp, Google Ads _gcl_au çerezi", "Gerekir"],
      ],
    },
    sources: [
      ["KVKK, Çerez Uygulamaları Hakkında Rehber (Temmuz 2025)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"],
      ["CNIL, web sitelerinde ölçüm", "https://www.cnil.fr/en/sheet-ndeg16-use-analytics-your-websites-and-applications"],
    ],
  },
  {
    id: "kvkk-gdpr",
    q: "KVKK ile GDPR çerezde nerede ayrılır?",
    a: [
      "KVKK ve GDPR çerezde aynı temele dayanır: zorunlu olmayan çerez, ziyaretçi bilerek ve serbestçe izin vermeden çalışmaz. Fark; kapsamda, yaptırımda ve cihaza erişim kuralının nerede yazdığındadır. Hem Türkiye'ye hem AB'ye hitap eden bir site iki düzene birden uymak durumunda kalabilir.",
      "GDPR, şirket AB dışında olsa bile AB'deki kişilere mal veya hizmet sunan ya da onların davranışını izleyen siteleri kapsar. Almanya'ya ürün gönderen İstanbul merkezli bir mağaza buna örnektir.",
      "Uygulamada en az sorun çıkaran yol, iki bölgede de seçim yapılana kadar beklemektir. Metinler ve yasal dayanak bölgeye göre değişir, pencerenin davranışı aynı kalır.",
    ],
    table: {
      columns: ["Konu", "KVKK", "GDPR ve ePrivacy"],
      rows: [
        ["Temel metin", "6698 sayılı Kanun", "(AB) 2016/679 ve 2002/58/AT"],
        ["Rıza tanımı", "Madde 3", "GDPR madde 4 ve 7"],
        ["Çereze özel metin", "Kurum rehberi", "ePrivacy madde 5(3)"],
        ["Üst sınır", "Kanunun 18. maddesi, her yıl güncellenir", "20 milyon avro ya da cironun %4'ü"],
        ["Denetleyen", "Kişisel Verileri Koruma Kurulu", "Ülkenin veri koruma kurumu"],
      ],
    },
    sources: [
      ["KVKK kanun metni (İngilizce)", "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law"],
      ["GDPR madde 83", "https://gdpr-info.eu/art-83-gdpr/"],
    ],
  },
  {
    id: "pencere",
    q: "İzin penceresi nasıl olmalı?",
    a: [
      "İzin penceresi ilk ekranda “kabul et”, “reddet” ve “tercihler” seçeneklerini eşit görünürlükte sunmalıdır. KVKK rehberi bu eşitliği renk, büyüklük ve punto üzerinden tarif eder ve iyi uygulama örneği sayar. Hiçbir isteğe bağlı kategori önceden işaretli gelmemelidir.",
      "Önceden işaretli kutu konusu AB'de 1 Ekim 2019'da kapandı. Avrupa Birliği Adalet Divanı, Planet49 kararında (C-673/17) önceden işaretlenmiş kutunun geçerli onay olmadığına hükmetti. Aynı kararda sitenin, çerezlerin ne kadar süre çalışacağını ve üçüncü tarafların erişip erişmediğini de söylemesi gerektiği belirtildi.",
      "Yayından önce şu beş noktayı kontrol edin:",
    ],
    list: {
      ordered: false,
      items: [
        "Kabul ve reddet düğmeleri aynı katmanda, aynı büyüklükte.",
        "Analitik ve reklam kutuları kapalı başlıyor.",
        "Çerezlerin amacı pencerenin ilk metninde yazıyor.",
        "Aydınlatma metnine ve çerez listesine bağlantı var.",
        "Ziyaretçi seçimini sonradan değiştireceği bağlantıyı bulabiliyor.",
      ],
    },
    quote: { text: "Sessizlik, önceden işaretlenmiş kutular ya da hareketsizlik rıza sayılmaz.", by: "GDPR, gerekçe 32 (çeviri bize ait)", url: "https://gdpr-info.eu/recitals/no-32/" },
    sources: [
      ["KVKK, Çerez Uygulamaları Hakkında Rehber (Temmuz 2025)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"],
      ["ABAD basın bülteni 125/19, Planet49", "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf"],
    ],
  },
  {
    id: "reddetmek",
    q: "Reddetmek neden kabul etmek kadar kolay olmalı?",
    a: [
      "Reddetmek daha zorsa ziyaretçi serbestçe seçmiş sayılmaz, alınan izin de tartışmalı hale gelir. Fransa'nın veri koruma kurumu CNIL, Ocak 2022'de bu gerekçeyle Google'a 150 milyon, Facebook'a 60 milyon avro ceza verdiğini açıkladı. İki şirketin sitelerinde kabul tek tıkla bitiyor, ret birkaç adım istiyordu.",
      "Avusturya merkezli noyb, 2021'de 500'den fazla siteye çerez penceresi nedeniyle şikâyet taslağı gönderdi. Kuruluş, kullanıcıların yalnızca %3'ünün çerezleri gerçekten kabul etmek istediğini, yönlendiren tasarımların ise onay oranını %90'ın üstüne çıkardığını aktarıyor. Bu oranlar noyb'un atıf yaptığı sektör verileridir, bizim ölçümümüz değildir.",
      "Yüksek onay oranı bu yüzden tek başına başarı göstergesi değildir. Reddet düğmesi gizlenerek elde edilen onayı denetimde savunmak zordur.",
    ],
    quote: { text: "Çerezleri reddetmek, kabul etmek kadar kolay olmalı.", by: "Karin Kiefer, Veri Koruma ve Yaptırımlar Başkanı, CNIL (BBC, 2022, çeviri bize ait)", url: "https://www.bbc.com/news/technology-59909647" },
    sources: [
      ["BBC, Ocak 2022", "https://www.bbc.com/news/technology-59909647"],
      ["noyb, çerez penceresi şikâyetleri", "https://noyb.eu/en/noyb-aims-end-cookie-banner-terror-and-issues-more-500-gdpr-complaints"],
    ],
  },
  {
    id: "cezalar",
    q: "Çerez ihlallerinin cezası ne kadar?",
    a: [
      "GDPR'ın 83. maddesi, rıza koşullarına aykırılıkta 20 milyon avroya ya da şirketin önceki yılki dünya çapındaki cirosunun %4'üne kadar ceza öngörür. Hangisi yüksekse üst sınır odur. Çerez dosyalarında ülkeler kendi ePrivacy yasasını da uygular; aşağıdaki Fransız kararları buna dayanır.",
      "SHEIN kararında CNIL, sitenin Fransa'dan ayda ortalama 12 milyon ziyaretçi aldığını hesaba kattı. Reklam çerezleri ziyaretçi pencereye dokunmadan yazılıyordu. “Tümünü reddet” düğmesine basıldıktan sonra da yeni çerezler yazılmaya devam ediyordu.",
      "Türkiye'de Kişisel Verileri Koruma Kurulu, 27 Şubat 2020 tarihli kararıyla Amazon Türkiye'ye toplam 1.200.000 TL ceza verdi. Bunun 1.100.000 TL'si veri güvenliği, 100.000 TL'si aydınlatma yükümlülüğü içindi. Kurulun düzeltilmesini istediği metinler arasında çerez bildirimi de vardı.",
    ],
    table: {
      columns: ["Şirket", "Ceza", "Açıklandığı tarih"],
      rows: [
        ["Google (çerez ve Gmail reklamları)", "325 milyon avro", "Eylül 2025"],
        ["SHEIN", "150 milyon avro", "Eylül 2025"],
        ["Google", "150 milyon avro", "Ocak 2022"],
        ["Facebook", "60 milyon avro", "Ocak 2022"],
      ],
    },
    sources: [
      ["CNIL, SHEIN kararı", "https://www.cnil.fr/en/cookies-placed-without-consent-shein-fined-150-million-euros-cnil"],
      ["CNIL, Google kararı (2025)", "https://www.cnil.fr/en/cookies-and-advertisements-inserted-between-emails-google-fined-325-million-euros-cnil"],
      ["BBC, Ocak 2022", "https://www.bbc.com/news/technology-59909647"],
      ["KVKK, 2020/173 sayılı karar", "https://www.kvkk.gov.tr/Icerik/6739/2020-173"],
    ],
  },
  {
    id: "consent-mode",
    q: "Google Consent Mode v2 ne işe yarar?",
    a: [
      "Google Consent Mode, ziyaretçinin çerez seçimini Google etiketlerine bildiren bir arayüzdür. Etiketler bu bilgiye göre davranışını değiştirir. İkinci sürüm, reklam için veri gönderme ve kişiselleştirme iznini ayrı ayrı taşıyan iki parametre ekledi: ad_user_data ve ad_personalization.",
      "Consent Mode bir izin penceresi değildir. Ziyaretçiye soru sormaz, izni kaydetmez ve Google dışındaki etiketleri durdurmaz. Bu işleri bir izin yönetim platformu yapar, sonucu Consent Mode aracılığıyla Google'a iletir.",
      "UCookie dört sinyalin hepsini kapalı başlatır ve ziyaretçi seçim yapınca kategoriye göre günceller. Temel modda Google etiketi izin gelene kadar yüklenmez. Gelişmiş modda etiket yüklenir, izin yokken çerez yazmadan sınırlı sinyal gönderir.",
    ],
    table: {
      columns: ["Sinyal", "Neyi yönetir", "Başlangıç"],
      rows: [
        ["ad_storage", "Reklam çerezleri", "Kapalı"],
        ["ad_user_data", "Reklam için kullanıcı verisi gönderimi", "Kapalı"],
        ["ad_personalization", "Kişiselleştirilmiş reklam", "Kapalı"],
        ["analytics_storage", "Analitik çerezleri", "Kapalı"],
      ],
    },
    sources: [
      ["Google Ads Yardım, Consent Mode", "https://support.google.com/google-ads/answer/10000067?hl=en"],
      ["Google Ads Yardım, yeni parametreler", "https://support.google.com/google-ads/answer/13695607?hl=en"],
    ],
  },
  {
    id: "kurulum",
    q: "Çerez izni siteye nasıl kurulur?",
    a: [
      "Çerez izni altı adımda kurulur: siteyi tarayın, çerezleri kategorilere ayırın, pencereyi hazırlayın, kodu ekleyin, etiketleri kategorilere bağlayın ve sonucu tarayıcıda sınayın. Sıra önemlidir. Çerez listesi çıkmadan yazılan metin, sitenin gerçekte yaptığı işi anlatmaz.",
      "UCookie'de adımlar şöyle ilerler:",
    ],
    list: {
      ordered: true,
      items: [
        "Siteyi panele ekleyin, alan adının size ait olduğunu doğrulayın ve taramayı başlatın.",
        "Bulunan çerezleri gözden geçirin. Bilinenler zorunlu, işlevsellik, analitik ve reklam olarak ayrılır; tanınmayanlar kararınızı bekler.",
        "Banner Stüdyo'da metni, rengi ve bölge kurallarını ayarlayın.",
        "Tek satırlık script'i sayfanın head bölümüne ekleyin. Dosya sıkıştırılmış hâliyle yaklaşık 70 KB'dir ve defer ile yüklenir.",
        "Google dışındaki etiketleri ilgili kategoriye bağlayın.",
        "Gizli pencerede siteyi açın, hiçbir şeye basmadan çerezlere bakın. Yalnız zorunlu olanlar görünmelidir.",
      ],
    },
    sources: [],
  },
  {
    id: "kayit",
    q: "İzin kaydında neler bulunmalı?",
    a: [
      "İzin kaydı; kimin, ne zaman, hangi metne ve hangi kategorilere izin verdiğini gösterebilmelidir. GDPR'ın 7. maddesi, rızanın alındığını ispat yükünü siteyi işletene verir. Kayıt yoksa, pencere kusursuz görünse bile iznin alındığını göstermek zorlaşır.",
      "UCookie her seçime bir onay numarası verir. Kayıtta zaman, bölge, kabul edilen kategoriler ve seçimin nereden yapıldığı durur. Tek bir izin için veri sorumlusunu, yasal dayanağı ve doğrulama kodunu içeren bir izin makbuzu üretilir.",
      "Ziyaretçi seçimini değiştirirse yeni seçim ayrı bir kayıt olur. Böylece belirli bir tarihte hangi iznin geçerli olduğu görülebilir. Kaydı gereğinden ayrıntılı tutmak da sorundur: ispat için gerekmeyen kişisel veriyi toplamayın.",
    ],
    quote: { text: "Rızayı geri çekmek, vermek kadar kolay olmalıdır.", by: "GDPR, madde 7(3) (çeviri bize ait)", url: "https://gdpr-info.eu/art-7-gdpr/" },
    sources: [["GDPR madde 7", "https://gdpr-info.eu/art-7-gdpr/"]],
  },
  {
    id: "sure",
    q: "Çerez izni ne kadar süre geçerli kalır?",
    a: [
      "KVKK ve GDPR çerez izni için tek bir gün sayısı vermez. Süre, çerezin amacına ve ziyaretçiye ne söylendiğine göre belirlenir. Teknik bir üst sınır da vardır: Chrome, Ağustos 2022'de yayımlanan 104 sürümünden beri çerez ömrünü 400 günle sınırlar.",
      "Daha uzun süre isteyen çerez reddedilmez, Chrome süresini 400 güne indirir. Bu yüzden politika sayfasında “2 yıl” yazan bir çerez, yenilenmezse Chrome'da en çok 400 gün yaşar.",
      "Şu üç durumda süreyi beklemeden yeniden sorun: yeni bir amaç eklediğinizde, yeni bir üçüncü taraf çerezi geldiğinde ya da kategorilerin anlamı değiştiğinde. Eski izin, ziyaretçinin hiç görmediği bir amacı kapsamaz.",
    ],
    sources: [["Chrome for Developers, çerez süresi sınırı", "https://developer.chrome.com/blog/cookie-max-age-expires"]],
  },
  {
    id: "hatalar",
    q: "Çerez izninde hangi hatalardan kaçınmalı?",
    a: [
      "Kaçınılması gereken ilk hata, pencere ekrandayken çerezlerin çoktan yazılmış olmasıdır. Ziyaretçi soruyu görür ama yanıtının etkisi yoktur. CNIL'in SHEIN kararı bu hatanın yanında üç kusur daha sayar: eksik bilgi, adı verilmeyen üçüncü taraflar ve işlemeyen reddet düğmesi.",
      "Kendi sitenizi şu adımlarla sınayabilirsiniz:",
    ],
    list: {
      ordered: true,
      items: [
        "Siteyi Chrome'da gizli pencerede açın, geliştirici araçlarında Application altındaki Cookies bölümüne girin.",
        "Pencereye dokunmadan listeye bakın. Analitik ya da reklam çerezi varsa etiket izni beklemiyor demektir.",
        "“Reddet”e basın, sayfayı yenileyin ve listeyi yeniden kontrol edin.",
        "İzin verin, ardından tercihlerden geri çekin. Yeni çerez yazılmamalıdır.",
        "Aynı denemeyi canlı sohbet, video ve harita bulunan sayfalarda tekrarlayın.",
      ],
    },
    sources: [["CNIL, SHEIN kararı", "https://www.cnil.fr/en/cookies-placed-without-consent-shein-fined-150-million-euros-cnil"]],
  },
];

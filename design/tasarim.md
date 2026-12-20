# Tasarım notları

- Fikir: kurabiyenin damlaları çerez kategorileridir. İlk ekrandaki izin kartı damlaları açıp kapatır, "Google seçimi anında öğrenir" bölümü aynı seçimi sinyal olarak gösterir.
- Başlangıçta yalnız zorunlu damlalar açıktır. Kabul ve reddet düğmeleri aynı ağırlıktadır. Bu iki kural değişmez.
- Renk: `app/globals.css` içindeki `:root` değişkenleri. Amber `#FFBC58` yalnız zemin olarak kullanılır, beyaz üstünde metin rengi olmaz. Seçenekler `renk-secenekleri/` altındadır.
- Yazı: Funnel Display (başlık), Funnel Sans (metin). İkisi de yerel dosyadır.
- Ölçek: tasarım 1280×720 ekrana göre kurulur, orada `1rem` 16 px'tir. Daha büyük ekranda `rem` yavaş büyür, içerik 76 rem genişlikte ortalanır. Yeni ölçü `rem` ile yazılır; başlık, görsel ve logo büyütülmez (ilk sürüm iri bulundu).
- Hareket: yalnız `transform` ve `opacity`, CSS ile. Kaydırmaya bağlı hareketler desteklenmeyen tarayıcıda durağan kalır. `prefers-reduced-motion` açıkken hepsi kapanır.
- Bölümleri `Suspense` ile sarma: uzun bölümler HTML'de gizli bloğa taşınır, JavaScript çalıştırmayan botlar metni okuyamaz.
- Ana sayfada panelin gerçek ekran görüntüleri durur (`Shot`, `public/ekran`), kesilmeden gösterilir. Görüntü, başlık ve düğme Özellikler sayfasındaki ilgili yere gider (`feature()`, `lib/content.ts`). Denenebilen örnekler (`Studio`, `Scanner`, `Records`) yalnız Özellikler sayfasındadır.
- İlk ekrandaki kurabiye `public/hero/butun-*` katmanlarıdır: taban ve üç çerez kategorisi. Eski yakın çekim `eski/hero` altındadır.
- Sayfa geçişi `PageMotion` ile yapılır. `html` zemini amber, `main` zemini beyazdır; geçişte araya beyaz girmez.
- Uzun anlatım ana sayfaya değil `/cerez-izni-rehberi` sayfasına girer. Her bölüm yanıtla başlar, rakam ve alıntı kaynağıyla yazılır. `UPDATED` tarihi yalnız içeriği değişen sayfada güncellenir.
- Bölge kartlarındaki hatlar Natural Earth ve US Census verisinden sadeleştirilmiştir (`public/bolge`). Renkleri dosyanın içindedir, palet değişirse onlar da değişir.
- Hareket süreleri: basma 0,16 sn, düğme içi değişim 0,25 sn, sayfa geçişi 0,42 sn. Giriş ve çıkış `--out`, yer değiştirme `--in-out` eğrisini kullanır. Hover hareketi yalnız fare olan cihazda çalışır.
- Sağ alt köşe canlı sohbetindir (`Chat`), sol alt köşe WhatsApp'ındır (`Whats`). İkisi yer değiştirmez. Telefonda ilk ekrandaki izin kartının düğmeleri bu köşelere denk geldiğinde ikisi de gizlenir. 1024 pikselden dar ekranda aşağı kaydırınca da gizlenir, yukarı kaydırınca döner. Geniş ekranda sol kenar payı WhatsApp düğmesine yer bırakır, düğme metnin üstüne gelmez.
- Sohbet script'i yalnız düğmeye basılınca yüklenir, o ana kadar çerez yazmaz. Düğme bizimdir (`Chat`), sohbet gelince yerini onun düğmesine bırakır.
- Ücretsiz tarama (`lib/scan.ts`) yalnız ana sayfanın HTML yanıtına ve herkese açık GTM kabına bakar, script çalıştırmaz. Sonuç metinleri bu sınırı aşan bir şey söylemez. Tarama, iletişim bilgisi ve Cloudflare Turnstile doğrulamasından (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`) sonra başlar, bilgi `CONTACT_WEBHOOK_URL` adresine gider. Paneldeki tarayıcı sahnesi stageshow parçalarıyla kurulur (`components/stage`), sürekli döner, düğmesi yoktur, görünüme yaklaşınca yüklenir. Sayfada taramadan önce "Örnek rapor" etiketli bir örnek durur (`ScanTool`), gerçek sonuç onun yerine geçer. Sonuca göre değişen çağrı raporun hemen altındadır, taranan adres iletişim formuna bellekten taşınır, URL'ye yazılmaz.

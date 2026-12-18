# Tasarım notları

- Fikir: kurabiyenin damlaları çerez kategorileridir. İlk ekrandaki izin kartı damlaları açıp kapatır, "Google seçimi anında öğrenir" bölümü aynı seçimi sinyal olarak gösterir.
- Başlangıçta yalnız zorunlu damlalar açıktır. Kabul ve reddet düğmeleri aynı ağırlıktadır. Bu iki kural değişmez.
- Renk: `app/globals.css` içindeki `:root` değişkenleri. Amber `#FFBC58` yalnız zemin olarak kullanılır, beyaz üstünde metin rengi olmaz. Seçenekler `renk-secenekleri/` altındadır.
- Yazı: Funnel Display (başlık), Funnel Sans (metin). İkisi de yerel dosyadır.
- Ölçek: `html` yazı boyutu ekran genişliğiyle 16 ile 28 px arasında büyür, bütün ölçüler `rem` olduğu için TV'de sayfa küçülmez.
- Hareket: yalnız `transform` ve `opacity`, CSS ile. Kaydırmaya bağlı hareketler desteklenmeyen tarayıcıda durağan kalır. `prefers-reduced-motion` açıkken hepsi kapanır.
- Bölümleri `Suspense` ile sarma: uzun bölümler HTML'de gizli bloğa taşınır, JavaScript çalıştırmayan botlar metni okuyamaz.
- Panel ekranları görüntü değil, denenebilen bileşendir (`Studio`, `Scanner`, `Records`). Kendiliğinden oynamaz, ziyaretçi kullanır. Eski ekran görüntüleri `eski/` altındadır.
- `Suspense` yalnız ana sayfadaki bu üç örneği sarar: mobil hız kazandırır, bölüm metinleri dışarıda kaldığı için botlar okumaya devam eder.
- Sayfa geçişi `PageMotion` ile yapılır. `html` zemini amber, `main` zemini beyazdır; geçişte araya beyaz girmez.
- Bölge kartlarındaki hatlar Natural Earth ve US Census verisinden sadeleştirilmiştir (`public/bolge`). Renkleri dosyanın içindedir, palet değişirse onlar da değişir.

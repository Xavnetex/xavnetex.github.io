# Portföy doğrulama özeti

Üretim çıktısı yerel HTTP sunucusunda Chrome 159 ile denendi. Ölçümler barındırma, ağ ve cihaz koşullarına göre değişebilir.

| Lighthouse 13.9.1 | Mobil simülasyon | Masaüstü |
| --- | ---: | ---: |
| Performans | 98 | 100 |
| Erişilebilirlik | 100 | 100 |
| İyi uygulamalar | 100 | 100 |
| SEO | 100 | 100 |
| İlk içerik gösterimi (FCP) | 0,8 sn | 0,2 sn |
| En büyük içerik gösterimi (LCP) | 2,5 sn | 0,5 sn |
| Düzen kayması (CLS) | 0,012 | 0,020 |
| Toplam engelleme süresi (TBT) | 10 ms | 0 ms |

## Kontroller

- TypeScript strict denetimi, ESLint, Prettier ve üretim derlemesi geçti.
- Playwright testlerinin 7'si de geçti. Testler yerel kaynakları, HTTP başlıklarını, bağlantı hedeflerini, dili, gezinmeyi, klavyeyi, kopyalamayı, tersine kaydırmayı, teknoloji ve güvenlik seçimlerini, terminali ve azaltılmış hareket ayarını kapsıyor.
- Testlerde tarayıcı konsol hatası, yakalanmamış sayfa hatası ve üçüncü taraf ağ isteği saptanmadı. GitHub ve e-posta hedefleri adres olarak doğrulandı. E-posta gönderilmedi.
- axe, mobil ve masaüstünde taranan WCAG A ve AA kurallarında ihlal bildirmedi. Bu otomatik kontrol tam erişilebilirlik sertifikası anlamına gelmez.
- pnpm audit, kurulu bağımlılıklarda bilinen açık bildirmedi.
- Tek dosyalık HTML, yerel dosya olarak Chrome'da açıldı. Görsel yükleme, mobil menü ve terminalde GitHub bağlantısı doğrulandı.

## Ekran kapsamı

Türkçe ve İngilizce için 320×568, 375×667, 390×844, 430×932, 600×800, 768×1024, 820×1180, 667×375, 844×390, 1024×768, 1280×720, 1440×900, 1920×1080, 2560×1080 ve 3840×2160 boyutlarında taşma ve düğüm çakışması kontrolleri yapıldı.

Mobil testlerde tarayıcının ekran ve dokunma emülasyonu kullanıldı. Fiziksel cihaz, Safari, Firefox, canlı alan adı ve GitHub Actions üzerinde çalıştırma bu doğrulamaya dahil değildir. Sabit bir kare hızı ölçülmedi. Lighthouse ek görsel sıkıştırma ve kullanılmayan JavaScript miktarını azaltma fırsatları raporladı.

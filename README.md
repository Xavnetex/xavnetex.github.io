# Haktan Yürür

**[Canlı portföyü aç ↗](https://xavnetex.github.io/)**

[![Haktan Yürür — Backend Development & Cybersecurity](public/og.jpg)](https://xavnetex.github.io/)

İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı öğrencisi Haktan Yürür için iki dilli, tek sayfalık portföy. Varsayılan dil İngilizce. Üst menüdeki dil seçiciyle Türkçeye geçilebilir.

## Kurulum

Node.js 24, pnpm 11.25 ve yerel tarayıcı testleri için Google Chrome kullanıldı. Proje kökünde aşağıdaki komutları çalıştırın.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Geliştirme sunucusu terminalde yazan yerel adreste açılır. Üretim derlemesi için aşağıdaki komutları kullanın.

```sh
pnpm build
pnpm preview --host 127.0.0.1 --port 4174 --strictPort
```

Derleme önce TypeScript denetimini çalıştırır. Ardından Vite statik dosyaları `dist/` altında toplar. Derlenen `index.html` dosyasını bir HTTP sunucusuyla açın.

## Mimari

İçerik yerel olduğu için React, TypeScript ve Vite kullanıldı. Sunucu uygulaması veya veritabanı gerekmez. GitHub profiline bağlantı verilir. Depo listesi, GitHub API çağrısı ve erişim anahtarı yoktur.

| Dosya | Görev |
| --- | --- |
| `src/main.tsx` | Navigasyon, dil tercihi, ana sahne, iletişim, komut paleti ve hata sınırı |
| `src/content.ts` | İki dilde biyografi, zaman çizelgesi, teknoloji açıklamaları ve örnek sistem akışı |
| `src/sections.tsx` | Bölümlerin yapısı, düğüm seçimi ve simüle terminal |
| `src/motion.ts` | Kaydırma ilerlemesi, görünürlük takibi, perspektif izdüşümü, ışık ve veri paketleri |
| `src/style.css` | Renkler, fontlar, temel bileşenler ve açılış sahnesi |
| `src/scenes.css` | İçerik, sabit sahneler, sistem çizimleri ve kapanış |
| `src/responsive.css` | Ekran boyutları, yatay telefonlar ve azaltılmış hareket |
| `public/` | Monogram, iki WebP boyutu, paylaşım görseli, robots.txt, lisanslar ve HTTP başlıkları |

Ana sahnedeki özel WebP çizimi kaydırmayla Canvas üzerinde gerçek zamanlı çizilen üç boyutlu bir düğüm ağına dönüşür. WebGL gerekmez. Kamera ve küplerin koordinatları JavaScript ile hesaplanır. CSS sticky sahneleri tarayıcının doğal kaydırmasını kullanır. Görünmeyen ağın çizimi durur. Küçük ekranlarda küp sayısı düşer. Canvas çözünürlüğü kare sürelerine göre ayarlanır. Hareket azaltma tercihinde sabitleme kaldırılır.

Inter, Space Grotesk ve JetBrains Mono Fontsource paketlerinden yerel olarak sunulur. Arayüz simgelerinde Lucide kullanılır. Lisans metinleri `public/licenses.txt` içindedir.

## Kullanım

- **Ctrl veya Cmd + K** bölüm aramasını açar. Ok tuşlarıyla seçim yapın, Enter ile gidin ve Escape ile kapatın.
- **Teknolojiler** bölümünde düğümlere dokunun, fareyle üzerine gelin veya Tab ile odaklanın.
- **Backend mimarisi** örnek bir profil isteğini gösterir. Kaydırma ve adım düğmeleri aynı akışı kontrol eder. Süresi dolmuş oturum seçeneğiyle 401 yanıtını inceleyebilirsiniz. Gerçek istek gönderilmez.
- **Siber güvenlik** bölümünde her ilke için açıklama seçilebilir. Şifreleme ve bütünlük işaretleri kavramsal görselleştirmelerdir.
- **Terminal** yalnızca `help`, `about`, `skills`, `projects`, `education`, `github`, `contact`, `clear` ve `whoami` komutlarını tanır. Tab tek eşleşmeyi tamamlar. Yukarı ve aşağı oklar geçici komut geçmişinde gezinir. `projects` proje bölümüne, `github` profile yönlendirir.
- **İletişim** bölümünden e-posta istemcisini açabilir veya adresi kopyalayabilirsiniz. Pano erişimi için HTTPS ya da localhost önerilir.

## Güvenlik ve gizlilik

İçerik React metin düğümleri olarak gösterilir. Terminalde en fazla 80 karakter alınır. Komutlar işletim sistemine iletilmez. Geçmiş yalnızca bellekte tutulur. Dil tercihi `localStorage` içinde saklanır. Tarayıcı depolamayı kapatırsa site yine açılır. Analitik ve izleme kodu yoktur.

`public/_headers` betikleri aynı kaynakla sınırlar. Satır içi stil izni, animasyonlar için hesaplanan CSS değişkenleri içindir. Vite önizlemesi aynı HTTP başlıklarını kullanır. Yerel geliştirme sunucusu için üretim başlıkları uygulanmaz.

## Testler

```sh
pnpm lint
pnpm exec prettier --check src tests *.ts
pnpm build
pnpm test
pnpm audit
```

Playwright boşsa 4174 portunda önizlemeyi açar. O portta çalışan bir önizlemeyi de kullanabilir. Yerel testler Chrome kullanır. CI, Playwright ile Chromium kurar. GitHub Actions işi `.github/workflows/ci.yml` içinde tanımlıdır. Testler ilk yükleme, başlıklar, bağlantılar, iki dil, dokunma, kaydırma, azaltılmış hareket, pano, terminal ve axe erişilebilirlik taramasını kapsar.

4174 portunda üretim önizlemesi çalışırken Lighthouse ölçümlerini şöyle tekrarlayabilirsiniz.

```sh
pnpm exec lighthouse http://127.0.0.1:4174/ --chrome-flags="--headless" --output-path=mobile-report.html
pnpm exec lighthouse http://127.0.0.1:4174/ --chrome-flags="--headless" --preset=desktop --output-path=desktop-report.html
```

## Yayınlama

`main` dalındaki güncellemeler GitHub Actions denetimlerinden geçtikten sonra [GitHub Pages](https://xavnetex.github.io/) üzerinden otomatik yayımlanır. Yalnızca `dist/` içeriği dağıtılır. [İş akışı ve yayın geçmişi](https://github.com/Xavnetex/xavnetex.github.io/actions/workflows/ci.yml)

GitHub Pages için üretim derlemesi içerik güvenliği politikasını HTML içine de ekler. Sunucuya özel başlıkların tamamını ayarlamak için aşağıdaki bağımsız dağıtım yöntemi kullanılabilir.

### Başka bir sunucuda dağıtım

1. Siteyi alan adının kökünde sunacak statik bir barındırma ortamı seçin. Dağıtım ayarlarında Node.js 24 ve pnpm kullanın.
2. `SITE_URL` ortam değişkenini gerçek HTTPS adresine ayarlayın. Bu değişken, paylaşım önizlemesindeki `og:image` için mutlak URL üretir. Değer yoksa yerel testler için `/og.jpg` kullanılır. Gizli anahtar gerekmez.
3. `pnpm install --frozen-lockfile` ve `pnpm build` çalıştırıp yalnızca `dist/` içeriğini yayınlayın.
4. Netlify ve Cloudflare Pages tarzı `_headers` desteği bulunmayan bir sunucuda aynı başlıkları sunucunun yanıt ayarlarına ekleyin. HTTPS üzerinden kök belgeyi, başlıkları ve `/og.jpg` adresini doğrulayın.

Sosyal paylaşım görselini yenilemek için 4174 portunda önizleme açıkken `node tests/social.mjs` çalıştırın, ardından projeyi yeniden derleyin.

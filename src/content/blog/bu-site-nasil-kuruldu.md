---
baslik: Bu site nasıl kuruldu?
aciklama: Ücretsiz, hızlı ve taşınabilir bir kişisel site. Astro, GitHub Pages ve tarayıcıdan çalışan bir yönetim paneli.
tarih: 2026-11-30
etiketler: [Astro, GitHub Pages, Yapay zekâ]
---

Projelerimi tanıtmak, kurulum dosyalarını paylaşmak ve öğrendiklerimi yazmak için tek bir yer istedim. Şartlarım şunlardı:

- **Ücretsiz** barındırma, ama istediğim an kendi alan adımı bağlayabileyim.
- **Hızlı** açılsın, telefonda da düzgün görünsün.
- Yazı eklemek için kod açmam gerekmesin, ama istersem her şeyi kodla değiştirebileyim.
- Bir gün başka bir hostinge geçmek istersem dakikalar içinde taşıyabileyim.

## Seçtiklerim

**Astro** sitenin iskeleti. Yazılar ve proje sayfaları düz Markdown dosyaları. Astro bunları derleyip saf HTML üretiyor, sunucu ya da veritabanı yok.

**GitHub Pages** barındırma. Kod GitHub'a gönderildiğinde site birkaç dakika içinde kendiliğinden güncelleniyor.

**Sveltia CMS** yönetim paneli. Sitenin `/admin` adresinden GitHub hesabımla giriyorum, yazıyı yazıp kaydediyorum. Panel değişikliği depoya kaydediyor, site kendini yeniden yayınlıyor.

Büyük kurulum dosyaları sitenin içinde değil, GitHub Releases'te duruyor. Böylece sitenin boyutu küçük kalıyor.

## Yapay zekâ ile

Sitenin iskeletini, tasarımını ve bu yazının ilk halini Claude ile birlikte hazırladık. Ben ne istediğimi anlattım, plan çıktı, onayladım, kod yazıldı. Bundan sonraki yazılarda bu çalışma biçimini daha ayrıntılı anlatacağım.

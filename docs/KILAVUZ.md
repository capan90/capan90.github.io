# Site kılavuzu

## 1. İlk yayın (bir kez)

1. Kodu GitHub'a gönder (`git push -u origin main`).
2. GitHub'da depo → **Settings → Pages → Build and deployment → Source: GitHub Actions** seç.
3. **Actions** sekmesinde "Siteyi yayınla" işi yeşil olunca site https://capan90.github.io adresinde açılır (ilk seferde 1-2 dk).

Bundan sonra `main`'e her gönderimde (panelden kaydetmek dahil) site kendiliğinden güncellenir.

## 2. Yönetim paneline giriş

Adres: https://capan90.github.io/admin/

Panel içeriği doğrudan GitHub deposuna kaydeder. Giriş için GitHub erişim anahtarı (token) kullanılır:

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Repository access: **Only select repositories → capan90.github.io**.
3. Permissions → Repository permissions → **Contents: Read and write**.
4. Süreyi seç (ör. 1 yıl), oluştur, anahtarı kopyala.
5. Panelde **Sign In Using Access Token** seç, anahtarı yapıştır. Tarayıcı hatırlar, telefonda da aynı şekilde girilir.

Anahtar şifre gibidir: kimseyle paylaşma, depoya yazma. Süresi dolunca yenisini oluşturup aynı şekilde gir.

> İleride "GitHub ile giriş" düğmesi istenirse ücretsiz bir Cloudflare Worker (sveltia-cms-auth) kurulur ve `public/admin/config.yml` içine `base_url` eklenir.

## 3. İçerik ekleme

### Panelden
- **Blog yazıları → Yeni:** başlık, kısa açıklama, tarih, yazı. "Taslak" işaretliyse sitede görünmez.
- **Projeler → Yeni:** ad, kısa tanıtım, durum, kapak, ekran görüntüleri, indirme bağlantısı ve sayfa içeriği (tanıtım, kurulum, kullanım, SSS başlıkları). `##` başlıkları sayfada otomatik içindekiler olur.
- **Site ayarları → Profil ve iletişim:** ad, unvan, hakkımda yazısı, e-posta ve sosyal bağlantılar.

Kaydet'e basınca panel bir commit atar, 1-2 dk içinde site güncellenir.

### Koddan
`src/content/blog/` veya `src/content/projeler/` altına yeni bir `.md` dosyası ekle. Dosyanın başındaki alanlar `src/content.config.ts` şemasına uymalı; uymazsa `npm run build` hatayı alan adıyla söyler. Yeni alan eklersen `public/admin/config.yml` içine de ekle.

### Görseller
`public/gorseller/` altına konur, içerikte `/gorseller/...` diye yazılır. Ekran görüntülerini 1600 px genişliği geçmeyecek şekilde, mümkünse `.webp` veya `.png` kaydet.

### Büyük dosyalar (exe, zip)
Sitenin içine **koyma**. GitHub Releases'e (dosya başına 2 GB'a kadar) ya da Google Drive'a yükle, proje sayfasındaki **İndirme bağlantısı** alanına adresini yaz. GitHub Releases için her zaman son sürüme giden kalıcı adres:
`https://github.com/<kullanıcı>/<depo>/releases/latest/download/<dosya-adı>`

## 4. Sınırlar

GitHub Pages: site boyutu en fazla 1 GB, aylık ~100 GB trafik, saatte ~10 yayın. Metin ve görsellerden oluşan bir kişisel site bunların çok altında kalır.

## 5. Kendi alan adını bağlama

1. Alan adını al (ör. muratornek.com).
2. Alan adı sağlayıcısının DNS ayarlarında:
   - Kök alan için 4 adet **A** kaydı: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` için **CNAME** kaydı: `capan90.github.io`
3. Depoda `public/CNAME` dosyası oluştur, içine yalnızca alan adını yaz (`muratornek.com`).
4. `astro.config.mjs` içindeki `site` ve `public/robots.txt` içindeki adresi, `public/admin/config.yml` içindeki `site_url` / `display_url` değerlerini yeni adresle değiştir.
5. GitHub → Settings → Pages → Custom domain alanına alan adını yaz, **Enforce HTTPS** işaretle.

## 6. Başka bir yere taşıma

Site derlenince `dist/` klasöründe düz HTML, CSS ve görsellerden oluşur; sunucu veya veritabanı gerekmez.

- **Netlify / Cloudflare Pages / Vercel:** depoyu bağla, derleme komutu `npm run build`, çıktı klasörü `dist`. Hepsi Astro'yu tanır.
- **Klasik hosting (cPanel vb.):** `npm run build` çalıştır, `dist/` içeriğini FTP ile `public_html` klasörüne yükle.

Taşırken alan adının DNS kayıtlarını yeni sağlayıcının verdiği değerlerle değiştirmen yeterli. Panel GitHub üzerinden çalıştığı için aynen kullanılmaya devam eder.

# capan90.github.io

Murat'ın kişisel sitesi: portfolyo, proje tanıtımları (kurulum ve kullanım kılavuzu, indirme) ve blog.

- Yayın adresi: https://capan90.github.io
- Yönetim paneli: https://capan90.github.io/admin/
- Altyapı: [Astro](https://astro.build) (statik site) + GitHub Pages + [Sveltia CMS](https://sveltiacms.app)

## Klasörler

| Yol | İçerik |
|---|---|
| `src/content/projeler/` | Her proje bir Markdown dosyası (tanıtım, kurulum, kullanım, SSS) |
| `src/content/blog/` | Her blog yazısı bir Markdown dosyası |
| `src/data/profil.json` | Ad, unvan, hakkımda yazısı, iletişim bağlantıları |
| `src/pages/` | Sayfalar (ana sayfa, projeler, blog, hakkımda, RSS) |
| `src/layouts/`, `src/components/` | Ortak iskelet ve bileşenler |
| `src/styles/genel.css` | Renkler ve tema (açık / koyu) |
| `public/gorseller/` | Görseller (ekran görüntüleri, kapaklar) |
| `public/admin/` | Yönetim paneli ve ayarları (`config.yml`) |
| `.github/workflows/yayinla.yml` | `main`'e gönderimde otomatik yayın |
| `docs/KILAVUZ.md` | İçerik ekleme, panel girişi, alan adı ve taşıma kılavuzu |

## Bilgisayarda çalıştırma

Node.js 22 veya üstü gerekir.

```bash
npm install
npm run dev       # http://localhost:4321, değişiklikler anında görünür
npm run build     # dist/ klasörüne derler
npm run check     # tür ve şema denetimi
```

Ayrıntılar için [docs/KILAVUZ.md](docs/KILAVUZ.md).

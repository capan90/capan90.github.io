# CLAUDE.md — capan90.github.io

Murat'ın kişisel sitesi: portfolyo, proje tanıtımları (kurulum / kullanım kılavuzu, indirme) ve blog.
Astro (statik) + GitHub Pages + Sveltia CMS (`/admin`). Ayrıntılar: `README.md`, `docs/KILAVUZ.md`.

## Kurallar
- Önce kısa plan, Murat onaylamadan koda geçilmez.
- Kod yorumları, arayüz metinleri ve dokümanlar Türkçe.
- İçerik şeması `src/content.config.ts` ile panel ayarı `public/admin/config.yml` birlikte güncellenir.
- Büyük dosyalar (exe, zip, video) depoya girmez; GitHub Releases veya Drive bağlantısı verilir.
- `npm run check` ve `npm run build` hatasızsa commit at. Push'u Murat yapar.
- Sırlar (token vb.) depoya girmez.

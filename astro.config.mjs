// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Kendi alan adı alındığında yalnızca `site` değişir (ve public/CNAME eklenir).
export default defineConfig({
  site: 'https://capan90.github.io',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});

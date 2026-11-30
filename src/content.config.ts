// İçerik koleksiyonları: projeler ve blog yazıları.
// Alan adları yönetim panelindeki (public/admin/config.yml) alanlarla aynı tutulmalı.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projeler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projeler' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    sira: z.number().default(100),
    durum: z.enum(['Yayında', 'Geliştiriliyor', 'Arşiv']).default('Geliştiriliyor'),
    platform: z.string().optional(),
    etiketler: z.array(z.string()).default([]),
    kapak: z.string().optional(),
    ekranlar: z
      .array(z.object({ gorsel: z.string(), aciklama: z.string().optional() }))
      .default([]),
    indirUrl: z.url().optional(),
    indirEtiket: z.string().default('İndir'),
    indirNot: z.string().optional(),
    kaynakUrl: z.url().optional(),
    gizli: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    baslik: z.string(),
    aciklama: z.string(),
    tarih: z.coerce.date(),
    guncelleme: z.coerce.date().optional(),
    etiketler: z.array(z.string()).default([]),
    kapak: z.string().optional(),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { projeler, blog };

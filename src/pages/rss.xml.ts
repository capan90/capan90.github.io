// Blog için RSS beslemesi: /rss.xml
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { yazilariGetir } from '../lib/yardimci';
import profil from '../data/profil.json';

export async function GET(context: APIContext) {
  const yazilar = (await yazilariGetir()).filter((y) => !y.data.taslak);
  return rss({
    title: `${profil.ad} · Blog`,
    description: profil.kisaTanitim,
    site: context.site!,
    customData: '<language>tr-TR</language>',
    items: yazilar.map((y) => ({
      title: y.data.baslik,
      description: y.data.aciklama,
      pubDate: y.data.tarih,
      link: `/blog/${y.id}/`,
    })),
  });
}

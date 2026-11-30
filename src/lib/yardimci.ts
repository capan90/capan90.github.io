// Ortak yardımcılar: tarih biçimi, içerik listeleri.
import { getCollection } from 'astro:content';

export function tarihYaz(tarih: Date): string {
  return tarih.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
}

/** Yayındaki projeler, `sira` alanına göre (küçük olan önce). */
export async function projeleriGetir() {
  const hepsi = await getCollection('projeler', ({ data }) => !data.gizli);
  return hepsi.sort((a, b) => a.data.sira - b.data.sira || a.data.baslik.localeCompare(b.data.baslik, 'tr'));
}

/** Taslak olmayan yazılar, yeniden eskiye. Geliştirme sunucusunda taslaklar da görünür. */
export async function yazilariGetir() {
  const hepsi = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.taslak);
  return hepsi.sort((a, b) => b.data.tarih.valueOf() - a.data.tarih.valueOf());
}

/** Okuma süresi (dakika), dakikada ~200 kelime. */
export function okumaSuresi(metin: string | undefined): number {
  const kelime = (metin ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kelime / 200));
}

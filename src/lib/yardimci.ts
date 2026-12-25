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

/** Etiketi adres parçasına çevirir: "Yapay zekâ" → "yapay-zeka". */
export function etiketYolu(etiket: string): string {
  const harfler: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
  return etiket
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (h) => harfler[h] ?? h)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Blogdaki etiketler: ad, adres parçası ve yazı sayısı. Çok kullanılandan aza, sonra alfabetik. */
export async function etiketleriGetir() {
  const yazilar = await yazilariGetir();
  const harita = new Map<string, { ad: string; yol: string; yazilar: typeof yazilar }>();
  for (const yazi of yazilar) {
    for (const ad of yazi.data.etiketler) {
      const yol = etiketYolu(ad);
      if (!yol) continue;
      const kayit = harita.get(yol) ?? { ad, yol, yazilar: [] };
      if (!kayit.yazilar.includes(yazi)) kayit.yazilar.push(yazi);
      harita.set(yol, kayit);
    }
  }
  return [...harita.values()].sort((a, b) => b.yazilar.length - a.yazilar.length || a.ad.localeCompare(b.ad, 'tr'));
}

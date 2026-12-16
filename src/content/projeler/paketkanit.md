---
baslik: PaketKanıt
ozet: Paketleme ve iade süreçlerini barkodla başlayan videoyla kayda alan, pazaryeri itirazları için kanıt üreten Windows uygulaması.
sira: 1
durum: Yayında
platform: Windows 10 / 11
etiketler: [E-ticaret, Video kanıt, Barkod, Trendyol, Hepsiburada]
kapak: /gorseller/projeler/paketkanit/kapak.jpg
ekranlar:
  - gorsel: /gorseller/projeler/paketkanit/arsiv.webp
    aciklama: Arşiv ekranı. Her gönderim ve iade, sipariş numarası ve süresiyle listelenir.
  - gorsel: /gorseller/projeler/paketkanit/post-2-nasil-calisir.webp
    aciklama: 3 adımda videolu kanıt. Barkod okuyucu gerekmez, kamera okur.
  - gorsel: /gorseller/projeler/paketkanit/post-1-kutu-bos-geldi.webp
    aciklama: '"Kutu boş geldi" denildiğinde, mühürlü gönderim videosu hazırdır.'
  - gorsel: /gorseller/projeler/paketkanit/post-3-itiraz-paketi.webp
    aciklama: Tek tıkla itiraz paketi. Pazaryeri kurallarına uygun dosyalar.
  - gorsel: /gorseller/projeler/paketkanit/post-4-okuyucu-gerekmez.webp
    aciklama: Eğik, buruşuk ya da uzaktaki etiket bile kamerayla okunur.
  - gorsel: /gorseller/projeler/paketkanit/kurtarilan.webp
    aciklama: İadeler sayfası. Kanıtla kurtarılan tutar tek bakışta (örnek veri).
indirUrl: https://github.com/capan90/PaketKanit-Surumler/releases/download/v0.2.0-faz2.10/PaketKanit-faz2-Setup.exe
indirEtiket: Windows için indir
indirNot: Ücretsiz deneme kurulumu. Uygulama açılışta güncellemeleri kendisi indirir. Kullanım için lisans anahtarı gerekir; lisanssız da tanıtım modunda örnek verilerle denenebilir.
---

## Ne işe yarar?

Pazaryerinden gelen "kutu boş geldi", "eksik ürün", "kırık geldi" şikâyetlerinde satıcının elinde çoğu zaman kanıt olmaz. PaketKanıt, paketleme masasındaki bir USB kamerayla **her gönderimi ve her iadeyi** baştan sona kayda alır.

Paketleyici yalnızca kargo etiketini okutur. Kayıt **anında** başlar, okutmadan önceki birkaç saniye bile videoya girer. Fare yok, tıklama yok, "bitti" adımı yok. Bir sonraki siparişin etiketi okutulunca önceki kayıt kendiliğinden kapanır.

## Öne çıkanlar

- **Barkodla başlayan kayıt:** Kargo etiketi, ürün barkodu ve masaya yapıştırılan komut kartları aynı okutmayla tanınır.
- **Gönderim ve iade modu:** İade paketi kapalıyken, etiketi görünürken kayda başlanır. Ekran rengi modu belli eder.
- **Kurcalanamaz kanıt:** Tarih-saat videonun üstüne gömülür, her dosyanın SHA-256 özeti kaydedilir.
- **Ürün kataloğu:** Okutulan ürünün adı ve görseli ekranda görünür.
- **Arşiv:** Sipariş numarası veya tarihle kaydı bul, izle, klasörde göster.
- **Sistem sağlığı:** Kamera, okuyucu, disk ve saat sapması sürekli kontrol edilir. Bir sorun olursa ekranda nedeniyle birlikte yazar.
- **Kazandırdığı para:** İtirazla kurtarılan tutar ve bekleyen itirazlar İadeler sayfasında tek bakışta görünür.
- **Tanıtım modu:** Kamera ve lisans olmadan, örnek verilerle uygulamayı gezebilirsin (masaüstündeki "PaketKanıt Tanıtım" kısayolu).
- **Otomatik güncelleme:** Yeni sürümler açılışta kendiliğinden kurulur.

## Nasıl görünüyor?

<div class="demo-izgara">
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/1-etiketi-goster.mp4" poster="/gorseller/projeler/paketkanit/demo/1-etiketi-goster.webp" autoplay muted loop playsinline preload="none" aria-label="Etiketi gösterin, kayıt başlasın."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/2-yanlis-urun.mp4" poster="/gorseller/projeler/paketkanit/demo/2-yanlis-urun.webp" autoplay muted loop playsinline preload="none" aria-label="Yanlış ürün anında yakalanır."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/3-iade-modu.mp4" poster="/gorseller/projeler/paketkanit/demo/3-iade-modu.webp" autoplay muted loop playsinline preload="none" aria-label="Tek dokunuşla iade modu."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/4-itiraz-paketi.mp4" poster="/gorseller/projeler/paketkanit/demo/4-itiraz-paketi.webp" autoplay muted loop playsinline preload="none" aria-label="Tek tıkla itiraz paketi."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/5-muhurlu-kanit.mp4" poster="/gorseller/projeler/paketkanit/demo/5-muhurlu-kanit.webp" autoplay muted loop playsinline preload="none" aria-label="Tarih-saatli, SHA-256 ile mühürlü kanıt."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/6-egik-barkod.mp4" poster="/gorseller/projeler/paketkanit/demo/6-egik-barkod.webp" autoplay muted loop playsinline preload="none" aria-label="Eğik ya da buruşuk barkod da okunur."></video>
  </figure>
  <figure>
    <video src="/gorseller/projeler/paketkanit/demo/7-arsivde-ara.mp4" poster="/gorseller/projeler/paketkanit/demo/7-arsivde-ara.webp" autoplay muted loop playsinline preload="none" aria-label="Arşivde sipariş numarasıyla saniyeler içinde bul."></video>
  </figure>
</div>

## Gereksinimler

| Gereken | Ayrıntı |
|---|---|
| İşletim sistemi | Windows 10 veya 11 (64 bit) |
| Kamera | USB webcam, 1080p önerilir. Masaya yukarıdan bakacak şekilde |
| Barkod okuyucu | İsteğe bağlı. USB okuyucu yoksa kamera da barkod okur |
| Disk | Günde 50 paket için yaklaşık 2 GB. Eski kayıtlar ayarlanan süre sonunda silinir |

## Kurulum kılavuzu

1. Yukarıdaki **Windows için indir** düğmesine tıkla. `PaketKanit-faz2-Setup.exe` dosyası iner.
2. Dosyayı çalıştır. Windows "Bilgisayarınız korundu" uyarısı gösterirse **Ek bilgi → Yine de çalıştır** seç. Uygulama henüz kod imzalı olmadığı için bu uyarı normaldir.
3. Kurulum birkaç saniyede biter ve PaketKanıt açılır. Masaüstüne kısayol eklenir.
4. İlk açılışta ekranda **makine kimliği** görünür. Bu kimliği bana gönder, sana bu bilgisayara özel **lisans anahtarı** göndereyim. Anahtarı yapıştırınca uygulama hazır. Önce bakmak istersen aynı pencerede **Lisansım yok, önce tanıtımı gör**'e tıkla.
5. Ayarlar'dan kamerayı seç. Görüntü ekranda belirmeli.

> Güncelleme için bir şey yapman gerekmez. Uygulama her açılışta yeni sürüm var mı diye bakar, varsa indirir ve sonraki açılışta kurar.

## Kullanım kılavuzu

### Gönderim

1. Kargo etiketinin barkodunu okut. Ekranda **● KAYITTA** yazar ve süre işlemeye başlar.
2. Paketlediğin ürünlerin barkodlarını okut (isteğe bağlı ama önerilir). Ürünler sağda listelenir.
3. Paketi kapat. Bir sonraki siparişin etiketini okuttuğunda önceki kayıt kendiliğinden kapanır ve yenisi başlar.

### İade

1. **İADE** komut kartını okut. Ekran rengi değişir.
2. İade paketini **açmadan**, etiketi kameraya göstererek okut. Kayıt başlar.
3. Paketi kameranın önünde aç, çıkan ürünlerin barkodlarını okut.
4. İş bitince **GÖNDERİM** kartıyla gönderim moduna dön.

### Komut kartları

Masaya yapıştırılan basılı barkodlar: **BİTTİ** (kaydı kapat), **İPTAL**, **GÖNDERİM**, **İADE**. Kartlar kurulumla birlikte verilir.

### Kayıt bulma

Arşiv ekranında sipariş numarasını okut ya da yaz. Kayıt açılır, izleyebilir veya dosyasını klasörde gösterebilirsin. Video dosyaları `GONDERIM_<sipariş no>_<tarih>_<saat>.mp4` biçiminde adlandırılır.

## Sık sorulanlar

**Kayıt sırasında elektrik giderse video kaybolur mu?**
Hayır. Kayıt parçalar halinde diske yazılır. Kesilme anına kadar olan kısım korunur.

**Videolar nerede saklanıyor?**
Paketleme bilgisayarının kendi diskinde. Buluta hiçbir şey gönderilmez.

**Başka bilgisayara kurabilir miyim?**
Lisans makineye bağlıdır. Yeni bilgisayar için yeni anahtar gerekir, benimle iletişime geç.

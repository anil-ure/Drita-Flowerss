# Drita Flowers · Çiçekçi Tanıtım ve Sipariş Sitesi

Sakarya'daki Drita Flowers için hazırlanmış tek sayfalık tanıtım ve sipariş sitesi. Müşteri ürünleri sepete ekler ya da kendi buketini tasarlar, teslimat bilgilerini doldurur ve sipariş hazır bir mesaj olarak **WhatsApp** üzerinden mağazaya iletilir.

🔗 **Canlı site:** https://drita-flowers.vercel.app

![Ana sayfa](docs/ana-sayfa.jpg)

## Özellikler

- **Ürün kataloğu:** 9 kategoride 68 ürün, arama, kategori ve fiyat filtresi
- **Ürün seçenekleri:** renk, ambalaj tonu ve fiyatı değişen çeşitler
- **Buket tasarlama:** çiçek, adet, ambalaj ve hediye seçimi, anlık fiyat hesabı
- **Sepet ve sipariş formu:** ilçeye göre teslimat ücreti, hızlı teslimat, isimsiz gönderim, %20 WhatsApp indirimi
- **WhatsApp siparişi:** sepet, teslimat bilgisi ve toplam tutar hazır mesaja dönüşür
- Mobil uyumlu tasarım, çiçek bakım rehberi, harita ve yol tarifi

| Buket tasarlama | Sepet (mobil) |
|---|---|
| <img src="docs/buket-tasarla.jpg" alt="Buket tasarlama ekranı" width="560"> | <img src="docs/sepet-mobil.jpg" alt="Mobil sepet" width="200"> |

## Kullanılan teknolojiler

- HTML5, CSS3 (değişkenler, Grid, Flexbox)
- Vanilla JavaScript (framework ve derleme adımı yok)
- Yayın: Vercel

Sunucu ve veritabanı yoktur. Formdaki bilgiler sitede saklanmaz, yalnızca WhatsApp mesajına yazılır.

## Proje yapısı

```
index.html         Sayfanın içeriği
css/style.css      Tasarım
js/app.js          Ürün listesi, sepet, buket tasarlama ve sipariş mantığı
assets/            Logo ve ürün fotoğrafları
docs/              README ekran görüntüleri
vercel.json        Vercel ayarları
```

## Bilgisayarda çalıştırma

`index.html` dosyasını tarayıcıda açmak yeterlidir. İsterseniz yerel sunucuyla da açabilirsiniz:

```bash
npx serve .
```

## Düzenleme

- **Ürün ve fiyatlar:** `js/app.js` içindeki `PRODUCTS` listesi
- **Teslimat ücretleri:** `index.html` içindeki `deliveryDistrict` seçenekleri
- **WhatsApp numarası:** `index.html` ve `js/app.js` içindeki `wa.me` bağlantıları

## Görseller

Ürün fotoğrafları temsilidir. Fotoğraf, logo ve marka hakları sahiplerine aittir.

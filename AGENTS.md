# Rivayet İstanbul: proje kuralları

Bu dosya, siteyi bir yapay zekâ ajanıyla (Antigravity, Claude ve benzerleri) düzenlerken uyulacak kuralları anlatır.

## Teknoloji
- Yalnızca HTML, CSS ve düz JavaScript. Framework, kütüphane, derleme adımı ve backend yok.
- Dosyalar: `index.html` (iskelet), `style.css` (tasarım), `script.js` (etkileşimler), `icerik.js` (bütün içerik), `404.html` (kendi başına çalışan hata sayfası), `resimler/` (görseller).
- Sayfalar adres çubuğundaki `#` ile açılır: `#arsiv`, `#harita`, `#sesler`, `#sergi`, `#surec`, `#ekip`, `#dosya-<id>`.

## İçerik
- Yeni hikâye, fotoğraf ve röportaj yalnızca `icerik.js` dosyasına eklenir; `script.js` değiştirilmez.
- Kaynak, haber, belge ya da tanıklık uydurulmaz. Erişilmemiş kaynak `durum: "Taranacak"` olarak yazılır.
- Doğrulanmamış bilgi tarihsel gerçek gibi sunulmaz; her dosyada belgelenen ve doğrulanmamış ayrı tutulur.
- Röportajlar onam formu alınmadan yayımlanmaz. 18 yaş altıyla röportaj yapılmaz.
- Ekip bilgilerine telefon numarası, ev adresi, öğrenci numarası ve doğum tarihi yazılmaz.

## Görseller
- Fotoğraflar en çok 1600 piksel genişlikte, JPG, kalite 82. Saydam zeminli PNG'ler PNG kalır.
- Asıl dosyalar silinmez; `yedek/` klasörüne taşınır.
- Her görselin `alt` metni içeriğini anlatır. `src` boşsa site çizim yer tutucusu gösterir.
- Paylaşım görseli: `resimler/paylasim.jpg`, 1200×630, 300 KB'tan küçük.

## Tasarım
- Renkler: kömür siyahı #121110, kırık beyaz #ece6da, koyu bordo #6e1a25, soluk gri #9a948a, kâğıt #e8dfcc.
- Yazı tipleri: Bodoni Moda (başlık), Newsreader (metin), IBM Plex Sans (arayüz), IBM Plex Mono (arşiv numaraları).
- Gece teması `html[data-tema=gece]` ile çalışır; yeni renkler CSS değişkeni olarak eklenir ve iki temada da kontrast korunur.
- Düğme ve bağlantılar en az 44 piksel yüksekliğinde, okunacak metin en az 16 piksel.
- Animasyonlar `prefers-reduced-motion: reduce` seçiliyse kapanır.

## Kontrol
- Değişiklikten sonra sayfa 390 piksel genişlikte yatay kaydırma çıkarmamalı ve konsolda hata olmamalı.
- Yayındaki adreste Lighthouse (Mobil) ile ölçülür.

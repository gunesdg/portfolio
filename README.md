# Portfolyo sitesi

Kendi alan adında yayınlanmak üzere hazırlanmış, iki dilli (TR/EN), statik bir portfolyo sitesi. Sunucu, veritabanı ya da derleme adımı gerekmez.

## Klasör yapısı

```
index.html              → Sayfa iskeleti (genelde dokunmana gerek yok)
assets/css/style.css    → Tasarım
assets/js/content.js    → ★ TÜM İÇERİĞİN BURADA: bilgiler, projeler, sertifikalar, yazılar
assets/js/i18n.js       → Başlık ve düğme metinleri (TR/EN)
assets/js/app.js        → Sitenin çalışma mantığı
assets/img/             → Profil fotoğrafı ve proje ekran görüntüleri
assets/cv/              → CV PDF dosyası (yolu content.js içindeki person.cv alanında)
```

## İçerik ekleme

Hepsi `assets/js/content.js` içinde yapılır:

- **Yeni proje:** `projects` listesindeki bir bloğu kopyala, virgülle altına yapıştır, düzenle. Ekran görüntüsünü `assets/img/` klasörüne koyup `image: "assets/img/dosya.png"` yaz.
- **Yeni sertifika / başarı:** `certificates` veya `achievements` listesine aynı şekilde ekle.
- **Yeni blog yazısı:** `posts` listesine ekle. `slug` yazının adresidir (ör. `site.com/#yazi-ilk-projem`). Tarihi `YYYY-AA-GG` biçiminde yaz; yazılar tarihe göre otomatik sıralanır.
- **Yeni proje kategorisi (filtre):** `categories` içine ekle, sonra projede `categories: ["anahtar"]` olarak kullan.
- **İkonlar:** https://lucide.dev/icons adresindeki herhangi bir ikon adını kullanabilirsin.
- Köşeli parantezli `[metinler]` doldurulmamış alanlardır; sitede pembe kesikli çerçeveyle görünür.

## Bilgisayarında önizleme

`index.html` dosyasına çift tıklaman yeterli.

## Yayınlama (kendi alan adınla)

1. Bu klasörü bir GitHub deposuna yükle.
2. Netlify, Vercel veya Cloudflare Pages'te ücretsiz hesap aç ve depoyu bağla (derleme komutu yok, yayın klasörü: kök dizin).
3. Alan adını bir alan adı firmasından al, barındırma panelinde "Custom domain" bölümüne ekle ve gösterilen DNS kayıtlarını alan adı firmasının paneline gir.
4. Bundan sonra `content.js` dosyasında yaptığın her değişikliği GitHub'a gönderdiğinde site kendiliğinden güncellenir.
Site: https://ecegunesdag.vercel.app

# Emir Kabacalı — Kişisel Portfolyo

**Canlı site:** https://emirkabacali.github.io/portfolyo/
**GitHub deposu:** https://github.com/emirkabacali/portfolyo

> Not: Projeler sayfası verileri data.json'dan fetch ile çeker. Site zip'ten
> çift tıklanarak (file://) açılırsa tarayıcı güvenlik kuralı nedeniyle
> projeler yüklenmeyebilir. Lütfen canlı adresi veya VS Code Live Server'ı kullanın.

## Sitenin amacı

Bu site, CEN303 Web Mobil Programlama dersi final projesi olarak hazırladığım kişisel
portfolyo sitesidir. Kendimi tanıtmak, projelerimi listelemek ve ziyaretçilerin bana
ulaşabilmesini sağlamak amacıyla yalnızca HTML, CSS ve JavaScript ile (framework veya
kütüphane kullanmadan) geliştirilmiştir.

## Sayfalar

- **index.html** — Ana sayfa: profil görseli, kısa giriş ve "Hakkımda" bölümü.
- **projeler.html** — Projelerin listesi. Proje verileri `data.json` dosyasından fetch ile
  çekilir ve kartlar JavaScript ile oluşturulur; arama kutusu ile projeler süzülebilir.
- **iletisim.html** — Doğrulamalı iletişim formu. Hata mesajları ilgili alanın altında
  gösterilir, yazılanlar taslak olarak localStorage'da saklanır.

## Klasör yapısı

```
index.html, projeler.html, iletisim.html, data.json, README.md
css/style.css   → tek stil dosyası
js/app.js       → tek JavaScript dosyası
img/            → görseller, img/screenshots/ → ekran görüntüleri
```

## Gereksinimlerin karşılandığı yerler

### HTML

| Gereksinim | Dosya ve satır |
|---|---|
| En az 3 ayrı sayfa | index.html, projeler.html, iletisim.html |
| Tüm sayfalarda ortak gezinme menüsü | index.html, 11-21. satır (projeler.html ve iletisim.html'de aynı satırlar) |
| Anlamsal etiketler: header / nav / main / section / footer | index.html, 11, 14, 23, 24, 41. satır (diğer sayfalarda da) |
| Anlamsal etiket: article (statik) | index.html, 31. satır |
| Anlamsal etiket: article (dinamik proje kartları) | js/app.js, 18. satır |
| meta viewport | index.html, projeler.html, iletisim.html — 5. satır |
| Doğrulama nitelikli form (required, type="email", minlength) | iletisim.html, 31, 37, 43. satır |
| Görsellerde anlamlı alt metni | index.html, 25. satır |

### CSS

| Gereksinim | Dosya ve satır |
|---|---|
| Tek harici stil dosyası | css/style.css (bağlantı: her sayfada 7. satır) |
| Flexbox | css/style.css, 89-90. satır (header), 139. satır (menü listesi) |
| CSS Grid | css/style.css, 171-173. satır; sütun sayısı 323. ve 339. satır |
| Medya sorgusu — tablet (600px) | css/style.css, 301. satır |
| Medya sorgusu — masaüstü (1024px) | css/style.css, 329. satır |
| Mobilde açılıp kapanan menü | css/style.css, 124-136. satır (`.ana-menu` / `.ana-menu.acik`) |
| CSS değişkenleri (:root) | css/style.css, 2. satır |
| Transition | css/style.css, 129. satır (menü açılışı), 71, 114. satır (renk geçişleri) |
| :hover ve :focus | css/style.css, 74-75, 80-83, 117-118, 259-262. satır |

### JavaScript

| Gereksinim | Dosya ve satır |
|---|---|
| Harici .js dosyası, satır içi olay yok | js/app.js (bağlantı: her sayfada 8. satır) |
| addEventListener — click | js/app.js, 6. satır |
| addEventListener — input | js/app.js, 93. satır (arama), 191. satır (form taslağı) |
| addEventListener — submit | js/app.js, 147. satır |
| JSON verisinden createElement ile dinamik öğe | js/app.js, 17-46. satır (`projeKartiOlustur`) |
| Arama | js/app.js, 85-100. satır |
| classList ile görünüm değiştirme | js/app.js, 7. satır (`classList.toggle('acik')`) |
| fetch ve async/await | js/app.js, 61-75. satır (`projeleriYukle`) |
| Yükleniyor ve hata durumları | js/app.js, 62. satır (yükleniyor), 72. satır (hata); alan: projeler.html, 31. satır |
| localStorage | js/app.js, 168-192. satır (taslak kaydetme/yükleme), 153. satır (silme) |
| Gönderimde JS doğrulama (preventDefault) | js/app.js, 148. satır |
| Hata mesajı ilgili alanın yanında | js/app.js, 123-133. satır; alanlar: iletisim.html, 32, 38, 44. satır |
| Başarılı gönderimde geri bildirim | js/app.js, 151. satır; alan: iletisim.html, 48. satır |

### Güvenli kodlama ve kod yönetimi

| Gereksinim | Nerede |
|---|---|
| Kullanıcı girdisi textContent ile yazılır | Projede `innerHTML` hiç kullanılmadı; örn. js/app.js, 22, 52, 126. satır |
| API anahtarı depoda yok | Harici API kullanılmadı, anahtar gerekmez |
| GitHub deposu ve anlamlı commit'ler | https://github.com/emirkabacali/portfolyo/commits/main |
| Düzenli klasör yapısı | css/, js/, img/ |
| Açıklayıcı adlar | örn. `projeleriYukle`, `projeleriGoster`, `formuDogrula`, `taslagiKaydet` |

## Kullanılan API

Harici API kullanılmadı. Proje verileri projedeki data.json
dosyasından fetch ve async/await ile çekiliyor.

## Ekran görüntüleri

| Sayfa | Telefon | Masaüstü |
|---|---|---|
| Ana sayfa | ![Ana sayfa telefon](img/screenshots/index-telefon.png) | ![Ana sayfa masaüstü](img/screenshots/index-masaustu.png) |
| Projeler | ![Projeler telefon](img/screenshots/projeler-telefon.png) | ![Projeler masaüstü](img/screenshots/projeler-masaustu.png) |
| İletişim | ![İletişim telefon](img/screenshots/iletisim-telefon.png) | ![İletişim masaüstü](img/screenshots/iletisim-masaustu.png) |

## Yapay zekâ ve kaynak kullanımı beyanı

Bu projede yapay zekâ araçlarından şu şekilde yararlandım:

- **Planlama (Claude):** Ödev PDF'indeki gereksinimleri maddelere ayıran ve projeyi
  aşamalara bölen yol haritası Claude yardımıyla hazırlandı.
- **Kodlama (Claude Code):** HTML, CSS ve JavaScript kodları, bu yol haritasına göre aşama
  aşama Claude Code ile yazıldı. Her aşamanın sonunda kabul ölçütleri tarayıcıda test edildi
  ve ayrı bir commit atıldı.
- **İçerik:** "Hakkımda" metni ve proje açıklamaları, GitHub profilimdeki ve depolarımdaki
  bilgilerden Claude Code ile Türkçe olarak özetlendi; tarafımdan kontrol edildi.
- **Test ve README:** Ekran görüntüleri ve README'deki gereksinim → satır tablosu Claude Code
  ile oluşturuldu, satır numaraları koddan kontrol edildi.
- **Sonradan yapılan düzenlemeler (Claude Code):** İlk sürümden sonra benim isteklerim
  doğrultusunda koyu renk tasarım ve turkuaz/mor renk teması uygulandı, profil fotoğrafım
  kırpılıp küçültülerek eklendi, "Hakkımda" metni sınıfım ve İngilizce seviyemle yeniden
  yazıldı ve büyük harfle yapılan aramalardaki Türkçe "I/ı" hatası düzeltildi. Her
  değişiklik tarayıcıda test edildi ve ayrı bir commit olarak kaydedildi.

Hazır şablon veya eğitim videosu kullanılmadı. Kodun her bölümünün ne yaptığını
açıklayabilecek şekilde inceledim.

## Teknik not

Form, tarayıcı baloncukları yerine JS hata mesajlarının görünmesi için
novalidate ile kullanıldı; HTML doğrulama nitelikleri kodda mevcuttur.

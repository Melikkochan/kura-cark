# 🎟️ Kura Çekme & Çarkıfelek

Katılımcı isimlerini ekleyip aralarından rastgele bir kazanan seçmeni sağlayan, tamamen istemci taraflı (backend'siz) iki modlu bir web uygulaması: **kura kupası** ve **döner çark**. Sınıf içi etkinlikler, ödül çekilişleri, görev dağıtımı veya küçük ekip içi karar anları için uygundur.

## Özellikler

- **Kura Çekme modu** — İsimler numaralı bilet olarak listelenir, "Kurayı Çek" ile rastgele bir kazanan seçilir.
- **Çarkıfelek modu** — İsimler renkli dilimler halinde bir çarka yerleşir, "Çarkı Çevir" ile çark döner ve ok kimin üzerinde durursa o kazanır.
- İstenirse kazananı listeden/çarktan çıkarma seçeneği (art arda farklı kazananlar çekmek için).
- Katılımcı ekleme/silme, tümünü temizleme.
- İki sayfa arasında geçiş yapan üst navigasyon.
- Harici bağımlılık veya kurulum gerektirmez — düz HTML/CSS/JS.
- Tüm veriler yalnızca tarayıcı sekmesinde tutulur; sunucuya hiçbir şey gönderilmez.

## Dosya yapısı

```
├── index.html      # Kura Çekme sayfası
├── cark.html       # Çarkıfelek sayfası
├── styles.css       # Ortak stil (her iki sayfa da kullanır)
├── script.js       # Kura Çekme mantığı
└── cark.js         # Çarkıfelek mantığı (canvas çizimi, dönme animasyonu)
```

## Kullanım

1. Bu depoyu klonla veya dosyaları indir.
2. `index.html` dosyasını herhangi bir tarayıcıda aç (kurulum, sunucu veya derleme adımı gerekmez).
3. İsimleri tek tek ekle, ardından **Kurayı Çek** veya çark sayfasında **Çarkı Çevir** butonuna bas.


## Teknik notlar

- Çarkıfelek, katılımcı dilimlerini HTML `<canvas>` ile çizer; dönme animasyonu CSS `transform: rotate()` ile yapılır ve kazanan segment matematiksel olarak ibrenin altına hizalanır.
- Yazı tipleri: [Fraunces](https://fonts.google.com/specimen/Fraunces) (başlıklar), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) (bilet/kod hissi), [Inter](https://fonts.google.com/specimen/Inter) (gövde metni).

## Lisans

Bu proje kişisel/eğitim amaçlı kullanım için serbestçe düzenlenebilir ve dağıtılabilir.

👨‍💻 Geliştirici
Melik Koçhan

Bilgisayar Mühendisliği öğrencisi olarak Android ve masaüstü uygulamaları geliştirmekteyim. Kotlin, Jetpack Compose ve C# WinForms teknolojileriyle kullanıcı odaklı projeler geliştirmeye devam ediyorum.
<img width="1900" height="865" alt="Ekran görüntüsü 2026-07-08 230100" src="https://github.com/user-attachments/assets/6b3f9db4-0cb4-4eee-b98e-9789dd905772" />
<img width="1893" height="866" alt="Ekran görüntüsü 2026-07-08 230047" src="https://github.com/user-attachments/assets/cab7b8c0-203c-4ad3-9d08-739dd4d77f3a" />

<div align="center">

**🇹🇷 Türkçe** | [🇬🇧 English](README.en.md)

<br />

<img src="docs/assets/hero-banner-tr.svg" alt="Prompt Studio — Modüler AI Görsel Prompt Builder" width="100%" />

<br />

[![Canlı Demo](https://img.shields.io/badge/Canlı_Demo-GitHub_Pages-e06346?style=for-the-badge)](https://nosdamm.github.io/prompt-studio/)
[![Sürüm](https://img.shields.io/badge/Sürüm-v1.0.0-7fa89b?style=for-the-badge)](https://github.com/Nosdamm/prompt-studio/releases/tag/v1.0.0)
[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-e5b94c?style=for-the-badge)](LICENSE)
[![Bağımlılık](https://img.shields.io/badge/Bağımlılık-0_(Saf_JS)-58b982?style=for-the-badge)](#kurulum-ve-kullanım)
[![Çevrimdışı](https://img.shields.io/badge/Çevrimdışı-Hazır-262d28?style=for-the-badge&logo=googlechrome&logoColor=f0f4ed)](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html)

<br />

**[🚀 Canlı Web Demosunu Aç](https://nosdamm.github.io/prompt-studio/)** &nbsp;•&nbsp;
**[⬇️ Tek Dosya İndir (`Prompt-Studio.html`)](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html)** &nbsp;•&nbsp;
**[🧩 Özellikler](#tek-çatı-altında-3-çalışma-modu)** &nbsp;•&nbsp;
**[🤝 Katkıda Bulun](CONTRIBUTING.md)**

</div>

---

## Prompt Studio Nedir?

Yapay zekâ ile görsel üretirken en büyük sorun **tutarlılığı korumaktır**: beğendiğiniz bir ışığı, lens karakterini ve cilt dokusunu yakalarsınız; fakat bir sonraki karede karakteri veya kıyafeti değiştirmek isterken promptun geri kalanını bozar ya da kendinizle çelişen negatif etiketler yüzünden yapay sonuçlar alırsınız.

**Prompt Studio**, bu sorunu çözmek için tasarlanmış **tamamen ücretsiz, kurulumsuz ve çevrimdışı çalışan** bir modüler prompt atölyesidir.

- **Teknik kaliteyi kilitleyin:** Kamera, lens, diyafram, ışık, cilt dokusu ve renk tonunu sabitleyip yalnızca özneyi (ifade, poz, saç, kıyafet) tak-çıkar mantığıyla değiştirin.
- **İngilizce yazma zorunluluğu yok:** Tüm seçimler ve açıklamalar anlaşılır Türkçedir; sağ panelde modele hazır temiz İngilizce çıktıyla birlikte Türkçe kontrol özetini canlı görün.
- **Çelişkileri sistem yakalasın:** Seçimleriniz negatif etiketlerle çakıştığında **Akıllı Çakışma Koruması** çelişen etiketleri otomatik pasifleştirir (isterseniz tek tıkla geri alabilirsiniz).
- **Tam gizlilik:** Hiçbir sunucuya veri veya fotoğraf gönderilmez. Her şey yalnızca sizin tarayıcınızda çalışır.

---

## Tek Çatı Altında 3 Çalışma Modu

<img src="docs/assets/infographic-3modes-tr.svg" alt="Prompt Studio 3 Çalışma Modu İnfografiği" width="100%" />

### 1. Text-to-Image *(Sıfırdan Üretim)*
- **Bölüm 1 — Sabit Teknik Altyapı (Kilitlenebilir):** Kadraj, lens (28mm–135mm), diyafram, kamera açısı, çekim mesafesi, hareket/enstantane, ışık & arka plan, cilt katmanı ve renk/film dokusu (grade).
- **Bölüm 2 — Değişken Özne:** Kadraj içi yerleşim, ifade & bakış, el & poz etkileşimi (tek tıkla aç/kapat), saç/sakal ve kıyafet blokları.
- **14 modül grubu, 75 hazır seçenek, 36 negatif etiket** (31 sabit + 5 özne) ve **14 hazır şablon** (teknik stil, karakter ve tam sahne olarak ayrı ayrı uygulanabilir).

### 2. Image-to-Image *(Görsel İyileştirme / Restorasyon)*
- **3 Konu Kategorisi:** İnsan / Portre *(Yetişkin & Çocuk profili ayrı)*, Ürün / Eşya / Otomobil ve Manzara / Mekan.
- **4 Akıllı Koruma Kilidi:** Bir kilidi kapattığınızda ilgili negatif etiket otomatik pasifleştirilir ve isteğe bağlı değişiklik kutusu açılır.
- **3 Çekim Hissi:** Sinematik, iPhone Raw ve Orijinali Koru seçenekleri; **3 şiddet kademesi** (`Hafif`, `Dengeli`, `Güçlü`).
- **17 hazır seçenek, 30 negatif etiket** ve **5 hazır restorasyon reçetesi**.

### 3. Remix Stüdyosu *(Düzenle / Yeniden Tasarla)*
- **İkili Kilit Modu:** *Sadece Yüzü / Kimliği Koru* (insan portre) veya *Ana Obje / Ürün Formunu Koru* (eşya / otomobil — logo ve yazılar korunur, yüz/cilt modülleri otomatik gizlenir).
- **7 Aç/Kapat Modülü:** Arka Plan/Mekan *(otomatik kenar ışığı ve bütünleştirme talimatıyla)*, Işık, Cilt, Kıyafet, İfade & Poz, Kamera/Lens ve Grade. Ortak Text-to-Image kütüphanesini yeniden kullanır.
- **15 Remix seçeneği, 33 negatif etiket** ve **5 hazır Remix reçetesi**.

---

## Arayüz Vitrini

**Nordic Sage & Warm Terracotta** renk paleti, tek satırlı sade üst bar, tek tip ince çizgili SVG ikonlar ve katlanabilir negatif etiket kartlarıyla uzun oturumlarda gözü yormayan bir çalışma alanı sunar.

### Text-to-Image *(Koyu Tema)*
![Prompt Studio — Text-to-Image Koyu Tema](docs/assets/screenshot-t2i-dark.png)

### Image-to-Image *(Koyu Tema & Akıllı Çakışma Koruması)*
![Prompt Studio — Image-to-Image Koyu Tema](docs/assets/screenshot-i2i-dark.png)

### Remix Stüdyosu *(Koyu Tema)*
![Prompt Studio — Remix Koyu Tema](docs/assets/screenshot-remix-dark.png)

### Koyu ve Aydınlık Tema Karşılaştırması
| Koyu Tema *(Varsayılan)* | Aydınlık Tema *(Nordic Sage)* |
| :---: | :---: |
| ![Koyu Tema](docs/assets/screenshot-t2i-dark.png) | ![Aydınlık Tema](docs/assets/screenshot-t2i-light.png) |

### Katlanabilir Negatif Etiket Kartı & `⋯` Veri Menüsü
![Genişletilmiş Negatif Etiketler ve Overflow Menü](docs/assets/screenshot-menu-negatives.png)

---

## Modüler Mimari & Akıllı Çakışma Koruması

<img src="docs/assets/infographic-architecture-tr.svg" alt="Modüler Mimari ve Akıllı Çakışma Koruması Diyagramı" width="100%" />

Gerçek dünya örnekleri:
- **Açık diyafram (`f/1.4` – `f/2.8`) seçtiğinizde:** `bokeh`, `shallow depth of field`, `blur` gibi çelişen negatif etiketler otomatik pasifleştirilir.
- **Çocuk Portre profili seçtiğinizde:** Yaşlanma çizgisi, sakal/tüy ve ağır leke gibi uygunsuz ifadeler ile çakışan etiketler otomatik gizlenir.
- **Obje / Ürün kilidi açıldığında (Remix):** Cilt, kıyafet ve poz modülleriyle yüz/cilt negatifleri otomatik kaldırılır; yalnızca mekân, ışık, kamera ve renk grade açık kalır.
- Her otomatik müdahale sağ üstteki uyarı bandında **nedenini** açıkça gösterir; tek tıkla **Geri Al (Aktif Tut)** diyebilirsiniz.

---

## Çıktı Formatları & AI Platform Uyumluluğu

<img src="docs/assets/infographic-models-tr.svg" alt="Çıktı Formatları ve AI Model Uyumluluğu" width="100%" />

| Sekme | Ne İşe Yarar? | Kısayol |
| :--- | :--- | :---: |
| **İngilizce** | Standart, Bölümlü, Midjourney (`--ar` / `--no`), Edit Komutu, Klasik SD veya Kısa Remix çıktısı | `⌘⇧C` / `Ctrl+Shift+C` |
| **Türkçe** | Oluşturduğunuz sahnenin sade Türkçe bloklar hâlinde kontrol özeti | `⌘⇧C` / `Ctrl+Shift+C` |
| **Negatif** | Çakışmalardan arındırılmış aktif negatif etiket listesi (isteğe bağlı Türkçe açıklamalı) | `⌘⇧C` / `Ctrl+Shift+C` |
| **JSON** | Otomasyon, API veya arşivleme için yapılandırılmış çıktı + tek tık `JSON İndir` | `⌘⇧C` / `Ctrl+Shift+C` |

---

## Gizlilik, Çevrimdışı Çalışma & Yedekleme

- **%100 Yerel Çalışma:** Tüm şablonlarınız, özel seçenekleriniz ve ayarlarınız yalnızca tarayıcınızın `localStorage` alanında saklanır.
- **Fotoğraf Yüklemesi Yok:** Image-to-Image ve Remix modlarında sürükleyip bıraktığınız referans görsel yalnızca kendi gözünüzle bakmanız içindir; tarayıcı belleğinden dışarı çıkmaz.
- **Tek Dosyada Yedekleme:** Üst sağdaki `⋯` menüsünden 3 modun tüm şablonlarını ve özel eklemelerini tek bir JSON dosyası olarak indirebilir veya başka bir bilgisayara aktarabilirsiniz.

---

## Kurulum ve Kullanım

Prompt Studio **hiçbir kurulum, Node.js veya paket yöneticisi gerektirmez.** Size en uygun yolu seçin:

### 1. Canlı Web Demosu *(En Hızlı)*
Doğrudan tarayıcınızda açıp kullanmaya başlayın:
**[https://nosdamm.github.io/prompt-studio/](https://nosdamm.github.io/prompt-studio/)**

### 2. Tek Dosyalık Çevrimdışı Sürüm *(Tavsiye Edilen)*
[`Prompt-Studio.html`](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html) dosyasını indirin ve çift tıklayarak internet bağlantısı olmadan bile çalıştırın. USB belleğe atıp dilediğiniz bilgisayarda açabilirsiniz.

### 3. Kaynak Kod ile Yerelde Çalıştırma
```bash
git clone https://github.com/Nosdamm/prompt-studio.git
cd prompt-studio
python3 -m http.server 8000
# Ardından tarayıcıda http://localhost:8000 adresini açın
```

---

## Proje Yapısı

```text
prompt-studio/
├── index.html                  # Modüler sürüm giriş sayfası
├── styles.css                  # Nordic Sage & Warm Terracotta tema ve düzen
├── Prompt-Studio.html          # Tek dosyalık taşınabilir / çevrimdışı sürüm
├── data/
│   ├── presets.js              # Text-to-Image seçenekleri, negatifler ve şablonlar
│   ├── i2i-presets.js          # Image-to-Image kategorileri, kilitler ve reçeteler
│   └── remix-presets.js        # Remix seçenekleri, negatifler ve reçeteler
├── js/
│   ├── app.js                  # Ana arayüz kontrolcüsü ve olay yönetimi
│   ├── storage.js              # localStorage kalıcılığı ve JSON yedekleme (v3.0)
│   ├── prompt-engine.js        # Text-to-Image çıktı motoru
│   ├── i2i-engine.js           # Image-to-Image çıktı motoru
│   ├── remix-engine.js         # Remix çıktı motoru
│   ├── conflicts.js            # Text-to-Image çakışma kuralları
│   ├── i2i-conflicts.js        # Image-to-Image çakışma kuralları
│   └── remix-conflicts.js      # Remix çakışma kuralları
└── docs/assets/                # Ekran görüntüleri ve özel SVG infografikler
```

---

## Katkıda Bulunma

Yeni preset, şablon, çakışma kuralı veya arayüz iyileştirmesi önermek isterseniz [CONTRIBUTING.md](CONTRIBUTING.md) rehberine göz atabilir, [Issue](https://github.com/Nosdamm/prompt-studio/issues) açabilir veya Pull Request gönderebilirsiniz.

## Lisans

Bu proje [MIT Lisansı](LICENSE) altında açık kaynak olarak sunulmaktadır. © 2026 **Nosdamm**.

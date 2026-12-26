# Katkıda Bulunma / Contributing

Prompt Studio'ya katkı sağlamaya ilgilendiğiniz için teşekkürler! Proje tamamen sıfır bağımlılıklı HTML, CSS ve JavaScript ile geliştirilmiştir.

Thanks for your interest in contributing to Prompt Studio! The project is built with zero-dependency HTML, CSS, and vanilla JavaScript.

---

## Türkçe

### Yerelde Çalıştırma
Herhangi bir kurulum veya derleme aracı gerekmez. Doğrudan `index.html` dosyasını tarayıcıda açabilir veya yerel bir sunucu başlatabilirsiniz:

```bash
git clone https://github.com/Nosdamm/prompt-studio.git
cd prompt-studio
python3 -m http.server 8000
```

### Yeni Seçenek, Şablon veya Çakışma Kuralı Ekleme
- **Text-to-Image seçenekleri / şablonları:** `data/presets.js`
- **Image-to-Image seçenekleri / reçeteleri:** `data/i2i-presets.js`
- **Remix seçenekleri / reçeteleri:** `data/remix-presets.js`
- **Akıllı çakışma kuralları:** `js/conflicts.js`, `js/i2i-conflicts.js`, `js/remix-conflicts.js`

### Tek Dosyalık Sürümü Güncelleme (`Prompt-Studio.html`)
Kaynak dosyalarda (`index.html`, `styles.css`, `data/`, `js/`) değişiklik yaptığınızda, tek dosyalık çevrimdışı `Prompt-Studio.html` paketini de yeniden üretip commit'e dahil etmeniz gerekir.

```bash
python3 - <<'PY'
import pathlib
base = pathlib.Path('.')
html = (base / 'index.html').read_text(encoding='utf-8')
html = html.replace(
    '<link rel="stylesheet" href="styles.css" />',
    '<style>\n' + (base / 'styles.css').read_text(encoding='utf-8').strip() + '\n</style>',
    1,
)
for rel in [
    'data/presets.js', 'data/i2i-presets.js', 'data/remix-presets.js',
    'js/conflicts.js', 'js/i2i-conflicts.js', 'js/remix-conflicts.js',
    'js/storage.js', 'js/prompt-engine.js', 'js/i2i-engine.js',
    'js/remix-engine.js', 'js/app.js',
]:
    html = html.replace(
        f'<script src="{rel}"></script>',
        '<script>\n' + (base / rel).read_text(encoding='utf-8').strip() + '\n</script>',
        1,
    )
(base / 'Prompt-Studio.html').write_text(html, encoding='utf-8')
PY
```

### Pull Request Kuralları
- Her PR mümkün olduğunca tek bir iyileştirme veya düzeltmeye odaklanmalıdır.
- Koyu ve aydınlık temanın ikisini de kontrol edin.
- `localStorage` anahtar yapısını (`storage.js`) geriye dönük uyumlu tutun.

---

## English

### Local Development
No build tools or package installation required. Open `index.html` directly or serve locally:

```bash
git clone https://github.com/Nosdamm/prompt-studio.git
cd prompt-studio
python3 -m http.server 8000
```

### Where to Edit
- **Presets & starter templates:** `data/presets.js`, `data/i2i-presets.js`, `data/remix-presets.js`
- **Smart Conflict Guard rules:** `js/conflicts.js`, `js/i2i-conflicts.js`, `js/remix-conflicts.js`
- **Prompt assembly engines:** `js/prompt-engine.js`, `js/i2i-engine.js`, `js/remix-engine.js`
- **UI & theme:** `index.html`, `styles.css`, `js/app.js`

When submitting changes to source files, please rebuild `Prompt-Studio.html` using the Python snippet above and verify both Dark and Light themes.

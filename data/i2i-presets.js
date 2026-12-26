/**
 * Prompt Studio — Image-to-Image Veri & Seçenek Kütüphanesi (i2i-presets.js)
 * ---------------------------------------------------------------------------
 * Referans fotoğraf iyileştirme, kalite yükseltme (upscale) ve restorasyon
 * modu için tüm hazır kategoriler, kilitler, çekim hissi stilleri, lensler,
 * doku katmanları, negatif etiketler ve 5 başlangıç reçetesi burada tutulur.
 */

window.I2I_BUILDER_DATA = {
  defaults: {
    category: "portrait",
    portraitAge: "adult",
    defect: "general-upscale",
    intensity: "balanced",
    cameraStyle: "cinematic",
    lens: "sony-85-14",
    texture: "cinematic-4k-natural",
    locks: {
      identity: true,
      background: true,
      lighting: true,
      outfitColors: true
    },
    lockOverrides: {
      identity: "",
      background: "",
      lighting: "",
      outfitColors: ""
    },
    moduleEnabled: {
      defect: true,
      cameraStyle: true,
      texture: true
    },
    outputFormat: "edit",
    activeTemplateName: "Varsayılan Portre Restorasyon"
  },

  // 3 Temel Konu Kategorisi
  categories: [
    {
      id: "portrait",
      label: "İnsan / Portre",
      shortLabel: "Portre",
      icon: "👤",
      desc: "Yetişkin ve çocuk uyumlu. Yüz geometrisini, ifadeyi ve kimliği korur; doğal cilt ve göz netliği ekler.",
      defaultLens: "sony-85-14",
      adult: {
        en: "Preserve the exact facial geometry, bone structure, eye shape, expression, and identity of the person without altering likeness; reconstruct authentic unretouched natural skin texture with visible pores, realistic individual hair strands, fine eyelashes, and crisp natural eye clarity.",
        tr: "Kişinin yüz geometrisini, kemik yapısını, göz şeklini, ifadesini ve kimliğini birebir koru; görünür gözenekler, gerçekçi saç telleri, ince kirpikler ve doğal göz netliğiyle rötuşsuz doğal cilt dokusunu yeniden oluştur."
      },
      child: {
        en: "Preserve the exact facial geometry, innocent natural expression, and unique identity of the child without altering likeness; restore clean, soft, youthful natural skin texture, delicate fine hair strands, and clear lively eyes with no aging lines, no facial hair, no stubble, and no heavy blemishes.",
        tr: "Çocuğun yüz geometrisini, masum doğal ifadesini ve kimliğini birebir koru; yaşlanma çizgisi, sakal/tüy veya ağır leke eklemeden temiz, yumuşak, genç doğal cilt dokusunu, ince saç tellerini ve berrak canlı gözleri geri kazan."
      }
    },
    {
      id: "product",
      label: "Ürün / Eşya / Otomobil",
      shortLabel: "Ürün / Oto",
      icon: "📦",
      desc: "Yazı, logo, etiket ve renkleri birebir korur; metal, boya, cam ve ahşap yüzey dokusunu keskinleştirir.",
      defaultLens: "macro-90-56",
      en: "Strictly preserve every exact text character, brand logo, label typography, badge, silhouette, proportions, and authentic paint or material colors; sharpen real-world micro-textures and clean physical reflections across metal, automotive paint, glass, leather, plastic, or wood surfaces without redesigning any element.",
      tr: "Tüm yazı karakterlerini, marka logolarını, etiket tipografisini, amblemleri, formu, oranları ve gerçek boya/malzeme renklerini birebir koru; metal, oto boyası, cam, deri, plastik veya ahşap yüzeylerdeki doğal mikro dokuları ve yansımaları hiçbir öğeyi yeniden tasarlamadan keskinleştir."
    },
    {
      id: "landscape",
      label: "Manzara / Mekan",
      shortLabel: "Manzara / Mekan",
      icon: "🏞",
      desc: "Kompozisyonu, mimariyi ve doğa öğelerini korur; atmosferik derinlik ve doğal yüzey detayını artırır.",
      defaultLens: "wide-24-8",
      en: "Strictly preserve exact spatial composition, architectural lines, horizon geometry, perspective, and natural landmarks; enhance atmospheric depth and crisp natural micro-detail across stone, foliage, tree bark, water ripples, clouds, and distant structural textures without inventing new elements.",
      tr: "Mekansal kompozisyonu, mimari çizgileri, ufuk geometrisini, perspektifi ve doğa öğelerini birebir koru; taş, yaprak, ağaç kabuğu, su dalgaları, bulutlar ve uzak yapı dokularında yeni öğe uydurmadan atmosferik derinliği ve doğal mikro detayları artır."
    }
  ],

  // 3 Kademeli İyileştirme Şiddeti
  intensities: [
    {
      id: "light",
      label: "Hafif",
      desc: "Sadece temizle ve nazikçe keskinleştir; orijinale en sadık müdahale.",
      en: "Apply subtle, conservative restoration: gently clean noise and compression while keeping maximum fidelity to the original reference photo with minimal reinterpretation.",
      tr: "Hafif ve ölçülü restorasyon uygula: orijinal referans fotoğrafa maksimum sadakatle gürültü ve sıkıştırma izlerini nazikçe temizle.",
      classicEn: "subtle upscale, gentle denoise, faithful light sharpening"
    },
    {
      id: "balanced",
      label: "Dengeli",
      desc: "Doğal doku ve 4K iyileştirme (varsayılan önerilen ayar).",
      en: "Apply balanced high-resolution 4K restoration and upscaling: faithfully recover realistic micro-textures, crisp edges, and clean tonal clarity while remaining strictly anchored to the reference image.",
      tr: "Dengeli 4K çözünürlük yükseltme ve restorasyon uygula: referans görsele sıkı sıkıya bağlı kalarak gerçekçi mikro dokuları, keskin kenarları ve temiz ton berraklığını geri kazan.",
      classicEn: "4k faithful upscale, natural micro-texture recovery, balanced restoration"
    },
    {
      id: "strong",
      label: "Güçlü",
      desc: "Ağır restorasyon; çok düşük kaliteli/eski fotoğraflarda yoğun detay kurtarma.",
      en: "Apply thorough, deep high-resolution 4K restoration: intensively reconstruct severely degraded micro-details, clean heavy artifacts, and restore sharp realistic surface definition while remaining strictly locked to the reference geometry and identity.",
      tr: "Ağır ve derin 4K restorasyon uygula: referans geometrisine ve kimliğine sıkı sıkıya bağlı kalarak ciddi bozulmuş mikro detayları yoğun biçimde yeniden kur ve ağır kusurları temizle.",
      classicEn: "deep 4k restoration, intensive detail reconstruction, heavy artifact removal"
    }
  ],

  // 3 Temel Çekim Hissi (Kamera Tarzı)
  cameraStyles: [
    {
      id: "cinematic",
      label: "Sinematik / Profesyonel Kamera",
      desc: "Editoryal keskinlik, geniş dinamik aralık, yüksek mikro-kontrast, hafif ince film greni ve 10-bit renk.",
      defaultTexture: "cinematic-4k-natural",
      showLens: true,
      en: "Render with refined professional editorial camera character: wide natural dynamic range, high micro-contrast, rich 10-bit color depth, and subtle organic fine film grain.",
      tr: "Seçkin profesyonel editoryal kamera karakteriyle işle: geniş doğal dinamik aralık, yüksek mikro-kontrast, zengin 10-bit renk derinliği ve hafif organik ince film greni.",
      classicEn: "professional editorial photography, wide dynamic range, high micro-contrast, 10-bit color depth, subtle fine film grain"
    },
    {
      id: "phone",
      label: "Gerçekçi Telefon Kamerası (Günlük / Raw)",
      desc: "iPhone ile çekilmiş doğal gündelik fotoğraf hissi; güzellik filtresi yok, hafif dijital gren ve doğal alan derinliği.",
      defaultTexture: "phone-raw-natural",
      showLens: false,
      en: "Keep authentic everyday iPhone smartphone photography feel: raw unedited natural detail with zero beauty filter or artificial smoothing, true-to-life candid colors, slight digital grain, everyday lighting transition, and natural smartphone depth of field without forced bokeh.",
      tr: "iPhone ile çekilmiş doğal gündelik telefon fotoğrafı hissini (smartphone photography) koru: güzellik filtresi veya yapay pürüzsüzleştirme olmadan ham detay, doğal renkler, hafif dijital gren, gündelik ışık geçişi ve yapay bokeh zorlamayan doğal alan derinliği.",
      classicEn: "authentic iPhone smartphone photography, raw candid detail, no beauty filter, natural colors, slight digital grain, natural depth of field"
    },
    {
      id: "original",
      label: "Orijinali Koru (Tarz / Lens Zorlama)",
      desc: "Sadece çözünürlük, netlik ve doğal yüzey dokusunu temizle; kamera karakterine ve alan derinliğine dokunma.",
      defaultTexture: "original-clean-recover",
      showLens: false,
      en: "Strictly preserve the original camera character, natural field of view, framing, and existing depth of field; do not force a new lens simulation, grading style, or cinematic look—only clean resolution, clarity, and realistic surface texture.",
      tr: "Orijinal kamera karakterini, doğal görüş açısını, kadrajı ve mevcut alan derinliğini kesinlikle koru; yeni lens simülasyonu, renk stili veya sinematik görünüm zorlama—yalnızca çözünürlük, netlik ve doğal yüzey dokusunu temizle.",
      classicEn: "preserve original camera character, preserve original depth of field, pure clarity restoration"
    }
  ],

  // 4 Akıllı Koruma Kilidi (kategoriye göre başlık uyarlanır)
  lockDefs: [
    {
      key: "identity",
      labels: {
        portrait: "Yüz & Kimliği Birebir Koru",
        product: "Obje, Logo & Formu Birebir Koru",
        landscape: "Mimari & Doğa Öğelerini Birebir Koru"
      },
      desc: "Kapattığında kimlik/obje değişimine izin verir ve ilgili negatif etiketleri otomatik pasifleştirir.",
      placeholder: "İsteğe bağlı değişiklik tarifi (boş bırakırsan sadece kısıt kalkar)...",
      clauses: {
        portrait: {
          en: "Keep the exact person, face identity, and structural proportions 100% identical.",
          tr: "Kişiyi, yüz kimliğini ve yapısal oranları %100 birebir koru."
        },
        product: {
          en: "Keep the exact object form, silhouette, brand logos, and typography 100% identical.",
          tr: "Obje formunu, siluetini, marka logolarını ve yazılarını %100 birebir koru."
        },
        landscape: {
          en: "Keep the exact architectural structures, natural formations, and spatial layout 100% identical.",
          tr: "Mimari yapıları, doğa oluşumlarını ve mekansal yerleşimi %100 birebir koru."
        }
      }
    },
    {
      key: "background",
      labels: {
        portrait: "Arka Planı & Yerleşimi Değiştirme",
        product: "Arka Planı & Yerleşimi Değiştirme",
        landscape: "Kompozisyonu & Kadrajı Değiştirme"
      },
      desc: "Kapattığında yeni arka plan/kompozisyon tanımlayabilirsin; çakışan negatifler otomatik kapanır.",
      placeholder: "Örn: bright minimalist sunlit concrete studio backdrop...",
      clauses: {
        default: {
          en: "Do not change, replace, or crop the original background, object placement, or framing composition.",
          tr: "Orijinal arka planı, yerleşimi ve kadraj kompozisyonunu değiştirme veya kırpma."
        }
      }
    },
    {
      key: "lighting",
      labels: {
        portrait: "Orijinal Işık Yönü & Atmosferini Koru",
        product: "Orijinal Işık Yönü & Yansımaları Koru",
        landscape: "Orijinal Işık Yönü & Atmosferini Koru"
      },
      desc: "Kapattığında farklı ışık/atmosfer yönü yazabilirsin; 'overly dramatic lighting' negatifi kapanır.",
      placeholder: "Örn: soft warm late afternoon golden hour side light...",
      clauses: {
        default: {
          en: "Preserve the original lighting direction, shadow placement, contrast balance, and overall ambient atmosphere.",
          tr: "Orijinal ışık yönünü, gölge yerleşimini, kontrast dengesini ve genel ortam atmosferini koru."
        }
      }
    },
    {
      key: "outfitColors",
      labels: {
        portrait: "Kıyafet & Renkleri Koru",
        product: "Renk, Boya & Malzemeyi Koru",
        landscape: "Doğal Renk & Hava Durumunu Koru"
      },
      desc: "Kapattığında renk/kıyafet değişikliği tarif edebilirsin; 'color shift' negatifi otomatik kapanır.",
      placeholder: "Örn: deep matte navy wool coat instead of grey jacket...",
      clauses: {
        portrait: {
          en: "Keep the exact original clothing, fabric folds, accessories, and natural color palette unchanged.",
          tr: "Orijinal kıyafeti, kumaş kıvrımlarını, aksesuarları ve doğal renk paletini değiştirmeden koru."
        },
        product: {
          en: "Keep the exact original paint color, finish, label hues, and material palette unchanged.",
          tr: "Orijinal boya rengini, yüzey bitişini, etiket tonlarını ve malzeme paletini değiştirmeden koru."
        },
        landscape: {
          en: "Keep the exact original natural color palette, time of day, and weather mood unchanged.",
          tr: "Orijinal doğal renk paletini, günün saatini ve hava atmosferini değiştirmeden koru."
        }
      }
    }
  ],

  // Açılır menü seçenekleri (+ Yeni Ekle uyumlu)
  options: {
    defect: [
      {
        id: "general-upscale",
        label: "Genel 4K Kalite Yükseltme (Varsayılan)",
        desc: "Düşük çözünürlüklü ama temiz bir fotoğrafı doğal detay ve keskinlikle üst seviyeye taşır.",
        en: "Upscale this low-resolution reference photo to crisp native 4K clarity while removing softness and pixelation.",
        tr: "Bu düşük çözünürlüklü referans fotoğrafı yumuşaklık ve piksellenmeyi temizleyerek keskin doğal 4K netliğine yükselt."
      },
      {
        id: "whatsapp-compression",
        label: "WhatsApp / Sosyal Medya Sıkıştırma Kurtarma",
        desc: "Bloklu sıkıştırma izlerini, çamur gibi detay kaybını ve renk bantlanmasını temizler.",
        en: "Eliminate heavy JPEG and messaging-app compression artifacts, blocky edges, color banding, and muddy compressed textures while recovering clean natural detail.",
        tr: "Ağır JPEG ve mesajlaşma uygulaması sıkıştırma izlerini, bloklu kenarları, renk bantlanmasını ve çamurlaşmış dokuları temizleyerek doğal detayı geri kazan."
      },
      {
        id: "motion-focus-blur",
        label: "Bulanıklık / Odak Kaçıklığı Netleştirme",
        desc: "Hafif hareket bulanıklığını veya kaçan odağı yapay kenar halesi yaratmadan toparlar.",
        en: "Carefully correct slight motion blur and missed focus, restoring crisp natural edges and fine detail without introducing oversharpening halos.",
        tr: "Hafif hareket bulanıklığını ve kaçan odağı aşırı keskinleştirme halesi oluşturmadan dikkatlice düzelterek keskin doğal kenar ve ince detayları geri getir."
      },
      {
        id: "low-light-noise",
        label: "Karanlık / Düşük Işık Kumlanma Temizleme",
        desc: "Yüksek ISO renk gürültüsünü temizlerken gerçek detayları silmeden gölgeleri toparlar.",
        en: "Clean distracting low-light chroma noise and blotchy high-ISO sensor grain while lifting muddy shadow detail naturally without waxy smoothing.",
        tr: "Düşük ışıktaki rahatsız edici renk gürültüsünü ve lekeli yüksek ISO kumlanmasını mumsu pürüzsüzleştirme yapmadan temizleyip karanlık gölge detaylarını doğal biçimde aç."
      },
      {
        id: "old-damaged-photo",
        label: "Eski / Yıpranmış Fotoğraf Restorasyonu",
        desc: "Toz, çizik, solma, sararma ve kağıt dokusu hasarlarını onararak fotoğrafı canlandırır.",
        en: "Restore this aged, damaged photograph by gently removing scratches, dust specks, creases, fading, and heavy yellowing while honoring its authentic original era character.",
        tr: "Çizik, toz zerresi, kırışık, solma ve ağır sararmayı nazikçe temizleyerek bu eski/yıpranmış fotoğrafı orijinal dönem ruhuna sadık kalarak restore et."
      },
      {
        id: "over-filtered-fix",
        label: "Aşırı Filtreli / Yapay Pürüzsüz Fotoğrafı Doğallaştırma",
        desc: "Güzellik filtresi veya agresif AI düzleştirmesiyle plastikleşmiş yüz/yüzeyleri gerçeğe döndürür.",
        en: "Undo excessive beauty-filter smoothing and overly processed digital flatness, restoring believable real-world micro-texture and balanced natural tonal transitions.",
        tr: "Aşırı güzellik filtresi pürüzsüzlüğünü ve yapay işlenmiş düz görünümü geri alarak inandırıcı gerçek dünya mikro dokusunu ve dengeli doğal ton geçişlerini geri kazandır."
      }
    ],

    lens: [
      {
        id: "sony-85-14",
        label: "Sony A1 / 85mm f/1.4 (Portre Varsayılanı)",
        desc: "Portreler için editoryal keskinlik, doğal perspektif ve yumuşak arka plan ayrımı.",
        en: "shot on Sony A1 with 85mm f/1.4 GM lens",
        tr: "Sony A1 ve 85mm f/1.4 GM lens karakteri",
        fStop: 1.4
      },
      {
        id: "macro-90-56",
        label: "90mm f/5.6 (Ürün & Otomobil Keskinliği)",
        desc: "Yazı, logo, boya ve yüzey dokularında uçtan uca keskinlik; yapay bokeh yok.",
        en: "shot with 90mm f/5.6 macro lens for edge-to-edge surface clarity",
        tr: "uçtan uca yüzey netliği için 90mm f/5.6 makro lens karakteri",
        fStop: 5.6
      },
      {
        id: "standard-50-8",
        label: "50mm f/8 (Ürün & Detay Netliği)",
        desc: "Doğal göz açısı ve baştan sona maksimum netlik.",
        en: "shot with 50mm f/8 prime lens for crisp natural sharpness",
        tr: "keskin doğal netlik için 50mm f/8 sabit lens karakteri",
        fStop: 8.0
      },
      {
        id: "wide-24-8",
        label: "24mm f/8 (Manzara & Mekan Derinliği)",
        desc: "Ön plandan uzak ufka kadar net mimari ve doğa derinliği.",
        en: "shot with 24mm f/8 wide-angle lens with deep front-to-back sharpness",
        tr: "önden arkaya derin keskinlikle 24mm f/8 geniş açı lens karakteri",
        fStop: 8.0
      },
      {
        id: "portrait-90-56",
        label: "90mm f/5.6 (Baştan Sona Net Portre)",
        desc: "Tüm yüz hatlarını, kaşları ve kulak kenarlarını net tutan stüdyo portresi.",
        en: "shot with 90mm f/5.6 lens keeping full facial features sharply resolved",
        tr: "tüm yüz hatlarını net tutan 90mm f/5.6 lens karakteri",
        fStop: 5.6
      },
      {
        id: "editorial-35-28",
        label: "35mm f/2.8 (Doğal Belgesel Çerçeve)",
        desc: "Mekan hissini koruyarak yumuşak sinematik ayrım sunar.",
        en: "shot with 35mm f/2.8 cinema lens with balanced natural separation",
        tr: "dengeli doğal ayrımla 35mm f/2.8 sinema lens karakteri",
        fStop: 2.8
      }
    ],

    texture: [
      {
        id: "cinematic-4k-natural",
        label: "4K Sinematik Doğal Doku & İnce Film Greni",
        desc: "Yapay parlama olmadan 4K keskinleştirme, gerçekçi doku ve hafif sinematik film greni.",
        en: "Native 4K micro-sharpening and natural surface texture recovery with subtle fine cinematic film grain and zero artificial glow or plastic sheen.",
        tr: "Yapay parlama veya plastik parıltı olmadan doğal 4K mikro keskinleştirme, gerçekçi yüzey dokusu kurtarma ve hafif ince sinematik film greni.",
        tags: ["cinematic_grain"]
      },
      {
        id: "phone-raw-natural",
        label: "4K Ham Telefon Detayı & Hafif Dijital Gren",
        desc: "Gerçekçi telefon kamerası için doğal gündelik ışık geçişi, güzellik filtresiz ham doku ve hafif dijital gren.",
        en: "Natural 4K raw smartphone detail recovery with slight digital grain, authentic everyday lighting transition, zero beauty filter, zero artificial glow, and no plastic smoothing.",
        tr: "Hafif dijital gren, gerçekçi gündelik ışık geçişi, sıfır güzellik filtresi ve yapay parlama/plastik pürüzsüzleştirme olmadan doğal 4K ham telefon detayı geri kazanımı.",
        tags: ["phone_raw"]
      },
      {
        id: "original-clean-recover",
        label: "Saf 4K Netlik & Doku Temizleme (Grensiz)",
        desc: "Ekstra gren, film dokusu veya renk stili eklemeden sadece keskinlik ve yüzey temizliği.",
        en: "Pure 4K clarity and natural surface detail recovery with clean organic edges, zero added grain, zero artificial glow, and unchanged original tonal balance.",
        tr: "Ekstra gren, yapay parlama veya renk kayması eklemeden saf 4K netlik, temiz doğal kenarlar ve yüzey dokusu geri kazanımı."
      },
      {
        id: "high-micro-contrast",
        label: "Yüksek Mikro-Kontrast (Keskin Materyal / Yüzey)",
        desc: "Kumaş, metal, boya ve taş dokularında HDR halesi olmadan güçlü dokunsal keskinlik.",
        en: "Crisp high micro-contrast 4K texture recovery bringing out fine tactile weave, grain, reflection edges, and micro-detail with zero HDR halos or oversharpening.",
        tr: "HDR halesi veya aşırı keskinleştirme olmadan ince örgü, yüzey damarı, yansıma kenarları ve mikro detayları öne çıkaran yüksek mikro-kontrastlı 4K doku kurtarma."
      },
      {
        id: "soft-organic-analog",
        label: "Yumuşak Organik Analog Doku",
        desc: "Sert dijital keskinlikten kaçınan, gözü yormayan doğal analog ton ve ince gren.",
        en: "Gentle organic 4K detail recovery with smooth natural highlight roll-off, believable filmic softness in shadows, and restrained fine analog grain.",
        tr: "Yumuşak doğal parlaklık geçişleri, gölgelerde inandırıcı analog yumuşaklık ve ölçülü ince film greniyle göz yormayan organik 4K detay geri kazanımı.",
        tags: ["cinematic_grain"]
      }
    ]
  },

  // Tıklanabilir Negatif Etiketler (Kategori, Yaş ve Çekim Hissiyle Akıllı Uyumlu)
  negatives: [
    // Genel (Her kategoride anlamlı)
    { id: "i2i-n-new-bg", group: "general", en: "new background", tr: "yeni arka plan", desc: "Arka plan kilidi açıkken ortamın değişmesini engeller." },
    { id: "i2i-n-altered-comp", group: "general", en: "altered composition", tr: "değişmiş kompozisyon", desc: "Kadrajın, açıların ve yerleşimin kaymasını önler." },
    { id: "i2i-n-object-replace", group: "general", en: "object replacement", tr: "obje değişimi", desc: "Mevcut eşya/ürün/araç öğelerinin başka şeyle değişmesini önler." },
    { id: "i2i-n-extra-objects", group: "general", en: "extra objects", tr: "fazladan nesneler", desc: "Sahneye sonradan uydurma nesne eklenmesini engeller." },
    { id: "i2i-n-missing-details", group: "general", en: "missing details", tr: "eksik detaylar", desc: "İyileştirme sırasında küçük detayların silinmesini önler." },
    { id: "i2i-n-dramatic-light", group: "general", en: "overly dramatic lighting", tr: "aşırı dramatik ışık", desc: "Doğal ışığın yapay sinema ışığına dönüşmesini önler." },
    { id: "i2i-n-art-glow", group: "general", en: "artificial glow", tr: "yapay parlama", desc: "Nesne veya yüz kenarlarındaki yapay halo/ışımayı engeller." },
    { id: "i2i-n-flat-light", group: "general", en: "flat lighting", tr: "düz ışık", desc: "Hacimsiz ve kontrastı kaybolmuş yavan görünümü önler." },
    { id: "i2i-n-over-smooth", group: "general", en: "over-smoothing", tr: "aşırı pürüzsüzleştirme", desc: "Gürültü temizleme sırasında dokunun silinip suluboya gibi olmasını önler." },
    { id: "i2i-n-plastic-ai", group: "general", en: "plastic AI look", tr: "plastik AI görünümü", desc: "Yapay zeka tarafından yeniden çizilmiş plastik hissi engeller." },
    { id: "i2i-n-glossy-ai", group: "general", en: "glossy AI sheen", tr: "cilalı AI parlaklığı", desc: "Aşırı parlatılmış cilalı yüzey etkisini önler." },
    { id: "i2i-n-waxy", group: "general", en: "waxy texture", tr: "mumsu doku", desc: "Yüzeylerin mum/silikon gibi cansız görünmesini engeller." },
    { id: "i2i-n-halos", group: "general", en: "oversharpening halos", tr: "keskinleştirme haleleri", desc: "Kenarlarda oluşan beyaz/siyah yapay keskinlik çizgilerini önler." },
    { id: "i2i-n-hdr", group: "general", en: "HDR artifact", tr: "HDR yapaylığı", desc: "Aşırı işlenmiş kirli gölge ve yüksek kontrast bozulmalarını engeller." },
    { id: "i2i-n-distorted-text", group: "general", en: "distorted text", tr: "bozulmuş yazı/logo", desc: "Ürün etiketi, plaka veya tabeladaki harflerin bozulmasını önler." },
    { id: "i2i-n-color-shift", group: "general", en: "color shift", tr: "renk kayması", desc: "Orijinal renk tonlarının istenmeden değişmesini engeller." },

    // Sadece İnsan / Portre
    { id: "i2i-n-face-morph", group: "portraitOnly", en: "face morphing", tr: "yüz dönüşümü", desc: "Kişinin yüzünün başka birine benzemesini engeller." },
    { id: "i2i-n-diff-id", group: "portraitOnly", en: "different identity", tr: "farklı kimlik", desc: "Orijinal kimlikten sapmayı önler." },
    { id: "i2i-n-alt-expr", group: "portraitOnly", en: "altered expression", tr: "değişmiş ifade", desc: "Bakış veya ağız ifadesinin istemeden değişmesini önler." },
    { id: "i2i-n-plastic-skin", group: "portraitOnly", en: "plastic skin", tr: "plastik cilt", desc: "Cildin gözeneksiz yapay oyuncak gibi durmasını engeller." },
    { id: "i2i-n-airbrushed", group: "portraitOnly", en: "airbrushed skin", tr: "rötuşlu/airbrush cilt", desc: "Dergi efekti gibi silinmiş cilt dokusunu engeller." },
    { id: "i2i-n-beauty-filter", group: "portraitOnly", en: "beauty filter", tr: "güzellik filtresi", desc: "Telefon güzellik filtresi etkisini engeller." },
    { id: "i2i-n-fake-makeup", group: "portraitOnly", en: "fake makeup", tr: "sahte makyaj", desc: "Orijinalde olmayan ruj/eyeliner/allık eklenmesini engeller." },

    // Sadece Çocuk Portre (Yetişkinde ve Portre dışında otomatik pasifleşir)
    { id: "i2i-n-aging-lines", group: "childOnly", en: "aging lines", tr: "yaşlanma çizgileri", desc: "Çocuk portresinde istenmeyen yaşlı çizgilerinin oluşmasını önler." },
    { id: "i2i-n-wrinkles", group: "childOnly", en: "wrinkles", tr: "kırışıklıklar", desc: "Çocuk yüzünde olgun kırışıklıkları engeller." },
    { id: "i2i-n-facial-hair", group: "childOnly", en: "facial hair", tr: "yüz kılları / sakal", desc: "Çocuk portresinde sakal/tüy üretilmesini önler." },
    { id: "i2i-n-stubble", group: "childOnly", en: "stubble", tr: "kirli sakal", desc: "Çocuk yüzünde sakal gölgesi oluşmasını engeller." },
    { id: "i2i-n-heavy-blemish", group: "childOnly", en: "heavy blemishes", tr: "ağır cilt lekeleri", desc: "Çocuk portresinde ağır leke ve kusur eklenmesini önler." },

    // Stil Koruması (Sinematik modda otomatik pasifleşir, Telefon / Orijinal modda aktiftir)
    { id: "i2i-n-cine-grain", group: "styleGuard", en: "cinematic film grain", tr: "sinematik film greni", desc: "Telefon veya Orijinal modda yapay film greni eklenmesini önler." },
    { id: "i2i-n-forced-bokeh", group: "styleGuard", en: "forced f/1.4 bokeh", tr: "zorlanmış f/1.4 bokeh", desc: "Gerçekçi telefon/orijinal çekimde yapay alan derinliği bulanıklığını engeller." }
  ],

  // 5 Hazır Başlangıç Reçetesi
  starterTemplates: [
    {
      id: "i2i-tpl-portrait-default",
      name: "Varsayılan Portre Restorasyon",
      desc: "Yetişkin portre için Sony A1 / 85mm f/1.4 sinematik netlik, doğal gözenek ve 4K doku kurtarma.",
      builtin: true,
      data: {
        category: "portrait",
        portraitAge: "adult",
        defect: "general-upscale",
        intensity: "balanced",
        cameraStyle: "cinematic",
        lens: "sony-85-14",
        texture: "cinematic-4k-natural",
        locks: { identity: true, background: true, lighting: true, outfitColors: true },
        lockOverrides: { identity: "", background: "", lighting: "", outfitColors: "" },
        moduleEnabled: { defect: true, cameraStyle: true, texture: true },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "i2i-tpl-child-natural",
      name: "Çocuk Fotoğrafı Doğal Temizleme",
      desc: "WhatsApp'tan gelen çocuk fotoğrafını yaşlanma çizgisi ve sakal/leke eklemeden telefon doğallığında temizler.",
      builtin: true,
      data: {
        category: "portrait",
        portraitAge: "child",
        defect: "whatsapp-compression",
        intensity: "light",
        cameraStyle: "phone",
        lens: "sony-85-14",
        texture: "phone-raw-natural",
        locks: { identity: true, background: true, lighting: true, outfitColors: true },
        lockOverrides: { identity: "", background: "", lighting: "", outfitColors: "" },
        moduleEnabled: { defect: true, cameraStyle: true, texture: true },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "i2i-tpl-iphone-raw",
      name: "iPhone Günlük Fotoğraf Ham İyileştirme",
      desc: "Karanlık/kumlu günlük fotoğrafı güzellik filtresi olmadan ham iPhone gerçekçiliği ve hafif dijital grenle toparlar.",
      builtin: true,
      data: {
        category: "portrait",
        portraitAge: "adult",
        defect: "low-light-noise",
        intensity: "balanced",
        cameraStyle: "phone",
        lens: "sony-85-14",
        texture: "phone-raw-natural",
        locks: { identity: true, background: true, lighting: true, outfitColors: true },
        lockOverrides: { identity: "", background: "", lighting: "", outfitColors: "" },
        moduleEnabled: { defect: true, cameraStyle: true, texture: true },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "i2i-tpl-product-auto",
      name: "Otomobil / Ürün 4K Stüdyo Keskinleştirme",
      desc: "Logo, yazı ve boya rengini birebir koruyarak 90mm f/5.6 ile metal, cam ve yüzey dokusunu keskinleştirir.",
      builtin: true,
      data: {
        category: "product",
        portraitAge: "adult",
        defect: "general-upscale",
        intensity: "balanced",
        cameraStyle: "cinematic",
        lens: "macro-90-56",
        texture: "high-micro-contrast",
        locks: { identity: true, background: true, lighting: true, outfitColors: true },
        lockOverrides: { identity: "", background: "", lighting: "", outfitColors: "" },
        moduleEnabled: { defect: true, cameraStyle: true, texture: true },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "i2i-tpl-landscape-depth",
      name: "Manzara & Mekan 4K Derinlik Kurtarma",
      desc: "Hafif bulanık manzara/mimari kareyi 24mm f/8 keskinliğiyle taş, yaprak ve su dokusunu artırarak kurtarır.",
      builtin: true,
      data: {
        category: "landscape",
        portraitAge: "adult",
        defect: "motion-focus-blur",
        intensity: "balanced",
        cameraStyle: "cinematic",
        lens: "wide-24-8",
        texture: "cinematic-4k-natural",
        locks: { identity: true, background: true, lighting: true, outfitColors: true },
        lockOverrides: { identity: "", background: "", lighting: "", outfitColors: "" },
        moduleEnabled: { defect: true, cameraStyle: true, texture: true },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    }
  ]
};

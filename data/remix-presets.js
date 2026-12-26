/**
 * Prompt Studio — Remix Veri & Seçenek Kütüphanesi (remix-presets.js)
 * ---------------------------------------------------------------------------
 * 3. Sekme: Düzenle / Yeniden Tasarla (Remix) için özel ayarlar.
 * Işık, cilt, kıyafet, ifade, el pozu, kadraj, lens, diyafram ve renk grade
 * listeleri doğrudan Text-to-Image (PROMPT_BUILDER_DATA.options) kütüphanesiyle
 * ortak kullanılır; böylece iki yerde aynı listeyi tutmaya gerek kalmaz.
 */

window.REMIX_BUILDER_DATA = {
  defaults: {
    subjectLockType: "face", // "face" | "object"
    keepFaceIdentity: true,
    keepExpression: false,
    keepPose: false,
    moduleEnabled: {
      backdrop: true,
      lighting: true,
      skin: false,
      outfit: true,
      expressionPose: false,
      camera: false,
      grade: false
    },
    selections: {
      backdrop: "studio-charcoal-seamless",
      lighting: "studio-charcoal-key",
      skin: "fresh-dewy-real",
      outfit: "white-shirt-pinstripe-blazer",
      expression: "bored-sideways-glance",
      bodyPose: "relaxed-editorial-three-quarter",
      handPose: "none",
      cameraStyle: "cinematic",
      framing: "tight-portrait",
      lens: "90mm",
      aperture: "f5-6",
      grade: "cinematic-charcoal-peach"
    },
    outputFormat: "remix", // "remix" | "structured" | "compact"
    activeTemplateName: "Stüdyo Kömür Portreye Çevir"
  },

  // Arka plan değiştiğinde yapıştırma gibi durmaması için otomatik bütünleştirme talimatı
  blendingClause: {
    en: "Seamlessly blend natural edge light, ambient color spill, perspective scale, and realistic contact shadows so the subject integrates organically into the new environment.",
    tr: "Öznenin yeni mekana yapıştırma gibi durmadan doğal oturması için kenar ışığını, ortam renk yansımasını, perspektif ölçeğini ve gerçekçi temas gölgelerini pürüzsüz biçimde bütünleştir."
  },

  // Kamera alt modları (Modül 6)
  cameraModes: [
    {
      id: "cinematic",
      label: "Sinematik / Profesyonel Kamera",
      desc: "Kadraj, lens ve diyaframı ortak kütüphaneden seç; editoryal keskinlik ve doğal film derinliği.",
      en: "Capture with refined professional editorial camera quality, wide natural dynamic range, and crisp optical clarity",
      tr: "Geniş doğal dinamik aralık ve keskin optik netliğe sahip profesyonel editoryal kamera karakteri"
    },
    {
      id: "phone",
      label: "Gerçekçi Telefon Kamerası (iPhone / Günlük Raw)",
      desc: "Günlük iPhone çekimi hissi; güzellik filtresi yok, hafif dijital gren ve doğal alan derinliği.",
      en: "Capture with authentic everyday iPhone smartphone photography feel, raw unedited detail without beauty filters, natural colors, slight digital grain, and natural smartphone depth of field without forced bokeh",
      tr: "Güzellik filtresiz ham detay, doğal renkler, hafif dijital gren ve zorlanmamış alan derinliğiyle gerçekçi günlük iPhone telefon fotoğrafı hissi"
    },
    {
      id: "custom-lens",
      label: "Sadece Lens & Diyafram Değiştir",
      desc: "Mevcut kadraja dokunmadan yalnızca odak uzaklığı (lens) ve alan derinliğini (diyafram) günceller.",
      en: "Preserve the existing framing while adjusting optical rendering to match the selected lens and aperture",
      tr: "Mevcut kadrajı koruyarak optik görünümü yalnızca seçilen lens ve diyaframa göre güncelle"
    }
  ],

  // Remix'e özel hazır listeler (+ Yeni Ekle uyumlu)
  options: {
    backdrop: [
      {
        id: "studio-charcoal-seamless",
        label: "Koyu Kömür Grisi Stüdyo Fonu (Varsayılan)",
        desc: "Temiz, kesintisiz koyu kömür arka plan; portre ve ürünü güçlü biçimde öne çıkarır.",
        en: "Place the subject against a dark charcoal grey seamless studio backdrop with subtle natural tonal falloff and quiet depth.",
        tr: "Özneyi hafif doğal ton geçişli ve sakin derinlikli koyu kömür grisi kesintisiz stüdyo arka planına yerleştir."
      },
      {
        id: "minimal-concrete-loft",
        label: "Minimalist Beton Stüdyo / Loft",
        desc: "Modern mimari doku, ham sıcak gri beton duvar ve sade galeri atmosferi.",
        en: "Replace the background with a minimalist architectural concrete loft studio featuring textured raw warm-grey walls, matte floors, and soft gallery-like negative space.",
        tr: "Arka planı dokulu ham sıcak gri duvarlara, mat zemine ve sade galeri boşluğuna sahip minimalist beton stüdyo / loft ile değiştir."
      },
      {
        id: "paris-cafe-terrace",
        label: "Paris Kafe Terası (Gün Işığı)",
        desc: "Hasır sandalye, taş cephe ve zarif Avrupa sokağı derinliği.",
        en: "Move the subject to a quiet Parisian sidewalk cafe terrace during soft daytime, with classic wrought-iron chairs, muted limestone facade, and naturally receding street depth behind.",
        tr: "Özneyi yumuşak gün ışığında klasik ferforje sandalyeler, sakin taş cephe ve arka planda doğal biçimde uzaklaşan sokak derinliğiyle zarif bir Paris kafe terasına taşı."
      },
      {
        id: "rainy-night-city",
        label: "Yağmurlu Gece Şehir Sokağı",
        desc: "Islak asfalt yansımaları, sıcak vitrin ışıkları ve dramatik sinematik şehir atmosferi.",
        en: "Place the subject on a moody rain-dampened city street at night, with wet asphalt reflections, warm distant shop windows, subtle cool neon ambience, and deep atmospheric shadows.",
        tr: "Özneyi ıslak asfalt yansımaları, sıcak uzak vitrin ışıkları, hafif soğuk neon atmosferi ve derin gölgelere sahip yağmurlu gece şehir sokağına yerleştir."
      },
      {
        id: "snowy-winter-street",
        label: "Karlı Kış Sokağı (Editorial)",
        desc: "Hafif kar yağışlı, serin Avrupa sokağı ve sakin kış moda atmosferi.",
        en: "Set the scene on an atmospheric European winter street with a light dusting of snow on stone pavements, soft falling snowflakes in the distance, muted slate architecture, and crisp cold air.",
        tr: "Sahneyi taş kaldırımlarda hafif kar birikintisi, uzakta yumuşak yağan kar taneleri, solgun gri mimari ve serin kış havası içeren atmosferik bir Avrupa kış sokağına taşı."
      },
      {
        id: "luxury-hotel-lobby",
        label: "Lüks Otel Lobisi (Ahşap & Mermer)",
        desc: "Koyu ceviz paneller, damarlı mermer ve sıcak duvar aplikleriyle seçkin iç mekan.",
        en: "Place the subject inside an understated luxury hotel lobby with dark walnut wood paneling, veined matte marble surfaces, brass details, and softly glowing warm wall sconces in the background.",
        tr: "Özneyi koyu ceviz ahşap paneller, damarlı mat mermer yüzeyler, pirinç detaylar ve arkada yumuşak parlayan sıcak duvar aplikleriyle seçkin bir lüks otel lobisine yerleştir."
      },
      {
        id: "soft-window-interior",
        label: "Doğal Pencere Kenarı Modern İç Mekan",
        desc: "Tül perde, sıcak meşe detaylar ve ferah ev/stüdyo yaşam alanı hissi.",
        en: "Place the subject inside a calm modern apartment near a tall window draped with sheer white linen curtains, soft plaster walls, natural oak accents, and lived-in understated warmth.",
        tr: "Özneyi ince beyaz keten perdeli yüksek pencere yanında yumuşak sıvalı duvarlara, doğal meşe detaylara ve sakin sıcaklığa sahip modern bir iç mekana yerleştir."
      },
      {
        id: "golden-hour-coastal",
        label: "Altın Saat Sahil / Açık Doğa",
        desc: "Gün batımında sıcak gökyüzü, yumuşak deniz/ufuk hattı ve dingin doğa hissi.",
        en: "Set the scene outdoors along a quiet coastal overlook during late golden hour, with muted grass, soft horizon haze, warm sunlit sky, and calm open natural depth.",
        tr: "Sahneyi geç altın saatlerde solgun otlar, yumuşak ufuk sisi, sıcak güneşli gökyüzü ve dingin açık doğa derinliğiyle sakin bir sahil kenarına taşı."
      },
      {
        id: "dark-automotive-cyclorama",
        label: "Koyu Otomobil / Ürün Stüdyosu (Yansımalı Zemin)",
        desc: "Otomobil, saat veya lüks ürün çekimleri için derin karanlık siklorama ve hafif ıslak/saten zemin.",
        en: "Place the subject inside a vast dark matte-charcoal automotive/product studio cyclorama with a sleek satin-dark floor showing subtle soft reflections and clean negative space.",
        tr: "Özneyi hafif yumuşak yansımalı koyu saten zemin ve temiz negatif boşluğa sahip geniş koyu mat kömür rengi otomobil/ürün stüdyosu sikloramasına yerleştir."
      }
    ],

    bodyPose: [
      {
        id: "relaxed-editorial-three-quarter",
        label: "Rahat 3/4 Editorial Duruş (Varsayılan)",
        desc: "Omuzlar hafif yan dönük, doğal ve zahmetsiz dergi portresi duruşu.",
        en: "Body angled naturally at a relaxed three-quarter turn with shoulders dropped and head poised effortlessly.",
        tr: "Omuzlar rahatça düşük, vücut doğal üç çeyrek açıyla hafif yan dönük ve baş zahmetsiz dengede."
      },
      {
        id: "confident-frontal-shoulders",
        label: "Özgüvenli Düz Omuz Duruşu",
        desc: "Kameraya karşı dengeli, dik ve güçlü duruş.",
        en: "Square balanced shoulders facing straight forward with calm, grounded posture and poised neck alignment.",
        tr: "Sakin ve güçlü bir duruşla doğrudan öne bakan dengeli omuzlar ve dik boyun hizası."
      },
      {
        id: "leaning-against-wall",
        label: "Duvara Hafif Yaslı Rahat Poz",
        desc: "Doğal, sokak/editorial modaya uygun rahat ağırlık aktarımı.",
        en: "Casually leaning one shoulder slightly against a nearby surface with natural relaxed weight shift and effortless attitude.",
        tr: "Doğal rahat bir ağırlık aktarımıyla tek omzu hafifçe yakındaki yüzeye yaslı zahmetsiz duruş."
      },
      {
        id: "seated-cafe-casual",
        label: "Oturur Pozda Samimi Duruş",
        desc: "Hafif öne eğilmiş, sohbet ediyormuş gibi rahat oturur duruş.",
        en: "Seated comfortably with upper torso slightly angled forward in an approachable, unposed candid posture.",
        tr: "Üst gövde hafifçe öne açılı, samimi ve pozlanmamış rahat oturur duruş."
      },
      {
        id: "walking-candid-motion",
        label: "Yürürken Yakalanmış Doğal Hareket",
        desc: "Hareket halinde spontane ve dinamik sokak stili hissi.",
        en: "Caught mid-stride walking slowly with subtle natural shoulder sway and effortless candid energy.",
        tr: "Hafif doğal omuz salınımı ve spontane enerjiyle yavaşça yürürken yakalanmış hareket pozu."
      },
      {
        id: "over-the-shoulder-turn",
        label: "Omuz Üzerinden Hafif Dönüş",
        desc: "Vücut yan/arka dönükken başın omuz üzerinden çevrildiği sinematik poz.",
        en: "Torso turned partly away with head turned back smoothly over the shoulder, creating cinematic narrative tension.",
        tr: "Gövde kısmen yana/arkaya dönükken başın omuz üzerinden zarifçe geri çevrildiği sinematik poz."
      }
    ]
  },

  // Negatif Etiketler (Akıllı Çakışma Korumasıyla Uyumlu)
  negatives: [
    // İnsan Kimlik Koruması (Obje modunda otomatik kapanır)
    { id: "rm-n-diff-person", group: "identity", en: "different person", tr: "farklı kişi", desc: "Referanstaki kişinin başka birine dönüşmesini engeller." },
    { id: "rm-n-altered-face", group: "identity", en: "altered face", tr: "değişmiş yüz", desc: "Yüz hatları ve oranlarının değişmesini engeller." },
    { id: "rm-n-face-morph", group: "identity", en: "face morphing", tr: "yüz dönüşümü", desc: "Yeni ışık/mekanda yüzün bozulmasını önler." },
    { id: "rm-n-changed-struct", group: "identity", en: "changed facial structure", tr: "değişmiş kemik yapısı", desc: "Çene, burun ve elmacık yapısının kaymasını engeller." },
    { id: "rm-n-unrecog", group: "identity", en: "unrecognizable identity", tr: "tanınmaz kimlik", desc: "Kişinin benzerliğini korur." },

    // Obje / Ürün Kimlik Koruması (Yüz modunda otomatik kapanır)
    { id: "rm-n-prod-shape", group: "objectIdentity", en: "altered product shape", tr: "değişmiş ürün formu", desc: "Ürün veya araç siluetinin bozulmasını engeller." },
    { id: "rm-n-warped-logo", group: "objectIdentity", en: "warped logo", tr: "bozulmuş logo", desc: "Marka logosu ve amblemlerin erimesini engeller." },
    { id: "rm-n-distorted-text", group: "objectIdentity", en: "distorted text", tr: "bozulmuş yazı/etiket", desc: "Etiket, plaka ve yazıların bozulmasını engeller." },
    { id: "rm-n-changed-obj", group: "objectIdentity", en: "changed object design", tr: "değişmiş obje tasarımı", desc: "Ana objenin yeniden tasarlanmasını engeller." },

    // Cilt & Gerçekçilik (Obje modunda otomatik kapanır)
    { id: "rm-n-plastic-skin", group: "skinRealism", en: "plastic skin", tr: "plastik cilt", desc: "Yapay zeka mumsu/plastik ten görünümünü engeller." },
    { id: "rm-n-over-smooth", group: "skinRealism", en: "over-smoothing", tr: "aşırı pürüzsüzleştirme", desc: "Gözeneklerin silinmesini önler." },
    { id: "rm-n-airbrushed", group: "skinRealism", en: "airbrushed skin", tr: "rötuşlu/airbrush cilt", desc: "Dergi efekti gibi yapay cilt temizliğini engeller." },
    { id: "rm-n-beauty-filter", group: "skinRealism", en: "beauty filter", tr: "güzellik filtresi", desc: "Telefon güzellik filtresi görünümünü önler." },
    { id: "rm-n-waxy-face", group: "skinRealism", en: "waxy face", tr: "mumsu yüz", desc: "Cansız silikon/balmumu yüz hissini engeller." },

    // Birleştirme / Kalite Koruması
    { id: "rm-n-cutout", group: "compositing", en: "pasted-on cutout look", tr: "yapıştırma/kesme görünüm", desc: "Öznenin yeni fona montaj gibi durmasını engeller." },
    { id: "rm-n-mismatch-edge", group: "compositing", en: "mismatched lighting edges", tr: "uyumsuz kenar ışığı", desc: "Saç ve omuz kenarında yanlış ışık sızıntısını önler." },
    { id: "rm-n-art-glow", group: "compositing", en: "artificial glow", tr: "yapay parlama", desc: "Kenarlarda istenmeyen yapay halo oluşumunu önler." },
    { id: "rm-n-bad-anatomy", group: "compositing", en: "bad anatomy", tr: "bozuk anatomi", desc: "Poz değişiminde vücut oran bozulmalarını önler." },
    { id: "rm-n-extra-fingers", group: "compositing", en: "extra fingers", tr: "fazla parmak", desc: "El ve parmak hatası riskini azaltır." },

    // Modül Koruma Etiketleri (İlgili modül açıldığında otomatik kapanır)
    { id: "rm-n-new-bg", group: "keepGuard", en: "new background", tr: "yeni arka plan", desc: "Arka Plan modülü kapalıyken fonun değişmesini engeller." },
    { id: "rm-n-alt-light", group: "keepGuard", en: "altered lighting", tr: "değişmiş ışık", desc: "Işık modülü kapalıyken ışığın bozulmasını engeller." },
    { id: "rm-n-diff-outfit", group: "keepGuard", en: "different outfit", tr: "farklı kıyafet", desc: "Kıyafet modülü kapalıyken giysinin değişmesini engeller." },
    { id: "rm-n-alt-expr", group: "keepGuard", en: "altered expression", tr: "değişmiş ifade", desc: "İfade kilidi açıkken bakış/ifadenin değişmesini önler." },
    { id: "rm-n-alt-pose", group: "keepGuard", en: "altered pose", tr: "değişmiş poz", desc: "Poz kilidi açıkken duruşun değişmesini önler." },

    // Stil / Kamera Çakışma Etiketleri
    { id: "rm-n-f14", group: "styleGuard", en: "f/1.4", tr: "f/1.4 diyafram", desc: "Açık diyafram seçildiğinde otomatik kapanır." },
    { id: "rm-n-f18", group: "styleGuard", en: "f/1.8", tr: "f/1.8 diyafram", desc: "Açık diyafram seçildiğinde otomatik kapanır." },
    { id: "rm-n-shallow-dof", group: "styleGuard", en: "shallow depth of field", tr: "sığ alan derinliği", desc: "f/2.8 ve altında otomatik kapanır." },
    { id: "rm-n-bokeh", group: "styleGuard", en: "bokeh", tr: "arka plan bulanıklığı", desc: "f/2.8 ve altında otomatik kapanır." },
    { id: "rm-n-smiling", group: "styleGuard", en: "smiling", tr: "gülümseme", desc: "Gülümseyen ifade seçildiğinde otomatik kapanır." },
    { id: "rm-n-looking-cam", group: "styleGuard", en: "looking at camera", tr: "kameraya bakış", desc: "Doğrudan göz teması seçildiğinde otomatik kapanır." },
    { id: "rm-n-matte-skin", group: "styleGuard", en: "matte skin", tr: "mat cilt", desc: "Doğal mat cilt seçildiğinde otomatik kapanır." },
    { id: "rm-n-harsh-flash", group: "styleGuard", en: "harsh flash", tr: "sert flaş", desc: "Flaş ışığı seçildiğinde otomatik kapanır." },
    { id: "rm-n-cine-grain", group: "styleGuard", en: "cinematic film grain", tr: "sinematik film greni", desc: "Grade veya Sinematik kamera açıldığında otomatik kapanır." }
  ],

  // 5 Hazır Remix Reçetesi
  starterTemplates: [
    {
      id: "rm-tpl-studio-charcoal",
      name: "Stüdyo Kömür Portreye Çevir",
      desc: "Kimliği koruyarak koyu kömür stüdyo fonu, yumuşak ana ışık, çizgili blazer ve gerçekçi cilt dokusu uygular.",
      builtin: true,
      data: {
        subjectLockType: "face",
        keepFaceIdentity: true,
        keepExpression: false,
        keepPose: false,
        moduleEnabled: { backdrop: true, lighting: true, skin: true, outfit: true, expressionPose: false, camera: false, grade: true },
        selections: {
          backdrop: "studio-charcoal-seamless",
          lighting: "studio-charcoal-key",
          skin: "fresh-dewy-real",
          outfit: "white-shirt-pinstripe-blazer",
          expression: "bored-sideways-glance",
          bodyPose: "relaxed-editorial-three-quarter",
          handPose: "none",
          cameraStyle: "cinematic",
          framing: "tight-portrait",
          lens: "90mm",
          aperture: "f5-6",
          grade: "cinematic-charcoal-peach"
        },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "rm-tpl-winter-editorial",
      name: "Lüks Kış Sokağı Editorial",
      desc: "Karlı Avrupa kış sokağı, deve tüyü trençkot, 85mm f/2.8 ve soğuk Kuzey editoryal renk dengesi.",
      builtin: true,
      data: {
        subjectLockType: "face",
        keepFaceIdentity: true,
        keepExpression: false,
        keepPose: false,
        moduleEnabled: { backdrop: true, lighting: true, skin: false, outfit: true, expressionPose: false, camera: true, grade: true },
        selections: {
          backdrop: "snowy-winter-street",
          lighting: "soft-window-daylight",
          skin: "winter-flushed-skin",
          outfit: "camel-trench-wool-scarf",
          expression: "contemplative-downward",
          bodyPose: "walking-candid-motion",
          handPose: "none",
          cameraStyle: "cinematic",
          framing: "head-and-shoulders",
          lens: "85mm",
          aperture: "f2-8",
          grade: "cool-nordic-editorial"
        },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "rm-tpl-window-iphone",
      name: "Doğal Pencere & Keten Gömlek (iPhone Raw)",
      desc: "Günlük modern iç mekan, doğal pencere ışığı, kırık beyaz keten gömlek ve ham iPhone kamera hissi.",
      builtin: true,
      data: {
        subjectLockType: "face",
        keepFaceIdentity: true,
        keepExpression: false,
        keepPose: false,
        moduleEnabled: { backdrop: true, lighting: true, skin: false, outfit: true, expressionPose: false, camera: true, grade: false },
        selections: {
          backdrop: "soft-window-interior",
          lighting: "soft-window-daylight",
          skin: "fresh-dewy-real",
          outfit: "minimal-linen-shirt",
          expression: "candid-off-guard",
          bodyPose: "seated-cafe-casual",
          handPose: "none",
          cameraStyle: "phone",
          framing: "medium-closeup",
          lens: "50mm",
          aperture: "f2-8",
          grade: "kodak-portra-400"
        },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "rm-tpl-night-neon",
      name: "Gece Neon Sinematik Dönüşüm",
      desc: "Yağmurlu gece sokağı, neon/sokak lambası ışığı, deri ceket, 50mm f/1.8 ve Teal & Amber grade.",
      builtin: true,
      data: {
        subjectLockType: "face",
        keepFaceIdentity: true,
        keepExpression: false,
        keepPose: false,
        moduleEnabled: { backdrop: true, lighting: true, skin: false, outfit: true, expressionPose: false, camera: true, grade: true },
        selections: {
          backdrop: "rainy-night-city",
          lighting: "cinematic-neon-night",
          skin: "fresh-dewy-real",
          outfit: "leather-jacket-white-tee",
          expression: "direct-intense-gaze",
          bodyPose: "leaning-against-wall",
          handPose: "none",
          cameraStyle: "cinematic",
          framing: "tight-portrait",
          lens: "50mm",
          aperture: "f1-8",
          grade: "moody-teal-amber"
        },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    },
    {
      id: "rm-tpl-object-studio",
      name: "Otomobil / Ürün Stüdyo Sahnesi",
      desc: "Ana obje kilidi aktif: koyu yansımalı stüdyo sikloraması, güçlü arka kontur ışığı ve 90mm f/5.6 keskinlik.",
      builtin: true,
      data: {
        subjectLockType: "object",
        keepFaceIdentity: true,
        keepExpression: true,
        keepPose: true,
        moduleEnabled: { backdrop: true, lighting: true, skin: false, outfit: false, expressionPose: false, camera: true, grade: true },
        selections: {
          backdrop: "dark-automotive-cyclorama",
          lighting: "studio-charcoal-cool-rim",
          skin: "fresh-dewy-real",
          outfit: "white-shirt-pinstripe-blazer",
          expression: "bored-sideways-glance",
          bodyPose: "relaxed-editorial-three-quarter",
          handPose: "none",
          cameraStyle: "cinematic",
          framing: "medium-closeup",
          lens: "90mm",
          aperture: "f5-6",
          grade: "cinematic-charcoal-peach"
        },
        customTexts: {},
        manuallyDisabledNegatives: {}
      }
    }
  ]
};

/**
 * Prompt Studio — Veri ve Seçenek Kütüphanesi (presets.js)
 * ---------------------------------------------------------------------------
 * Bu dosya arayüz kodundan tamamen ayrıdır.
 * İleride yeni bir lens, diyafram, ışık, cilt dokusu, karakter veya negatif
 * etiket eklemek istersen arayüzden "+ Yeni Ekle" butonunu kullanabilir veya
 * doğrudan buradaki listelere yeni bir satır ekleyebilirsin.
 *
 * Varsayılan değerler, kullanıcının orijinal modüler stüdyo portresi
 * promptunu tek kelimesi değişmeden birebir korur.
 */

window.PROMPT_BUILDER_DATA = {
  // Modül tanımları ve varsayılan seçimler
  defaults: {
    technicalLocked: false,
    moduleEnabled: {
      camera: true,
      lighting: true,
      skin: true,
      grade: true,
      placement: true,
      expression: true,
      handPose: true,
      hairFace: true,
      outfit: true
    },
    selections: {
      // Kompozisyon & Kamera alt alanları
      framing: "extreme-tight-closeup",
      lens: "90mm",
      aperture: "f5-6",
      angle: "eye-level",
      distance: "very-close",
      motion: "frozen-motion",
      // Teknik modüller
      lighting: "studio-charcoal-key",
      skin: "fresh-dewy-real",
      grade: "cinematic-charcoal-peach",
      // Değişken Özne modülleri
      placement: "right-of-center-tight",
      expression: "bored-sideways-glance",
      handPose: "fist-against-cheek",
      hairFace: "dark-chocolate-curls-stubble",
      outfit: "white-shirt-pinstripe-blazer"
    },
    activeTemplateNames: {
      technical: "Stüdyo Yakın Portre",
      subject: "Koyu Kahve Bukle & Blazer",
      full: "Varsayılan Stüdyo Yakın Portre"
    }
  },

  // Kamera alt alanlarının arayüz metadata bilgileri
  cameraFields: [
    { key: "framing", label: "Kadraj Türü" },
    { key: "lens", label: "Lens (Odak Uzaklığı)" },
    { key: "aperture", label: "Diyafram (f/)" },
    { key: "angle", label: "Kamera Açısı" },
    { key: "distance", label: "Çekim Mesafesi" },
    { key: "motion", label: "Hareket / Enstantane" }
  ],

  // Tüm açılır menü seçenekleri (en + tr + kısa Türkçe açıklama)
  options: {
    // --- KAMERA ALT ALANLARI ---
    framing: [
      {
        id: "extreme-tight-closeup",
        label: "Aşırı Sıkı Yakın Plan",
        desc: "Yüz hatları ve cilt dokusu kadrajın tamamına yakınını kaplar.",
        en: "Extreme tight close-up filling most of the frame",
        tr: "Kadrajın neredeyse tamamını dolduran aşırı sıkı yakın çekim"
      },
      {
        id: "tight-portrait",
        label: "Yakın Plan Portre",
        desc: "Yüz ve boyun hattı dengeli biçimde kadrajı doldurur.",
        en: "Tight close-up portrait framing the face and neck",
        tr: "Yüzü ve boynu çerçeveleyen sıkı yakın plan portre"
      },
      {
        id: "head-and-shoulders",
        label: "Baş ve Omuzlar",
        desc: "Klasik portre kadrajı; kıyafet yakası ve omuz çizgisi görünür.",
        en: "Head-and-shoulders editorial portrait",
        tr: "Baş ve omuzları içine alan editoryal portre"
      },
      {
        id: "medium-closeup",
        label: "Orta Yakın Plan (Göğüs Üstü)",
        desc: "Eller, kıyafet katmanları ve duruş için biraz daha nefes alanı verir.",
        en: "Medium close-up chest-up portrait",
        tr: "Göğüs hizasından yukarı orta yakın plan portre"
      },
      {
        id: "waist-up",
        label: "Bel Üstü Portre",
        desc: "Vücut dili, ceket kesimi ve çevre ipuçlarını birlikte gösterir.",
        en: "Waist-up three-quarter portrait",
        tr: "Bel hizasından yukarı portre çekimi"
      },
      {
        id: "environmental-portrait",
        label: "Çevresel Portre",
        desc: "Karakterle birlikte mekanın atmosferini de hikayeye katar.",
        en: "Environmental portrait showing character and surrounding atmosphere",
        tr: "Karakteri ve çevre atmosferini birlikte gösteren çevresel portre"
      }
    ],

    lens: [
      {
        id: "90mm",
        label: "90mm Portre/Makro Lens",
        desc: "Yüz oranlarını bozmadan doğal sıkıştırma ve yüksek doku netliği verir.",
        en: "90mm lens",
        tr: "90mm lens"
      },
      {
        id: "85mm",
        label: "85mm Klasik Portre",
        desc: "Klasik moda ve stüdyo portreleri için dengeli yüz perspektifi.",
        en: "85mm portrait lens",
        tr: "85mm portre lensi"
      },
      {
        id: "50mm",
        label: "50mm Doğal Göz Açısı",
        desc: "İnsan gözüne en yakın, doğal ve belgesel hissi veren perspektif.",
        en: "50mm prime lens",
        tr: "50mm sabit lens"
      },
      {
        id: "35mm",
        label: "35mm Sinematik Geniş",
        desc: "Karakteri mekana bağlar, hafif derinlik ve dinamik enerji katar.",
        en: "35mm cinema lens",
        tr: "35mm sinema lensi"
      },
      {
        id: "135mm",
        label: "135mm Telefoto",
        desc: "Güçlü sıkıştırma etkisiyle arka planı yaklaştırıp sadeleştirir.",
        en: "135mm telephoto lens",
        tr: "135mm telefoto lens"
      },
      {
        id: "28mm",
        label: "28mm Sokak / Editorial",
        desc: "Yakın çekimde güçlü ve cesur bir perspektif etkisi yaratır.",
        en: "28mm wide-angle lens",
        tr: "28mm geniş açı lens"
      },
      {
        id: "105mm",
        label: "105mm Keskin Portre",
        desc: "Göz, kirpik ve gözenek detaylarında yüksek mikro kontrast sunar.",
        en: "105mm macro portrait lens",
        tr: "105mm makro portre lensi"
      }
    ],

    aperture: [
      {
        id: "f5-6",
        label: "f/5.6",
        desc: "Yüz hatları ve cilt dokusu baştan sona net, yapay bokeh olmadan.",
        en: "f/5.6",
        tr: "f/5.6 diyafram",
        fStop: 5.6
      },
      {
        id: "f1-4",
        label: "f/1.4 (Çok Açık)",
        desc: "Sığ alan derinliği; yalnızca gözler keskin, burun ucu ve arka plan erir.",
        en: "f/1.4",
        tr: "f/1.4 diyafram (çok sığ alan derinliği)",
        fStop: 1.4
      },
      {
        id: "f1-8",
        label: "f/1.8 (Açık)",
        desc: "Yumuşak sinematik arka plan ayrımı ve doğal bokeh etkisi verir.",
        en: "f/1.8",
        tr: "f/1.8 diyafram (sığ alan derinliği)",
        fStop: 1.8
      },
      {
        id: "f2-0",
        label: "f/2.0",
        desc: "Hem doğal yüz derinliği hem kontrollü arka plan yumuşaklığı sağlar.",
        en: "f/2.0",
        tr: "f/2.0 diyafram",
        fStop: 2.0
      },
      {
        id: "f2-8",
        label: "f/2.8",
        desc: "Profesyonel editoryal denge; yüz büyük ölçüde net, arka plan ayrık.",
        en: "f/2.8",
        tr: "f/2.8 diyafram",
        fStop: 2.8
      },
      {
        id: "f4-0",
        label: "f/4.0",
        desc: "Yüz, kulaklar ve yaka çizgisi dengeli netlikte görünür.",
        en: "f/4.0",
        tr: "f/4.0 diyafram",
        fStop: 4.0
      },
      {
        id: "f8-0",
        label: "f/8.0 (Çok Net)",
        desc: "Önden arkaya maksimum keskinlik; stüdyo ve moda katalog standardı.",
        en: "f/8.0",
        tr: "f/8.0 diyafram (yüksek netlik)",
        fStop: 8.0
      }
    ],

    angle: [
      {
        id: "eye-level",
        label: "Göz Hizası",
        desc: "İzleyiciyle doğrudan ve eşit hizada doğal bir bakış açısı.",
        en: "eye-level",
        tr: "göz hizası"
      },
      {
        id: "slight-low",
        label: "Hafif Alt Açı",
        desc: "Karaktere özgüvenli, güçlü ve heykelsi bir duruş kazandırır.",
        en: "slightly low angle",
        tr: "hafif alt açı"
      },
      {
        id: "slight-high",
        label: "Hafif Üst Açı",
        desc: "Daha yumuşak, samimi ve gözleri öne çıkaran bir bakış açısı.",
        en: "slightly high angle",
        tr: "hafif üst açı"
      },
      {
        id: "three-quarter",
        label: "Üç Çeyrek (3/4) Açı",
        desc: "Yüzün hacmini, çene hattını ve elmacık kemiğini belirginleştirir.",
        en: "three-quarter angle",
        tr: "üç çeyrek açı"
      },
      {
        id: "side-profile",
        label: "Yan Profil",
        desc: "Burun, dudak ve çene siluetini dramatik şekilde vurgular.",
        en: "side profile angle",
        tr: "yan profil açısı"
      }
    ],

    distance: [
      {
        id: "very-close",
        label: "Çok Yakın",
        desc: "Samimi, gözenek ve ince detayları öne çıkaran yakınlık.",
        en: "very close",
        tr: "çok yakın mesafe"
      },
      {
        id: "close",
        label: "Yakın",
        desc: "Dengeli yakınlık; nefes alanı bırakırken detayı korur.",
        en: "close camera distance",
        tr: "yakın çekim mesafesi"
      },
      {
        id: "medium",
        label: "Orta Mesafe",
        desc: "Portre ve omuz çevresinde rahat boşluk bırakır.",
        en: "medium distance",
        tr: "orta mesafe"
      },
      {
        id: "distant",
        label: "Uzak / Sinematik Mesafe",
        desc: "Mekan ve ışık kompozisyonunun baskın olmasını sağlar.",
        en: "observational distance",
        tr: "gözlemci uzak mesafe"
      }
    ],

    motion: [
      {
        id: "frozen-motion",
        label: "Donmuş Hareket",
        desc: "Hareket bulanıklığı olmadan keskin, sabitlenmiş kare.",
        en: "frozen motion",
        tr: "donmuş hareket"
      },
      {
        id: "subtle-motion",
        label: "Hafif Canlı Hareket",
        desc: "Saç tellerinde veya bakışta neredeyse hissedilir doğal hareket.",
        en: "subtle natural motion blur at the edges",
        tr: "kenarlarda belli belirsiz doğal hareket hissi"
      },
      {
        id: "wind-hair",
        label: "Rüzgarla Hareketli Saç",
        desc: "Dış mekanda veya fanda uçuşan doğal saç telleri yakalar.",
        en: "light breeze moving stray hair strands, crisp focus on eyes",
        tr: "hafif esintiyle hareketlenen saç telleri, gözlerde keskin odak"
      },
      {
        id: "candid-shutter",
        label: "Anlık Belgesel Enstantane",
        desc: "Pozlanmamış, gerçek bir anın yakalandığı doğal çekim hissi.",
        en: "candid unposed shutter moment",
        tr: "poz verilmemiş anlık enstantane hissi"
      }
    ],

    // --- BÖLÜM 1: TEKNİK MODÜLLER ---
    lighting: [
      {
        id: "studio-charcoal-key",
        label: "Stüdyo Kömür Fon & Yumuşak Ana Işık (Varsayılan)",
        desc: "Ön soldan yumuşak ışık, sağda nazik gölge ve buklelerde sıcak kenar ışığı.",
        en: "One large soft directional key light from the front-left, slightly above eye level; gentle shadow falloff on the right side of the face; subtle warm rim light on the curls; soft and natural light transition. Dark charcoal grey seamless studio backdrop with a soft, warm glow behind the head visible on the left edge.",
        tr: "Ön soldan, göz hizasının biraz üzerinden gelen tek büyük yumuşak yönlü ana ışık; yüzün sağ tarafında yumuşak gölge geçişi; buklelerde hafif sıcak kenar ışığı; yumuşak ve doğal ışık geçişi. Sol kenarda başın arkasında hafif sıcak parıltı görünen koyu kömür grisi kesintisiz stüdyo arka planı."
      },
      {
        id: "studio-charcoal-cool-rim",
        label: "Stüdyo Kömür Fon (Soğuk-Nötr & Güçlü Kontur)",
        desc: "Koyu kömür fon önünde soğuk-nötr gölgeler, yumuşak ön ana ışık ve saç tellerini yakalayan güçlü sıcak arka kontur ışığı.",
        en: "dark charcoal studio backdrop, cool-neutral ambient shadows, soft directional front key light, strong slightly blown-out warm backlight rim light catching hair strands",
        tr: "Koyu kömür stüdyo arka planı, soğuk-nötr ortam gölgeleri, yumuşak yönlü ön ana ışık ve saç tellerini yakalayan güçlü, hafif patlak sıcak arka kontur ışığı."
      },
      {
        id: "soft-window-daylight",
        label: "Doğal Pencere Işığı (Gün Işığı)",
        desc: "Yandan gelen serin ve doğal gün ışığıyla sakin, editoryal bir atmosfer.",
        en: "Soft diffused natural daylight coming from a large side window to the left; gentle directional wrap across the cheekbones with natural deep shadow falloff on the opposite side; subtle ambient bounce fill. Quiet matte warm-grey interior wall slightly darkened behind the subject.",
        tr: "Sol taraftaki büyük pencereden süzülen yumuşak, dağınık doğal gün ışığı; elmacık kemiklerini nazikçe saran ışık ve karşı tarafta doğal derin gölge geçişi; hafif ortam yansıma dolgusu. Öznenin arkasında hafif kararmış mat sıcak gri iç mekan duvarı."
      },
      {
        id: "golden-hour-outdoor",
        label: "Altın Saat Dış Mekan",
        desc: "Gün batımına yakın sıcak yan ışık ve saçlarda doğal altın parıltı.",
        en: "Low warm late-afternoon golden hour sunlight grazing from behind-left as a natural rim light on hair and jawline; soft open shade across the front of the face preserving natural detail. Out-of-focus muted urban tree line and warm sunlit air in the background.",
        tr: "Gün batımına yakın alçak sıcak altın saat güneş ışığının sol arkadan saç ve çene hattını doğal kenar ışığıyla sarması; yüzün ön kısmında detayı koruyan yumuşak açık gölge. Arka planda sakin şehir ağaçları ve sıcak güneşli hava."
      },
      {
        id: "cinematic-neon-night",
        label: "Sinematik Gece Sokağı",
        desc: "Sıcak sokak lambası ve soğuk cam yansıması kontrastlı gece atmosferi.",
        en: "Moody night street lighting combining a soft warm sodium streetlamp key light on the left cheek with faint cool cyan ambient bounce from a distant shop window on the right edge; deep velvety shadows. Dark rain-damp city street softly receding behind the subject.",
        tr: "Sol yanakta yumuşak sıcak sokak lambası ana ışığı ile sağ kenarda uzak vitrinden gelen hafif soğuk camgöbeği ortam yansımasını birleştiren dramatik gece ışığı; derin kadifemsi gölgeler. Öznenin arkasında karanlık, yağmurdan nemli şehir sokağı."
      },
      {
        id: "direct-editorial-flash",
        label: "Sert Editorial Flaş (Moda)",
        desc: "90'lar moda dergisi tarzı keskin, doğrudan kamera flaşı ve net arka gölge.",
        en: "Direct on-camera editorial flash lighting creating crisp micro-highlights on the skin, sharp defined shadow immediately behind the head, and high-energy magazine immediacy against a flat muted concrete wall backdrop.",
        tr: "Ciltte keskin mikro parlamalar ve başın hemen arkasında net gölge oluşturan doğrudan kamera üstü editoryal flaş ışığı; düz mat beton duvar arka planı önünde enerjik dergi çekimi hissi.",
        tags: ["flash"]
      }
    ],

    skin: [
      {
        id: "fresh-dewy-real",
        label: "Gerçekçi Taze & Hafif Nemli Cilt (Varsayılan)",
        desc: "Gözenek, ayva tüyü, doğal dudak çizgisi ve burun/elmacıkta kontrollü parlaklık.",
        en: "Real, unretouched fresh skin texture with visible pores, fine peach fuzz, and natural lip lines; healthy subtle glossy dewy sheen only on the forehead, nose bridge, and cheekbones; soft natural rosy flush on the cheeks, nose, and nostrils; faint light freckles; natural matte-satin light pink lips.",
        tr: "Görünür gözenekler, ince ayva tüyleri ve doğal dudak çizgileriyle gerçek, rötuşsuz taze cilt dokusu; yalnızca alın, burun köprüsü ve elmacık kemiklerinde sağlıklı hafif nemli parlaklık; yanaklarda, burunda ve burun kanatlarında yumuşak doğal pembelik; belli belirsiz hafif çiller; doğal mat-saten açık pembe dudaklar."
      },
      {
        id: "natural-matte-skin",
        label: "Doğal Mat Cilt (Parlamasız)",
        desc: "Nemli parlaklık olmadan, doğal gözenek ve kadifemsi mat cilt dokusu.",
        en: "Real, unretouched natural matte skin texture with visible pores, fine peach fuzz, and subtle dry creases; zero greasy shine, evenly toned realistic complexion, natural muted lips with fine texture.",
        tr: "Görünür gözenekler, ince ayva tüyleri ve hafif doğal çizgilerle rötuşsuz doğal mat cilt dokusu; yağlı parlaklık yok, dengeli gerçekçi ten rengi, ince dokulu doğal solgun dudaklar.",
        tags: ["matte_skin"]
      },
      {
        id: "sun-kissed-freckles",
        label: "Güneş Öpmüş & Belirgin Çilli",
        desc: "Yanak ve burun köprüsünde yoğun doğal çiller ve sıcak yaz canlılığı.",
        en: "Unretouched sun-kissed skin texture with visible pores, warm bronze undertones, and abundant natural heavy freckles scattered across the nose bridge, cheeks, and forehead; faint natural sheen and healthy dry-satin lips.",
        tr: "Görünür gözenekler, sıcak bronz alt tonlar ve burun köprüsü, yanaklar ve alına yayılmış yoğun belirgin çillerle rötuşsuz güneş öpmüş cilt dokusu; hafif doğal ışıltı ve sağlıklı saten dudaklar.",
        tags: ["heavy_freckles"]
      },
      {
        id: "subtle-editorial-makeup",
        label: "Hafif Editorial Makyaj",
        desc: "Cilt dokusunu silmeden çok ince eyeliner ve doğal tonlu dudak vurgusu.",
        en: "Authentic skin texture keeping visible pores and fine peach fuzz intact, paired with minimal editorial makeup: tight-lined subtle dark eyeliner, softly groomed brows, muted rosy blush, and soft satin rose lipstick with visible lip lines.",
        tr: "Görünür gözenekleri ve ince ayva tüylerini koruyan gerçek cilt dokusuyla birlikte minimal editoryal makyaj: çok ince koyu eyeliner, yumuşak taranmış kaşlar, solgun gül pembesi allık ve dudak çizgileri belli olan yumuşak saten gül ruj.",
        tags: ["makeup"]
      },
      {
        id: "winter-flushed-skin",
        label: "Soğuk Kış Havası & Kızarmış Yanak",
        desc: "Serin havadan doğal olarak kızarmış burun ucu ve yanaklar.",
        en: "Authentic crisp winter skin texture with visible pores, subtle fine fuzz, natural chapped-satin lips, and cool-weather rosy redness across the tip of the nose, cheeks, and cheekbones with restrained healthy sheen.",
        tr: "Görünür gözenekler, ince tüyler, hafif kuru doğal saten dudaklar ve soğuk havanın verdiği etkiyle burun ucu, yanak ve elmacık kemiklerinde doğal pembelik içeren gerçekçi kış cildi dokusu."
      }
    ],

    grade: [
      {
        id: "cinematic-charcoal-peach",
        label: "Sinematik Kömür & Şeftali Ton (Varsayılan)",
        desc: "Derin kömür siyahları, sıcak şeftali cilt alt tonu ve ince film greni.",
        en: "Cinematic film still look, rich deep charcoal blacks, warm natural peach-undertoned skin, low saturation, soft fine film grain.",
        tr: "Sinematik film karesi görünümü, zengin derin kömür siyahları, sıcak doğal şeftali alt tonlu cilt, düşük doygunluk, yumuşak ince film greni."
      },
      {
        id: "kodak-portra-400",
        label: "Kodak Portra 400 (Sıcak Analog)",
        desc: "Doğal krem vurgular, yumuşak sıcak cilt tonları ve zamansız analog doku.",
        en: "Analog 35mm film aesthetic reminiscent of Kodak Portra 400, creamy soft highlights, rich organic warm skin tones, gentle open shadows, subtle halation-free fine organic grain.",
        tr: "Kodak Portra 400 hissi veren 35mm analog film estetiği, kremamsı yumuşak aydınlık alanlar, zengin doğal sıcak cilt tonları, yumuşak açık gölgeler ve ince organik film greni."
      },
      {
        id: "cool-nordic-editorial",
        label: "Soğuk Kuzey Editorial",
        desc: "Hafif serin gri-mavi gölgeler, temiz modern moda dergisi renk dengesi.",
        en: "Restrained Nordic editorial color grading, muted cool slate shadows, neutral balanced natural skin tones, desaturated earthy palette, clean subtle fine film grain.",
        tr: "Ölçülü Kuzey editoryal renk düzenlemesi, solgun serin arduvaz gölgeler, nötr dengeli doğal cilt tonları, düşük doygunluklu toprak paleti ve temiz ince film greni."
      },
      {
        id: "monochrome-bw-film",
        label: "Siyah-Beyaz Kontrast Film",
        desc: "Tri-X ilhamlı güçlü tonal ayrım, derin siyahlar ve klasik gren.",
        en: "Classic silver-gelatin monochrome black and white film still, rich deep blacks, crisp luminous midtones, expressive tonal contrast on skin texture, pronounced fine analog grain.",
        tr: "Klasik gümüş jelatin siyah-beyaz film karesi, zengin derin siyahlar, berrak aydınlık orta tonlar, cilt dokusunda güçlü tonal kontrast ve belirgin ince analog gren."
      },
      {
        id: "moody-teal-amber",
        label: "Dramatik Teal & Amber Sinema",
        desc: "Soğuk gölge alt tonlarıyla sıcak cilt vurguları arasında sinematik denge.",
        en: "Understated cinematic color grade balancing subtle deep slate-teal shadows with warm amber-peach skin highlights, controlled low-to-medium contrast, fine 35mm motion picture grain.",
        tr: "Derin serin mavi-yeşil gölge alt tonları ile sıcak kehribar-şeftali cilt aydınlıklarını dengeleyen ölçülü sinematik renk düzenlemesi, kontrollü kontrast ve ince 35mm sinema film greni."
      }
    ],

    // --- BÖLÜM 2: DEĞİŞKEN ÖZNE MODÜLLERİ ---
    placement: [
      {
        id: "right-of-center-tight",
        label: "Sağ-Merkez Sıkı Kesim (Varsayılan)",
        desc: "Baş hafif sağda; üst kenar perçemleri, alt kenar yaka altını keser.",
        en: "Positioned slightly right of center; top edge cuts across the curly bangs just above the eyebrows, bottom edge ends just below the shirt collar.",
        tr: "Merkezin hafif sağında konumlandırılmış; üst kenar kaşların hemen üzerinden kıvırcık perçemleri kesiyor, alt kenar gömlek yakasının hemen altında bitiyor."
      },
      {
        id: "centered-symmetrical",
        label: "Merkezi Simetrik Yerleşim",
        desc: "Karakter kadrajın tam ortasında, güçlü ve dengeli bir duruş sunar.",
        en: "Positioned squarely at the center of the frame with balanced negative space on both left and right sides; top edge grazes the crown of the hair.",
        tr: "Sağ ve sol tarafta dengeli boşluk kalacak şekilde kadrajın tam ortasında konumlandırılmış; üst kenar saçın tepe çizgisine hafifçe değiyor."
      },
      {
        id: "rule-of-thirds-left",
        label: "Üçler Kuralı (Sol Odak)",
        desc: "Karakter sol dikey çizgide, sağda bakış yönü için sakin boşluk bırakır.",
        en: "Placed along the left rule-of-thirds vertical line, leaving moody negative space on the right side in the direction of the gaze.",
        tr: "Sol üçler kuralı çizgisi boyunca yerleştirilmiş; bakış yönüne doğru sağ tarafta atmosferik negatif boşluk bırakıyor."
      },
      {
        id: "editorial-headroom",
        label: "Üst Boşluklu Editorial",
        desc: "Başın üstünde dergi kapağına uygun rahat boşluk bırakır.",
        en: "Centered slightly low with generous editorial headroom above the hair, bottom edge cropping comfortably at the upper chest.",
        tr: "Saçın üzerinde rahat editoryal boşluk kalacak şekilde hafif aşağıda ortalanmış, alt kenar üst göğüs hizasında kesiliyor."
      },
      {
        id: "dynamic-diagonal",
        label: "Hafif Eğimli Dinamik Yerleşim",
        desc: "Başın hafif eğimiyle enerjik ve doğal bir kompozisyon hareketi verir.",
        en: "Positioned slightly off-center with a subtle diagonal tilt to the head, creating effortless editorial tension and movement.",
        tr: "Başta hafif diyagonal bir eğimle merkezin biraz dışında konumlandırılmış; zahmetsiz bir editoryal gerilim ve hareket hissi veriyor."
      }
    ],

    expression: [
      {
        id: "bored-sideways-glance",
        label: "Mesafeli / Sıkılmış Yan Bakış (Varsayılan)",
        desc: "Yarı kısık gözlerden sağa doğru yan bakış; kayıtsız, havalı ifade.",
        en: "Sideways glance toward the right edge of the frame from beneath heavy, half-lidded eyes; closed, relaxed lips with a bored, disdainful expression.",
        tr: "Ağır, yarı kısık göz kapaklarının altından kadrajın sağ kenarına doğru yan bakış; sıkılmış, mesafeli ve kayıtsız bir ifadeyle kapalı, rahat dudaklar."
      },
      {
        id: "direct-intense-gaze",
        label: "Doğrudan Yoğun Göz Teması",
        desc: "Kameraya düz, sakin ve odaklanmış güçlü bir bakış.",
        en: "Direct, intense eye contact staring straight into the camera lens; relaxed brow, calm neutral mouth with quiet commanding confidence.",
        tr: "Doğrudan kamera lensine bakan yoğun ve sakin göz teması; rahat kaşlar, sessiz bir özgüven taşıyan doğal nötr dudaklar.",
        tags: ["looking_at_camera"]
      },
      {
        id: "warm-genuine-smile",
        label: "Sıcak & Doğal Gülümseme",
        desc: "Göz çevresi kırışıklıklarıyla gerçek, samimi ve rahat bir gülümseme.",
        en: "Warm, genuine smiling expression with natural laugh lines crinkling around the eyes, softly parted lips, open approachable posture.",
        tr: "Göz çevresinde doğal gülme çizgileri oluşan sıcak ve samimi bir gülümseme; hafif aralık dudaklar, açık ve içten bir duruş.",
        tags: ["smiling"]
      },
      {
        id: "contemplative-downward",
        label: "Dalgın / Aşağı Doğru Bakış",
        desc: "İçe dönük, sinematik ve hikaye anlatan düşünceli bir an.",
        en: "Quiet, contemplative downward gaze away from the lens, relaxed eyebrows, slightly parted resting lips lost in thought.",
        tr: "Lensten uzağa, aşağıya doğru sakin ve dalgın bir bakış; rahat kaşlar, düşüncelere dalmış gibi hafif aralık duran dudaklar."
      },
      {
        id: "subtle-confident-smirk",
        label: "Hafif İronik Tebessüm",
        desc: "Dudak kenarında belli belirsiz özgüvenli bir yarım gülümseme.",
        en: "Subtle confident smirk forming at one corner of the closed lips, slightly raised eyebrow, playful yet composed sideways glance.",
        tr: "Kapalı dudakların tek köşesinde oluşan belli belirsiz özgüvenli tebessüm; hafif kalkık kaş ve ölçülü, muzip yan bakış.",
        tags: ["smiling"]
      },
      {
        id: "candid-off-guard",
        label: "Habersiz Yakalanmış Anlık İfade",
        desc: "Fotoğraf çekildiğini fark etmemiş gibi doğal, çiğ ve gerçek bir an.",
        en: "Unposed candid expression caught mid-moment, looking slightly past the frame with softly relaxed facial muscles and neutral curiosity.",
        tr: "Anın ortasında habersiz yakalanmış pozsuz ifade; yüz kasları tamamen rahat, doğal bir merakla kadrajın hafif dışına bakıyor."
      }
    ],

    handPose: [
      {
        id: "fist-against-cheek",
        label: "Yanağa Yaslı Yumruk El (Varsayılan)",
        desc: "Sol el gevşek yumruk halinde yanak ve çene hattına yaslanır; doğal tırnak/damar detayı.",
        en: "Head resting on hand: left-side hand loosely curled into a fist, knuckles and bent fingers pressed against the cheek and sharp jawline, back of the hand facing the camera, natural short nails, fine knuckle creases, faint vein texture.",
        tr: "Baş elin üzerinde dinleniyor: sol taraftaki el gevşekçe yumruk yapılmış, parmak boğumları ve bükülü parmaklar yanağa ve keskin çene hattına yaslı, elin üstü kameraya dönük, doğal kısa tırnaklar, ince eklem çizgileri ve belli belirsiz damar dokusu."
      },
      {
        id: "fingers-under-chin",
        label: "Çene Altında Hafif Parmaklar",
        desc: "Düşünceli, zarif ve klasik bir portre pozu.",
        en: "Index and middle fingers resting lightly beneath the chin and jawline, relaxed wrist, natural skin folds and short unpolished nails.",
        tr: "İşaret ve orta parmaklar çene ve çene hattının altına hafifçe yaslı; rahat bilek, doğal cilt kıvrımları ve ojesiz kısa doğal tırnaklar."
      },
      {
        id: "hand-adjusting-collar",
        label: "Yaka Düzelten El",
        desc: "Editorial ve hareketli bir stil hissi katar.",
        en: "One hand casually raised to lightly hold and adjust the shirt collar edge, relaxed fingers showing natural knuckle creases and fine skin texture.",
        tr: "Tek el gömlek yakasının kenarını hafifçe tutup düzeltmek için doğal biçimde kalkmış; eklem çizgileri ve ince cilt dokusu belli olan rahat parmaklar."
      },
      {
        id: "hand-brushing-bangs",
        label: "Saç / Perçem Düzeltme",
        desc: "Alna düşen buklelerle etkileşimde spontane bir an yaratır.",
        en: "Fingers loosely brushing a strand of hair away near the temple and forehead, effortless candid movement with natural hand anatomy.",
        tr: "Parmaklar şakak ve alın hizasındaki bir saç tutamını gevşekçe geriye doğru itiyor; doğal el anatomisiyle zahmetsiz ve spontane bir hareket."
      },
      {
        id: "hand-shielding-light",
        label: "Işığı Kısmen Kesme",
        desc: "Dramatik sinematik gölge oyunu için elin yüz yakınında tutulması.",
        en: "Back of the hand raised near the edge of the brow, partially catching the soft key light and casting delicate natural shadow across one cheek.",
        tr: "Elin üstü kaş kenarına yakın hafifçe kaldırılmış, yumuşak ana ışığı kısmen yakalayıp yanağın üzerinde ince doğal bir gölge oluşturuyor."
      }
    ],

    hairFace: [
      {
        id: "dark-chocolate-curls-stubble",
        label: "Koyu Çikolata Bukleler & Hafif Kirli Sakal (Varsayılan)",
        desc: "Dağınık perde perçemler, şakakta bukleler, kısa bakımlı kirli sakal.",
        en: "Slightly grown-out dark chocolate brown hair, effortlessly messy on top, thick loose curtain bangs falling over the forehead, textured curls framing the temples, a thin curly strand over the eyebrow, deep shadows within the side curls. Short, well-groomed light stubble with visible beard follicles along the jawline; natural, thick, brushed dark eyebrows; natural eyelashes.",
        tr: "Hafif uzamış koyu çikolata kahvesi saç, üstte zahmetsizce dağınık, alna düşen dolgun gevşek perde perçemler, şakakları çerçeveleyen dokulu bukleler, kaşın üzerine düşen ince kıvırcık bir tutam, yan buklelerde derin gölgeler. Çene hattı boyunca sakal kökleri belli olan kısa, bakımlı hafif kirli sakal; doğal, gür, taranmış koyu kaşlar; doğal kirpikler."
      },
      {
        id: "golden-blonde-wavy",
        label: "Dalgalı Altın Sarısı Saç & Sakalsız",
        desc: "Işığı iyi yakalayan doğal dalgalı sarışın saç ve temiz sinekkaydı yüz.",
        en: "Medium-length wavy golden blonde hair swept loosely back with a few soft strands framing the forehead; clean-shaven jawline with fine natural skin texture; light natural arched eyebrows and soft lashes.",
        tr: "Alnı çevreleyen birkaç yumuşak tutamla geriye doğru gevşek taranmış orta boy dalgalı altın sarısı saç; ince doğal cilt dokusuna sahip sinekkaydı çene hattı; açık renk doğal kavisli kaşlar ve yumuşak kirpikler.",
        tags: ["blonde"]
      },
      {
        id: "buzz-cut-sculpted-beard",
        label: "Kısa Askeri Kesim & Şekilli Sakal",
        desc: "Keskin yüz hatlarını ortaya çıkaran minimalist saç ve net çizgili sakal.",
        en: "Short textured buzz cut revealing clean skull structure and subtle scalp shadows; sharp sculpted beard with defined cheek and jawline edges; dense natural dark eyebrows.",
        tr: "Temiz baş yapısını ve hafif gölgeleri ortaya çıkaran kısa dokulu buzz cut saç; yanak ve çene hatları belirgin şekilde çizilmiş keskin şekilli sakal; gür doğal koyu kaşlar.",
        tags: ["buzz_cut", "shaped_beard"]
      },
      {
        id: "long-jet-black",
        label: "Uzun Düz Kuzguni Siyah Saç",
        desc: "Dramatik parlak siyah saç telleri ve güçlü doğal kaş çizgisi.",
        en: "Long straight jet-black hair parted loosely down the middle, natural glossy strands resting around the cheekbones and collar; bare face with subtle natural brows and fine uncurled eyelashes.",
        tr: "Ortadan gevşekçe ayrılmış uzun düz kuzguni siyah saç, elmacık kemikleri ve yakaya doğru dökülen doğal parlak tutamlar; sade yüz, ince doğal kaşlar ve doğal kirpikler."
      },
      {
        id: "curly-auburn-freckles",
        label: "Kıvırcık Kızıl-Bakır Saç & Belirgin Çil",
        desc: "Sıcak bakır tonlu hacimli bukleler ve yoğun yüz çilleri.",
        en: "Voluminous natural curly auburn-copper hair framing the face with lively sunlit coils; pronounced heavy freckles scattered across the cheeks and bridge of the nose; soft copper-tinted eyebrows and natural eyelashes.",
        tr: "Yüzü canlı buklelerle çerçeveleyen hacimli doğal kıvırcık kızıl-bakır saç; yanaklar ve burun köprüsüne yayılmış belirgin yoğun çiller; yumuşak bakır tonlu kaşlar ve doğal kirpikler.",
        tags: ["heavy_freckles"]
      }
    ],

    outfit: [
      {
        id: "white-shirt-pinstripe-blazer",
        label: "Beyaz Gömlek & Çizgili Siyah Blazer (Varsayılan)",
        desc: "Üst düğmesi açık ütülü beyaz gömlek ve ince çizgili bol kesim blazer.",
        en: "Lower edge shows the collar of a crisp white shirt with the top button slightly undone under the lapels of a loose-fitting black blazer with thin white stripes.",
        tr: "Alt kenarda, ince beyaz çizgili bol kesim siyah blazer ceketin yakalarının altında üst düğmesi hafif açık ütülü beyaz gömlek yakası görünüyor."
      },
      {
        id: "chunky-charcoal-turtleneck",
        label: "Kalın Örgü Kömür Boğazlı Kazak",
        desc: "Kış portrelerine çok yakışan dokulu, sade ve zamansız siluet.",
        en: "Lower edge reveals the thick ribbed collar of a chunky charcoal-grey wool turtleneck sweater with subtle natural lint and knit texture.",
        tr: "Alt kenarda, doğal örgü dokusu ve hafif tüy detayı hissedilen kalın fitilli kömür grisi yün boğazlı kazak yakası görünüyor."
      },
      {
        id: "leather-jacket-white-tee",
        label: "Yıpranmış Siyah Deri Ceket & Beyaz Tişört",
        desc: "Asi, dokulu ve zamansız sinematik sokak stili.",
        en: "Lower edge shows the creased matte lapels of a worn black leather jacket layered over the slightly crumpled neckline of a soft off-white cotton crew-neck t-shirt.",
        tr: "Alt kenarda, kırışık yumuşak kırık beyaz pamuklu bisiklet yaka tişört üzerine giyilmiş yıpranmış mat siyah deri ceket yakaları görünüyor."
      },
      {
        id: "camel-trench-wool-scarf",
        label: "Deve Tüyü Trençkot & Yün Atkı",
        desc: "Zarif sonbahar/kış editoryal sıcak renk uyumu.",
        en: "Lower edge displays a soft brushed wool scarf in muted espresso draped loosely inside the structured collar of a warm camel-toned winter trench coat.",
        tr: "Alt kenarda, sıcak deve tüyü tonunda kışlık trençkot yakasının içine gevşekçe sarılmış solgun espresso renkli yumuşak yün atkı görünüyor."
      },
      {
        id: "minimal-linen-shirt",
        label: "Minimalist Kırık Beyaz Keten Gömlek",
        desc: "Gün ışığı çekimlerinde ferah, doğal ve rahat yaz dokusu.",
        en: "Lower edge shows the relaxed open collar of an unironed off-white natural linen shirt with visible woven fabric slubs and matte mother-of-pearl button.",
        tr: "Alt kenarda, doğal dokuma izleri ve mat sedef düğmesi görünen ütüsüz kırık beyaz keten gömleğin rahat açık yakası yer alıyor."
      }
    ]
  },

  // --- SABİT NEGATİF (31 Orijinal Etiket — Sıra ve Yazım Birebir Korunur) ---
  fixedNegatives: [
    { id: "fn-text", en: "text", tr: "yazı / metin", desc: "Görselde istenmeyen yazı oluşmasını engeller." },
    { id: "fn-logo", en: "logo", tr: "logo", desc: "Marka logosu ve filigranları önler." },
    { id: "fn-different-face", en: "different face", tr: "farklı yüz", desc: "Karakter kimliğinin sapmasını engeller." },
    { id: "fn-lipstick", en: "lipstick", tr: "ruj", desc: "Dudaklarda yapay ruj rengini engeller." },
    { id: "fn-lip-gloss", en: "lip gloss", tr: "dudak parlatıcısı", desc: "Aşırı parlak/ıslak dudak görünümünü önler." },
    { id: "fn-eyeliner", en: "eyeliner", tr: "eyeliner", desc: "Göz çevresinde belirgin makyaj çizgisini engeller." },
    { id: "fn-eyeshadow", en: "eyeshadow", tr: "göz farı", desc: "Göz kapaklarında makyaj tonunu engeller." },
    { id: "fn-oily-skin", en: "oily skin", tr: "yağlı cilt", desc: "Aşırı ve sağlıksız cilt parlamasını önler." },
    { id: "fn-eye-reflection", en: "eye reflection", tr: "göz yansıması", desc: "Göz bebeklerinde yapay oda/pencere yansımasını engeller." },
    { id: "fn-catchlight", en: "catchlight", tr: "göz parıltısı noktası", desc: "Stüdyo göz parıltısını kapatarak doğal ağır bakışı korur." },
    { id: "fn-bloom", en: "bloom", tr: "ışık taşması (bloom)", desc: "Parlak bölgelerin sis gibi taşmasını önler." },
    { id: "fn-glare", en: "glare", tr: "parlama / yansıma", desc: "Sert ışık patlamalarını engeller." },
    { id: "fn-lens-flare", en: "lens flare", tr: "lens parlaması", desc: "Kadrajda yapay ışık halkalarını engeller." },
    { id: "fn-harsh-flash", en: "harsh flash", tr: "sert flaş", desc: "Sert patlayan flaş görünümünü önler." },
    { id: "fn-flash-look", en: "flash look", tr: "flaş hissi", desc: "Kameradan direkt flaş atmosferini engeller." },
    { id: "fn-flat-lighting", en: "flat lighting", tr: "düz/gölgesiz ışık", desc: "Hacimsiz ve kontrastı düşük ışığı önler." },
    { id: "fn-f14", en: "f/1.4", tr: "f/1.4 diyafram", desc: "Aşırı sığ alan derinliğini engeller (f/2.8 ve altında otomatik kapanır)." },
    { id: "fn-f18", en: "f/1.8", tr: "f/1.8 diyafram", desc: "Açık diyafram bulanıklığını engeller (f/2.8 ve altında otomatik kapanır)." },
    { id: "fn-shallow-dof", en: "shallow depth of field", tr: "sığ alan derinliği", desc: "Kulak veya burun ucunun aşırı erimesini önler." },
    { id: "fn-bokeh", en: "bokeh", tr: "arka plan bulanıklığı", desc: "Abartılı yapay bokeh etkisini engeller." },
    { id: "fn-blur", en: "blur", tr: "bulanıklık", desc: "Odak kaybı ve yumuşamayı engeller." },
    { id: "fn-plastic-skin", en: "plastic skin", tr: "plastik cilt", desc: "Yapay zeka pürüzsüzlüğünü ve mumsu görünümü önler." },
    { id: "fn-matte-skin", en: "matte skin", tr: "tamamen mat cilt", desc: "Doğal hafif cilt nemini öldüren kuru mat görünümü önler." },
    { id: "fn-airbrushed", en: "airbrushed", tr: "rötuşlu/airbrush cilt", desc: "Dergi efekti gibi silinmiş gözenekleri engeller." },
    { id: "fn-retouching", en: "retouching", tr: "aşırı rötuş", desc: "Cildi pürüzsüzleştiren dijital müdahaleyi engeller." },
    { id: "fn-heavy-blush", en: "heavy blush", tr: "abartılı allık", desc: "Yanaklarda fazla kızarıklık/makyaj etkisini önler." },
    { id: "fn-heavy-freckles", en: "heavy freckles", tr: "yoğun çiller", desc: "Çillerin hafif yerine baskın hale gelmesini engeller." },
    { id: "fn-spots", en: "spots", tr: "lekeler", desc: "İstenmeyen koyu cilt lekelerini önler." },
    { id: "fn-blemishes", en: "blemishes", tr: "sivilce / kusurlar", desc: "Aşırı sivilce ve belirgin yara izlerini engeller." },
    { id: "fn-oversharpen", en: "oversharpen", tr: "aşırı keskinleştirme", desc: "Yapay HDR/dijital keskinlik halelerini önler." },
    { id: "fn-extra-fingers", en: "extra fingers", tr: "fazla parmak", desc: "El pozlarında parmak sayısı hatalarını engeller." }
  ],

  // --- ÖZNE NEGATİFİ (5 Orijinal Etiket — Sıra ve Yazım Birebir Korunur) ---
  subjectNegatives: [
    { id: "sn-blonde-hair", en: "blonde hair", tr: "sarışın saç", desc: "Koyu saç karakterini korumak için sarışın tonu engeller." },
    { id: "sn-buzz-cut", en: "buzz cut", tr: "kısa askeri kesim", desc: "Uzamış/bukleli saçın kısa kesime kaymasını önler." },
    { id: "sn-smiling", en: "smiling", tr: "gülümseme", desc: "Ciddi/mesafeli ifadeyi korur (gülümseme seçilince otomatik kapanır)." },
    { id: "sn-looking-at-camera", en: "looking at camera", tr: "kameraya bakış", desc: "Yan bakışı korur (doğrudan bakış seçilince otomatik kapanır)." },
    { id: "sn-over-shaped-beard", en: "over-shaped beard", tr: "aşırı şekilli sakal", desc: "Doğal kirli sakal yerine sert berber çizgisini engeller." }
  ],

  // --- HAZIR 3'LÜ ŞABLON KÜTÜPHANESİ (Teknik Stil / Karakter / Tam Sahne) ---
  starterTemplates: {
    technical: [
      {
        id: "tpl-tech-studio-default",
        name: "Stüdyo Yakın Portre",
        desc: "Orijinal 90mm f/5.6 kömür fonlu yumuşak ana ışık ve taze gerçekçi cilt altyapısı.",
        builtin: true,
        data: {
          moduleEnabled: { camera: true, lighting: true, skin: true, grade: true },
          selections: {
            framing: "extreme-tight-closeup",
            lens: "90mm",
            aperture: "f5-6",
            angle: "eye-level",
            distance: "very-close",
            motion: "frozen-motion",
            lighting: "studio-charcoal-key",
            skin: "fresh-dewy-real",
            grade: "cinematic-charcoal-peach"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-tech-window-editorial",
        name: "Doğal Pencere Işığı Editorial",
        desc: "85mm f/4.0, yan pencere gün ışığı ve Kodak Portra 400 sıcak analog film tonu.",
        builtin: true,
        data: {
          moduleEnabled: { camera: true, lighting: true, skin: true, grade: true },
          selections: {
            framing: "head-and-shoulders",
            lens: "85mm",
            aperture: "f4-0",
            angle: "eye-level",
            distance: "close",
            motion: "frozen-motion",
            lighting: "soft-window-daylight",
            skin: "fresh-dewy-real",
            grade: "kodak-portra-400"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-tech-golden-hour",
        name: "Altın Saat Dış Mekan Portre",
        desc: "85mm f/2.8 (çakışma korumalı), gün batımı kenar ışığı ve doğal sıcak renkler.",
        builtin: true,
        data: {
          moduleEnabled: { camera: true, lighting: true, skin: true, grade: true },
          selections: {
            framing: "medium-closeup",
            lens: "85mm",
            aperture: "f2-8",
            angle: "eye-level",
            distance: "close",
            motion: "wind-hair",
            lighting: "golden-hour-outdoor",
            skin: "fresh-dewy-real",
            grade: "kodak-portra-400"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-tech-night-street",
        name: "Sinematik Gece Sokağı (f/1.8)",
        desc: "50mm f/1.8 açık diyafram, sıcak-soğuk gece ışığı ve Teal & Amber sinema rengi.",
        builtin: true,
        data: {
          moduleEnabled: { camera: true, lighting: true, skin: true, grade: true },
          selections: {
            framing: "tight-portrait",
            lens: "50mm",
            aperture: "f1-8",
            angle: "three-quarter",
            distance: "close",
            motion: "subtle-motion",
            lighting: "cinematic-neon-night",
            skin: "fresh-dewy-real",
            grade: "moody-teal-amber"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-tech-editorial-flash",
        name: "Sert Editorial Flaş Moda",
        desc: "35mm f/8.0, 90'lar dergi tarzı doğrudan flaş ve siyah-beyaz/yüksek kontrast.",
        builtin: true,
        data: {
          moduleEnabled: { camera: true, lighting: true, skin: true, grade: true },
          selections: {
            framing: "head-and-shoulders",
            lens: "35mm",
            aperture: "f8-0",
            angle: "slight-low",
            distance: "close",
            motion: "candid-shutter",
            lighting: "direct-editorial-flash",
            skin: "natural-matte-skin",
            grade: "monochrome-bw-film"
          },
          customTexts: {}
        }
      }
    ],

    subject: [
      {
        id: "tpl-sub-chocolate-blazer",
        name: "Koyu Kahve Bukle & Blazer",
        desc: "Orijinal değişken özne: yan bakış, yanağa yaslı el, çizgili siyah blazer.",
        builtin: true,
        data: {
          moduleEnabled: { placement: true, expression: true, handPose: true, hairFace: true, outfit: true },
          selections: {
            placement: "right-of-center-tight",
            expression: "bored-sideways-glance",
            handPose: "fist-against-cheek",
            hairFace: "dark-chocolate-curls-stubble",
            outfit: "white-shirt-pinstripe-blazer"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-sub-winter-turtleneck",
        name: "Kış Portresi — Boğazlı Kazak",
        desc: "Dalgın bakış, el kapalı, kömür yün boğazlı kazaklı sakin kış karakteri.",
        builtin: true,
        data: {
          moduleEnabled: { placement: true, expression: true, handPose: false, hairFace: true, outfit: true },
          selections: {
            placement: "centered-symmetrical",
            expression: "contemplative-downward",
            handPose: "fingers-under-chin",
            hairFace: "long-jet-black",
            outfit: "chunky-charcoal-turtleneck"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-sub-warm-smiling",
        name: "Sıcak Gülümseyen Doğal Karakter",
        desc: "Doğrudan samimi gülümseme, çilli kızıl-bakır saçlar ve rahat keten gömlek.",
        builtin: true,
        data: {
          moduleEnabled: { placement: true, expression: true, handPose: false, hairFace: true, outfit: true },
          selections: {
            placement: "editorial-headroom",
            expression: "warm-genuine-smile",
            handPose: "hand-brushing-bangs",
            hairFace: "curly-auburn-freckles",
            outfit: "minimal-linen-shirt"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-sub-leather-sharp",
        name: "Deri Ceket & Keskin Bakış",
        desc: "Kısa saç, şekilli sakal, doğrudan yoğun göz teması ve yıpranmış deri ceket.",
        builtin: true,
        data: {
          moduleEnabled: { placement: true, expression: true, handPose: true, hairFace: true, outfit: true },
          selections: {
            placement: "rule-of-thirds-left",
            expression: "direct-intense-gaze",
            handPose: "hand-adjusting-collar",
            hairFace: "buzz-cut-sculpted-beard",
            outfit: "leather-jacket-white-tee"
          },
          customTexts: {}
        }
      },
      {
        id: "tpl-sub-minimal-linen",
        name: "Minimalist Keten Karakter",
        desc: "Dalgalı sarışın saç, hafif tebessüm ve kırık beyaz keten gömlek.",
        builtin: true,
        data: {
          moduleEnabled: { placement: true, expression: true, handPose: false, hairFace: true, outfit: true },
          selections: {
            placement: "centered-symmetrical",
            expression: "subtle-confident-smirk",
            handPose: "fingers-under-chin",
            hairFace: "golden-blonde-wavy",
            outfit: "minimal-linen-shirt"
          },
          customTexts: {}
        }
      }
    ],

    full: [
      {
        id: "tpl-full-default",
        name: "Varsayılan Stüdyo Yakın Portre",
        desc: "Senin hazırladığın orijinal modüler promptun eksiksiz birebir hali.",
        builtin: true,
        data: {
          technicalId: "tpl-tech-studio-default",
          subjectId: "tpl-sub-chocolate-blazer",
          manuallyDisabledNegatives: {}
        }
      },
      {
        id: "tpl-full-winter-editorial",
        name: "Kış Stüdyo Editorial",
        desc: "Soğuk kış teni, boğazlı kazak, pencere ışığı ve sakin Kuzey renk dengesi.",
        builtin: true,
        data: {
          moduleEnabled: {
            camera: true, lighting: true, skin: true, grade: true,
            placement: true, expression: true, handPose: false, hairFace: true, outfit: true
          },
          selections: {
            framing: "head-and-shoulders",
            lens: "85mm",
            aperture: "f4-0",
            angle: "eye-level",
            distance: "close",
            motion: "frozen-motion",
            lighting: "soft-window-daylight",
            skin: "winter-flushed-skin",
            grade: "cool-nordic-editorial",
            placement: "centered-symmetrical",
            expression: "contemplative-downward",
            handPose: "fingers-under-chin",
            hairFace: "long-jet-black",
            outfit: "chunky-charcoal-turtleneck"
          },
          manuallyDisabledNegatives: {}
        }
      },
      {
        id: "tpl-full-night-cinema",
        name: "Gece Sinematik Portre",
        desc: "50mm f/1.8 (çakışma koruması aktif), gece sokağı ışığı ve deri ceketli karakter.",
        builtin: true,
        data: {
          moduleEnabled: {
            camera: true, lighting: true, skin: true, grade: true,
            placement: true, expression: true, handPose: true, hairFace: true, outfit: true
          },
          selections: {
            framing: "tight-portrait",
            lens: "50mm",
            aperture: "f1-8",
            angle: "three-quarter",
            distance: "close",
            motion: "subtle-motion",
            lighting: "cinematic-neon-night",
            skin: "fresh-dewy-real",
            grade: "moody-teal-amber",
            placement: "rule-of-thirds-left",
            expression: "direct-intense-gaze",
            handPose: "hand-adjusting-collar",
            hairFace: "buzz-cut-sculpted-beard",
            outfit: "leather-jacket-white-tee"
          },
          manuallyDisabledNegatives: {}
        }
      },
      {
        id: "tpl-full-daylight-candid",
        name: "Doğal Gün Işığı Samimi Portre",
        desc: "Altın saat dış mekan, gülümseyen çilli karakter ve sıcak Portra film dokusu.",
        builtin: true,
        data: {
          moduleEnabled: {
            camera: true, lighting: true, skin: true, grade: true,
            placement: true, expression: true, handPose: false, hairFace: true, outfit: true
          },
          selections: {
            framing: "medium-closeup",
            lens: "85mm",
            aperture: "f2-8",
            angle: "eye-level",
            distance: "close",
            motion: "wind-hair",
            lighting: "golden-hour-outdoor",
            skin: "sun-kissed-freckles",
            grade: "kodak-portra-400",
            placement: "editorial-headroom",
            expression: "warm-genuine-smile",
            handPose: "hand-brushing-bangs",
            hairFace: "curly-auburn-freckles",
            outfit: "minimal-linen-shirt"
          },
          manuallyDisabledNegatives: {}
        }
      }
    ]
  }
};

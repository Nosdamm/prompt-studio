/**
 * Prompt Studio — Image-to-Image Akıllı Çakışma Koruması (i2i-conflicts.js)
 * ---------------------------------------------------------------------------
 * Seçilen kategoriye (Portre/Ürün/Manzara), yaşa (Yetişkin/Çocuk), çekim
 * hissine (Sinematik/Telefon/Orijinal) ve açık/kapalı Koruma Kilitlerine göre
 * çelişen negatif etiketleri otomatik tespit edip pasifleştirir.
 */

(function (global) {
  "use strict";

  function findOption(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) { return item.id === id; }) || list[0] || null;
  }

  function getEffectiveTexture(state, catalog) {
    if (!state.moduleEnabled || !state.moduleEnabled.texture) return { text: "", tags: [] };
    var custom = state.customTexts && state.customTexts.texture;
    if (custom && typeof custom.en === "string" && custom.en.trim()) {
      return { text: custom.en.trim(), tags: [] };
    }
    var opt = findOption(catalog.options.texture, state.selections ? state.selections.texture : state.texture);
    return {
      text: opt ? opt.en : "",
      tags: opt && Array.isArray(opt.tags) ? opt.tags : []
    };
  }

  function evaluate(state, catalog) {
    var activeRules = [];
    var chipConflicts = {};

    function addRule(id, title, message, targets) {
      activeRules.push({
        id: id,
        title: title,
        message: message,
        targets: targets.slice()
      });
      targets.forEach(function (enTag) {
        var key = enTag.toLowerCase();
        if (!chipConflicts[key]) {
          chipConflicts[key] = {
            ruleId: id,
            title: title,
            message: message
          };
        }
      });
    }

    var portraitTags = (catalog.negatives || [])
      .filter(function (n) { return n.group === "portraitOnly"; })
      .map(function (n) { return n.en; });

    var childTags = (catalog.negatives || [])
      .filter(function (n) { return n.group === "childOnly"; })
      .map(function (n) { return n.en; });

    // 1. Ürün / Oto veya Manzara kategorisinde yüz/cilt negatiflerini pasifleştir
    if (state.category !== "portrait") {
      var catName = state.category === "product" ? "Ürün / Eşya / Otomobil" : "Manzara / Mekan";
      addRule(
        "non-portrait-category",
        "Kategori Uyumu (" + catName + ")",
        catName + " seçili olduğu için yüz, cilt ve yaş odaklı negatif etiketler otomatik pasifleştirildi.",
        portraitTags.concat(childTags)
      );
    } else if (state.portraitAge === "adult") {
      // 2. Yetişkin portrede çocuk-odaklı yaş/sakal negatiflerini pasifleştir
      addRule(
        "adult-portrait-age",
        "Yetişkin Portre Uyumu",
        "Yetişkin portre seçili olduğu için çocuk portrelerine özel yaşlanma/sakal/leke negatifleri otomatik pasifleştirildi.",
        childTags
      );
    }

    // 3. Sinematik kamera seçiliyse sinematik film greni & f/1.4 bokeh negatiflerini kapat
    if (state.moduleEnabled && state.moduleEnabled.cameraStyle && state.cameraStyle === "cinematic") {
      addRule(
        "cinematic-camera-style",
        "Sinematik Kamera Uyumu",
        "Sinematik / Profesyonel Kamera seçili olduğu için 'cinematic film grain' ve 'forced f/1.4 bokeh' negatifleri otomatik pasifleştirildi.",
        ["cinematic film grain", "forced f/1.4 bokeh"]
      );
    }

    // 4. Telefon kamerası seçiliyse ama doku katmanında film greni / f/1.4 bokeh varsa uyar
    if (state.moduleEnabled && state.moduleEnabled.cameraStyle && state.cameraStyle === "phone") {
      var tex = getEffectiveTexture(state, catalog);
      if (tex.tags.indexOf("cinematic_grain") !== -1 || /cinematic film grain|film grain|f\/1\.4|bokeh/i.test(tex.text)) {
        addRule(
          "phone-style-cinematic-guard",
          "Telefon Kamerası Doku Uyarısı",
          "Gerçekçi Telefon Kamerası aktifken sinematik film greni veya f/1.4 bokeh içeren doku seçildi; çıktı motoru bu ifadeleri temizleyip doğal dijital grene çevirir.",
          []
        );
      }
    }

    // 5-8. Koruma Kilitleri kapatıldığında ilgili negatif etiketleri otomatik pasifleştir
    var locks = state.locks || {};
    if (locks.background === false) {
      addRule(
        "lock-background-off",
        "Arka Plan Kilidi Kapalı",
        "Arka plan/kompozisyon değişikliğine izin verdiğin için 'new background' ve 'altered composition' negatifleri otomatik pasifleştirildi.",
        ["new background", "altered composition"]
      );
    }
    if (locks.identity === false) {
      addRule(
        "lock-identity-off",
        "Kimlik / Obje Kilidi Kapalı",
        "Kimlik/obje kilidi kapalı olduğu için ilgili dönüşüm negatifleri otomatik pasifleştirildi.",
        ["face morphing", "different identity", "object replacement"]
      );
    }
    if (locks.lighting === false) {
      addRule(
        "lock-lighting-off",
        "Işık Kilidi Kapalı",
        "Orijinal ışık kilidi kapalı olduğu için 'overly dramatic lighting' negatifi otomatik pasifleştirildi.",
        ["overly dramatic lighting"]
      );
    }
    if (locks.outfitColors === false) {
      addRule(
        "lock-colors-off",
        "Kıyafet / Renk Kilidi Kapalı",
        "Kıyafet ve renk kilidi kapalı olduğu için 'color shift' negatifi otomatik pasifleştirildi.",
        ["color shift"]
      );
    }

    return {
      activeRules: activeRules,
      chipConflicts: chipConflicts
    };
  }

  global.I2IConflictGuard = {
    evaluate: evaluate
  };
})(window);

/**
 * Prompt Studio — Akıllı Çakışma Koruması (Smart Conflict Guard)
 * ---------------------------------------------------------------------------
 * Pozitif modüllerdeki seçim ve özel metinleri analiz ederek Sabit Negatif
 * veya Özne Negatifi etiketleriyle zıt düşen komutları otomatik tespit eder.
 */

(function (global) {
  "use strict";

  function findOption(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) {
      return item.id === id;
    }) || list[0] || null;
  }

  function getEffectiveEnText(state, catalog, moduleKey) {
    if (!state.moduleEnabled || !state.moduleEnabled[moduleKey]) return "";
    var custom = state.customTexts && state.customTexts[moduleKey];
    if (custom && typeof custom.en === "string" && custom.en.trim().length > 0) {
      return custom.en.trim();
    }
    var opt = findOption(catalog.options[moduleKey], state.selections[moduleKey]);
    return opt ? opt.en : "";
  }

  function getEffectiveTags(state, catalog, moduleKey) {
    if (!state.moduleEnabled || !state.moduleEnabled[moduleKey]) return [];
    var custom = state.customTexts && state.customTexts[moduleKey];
    // Eğer kullanıcı özel metin girdiyse etiketlere ek olarak metin analizi de çalışır.
    var opt = findOption(catalog.options[moduleKey], state.selections[moduleKey]);
    if (custom && typeof custom.en === "string" && custom.en.trim().length > 0) {
      return [];
    }
    return opt && Array.isArray(opt.tags) ? opt.tags : [];
  }

  function getCameraCombinedText(state, catalog) {
    if (!state.moduleEnabled || !state.moduleEnabled.camera) return { text: "", fStop: null };
    var parts = [];
    var fields = ["framing", "lens", "aperture", "angle", "distance", "motion"];
    var fStop = null;

    fields.forEach(function (fieldKey) {
      var opt = findOption(catalog.options[fieldKey], state.selections[fieldKey]);
      if (opt) {
        parts.push(opt.en);
        if (fieldKey === "aperture" && typeof opt.fStop === "number") {
          fStop = opt.fStop;
        }
      }
    });

    if (state.customCameraNote && state.customCameraNote.trim()) {
      parts.push(state.customCameraNote.trim());
    }

    return { text: parts.join(", "), fStop: fStop };
  }

  var RULES = [
    {
      id: "aperture-shallow",
      title: "Açık Diyafram / Bokeh Çakışması",
      message: "Açık diyafram (f/2.8 ve altı) seçildiği için sabit negatifteki alan derinliği/bokeh etiketleri çakışmayı önlemek üzere otomatik pasifleştirildi.",
      targetGroup: "fixed",
      targets: ["f/1.4", "f/1.8", "shallow depth of field", "bokeh"],
      check: function (ctx) {
        if (!ctx.cameraEnabled) return false;
        if (typeof ctx.fStop === "number" && ctx.fStop <= 2.8) return true;
        return /\bf\/(1\.[0-9]|2\.[0-8])\b|shallow depth of field|bokeh/i.test(ctx.cameraText);
      }
    },
    {
      id: "expression-smiling",
      title: "Gülümseme Çakışması",
      message: "İfade bölümünde gülümseme seçili olduğu için özne negatifindeki \"smiling\" etiketi otomatik pasifleştirildi.",
      targetGroup: "subject",
      targets: ["smiling"],
      check: function (ctx) {
        return ctx.expressionTags.indexOf("smiling") !== -1 ||
          /\b(smiling|smile|grin|grinning|laughing)\b/i.test(ctx.expressionText);
      }
    },
    {
      id: "expression-camera-gaze",
      title: "Kameraya Bakış Çakışması",
      message: "Doğrudan göz teması / kameraya bakış seçili olduğu için \"looking at camera\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "subject",
      targets: ["looking at camera"],
      check: function (ctx) {
        return ctx.expressionTags.indexOf("looking_at_camera") !== -1 ||
          /looking (directly )?at (the )?camera|direct eye contact|staring (straight )?into the (camera )?lens/i.test(ctx.expressionText);
      }
    },
    {
      id: "hair-blonde",
      title: "Sarışın Saç Çakışması",
      message: "Saç tanımında sarışın ton bulunduğu için \"blonde hair\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "subject",
      targets: ["blonde hair"],
      check: function (ctx) {
        return ctx.hairTags.indexOf("blonde") !== -1 ||
          /\b(blonde|blond)\b/i.test(ctx.hairText);
      }
    },
    {
      id: "hair-buzz-cut",
      title: "Kısa Askeri Kesim Çakışması",
      message: "Saç modelinde buzz cut seçildiği için \"buzz cut\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "subject",
      targets: ["buzz cut"],
      check: function (ctx) {
        return ctx.hairTags.indexOf("buzz_cut") !== -1 ||
          /\b(buzz ?cut|shaved head)\b/i.test(ctx.hairText);
      }
    },
    {
      id: "beard-shaped",
      title: "Şekilli Sakal Çakışması",
      message: "Sakal tanımında belirgin/şekilli sakal bulunduğu için \"over-shaped beard\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "subject",
      targets: ["over-shaped beard"],
      check: function (ctx) {
        return ctx.hairTags.indexOf("shaped_beard") !== -1 ||
          /\b(sculpted beard|sharp lined beard|over-shaped beard|sharply trimmed beard)\b/i.test(ctx.hairText);
      }
    },
    {
      id: "lighting-flash",
      title: "Flaş Işığı Çakışması",
      message: "Işık ayarında doğrudan flaş seçildiği için sabit negatifteki flaş ve parlama etiketleri otomatik pasifleştirildi.",
      targetGroup: "fixed",
      targets: ["harsh flash", "flash look", "glare"],
      check: function (ctx) {
        return ctx.lightingTags.indexOf("flash") !== -1 ||
          /\b(direct flash|harsh flash|on-camera flash|strobe flash|flash photography)\b/i.test(ctx.lightingText);
      }
    },
    {
      id: "skin-makeup",
      title: "Makyaj Çakışması",
      message: "Cilt katmanında makyaj detayları seçildiği için ruj/eyeliner/far negatif etiketleri otomatik pasifleştirildi.",
      targetGroup: "fixed",
      targets: ["lipstick", "lip gloss", "eyeliner", "eyeshadow"],
      check: function (ctx) {
        return ctx.skinTags.indexOf("makeup") !== -1 ||
          /\b(lipstick|eyeliner|eyeshadow|lip gloss|editorial makeup)\b/i.test(ctx.skinText);
      }
    },
    {
      id: "skin-matte",
      title: "Mat Cilt Çakışması",
      message: "Doğal mat cilt dokusu seçildiği için \"matte skin\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "fixed",
      targets: ["matte skin"],
      check: function (ctx) {
        return ctx.skinTags.indexOf("matte_skin") !== -1 ||
          /\b(matte skin|powdery matte|completely matte)\b/i.test(ctx.skinText);
      }
    },
    {
      id: "skin-heavy-freckles",
      title: "Yoğun Çil Çakışması",
      message: "Belirgin / yoğun çil seçeneği aktif olduğu için \"heavy freckles\" negatif etiketi otomatik pasifleştirildi.",
      targetGroup: "fixed",
      targets: ["heavy freckles"],
      check: function (ctx) {
        return ctx.skinTags.indexOf("heavy_freckles") !== -1 ||
          ctx.hairTags.indexOf("heavy_freckles") !== -1 ||
          /\b(heavy freckles|abundant freckles|dense freckles|prominent freckles)\b/i.test(ctx.skinText + " " + ctx.hairText);
      }
    }
  ];

  function evaluate(state, catalog) {
    var cam = getCameraCombinedText(state, catalog);
    var ctx = {
      cameraEnabled: Boolean(state.moduleEnabled && state.moduleEnabled.camera),
      cameraText: cam.text,
      fStop: cam.fStop,
      lightingText: getEffectiveEnText(state, catalog, "lighting"),
      lightingTags: getEffectiveTags(state, catalog, "lighting"),
      skinText: getEffectiveEnText(state, catalog, "skin"),
      skinTags: getEffectiveTags(state, catalog, "skin"),
      expressionText: getEffectiveEnText(state, catalog, "expression"),
      expressionTags: getEffectiveTags(state, catalog, "expression"),
      hairText: getEffectiveEnText(state, catalog, "hairFace"),
      hairTags: getEffectiveTags(state, catalog, "hairFace")
    };

    var activeRules = [];
    var chipConflicts = {};

    RULES.forEach(function (rule) {
      if (rule.check(ctx)) {
        activeRules.push({
          id: rule.id,
          title: rule.title,
          message: rule.message,
          targetGroup: rule.targetGroup,
          targets: rule.targets.slice()
        });
        rule.targets.forEach(function (enTag) {
          var key = enTag.toLowerCase();
          if (!chipConflicts[key]) {
            chipConflicts[key] = {
              ruleId: rule.id,
              title: rule.title,
              message: rule.message,
              targetGroup: rule.targetGroup
            };
          }
        });
      }
    });

    return {
      activeRules: activeRules,
      chipConflicts: chipConflicts
    };
  }

  global.ConflictGuard = {
    evaluate: evaluate,
    rules: RULES
  };
})(window);

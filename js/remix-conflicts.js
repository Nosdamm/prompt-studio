/**
 * Prompt Studio — Remix Akıllı Çakışma Koruması (remix-conflicts.js)
 * ---------------------------------------------------------------------------
 * Düzenle / Yeniden Tasarla (Remix) sekmesinde seçilen kimlik kilidine ve
 * değiştirilen modüllere göre çelişen negatif etiketleri otomatik pasifleştirir.
 */

(function (global) {
  "use strict";

  function findOption(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) { return item.id === id; }) || list[0] || null;
  }

  function evaluate(state, remixCatalog, t2iCatalog) {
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

    var mod = state.moduleEnabled || {};
    var sel = state.selections || {};
    var custom = state.customTexts || {};
    var isObject = state.subjectLockType === "object";

    var allNegs = remixCatalog.negatives || [];
    var identityTags = allNegs.filter(function (n) { return n.group === "identity"; }).map(function (n) { return n.en; });
    var objectTags = allNegs.filter(function (n) { return n.group === "objectIdentity"; }).map(function (n) { return n.en; });
    var skinTags = allNegs.filter(function (n) { return n.group === "skinRealism"; }).map(function (n) { return n.en; });

    // 1. Obje kilidi vs Yüz kilidi
    if (isObject) {
      addRule(
        "object-lock-mode",
        "Obje / Ürün Modu Aktif",
        "Ana Obje / Ürün Formu kilidi seçili olduğu için yüz, cilt, kıyafet ve poz negatifleri otomatik pasifleştirildi.",
        identityTags.concat(skinTags, ["different outfit", "altered expression", "altered pose", "smiling", "looking at camera", "matte skin", "extra fingers"])
      );
    } else {
      addRule(
        "face-lock-mode",
        "Yüz / Kimlik Modu Aktif",
        "İnsan portre modu seçili olduğu için ürün/obje formuna özel negatifler otomatik pasifleştirildi.",
        objectTags
      );
    }

    // 2. Arka plan değiştirildi
    if (mod.backdrop) {
      addRule(
        "backdrop-changed",
        "Arka Plan Değişimi",
        "Arka Plan / Mekan modülü açık olduğu için 'new background' negatifi otomatik pasifleştirildi.",
        ["new background"]
      );
    }

    // 3. Işık değiştirildi (+ flaş kontrolü)
    if (mod.lighting) {
      var lightOpt = findOption(t2iCatalog.options.lighting, sel.lighting);
      var lightText = (custom.lighting && custom.lighting.en) ? custom.lighting.en : (lightOpt ? lightOpt.en : "");
      var lightTags = (!custom.lighting || !custom.lighting.en) && lightOpt && Array.isArray(lightOpt.tags) ? lightOpt.tags : [];
      var targets = ["altered lighting"];
      if (lightTags.indexOf("flash") !== -1 || /\b(direct flash|harsh flash|on-camera flash|strobe flash)\b/i.test(lightText)) {
        targets.push("harsh flash");
      }
      addRule(
        "lighting-changed",
        "Işık Değişimi",
        "Işık & Atmosfer modülü açık olduğu için ilgili ışık koruma negatifleri otomatik pasifleştirildi.",
        targets
      );
    }

    // 4. Kıyafet değiştirildi
    if (!isObject && mod.outfit) {
      addRule(
        "outfit-changed",
        "Kıyafet Değişimi",
        "Kıyafet / Stil modülü açık olduğu için 'different outfit' negatifi otomatik pasifleştirildi.",
        ["different outfit"]
      );
    }

    // 5. İfade değiştirildi (+ gülümseme / kameraya bakış kontrolü)
    if (!isObject && mod.expressionPose && !state.keepExpression) {
      var exprOpt = findOption(t2iCatalog.options.expression, sel.expression);
      var exprText = (custom.expression && custom.expression.en) ? custom.expression.en : (exprOpt ? exprOpt.en : "");
      var exprTags = (!custom.expression || !custom.expression.en) && exprOpt && Array.isArray(exprOpt.tags) ? exprOpt.tags : [];
      var exprTargets = ["altered expression"];
      if (exprTags.indexOf("smiling") !== -1 || /\b(smiling|smile|grin|laughing)\b/i.test(exprText)) {
        exprTargets.push("smiling");
      }
      if (exprTags.indexOf("looking_at_camera") !== -1 || /looking (directly )?at (the )?camera|direct eye contact/i.test(exprText)) {
        exprTargets.push("looking at camera");
      }
      addRule(
        "expression-changed",
        "İfade Değişimi",
        "İfade & Bakış düzenlemesi açık olduğu için çakışan ifade negatifleri otomatik pasifleştirildi.",
        exprTargets
      );
    }

    // 6. Poz değiştirildi
    if (!isObject && mod.expressionPose && !state.keepPose) {
      addRule(
        "pose-changed",
        "Poz Değişimi",
        "Poz düzenlemesi açık olduğu için 'altered pose' negatifi otomatik pasifleştirildi.",
        ["altered pose"]
      );
    }

    // 7. Açık diyafram kontrolü
    if (mod.camera && sel.cameraStyle !== "phone") {
      var apOpt = findOption(t2iCatalog.options.aperture, sel.aperture);
      if (apOpt && typeof apOpt.fStop === "number" && apOpt.fStop <= 2.8) {
        addRule(
          "aperture-shallow",
          "Açık Diyafram / Bokeh Uyumu",
          "f/2.8 ve daha açık diyafram seçildiği için alan derinliği/bokeh negatifleri otomatik pasifleştirildi.",
          ["f/1.4", "f/1.8", "shallow depth of field", "bokeh"]
        );
      }
    }

    // 8. Mat cilt kontrolü
    if (!isObject && mod.skin) {
      var skinOpt = findOption(t2iCatalog.options.skin, sel.skin);
      var skinText = (custom.skin && custom.skin.en) ? custom.skin.en : (skinOpt ? skinOpt.en : "");
      var skinTags = (!custom.skin || !custom.skin.en) && skinOpt && Array.isArray(skinOpt.tags) ? skinOpt.tags : [];
      if (skinTags.indexOf("matte_skin") !== -1 || /\bmatte skin\b/i.test(skinText)) {
        addRule(
          "skin-matte",
          "Mat Cilt Uyumu",
          "Doğal mat cilt seçildiği için 'matte skin' negatifi otomatik pasifleştirildi.",
          ["matte skin"]
        );
      }
    }

    // 9. Sinematik gren uyumu
    if (mod.grade || (mod.camera && sel.cameraStyle === "cinematic")) {
      addRule(
        "cinematic-grain-active",
        "Sinematik / Film Doku Uyumu",
        "Renk/Film Grade veya Sinematik kamera seçili olduğu için 'cinematic film grain' negatifi otomatik pasifleştirildi.",
        ["cinematic film grain"]
      );
    }

    return {
      activeRules: activeRules,
      chipConflicts: chipConflicts
    };
  }

  global.RemixConflictGuard = {
    evaluate: evaluate
  };
})(window);

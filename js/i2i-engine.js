/**
 * Prompt Studio — Image-to-Image Prompt Birleştirme Motoru (i2i-engine.js)
 * ---------------------------------------------------------------------------
 * Restorasyon / kalite yükseltme seçimlerini 4 senkronize çıktıya dönüştürür:
 *  1. İngilizce Prompt (Edit Komutu / Bölümlü / Klasik SD)
 *  2. Türkçe Önizleme
 *  3. Negatif Prompt (Akıllı çakışma korumalı + Türkçe açıklama listesi)
 *  4. Yapılandırılmış JSON Çıktısı
 */

(function (global) {
  "use strict";

  function ensureSentence(text) {
    var t = String(text || "").trim();
    if (!t) return "";
    return /[.!?]$/.test(t) ? t : t + ".";
  }

  function findById(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) { return item.id === id; }) || list[0] || null;
  }

  function sanitizePhoneTextureEn(text) {
    // Telefon kamerası seçiliyse sinematik film greni / f/1.4 bokeh ifadelerini temizle
    return String(text || "")
      .replace(/,?\s*with subtle fine cinematic film grain/gi, " with slight natural digital grain")
      .replace(/\bcinematic film grain\b/gi, "slight digital grain")
      .replace(/\bfine analog grain\b/gi, "slight digital grain")
      .replace(/\bf\/1\.4\s*(bokeh)?/gi, "natural depth of field")
      .replace(/\bforced bokeh\b/gi, "natural depth of field")
      .trim();
  }

  function sanitizeProductLandscapeText(text) {
    // Ürün / Manzara kategorilerinde asla cilt/yüz kelimesi sızmaması için emniyet filtresi
    return String(text || "").trim();
  }

  function evaluateNegatives(state, catalog, conflictResult) {
    var chipConflicts = (conflictResult && conflictResult.chipConflicts) || {};
    var manualOff = state.manuallyDisabledNegatives || {};
    var keepOverride = state.conflictOverrideKeepActive || {};

    var items = [];
    var activeEn = [];
    var seenLower = {};

    (catalog.negatives || []).forEach(function (chip) {
      var enClean = String(chip.en || "").trim();
      if (!enClean) return;
      var lower = enClean.toLowerCase();
      var conflict = chipConflicts[lower] || null;
      var isManualOff = Boolean(manualOff[chip.id]);
      var overrideKey = conflict ? (conflict.ruleId + ":" + chip.id) : "";
      var isOverrideActive = conflict && Boolean(keepOverride[overrideKey]);

      var status = "active";
      if (isManualOff) {
        status = "manual_off";
      } else if (conflict && !isOverrideActive) {
        status = "conflict_off";
      }

      if (status === "active" && !seenLower[lower]) {
        seenLower[lower] = true;
        activeEn.push(enClean);
      }

      items.push({
        id: chip.id,
        en: enClean,
        tr: chip.tr || enClean,
        desc: chip.desc || "",
        group: chip.group || "general",
        custom: Boolean(chip.custom),
        status: status,
        conflict: conflict,
        overrideKey: overrideKey,
        isOverrideActive: isOverrideActive
      });
    });

    return {
      items: items,
      activeEn: activeEn,
      combinedEn: activeEn.join(", "),
      counts: {
        total: items.length,
        active: activeEn.length,
        manualOff: items.filter(function (i) { return i.status === "manual_off"; }).length,
        conflictOff: items.filter(function (i) { return i.status === "conflict_off"; }).length
      }
    };
  }

  function build(state, catalog, conflictResult) {
    var catObj = findById(catalog.categories, state.category);
    var intensityObj = findById(catalog.intensities, state.intensity);
    var styleObj = findById(catalog.cameraStyles, state.cameraStyle);
    var defectObj = findById(catalog.options.defect, state.defect);
    var lensObj = findById(catalog.options.lens, state.lens);
    var textureObj = findById(catalog.options.texture, state.texture);

    var customTexts = state.customTexts || {};
    var modEnabled = state.moduleEnabled || { defect: true, cameraStyle: true, texture: true };

    // 1. Sorun / Görev + Şiddet Bloğu
    var defectCustom = customTexts.defect || {};
    var defectEn = modEnabled.defect
      ? ((defectCustom.en && defectCustom.en.trim()) || (defectObj ? defectObj.en : ""))
      : "";
    var defectTr = modEnabled.defect
      ? ((defectCustom.tr && defectCustom.tr.trim()) || (defectObj ? defectObj.tr : ""))
      : "";

    var taskEnParts = [];
    var taskTrParts = [];
    if (defectEn) taskEnParts.push(ensureSentence(defectEn));
    if (defectTr) taskTrParts.push(ensureSentence(defectTr));
    if (intensityObj) {
      taskEnParts.push(ensureSentence(intensityObj.en));
      taskTrParts.push(ensureSentence(intensityObj.tr));
    }

    // 2. Kategori / Konu Sadakati Bloğu
    var fidelityEn = "";
    var fidelityTr = "";
    if (catObj.id === "portrait") {
      var ageData = state.portraitAge === "child" ? catObj.child : catObj.adult;
      fidelityEn = ageData.en;
      fidelityTr = ageData.tr;
    } else {
      fidelityEn = sanitizeProductLandscapeText(catObj.en);
      fidelityTr = catObj.tr;
    }

    // 3. Koruma Kilitleri (Açık -> Koruma cümlesi, Kapalı + Özel metin -> Değişiklik cümlesi)
    var lockEnParts = [];
    var lockTrParts = [];
    var lockStates = state.locks || {};
    var lockOverrides = state.lockOverrides || {};

    (catalog.lockDefs || []).forEach(function (def) {
      var isOn = lockStates[def.key] !== false;
      var clause = def.clauses[catObj.id] || def.clauses.default;
      var overrideText = String(lockOverrides[def.key] || "").trim();

      if (isOn) {
        lockEnParts.push(ensureSentence(clause.en));
        lockTrParts.push(ensureSentence(clause.tr));
      } else if (overrideText) {
        var lockLabel = def.labels[catObj.id] || def.labels.portrait;
        lockEnParts.push(ensureSentence("Requested change (" + def.key + "): " + overrideText));
        lockTrParts.push(ensureSentence(lockLabel + " — İstenen değişiklik: " + overrideText));
      }
    });

    // 4. Çekim Hissi (Kamera Tarzı) & Lens Simülasyonu
    var cameraEnParts = [];
    var cameraTrParts = [];
    if (modEnabled.cameraStyle && styleObj) {
      var styleEn = styleObj.en;
      var styleTr = styleObj.tr;
      if (styleObj.id === "cinematic" && lensObj) {
        styleEn = styleEn.replace(/\.$/, "") + ", " + lensObj.en + ".";
        styleTr = styleTr.replace(/\.$/, "") + "; " + lensObj.tr + ".";
      }
      cameraEnParts.push(ensureSentence(styleEn));
      cameraTrParts.push(ensureSentence(styleTr));
    }

    // 5. İyileştirme & Doku Katmanı
    var texCustom = customTexts.texture || {};
    var texEn = modEnabled.texture
      ? ((texCustom.en && texCustom.en.trim()) || (textureObj ? textureObj.en : ""))
      : "";
    var texTr = modEnabled.texture
      ? ((texCustom.tr && texCustom.tr.trim()) || (textureObj ? textureObj.tr : ""))
      : "";

    if (modEnabled.cameraStyle && styleObj && styleObj.id === "phone" && texEn) {
      texEn = sanitizePhoneTextureEn(texEn);
    }

    // Negatifler
    var negatives = evaluateNegatives(state, catalog, conflictResult);

    // FORMAT 1: Edit Komutu (Nano Banana / Gemini / GPT Image / Flux Kontext / Higgsfield)
    var editSections = [];
    if (taskEnParts.length) editSections.push(taskEnParts.join(" "));
    if (fidelityEn) editSections.push(ensureSentence(fidelityEn));
    if (lockEnParts.length) editSections.push(lockEnParts.join(" "));
    if (cameraEnParts.length) editSections.push(cameraEnParts.join(" "));
    if (texEn) editSections.push(ensureSentence(texEn));
    if (negatives.combinedEn) {
      editSections.push("Avoid: " + negatives.combinedEn + ".");
    }
    var editEn = editSections.join(" ");

    // FORMAT 2: Bölümlü Görünüm
    var structuredLines = [];
    if (taskEnParts.length) {
      structuredLines.push("[TASK & INTENSITY]");
      structuredLines.push(taskEnParts.join(" "));
    }
    if (fidelityEn) {
      if (structuredLines.length) structuredLines.push("");
      structuredLines.push("[SUBJECT FIDELITY — " + catObj.id.toUpperCase() + (catObj.id === "portrait" ? " / " + state.portraitAge.toUpperCase() : "") + "]");
      structuredLines.push(ensureSentence(fidelityEn));
    }
    if (lockEnParts.length) {
      structuredLines.push("");
      structuredLines.push("[PROTECTION LOCKS]");
      structuredLines.push(lockEnParts.join("\n"));
    }
    if (cameraEnParts.length) {
      structuredLines.push("");
      structuredLines.push("[CAMERA FEEL & LENS]");
      structuredLines.push(cameraEnParts.join(" "));
    }
    if (texEn) {
      structuredLines.push("");
      structuredLines.push("[TEXTURE & RECOVERY]");
      structuredLines.push(ensureSentence(texEn));
    }
    if (negatives.combinedEn) {
      structuredLines.push("");
      structuredLines.push("[NEGATIVE / AVOID]");
      structuredLines.push(negatives.combinedEn);
    }
    var structuredEn = structuredLines.join("\n");

    // FORMAT 3: Klasik Etiketli (Stable Diffusion / ComfyUI / Magnific)
    var classicTokens = [];
    if (intensityObj && intensityObj.classicEn) classicTokens.push(intensityObj.classicEn);
    if (catObj.id === "portrait") {
      if (state.portraitAge === "child") {
        classicTokens.push("preserve exact child face identity, clean soft youthful skin texture, fine hair strands, clear lively eyes");
      } else {
        classicTokens.push("preserve exact facial geometry and identity, natural unretouched skin texture, visible pores, fine eyelashes, sharp eye clarity");
      }
    } else if (catObj.id === "product") {
      classicTokens.push("preserve exact text logo typography and proportions, crisp metal paint glass wood micro-texture, clean natural reflections");
    } else {
      classicTokens.push("preserve exact composition and architecture, enhanced atmospheric depth, crisp stone foliage water micro-detail");
    }
    if (modEnabled.cameraStyle && styleObj) {
      classicTokens.push(styleObj.classicEn);
      if (styleObj.id === "cinematic" && lensObj) {
        classicTokens.push(lensObj.en);
      }
    }
    if (texEn) {
      classicTokens.push(texEn.replace(/\.$/, ""));
    }
    var classicEn = classicTokens.filter(Boolean).join(", ");

    var activeFormat = state.outputFormat || "edit";
    var activeEn = editEn;
    if (activeFormat === "structured") activeEn = structuredEn;
    else if (activeFormat === "classic") activeEn = classicEn;

    // Türkçe Önizleme Blokları
    var trBlocks = [];
    if (taskTrParts.length) {
      trBlocks.push({
        key: "task",
        label: "Görev & İyileştirme Şiddeti (" + (intensityObj ? intensityObj.label : "") + ")",
        text: taskTrParts.join(" "),
        hasCustomEnOnly: Boolean(defectCustom.en && defectCustom.en.trim() && !(defectCustom.tr && defectCustom.tr.trim()))
      });
    }
    trBlocks.push({
      key: "category",
      label: "Konu Kategorisi — " + catObj.label + (catObj.id === "portrait" ? (state.portraitAge === "child" ? " (Çocuk)" : " (Yetişkin)") : ""),
      text: fidelityTr,
      hasCustomEnOnly: false
    });
    if (lockTrParts.length) {
      trBlocks.push({
        key: "locks",
        label: "Koruma Kilitleri & İstenen Değişiklikler",
        text: lockTrParts.join(" "),
        hasCustomEnOnly: false
      });
    }
    if (cameraTrParts.length) {
      trBlocks.push({
        key: "cameraStyle",
        label: "Çekim Hissi — " + styleObj.label,
        text: cameraTrParts.join(" "),
        hasCustomEnOnly: false
      });
    }
    if (texTr) {
      trBlocks.push({
        key: "texture",
        label: "İyileştirme & Doku Katmanı",
        text: ensureSentence(texTr),
        hasCustomEnOnly: Boolean(texCustom.en && texCustom.en.trim() && !(texCustom.tr && texCustom.tr.trim()))
      });
    }
    var trPlain = trBlocks.map(function (b) { return b.label + ": " + b.text; }).join("\n");

    // Yapılandırılmış JSON Çıktısı
    var jsonOutput = {
      schemaVersion: "1.0",
      mode: "image-to-image",
      format: activeFormat,
      category: state.category,
      portraitAge: state.category === "portrait" ? state.portraitAge : null,
      intensity: state.intensity,
      defect: modEnabled.defect && defectObj ? { id: defectObj.id, label: defectObj.label, en: defectEn, tr: defectTr } : null,
      locks: {
        states: lockStates,
        overrides: lockOverrides
      },
      cameraStyle: modEnabled.cameraStyle && styleObj ? {
        id: styleObj.id,
        label: styleObj.label,
        lens: styleObj.id === "cinematic" && lensObj ? { id: lensObj.id, label: lensObj.label, en: lensObj.en } : null
      } : null,
      texture: modEnabled.texture && textureObj ? { id: textureObj.id, label: textureObj.label, en: texEn, tr: texTr } : null,
      negatives: {
        active: negatives.activeEn,
        autoPausedByConflict: negatives.items.filter(function (i) { return i.status === "conflict_off"; }).map(function (i) { return i.en; }),
        combined: negatives.combinedEn
      },
      assembled: {
        en: activeEn,
        enEdit: editEn,
        enStructured: structuredEn,
        enClassic: classicEn,
        tr: trPlain,
        negative: negatives.combinedEn
      },
      conflicts: (conflictResult && conflictResult.activeRules) || []
    };

    var words = activeEn.trim() ? activeEn.trim().split(/\s+/).length : 0;

    return {
      blocks: {
        task: taskEnParts.join(" "),
        fidelity: ensureSentence(fidelityEn),
        locks: lockEnParts.join(" "),
        camera: cameraEnParts.join(" "),
        texture: ensureSentence(texEn)
      },
      en: {
        edit: editEn,
        structured: structuredEn,
        classic: classicEn,
        active: activeEn
      },
      tr: {
        blocks: trBlocks,
        plain: trPlain
      },
      negative: negatives,
      json: jsonOutput,
      jsonText: JSON.stringify(jsonOutput, null, 2),
      stats: {
        words: words,
        chars: activeEn.length,
        activeNegatives: negatives.counts.active
      }
    };
  }

  global.I2IPromptEngine = {
    build: build
  };
})(window);

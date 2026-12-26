/**
 * Prompt Studio — Prompt Birleştirme Motoru (prompt-engine.js)
 * ---------------------------------------------------------------------------
 * Seçili modüllerden 4 senkronize çıktıyı üretir:
 *  1. İngilizce Prompt (Standart / Bölümlü / Midjourney)
 *  2. Türkçe Önizleme (Kontrol amaçlı blok listesi ve düz metin)
 *  3. Negatif Prompt (Çakışma korumalı temiz liste + Türkçe açıklamalar)
 *  4. Yapılandırılmış JSON Çıktısı
 */

(function (global) {
  "use strict";

  var CAMERA_FIELDS = ["framing", "lens", "aperture", "angle", "distance", "motion"];

  var BLOCK_META = {
    camera: { labelEn: "Composition & Camera", labelTr: "Kompozisyon & Kamera", section: "technical" },
    lighting: { labelEn: "Lighting & Backdrop", labelTr: "Işık & Arka Plan", section: "technical" },
    skin: { labelEn: "Skin Texture", labelTr: "Cilt Katmanı", section: "technical" },
    grade: { labelEn: "Color & Grade", labelTr: "Renk & Doku", section: "technical" },
    placement: { labelEn: "Framing & Placement", labelTr: "Kadraj İçi Yerleşim", section: "subject" },
    expression: { labelEn: "Expression & Gaze", labelTr: "İfade & Bakış", section: "subject" },
    handPose: { labelEn: "Hand & Pose", labelTr: "El & Poz Etkileşimi", section: "subject" },
    hairFace: { labelEn: "Hair, Beard & Face", labelTr: "Saç, Sakal & Yüz Karakteri", section: "subject" },
    outfit: { labelEn: "Outfit", labelTr: "Kıyafet", section: "subject" }
  };

  // Doğal fotoğrafik akış sırası (Standart ve Midjourney paragrafları için)
  var FLOW_ORDER = [
    "camera",
    "placement",
    "expression",
    "handPose",
    "hairFace",
    "outfit",
    "lighting",
    "skin",
    "grade"
  ];

  // Bölümlü görünüm sırası (Sabit Teknik / Değişken Özne ayrımı)
  var TECHNICAL_ORDER = ["camera", "lighting", "skin", "grade"];
  var SUBJECT_ORDER = ["placement", "expression", "handPose", "hairFace", "outfit"];

  function ensureSentence(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed) return "";
    if (/[.!?]$/.test(trimmed)) return trimmed;
    return trimmed + ".";
  }

  function findOption(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) {
      return item.id === id;
    }) || list[0] || null;
  }

  function buildCameraBlock(state, catalog) {
    var enParts = [];
    var trParts = [];
    var selectedMap = {};

    CAMERA_FIELDS.forEach(function (fieldKey) {
      var opt = findOption(catalog.options[fieldKey], state.selections[fieldKey]);
      if (opt) {
        enParts.push(opt.en);
        trParts.push(opt.tr || opt.label);
        selectedMap[fieldKey] = {
          id: opt.id,
          label: opt.label,
          en: opt.en,
          tr: opt.tr || opt.label,
          fStop: typeof opt.fStop === "number" ? opt.fStop : undefined
        };
      }
    });

    var customNote = (state.customCameraNote || "").trim();
    if (customNote) {
      enParts.push(customNote);
    }

    return {
      key: "camera",
      enabled: Boolean(state.moduleEnabled.camera),
      en: enParts.length ? ensureSentence(enParts.join(", ")) : "",
      tr: trParts.length ? ensureSentence(trParts.join(", ")) : "",
      hasCustomEnOnly: Boolean(customNote),
      selected: selectedMap
    };
  }

  function buildModuleBlock(state, catalog, key) {
    var opt = findOption(catalog.options[key], state.selections[key]);
    var custom = state.customTexts && state.customTexts[key];
    var customEn = custom && typeof custom.en === "string" ? custom.en.trim() : "";
    var customTr = custom && typeof custom.tr === "string" ? custom.tr.trim() : "";

    var enText = customEn || (opt ? opt.en : "");
    var trText = customTr || (opt ? (opt.tr || opt.label) : "");
    var hasCustomEnOnly = Boolean(customEn && !customTr);

    return {
      key: key,
      enabled: Boolean(state.moduleEnabled[key]),
      en: ensureSentence(enText),
      tr: ensureSentence(trText),
      isCustomized: Boolean(customEn || customTr),
      hasCustomEnOnly: hasCustomEnOnly,
      selectedId: opt ? opt.id : null,
      selectedLabel: opt ? opt.label : ""
    };
  }

  function evaluateNegatives(state, catalog, conflictResult) {
    var chipConflicts = (conflictResult && conflictResult.chipConflicts) || {};
    var manualOff = state.manuallyDisabledNegatives || {};
    var keepOverride = state.conflictOverrideKeepActive || {};

    var items = [];
    var activeEn = [];
    var seenActiveLower = {};

    function pushList(list, group) {
      (list || []).forEach(function (chip) {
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

        if (status === "active" && !seenActiveLower[lower]) {
          seenActiveLower[lower] = true;
          activeEn.push(enClean);
        }

        items.push({
          id: chip.id,
          en: enClean,
          tr: chip.tr || enClean,
          desc: chip.desc || "",
          group: group,
          custom: Boolean(chip.custom),
          status: status,
          conflict: conflict,
          overrideKey: overrideKey,
          isOverrideActive: isOverrideActive
        });
      });
    }

    pushList(catalog.fixedNegatives, "fixed");
    pushList(catalog.subjectNegatives, "subject");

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
    var blocks = {
      camera: buildCameraBlock(state, catalog),
      lighting: buildModuleBlock(state, catalog, "lighting"),
      skin: buildModuleBlock(state, catalog, "skin"),
      grade: buildModuleBlock(state, catalog, "grade"),
      placement: buildModuleBlock(state, catalog, "placement"),
      expression: buildModuleBlock(state, catalog, "expression"),
      handPose: buildModuleBlock(state, catalog, "handPose"),
      hairFace: buildModuleBlock(state, catalog, "hairFace"),
      outfit: buildModuleBlock(state, catalog, "outfit")
    };

    var negatives = evaluateNegatives(state, catalog, conflictResult);

    // 1. İngilizce Çıktılar (Standart / Bölümlü / Midjourney)
    var standardParts = [];
    FLOW_ORDER.forEach(function (key) {
      if (blocks[key].enabled && blocks[key].en) {
        standardParts.push(blocks[key].en);
      }
    });
    var standardEn = standardParts.join(" ");

    var structuredLines = [];
    var techLines = TECHNICAL_ORDER
      .filter(function (k) { return blocks[k].enabled && blocks[k].en; })
      .map(function (k) { return BLOCK_META[k].labelEn + ": " + blocks[k].en; });
    if (techLines.length) {
      structuredLines.push("[FIXED TECHNICAL BASE]");
      structuredLines = structuredLines.concat(techLines);
    }

    var subLines = SUBJECT_ORDER
      .filter(function (k) { return blocks[k].enabled && blocks[k].en; })
      .map(function (k) { return BLOCK_META[k].labelEn + ": " + blocks[k].en; });
    if (subLines.length) {
      if (structuredLines.length) structuredLines.push("");
      structuredLines.push("[VARIABLE SUBJECT]");
      structuredLines = structuredLines.concat(subLines);
    }

    if (negatives.combinedEn) {
      if (structuredLines.length) structuredLines.push("");
      structuredLines.push("[NEGATIVE / AVOID]");
      structuredLines.push(negatives.combinedEn);
    }
    var structuredEn = structuredLines.join("\n");

    var mjParts = [standardEn];
    if (state.aspectRatio) {
      mjParts.push("--ar " + state.aspectRatio);
    }
    if (negatives.combinedEn) {
      mjParts.push("--no " + negatives.combinedEn);
    }
    var midjourneyEn = mjParts.filter(Boolean).join(" ");

    var activeFormat = state.outputFormat || "standard";
    var formattedEn = standardEn;
    if (activeFormat === "structured") {
      formattedEn = structuredEn;
    } else if (activeFormat === "midjourney") {
      formattedEn = midjourneyEn;
    }

    // 2. Türkçe Önizleme Blokları ve Düz Metin
    var trBlocks = [];
    FLOW_ORDER.forEach(function (key) {
      if (blocks[key].enabled && blocks[key].tr) {
        trBlocks.push({
          key: key,
          label: BLOCK_META[key].labelTr,
          section: BLOCK_META[key].section,
          text: blocks[key].tr,
          hasCustomEnOnly: blocks[key].hasCustomEnOnly
        });
      }
    });
    var trPlain = trBlocks.map(function (b) {
      return b.label + ": " + b.text;
    }).join("\n");

    // 3. Yapılandırılmış JSON Çıktısı
    var jsonOutput = {
      schemaVersion: "1.0",
      format: activeFormat,
      aspectRatio: activeFormat === "midjourney" ? (state.aspectRatio || null) : null,
      technical: {
        camera: blocks.camera.enabled ? {
          framing: blocks.camera.selected.framing,
          lens: blocks.camera.selected.lens,
          aperture: blocks.camera.selected.aperture,
          angle: blocks.camera.selected.angle,
          distance: blocks.camera.selected.distance,
          motion: blocks.camera.selected.motion,
          customNote: (state.customCameraNote || "").trim() || null,
          assembled: blocks.camera.en
        } : null,
        lighting: blocks.lighting.enabled ? { label: blocks.lighting.selectedLabel, en: blocks.lighting.en, tr: blocks.lighting.tr } : null,
        skin: blocks.skin.enabled ? { label: blocks.skin.selectedLabel, en: blocks.skin.en, tr: blocks.skin.tr } : null,
        grade: blocks.grade.enabled ? { label: blocks.grade.selectedLabel, en: blocks.grade.en, tr: blocks.grade.tr } : null
      },
      subject: {
        placement: blocks.placement.enabled ? { label: blocks.placement.selectedLabel, en: blocks.placement.en, tr: blocks.placement.tr } : null,
        expression: blocks.expression.enabled ? { label: blocks.expression.selectedLabel, en: blocks.expression.en, tr: blocks.expression.tr } : null,
        handPose: blocks.handPose.enabled ? { label: blocks.handPose.selectedLabel, en: blocks.handPose.en, tr: blocks.handPose.tr } : null,
        hairFace: blocks.hairFace.enabled ? { label: blocks.hairFace.selectedLabel, en: blocks.hairFace.en, tr: blocks.hairFace.tr } : null,
        outfit: blocks.outfit.enabled ? { label: blocks.outfit.selectedLabel, en: blocks.outfit.en, tr: blocks.outfit.tr } : null
      },
      negatives: {
        fixed: negatives.items.filter(function (i) { return i.group === "fixed" && i.status === "active"; }).map(function (i) { return i.en; }),
        subject: negatives.items.filter(function (i) { return i.group === "subject" && i.status === "active"; }).map(function (i) { return i.en; }),
        autoPausedByConflict: negatives.items.filter(function (i) { return i.status === "conflict_off"; }).map(function (i) { return i.en; }),
        combined: negatives.combinedEn
      },
      assembled: {
        en: formattedEn,
        enStandard: standardEn,
        enMidjourney: midjourneyEn,
        tr: trPlain,
        negative: negatives.combinedEn
      },
      conflicts: (conflictResult && conflictResult.activeRules) || []
    };

    var wordCount = formattedEn.trim() ? formattedEn.trim().split(/\s+/).length : 0;

    return {
      blocks: blocks,
      en: {
        standard: standardEn,
        structured: structuredEn,
        midjourney: midjourneyEn,
        active: formattedEn
      },
      tr: {
        blocks: trBlocks,
        plain: trPlain
      },
      negative: negatives,
      json: jsonOutput,
      jsonText: JSON.stringify(jsonOutput, null, 2),
      stats: {
        words: wordCount,
        chars: formattedEn.length,
        activeNegatives: negatives.counts.active
      }
    };
  }

  global.PromptEngine = {
    build: build,
    BLOCK_META: BLOCK_META,
    CAMERA_FIELDS: CAMERA_FIELDS,
    FLOW_ORDER: FLOW_ORDER
  };
})(window);

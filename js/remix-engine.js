/**
 * Prompt Studio — Remix Prompt Birleştirme Motoru (remix-engine.js)
 * ---------------------------------------------------------------------------
 * Referans fotoğraftaki kimliği (veya ana objeyi) koruyarak yalnızca açılan
 * modülleri yeniden tasarlayan Talimat Odaklı Edit/Remix promptu üretir.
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

  function getModuleText(customObj, opt, field) {
    if (customObj && typeof customObj[field] === "string" && customObj[field].trim()) {
      return customObj[field].trim();
    }
    return opt ? (opt[field] || "") : "";
  }

  function evaluateNegatives(state, remixCatalog, conflictResult) {
    var chipConflicts = (conflictResult && conflictResult.chipConflicts) || {};
    var manualOff = state.manuallyDisabledNegatives || {};
    var keepOverride = state.conflictOverrideKeepActive || {};

    var items = [];
    var activeEn = [];
    var seenLower = {};

    (remixCatalog.negatives || []).forEach(function (chip) {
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
        group: chip.group || "compositing",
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

  function build(state, remixCatalog, t2iCatalog, conflictResult) {
    var isObject = state.subjectLockType === "object";
    var mod = state.moduleEnabled || {};
    var sel = state.selections || {};
    var custom = state.customTexts || {};

    var trBlocks = [];
    var structuredSections = [];
    var editSentences = [];
    var compactParts = [];

    // 1. Sabit Kimlik / Obje Kilidi
    var lockEnParts = [];
    var lockTrParts = [];
    if (isObject) {
      lockEnParts.push("Strictly preserve the exact main object/product form, silhouette, brand logos, text labels, and authentic proportions from the reference image.");
      lockTrParts.push("Referans görseldeki ana objenin/ürünün formunu, siluetini, marka logolarını, yazılarını ve oranlarını birebir koru.");
      compactParts.push("keep exact product shape, logo and proportions");
    } else {
      if (state.keepFaceIdentity !== false) {
        lockEnParts.push("Strictly preserve the exact face, facial features, bone structure, and identity of the person from the reference image.");
        lockTrParts.push("Referans görseldeki kişinin yüz hatlarını, yapısını ve kimliğini birebir koru.");
        compactParts.push("keep exact face and identity from reference");
      }
      if (state.keepExpression) {
        lockEnParts.push("Keep the exact original facial expression and gaze direction unchanged.");
        lockTrParts.push("Orijinal yüz ifadesini ve bakış yönünü değiştirme.");
      }
      if (state.keepPose) {
        lockEnParts.push("Keep the exact original body pose, head angle, and posture unchanged.");
        lockTrParts.push("Orijinal vücut pozunu, baş açısını ve duruşunu değiştirme.");
      }
    }

    if (lockEnParts.length) {
      editSentences.push(lockEnParts.join(" "));
      structuredSections.push("[IDENTITY LOCK]\n" + lockEnParts.join(" "));
      trBlocks.push({
        key: "lock",
        label: isObject ? "Ana Obje / Ürün Kilidi" : "Sabit Kimlik & Kilitler",
        text: lockTrParts.join(" "),
        hasCustomEnOnly: false
      });
    }

    // Kapalı kalan modülleri kısa koruma cümlesiyle belirt
    var preserveUnchangedEn = [];
    var preserveUnchangedTr = [];
    if (!mod.backdrop) {
      preserveUnchangedEn.push("original background");
      preserveUnchangedTr.push("orijinal arka planı");
    }
    if (!mod.lighting) {
      preserveUnchangedEn.push("original lighting");
      preserveUnchangedTr.push("orijinal ışığı");
    }
    if (!isObject && !mod.outfit) {
      preserveUnchangedEn.push("original clothing");
      preserveUnchangedTr.push("orijinal kıyafeti");
    }
    if (!isObject && !mod.skin) {
      preserveUnchangedEn.push("natural reference skin character");
      preserveUnchangedTr.push("doğal referans ten karakterini");
    }

    // 2. Arka Plan / Mekan (Açık ise)
    var backdropEn = "";
    if (mod.backdrop) {
      var bgOpt = findById(remixCatalog.options.backdrop, sel.backdrop);
      var bgCustom = custom.backdrop || {};
      var bgTextEn = getModuleText(bgCustom, bgOpt, "en");
      var bgTextTr = getModuleText(bgCustom, bgOpt, "tr");
      backdropEn = ensureSentence(bgTextEn) + " " + ensureSentence(remixCatalog.blendingClause.en);
      editSentences.push(backdropEn);
      compactParts.push("new background: " + bgTextEn.replace(/\.$/, ""));
      structuredSections.push("[BACKGROUND / SCENE]\n" + backdropEn);
      trBlocks.push({
        key: "backdrop",
        label: "Arka Plan / Mekan (Yeni)",
        text: ensureSentence(bgTextTr) + " " + ensureSentence(remixCatalog.blendingClause.tr),
        hasCustomEnOnly: Boolean(bgCustom.en && bgCustom.en.trim() && !(bgCustom.tr && bgCustom.tr.trim()))
      });
    }

    // 3. Işık & Atmosfer (Ortak T2I Kütüphanesi)
    var lightingEn = "";
    if (mod.lighting) {
      var lOpt = findById(t2iCatalog.options.lighting, sel.lighting);
      var lCustom = custom.lighting || {};
      lightingEn = ensureSentence("Relight the scene with: " + getModuleText(lCustom, lOpt, "en"));
      editSentences.push(lightingEn);
      compactParts.push("lighting: " + getModuleText(lCustom, lOpt, "en").replace(/\.$/, ""));
      structuredSections.push("[LIGHTING & ATMOSPHERE]\n" + ensureSentence(getModuleText(lCustom, lOpt, "en")));
      trBlocks.push({
        key: "lighting",
        label: "Işık & Atmosfer (Yeni)",
        text: ensureSentence(getModuleText(lCustom, lOpt, "tr")),
        hasCustomEnOnly: Boolean(lCustom.en && lCustom.en.trim() && !(lCustom.tr && lCustom.tr.trim()))
      });
    }

    // 4. Cilt Katmanı & Gerçekçilik (Sadece Yüz modunda)
    var skinEn = "";
    if (!isObject && mod.skin) {
      var skOpt = findById(t2iCatalog.options.skin, sel.skin);
      var skCustom = custom.skin || {};
      skinEn = ensureSentence("Skin texture: " + getModuleText(skCustom, skOpt, "en"));
      editSentences.push(skinEn);
      compactParts.push("skin: " + getModuleText(skCustom, skOpt, "en").replace(/\.$/, ""));
      structuredSections.push("[SKIN REALISM]\n" + ensureSentence(getModuleText(skCustom, skOpt, "en")));
      trBlocks.push({
        key: "skin",
        label: "Cilt Katmanı & Gerçekçilik (Yeni)",
        text: ensureSentence(getModuleText(skCustom, skOpt, "tr")),
        hasCustomEnOnly: Boolean(skCustom.en && skCustom.en.trim() && !(skCustom.tr && skCustom.tr.trim()))
      });
    }

    // 5. Kıyafet / Stil (Sadece Yüz modunda)
    var outfitEn = "";
    if (!isObject && mod.outfit) {
      var outOpt = findById(t2iCatalog.options.outfit, sel.outfit);
      var outCustom = custom.outfit || {};
      outfitEn = ensureSentence("Change the outfit to: " + getModuleText(outCustom, outOpt, "en"));
      editSentences.push(outfitEn);
      compactParts.push("outfit: " + getModuleText(outCustom, outOpt, "en").replace(/\.$/, ""));
      structuredSections.push("[OUTFIT / STYLE]\n" + ensureSentence(getModuleText(outCustom, outOpt, "en")));
      trBlocks.push({
        key: "outfit",
        label: "Kıyafet / Stil (Yeni)",
        text: ensureSentence(getModuleText(outCustom, outOpt, "tr")),
        hasCustomEnOnly: Boolean(outCustom.en && outCustom.en.trim() && !(outCustom.tr && outCustom.tr.trim()))
      });
    }

    // 6. İfade & Poz (Sadece Yüz modunda; kilitlere saygılı)
    var exprPoseEnParts = [];
    var exprPoseTrParts = [];
    if (!isObject && mod.expressionPose) {
      if (!state.keepExpression) {
        var exOpt = findById(t2iCatalog.options.expression, sel.expression);
        var exCustom = custom.expression || {};
        exprPoseEnParts.push("Expression: " + ensureSentence(getModuleText(exCustom, exOpt, "en")));
        exprPoseTrParts.push("İfade: " + ensureSentence(getModuleText(exCustom, exOpt, "tr")));
      }
      if (!state.keepPose) {
        var bpOpt = findById(remixCatalog.options.bodyPose, sel.bodyPose);
        var bpCustom = custom.bodyPose || {};
        exprPoseEnParts.push("Pose: " + ensureSentence(getModuleText(bpCustom, bpOpt, "en")));
        exprPoseTrParts.push("Poz: " + ensureSentence(getModuleText(bpCustom, bpOpt, "tr")));

        if (sel.handPose && sel.handPose !== "none") {
          var hpOpt = findById(t2iCatalog.options.handPose, sel.handPose);
          if (hpOpt) {
            exprPoseEnParts.push(ensureSentence(hpOpt.en));
            exprPoseTrParts.push(ensureSentence(hpOpt.tr || hpOpt.label));
          }
        }
      }
      if (exprPoseEnParts.length) {
        editSentences.push(exprPoseEnParts.join(" "));
        compactParts.push(exprPoseEnParts.join(" ").replace(/\.$/, ""));
        structuredSections.push("[EXPRESSION & POSE]\n" + exprPoseEnParts.join(" "));
        trBlocks.push({
          key: "expressionPose",
          label: "İfade & Poz (Yeni)",
          text: exprPoseTrParts.join(" "),
          hasCustomEnOnly: false
        });
      }
    }

    // 7. Kamera, Lens & Diyafram
    var cameraEn = "";
    if (mod.camera) {
      var camMode = findById(remixCatalog.cameraModes, sel.cameraStyle);
      var frOpt = findById(t2iCatalog.options.framing, sel.framing);
      var lnOpt = findById(t2iCatalog.options.lens, sel.lens);
      var apOpt = findById(t2iCatalog.options.aperture, sel.aperture);

      var camPartsEn = [];
      var camPartsTr = [];
      if (camMode.id === "phone") {
        camPartsEn.push(camMode.en);
        camPartsTr.push(camMode.tr);
      } else if (camMode.id === "custom-lens") {
        camPartsEn.push(camMode.en + " (" + lnOpt.en + ", " + apOpt.en + ")");
        camPartsTr.push(camMode.tr + " (" + lnOpt.tr + ", " + apOpt.tr + ")");
      } else {
        camPartsEn.push(camMode.en + ": " + frOpt.en + ", " + lnOpt.en + ", " + apOpt.en);
        camPartsTr.push(camMode.tr + ": " + frOpt.tr + ", " + lnOpt.tr + ", " + apOpt.tr);
      }
      cameraEn = ensureSentence(camPartsEn.join(" "));
      editSentences.push(cameraEn);
      compactParts.push(cameraEn.replace(/\.$/, ""));
      structuredSections.push("[CAMERA & LENS]\n" + cameraEn);
      trBlocks.push({
        key: "camera",
        label: "Kamera, Lens & Diyafram (Yeni)",
        text: ensureSentence(camPartsTr.join(" ")),
        hasCustomEnOnly: false
      });
    }

    // 8. Renk & Film Dokusu (Grade)
    var gradeEn = "";
    if (mod.grade) {
      var grOpt = findById(t2iCatalog.options.grade, sel.grade);
      var grCustom = custom.grade || {};
      gradeEn = ensureSentence("Color grade & texture: " + getModuleText(grCustom, grOpt, "en"));
      editSentences.push(gradeEn);
      compactParts.push("grade: " + getModuleText(grCustom, grOpt, "en").replace(/\.$/, ""));
      structuredSections.push("[COLOR GRADE]\n" + ensureSentence(getModuleText(grCustom, grOpt, "en")));
      trBlocks.push({
        key: "grade",
        label: "Renk & Film Dokusu (Yeni)",
        text: ensureSentence(getModuleText(grCustom, grOpt, "tr")),
        hasCustomEnOnly: Boolean(grCustom.en && grCustom.en.trim() && !(grCustom.tr && grCustom.tr.trim()))
      });
    }

    // Değiştirilmeyen modülleri referanstan koru cümlesi
    if (preserveUnchangedEn.length) {
      var keepLineEn = "Keep the " + preserveUnchangedEn.join(", ") + " faithful to the reference image.";
      var keepLineTr = "Değiştirilmeyen kısımları (" + preserveUnchangedTr.join(", ") + ") referans fotoğrafa sadık şekilde koru.";
      editSentences.push(keepLineEn);
      structuredSections.push("[UNCHANGED FROM REFERENCE]\n" + keepLineEn);
      trBlocks.push({
        key: "unchanged",
        label: "Referanstan Korunanlar",
        text: keepLineTr,
        hasCustomEnOnly: false
      });
    }

    var negatives = evaluateNegatives(state, remixCatalog, conflictResult);

    var remixEnParts = editSentences.slice();
    if (negatives.combinedEn) {
      remixEnParts.push("Avoid: " + negatives.combinedEn + ".");
    }
    var remixEn = remixEnParts.join(" ");

    var structuredLines = structuredSections.slice();
    if (negatives.combinedEn) {
      structuredLines.push("[NEGATIVE / AVOID]\n" + negatives.combinedEn);
    }
    var structuredEn = structuredLines.join("\n\n");

    var compactEn = compactParts.join(", ") + (negatives.combinedEn ? " | Avoid: " + negatives.combinedEn : "");

    var activeFormat = state.outputFormat || "remix";
    var activeEn = remixEn;
    if (activeFormat === "structured") activeEn = structuredEn;
    else if (activeFormat === "compact") activeEn = compactEn;

    var trPlain = trBlocks.map(function (b) { return b.label + ": " + b.text; }).join("\n");

    var jsonOutput = {
      schemaVersion: "1.0",
      mode: "remix",
      format: activeFormat,
      subjectLockType: state.subjectLockType,
      locks: {
        keepFaceIdentity: !isObject && state.keepFaceIdentity !== false,
        keepExpression: !isObject && Boolean(state.keepExpression),
        keepPose: !isObject && Boolean(state.keepPose),
        keepObjectForm: isObject
      },
      enabledModules: Object.keys(mod).filter(function (k) {
        if (isObject && (k === "skin" || k === "outfit" || k === "expressionPose")) return false;
        return Boolean(mod[k]);
      }),
      selections: sel,
      negatives: {
        active: negatives.activeEn,
        autoPausedByConflict: negatives.items.filter(function (i) { return i.status === "conflict_off"; }).map(function (i) { return i.en; }),
        combined: negatives.combinedEn
      },
      assembled: {
        en: activeEn,
        enRemix: remixEn,
        enStructured: structuredEn,
        enCompact: compactEn,
        tr: trPlain,
        negative: negatives.combinedEn
      },
      conflicts: (conflictResult && conflictResult.activeRules) || []
    };

    var words = activeEn.trim() ? activeEn.trim().split(/\s+/).length : 0;

    return {
      blocks: {
        backdrop: backdropEn,
        lighting: lightingEn,
        skin: skinEn,
        outfit: outfitEn,
        expressionPose: exprPoseEnParts.join(" "),
        camera: cameraEn,
        grade: gradeEn
      },
      en: {
        remix: remixEn,
        structured: structuredEn,
        compact: compactEn,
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

  global.RemixPromptEngine = {
    build: build
  };
})(window);

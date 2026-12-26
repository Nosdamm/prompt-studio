/**
 * Prompt Studio — Ana Uygulama Kontrolcüsü (app.js)
 * ---------------------------------------------------------------------------
 * Üç ana modu tek çatı altında yönetir:
 *  1. Text-to-Image (Sıfırdan Üretim) — mevcut uygulama birebir korunur.
 *  2. Image-to-Image (Görsel İyileştirme / Restorasyon)
 *  3. Düzenle / Yeniden Tasarla (Remix)
 */

(function () {
  "use strict";

  var BASE_DATA = window.PROMPT_BUILDER_DATA;
  var I2I_DATA = window.I2I_BUILDER_DATA;
  var REMIX_DATA = window.REMIX_BUILDER_DATA;
  var Storage = window.PromptStorage;
  var ConflictGuard = window.ConflictGuard;
  var I2IConflictGuard = window.I2IConflictGuard;
  var RemixConflictGuard = window.RemixConflictGuard;
  var PromptEngine = window.PromptEngine;
  var I2IPromptEngine = window.I2IPromptEngine;
  var RemixPromptEngine = window.RemixPromptEngine;

  var TECH_MODULE_DEFS = [
    { key: "lighting", title: "Işık & Arka Plan" },
    { key: "skin", title: "Cilt Katmanı (Genel Gerçekçilik)" },
    { key: "grade", title: "Renk & Doku (Grade)" }
  ];

  var SUBJECT_MODULE_DEFS = [
    { key: "placement", title: "Kadraj İçi Yerleşim" },
    { key: "expression", title: "İfade & Bakış" },
    {
      key: "handPose",
      title: "El & Poz Etkileşimi",
      badge: "Aç / Kapat",
      note: "Elin görünmesini istemediğin portrelerde tek tıkla bu modülü kapatabilirsin."
    },
    { key: "hairFace", title: "Saç, Sakal & Yüz Karakteri" },
    { key: "outfit", title: "Kıyafet" }
  ];

  var ALL_MODULE_LABELS = {
    framing: "Kadraj Türü",
    lens: "Lens (Odak Uzaklığı)",
    aperture: "Diyafram (f/)",
    angle: "Kamera Açısı",
    distance: "Çekim Mesafesi",
    motion: "Hareket / Enstantane",
    lighting: "Işık & Arka Plan",
    skin: "Cilt Katmanı",
    grade: "Renk & Doku (Grade)",
    placement: "Kadraj İçi Yerleşim",
    expression: "İfade & Bakış",
    handPose: "El & Poz Etkileşimi",
    hairFace: "Saç, Sakal & Yüz Karakteri",
    outfit: "Kıyafet",
    // I2I modülleri
    "i2i:defect": "Fotoğraftaki Mevcut Sorun",
    "i2i:lens": "Lens Simülasyonu (Image-to-Image)",
    "i2i:texture": "İyileştirme & Doku Katmanı",
    // Remix modülleri
    "remix:backdrop": "Arka Plan / Mekan (Remix)",
    "remix:bodyPose": "Vücut Duruşu / Poz (Remix)"
  };

  var T2I_OUTPUT_HINTS = {
    standard: "Nano Banana, Flux, Higgsfield, GPT Image ve Stable Diffusion için temiz tek blok.",
    structured: "Sabit Teknik Altyapı, Değişken Özne ve Negatif bloklarını ayrı başlıklarla gösterir.",
    midjourney: "Pozitif promptun sonuna en-boy oranı (--ar) ve aktif negatifleri (--no) otomatik ekler."
  };

  var I2I_OUTPUT_HINTS = {
    edit: "Nano Banana, Gemini, GPT Image, Flux Kontext ve Higgsfield için doğrudan düzenleme/restorasyon talimatı.",
    structured: "Görev, Konu Sadakati, Koruma Kilitleri, Kamera Hissi, Doku ve Negatif bloklarını ayrı başlıklarla gösterir.",
    classic: "Stable Diffusion, ComfyUI ve Magnific için virgülle ayrılmış klasik kalite/doku anahtar kelimeleri."
  };

  var I2I_GROUP_LABELS = {
    general: "Genel",
    portraitOnly: "Portre",
    childOnly: "Çocuk",
    styleGuard: "Stil"
  };

  var REMIX_OUTPUT_HINTS = {
    remix: "Nano Banana, Gemini, Higgsfield, Flux Kontext ve Seedream için doğrudan talimat odaklı Edit / Remix komutu.",
    structured: "Kimlik kilidi, arka plan, ışık, cilt, kıyafet, poz, kamera ve renk bloklarını ayrı başlıklarla gösterir.",
    compact: "Hızlı denemeler için kısa, yoğun ve net düzenleme direktifi."
  };

  var REMIX_GROUP_LABELS = {
    identity: "Kimlik",
    objectIdentity: "Obje",
    skinRealism: "Cilt",
    compositing: "Bütünleşme",
    keepGuard: "Koruma",
    styleGuard: "Stil"
  };

  var ICONS = {
    lock: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    unlock: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>',
    alert: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    info: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    image: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    user: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    box: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    landscape: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18L14 6l-4 7-3-4-4 11z"></path></svg>',
    phone: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    layers: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    remix: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>',
    chevronDown: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    chevronRight: '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>'
  };

  function resolveCategoryIcon(cat) {
    if (!cat) return ICONS.user;
    if (cat.id === "portrait" || cat.icon === "user" || cat.icon === "👤") return ICONS.user;
    if (cat.id === "product" || cat.id === "object" || cat.icon === "box" || cat.icon === "📦") return ICONS.box;
    if (cat.id === "landscape" || cat.id === "scene" || cat.icon === "landscape" || cat.icon === "🏞") return ICONS.landscape;
    return ICONS.image;
  }

  var activeMode = "t2i";

  // Text-to-Image durumları
  var state = null;
  var customOptions = {};
  var customNegatives = { fixed: [], subject: [] };
  var userTemplates = { technical: [], subject: [], full: [] };
  var openDrawers = {};
  var openNegCards = {};
  var currentTemplateTab = "full";
  var lastT2IBuilt = null;
  var lastT2IConflicts = { activeRules: [], chipConflicts: {} };

  // Image-to-Image durumları
  var i2iState = null;
  var i2iCustomOptions = {};
  var i2iCustomNegatives = [];
  var i2iUserTemplates = [];
  var i2iOpenDrawers = {};
  var lastI2IBuilt = null;
  var lastI2IConflicts = { activeRules: [], chipConflicts: {} };
  var refImagePreview = null; // { url, name, width, height, sizeLabel } — yalnızca tarayıcı belleğinde

  // Remix durumları
  var remixState = null;
  var remixCustomOptions = {};
  var remixCustomNegatives = [];
  var remixUserTemplates = [];
  var remixOpenDrawers = {};
  var lastRemixBuilt = null;
  var lastRemixConflicts = { activeRules: [], chipConflicts: {} };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultState() {
    var d = BASE_DATA.defaults;
    return {
      theme: "dark",
      activeTab: "en",
      outputFormat: "standard",
      aspectRatio: "4:5",
      showNegTrNotes: false,
      technicalLocked: false,
      moduleEnabled: deepClone(d.moduleEnabled),
      selections: deepClone(d.selections),
      customTexts: {},
      customCameraNote: "",
      manuallyDisabledNegatives: {},
      conflictOverrideKeepActive: {},
      activeTemplateNames: deepClone(d.activeTemplateNames)
    };
  }

  function createDefaultI2IState() {
    var d = I2I_DATA.defaults;
    return {
      activeTab: "en",
      outputFormat: d.outputFormat || "edit",
      showNegTrNotes: false,
      category: d.category,
      portraitAge: d.portraitAge,
      defect: d.defect,
      intensity: d.intensity,
      cameraStyle: d.cameraStyle,
      lens: d.lens,
      texture: d.texture,
      locks: deepClone(d.locks),
      lockOverrides: deepClone(d.lockOverrides),
      moduleEnabled: deepClone(d.moduleEnabled),
      customTexts: {},
      manuallyDisabledNegatives: {},
      conflictOverrideKeepActive: {},
      activeTemplateName: d.activeTemplateName
    };
  }

  function createDefaultRemixState() {
    var d = REMIX_DATA.defaults;
    return {
      activeTab: "en",
      outputFormat: d.outputFormat || "remix",
      showNegTrNotes: false,
      subjectLockType: d.subjectLockType,
      keepFaceIdentity: d.keepFaceIdentity,
      keepExpression: d.keepExpression,
      keepPose: d.keepPose,
      moduleEnabled: deepClone(d.moduleEnabled),
      selections: deepClone(d.selections),
      customTexts: {},
      manuallyDisabledNegatives: {},
      conflictOverrideKeepActive: {},
      activeTemplateName: d.activeTemplateName
    };
  }

  function loadInitialData() {
    activeMode = Storage.loadActiveMode();

    // T2I
    customOptions = Storage.loadCustomOptions();
    customNegatives = Storage.loadCustomNegatives();
    userTemplates = Storage.loadUserTemplates();

    var saved = Storage.loadState();
    var def = createDefaultState();
    if (saved && typeof saved === "object") {
      state = Object.assign(def, saved);
      state.moduleEnabled = Object.assign(deepClone(BASE_DATA.defaults.moduleEnabled), saved.moduleEnabled || {});
      state.selections = Object.assign(deepClone(BASE_DATA.defaults.selections), saved.selections || {});
      state.customTexts = saved.customTexts && typeof saved.customTexts === "object" ? saved.customTexts : {};
      state.manuallyDisabledNegatives = saved.manuallyDisabledNegatives && typeof saved.manuallyDisabledNegatives === "object" ? saved.manuallyDisabledNegatives : {};
      state.conflictOverrideKeepActive = saved.conflictOverrideKeepActive && typeof saved.conflictOverrideKeepActive === "object" ? saved.conflictOverrideKeepActive : {};
      state.activeTemplateNames = Object.assign(deepClone(BASE_DATA.defaults.activeTemplateNames), saved.activeTemplateNames || {});
    } else {
      state = def;
    }

    // I2I
    i2iCustomOptions = Storage.loadI2ICustomOptions();
    i2iCustomNegatives = Storage.loadI2ICustomNegatives();
    i2iUserTemplates = Storage.loadI2ITemplates();

    var savedI2I = Storage.loadI2IState();
    var defI2I = createDefaultI2IState();
    if (savedI2I && typeof savedI2I === "object") {
      i2iState = Object.assign(defI2I, savedI2I);
      i2iState.locks = Object.assign(deepClone(I2I_DATA.defaults.locks), savedI2I.locks || {});
      i2iState.lockOverrides = Object.assign(deepClone(I2I_DATA.defaults.lockOverrides), savedI2I.lockOverrides || {});
      i2iState.moduleEnabled = Object.assign(deepClone(I2I_DATA.defaults.moduleEnabled), savedI2I.moduleEnabled || {});
      i2iState.customTexts = savedI2I.customTexts && typeof savedI2I.customTexts === "object" ? savedI2I.customTexts : {};
      i2iState.manuallyDisabledNegatives = savedI2I.manuallyDisabledNegatives && typeof savedI2I.manuallyDisabledNegatives === "object" ? savedI2I.manuallyDisabledNegatives : {};
      i2iState.conflictOverrideKeepActive = savedI2I.conflictOverrideKeepActive && typeof savedI2I.conflictOverrideKeepActive === "object" ? savedI2I.conflictOverrideKeepActive : {};
    } else {
      i2iState = defI2I;
    }

    // Remix
    remixCustomOptions = Storage.loadRemixCustomOptions();
    remixCustomNegatives = Storage.loadRemixCustomNegatives();
    remixUserTemplates = Storage.loadRemixTemplates();

    var savedRemix = Storage.loadRemixState();
    var defRemix = createDefaultRemixState();
    if (savedRemix && typeof savedRemix === "object") {
      remixState = Object.assign(defRemix, savedRemix);
      remixState.moduleEnabled = Object.assign(deepClone(REMIX_DATA.defaults.moduleEnabled), savedRemix.moduleEnabled || {});
      remixState.selections = Object.assign(deepClone(REMIX_DATA.defaults.selections), savedRemix.selections || {});
      remixState.customTexts = savedRemix.customTexts && typeof savedRemix.customTexts === "object" ? savedRemix.customTexts : {};
      remixState.manuallyDisabledNegatives = savedRemix.manuallyDisabledNegatives && typeof savedRemix.manuallyDisabledNegatives === "object" ? savedRemix.manuallyDisabledNegatives : {};
      remixState.conflictOverrideKeepActive = savedRemix.conflictOverrideKeepActive && typeof savedRemix.conflictOverrideKeepActive === "object" ? savedRemix.conflictOverrideKeepActive : {};
    } else {
      remixState = defRemix;
    }
  }

  function getMergedCatalog() {
    var mergedOptions = {};
    Object.keys(BASE_DATA.options).forEach(function (key) {
      var baseList = BASE_DATA.options[key].slice();
      var extra = Array.isArray(customOptions[key]) ? customOptions[key] : [];
      mergedOptions[key] = baseList.concat(extra);
    });
    return {
      options: mergedOptions,
      fixedNegatives: BASE_DATA.fixedNegatives.concat(customNegatives.fixed || []),
      subjectNegatives: BASE_DATA.subjectNegatives.concat(customNegatives.subject || [])
    };
  }

  function getMergedI2ICatalog() {
    var mergedOptions = {};
    Object.keys(I2I_DATA.options).forEach(function (key) {
      var baseList = I2I_DATA.options[key].slice();
      var extra = Array.isArray(i2iCustomOptions[key]) ? i2iCustomOptions[key] : [];
      mergedOptions[key] = baseList.concat(extra);
    });
    return {
      categories: I2I_DATA.categories,
      intensities: I2I_DATA.intensities,
      cameraStyles: I2I_DATA.cameraStyles,
      lockDefs: I2I_DATA.lockDefs,
      options: mergedOptions,
      negatives: I2I_DATA.negatives.concat(i2iCustomNegatives || [])
    };
  }

  function getMergedRemixCatalog() {
    var mergedOptions = {};
    Object.keys(REMIX_DATA.options).forEach(function (key) {
      var baseList = REMIX_DATA.options[key].slice();
      var extra = Array.isArray(remixCustomOptions[key]) ? remixCustomOptions[key] : [];
      mergedOptions[key] = baseList.concat(extra);
    });
    return {
      cameraModes: REMIX_DATA.cameraModes,
      blendingClause: REMIX_DATA.blendingClause,
      options: mergedOptions,
      negatives: REMIX_DATA.negatives.concat(remixCustomNegatives || [])
    };
  }

  function persistAll() {
    Storage.saveActiveMode(activeMode);
    Storage.saveState(state);
    Storage.saveI2IState(i2iState);
    Storage.saveRemixState(remixState);
  }

  function showToast(message, type) {
    var container = document.getElementById("toast-container");
    if (!container) return;
    var el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyTextToClipboard(text, btn) {
    function markCopied() {
      if (!btn) return;
      var label = btn.querySelector(".copy-label");
      var original = label ? label.textContent : "Kopyala";
      btn.classList.add("copied");
      if (label) label.textContent = "Kopyalandı";
      setTimeout(function () {
        btn.classList.remove("copied");
        if (label) label.textContent = original;
      }, 1600);
      showToast("Panoya kopyalandı.", "success");
    }

    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        markCopied();
      } catch (err) {
        showToast("Otomatik kopyalama başarısız. Metni seçip Ctrl/Cmd+C ile kopyalayabilirsin.", "warning");
      }
      document.body.removeChild(ta);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function findOption(list, id) {
    if (!Array.isArray(list)) return null;
    return list.find(function (item) { return item.id === id; }) || list[0] || null;
  }

  function getActiveBuilt() {
    if (activeMode === "i2i") return lastI2IBuilt;
    if (activeMode === "remix") return lastRemixBuilt;
    return lastT2IBuilt;
  }

  function getActiveConflicts() {
    if (activeMode === "i2i") return lastI2IConflicts;
    if (activeMode === "remix") return lastRemixConflicts;
    return lastT2IConflicts;
  }

  function getActiveUiState() {
    if (activeMode === "i2i") return i2iState;
    if (activeMode === "remix") return remixState;
    return state;
  }

  /* ==========================================================================
     MOD 1: Text-to-Image Render (Mevcut yapı birebir korunur)
     ========================================================================== */

  function renderCameraCard(catalog, isLocked) {
    var enabled = Boolean(state.moduleEnabled.camera);
    var card = document.createElement("div");
    card.className = "module-card" + (enabled ? "" : " is-disabled");
    card.id = "card-camera";

    var hasApertureConflict = lastT2IConflicts.activeRules.some(function (r) {
      return r.id === "aperture-shallow";
    });

    var fieldsHtml = BASE_DATA.cameraFields.map(function (f) {
      var list = catalog.options[f.key] || [];
      var selectedOpt = findOption(list, state.selections[f.key]);
      var conflictClass = (f.key === "aperture" && hasApertureConflict && enabled) ? " is-conflict" : "";
      var optionsHtml = list.map(function (opt) {
        var sel = opt.id === state.selections[f.key] ? " selected" : "";
        var suffix = opt.custom ? " (Özel)" : "";
        return '<option value="' + escapeHtml(opt.id) + '"' + sel + ">" + escapeHtml(opt.label + suffix) + "</option>";
      }).join("");

      return (
        '<div class="camera-field' + conflictClass + '">' +
          '<label for="sel-' + f.key + '">' +
            "<span>" + escapeHtml(f.label) + "</span>" +
          "</label>" +
          '<div class="select-row">' +
            '<select class="select-control" id="sel-' + f.key + '" data-select-key="' + f.key + '"' + ((isLocked || !enabled) ? " disabled" : "") + ">" +
              optionsHtml +
            "</select>" +
            '<button type="button" class="btn-add-inline" data-add-option="' + f.key + '" title="' + escapeHtml(f.label) + ' listesine yeni seçenek ekle"' + (isLocked ? " disabled" : "") + ">+</button>" +
          "</div>" +
          '<div class="sub-hint">' + escapeHtml(selectedOpt ? selectedOpt.desc : "") + "</div>" +
        "</div>"
      );
    }).join("");

    card.innerHTML =
      '<div class="module-head">' +
        '<div class="module-head-left">' +
          '<h3 class="module-title">Kompozisyon &amp; Kamera</h3>' +
          ((state.customCameraNote && state.customCameraNote.trim()) ? '<span class="module-badge-custom">Ek Notlu</span>' : "") +
        "</div>" +
        '<div class="module-head-right">' +
          '<label class="switch" title="Bu modülü aç/kapat">' +
            '<input type="checkbox" data-toggle-module="camera"' + (enabled ? " checked" : "") + (isLocked ? " disabled" : "") + " />" +
            '<span class="switch-track"></span>' +
            '<span class="switch-text">' + (enabled ? "Açık" : "Kapalı") + "</span>" +
          "</label>" +
        "</div>" +
      "</div>" +
      '<div class="camera-grid">' + fieldsHtml + "</div>" +
      '<div class="camera-note-row">' +
        '<label for="input-camera-note">Ek Kamera Notu (İsteğe Bağlı İngilizce)</label>' +
        '<input type="text" class="input-control" id="input-camera-note" placeholder="Örn: handheld slight grain feel, 1/250s shutter..." value="' + escapeHtml(state.customCameraNote || "") + '"' + ((isLocked || !enabled) ? " disabled" : "") + " />" +
      "</div>";

    return card;
  }

  function renderModuleCard(def, catalog, isLocked) {
    var key = def.key;
    var enabled = Boolean(state.moduleEnabled[key]);
    var list = catalog.options[key] || [];
    var selectedOpt = findOption(list, state.selections[key]);
    var custom = state.customTexts[key] || {};
    var isCustomized = Boolean((custom.en && custom.en.trim()) || (custom.tr && custom.tr.trim()));
    var drawerOpen = Boolean(openDrawers[key]);

    var card = document.createElement("div");
    card.className = "module-card" + (enabled ? "" : " is-disabled") + (key === "handPose" ? " is-highlighted" : "");
    card.id = "card-" + key;

    var optionsHtml = list.map(function (opt) {
      var sel = opt.id === state.selections[key] ? " selected" : "";
      var suffix = opt.custom ? " (Özel)" : "";
      return '<option value="' + escapeHtml(opt.id) + '"' + sel + ">" + escapeHtml(opt.label + suffix) + "</option>";
    }).join("");

    var drawerHtml = "";
    if (drawerOpen) {
      var enVal = (custom.en && custom.en.trim()) ? custom.en : (selectedOpt ? selectedOpt.en : "");
      var trVal = (custom.tr && custom.tr.trim()) ? custom.tr : (selectedOpt ? selectedOpt.tr : "");
      drawerHtml =
        '<div class="custom-drawer">' +
          "<div>" +
            '<label for="custom-en-' + key + '"><span>İngilizce Metin (İnce Ayar)</span></label>' +
            '<textarea class="textarea-control" id="custom-en-' + key + '" data-custom-en="' + key + '"' + ((isLocked || !enabled) ? " disabled" : "") + ">" + escapeHtml(enVal) + "</textarea>" +
          "</div>" +
          "<div>" +
            '<label for="custom-tr-' + key + '"><span>Türkçe Önizleme Karşılığı</span></label>' +
            '<textarea class="textarea-control" id="custom-tr-' + key + '" data-custom-tr="' + key + '"' + ((isLocked || !enabled) ? " disabled" : "") + ">" + escapeHtml(trVal) + "</textarea>" +
          "</div>" +
          '<div class="drawer-actions">' +
            (isCustomized ? '<button type="button" class="btn btn-secondary btn-xs" data-revert-custom="' + key + '"' + (isLocked ? " disabled" : "") + ">Varsayılan Metne Dön</button>" : "") +
          "</div>" +
        "</div>";
    }

    card.innerHTML =
      '<div class="module-head">' +
        '<div class="module-head-left">' +
          '<h3 class="module-title">' + escapeHtml(def.title) + "</h3>" +
          (def.badge ? '<span class="badge-amber">' + escapeHtml(def.badge) + "</span>" : "") +
          (isCustomized ? '<span class="module-badge-custom">Düzenlendi</span>' : "") +
        "</div>" +
        '<div class="module-head-right">' +
          '<label class="switch" title="Bu modülü aç/kapat">' +
            '<input type="checkbox" data-toggle-module="' + key + '"' + (enabled ? " checked" : "") + (isLocked ? " disabled" : "") + " />" +
            '<span class="switch-track"></span>' +
            '<span class="switch-text">' + (enabled ? "Açık" : "Kapalı") + "</span>" +
          "</label>" +
        "</div>" +
      "</div>" +
      (def.note ? '<p class="module-inline-note">' + escapeHtml(def.note) + "</p>" : "") +
      '<div class="select-row">' +
        '<select class="select-control" id="sel-' + key + '" data-select-key="' + key + '"' + ((isLocked || !enabled) ? " disabled" : "") + ">" +
          optionsHtml +
        "</select>" +
        '<button type="button" class="btn-add-inline" data-add-option="' + key + '" title="' + escapeHtml(def.title) + ' listesine yeni seçenek ekle"' + (isLocked ? " disabled" : "") + ">+</button>" +
      "</div>" +
      '<div class="effect-hint">' +
        '<span class="hint-icon" aria-hidden="true">' + ICONS.info + "</span>" +
        "<span>" + escapeHtml(selectedOpt ? selectedOpt.desc : "") + "</span>" +
      "</div>" +
      '<button type="button" class="custom-drawer-toggle" data-toggle-drawer="' + key + '">' +
        (drawerOpen ? ICONS.chevronDown : ICONS.chevronRight) +
        "<span>İnce Ayar / Metni Düzenle</span>" +
      "</button>" +
      drawerHtml;

    return card;
  }

  function renderNegativesCard(group, title, subtitle, isLocked) {
    var items = lastT2IBuilt.negative.items.filter(function (i) { return i.group === group; });
    var activeCount = items.filter(function (i) { return i.status === "active"; }).length;
    var conflictCount = items.filter(function (i) { return i.status === "conflict_off"; }).length;
    var collapseKey = "t2i:" + group;
    var isExpanded = Boolean(openNegCards[collapseKey]);

    var card = document.createElement("div");
    card.className = "module-card neg-card-collapsible" + (isExpanded ? " is-expanded" : "");
    card.id = "card-neg-" + group;

    var chipsHtml = items.map(function (item) {
      var cls = "neg-chip";
      var statusBadge = "";
      var tooltipParts = [item.tr];
      if (item.desc) tooltipParts.push("— " + item.desc);

      if (item.status === "manual_off") {
        cls += " is-manual-off";
        tooltipParts.push("(Pasif — açmak için tıkla)");
      } else if (item.status === "conflict_off") {
        cls += " is-conflict-off";
        statusBadge = '<span class="chip-tag-status">Çakışma</span>';
        tooltipParts.push("Uyarı: " + item.conflict.message + " (Aktif tutmak için tıkla)");
      } else if (item.isOverrideActive) {
        cls += " is-conflict-override";
        statusBadge = '<span class="chip-tag-status">Zorlandı</span>';
        tooltipParts.push("Uyarı: Çakışmaya rağmen aktif tutuluyor.");
      }

      var removeBtn = item.custom
        ? '<span class="chip-remove" data-remove-neg="' + escapeHtml(item.id) + '" data-neg-group="' + group + '" title="Özel etiketi sil">×</span>'
        : "";

      return (
        '<button type="button" class="' + cls + '" data-chip-id="' + escapeHtml(item.id) + '" data-chip-status="' + item.status + '" data-override-key="' + escapeHtml(item.overrideKey || "") + '" title="' + escapeHtml(tooltipParts.join(" ")) + '"' + (isLocked ? " disabled" : "") + ">" +
          '<span class="chip-dot" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(item.en) + "</span>" +
          statusBadge +
          removeBtn +
        "</button>"
      );
    }).join("");

    card.innerHTML =
      '<div class="module-head">' +
        '<div class="module-head-left" style="flex-wrap:wrap;">' +
          '<h3 class="module-title">' + escapeHtml(title) + "</h3>" +
          '<span class="neg-card-summary">' + activeCount + " / " + items.length + " aktif</span>" +
          (conflictCount ? '<span class="neg-card-summary has-conflict">' + ICONS.alert + "<span>" + conflictCount + " çakışma</span></span>" : "") +
        "</div>" +
        '<div class="module-head-right">' +
          '<button type="button" class="collapse-toggle" data-toggle-neg-card="' + collapseKey + '" aria-expanded="' + String(isExpanded) + '">' +
            "<span>" + (isExpanded ? "Gizle" : "Düzenle") + "</span>" +
            '<span class="collapse-chevron">' + ICONS.chevronDown + "</span>" +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="neg-card-body"' + (isExpanded ? "" : " hidden") + ">" +
        '<div class="chips-toolbar">' +
          '<p class="module-inline-note" style="margin:0;">' + escapeHtml(subtitle) + "</p>" +
          '<div class="toolbar-btn-group">' +
            '<button type="button" class="btn btn-ghost btn-xs" data-neg-bulk="on" data-neg-group="' + group + '"' + (isLocked ? " disabled" : "") + ">Tümünü Aç</button>" +
            '<button type="button" class="btn btn-ghost btn-xs" data-neg-bulk="off" data-neg-group="' + group + '"' + (isLocked ? " disabled" : "") + ">Tümünü Kapat</button>" +
          "</div>" +
        "</div>" +
        '<div class="chips-grid">' + chipsHtml + "</div>" +
        '<form class="chip-add-form" data-add-neg-form="' + group + '">' +
          '<input type="text" class="input-control" name="en" placeholder="İngilizce etiket (örn: watermark)" required' + (isLocked ? " disabled" : "") + " />" +
          '<input type="text" class="input-control" name="tr" placeholder="Türkçe açıklama (örn: filigran)"' + (isLocked ? " disabled" : "") + " />" +
          '<button type="submit" class="btn btn-secondary btn-sm"' + (isLocked ? " disabled" : "") + ">+ Ekle</button>" +
        "</form>" +
      "</div>";

    return card;
  }

  function renderT2IEditor(catalog) {
    var techSection = document.getElementById("section-technical");
    var lockBtn = document.getElementById("btn-toggle-tech-lock");
    var lockIcon = document.getElementById("tech-lock-icon");
    var lockText = document.getElementById("tech-lock-text");
    var lockNotice = document.getElementById("tech-lock-notice");

    var isLocked = Boolean(state.technicalLocked);
    techSection.setAttribute("data-locked", String(isLocked));
    lockBtn.setAttribute("aria-pressed", String(isLocked));
    lockIcon.innerHTML = isLocked ? ICONS.lock : ICONS.unlock;
    lockText.textContent = isLocked ? "Kilitli" : "Açık";
    lockNotice.hidden = !isLocked;

    var techContainer = document.getElementById("technical-modules-container");
    techContainer.innerHTML = "";
    techContainer.appendChild(renderCameraCard(catalog, isLocked));
    TECH_MODULE_DEFS.forEach(function (def) {
      techContainer.appendChild(renderModuleCard(def, catalog, isLocked));
    });
    techContainer.appendChild(
      renderNegativesCard(
        "fixed",
        "Kaçın (Sabit Negatif)",
        "Etiketlere tıklayarak tek tıkla açıp kapatabilirsin. Üzerine gelince Türkçe açıklaması görünür.",
        isLocked
      )
    );

    var subContainer = document.getElementById("subject-modules-container");
    subContainer.innerHTML = "";
    SUBJECT_MODULE_DEFS.forEach(function (def) {
      subContainer.appendChild(renderModuleCard(def, catalog, false));
    });
    subContainer.appendChild(
      renderNegativesCard(
        "subject",
        "Özne Negatifi (Karaktere Özel)",
        "Örn: Gülümseyen bir portre istiyorsan 'smiling' etiketine tıklayıp kapatman yeterli.",
        false
      )
    );

    var summary = document.getElementById("active-combo-summary");
    if (summary) {
      var names = state.activeTemplateNames || {};
      summary.textContent = (names.technical || "Özel Teknik") + "  +  " + (names.subject || "Özel Özne");
    }
  }

  /* ==========================================================================
     MOD 2: Image-to-Image Render (Görsel İyileştirme / Restorasyon)
     ========================================================================== */

  function renderI2IEditor(i2iCatalog) {
    var root = document.getElementById("i2i-editor-root");
    if (!root) return;

    var catObj = findOption(i2iCatalog.categories, i2iState.category);
    var intensityObj = findOption(i2iCatalog.intensities, i2iState.intensity);
    var styleObj = findOption(i2iCatalog.cameraStyles, i2iState.cameraStyle);
    var defectObj = findOption(i2iCatalog.options.defect, i2iState.defect);
    var lensObj = findOption(i2iCatalog.options.lens, i2iState.lens);
    var textureObj = findOption(i2iCatalog.options.texture, i2iState.texture);

    // Hızlı Reçete Şeridi
    var quickHtml =
      '<div class="quick-strip">' +
        '<div class="quick-strip-meta">' +
          '<span class="quick-strip-label">Aktif Restorasyon Reçetesi</span>' +
          '<span class="quick-strip-active">' + escapeHtml(i2iState.activeTemplateName || "Özel Ayarlar") + "</span>" +
        "</div>" +
        '<div class="quick-strip-buttons">' +
          '<button type="button" class="pill-btn" data-i2i-open-templates>Hazır Reçeteler (Şablonlarım)</button>' +
          '<button type="button" class="pill-btn" id="btn-i2i-reset-inline">Varsayılana Dön</button>' +
        "</div>" +
      "</div>";

    // Referans Fotoğraf Önizleme Kartı (Sadece tarayıcı belleğinde, hiçbir yere yüklenmez)
    var refInnerHtml = "";
    if (refImagePreview && refImagePreview.url) {
      refInnerHtml =
        '<div class="ref-preview-card">' +
          '<img class="ref-preview-thumb" src="' + escapeHtml(refImagePreview.url) + '" alt="Referans fotoğraf önizleme" />' +
          '<div class="ref-preview-meta">' +
            '<div class="ref-preview-name">' + escapeHtml(refImagePreview.name) + "</div>" +
            '<div class="ref-preview-sub">' +
              (refImagePreview.width ? (refImagePreview.width + " × " + refImagePreview.height + " px • ") : "") +
              escapeHtml(refImagePreview.sizeLabel || "") +
            "</div>" +
            '<span class="ref-preview-badge">' + ICONS.lock + '<span>Sadece bilgisayarında — hiçbir yere yüklenmez</span></span>' +
          "</div>" +
          '<div class="ref-preview-actions">' +
            '<button type="button" class="btn btn-secondary btn-xs" id="btn-ref-change">Değiştir</button>' +
            '<button type="button" class="btn btn-danger-ghost btn-xs" id="btn-ref-clear">Kaldır</button>' +
          "</div>" +
        "</div>";
    } else {
      refInnerHtml =
        '<div class="ref-dropzone" id="i2i-ref-dropzone" role="button" tabindex="0">' +
          '<div class="ref-dropzone-info">' +
            '<div class="ref-dropzone-icon" aria-hidden="true">' + ICONS.image + "</div>" +
            "<div>" +
              "<strong>Referans Fotoğrafı Sürükle veya Seç (İsteğe Bağlı)</strong>" +
              "<span>Sadece kendi gözünle bakmak içindir; tarayıcıdan dışarı çıkmaz.</span>" +
            "</div>" +
          "</div>" +
          '<span class="btn btn-secondary btn-xs">Fotoğraf Seç</span>' +
        "</div>";
    }

    var refCardHtml =
      '<div class="module-card">' +
        refInnerHtml +
        '<input type="file" id="i2i-ref-file" accept="image/*" hidden />' +
      "</div>";

    // 1. Konu Kategorisi Seçici
    var catCardsHtml = i2iCatalog.categories.map(function (c) {
      var isActive = c.id === i2iState.category;
      return (
        '<button type="button" class="category-card' + (isActive ? " active" : "") + '" data-i2i-category="' + escapeHtml(c.id) + '" aria-pressed="' + String(isActive) + '">' +
          '<div class="category-card-top"><span class="cat-icon" aria-hidden="true">' + resolveCategoryIcon(c) + "</span><span>" + escapeHtml(c.label) + "</span></div>" +
          "<p>" + escapeHtml(c.desc) + "</p>" +
        "</button>"
      );
    }).join("");

    var ageBarHtml = "";
    if (i2iState.category === "portrait") {
      ageBarHtml =
        '<div class="age-subbar">' +
          '<span class="age-subbar-label"><strong>Portre Yaş Profili:</strong> Çocuk seçildiğinde yaşlanma çizgisi, sakal/tüy ve ağır leke ifadeleri eklenmez.</span>' +
          '<div class="format-pills" role="group" aria-label="Portre yaş profili">' +
            '<button type="button" class="format-pill' + (i2iState.portraitAge === "adult" ? " active" : "") + '" data-i2i-age="adult">Yetişkin</button>' +
            '<button type="button" class="format-pill' + (i2iState.portraitAge === "child" ? " active" : "") + '" data-i2i-age="child">Çocuk</button>' +
          "</div>" +
        "</div>";
    }

    // 2. Mevcut Sorun & İyileştirme Şiddeti
    var defectEnabled = i2iState.moduleEnabled.defect !== false;
    var defectCustom = i2iState.customTexts.defect || {};
    var defectIsCustom = Boolean((defectCustom.en && defectCustom.en.trim()) || (defectCustom.tr && defectCustom.tr.trim()));
    var defectDrawerOpen = Boolean(i2iOpenDrawers.defect);
    var defectOptsHtml = i2iCatalog.options.defect.map(function (o) {
      var sel = o.id === i2iState.defect ? " selected" : "";
      return '<option value="' + escapeHtml(o.id) + '"' + sel + ">" + escapeHtml(o.label + (o.custom ? " (Özel)" : "")) + "</option>";
    }).join("");

    var defectDrawerHtml = "";
    if (defectDrawerOpen) {
      defectDrawerHtml =
        '<div class="custom-drawer">' +
          '<div><label><span>İngilizce Metin (İnce Ayar)</span></label>' +
          '<textarea class="textarea-control" data-i2i-custom-en="defect"' + (!defectEnabled ? " disabled" : "") + ">" + escapeHtml((defectCustom.en && defectCustom.en.trim()) ? defectCustom.en : defectObj.en) + "</textarea></div>" +
          '<div><label><span>Türkçe Önizleme Karşılığı</span></label>' +
          '<textarea class="textarea-control" data-i2i-custom-tr="defect"' + (!defectEnabled ? " disabled" : "") + ">" + escapeHtml((defectCustom.tr && defectCustom.tr.trim()) ? defectCustom.tr : defectObj.tr) + "</textarea></div>" +
          '<div class="drawer-actions">' + (defectIsCustom ? '<button type="button" class="btn btn-secondary btn-xs" data-i2i-revert-custom="defect">Varsayılan Metne Dön</button>' : "") + "</div>" +
        "</div>";
    }

    var intensityHtml = i2iCatalog.intensities.map(function (it) {
      var isAct = it.id === i2iState.intensity;
      return (
        '<button type="button" class="intensity-pill' + (isAct ? " active" : "") + '" data-i2i-intensity="' + escapeHtml(it.id) + '" aria-pressed="' + String(isAct) + '">' +
          "<strong>" + escapeHtml(it.label) + "</strong>" +
          "<span>" + escapeHtml(it.id === "light" ? "Sadece Temizle" : it.id === "balanced" ? "Doğal 4K" : "Ağır Kurtarma") + "</span>" +
        "</button>"
      );
    }).join("");

    // 3. Koruma Kilitleri (4 Akıllı Kilit)
    var locksHtml = i2iCatalog.lockDefs.map(function (def) {
      var isOn = i2iState.locks[def.key] !== false;
      var label = def.labels[catObj.id] || def.labels.portrait;
      var overrideVal = (i2iState.lockOverrides && i2iState.lockOverrides[def.key]) || "";
      var overrideBox = !isOn
        ? '<div class="lock-override-wrap">' +
            '<label for="i2i-lock-ov-' + def.key + '">İsteğe bağlı değişiklik tarifi (İngilizce):</label>' +
            '<input type="text" class="input-control" id="i2i-lock-ov-' + def.key + '" data-i2i-lock-override="' + def.key + '" placeholder="' + escapeHtml(def.placeholder) + '" value="' + escapeHtml(overrideVal) + '" />' +
          "</div>"
        : "";

      return (
        '<div class="lock-card-item ' + (isOn ? "is-locked-on" : "is-locked-off") + '">' +
          '<div class="lock-card-head">' +
            '<span class="lock-card-title">' + (isOn ? ICONS.lock : ICONS.unlock) + "<span>" + escapeHtml(label) + "</span></span>" +
            '<label class="switch">' +
              '<input type="checkbox" data-i2i-lock="' + def.key + '"' + (isOn ? " checked" : "") + " />" +
              '<span class="switch-track"></span>' +
            "</label>" +
          "</div>" +
          '<p class="lock-card-desc">' + escapeHtml(isOn ? "Koruma aktif — orijinal korunur." : def.desc) + "</p>" +
          overrideBox +
        "</div>"
      );
    }).join("");

    // 4. Çekim Hissi (Kamera Tarzı) & Lens Simülasyonu
    var styleEnabled = i2iState.moduleEnabled.cameraStyle !== false;
    var styleCardsHtml = i2iCatalog.cameraStyles.map(function (st) {
      var isAct = st.id === i2iState.cameraStyle;
      return (
        '<button type="button" class="style-card' + (isAct ? " active" : "") + '" data-i2i-style="' + escapeHtml(st.id) + '"' + (!styleEnabled ? " disabled" : "") + ">" +
          '<span class="style-radio-dot" aria-hidden="true"></span>' +
          '<div class="style-card-body">' +
            "<strong>" + escapeHtml(st.label) + "</strong>" +
            "<p>" + escapeHtml(st.desc) + "</p>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    var lensRowHtml = "";
    if (styleEnabled && styleObj && styleObj.showLens) {
      var lensOptsHtml = i2iCatalog.options.lens.map(function (l) {
        var sel = l.id === i2iState.lens ? " selected" : "";
        return '<option value="' + escapeHtml(l.id) + '"' + sel + ">" + escapeHtml(l.label + (l.custom ? " (Özel)" : "")) + "</option>";
      }).join("");
      lensRowHtml =
        '<div class="lens-subrow">' +
          '<label for="sel-i2i-lens">Lens Simülasyonu (Kategoriye göre otomatik uyarlanır)</label>' +
          '<div class="select-row">' +
            '<select class="select-control" id="sel-i2i-lens" data-i2i-select="lens">' + lensOptsHtml + "</select>" +
            '<button type="button" class="btn-add-inline" data-add-option="i2i:lens" title="Yeni lens simülasyonu ekle">+</button>' +
          "</div>" +
          '<div class="effect-hint"><span class="hint-icon" aria-hidden="true">' + ICONS.info + "</span><span>" + escapeHtml(lensObj ? lensObj.desc : "") + "</span></div>" +
        "</div>";
    } else if (styleEnabled && styleObj && styleObj.id === "phone") {
      lensRowHtml =
        '<div class="effect-hint" style="margin-top:10px">' +
          '<span class="hint-icon" aria-hidden="true">' + ICONS.phone + "</span>" +
          "<span>Telefon kamerası seçili: sinematik lens / film greni / f/1.4 bokeh otomatik devre dışı bırakıldı, doğal dijital gren ve gündelik ışık geçişi aktifleşti.</span>" +
        "</div>";
    }

    // 5. İyileştirme & Doku Katmanı
    var texEnabled = i2iState.moduleEnabled.texture !== false;
    var texCustom = i2iState.customTexts.texture || {};
    var texIsCustom = Boolean((texCustom.en && texCustom.en.trim()) || (texCustom.tr && texCustom.tr.trim()));
    var texDrawerOpen = Boolean(i2iOpenDrawers.texture);
    var texOptsHtml = i2iCatalog.options.texture.map(function (o) {
      var sel = o.id === i2iState.texture ? " selected" : "";
      return '<option value="' + escapeHtml(o.id) + '"' + sel + ">" + escapeHtml(o.label + (o.custom ? " (Özel)" : "")) + "</option>";
    }).join("");

    var texDrawerHtml = "";
    if (texDrawerOpen) {
      texDrawerHtml =
        '<div class="custom-drawer">' +
          '<div><label><span>İngilizce Metin (İnce Ayar)</span></label>' +
          '<textarea class="textarea-control" data-i2i-custom-en="texture"' + (!texEnabled ? " disabled" : "") + ">" + escapeHtml((texCustom.en && texCustom.en.trim()) ? texCustom.en : textureObj.en) + "</textarea></div>" +
          '<div><label><span>Türkçe Önizleme Karşılığı</span></label>' +
          '<textarea class="textarea-control" data-i2i-custom-tr="texture"' + (!texEnabled ? " disabled" : "") + ">" + escapeHtml((texCustom.tr && texCustom.tr.trim()) ? texCustom.tr : textureObj.tr) + "</textarea></div>" +
          '<div class="drawer-actions">' + (texIsCustom ? '<button type="button" class="btn btn-secondary btn-xs" data-i2i-revert-custom="texture">Varsayılan Metne Dön</button>' : "") + "</div>" +
        "</div>";
    }

    // 6. Negatif Etiketler (Toggle Chips)
    var negItems = lastI2IBuilt.negative.items;
    var activeNegCount = lastI2IBuilt.negative.counts.active;
    var conflictNegCount = lastI2IBuilt.negative.counts.conflictOff;
    var negChipsHtml = negItems.map(function (item) {
      var cls = "neg-chip";
      var statusBadge = "";
      var tooltipParts = ["[" + (I2I_GROUP_LABELS[item.group] || "Genel") + "] " + item.tr];
      if (item.desc) tooltipParts.push("— " + item.desc);

      if (item.status === "manual_off") {
        cls += " is-manual-off";
        tooltipParts.push("(Pasif — açmak için tıkla)");
      } else if (item.status === "conflict_off") {
        cls += " is-conflict-off";
        statusBadge = '<span class="chip-tag-status">Oto-Kapalı</span>';
        tooltipParts.push("Uyarı: " + item.conflict.message + " (Aktif tutmak için tıkla)");
      } else if (item.isOverrideActive) {
        cls += " is-conflict-override";
        statusBadge = '<span class="chip-tag-status">Zorlandı</span>';
      }

      var removeBtn = item.custom
        ? '<span class="chip-remove" data-i2i-remove-neg="' + escapeHtml(item.id) + '" title="Özel etiketi sil">×</span>'
        : "";

      return (
        '<button type="button" class="' + cls + '" data-i2i-chip-id="' + escapeHtml(item.id) + '" data-i2i-chip-status="' + item.status + '" data-i2i-override-key="' + escapeHtml(item.overrideKey || "") + '" title="' + escapeHtml(tooltipParts.join(" ")) + '">' +
          '<span class="chip-dot" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(item.en) + "</span>" +
          statusBadge +
          removeBtn +
        "</button>"
      );
    }).join("");

    var i2iNegExpanded = Boolean(openNegCards["i2i"]);

    root.innerHTML =
      quickHtml +
      '<section class="module-section">' +
        '<div class="section-header">' +
          '<div class="section-title-group">' +
            '<span class="section-index section-index-i2i">' + ICONS.layers + "</span>" +
            "<div>" +
              '<h2>Görsel İyileştirme &amp; Restorasyon <span class="badge-mode">Image-to-Image</span></h2>' +
              '<p class="section-desc">Referans fotoğrafın kimliğini ve sahnesini koruyarak üst seviye kaliteye ve gerçekçi dokuya taşır.</p>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="section-body">' +
          refCardHtml +

          // 1. Kategori
          '<div class="module-card">' +
            '<div class="module-head"><div class="module-head-left"><h3 class="module-title">1. Konu Kategorisi</h3></div></div>' +
            '<div class="category-grid">' + catCardsHtml + "</div>" +
            ageBarHtml +
          "</div>" +

          // 2. Sorun & Şiddet
          '<div class="module-card' + (defectEnabled ? "" : " is-disabled") + '">' +
            '<div class="module-head">' +
              '<div class="module-head-left"><h3 class="module-title">2. Fotoğraftaki Mevcut Sorun &amp; Şiddet</h3>' + (defectIsCustom ? '<span class="module-badge-custom">Düzenlendi</span>' : "") + "</div>" +
              '<div class="module-head-right"><label class="switch"><input type="checkbox" data-i2i-toggle="defect"' + (defectEnabled ? " checked" : "") + ' /><span class="switch-track"></span><span class="switch-text">' + (defectEnabled ? "Açık" : "Kapalı") + "</span></label></div>" +
            "</div>" +
            '<div class="select-row">' +
              '<select class="select-control" data-i2i-select="defect"' + (!defectEnabled ? " disabled" : "") + ">" + defectOptsHtml + "</select>" +
              '<button type="button" class="btn-add-inline" data-add-option="i2i:defect" title="Yeni sorun/restorasyon türü ekle">+</button>' +
            "</div>" +
            '<div class="effect-hint"><span class="hint-icon" aria-hidden="true">' + ICONS.info + "</span><span>" + escapeHtml(defectObj ? defectObj.desc : "") + "</span></div>" +
            '<button type="button" class="custom-drawer-toggle" data-i2i-drawer="defect">' + (defectDrawerOpen ? ICONS.chevronDown : ICONS.chevronRight) + "<span>İnce Ayar / Metni Düzenle</span></button>" +
            defectDrawerHtml +
            '<div class="intensity-row">' +
              '<div class="intensity-row-head"><label>İyileştirme Şiddeti</label><span class="chips-meta">' + escapeHtml(intensityObj ? intensityObj.desc : "") + "</span></div>" +
              '<div class="intensity-pills">' + intensityHtml + "</div>" +
            "</div>" +
          "</div>" +

          // 3. Koruma Kilitleri
          '<div class="module-card">' +
            '<div class="module-head"><div class="module-head-left"><h3 class="module-title">3. Koruma Kilitleri</h3><span class="badge-muted">Tek Tıkla Aç / Kapat</span></div></div>' +
            '<p class="module-inline-note">Bir kilidi kapattığında ilgili negatif etiket otomatik pasifleşir ve altında isteğe bağlı değişiklik kutusu açılır.</p>' +
            '<div class="lock-cards-grid">' + locksHtml + "</div>" +
          "</div>" +

          // 4. Çekim Hissi & Lens
          '<div class="module-card' + (styleEnabled ? "" : " is-disabled") + '">' +
            '<div class="module-head">' +
              '<div class="module-head-left"><h3 class="module-title">4. Çekim Hissi (Kamera Tarzı) &amp; Lens</h3></div>' +
              '<div class="module-head-right"><label class="switch"><input type="checkbox" data-i2i-toggle="cameraStyle"' + (styleEnabled ? " checked" : "") + ' /><span class="switch-track"></span><span class="switch-text">' + (styleEnabled ? "Açık" : "Kapalı") + "</span></label></div>" +
            "</div>" +
            '<div class="style-cards-grid">' + styleCardsHtml + "</div>" +
            lensRowHtml +
          "</div>" +

          // 5. İyileştirme & Doku
          '<div class="module-card' + (texEnabled ? "" : " is-disabled") + '">' +
            '<div class="module-head">' +
              '<div class="module-head-left"><h3 class="module-title">5. İyileştirme &amp; Doku Katmanı</h3>' + (texIsCustom ? '<span class="module-badge-custom">Düzenlendi</span>' : "") + "</div>" +
              '<div class="module-head-right"><label class="switch"><input type="checkbox" data-i2i-toggle="texture"' + (texEnabled ? " checked" : "") + ' /><span class="switch-track"></span><span class="switch-text">' + (texEnabled ? "Açık" : "Kapalı") + "</span></label></div>" +
            "</div>" +
            '<div class="select-row">' +
              '<select class="select-control" data-i2i-select="texture"' + (!texEnabled ? " disabled" : "") + ">" + texOptsHtml + "</select>" +
              '<button type="button" class="btn-add-inline" data-add-option="i2i:texture" title="Yeni doku/iyileştirme seçeneği ekle">+</button>' +
            "</div>" +
            '<div class="effect-hint"><span class="hint-icon" aria-hidden="true">' + ICONS.info + "</span><span>" + escapeHtml(textureObj ? textureObj.desc : "") + "</span></div>" +
            '<button type="button" class="custom-drawer-toggle" data-i2i-drawer="texture">' + (texDrawerOpen ? ICONS.chevronDown : ICONS.chevronRight) + "<span>İnce Ayar / Metni Düzenle</span></button>" +
            texDrawerHtml +
          "</div>" +

          // 6. Negatif Etiketler (Katlanabilir)
          '<div class="module-card neg-card-collapsible' + (i2iNegExpanded ? " is-expanded" : "") + '">' +
            '<div class="module-head">' +
              '<div class="module-head-left" style="flex-wrap:wrap;">' +
                '<h3 class="module-title">6. Negatif Etiketler (Kaçınılacaklar)</h3>' +
                '<span class="neg-card-summary">' + activeNegCount + " / " + negItems.length + " aktif</span>" +
                (conflictNegCount ? '<span class="neg-card-summary has-conflict">' + ICONS.alert + "<span>" + conflictNegCount + " oto-pasif</span></span>" : "") +
              "</div>" +
              '<div class="module-head-right">' +
                '<button type="button" class="collapse-toggle" data-toggle-neg-card="i2i" aria-expanded="' + String(i2iNegExpanded) + '">' +
                  "<span>" + (i2iNegExpanded ? "Gizle" : "Düzenle") + "</span>" +
                  '<span class="collapse-chevron">' + ICONS.chevronDown + "</span>" +
                "</button>" +
              "</div>" +
            "</div>" +
            '<div class="neg-card-body"' + (i2iNegExpanded ? "" : " hidden") + ">" +
              '<div class="chips-toolbar">' +
                '<p class="module-inline-note" style="margin:0;">Seçtiğin kategori, yaş ve kilitlerle çelişen etiketler otomatik olarak pasifleştirilir.</p>' +
                '<div class="toolbar-btn-group">' +
                  '<button type="button" class="btn btn-ghost btn-xs" data-i2i-neg-bulk="on">Tümünü Aç</button>' +
                  '<button type="button" class="btn btn-ghost btn-xs" data-i2i-neg-bulk="off">Tümünü Kapat</button>' +
                "</div>" +
              "</div>" +
              '<div class="chips-grid">' + negChipsHtml + "</div>" +
              '<form class="chip-add-form" id="form-i2i-add-neg">' +
                '<input type="text" class="input-control" name="en" placeholder="İngilizce etiket (örn: warped hands)" required />' +
                '<input type="text" class="input-control" name="tr" placeholder="Türkçe açıklama (örn: bozuk eller)" />' +
                '<button type="submit" class="btn btn-secondary btn-sm">+ Ekle</button>' +
              "</form>" +
            "</div>" +
          "</div>" +

        "</div>" +
      "</section>";
  }

  /* ==========================================================================
     MOD 3: Düzenle / Yeniden Tasarla (Remix) Render
     ========================================================================== */

  function renderRefPhotoCardHtml(prefix) {
    var inputId = prefix + "-ref-file";
    var dzId = prefix + "-ref-dropzone";
    if (refImagePreview && refImagePreview.url) {
      return (
        '<div class="module-card">' +
          '<div class="ref-preview-card">' +
            '<img class="ref-preview-thumb" src="' + escapeHtml(refImagePreview.url) + '" alt="Referans fotoğraf önizleme" />' +
            '<div class="ref-preview-meta">' +
              '<div class="ref-preview-name">' + escapeHtml(refImagePreview.name) + "</div>" +
              '<div class="ref-preview-sub">' +
                (refImagePreview.width ? (refImagePreview.width + " × " + refImagePreview.height + " px • ") : "") +
                escapeHtml(refImagePreview.sizeLabel || "") +
              "</div>" +
              '<span class="ref-preview-badge">' + ICONS.lock + '<span>Sadece bilgisayarında — hiçbir yere yüklenmez</span></span>' +
            "</div>" +
            '<div class="ref-preview-actions">' +
              '<button type="button" class="btn btn-secondary btn-xs" data-ref-change="' + inputId + '">Değiştir</button>' +
              '<button type="button" class="btn btn-danger-ghost btn-xs" data-ref-clear="1">Kaldır</button>' +
            "</div>" +
          "</div>" +
          '<input type="file" id="' + inputId + '" data-ref-input="1" accept="image/*" hidden />' +
        "</div>"
      );
    }
    return (
      '<div class="module-card">' +
        '<div class="ref-dropzone" id="' + dzId + '" data-ref-dropzone="' + inputId + '" role="button" tabindex="0">' +
          '<div class="ref-dropzone-info">' +
            '<div class="ref-dropzone-icon" aria-hidden="true">' + ICONS.image + "</div>" +
            "<div>" +
              "<strong>Referans Fotoğrafı Sürükle veya Seç (İsteğe Bağlı)</strong>" +
              "<span>Sadece kendi gözünle bakmak içindir; tarayıcıdan dışarı çıkmaz.</span>" +
            "</div>" +
          "</div>" +
          '<span class="btn btn-secondary btn-xs">Fotoğraf Seç</span>' +
        "</div>" +
        '<input type="file" id="' + inputId + '" data-ref-input="1" accept="image/*" hidden />' +
      "</div>"
    );
  }

  function renderRemixSimpleModule(opts) {
    var modKey = opts.modKey;
    var selKey = opts.selKey || modKey;
    var enabled = Boolean(remixState.moduleEnabled[modKey]);
    var list = opts.list || [];
    var selectedOpt = findOption(list, remixState.selections[selKey]);
    var custom = remixState.customTexts[selKey] || {};
    var isCustomized = Boolean((custom.en && custom.en.trim()) || (custom.tr && custom.tr.trim()));
    var drawerOpen = Boolean(remixOpenDrawers[selKey]);
    var optionsHtml = list.map(function (o) {
      var sel = o.id === remixState.selections[selKey] ? " selected" : "";
      return '<option value="' + escapeHtml(o.id) + '"' + sel + ">" + escapeHtml(o.label + (o.custom ? " (Özel)" : "")) + "</option>";
    }).join("");

    var drawerHtml = "";
    if (drawerOpen) {
      drawerHtml =
        '<div class="custom-drawer">' +
          '<div><label><span>İngilizce Metin (İnce Ayar)</span></label>' +
          '<textarea class="textarea-control" data-remix-custom-en="' + selKey + '"' + (!enabled ? " disabled" : "") + ">" + escapeHtml((custom.en && custom.en.trim()) ? custom.en : (selectedOpt ? selectedOpt.en : "")) + "</textarea></div>" +
          '<div><label><span>Türkçe Önizleme Karşılığı</span></label>' +
          '<textarea class="textarea-control" data-remix-custom-tr="' + selKey + '"' + (!enabled ? " disabled" : "") + ">" + escapeHtml((custom.tr && custom.tr.trim()) ? custom.tr : (selectedOpt ? selectedOpt.tr : "")) + "</textarea></div>" +
          '<div class="drawer-actions">' + (isCustomized ? '<button type="button" class="btn btn-secondary btn-xs" data-remix-revert-custom="' + selKey + '">Varsayılan Metne Dön</button>' : "") + "</div>" +
        "</div>";
    }

    return (
      '<div class="module-card' + (enabled ? "" : " is-disabled") + '" id="remix-card-' + modKey + '">' +
        '<div class="module-head">' +
          '<div class="module-head-left">' +
            '<h3 class="module-title">' + escapeHtml(opts.title) + "</h3>" +
            (opts.shared ? '<span class="remix-shared-badge" title="Text-to-Image kütüphanesiyle ortak kullanılır">Ortak Liste</span>' : "") +
            (isCustomized ? '<span class="module-badge-custom">Düzenlendi</span>' : "") +
          "</div>" +
          '<div class="module-head-right">' +
            '<label class="switch">' +
              '<input type="checkbox" data-remix-toggle="' + modKey + '"' + (enabled ? " checked" : "") + " />" +
              '<span class="switch-track"></span>' +
              '<span class="switch-text">' + (enabled ? "Değiştir" : "Koru") + "</span>" +
            "</label>" +
          "</div>" +
        "</div>" +
        (opts.note ? '<p class="module-inline-note">' + escapeHtml(opts.note) + "</p>" : "") +
        '<div class="select-row">' +
          '<select class="select-control" data-remix-select="' + selKey + '"' + (!enabled ? " disabled" : "") + ">" + optionsHtml + "</select>" +
          '<button type="button" class="btn-add-inline" data-add-option="' + escapeHtml(opts.addKey) + '" title="' + escapeHtml(opts.title) + ' listesine yeni seçenek ekle">+</button>' +
        "</div>" +
        '<div class="effect-hint"><span class="hint-icon" aria-hidden="true">' + ICONS.info + "</span><span>" + escapeHtml(selectedOpt ? selectedOpt.desc : "") + "</span></div>" +
        '<button type="button" class="custom-drawer-toggle" data-remix-drawer="' + selKey + '">' + (drawerOpen ? ICONS.chevronDown : ICONS.chevronRight) + "<span>Serbest Metin / İnce Ayar</span></button>" +
        drawerHtml +
      "</div>"
    );
  }

  function renderRemixEditor(remixCatalog, t2iCatalog) {
    var root = document.getElementById("remix-editor-root");
    if (!root) return;

    var isObject = remixState.subjectLockType === "object";
    var mod = remixState.moduleEnabled;
    var sel = remixState.selections;

    var quickHtml =
      '<div class="quick-strip">' +
        '<div class="quick-strip-meta">' +
          '<span class="quick-strip-label">Aktif Remix Reçetesi</span>' +
          '<span class="quick-strip-active">' + escapeHtml(remixState.activeTemplateName || "Özel Remix") + "</span>" +
        "</div>" +
        '<div class="quick-strip-buttons">' +
          '<button type="button" class="pill-btn" data-remix-open-templates="1">Hazır Remix Reçeteleri</button>' +
          '<button type="button" class="pill-btn" id="btn-remix-disable-all" title="Tüm değiştirilebilir modülleri kapatıp temiz başla">Tümünü Kapat</button>' +
        "</div>" +
      "</div>";

    // Sabit Kimlik Kilidi Kartı
    var subLocksHtml = "";
    if (isObject) {
      subLocksHtml =
        '<div class="remix-object-notice">' +
          '<span class="remix-object-notice-icon" aria-hidden="true">' + ICONS.box + "</span>" +
          "<span><strong>Akıllı Obje Uyumlaması Aktif:</strong> Cilt, Kıyafet, İfade &amp; Poz modülleri ile yüz/cilt negatifleri otomatik gizlendi. Yalnızca Arka Plan, Işık, Kamera ve Renk Grade açık.</span>" +
        "</div>";
    } else {
      subLocksHtml =
        '<div class="remix-sublocks">' +
          '<div class="remix-sublock-item' + (remixState.keepFaceIdentity !== false ? " is-on" : "") + '">' +
            '<span class="remix-sublock-label">' + ICONS.lock + "<span>Yüzü / Kimliği Koru</span></span>" +
            '<label class="switch"><input type="checkbox" data-remix-lock="keepFaceIdentity"' + (remixState.keepFaceIdentity !== false ? " checked" : "") + ' /><span class="switch-track"></span></label>' +
          "</div>" +
          '<div class="remix-sublock-item' + (remixState.keepExpression ? " is-on" : "") + '">' +
            '<span class="remix-sublock-label">İfadeyi &amp; Bakışı Koru</span>' +
            '<label class="switch"><input type="checkbox" data-remix-lock="keepExpression"' + (remixState.keepExpression ? " checked" : "") + ' /><span class="switch-track"></span></label>' +
          "</div>" +
          '<div class="remix-sublock-item' + (remixState.keepPose ? " is-on" : "") + '">' +
            '<span class="remix-sublock-label">Pozu / Duruşu Koru</span>' +
            '<label class="switch"><input type="checkbox" data-remix-lock="keepPose"' + (remixState.keepPose ? " checked" : "") + ' /><span class="switch-track"></span></label>' +
          "</div>" +
        "</div>";
    }

    var lockCardHtml =
      '<div class="module-card">' +
        '<div class="module-head"><div class="module-head-left"><h3 class="module-title">Sabit Kimlik / Obje Kilidi</h3><span class="badge-muted">En Üst Kural</span></div></div>' +
        '<div class="lock-mode-switch">' +
          '<button type="button" class="lock-mode-btn' + (!isObject ? " active" : "") + '" data-remix-lock-type="face">' +
            '<span class="lock-mode-icon" aria-hidden="true">' + ICONS.user + "</span>" +
            "<div><strong>Sadece Yüzü / Kimliği Koru</strong><span>İnsan portre remix: yüz yapısı ve kimlik sabit kalır.</span></div>" +
          "</button>" +
          '<button type="button" class="lock-mode-btn' + (isObject ? " active" : "") + '" data-remix-lock-type="object">' +
            '<span class="lock-mode-icon lock-mode-icon-box" aria-hidden="true">' + ICONS.box + "</span>" +
            "<div><strong>Ana Obje / Ürün Formunu Koru</strong><span>Eşya / otomobil remix: logo, yazı ve form korunur.</span></div>" +
          "</button>" +
        "</div>" +
        subLocksHtml +
      "</div>";

    // Modül 1: Arka Plan / Mekan
    var backdropHtml = renderRemixSimpleModule({
      modKey: "backdrop",
      selKey: "backdrop",
      title: "1. Arka Plan / Mekan",
      list: remixCatalog.options.backdrop,
      addKey: "remix:backdrop",
      shared: false,
      note: "Açıldığında kenar ışığı ve ortam yansıması için otomatik doğal bütünleştirme talimatı eklenir."
    });

    // Modül 2: Işık & Atmosfer (Ortak)
    var lightingHtml = renderRemixSimpleModule({
      modKey: "lighting",
      selKey: "lighting",
      title: "2. Işık & Atmosfer",
      list: t2iCatalog.options.lighting,
      addKey: "lighting",
      shared: true
    });

    // Modül 3 & 4 & 5 (Yalnızca Yüz modunda)
    var skinHtml = "";
    var outfitHtml = "";
    var exprPoseHtml = "";
    if (!isObject) {
      skinHtml = renderRemixSimpleModule({
        modKey: "skin",
        selKey: "skin",
        title: "3. Cilt Katmanı & Gerçekçilik",
        list: t2iCatalog.options.skin,
        addKey: "skin",
        shared: true
      });
      outfitHtml = renderRemixSimpleModule({
        modKey: "outfit",
        selKey: "outfit",
        title: "4. Kıyafet / Stil",
        list: t2iCatalog.options.outfit,
        addKey: "outfit",
        shared: true
      });

      var epEnabled = Boolean(mod.expressionPose);
      var bothLocked = remixState.keepExpression && remixState.keepPose;
      var exprOpts = t2iCatalog.options.expression.map(function (o) {
        return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.expression ? " selected" : "") + ">" + escapeHtml(o.label + (o.custom ? " (Özel)" : "")) + "</option>";
      }).join("");
      var poseOpts = remixCatalog.options.bodyPose.map(function (o) {
        return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.bodyPose ? " selected" : "") + ">" + escapeHtml(o.label + (o.custom ? " (Özel)" : "")) + "</option>";
      }).join("");
      var handOpts = '<option value="none"' + (sel.handPose === "none" ? " selected" : "") + ">El pozu ekleme (Sade)</option>" +
        t2iCatalog.options.handPose.map(function (o) {
          return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.handPose ? " selected" : "") + ">" + escapeHtml(o.label) + "</option>";
        }).join("");

      exprPoseHtml =
        '<div class="module-card' + (epEnabled && !bothLocked ? "" : " is-disabled") + '" id="remix-card-expressionPose">' +
          '<div class="module-head">' +
            '<div class="module-head-left"><h3 class="module-title">5. İfade &amp; Poz</h3><span class="remix-shared-badge">Ortak Liste</span></div>' +
            '<div class="module-head-right"><label class="switch"><input type="checkbox" data-remix-toggle="expressionPose"' + (epEnabled ? " checked" : "") + ' /><span class="switch-track"></span><span class="switch-text">' + (epEnabled ? "Değiştir" : "Koru") + "</span></label></div>" +
          "</div>" +
          (bothLocked
            ? '<p class="module-inline-note inline-note-warn">' + ICONS.alert + "<span>Üstte hem İfade hem Poz kilidi açık olduğu için bu modül pasif. Değiştirmek için ilgili kilidi kapat.</span></p>"
            : '<div class="camera-grid">' +
                '<div class="camera-field">' +
                  '<label><span>İfade &amp; Bakış ' + (remixState.keepExpression ? "(Kilitli)" : "") + "</span></label>" +
                  '<div class="select-row">' +
                    '<select class="select-control" data-remix-select="expression"' + ((!epEnabled || remixState.keepExpression) ? " disabled" : "") + ">" + exprOpts + "</select>" +
                    '<button type="button" class="btn-add-inline" data-add-option="expression" title="Yeni ifade ekle">+</button>' +
                  "</div>" +
                "</div>" +
                '<div class="camera-field">' +
                  '<label><span>Vücut Duruşu / Poz ' + (remixState.keepPose ? "(Kilitli)" : "") + "</span></label>" +
                  '<div class="select-row">' +
                    '<select class="select-control" data-remix-select="bodyPose"' + ((!epEnabled || remixState.keepPose) ? " disabled" : "") + ">" + poseOpts + "</select>" +
                    '<button type="button" class="btn-add-inline" data-add-option="remix:bodyPose" title="Yeni poz ekle">+</button>' +
                  "</div>" +
                "</div>" +
              "</div>" +
              (!remixState.keepPose
                ? '<div class="lens-subrow"><label>El / Poz Etkileşimi (İsteğe Bağlı)</label><select class="select-control" data-remix-select="handPose"' + (!epEnabled ? " disabled" : "") + ">" + handOpts + "</select></div>"
                : "")) +
        "</div>";
    }

    // Modül 6: Kamera, Lens & Diyafram
    var camEnabled = Boolean(mod.camera);
    var camStyleCards = remixCatalog.cameraModes.map(function (cm) {
      var isAct = cm.id === sel.cameraStyle;
      return (
        '<button type="button" class="style-card' + (isAct ? " active" : "") + '" data-remix-cam-style="' + escapeHtml(cm.id) + '"' + (!camEnabled ? " disabled" : "") + ">" +
          '<span class="style-radio-dot" aria-hidden="true"></span>' +
          '<div class="style-card-body"><strong>' + escapeHtml(cm.label) + "</strong><p>" + escapeHtml(cm.desc) + "</p></div>" +
        "</button>"
      );
    }).join("");

    var camDropdownsHtml = "";
    if (camEnabled && sel.cameraStyle !== "phone") {
      var frOpts = t2iCatalog.options.framing.map(function (o) {
        return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.framing ? " selected" : "") + ">" + escapeHtml(o.label) + "</option>";
      }).join("");
      var lnOpts = t2iCatalog.options.lens.map(function (o) {
        return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.lens ? " selected" : "") + ">" + escapeHtml(o.label) + "</option>";
      }).join("");
      var apOpts = t2iCatalog.options.aperture.map(function (o) {
        return '<option value="' + escapeHtml(o.id) + '"' + (o.id === sel.aperture ? " selected" : "") + ">" + escapeHtml(o.label) + "</option>";
      }).join("");

      camDropdownsHtml =
        '<div class="camera-grid" style="margin-top:10px">' +
          (sel.cameraStyle === "cinematic"
            ? '<div class="camera-field"><label>Kadraj Türü</label><select class="select-control" data-remix-select="framing">' + frOpts + "</select></div>"
            : "") +
          '<div class="camera-field"><label>Lens</label><select class="select-control" data-remix-select="lens">' + lnOpts + "</select></div>" +
          '<div class="camera-field"><label>Diyafram (f/)</label><select class="select-control" data-remix-select="aperture">' + apOpts + "</select></div>" +
        "</div>";
    }

    var cameraHtml =
      '<div class="module-card' + (camEnabled ? "" : " is-disabled") + '" id="remix-card-camera">' +
        '<div class="module-head">' +
          '<div class="module-head-left"><h3 class="module-title">' + (isObject ? "3." : "6.") + ' Kamera, Lens &amp; Diyafram</h3><span class="remix-shared-badge">Ortak Liste</span></div>' +
          '<div class="module-head-right"><label class="switch"><input type="checkbox" data-remix-toggle="camera"' + (camEnabled ? " checked" : "") + ' /><span class="switch-track"></span><span class="switch-text">' + (camEnabled ? "Değiştir" : "Koru") + "</span></label></div>" +
        "</div>" +
        '<div class="style-cards-grid">' + camStyleCards + "</div>" +
        camDropdownsHtml +
      "</div>";

    // Modül 7: Renk & Film Dokusu (Grade)
    var gradeHtml = renderRemixSimpleModule({
      modKey: "grade",
      selKey: "grade",
      title: (isObject ? "4." : "7.") + " Renk & Film Dokusu (Grade)",
      list: t2iCatalog.options.grade,
      addKey: "grade",
      shared: true
    });

    // Negatif Etiketler (Toggle Chips)
    var negItems = lastRemixBuilt.negative.items;
    var activeNegCount = lastRemixBuilt.negative.counts.active;
    var conflictNegCount = lastRemixBuilt.negative.counts.conflictOff;
    var negChipsHtml = negItems.map(function (item) {
      var cls = "neg-chip";
      var statusBadge = "";
      var tooltipParts = ["[" + (REMIX_GROUP_LABELS[item.group] || "Genel") + "] " + item.tr];
      if (item.desc) tooltipParts.push("— " + item.desc);

      if (item.status === "manual_off") {
        cls += " is-manual-off";
        tooltipParts.push("(Pasif — açmak için tıkla)");
      } else if (item.status === "conflict_off") {
        cls += " is-conflict-off";
        statusBadge = '<span class="chip-tag-status">Oto-Kapalı</span>';
        tooltipParts.push("Uyarı: " + item.conflict.message + " (Aktif tutmak için tıkla)");
      } else if (item.isOverrideActive) {
        cls += " is-conflict-override";
        statusBadge = '<span class="chip-tag-status">Zorlandı</span>';
      }

      var removeBtn = item.custom
        ? '<span class="chip-remove" data-remix-remove-neg="' + escapeHtml(item.id) + '" title="Özel etiketi sil">×</span>'
        : "";

      return (
        '<button type="button" class="' + cls + '" data-remix-chip-id="' + escapeHtml(item.id) + '" data-remix-chip-status="' + item.status + '" data-remix-override-key="' + escapeHtml(item.overrideKey || "") + '" title="' + escapeHtml(tooltipParts.join(" ")) + '">' +
          '<span class="chip-dot" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(item.en) + "</span>" +
          statusBadge +
          removeBtn +
        "</button>"
      );
    }).join("");

    var rmNegExpanded = Boolean(openNegCards["remix"]);

    var negCardHtml =
      '<div class="module-card neg-card-collapsible' + (rmNegExpanded ? " is-expanded" : "") + '">' +
        '<div class="module-head">' +
          '<div class="module-head-left" style="flex-wrap:wrap;">' +
            '<h3 class="module-title">Negatif Etiketler (Kaçınılacaklar)</h3>' +
            '<span class="neg-card-summary">' + activeNegCount + " / " + negItems.length + " aktif</span>" +
            (conflictNegCount ? '<span class="neg-card-summary has-conflict">' + ICONS.alert + "<span>" + conflictNegCount + " oto-pasif</span></span>" : "") +
          "</div>" +
          '<div class="module-head-right">' +
            '<button type="button" class="collapse-toggle" data-toggle-neg-card="remix" aria-expanded="' + String(rmNegExpanded) + '">' +
              "<span>" + (rmNegExpanded ? "Gizle" : "Düzenle") + "</span>" +
              '<span class="collapse-chevron">' + ICONS.chevronDown + "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
        '<div class="neg-card-body"' + (rmNegExpanded ? "" : " hidden") + ">" +
          '<div class="chips-toolbar">' +
            '<p class="module-inline-note" style="margin:0;">Değiştirmek için açtığın modülle çelişen eski negatif etiketler otomatik olarak pasifleştirilir.</p>' +
            '<div class="toolbar-btn-group">' +
              '<button type="button" class="btn btn-ghost btn-xs" data-remix-neg-bulk="on">Tümünü Aç</button>' +
              '<button type="button" class="btn btn-ghost btn-xs" data-remix-neg-bulk="off">Tümünü Kapat</button>' +
            "</div>" +
          "</div>" +
          '<div class="chips-grid">' + negChipsHtml + "</div>" +
          '<form class="chip-add-form" id="form-remix-add-neg">' +
            '<input type="text" class="input-control" name="en" placeholder="İngilizce etiket (örn: distorted hands)" required />' +
            '<input type="text" class="input-control" name="tr" placeholder="Türkçe açıklama (örn: bozuk eller)" />' +
            '<button type="submit" class="btn btn-secondary btn-sm">+ Ekle</button>' +
          "</form>" +
        "</div>" +
      "</div>";

    root.innerHTML =
      quickHtml +
      '<section class="module-section">' +
        '<div class="section-header">' +
          '<div class="section-title-group">' +
            '<span class="section-index section-index-remix">' + ICONS.remix + "</span>" +
            "<div>" +
              '<h2>Düzenle / Yeniden Tasarla <span class="badge-mode">Remix</span></h2>' +
              '<p class="section-desc">Referans fotoğrafın kimliğini veya ana objesini koruyarak sadece açtığın modülleri sıfırdan tasarla.</p>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="section-body">' +
          renderRefPhotoCardHtml("remix") +
          lockCardHtml +
          backdropHtml +
          lightingHtml +
          skinHtml +
          outfitHtml +
          exprPoseHtml +
          cameraHtml +
          gradeHtml +
          negCardHtml +
        "</div>" +
      "</section>";
  }

  function renderConflictBanner(conflicts, built) {
    var banner = document.getElementById("conflict-banner");
    var listEl = document.getElementById("conflict-list");
    var badge = document.getElementById("conflict-count-badge");
    var rules = (conflicts && conflicts.activeRules) || [];

    if (rules.length === 0) {
      banner.hidden = true;
      badge.hidden = true;
      listEl.innerHTML = "";
      return;
    }

    banner.hidden = false;
    badge.hidden = false;
    badge.textContent = rules.length + (activeMode === "t2i" ? " Çakışma" : " Akıllı Uyum");
    document.getElementById("conflict-banner-title").textContent =
      "Akıllı Çakışma Koruması Devrede (" + rules.length + " Kural)";

    listEl.innerHTML = rules.map(function (rule) {
      var affected = built.negative.items.filter(function (item) {
        return item.conflict && item.conflict.ruleId === rule.id;
      });
      var btnHtml = "";
      if (affected.length > 0) {
        var anyPaused = affected.some(function (i) { return i.status === "conflict_off"; });
        btnHtml = anyPaused
          ? '<button type="button" class="btn btn-secondary btn-xs" data-override-rule="' + escapeHtml(rule.id) + '">Geri Al (Aktif Tut)</button>'
          : '<button type="button" class="btn btn-ghost btn-xs" data-reapply-rule="' + escapeHtml(rule.id) + '">Tekrar Kapat</button>';
      }
      var tagsHtml = (rule.targets && rule.targets.length)
        ? '<span class="conflict-item-tags">Etkilenen etiketler: ' + escapeHtml(rule.targets.join(", ")) + "</span>"
        : "";

      return (
        '<div class="conflict-item">' +
          '<div class="conflict-item-text">' +
            "<strong>" + escapeHtml(rule.title) + ":</strong> " + escapeHtml(rule.message) +
            tagsHtml +
          "</div>" +
          btnHtml +
        "</div>"
      );
    }).join("");
  }

  function renderOutputPanel() {
    var uiState = getActiveUiState();
    var built = getActiveBuilt();
    var conflicts = getActiveConflicts();

    renderConflictBanner(conflicts, built);

    document.getElementById("stat-words").textContent = built.stats.words + " kelime";
    document.getElementById("stat-chars").textContent = built.stats.chars + " karakter";
    document.getElementById("stat-neg").textContent = built.stats.activeNegatives + " aktif negatif";

    // Aktif sekme
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      var isActive = btn.getAttribute("data-tab") === uiState.activeTab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll(".tab-pane").forEach(function (pane) {
      var id = pane.id.replace("pane-", "");
      var isActive = id === uiState.activeTab;
      pane.classList.toggle("active", isActive);
      pane.hidden = !isActive;
    });

    // Biçim seçicileri (moda göre dinamik — yalnızca sağ çıktı panelindekini hedefle)
    var formatPillsWrap = document.getElementById("output-format-pills");
    if (activeMode === "i2i") {
      formatPillsWrap.innerHTML =
        '<button type="button" class="format-pill' + (uiState.outputFormat === "edit" ? " active" : "") + '" data-format="edit">Edit Komutu</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "structured" ? " active" : "") + '" data-format="structured">Bölümlü</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "classic" ? " active" : "") + '" data-format="classic">Klasik SD</button>';
      document.getElementById("mj-options").hidden = true;
      document.getElementById("output-en-hint").textContent = I2I_OUTPUT_HINTS[uiState.outputFormat] || I2I_OUTPUT_HINTS.edit;
    } else if (activeMode === "remix") {
      formatPillsWrap.innerHTML =
        '<button type="button" class="format-pill' + (uiState.outputFormat === "remix" ? " active" : "") + '" data-format="remix">Edit / Remix</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "structured" ? " active" : "") + '" data-format="structured">Bölümlü</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "compact" ? " active" : "") + '" data-format="compact">Kısa &amp; Net</button>';
      document.getElementById("mj-options").hidden = true;
      document.getElementById("output-en-hint").textContent = REMIX_OUTPUT_HINTS[uiState.outputFormat] || REMIX_OUTPUT_HINTS.remix;
    } else {
      formatPillsWrap.innerHTML =
        '<button type="button" class="format-pill' + (uiState.outputFormat === "standard" ? " active" : "") + '" data-format="standard">Standart</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "structured" ? " active" : "") + '" data-format="structured">Bölümlü</button>' +
        '<button type="button" class="format-pill' + (uiState.outputFormat === "midjourney" ? " active" : "") + '" data-format="midjourney">Midjourney</button>';
      document.getElementById("mj-options").hidden = uiState.outputFormat !== "midjourney";
      document.getElementById("select-aspect-ratio").value = state.aspectRatio || "";
      document.getElementById("output-en-hint").textContent = T2I_OUTPUT_HINTS[uiState.outputFormat] || T2I_OUTPUT_HINTS.standard;
    }

    document.getElementById("output-en").textContent = built.en.active || "Aktif modül seçili değil.";

    // Türkçe Önizleme
    var trContainer = document.getElementById("output-tr");
    if (built.tr.blocks.length === 0) {
      trContainer.innerHTML = '<span style="color:var(--text-muted)">Aktif modül bulunmuyor.</span>';
    } else {
      trContainer.innerHTML = built.tr.blocks.map(function (block) {
        var customTag = block.hasCustomEnOnly
          ? '<span class="tr-custom-tag">İngilizce özel düzenleme aktif</span>'
          : "";
        return (
          '<div class="tr-block-item">' +
            '<div class="tr-block-label"><span>' + escapeHtml(block.label) + "</span>" + customTag + "</div>" +
            '<div class="tr-block-text">' + escapeHtml(block.text) + "</div>" +
          "</div>"
        );
      }).join("");
    }

    // Negatif Prompt
    document.getElementById("output-negative").textContent =
      built.negative.combinedEn || "Şu an aktif negatif etiket bulunmuyor.";
    var negCheck = document.getElementById("toggle-neg-tr-notes");
    negCheck.checked = Boolean(uiState.showNegTrNotes);
    var annList = document.getElementById("output-negative-annotated");
    annList.hidden = !uiState.showNegTrNotes;
    if (uiState.showNegTrNotes) {
      var activeItems = built.negative.items.filter(function (i) { return i.status === "active"; });
      annList.innerHTML = activeItems.map(function (item) {
        var grpLabel = activeMode === "i2i"
          ? (I2I_GROUP_LABELS[item.group] || "Genel")
          : activeMode === "remix"
            ? (REMIX_GROUP_LABELS[item.group] || "Genel")
            : (item.group === "fixed" ? "Sabit" : "Özne");
        var grpCls = (item.group === "fixed" || item.group === "general" || item.group === "identity" || item.group === "objectIdentity") ? "fixed" : "subject";
        return (
          '<div class="neg-ann-row">' +
            '<div><span class="neg-ann-en">' + escapeHtml(item.en) + '</span><span class="neg-ann-tr">— ' + escapeHtml(item.tr) + "</span></div>" +
            '<span class="neg-ann-group ' + grpCls + '">' + escapeHtml(grpLabel) + "</span>" +
          "</div>"
        );
      }).join("");
    }

    // JSON
    document.getElementById("output-json").textContent = built.jsonText;
  }

  function renderModeSwitch() {
    if (document.body) {
      document.body.setAttribute("data-mode", activeMode);
    }
    var t2iBtn = document.getElementById("btn-mode-t2i");
    var i2iBtn = document.getElementById("btn-mode-i2i");
    var rmBtn = document.getElementById("btn-mode-remix");
    var t2iRoot = document.getElementById("t2i-editor-root");
    var i2iRoot = document.getElementById("i2i-editor-root");
    var rmRoot = document.getElementById("remix-editor-root");

    t2iBtn.classList.toggle("active", activeMode === "t2i");
    t2iBtn.setAttribute("aria-pressed", String(activeMode === "t2i"));
    i2iBtn.classList.toggle("active", activeMode === "i2i");
    i2iBtn.setAttribute("aria-pressed", String(activeMode === "i2i"));
    if (rmBtn) {
      rmBtn.classList.toggle("active", activeMode === "remix");
      rmBtn.setAttribute("aria-pressed", String(activeMode === "remix"));
    }

    t2iRoot.hidden = activeMode !== "t2i";
    i2iRoot.hidden = activeMode !== "i2i";
    if (rmRoot) rmRoot.hidden = activeMode !== "remix";
  }

  function refresh(skipEditorRebuild) {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    renderModeSwitch();

    var t2iCatalog = getMergedCatalog();
    lastT2IConflicts = ConflictGuard.evaluate(state, t2iCatalog);
    lastT2IBuilt = PromptEngine.build(state, t2iCatalog, lastT2IConflicts);

    var i2iCatalog = getMergedI2ICatalog();
    lastI2IConflicts = I2IConflictGuard.evaluate(i2iState, i2iCatalog);
    lastI2IBuilt = I2IPromptEngine.build(i2iState, i2iCatalog, lastI2IConflicts);

    var remixCatalog = getMergedRemixCatalog();
    lastRemixConflicts = RemixConflictGuard.evaluate(remixState, remixCatalog, t2iCatalog);
    lastRemixBuilt = RemixPromptEngine.build(remixState, remixCatalog, t2iCatalog, lastRemixConflicts);

    if (!skipEditorRebuild) {
      if (activeMode === "i2i") {
        renderI2IEditor(i2iCatalog);
      } else if (activeMode === "remix") {
        renderRemixEditor(remixCatalog, t2iCatalog);
      } else {
        renderT2IEditor(t2iCatalog);
      }
    }

    renderOutputPanel();
    persistAll();
  }

  /* ==========================================================================
     Modallar (Moda Göre Otomatik Uyumlu)
     ========================================================================== */

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function openAddOptionModal(moduleKey) {
    document.getElementById("add-opt-module").value = moduleKey;
    document.getElementById("modal-add-option-title").textContent =
      (ALL_MODULE_LABELS[moduleKey] || moduleKey) + " — Yeni Seçenek Ekle";
    document.getElementById("add-opt-label").value = "";
    document.getElementById("add-opt-desc").value = "";
    document.getElementById("add-opt-en").value = "";
    document.getElementById("add-opt-tr").value = "";
    document.getElementById("add-opt-fstop").value = "";
    document.getElementById("add-opt-fstop-wrap").hidden = (moduleKey !== "aperture" && moduleKey !== "i2i:lens");
    openModal("modal-add-option");
    setTimeout(function () { document.getElementById("add-opt-label").focus(); }, 40);
  }

  function openSaveTemplateModal() {
    document.getElementById("save-tpl-name").value = "";
    document.getElementById("save-tpl-desc").value = "";
    var scopeField = document.getElementById("save-tpl-scope-field");
    var titleEl = document.getElementById("modal-save-template-title");
    if (activeMode === "i2i") {
      scopeField.hidden = true;
      titleEl.textContent = "Image-to-Image Reçetesi Kaydet";
    } else if (activeMode === "remix") {
      scopeField.hidden = true;
      titleEl.textContent = "Remix Reçetesi Kaydet";
    } else {
      scopeField.hidden = false;
      titleEl.textContent = "Yeni Şablon Olarak Kaydet";
    }
    openModal("modal-save-template");
    setTimeout(function () { document.getElementById("save-tpl-name").focus(); }, 40);
  }

  function openTemplatesModal(tabName) {
    var subEl = document.getElementById("modal-templates-sub");
    if (activeMode === "i2i") {
      document.getElementById("modal-templates-title").textContent = "Restorasyon Reçeteleri (Image-to-Image)";
      if (subEl) subEl.textContent = "Kayıtlı ve hazır görsel iyileştirme / restorasyon reçetelerini tek tıkla uygulayabilirsin.";
      document.getElementById("template-tabs-bar").hidden = true;
      renderI2ITemplatesModal();
    } else if (activeMode === "remix") {
      document.getElementById("modal-templates-title").textContent = "Remix Reçeteleri (Düzenle / Yeniden Tasarla)";
      if (subEl) subEl.textContent = "Kayıtlı ve hazır Remix reçetelerini tek tıkla yükleyip referans fotoğrafına uyarlayabilirsin.";
      document.getElementById("template-tabs-bar").hidden = true;
      renderRemixTemplatesModal();
    } else {
      document.getElementById("modal-templates-title").textContent = "Şablon Kütüphanesi (Text-to-Image)";
      if (subEl) subEl.textContent = "Teknik stili sabit tutup farklı karakterleri tak-çıkar yapabilir veya tam sahne yükleyebilirsin.";
      document.getElementById("template-tabs-bar").hidden = false;
      currentTemplateTab = tabName || "full";
      renderT2ITemplatesModal();
    }
    openModal("modal-templates");
  }

  function renderRemixTemplatesModal() {
    var grid = document.getElementById("template-grid");
    var all = (remixUserTemplates || []).concat(REMIX_DATA.starterTemplates || []);
    grid.innerHTML = all.map(function (tpl) {
      var isBuiltin = Boolean(tpl.builtin);
      var deleteBtn = isBuiltin
        ? ""
        : '<button type="button" class="btn btn-danger-ghost btn-xs" data-delete-remix-tpl="' + escapeHtml(tpl.id) + '">Sil</button>';
      return (
        '<div class="template-card">' +
          "<div>" +
            '<div class="template-card-head">' +
              "<h4>" + escapeHtml(tpl.name) + "</h4>" +
              '<span class="tpl-origin-badge ' + (isBuiltin ? "builtin" : "user") + '">' + (isBuiltin ? "Hazır" : "Benim Reçetem") + "</span>" +
            "</div>" +
            "<p>" + escapeHtml(tpl.desc || "Açıklama eklenmemiş.") + "</p>" +
          "</div>" +
          '<div class="template-card-actions">' +
            deleteBtn +
            '<button type="button" class="btn btn-primary btn-xs" data-apply-remix-tpl="' + escapeHtml(tpl.id) + '">Uygula</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderI2ITemplatesModal() {
    var grid = document.getElementById("template-grid");
    var all = (i2iUserTemplates || []).concat(I2I_DATA.starterTemplates || []);
    grid.innerHTML = all.map(function (tpl) {
      var isBuiltin = Boolean(tpl.builtin);
      var deleteBtn = isBuiltin
        ? ""
        : '<button type="button" class="btn btn-danger-ghost btn-xs" data-delete-i2i-tpl="' + escapeHtml(tpl.id) + '">Sil</button>';
      return (
        '<div class="template-card">' +
          "<div>" +
            '<div class="template-card-head">' +
              "<h4>" + escapeHtml(tpl.name) + "</h4>" +
              '<span class="tpl-origin-badge ' + (isBuiltin ? "builtin" : "user") + '">' + (isBuiltin ? "Hazır" : "Benim Reçetem") + "</span>" +
            "</div>" +
            "<p>" + escapeHtml(tpl.desc || "Açıklama eklenmemiş.") + "</p>" +
          "</div>" +
          '<div class="template-card-actions">' +
            deleteBtn +
            '<button type="button" class="btn btn-primary btn-xs" data-apply-i2i-tpl="' + escapeHtml(tpl.id) + '">Uygula</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderT2ITemplatesModal() {
    document.querySelectorAll(".template-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tpl-tab") === currentTemplateTab);
    });

    var grid = document.getElementById("template-grid");
    var builtins = (BASE_DATA.starterTemplates[currentTemplateTab] || []).slice();
    var users = (userTemplates[currentTemplateTab] || []).slice();
    var all = users.concat(builtins);

    if (all.length === 0) {
      grid.innerHTML = '<div class="template-empty">Bu kategoride henüz kayıtlı şablon yok.</div>';
      return;
    }

    grid.innerHTML = all.map(function (tpl) {
      var isBuiltin = Boolean(tpl.builtin);
      var deleteBtn = isBuiltin
        ? ""
        : '<button type="button" class="btn btn-danger-ghost btn-xs" data-delete-tpl="' + escapeHtml(tpl.id) + '" data-tpl-scope="' + currentTemplateTab + '">Sil</button>';

      return (
        '<div class="template-card">' +
          "<div>" +
            '<div class="template-card-head">' +
              "<h4>" + escapeHtml(tpl.name) + "</h4>" +
              '<span class="tpl-origin-badge ' + (isBuiltin ? "builtin" : "user") + '">' + (isBuiltin ? "Hazır" : "Benim Şablonum") + "</span>" +
            "</div>" +
            "<p>" + escapeHtml(tpl.desc || "Açıklama eklenmemiş.") + "</p>" +
          "</div>" +
          '<div class="template-card-actions">' +
            deleteBtn +
            '<button type="button" class="btn btn-primary btn-xs" data-apply-tpl="' + escapeHtml(tpl.id) + '" data-tpl-scope="' + currentTemplateTab + '">Uygula</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function findTemplate(scope, id) {
    var list = (userTemplates[scope] || []).concat(BASE_DATA.starterTemplates[scope] || []);
    return list.find(function (t) { return t.id === id; }) || null;
  }

  function applyTechnicalData(data, tplName) {
    if (!data) return;
    Object.keys(data.moduleEnabled || {}).forEach(function (k) {
      state.moduleEnabled[k] = data.moduleEnabled[k];
    });
    Object.keys(data.selections || {}).forEach(function (k) {
      state.selections[k] = data.selections[k];
    });
    if (data.customTexts && typeof data.customTexts === "object") {
      ["lighting", "skin", "grade"].forEach(function (k) {
        if (data.customTexts[k]) state.customTexts[k] = deepClone(data.customTexts[k]);
        else delete state.customTexts[k];
      });
    }
    state.customCameraNote = typeof data.customCameraNote === "string" ? data.customCameraNote : "";
    if (data.manuallyDisabledFixed && typeof data.manuallyDisabledFixed === "object") {
      Object.keys(state.manuallyDisabledNegatives).forEach(function (id) {
        if (id.indexOf("fn-") === 0 || id.indexOf("cn-fixed-") === 0) delete state.manuallyDisabledNegatives[id];
      });
      Object.assign(state.manuallyDisabledNegatives, data.manuallyDisabledFixed);
    }
    state.conflictOverrideKeepActive = {};
    state.activeTemplateNames.technical = tplName || "Özel Teknik";
  }

  function applySubjectData(data, tplName) {
    if (!data) return;
    Object.keys(data.moduleEnabled || {}).forEach(function (k) {
      state.moduleEnabled[k] = data.moduleEnabled[k];
    });
    Object.keys(data.selections || {}).forEach(function (k) {
      state.selections[k] = data.selections[k];
    });
    if (data.customTexts && typeof data.customTexts === "object") {
      ["placement", "expression", "handPose", "hairFace", "outfit"].forEach(function (k) {
        if (data.customTexts[k]) state.customTexts[k] = deepClone(data.customTexts[k]);
        else delete state.customTexts[k];
      });
    }
    if (data.manuallyDisabledSubject && typeof data.manuallyDisabledSubject === "object") {
      Object.keys(state.manuallyDisabledNegatives).forEach(function (id) {
        if (id.indexOf("sn-") === 0 || id.indexOf("cn-subject-") === 0) delete state.manuallyDisabledNegatives[id];
      });
      Object.assign(state.manuallyDisabledNegatives, data.manuallyDisabledSubject);
    }
    state.conflictOverrideKeepActive = {};
    state.activeTemplateNames.subject = tplName || "Özel Özne";
  }

  function applyTemplate(scope, id) {
    var tpl = findTemplate(scope, id);
    if (!tpl) return;

    if (scope === "technical") {
      if (state.technicalLocked) {
        showToast("Teknik Altyapı kilitli! Değiştirmek için önce kilidi aç.", "warning");
        return;
      }
      applyTechnicalData(tpl.data, tpl.name);
      showToast('"' + tpl.name + '" teknik stili uygulandı.', "success");
    } else if (scope === "subject") {
      applySubjectData(tpl.data, tpl.name);
      showToast('"' + tpl.name + '" karakteri uygulandı (Teknik blok korundu).', "success");
    } else if (scope === "full") {
      if (state.technicalLocked) {
        var proceed = window.confirm(
          "Sabit Teknik Altyapı şu an kilitli.\n\nSadece karakter (Bölüm 2) uygulansın mı? ('İptal' dersen hiçbir şey değişmez.)"
        );
        if (!proceed) return;
      }
      if (tpl.data.technicalId && tpl.data.subjectId) {
        var techTpl = findTemplate("technical", tpl.data.technicalId);
        var subTpl = findTemplate("subject", tpl.data.subjectId);
        if (!state.technicalLocked && techTpl) applyTechnicalData(techTpl.data, techTpl.name);
        if (subTpl) applySubjectData(subTpl.data, subTpl.name);
        if (!state.technicalLocked) state.manuallyDisabledNegatives = deepClone(tpl.data.manuallyDisabledNegatives || {});
      } else {
        if (!state.technicalLocked) {
          applyTechnicalData(tpl.data, tpl.name);
          state.manuallyDisabledNegatives = deepClone(tpl.data.manuallyDisabledNegatives || {});
        }
        applySubjectData(tpl.data, tpl.name);
      }
      state.activeTemplateNames.full = tpl.name;
      showToast('"' + tpl.name + '" şablonu yüklendi.', "success");
    }

    closeModal("modal-templates");
    refresh();
  }

  function applyI2ITemplate(id) {
    var all = (i2iUserTemplates || []).concat(I2I_DATA.starterTemplates || []);
    var tpl = all.find(function (t) { return t.id === id; });
    if (!tpl || !tpl.data) return;

    var d = tpl.data;
    i2iState.category = d.category || "portrait";
    i2iState.portraitAge = d.portraitAge || "adult";
    i2iState.defect = d.defect || "general-upscale";
    i2iState.intensity = d.intensity || "balanced";
    i2iState.cameraStyle = d.cameraStyle || "cinematic";
    i2iState.lens = d.lens || "sony-85-14";
    i2iState.texture = d.texture || "cinematic-4k-natural";
    i2iState.locks = Object.assign(deepClone(I2I_DATA.defaults.locks), d.locks || {});
    i2iState.lockOverrides = Object.assign(deepClone(I2I_DATA.defaults.lockOverrides), d.lockOverrides || {});
    i2iState.moduleEnabled = Object.assign(deepClone(I2I_DATA.defaults.moduleEnabled), d.moduleEnabled || {});
    i2iState.customTexts = deepClone(d.customTexts || {});
    i2iState.manuallyDisabledNegatives = deepClone(d.manuallyDisabledNegatives || {});
    i2iState.conflictOverrideKeepActive = {};
    i2iState.activeTemplateName = tpl.name;

    closeModal("modal-templates");
    refresh();
    showToast('"' + tpl.name + '" reçetesi yüklendi.', "success");
  }

  function applyRemixTemplate(id) {
    var all = (remixUserTemplates || []).concat(REMIX_DATA.starterTemplates || []);
    var tpl = all.find(function (t) { return t.id === id; });
    if (!tpl || !tpl.data) return;

    var d = tpl.data;
    remixState.subjectLockType = d.subjectLockType || "face";
    remixState.keepFaceIdentity = d.keepFaceIdentity !== false;
    remixState.keepExpression = Boolean(d.keepExpression);
    remixState.keepPose = Boolean(d.keepPose);
    remixState.moduleEnabled = Object.assign(deepClone(REMIX_DATA.defaults.moduleEnabled), d.moduleEnabled || {});
    remixState.selections = Object.assign(deepClone(REMIX_DATA.defaults.selections), d.selections || {});
    remixState.customTexts = deepClone(d.customTexts || {});
    remixState.manuallyDisabledNegatives = deepClone(d.manuallyDisabledNegatives || {});
    remixState.conflictOverrideKeepActive = {};
    remixState.activeTemplateName = tpl.name;

    closeModal("modal-templates");
    refresh();
    showToast('"' + tpl.name + '" Remix reçetesi yüklendi.', "success");
  }

  /* ==========================================================================
     Referans Fotoğraf Yükleme (Tamamen Yerel Bellek)
     ========================================================================== */

  function formatBytes(bytes) {
    if (!bytes) return "";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function clearRefImage() {
    if (refImagePreview && refImagePreview.url) {
      try { URL.revokeObjectURL(refImagePreview.url); } catch (e) {}
    }
    refImagePreview = null;
    refresh();
  }

  function handleRefFile(file) {
    if (!file || !file.type || file.type.indexOf("image/") !== 0) {
      showToast("Lütfen geçerli bir görsel dosyası seç (JPG, PNG, WEBP vb.).", "warning");
      return;
    }
    if (refImagePreview && refImagePreview.url) {
      try { URL.revokeObjectURL(refImagePreview.url); } catch (e) {}
    }
    var url = URL.createObjectURL(file);
    refImagePreview = {
      url: url,
      name: file.name,
      width: 0,
      height: 0,
      sizeLabel: formatBytes(file.size)
    };
    var img = new Image();
    img.onload = function () {
      if (refImagePreview && refImagePreview.url === url) {
        refImagePreview.width = img.naturalWidth;
        refImagePreview.height = img.naturalHeight;
        refresh();
      }
    };
    img.src = url;
    refresh();
  }

  /* ==========================================================================
     Olay Bağlama (Event Delegation)
     ========================================================================== */

  function bindEvents() {
    // Ana mod sekmeleri
    document.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextMode = btn.getAttribute("data-mode");
        if (nextMode === activeMode) return;
        activeMode = nextMode;
        refresh();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Üst araç çubuğu
    document.getElementById("btn-toggle-theme").addEventListener("click", function () {
      state.theme = state.theme === "light" ? "dark" : "light";
      refresh(true);
    });

    document.getElementById("btn-open-templates").addEventListener("click", function () {
      openTemplatesModal("full");
    });

    document.querySelectorAll("[data-open-template-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTemplatesModal(btn.getAttribute("data-open-template-tab"));
      });
    });

    document.getElementById("btn-save-template").addEventListener("click", openSaveTemplateModal);

    // Header overflow (⋯) menüsü
    var moreBtn = document.getElementById("btn-more-menu");
    var moreMenu = document.getElementById("header-more-menu");
    function closeMoreMenu() {
      if (moreMenu && !moreMenu.hidden) {
        moreMenu.hidden = true;
        if (moreBtn) moreBtn.setAttribute("aria-expanded", "false");
      }
    }
    if (moreBtn && moreMenu) {
      moreBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var nextHidden = !moreMenu.hidden;
        moreMenu.hidden = nextHidden;
        moreBtn.setAttribute("aria-expanded", String(!nextHidden));
      });
      document.addEventListener("click", function (e) {
        if (!e.target.closest(".overflow-menu-wrap")) closeMoreMenu();
      });
    }

    document.getElementById("btn-export-backup").addEventListener("click", function () {
      closeMoreMenu();
      Storage.exportBackup();
      showToast("Tüm modlar dahil tek yedek JSON indirildi.", "success");
    });

    document.getElementById("btn-import-backup").addEventListener("click", function () {
      closeMoreMenu();
      document.getElementById("input-import-file").click();
    });

    document.getElementById("input-import-file").addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];
      if (!file) return;
      Storage.importBackup(file, function (err, summary) {
        event.target.value = "";
        if (err) {
          showToast("Yedek yüklenemedi: " + err.message, "danger");
          return;
        }
        loadInitialData();
        refresh();
        showToast(
          "Yedek yüklendi: " + summary.templates + " şablon, " + summary.options + " seçenek, " + summary.negatives + " etiket.",
          "success"
        );
      });
    });

    document.getElementById("btn-reset-all").addEventListener("click", function () {
      closeMoreMenu();
      if (activeMode === "i2i") {
        if (!window.confirm("Image-to-Image ayarları varsayılan portre restorasyon reçetesine sıfırlanacak. Kayıtlı reçetelerin silinmez. Devam edilsin mi?")) {
          return;
        }
        i2iState = createDefaultI2IState();
        i2iOpenDrawers = {};
        refresh();
        showToast("Image-to-Image varsayılan reçeteye sıfırlandı.");
      } else if (activeMode === "remix") {
        if (!window.confirm("Remix ayarları varsayılana sıfırlanacak. Kayıtlı reçetelerin silinmez. Devam edilsin mi?")) {
          return;
        }
        remixState = createDefaultRemixState();
        remixOpenDrawers = {};
        refresh();
        showToast("Remix varsayılan reçeteye sıfırlandı.");
      } else {
        if (!window.confirm("Text-to-Image seçimleri başlangıçtaki orijinal stüdyo portresine sıfırlanacak. Kayıtlı şablonların silinmez. Devam edilsin mi?")) {
          return;
        }
        var keepTheme = state.theme;
        state = createDefaultState();
        state.theme = keepTheme;
        openDrawers = {};
        refresh();
        showToast("Varsayılan stüdyo portresine sıfırlandı.");
      }
    });

    // T2I Kilit butonu
    function toggleTechLock() {
      state.technicalLocked = !state.technicalLocked;
      refresh();
      showToast(state.technicalLocked ? "Sabit Teknik Altyapı kilitlendi." : "Sabit Teknik Altyapı kilidi açıldı.");
    }
    document.getElementById("btn-toggle-tech-lock").addEventListener("click", toggleTechLock);
    document.getElementById("btn-unlock-tech-inline").addEventListener("click", toggleTechLock);

    // T2I Özneyi sıfırla
    document.getElementById("btn-reset-subject").addEventListener("click", function () {
      var defSub = findTemplate("subject", "tpl-sub-chocolate-blazer");
      if (defSub) {
        applySubjectData(defSub.data, defSub.name);
        Object.keys(state.manuallyDisabledNegatives).forEach(function (id) {
          if (id.indexOf("sn-") === 0 || id.indexOf("cn-subject-") === 0) {
            delete state.manuallyDisabledNegatives[id];
          }
        });
        refresh();
        showToast("Değişken Özne varsayılana sıfırlandı (Teknik blok korundu).");
      }
    });

    // Sağ panel sekmeleri
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        getActiveUiState().activeTab = btn.getAttribute("data-tab");
        refresh(true);
      });
    });

    // Dinamik biçim seçicileri (delegation — yalnızca sağ çıktı paneli)
    document.getElementById("output-format-pills").addEventListener("click", function (e) {
      var pill = e.target.closest("[data-format]");
      if (!pill) return;
      getActiveUiState().outputFormat = pill.getAttribute("data-format");
      refresh(true);
    });

    document.getElementById("select-aspect-ratio").addEventListener("change", function (e) {
      state.aspectRatio = e.target.value;
      refresh(true);
    });

    document.getElementById("toggle-neg-tr-notes").addEventListener("change", function (e) {
      getActiveUiState().showNegTrNotes = e.target.checked;
      refresh(true);
    });

    // Katlanabilir Negatif Kartları (tüm modlarda ortak event delegation)
    document.querySelector(".editor-column").addEventListener("click", function (e) {
      var toggleNegBtn = e.target.closest("[data-toggle-neg-card]");
      if (!toggleNegBtn) return;
      var nKey = toggleNegBtn.getAttribute("data-toggle-neg-card");
      openNegCards[nKey] = !openNegCards[nKey];
      refresh();
    });

    // Kopyalama butonları
    document.querySelectorAll(".btn-copy").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-copy-target");
        var built = getActiveBuilt();
        var text = "";
        if (target === "en") text = built.en.active;
        else if (target === "tr") text = built.tr.plain;
        else if (target === "negative") text = built.negative.combinedEn;
        else if (target === "json") text = built.jsonText;
        copyTextToClipboard(text, btn);
      });
    });

    document.getElementById("btn-download-json").addEventListener("click", function () {
      var today = new Date().toISOString().slice(0, 10);
      var prefix = activeMode === "i2i" ? "prompt-i2i-cikti-" : activeMode === "remix" ? "prompt-remix-cikti-" : "prompt-cikti-";
      Storage.downloadJsonFile(prefix + today + ".json", getActiveBuilt().json);
      showToast("JSON çıktısı indirildi.", "success");
    });

    // Çakışma banner butonları
    document.getElementById("conflict-list").addEventListener("click", function (e) {
      var overrideBtn = e.target.closest("[data-override-rule]");
      var reapplyBtn = e.target.closest("[data-reapply-rule]");
      var built = getActiveBuilt();
      var uiState = getActiveUiState();

      if (overrideBtn) {
        var ruleId = overrideBtn.getAttribute("data-override-rule");
        built.negative.items.forEach(function (item) {
          if (item.conflict && item.conflict.ruleId === ruleId) {
            uiState.conflictOverrideKeepActive[item.overrideKey] = true;
          }
        });
        refresh();
        showToast("Çakışan etiketler isteğin üzerine aktif tutuldu.", "warning");
      } else if (reapplyBtn) {
        var rId = reapplyBtn.getAttribute("data-reapply-rule");
        built.negative.items.forEach(function (item) {
          if (item.conflict && item.conflict.ruleId === rId) {
            delete uiState.conflictOverrideKeepActive[item.overrideKey];
          }
        });
        refresh();
        showToast("Çakışma koruması yeniden uygulandı.");
      }
    });

    // --- T2I Sol Panel Etkileşimleri ---
    var t2iRoot = document.getElementById("t2i-editor-root");

    t2iRoot.addEventListener("change", function (e) {
      var sel = e.target.closest("[data-select-key]");
      if (sel) {
        var key = sel.getAttribute("data-select-key");
        state.selections[key] = sel.value;
        if (state.customTexts[key]) delete state.customTexts[key];
        if (["framing", "lens", "aperture", "angle", "distance", "motion", "lighting", "skin", "grade"].indexOf(key) !== -1) {
          state.activeTemplateNames.technical = "Özel Teknik";
        } else {
          state.activeTemplateNames.subject = "Özel Özne";
        }
        refresh();
        return;
      }
      var toggle = e.target.closest("[data-toggle-module]");
      if (toggle) {
        state.moduleEnabled[toggle.getAttribute("data-toggle-module")] = toggle.checked;
        refresh();
      }
    });

    t2iRoot.addEventListener("input", function (e) {
      if (e.target.id === "input-camera-note") {
        state.customCameraNote = e.target.value;
        refresh(true);
        return;
      }
      var enTa = e.target.closest("[data-custom-en]");
      if (enTa) {
        var kEn = enTa.getAttribute("data-custom-en");
        if (!state.customTexts[kEn]) state.customTexts[kEn] = {};
        state.customTexts[kEn].en = enTa.value;
        refresh(true);
        return;
      }
      var trTa = e.target.closest("[data-custom-tr]");
      if (trTa) {
        var kTr = trTa.getAttribute("data-custom-tr");
        if (!state.customTexts[kTr]) state.customTexts[kTr] = {};
        state.customTexts[kTr].tr = trTa.value;
        refresh(true);
      }
    });

    t2iRoot.addEventListener("click", function (e) {
      var addOptBtn = e.target.closest("[data-add-option]");
      if (addOptBtn) {
        openAddOptionModal(addOptBtn.getAttribute("data-add-option"));
        return;
      }
      var drawerBtn = e.target.closest("[data-toggle-drawer]");
      if (drawerBtn) {
        var dk = drawerBtn.getAttribute("data-toggle-drawer");
        openDrawers[dk] = !openDrawers[dk];
        refresh();
        return;
      }
      var revertBtn = e.target.closest("[data-revert-custom]");
      if (revertBtn) {
        delete state.customTexts[revertBtn.getAttribute("data-revert-custom")];
        refresh();
        showToast("Modül varsayılan metnine döndürüldü.");
        return;
      }
      var removeNegBtn = e.target.closest("[data-remove-neg]");
      if (removeNegBtn) {
        e.stopPropagation();
        var negId = removeNegBtn.getAttribute("data-remove-neg");
        var grp = removeNegBtn.getAttribute("data-neg-group");
        customNegatives[grp] = (customNegatives[grp] || []).filter(function (n) { return n.id !== negId; });
        delete state.manuallyDisabledNegatives[negId];
        Storage.saveCustomNegatives(customNegatives);
        refresh();
        showToast("Özel negatif etiket silindi.");
        return;
      }
      var chipBtn = e.target.closest("[data-chip-id]");
      if (chipBtn) {
        var chipId = chipBtn.getAttribute("data-chip-id");
        var status = chipBtn.getAttribute("data-chip-status");
        var overrideKey = chipBtn.getAttribute("data-override-key");
        if (status === "conflict_off" && overrideKey) {
          state.conflictOverrideKeepActive[overrideKey] = true;
          delete state.manuallyDisabledNegatives[chipId];
          showToast("Etiket çakışmaya rağmen aktif tutuldu.", "warning");
        } else if (status === "manual_off") {
          delete state.manuallyDisabledNegatives[chipId];
          if (overrideKey) state.conflictOverrideKeepActive[overrideKey] = true;
        } else {
          state.manuallyDisabledNegatives[chipId] = true;
          if (overrideKey) delete state.conflictOverrideKeepActive[overrideKey];
        }
        refresh();
        return;
      }
      var bulkBtn = e.target.closest("[data-neg-bulk]");
      if (bulkBtn) {
        var mode = bulkBtn.getAttribute("data-neg-bulk");
        var group = bulkBtn.getAttribute("data-neg-group");
        var catalog = getMergedCatalog();
        var list = group === "fixed" ? catalog.fixedNegatives : catalog.subjectNegatives;
        list.forEach(function (item) {
          if (mode === "on") delete state.manuallyDisabledNegatives[item.id];
          else state.manuallyDisabledNegatives[item.id] = true;
        });
        refresh();
      }
    });

    t2iRoot.addEventListener("submit", function (e) {
      var form = e.target.closest("[data-add-neg-form]");
      if (!form) return;
      e.preventDefault();
      var group = form.getAttribute("data-add-neg-form");
      var enVal = (form.querySelector('input[name="en"]').value || "").trim();
      var trVal = (form.querySelector('input[name="tr"]').value || "").trim();
      if (!enVal) return;

      var newTag = {
        id: "cn-" + group + "-" + Date.now(),
        en: enVal,
        tr: trVal || enVal,
        desc: trVal ? ("Kullanıcı tarafından eklendi: " + trVal) : "Kullanıcı tarafından eklendi.",
        custom: true
      };
      if (!Array.isArray(customNegatives[group])) customNegatives[group] = [];
      customNegatives[group].push(newTag);
      Storage.saveCustomNegatives(customNegatives);
      refresh();
      showToast('"' + enVal + '" etiketi listeye eklendi.', "success");
    });

    // --- I2I Sol Panel Etkileşimleri ---
    var i2iRoot = document.getElementById("i2i-editor-root");

    i2iRoot.addEventListener("click", function (e) {
      if (e.target.closest("[data-i2i-open-templates]")) {
        openTemplatesModal();
        return;
      }
      if (e.target.closest("#btn-i2i-reset-inline")) {
        i2iState = createDefaultI2IState();
        i2iOpenDrawers = {};
        refresh();
        showToast("Image-to-Image varsayılan reçeteye döndü.");
        return;
      }
      if (e.target.closest("#i2i-ref-dropzone") || e.target.closest("#btn-ref-change")) {
        var fileInput = document.getElementById("i2i-ref-file");
        if (fileInput) fileInput.click();
        return;
      }
      if (e.target.closest("#btn-ref-clear")) {
        clearRefImage();
        return;
      }
      var addOptBtn = e.target.closest("[data-add-option]");
      if (addOptBtn) {
        openAddOptionModal(addOptBtn.getAttribute("data-add-option"));
        return;
      }
      var catBtn = e.target.closest("[data-i2i-category]");
      if (catBtn) {
        var nextCat = catBtn.getAttribute("data-i2i-category");
        i2iState.category = nextCat;
        var catDef = findOption(I2I_DATA.categories, nextCat);
        if (catDef && catDef.defaultLens && i2iState.cameraStyle === "cinematic") {
          i2iState.lens = catDef.defaultLens;
        }
        i2iState.conflictOverrideKeepActive = {};
        i2iState.activeTemplateName = "Özel (" + catDef.shortLabel + ")";
        refresh();
        return;
      }
      var ageBtn = e.target.closest("[data-i2i-age]");
      if (ageBtn) {
        i2iState.portraitAge = ageBtn.getAttribute("data-i2i-age");
        i2iState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var intBtn = e.target.closest("[data-i2i-intensity]");
      if (intBtn) {
        i2iState.intensity = intBtn.getAttribute("data-i2i-intensity");
        refresh();
        return;
      }
      var styleBtn = e.target.closest("[data-i2i-style]");
      if (styleBtn) {
        var nextStyle = styleBtn.getAttribute("data-i2i-style");
        i2iState.cameraStyle = nextStyle;
        var stDef = findOption(I2I_DATA.cameraStyles, nextStyle);
        if (stDef && stDef.defaultTexture) {
          i2iState.texture = stDef.defaultTexture;
          delete i2iState.customTexts.texture;
        }
        if (nextStyle === "cinematic") {
          var cDef = findOption(I2I_DATA.categories, i2iState.category);
          if (cDef && cDef.defaultLens) i2iState.lens = cDef.defaultLens;
        }
        i2iState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var drawerBtn = e.target.closest("[data-i2i-drawer]");
      if (drawerBtn) {
        var dk = drawerBtn.getAttribute("data-i2i-drawer");
        i2iOpenDrawers[dk] = !i2iOpenDrawers[dk];
        refresh();
        return;
      }
      var revBtn = e.target.closest("[data-i2i-revert-custom]");
      if (revBtn) {
        delete i2iState.customTexts[revBtn.getAttribute("data-i2i-revert-custom")];
        refresh();
        showToast("Modül varsayılan metnine döndürüldü.");
        return;
      }
      var rmNeg = e.target.closest("[data-i2i-remove-neg]");
      if (rmNeg) {
        e.stopPropagation();
        var nid = rmNeg.getAttribute("data-i2i-remove-neg");
        i2iCustomNegatives = i2iCustomNegatives.filter(function (n) { return n.id !== nid; });
        delete i2iState.manuallyDisabledNegatives[nid];
        Storage.saveI2ICustomNegatives(i2iCustomNegatives);
        refresh();
        showToast("Özel negatif etiket silindi.");
        return;
      }
      var chipBtn = e.target.closest("[data-i2i-chip-id]");
      if (chipBtn) {
        var cid = chipBtn.getAttribute("data-i2i-chip-id");
        var cstat = chipBtn.getAttribute("data-i2i-chip-status");
        var cov = chipBtn.getAttribute("data-i2i-override-key");
        if (cstat === "conflict_off" && cov) {
          i2iState.conflictOverrideKeepActive[cov] = true;
          delete i2iState.manuallyDisabledNegatives[cid];
          showToast("Etiket çakışmaya rağmen aktif tutuldu.", "warning");
        } else if (cstat === "manual_off") {
          delete i2iState.manuallyDisabledNegatives[cid];
          if (cov) i2iState.conflictOverrideKeepActive[cov] = true;
        } else {
          i2iState.manuallyDisabledNegatives[cid] = true;
          if (cov) delete i2iState.conflictOverrideKeepActive[cov];
        }
        refresh();
        return;
      }
      var bulkBtn = e.target.closest("[data-i2i-neg-bulk]");
      if (bulkBtn) {
        var bmode = bulkBtn.getAttribute("data-i2i-neg-bulk");
        getMergedI2ICatalog().negatives.forEach(function (item) {
          if (bmode === "on") delete i2iState.manuallyDisabledNegatives[item.id];
          else i2iState.manuallyDisabledNegatives[item.id] = true;
        });
        refresh();
      }
    });

    i2iRoot.addEventListener("change", function (e) {
      if (e.target.id === "i2i-ref-file") {
        var f = e.target.files && e.target.files[0];
        if (f) handleRefFile(f);
        e.target.value = "";
        return;
      }
      var sel = e.target.closest("[data-i2i-select]");
      if (sel) {
        var k = sel.getAttribute("data-i2i-select");
        i2iState[k] = sel.value;
        if (i2iState.customTexts[k]) delete i2iState.customTexts[k];
        refresh();
        return;
      }
      var tog = e.target.closest("[data-i2i-toggle]");
      if (tog) {
        i2iState.moduleEnabled[tog.getAttribute("data-i2i-toggle")] = tog.checked;
        refresh();
        return;
      }
      var lck = e.target.closest("[data-i2i-lock]");
      if (lck) {
        var lk = lck.getAttribute("data-i2i-lock");
        i2iState.locks[lk] = lck.checked;
        i2iState.conflictOverrideKeepActive = {};
        refresh();
      }
    });

    i2iRoot.addEventListener("input", function (e) {
      var ov = e.target.closest("[data-i2i-lock-override]");
      if (ov) {
        i2iState.lockOverrides[ov.getAttribute("data-i2i-lock-override")] = ov.value;
        refresh(true);
        return;
      }
      var enTa = e.target.closest("[data-i2i-custom-en]");
      if (enTa) {
        var ke = enTa.getAttribute("data-i2i-custom-en");
        if (!i2iState.customTexts[ke]) i2iState.customTexts[ke] = {};
        i2iState.customTexts[ke].en = enTa.value;
        refresh(true);
        return;
      }
      var trTa = e.target.closest("[data-i2i-custom-tr]");
      if (trTa) {
        var kt = trTa.getAttribute("data-i2i-custom-tr");
        if (!i2iState.customTexts[kt]) i2iState.customTexts[kt] = {};
        i2iState.customTexts[kt].tr = trTa.value;
        refresh(true);
      }
    });

    i2iRoot.addEventListener("submit", function (e) {
      if (e.target.id !== "form-i2i-add-neg") return;
      e.preventDefault();
      var enVal = (e.target.querySelector('input[name="en"]').value || "").trim();
      var trVal = (e.target.querySelector('input[name="tr"]').value || "").trim();
      if (!enVal) return;

      i2iCustomNegatives.push({
        id: "i2i-cn-" + Date.now(),
        group: "general",
        en: enVal,
        tr: trVal || enVal,
        desc: trVal ? ("Kullanıcı tarafından eklendi: " + trVal) : "Kullanıcı tarafından eklendi.",
        custom: true
      });
      Storage.saveI2ICustomNegatives(i2iCustomNegatives);
      refresh();
      showToast('"' + enVal + '" etiketi Image-to-Image listesine eklendi.', "success");
    });

    // Referans fotoğraf sürükle-bırak
    i2iRoot.addEventListener("dragover", function (e) {
      var dz = e.target.closest("#i2i-ref-dropzone");
      if (!dz) return;
      e.preventDefault();
      dz.classList.add("is-dragover");
    });
    i2iRoot.addEventListener("dragleave", function (e) {
      var dz = e.target.closest("#i2i-ref-dropzone");
      if (dz) dz.classList.remove("is-dragover");
    });
    i2iRoot.addEventListener("drop", function (e) {
      var dz = e.target.closest("#i2i-ref-dropzone");
      if (!dz) return;
      e.preventDefault();
      dz.classList.remove("is-dragover");
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleRefFile(f);
    });

    // --- Remix Sol Panel Etkileşimleri ---
    var rmRoot = document.getElementById("remix-editor-root");

    rmRoot.addEventListener("click", function (e) {
      if (e.target.closest("[data-remix-open-templates]")) {
        openTemplatesModal();
        return;
      }
      if (e.target.closest("#btn-remix-disable-all")) {
        Object.keys(remixState.moduleEnabled).forEach(function (k) {
          remixState.moduleEnabled[k] = false;
        });
        remixState.activeTemplateName = "Temiz Başlangıç (Tüm Modüller Kapalı)";
        refresh();
        showToast("Tüm değiştirilebilir modüller kapatıldı; sadece kimlik kilidi aktif.");
        return;
      }
      var refDz = e.target.closest("[data-ref-dropzone]");
      if (refDz) {
        var inp = document.getElementById(refDz.getAttribute("data-ref-dropzone"));
        if (inp) inp.click();
        return;
      }
      var refCh = e.target.closest("[data-ref-change]");
      if (refCh) {
        var inpC = document.getElementById(refCh.getAttribute("data-ref-change"));
        if (inpC) inpC.click();
        return;
      }
      if (e.target.closest("[data-ref-clear]")) {
        clearRefImage();
        return;
      }
      var lockTypeBtn = e.target.closest("[data-remix-lock-type]");
      if (lockTypeBtn) {
        var nextType = lockTypeBtn.getAttribute("data-remix-lock-type");
        remixState.subjectLockType = nextType;
        if (nextType === "object") {
          remixState.moduleEnabled.skin = false;
          remixState.moduleEnabled.outfit = false;
          remixState.moduleEnabled.expressionPose = false;
        }
        remixState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var camStyleBtn = e.target.closest("[data-remix-cam-style]");
      if (camStyleBtn) {
        remixState.selections.cameraStyle = camStyleBtn.getAttribute("data-remix-cam-style");
        remixState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var addOptBtn = e.target.closest("[data-add-option]");
      if (addOptBtn) {
        openAddOptionModal(addOptBtn.getAttribute("data-add-option"));
        return;
      }
      var drBtn = e.target.closest("[data-remix-drawer]");
      if (drBtn) {
        var rdk = drBtn.getAttribute("data-remix-drawer");
        remixOpenDrawers[rdk] = !remixOpenDrawers[rdk];
        refresh();
        return;
      }
      var revBtn = e.target.closest("[data-remix-revert-custom]");
      if (revBtn) {
        delete remixState.customTexts[revBtn.getAttribute("data-remix-revert-custom")];
        refresh();
        showToast("Modül varsayılan metnine döndürüldü.");
        return;
      }
      var rmNeg = e.target.closest("[data-remix-remove-neg]");
      if (rmNeg) {
        e.stopPropagation();
        var rnid = rmNeg.getAttribute("data-remix-remove-neg");
        remixCustomNegatives = remixCustomNegatives.filter(function (n) { return n.id !== rnid; });
        delete remixState.manuallyDisabledNegatives[rnid];
        Storage.saveRemixCustomNegatives(remixCustomNegatives);
        refresh();
        showToast("Özel negatif etiket silindi.");
        return;
      }
      var chipBtn = e.target.closest("[data-remix-chip-id]");
      if (chipBtn) {
        var rcid = chipBtn.getAttribute("data-remix-chip-id");
        var rstat = chipBtn.getAttribute("data-remix-chip-status");
        var rov = chipBtn.getAttribute("data-remix-override-key");
        if (rstat === "conflict_off" && rov) {
          remixState.conflictOverrideKeepActive[rov] = true;
          delete remixState.manuallyDisabledNegatives[rcid];
          showToast("Etiket çakışmaya rağmen aktif tutuldu.", "warning");
        } else if (rstat === "manual_off") {
          delete remixState.manuallyDisabledNegatives[rcid];
          if (rov) remixState.conflictOverrideKeepActive[rov] = true;
        } else {
          remixState.manuallyDisabledNegatives[rcid] = true;
          if (rov) delete remixState.conflictOverrideKeepActive[rov];
        }
        refresh();
        return;
      }
      var bulkBtn = e.target.closest("[data-remix-neg-bulk]");
      if (bulkBtn) {
        var rmMode = bulkBtn.getAttribute("data-remix-neg-bulk");
        getMergedRemixCatalog().negatives.forEach(function (item) {
          if (rmMode === "on") delete remixState.manuallyDisabledNegatives[item.id];
          else remixState.manuallyDisabledNegatives[item.id] = true;
        });
        refresh();
      }
    });

    rmRoot.addEventListener("change", function (e) {
      if (e.target.matches("[data-ref-input]")) {
        var f = e.target.files && e.target.files[0];
        if (f) handleRefFile(f);
        e.target.value = "";
        return;
      }
      var lck = e.target.closest("[data-remix-lock]");
      if (lck) {
        remixState[lck.getAttribute("data-remix-lock")] = lck.checked;
        remixState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var tog = e.target.closest("[data-remix-toggle]");
      if (tog) {
        remixState.moduleEnabled[tog.getAttribute("data-remix-toggle")] = tog.checked;
        remixState.conflictOverrideKeepActive = {};
        refresh();
        return;
      }
      var sel = e.target.closest("[data-remix-select]");
      if (sel) {
        var rsk = sel.getAttribute("data-remix-select");
        remixState.selections[rsk] = sel.value;
        if (remixState.customTexts[rsk]) delete remixState.customTexts[rsk];
        remixState.activeTemplateName = "Özel Remix";
        refresh();
      }
    });

    rmRoot.addEventListener("input", function (e) {
      var enTa = e.target.closest("[data-remix-custom-en]");
      if (enTa) {
        var ke = enTa.getAttribute("data-remix-custom-en");
        if (!remixState.customTexts[ke]) remixState.customTexts[ke] = {};
        remixState.customTexts[ke].en = enTa.value;
        refresh(true);
        return;
      }
      var trTa = e.target.closest("[data-remix-custom-tr]");
      if (trTa) {
        var kt = trTa.getAttribute("data-remix-custom-tr");
        if (!remixState.customTexts[kt]) remixState.customTexts[kt] = {};
        remixState.customTexts[kt].tr = trTa.value;
        refresh(true);
      }
    });

    rmRoot.addEventListener("submit", function (e) {
      if (e.target.id !== "form-remix-add-neg") return;
      e.preventDefault();
      var enVal = (e.target.querySelector('input[name="en"]').value || "").trim();
      var trVal = (e.target.querySelector('input[name="tr"]').value || "").trim();
      if (!enVal) return;

      remixCustomNegatives.push({
        id: "rm-cn-" + Date.now(),
        group: "compositing",
        en: enVal,
        tr: trVal || enVal,
        desc: trVal ? ("Kullanıcı tarafından eklendi: " + trVal) : "Kullanıcı tarafından eklendi.",
        custom: true
      });
      Storage.saveRemixCustomNegatives(remixCustomNegatives);
      refresh();
      showToast('"' + enVal + '" etiketi Remix listesine eklendi.', "success");
    });

    rmRoot.addEventListener("dragover", function (e) {
      var dz = e.target.closest("[data-ref-dropzone]");
      if (!dz) return;
      e.preventDefault();
      dz.classList.add("is-dragover");
    });
    rmRoot.addEventListener("dragleave", function (e) {
      var dz = e.target.closest("[data-ref-dropzone]");
      if (dz) dz.classList.remove("is-dragover");
    });
    rmRoot.addEventListener("drop", function (e) {
      var dz = e.target.closest("[data-ref-dropzone]");
      if (!dz) return;
      e.preventDefault();
      dz.classList.remove("is-dragover");
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleRefFile(f);
    });

    // --- Modallar ---
    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.getAttribute("data-close-modal"));
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMoreMenu();
        document.querySelectorAll(".modal-backdrop").forEach(function (m) { m.hidden = true; });
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "C" || e.key === "c")) {
        var activeEl = document.activeElement;
        var inInput = activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.isContentEditable);
        var hasSelection = window.getSelection && String(window.getSelection()).length > 0;
        if (inInput || hasSelection) return;
        e.preventDefault();
        var uiState = getActiveUiState();
        var built = getActiveBuilt();
        var tab = uiState.activeTab || "en";
        var copyText = tab === "tr" ? built.tr.plain
          : tab === "negative" ? built.negative.combinedEn
          : tab === "json" ? built.jsonText
          : built.en.active;
        var activeBtn = document.querySelector('#pane-' + tab + ' .btn-copy');
        copyTextToClipboard(copyText, activeBtn);
      }
    });

    // Modal: Yeni Seçenek Ekle (Hem T2I hem I2I destekler)
    document.getElementById("form-add-option").addEventListener("submit", function (e) {
      e.preventDefault();
      var modKey = document.getElementById("add-opt-module").value;
      var label = document.getElementById("add-opt-label").value.trim();
      var desc = document.getElementById("add-opt-desc").value.trim();
      var en = document.getElementById("add-opt-en").value.trim();
      var tr = document.getElementById("add-opt-tr").value.trim();
      var fstopRaw = document.getElementById("add-opt-fstop").value.trim();
      if (!label || !en) return;

      var isI2IOpt = modKey.indexOf("i2i:") === 0;
      var isRemixOpt = modKey.indexOf("remix:") === 0;
      var realKey = isI2IOpt ? modKey.replace("i2i:", "") : (isRemixOpt ? modKey.replace("remix:", "") : modKey);

      var optObj = {
        id: "custom-" + realKey + "-" + Date.now(),
        label: label,
        desc: desc || "Kullanıcı tarafından eklenen özel seçenek.",
        en: en,
        tr: tr || label,
        custom: true
      };
      if ((realKey === "aperture" || modKey === "i2i:lens") && fstopRaw !== "") {
        var parsedF = parseFloat(fstopRaw);
        if (!isNaN(parsedF)) optObj.fStop = parsedF;
      }

      if (isI2IOpt) {
        if (!Array.isArray(i2iCustomOptions[realKey])) i2iCustomOptions[realKey] = [];
        i2iCustomOptions[realKey].push(optObj);
        Storage.saveI2ICustomOptions(i2iCustomOptions);
        i2iState[realKey] = optObj.id;
        if (i2iState.customTexts[realKey]) delete i2iState.customTexts[realKey];
      } else if (isRemixOpt) {
        if (!Array.isArray(remixCustomOptions[realKey])) remixCustomOptions[realKey] = [];
        remixCustomOptions[realKey].push(optObj);
        Storage.saveRemixCustomOptions(remixCustomOptions);
        remixState.selections[realKey] = optObj.id;
        if (remixState.customTexts[realKey]) delete remixState.customTexts[realKey];
      } else {
        if (!Array.isArray(customOptions[realKey])) customOptions[realKey] = [];
        customOptions[realKey].push(optObj);
        Storage.saveCustomOptions(customOptions);
        if (activeMode === "remix") {
          remixState.selections[realKey] = optObj.id;
          if (remixState.customTexts[realKey]) delete remixState.customTexts[realKey];
        } else {
          state.selections[realKey] = optObj.id;
          if (state.customTexts[realKey]) delete state.customTexts[realKey];
        }
      }

      closeModal("modal-add-option");
      refresh();
      showToast('"' + label + '" seçeneği eklendi ve seçildi.', "success");
    });

    // Modal: Şablon Kaydet (Moda göre T2I veya I2I)
    document.getElementById("form-save-template").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("save-tpl-name").value.trim();
      var desc = document.getElementById("save-tpl-desc").value.trim();
      if (!name) return;

      if (activeMode === "i2i") {
        var i2iTpl = {
          id: "i2i-utpl-" + Date.now(),
          name: name,
          desc: desc || "Kayıtlı Image-to-Image reçetesi.",
          builtin: false,
          createdAt: new Date().toISOString(),
          data: {
            category: i2iState.category,
            portraitAge: i2iState.portraitAge,
            defect: i2iState.defect,
            intensity: i2iState.intensity,
            cameraStyle: i2iState.cameraStyle,
            lens: i2iState.lens,
            texture: i2iState.texture,
            locks: deepClone(i2iState.locks),
            lockOverrides: deepClone(i2iState.lockOverrides),
            moduleEnabled: deepClone(i2iState.moduleEnabled),
            customTexts: deepClone(i2iState.customTexts),
            manuallyDisabledNegatives: deepClone(i2iState.manuallyDisabledNegatives)
          }
        };
        i2iUserTemplates.unshift(i2iTpl);
        Storage.saveI2ITemplates(i2iUserTemplates);
        i2iState.activeTemplateName = name;
        closeModal("modal-save-template");
        refresh();
        showToast('"' + name + '" reçetesi kaydedildi.', "success");
        return;
      }

      if (activeMode === "remix") {
        var rmTpl = {
          id: "rm-utpl-" + Date.now(),
          name: name,
          desc: desc || "Kayıtlı Remix reçetesi.",
          builtin: false,
          createdAt: new Date().toISOString(),
          data: {
            subjectLockType: remixState.subjectLockType,
            keepFaceIdentity: remixState.keepFaceIdentity,
            keepExpression: remixState.keepExpression,
            keepPose: remixState.keepPose,
            moduleEnabled: deepClone(remixState.moduleEnabled),
            selections: deepClone(remixState.selections),
            customTexts: deepClone(remixState.customTexts),
            manuallyDisabledNegatives: deepClone(remixState.manuallyDisabledNegatives)
          }
        };
        remixUserTemplates.unshift(rmTpl);
        Storage.saveRemixTemplates(remixUserTemplates);
        remixState.activeTemplateName = name;
        closeModal("modal-save-template");
        refresh();
        showToast('"' + name + '" Remix reçetesi kaydedildi.', "success");
        return;
      }

      var scopeInput = document.querySelector('input[name="tpl-scope"]:checked');
      var scope = scopeInput ? scopeInput.value : "full";
      var tpl = {
        id: "utpl-" + scope + "-" + Date.now(),
        name: name,
        desc: desc || "Kayıtlı kullanıcı şablonu.",
        builtin: false,
        createdAt: new Date().toISOString(),
        data: {}
      };

      if (scope === "technical") {
        var mDisabledFixed = {};
        Object.keys(state.manuallyDisabledNegatives).forEach(function (id) {
          if (id.indexOf("fn-") === 0 || id.indexOf("cn-fixed-") === 0) mDisabledFixed[id] = true;
        });
        tpl.data = {
          moduleEnabled: { camera: state.moduleEnabled.camera, lighting: state.moduleEnabled.lighting, skin: state.moduleEnabled.skin, grade: state.moduleEnabled.grade },
          selections: {
            framing: state.selections.framing, lens: state.selections.lens, aperture: state.selections.aperture,
            angle: state.selections.angle, distance: state.selections.distance, motion: state.selections.motion,
            lighting: state.selections.lighting, skin: state.selections.skin, grade: state.selections.grade
          },
          customTexts: {
            lighting: state.customTexts.lighting ? deepClone(state.customTexts.lighting) : null,
            skin: state.customTexts.skin ? deepClone(state.customTexts.skin) : null,
            grade: state.customTexts.grade ? deepClone(state.customTexts.grade) : null
          },
          customCameraNote: state.customCameraNote || "",
          manuallyDisabledFixed: mDisabledFixed
        };
        state.activeTemplateNames.technical = name;
      } else if (scope === "subject") {
        var mDisabledSub = {};
        Object.keys(state.manuallyDisabledNegatives).forEach(function (id) {
          if (id.indexOf("sn-") === 0 || id.indexOf("cn-subject-") === 0) mDisabledSub[id] = true;
        });
        tpl.data = {
          moduleEnabled: { placement: state.moduleEnabled.placement, expression: state.moduleEnabled.expression, handPose: state.moduleEnabled.handPose, hairFace: state.moduleEnabled.hairFace, outfit: state.moduleEnabled.outfit },
          selections: {
            placement: state.selections.placement, expression: state.selections.expression,
            handPose: state.selections.handPose, hairFace: state.selections.hairFace, outfit: state.selections.outfit
          },
          customTexts: {
            placement: state.customTexts.placement ? deepClone(state.customTexts.placement) : null,
            expression: state.customTexts.expression ? deepClone(state.customTexts.expression) : null,
            handPose: state.customTexts.handPose ? deepClone(state.customTexts.handPose) : null,
            hairFace: state.customTexts.hairFace ? deepClone(state.customTexts.hairFace) : null,
            outfit: state.customTexts.outfit ? deepClone(state.customTexts.outfit) : null
          },
          manuallyDisabledSubject: mDisabledSub
        };
        state.activeTemplateNames.subject = name;
      } else {
        tpl.data = {
          moduleEnabled: deepClone(state.moduleEnabled),
          selections: deepClone(state.selections),
          customTexts: deepClone(state.customTexts),
          customCameraNote: state.customCameraNote || "",
          manuallyDisabledNegatives: deepClone(state.manuallyDisabledNegatives)
        };
        state.activeTemplateNames.full = name;
        state.activeTemplateNames.technical = name;
        state.activeTemplateNames.subject = name;
      }

      if (!Array.isArray(userTemplates[scope])) userTemplates[scope] = [];
      userTemplates[scope].unshift(tpl);
      Storage.saveUserTemplates(userTemplates);
      closeModal("modal-save-template");
      refresh();
      showToast('"' + name + '" şablonu kaydedildi.', "success");
    });

    // Modal: Şablon Kütüphanesi
    document.querySelectorAll(".template-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTemplateTab = btn.getAttribute("data-tpl-tab");
        renderT2ITemplatesModal();
      });
    });

    document.getElementById("template-grid").addEventListener("click", function (e) {
      var applyRmBtn = e.target.closest("[data-apply-remix-tpl]");
      if (applyRmBtn) {
        applyRemixTemplate(applyRmBtn.getAttribute("data-apply-remix-tpl"));
        return;
      }
      var delRmBtn = e.target.closest("[data-delete-remix-tpl]");
      if (delRmBtn) {
        var rdid = delRmBtn.getAttribute("data-delete-remix-tpl");
        remixUserTemplates = remixUserTemplates.filter(function (t) { return t.id !== rdid; });
        Storage.saveRemixTemplates(remixUserTemplates);
        renderRemixTemplatesModal();
        showToast("Remix reçetesi silindi.");
        return;
      }
      var applyI2IBtn = e.target.closest("[data-apply-i2i-tpl]");
      if (applyI2IBtn) {
        applyI2ITemplate(applyI2IBtn.getAttribute("data-apply-i2i-tpl"));
        return;
      }
      var delI2IBtn = e.target.closest("[data-delete-i2i-tpl]");
      if (delI2IBtn) {
        var did = delI2IBtn.getAttribute("data-delete-i2i-tpl");
        i2iUserTemplates = i2iUserTemplates.filter(function (t) { return t.id !== did; });
        Storage.saveI2ITemplates(i2iUserTemplates);
        renderI2ITemplatesModal();
        showToast("Reçete silindi.");
        return;
      }
      var applyBtn = e.target.closest("[data-apply-tpl]");
      if (applyBtn) {
        applyTemplate(applyBtn.getAttribute("data-tpl-scope"), applyBtn.getAttribute("data-apply-tpl"));
        return;
      }
      var delBtn = e.target.closest("[data-delete-tpl]");
      if (delBtn) {
        var scope = delBtn.getAttribute("data-tpl-scope");
        var id = delBtn.getAttribute("data-delete-tpl");
        userTemplates[scope] = (userTemplates[scope] || []).filter(function (t) { return t.id !== id; });
        Storage.saveUserTemplates(userTemplates);
        renderT2ITemplatesModal();
        showToast("Şablon silindi.");
      }
    });
  }

  function init() {
    loadInitialData();
    bindEvents();
    refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

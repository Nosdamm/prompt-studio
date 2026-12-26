/**
 * Prompt Studio — Yerel Depolama & Yedekleme (storage.js)
 * ---------------------------------------------------------------------------
 * Tüm kayıtlı şablonlar, özel seçenekler, özel negatif etiketler ve son
 * çalışma durumu tarayıcının localStorage alanında güvenle saklanır.
 */

(function (global) {
  "use strict";

  var PREFIX = "modular_prompt_builder_v1_";
  var KEYS = {
    state: PREFIX + "state",
    userTemplates: PREFIX + "user_templates",
    customOptions: PREFIX + "custom_options",
    customNegatives: PREFIX + "custom_negatives",
    activeMode: PREFIX + "active_mode",
    i2iState: PREFIX + "i2i_state",
    i2iTemplates: PREFIX + "i2i_templates",
    i2iCustomOptions: PREFIX + "i2i_custom_options",
    i2iCustomNegatives: PREFIX + "i2i_custom_negatives",
    remixState: PREFIX + "remix_state",
    remixTemplates: PREFIX + "remix_templates",
    remixCustomOptions: PREFIX + "remix_custom_options",
    remixCustomNegatives: PREFIX + "remix_custom_negatives"
  };

  function safeGet(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function loadState() {
    return safeGet(KEYS.state, null);
  }

  function saveState(state) {
    return safeSet(KEYS.state, state);
  }

  function loadUserTemplates() {
    var data = safeGet(KEYS.userTemplates, null);
    if (!data || typeof data !== "object") {
      return { technical: [], subject: [], full: [] };
    }
    return {
      technical: Array.isArray(data.technical) ? data.technical : [],
      subject: Array.isArray(data.subject) ? data.subject : [],
      full: Array.isArray(data.full) ? data.full : []
    };
  }

  function saveUserTemplates(templates) {
    return safeSet(KEYS.userTemplates, templates);
  }

  function loadCustomOptions() {
    var data = safeGet(KEYS.customOptions, null);
    return data && typeof data === "object" ? data : {};
  }

  function saveCustomOptions(options) {
    return safeSet(KEYS.customOptions, options);
  }

  function loadCustomNegatives() {
    var data = safeGet(KEYS.customNegatives, null);
    if (!data || typeof data !== "object") {
      return { fixed: [], subject: [] };
    }
    return {
      fixed: Array.isArray(data.fixed) ? data.fixed : [],
      subject: Array.isArray(data.subject) ? data.subject : []
    };
  }

  function saveCustomNegatives(negatives) {
    return safeSet(KEYS.customNegatives, negatives);
  }

  function loadActiveMode() {
    var mode = safeGet(KEYS.activeMode, "t2i");
    if (mode === "i2i" || mode === "remix") return mode;
    return "t2i";
  }

  function saveActiveMode(mode) {
    var clean = (mode === "i2i" || mode === "remix") ? mode : "t2i";
    return safeSet(KEYS.activeMode, clean);
  }

  function loadI2IState() {
    return safeGet(KEYS.i2iState, null);
  }

  function saveI2IState(state) {
    return safeSet(KEYS.i2iState, state);
  }

  function loadI2ITemplates() {
    var data = safeGet(KEYS.i2iTemplates, null);
    return Array.isArray(data) ? data : [];
  }

  function saveI2ITemplates(templates) {
    return safeSet(KEYS.i2iTemplates, Array.isArray(templates) ? templates : []);
  }

  function loadI2ICustomOptions() {
    var data = safeGet(KEYS.i2iCustomOptions, null);
    return data && typeof data === "object" ? data : {};
  }

  function saveI2ICustomOptions(options) {
    return safeSet(KEYS.i2iCustomOptions, options);
  }

  function loadI2ICustomNegatives() {
    var data = safeGet(KEYS.i2iCustomNegatives, null);
    return Array.isArray(data) ? data : [];
  }

  function saveI2ICustomNegatives(negatives) {
    return safeSet(KEYS.i2iCustomNegatives, Array.isArray(negatives) ? negatives : []);
  }

  function loadRemixState() {
    return safeGet(KEYS.remixState, null);
  }

  function saveRemixState(state) {
    return safeSet(KEYS.remixState, state);
  }

  function loadRemixTemplates() {
    var data = safeGet(KEYS.remixTemplates, null);
    return Array.isArray(data) ? data : [];
  }

  function saveRemixTemplates(templates) {
    return safeSet(KEYS.remixTemplates, Array.isArray(templates) ? templates : []);
  }

  function loadRemixCustomOptions() {
    var data = safeGet(KEYS.remixCustomOptions, null);
    return data && typeof data === "object" ? data : {};
  }

  function saveRemixCustomOptions(options) {
    return safeSet(KEYS.remixCustomOptions, options);
  }

  function loadRemixCustomNegatives() {
    var data = safeGet(KEYS.remixCustomNegatives, null);
    return Array.isArray(data) ? data : [];
  }

  function saveRemixCustomNegatives(negatives) {
    return safeSet(KEYS.remixCustomNegatives, Array.isArray(negatives) ? negatives : []);
  }

  function downloadJsonFile(filename, dataObj) {
    var jsonStr = JSON.stringify(dataObj, null, 2);
    var blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function exportBackup() {
    var today = new Date().toISOString().slice(0, 10);
    var payload = {
      app: "Prompt Studio — Modüler Prompt Builder",
      schemaVersion: "3.0",
      exportedAt: new Date().toISOString(),
      activeMode: loadActiveMode(),
      state: loadState(),
      userTemplates: loadUserTemplates(),
      customOptions: loadCustomOptions(),
      customNegatives: loadCustomNegatives(),
      i2i: {
        state: loadI2IState(),
        templates: loadI2ITemplates(),
        customOptions: loadI2ICustomOptions(),
        customNegatives: loadI2ICustomNegatives()
      },
      remix: {
        state: loadRemixState(),
        templates: loadRemixTemplates(),
        customOptions: loadRemixCustomOptions(),
        customNegatives: loadRemixCustomNegatives()
      }
    };
    downloadJsonFile("prompt-builder-yedek-" + today + ".json", payload);
    return payload;
  }

  function importBackup(file, onDone) {
    var reader = new FileReader();
    reader.onload = function (event) {
      try {
        var parsed = JSON.parse(String(event.target.result || "{}"));
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Geçersiz JSON dosyası.");
        }
        var summary = { templates: 0, options: 0, negatives: 0 };

        if (parsed.userTemplates && typeof parsed.userTemplates === "object") {
          var currentTpl = loadUserTemplates();
          ["technical", "subject", "full"].forEach(function (scope) {
            if (Array.isArray(parsed.userTemplates[scope])) {
              var existingIds = {};
              currentTpl[scope].forEach(function (t) { existingIds[t.id] = true; });
              parsed.userTemplates[scope].forEach(function (t) {
                if (t && t.id && !existingIds[t.id]) {
                  currentTpl[scope].push(t);
                  summary.templates += 1;
                }
              });
            }
          });
          saveUserTemplates(currentTpl);
        }

        if (parsed.customOptions && typeof parsed.customOptions === "object") {
          var currentOpts = loadCustomOptions();
          Object.keys(parsed.customOptions).forEach(function (modKey) {
            if (!Array.isArray(parsed.customOptions[modKey])) return;
            if (!Array.isArray(currentOpts[modKey])) currentOpts[modKey] = [];
            var seen = {};
            currentOpts[modKey].forEach(function (o) { seen[o.id] = true; });
            parsed.customOptions[modKey].forEach(function (o) {
              if (o && o.id && !seen[o.id]) {
                currentOpts[modKey].push(o);
                summary.options += 1;
              }
            });
          });
          saveCustomOptions(currentOpts);
        }

        if (parsed.customNegatives && typeof parsed.customNegatives === "object") {
          var currentNeg = loadCustomNegatives();
          ["fixed", "subject"].forEach(function (group) {
            if (!Array.isArray(parsed.customNegatives[group])) return;
            var seenNeg = {};
            currentNeg[group].forEach(function (n) { seenNeg[n.id] = true; });
            parsed.customNegatives[group].forEach(function (n) {
              if (n && n.id && !seenNeg[n.id]) {
                currentNeg[group].push(n);
                summary.negatives += 1;
              }
            });
          });
          saveCustomNegatives(currentNeg);
        }

        if (parsed.state && typeof parsed.state === "object") {
          saveState(parsed.state);
        }

        // Image-to-Image verileri (varsa birleştir / geri yükle)
        if (parsed.i2i && typeof parsed.i2i === "object") {
          if (Array.isArray(parsed.i2i.templates)) {
            var curI2ITpl = loadI2ITemplates();
            var seenI2ITpl = {};
            curI2ITpl.forEach(function (t) { seenI2ITpl[t.id] = true; });
            parsed.i2i.templates.forEach(function (t) {
              if (t && t.id && !seenI2ITpl[t.id]) {
                curI2ITpl.push(t);
                summary.templates += 1;
              }
            });
            saveI2ITemplates(curI2ITpl);
          }

          if (parsed.i2i.customOptions && typeof parsed.i2i.customOptions === "object") {
            var curI2IOpts = loadI2ICustomOptions();
            Object.keys(parsed.i2i.customOptions).forEach(function (modKey) {
              if (!Array.isArray(parsed.i2i.customOptions[modKey])) return;
              if (!Array.isArray(curI2IOpts[modKey])) curI2IOpts[modKey] = [];
              var seenOpt = {};
              curI2IOpts[modKey].forEach(function (o) { seenOpt[o.id] = true; });
              parsed.i2i.customOptions[modKey].forEach(function (o) {
                if (o && o.id && !seenOpt[o.id]) {
                  curI2IOpts[modKey].push(o);
                  summary.options += 1;
                }
              });
            });
            saveI2ICustomOptions(curI2IOpts);
          }

          if (Array.isArray(parsed.i2i.customNegatives)) {
            var curI2INeg = loadI2ICustomNegatives();
            var seenI2INeg = {};
            curI2INeg.forEach(function (n) { seenI2INeg[n.id] = true; });
            parsed.i2i.customNegatives.forEach(function (n) {
              if (n && n.id && !seenI2INeg[n.id]) {
                curI2INeg.push(n);
                summary.negatives += 1;
              }
            });
            saveI2ICustomNegatives(curI2INeg);
          }

          if (parsed.i2i.state && typeof parsed.i2i.state === "object") {
            saveI2IState(parsed.i2i.state);
          }
        }

        // Remix verileri (varsa birleştir / geri yükle)
        if (parsed.remix && typeof parsed.remix === "object") {
          if (Array.isArray(parsed.remix.templates)) {
            var curRmTpl = loadRemixTemplates();
            var seenRmTpl = {};
            curRmTpl.forEach(function (t) { seenRmTpl[t.id] = true; });
            parsed.remix.templates.forEach(function (t) {
              if (t && t.id && !seenRmTpl[t.id]) {
                curRmTpl.push(t);
                summary.templates += 1;
              }
            });
            saveRemixTemplates(curRmTpl);
          }

          if (parsed.remix.customOptions && typeof parsed.remix.customOptions === "object") {
            var curRmOpts = loadRemixCustomOptions();
            Object.keys(parsed.remix.customOptions).forEach(function (modKey) {
              if (!Array.isArray(parsed.remix.customOptions[modKey])) return;
              if (!Array.isArray(curRmOpts[modKey])) curRmOpts[modKey] = [];
              var seenOpt = {};
              curRmOpts[modKey].forEach(function (o) { seenOpt[o.id] = true; });
              parsed.remix.customOptions[modKey].forEach(function (o) {
                if (o && o.id && !seenOpt[o.id]) {
                  curRmOpts[modKey].push(o);
                  summary.options += 1;
                }
              });
            });
            saveRemixCustomOptions(curRmOpts);
          }

          if (Array.isArray(parsed.remix.customNegatives)) {
            var curRmNeg = loadRemixCustomNegatives();
            var seenRmNeg = {};
            curRmNeg.forEach(function (n) { seenRmNeg[n.id] = true; });
            parsed.remix.customNegatives.forEach(function (n) {
              if (n && n.id && !seenRmNeg[n.id]) {
                curRmNeg.push(n);
                summary.negatives += 1;
              }
            });
            saveRemixCustomNegatives(curRmNeg);
          }

          if (parsed.remix.state && typeof parsed.remix.state === "object") {
            saveRemixState(parsed.remix.state);
          }
        }

        if (parsed.activeMode === "i2i" || parsed.activeMode === "t2i" || parsed.activeMode === "remix") {
          saveActiveMode(parsed.activeMode);
        }

        onDone(null, summary, parsed.state || null);
      } catch (err) {
        onDone(err);
      }
    };
    reader.onerror = function () {
      onDone(new Error("Dosya okunamadı."));
    };
    reader.readAsText(file, "utf-8");
  }

  global.PromptStorage = {
    loadState: loadState,
    saveState: saveState,
    loadUserTemplates: loadUserTemplates,
    saveUserTemplates: saveUserTemplates,
    loadCustomOptions: loadCustomOptions,
    saveCustomOptions: saveCustomOptions,
    loadCustomNegatives: loadCustomNegatives,
    saveCustomNegatives: saveCustomNegatives,
    loadActiveMode: loadActiveMode,
    saveActiveMode: saveActiveMode,
    loadI2IState: loadI2IState,
    saveI2IState: saveI2IState,
    loadI2ITemplates: loadI2ITemplates,
    saveI2ITemplates: saveI2ITemplates,
    loadI2ICustomOptions: loadI2ICustomOptions,
    saveI2ICustomOptions: saveI2ICustomOptions,
    loadI2ICustomNegatives: loadI2ICustomNegatives,
    saveI2ICustomNegatives: saveI2ICustomNegatives,
    loadRemixState: loadRemixState,
    saveRemixState: saveRemixState,
    loadRemixTemplates: loadRemixTemplates,
    saveRemixTemplates: saveRemixTemplates,
    loadRemixCustomOptions: loadRemixCustomOptions,
    saveRemixCustomOptions: saveRemixCustomOptions,
    loadRemixCustomNegatives: loadRemixCustomNegatives,
    saveRemixCustomNegatives: saveRemixCustomNegatives,
    exportBackup: exportBackup,
    importBackup: importBackup,
    downloadJsonFile: downloadJsonFile
  };
})(window);

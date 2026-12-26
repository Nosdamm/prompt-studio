<div align="center">

[🇹🇷 Türkçe](README.md) | **🇬🇧 English**

<br />

<img src="docs/assets/hero-banner-en.svg" alt="Prompt Studio — Modular AI Image Prompt Builder" width="100%" />

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-e06346?style=for-the-badge)](https://nosdamm.github.io/prompt-studio/)
[![Release](https://img.shields.io/badge/Release-v1.0.0-7fa89b?style=for-the-badge)](https://github.com/Nosdamm/prompt-studio/releases/tag/v1.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-e5b94c?style=for-the-badge)](LICENSE)
[![Dependencies](https://img.shields.io/badge/Dependencies-0_(Vanilla_JS)-58b982?style=for-the-badge)](#getting-started)
[![Offline Ready](https://img.shields.io/badge/Offline-Ready-262d28?style=for-the-badge&logo=googlechrome&logoColor=f0f4ed)](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html)

<br />

**[🚀 Open Live Web Demo](https://nosdamm.github.io/prompt-studio/)** &nbsp;•&nbsp;
**[⬇️ Download Single-File (`Prompt-Studio.html`)](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html)** &nbsp;•&nbsp;
**[🧩 Features](#three-workflows-under-one-roof)** &nbsp;•&nbsp;
**[🤝 Contributing](CONTRIBUTING.md)**

</div>

---

## What Is Prompt Studio?

The hardest part of AI image generation is **consistency**: once you dial in lighting, lens character, and realistic skin texture, changing just the subject or outfit often breaks the rest of your prompt — or introduces hidden contradictions inside negative tags.

**Prompt Studio** is a **free, zero-dependency, offline-first** modular prompt workbench designed to solve that exact problem:

- **Lock your technical look:** Keep camera, lens, aperture, lighting, skin realism, and color grade fixed while swapping only the subject, expression, pose, hair, or outfit.
- **Bilingual workflow:** Designed with clear Turkish UI labels and previews while outputting clean, model-ready **English prompts**, **negative lists**, and **JSON** live side-by-side.
- **Smart Conflict Guard:** Whenever selections contradict negative tags (e.g., `f/1.4` vs. `bokeh`, Child Portrait vs. `wrinkles/stubble`, Object Lock vs. skin/outfit tags), conflicting tags are paused automatically — and always reversible in one click.
- **100% private & local:** No backend, no API keys, no uploads. Everything stays inside your browser.

---

## Three Workflows Under One Roof

<img src="docs/assets/infographic-3modes-en.svg" alt="Prompt Studio Three Working Modes Infographic" width="100%" />

### 1. Text-to-Image *(Generate from Scratch)*
- **Section 1 — Technical Foundation (Lockable):** Framing, lens (28mm–135mm), aperture, camera angle, distance, motion/shutter, lighting & backdrop, skin realism, and film color grade.
- **Section 2 — Swappable Subject:** In-frame placement, expression & gaze, hand/pose interaction (toggleable), hair/beard, and outfit.
- **14 module groups, 75 built-in presets, 36 negative tags** (31 fixed + 5 subject), and **14 starter templates** (loadable separately as technical style, subject, or full scene).

### 2. Image-to-Image *(Enhance & Restore)*
- **3 Subject Categories:** Portrait *(with separate Adult & Child profiles)*, Product / Object / Auto, and Landscape / Architecture.
- **4 Smart Protection Locks:** Turning a lock off automatically pauses the matching negative tag and opens an optional override input.
- **3 Camera Feels & 3 Intensities:** Cinematic, iPhone Raw, or Preserve Original; `Light`, `Balanced`, or `Strong` restoration.
- **17 built-in options, 30 negative tags**, and **5 starter restoration recipes**.

### 3. Remix Studio *(Edit & Redesign)*
- **Dual Lock Modes:** *Preserve Face / Identity* (human portraits) or *Preserve Main Object / Product Form* (preserves logos, typography, and geometry while hiding skin/outfit modules automatically).
- **7 Toggleable Modules:** Backdrop/Environment *(with automatic edge-light blending instructions)*, Lighting, Skin, Outfit, Expression & Pose, Camera/Lens, and Grade — reusing shared Text-to-Image preset libraries.
- **15 Remix presets, 33 negative tags**, and **5 starter Remix recipes**.

---

## Interface Showcase

Styled in a calm **Nordic Sage & Warm Terracotta** palette with a single-row segmented header, unified thin-stroke SVG icons, and collapsible negative-tag cards to keep long sessions clean and readable.

### Text-to-Image *(Dark Theme)*
![Prompt Studio — Text-to-Image Dark Theme](docs/assets/screenshot-t2i-dark.png)

### Image-to-Image *(Dark Theme & Smart Conflict Guard)*
![Prompt Studio — Image-to-Image Dark Theme](docs/assets/screenshot-i2i-dark.png)

### Remix Studio *(Dark Theme)*
![Prompt Studio — Remix Dark Theme](docs/assets/screenshot-remix-dark.png)

### Dark vs. Light Theme
| Dark Theme *(Default)* | Light Theme *(Nordic Sage)* |
| :---: | :---: |
| ![Dark Theme](docs/assets/screenshot-t2i-dark.png) | ![Light Theme](docs/assets/screenshot-t2i-light.png) |

### Collapsible Negative Tags & `⋯` Data Menu
![Expanded Negative Tags and Overflow Menu](docs/assets/screenshot-menu-negatives.png)

---

## Modular Pipeline & Smart Conflict Guard

<img src="docs/assets/infographic-architecture-en.svg" alt="Modular Architecture and Smart Conflict Guard Diagram" width="100%" />

Real-world conflict rules in action:
- **Wide aperture (`f/1.4` – `f/2.8`):** Automatically pauses `bokeh`, `shallow depth of field`, and `blur` negatives.
- **Child Portrait profile:** Automatically hides aging lines, wrinkles, stubble, and heavy blemish tags.
- **Object / Product lock (Remix):** Automatically hides skin, outfit, expression/pose modules and portrait-only negative tags.
- Every automated action is explained in the top banner with a one-click **Override (Keep Active)** toggle.

---

## Output Formats & AI Platform Compatibility

<img src="docs/assets/infographic-models-en.svg" alt="Output Formats and AI Platform Compatibility" width="100%" />

| Tab | Description | Shortcut |
| :--- | :--- | :---: |
| **English** | Standard, Structured, Midjourney (`--ar` / `--no`), Edit Instruction, Classic SD, or Compact Remix | `⌘⇧C` / `Ctrl+Shift+C` |
| **Turkish** | Human-readable scene summary block-by-block | `⌘⇧C` / `Ctrl+Shift+C` |
| **Negative** | Conflict-free active negative tag list (with optional Turkish notes) | `⌘⇧C` / `Ctrl+Shift+C` |
| **JSON** | Structured export for automation, scripts, and APIs + 1-click download | `⌘⇧C` / `Ctrl+Shift+C` |

---

## Privacy, Offline Use & Backup

- **100% Client-Side:** All custom options, templates, and preferences live solely in your browser's `localStorage`.
- **Zero Image Uploads:** Reference photos dropped into Image-to-Image or Remix stay strictly in local browser memory for side-by-side visual reference.
- **Portable JSON Backup:** Use the `⋯` menu in the header to export or restore all 3 modes' templates and custom options in a single JSON file.

---

## Getting Started

Prompt Studio requires **no build step, no Node.js, and no external packages.**

### 1. Live Web Demo *(Fastest)*
Open it right in your browser:
**[https://nosdamm.github.io/prompt-studio/](https://nosdamm.github.io/prompt-studio/)**

### 2. Single-File Offline Bundle *(Recommended)*
Download [`Prompt-Studio.html`](https://github.com/Nosdamm/prompt-studio/releases/latest/download/Prompt-Studio.html) and double-click it to run completely offline from anywhere.

### 3. Run Locally from Source
```bash
git clone https://github.com/Nosdamm/prompt-studio.git
cd prompt-studio
python3 -m http.server 8000
# Open http://localhost:8000 in your browser
```

---

## Project Structure

```text
prompt-studio/
├── index.html                  # Modular entry point
├── styles.css                  # Nordic Sage & Warm Terracotta themes & layout
├── Prompt-Studio.html          # Single-file portable / offline bundle
├── data/
│   ├── presets.js              # Text-to-Image presets, negatives & templates
│   ├── i2i-presets.js          # Image-to-Image categories, locks & recipes
│   └── remix-presets.js        # Remix presets, negatives & recipes
├── js/
│   ├── app.js                  # Main UI controller & event delegation
│   ├── storage.js              # localStorage persistence & JSON backup (v3.0)
│   ├── prompt-engine.js        # Text-to-Image prompt engine
│   ├── i2i-engine.js           # Image-to-Image prompt engine
│   ├── remix-engine.js         # Remix prompt engine
│   ├── conflicts.js            # Text-to-Image conflict rules
│   ├── i2i-conflicts.js        # Image-to-Image conflict rules
│   └── remix-conflicts.js      # Remix conflict rules
└── docs/assets/                # Retina screenshots & custom SVG infographics
```

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add presets, templates, or conflict rules and rebuild `Prompt-Studio.html`.

## License

Released under the [MIT License](LICENSE). © 2026 **Nosdamm**.

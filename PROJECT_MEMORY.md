# Project Memory: CarMax Pre-Trip Assistant
*This document acts as a persistent memory and developer log. Any AI agent modifying this project must read, update, and respect the guidelines in this file.*

---

## 🎯 Project Context & Target User
- **User**: Gustavo Guallar (CarMax Transport Driver)
- **Use Case**: A mobile-friendly inspection guide for two-car haulers (Cottrell models).
- **Core Requirement**: The app **must run completely offline** with zero cell signal (e.g. at highway shoulders, weigh stations, or remote dealership lots).
- **Hosting URL**: `https://gus16126.github.io/carmax-pre-trip-inspection-2-car-haulers/`

---

## ⚙️ AI Coding Guidelines & Architectural Constraints

### 1. Framework Constraint (Keep it lightweight)
* **Do NOT migrate this project to React, Vue, or Vite** unless explicitly requested by the user. 
* Keep it as a single-page application (SPA) centered in `index.html` with vanilla Javascript, HTML5, and CSS3. This ensures near-zero load times and perfect offline capability on older mobile devices.

### 2. Browser Compatibility (Must support Safari)
* The application must be fully tested and compatible with **iOS Safari** (the default browser used by the driver on mobile). 
* Do not use proprietary Chrome APIs. Ensure the app works seamlessly in standalone fullscreen mode when added to the iOS home screen.

### 3. PWA & Service Worker Rules
* **Offline Caching**: Any new reference photos, scripts, or styles added to the project must be manually registered in the `ASSETS` array inside `sw.js` to ensure they are cached locally.
* **Auto-Update Cycle**: Whenever code is updated, increment the `CACHE_NAME` constant (e.g., `pre-trip-cache-v1` to `v2`) in `sw.js`. This notifies client browsers to download the latest files.

### 4. Styling & Accordion Logic
* **No CSS frameworks**: Maintain custom CSS variables in `:root` and styles inside `index.html`.
* **Dark Mode**: Support `@media (prefers-color-scheme: dark)` using custom colors that match Apple's dark system UI (e.g., `#121214` background, `#1c1c1e` cards, and `#0a84ff` primary tint).
* **Pure CSS Accordion**: The expand/collapse checklist steps are controlled using hidden checkbox inputs (`.step-toggle`) and sibling selectors. Avoid JavaScript logic for panel toggles.

---

## 💾 Data Schema & Local Storage Layout

### Active Progress Draft (`preTripData`)
Saves active checkbox states dynamically to prevent data loss. Drafts expire after 7 days.
```json
{
  "truckNumber": "7108",
  "inspectionDate": "2026-06-07",
  "state": {
    "s1-1": true,
    "s1-2": false
  },
  "timestamp": 1780860000000
}
```

### Inspection History (`preTripHistory`)
Stores up to 50 previous completed inspections.
```json
[
  {
    "truckNumber": "7108",
    "inspectionDate": "2026-06-07",
    "timestamp": 1780860000000,
    "completedCount": 115,
    "totalCount": 115,
    "state": { ... },
    "completed": true
  }
]
```

---

## 📜 Changelog & Completed Milestones
* **2026-06-07**: 
  - Copy project files from `Downloads` to the active scratch workspace.
  - Implement PWA Manifest and custom SVG checkmark truck icon (`icon.svg`).
  - Write Cache-First Service Worker (`sw.js`) caching all logic and all 13 reference photos.
  - Upgrade visual styles (Google Fonts `Inter` & `Outfit`, micro-animations, glassmorphism cards).
  - Add native media Lightbox Modal to slide and swipe through photos inline.
  - Add print CSS rules and a **Print Report** button for PDF downloads.
  - Link project to `github.com/gus16126/carmax-pre-trip-inspection-2-car-haulers.git` and save Personal Access Token (PAT) for automatic push commands.
* **2026-06-30**:
  - Pulled updates to synchronize the local computer workspace with the remote repository (including the new `CDL_Wheel_Rim_Inside.jpg` asset).
  - Implemented interactive zoom-and-pan support for lightbox photos (2.5x toggle on tap/click with touch dragging/swiping).
  - Added a visual helper subtitle in the lightbox caption (`🔍 Tap image to zoom / drag to pan`) for user instructions and PWA update confirmation.
  - Incremented PWA cache version to `v4` in `sw.js` and added `CDL_Wheel_Rim_Inside.jpg` to assets cache list.
* **2026-12-04 (v5)**:
  - Migrated ELD references from MY20 to Samsara (Step 1: "Log into Samsara and Start HOS", "Begin Pre-Trip in Samsara").
  - Added reference photos to Step 1 items 8, 9, 11, and 12 (tread depth gauge, air pressure gauge, hazard lights, truck key): `tire-tread-depth.png`, `air-pressure-gauge.png`, `hazard-lights-on.png`, `truck-key-in-pocket.png`.
  - Added `.png` support to the lightbox photo selector.
  - Incremented PWA cache version to `v5` and registered the four new photos in the `ASSETS` cache list.
* **2026-12-04 (v6)**:
  - Added reference photos: Step 1 items 2/3/4 (Samsara login, truck number, begin pre-trip), Step 1 item 7 (work gloves), and Step 3 items 2–9 and 14 (wiper, coolant reservoir, heater hose, radiator hose, radiator/fan, water pump belt).
  - Incremented PWA cache version to `v6` and registered all new photos in the `ASSETS` cache list.
* **2026-12-05 (v7)**:
  - Added UKG screenshots (`ukg2.png`, `ukg3.png`) to Step 1 item 3 (Select Your Truck Number) — now three photos on that step.
  - Lightbox captions now strip all "See Photo" labels so multi-photo items show a clean caption.
  - Incremented PWA cache version to `v7`.
* **2026-12-05 (v8)**:
  - Switched the service worker fetch strategy from "cache first" to "network first with cache fallback" (bypasses HTTP cache) so updates appear immediately when online — still fully offline-capable via cache fallback.
  - Incremented PWA cache version to `v8`.
* **2026-12-05 (v9)**:
  - Compressed all reference photos: converted 29 PNG screenshots to optimized JPEG (quality 85), cutting the total image footprint from ~100 MB to ~24 MB. Updated all `index.html` hrefs and `sw.js` ASSETS to `.jpg`; removed the old PNGs.
  - Incremented PWA cache version to `v9`.
* **2026-12-05 (v10)**:
  - Hardened service worker: install no longer fails on a single bad asset (per-asset add), and non-200 network responses now fall back to the cached copy (fixes stale-image 404s during updates).
  - Incremented PWA cache version to `v10`.

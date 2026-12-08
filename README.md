# Tin Nhanh 247 — ITA Before & After Demo

A static Vietnamese news portal demonstrating **before-and-after WCAG 2.2 A & AA accessibility fixes** using **ITA**.

- **Before:** [`ita-report-scn_aa42a6.md`](ita-report-scn_aa42a6.md) — baseline ITA scan (**50/100**, 15 failure groups).
- **After:** Remediated `index.html`, `article.html`, `styles.css`, and `script.js`.

## Key Before → After Changes

- **Structure & Keyboard:** Replaced layout tables, `<div onclick>`/`<span onclick>` controls, and skipped headings (`h1` → `h5`) with semantic landmarks (`<main>`, `<nav>`, `<aside>`, `<footer>`), native `<button>`/`<a>` elements, `:focus-visible` rings, and keyboard-accessible dropdowns/modals.
- **Contrast & Targets:** Fixed 73 low-contrast elements (`>= 4.5:1` text, `>= 3:1` UI borders) and enlarged footer/button touch targets to `>= 44×44px`.
- **Images, Forms & ARIA:** Added `alt` text to all 7 images, explicit `<label>`/`<fieldset>`/`<legend>` bindings, `aria-invalid`/`aria-live` error feedback, and valid `aria-labelledby` references.
- **Reflow, Zoom & Motion:** Removed `user-scalable=no`, fixed `320px` horizontal overflow and `200%` text-resize clipping, reserved ad slot aspect ratio, and added Pause/Resume controls, `prefers-reduced-motion` support, captions, and a `<details>` transcript.

## Files

- `index.html` — News portal homepage
- `article.html` — Dynamic article page (`?id=1`..`7`)
- `styles.css` & `script.js` — Accessible styles and interactions (demo captcha: `7K9M2`)
- `ita-report-scn_aa42a6.md` — Baseline ITA scan report
- `images/` — Local SVG illustrations

## Run Locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser or scan it with ITA to compare against `ita-report-scn_aa42a6.md`.

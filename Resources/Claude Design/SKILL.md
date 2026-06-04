---
name: impstr-design
description: Use this skill to generate well-branded interfaces and assets for IMPSTR — a Material Design 3 "Expressive" social-deduction party game for Android — either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors (Normal + Stealth themes), type, fonts, brand assets, and an interactive UI kit recreating the app.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

Key starting points:
- `README.md` — product context, content fundamentals (voice/casing), visual foundations, iconography.
- `colors_and_type.css` — all design tokens as CSS vars. **Import this in any IMPSTR design.** It carries BOTH themes: default Normal (MD3 blue on navy-black) and `[data-theme="stealth"]` (neon lime/cyan/purple on pure black). The app is always dark.
- `fonts/` — Poppins (active display+body) + JetBrains Mono (numeric), plus original-intent Inter & Roboto.
- `assets/` — brand marks (`IMPSTR.svg`, `icon.svg`, `icon_master.svg`, `splash_logo.png`).
- `ui_kits/impstr-app/` — interactive recreation of the app; reusable JSX components.
- `preview/` — spec cards for colors, type, spacing, components.

Iconography: use **Material Symbols Rounded** from Google Fonts (`<span class="material-symbols-rounded">person</span>`). Never hand-draw icons or substitute emoji for functional icons (emoji are decorative only: 😈 🎉 🎭).

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and apply the rules here to design faithfully with this brand.

If the user invokes this skill without other guidance, ask what they want to build, ask a few clarifying questions (which theme? marketing vs in-app? which screens?), then act as an expert designer who outputs HTML artifacts or production code as needed.

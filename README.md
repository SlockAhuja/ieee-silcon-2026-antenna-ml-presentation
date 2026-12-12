# IEEE SILCON 2026 — Academic Research & Presentation Portfolio

**Live Website:** [https://ieee-silcon-2026-antenna-ml-presentation.netlify.app](https://ieee-silcon-2026-antenna-ml-presentation.netlify.app)  
**GitHub Repository:** [https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation](https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation)

---

## Overview

This React + TypeScript research portfolio presents our accepted **IEEE SILCON 2026 (Paper ID: 28)** work alongside our first **6G Non-Terrestrial Network (NTN)** research milestone, researcher profiles, and a single dedicated nine-slide conference presentation viewer (`/presentation`).

### Portfolio Structure
1. **Hero Section:** Academic identity, IEEE SILCON 2026 Paper ID 28, 915 MHz microstrip patch antenna schematic, and navigation to research sections.
2. **About the Research:** How full-wave electromagnetic simulations and machine intelligence are combined across IoT antennas and 6G communication networks.
3. **Featured Research | AI-Enabled 6G Non-Terrestrial Networks:** Showcases our first 6G NTN paper (*AI-Enabled Resource Management for Non-Terrestrial Network Integrated 6G Communication Systems*, IEEE ACROSET 2026, Indore) by S. Ahuja, P. K. Sharma, C. D. Parmar, and I. Jaiswal, with direct links to the [research project](https://slockahuja.github.io/AI_Based_resource_management/) and [GitHub repository](https://github.com/SlockAhuja/AI_NTN_6G_RESOURCE_MANAGEMENT).
4. **IEEE SILCON 2026 Accepted Research Paper (Paper ID: 28):** Tabbed exploration of motivation, ~10,000-sample HFSS dataset, six-stage Random Forest methodology, literature survey, verified empirical results (`Bandwidth R² ≈ 0.996`, `Gain R² = -0.148`, high-separation radiation-pattern classification), zoomable manuscript figures (`Figs. 1–6`), and a single **View Presentation** entry point linking to `/presentation`.
5. **Research Interests:** AI/ML, 6G NTN, IoT & Embedded Systems, Intelligent Sensing & RF Systems, Holographic & mmWave Antennas, and Quantum AI.
6. **Researcher Profiles:** Profiles with verified designations, affiliations, IEEE roles, and actual photographs for **Slock Ahuja** and **Prof. (Dr.) Praveen Kumar Sharma**.
7. **Publications & Research Work:** Featured conference papers and the full 22-reference IEEE SILCON 2026 bibliography with category filtering and citation copy.
8. **Contact & Academic Links:** Direct researcher emails and verified repository links.

---

## Dedicated Nine-Slide Presentation Viewer (`/presentation`)

- All nine conference slides (`slide-1.png` – `slide-9.png`) live exclusively on `/presentation` (no duplicate 9-slide embed on the homepage).
- Supports `←` / `→` / `Home` / `End` keyboard navigation, `F` fullscreen toggle, `Esc` exit, 9-slide thumbnail strip, slide counter (`01 / 09`), presenter notes toggle, full-resolution lightbox inspection, and Slide Deck PDF download.

---

## Technology Stack

- **Frontend:** React 19, TypeScript 7, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion for React (`motion/react` with `<MotionConfig reducedMotion="user">`)
- **Routing & Icons:** React Router DOM v7 (`/`, `/presentation`), Lucide React
- **Hosting:** Netlify (`netlify.toml` with SPA rewrite `/* → /index.html 200`)

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check (tsc --noEmit) and build dist/
npm run preview  # Preview production bundle locally
```

# IEEE SILCON 2026 — Research Presentation Website

**Research Paper Title:** *Machine Learning-Assisted Predictive Optimization of Antennas for IoT Applications*  
**Conference:** IEEE Silchar Subsection Conference (SILCON-2026)  
**Paper ID:** `28`  
**Repository:** [https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation](https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation)

---

## Project Overview

This repository contains the interactive research presentation website and dedicated nine-slide conference presentation system for our accepted **IEEE SILCON 2026 (Paper ID: 28)** manuscript.

The study investigates machine learning-assisted predictive modeling of a **915 MHz microstrip patch antenna (MPA)** for IoT, RFID, satellite, and biomedical applications using a dataset of approximately **10,000 full-wave Ansys HFSS simulations**. Random Forest regression and classification models (80:20 train-test split) are evaluated across bandwidth, gain, and radiation-pattern class, alongside feature importance and correlation diagnostics.

---

## Key Features

- **Academic Hero & Metadata:** IEEE SILCON 2026 branding, Paper ID 28 badge, complete author affiliations/contacts, 915 MHz MPA schematic, and direct navigation to research sections or presentation mode.
- **Research Overview & Literature Survey:** Manuscript abstract, background, motivation, objectives, IoT application relevance, and comparative synthesis of ANN, SVM, GPR, Gradient Boosting, Random Forest, and hybrid HFSS+ML frameworks (`[10]`–`[22]`).
- **Interactive Six-Stage Methodology:** Animated step-through pipeline (`Antenna Design Parameters → HFSS Simulation → Dataset Generation → Data Preprocessing → Machine Learning → Performance Prediction`), mathematical formulation, and zoomable manuscript figures (`Fig. 1` & `Fig. 2`).
- **Results & Discussions:** Verified test metrics (`Bandwidth R² ≈ 0.996`, `Gain R² = -0.148`, high predictive separation for radiation-pattern classification), extracted Pearson gain correlations, and original manuscript plots (`Figs. 3–6`).
- **Nine-Slide Presentation Viewer (`/` & `/presentation`):**
  - Individual 16:9 slide rendering (`slide-1.png` – `slide-9.png`) preserving conference logos, headings, page numbers, and Paper ID 28.
  - Presenter-controlled pacing (no autoplay) with keyboard navigation, thumbnail strip, progress bar, full-screen presentation mode, presenter notes drawer, full-resolution lightbox zoom, and downloadable Slide Deck PDF.
- **Conclusions & IEEE Bibliography:** Section VI conclusions and all 22 IEEE-formatted references with category filtering and one-click citation copy.

---

## Slide Previews

| Slide 1 — Title | Slide 4 — Methodology | Slide 5 — Results & Discussions |
| :---: | :---: | :---: |
| ![Slide 1: Title](public/slides/slide-1.png) | ![Slide 4: Methodology](public/slides/slide-4.png) | ![Slide 5: Results and Discussions](public/slides/slide-5.png) |

---

## Presentation Viewer Instructions

1. Click **Presentation Mode** in the top navigation bar (or **View Presentation (9 Slides)** in the hero), or visit `/presentation` directly.
2. **Keyboard Controls:**
   - `→` / `PageDown`: Next slide
   - `←` / `PageUp`: Previous slide
   - `Home` / `End`: Jump to first or last slide
   - `F`: Toggle full-screen presentation mode
   - `Esc`: Close full-resolution zoom or exit full-screen mode
3. Use the **Notes** toggle to view slide-synchronized speaker notes, **Full Res** for full-resolution inspection, **Deck PDF** to download the presentation PDF, and the bottom thumbnail strip to jump directly to any slide (`01`–`09`).

---

## Technology Stack

- **Frontend:** React 19, TypeScript 7, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with centralized Coolors-aligned IEEE CSS variables (`#0B1F3A`, `#1E5BFF`, `#6C3BCE`, `#F5F7FB`, `#202938`, `#FFFFFF`)
- **Motion:** Motion for React (`motion/react`) with `<MotionConfig reducedMotion="user">`
- **Routing & Icons:** React Router DOM v7 (`/`, `/presentation`), Lucide React
- **Deployment:** Netlify (`netlify.toml` with SPA rewrite `/* → /index.html 200`)

---

## Local Installation & Commands

```bash
# 1. Clone the repository
git clone https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation.git
cd ieee-silcon-2026-antenna-ml-presentation

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Type-check and create production build
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Deployment Information (Netlify)

Configured via [`netlify.toml`](netlify.toml):
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA Routing Fallback:** `/* → /index.html (status = 200)` so direct visits to `/presentation` resolve cleanly.

---

## Authors & Affiliations (Accepted Manuscript)

1. **Slock Ahuja** — Department of Information and Communication Technology, Marwadi University, Gujarat, India (`slockahuja321@gmail.com`)
2. **Praveen Kumar Sharma** — Department of Electronics and Communication Engineering, School of Engineering and Sciences, MIT Art, Design and Technology University, 412201, Pune, Maharashtra, India (`impraveenkumarsharma@gmail.com`)
3. **Rashmi Jangid** — Department of Applied Science and Humanities – Physics, B K Birla Institute of Engineering and Technology, Pilani, Rajasthan, India (`jangid.rashmi@gmail.com`)
4. **Deepshikha Bhargava** — Department of Mechanical Engineering, Kasetsart University, Bangkok, Thailand (`deepshikha.b@ku.th`)

---

## Ecosystem Integration Note

- **Figma MCP:** Not connected in this workspace; to enable Figma design-context sync, install the Figma plugin (`antigravity-plugins-partners/plugin/figma`) and authenticate with a Figma OAuth session or `FIGMA_ACCESS_TOKEN`.

export interface PresentationSlide {
  id: number;
  title: string;
  shortTitle: string;
  imagePath: string;
  sectionSummary: string;
  presenterNotes: string[];
}

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 1,
    title: "Title",
    shortTitle: "Title",
    imagePath: "/slides/slide-1.png",
    sectionSummary:
      "IEEE SILCON 2026 Paper ID 28 — Machine Learning-Assisted Predictive Optimization of Antennas for IoT Applications.",
    presenterNotes: [
      "Welcome to our presentation for IEEE SILCON-2026 (Paper ID: 28).",
      "Authors: Slock Ahuja (Marwadi University), Praveen Kumar Sharma (MIT ADT University), Rashmi Jangid (BKBIET Pilani), and Deepshikha Bhargava (Kasetsart University).",
      "Focus: Accelerating 915 MHz microstrip patch antenna design using Random Forest models trained on HFSS simulation data.",
    ],
  },
  {
    id: 2,
    title: "Motivation",
    shortTitle: "Motivation",
    imagePath: "/slides/slide-2.png",
    sectionSummary:
      "Replacing repeated, time-consuming full-wave HFSS parameter sweeps with ML surrogate prediction for 915 MHz IoT antennas.",
    presenterNotes: [
      "Microstrip patch antennas at 915 MHz are widely deployed in IoT, RFID, satellite links, and biomedical devices.",
      "Conventional HFSS design requires repeated full-wave simulations and manual parameter tuning.",
      "Our ML surrogate framework learns directly from simulation data to predict performance rapidly and reduce design cost.",
    ],
  },
  {
    id: 3,
    title: "Literature Survey",
    shortTitle: "Literature",
    imagePath: "/slides/slide-3.png",
    sectionSummary:
      "Comparative review of ANN, SVM, GPR, Gradient Boosting, and Random Forest methods for antenna modeling.",
    presenterNotes: [
      "Prior works explored ANN, SVM, GPR, and Gradient Boosting for antenna parameter prediction.",
      "Most existing studies target a single output parameter or face scaling and tuning bottlenecks.",
      "We employ Random Forest due to its robustness, resistance to overfitting, and built-in feature importance interpretability across joint outputs.",
    ],
  },
  {
    id: 4,
    title: "Methodology",
    shortTitle: "Methodology",
    imagePath: "/slides/slide-4.png",
    sectionSummary:
      "End-to-end pipeline from 915 MHz antenna parameters and HFSS simulations to preprocessing and Random Forest models.",
    presenterNotes: [
      "Dataset of ~10,000 antenna configurations simulated in Ansys HFSS at 915 MHz.",
      "Inputs: substrate type, dielectric constant, loss tangent, substrate height, patch width, and patch length.",
      "Preprocessing: label encoding for substrate, standard scaling for numerical features, and an 80:20 train-test split.",
      "Dual-task Random Forest: regression for gain & bandwidth, classification for radiation-pattern class.",
    ],
  },
  {
    id: 5,
    title: "Results and Discussions",
    shortTitle: "Results I",
    imagePath: "/slides/slide-5.png",
    sectionSummary:
      "Bandwidth regression performance (R² ≈ 0.996), feature importance ranking, and evaluation plots.",
    presenterNotes: [
      "Bandwidth prediction achieves R² ≈ 0.996 with an almost linear actual-vs-predicted correlation.",
      "Feature importance confirms substrate height is the most dominant parameter, followed by patch width and patch length.",
      "Note: Manuscript Section V-A establishes final unseen-test Gain R² = -0.148 (detailed on Slide 6).",
    ],
  },
  {
    id: 6,
    title: "Results and Discussions (Continued)",
    shortTitle: "Results II",
    imagePath: "/slides/slide-6.png",
    sectionSummary:
      "Gain prediction analysis (R² = -0.148), weak feature correlations, and radiation-pattern classification findings.",
    presenterNotes: [
      "Gain prediction yields R² = -0.148 on unseen data, showing poor regression fit despite strong collinearity among geometrical dimensions.",
      "Individual correlations with gain remain low: substrate (0.18), dielectric constant (-0.27), loss tangent (-0.06), geometry (0.20–0.32).",
      "Radiation-pattern classification achieves high predictive performance, cleanly separating pattern classes from HFSS-derived features.",
    ],
  },
  {
    id: 7,
    title: "Conclusions",
    shortTitle: "Conclusions",
    imagePath: "/slides/slide-7.png",
    sectionSummary:
      "Summary of core contributions: rapid 915 MHz MPA prediction, strong bandwidth accuracy, and physical parameter insights.",
    presenterNotes: [
      "Demonstrated a practical ML-assisted framework reducing reliance on repeated full-wave HFSS simulations.",
      "Confirmed R² ≈ 0.996 for bandwidth prediction and strong radiation-pattern classification performance.",
      "Highlighted why gain prediction remains challenging when field distributions and boundary conditions are absent from tabular inputs.",
    ],
  },
  {
    id: 8,
    title: "References",
    shortTitle: "References",
    imagePath: "/slides/slide-8.png",
    sectionSummary:
      "Key IEEE and peer-reviewed references supporting antenna theory, ML surrogate modeling, and polymer substrates.",
    presenterNotes: [
      "Core foundational texts (Balanis) and recent IEEE/AEU ML-assisted antenna optimization literature.",
      "Full 22-reference IEEE bibliography from the accepted manuscript is available in the References section of the website.",
    ],
  },
  {
    id: 9,
    title: "Thank You",
    shortTitle: "Thank You",
    imagePath: "/slides/slide-9.png",
    sectionSummary:
      "Closing slide — Thank You, Questions & Discussions for IEEE SILCON 2026 Paper ID 28.",
    presenterNotes: [
      "Thank you to the IEEE SILCON 2026 session chairs and audience.",
      "We welcome your questions and technical discussion on Paper ID 28.",
    ],
  },
];


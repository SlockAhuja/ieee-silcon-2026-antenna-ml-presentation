export interface Author {
  name: string;
  department: string;
  institution: string;
  location: string;
  email: string;
}

export interface LiteratureItem {
  refs: string;
  method: string;
  focus: string;
  keyOutcome: string;
  limitationOrNote: string;
}

export interface WorkflowStage {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  detail: string;
  tags: string[];
}

export interface CorrelationEntry {
  feature: string;
  correlationWithGain: string;
  interpretation: string;
}

export interface ReferenceItem {
  id: number;
  citation: string;
  category: "theory" | "ml-antenna" | "methodology" | "substrate";
}

export const PAPER_META = {
  conferenceShort: "IEEE SILCON 2026",
  conferenceFull: "IEEE Silchar Subsection Conference (SILCON-2026)",
  paperId: 28,
  title: "Machine Learning-Assisted Predictive Optimization of Antennas for IoT Applications",
  frequencyBand: "915 MHz",
  antennaType: "Microstrip Patch Antenna (MPA)",
  solver: "Ansys HFSS (Release 2022 R2)",
  datasetSamples: "~10,000 HFSS-simulated antenna configurations",
  splitRatio: "80:20 Train / Test Split",
  keywords: [
    "Microstrip Patch Antenna",
    "Machine Learning",
    "Random Forest",
    "HFSS",
    "Optimization",
  ],
  abstract:
    "Microstrip patch antennas play an important role in modern wireless communication systems, especially for IoT applications because of their small size, cost-effectiveness, and ease of integration particularly at 915 MHz. Designing these antennas using conventional electromagnetic simulation tools like HFSS is often time-consuming as it involves repeated simulations and manual tuning of multiple design parameters. This paper proposes a machine learning-based framework using a dataset generated from HFSS simulations by varying substrate type, dielectric constant, loss tangent, substrate height, and patch dimensions. Random Forest regression and classification models are developed to predict gain, bandwidth, and radiation pattern, achieving very high accuracy in predicting bandwidth and radiation patterns while gain prediction shows lower accuracy due to complex interacting electromagnetic factors. Feature importance analysis confirms that substrate height plays the most influential role in antenna performance, significantly reducing design time and computational effort.",
  slidesPdfPath: "/downloads/IEEE-SILCON-2026-Paper28-Slides.pdf",
};

export const AUTHORS: Author[] = [
  {
    name: "Slock Ahuja",
    department: "Department of Information and Communication Technology",
    institution: "Marwadi University",
    location: "Gujarat, India",
    email: "slockahuja321@gmail.com",
  },
  {
    name: "Praveen Kumar Sharma",
    department: "Department of Electronics and Communication Engineering, School of Engineering and Sciences",
    institution: "MIT Art, Design and Technology University",
    location: "412201, Pune, Maharashtra, India",
    email: "impraveenkumarsharma@gmail.com",
  },
  {
    name: "Rashmi Jangid",
    department: "Department of Applied Science and Humanities – Physics",
    institution: "B K Birla Institute of Engineering and Technology",
    location: "Pilani, Rajasthan, India",
    email: "jangid.rashmi@gmail.com",
  },
  {
    name: "Deepshikha Bhargava",
    department: "Department of Mechanical Engineering",
    institution: "Kasetsart University",
    location: "Bangkok, Thailand",
    email: "deepshikha.b@ku.th",
  },
];

export const RESEARCH_OVERVIEW = {
  background:
    "Microstrip patch antennas (MPAs) are foundational components in wireless communication systems owing to their compact footprint, low profile, low fabrication cost, and direct compatibility with printed circuit board (PCB) and embedded electronics. At 915 MHz, MPAs serve IoT sensor networks, RFID systems, satellite communications, and biomedical devices.",
  motivation:
    "Conventional antenna engineering relies heavily on trial-and-error iterative sweeps in full-wave electromagnetic solvers such as Ansys HFSS. Each parameter adjustment across substrate material, dielectric constant, loss tangent, and geometry requires repeated computationally expensive full-wave simulations.",
  problemStatement:
    "Designing an efficient 915 MHz microstrip patch antenna involves coupled, nonlinear relationships between physical/material design inputs and multi-metric electromagnetic responses (gain, bandwidth, and radiation pattern). Existing ML studies frequently model only a single output metric or require extensive tuning.",
  objectives: [
    "Construct an HFSS-simulated dataset (~10,000 samples) spanning substrate materials, dielectric properties, and patch/ground geometries at 915 MHz.",
    "Develop Random Forest regression and classification models to jointly predict bandwidth, gain, and radiation-pattern class.",
    "Evaluate prediction reliability with standard statistical metrics (R² score and classification accuracy) on unseen test data (80:20 split).",
    "Perform feature importance and correlation analysis to identify the dominant physical design parameters governing antenna behavior.",
  ],
  proposedFramework:
    "A unified supervised ML surrogate framework combining label encoding for categorical substrate types (such as PTFE), standard feature scaling for numerical dimensions and dielectric properties, and Random Forest ensembles (100–200 decision trees) for continuous regression and categorical radiation-pattern classification.",
  iotApplications: [
    {
      title: "IoT Sensor Nodes",
      detail: "915 MHz ISM band compact PCB-integrated radiators for low-power wireless nodes.",
    },
    {
      title: "RFID Systems",
      detail: "915 MHz UHF RFID transponders requiring predictable bandwidth and directional behavior.",
    },
    {
      title: "Biomedical Devices",
      detail: "Lightweight, low-profile planar antennas compatible with wearable/flexible substrates such as PTFE and PDMS.",
    },
    {
      title: "Satellite & Embedded Links",
      detail: "Rapid multi-parameter design exploration without prohibitive full-wave EM solver overhead.",
    },
  ],
};

export const LITERATURE_SURVEY: LiteratureItem[] = [
  {
    refs: "[11], [14], [15], [18]",
    method: "Artificial Neural Networks (ANN)",
    focus: "Resonant frequency, gain, and bandwidth approximation for MPAs",
    keyOutcome: "Effective nonlinear function approximation across antenna parameters.",
    limitationOrNote: "Requires large training datasets and careful hyperparameter tuning.",
  },
  {
    refs: "[12], [18], [19]",
    method: "Support Vector Machines (SVM)",
    focus: "Antenna performance modeling & surrogate optimization",
    keyOutcome: "Strong generalization capability on limited or structured datasets.",
    limitationOrNote: "Computational complexity increases significantly on large or high-dimensional datasets.",
  },
  {
    refs: "[12], [18], [19]",
    method: "Gaussian Process Regression (GPR)",
    focus: "Surrogate modeling of gain and bandwidth",
    keyOutcome: "Models complex nonlinear relations with strong surrogate accuracy.",
    limitationOrNote: "Scaling challenges when applied to large simulation datasets (~10,000 samples).",
  },
  {
    refs: "[19]",
    method: "Gradient Boosting (GB)",
    focus: "Complex engineering parameter optimization",
    keyOutcome: "High reliability when parameter interactions are non-straightforward.",
    limitationOrNote: "Requires sequential tree tuning to prevent overfitting.",
  },
  {
    refs: "[16], [22]",
    method: "Random Forest (RF)",
    focus: "Ensemble regression, classification & feature importance scoring",
    keyOutcome: "Combines multiple decision trees to curb overfitting, improve stability, and rank parameter impact.",
    limitationOrNote: "Selected in this work for joint 915 MHz MPA prediction (bandwidth, gain, radiation pattern).",
  },
  {
    refs: "[10], [11], [12], [13], [17]",
    method: "Hybrid HFSS + ML Surrogates",
    focus: "Simulation-trained predictive antenna optimization",
    keyOutcome: "Accelerates design-space exploration without repeated full-wave EM solves.",
    limitationOrNote: "Prior studies mostly predict single outputs; gain remains sensitive to coupled field factors.",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "params",
    stepNumber: "01",
    title: "Antenna Design Parameters",
    subtitle: "Physical & Material Inputs",
    detail:
      "Define 915 MHz microstrip patch variables: substrate type (e.g., PTFE), dielectric constant (εr), loss tangent (tan δ), substrate height (mm), patch width (mm), and patch length (mm).",
    tags: ["Substrate", "εr & tan δ", "Height, Wp, Lp"],
  },
  {
    id: "hfss",
    stepNumber: "02",
    title: "HFSS Simulation",
    subtitle: "Full-Wave EM Solver",
    detail:
      "Execute systematic full-wave electromagnetic simulations in Ansys HFSS (2022 R2) across predefined parameter ranges to extract accurate antenna responses.",
    tags: ["Ansys HFSS", "915 MHz", "Full-Wave"],
  },
  {
    id: "dataset",
    stepNumber: "03",
    title: "Dataset Generation",
    subtitle: "~10,000 Design Samples",
    detail:
      "Compile input configurations paired with simulated output performance metrics: Gain (dB), Bandwidth (Hz), and categorical Radiation Pattern Class.",
    tags: ["~10,000 Samples", "Gain (dB)", "BW (Hz) & Pattern"],
  },
  {
    id: "preprocess",
    stepNumber: "04",
    title: "Data Preprocessing",
    subtitle: "Encode, Scale & Split",
    detail:
      "Apply label encoding to categorical substrate types, normalize numerical features via standard scaling, and partition the dataset using an 80:20 train-test split.",
    tags: ["Label Encoding", "Standard Scaling", "80:20 Split"],
  },
  {
    id: "ml",
    stepNumber: "05",
    title: "Machine Learning",
    subtitle: "Random Forest Ensembles",
    detail:
      "Train Random Forest Regressor (100–200 trees, averaged outputs) for gain and bandwidth, and Random Forest Classifier (majority voting) for radiation pattern.",
    tags: ["RF Regressor", "RF Classifier", "100–200 Trees"],
  },
  {
    id: "prediction",
    stepNumber: "06",
    title: "Performance Prediction",
    subtitle: "Evaluation & Feature Ranking",
    detail:
      "Evaluate unseen test generalization via R² score and classification accuracy, alongside feature importance scoring to identify key physical drivers.",
    tags: ["R² Score", "Classification Acc.", "Feature Importance"],
  },
];

export const GAIN_CORRELATIONS: CorrelationEntry[] = [
  {
    feature: "Substrate Type",
    correlationWithGain: "0.18",
    interpretation: "Weak direct linear correlation with estimated gain.",
  },
  {
    feature: "Dielectric Constant (εr)",
    correlationWithGain: "-0.27",
    interpretation: "Modest negative correlation; higher εr alters wave propagation.",
  },
  {
    feature: "Loss Tangent (tan δ)",
    correlationWithGain: "-0.06",
    interpretation: "Minimal individual linear correlation in the simulated range.",
  },
  {
    feature: "Substrate Height (mm)",
    correlationWithGain: "0.27",
    interpretation: "Weak correlation with gain despite dominating bandwidth importance.",
  },
  {
    feature: "Patch Width & Length (mm)",
    correlationWithGain: "0.20 – 0.24",
    interpretation: "Patch geometry exhibits ~0.94–0.99 collinearity with ground size, yet weak direct gain correlation.",
  },
  {
    feature: "Ground Width & Length (mm)",
    correlationWithGain: "0.22 – 0.26",
    interpretation: "Reflects boundary-condition sensitivity not directly isolated in tabular features.",
  },
];

export const CONCLUSIONS = {
  summary:
    "This study presents a machine learning-assisted framework for the predictive optimization of a 915 MHz microstrip patch antenna using a dataset generated from full-wave Ansys HFSS simulations (~10,000 samples).",
  contributions: [
    {
      title: "High-Fidelity Bandwidth Prediction",
      detail:
        "The Random Forest Regressor achieves an R² score close to 0.996 for bandwidth prediction, closely following an almost linear actual-vs-predicted trend driven by well-defined substrate height and dielectric constant dependencies.",
    },
    {
      title: "Effective Radiation-Pattern Classification",
      detail:
        "The Random Forest Classifier effectively distinguishes predefined radiation-pattern classes with high predictive performance, demonstrating the suitability of ensemble learning on structured HFSS-derived antenna features.",
    },
    {
      title: "Empirical Diagnosis of Gain Complexity",
      detail:
        "The gain regression model yields R² = -0.148, highlighting the inherent physical difficulty of modeling antenna gain from tabular geometric/material parameters alone when gain depends on coupled electromagnetic field distributions and boundary conditions.",
    },
    {
      title: "Physical Alignment via Feature Importance",
      detail:
        "Feature importance analysis identifies substrate height as the most influential parameter affecting antenna performance, followed by patch dimensions—directly aligning with classical microstrip antenna design theory.",
    },
    {
      title: "Reduced Simulation Overhead for IoT Workflows",
      detail:
        "By replacing repeated trial-and-error full-wave HFSS simulations with fast surrogate inference, the proposed framework reduces computational cost and design time for modern 915 MHz IoT and wireless applications.",
    },
  ],
};

export const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    citation:
      "C. A. Balanis, Antenna Theory: Analysis and Design, 4th ed. Hoboken, NJ, USA: John Wiley & Sons, 2016.",
    category: "theory",
  },
  {
    id: 2,
    citation:
      "R. Garg, P. Bhartia, I. Bahl, and A. Ittipiboon, Microstrip Antenna Design Handbook. Boston, MA, USA: Artech House, 2001.",
    category: "theory",
  },
  {
    id: 3,
    citation:
      "T. S. Rappaport, Wireless Communications: Principles and Practice, 2nd ed. Upper Saddle River, NJ, USA: Prentice Hall, 2002.",
    category: "theory",
  },
  {
    id: 4,
    citation:
      "A. Goldsmith, Wireless Communications. Cambridge, UK: Cambridge University Press, 2005.",
    category: "theory",
  },
  {
    id: 5,
    citation:
      "P. K. Sharma and N. Gupta, “A CPW-fed circular SRR-inspired flexible antenna using polydimethylsiloxane (PDMS) substrate for WLAN and WBAN applications,” IEEE Journal on Flexible Electronics, vol. 1, no. 1, pp. 39–46, Feb. 2022.",
    category: "substrate",
  },
  {
    id: 6,
    citation:
      "D. M. Pozar, Microwave Engineering, 4th ed. Hoboken, NJ, USA: John Wiley & Sons, 2012.",
    category: "theory",
  },
  {
    id: 7,
    citation:
      "J. L. Volakis, Antenna Engineering Handbook, 5th ed. New York, NY, USA: McGraw-Hill Education, 2018.",
    category: "theory",
  },
  {
    id: 8,
    citation:
      "P. K. Sharma, N. Gupta, and P. I. Dankov, “Analysis of dielectric properties of polydimethylsiloxane (PDMS) as a flexible substrate for sensors and antenna applications,” IEEE Sensors Journal, vol. 21, no. 17, pp. 19 492–19 504, Sep. 2021.",
    category: "substrate",
  },
  {
    id: 9,
    citation:
      "P. K. Sharma, N. Gupta, and P. I. Dankov, “Characterization of polydimethylsiloxane (PDMS) as a wearable antenna substrate using resonance and planar structure methods,” AEU - International Journal of Electronics and Communications, vol. 127, p. 153455, Dec. 2020.",
    category: "substrate",
  },
  {
    id: 10,
    citation:
      "Ansys High Frequency Structure Simulator (HFSS), Release 2022 R2, Ansys, Inc., Canonsburg, PA, USA, 2022. [Online]. Available: https://www.ansys.com/products/electronics/ansys-hfss",
    category: "methodology",
  },
  {
    id: 11,
    citation:
      "A. Kumar and T. Khan, “Analysis and synthesis modeling of microstrip antennas with deep neural network assisted algorithms for wireless applications,” AEU - International Journal of Electronics and Communications, vol. 217, p. 156637, 2026.",
    category: "ml-antenna",
  },
  {
    id: 12,
    citation:
      "H. Roy, T. Khan, and M. Maqbul, “Machine learning-based forward and inverse modeling framework for metasurface-aided antennas in 5G sub-6 GHz wireless power harvesting environments,” AEU - International Journal of Electronics and Communications, vol. 213, p. 156361, 2026.",
    category: "ml-antenna",
  },
  {
    id: 13,
    citation:
      "P. K. Sharma, A. Bansal, and J.-Y. Chung, “Conformal holographic metasurface-based beamforming antenna using a 3D-printed flexible substrate,” Engineering Research Express, vol. 7, no. 1, p. 015352, Feb. 2025.",
    category: "substrate",
  },
  {
    id: 14,
    citation:
      "C. M. Bishop, Pattern Recognition and Machine Learning. New York, NY, USA: Springer, 2006.",
    category: "methodology",
  },
  {
    id: 15,
    citation:
      "Y. LeCun, Y. Bengio, and G. Hinton, “Deep learning,” Nature, vol. 521, no. 7553, pp. 436–444, May 2015.",
    category: "methodology",
  },
  {
    id: 16,
    citation:
      "L. Breiman, “Random forests,” Machine Learning, vol. 45, no. 1, pp. 5–32, Oct. 2001.",
    category: "methodology",
  },
  {
    id: 17,
    citation:
      "P. K. Sharma, V. P. Yadav, A. N. Mukesh, S. Jawale, and A. Kumar, “Optimizing antenna design for 6G applications using machine learning techniques,” in Proc. Int. Conf. Artificial Intelligence and Emerging Technology (AIET), Greater Noida, India, Sep. 2024. [Unverified DOI / Pending formal proceedings publication; ResearchGate: 384310555].",
    category: "ml-antenna",
  },
  {
    id: 18,
    citation:
      "G. James, D. Witten, T. Hastie, and R. Tibshirani, An Introduction to Statistical Learning: with Applications in R. New York, NY, USA: Springer, 2013.",
    category: "methodology",
  },
  {
    id: 19,
    citation:
      "T. Hastie, R. Tibshirani, and J. Friedman, The Elements of Statistical Learning: Data Mining, Inference, and Prediction, 2nd ed. New York, NY, USA: Springer, 2009.",
    category: "methodology",
  },
  {
    id: 20,
    citation:
      "P. K. Sharma and J.-Y. Chung, “Evaluation of polydimethylsiloxane (PDMS) as a substrate for the realization of flexible/wearable antennas and sensors,” Micromachines, vol. 14, no. 4, p. 735, Mar. 2023.",
    category: "substrate",
  },
  {
    id: 21,
    citation:
      "P. K. Sharma and J.-Y. Chung, “Poly-flex-antennas: Application of polymer substrates in flexible antennas,” Express Polymer Letters, vol. 18, no. 4, pp. 371–390, 2024.",
    category: "substrate",
  },
  {
    id: 22,
    citation:
      "F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay, “Scikit-learn: Machine learning in Python,” Journal of Machine Learning Research, vol. 12, no. 85, pp. 2825–2830, 2011. [Online]. Available: https://jmlr.org/papers/v12/pedregosa11a.html",
    category: "methodology",
  },
];


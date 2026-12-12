export interface ResearcherProfile {
  id: string;
  name: string;
  photoPath: string;
  designation: string;
  affiliation: string;
  location: string;
  roleInCollaboration: string;
  credentials: string[];
  researchInterests: string[];
  email: string;
  links: { label: string; url: string }[];
}

export interface FeaturedNTNPaper {
  sectionEyebrow: string;
  milestoneLabel: string;
  title: string;
  authors: string;
  conference: string;
  summary: string;
  pillars: { title: string; detail: string }[];
  projectUrl: string;
  githubUrl: string;
}

export interface ResearchInterestDomain {
  title: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_LINKS = {
  silconGithubRepo: "https://github.com/SlockAhuja/ieee-silcon-2026-antenna-ml-presentation",
  ntnProjectUrl: "https://slockahuja.github.io/AI_Based_resource_management/",
  ntnGithubRepo: "https://github.com/SlockAhuja/AI_NTN_6G_RESOURCE_MANAGEMENT",
  slockGithubProfile: "https://github.com/SlockAhuja",
};

export const ABOUT_RESEARCH = {
  lead: "Our collaborative research bridges full-wave electromagnetic engineering and data-driven machine intelligence to address practical bottlenecks in modern IoT antennas and next-generation 6G wireless networks.",
  narrative:
    "Traditional antenna optimization and heterogeneous 6G network management rely on computationally intensive simulations and static rule-based heuristics. By pairing domain-grounded physical models—such as Ansys HFSS electromagnetic datasets and multi-layer terrestrial/non-terrestrial architectures—with interpretable machine learning, our work investigates both where surrogate models excel and where physical complexity demands deeper modeling.",
  pillars: [
    {
      title: "Simulation-Grounded ML Surrogates",
      detail:
        "Constructing structured electromagnetic datasets (~10,000 HFSS configurations at 915 MHz) to accelerate microstrip patch antenna design-space exploration.",
    },
    {
      title: "6G Non-Terrestrial Connectivity",
      detail:
        "Designing AI-enabled resource management schemes across satellite, aerial, and terrestrial segments to support resilient next-generation connectivity.",
    },
    {
      title: "Transparent Empirical Rigor",
      detail:
        "Reporting both high-accuracy outcomes (bandwidth R² ≈ 0.996) and challenging regimes (gain R² = -0.148) with physical feature-importance grounding.",
    },
  ],
};

export const FEATURED_NTN_PAPER: FeaturedNTNPaper = {
  sectionEyebrow: "Featured Research | AI-Enabled 6G Non-Terrestrial Networks",
  milestoneLabel: "First 6G NTN Research Milestone",
  title: "AI-Enabled Resource Management for Non-Terrestrial Network Integrated 6G Communication Systems",
  authors: "S. Ahuja, P. K. Sharma, C. D. Parmar and I. Jaiswal",
  conference:
    "2026 IEEE International Conference on Advances in Computing Research on Science, Engineering and Technology (ACROSET), Indore",
  summary:
    "As our first 6G Non-Terrestrial Network (NTN) research paper, this study marks a foundational milestone in extending wireless intelligence beyond ground infrastructure. The work explores how artificial intelligence enables adaptive resource management across integrated space, aerial, and terrestrial communication layers.",
  pillars: [
    {
      title: "NTN–6G System Integration",
      detail:
        "Integrating Non-Terrestrial Networks (satellites, high-altitude platforms, and UAVs) with terrestrial infrastructure to support seamless 6G coverage across dynamic environments.",
    },
    {
      title: "AI-Enabled Resource Management",
      detail:
        "Replacing static, threshold-bound allocation policies with adaptive AI-driven decision mechanisms tailored to time-varying NTN topologies.",
    },
    {
      title: "Intelligent Resource Allocation",
      detail:
        "Coordinating spectrum, bandwidth, and link selection dynamically based on user mobility, traffic demand, and heterogeneous channel conditions.",
    },
    {
      title: "ML & Reinforcement Learning Approaches",
      detail:
        "Leveraging machine learning and reinforcement learning paradigms to learn adaptive control policies from changing network states.",
    },
    {
      title: "Integrated Network Efficiency",
      detail:
        "Promoting efficient utilization of communication resources across coupled terrestrial and non-terrestrial segments.",
    },
  ],
  projectUrl: "https://slockahuja.github.io/AI_Based_resource_management/",
  githubUrl: "https://github.com/SlockAhuja/AI_NTN_6G_RESOURCE_MANAGEMENT",
};

export const RESEARCH_INTERESTS: ResearchInterestDomain[] = [
  {
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Interpretable ensemble models, surrogate modeling, and learning-based optimization for complex engineering and communication systems.",
    tags: ["Random Forest", "Surrogate Modeling", "Feature Importance"],
  },
  {
    title: "6G Non-Terrestrial Networks (NTN)",
    description:
      "AI-driven resource allocation and mobility-aware coordination across integrated satellite, aerial (HAP/UAV), and terrestrial 6G layers.",
    tags: ["6G NTN", "Resource Allocation", "Reinforcement Learning"],
  },
  {
    title: "IoT & Embedded Systems",
    description:
      "Low-cost, PCB-compatible wireless hardware and 915 MHz microstrip patch antenna optimization for RFID, sensor nodes, and IoT deployments.",
    tags: ["915 MHz MPA", "HFSS", "IoT Hardware"],
  },
  {
    title: "Intelligent Sensing & RF Systems",
    description:
      "Electromagnetic characterization, flexible/wearable polymer substrates (PDMS/PTFE), and sensing-assisted wireless architectures.",
    tags: ["RF & Microwave", "Flexible Substrates", "Smart Sensing"],
  },
  {
    title: "Holographic & Millimetre-Wave Antennas",
    description:
      "Conformal metasurface beamforming structures and adaptive antenna modeling for high-frequency wireless communication links.",
    tags: ["Metasurfaces", "mmWave", "Conformal Antennas"],
  },
  {
    title: "Quantum AI",
    description:
      "Exploring hybrid quantum-classical machine learning paradigms for next-generation computational intelligence and optimization.",
    tags: ["Quantum ML", "Hybrid Optimization", "Emerging Computing"],
  },
];

export const RESEARCHER_PROFILES: ResearcherProfile[] = [
  {
    id: "slock-ahuja",
    name: "Slock Ahuja",
    photoPath: "/images/researchers/slock-ahuja.jpg",
    designation: "B.Tech Student, Information and Communication Technology",
    affiliation: "Marwadi University",
    location: "Rajkot, Gujarat, India",
    roleInCollaboration:
      "Lead Author on IEEE SILCON 2026 (Paper ID: 28) & First Author on IEEE ACROSET 2026 (6G NTN Milestone)",
    credentials: [
      "IEEE Communications Society Student Member",
      "IEEE Communications Society Gujarat Student Chapter Chairperson",
      "IEEE Communications Society Student Ambassador, Region 10",
    ],
    researchInterests: [
      "Artificial Intelligence",
      "Machine Learning",
      "IoT",
      "Embedded Systems",
      "Intelligent Sensing",
      "6G Communications",
      "Quantum AI",
    ],
    email: "slockahuja321@gmail.com",
    links: [
      { label: "GitHub Profile", url: "https://github.com/SlockAhuja" },
      {
        label: "6G NTN Project",
        url: "https://slockahuja.github.io/AI_Based_resource_management/",
      },
    ],
  },
  {
    id: "praveen-kumar-sharma",
    name: "Prof. (Dr.) Praveen Kumar Sharma",
    photoPath: "/images/researchers/praveen-kumar-sharma.jpg",
    designation:
      "Professor and Head, Department of Electronics and Communication Engineering",
    affiliation:
      "School of Engineering and Sciences, MIT Art, Design and Technology University",
    location: "412201, Pune, Maharashtra, India",
    roleInCollaboration:
      "Academic Guidance & Research Collaborator on IEEE SILCON 2026 (Paper ID: 28) and IEEE ACROSET 2026 (6G NTN)",
    credentials: [
      "Professor and Head, Dept. of Electronics and Communication Engineering (MIT-ADT University)",
      "Co-Author & Research Mentor across Antenna Design, Flexible Substrates & 6G Communications",
    ],
    researchInterests: [
      "RF & Microwave Engineering",
      "Microstrip & Flexible/Wearable Antennas (PDMS)",
      "Holographic Metasurface & Leaky-Wave Antennas",
      "Millimetre-Wave & 6G Wireless Systems",
      "Machine Learning-Assisted Antenna Optimization",
    ],
    email: "impraveenkumarsharma@gmail.com",
    links: [],
  },
];

export interface HealthReport {
  id: string;
  testName: string;
  category: "Viral" | "Bacterial" | "Genomic" | "Metabolic";
  date: string;
  status: "Negative" | "Positive" | "Inconclusive" | "Cleared";
  pathogenLevel: number; // 0 to 100
  location: string;
  biomarkers: {
    name: string;
    value: string;
    status: "normal" | "elevated" | "low";
  }[];
  genomicSequencing?: {
    lineage: string;
    mutations: string[];
    riskScore: "Low" | "Medium" | "High";
  };
  hash: string; // Cryptographic hash placeholder for ZK-proofs
}

export interface DiseaseThreat {
  id: string;
  pathogen: string;
  type: string;
  casesCount: number;
  trend: "up" | "down" | "stable";
  riskLevel: "Critical" | "Warning" | "Low";
  wastewaterLevel: number; // ppm
  coordinates: { x: number; y: number }; // Relative position on the SVG map (0-100)
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  xpValue: number;
  unlockedAt?: string;
  category: "Contribution" | "Safety" | "Verification";
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: "immunity" | "epidemiology" | "preventative";
  priority: "high" | "medium" | "low";
  impactScore: number;
}

export const mockReports: HealthReport[] = [
  {
    id: "rep-9821",
    testName: "Influenza H5N1 Genomic Panel",
    category: "Viral",
    date: "2026-07-10",
    status: "Negative",
    pathogenLevel: 0,
    location: "Metro Boston Area",
    biomarkers: [
      { name: "Hemagglutinin Ab", value: "1:40 (Normal)", status: "normal" },
      { name: "Viral RNA Copy Count", value: "0 copies/mL", status: "normal" },
      { name: "T-cell response index", value: "8.2 (Robust)", status: "normal" }
    ],
    genomicSequencing: {
      lineage: "2.3.4.4b",
      mutations: ["PB2-E627K (Absent)", "HA-Q226L (Absent)"],
      riskScore: "Low"
    },
    hash: "0x8f2a...c39d"
  },
  {
    id: "rep-8812",
    testName: "SARS-CoV-3 High-Resolution Assay",
    category: "Viral",
    date: "2026-05-18",
    status: "Negative",
    pathogenLevel: 2,
    location: "Metro Boston Area",
    biomarkers: [
      { name: "Spike Protein IgG", value: "24,500 AU/mL", status: "elevated" },
      { name: "Nucleocapsid Ab", value: "Negative", status: "normal" },
      { name: "CD4+ Count", value: "980 cells/µL", status: "normal" }
    ],
    genomicSequencing: {
      lineage: "JN.11",
      mutations: ["F456L", "R346T"],
      riskScore: "Low"
    },
    hash: "0x4b7e...a11f"
  },
  {
    id: "rep-7201",
    testName: "Dengue-26 Variant Sequencing",
    category: "Viral",
    date: "2026-03-02",
    status: "Cleared",
    pathogenLevel: 12,
    location: "Miami Wastewater Zone C",
    biomarkers: [
      { name: "DENV-4 NS1 Antigen", value: "Negative", status: "normal" },
      { name: "IgM Antibody titer", value: "1:160 (Declining)", status: "normal" },
      { name: "Platelet Count", value: "190,000 /µL", status: "normal" }
    ],
    hash: "0x12c4...e88b"
  },
  {
    id: "rep-6110",
    testName: "Multi-Drug Resistant (MDR) Bacterial Panel",
    category: "Bacterial",
    date: "2025-11-14",
    status: "Negative",
    pathogenLevel: 0,
    location: "Metro Boston Area",
    biomarkers: [
      { name: "ESBL Gene Scan", value: "Not Detected", status: "normal" },
      { name: "MRSA colonization swab", value: "Negative", status: "normal" }
    ],
    hash: "0xef32...91a2"
  }
];

export const mockThreats: DiseaseThreat[] = [
  {
    id: "thr-1",
    pathogen: "Novel Influenza A (H5N1)",
    type: "Avian Flu Variant",
    casesCount: 42,
    trend: "up",
    riskLevel: "Critical",
    wastewaterLevel: 84.6,
    coordinates: { x: 30, y: 35 } // Relates to map positions
  },
  {
    id: "thr-2",
    pathogen: "SARS-CoV-3 (JN.25)",
    type: "Coronaviridae",
    casesCount: 1240,
    trend: "stable",
    riskLevel: "Warning",
    wastewaterLevel: 55.2,
    coordinates: { x: 68, y: 45 }
  },
  {
    id: "thr-3",
    pathogen: "Dengue Virus (DENV-26)",
    type: "Flaviviridae",
    casesCount: 156,
    trend: "up",
    riskLevel: "Warning",
    wastewaterLevel: 39.8,
    coordinates: { x: 45, y: 78 }
  },
  {
    id: "thr-4",
    pathogen: "Norovirus Genogroup II",
    type: "Caliciviridae",
    casesCount: 890,
    trend: "down",
    riskLevel: "Low",
    wastewaterLevel: 18.3,
    coordinates: { x: 82, y: 25 }
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Guardian of Privacy",
    description: "Verified 5 health passes using zero-knowledge cryptographic proof.",
    iconName: "ShieldCheck",
    xpValue: 250,
    unlockedAt: "2026-06-12",
    category: "Safety"
  },
  {
    id: "ach-2",
    title: "Wastewater Sentinel",
    description: "Authorized anonymous reporting for local municipal wastewater tracing.",
    iconName: "Droplet",
    xpValue: 400,
    unlockedAt: "2026-05-01",
    category: "Contribution"
  },
  {
    id: "ach-3",
    title: "Continuous Guard",
    description: "Maintained a current health status for 90 consecutive days.",
    iconName: "Activity",
    xpValue: 600,
    unlockedAt: "2026-07-15",
    category: "Verification"
  },
  {
    id: "ach-4",
    title: "Early Detector",
    description: "Completed diagnostic verification within 24 hours of local sentinel spike warning.",
    iconName: "Zap",
    xpValue: 500,
    category: "Contribution"
  },
  {
    id: "ach-5",
    title: "Global Node Contribution",
    description: "Supplied anonymized sequence logs to help model H5N1 mutation rates.",
    iconName: "Globe",
    xpValue: 800,
    category: "Contribution"
  }
];

export const mockInsights: AIInsight[] = [
  {
    id: "ins-1",
    title: "H5N1 Protection Profile",
    description: "Local H5N1 wastewater levels rose 24% in the last 7 days. Your T-cell index indicates a robust response profile, but outdoor dairy farm contact or unpasteurized products should be avoided.",
    category: "immunity",
    priority: "high",
    impactScore: 92
  },
  {
    id: "ins-2",
    title: "SARS-CoV-3 Vaccine Persistence",
    description: "Your IgG antibodies show a normal decline rate of 4.5% monthly. Protection threshold will remain optimal until mid-December. No booster is currently advised.",
    category: "immunity",
    priority: "medium",
    impactScore: 78
  },
  {
    id: "ins-3",
    title: "Local Bio-Surveillance Alert",
    description: "Codex Sentinel Node #09 reported trace copies of a novel Adenovirus variant. Keep alert notifications active for your district.",
    category: "preventative",
    priority: "medium",
    impactScore: 65
  }
];

export const mockTestsList = [
  {
    id: "t-1",
    name: "Codex Sentinel Pathogen Panel",
    description: "Genomic sequence screen for H5N1, Influenza A/B, SARS-CoV-3, and 12 other high-risk airborne pathogons.",
    price: "$129",
    duration: "24 Hours turnaround",
    technology: "Targeted Multiplex Next-Gen Sequencing (NGS)"
  },
  {
    id: "t-2",
    name: "Wastewater Correlation Immunity Index",
    description: "Measures personal neutralizing antibody titers against local municipal sewage pathogen loads.",
    price: "$79",
    duration: "12 Hours turnaround",
    technology: "High-Throughput ELISA & Luminex Multiplex Assay"
  },
  {
    id: "t-3",
    name: "Universal Bacterial Resistance Scan",
    description: "Screens oral and gut biomes for 8 primary classes of multi-drug resistant genes.",
    price: "$149",
    duration: "48 Hours turnaround",
    technology: "Metagenomic Shotgun Sequencing"
  }
];

export const mockAlertsFeed = [
  {
    id: "alt-1",
    title: "H5N1 Viral Load Spike",
    description: "Critical concentration detected in Sector 4 municipal wastewater (Boston Metro). Bio-Security Tier 2 advisory active.",
    level: "Critical",
    date: "2 hours ago",
    location: "Sector 4 (Boston)",
    icon: "AlertTriangle"
  },
  {
    id: "alt-2",
    title: "Norovirus Outbreak Level Peak",
    description: "Norovirus concentrations have plateaued and are starting to decline. Transmission risk remains elevated in public schools.",
    level: "Warning",
    date: "1 day ago",
    location: "District 9 (All)",
    icon: "ShieldAlert"
  },
  {
    id: "alt-3",
    title: "Dengue Vector Abundance Alert",
    description: "Increased standing water counts in southern regions coincide with vector-borne activity spikes. Protective measures advised.",
    level: "Warning",
    date: "3 days ago",
    location: "Miami Dade",
    icon: "AlertCircle"
  },
  {
    id: "alt-4",
    title: "Node #12 Status Clear",
    description: "Genomic surveillance calibrator complete. Wastewater scanning has resumed normal operations in Chicago Central.",
    level: "Informative",
    date: "4 days ago",
    location: "Chicago Central",
    icon: "CheckCircle"
  }
];

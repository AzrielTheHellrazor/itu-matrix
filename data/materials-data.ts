export type LatticeSystem =
  | "SC"
  | "BCC"
  | "FCC"
  | "HCP"
  | "DIAMOND"
  | "NACL"
  | "FLUORITE"
  | "PEROVSKITE";

export interface AtomNode {
  position: [number, number, number];
  /** "minor" marks the small third species, such as oxygen in perovskite. */
  role: "host" | "solute" | "minor";
}

export interface BondEdge {
  start: [number, number, number];
  end: [number, number, number];
  kind: "bond" | "cell";
}

export interface LatticeGeometryData {
  atoms: AtomNode[];
  edges: BondEdge[];
}

export interface LatticeSpec {
  id: LatticeSystem;
  name: string;
  materialExample: string;
  /** Atomic packing factor; left out for ionic crystals, where it depends on the compound. */
  packingFactor?: string;
  coordinationNumber: number;
  accentHex: string;
}

export interface ProjectDetail {
  badge?: string;
  title: string;
  problem?: string;
  result?: string;
  lead?: string;
  /** Full names; departments are looked up in TEAM_ROSTER. */
  team?: string[];
  guidance?: string;
}

export interface ResearchProject {
  id: string;
  code: string;
  title: string;
  domain: string;
  summary: string;
  metrics: { label: string; value: string }[];
  accent: "cyan" | "violet" | "amber";
  detail?: ProjectDetail;
}

export type ResearchTheme =
  | "sustainable"
  | "aerospace"
  | "energy"
  | "multifunctional";

export interface ProjectAwardCopy {
  name: string;
  event: string;
  funding: string;
}

export interface SiteProject
  extends Omit<ResearchProject, "metrics" | "accent"> {
  award?: ProjectAwardCopy;
  theme: ResearchTheme;
}

export type TeamRole =
  | "captain"
  | "viceCaptain"
  | "sustainableLead"
  | "aerospaceLead"
  | "energyLead"
  | "sponsorshipLead"
  | "prLead"
  | "secretary"
  | "clerk"
  | "treasurer"
  | "boardSubstitute"
  | "auditChair"
  | "auditMember"
  | "auditSubstitute";

export type Department =
  | "metallurgy"
  | "chemical"
  | "chemistry"
  | "management"
  | "control"
  | "electronics"
  | "biology";

export interface TeamMember {
  name: string;
  /** Omitted for members without a board or committee role. */
  role?: TeamRole;
  /** Omit when unknown; the tile then shows no department. */
  department?: Department;
}

/** 2026–2027 Proje Takımları Faaliyet Raporu'ndaki kadro (yalnızca ad, görev ve bölüm). */
export const TEAM_ROSTER: {
  advisor: string;
  board: TeamMember[];
  audit: TeamMember[];
  members: TeamMember[];
} = {
  advisor: "Prof. Dr. Murat Baydoğan",
  board: [
    { name: "Samet Gökberk Gök", role: "captain", department: "metallurgy" },
    { name: "Arman Can", role: "viceCaptain", department: "metallurgy" },
    { name: "Melikenur Ayan", role: "energyLead", department: "chemical" },
    { name: "Ahmet Necib Basmacı", role: "sustainableLead", department: "metallurgy" },
    { name: "Yaren Yiğit", role: "prLead", department: "biology" },
    { name: "Muhammed Talha Yumuk", role: "aerospaceLead", department: "metallurgy" },
    { name: "Mehmet Göktuğ Karoğlu", role: "sponsorshipLead", department: "management" },
    { name: "Atahan Mert Akman", role: "secretary", department: "chemical" },
    { name: "Ece Doğan", role: "clerk", department: "metallurgy" },
    { name: "Selim Özbek", role: "treasurer", department: "metallurgy" },
  ],
  audit: [
    { name: "Ahmet Sungur Bedir", role: "auditChair", department: "chemical" },
    { name: "Şevval Çapak", role: "auditMember", department: "metallurgy" },
    { name: "Nefise Beril Ocaklı", role: "auditMember", department: "metallurgy" },
  ],
  members: [
    // Shown in two columns, so departments are mixed in a checkerboard rather than grouped.
    { name: "Memduh Akat", department: "metallurgy" },
    { name: "Yiğit Sevim", department: "metallurgy" },
    { name: "Sebahat Mucuk", department: "control" },
    { name: "Furkan Serdaroğlu", department: "metallurgy" },
    { name: "Sudenaz Öztürk", department: "metallurgy" },
    { name: "Miray Orhan", department: "chemical" },
    { name: "Ali Arda Çoban", department: "electronics" },
    { name: "Ediz Alp Durmaz", department: "metallurgy" },
    { name: "Umut Öztürk", department: "metallurgy" },
    { name: "Ahmet Burak Ünlü", department: "metallurgy" },
    { name: "Cemre Haccacoğlu", department: "metallurgy" },
    { name: "Batuhan Gönenç", department: "chemistry" },
    { name: "İrem Başar", department: "chemical" },
    { name: "Nida Zeynep Atalay", department: "metallurgy" },
    { name: "Emre Tunçanoğlu", department: "metallurgy" },
    { name: "Mesut Anlak", department: "control" },
    { name: "Nisa Kahrıman", department: "metallurgy" },
    { name: "Sudenaz Karadeniz", department: "metallurgy" },
  ],
};

export interface SubteamDivision {
  id: string;
  name: string;
  focus: string;
  description: string;
  colSpan?: string;
}

export interface HeritageMilestone {
  id: string;
  year: string;
  title: string;
  context: string;
  outcome: string;
}

export interface LabFocusArea {
  id: string;
  name: string;
  scope: string;
}

export const CLUB_INFO = {
  name: "ITU MATRIX",
  subtitle: "MATERIALS & METALLURGY",
  institution: "Istanbul Technical University",
  institutionShort: "İTÜ",
  faculty: "Faculty of Chemical and Metallurgical Engineering",
  department: "Department of Metallurgical and Materials Engineering",
  campus: "Ayazağa Campus, Maslak, Istanbul",
  foundedUniversity: "1773",
  foundedChair: "1961–1962",
  mergedFaculty: "1982",
  renamedDepartment: "1998",
  institutionUrl: "https://www.itu.edu.tr",
  departmentUrl: "https://mme.itu.edu.tr",
} as const;

export const LATTICE_SPECS: LatticeSpec[] = [
  {
    id: "SC",
    name: "Simple Cubic (SC)",
    materialExample: "α-Po",
    packingFactor: "0.52",
    coordinationNumber: 6,
    accentHex: "#21D4FD",
  },
  {
    id: "BCC",
    name: "Body-Centered Cubic (BCC)",
    materialExample: "α-Fe / β-Ti",
    packingFactor: "0.68",
    coordinationNumber: 8,
    accentHex: "#21D4FD",
  },
  {
    id: "FCC",
    name: "Face-Centered Cubic (FCC)",
    materialExample: "Al / Cu / γ-Fe",
    packingFactor: "0.74",
    coordinationNumber: 12,
    accentHex: "#AF52DE",
  },
  {
    id: "HCP",
    name: "Hexagonal Close-Packed (HCP)",
    materialExample: "α-Ti / Mg / Zn",
    packingFactor: "0.74",
    coordinationNumber: 12,
    accentHex: "#F59E0B",
  },
  {
    id: "DIAMOND",
    name: "Diamond Cubic",
    materialExample: "C / Si / Ge",
    packingFactor: "0.34",
    coordinationNumber: 4,
    accentHex: "#60A5FA",
  },
  {
    id: "NACL",
    name: "Rock Salt (NaCl)",
    materialExample: "NaCl / MgO / TiC",
    coordinationNumber: 6,
    accentHex: "#34D399",
  },
  {
    id: "FLUORITE",
    name: "Fluorite (CaF₂)",
    materialExample: "CaF₂ / CeO₂ / UO₂",
    coordinationNumber: 8,
    accentHex: "#F472B6",
  },
  {
    id: "PEROVSKITE",
    name: "Cubic Perovskite (ABO₃)",
    materialExample: "SrTiO₃ / BaTiO₃",
    coordinationNumber: 6,
    accentHex: "#F87171",
  },
];

export function getLatticeSpec(latticeType: LatticeSystem): LatticeSpec {
  return LATTICE_SPECS.find((s) => s.id === latticeType) ?? LATTICE_SPECS[1];
}

function buildCubeEdges(s: number): BondEdge[] {
  const c: [number, number, number][] = [
    [-s, -s, -s],
    [s, -s, -s],
    [s, s, -s],
    [-s, s, -s],
    [-s, -s, s],
    [s, -s, s],
    [s, s, s],
    [-s, s, s],
  ];
  const pairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  return pairs.map(([a, b]) => ({
    start: c[a],
    end: c[b],
    kind: "cell",
  }));
}

/** Bonds between every pair of the two atom sets that sit `length` apart. */
function bondsBetween(from: AtomNode[], to: AtomNode[], length: number): BondEdge[] {
  return from.flatMap((a) =>
    to
      .filter(
        (b) =>
          Math.abs(
            Math.hypot(
              a.position[0] - b.position[0],
              a.position[1] - b.position[1],
              a.position[2] - b.position[2]
            ) - length
          ) < 0.001
      )
      .map((b): BondEdge => ({ start: a.position, end: b.position, kind: "bond" }))
  );
}

/** Every point of a 3-step grid across the cell, tagged with how many coordinates are off-center. */
function cellGrid(s: number): { position: [number, number, number]; order: number }[] {
  const steps = [-1, 0, 1];
  return steps.flatMap((x) =>
    steps.flatMap((y) =>
      steps.map((z) => ({
        position: [x * s, y * s, z * s] as [number, number, number],
        // 0: cell center, 1: face center, 2: edge center, 3: corner
        order: Math.abs(x) + Math.abs(y) + Math.abs(z),
      }))
    )
  );
}

export function getLatticeGeometry(latticeType: LatticeSystem): LatticeGeometryData {
  const s = 0.85;

  if (latticeType === "DIAMOND" || latticeType === "FLUORITE") {
    // FCC framework with tetrahedral sites: half filled in diamond, all eight in fluorite.
    const framework = cellGrid(s)
      .filter(({ order }) => order === 1 || order === 3)
      .map(({ position }): AtomNode => ({ position, role: "host" }));
    const h = s / 2;
    const signs = [-1, 1];
    const tetrahedral = signs.flatMap((x) =>
      signs.flatMap((y) =>
        signs
          .filter((z) => latticeType === "FLUORITE" || x * y * z === -1)
          .map((z): AtomNode => ({ position: [x * h, y * h, z * h], role: "solute" }))
      )
    );
    return {
      atoms: [...framework, ...tetrahedral],
      edges: [
        ...buildCubeEdges(s),
        ...bondsBetween(tetrahedral, framework, h * Math.sqrt(3)),
      ],
    };
  }

  if (latticeType === "NACL") {
    const grid = cellGrid(s);
    const cations = grid
      .filter(({ order }) => order % 2 === 0)
      .map(({ position }): AtomNode => ({ position, role: "solute" }));
    const anions = grid
      .filter(({ order }) => order % 2 === 1)
      .map(({ position }): AtomNode => ({ position, role: "host" }));
    return {
      atoms: [...cations, ...anions],
      edges: bondsBetween(cations, anions, s),
    };
  }

  if (latticeType === "PEROVSKITE") {
    const pick = (order: number, role: AtomNode["role"]) =>
      cellGrid(s)
        .filter((site) => site.order === order)
        .map(({ position }): AtomNode => ({ position, role }));
    const center = pick(0, "solute");
    const oxygens = pick(1, "minor");
    return {
      atoms: [...pick(3, "host"), ...center, ...oxygens],
      edges: [
        ...buildCubeEdges(s),
        ...bondsBetween(center, oxygens, s),
      ],
    };
  }

  if (latticeType === "SC") {
    const corners: [number, number, number][] = [];
    for (const x of [-s, s]) {
      for (const y of [-s, s]) {
        for (const z of [-s, s]) {
          corners.push([x, y, z]);
        }
      }
    }
    return {
      atoms: corners.map((position): AtomNode => ({ position, role: "host" })),
      edges: buildCubeEdges(s).map((edge): BondEdge => ({ ...edge, kind: "bond" })),
    };
  }

  if (latticeType === "FCC") {
    const corners: [number, number, number][] = [];
    for (const x of [-s, s]) {
      for (const y of [-s, s]) {
        for (const z of [-s, s]) {
          corners.push([x, y, z]);
        }
      }
    }

    const faces: [number, number, number][] = [
      [s, 0, 0],
      [-s, 0, 0],
      [0, s, 0],
      [0, -s, 0],
      [0, 0, s],
      [0, 0, -s],
    ];

    const atoms: AtomNode[] = [
      ...corners.map((position): AtomNode => ({ position, role: "host" })),
      ...faces.map((position): AtomNode => ({ position, role: "solute" })),
    ];

    const bondEdges: BondEdge[] = [];
    for (const face of faces) {
      for (const corner of corners) {
        const sharesFaceAxis =
          (face[0] !== 0 && face[0] === corner[0]) ||
          (face[1] !== 0 && face[1] === corner[1]) ||
          (face[2] !== 0 && face[2] === corner[2]);
        if (sharesFaceAxis) {
          bondEdges.push({ start: face, end: corner, kind: "bond" });
        }
      }
    }

    return {
      atoms,
      edges: [...buildCubeEdges(s), ...bondEdges],
    };
  }

  if (latticeType === "HCP") {
    // HCP: Top & bottom hexagonal basal planes + 3 AB-stacking mid-plane atoms
    const r = 0.95;
    const rm = 0.55;
    const h = 0.85;

    const topRing: [number, number, number][] = [];
    const bottomRing: [number, number, number][] = [];
    for (let k = 0; k < 6; k++) {
      const angle = (k * Math.PI) / 3;
      const x = Number((r * Math.cos(angle)).toFixed(4));
      const z = Number((r * Math.sin(angle)).toFixed(4));
      topRing.push([x, h, z]);
      bottomRing.push([x, -h, z]);
    }

    const topCenter: [number, number, number] = [0, h, 0];
    const bottomCenter: [number, number, number] = [0, -h, 0];

    const midAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const midAtoms: [number, number, number][] = midAngles.map((angle) => [
      Number((rm * Math.cos(angle)).toFixed(4)),
      0,
      Number((rm * Math.sin(angle)).toFixed(4)),
    ]);

    const atoms: AtomNode[] = [
      ...topRing.map((position): AtomNode => ({ position, role: "host" })),
      { position: topCenter, role: "host" },
      ...bottomRing.map((position): AtomNode => ({ position, role: "host" })),
      { position: bottomCenter, role: "host" },
      ...midAtoms.map((position): AtomNode => ({ position, role: "solute" })),
    ];

    const edges: BondEdge[] = [];
    for (let k = 0; k < 6; k++) {
      const next = (k + 1) % 6;
      edges.push({ start: topRing[k], end: topRing[next], kind: "cell" });
      edges.push({ start: bottomRing[k], end: bottomRing[next], kind: "cell" });
      edges.push({ start: topRing[k], end: bottomRing[k], kind: "cell" });
      edges.push({ start: topCenter, end: topRing[k], kind: "bond" });
      edges.push({ start: bottomCenter, end: bottomRing[k], kind: "bond" });
    }

    midAtoms.forEach((mid, idx) => {
      const v1 = idx * 2;
      const v2 = (idx * 2 + 1) % 6;
      edges.push({ start: mid, end: topCenter, kind: "bond" });
      edges.push({ start: mid, end: bottomCenter, kind: "bond" });
      edges.push({ start: mid, end: topRing[v1], kind: "bond" });
      edges.push({ start: mid, end: topRing[v2], kind: "bond" });
      edges.push({ start: mid, end: bottomRing[v1], kind: "bond" });
      edges.push({ start: mid, end: bottomRing[v2], kind: "bond" });
    });

    return { atoms, edges };
  }

  // Default / BCC (consistent with getLatticeSpec fallback to BCC)
  const corners: [number, number, number][] = [];
  for (const x of [-s, s]) {
    for (const y of [-s, s]) {
      for (const z of [-s, s]) {
        corners.push([x, y, z]);
      }
    }
  }

  const atoms: AtomNode[] = [
    ...corners.map((position): AtomNode => ({ position, role: "host" })),
    { position: [0, 0, 0], role: "solute" },
  ];

  const edges: BondEdge[] = [
    ...buildCubeEdges(s),
    ...corners.map((corner): BondEdge => ({
      start: [0, 0, 0],
      end: corner,
      kind: "bond",
    })),
  ];

  return { atoms, edges };
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "alloy-metallurgy",
    code: "MAT-01",
    title: "Alloy Design & Physical Metallurgy",
    domain: "Physical Metallurgy",
    summary:
      "Multi-component metallic alloy formulation, phase-diagram evaluation, solidification, and controlled heat-treatment routes.",
    metrics: [
      { label: "Focus", value: "Phase Stability" },
      { label: "Process", value: "Heat Treatment" },
    ],
    accent: "cyan",
  },
  {
    id: "matrix-composites",
    code: "MAT-02",
    title: "Metal & Polymer Matrix Composites",
    domain: "Composite Matrices",
    summary:
      "Particle- and fiber-reinforced matrix systems engineered for specific stiffness, interfacial bonding, and thermal resistance.",
    metrics: [
      { label: "Focus", value: "Interface Bonding" },
      { label: "Scope", value: "Matrix Laminates" },
    ],
    accent: "violet",
  },
  {
    id: "powder-ceramics",
    code: "MAT-03",
    title: "Powder Metallurgy & Ceramics",
    domain: "Particulate Processing",
    summary:
      "Metallic and ceramic fabrication through particulate blending, uniaxial compaction, and controlled-atmosphere sintering.",
    metrics: [
      { label: "Focus", value: "Densification" },
      { label: "Process", value: "Sintering Cycles" },
    ],
    accent: "amber",
  },
  {
    id: "characterization-analysis",
    code: "MAT-04",
    title: "Characterization & Phase Analysis",
    domain: "Microscopy & Testing",
    summary:
      "Structure-property correlation via optical metallography, electron microscopy, X-ray diffraction, and mechanical testing.",
    metrics: [
      { label: "Methods", value: "SEM / XRD" },
      { label: "Scope", value: "Tribology & Wear" },
    ],
    accent: "cyan",
  },
];

export const SUBTEAMS: SubteamDivision[] = [
  {
    id: "alloy-design",
    name: "Alloy Design & Physical Metallurgy",
    focus: "Thermodynamics & Casting",
    description:
      "Phase-equilibrium modeling, melting and casting workflows, and heat-treatment optimization.",
    colSpan: "md:col-span-2",
  },
  {
    id: "composites",
    name: "Composites & Polymer Matrices",
    focus: "Matrix Formulation",
    description:
      "Matrix-reinforcement selection, composite processing, and thermal-structural characterization.",
  },
  {
    id: "powder-ceramics",
    name: "Powder Metallurgy & Ceramics",
    focus: "Particulate Synthesis",
    description:
      "Powder preparation, compaction tooling, sintering kinetics, and technical ceramic systems.",
  },
  {
    id: "characterization",
    name: "Characterization & Phase Analysis",
    focus: "Microscopy & XRD",
    description:
      "Metallographic sample preparation, electron microscopy, phase identification, and hardness evaluation.",
  },
  {
    id: "operations",
    name: "Academic Coordination & Outreach",
    focus: "Lab & Industry Links",
    description:
      "Departmental laboratory coordination, material supply logistics, and academic-industry outreach.",
  },
];

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    id: "itu-1773",
    year: "1773",
    title: "Foundation of Istanbul Technical University",
    context: "Institutional Heritage",
    outcome:
      "Over two and a half centuries of engineering education anchored at the Ayazağa Campus in Maslak, Istanbul.",
  },
  {
    id: "chair-1961",
    year: "1961–1962",
    title: "First Metallurgy Engineering Education in Turkey",
    context: "İTÜ Mining Faculty",
    outcome:
      "Pioneered formal metallurgy engineering instruction in Turkey, graduating its first cohort in 1963–1964.",
  },
  {
    id: "faculty-1982",
    year: "1982",
    title: "Faculty of Chemical and Metallurgical Engineering",
    context: "Kimya-Metalurji Fakültesi",
    outcome:
      "Consolidated Turkey's first Metallurgy Faculty (1977) and Chemical Engineering into an interdisciplinary faculty.",
  },
  {
    id: "dept-1998",
    year: "1998",
    title: "Department of Metallurgical and Materials Engineering",
    context: "Ayazağa Campus Laboratories",
    outcome:
      "Expanded research and teaching across physical metallurgy, particulate processing, ceramics, composites, and microscopy.",
  },
];

export const LAB_FOCUS_AREAS: LabFocusArea[] = [
  { id: "phys-met", name: "Physical Metallurgy & Heat Treatment", scope: "Alloys & Casting" },
  { id: "particulate", name: "Particulate Materials & Sintering", scope: "Powder & Ceramics" },
  { id: "composites-lab", name: "Composite & Polymer Matrices", scope: "Reinforced Systems" },
  { id: "sem-xrd", name: "Electron Microscopy & XRD", scope: "Phase Characterization" },
];

/** Takımın iletişim ve sosyal medya hesapları. */
export const CONTACT_EMAIL = "itumatrix@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/itumatrix/";
export const INSTAGRAM_URL = "https://www.instagram.com/itumatrix/";

/** Takıma katılım başvuru formu. */
export const JOIN_FORM_URL = "https://forms.gle/orVSoYkhxwvAL4oZA";

import type { Lang } from "@/components/site-preferences";
import type { ResearchProject, TeamRole } from "@/data/materials-data";

export interface FocusArea {
  id: string;
  name: string;
  scope: string;
}

export interface SiteCopy {
  nav: {
    subtitle: string;
    overview: string;
    about: string;
    research: string;
    team: string;
    partners: string;
    toggleMenu: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    ctaResearch: string;
    ctaTeam: string;
    loadingUnitCell: string;
    resetCamera: string;
    pauseRotation: string;
    resumeRotation: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    facts: { label: string; value: string }[];
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
    areasLabel: string;
    areas: FocusArea[];
  };
  research: {
    eyebrow: string;
    title: string;
    subtitle: string;
    detailCta: string;
    labels: {
      problem: string;
      method: string;
      result: string;
      parameters: string;
      characterization: string;
      workPackages: string;
      figures: string;
      team: string;
      guidance: string;
      close: string;
      backToResearch: string;
      otherProjects: string;
    };
    projects: ResearchProject[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advisorLabel: string;
    boardLabel: string;
    auditLabel: string;
    membersLabel: string;
    roles: Record<TeamRole, string>;
  };
  footer: {
    eyebrow: string;
    title: string;
    description: string;
    brandLine: string;
    campus: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  en: {
    nav: {
      subtitle: "Materials R&D Team",
      overview: "Overview",
      about: "About",
      research: "Research",
      team: "Team",
      partners: "Affiliation",
      toggleMenu: "Toggle navigation menu",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    hero: {
      eyebrow: "İTÜ · Materials R&D and Innovative Solutions Team",
      headline:
        "Engineering Matter from Atomic Lattice to Structural Performance",
      subcopy:
        "Founded in October 2025, ITU MATRIX is a student research team at Istanbul Technical University's Faculty of Chemical and Metallurgical Engineering, running R&D projects in aerospace, energy, sustainable and multifunctional materials.",
      ctaResearch: "Explore Research",
      ctaTeam: "Meet the Team",
      loadingUnitCell: "Loading Unit Cell",
      resetCamera: "Reset 3D lattice camera",
      pauseRotation: "Pause lattice rotation",
      resumeRotation: "Resume lattice rotation",
    },
    about: {
      eyebrow: "About Us",
      title: "A materials R&D team founded in October 2025",
      intro:
        "ITU MATRIX (İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı) brings students from different disciplines together around materials science and technology, under the academic advisory of Prof. Dr. Murat Baydoğan.",
      facts: [
        { label: "Founded", value: "October 2025" },
        { label: "Faculty", value: "Chemical & Metallurgical Eng." },
        { label: "Advisor", value: "Prof. Dr. Murat Baydoğan" },
        { label: "Workshop", value: "Chem.-Met. Faculty Laboratories" },
      ],
      missionLabel: "Our Mission",
      mission:
        "By closely following current developments in materials science and technology and national priority research topics, and by bringing together the perspectives of students from different disciplines, we aim to take initiative in developing and realizing high-quality projects.",
      visionLabel: "Our Vision",
      vision:
        "Through our work in current materials science and technology, to make our team and our university heard nationally and internationally and to represent them in the best possible way.",
      areasLabel: "Focus Areas",
      areas: [
        {
          id: "aerospace",
          name: "Aerospace Materials",
          scope: "Additive manufacturing, titanium alloys, surface treatment",
        },
        {
          id: "energy",
          name: "Energy Materials",
          scope: "Biomass-derived hard carbon, energy storage",
        },
        {
          id: "sustainable",
          name: "Sustainable Materials",
          scope: "Recycled polymers and composites",
        },
        {
          id: "multifunctional",
          name: "Multifunctional Materials",
          scope: "Advanced materials combining several functions",
        },
      ],
    },
    research: {
      eyebrow: "Research Projects",
      title: "From Recycled Composites to Titanium and Energy Storage",
      subtitle:
        "Summaries of three projects our team is running or has proposed.",
      detailCta: "Details",
      labels: {
        problem: "Challenge",
        method: "Approach",
        result: "Outcome / Target",
        parameters: "Experimental Matrix & Key Data",
        characterization: "Characterization & Testing",
        workPackages: "Workflow & Work Packages",
        figures: "Laboratory Micrographs & Plots",
        team: "Project Team",
        guidance: "Academic Advisor",
        close: "Close",
        backToResearch: "All Research Projects",
        otherProjects: "Other Projects",
      },
      projects: [
        {
          id: "eelisa-rpet-pp",
          code: "MAT-01",
          title: "Nanoclay-Reinforced rPET/PP Microfibrillar Composites",
          domain: "Sustainable Materials",
          summary:
            "Turning recycled PET into an in-situ reinforcing phase inside a PP matrix through drawing-induced microfibrillation. Supported by İTÜ BAP Project No. 48501 (EELISA), the drawn composite reached ~83–84 MPa and won the Special Award at the 4th EELISA Scientific Student Competition in Madrid.",
          metrics: [
            { label: "Award", value: "EELISA Special Award" },
            { label: "Funding", value: "İTÜ BAP No. 48501" },
          ],
          accent: "cyan",
          detail: {
            badge: "MAT-01 · İTÜ BAP Project No. 48501 · EELISA Communities",
            title:
              "Production and Performance Evaluation of Nanoclay-Reinforced rPET/PP Microfibrillar Composites",
            problem:
              "Repeated mechanical recycling causes chain scission in PET, lowering molecular weight, intrinsic viscosity, and toughness. In addition, polar rPET and nonpolar PP are thermodynamically immiscible, resulting in coarse droplet domains and weak interfacial stress transfer in conventional blends.",
            method:
              "A 99 wt% rPET / 1 wt% Cloisite® 30B nanoclay masterbatch (selected from a 0.5–5 wt% screening study) was compounded in a 16 mm, 30:1 L/D twin-screw extruder (60/200/230/260/260/260 °C) and blended at 20 wt% with 80 wt% PP (~80 wt% PP, 19.8 wt% rPET, 0.2 wt% C30B). Extrudates were split into cold-drawn and undrawn groups, then evaluated via DSC, TGA, tensile testing (4 specimens/group, 5 mm/min), SEM (10,000x, 10 kV), and melt rheology (200 °C, 0.1–628 rad/s).",
            result:
              "The 85.77 °C melting-point separation (PP Tm ~162.76 °C, rPET Tm ~248.53 °C) enabled fibril preservation during 200 °C hot pressing. Cold drawing increased maximum tensile stress to ~83–84 MPa versus ~78–79 MPa undrawn, produced clearer directionally aligned fibril-like domains in SEM (with some residual droplets), and raised storage modulus (G') and complex viscosity (η*) across frequencies, especially at low ω.",
            specs: [
              { label: "Project No", value: "İTÜ BAP 48501" },
              { label: "Final Blend", value: "80% PP / 19.8% rPET / 0.2% C30B" },
              { label: "Max Tensile Stress", value: "~83–84 MPa (Drawn)" },
              { label: "Melting Window (ΔTm)", value: "85.77 °C" },
            ],
            parameters: [
              {
                label: "Masterbatch (Step 1)",
                value: "99 wt% rPET + 1 wt% Cloisite® 30B",
                note: "198 g rPET (dried 120 °C overnight) + 2 g C30B (120 °C, 2 h)",
              },
              {
                label: "Composite Blend (Step 2)",
                value: "80 wt% PP + 20 wt% Masterbatch",
                note: "16 mm, 30:1 L/D twin-screw extruder · 60/200/230/260/260/260 °C",
              },
              {
                label: "DSC Thermal Window",
                value: "PP Tm 162.76 °C · rPET Tm 248.53 °C",
                note: "ΔTm = 85.77 °C; ΔHm: 101.23 J/g (PP), 49.32 J/g (rPET)",
              },
              {
                label: "TGA Thermal Stability",
                value: "rPET T5% 409.63 °C · PP T5% 421.97 °C",
                note: "Tmax: 442.55 °C (rPET, 11.32% residue), 460.94 °C (PP, ~0% residue)",
              },
              {
                label: "Tensile Response",
                value: "Drawn ~83–84 MPa vs. Undrawn ~78–79 MPa",
                note: "Injection-molded rods (Ø 3.8 mm, 45 mm gauge, 5 mm/min, n = 4)",
              },
              {
                label: "Melt Rheology (200 °C)",
                value: "Drawn > Undrawn > Neat PP (G' & η*)",
                note: "5% strain frequency sweep (0.1–628 rad/s); strongest gap at low ω",
              },
            ],
            characterization: [
              "DSC (2nd Heating)",
              "TGA (25–1000 °C)",
              "Tensile Testing (5 mm/min)",
              "SEM (10,000x · 10 kV)",
              "Melt Rheology (200 °C)",
              "Hot Pressing (200 °C · 7 min)",
            ],
            figures: [
              {
                src: "/projects/eelisa-rpet-pp/stress-strain.png",
                caption:
                  "Stress-strain curves of drawn (~83–84 MPa) and undrawn (~78–79 MPa) 80 wt% PP + 20 wt% (rPET + 1 wt% C30B) composites.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-undrawn.png",
                caption:
                  "SEM micrograph of undrawn rPET/PP/nanoclay composite (10,000x, 10.00 kV, WD 13.6 mm) showing dominant droplet-like rPET domains.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-drawn.png",
                caption:
                  "SEM micrograph of cold-drawn rPET/PP/nanoclay composite (10,000x, 10.00 kV, WD 11.4 mm) showing elongated fibril-like structures alongside residual droplets.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-storage-modulus.png",
                caption:
                  "Storage modulus (G') vs. angular frequency (ω) at 200 °C comparing neat PP, undrawn, and drawn composites.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-complex-viscosity.png",
                caption:
                  "Complex viscosity (η*) vs. angular frequency (ω) at 200 °C showing enhanced low-frequency melt elasticity in the drawn composite.",
                kind: "plot",
              },
            ],
            team:
              "Samet Gökberk Gök, Selim Özbek, Sudenaz Karadeniz (with Atahan Mert Akman, Cemre Haccacoğlu, Şevval Çapak on the EELISA competition team)",
            guidance: "Prof. Dr. Mohammedreza Nofar (İTÜ Metallurgical & Materials Eng.)",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "Induction Heat Treatment and Grit Blasting of EBM Ti-6Al-4V",
          domain: "Aerospace Materials",
          summary:
            "Reducing surface roughness (Ra, Rz) of Electron Beam Melting (EBM) Ti-6Al-4V parts by exploiting the brittleness of a short-term induction-formed alpha-case layer so it fractures cleanly during grit blasting.",
          metrics: [
            { label: "Process", value: "EBM · 800 °C induction" },
            { label: "Status", value: "TÜBİTAK 2209-A (12 mo)" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Research Proposal · 12 Months",
            title:
              "Effect of Grit Blasting after Induction Heat Treatment on the Surface Roughness of Additively Manufactured Ti-6Al-4V",
            problem:
              "As-built EBM Ti-6Al-4V components exhibit high surface roughness and near-surface defects that limit fatigue life. Thermal exposure in air creates a hard, brittle, oxygen-rich alpha-case layer normally treated solely as an undesirable defect.",
            method:
              "Twenty Z-oriented specimens from a single EBM build (same powder batch) are balanced across four groups (n = 5 each) by build-plate location, baseline Ra/Rz, and Micro-CT porosity: untreated reference (R) and 800 °C air induction heating (≥ 10 °C/s, below ~975 °C β-transus) for 30 s (İ1), 120 s (İ2), and 300 s (İ3). All 20 specimens undergo identical Al2O3 (180 mesh) grit blasting at 3 bar, 45° impact angle for 60 s with rotation, followed by ethanol ultrasonic cleaning.",
            result:
              "The core hypothesis is that the brittle alpha-case layer will fracture and detach during grit blasting, lowering mean post-blasting Ra significantly compared to grit blasting alone (p < 0.05 via one-way ANOVA + Dunnett post-hoc). Cross-section metallography, Vickers microhardness depth profiles, and selective SEM quantify alpha-case removal and surface integrity, laying experimental groundwork for future fatigue studies.",
            specs: [
              { label: "Specimens", value: "20 Z-axis EBM (4 × n = 5)" },
              { label: "Induction", value: "800 °C · 30 / 120 / 300 s" },
              { label: "Grit Blasting", value: "Al2O3 180 mesh · 3 bar · 45° · 60 s" },
              { label: "Duration & Budget", value: "12 months · 12,000 TL" },
            ],
            parameters: [
              {
                label: "Group R (Reference)",
                value: "n = 5 · No induction + Grit blasting",
                note: "Baseline roughness reduction via blasting alone",
              },
              {
                label: "Group İ1",
                value: "n = 5 · 800 °C induction (30 s) + Blasting",
                note: "Short hold · minimal alpha-case formation",
              },
              {
                label: "Group İ2",
                value: "n = 5 · 800 °C induction (120 s) + Blasting",
                note: "Intermediate hold · balanced brittle layer thickness",
              },
              {
                label: "Group İ3",
                value: "n = 5 · 800 °C induction (300 s) + Blasting",
                note: "Extended hold · deeper oxygen diffusion check",
              },
              {
                label: "Blasting Protocol",
                value: "Angular Al2O3 (180 mesh), 3 bar, 45°, 60 s",
                note: "Continuous rotation + ethanol ultrasonic cleaning",
              },
              {
                label: "Statistical Criterion",
                value: "One-way ANOVA + Dunnett vs. R (p < 0.05)",
                note: "Mean of ≥ 3 profilometry traces per specimen (n = 5/group)",
              },
            ],
            characterization: [
              "Micro-CT Porosity (20)",
              "Profilometry Ra & Rz",
              "Pyrometer Temp-Time Logs",
              "Optical Metallography",
              "Vickers Microhardness Depth Profile",
              "Selective SEM Surface Imaging",
            ],
            workPackages: [
              {
                code: "WP1",
                title: "Fabrication & Baseline Measurements",
                period: "Months 1–3",
                weight: "20%",
                deliverable:
                  "Single-build Z-oriented EBM fabrication of 20 specimens, coding, baseline Micro-CT porosity and Ra/Rz records.",
              },
              {
                code: "WP2",
                title: "Induction Heat Treatment & Microstructure",
                period: "Months 3–6",
                weight: "30%",
                deliverable:
                  "800 °C induction cycles (30/120/300 s) on 15 specimens, post-induction Ra/Rz, and cross-section alpha-case + microhardness on 1 allowance per İ group.",
              },
              {
                code: "WP3",
                title: "Grit Blasting & Surface Roughness",
                period: "Months 6–9",
                weight: "25%",
                deliverable:
                  "Identical Al2O3 blasting + ethanol ultrasonic cleaning on all 20 specimens and post-blasting Ra/Rz measurement.",
              },
              {
                code: "WP4",
                title: "Final Characterization & Statistical Analysis",
                period: "Months 9–12",
                weight: "25%",
                deliverable:
                  "Cross-section and microhardness depth profiles across all 4 groups, optical/SEM surface checks, ANOVA/Dunnett comparison, and conference paper.",
              },
            ],
            team:
              "Muhammed Talha Yumuk, Arman Can, Samet Gökberk Gök, Umut Öztürk, Ece Doğan",
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "apricot-hard-carbon",
          code: "MAT-03",
          title: "N/P-Doped Hard Carbon Anodes from Apricot Kernel Shells",
          domain: "Energy Materials",
          summary:
            "Synthesizing nitrogen- and phosphorus-co-doped hard carbon anodes for sodium-ion batteries from apricot kernel shells across a full 3 × 3 factorial matrix of doping ratio and carbonization temperature.",
          metrics: [
            { label: "Matrix", value: "12 runs · 48 CR2032 cells" },
            { label: "Status", value: "TÜBİTAK 2209-A (9 mo)" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Research Proposal · 9 Months",
            title:
              "Effect of Nitrogen and Phosphorus Doping Ratio and Final Carbonization Temperature on Hard Carbon Anodes Synthesized from Apricot Kernel Shells",
            problem:
              "The sodium-storage performance of biomass-derived hard carbon depends strongly on heteroatom doping and final carbonization temperature, which interact: higher temperatures improve carbon layer ordering but can volatilize surface N/P groups, while excess doping increases irreversible first-cycle capacity loss. Studying these factors separately obscures the true optimum.",
            method:
              "Dried, sieved (63–150 µm) apricot kernel shells (10.00 g/run) are impregnated with urea (N) and 50% phytic acid solution (P, 1:1 pure mass ratio) at 10, 20, and 30 wt% total doping, pre-carbonized at 600 °C under N2 (2 °C/min, 1 h), washed in 1.0 M HCl (12 h), and finally carbonized for 3 h at 1100, 1200, or 1300 °C (9 doped runs + 3 undoped controls = 12 runs). Electrodes (80:10:10 HC:C:Na-CMC, 1.5 ± 0.3 mg/cm²) are assembled into 48 CR2032 half-cells (1 M NaPF6 in EC:DEC + 5% FEC) for formation, 150-cycle stability at 100 mA/g, rate testing (20–1000 mA/g), CV, and EIS.",
            result:
              "Two-way ANOVA across the 9 doped runs plus temperature-matched controls identifies the optimal doping ratio and carbonization temperature pair by jointly optimizing 50th-cycle reversible capacity (100 mA/g), initial Coulombic efficiency (ICE), rate capability, and 150-cycle retention, while valorizing agricultural waste as a domestic sodium-ion battery anode precursor.",
            specs: [
              { label: "Experimental Matrix", value: "9 Doped + 3 Control = 12 Runs" },
              { label: "Doping & Temp", value: "10–30 wt% · 1100–1300 °C" },
              { label: "Electrochemical Tests", value: "48 CR2032 Na Half-Cells" },
              { label: "Duration & Budget", value: "9 months · 12,000 TL" },
            ],
            parameters: [
              {
                label: "Control Series (K)",
                value: "K-1100, K-1200, K-1300",
                note: "10.00 g dry shell (63–150 µm), 0% dopant",
              },
              {
                label: "10 wt% Doped (N10)",
                value: "N10-1100, N10-1200, N10-1300",
                note: "0.50 g urea + 1.00 g 50% phytic acid solution",
              },
              {
                label: "20 wt% Doped (N20)",
                value: "N20-1100, N20-1200, N20-1300",
                note: "1.00 g urea + 2.00 g 50% phytic acid solution",
              },
              {
                label: "30 wt% Doped (N30)",
                value: "N30-1100, N30-1200, N30-1300",
                note: "1.50 g urea + 3.00 g 50% phytic acid solution",
              },
              {
                label: "Thermal & Wash Route",
                value: "600 °C (1 h) → 1.0 M HCl (12 h) → 1100–1300 °C (3 h)",
                note: "N2 atmosphere (100 mL/min), 2 °C/min ramp",
              },
              {
                label: "Half-Cell Protocol",
                value: "0.01–3.0 V vs. Na+/Na · 150 cycles @ 100 mA/g",
                note: "3 formation cycles @ 20 mA/g; rate 20–1000 mA/g; CV & EIS",
              },
            ],
            characterization: [
              "XRD (12 runs)",
              "Raman D/G Bands (12 runs)",
              "SEM Morphology (12 runs)",
              "XPS Surface N/P (5 runs)",
              "BET N2 Porosity (3 runs)",
              "CR2032 Cycling, Rate, CV & EIS",
            ],
            workPackages: [
              {
                code: "WP1",
                title: "Recipe Standardization & Furnace Verification",
                period: "Month 1",
                weight: "15%",
                deliverable:
                  "Standardized impregnation recipes for all 4 series and verified 1300 °C N2 furnace profile.",
              },
              {
                code: "WP2",
                title: "Synthesis of 12 Hard Carbon Runs",
                period: "Months 2–3",
                weight: "25%",
                deliverable:
                  "Completion of 12 pre-carbonizations, HCl washes, and final carbonizations with full temperature-time logs.",
              },
              {
                code: "WP3",
                title: "Structural & Surface Characterization",
                period: "Months 4–5",
                weight: "20%",
                deliverable:
                  "XRD, Raman, and SEM across all 12 runs; XPS (5 runs) and BET porosity (3 runs) comparisons.",
              },
              {
                code: "WP4",
                title: "Anode Electrode Fabrication",
                period: "Month 6",
                weight: "15%",
                deliverable:
                  "Uniform 80:10:10 electrodes on Cu foil (1.5 ± 0.3 mg/cm²) across all 12 synthesized carbons.",
              },
              {
                code: "WP5",
                title: "Electrochemical Testing & Statistical Synthesis",
                period: "Months 7–9",
                weight: "25%",
                deliverable:
                  "48 CR2032 cell tests (capacity, ICE, rate, 150-cycle retention), 2-way ANOVA, and optimal synthesis selection.",
              },
            ],
          },
        },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "The People Behind ITU MATRIX",
      subtitle:
        "Our 2026–2027 executive board, audit committee and team members.",
      advisorLabel: "Team Advisor",
      boardLabel: "Executive Board",
      auditLabel: "Audit Committee",
      membersLabel: "Team Members",
      roles: {
        captain: "Captain",
        viceCaptain: "Vice Captain",
        sustainableLead: "Sustainable Materials Lead",
        aerospaceLead: "Aerospace Materials Lead",
        energyLead: "Energy Materials Lead",
        sponsorshipLead: "Sponsorship & Industry Relations Lead",
        prLead: "PR Lead",
        secretary: "General Secretary",
        clerk: "Recording Secretary",
        treasurer: "Treasurer",
        boardSubstitute: "Substitute Board Member",
        auditChair: "Audit Committee Chair",
        auditMember: "Audit Committee Member",
        auditSubstitute: "Substitute Audit Member",
      },
    },
    footer: {
      eyebrow: "Academic Affiliation",
      title: "ITU MATRIX",
      description:
        "İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı — a non-profit student research team founded in October 2025 within Istanbul Technical University, Ayazağa Campus, Maslak, Istanbul.",
      brandLine: "ITU MATRIX — Materials R&D and Innovative Solutions Team",
      campus: "Ayazağa Campus, Maslak, Istanbul",
    },
  },
  tr: {
    nav: {
      subtitle: "Malzeme Ar-Ge Takımı",
      overview: "Genel Bakış",
      about: "Hakkımızda",
      research: "Araştırma",
      team: "Ekip",
      partners: "Bağlılık",
      toggleMenu: "Gezinme menüsünü aç/kapat",
      switchToLight: "Açık temaya geç",
      switchToDark: "Koyu temaya geç",
    },
    hero: {
      eyebrow: "İTÜ · Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı",
      headline: "Atomik Kafesten Yapısal Performansa Malzeme Mühendisliği",
      subcopy:
        "Ekim 2025'te kurulan İTÜ MATRIX, İstanbul Teknik Üniversitesi Kimya-Metalurji Fakültesi bünyesinde havacılık, enerji, sürdürülebilirlik ve multifonksiyonel malzemeler alanlarında Ar-Ge projeleri yürüten bir öğrenci araştırma takımıdır.",
      ctaResearch: "Araştırmaları İncele",
      ctaTeam: "Ekibi Tanı",
      loadingUnitCell: "Birim Hücre Yükleniyor",
      resetCamera: "3B kafes kamerasını sıfırla",
      pauseRotation: "Kafes dönüşünü duraklat",
      resumeRotation: "Kafes dönüşünü sürdür",
    },
    about: {
      eyebrow: "Hakkımızda",
      title: "Ekim 2025'te kurulan bir malzeme Ar-Ge takımı",
      intro:
        "İTÜ MATRIX (İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı), farklı disiplinlerden öğrencileri malzeme bilimi ve teknolojileri etrafında bir araya getiren, Prof. Dr. Murat Baydoğan danışmanlığında çalışan bir proje takımıdır.",
      facts: [
        { label: "Kuruluş", value: "Ekim 2025" },
        { label: "Fakülte", value: "Kimya-Metalurji" },
        { label: "Danışman", value: "Prof. Dr. Murat Baydoğan" },
        { label: "Atölye", value: "Kimya-Metalurji Laboratuvarları" },
      ],
      missionLabel: "Misyonumuz",
      mission:
        "Malzeme bilimi ve teknolojileri alanındaki güncel gelişmeleri ve ulusal öncelikli araştırma konularını yakından takip ederek; farklı disiplinlerden öğrencilerin bakış açılarını bir araya getirerek, nitelikli projelerin geliştirilmesi ve hayata geçirilmesi yönünde girişimlerde bulunmayı amaçlamaktayız.",
      visionLabel: "Vizyonumuz",
      vision:
        "Güncel malzeme bilimi ve teknoloji alanında yürüttüğümüz çalışmalar ile takımımızın ve okulumuzun adını ulusal ve uluslararası alanda sesini duyurarak en iyi şekilde temsil etmektir.",
      areasLabel: "Çalışma Alanlarımız",
      areas: [
        {
          id: "aerospace",
          name: "Havacılık ve Uzay Malzemeleri",
          scope: "Eklemeli imalat, titanyum alaşımları, yüzey işlemleri",
        },
        {
          id: "energy",
          name: "Enerji Malzemeleri",
          scope: "Biyokütleden sert karbon, enerji depolama",
        },
        {
          id: "sustainable",
          name: "Sürdürülebilir Malzemeler",
          scope: "Geri dönüştürülmüş polimerler ve kompozitler",
        },
        {
          id: "multifunctional",
          name: "Multifonksiyonel Malzemeler",
          scope: "Birden fazla işlevi bir arada sunan ileri malzemeler",
        },
      ],
    },
    research: {
      eyebrow: "Araştırma Projeleri",
      title: "Geri Dönüştürülmüş Kompozitlerden Titanyuma ve Enerji Depolamaya",
      subtitle:
        "Takımımızın yürüttüğü ve başvurusunu yaptığı üç projenin özeti.",
      detailCta: "Detaylar",
      labels: {
        problem: "Problem",
        method: "Yöntem",
        result: "Sonuç / Hedef",
        parameters: "Deney Matrisi ve Temel Veriler",
        characterization: "Karakterizasyon ve Testler",
        workPackages: "İş Paketleri ve Akış",
        figures: "Laboratuvar Görselleri ve Grafikler",
        team: "Proje Ekibi",
        guidance: "Akademik Danışman",
        close: "Kapat",
        backToResearch: "Tüm Araştırma Projeleri",
        otherProjects: "Diğer Projeler",
      },
      projects: [
        {
          id: "eelisa-rpet-pp",
          code: "MAT-01",
          title: "Nanokil Takviyeli rPET/PP Mikrofibriler Kompozitler",
          domain: "Sürdürülebilir Malzemeler",
          summary:
            "Geri dönüştürülmüş PET'i, PP matris içinde çekmeyle oluşan mikrofibriller sayesinde takviye fazına dönüştüren proje. İTÜ BAP 48501 (EELISA) destekli çalışmada çekilmiş kompozit yaklaşık 83–84 MPa dayanıma ulaştı ve 4. EELISA Bilimsel Öğrenci Yarışması'nda (Madrid) Special Award kazandı.",
          metrics: [
            { label: "Ödül", value: "EELISA Special Award" },
            { label: "Destek", value: "İTÜ BAP No: 48501" },
          ],
          accent: "cyan",
          detail: {
            badge: "MAT-01 · İTÜ BAP Proje No: 48501 · EELISA Topluluklar",
            title:
              "Nanokil Takviyeli rPET/PP Mikrofibriler Kompozitlerin Üretimi ve Performansının Değerlendirilmesi",
            problem:
              "Tekrarlanan mekanik geri dönüşüm PET'te zincir kırılmasına yol açarak molekül ağırlığını, içsel viskoziteyi ve mekanik performansı düşürür. Polar rPET ile apolar PP termodinamik olarak karışmaz olduğundan geleneksel harmanlarda iri damlacık yapısı ve zayıf arayüzey gerilme aktarımı görülür.",
            method:
              "Ön tarama (%0,5–5) sonucu seçilen kütlece %99 rPET / %1 Cloisite® 30B nanokil ana karışımı 16 mm, 30:1 L/D çift vidalı ekstrüderde (60/200/230/260/260/260 °C) hazırlandı ve %80 PP ile harmanlandı (~%80 PP, %19,8 rPET, %0,2 C30B). Soğuk çekilmiş (drawn) ve çekilmemiş (undrawn) numuneler DSC, TGA, çekme testi (4 numune/grup, 5 mm/dk), SEM (10.000x, 10 kV) ve eriyik reolojisi (200 °C, 0,1–628 rad/s) ile karşılaştırıldı.",
            result:
              "85,77 °C'lik erime sıcaklığı farkı (PP Tm ~162,76 °C, rPET Tm ~248,53 °C), 200 °C sıcak preste mikrofibrillerin korunmasını sağladı. Soğuk çekme maksimum çekme gerilmesini ~83–84 MPa'ya çıkardı (çekilmemiş: ~78–79 MPa); SEM'de yönlenmiş fibril benzeri yapılar (kısmi damlacık kalıntılarıyla birlikte) gözlendi ve depolama modülü (G') ile kompleks viskozite (η*) özellikle düşük frekanslarda belirgin biçimde arttı.",
            specs: [
              { label: "Proje No", value: "İTÜ BAP 48501" },
              { label: "Son Bileşim", value: "%80 PP / %19,8 rPET / %0,2 C30B" },
              { label: "Maks. Çekme Gerilmesi", value: "~83–84 MPa (Çekilmiş)" },
              { label: "Erime Penceresi (ΔTm)", value: "85,77 °C" },
            ],
            parameters: [
              {
                label: "Ana Karışım (1. Aşama)",
                value: "%99 rPET + %1 Cloisite® 30B",
                note: "198 g rPET (120 °C gece boyu kurutma) + 2 g C30B (120 °C, 2 sa)",
              },
              {
                label: "Kompozit Harman (2. Aşama)",
                value: "%80 PP + %20 Ana Karışım",
                note: "16 mm, 30:1 L/D çift vidalı ekstrüder · 60/200/230/260/260/260 °C",
              },
              {
                label: "DSC Termal Pencere",
                value: "PP Tm 162,76 °C · rPET Tm 248,53 °C",
                note: "ΔTm = 85,77 °C; ΔHm: 101,23 J/g (PP), 49,32 J/g (rPET)",
              },
              {
                label: "TGA Termal Kararlılık",
                value: "rPET T5% 409,63 °C · PP T5% 421,97 °C",
                note: "Tmax: 442,55 °C (rPET, %11,32 kalıntı), 460,94 °C (PP, ~%0 kalıntı)",
              },
              {
                label: "Çekme Performansı",
                value: "Çekilmiş ~83–84 MPa / Çekilmemiş ~78–79 MPa",
                note: "Enjeksiyon numuneleri (Ø 3,8 mm, 45 mm ölçü boyu, 5 mm/dk, n = 4)",
              },
              {
                label: "Eriyik Reolojisi (200 °C)",
                value: "Çekilmiş > Çekilmemiş > Saf PP (G' ve η*)",
                note: "%5 deformasyon frekans taraması (0,1–628 rad/s); düşük ω'da belirgin artış",
              },
            ],
            characterization: [
              "DSC (2. Isıtma)",
              "TGA (25–1000 °C)",
              "Çekme Testi (5 mm/dk)",
              "SEM (10.000x · 10 kV)",
              "Eriyik Reolojisi (200 °C)",
              "Sıcak Pres (200 °C · 7 dk)",
            ],
            figures: [
              {
                src: "/projects/eelisa-rpet-pp/stress-strain.png",
                caption:
                  "Çekilmiş (~83–84 MPa) ve çekilmemiş (~78–79 MPa) %80 PP + %20 (rPET + %1 C30B) kompozitlerinin gerilme-birim şekil değiştirme eğrileri.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-undrawn.png",
                caption:
                  "Çekilmemiş rPET/PP/nanokil kompozitinin SEM görüntüsü (10.000x, 10,00 kV, WD 13,6 mm): baskın damlacık yapılı rPET fazları.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-drawn.png",
                caption:
                  "Soğuk çekilmiş rPET/PP/nanokil kompozitinin SEM görüntüsü (10.000x, 10,00 kV, WD 11,4 mm): yönlenmiş fibril benzeri yapılar ve kısmi damlacık kalıntıları.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-storage-modulus.png",
                caption:
                  "200 °C'de saf PP, çekilmemiş ve çekilmiş kompozitler için depolama modülü (G') - açısal frekans (ω) karşılaştırması.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-complex-viscosity.png",
                caption:
                  "200 °C'de kompleks viskozite (η*) - açısal frekans (ω) grafiği: çekilmiş kompozitte düşük frekans eriyik elastisitesi artışı.",
                kind: "plot",
              },
            ],
            team:
              "Samet Gökberk Gök, Selim Özbek, Sudenaz Karadeniz (EELISA yarışma ekibi: Atahan Mert Akman, Cemre Haccacoğlu, Şevval Çapak)",
            guidance: "Prof. Dr. Mohammedreza Nofar (İTÜ Metalurji ve Malzeme Müh.)",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "EBM Ti-6Al-4V'de İndüksiyon Isıl İşlemi ve Kumlama",
          domain: "Havacılık ve Uzay Malzemeleri",
          summary:
            "Elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçalarda yüzey pürüzlülüğünü (Ra, Rz) azaltmak için kısa süreli indüksiyonla oluşan gevrek alfa tabakasının kumlama sırasında kırılıp uzaklaştırılması.",
          metrics: [
            { label: "Yöntem", value: "EBM · 800 °C indüksiyon" },
            { label: "Durum", value: "TÜBİTAK 2209-A (12 ay)" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Araştırma Önerisi · 12 Ay",
            title:
              "Eklemeli İmalat ile Üretilen Ti-6Al-4V Alaşımında İndüksiyon Isıl İşlemi Sonrası Basınçlı Kumlamanın Yüzey Pürüzlülüğüne Etkisi",
            problem:
              "EBM ile üretilen Ti-6Al-4V parçalarda yüksek yüzey pürüzlülüğü ve yüzeye yakın iç kusurlar yorulma ömrünü sınırlar. Havada yapılan ısıl işlemde oluşan oksijence zengin, sert ve kırılgan alfa tabakası (alpha-case) ise genellikle yalnızca zararlı bir kusur olarak görülür.",
            method:
              "Tek EBM baskısında Z doğrultusunda üretilen 20 numune; tabla konumu, başlangıç Ra/Rz ve Mikro-CT gözenekliliğine göre dört dengeli gruba (n = 5) ayrılır: indüksiyonsuz referans (R) ve 800 °C'de (≥ 10 °C/s, ~975 °C β-dönüşüm altı) 30 s (İ1), 120 s (İ2) ve 300 s (İ3) indüksiyon koşulları. Tüm numuneler 180 mesh Al2O3 ile 3 bar basınçta, 45° açıyla 60 s döndürülerek kumlanır ve etanolde ultrasonik temizlenir.",
            result:
              "Projenin özgün hipotezi, gevrek alfa tabakasının kumlamada kırılıp uzaklaşarak ortalama Ra değerini yalnızca kumlanan referansa göre istatistiksel olarak anlamlı biçimde azaltmasıdır (tek yönlü ANOVA + Dunnett, p < 0,05). Kesit metalografisi, Vickers mikrosertlik derinlik profilleri ve seçici SEM ile alfa tabakası giderimi doğrulanarak sonraki yorulma çalışmalarına temel oluşturulacaktır.",
            specs: [
              { label: "Numune Sayısı", value: "20 Z-ekseni EBM (4 × n = 5)" },
              { label: "İndüksiyon", value: "800 °C · 30 / 120 / 300 s" },
              { label: "Kumlama", value: "Al2O3 180 mesh · 3 bar · 45° · 60 s" },
              { label: "Süre ve Bütçe", value: "12 ay · 12.000 TL" },
            ],
            parameters: [
              {
                label: "Grup R (Referans)",
                value: "n = 5 · İndüksiyonsuz + Kumlama",
                note: "Yalnızca kumlama ile elde edilen pürüzlülük azalması",
              },
              {
                label: "Grup İ1",
                value: "n = 5 · 800 °C indüksiyon (30 s) + Kumlama",
                note: "Kısa bekleme · ince alfa tabakası oluşumu",
              },
              {
                label: "Grup İ2",
                value: "n = 5 · 800 °C indüksiyon (120 s) + Kumlama",
                note: "Orta bekleme · dengeli gevrek tabaka kalınlığı",
              },
              {
                label: "Grup İ3",
                value: "n = 5 · 800 °C indüksiyon (300 s) + Kumlama",
                note: "Uzun bekleme · derin oksijen difüzyonu kontrolü",
              },
              {
                label: "Kumlama Parametreleri",
                value: "Köşeli Al2O3 (180 mesh), 3 bar, 45°, 60 s",
                note: "Döndürerek kumlama + etanolde ultrasonik temizlik",
              },
              {
                label: "İstatistiksel Ölçüt",
                value: "Tek yönlü ANOVA + Dunnett (p < 0,05)",
                note: "Numune başına ≥ 3 profilometre izi ortalaması (n = 5/grup)",
              },
            ],
            characterization: [
              "Mikro-CT Gözeneklilik (20)",
              "Profilometre Ra ve Rz",
              "Pirometre Sıcaklık-Zaman Kaydı",
              "Optik Metalografi",
              "Vickers Mikrosertlik Derinlik Profili",
              "Seçici SEM Yüzey İncelemesi",
            ],
            workPackages: [
              {
                code: "İP1",
                title: "Üretim ve Başlangıç Ölçümleri",
                period: "1–3. Aylar",
                weight: "%20",
                deliverable:
                  "Tek baskıda Z doğrultulu 20 EBM numunesinin üretimi, kodlanması, başlangıç Mikro-CT ve Ra/Rz kayıtları.",
              },
              {
                code: "İP2",
                title: "İndüksiyon Isıl İşlemi ve Mikroyapı İncelemesi",
                period: "3–6. Aylar",
                weight: "%30",
                deliverable:
                  "15 numunede 800 °C indüksiyon (30/120/300 s), işlem sonrası Ra/Rz ve her İ grubundan 1 inceleme payında kesit/mikrosertlik ölçümü.",
              },
              {
                code: "İP3",
                title: "Basınçlı Kumlama ve Yüzey Ölçümleri",
                period: "6–9. Aylar",
                weight: "%25",
                deliverable:
                  "20 numunenin tamamında aynı parametrelerle Al2O3 kumlama, etanol ultrasonik temizlik ve kumlama sonrası Ra/Rz ölçümü.",
              },
              {
                code: "İP4",
                title: "Son Karakterizasyon, İstatistik ve Raporlama",
                period: "9–12. Aylar",
                weight: "%25",
                deliverable:
                  "4 grubun tamamında kesit ve mikrosertlik profilleri, optik/SEM yüzey incelemeleri, ANOVA/Dunnett analizi ve bildiri çıktısı.",
              },
            ],
            team:
              "Muhammed Talha Yumuk, Arman Can, Samet Gökberk Gök, Umut Öztürk, Ece Doğan",
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "apricot-hard-carbon",
          code: "MAT-03",
          title: "Kayısı Çekirdeği Kabuğundan N/P Katkılı Sert Karbon Anot",
          domain: "Enerji Malzemeleri",
          summary:
            "Tarımsal bir yan ürün olan kayısı çekirdeği kabuğundan sodyum iyon pilleri için azot ve fosfor katkılı sert karbon anot üretimi; katkılama oranı ve karbonizasyon sıcaklığının 3 × 3 faktöriyel matriste birlikte incelenmesi.",
          metrics: [
            { label: "Matris", value: "12 deney · 48 CR2032 hücre" },
            { label: "Durum", value: "TÜBİTAK 2209-A (9 ay)" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Araştırma Önerisi · 9 Ay",
            title:
              "Kayısı Çekirdeği Kabuğundan Sert Karbon Anot Sentezinde Azot ve Fosfor Katkılama Oranı ile Son Karbonizasyon Sıcaklığının Etkisi",
            problem:
              "Biyokütleden üretilen sert karbonun sodyum depolama performansı, heteroatom katkılama ve son karbonizasyon sıcaklığının etkileşimine bağlıdır: yüksek sıcaklık karbon tabaka düzenini artırırken yüzeydeki N/P gruplarını uçurabilir; aşırı katkılama ise ilk çevrimde geri dönüşümsüz kapasite kaybını artırır. İki parametrenin ayrı incelenmesi gerçek optimumu gizler.",
            method:
              "Yıkanıp 63–150 µm elenen 10,00 g kuru kayısı çekirdeği kabuğu, üre (N) ve %50'lik fitik asit çözeltisiyle (P, saf kütlece 1:1) toplam %10, %20 ve %30 oranlarında emdirilir; N2 altında 600 °C ön karbonizasyon (2 °C/dk, 1 sa), 1,0 M HCl ile 12 saat asit saflaştırma ve 1100, 1200 veya 1300 °C'de 3 saat son karbonizasyon uygulanır (9 katkılı + 3 kontrol = 12 deney). Hazırlanan 80:10:10 (HC:C:Na-CMC, 1,5 ± 0,3 mg/cm²) elektrotlar 48 adet CR2032 yarım hücrede (1 M NaPF6 EC:DEC + %5 FEC) 150 çevrim, hız performansı (20–1000 mA/g), CV ve EIS ile test edilir.",
            result:
              "9 katkılı deneyde iki yönlü ANOVA ve sıcaklık eşli kontrol karşılaştırmalarıyla 50. çevrim tersinir kapasite (100 mA/g), ilk çevrim Coulomb verimi (ICE), hız performansı ve 150 çevrim kararlılığını birlikte eniyileyen sentez koşulu belirlenecek; kayısı çekirdeği kabuğu yerli sodyum iyon pil anot hammaddesi olarak değerlendirilecektir.",
            specs: [
              { label: "Deney Matrisi", value: "9 Katkılı + 3 Kontrol = 12 Deney" },
              { label: "Katkı ve Sıcaklık", value: "%10–30 · 1100–1300 °C" },
              { label: "Elektrokimyasal Test", value: "48 CR2032 Na Yarım Hücre" },
              { label: "Süre ve Bütçe", value: "9 ay · 12.000 TL" },
            ],
            parameters: [
              {
                label: "Kontrol Serisi (K)",
                value: "K-1100, K-1200, K-1300",
                note: "10,00 g kuru kabuk (63–150 µm), %0 katkı",
              },
              {
                label: "%10 Katkılı (N10)",
                value: "N10-1100, N10-1200, N10-1300",
                note: "0,50 g üre + 1,00 g %50 fitik asit çözeltisi",
              },
              {
                label: "%20 Katkılı (N20)",
                value: "N20-1100, N20-1200, N20-1300",
                note: "1,00 g üre + 2,00 g %50 fitik asit çözeltisi",
              },
              {
                label: "%30 Katkılı (N30)",
                value: "N30-1100, N30-1200, N30-1300",
                note: "1,50 g üre + 3,00 g %50 fitik asit çözeltisi",
              },
              {
                label: "Isıl İşlem ve Yıkama",
                value: "600 °C (1 sa) → 1,0 M HCl (12 sa) → 1100–1300 °C (3 sa)",
                note: "N2 atmosferi (100 mL/dk), 2 °C/dk ısıtma hızı",
              },
              {
                label: "Yarım Hücre Protokolü",
                value: "0,01–3,0 V (Na+/Na) · 150 çevrim @ 100 mA/g",
                note: "3 formasyon çevrimi @ 20 mA/g; hız 20–1000 mA/g; CV ve EIS",
              },
            ],
            characterization: [
              "XRD (12 deney)",
              "Raman D/G Bantları (12 deney)",
              "SEM Morfoloji (12 deney)",
              "XPS Yüzey N/P (5 deney)",
              "BET N2 Gözeneklilik (3 deney)",
              "CR2032 Çevrim, Hız, CV ve EIS",
            ],
            workPackages: [
              {
                code: "İP1",
                title: "Reçete Standardizasyonu ve Fırın Doğrulaması",
                period: "1. Ay",
                weight: "%15",
                deliverable:
                  "4 seri için ortak emdirme reçetelerinin doğrulanması ve aynı fırında kontrollü 1300 °C N2 programının teyidi.",
              },
              {
                code: "İP2",
                title: "12 Deney Koşulunun Sentezi",
                period: "2–3. Aylar",
                weight: "%25",
                deliverable:
                  "12 ön karbonizasyon, asit saflaştırma ve son karbonizasyon işleminin gerçek sıcaklık-zaman kayıtlarıyla tamamlanması.",
              },
              {
                code: "İP3",
                title: "Yapısal ve Yüzey Karakterizasyonu",
                period: "4–5. Aylar",
                weight: "%20",
                deliverable:
                  "12 numunede XRD, Raman, SEM ile seçili 5 numunede XPS ve 3 numunede BET gözeneklilik karşılaştırmaları.",
              },
              {
                code: "İP4",
                title: "Anot Elektrot Hazırlama",
                period: "6. Ay",
                weight: "%15",
                deliverable:
                  "12 karbonun tamamı için 80:10:10 bileşiminde ve 1,5 ± 0,3 mg/cm² aktif kütle yüklemeli bakır folyo elektrotlar.",
              },
              {
                code: "İP5",
                title: "Elektrokimyasal Testler ve İstatistiksel Değerlendirme",
                period: "7–9. Aylar",
                weight: "%25",
                deliverable:
                  "48 CR2032 hücre testi (kapasite, ICE, hız, 150 çevrim kararlılığı), iki yönlü ANOVA ve optimum koşul seçimi.",
              },
            ],
          },
        },
      ],
    },
    team: {
      eyebrow: "Ekip",
      title: "İTÜ MATRIX Kadrosu",
      subtitle:
        "2026–2027 dönemi yönetim kurulu, denetleme kurulu ve takım üyelerimiz.",
      advisorLabel: "Takım Danışmanı",
      boardLabel: "Yönetim Kurulu",
      auditLabel: "Denetleme Kurulu",
      membersLabel: "Takım Üyeleri",
      roles: {
        captain: "Kaptan",
        viceCaptain: "Kaptan Yardımcısı",
        sustainableLead: "Sürdürülebilir Malzemeler Ekip Lideri",
        aerospaceLead: "Havacılık ve Uzay Malzemeleri Ekip Lideri",
        energyLead: "Enerji Malzemeleri Ekip Lideri",
        sponsorshipLead: "Sponsorluk ve Sanayi İlişkileri Ekip Lideri",
        prLead: "PR Ekip Lideri",
        secretary: "Genel Sekreter",
        clerk: "Yazman",
        treasurer: "Sayman",
        boardSubstitute: "Yedek Yönetim Kurulu Üyesi",
        auditChair: "Denetleme Kurulu Başkanı",
        auditMember: "Denetleme Kurulu Üyesi",
        auditSubstitute: "Yedek Denetleme Kurulu Üyesi",
      },
    },
    footer: {
      eyebrow: "Akademik Bağlılık",
      title: "İTÜ MATRIX",
      description:
        "İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı — Ekim 2025'te İstanbul Teknik Üniversitesi bünyesinde kurulan, kâr amacı gütmeyen öğrenci araştırma takımı. Ayazağa Yerleşkesi, Maslak, İstanbul.",
      brandLine: "İTÜ MATRIX — Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı",
      campus: "Ayazağa Yerleşkesi, Maslak, İstanbul",
    },
  },
};

export const PROJECT_SLUGS: string[] = TRANSLATIONS.en.research.projects.map(
  (project) => project.id
);

export function getProjectBySlug(
  lang: Lang,
  slug: string
): ResearchProject | undefined {
  return TRANSLATIONS[lang].research.projects.find(
    (project) => project.id === slug
  );
}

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
      result: string;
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
        "Founded in February 2026, ITU MATRIX is a student research team at Istanbul Technical University's Faculty of Chemical and Metallurgical Engineering, running R&D projects in aerospace, energy, sustainable and multifunctional materials.",
      ctaResearch: "Explore Research",
      ctaTeam: "Meet the Team",
      loadingUnitCell: "Loading Unit Cell",
      resetCamera: "Reset 3D lattice camera",
      pauseRotation: "Pause lattice rotation",
      resumeRotation: "Resume lattice rotation",
    },
    about: {
      eyebrow: "About Us",
      title: "A materials R&D team founded in February 2026",
      intro:
        "ITU MATRIX (İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı) brings students from different disciplines together around materials science and technology, under the academic advisory of Prof. Dr. Murat Baydoğan.",
      facts: [
        { label: "Founded", value: "February 2026" },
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
        result: "Outcome / Target",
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
            "Turning recycled PET into a reinforcing phase inside a PP matrix. Supported by İTÜ BAP Project No. 48501 (EELISA), the composite reached ~83–84 MPa and won the Special Award at the 4th EELISA Scientific Student Competition in Madrid.",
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
            result:
              "The drawn composite reached a maximum tensile stress of ~83–84 MPa versus ~78–79 MPa for the undrawn one. SEM images showed clearer aligned, fibril-like structures (with some residual droplets), and storage modulus (G') and complex viscosity (η*) increased, most visibly at low frequencies.",
            figures: [
              {
                src: "/projects/eelisa-rpet-pp/stress-strain.png",
                caption:
                  "Stress-strain curves of the drawn (~83–84 MPa) and undrawn (~78–79 MPa) composites.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-undrawn.png",
                caption:
                  "SEM micrograph of the undrawn composite showing dominant droplet-like rPET domains.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-drawn.png",
                caption:
                  "SEM micrograph of the drawn composite showing elongated fibril-like structures alongside residual droplets.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-storage-modulus.png",
                caption:
                  "Storage modulus (G') vs. angular frequency (ω) for neat PP, undrawn, and drawn composites.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-complex-viscosity.png",
                caption:
                  "Complex viscosity (η*) vs. angular frequency (ω) showing enhanced low-frequency melt elasticity in the drawn composite.",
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
            "Reducing the surface roughness of Ti-6Al-4V parts produced by Electron Beam Melting (EBM) for aerospace applications.",
          metrics: [
            { label: "Material", value: "Ti-6Al-4V" },
            { label: "Status", value: "TÜBİTAK 2209-A (12 mo)" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Research Proposal · 12 Months",
            title:
              "Effect of Grit Blasting after Induction Heat Treatment on the Surface Roughness of Additively Manufactured Ti-6Al-4V",
            problem:
              "As-built EBM Ti-6Al-4V components exhibit high surface roughness and near-surface defects that limit fatigue life.",
            result:
              "The project targets a significant reduction in the surface roughness of additively manufactured Ti-6Al-4V parts and aims to lay the groundwork for future fatigue studies.",
            team:
              "Arman Can, Umut Öztürk, Ahmet Burak Ünlü, Muhammed Talha Yumuk, Ece Doğan, Samet Gökberk Gök",
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "apricot-hard-carbon",
          code: "MAT-03",
          title: "N/P-Doped Hard Carbon Anodes from Apricot Kernel Shells",
          domain: "Energy Materials",
          summary:
            "Developing nitrogen- and phosphorus-doped hard carbon anodes for sodium-ion batteries from apricot kernel shells, an agricultural by-product.",
          metrics: [
            { label: "Feedstock", value: "Apricot kernel shells" },
            { label: "Status", value: "TÜBİTAK 2209-A (9 mo)" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Research Proposal · 9 Months",
            title:
              "Effect of Nitrogen and Phosphorus Doping Ratio and Final Carbonization Temperature on Hard Carbon Anodes Synthesized from Apricot Kernel Shells",
            problem:
              "The sodium-storage performance of biomass-derived hard carbon depends strongly on its structure and surface chemistry. Achieving high capacity while limiting irreversible first-cycle loss remains a key challenge.",
            result:
              "The project aims to develop an anode material that combines high reversible capacity, initial Coulombic efficiency, and cycling stability, while valorizing agricultural waste as a domestic sodium-ion battery precursor.",
            team:
              "Melikenur Ayan, Miray Orhan, Atahan Mert Akman, Samet Gökberk Gök, Ahmet Sungur Bedir",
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
        "İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı — a non-profit student research team founded in February 2026 within Istanbul Technical University, Ayazağa Campus, Maslak, Istanbul.",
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
        "Şubat 2026'da kurulan İTÜ MATRIX, İstanbul Teknik Üniversitesi Kimya-Metalurji Fakültesi bünyesinde havacılık, enerji, sürdürülebilirlik ve multifonksiyonel malzemeler alanlarında Ar-Ge projeleri yürüten bir öğrenci araştırma takımıdır.",
      ctaResearch: "Araştırmaları İncele",
      ctaTeam: "Ekibi Tanı",
      loadingUnitCell: "Birim Hücre Yükleniyor",
      resetCamera: "3B kafes kamerasını sıfırla",
      pauseRotation: "Kafes dönüşünü duraklat",
      resumeRotation: "Kafes dönüşünü sürdür",
    },
    about: {
      eyebrow: "Hakkımızda",
      title: "Şubat 2026'da kurulan bir malzeme Ar-Ge takımı",
      intro:
        "İTÜ MATRIX (İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı), farklı disiplinlerden öğrencileri malzeme bilimi ve teknolojileri etrafında bir araya getiren, Prof. Dr. Murat Baydoğan danışmanlığında çalışan bir proje takımıdır.",
      facts: [
        { label: "Kuruluş", value: "Şubat 2026" },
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
        result: "Sonuç / Hedef",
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
            "Geri dönüştürülmüş PET'i PP matris içinde takviye fazına dönüştüren proje. İTÜ BAP 48501 (EELISA) destekli çalışmada kompozit yaklaşık 83–84 MPa dayanıma ulaştı ve 4. EELISA Bilimsel Öğrenci Yarışması'nda (Madrid) Special Award kazandı.",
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
            result:
              "Çekilmiş kompozitte maksimum çekme gerilmesi ~83–84 MPa'ya ulaştı (çekilmemiş: ~78–79 MPa). SEM görüntülerinde yönlenmiş fibril benzeri yapılar (kısmi damlacık kalıntılarıyla birlikte) gözlendi; depolama modülü (G') ile kompleks viskozite (η*) özellikle düşük frekanslarda belirgin biçimde arttı.",
            figures: [
              {
                src: "/projects/eelisa-rpet-pp/stress-strain.png",
                caption:
                  "Çekilmiş (~83–84 MPa) ve çekilmemiş (~78–79 MPa) kompozitlerin gerilme-birim şekil değiştirme eğrileri.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-undrawn.png",
                caption:
                  "Çekilmemiş kompozitin SEM görüntüsü: baskın damlacık yapılı rPET fazları.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/sem-drawn.png",
                caption:
                  "Çekilmiş kompozitin SEM görüntüsü: yönlenmiş fibril benzeri yapılar ve kısmi damlacık kalıntıları.",
                kind: "sem",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-storage-modulus.png",
                caption:
                  "Saf PP, çekilmemiş ve çekilmiş kompozitler için depolama modülü (G') - açısal frekans (ω) karşılaştırması.",
                kind: "plot",
              },
              {
                src: "/projects/eelisa-rpet-pp/rheology-complex-viscosity.png",
                caption:
                  "Kompleks viskozite (η*) - açısal frekans (ω) grafiği: çekilmiş kompozitte düşük frekans eriyik elastisitesi artışı.",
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
            "Elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçaların yüzey pürüzlülüğünün havacılık uygulamaları için azaltılması.",
          metrics: [
            { label: "Malzeme", value: "Ti-6Al-4V" },
            { label: "Durum", value: "TÜBİTAK 2209-A (12 ay)" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Araştırma Önerisi · 12 Ay",
            title:
              "Eklemeli İmalat ile Üretilen Ti-6Al-4V Alaşımında İndüksiyon Isıl İşlemi Sonrası Basınçlı Kumlamanın Yüzey Pürüzlülüğüne Etkisi",
            problem:
              "EBM ile üretilen Ti-6Al-4V parçalarda yüksek yüzey pürüzlülüğü ve yüzeye yakın iç kusurlar yorulma ömrünü sınırlar.",
            result:
              "Eklemeli imalatla üretilen Ti-6Al-4V parçaların yüzey pürüzlülüğünde anlamlı bir azalma sağlanması ve sonraki yorulma çalışmalarına temel oluşturulması hedeflenmektedir.",
            team:
              "Arman Can, Umut Öztürk, Ahmet Burak Ünlü, Muhammed Talha Yumuk, Ece Doğan, Samet Gökberk Gök",
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "apricot-hard-carbon",
          code: "MAT-03",
          title: "Kayısı Çekirdeği Kabuğundan N/P Katkılı Sert Karbon Anot",
          domain: "Enerji Malzemeleri",
          summary:
            "Tarımsal bir yan ürün olan kayısı çekirdeği kabuğundan sodyum iyon pilleri için azot ve fosfor katkılı sert karbon anot geliştirilmesi.",
          metrics: [
            { label: "Hammadde", value: "Kayısı çekirdeği kabuğu" },
            { label: "Durum", value: "TÜBİTAK 2209-A (9 ay)" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Araştırma Önerisi · 9 Ay",
            title:
              "Kayısı Çekirdeği Kabuğundan Sert Karbon Anot Sentezinde Azot ve Fosfor Katkılama Oranı ile Son Karbonizasyon Sıcaklığının Etkisi",
            problem:
              "Biyokütleden üretilen sert karbonun sodyum depolama performansı, malzemenin yapısına ve yüzey kimyasına güçlü biçimde bağlıdır. İlk çevrimdeki geri dönüşümsüz kaybı sınırlarken yüksek kapasiteye ulaşmak temel zorluktur.",
            result:
              "Yüksek tersinir kapasite, ilk çevrim Coulomb verimi ve çevrim kararlılığını bir arada sunan bir anot malzemesi geliştirilmesi ve kayısı çekirdeği kabuğunun yerli sodyum iyon pil hammaddesi olarak değerlendirilmesi hedeflenmektedir.",
            team:
              "Melikenur Ayan, Miray Orhan, Atahan Mert Akman, Samet Gökberk Gök, Ahmet Sungur Bedir",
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
        "İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı — Şubat 2026'da İstanbul Teknik Üniversitesi bünyesinde kurulan, kâr amacı gütmeyen öğrenci araştırma takımı. Ayazağa Yerleşkesi, Maslak, İstanbul.",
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

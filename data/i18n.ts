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
            "Turning recycled PET into an in-situ reinforcing phase inside a PP matrix through drawing-induced microfibrillation. The drawn composite reached about 83–84 MPa and won the Special Award at the 4th EELISA Scientific Student Competition in Madrid.",
          metrics: [
            { label: "Award", value: "EELISA Special Award" },
            { label: "Funding", value: "İTÜ BAP LÖKAP-E" },
          ],
          accent: "cyan",
          detail: {
            badge: "MAT-01 · 4th EELISA Scientific Student Competition · Madrid",
            title:
              "Production and Performance Evaluation of Nanoclay-Reinforced rPET/PP Microfibrillar Composites",
            problem:
              "Repeated recycling lowers the molecular weight and mechanical performance of PET, and rPET and PP are immiscible, which leaves a weak interface in their blends.",
            method:
              "An rPET masterbatch with 1 wt% Cloisite® 30B nanoclay was blended with PP by twin-screw extrusion (about 80 wt% PP, 19.8 wt% rPET, 0.2 wt% nanoclay). Drawn and undrawn materials were compared by DSC, TGA, tensile testing, SEM and rheology.",
            result:
              "The drawn composite reached about 83–84 MPa versus 78–79 MPa undrawn, and toughness rose from 5.08 to 9.78 MPa. The project received the Special Award at the 4th EELISA Scientific Student Competition (Madrid, May 2026) with İTÜ BAP LÖKAP-E support.",
            team:
              "Samet Gökberk Gök, Atahan Mert Akman, Cemre Haccacoğlu, Şevval Çapak, Selim Özbek, Sudenaz Karadeniz",
            guidance: "Prof. Dr. M. Reza Nofar, Merve Güçlü & SGPL Team",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "Induction Heat Treatment and Grit Blasting of EBM Ti-6Al-4V",
          domain: "Aerospace Materials",
          summary:
            "Reducing the surface roughness of Ti-6Al-4V parts made by electron beam melting (EBM): a brittle alpha-case formed by short induction heating is meant to break away during grit blasting.",
          metrics: [
            { label: "Process", value: "EBM · 800 °C induction" },
            { label: "Status", value: "TÜBİTAK 2209-A proposal" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Research Proposal",
            title:
              "Effect of Grit Blasting after Induction Heat Treatment on the Surface Roughness of Additively Manufactured Ti-6Al-4V",
            problem:
              "Rough as-built surfaces and internal defects limit the fatigue life of EBM Ti-6Al-4V. Heat treatment in air forms a hard, brittle, oxygen-rich alpha-case that is usually treated as a defect to remove.",
            method:
              "Twenty specimens from a single build are split into four groups: an untreated reference and induction heating at 800 °C with 30, 120 and 300 s holds. All are grit blasted with the same parameters and examined by micro-CT, profilometry (Ra, Rz), metallography, microhardness and SEM.",
            result:
              "The original idea is to use the brittleness of the alpha-case: it is expected to fracture and come off during blasting, lowering roughness significantly versus the reference. The study is planned for 12 months in four work packages.",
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
            "Making nitrogen- and phosphorus-doped hard carbon anodes for sodium-ion batteries from apricot kernel shells, an agricultural by-product, and studying doping ratio and carbonization temperature together.",
          metrics: [
            { label: "Parameters", value: "10–30% doping · 1100–1300 °C" },
            { label: "Status", value: "TÜBİTAK 2209-A proposal" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Research Proposal",
            title:
              "Nitrogen/Phosphorus-Doped Hard Carbon Anodes from Apricot Kernel Shells: Effect of Doping Ratio and Carbonization Temperature",
            problem:
              "The sodium storage performance of biomass-derived hard carbon depends on dopants and on the final heat-treatment temperature. These are usually studied separately, so it is unclear how the best doping ratio shifts with temperature.",
            method:
              "Urea (N) and phytic acid (P) at 10, 20 and 30 wt% are paired with final carbonization at 1100, 1200 and 1300 °C: nine doped runs plus three undoped controls (12 samples). After structural, surface N/P and porosity analysis, anodes are tested for capacity, first-cycle efficiency, rate performance and cycling stability.",
            result:
              "The aim is to find the best doping ratio–temperature combination in the studied range and to assess apricot kernel shells as an anode feedstock. Planned duration: 9 months.",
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
            "Geri dönüştürülmüş PET'i, PP matris içinde çekmeyle oluşan mikrofibriller sayesinde takviye fazına dönüştüren proje. Çekilmiş kompozit yaklaşık 83–84 MPa dayanıma ulaştı ve 4. EELISA Bilimsel Öğrenci Yarışması'nda (Madrid) Special Award kazandı.",
          metrics: [
            { label: "Ödül", value: "EELISA Special Award" },
            { label: "Destek", value: "İTÜ BAP LÖKAP-E" },
          ],
          accent: "cyan",
          detail: {
            badge: "MAT-01 · 4. EELISA Bilimsel Öğrenci Yarışması · Madrid",
            title:
              "Nanokil Takviyeli rPET/PP Mikrofibriler Kompozitlerin Üretimi ve Performans Değerlendirmesi",
            problem:
              "Tekrarlanan geri dönüşüm, PET'in molekül ağırlığını ve mekanik performansını düşürür; rPET ve PP ise birbiriyle karışmaz ve harmanlarında arayüzey bağı zayıf kalır.",
            method:
              "Kütlece %1 Cloisite® 30B nanokil içeren rPET ana karışımı, çift vidalı ekstrüzyonla PP ile harmanlandı (yaklaşık %80 PP, %19,8 rPET, %0,2 nanokil). Çekilmiş ve çekilmemiş numuneler DSC, TGA, çekme testi, SEM ve reoloji ile karşılaştırıldı.",
            result:
              "Çekilmiş kompozit yaklaşık 83–84 MPa'ya ulaştı (çekilmemiş: 78–79 MPa), tokluk 5,08'den 9,78 MPa'ya yükseldi. Proje, İTÜ BAP LÖKAP-E desteğiyle katılınan 4. EELISA Bilimsel Öğrenci Yarışması'nda (Madrid, Mayıs 2026) Special Award aldı.",
            team:
              "Samet Gökberk Gök, Atahan Mert Akman, Cemre Haccacoğlu, Şevval Çapak, Selim Özbek, Sudenaz Karadeniz",
            guidance: "Prof. Dr. M. Reza Nofar, Merve Güçlü ve SGPL Ekibi",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "EBM Ti-6Al-4V'de İndüksiyon Isıl İşlemi ve Kumlama",
          domain: "Havacılık ve Uzay Malzemeleri",
          summary:
            "Elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçalarda yüzey pürüzlülüğünü azaltmak: kısa süreli indüksiyonla oluşan gevrek alfa tabakasının kumlama sırasında kırılıp uzaklaşması hedefleniyor.",
          metrics: [
            { label: "Yöntem", value: "EBM · 800 °C indüksiyon" },
            { label: "Durum", value: "TÜBİTAK 2209-A başvurusu" },
          ],
          accent: "violet",
          detail: {
            badge: "MAT-02 · TÜBİTAK 2209-A Araştırma Önerisi",
            title:
              "Eklemeli İmalat ile Üretilen Ti-6Al-4V Alaşımında İndüksiyon Isıl İşlemi Sonrası Basınçlı Kumlamanın Yüzey Pürüzlülüğüne Etkisi",
            problem:
              "EBM ile üretilen Ti-6Al-4V parçalarda pürüzlü yüzey ve iç kusurlar yorulma ömrünü sınırlar. Havada yapılan ısıl işlemde oluşan sert ve kırılgan alfa tabakası (alpha-case) ise genellikle giderilmesi gereken bir kusur olarak görülür.",
            method:
              "Tek baskıda üretilen 20 numune dört gruba ayrılır: indüksiyonsuz referans ve 800 °C'de 30, 120 ve 300 s bekleme süreli üç indüksiyon koşulu. Tüm numuneler aynı parametrelerle kumlanır; Mikro-CT, profilometre (Ra, Rz), metalografi, mikrosertlik ve SEM ile incelenir.",
            result:
              "Projenin özgün yaklaşımı alfa tabakasının gevrekliğinden yararlanmak: tabakanın kumlamada kırılıp uzaklaşarak pürüzlülüğü referansa göre anlamlı ölçüde azaltması bekleniyor. Çalışma 12 ay ve dört iş paketi olarak planlandı.",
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
            "Tarımsal bir yan ürün olan kayısı çekirdeği kabuğundan sodyum iyon pilleri için azot ve fosfor katkılı sert karbon anot üretmek; katkılama oranı ile karbonizasyon sıcaklığının etkisini birlikte incelemek.",
          metrics: [
            { label: "Parametreler", value: "%10–30 katkı · 1100–1300 °C" },
            { label: "Durum", value: "TÜBİTAK 2209-A başvurusu" },
          ],
          accent: "amber",
          detail: {
            badge: "MAT-03 · TÜBİTAK 2209-A Araştırma Önerisi",
            title:
              "Kayısı Çekirdeği Kabuğundan Azot ve Fosfor Katkılı Sert Karbon Anot: Katkılama Oranı ve Karbonizasyon Sıcaklığının Etkisi",
            problem:
              "Biyokütleden üretilen sert karbonun sodyum depolama performansı, katkı elementlerine ve son ısıl işlem sıcaklığına bağlıdır. Bu iki parametre genellikle ayrı incelendiği için uygun katkı oranının sıcaklıkla nasıl değiştiği bilinmemektedir.",
            method:
              "Üre (azot) ve fitik asit (fosfor) ile kütlece %10, %20 ve %30 katkılama, 1100, 1200 ve 1300 °C son karbonizasyonla eşleştirilerek 9 katkılı deney ve 3 katkısız kontrol (toplam 12 numune) hazırlanır. Yapı, yüzey N/P içeriği ve gözeneklilik incelendikten sonra anot elektrotlarında kapasite, ilk çevrim verimi, hız performansı ve çevrim dayanımı ölçülür.",
            result:
              "Çalışılan aralıkta en uygun katkılama oranı–sıcaklık birleşimini belirlemek ve kayısı çekirdeği kabuğunu anot hammaddesi olarak değerlendirmek hedefleniyor. Proje süresi 9 ay.",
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

import type { Lang } from "@/components/site-preferences";
import type {
  Department,
  LatticeSystem,
  ResearchTheme,
  SiteProject,
  TeamRole,
} from "@/data/materials-data";

export interface FocusArea {
  id: ResearchTheme;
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
    contact: string;
    partners: string;
    toggleMenu: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    eyebrow: string;
    brand: string;
    teamName: string;
    /** University and faculty, shown large; `identity` continues the sentence. */
    identity: string;
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
    ctaResearch: string;
    ctaTeam: string;
    ctaJoin: string;
    loadingUnitCell: string;
    /** Button names for structures that have no common abbreviation. */
    latticeLabels: Partial<Record<LatticeSystem, string>>;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    facts: { label: string; value: string }[];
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
      lead: string;
      team: string;
      guidance: string;
      close: string;
      backToResearch: string;
      otherProjects: string;
    };
    projects: SiteProject[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advisorLabel: string;
    boardLabel: string;
    auditLabel: string;
    membersLabel: string;
    departmentsLabel: string;
    allDepartments: string;
    departments: Record<Department, string>;
    joinTitle: string;
    joinCta: string;
    roles: Record<TeamRole, string>;
  };
  contact: {
    title: string;
    intro: string;
    topics: { title: string; text: string; subject: string }[];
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
      contact: "Contact",
      partners: "Affiliation",
      toggleMenu: "Toggle navigation menu",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    hero: {
      eyebrow: "Who We Are",
      brand: "ITU MATRIX",
      teamName: "Materials R&D and Innovative Solutions Team",
      identity:
        "We are a student project team at the ITU Faculty of Chemical and Metallurgical Engineering, researching aerospace, energy, sustainability and multifunctional materials.",
      missionLabel: "Our Mission",
      mission:
        "By closely following current developments in materials science and technology and national priority research topics, and by bringing together the perspectives of students from different disciplines, we aim to take initiative in developing and realizing high-quality projects.",
      visionLabel: "Our Vision",
      vision:
        "Through our work in current materials science and technology, to make our team and our university heard nationally and internationally and to represent them in the best possible way.",
      ctaResearch: "Explore Research",
      ctaTeam: "Meet the Team",
      ctaJoin: "Join Us",
      loadingUnitCell: "Loading Unit Cell",
      latticeLabels: {
        DIAMOND: "Diamond",
        NACL: "NaCl",
        FLUORITE: "CaF₂",
        PEROVSKITE: "Perovskite",
      },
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
        { label: "Team Type", value: "Unique" },
        { label: "Team Room", value: "Faculty of Chemical & Metallurgical Engineering" },
      ],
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
          scope: "Hybrid supercapacitors, energy storage",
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
      eyebrow: "",
      title: "Our Research Projects",
      subtitle:
        "Summaries of the three projects our team is working on.",
      detailCta: "Details",
      labels: {
        problem: "Challenge",
        result: "Outcome / Target",
        lead: "Project Lead",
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
          title: "Nanoclay-Reinforced Microfibrillar Composite",
          domain: "Sustainable Materials",
          summary:
            "Turning recycled PET into a reinforcing phase inside polypropylene (PP) to develop a more sustainable composite that can replace neat PP in the automotive industry.",
          theme: "sustainable",
          award: {
            name: "Special Award",
            event: "4th EELISA Scientific Student Competition, Madrid, Spain",
            funding: "Supported by İTÜ BAP LÖKAP-E",
          },
          detail: {
            badge:
              "MAT-01 · İTÜ BAP LÖKAP-E · Project No. 48501",
            title:
              "Production and Performance Evaluation of Nanoclay-Reinforced rPET/PP Microfibrillar Composites",
            problem:
              "Light, inexpensive and easy to process, polypropylene is found in many car parts, from bumpers to interior trim. But neat PP is made from fossil resources, a dependence at odds with the industry's sustainability goals, and its limited strength and stiffness mean a replacement should offer more. Meanwhile, large amounts of PET waste are still waiting for a second life.",
            result:
              "We aim to develop a composite with recycled content that can replace neat PP in the automotive industry. By turning waste PET into microfibrils inside PP and supporting them with nanoclay, we make a reinforcement out of waste, aiming both to cut the use of fossil-based plastic and to improve mechanical performance.",
            lead: "Samet Gökberk Gök",
            team: [
              "Samet Gökberk Gök",
              "Selim Özbek",
              "Sudenaz Karadeniz",
              "Atahan Mert Akman",
              "Cemre Haccacoğlu",
              "Şevval Çapak",
            ],
            guidance: "Prof. Dr. Mohammedreza Nofar",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "Induction Heat Treatment in Additive Manufacturing",
          domain: "Aerospace Materials",
          summary:
            "We aim to improve the rough surface of additively manufactured titanium parts for aerospace by combining induction heat treatment with grit blasting.",
          theme: "aerospace",
          detail: {
            title:
              "Effect of Grit Blasting after Induction Heat Treatment on the Surface Roughness of Additively Manufactured Ti-6Al-4V",
            problem:
              "Additive manufacturing makes it possible to produce light, complex titanium parts that are hard to make by conventional routes, with less wasted material. But Ti-6Al-4V parts made by Electron Beam Melting (EBM) leave the printer with a rough surface. This roughness and near-surface defects give cracks a place to start, shortening the fatigue life of aerospace parts that work under repeated loads.",
            result:
              "By combining induction heat treatment, which heats quickly and locally, with grit blasting, we aim for a marked reduction in surface roughness. Our long-term goal is to bring the design freedom of additive manufacturing together with the reliability aerospace demands, and to lay the groundwork for future fatigue studies.",
            lead: "Arman Can",
            team: [
              "Arman Can",
              "Umut Öztürk",
              "Ahmet Burak Ünlü",
              "Muhammed Talha Yumuk",
              "Ece Doğan",
              "Samet Gökberk Gök",
            ],
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "hybrid-supercapacitor",
          code: "MAT-03",
          title: "Hybrid Supercapacitor",
          domain: "Energy Materials",
          summary:
            "We aim to develop, from sustainable materials, a hybrid supercapacitor that balances the strengths of batteries and capacitors in a single device.",
          theme: "energy",
          detail: {
            title:
              "Development of a Hybrid Supercapacitor from Sustainable Materials",
            problem:
              "Batteries store a lot of energy but charge slowly; supercapacitors charge very quickly but store little. Hybrid supercapacitors bring the two together in one device. The real challenge is to find electrodes that deliver energy and power at the same time, without depending on fossil or scarce resources.",
            result:
              "We aim to produce, from sustainable resources, a hybrid supercapacitor that approaches battery and capacitor performance at the same time. Starting with carbons made from agricultural waste such as apricot kernel shells, we are exploring different electrode materials and aim to develop every part of the device with the balance between energy and power in mind.",
            lead: "Ahmet Sungur Bedir",
            team: [
              "Melikenur Ayan",
              "Miray Orhan",
              "Atahan Mert Akman",
              "Samet Gökberk Gök",
              "Ahmet Sungur Bedir",
            ],
            guidance: "Prof. Dr. Serdar Yaman",
          },
        },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "The People Behind ITU MATRIX",
      subtitle:
        "Our 2026–2027 executive board, audit committee and team members. Pick a department to highlight its members.",
      advisorLabel: "Team Advisor",
      boardLabel: "Executive Board",
      auditLabel: "Audit Committee",
      membersLabel: "Team Members",
      departmentsLabel: "Filter by department",
      allDepartments: "All",
      departments: {
        metallurgy: "Metallurgical & Materials Eng.",
        chemical: "Chemical Eng.",
        chemistry: "Chemistry",
        management: "Management Eng.",
        control: "Control & Automation Eng.",
        electronics: "Electronics & Communication Eng.",
        biology: "Molecular Biology & Genetics",
      },
      joinTitle: "Want to join us? Follow the white rabbit...",
      joinCta: "Join Us",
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
    contact: {
      title: "Get in Touch",
      intro:
        "Let's move materials science forward together. Reach us by e-mail or on social media for sponsorship, collaboration or any question you have.",
      topics: [
        {
          title: "Sponsorship",
          text: "Support our student R&D projects and share in what we build.",
          subject: "ITU MATRIX: Sponsorship",
        },
        {
          title: "Collaboration",
          text: "Let's plan joint work with companies, research groups and student teams.",
          subject: "ITU MATRIX: Collaboration",
        },
        {
          title: "Your questions",
          text: "Ask us anything about the team, our projects or joining us.",
          subject: "ITU MATRIX: Question",
        },
      ],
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
      contact: "İletişim",
      partners: "Bağlılık",
      toggleMenu: "Gezinme menüsünü aç/kapat",
      switchToLight: "Açık temaya geç",
      switchToDark: "Koyu temaya geç",
    },
    hero: {
      eyebrow: "Biz Kimiz?",
      brand: "İTÜ MATRIX",
      teamName: "Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı",
      identity:
        "İTÜ Kimya–Metalurji Fakültesi bünyesinde havacılık, enerji, sürdürülebilirlik ve multifonksiyonel malzemeler üzerine araştırmalar yapan bir öğrenci proje takımıyız.",
      missionLabel: "Misyonumuz",
      mission:
        "Malzeme bilimi ve teknolojileri alanındaki güncel gelişmeleri ve ulusal öncelikli araştırma konularını yakından takip ederek; farklı disiplinlerden öğrencilerin bakış açılarını bir araya getirerek, nitelikli projelerin geliştirilmesi ve hayata geçirilmesi yönünde girişimlerde bulunmayı amaçlamaktayız.",
      visionLabel: "Vizyonumuz",
      vision:
        "Güncel malzeme bilimi ve teknoloji alanında yürüttüğümüz çalışmalar ile takımımızın ve okulumuzun adını ulusal ve uluslararası alanda sesini duyurarak en iyi şekilde temsil etmektir.",
      ctaResearch: "Araştırmaları İncele",
      ctaTeam: "Ekibi Tanı",
      ctaJoin: "Bize Katıl",
      loadingUnitCell: "Birim Hücre Yükleniyor",
      latticeLabels: {
        DIAMOND: "Elmas",
        NACL: "NaCl",
        FLUORITE: "CaF₂",
        PEROVSKITE: "Perovskit",
      },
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
        { label: "Takım Türü", value: "Özgün" },
        { label: "Takım Odası", value: "Kimya-Metalurji Fakültesi" },
      ],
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
          scope: "Hibrit süperkapasitörler, enerji depolama",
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
      eyebrow: "",
      title: "Araştırma Projelerimiz",
      subtitle:
        "Takımımızın üzerinde çalıştığı üç projenin özeti.",
      detailCta: "Detaylar",
      labels: {
        problem: "Problem",
        result: "Sonuç / Hedef",
        lead: "Proje Ekip Lideri",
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
          title: "Nanokil Takviyeli Mikrofibriler Kompozit",
          domain: "Sürdürülebilir Malzemeler",
          summary:
            "Geri dönüştürülmüş PET'i polipropilen (PP) içinde takviye fazına dönüştürerek otomotiv endüstrisinde saf PP'nin yerini alabilecek, daha sürdürülebilir bir kompozit geliştiriyoruz.",
          theme: "sustainable",
          award: {
            name: "Special Award (Özel Ödül)",
            event: "4. EELISA Bilimsel Öğrenci Yarışması, Madrid, İspanya",
            funding: "İTÜ BAP LÖKAP-E desteğiyle",
          },
          detail: {
            badge:
              "MAT-01 · İTÜ BAP LÖKAP-E · Proje No: 48501",
            title:
              "Nanokil Takviyeli rPET/PP Mikrofibriler Kompozitlerin Üretimi ve Performansının Değerlendirilmesi",
            problem:
              "Polipropilen; hafifliği, düşük maliyeti ve kolay işlenmesiyle otomotivde tampondan iç trime kadar pek çok parçada kullanılıyor. Ancak saf PP fosil kaynaklardan üretiliyor ve bu bağımlılık, sektörün sürdürülebilirlik hedefleriyle çelişiyor. Üstelik saf PP'nin dayanımı ve rijitliği sınırlı olduğundan birçok parçada takviye gerekiyor. Diğer yanda ise yeniden değerlendirilmeyi bekleyen büyük miktarda PET atığı var.",
            result:
              "Otomotiv endüstrisinde saf PP'nin yerini alabilecek, geri dönüştürülmüş içerikli bir kompozit geliştirmeyi hedefliyoruz. Atık PET'i PP içinde mikrofibrillere dönüştürüp nanokille destekleyerek bir atığı takviye malzemesine çeviriyor, hem fosil kaynaklı plastik kullanımını azaltmayı hem de mekanik performansı artırmayı amaçlıyoruz.",
            lead: "Samet Gökberk Gök",
            team: [
              "Samet Gökberk Gök",
              "Selim Özbek",
              "Sudenaz Karadeniz",
              "Atahan Mert Akman",
              "Cemre Haccacoğlu",
              "Şevval Çapak",
            ],
            guidance: "Prof. Dr. Mohammedreza Nofar",
          },
        },
        {
          id: "ti64-ebm",
          code: "MAT-02",
          title: "Eklemeli İmalatta İndüksiyon Isıl İşlemi",
          domain: "Havacılık ve Uzay Malzemeleri",
          summary:
            "Havacılık için eklemeli imalatla üretilen titanyum parçaların pürüzlü yüzeyini, indüksiyon ısıl işlemi ve basınçlı kumlamayı bir araya getirerek iyileştirmeyi amaçlıyoruz.",
          theme: "aerospace",
          detail: {
            title:
              "Eklemeli İmalat ile Üretilen Ti-6Al-4V Alaşımında İndüksiyon Isıl İşlemi Sonrası Basınçlı Kumlamanın Yüzey Pürüzlülüğüne Etkisi",
            problem:
              "Eklemeli imalat, geleneksel yöntemlerle üretilmesi zor, hafif ve karmaşık titanyum parçaları daha az malzeme israfıyla üretmenin yolunu açıyor. Ancak elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçalar yazıcıdan pürüzlü bir yüzeyle çıkıyor. Bu pürüzler ve yüzeye yakın kusurlar çatlak başlangıcı için uygun noktalar oluşturarak, tekrarlı yükler altında çalışan havacılık parçalarının yorulma ömrünü kısaltıyor.",
            result:
              "Hızlı ve bölgesel ısıtma sağlayan indüksiyon ısıl işlemini basınçlı kumlamayla birleştirerek parçaların yüzey pürüzlülüğünü belirgin biçimde azaltmayı hedefliyoruz. Uzun vadeli amacımız, eklemeli imalatın tasarım özgürlüğünü havacılığın güvenilirlik beklentisiyle buluşturmak ve sonraki yorulma çalışmalarına temel oluşturmak.",
            lead: "Arman Can",
            team: [
              "Arman Can",
              "Umut Öztürk",
              "Ahmet Burak Ünlü",
              "Muhammed Talha Yumuk",
              "Ece Doğan",
              "Samet Gökberk Gök",
            ],
            guidance: "Prof. Dr. Murat Baydoğan",
          },
        },
        {
          id: "hybrid-supercapacitor",
          code: "MAT-03",
          title: "Hibrit Süperkapasitör",
          domain: "Enerji Malzemeleri",
          summary:
            "Batarya ile kapasitörün güçlü yanlarını tek cihazda dengeleyen bir hibrit süperkapasitörü sürdürülebilir malzemelerle geliştirmeyi amaçlıyoruz.",
          theme: "energy",
          detail: {
            title:
              "Sürdürülebilir Malzemelerle Hibrit Süperkapasitör Geliştirilmesi",
            problem:
              "Bataryalar yüksek enerji depolar ama yavaş şarj olur; süperkapasitörler ise çok hızlı şarj olur ama az enerji depolar. Hibrit süperkapasitörler bu iki dünyayı tek cihazda buluşturur. Asıl zorluk, enerji ile gücü aynı anda sunabilen elektrotları bulmak, bunu yaparken de fosil veya kısıtlı kaynaklara bağımlı kalmamaktır.",
            result:
              "Batarya ve kapasitör performansına aynı anda yaklaşan bir hibrit süperkapasitörü sürdürülebilir kaynaklarla üretmeyi hedefliyoruz. Bunun için kayısı çekirdeği kabuğu gibi tarımsal atıklardan elde edilen karbonlardan başlayarak farklı elektrot malzemelerini araştırıyor, cihazın her parçasını enerji ile güç arasındaki dengeyi gözeterek geliştirmeyi amaçlıyoruz.",
            lead: "Ahmet Sungur Bedir",
            team: [
              "Melikenur Ayan",
              "Miray Orhan",
              "Atahan Mert Akman",
              "Samet Gökberk Gök",
              "Ahmet Sungur Bedir",
            ],
            guidance: "Prof. Dr. Serdar Yaman",
          },
        },
      ],
    },
    team: {
      eyebrow: "Ekip",
      title: "İTÜ MATRIX Kadrosu",
      subtitle:
        "2026–2027 dönemi yönetim kurulumuz, denetleme kurulumuz ve üyelerimiz. Bir bölüm seçerek o bölümün öğrencilerini öne çıkarabilirsin.",
      advisorLabel: "Takım Danışmanı",
      boardLabel: "Yönetim Kurulu",
      auditLabel: "Denetleme Kurulu",
      membersLabel: "Takım Üyeleri",
      departmentsLabel: "Bölüme göre filtrele",
      allDepartments: "Tümü",
      departments: {
        metallurgy: "Metalurji ve Malzeme Müh.",
        chemical: "Kimya Müh.",
        chemistry: "Kimya",
        management: "İşletme Müh.",
        control: "Kontrol ve Otomasyon Müh.",
        electronics: "Elektronik ve Haberleşme Müh.",
        biology: "Moleküler Biyoloji ve Genetik",
      },
      joinTitle: "Bize katılmak istiyorsan beyaz tavşanı takip et...",
      joinCta: "Bize Katıl",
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
    contact: {
      title: "Bize Ulaşın",
      intro:
        "Malzeme bilimini birlikte ileri taşıyalım. Sponsorluk, iş birliği ve tüm sorularınız için bize e-posta veya sosyal medya hesaplarımız üzerinden ulaşabilirsiniz.",
      topics: [
        {
          title: "Sponsorluk",
          text: "Öğrenci Ar-Ge projelerimize destek olun, ortaya çıkan işin bir parçası olun.",
          subject: "İTÜ MATRIX: Sponsorluk",
        },
        {
          title: "İş birliği",
          text: "Şirketler, araştırma grupları ve öğrenci takımlarıyla ortak çalışmalar planlayalım.",
          subject: "İTÜ MATRIX: İş birliği",
        },
        {
          title: "Sorularınız",
          text: "Takımımız, projelerimiz veya aramıza katılmak hakkında merak ettiklerinizi sorun.",
          subject: "İTÜ MATRIX: Soru",
        },
      ],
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
): SiteProject | undefined {
  return TRANSLATIONS[lang].research.projects.find(
    (project) => project.id === slug
  );
}

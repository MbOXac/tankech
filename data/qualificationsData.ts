// ============================================================
// TANKECH — Qualifications & Classifications BTP (Public Safe)
// ============================================================
// Public-facing summary of TANKECH's Ministry of Equipment & Water
// BTP qualifications & classes (Décret n° 2-94-223).
// Deliberately excludes sensitive administrative identifiers
// (no certificate serial number, RC, ICE, CNSS, address, or PDF scan).

import type { Locale } from "@/lib/i18n";

export type ClassificationLevel = 3 | 4 | 5;

export type QualificationIconKey =
  | "building"
  | "droplets"
  | "door"
  | "thermometer"
  | "shield"
  | "layers"
  | "grid"
  | "paintbrush"
  | "sparkles"
  | "snowflake"
  | "utensils";

export interface QualificationItem {
  code: string;
  label: Record<Locale, string>;
}

export interface QualificationSector {
  sector: string;
  classe: ClassificationLevel;
  icon: QualificationIconKey;
  title: Record<Locale, string>;
  qualifications: QualificationItem[];
}

export const QUALIFICATIONS_SECTORS: QualificationSector[] = [
  {
    sector: "A",
    classe: 4,
    icon: "building",
    title: {
      fr: "Construction — Gros œuvre & Bâtiment",
      ar: "البناء — الأشغال الكبرى والمباني",
      en: "Construction — Structural & Building Works",
      es: "Construcción — Obra gruesa y Edificación",
    },
    qualifications: [
      {
        code: "A1",
        label: {
          fr: "Travaux de fouilles à l'air libre",
          ar: "أشغال الحفر في الهواء الطلق",
          en: "Open-air excavation and earthworks",
          es: "Trabajos de excavación a cielo abierto",
        },
      },
      {
        code: "A2",
        label: {
          fr: "Travaux courants en béton armé et maçonnerie pour bâtiment",
          ar: "الأشغال العادية للخرسانة المسلحة والبناء",
          en: "Standard reinforced concrete and masonry works",
          es: "Obras corrientes de hormigón armado y albañilería",
        },
      },
      {
        code: "A5",
        label: {
          fr: "Travaux d'aménagement et de réhabilitation de bâtiments",
          ar: "أشغال تهيئة وإعادة تأهيل المباني",
          en: "Building fit-out and rehabilitation works",
          es: "Trabajos de acondicionamiento y rehabilitación de edificios",
        },
      },
      {
        code: "A6",
        label: {
          fr: "Travaux d'exécution et de réparation des ouvrages courants en béton armé",
          ar: "أشغال إنجاز وإصلاح المنشآت العادية بالخرسانة المسلحة",
          en: "Standard reinforced concrete structures and repair works",
          es: "Construcción y reparación de estructuras corrientes en hormigón armado",
        },
      },
    ],
  },
  {
    sector: "C",
    classe: 5,
    icon: "droplets",
    title: {
      fr: "Eau potable, Assainissement & Conduites",
      ar: "الماء الصالح للشرب والتطهير والقنوات",
      en: "Potable Water, Sanitation & Pipelines",
      es: "Agua potable, Saneamiento y Conducciones",
    },
    qualifications: [
      {
        code: "C1",
        label: {
          fr: "Réseaux de conduites sous pression et ouvrages annexes",
          ar: "شبكات القنوات تحت الضغط والمنشآت الملحقة",
          en: "Pressurized water pipeline networks and auxiliary works",
          es: "Redes de conducciones a presión y obras anexas",
        },
      },
      {
        code: "C3",
        label: {
          fr: "Travaux courants de réseaux d'assainissement et ouvrages annexes",
          ar: "الأشغال العادية لشبكات التطهير والمنشآت الملحقة",
          en: "Standard sewage and drainage network works",
          es: "Obras corrientes de redes de saneamiento y anexos",
        },
      },
    ],
  },
  {
    sector: "L",
    classe: 4,
    icon: "door",
    title: {
      fr: "Menuiserie & Charpente",
      ar: "النجارة والهياكل الخشبية والمعدنية",
      en: "Joinery, Carpentry & Metalwork",
      es: "Carpintería y Estructuras",
    },
    qualifications: [
      {
        code: "L1",
        label: {
          fr: "Travaux de menuiserie bois",
          ar: "أشغال نجارة الخشب",
          en: "Wood joinery and carpentry works",
          es: "Trabajos de carpintería de madera",
        },
      },
      {
        code: "L3",
        label: {
          fr: "Fabrication et pose de volets roulants",
          ar: "تصنيع وتركيب الستائر الكهربائية والميكانيكية",
          en: "Manufacturing and installation of roller shutters",
          es: "Fabricación e instalación de persianas enrollables",
        },
      },
      {
        code: "L4",
        label: {
          fr: "Menuiserie aluminium",
          ar: "نجارة الألمنيوم",
          en: "Aluminum joinery and glazing systems",
          es: "Carpintería de aluminio",
        },
      },
      {
        code: "L5",
        label: {
          fr: "Menuiserie métallique",
          ar: "النجارة المعدنية والحدادة",
          en: "Metal joinery and steel fabrication",
          es: "Carpintería metálica",
        },
      },
      {
        code: "L6",
        label: {
          fr: "Menuiserie en PVC",
          ar: "نجارة الـ PVC",
          en: "PVC joinery and frames",
          es: "Carpintería en PVC",
        },
      },
    ],
  },
  {
    sector: "M",
    classe: 4,
    icon: "thermometer",
    title: {
      fr: "Plomberie, Chauffage & Climatisation",
      ar: "السباكة والتدفئة والتكييف",
      en: "Plumbing, Heating & HVAC",
      es: "Fontanería, Calefacción y Climatización",
    },
    qualifications: [
      {
        code: "M1",
        label: {
          fr: "Travaux courants de plomberie sanitaire",
          ar: "الأشغال العادية للسباكة الصحية",
          en: "Standard sanitary plumbing installations",
          es: "Trabajos corrientes de fontanería sanitaria",
        },
      },
      {
        code: "M3",
        label: {
          fr: "Installations courantes de chauffage et climatisation",
          ar: "تركيبات التدفئة والتكييف العادية",
          en: "Standard heating and air conditioning systems",
          es: "Instalaciones corrientes de calefacción y climatización",
        },
      },
    ],
  },
  {
    sector: "N",
    classe: 3,
    icon: "shield",
    title: {
      fr: "Étanchéité & Isolation",
      ar: "العزل المائي والعزل الحراري",
      en: "Waterproofing & Thermal Insulation",
      es: "Impermeabilización y Aislamiento",
    },
    qualifications: [
      {
        code: "N1",
        label: {
          fr: "Travaux courants d'étanchéité",
          ar: "الأشغال العادية للعزل المائي",
          en: "Standard roof and surface waterproofing works",
          es: "Trabajos corrientes de impermeabilización",
        },
      },
      {
        code: "N3",
        label: {
          fr: "Travaux courants d'isolation thermique",
          ar: "الأشغال العادية للعزل الحراري",
          en: "Standard thermal insulation works",
          es: "Trabajos corrientes de aislamiento térmico",
        },
      },
    ],
  },
  {
    sector: "O",
    classe: 3,
    icon: "layers",
    title: {
      fr: "Revêtements Sols & Murs",
      ar: "تغطية وتبليط الأرضيات والجدران",
      en: "Floor & Wall Coverings",
      es: "Revestimientos de Suelos y Paredes",
    },
    qualifications: [
      {
        code: "O1",
        label: {
          fr: "Travaux de revêtements courants (carrelage, marbre, faïence)",
          ar: "أشغال التبليط والتغطية العادية (الزليج، الرخام، السيراميك)",
          en: "Standard floor and wall tiling & stone coverings",
          es: "Trabajos de revestimientos corrientes (cerámica, mármol)",
        },
      },
      {
        code: "O2",
        label: {
          fr: "Travaux de revêtements spéciaux (résine époxy, sols techniques)",
          ar: "أشغال التغطية الخاصة (الإيبوكسي والأرضيات التقنية)",
          en: "Specialized coatings (epoxy resin, technical industrial floors)",
          es: "Trabajos de revestimientos especiales (resina epoxi, suelos técnicos)",
        },
      },
    ],
  },
  {
    sector: "P",
    classe: 3,
    icon: "grid",
    title: {
      fr: "Plâtrerie & Faux Plafonds",
      ar: "أشغال الجبس والأسقف المستعارة",
      en: "Plastering & Suspended Ceilings",
      es: "Yesería y Falsos Techos",
    },
    qualifications: [
      {
        code: "P1",
        label: {
          fr: "Travaux de maçonnerie en plâtre et cloisonnement",
          ar: "أشغال البناء بالجبس وتقسيم الفضاءات",
          en: "Plaster masonry and interior partitioning",
          es: "Trabajos de albañilería en yeso y tabiquería",
        },
      },
      {
        code: "P2",
        label: {
          fr: "Travaux de faux plafonds",
          ar: "أشغال الأسقف المستعارة",
          en: "Suspended and acoustic ceiling installations",
          es: "Trabajos de falsos techos",
        },
      },
    ],
  },
  {
    sector: "Q",
    classe: 3,
    icon: "paintbrush",
    title: {
      fr: "Peinture Bâtiment & Industrielle",
      ar: "الصباغة المعمارية والصناعية",
      en: "Architectural & Industrial Painting",
      es: "Pintura de Edificación e Industrial",
    },
    qualifications: [
      {
        code: "Q1",
        label: {
          fr: "Peinture générale de bâtiment",
          ar: "الصباغة العامة للمباني",
          en: "General interior and exterior building painting",
          es: "Pintura general de edificios",
        },
      },
      {
        code: "Q2",
        label: {
          fr: "Peinture industrielle et revêtements protecteurs",
          ar: "الصباغة الصناعية والطلاءات الواقية",
          en: "Industrial painting and protective coatings",
          es: "Pintura industrial y recubrimientos protectores",
        },
      },
    ],
  },
  {
    sector: "R",
    classe: 3,
    icon: "sparkles",
    title: {
      fr: "Travaux Artisanaux de Bâtiment",
      ar: "الأشغال الحرفية التقليدية للبناء",
      en: "Traditional Moroccan Building Crafts",
      es: "Trabajos Artesanales de Edificación",
    },
    qualifications: [
      {
        code: "R1",
        label: {
          fr: "Travaux artisanaux de plâtre sculpté",
          ar: "الأشغال الحرفية للجبس المنقوش",
          en: "Traditional carved plaster craftsmanship (gebs)",
          es: "Trabajos artesanales de yeso tallado",
        },
      },
      {
        code: "R2",
        label: {
          fr: "Travaux artisanaux de menuiserie bois",
          ar: "الأشغال الحرفية لنجارة الخشب التقليدية",
          en: "Traditional artisanal woodwork",
          es: "Trabajos artesanales de carpintería de madera",
        },
      },
      {
        code: "R3",
        label: {
          fr: "Travaux artisanaux de ferronnerie traditionnelle",
          ar: "الأشغال الحرفية للحدادة الفنية التقليدية",
          en: "Traditional decorative wrought-iron metalwork",
          es: "Trabajos artesanales de forja tradicional",
        },
      },
      {
        code: "R4",
        label: {
          fr: "Travaux artisanaux de revêtement (Zellige)",
          ar: "الأشغال الحرفية للتبليط التقليدي (الزليج البلدي)",
          en: "Traditional artisanal tiling (Moroccan Zellige)",
          es: "Trabajos artesanales de revestimiento (Zellige)",
        },
      },
    ],
  },
  {
    sector: "T",
    classe: 3,
    icon: "snowflake",
    title: {
      fr: "Isolation Frigorifique & Chambres Froides",
      ar: "العزل التبريدي وغرف التبريد",
      en: "Cold-Room & Refrigeration Insulation",
      es: "Aislamiento Frigorífico y Cámaras Frías",
    },
    qualifications: [
      {
        code: "T1",
        label: {
          fr: "Travaux courants d'isolation frigorifique",
          ar: "الأشغال العادية للعزل التبريدي وغرف التبريد",
          en: "Standard cold-storage and refrigeration insulation works",
          es: "Trabajos corrientes de aislamiento frigorífico",
        },
      },
    ],
  },
  {
    sector: "U",
    classe: 3,
    icon: "utensils",
    title: {
      fr: "Installation de Cuisines & Buanderies",
      ar: "تجهيز وتركيب المطابخ والمغاسل",
      en: "Kitchen & Laundry Installations",
      es: "Instalación de Cocinas y Lavanderías",
    },
    qualifications: [
      {
        code: "U1",
        label: {
          fr: "Installation de cuisines professionnelles et buanderies",
          ar: "تركيب وتجهيز المطابخ الاحترافية والمغاسل",
          en: "Professional kitchen and laundry equipment installations",
          es: "Instalación de cocinas profesionales y lavanderías",
        },
      },
    ],
  },
];

export const TOTAL_SECTORS = QUALIFICATIONS_SECTORS.length;
export const TOTAL_QUALIFICATIONS = QUALIFICATIONS_SECTORS.reduce(
  (sum, item) => sum + item.qualifications.length,
  0
);

export interface QualificationsCopy {
  badge: string;
  ministryLabel: string;
  decreeLabel: string;
  titlePart1: string;
  titleHighlight: string;
  subtitle: string;
  statSectors: string;
  statQualifications: string;
  statClassesValue: string;
  statClassesLabel: string;
  statValidityValue: string;
  statValidityLabel: string;
  filterAll: string;
  classPrefix: string;
  sectorPrefix: string;
  qualificationsCount: string;
  showAllBtn: string;
  showLessBtn: string;
  viewFullPageBtn: string;
  tenderTitle: string;
  tenderSubtitle: string;
  tenderContactBtn: string;
  tenderWhatsappBtn: string;
  tenderWhatsappMsg: string;
  footerLinkLabel: string;
}

export const QUALIFICATIONS_COPY: Record<Locale, QualificationsCopy> = {
  fr: {
    badge: "Agrément & Classifications BTP",
    ministryLabel: "Ministère de l'Équipement et de l'Eau — Royaume du Maroc",
    decreeLabel: "Décret n° 2-94-223 · Marchés Publics & Privés",
    titlePart1: "Qualifications &",
    titleHighlight: "Classifications BTP",
    subtitle:
      "TANKECH est officiellement qualifiée et classée dans 11 secteurs d'activité du bâtiment et des travaux publics, attestant de nos compétences techniques, de nos moyens humains et de notre capacité d'exécution.",
    statSectors: "Secteurs agréés",
    statQualifications: "Qualifications BTP",
    statClassesValue: "3 · 4 · 5",
    statClassesLabel: "Classes officielles",
    statValidityValue: "2026–2027",
    statValidityLabel: "Certificat en vigueur",
    filterAll: "Tous les secteurs",
    classPrefix: "Classe",
    sectorPrefix: "Secteur",
    qualificationsCount: "qualifications",
    showAllBtn: "Afficher les 11 secteurs agréés",
    showLessBtn: "Réduire l'affichage",
    viewFullPageBtn: "Voir la fiche complète",
    tenderTitle: "Dossier administratif & appels d'offres",
    tenderSubtitle:
      "Par mesure de confidentialité, les pièces officielles et attestations complètes sont transmises directement sur demande aux maîtres d'ouvrage et bureaux d'études.",
    tenderContactBtn: "Demander le dossier",
    tenderWhatsappBtn: "WhatsApp Pro",
    tenderWhatsappMsg:
      "Bonjour TANKECH, je souhaite recevoir votre dossier de qualification et classification BTP pour un projet / appel d'offres.",
    footerLinkLabel: "Qualifications & Classes BTP",
  },
  ar: {
    badge: "التأهيل والتصنيف الرسمي للبناء",
    ministryLabel: "وزارة التجهيز والماء — المملكة المغربية",
    decreeLabel: "المرسوم رقم 2-94-223 · الصفقات العمومية والخاصة",
    titlePart1: "شهادة التكييف",
    titleHighlight: "والتصنيف BTP",
    subtitle:
      "شركة طنكيش مؤهلة ومصنفة رسمياً في 11 قطاعاً للبناء والأشغال العمومية، مما يؤكد كفاءتنا التقنية ومواردنا البشرية وقدرتنا على تنفيذ المشاريع الكبرى وفق المعايير الوطنية.",
    statSectors: "قطاعات معتمدة",
    statQualifications: "تأهيل تقني رسمي",
    statClassesValue: "3 · 4 · 5",
    statClassesLabel: "الأصناف الرسمية",
    statValidityValue: "2026–2027",
    statValidityLabel: "شهادة سارية المفعول",
    filterAll: "جميع القطاعات",
    classPrefix: "الصنف",
    sectorPrefix: "القطاع",
    qualificationsCount: "تأهيلات",
    showAllBtn: "عرض جميع القطاعات الـ 11 المعتمدة",
    showLessBtn: "عرض مختصر",
    viewFullPageBtn: "عرض التفاصيل الكاملة",
    tenderTitle: "الملف الإداري وطلبات العروض",
    tenderSubtitle:
      "حفاظاً على سرية الوثائق الرسمية، يتم تسليم النسخ المعتمدة من شهادة التكييف والتصنيف مباشرة عند الطلب لأصحاب المشاريع ومكاتب الدراسات.",
    tenderContactBtn: "طلب الملف الرسمي",
    tenderWhatsappBtn: "واتساب مهني",
    tenderWhatsappMsg:
      "السلام عليكم TANKECH، أود الحصول على ملف التكييف والتصنيف BTP الخاص بكم لمشروع / طلب عروض.",
    footerLinkLabel: "التأهيل والتصنيف BTP",
  },
  en: {
    badge: "Official BTP Accreditation",
    ministryLabel: "Ministry of Equipment & Water — Kingdom of Morocco",
    decreeLabel: "Decree No. 2-94-223 · Public & Private Tenders",
    titlePart1: "BTP Qualifications &",
    titleHighlight: "Classifications",
    subtitle:
      "TANKECH holds official State BTP qualification and classification across 11 construction and public-works sectors, certifying our technical teams, equipment, and capacity for public and private tenders.",
    statSectors: "Certified Sectors",
    statQualifications: "Official Qualifications",
    statClassesValue: "3 · 4 · 5",
    statClassesLabel: "Official Classes",
    statValidityValue: "2026–2027",
    statValidityLabel: "Active Accreditation",
    filterAll: "All sectors",
    classPrefix: "Class",
    sectorPrefix: "Sector",
    qualificationsCount: "qualifications",
    showAllBtn: "Show all 11 certified sectors",
    showLessBtn: "Show fewer",
    viewFullPageBtn: "View full breakdown",
    tenderTitle: "Tender documentation & official certificate",
    tenderSubtitle:
      "For security and confidentiality, official administrative documents and full certificates are shared directly upon verified request with project owners and engineering firms.",
    tenderContactBtn: "Request dossier",
    tenderWhatsappBtn: "Business WhatsApp",
    tenderWhatsappMsg:
      "Hello TANKECH, I would like to request your official BTP qualification & classification dossier for a project / tender.",
    footerLinkLabel: "BTP Qualifications & Classes",
  },
  es: {
    badge: "Acreditación Oficial BTP",
    ministryLabel: "Ministerio de Equipamiento y Agua — Reino de Marruecos",
    decreeLabel: "Decreto n.º 2-94-223 · Licitaciones Públicas y Privadas",
    titlePart1: "Cualificaciones y",
    titleHighlight: "Clasificaciones BTP",
    subtitle:
      "TANKECH está oficialmente cualificada y clasificada en 11 sectores de construcción y obra pública, avalando nuestra capacidad técnica, recursos humanos y solvencia en licitaciones.",
    statSectors: "Sectores acreditados",
    statQualifications: "Cualificaciones BTP",
    statClassesValue: "3 · 4 · 5",
    statClassesLabel: "Clases oficiales",
    statValidityValue: "2026–2027",
    statValidityLabel: "Certificado vigente",
    filterAll: "Todos los sectores",
    classPrefix: "Clase",
    sectorPrefix: "Sector",
    qualificationsCount: "cualificaciones",
    showAllBtn: "Mostrar los 11 sectores acreditados",
    showLessBtn: "Mostrar menos",
    viewFullPageBtn: "Ver desglose completo",
    tenderTitle: "Documentación para licitaciones",
    tenderSubtitle:
      "Por motivos de confidencialidad y seguridad, los certificados administrativos completos se entregan directamente bajo solicitud verificada a promotores y estudios de ingeniería.",
    tenderContactBtn: "Solicitar dosier",
    tenderWhatsappBtn: "WhatsApp Pro",
    tenderWhatsappMsg:
      "Hola TANKECH, me gustaría solicitar su dosier oficial de cualificación y clasificación BTP para un proyecto o licitación.",
    footerLinkLabel: "Cualificaciones y Clases BTP",
  },
};

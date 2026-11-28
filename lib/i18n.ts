// ============================================================
// TANKECH — Multi-language UI dictionary (FR / AR / EN / ES)
// ============================================================

export type Locale = "fr" | "ar" | "en" | "es";

export const SUPPORTED_LOCALES: Locale[] = ["fr", "ar", "en", "es"];

export const LOCALE_META: Record<
  Locale,
  {
    code: string;
    label: string;
    nativeLabel: string;
    dir: "ltr" | "rtl";
    numberLocale: string;
  }
> = {
  fr: {
    code: "FR",
    label: "French",
    nativeLabel: "Français",
    dir: "ltr",
    numberLocale: "fr-MA",
  },
  ar: {
    code: "AR",
    label: "Arabic",
    nativeLabel: "العربية",
    dir: "rtl",
    numberLocale: "ar-MA",
  },
  en: {
    code: "EN",
    label: "English",
    nativeLabel: "English",
    dir: "ltr",
    numberLocale: "en-US",
  },
  es: {
    code: "ES",
    label: "Spanish",
    nativeLabel: "Español",
    dir: "ltr",
    numberLocale: "es-ES",
  },
};

export interface Dictionary {
  common: {
    tagline: string;
    companyDesc: string;
    address: string;
    emergencyLabel: string;
    whatsapp: string;
    call: string;
    callNow: string;
    requestQuote: string;
    requestFreeQuote: string;
    requestSimilarQuote: string;
    close: string;
    previous: string;
    next: string;
    all: string;
    details: string;
    before: string;
    after: string;
    beforeAfter: string;
    steps: string;
    progressPhotos: string;
    tangerNorthMorocco: string;
    freeQuote24h: string;
    certifiedArtisans: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    languageLabel: string;
    menu: string;
    whatsappAria: string;
  };
  hero: {
    badgePrefix: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
  };
  servicesGrid: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    freeQuoteBtn: string;
    detailsBtn: string;
    noResultsTitle: string;
    noResultsSubtitle: string;
  };
  stats: {
    items: [
      { value: number; suffix: string; label: string },
      { value: number; suffix: string; label: string },
      { value: number; suffix: string; label: string },
      { value: number; suffix: string; label: string },
    ];
  };
  budget: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    areaAria: string;
    indicativeBadge: string;
    estimatedBudget: string;
    surfaceLabel: string;
    finishLabel: string;
    avgTimelineLabel: string;
    ctaPreciseQuote: string;
    ctaWhatsapp: string;
    disclaimer: string;
    projectTypes: Record<
      string,
      { label: string; weeksRange: string; unitLabel: string }
    >;
    tiers: Record<string, { label: string; desc: string }>;
    summaryPrefix: string;
    whatsappIntro: string;
    whatsappOutro: string;
  };
  whyUs: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    reasons: { title: string; description: string }[];
  };
  projects: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    subtitle: string;
    viewProgress: string;
    viewDetailsAndSteps: string;
  };
  testimonials: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    prevAria: string;
    nextAria: string;
    dotAria: string;
  };
  faq: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    items: { q: string; a: string }[];
  };
  homeEmergency: {
    title: string;
    subtitle: string;
    callBtn: string;
    whatsappBtn: string;
    whatsappMsg: string;
  };
  servicesPage: {
    badge: string;
    titleSuffix: string;
    titleHighlight: string;
    subtitle: string;
    bottomTitle: string;
    bottomSubtitle: string;
    contactBtn: string;
  };
  serviceDetail: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    emergency247: string;
    inTangier: string;
    specializedCount: string;
    includedBadge: string;
    ourWorkIn: string;
    trustGuaranteedTitle: string;
    trustGuaranteedDesc: string;
    trustQuoteTitle: string;
    trustQuoteDesc: string;
    trustRegionTitle: string;
    trustRegionDesc: string;
    relatedProjectsTitle: string;
    viewProjectSteps: string;
    reviewsTitle: string;
    quoteTitle: string;
    quoteSubtitle: string;
    otherServicesTitle: string;
    whatsappServiceMsg: string;
  };
  projectDetail: {
    breadcrumbProjects: string;
    beforeAfterBadge: string;
    locationLabel: string;
    surfaceLabel: string;
    durationLabel: string;
    yearLabel: string;
    sliderHint: string;
    deliveredTitle: string;
    progressBadge: string;
    progressTitlePart1: string;
    progressTitleHighlight: string;
    progressSubtitle: string;
    seeService: string;
    allStages: string;
    stepLabel: string;
    enlargePhoto: string;
    transparentTitle: string;
    transparentDesc: string;
    materialsTitle: string;
    materialsDesc: string;
    deadlinesTitle: string;
    deadlinesDesc: string;
    quoteBadge: string;
    quoteTitle: string;
    quoteSubtitle: string;
    otherTitlePart1: string;
    otherTitleHighlight: string;
    backToAllProjects: string;
    whatsappProjectMsg: string;
    defaultQuoteMsg: string;
  };
  about: {
    badge: string;
    heroLine1: string;
    heroHighlight1: string;
    heroLine2: string;
    heroHighlight2: string;
    heroSubtitle: string;
    storyTitle: string;
    storyParagraphs: [string, string, string];
    valuesPart1: string;
    valuesHighlight: string;
    values: { title: string; text: string }[];
    timelinePart1: string;
    timelineHighlight: string;
    timeline: { year: string; title: string; text: string }[];
    certPart1: string;
    certHighlight: string;
    certs: { title: string; text: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  contact: {
    badge: string;
    heroPart1: string;
    heroHighlight: string;
    heroSubtitle: string;
    emergencyTitle: string;
    emergencySubtitle: string;
    infoTitle: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    hoursLabel: string;
    hoursValue: string;
    hoursEmergency: string;
    mapTitle: string;
  };
  contactForm: {
    title: string;
    fullName: string;
    phone: string;
    emailOptional: string;
    selectService: string;
    city: string;
    describeProject: string;
    submitBtn: string;
    sending: string;
    footnote: string;
    successDeliveredTitle: string;
    successWhatsappTitle: string;
    successDeliveredDesc: string;
    successWhatsappDesc: string;
    followOnWhatsapp: string;
    openWhatsapp: string;
    newRequest: string;
    genericError: string;
    networkError: string;
  };
  quoteModal: {
    titlePrefix: string;
    subtitle: string;
    desiredServices: string;
    yourDetails: string;
    submitBtn: string;
    orCallDirectly: string;
  };
  footer: {
    ctaTitle: string;
    ctaSubtitle: string;
    servicesHeading: string;
    quickLinksHeading: string;
    contactHeading: string;
    ourServices: string;
    contactQuote: string;
    budgetSimulator: string;
    rightsReserved: string;
    backToTop: string;
    brochureFooter: string;
    brochureLight: string;
    brochureDark: string;
    brochurePopupAlert: string;
  };
  tracking: {
    invalidTitle: string;
    invalidFallback: string;
    contactTankech: string;
    backToSite: string;
    secureSpace: string;
    title: string;
    pinPrompt: string;
    pinPlaceholder: string;
    verifying: string;
    unlockBtn: string;
    forgotPin: string;
    askWhatsapp: string;
    privateTracking: string;
    updatedOn: string;
    hello: string;
    startLabel: string;
    estimatedDelivery: string;
    globalProgress: string;
    updatedByManager: string;
    milestones: [string, string, string, string, string];
    photosTitle: string;
    noPhotosYet: string;
    statuses: Record<string, string>;
  };
}

export const translations: Record<Locale, Dictionary> = {
  fr: {
    common: {
      tagline: "Construction, Rénovation & Services Tous Corps d'État",
      companyDesc:
        "Votre partenaire de confiance en construction, rénovation, aménagement et services techniques à Tanger et dans tout le Nord du Maroc.",
      address: "Tanger, Maroc",
      emergencyLabel: "Urgence 24/7",
      whatsapp: "WhatsApp",
      call: "Appeler",
      callNow: "Appeler Maintenant",
      requestQuote: "Demander un Devis",
      requestFreeQuote: "Demander un Devis Gratuit",
      requestSimilarQuote: "Demander un Devis Similaire",
      close: "Fermer",
      previous: "Précédent",
      next: "Suivant",
      all: "Tous",
      details: "Détails",
      before: "Avant",
      after: "Après",
      beforeAfter: "Avant/Après",
      steps: "étapes",
      progressPhotos: "photos d'avancement",
      tangerNorthMorocco: "Tanger & Nord du Maroc",
      freeQuote24h: "Devis gratuit sous 24h",
      certifiedArtisans: "Artisans certifiés",
    },
    nav: {
      home: "Accueil",
      services: "Services",
      about: "À Propos",
      contact: "Contact",
      languageLabel: "Choisir la langue",
      menu: "Menu",
      whatsappAria: "Contactez-nous sur WhatsApp",
    },
    hero: {
      badgePrefix: "Basé à",
      titleLine1: "Construisons",
      titleLine2: "votre vision",
      subtitle:
        "Construction, rénovation, aménagement — TANKECH réalise vos projets avec expertise et engagement. Du gros œuvre aux finitions, un interlocuteur unique pour un résultat clé en main.",
      ctaPrimary: "Demander un Devis Gratuit",
      ctaWhatsapp: "WhatsApp",
    },
    servicesGrid: {
      badge: "Nos Services",
      titlePart1: "Des solutions complètes",
      titleHighlight: "pour chaque projet",
      subtitle:
        "De la construction neuve au petit bricolage, TANKECH couvre tous vos besoins avec des artisans qualifiés et des garanties solides.",
      searchPlaceholder:
        "Rechercher un service… (ex: époxy, tadelakt, piscine, fuite)",
      freeQuoteBtn: "Devis Gratuit",
      detailsBtn: "Détails",
      noResultsTitle: "Aucun service trouvé",
      noResultsSubtitle: "Essayez un autre mot-clé ou catégorie.",
    },
    stats: {
      items: [
        { value: 67, suffix: "+", label: "Projets Réalisés" },
        { value: 7, suffix: "+", label: "Ans d'Expérience" },
        { value: 98, suffix: "%", label: "Clients Satisfaits" },
        { value: 24, suffix: "/7", label: "Disponibilité Urgence" },
      ],
    },
    budget: {
      badge: "Simulateur de Budget",
      titlePart1: "Estimez votre projet",
      titleHighlight: "en 30 secondes",
      subtitle:
        "Obtenez une première fourchette budgétaire indicative en Dirhams (DH) adaptée au marché de Tanger, avant votre visite technique gratuite.",
      step1: "1. Type de travaux",
      step2: "2. Surface estimée",
      step3: "3. Niveau de finition",
      areaAria: "Surface en mètres carrés",
      indicativeBadge: "Estimation Indicative",
      estimatedBudget: "Budget estimé",
      surfaceLabel: "Surface",
      finishLabel: "Gamme de finition",
      avgTimelineLabel: "Délai moyen",
      ctaPreciseQuote: "Recevoir un Devis Précis",
      ctaWhatsapp: "Envoyer sur WhatsApp",
      disclaimer:
        "Estimation non contractuelle — visite & devis définitif 100% gratuits à Tanger.",
      projectTypes: {
        renovation: {
          label: "Rénovation Complète",
          weeksRange: "4 à 8 semaines",
          unitLabel: "m²",
        },
        "gros-oeuvre": {
          label: "Construction Neuve (Gros Œuvre)",
          weeksRange: "4 à 9 mois",
          unitLabel: "m²",
        },
        epoxy: {
          label: "Sol Résine Époxy",
          weeksRange: "3 à 7 jours",
          unitLabel: "m²",
        },
        peinture: {
          label: "Peinture & Tadelakt",
          weeksRange: "4 à 10 jours",
          unitLabel: "m²",
        },
        "salle-de-bain": {
          label: "Salle de Bain / Cuisine",
          weeksRange: "2 à 3 semaines",
          unitLabel: "m²",
        },
        "plomb-elec": {
          label: "Plomberie / Électricité Complète",
          weeksRange: "1 à 3 semaines",
          unitLabel: "m²",
        },
      },
      tiers: {
        standard: {
          label: "Standard",
          desc: "Qualité durable & maîtrisée",
        },
        standing: {
          label: "Haut Standing",
          desc: "Matériaux premium & finitions soignées",
        },
        luxe: {
          label: "Luxe / Sur-mesure",
          desc: "Tadelakt, domotique, prestations d'exception",
        },
      },
      summaryPrefix: "Estimation en ligne TANKECH",
      whatsappIntro: "Bonjour TANKECH,",
      whatsappOutro: "Je souhaite planifier une visite technique gratuite.",
    },
    whyUs: {
      badge: "Pourquoi TANKECH",
      titlePart1: "Des garanties qui",
      titleHighlight: "font la différence",
      reasons: [
        {
          title: "Garantie Décennale",
          description:
            "Tous nos travaux de gros œuvre sont couverts par notre garantie décennale pour votre tranquillité.",
        },
        {
          title: "Urgence 24/7",
          description:
            "Plomberie, électricité — nos équipes interviennent en urgence à toute heure, 7 jours sur 7.",
        },
        {
          title: "Finition Artisanale",
          description:
            "Nos artisans maîtrisent les techniques traditionnelles marocaines : tadelakt, zellige, bois de cèdre.",
        },
        {
          title: "Équipe Qualifiée",
          description:
            "Maçons, électriciens, plombiers, peintres — chaque corps de métier est représenté par des experts.",
        },
        {
          title: "Devis Gratuit & Transparent",
          description:
            "Pas de surprise : nos devis sont détaillés, gratuits et sans engagement.",
        },
        {
          title: "Suivi Personnalisé",
          description:
            "Un chef de projet dédié vous accompagne du début à la fin de votre chantier.",
        },
      ],
    },
    projects: {
      badge: "Nos Réalisations",
      titlePart1: "Nos",
      titleHighlight: "Projets",
      titlePart2: "Récents",
      subtitle:
        "Découvrez la transformation réelle de nos chantiers — cliquez sur un projet pour explorer ses détails et ses photos d'étapes du début à la livraison.",
      viewProgress: "Voir l'avancement",
      viewDetailsAndSteps: "Voir les détails & étapes",
    },
    testimonials: {
      badge: "Témoignages",
      titlePart1: "Ce que disent",
      titleHighlight: "nos clients",
      prevAria: "Témoignage précédent",
      nextAria: "Témoignage suivant",
      dotAria: "Afficher le témoignage",
    },
    faq: {
      badge: "FAQ",
      titlePart1: "Questions",
      titleHighlight: "Fréquentes",
      items: [
        {
          q: "Comment demander un devis ?",
          a: "C'est simple ! Cliquez sur le bouton « Demander un Devis » présent sur chaque page, remplissez le formulaire avec les détails de votre projet, et nous vous recontactons sous 24h. Vous pouvez aussi nous appeler directement ou envoyer un message WhatsApp.",
        },
        {
          q: "Quels sont vos délais d'intervention ?",
          a: "Pour les urgences (plomberie, électricité), nous intervenons sous 45 minutes à 2h. Pour les projets de construction ou rénovation, un planning détaillé est établi lors du devis et nous nous engageons à le respecter.",
        },
        {
          q: "Proposez-vous une garantie sur vos travaux ?",
          a: "Oui ! Tous nos travaux de gros œuvre bénéficient d'une garantie décennale. Les autres travaux sont couverts par une garantie biennale. Nous fournissons tous les certificats d'assurance nécessaires.",
        },
        {
          q: "Intervenez-vous uniquement à Tanger ?",
          a: "Nous sommes basés à Tanger mais intervenons dans toute la région du Nord (Tétouan, Al Hoceima, Chefchaouen, Ksar El Kébir). Pour les projets importants, nous pouvons nous déplacer dans d'autres villes.",
        },
        {
          q: "Quel est le montant minimum pour faire appel à vos services ?",
          a: "Il n'y a pas de montant minimum ! Que ce soit pour un petit dépannage ou un grand projet de construction, nous traitons chaque demande avec la même attention. Le devis est toujours gratuit et sans engagement.",
        },
        {
          q: "Comment se passe le paiement ?",
          a: "Le paiement se fait par étapes selon l'avancement du chantier (acompte, étapes intermédiaires, solde à la réception). Nous acceptons les virements, chèques et espèces. Des facilités de paiement peuvent être étudiées pour les projets importants.",
        },
      ],
    },
    homeEmergency: {
      title: "Urgence plomberie ou électricité ?",
      subtitle:
        "Notre équipe intervient en moins de 2 heures, 24h/24 et 7j/7 à Tanger et environs.",
      callBtn: "Appeler Maintenant",
      whatsappBtn: "WhatsApp Urgence",
      whatsappMsg:
        "Bonjour TANKECH, j'ai une urgence plomberie/électricité.",
    },
    servicesPage: {
      badge: "Nos Services",
      titleSuffix: "domaines d'expertise,",
      titleHighlight: "un seul interlocuteur",
      subtitle:
        "Sélectionnez un service ci-dessous pour découvrir toutes nos prestations détaillées et demander votre devis gratuit à Tanger.",
      bottomTitle: "Vous ne trouvez pas votre service ?",
      bottomSubtitle:
        "Contactez-nous et décrivez votre projet. Nous trouvons toujours la solution adaptée.",
      contactBtn: "Contactez-nous",
    },
    serviceDetail: {
      breadcrumbHome: "Accueil",
      breadcrumbServices: "Services",
      emergency247: "Intervention 24h/24 & 7j/7",
      inTangier: "à Tanger",
      specializedCount: "prestations spécialisées • Tanger",
      includedBadge: "Prestations incluses",
      ourWorkIn: "Nos travaux en",
      trustGuaranteedTitle: "Travail Garanti",
      trustGuaranteedDesc:
        "Artisans qualifiés, matériaux durables et garantie sur nos réalisations.",
      trustQuoteTitle: "Devis Gratuit sous 24h",
      trustQuoteDesc:
        "Visite technique sur place à Tanger et devis transparent sans engagement.",
      trustRegionTitle: "Tanger & Nord du Maroc",
      trustRegionDesc:
        "Intervention à Tanger, Tétouan, Assilah, Martil, Fnideq et environs.",
      relatedProjectsTitle: "Réalisations en",
      viewProjectSteps: "Voir les étapes du projet",
      reviewsTitle: "Avis clients —",
      quoteTitle: "Demander un devis pour",
      quoteSubtitle:
        "Décrivez votre besoin et recevez une estimation gratuite sous 24h.",
      otherServicesTitle: "Découvrir nos autres services",
      whatsappServiceMsg: "Bonjour TANKECH, je souhaite un devis pour :",
    },
    projectDetail: {
      breadcrumbProjects: "Nos Projets",
      beforeAfterBadge: "Comparateur Avant/Après",
      locationLabel: "Localisation",
      surfaceLabel: "Surface",
      durationLabel: "Durée",
      yearLabel: "Année",
      sliderHint:
        "Faites glisser le curseur pour comparer l'état Avant et le résultat Après",
      deliveredTitle: "Résultat livré clé en main",
      progressBadge: "Avancement du chantier",
      progressTitlePart1: "Les étapes de",
      progressTitleHighlight: "réalisation",
      progressSubtitle:
        "Suivez en images comment notre équipe a mené ce projet du démarrage jusqu'à la livraison finale — cliquez sur une photo pour l'agrandir.",
      seeService: "Voir le service",
      allStages: "Toutes les étapes",
      stepLabel: "Étape",
      enlargePhoto: "Agrandir la photo",
      transparentTitle: "Suivi Transparent",
      transparentDesc:
        "Chaque client reçoit un espace privé de suivi avec photos d'avancement en temps réel.",
      materialsTitle: "Matériaux & Finitions",
      materialsDesc:
        "Contrôle qualité à chaque phase, du gros œuvre jusqu'aux dernières finitions.",
      deadlinesTitle: "Respect des Délais",
      deadlinesDesc:
        "Planning clair établi dès le devis, respecté par nos équipes qualifiées à Tanger.",
      quoteBadge: "Votre projet à Tanger",
      quoteTitle: "Un projet similaire en tête ?",
      quoteSubtitle:
        "Demandez votre estimation gratuite — notre équipe vous répond sous 24h avec un devis détaillé.",
      otherTitlePart1: "Autres",
      otherTitleHighlight: "réalisations récentes",
      backToAllProjects: "Retour à tous les projets",
      whatsappProjectMsg: "Bonjour TANKECH, j'ai vu votre réalisation",
      defaultQuoteMsg:
        "Bonjour TANKECH, je souhaite un devis pour un projet similaire à",
    },
    about: {
      badge: "À Propos",
      heroLine1: "Construire avec",
      heroHighlight1: "passion",
      heroLine2: "livrer avec",
      heroHighlight2: "excellence",
      heroSubtitle:
        "Depuis notre création, TANKECH s'engage à offrir des services de construction et rénovation d'exception à Tanger et dans tout le Nord du Maroc.",
      storyTitle: "Notre Histoire",
      storyParagraphs: [
        "TANKECH est née de la conviction qu'il manquait à Tanger une entreprise capable d'offrir tous les corps de métier du bâtiment sous un même toit, avec un niveau de qualité et de service digne des meilleures entreprises internationales.",
        "Fondée par des professionnels passionnés du bâtiment, notre entreprise a grandi organiquement, recrutant les meilleurs artisans de chaque spécialité : maçons, plombiers, électriciens, peintres, menuisiers.",
        "Aujourd'hui, TANKECH est synonyme de fiabilité, de garantie décennale et de finition artisanale. Chaque projet — du plus petit dépannage à la construction complète d'une villa — bénéficie de la même attention et du même engagement.",
      ],
      valuesPart1: "Nos",
      valuesHighlight: "Valeurs",
      values: [
        {
          title: "Engagement & Confiance",
          text: "Chaque projet est traité avec le plus grand sérieux. Notre garantie décennale et nos certifications parlent pour nous.",
        },
        {
          title: "Excellence & Précision",
          text: "Nous visons la perfection dans chaque détail — du gros œuvre aux finitions artisanales.",
        },
        {
          title: "Respect du Client",
          text: "Écoute, transparence et suivi personnalisé : votre satisfaction est notre priorité.",
        },
        {
          title: "Respect des Délais",
          text: "Un planning rigoureux et une équipe organisée pour livrer dans les temps, sans compromis sur la qualité.",
        },
      ],
      timelinePart1: "Notre",
      timelineHighlight: "Parcours",
      timeline: [
        {
          year: "2019",
          title: "Création de TANKECH",
          text: "Fondation à Tanger avec une équipe de 5 artisans passionnés.",
        },
        {
          year: "2020",
          title: "Expansion des Services",
          text: "Ajout de plomberie, électricité et peinture à notre offre.",
        },
        {
          year: "2022",
          title: "Service d'Urgence 24/7",
          text: "Lancement de notre service d'intervention rapide disponible 24h/24.",
        },
        {
          year: "2024",
          title: "Couverture Régionale",
          text: "Intervention dans tout le Nord du Maroc : Tanger, Tétouan, Al Hoceima.",
        },
        {
          year: "2026",
          title: "67+ Projets Réalisés",
          text: "Plus de 67 projets livrés avec 7 ans d'expérience et 98% de satisfaction client.",
        },
      ],
      certPart1: "Certifications &",
      certHighlight: "Garanties",
      certs: [
        {
          title: "Garantie Décennale",
          text: "Couverture complète pour tous les travaux de gros œuvre pendant 10 ans.",
        },
        {
          title: "Artisans Certifiés",
          text: "Tous nos artisans sont qualifiés et formés aux normes en vigueur.",
        },
        {
          title: "Mise aux Normes",
          text: "Installations électriques et plomberie conformes aux normes marocaines.",
        },
      ],
      ctaTitle: "Envie de travailler avec nous ?",
      ctaSubtitle:
        "Contactez-nous pour discuter de votre projet — devis gratuit et sans engagement.",
    },
    contact: {
      badge: "Contact",
      heroPart1: "Parlons de votre",
      heroHighlight: "projet",
      heroSubtitle:
        "Demandez votre devis gratuit en remplissant le formulaire ci-dessous ou contactez-nous directement par téléphone ou WhatsApp.",
      emergencyTitle: "Urgence Plomberie / Électricité ?",
      emergencySubtitle:
        "Intervention rapide 24h/24 — appelez ou WhatsApp",
      infoTitle: "Informations de Contact",
      phoneLabel: "Téléphone",
      emailLabel: "Email",
      addressLabel: "Adresse",
      hoursLabel: "Horaires",
      hoursValue: "Lun–Sam : 8h–20h",
      hoursEmergency: "Urgence 24/7",
      mapTitle: "Localisation TANKECH à Tanger",
    },
    contactForm: {
      title: "Demander un Devis Gratuit",
      fullName: "Nom complet *",
      phone: "Téléphone *",
      emailOptional: "Email (optionnel)",
      selectService: "Sélectionnez un service",
      city: "Ville",
      describeProject: "Décrivez votre projet…",
      submitBtn: "Envoyer la Demande",
      sending: "Envoi en cours…",
      footnote: "Devis gratuit et sans engagement — réponse sous 24h",
      successDeliveredTitle: "Demande envoyée !",
      successWhatsappTitle: "Demande prête sur WhatsApp !",
      successDeliveredDesc:
        "Votre demande de devis a bien été enregistrée. Nous vous recontactons sous 24h.",
      successWhatsappDesc:
        "WhatsApp s'est ouvert avec votre message pré-rempli. Envoyez-le pour recevoir votre devis sous 24h.",
      followOnWhatsapp: "Suivre aussi sur WhatsApp",
      openWhatsapp: "Ouvrir WhatsApp",
      newRequest: "Nouvelle demande",
      genericError:
        "Une erreur est survenue. Vous pouvez nous contacter via WhatsApp.",
      networkError:
        "Impossible de joindre le serveur. Veuillez réessayer ou utiliser WhatsApp.",
    },
    quoteModal: {
      titlePrefix: "Devis —",
      subtitle: "Sélectionnez les services et remplissez vos coordonnées",
      desiredServices: "Services souhaités",
      yourDetails: "Vos coordonnées",
      submitBtn: "Envoyer la Demande de Devis",
      orCallDirectly: "Ou appelez directement",
    },
    footer: {
      ctaTitle: "Prêt à construire votre projet ?",
      ctaSubtitle: "Demandez un devis gratuit — réponse sous 24h.",
      servicesHeading: "Services",
      quickLinksHeading: "Liens Rapides",
      contactHeading: "Contact",
      ourServices: "Nos Services",
      contactQuote: "Contact & Devis",
      budgetSimulator: "Simulateur de Budget",
      rightsReserved: "Tous droits réservés.",
      backToTop: "Retour en haut",
      brochureFooter: "Plaquette TANKECH (PDF)",
      brochureLight: "Plaquette PDF",
      brochureDark: "Télécharger notre Plaquette (PDF)",
      brochurePopupAlert:
        "Autorisez l'ouverture des fenêtres pop-up pour télécharger la plaquette PDF.",
    },
    tracking: {
      invalidTitle: "Lien indisponible",
      invalidFallback: "Ce lien de suivi est invalide ou désactivé.",
      contactTankech: "Contacter TANKECH",
      backToSite: "Retour au site TANKECH",
      secureSpace: "Espace Client Sécurisé",
      title: "Suivi de votre chantier",
      pinPrompt:
        "Saisissez le code PIN à 4 chiffres transmis par votre chef de projet TANKECH.",
      pinPlaceholder: "••••",
      verifying: "Vérification…",
      unlockBtn: "Accéder à mon suivi",
      forgotPin: "Code oublié ?",
      askWhatsapp: "Demander sur WhatsApp",
      privateTracking: "Suivi de Chantier Privé",
      updatedOn: "Mis à jour le",
      hello: "Bonjour",
      startLabel: "Début :",
      estimatedDelivery: "Livraison estimée :",
      globalProgress: "Avancement global des travaux",
      updatedByManager: "Actualisé directement par votre chef de chantier",
      milestones: [
        "Préparation",
        "Gros Œuvre",
        "Second Œuvre",
        "Finitions",
        "Livraison",
      ],
      photosTitle: "Photos d'avancement",
      noPhotosYet:
        "Les premières photos de votre chantier seront publiées ici dès le démarrage des étapes.",
      statuses: {
        planifie: "Planifié",
        en_cours: "En cours",
        en_pause: "En pause",
        termine: "Terminé",
        annule: "Annulé",
      },
    },
  },

  ar: {
    common: {
      tagline: "البناء، التجديد وجميع أشغال التهيئة",
      companyDesc:
        "شريككم الموثوق في البناء والتجديد والتهيئة والخدمات التقنية في طنجة وجميع أنحاء شمال المغرب.",
      address: "طنجة، المغرب",
      emergencyLabel: "طوارئ 24/7",
      whatsapp: "واتساب",
      call: "اتصال",
      callNow: "اتصل الآن",
      requestQuote: "اطلب عرض سعر",
      requestFreeQuote: "اطلب عرض سعر مجاني",
      requestSimilarQuote: "اطلب عرض سعر لمشروع مماثل",
      close: "إغلاق",
      previous: "السابق",
      next: "التالي",
      all: "الكل",
      details: "التفاصيل",
      before: "قبل",
      after: "بعد",
      beforeAfter: "قبل / بعد",
      steps: "مراحل",
      progressPhotos: "صور مراحل الإنجاز",
      tangerNorthMorocco: "طنجة وشمال المغرب",
      freeQuote24h: "عرض سعر مجاني خلال 24 ساعة",
      certifiedArtisans: "حرفيون معتمدون",
    },
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      about: "من نحن",
      contact: "اتصل بنا",
      languageLabel: "اختر اللغة",
      menu: "القائمة",
      whatsappAria: "تواصل معنا عبر واتساب",
    },
    hero: {
      badgePrefix: "مقرنا في",
      titleLine1: "نبني معاً",
      titleLine2: "رؤيتك على أرض الواقع",
      subtitle:
        "البناء، التجديد والتهيئة — تنفذ TANKECH مشاريعكم بخبرة والتزام. من الأشغال الكبرى إلى أدق التشطيبات، مخاطب واحد لتسليم مشروعك جاهزاً بالمفتاح.",
      ctaPrimary: "اطلب عرض سعر مجاني",
      ctaWhatsapp: "واتساب",
    },
    servicesGrid: {
      badge: "خدماتنا",
      titlePart1: "حلول متكاملة",
      titleHighlight: "لكل مشروع",
      subtitle:
        "من البناء الجديد إلى أعمال الصيانة اليومية، تغطي TANKECH جميع احتياجاتكم بحرفيين مؤهلين وضمانات قوية.",
      searchPlaceholder: "ابحث عن خدمة… (مثال: إيبوكسي، تدلاكت، مسبح، تسرب)",
      freeQuoteBtn: "عرض سعر مجاني",
      detailsBtn: "التفاصيل",
      noResultsTitle: "لم يتم العثور على خدمة",
      noResultsSubtitle: "جرّب كلمة بحث أخرى أو فئة مختلفة.",
    },
    stats: {
      items: [
        { value: 67, suffix: "+", label: "مشروع منجز" },
        { value: 7, suffix: "+", label: "سنوات من الخبرة" },
        { value: 98, suffix: "%", label: "عملاء راضون" },
        { value: 24, suffix: "/7", label: "خدمة طوارئ متواصلة" },
      ],
    },
    budget: {
      badge: "حاسبة الميزانية",
      titlePart1: "قدّر تكلفة مشروعك",
      titleHighlight: "في 30 ثانية",
      subtitle:
        "احصل على تقدير أولي للميزانية بالدرهم المغربي (DH) مناسب لسوق طنجة، قبل زيارتنا التقنية المجانية.",
      step1: "1. نوع الأشغال",
      step2: "2. المساحة التقديرية",
      step3: "3. مستوى التشطيب",
      areaAria: "المساحة بالمتر المربع",
      indicativeBadge: "تقدير أولي",
      estimatedBudget: "الميزانية التقديرية",
      surfaceLabel: "المساحة",
      finishLabel: "مستوى التشطيب",
      avgTimelineLabel: "المدة المتوقعة",
      ctaPreciseQuote: "احصل على عرض سعر دقيق",
      ctaWhatsapp: "إرسال عبر واتساب",
      disclaimer:
        "تقدير غير تعاقدي — المعاينة وعرض السعر النهائي مجانيان 100% في طنجة.",
      projectTypes: {
        renovation: {
          label: "تجديد شامل",
          weeksRange: "4 إلى 8 أسابيع",
          unitLabel: "م²",
        },
        "gros-oeuvre": {
          label: "بناء جديد (الأشغال الكبرى)",
          weeksRange: "4 إلى 9 أشهر",
          unitLabel: "م²",
        },
        epoxy: {
          label: "أرضيات راتنج الإيبوكسي",
          weeksRange: "3 إلى 7 أيام",
          unitLabel: "م²",
        },
        peinture: {
          label: "الصباغة والتدلاكت",
          weeksRange: "4 إلى 10 أيام",
          unitLabel: "م²",
        },
        "salle-de-bain": {
          label: "حمام / مطبخ",
          weeksRange: "2 إلى 3 أسابيع",
          unitLabel: "م²",
        },
        "plomb-elec": {
          label: "السباكة / الكهرباء الشاملة",
          weeksRange: "1 إلى 3 أسابيع",
          unitLabel: "م²",
        },
      },
      tiers: {
        standard: {
          label: "قياسي",
          desc: "جودة عالية وتكلفة مدروسة",
        },
        standing: {
          label: "فاخر (Haut Standing)",
          desc: "مواد ممتازة وتشطيبات متقنة",
        },
        luxe: {
          label: "فخم / حسب الطلب",
          desc: "تدلاكت، منزل ذكي وتشطيبات استثنائية",
        },
      },
      summaryPrefix: "تقدير عبر موقع TANKECH",
      whatsappIntro: "السلام عليكم TANKECH،",
      whatsappOutro: "أرغب في حجز زيارة تقنية مجانية.",
    },
    whyUs: {
      badge: "لماذا TANKECH",
      titlePart1: "ضمانات حقيقية",
      titleHighlight: "تصنع الفارق",
      reasons: [
        {
          title: "الضمان العشري",
          description:
            "جميع أشغال البناء والأشغال الكبرى مغطاة بالضمان العشري لراحة بالكم التامة.",
        },
        {
          title: "طوارئ 24/7",
          description:
            "السباكة والكهرباء — فرقنا تتدخل بشكل مستعجل على مدار الساعة وطوال أيام الأسبوع.",
        },
        {
          title: "تشطيب حرفي أصيل",
          description:
            "حرفيونا يتقنون الفنون المغربية التقليدية: التدلاكت، الزليج وخشب الأرز.",
        },
        {
          title: "فريق مؤهل ومتكامل",
          description:
            "بناؤون، كهربائيون، سباكون وصباغون — كل تخصص يشرف عليه خبراء متمرسون.",
        },
        {
          title: "عرض سعر مجاني وشفاف",
          description:
            "بدون مفاجآت: عروض أسعارنا مفصلة، مجانية وبدون أي التزام.",
        },
        {
          title: "متابعة شخصية للمشروع",
          description:
            "مسؤول مشروع مخصص يرافقكم خطوة بخطوة من البداية حتى تسليم المفاتيح.",
        },
      ],
    },
    projects: {
      badge: "إنجازاتنا",
      titlePart1: "أحدث",
      titleHighlight: "مشاريعنا",
      titlePart2: "المنجزة",
      subtitle:
        "اكتشفوا التحول الحقيقي لأوراشنا — اضغطوا على أي مشروع لاستكشاف تفاصيله وصور مراحل الإنجاز من البداية حتى التسليم.",
      viewProgress: "عرض مراحل الإنجاز",
      viewDetailsAndSteps: "عرض التفاصيل والمراحل",
    },
    testimonials: {
      badge: "آراء العملاء",
      titlePart1: "ماذا يقول",
      titleHighlight: "عملاؤنا عنا",
      prevAria: "الرأي السابق",
      nextAria: "الرأي التالي",
      dotAria: "عرض الرأي رقم",
    },
    faq: {
      badge: "الأسئلة الشائعة",
      titlePart1: "أسئلة",
      titleHighlight: "متكررة",
      items: [
        {
          q: "كيف أطلب عرض سعر؟",
          a: "الأمر بسيط جداً! اضغط على زر « اطلب عرض سعر » الموجود في كل صفحة، املأ الاستمارة بتفاصيل مشروعك وسنتواصل معك خلال 24 ساعة. يمكنك أيضاً الاتصال بنا مباشرة أو مراسلتنا عبر واتساب.",
        },
        {
          q: "ما هي مدة التدخل لديكم؟",
          a: "بالنسبة لحالات الطوارئ (السباكة والكهرباء)، نتدخل خلال 45 دقيقة إلى ساعتين. أما مشاريع البناء أو التجديد، فنضع جدولاً زمنياً واضحاً مع عرض السعر ونلتزم به بدقة.",
        },
        {
          q: "هل تقدمون ضماناً على الأشغال؟",
          a: "نعم! جميع أعمال الأشغال الكبرى مشمولة بالضمان العشري، كما نقدم ضماناً على باقي الأشغال مع توفير كافة الشهادات اللازمة.",
        },
        {
          q: "هل تعملون في طنجة فقط؟",
          a: "مقرنا في طنجة ونغطي كافة مدن الشمال (تطوان، أصيلة، مرتيل، الفنيدق، شفشاون، الحسيمة). وللمشاريع الكبرى يمكننا التنقل إلى مدن أخرى.",
        },
        {
          q: "هل هناك حد أدنى للطلب؟",
          a: "لا يوجد أي حد أدنى! سواء تعلق الأمر بإصلاح بسيط أو بناء فيلا كاملة، نمنح كل طلب نفس العناية والاهتمام، وعرض السعر مجاني دائماً.",
        },
        {
          q: "كيف تتم عملية الدفع؟",
          a: "يتم الدفع على دفعات حسب تقدم الأشغال (تسبيق، دفعات مرحلية، والرصيد المتبقي عند الاستلام). نقبل التحويل البنكي، الشيك والنقد.",
        },
      ],
    },
    homeEmergency: {
      title: "حالة طوارئ في السباكة أو الكهرباء؟",
      subtitle:
        "فريقنا يتدخل في أقل من ساعتين، 24 ساعة / 7 أيام في طنجة والنواحي.",
      callBtn: "اتصل الآن",
      whatsappBtn: "واتساب الطوارئ",
      whatsappMsg: "السلام عليكم TANKECH، لدي حالة طوارئ في السباكة أو الكهرباء.",
    },
    servicesPage: {
      badge: "خدماتنا",
      titleSuffix: "مجالات خبرة،",
      titleHighlight: "ومخاطب واحد",
      subtitle:
        "اختر الخدمة المناسبة أدناه لاكتشاف جميع الأشغال المفصلة وطلب عرض سعر مجاني في طنجة.",
      bottomTitle: "لم تجد الخدمة التي تبحث عنها؟",
      bottomSubtitle:
        "تواصل معنا واشرح لنا مشروعك، وسنجد لك دائماً الحل الأمثل.",
      contactBtn: "اتصل بنا",
    },
    serviceDetail: {
      breadcrumbHome: "الرئيسية",
      breadcrumbServices: "خدماتنا",
      emergency247: "تدخل مستعجل 24/7",
      inTangier: "في طنجة",
      specializedCount: "خدمة متخصصة • طنجة",
      includedBadge: "الخدمات المشمولة",
      ourWorkIn: "أعمالنا في",
      trustGuaranteedTitle: "عمل مضمون",
      trustGuaranteedDesc: "حرفيون مؤهلون، مواد متينة وضمان شامل على إنجازاتنا.",
      trustQuoteTitle: "عرض سعر مجاني خلال 24 ساعة",
      trustQuoteDesc: "زيارة تقنية في عين المكان بطنجة وعرض سعر شفاف بدون التزام.",
      trustRegionTitle: "طنجة وشمال المغرب",
      trustRegionDesc: "نتدخل في طنجة، تطوان، أصيلة، مرتيل، الفنيدق والنواحي.",
      relatedProjectsTitle: "إنجازاتنا في",
      viewProjectSteps: "عرض مراحل المشروع",
      reviewsTitle: "آراء العملاء —",
      quoteTitle: "اطلب عرض سعر لخدمة",
      quoteSubtitle: "اشرح لنا احتياجك واحصل على تقدير مجاني خلال 24 ساعة.",
      otherServicesTitle: "اكتشف خدماتنا الأخرى",
      whatsappServiceMsg: "السلام عليكم TANKECH، أرغب في عرض سعر لخدمة:",
    },
    projectDetail: {
      breadcrumbProjects: "مشاريعنا",
      beforeAfterBadge: "مقارنة قبل / بعد",
      locationLabel: "الموقع",
      surfaceLabel: "المساحة",
      durationLabel: "المدة",
      yearLabel: "السنة",
      sliderHint: "اسحب المؤشر للمقارنة بين الحالة قبل الأشغال والنتيجة النهائية",
      deliveredTitle: "مشروع مسلّم بالمفتاح",
      progressBadge: "تقدم الورش",
      progressTitlePart1: "مراحل",
      progressTitleHighlight: "الإنجاز بالتفصيل",
      progressSubtitle:
        "شاهدوا بالصور كيف أنجز فريقنا هذا المشروع من اليوم الأول حتى التسليم النهائي — اضغطوا على أي صورة لتكبيرها.",
      seeService: "عرض خدمة",
      allStages: "جميع المراحل",
      stepLabel: "المرحلة",
      enlargePhoto: "تكبير الصورة",
      transparentTitle: "متابعة شفافة",
      transparentDesc:
        "يحصل كل عميل على مساحة خاصة لمتابعة تقدم ورشه بالصور في الوقت الحقيقي.",
      materialsTitle: "مواد وتشطيبات ممتازة",
      materialsDesc:
        "مراقبة دقيقة للجودة في كل مرحلة من الأشغال الكبرى حتى اللمسات الأخيرة.",
      deadlinesTitle: "احترام الآجال",
      deadlinesDesc:
        "جدول زمني واضح منذ البداية تلتزم به فرقنا المؤهلة في طنجة.",
      quoteBadge: "مشروعك في طنجة",
      quoteTitle: "هل لديك مشروع مماثل؟",
      quoteSubtitle:
        "اطلب تقديرك المجاني الآن — سيرد عليك فريقنا خلال 24 ساعة بعرض سعر مفصل.",
      otherTitlePart1: "إنجازات أخرى",
      otherTitleHighlight: "حديثة",
      backToAllProjects: "العودة إلى جميع المشاريع",
      whatsappProjectMsg: "السلام عليكم TANKECH، شاهدت مشروعكم",
      defaultQuoteMsg:
        "السلام عليكم TANKECH، أرغب في عرض سعر لمشروع مماثل لمشروع",
    },
    about: {
      badge: "من نحن",
      heroLine1: "نبني",
      heroHighlight1: "بشغف",
      heroLine2: "ونسلّم",
      heroHighlight2: "بإتقان",
      heroSubtitle:
        "منذ تأسيسها، تلتزم TANKECH بتقديم خدمات بناء وتجديد استثنائية في طنجة وكافة شمال المغرب.",
      storyTitle: "قصتنا",
      storyParagraphs: [
        "ولدت TANKECH من قناعة بضرورة وجود شركة في طنجة تجمع جميع مهن البناء تحت سقف واحد، بمستوى جودة وخدمة يضاهي أفضل الشركات الدولية.",
        "أسسها مهنيون شغوفون بعالم البناء، ونمت الشركة بثبات عبر استقطاب أمهر الحرفيين في كل تخصص: البناء، السباكة، الكهرباء، الصباغة والنجارة.",
        "اليوم، أصبحت TANKECH رمزاً للموثوقية والضمان العشري والتشطيب المتقن. كل مشروع — من أصغر إصلاح إلى بناء فيلا فاخرة — يحظى بنفس العناية والالتزام.",
      ],
      valuesPart1: "",
      valuesHighlight: "قيمنا",
      values: [
        {
          title: "الالتزام والثقة",
          text: "نتعامل مع كل مشروع بأقصى درجات الجدية، وضماننا العشري وشهاداتنا خير دليل.",
        },
        {
          title: "التميّز والدقة",
          text: "نسعى للكمال في كل تفصيل — من الأساسات والأشغال الكبرى حتى التشطيبات الفنية.",
        },
        {
          title: "احترام العميل",
          text: "الإنصات والشفافية والمتابعة الشخصية: رضاكم هو أولويتنا القصوى.",
        },
        {
          title: "احترام المواعيد",
          text: "تنظيم دقيق وفريق متناسق للتسليم في الوقت المحدد دون التنازل عن الجودة.",
        },
      ],
      timelinePart1: "",
      timelineHighlight: "مسارنا",
      timeline: [
        {
          year: "2019",
          title: "تأسيس TANKECH",
          text: "الانطلاقة في طنجة بفريق من 5 حرفيين شغوفين.",
        },
        {
          year: "2020",
          title: "توسيع الخدمات",
          text: "إضافة أقسام السباكة، الكهرباء والصباغة الاحترافية.",
        },
        {
          year: "2022",
          title: "خدمة الطوارئ 24/7",
          text: "إطلاق خدمة التدخل السريع على مدار الساعة.",
        },
        {
          year: "2024",
          title: "تغطية جهوية شاملة",
          text: "تغطية كامل شمال المغرب: طنجة، تطوان، الحسيمة والنواحي.",
        },
        {
          year: "2026",
          title: "+67 مشروع منجز",
          text: "أكثر من 67 مشروعاً منجزاً بـ 7 سنوات من الخبرة ونسبة رضا 98%.",
        },
      ],
      certPart1: "الشهادات",
      certHighlight: "والضمانات",
      certs: [
        {
          title: "الضمان العشري",
          text: "تغطية شاملة لجميع أشغال البناء والأشغال الكبرى لمدة 10 سنوات.",
        },
        {
          title: "حرفيون معتمدون",
          text: "جميع حرفيينا مؤهلون ومدربون وفق أعلى المعايير المهنية.",
        },
        {
          title: "المطابقة للمعايير",
          text: "تجهيزات كهربائية وصحية مطابقة للمعايير المغربية المعمول بها.",
        },
      ],
      ctaTitle: "هل ترغبون في العمل معنا؟",
      ctaSubtitle: "تواصلوا معنا لمناقشة مشروعكم — عرض سعر مجاني بدون التزام.",
    },
    contact: {
      badge: "اتصل بنا",
      heroPart1: "لنتحدث عن",
      heroHighlight: "مشروعك",
      heroSubtitle:
        "اطلب عرض سعرك المجاني عبر الاستمارة أدناه، أو تواصل معنا مباشرة عبر الهاتف أو واتساب.",
      emergencyTitle: "طوارئ سباكة أو كهرباء؟",
      emergencySubtitle: "تدخل سريع 24 ساعة — اتصل بنا أو راسلنا عبر واتساب",
      infoTitle: "معلومات الاتصال",
      phoneLabel: "الهاتف",
      emailLabel: "البريد الإلكتروني",
      addressLabel: "العنوان",
      hoursLabel: "أوقات العمل",
      hoursValue: "الإثنين – السبت : 8:00 – 20:00",
      hoursEmergency: "طوارئ 24/7",
      mapTitle: "موقع TANKECH في طنجة",
    },
    contactForm: {
      title: "اطلب عرض سعر مجاني",
      fullName: "الاسم الكامل *",
      phone: "رقم الهاتف *",
      emailOptional: "البريد الإلكتروني (اختياري)",
      selectService: "اختر الخدمة المطلوبة",
      city: "المدينة",
      describeProject: "اشرح تفاصيل مشروعك…",
      submitBtn: "إرسال الطلب",
      sending: "جاري الإرسال…",
      footnote: "عرض سعر مجاني بدون التزام — نرد خلال 24 ساعة",
      successDeliveredTitle: "تم إرسال طلبك بنجاح!",
      successWhatsappTitle: "طلبك جاهز على واتساب!",
      successDeliveredDesc:
        "تم تسجيل طلب عرض السعر بنجاح. سنتواصل معك خلال 24 ساعة.",
      successWhatsappDesc:
        "تم فتح واتساب برسالتك الجاهزة. أرسلها للحصول على عرض السعر خلال 24 ساعة.",
      followOnWhatsapp: "متابعة عبر واتساب أيضاً",
      openWhatsapp: "فتح واتساب",
      newRequest: "طلب جديد",
      genericError: "حدث خطأ غير متوقع. يمكنك التواصل معنا مباشرة عبر واتساب.",
      networkError: "تعذر الاتصال بالخادم. يرجى المحاولة لاحقاً أو عبر واتساب.",
    },
    quoteModal: {
      titlePrefix: "عرض سعر —",
      subtitle: "اختر الخدمات المطلوبة واملأ بيانات التواصل",
      desiredServices: "الخدمات المطلوبة",
      yourDetails: "بياناتك الشخصية",
      submitBtn: "إرسال طلب عرض السعر",
      orCallDirectly: "أو اتصل مباشرة على",
    },
    footer: {
      ctaTitle: "جاهز لبدء مشروعك؟",
      ctaSubtitle: "اطلب عرض سعر مجاني — نرد عليك خلال 24 ساعة.",
      servicesHeading: "خدماتنا",
      quickLinksHeading: "روابط سريعة",
      contactHeading: "اتصل بنا",
      ourServices: "جميع الخدمات",
      contactQuote: "اتصل بنا وعرض السعر",
      budgetSimulator: "حاسبة الميزانية",
      rightsReserved: "جميع الحقوق محفوظة.",
      backToTop: "العودة للأعلى",
      brochureFooter: "كتيب TANKECH (PDF)",
      brochureLight: "كتيب الشركة PDF",
      brochureDark: "تحميل كتيب الشركة (PDF)",
      brochurePopupAlert:
        "يرجى السماح بالنوافذ المنبثقة لتحميل كتيب الشركة بصيغة PDF.",
    },
    tracking: {
      invalidTitle: "الرابط غير متاح",
      invalidFallback: "رابط متابعة الورش هذا غير صالح أو تم إيقافه.",
      contactTankech: "التواصل مع TANKECH",
      backToSite: "العودة إلى موقع TANKECH",
      secureSpace: "مساحة عميل آمنة",
      title: "متابعة تقدم ورشك",
      pinPrompt:
        "أدخل رمز PIN المكون من 4 أرقام الذي استلمته من مسؤول مشروعك في TANKECH.",
      pinPlaceholder: "••••",
      verifying: "جاري التحقق…",
      unlockBtn: "الدخول إلى المتابعة",
      forgotPin: "نسيت الرمز؟",
      askWhatsapp: "اطلبه عبر واتساب",
      privateTracking: "متابعة خاصة للورش",
      updatedOn: "آخر تحديث في",
      hello: "مرحباً",
      startLabel: "تاريخ البدء:",
      estimatedDelivery: "التسليم المتوقع:",
      globalProgress: "نسبة التقدم الإجمالية للأشغال",
      updatedByManager: "محدّثة مباشرة من طرف رئيس الورش",
      milestones: [
        "التحضير",
        "الأشغال الكبرى",
        "الأشغال الثانوية",
        "التشطيبات",
        "التسليم",
      ],
      photosTitle: "صور تقدم الأشغال",
      noPhotosYet: "سيتم نشر أولى صور ورشك هنا فور انطلاق المراحل.",
      statuses: {
        planifie: "مبرمج",
        en_cours: "قيد الإنجاز",
        en_pause: "متوقف مؤقتاً",
        termine: "مكتمل",
        annule: "ملغى",
      },
    },
  },

  en: {
    common: {
      tagline: "Construction, Renovation & All-Trades Services",
      companyDesc:
        "Your trusted partner for construction, renovation, fit-out, and technical services in Tangier and across Northern Morocco.",
      address: "Tangier, Morocco",
      emergencyLabel: "24/7 Emergency",
      whatsapp: "WhatsApp",
      call: "Call",
      callNow: "Call Now",
      requestQuote: "Request a Quote",
      requestFreeQuote: "Request a Free Quote",
      requestSimilarQuote: "Request a Similar Quote",
      close: "Close",
      previous: "Previous",
      next: "Next",
      all: "All",
      details: "Details",
      before: "Before",
      after: "After",
      beforeAfter: "Before / After",
      steps: "steps",
      progressPhotos: "progress photos",
      tangerNorthMorocco: "Tangier & Northern Morocco",
      freeQuote24h: "Free quote within 24h",
      certifiedArtisans: "Certified craftsmen",
    },
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
      languageLabel: "Choose language",
      menu: "Menu",
      whatsappAria: "Contact us on WhatsApp",
    },
    hero: {
      badgePrefix: "Based in",
      titleLine1: "Building",
      titleLine2: "your vision",
      subtitle:
        "Construction, renovation, and fit-out — TANKECH brings your projects to life with skill and commitment. From structural work to fine finishes, one dedicated partner for turnkey delivery.",
      ctaPrimary: "Request a Free Quote",
      ctaWhatsapp: "WhatsApp",
    },
    servicesGrid: {
      badge: "Our Services",
      titlePart1: "Complete solutions",
      titleHighlight: "for every project",
      subtitle:
        "From ground-up construction to everyday maintenance, TANKECH covers all your needs with skilled craftsmen and solid warranties.",
      searchPlaceholder:
        "Search a service… (e.g. epoxy, tadelakt, pool, leak)",
      freeQuoteBtn: "Free Quote",
      detailsBtn: "Details",
      noResultsTitle: "No service found",
      noResultsSubtitle: "Try another keyword or category.",
    },
    stats: {
      items: [
        { value: 67, suffix: "+", label: "Completed Projects" },
        { value: 7, suffix: "+", label: "Years of Experience" },
        { value: 98, suffix: "%", label: "Satisfied Clients" },
        { value: 24, suffix: "/7", label: "Emergency Support" },
      ],
    },
    budget: {
      badge: "Budget Estimator",
      titlePart1: "Estimate your project",
      titleHighlight: "in 30 seconds",
      subtitle:
        "Get an indicative price range in Moroccan Dirhams (DH) tailored to the Tangier market before your free on-site technical visit.",
      step1: "1. Type of work",
      step2: "2. Estimated area",
      step3: "3. Finish level",
      areaAria: "Area in square meters",
      indicativeBadge: "Indicative Estimate",
      estimatedBudget: "Estimated budget",
      surfaceLabel: "Area",
      finishLabel: "Finish tier",
      avgTimelineLabel: "Avg. timeline",
      ctaPreciseQuote: "Get an Exact Quote",
      ctaWhatsapp: "Send via WhatsApp",
      disclaimer:
        "Non-binding estimate — on-site inspection & final quote are 100% free in Tangier.",
      projectTypes: {
        renovation: {
          label: "Full Renovation",
          weeksRange: "4 to 8 weeks",
          unitLabel: "m²",
        },
        "gros-oeuvre": {
          label: "New Build (Structural)",
          weeksRange: "4 to 9 months",
          unitLabel: "m²",
        },
        epoxy: {
          label: "Epoxy Resin Flooring",
          weeksRange: "3 to 7 days",
          unitLabel: "m²",
        },
        peinture: {
          label: "Painting & Tadelakt",
          weeksRange: "4 to 10 days",
          unitLabel: "m²",
        },
        "salle-de-bain": {
          label: "Bathroom / Kitchen",
          weeksRange: "2 to 3 weeks",
          unitLabel: "m²",
        },
        "plomb-elec": {
          label: "Full Plumbing / Electrical",
          weeksRange: "1 to 3 weeks",
          unitLabel: "m²",
        },
      },
      tiers: {
        standard: {
          label: "Standard",
          desc: "Durable & budget-friendly quality",
        },
        standing: {
          label: "Premium",
          desc: "High-grade materials & refined finishes",
        },
        luxe: {
          label: "Luxury / Bespoke",
          desc: "Tadelakt, smart home & bespoke details",
        },
      },
      summaryPrefix: "TANKECH Online Estimate",
      whatsappIntro: "Hello TANKECH,",
      whatsappOutro: "I would like to schedule a free technical site visit.",
    },
    whyUs: {
      badge: "Why TANKECH",
      titlePart1: "Guarantees that",
      titleHighlight: "make the difference",
      reasons: [
        {
          title: "10-Year Structural Warranty",
          description:
            "All structural construction work is backed by our 10-year warranty for total peace of mind.",
        },
        {
          title: "24/7 Emergency",
          description:
            "Plumbing or electrical — our teams respond rapidly at any hour, 7 days a week.",
        },
        {
          title: "Artisanal Finishes",
          description:
            "Our master craftsmen excel in traditional Moroccan techniques: tadelakt, zellige, and cedar wood.",
        },
        {
          title: "Qualified All-Trades Team",
          description:
            "Masons, electricians, plumbers, painters — every trade is handled by experienced specialists.",
        },
        {
          title: "Free & Transparent Quotes",
          description:
            "No hidden fees: our quotes are itemized, free of charge, and obligation-free.",
        },
        {
          title: "Dedicated Project Tracking",
          description:
            "A dedicated project manager guides you from kickoff to final key handover.",
        },
      ],
    },
    projects: {
      badge: "Our Portfolio",
      titlePart1: "Our",
      titleHighlight: "Recent",
      titlePart2: "Projects",
      subtitle:
        "See the real transformation of our construction sites — click any project to explore full details and step-by-step progress photos.",
      viewProgress: "View progress",
      viewDetailsAndSteps: "View details & steps",
    },
    testimonials: {
      badge: "Testimonials",
      titlePart1: "What our",
      titleHighlight: "clients say",
      prevAria: "Previous testimonial",
      nextAria: "Next testimonial",
      dotAria: "Show testimonial",
    },
    faq: {
      badge: "FAQ",
      titlePart1: "Frequently Asked",
      titleHighlight: "Questions",
      items: [
        {
          q: "How do I request a quote?",
          a: "It's easy! Click the 'Request a Quote' button on any page, fill in your project details, and we will get back to you within 24 hours. You can also call us directly or message us on WhatsApp.",
        },
        {
          q: "What are your response times?",
          a: "For plumbing or electrical emergencies, we arrive within 45 minutes to 2 hours. For construction and renovation projects, we set a clear timeline with your quote and stick to it.",
        },
        {
          q: "Do you offer a warranty on your work?",
          a: "Yes! All structural work includes a 10-year warranty, and finishing/technical works carry a 2-year warranty with all required documentation.",
        },
        {
          q: "Do you only operate in Tangier?",
          a: "We are based in Tangier and operate across Northern Morocco (Tetouan, Asilah, Martil, Chefchaouen, Al Hoceima). For major projects, we can travel nationwide.",
        },
        {
          q: "Is there a minimum project size?",
          a: "No minimum at all! Whether it's a quick repair or a full villa build, every request gets the same care, and quotes are always free.",
        },
        {
          q: "How does payment work?",
          a: "Payments are staged according to site progress (deposit, milestone installments, and final balance on handover). We accept bank transfer, check, and cash.",
        },
      ],
    },
    homeEmergency: {
      title: "Plumbing or electrical emergency?",
      subtitle:
        "Our team intervenes in under 2 hours, 24/7 in Tangier and surrounding areas.",
      callBtn: "Call Now",
      whatsappBtn: "Emergency WhatsApp",
      whatsappMsg:
        "Hello TANKECH, I have a plumbing/electrical emergency.",
    },
    servicesPage: {
      badge: "Our Services",
      titleSuffix: "areas of expertise,",
      titleHighlight: "one trusted partner",
      subtitle:
        "Select a service below to explore detailed offerings and request your free quote in Tangier.",
      bottomTitle: "Can't find the exact service you need?",
      bottomSubtitle:
        "Contact us and describe your project — we always find the right solution.",
      contactBtn: "Contact Us",
    },
    serviceDetail: {
      breadcrumbHome: "Home",
      breadcrumbServices: "Services",
      emergency247: "24/7 Emergency Response",
      inTangier: "in Tangier",
      specializedCount: "specialized services • Tangier",
      includedBadge: "Included services",
      ourWorkIn: "Our work in",
      trustGuaranteedTitle: "Guaranteed Quality",
      trustGuaranteedDesc:
        "Qualified craftsmen, durable materials, and solid warranty on every job.",
      trustQuoteTitle: "Free Quote within 24h",
      trustQuoteDesc:
        "Free on-site technical visit in Tangier and transparent itemized pricing.",
      trustRegionTitle: "Tangier & Northern Morocco",
      trustRegionDesc:
        "Serving Tangier, Tetouan, Asilah, Martil, Fnideq and nearby areas.",
      relatedProjectsTitle: "Completed projects in",
      viewProjectSteps: "View project steps",
      reviewsTitle: "Client reviews —",
      quoteTitle: "Request a quote for",
      quoteSubtitle:
        "Tell us about your project and receive a free estimate within 24h.",
      otherServicesTitle: "Explore our other services",
      whatsappServiceMsg: "Hello TANKECH, I would like a quote for:",
    },
    projectDetail: {
      breadcrumbProjects: "Projects",
      beforeAfterBadge: "Before / After Slider",
      locationLabel: "Location",
      surfaceLabel: "Area",
      durationLabel: "Duration",
      yearLabel: "Year",
      sliderHint: "Drag the handle to compare the Before state and After result",
      deliveredTitle: "Turnkey project delivered",
      progressBadge: "Site progression",
      progressTitlePart1: "Step-by-step",
      progressTitleHighlight: "execution",
      progressSubtitle:
        "See in photos how our team progressed this project from kickoff to final handover — click any photo to enlarge.",
      seeService: "View service",
      allStages: "All stages",
      stepLabel: "Step",
      enlargePhoto: "Enlarge photo",
      transparentTitle: "Transparent Tracking",
      transparentDesc:
        "Every client receives a private tracking portal with live progress photos.",
      materialsTitle: "Materials & Finishes",
      materialsDesc:
        "Strict quality control at every phase, from foundations to fine finishes.",
      deadlinesTitle: "On-Time Delivery",
      deadlinesDesc:
        "Clear schedules set from day one and respected by our Tangier teams.",
      quoteBadge: "Your project in Tangier",
      quoteTitle: "Have a similar project in mind?",
      quoteSubtitle:
        "Request your free estimate — our team responds within 24 hours with a detailed quote.",
      otherTitlePart1: "Other",
      otherTitleHighlight: "recent projects",
      backToAllProjects: "Back to all projects",
      whatsappProjectMsg: "Hello TANKECH, I saw your project",
      defaultQuoteMsg:
        "Hello TANKECH, I would like a quote for a project similar to",
    },
    about: {
      badge: "About Us",
      heroLine1: "Building with",
      heroHighlight1: "passion",
      heroLine2: "delivering with",
      heroHighlight2: "excellence",
      heroSubtitle:
        "Since day one, TANKECH has been committed to delivering exceptional construction and renovation across Tangier and Northern Morocco.",
      storyTitle: "Our Story",
      storyParagraphs: [
        "TANKECH was founded on a clear vision: bringing every building trade together under one roof in Tangier, with quality and reliability matching top international standards.",
        "Built by passionate construction professionals, our company grew by recruiting the finest craftsmen in each specialty: masons, plumbers, electricians, painters, and carpenters.",
        "Today, TANKECH stands for dependability, 10-year structural guarantees, and artisanal finishing. Every project — from minor repairs to turnkey luxury villas — receives the same care and dedication.",
      ],
      valuesPart1: "Our",
      valuesHighlight: "Values",
      values: [
        {
          title: "Commitment & Trust",
          text: "Every project is handled with complete professionalism, backed by our 10-year warranty and certifications.",
        },
        {
          title: "Excellence & Precision",
          text: "We strive for perfection in every detail — from heavy structural work to handcrafted finishes.",
        },
        {
          title: "Client First",
          text: "Clear communication, transparency, and personalized follow-up: your satisfaction comes first.",
        },
        {
          title: "On-Time Delivery",
          text: "Rigorous scheduling and organized crews to deliver on time without compromising quality.",
        },
      ],
      timelinePart1: "Our",
      timelineHighlight: "Journey",
      timeline: [
        {
          year: "2019",
          title: "TANKECH Founded",
          text: "Launched in Tangier with a core team of 5 passionate craftsmen.",
        },
        {
          year: "2020",
          title: "Service Expansion",
          text: "Added dedicated plumbing, electrical, and finishing teams.",
        },
        {
          year: "2022",
          title: "24/7 Emergency Unit",
          text: "Launched rapid round-the-clock emergency response.",
        },
        {
          year: "2024",
          title: "Regional Coverage",
          text: "Operating across Northern Morocco: Tangier, Tetouan, Al Hoceima.",
        },
        {
          year: "2026",
          title: "67+ Projects Delivered",
          text: "Over 67 completed projects with 7 years of experience and a 98% client satisfaction rate.",
        },
      ],
      certPart1: "Certifications &",
      certHighlight: "Warranties",
      certs: [
        {
          title: "10-Year Warranty",
          text: "Full coverage on all structural construction works for 10 years.",
        },
        {
          title: "Certified Craftsmen",
          text: "All technicians are trained and certified to current industry standards.",
        },
        {
          title: "Code Compliance",
          text: "Electrical and plumbing installations compliant with Moroccan safety codes.",
        },
      ],
      ctaTitle: "Ready to work with us?",
      ctaSubtitle:
        "Reach out to discuss your project — free quote with zero obligation.",
    },
    contact: {
      badge: "Contact",
      heroPart1: "Let's talk about your",
      heroHighlight: "project",
      heroSubtitle:
        "Request your free quote using the form below, or reach us directly by phone or WhatsApp.",
      emergencyTitle: "Plumbing / Electrical Emergency?",
      emergencySubtitle: "Rapid 24/7 intervention — call or WhatsApp now",
      infoTitle: "Contact Information",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Address",
      hoursLabel: "Hours",
      hoursValue: "Mon–Sat: 8:00 AM – 8:00 PM",
      hoursEmergency: "24/7 Emergency",
      mapTitle: "TANKECH location in Tangier",
    },
    contactForm: {
      title: "Request a Free Quote",
      fullName: "Full name *",
      phone: "Phone number *",
      emailOptional: "Email (optional)",
      selectService: "Select a service",
      city: "City",
      describeProject: "Describe your project…",
      submitBtn: "Send Request",
      sending: "Sending…",
      footnote: "Free, no-obligation quote — response within 24h",
      successDeliveredTitle: "Request sent!",
      successWhatsappTitle: "Request ready on WhatsApp!",
      successDeliveredDesc:
        "Your quote request has been received. We will contact you within 24 hours.",
      successWhatsappDesc:
        "WhatsApp opened with your pre-filled message. Send it to receive your quote within 24h.",
      followOnWhatsapp: "Also follow up on WhatsApp",
      openWhatsapp: "Open WhatsApp",
      newRequest: "New request",
      genericError: "Something went wrong. You can reach us via WhatsApp.",
      networkError:
        "Unable to reach the server. Please try again or use WhatsApp.",
    },
    quoteModal: {
      titlePrefix: "Quote —",
      subtitle: "Select the services you need and enter your contact details",
      desiredServices: "Desired services",
      yourDetails: "Your contact details",
      submitBtn: "Send Quote Request",
      orCallDirectly: "Or call us directly",
    },
    footer: {
      ctaTitle: "Ready to start your project?",
      ctaSubtitle: "Request a free quote — response within 24h.",
      servicesHeading: "Services",
      quickLinksHeading: "Quick Links",
      contactHeading: "Contact",
      ourServices: "Our Services",
      contactQuote: "Contact & Quote",
      budgetSimulator: "Budget Estimator",
      rightsReserved: "All rights reserved.",
      backToTop: "Back to top",
      brochureFooter: "TANKECH Brochure (PDF)",
      brochureLight: "PDF Brochure",
      brochureDark: "Download Company Brochure (PDF)",
      brochurePopupAlert:
        "Please allow pop-ups to download the PDF brochure.",
    },
    tracking: {
      invalidTitle: "Link unavailable",
      invalidFallback: "This tracking link is invalid or has been disabled.",
      contactTankech: "Contact TANKECH",
      backToSite: "Back to TANKECH website",
      secureSpace: "Secure Client Portal",
      title: "Track your construction site",
      pinPrompt:
        "Enter the 4-digit PIN code provided by your TANKECH project manager.",
      pinPlaceholder: "••••",
      verifying: "Verifying…",
      unlockBtn: "View my project",
      forgotPin: "Forgot your PIN?",
      askWhatsapp: "Ask on WhatsApp",
      privateTracking: "Private Site Tracking",
      updatedOn: "Updated on",
      hello: "Hello",
      startLabel: "Start:",
      estimatedDelivery: "Est. delivery:",
      globalProgress: "Overall work progress",
      updatedByManager: "Updated directly by your site manager",
      milestones: [
        "Preparation",
        "Structure",
        "Systems",
        "Finishes",
        "Handover",
      ],
      photosTitle: "Progress photos",
      noPhotosYet:
        "The first photos of your site will be posted here as soon as stages begin.",
      statuses: {
        planifie: "Planned",
        en_cours: "In progress",
        en_pause: "Paused",
        termine: "Completed",
        annule: "Cancelled",
      },
    },
  },

  es: {
    common: {
      tagline: "Construcción, Reformas y Servicios Integrales",
      companyDesc:
        "Su socio de confianza en construcción, reformas, diseño y servicios técnicos en Tánger y todo el Norte de Marruecos.",
      address: "Tánger, Marruecos",
      emergencyLabel: "Urgencias 24/7",
      whatsapp: "WhatsApp",
      call: "Llamar",
      callNow: "Llamar Ahora",
      requestQuote: "Pedir Presupuesto",
      requestFreeQuote: "Pedir Presupuesto Gratis",
      requestSimilarQuote: "Pedir Presupuesto Similar",
      close: "Cerrar",
      previous: "Anterior",
      next: "Siguiente",
      all: "Todos",
      details: "Detalles",
      before: "Antes",
      after: "Después",
      beforeAfter: "Antes / Después",
      steps: "etapas",
      progressPhotos: "fotos de avance",
      tangerNorthMorocco: "Tánger y Norte de Marruecos",
      freeQuote24h: "Presupuesto gratis en 24h",
      certifiedArtisans: "Artesanos certificados",
    },
    nav: {
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      contact: "Contacto",
      languageLabel: "Elegir idioma",
      menu: "Menú",
      whatsappAria: "Contáctenos por WhatsApp",
    },
    hero: {
      badgePrefix: "Ubicados en",
      titleLine1: "Construimos",
      titleLine2: "tu visión",
      subtitle:
        "Construcción, reforma y equipamiento — TANKECH hace realidad tus proyectos con experiencia y compromiso. Desde la estructura hasta los acabados, un único interlocutor llave en mano.",
      ctaPrimary: "Pedir Presupuesto Gratis",
      ctaWhatsapp: "WhatsApp",
    },
    servicesGrid: {
      badge: "Nuestros Servicios",
      titlePart1: "Soluciones completas",
      titleHighlight: "para cada proyecto",
      subtitle:
        "Desde obra nueva hasta pequeñas reparaciones, TANKECH cubre todas tus necesidades con profesionales cualificados y garantías sólidas.",
      searchPlaceholder:
        "Buscar un servicio… (ej: epoxi, tadelakt, piscina, fuga)",
      freeQuoteBtn: "Presupuesto Gratis",
      detailsBtn: "Detalles",
      noResultsTitle: "Ningún servicio encontrado",
      noResultsSubtitle: "Pruebe con otra palabra clave o categoría.",
    },
    stats: {
      items: [
        { value: 67, suffix: "+", label: "Proyectos Realizados" },
        { value: 7, suffix: "+", label: "Años de Experiencia" },
        { value: 98, suffix: "%", label: "Clientes Satisfechos" },
        { value: 24, suffix: "/7", label: "Urgencias Disponibles" },
      ],
    },
    budget: {
      badge: "Simulador de Presupuesto",
      titlePart1: "Calcula tu proyecto",
      titleHighlight: "en 30 segundos",
      subtitle:
        "Obtén una estimación orientativa en Dirhams (DH) adaptada al mercado de Tánger antes de tu visita técnica gratuita.",
      step1: "1. Tipo de obra",
      step2: "2. Superficie estimada",
      step3: "3. Nivel de acabado",
      areaAria: "Superficie en metros cuadrados",
      indicativeBadge: "Estimación Orientativa",
      estimatedBudget: "Presupuesto estimado",
      surfaceLabel: "Superficie",
      finishLabel: "Gama de acabado",
      avgTimelineLabel: "Plazo medio",
      ctaPreciseQuote: "Recibir Presupuesto Exacto",
      ctaWhatsapp: "Enviar por WhatsApp",
      disclaimer:
        "Estimación no contractual — visita técnica y presupuesto definitivo 100% gratis en Tánger.",
      projectTypes: {
        renovation: {
          label: "Reforma Integral",
          weeksRange: "4 a 8 semanas",
          unitLabel: "m²",
        },
        "gros-oeuvre": {
          label: "Obra Nueva (Estructura)",
          weeksRange: "4 a 9 meses",
          unitLabel: "m²",
        },
        epoxy: {
          label: "Suelo Resina Epoxi",
          weeksRange: "3 a 7 días",
          unitLabel: "m²",
        },
        peinture: {
          label: "Pintura y Tadelakt",
          weeksRange: "4 a 10 días",
          unitLabel: "m²",
        },
        "salle-de-bain": {
          label: "Baño / Cocina",
          weeksRange: "2 a 3 semanas",
          unitLabel: "m²",
        },
        "plomb-elec": {
          label: "Fontanería / Electricidad",
          weeksRange: "1 a 3 semanas",
          unitLabel: "m²",
        },
      },
      tiers: {
        standard: {
          label: "Estándar",
          desc: "Calidad duradera y controlada",
        },
        standing: {
          label: "Alto Standing",
          desc: "Materiales premium y acabados cuidados",
        },
        luxe: {
          label: "Lujo / A medida",
          desc: "Tadelakt, domótica y acabados exclusivos",
        },
      },
      summaryPrefix: "Estimación online TANKECH",
      whatsappIntro: "Hola TANKECH,",
      whatsappOutro: "Me gustaría concertar una visita técnica gratuita.",
    },
    whyUs: {
      badge: "Por qué TANKECH",
      titlePart1: "Garantías que",
      titleHighlight: "marcan la diferencia",
      reasons: [
        {
          title: "Garantía Decenal",
          description:
            "Todos nuestros trabajos de obra gruesa están cubiertos por nuestra garantía de 10 años.",
        },
        {
          title: "Urgencias 24/7",
          description:
            "Fontanería y electricidad — nuestros equipos acuden a cualquier hora, los 7 días de la semana.",
        },
        {
          title: "Acabado Artesanal",
          description:
            "Dominamos las técnicas tradicionales marroquíes: tadelakt, zellige y madera de cedro.",
        },
        {
          title: "Equipo Cualificado",
          description:
            "Albañiles, electricistas, fontaneros y pintores — especialistas en cada oficio.",
        },
        {
          title: "Presupuesto Gratis y Claro",
          description:
            "Sin sorpresas: presupuestos detallados, gratuitos y sin compromiso.",
        },
        {
          title: "Seguimiento Personalizado",
          description:
            "Un jefe de obra dedicado te acompaña desde el inicio hasta la entrega final.",
        },
      ],
    },
    projects: {
      badge: "Nuestras Obras",
      titlePart1: "Nuestros",
      titleHighlight: "Proyectos",
      titlePart2: "Recientes",
      subtitle:
        "Descubre la transformación real de nuestras obras — haz clic en cualquier proyecto para ver sus detalles y fotos de avance paso a paso.",
      viewProgress: "Ver el avance",
      viewDetailsAndSteps: "Ver detalles y etapas",
    },
    testimonials: {
      badge: "Testimonios",
      titlePart1: "Lo que dicen",
      titleHighlight: "nuestros clientes",
      prevAria: "Testimonio anterior",
      nextAria: "Siguiente testimonio",
      dotAria: "Ver testimonio",
    },
    faq: {
      badge: "FAQ",
      titlePart1: "Preguntas",
      titleHighlight: "Frecuentes",
      items: [
        {
          q: "¿Cómo puedo solicitar un presupuesto?",
          a: "¡Es muy sencillo! Haz clic en «Pedir Presupuesto» en cualquier página, rellena los datos de tu proyecto y te respondemos en menos de 24 horas. También puedes llamarnos o escribirnos por WhatsApp.",
        },
        {
          q: "¿Cuál es vuestro tiempo de respuesta?",
          a: "Para urgencias (fontanería o electricidad), acudimos entre 45 minutos y 2 horas. Para obras y reformas, establecemos un calendario detallado y lo cumplimos.",
        },
        {
          q: "¿Ofrecéis garantía en los trabajos?",
          a: "¡Sí! Toda la obra gruesa cuenta con garantía decenal (10 años) y los demás trabajos con garantía bienal y certificados correspondientes.",
        },
        {
          q: "¿Trabajáis solo en Tánger?",
          a: "Nuestra sede está en Tánger y cubrimos todo el Norte de Marruecos (Tetuán, Asilah, Martil, Chefchaouen, Alhucemas). Para grandes proyectos nos desplazamos a otras ciudades.",
        },
        {
          q: "¿Existe un importe mínimo para contrataros?",
          a: "¡No hay importe mínimo! Desde una pequeña reparación hasta la construcción de una villa completa, atendemos cada solicitud con el mismo cuidado y presupuesto gratuito.",
        },
        {
          q: "¿Cómo se realizan los pagos?",
          a: "El pago se fracciona según el avance real de la obra (señal, fases intermedias y saldo final a la entrega). Aceptamos transferencia, cheque y efectivo.",
        },
      ],
    },
    homeEmergency: {
      title: "¿Urgencia de fontanería o electricidad?",
      subtitle:
        "Nuestro equipo interviene en menos de 2 horas, 24/7 en Tánger y alrededores.",
      callBtn: "Llamar Ahora",
      whatsappBtn: "WhatsApp Urgencias",
      whatsappMsg:
        "Hola TANKECH, tengo una urgencia de fontanería/electricidad.",
    },
    servicesPage: {
      badge: "Nuestros Servicios",
      titleSuffix: "áreas de experiencia,",
      titleHighlight: "un solo interlocutor",
      subtitle:
        "Selecciona un servicio para ver todos los trabajos incluidos y pedir tu presupuesto gratuito en Tánger.",
      bottomTitle: "¿No encuentras el servicio que buscas?",
      bottomSubtitle:
        "Contáctanos y cuéntanos tu proyecto — siempre encontramos la mejor solución.",
      contactBtn: "Contáctanos",
    },
    serviceDetail: {
      breadcrumbHome: "Inicio",
      breadcrumbServices: "Servicios",
      emergency247: "Intervención 24/7",
      inTangier: "en Tánger",
      specializedCount: "servicios especializados • Tánger",
      includedBadge: "Servicios incluidos",
      ourWorkIn: "Nuestros trabajos en",
      trustGuaranteedTitle: "Trabajo Garantizado",
      trustGuaranteedDesc:
        "Profesionales cualificados, materiales duraderos y garantía en cada obra.",
      trustQuoteTitle: "Presupuesto Gratis en 24h",
      trustQuoteDesc:
        "Visita técnica gratuita en Tánger y presupuesto transparente sin compromiso.",
      trustRegionTitle: "Tánger y Norte de Marruecos",
      trustRegionDesc:
        "Servicio en Tánger, Tetuán, Asilah, Martil, Castillejos y alrededores.",
      relatedProjectsTitle: "Proyectos realizados en",
      viewProjectSteps: "Ver etapas del proyecto",
      reviewsTitle: "Opiniones de clientes —",
      quoteTitle: "Pedir presupuesto para",
      quoteSubtitle:
        "Describe tu necesidad y recibe una estimación gratuita en 24h.",
      otherServicesTitle: "Descubre nuestros otros servicios",
      whatsappServiceMsg: "Hola TANKECH, deseo un presupuesto para:",
    },
    projectDetail: {
      breadcrumbProjects: "Proyectos",
      beforeAfterBadge: "Comparador Antes / Después",
      locationLabel: "Ubicación",
      surfaceLabel: "Superficie",
      durationLabel: "Duración",
      yearLabel: "Año",
      sliderHint:
        "Desliza el cursor para comparar el estado Antes y el resultado Después",
      deliveredTitle: "Proyecto entregado llave en mano",
      progressBadge: "Avance de la obra",
      progressTitlePart1: "Etapas de",
      progressTitleHighlight: "realización",
      progressSubtitle:
        "Descubre en imágenes cómo nuestro equipo ejecutó este proyecto desde el inicio hasta la entrega final — haz clic en una foto para ampliarla.",
      seeService: "Ver el servicio",
      allStages: "Todas las etapas",
      stepLabel: "Etapa",
      enlargePhoto: "Ampliar foto",
      transparentTitle: "Seguimiento Transparente",
      transparentDesc:
        "Cada cliente recibe un espacio privado con fotos reales del avance.",
      materialsTitle: "Materiales y Acabados",
      materialsDesc:
        "Control de calidad en cada fase, desde la cimentación hasta el último acabado.",
      deadlinesTitle: "Cumplimiento de Plazos",
      deadlinesDesc:
        "Planificación clara desde el inicio, respetada por nuestros equipos en Tánger.",
      quoteBadge: "Tu proyecto en Tánger",
      quoteTitle: "¿Tienes un proyecto similar en mente?",
      quoteSubtitle:
        "Solicita tu estimación gratuita — respondemos en menos de 24h con presupuesto detallado.",
      otherTitlePart1: "Otros",
      otherTitleHighlight: "proyectos recientes",
      backToAllProjects: "Volver a todos los proyectos",
      whatsappProjectMsg: "Hola TANKECH, he visto vuestro proyecto",
      defaultQuoteMsg:
        "Hola TANKECH, deseo un presupuesto para un proyecto similar a",
    },
    about: {
      badge: "Nosotros",
      heroLine1: "Construir con",
      heroHighlight1: "pasión",
      heroLine2: "entregar con",
      heroHighlight2: "excelencia",
      heroSubtitle:
        "Desde nuestra creación, TANKECH ofrece servicios de construcción y reforma excepcionales en Tánger y todo el Norte de Marruecos.",
      storyTitle: "Nuestra Historia",
      storyParagraphs: [
        "TANKECH nació con la convicción de ofrecer en Tánger todos los oficios de la construcción bajo un mismo techo, con un nivel de calidad y servicio a la altura de las mejores empresas internacionales.",
        "Fundada por profesionales apasionados del sector, nuestra empresa ha crecido integrando a los mejores artesanos de cada especialidad: albañiles, fontaneros, electricistas, pintores y carpinteros.",
        "Hoy, TANKECH es sinónimo de fiabilidad, garantía decenal y acabado artesanal. Cada proyecto — desde una pequeña reparación hasta la construcción integral de una villa — recibe la misma dedicación.",
      ],
      valuesPart1: "Nuestros",
      valuesHighlight: "Valores",
      values: [
        {
          title: "Compromiso y Confianza",
          text: "Cada obra se trata con máxima seriedad, respaldada por nuestra garantía decenal y certificaciones.",
        },
        {
          title: "Excelencia y Precisión",
          text: "Buscamos la perfección en cada detalle, desde la estructura hasta los acabados artesanales.",
        },
        {
          title: "Respeto al Cliente",
          text: "Escucha, transparencia y seguimiento personalizado: tu satisfacción es nuestra prioridad.",
        },
        {
          title: "Puntualidad",
          text: "Planificación rigurosa y equipos organizados para entregar a tiempo sin comprometer la calidad.",
        },
      ],
      timelinePart1: "Nuestra",
      timelineHighlight: "Trayectoria",
      timeline: [
        {
          year: "2019",
          title: "Fundación de TANKECH",
          text: "Inicio en Tánger con un equipo de 5 artesanos apasionados.",
        },
        {
          year: "2020",
          title: "Ampliación de Servicios",
          text: "Incorporación de fontanería, electricidad y pintura profesional.",
        },
        {
          year: "2022",
          title: "Urgencias 24/7",
          text: "Lanzamiento de nuestro servicio de respuesta rápida las 24 horas.",
        },
        {
          year: "2024",
          title: "Cobertura Regional",
          text: "Obras en todo el Norte de Marruecos: Tánger, Tetuán, Alhucemas.",
        },
        {
          year: "2026",
          title: "67+ Proyectos Entregados",
          text: "Más de 67 proyectos entregados con 7 años de experiencia y un 98% de satisfacción.",
        },
      ],
      certPart1: "Certificaciones y",
      certHighlight: "Garantías",
      certs: [
        {
          title: "Garantía Decenal",
          text: "Cobertura completa durante 10 años en todos los trabajos estructurales.",
        },
        {
          title: "Artesanos Certificados",
          text: "Todos nuestros técnicos están cualificados y formados según la normativa.",
        },
        {
          title: "Cumplimiento Normativo",
          text: "Instalaciones eléctricas y de fontanería conformes a las normas marroquíes.",
        },
      ],
      ctaTitle: "¿Quieres trabajar con nosotros?",
      ctaSubtitle:
        "Contáctanos para hablar de tu proyecto — presupuesto gratuito y sin compromiso.",
    },
    contact: {
      badge: "Contacto",
      heroPart1: "Hablemos de tu",
      heroHighlight: "proyecto",
      heroSubtitle:
        "Solicita tu presupuesto gratuito rellenando el formulario o contáctanos directamente por teléfono o WhatsApp.",
      emergencyTitle: "¿Urgencia de Fontanería / Electricidad?",
      emergencySubtitle:
        "Intervención rápida 24h — llama o escribe por WhatsApp",
      infoTitle: "Información de Contacto",
      phoneLabel: "Teléfono",
      emailLabel: "Correo electrónico",
      addressLabel: "Dirección",
      hoursLabel: "Horario",
      hoursValue: "Lun–Sáb: 8:00 – 20:00",
      hoursEmergency: "Urgencias 24/7",
      mapTitle: "Ubicación de TANKECH en Tánger",
    },
    contactForm: {
      title: "Pedir Presupuesto Gratis",
      fullName: "Nombre completo *",
      phone: "Teléfono *",
      emailOptional: "Correo electrónico (opcional)",
      selectService: "Selecciona un servicio",
      city: "Ciudad",
      describeProject: "Describe tu proyecto…",
      submitBtn: "Enviar Solicitud",
      sending: "Enviando…",
      footnote: "Presupuesto gratis y sin compromiso — respuesta en 24h",
      successDeliveredTitle: "¡Solicitud enviada!",
      successWhatsappTitle: "¡Solicitud lista en WhatsApp!",
      successDeliveredDesc:
        "Tu solicitud de presupuesto ha sido registrada. Te contactaremos en menos de 24h.",
      successWhatsappDesc:
        "WhatsApp se ha abierto con tu mensaje pre-rellenado. Envíalo para recibir tu presupuesto en 24h.",
      followOnWhatsapp: "Seguir también por WhatsApp",
      openWhatsapp: "Abrir WhatsApp",
      newRequest: "Nueva solicitud",
      genericError:
        "Ha ocurrido un error. Puedes contactarnos directamente por WhatsApp.",
      networkError:
        "No se pudo conectar con el servidor. Inténtalo de nuevo o usa WhatsApp.",
    },
    quoteModal: {
      titlePrefix: "Presupuesto —",
      subtitle: "Selecciona los servicios y rellena tus datos de contacto",
      desiredServices: "Servicios deseados",
      yourDetails: "Tus datos",
      submitBtn: "Enviar Solicitud de Presupuesto",
      orCallDirectly: "O llama directamente al",
    },
    footer: {
      ctaTitle: "¿Listo para empezar tu proyecto?",
      ctaSubtitle: "Pide un presupuesto gratis — respuesta en 24h.",
      servicesHeading: "Servicios",
      quickLinksHeading: "Enlaces Rápidos",
      contactHeading: "Contacto",
      ourServices: "Nuestros Servicios",
      contactQuote: "Contacto y Presupuesto",
      budgetSimulator: "Simulador de Presupuesto",
      rightsReserved: "Todos los derechos reservados.",
      backToTop: "Volver arriba",
      brochureFooter: "Folleto TANKECH (PDF)",
      brochureLight: "Folleto PDF",
      brochureDark: "Descargar nuestro Folleto (PDF)",
      brochurePopupAlert:
        "Permite las ventanas emergentes para descargar el folleto en PDF.",
    },
    tracking: {
      invalidTitle: "Enlace no disponible",
      invalidFallback:
        "Este enlace de seguimiento no es válido o está desactivado.",
      contactTankech: "Contactar con TANKECH",
      backToSite: "Volver al sitio TANKECH",
      secureSpace: "Área de Cliente Segura",
      title: "Seguimiento de tu obra",
      pinPrompt:
        "Introduce el código PIN de 4 dígitos facilitado por tu jefe de proyecto TANKECH.",
      pinPlaceholder: "••••",
      verifying: "Verificando…",
      unlockBtn: "Acceder al seguimiento",
      forgotPin: "¿Olvidaste tu código?",
      askWhatsapp: "Pedirlo por WhatsApp",
      privateTracking: "Seguimiento Privado de Obra",
      updatedOn: "Actualizado el",
      hello: "Hola",
      startLabel: "Inicio:",
      estimatedDelivery: "Entrega estimada:",
      globalProgress: "Avance global de los trabajos",
      updatedByManager: "Actualizado directamente por tu jefe de obra",
      milestones: [
        "Preparación",
        "Obra Gruesa",
        "Instalaciones",
        "Acabados",
        "Entrega",
      ],
      photosTitle: "Fotos de avance",
      noPhotosYet:
        "Las primeras fotos de tu obra se publicarán aquí en cuanto comiencen las etapas.",
      statuses: {
        planifie: "Planificado",
        en_cours: "En curso",
        en_pause: "En pausa",
        termine: "Terminado",
        annule: "Cancelado",
      },
    },
  },
};

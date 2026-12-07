// ============================================================
// TANKECH — Services data
// Complete 12-category catalog aligned with TANKECH's official
// BTP Qualification & Classification sectors (Classes 3, 4 & 5)
// ============================================================

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ServiceCategory {
  slug: string;
  title: string;
  badge: string;
  badgeColor: "red" | "blue" | "green" | "yellow" | "purple" | "orange";
  icon: string; // lucide icon name
  coverImage: string;
  shortDescription: string;
  longDescription: string;
  services: ServiceItem[];
  emergency?: boolean;
}

export const servicesData: ServiceCategory[] = [
  {
    slug: "gros-oeuvre",
    title: "Gros Œuvre",
    badge: "Garantie Décennale",
    badgeColor: "blue",
    icon: "Building2",
    coverImage: "/services/gros-oeuvre.jpg",
    shortDescription:
      "Construction solide et durable — fondations, maçonnerie, dalles, toiture et bien plus.",
    longDescription:
      "Notre équipe réalise tous les travaux de gros œuvre avec rigueur et savoir-faire : du terrassement à la livraison, en passant par les fondations, la maçonnerie porteuse, les dalles, la toiture et l'étanchéité. Chaque projet bénéficie de notre garantie décennale pour une tranquillité totale.",
    services: [
      {
        id: "terrassement",
        name: "Terrassement",
        description: "Préparation du terrain, fouilles et remblais.",
      },
      {
        id: "fondations",
        name: "Fondations",
        description: "Semelles, radier et longrines adaptées au sol.",
      },
      {
        id: "maconnerie",
        name: "Maçonnerie",
        description: "Murs porteurs, cloisons et agglos.",
      },
      {
        id: "dalles",
        name: "Dalles & Planchers",
        description: "Dalles pleines, hourdis et planchers nervurés.",
      },
      {
        id: "toiture",
        name: "Toiture",
        description: "Charpente, couverture et zinguerie.",
      },
      {
        id: "etancheite",
        name: "Étanchéité",
        description: "Étanchéité terrasse et toiture plate.",
      },
      {
        id: "piscines",
        name: "Piscines",
        description: "Construction de piscines enterrées et hors-sol.",
      },
      {
        id: "demolition",
        name: "Démolition",
        description: "Démolition sécurisée et évacuation des gravats.",
      },
    ],
  },
  {
    slug: "renovation",
    title: "Rénovation",
    badge: "Projet Clés en Main",
    badgeColor: "green",
    icon: "Home",
    coverImage: "/services/renovation.jpg",
    shortDescription:
      "Transformation complète ou partielle — cuisine, salle de bain, extension, façade.",
    longDescription:
      "Que vous souhaitiez moderniser votre intérieur, agrandir votre espace ou rafraîchir votre façade, notre service de rénovation clés en main s'occupe de tout : étude, conception, réalisation et finition. Un interlocuteur unique pour un résultat impeccable.",
    services: [
      {
        id: "renovation-complete",
        name: "Rénovation Complète",
        description: "Refonte totale de votre bien, du sol au plafond.",
      },
      {
        id: "salle-de-bain",
        name: "Salle de Bain",
        description: "Création ou rénovation de salles de bain.",
      },
      {
        id: "cuisine",
        name: "Cuisine",
        description: "Cuisines aménagées sur mesure.",
      },
      {
        id: "extension",
        name: "Extension",
        description: "Agrandissement de maison ou appartement.",
      },
      {
        id: "combles",
        name: "Aménagement de Combles",
        description: "Transformation de combles en espace habitable.",
      },
      {
        id: "facade",
        name: "Ravalement de Façade",
        description: "Nettoyage, réparation et peinture de façade.",
      },
      {
        id: "open-space",
        name: "Open Space",
        description: "Création d'espaces ouverts et lumineux.",
      },
    ],
  },
  {
    slug: "plomberie",
    title: "Plomberie",
    badge: "Urgence 24/7",
    badgeColor: "red",
    icon: "Droplets",
    coverImage: "/services/plomberie.jpg",
    shortDescription:
      "Installation, réparation et dépannage — fuites, chauffe-eau, climatisation et normes.",
    longDescription:
      "Nos plombiers qualifiés interviennent rapidement pour toute urgence ou installation : détection et réparation de fuites, débouchage, pose de chauffe-eau, climatisation, chauffage et mise aux normes. Disponibles 24h/24 et 7j/7 pour les urgences.",
    emergency: true,
    services: [
      {
        id: "installation-sanitaire",
        name: "Installation Sanitaire",
        description: "Pose de sanitaires, robinetterie et évacuation.",
      },
      {
        id: "fuites",
        name: "Réparation de Fuites",
        description: "Détection et réparation de toutes fuites d'eau.",
      },
      {
        id: "debouchage",
        name: "Débouchage",
        description: "Débouchage canalisations, WC et éviers.",
      },
      {
        id: "chauffe-eau",
        name: "Chauffe-eau",
        description: "Installation et remplacement de chauffe-eau.",
      },
      {
        id: "clim-chauffage",
        name: "Climatisation & Chauffage",
        description: "Pose et entretien de systèmes clim et chauffage.",
      },
      {
        id: "recherche-fuite",
        name: "Recherche de Fuite",
        description: "Détection par caméra thermique et acoustique.",
      },
      {
        id: "normes",
        name: "Mise aux Normes",
        description: "Mise en conformité des installations plomberie.",
      },
    ],
  },
  {
    slug: "electricite",
    title: "Électricité",
    badge: "Urgence 24/7",
    badgeColor: "red",
    icon: "Zap",
    coverImage: "/services/electricite.jpg",
    shortDescription:
      "Installations électriques neuves ou rénovation — tableau, éclairage, domotique, dépannage.",
    longDescription:
      "Électriciens certifiés pour tous vos besoins : installation complète, mise aux normes du tableau électrique, éclairage intérieur et extérieur, domotique, prises et interrupteurs, dépannage urgent. Intervention rapide 24/7 pour les urgences électriques.",
    emergency: true,
    services: [
      {
        id: "installation-electrique",
        name: "Installation Électrique",
        description: "Installation complète pour constructions neuves.",
      },
      {
        id: "tableau-electrique",
        name: "Tableau Électrique",
        description: "Mise aux normes et remplacement de tableau.",
      },
      {
        id: "eclairage",
        name: "Éclairage",
        description: "Éclairage intérieur, extérieur et architectural.",
      },
      {
        id: "domotique",
        name: "Domotique",
        description: "Solutions domotiques et maison connectée.",
      },
      {
        id: "prises",
        name: "Prises & Interrupteurs",
        description: "Pose de prises, interrupteurs et prises USB.",
      },
      {
        id: "depannage-electrique",
        name: "Dépannage Électrique",
        description: "Intervention rapide pour pannes et urgences.",
      },
      {
        id: "groupes-electrogenes",
        name: "Groupes Électrogènes & Onduleurs",
        description: "Installation et maintenance de groupes électrogènes et onduleurs.",
      },
    ],
  },
  {
    slug: "peinture",
    title: "Peinture & Finitions",
    badge: "Finition Artisanale",
    badgeColor: "purple",
    icon: "Paintbrush",
    coverImage: "/services/peinture.jpg",
    shortDescription:
      "Peinture intérieure et extérieure, tadelakt marocain, portails, anti-humidité.",
    longDescription:
      "Nos artisans peintres maîtrisent toutes les techniques : peinture classique, tadelakt marocain traditionnel, finitions décoratives, peinture anti-humidité, vernis bois et pose de papier peint. Un travail soigné pour un résultat qui dure.",
    services: [
      {
        id: "peinture-interieure",
        name: "Peinture Intérieure",
        description: "Peinture murs, plafonds et boiseries intérieures.",
      },
      {
        id: "peinture-exterieure",
        name: "Peinture Extérieure",
        description: "Peinture façades et murs extérieurs.",
      },
      {
        id: "tadelakt",
        name: "Tadelakt Marocain",
        description: "Application traditionnelle de tadelakt.",
      },
      {
        id: "portails",
        name: "Portails & Ferronnerie",
        description: "Peinture et finition de portails métalliques.",
      },
      {
        id: "anti-humidite",
        name: "Peinture Anti-Humidité",
        description: "Traitement et peinture anti-humidité.",
      },
      {
        id: "papier-peint",
        name: "Papier Peint",
        description: "Pose de papier peint et revêtements muraux.",
      },
      {
        id: "vernis",
        name: "Vernis & Lasure",
        description: "Vernis bois intérieur et extérieur.",
      },
      {
        id: "peinture-industrielle",
        name: "Peinture Industrielle (Q2)",
        description:
          "Revêtements protecteurs anticorrosion et peintures techniques pour entrepôts et usines.",
      },
    ],
  },
  {
    slug: "bricolage",
    title: "Bricolage & Maintenance",
    badge: "Intervention Rapide",
    badgeColor: "orange",
    icon: "Wrench",
    coverImage: "/services/bricolage.jpg",
    shortDescription:
      "Petits travaux et maintenance rapide — montage, réparation, menuiserie, placo, nettoyage.",
    longDescription:
      "Pour tous les petits travaux du quotidien : montage de meubles, réparations diverses, pose de sols, menuiserie, plâtrerie, nettoyage de fin de chantier, fixations murales et vitrerie. Intervention rapide et tarif transparent.",
    services: [
      {
        id: "montage-meuble",
        name: "Montage de Meubles",
        description: "Assemblage et fixation de tous types de meubles.",
      },
      {
        id: "petit-bricolage",
        name: "Petit Bricolage",
        description: "Réparations et travaux divers à la demande.",
      },
      {
        id: "sols",
        name: "Pose de Sols",
        description: "Carrelage, parquet, vinyle et stratifié.",
      },
      {
        id: "menuiserie",
        name: "Menuiserie",
        description: "Travaux de menuiserie sur mesure.",
      },
      {
        id: "placo",
        name: "Plâtrerie & Placo",
        description: "Cloisons placo, doublages et faux plafonds.",
      },
      {
        id: "nettoyage",
        name: "Nettoyage Fin de Chantier",
        description: "Nettoyage professionnel après travaux.",
      },
      {
        id: "fixations",
        name: "Fixations Murales",
        description: "Pose d'étagères, miroirs, TV et objets lourds.",
      },
      {
        id: "vitrerie",
        name: "Vitrerie",
        description: "Remplacement et pose de vitres et miroirs.",
      },
    ],
  },
  {
    slug: "epoxy",
    title: "Résine Époxy",
    badge: "Haute Résistance",
    badgeColor: "yellow",
    icon: "Layers",
    coverImage: "/services/epoxy.jpg",
    shortDescription:
      "Revêtements de sols en résine époxy — décoratif, métallisé, 3D, garages, parkings et sols industriels haute résistance.",
    longDescription:
      "Nos applicateurs qualifiés réalisent tous types de revêtements en résine époxy à Tanger et dans le Nord du Maroc : sols décoratifs métallisés ou 3D pour villas et showrooms, sols industriels autolissants pour usines et entrepôts, et revêtements antidérapants pour parkings et garages. Préparation professionnelle du béton et finition durable garantie.",
    services: [
      {
        id: "epoxy-decoratif-metallise",
        name: "Époxy Décoratif & Métallisé",
        description:
          "Effets marbrés, nacrés et brillants sur mesure pour villas, salons, bureaux et showrooms.",
      },
      {
        id: "epoxy-3d",
        name: "Sol Époxy 3D",
        description:
          "Revêtements visuels 3D haute résistance pour salles de bain, halls et espaces commerciaux.",
      },
      {
        id: "epoxy-industriel",
        name: "Époxy Autolissant Industriel",
        description:
          "Sols lisses sans joints résistants aux charges lourdes et produits chimiques (usines, entrepôts).",
      },
      {
        id: "epoxy-garages-parkings",
        name: "Époxy Garages & Parkings",
        description:
          "Revêtement robuste résistant aux huiles, pneus et passages intensifs de véhicules.",
      },
      {
        id: "epoxy-quartze-antiderapant",
        name: "Époxy Quartzé & Antidérapant",
        description:
          "Sols antidérapants sécurisés pour cuisines professionnelles, rampes et zones humides.",
      },
      {
        id: "epoxy-preparation-beton",
        name: "Préparation & Ponçage Béton",
        description:
          "Ponçage mécanique, rebouchage des fissures et application de primaire d'accrochage.",
      },
      {
        id: "epoxy-vernis-marquage",
        name: "Vernis Protecteur & Marquage",
        description:
          "Vernis polyuréthane mat/brillant (anti-UV, anti-rayures) et marquage au sol.",
      },
    ],
  },
  {
    slug: "menuiserie",
    title: "Menuiserie & Charpente",
    badge: "Classe 4 · Secteur L",
    badgeColor: "blue",
    icon: "DoorOpen",
    coverImage: "/services/menuiserie.jpg",
    shortDescription:
      "Menuiserie bois, aluminium, métallique, PVC et volets roulants sur mesure pour villas, immeubles et locaux pro.",
    longDescription:
      "Qualifiée Classe 4 (Secteur L), notre équipe réalise la fabrication et la pose complète de menuiserie bois, aluminium à rupture de pont thermique, menuiserie métallique, fenêtres PVC et volets roulants motorisés pour projets résidentiels, commerciaux et marchés publics.",
    services: [
      {
        id: "menuiserie-bois",
        name: "Menuiserie Bois (L1)",
        description:
          "Portes intérieures, dressings, parquets, escaliers et habillages bois sur mesure.",
      },
      {
        id: "volets-roulants",
        name: "Volets Roulants (L3)",
        description:
          "Fabrication, pose et motorisation de volets roulants aluminium et PVC.",
      },
      {
        id: "menuiserie-aluminium",
        name: "Menuiserie Aluminium (L4)",
        description:
          "Baies vitrées, fenêtres double vitrage, façades vitrées et vérandas aluminium.",
      },
      {
        id: "menuiserie-metallique",
        name: "Menuiserie Métallique (L5)",
        description:
          "Portails, garde-corps, grilles de sécurité, charpentes légères et serrurerie.",
      },
      {
        id: "menuiserie-pvc",
        name: "Menuiserie PVC (L6)",
        description:
          "Fenêtres et portes-fenêtres PVC haute isolation thermique et acoustique.",
      },
    ],
  },
  {
    slug: "etancheite-isolation",
    title: "Étanchéité & Isolation",
    badge: "Classe 3 · Secteur N",
    badgeColor: "green",
    icon: "ShieldCheck",
    coverImage: "/services/etancheite-isolation.jpg",
    shortDescription:
      "Étanchéité complète des toitures, terrasses et bassins ainsi que l'isolation thermique haute performance.",
    longDescription:
      "Classée en Classe 3 (Secteur N), TANKECH protège durablement vos bâtiments contre les infiltrations d'eau et les déperditions énergétiques : membranes bitumineuses SBS, résines d'étanchéité liquide, isolation thermique de toitures et façades adaptées au climat méditerranéen de Tanger.",
    services: [
      {
        id: "etancheite-toitures",
        name: "Étanchéité Toitures & Terrasses (N1)",
        description:
          "Pose de membranes bitumineuses multicouches, forme de pente et relevés d'étanchéité.",
      },
      {
        id: "etancheite-salles-eau",
        name: "Étanchéité Salles d'Eau & Piscines",
        description:
          "Systèmes d'étanchéité liquide sous carrelage pour salles de bain, hammams et bassins.",
      },
      {
        id: "isolation-thermique-toiture",
        name: "Isolation Thermique Toitures (N3)",
        description:
          "Panneaux isolants polystyrène extrudé, polyuréthane et laine de roche haute densité.",
      },
      {
        id: "isolation-facades",
        name: "Isolation Thermique Façades & Murs",
        description:
          "Traitement des ponts thermiques et isolation intérieure/extérieure pour réduire la consommation d'énergie.",
      },
      {
        id: "diagnostic-infiltrations",
        name: "Réfection & Traitement Infiltrations",
        description:
          "Diagnostic humidité, reprise d'étanchéité défaillante et protection anti-infiltration.",
      },
    ],
  },
  {
    slug: "platrerie-artisanat",
    title: "Plâtrerie, Faux Plafonds & Artisanat",
    badge: "Classe 3 · Secteurs P & R",
    badgeColor: "purple",
    icon: "Sparkles",
    coverImage: "/services/platrerie-artisanat.jpg",
    shortDescription:
      "Cloisons en plâtre, faux plafonds acoustiques, gebs sculpté, ferronnerie d'art et zellige traditionnel marocain.",
    longDescription:
      "Doublement qualifiée en Classe 3 (Secteurs P & R), TANKECH réunit la précision des faux plafonds modernes et le savoir-faire des maâlems marocains : maçonnerie en plâtre, plafonds BA13/LED, plâtre sculpté (gebs), menuiserie artisanale, ferronnerie traditionnelle et pose de zellige authentique.",
    services: [
      {
        id: "maconnerie-platre",
        name: "Maçonnerie en Plâtre & Cloisons (P1)",
        description:
          "Cloisons en plâtre, doublages acoustiques, niches architecturales et finitions lissées.",
      },
      {
        id: "faux-plafonds",
        name: "Faux Plafonds Modernes & Acoustiques (P2)",
        description:
          "Faux plafonds en plâtre, BA13, dalles démontables et gorges lumineuses LED.",
      },
      {
        id: "platre-sculpte-gebs",
        name: "Plâtre Sculpté Traditionnel — Gebs (R1)",
        description:
          "Corniches, coupoles, arcs et moulures artisanales taillées à la main par nos maâlems.",
      },
      {
        id: "menuiserie-bois-artisanale",
        name: "Menuiserie Bois Artisanale (R2)",
        description:
          "Plafonds zouak, moucharabiehs et portes traditionnelles en cèdre sculpté.",
      },
      {
        id: "ferronnerie-traditionnelle",
        name: "Ferronnerie Traditionnelle d'Art (R3)",
        description:
          "Grilles, balcons, lanternes et portails en fer forgé artisanal sur mesure.",
      },
      {
        id: "zellige-artisanal",
        name: "Zellige Artisanal Marocain (R4)",
        description:
          "Pose traditionnelle de zellige de Fès pour patios, fontaines, hammams et riads.",
      },
    ],
  },
  {
    slug: "vrd-assainissement",
    title: "Eau Potable & Assainissement (VRD)",
    badge: "Classe 5 · Secteur C",
    badgeColor: "blue",
    icon: "Waves",
    coverImage: "/services/vrd-assainissement.jpg",
    shortDescription:
      "Réseaux d'eau potable sous pression, conduites, réseaux d'assainissement, regards et ouvrages annexes.",
    longDescription:
      "Qualifiée en Secteur C (Classe 5), TANKECH exécute vos travaux de voirie et réseaux divers (VRD) : tranchées, pose de conduites d'eau potable sous pression, branchements, collecteurs d'assainissement, regards de visite et drainage des eaux pluviales conformément aux cahiers des charges.",
    services: [
      {
        id: "conduites-pression",
        name: "Réseaux d'Eau Potable sous Pression (C1)",
        description:
          "Pose de conduites PEHD / PVC pression, vannes, ventouses et essais d'étanchéité.",
      },
      {
        id: "ouvrages-annexes-eau",
        name: "Ouvrages Annexes & Branchements (C1)",
        description:
          "Chambres de vannes, niches compteurs, raccordements et remise en état de voirie.",
      },
      {
        id: "reseaux-assainissement",
        name: "Réseaux d'Assainissement (C3)",
        description:
          "Collecteurs eaux usées et eaux pluviales, busages et raccordements au réseau public.",
      },
      {
        id: "regards-drainage",
        name: "Regards, Fosses & Drainage Pluvial (C3)",
        description:
          "Construction de regards de visite, boîtes de branchement, caniveaux et drainage de terrain.",
      },
    ],
  },
  {
    slug: "froid-cuisines-pro",
    title: "Chambres Froides & Cuisines Pro",
    badge: "Classe 3 · Secteurs T & U",
    badgeColor: "orange",
    icon: "Snowflake",
    coverImage: "/services/froid-cuisines-pro.jpg",
    shortDescription:
      "Isolation frigorifique, chambres froides positives/négatives, installation de cuisines professionnelles et buanderies.",
    longDescription:
      "Classée en Classe 3 sur les Secteurs T et U, TANKECH accompagne hôtels, restaurants, supermarchés, laboratoires et collectivités dans la réalisation complète de chambres froides isolées, cuisines professionnelles inox aux normes d'hygiène et buanderies industrielles clés en main.",
    services: [
      {
        id: "isolation-frigorifique",
        name: "Isolation Frigorifique & Panneaux Sandwich (T1)",
        description:
          "Fourniture et montage de panneaux isothermes polyuréthane, portes frigorifiques et joints étanches.",
      },
      {
        id: "chambres-froides",
        name: "Chambres Froides Positives & Négatives (T1)",
        description:
          "Conception et installation complète pour l'agroalimentaire, la restauration et la logistique.",
      },
      {
        id: "cuisines-professionnelles",
        name: "Installation de Cuisines Professionnelles (U1)",
        description:
          "Aménagement complet : équipements inox, hottes d'extraction, réseaux gaz/eau et sols antidérapants.",
      },
      {
        id: "buanderies-industrielles",
        name: "Buanderies Professionnelles & Collectivités (U1)",
        description:
          "Installation complète de buanderies pour hôtels, cliniques et résidences avec évacuation et ventilation.",
      },
    ],
  },
];

// Helper — get category by slug
export function getServiceBySlug(slug: string) {
  return servicesData.find((s) => s.slug === slug);
}

// Helper — get all slugs (for static params)
export function getAllServiceSlugs() {
  return servicesData.map((s) => s.slug);
}

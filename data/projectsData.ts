// ============================================================
// TANKECH — Projects / Portfolio data
// ============================================================

export interface ProjectPhoto {
  id: string;
  url: string;
  stage: string;
  caption: string;
  date: string;
}

export const PROJECT_STAGES = [
  "État initial / Démolition",
  "Fondations / Gros œuvre",
  "Second œuvre",
  "Finitions",
  "Livraison finale",
] as const;

export interface Project {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  location: string;
  description: string;
  beforeImage?: string;
  afterImage: string;
  featured: boolean;
  surface?: string;
  duration?: string;
  year?: string;
  materials?: string[];
  gallery?: ProjectPhoto[];
}

// Note: Remplacez les images par vos propres photos via le tableau de bord /admin
// dès qu'elles seront disponibles.
export const projectsData: Project[] = [
  {
    id: "villa-malabata",
    title: "Villa Malabata",
    category: "Gros Œuvre",
    categorySlug: "gros-oeuvre",
    location: "Tanger, Malabata",
    surface: "350 m²",
    duration: "8 mois",
    year: "2026",
    materials: ["Béton armé C30", "Étanchéité SBS", "Menuiserie Alu"],
    description:
      "Construction complète d'une villa contemporaine de 350 m² avec piscine, fondations profondes en béton armé, étanchéité complète et finitions haut de gamme face à la baie de Tanger.",
    beforeImage: "/services/gros-oeuvre.jpg",
    afterImage: "/og-image.jpg",
    featured: true,
    gallery: [
      {
        id: "malabata-1",
        url: "/services/gros-oeuvre.jpg",
        stage: "Fondations / Gros œuvre",
        caption:
          "Terrassement, ferraillage des semelles et élévation de la structure en béton armé R+1.",
        date: "Mois 1 – 3",
      },
      {
        id: "malabata-2",
        url: "/services/plomberie.jpg",
        stage: "Second œuvre",
        caption:
          "Installation des réseaux de plomberie multicouche, évacuations, électricité et pré-équipement climatisation.",
        date: "Mois 4 – 5",
      },
      {
        id: "malabata-3",
        url: "/services/peinture.jpg",
        stage: "Finitions",
        caption:
          "Enduits décoratifs, faux plafonds avec éclairage LED encastré et pose du revêtement de sol.",
        date: "Mois 6 – 7",
      },
      {
        id: "malabata-4",
        url: "/og-image.jpg",
        stage: "Livraison finale",
        caption:
          "Contrôle qualité final, nettoyage complet du chantier et remise des clés au propriétaire.",
        date: "Mois 8",
      },
    ],
  },
  {
    id: "appartement-centre",
    title: "Rénovation Appartement Centre-Ville",
    category: "Rénovation",
    categorySlug: "renovation",
    location: "Tanger, Centre-Ville",
    surface: "120 m²",
    duration: "6 semaines",
    year: "2026",
    materials: ["Carrelage 120×60", "Placo BA13", "Plomberie multicouche"],
    description:
      "Rénovation totale d'un appartement de 120 m² : ouverture de l'espace de vie, cuisine équipée moderne, salle de bain italienne, mise aux normes électrique et revêtements neufs.",
    beforeImage: "/services/bricolage.jpg",
    afterImage: "/services/renovation.jpg",
    featured: true,
    gallery: [
      {
        id: "centre-1",
        url: "/services/bricolage.jpg",
        stage: "État initial / Démolition",
        caption:
          "Dépose des anciennes cloisons, évacuation des gravats et préparation complète des supports.",
        date: "Semaine 1",
      },
      {
        id: "centre-2",
        url: "/services/electricite.jpg",
        stage: "Second œuvre",
        caption:
          "Reprise du tableau électrique, encastrement des gaines et rénovation complète de la plomberie sanitaire.",
        date: "Semaine 2 – 3",
      },
      {
        id: "centre-3",
        url: "/services/peinture.jpg",
        stage: "Finitions",
        caption:
          "Pose du carrelage grand format, enduit lissé et peinture satinée lessivable sur l'ensemble des pièces.",
        date: "Semaine 4 – 5",
      },
      {
        id: "centre-4",
        url: "/services/renovation.jpg",
        stage: "Livraison finale",
        caption:
          "Appartement lumineux livré clé en main, prêt à emménager.",
        date: "Semaine 6",
      },
    ],
  },
  {
    id: "riad-medina",
    title: "Restauration Riad Médina",
    category: "Peinture & Finitions",
    categorySlug: "peinture",
    location: "Tanger, Médina",
    surface: "210 m²",
    duration: "3 mois",
    year: "2025",
    materials: ["Tadelakt naturel", "Zellige artisanal", "Cèdre traité"],
    description:
      "Restauration authentique d'un riad historique avec traitement contre l'humidité, tadelakt artisanal, zellige traditionnel, boiseries en cèdre et patio lumineux.",
    beforeImage: "/services/gros-oeuvre.jpg",
    afterImage: "/services/peinture.jpg",
    featured: true,
    gallery: [
      {
        id: "medina-1",
        url: "/services/gros-oeuvre.jpg",
        stage: "État initial / Démolition",
        caption:
          "Consolidation des murs anciens, piquetage des enduits abîmés et traitement anti-humidité.",
        date: "Mois 1",
      },
      {
        id: "medina-2",
        url: "/services/renovation.jpg",
        stage: "Second œuvre",
        caption:
          "Remise à niveau des sols, pose du zellige artisanal et rénovation discrète des réseaux.",
        date: "Mois 2",
      },
      {
        id: "medina-3",
        url: "/services/peinture.jpg",
        stage: "Livraison finale",
        caption:
          "Application du tadelakt traditionnel, finition des boiseries en cèdre et livraison finale.",
        date: "Mois 3",
      },
    ],
  },
  {
    id: "bureau-guerrab",
    title: "Aménagement Bureaux Guerrab",
    category: "Électricité",
    categorySlug: "electricite",
    location: "Tanger, Guerrab",
    surface: "180 m²",
    duration: "5 semaines",
    year: "2025",
    materials: ["Tableau triphasé", "Éclairage LED", "Domotique"],
    description:
      "Transformation d'un local commercial en espace de bureaux modernes avec distribution électrique triphasée, éclairage LED architectural, réseau informatique, climatisation et domotique.",
    beforeImage: "/services/bricolage.jpg",
    afterImage: "/services/electricite.jpg",
    featured: false,
    gallery: [
      {
        id: "guerrab-1",
        url: "/services/bricolage.jpg",
        stage: "État initial / Démolition",
        caption:
          "Étude technique des postes de travail et traçage complet des cloisonnements et circuits.",
        date: "Semaine 1",
      },
      {
        id: "guerrab-2",
        url: "/services/electricite.jpg",
        stage: "Second œuvre",
        caption:
          "Câblage électrique, tableau modulaire sécurisé, baies réseau et intégration domotique.",
        date: "Semaine 2 – 4",
      },
      {
        id: "guerrab-3",
        url: "/services/renovation.jpg",
        stage: "Livraison finale",
        caption:
          "Tests de conformité, mise en service de l'éclairage et livraison des bureaux prêts à l'emploi.",
        date: "Semaine 5",
      },
    ],
  },
  {
    id: "maison-iondi",
    title: "Construction Maison Iondi",
    category: "Gros Œuvre",
    categorySlug: "gros-oeuvre",
    location: "Tanger, Iondi",
    surface: "250 m²",
    duration: "7 mois",
    year: "2025",
    materials: ["Planchers hourdis", "Étanchéité terrasse", "Alu thermique"],
    description:
      "Construction d'une maison familiale R+2 de 250 m² avec terrasse panoramique, étanchéité multicouche, façade moderne et finitions intérieures soignées.",
    beforeImage: "/services/gros-oeuvre.jpg",
    afterImage: "/og-image.jpg",
    featured: false,
    gallery: [
      {
        id: "iondi-1",
        url: "/services/gros-oeuvre.jpg",
        stage: "Fondations / Gros œuvre",
        caption:
          "Fondations armées, planchers hourdis et élévation complète des niveaux R+2.",
        date: "Mois 1 – 4",
      },
      {
        id: "iondi-2",
        url: "/services/plomberie.jpg",
        stage: "Second œuvre",
        caption:
          "Installation sanitaire, raccordements électriques et étanchéité de la terrasse panoramique.",
        date: "Mois 5 – 6",
      },
      {
        id: "iondi-3",
        url: "/og-image.jpg",
        stage: "Livraison finale",
        caption:
          "Peinture de façade, menuiserie aluminium et remise officielle de la maison.",
        date: "Mois 7",
      },
    ],
  },
  {
    id: "plomb-charf",
    title: "Remise aux Normes Plomberie Charf",
    category: "Plomberie",
    categorySlug: "plomberie",
    location: "Tanger, Charf",
    surface: "95 m²",
    duration: "4 jours",
    year: "2026",
    materials: ["Tubes multicouche", "Collecteurs laiton", "Détection thermique"],
    description:
      "Intervention rapide pour fuite encastrée importante — détection thermique sans casse inutile, remplacement complet des conduites en multicouche et remise en état des murs.",
    beforeImage: "/services/bricolage.jpg",
    afterImage: "/services/plomberie.jpg",
    featured: false,
    gallery: [
      {
        id: "charf-1",
        url: "/services/plomberie.jpg",
        stage: "Second œuvre",
        caption:
          "Localisation précise de la fuite, remplacement des collecteurs et test de mise en pression.",
        date: "Jour 1 – 2",
      },
      {
        id: "charf-2",
        url: "/services/peinture.jpg",
        stage: "Livraison finale",
        caption:
          "Rebouchage, reprise de faïence/peinture et validation finale avec le client.",
        date: "Jour 3 – 4",
      },
    ],
  },
];

export const getFeaturedProjects = () =>
  projectsData.filter((p) => p.featured);

export const getProjectByCategory = (slug: string) =>
  projectsData.filter((p) => p.categorySlug === slug);

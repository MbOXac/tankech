import {
  projectsData,
  type Project,
  type ProjectPhoto,
} from "@/data/projectsData";
import { testimonialsData, type Testimonial } from "@/data/testimonialsData";
import { servicesData, type ServiceCategory } from "@/data/servicesData";
import { getAdminDb } from "@/lib/firebaseAdmin";

function mapProjectGallery(raw: unknown): ProjectPhoto[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item && typeof item === "object")
    )
    .map((item, idx) => ({
      id: String(item.id || `photo-${idx}`),
      url: String(item.url || ""),
      stage: String(item.stage || "Avancement"),
      caption: String(item.caption || ""),
      date: String(item.date || ""),
    }))
    .filter((item) => item.url.length > 0);
}

function findFallbackProject(
  id: string,
  title: string,
  location: string,
  categorySlug: string
): Project | undefined {
  const byId = projectsData.find((p) => p.id === id);
  if (byId) return byId;

  const normTitle = title.toLowerCase();
  const normLoc = location.toLowerCase();
  const byKeyword = projectsData.find((p) => {
    const locToken = p.location.split(",").pop()?.trim().toLowerCase() ?? "";
    return (
      (locToken.length >= 4 &&
        (normTitle.includes(locToken) || normLoc.includes(locToken))) ||
      p.title.toLowerCase() === normTitle
    );
  });
  if (byKeyword) return byKeyword;

  return projectsData.find((p) => p.categorySlug === categorySlug);
}

function mapProjectDoc(id: string, data: Record<string, unknown>): Project {
  const title = String(data.title ?? "");
  const location = String(data.location ?? "");
  const categorySlug = String(data.categorySlug ?? "");
  const afterImage = String(data.afterImage ?? "/og-image.jpg");
  const gallery = mapProjectGallery(data.gallery);

  const fallback = findFallbackProject(id, title, location, categorySlug);
  const rawBefore = data.beforeImage ? String(data.beforeImage) : undefined;
  const galleryBefore = gallery.find((g) => g.url !== afterImage)?.url;
  const fallbackBefore =
    fallback?.beforeImage && fallback.beforeImage !== afterImage
      ? fallback.beforeImage
      : undefined;

  const rawMaterials = Array.isArray(data.materials)
    ? data.materials
        .map((m) => String(m ?? "").trim())
        .filter((m) => m.length > 0)
    : [];

  return {
    id,
    title,
    category: String(data.category ?? ""),
    categorySlug,
    location,
    description: String(data.description ?? ""),
    afterImage,
    beforeImage: rawBefore || galleryBefore || fallbackBefore,
    featured: Boolean(data.featured),
    surface: data.surface ? String(data.surface) : fallback?.surface,
    duration: data.duration ? String(data.duration) : fallback?.duration,
    year: data.year ? String(data.year) : fallback?.year,
    materials:
      rawMaterials.length > 0 ? rawMaterials : fallback?.materials,
    gallery:
      gallery.length > 0 ? gallery : fallback?.gallery,
  };
}

export async function getPublicProjects(): Promise<Project[]> {
  const db = getAdminDb();
  if (!db) return projectsData;

  try {
    const snap = await db
      .collection("projects")
      .orderBy("createdAt", "desc")
      .get();

    if (snap.empty) return projectsData;

    return snap.docs.map((doc) =>
      mapProjectDoc(doc.id, doc.data() as Record<string, unknown>)
    );
  } catch {
    return projectsData;
  }
}

export async function getPublicProjectById(
  id: string
): Promise<Project | null> {
  const cleanId = id.trim();
  if (!cleanId) return null;

  const db = getAdminDb();
  if (db) {
    try {
      const doc = await db.collection("projects").doc(cleanId).get();
      if (doc.exists) {
        return mapProjectDoc(
          doc.id,
          (doc.data() ?? {}) as Record<string, unknown>
        );
      }
    } catch {
      // Fall through to default dataset
    }
  }

  return projectsData.find((p) => p.id === cleanId) ?? null;
}

export async function getPublicTestimonials(): Promise<Testimonial[]> {
  const db = getAdminDb();
  if (!db) return testimonialsData;

  try {
    const snap = await db
      .collection("testimonials")
      .orderBy("createdAt", "desc")
      .get();

    if (snap.empty) return testimonialsData;

    const dbItems: Testimonial[] = snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: String(data.name ?? ""),
        role: String(data.role ?? ""),
        location: String(data.location ?? ""),
        text: String(data.text ?? ""),
        rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
        service: String(data.service ?? ""),
      };
    });

    // Ensure at least 3 distinct reviews display so social proof never looks sparse
    if (dbItems.length < 3) {
      const existingNames = new Set(
        dbItems.map((item) => item.name.trim().toLowerCase())
      );
      const extras = testimonialsData.filter(
        (fallback) => !existingNames.has(fallback.name.trim().toLowerCase())
      );
      return [...dbItems, ...extras].slice(0, 6);
    }

    return dbItems;
  } catch {
    return testimonialsData;
  }
}

const VALID_BADGE_COLORS = new Set([
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
]);

export async function getPublicServices(): Promise<ServiceCategory[]> {
  const db = getAdminDb();
  if (!db) return servicesData;

  try {
    const snap = await db.collection("services").orderBy("order", "asc").get();
    if (snap.empty) return servicesData;

    const dbServices: ServiceCategory[] = snap.docs.map((doc) => {
      const data = doc.data();
      const rawColor = String(data.badgeColor ?? "blue");
      const badgeColor = (
        VALID_BADGE_COLORS.has(rawColor) ? rawColor : "blue"
      ) as ServiceCategory["badgeColor"];

      const subServices = Array.isArray(data.services)
        ? data.services
            .filter(
              (item): item is { id?: string; name?: string; description?: string } =>
                Boolean(item && typeof item === "object")
            )
            .map((item, idx) => ({
              id: String(item.id || `srv-${idx}`),
              name: String(item.name || ""),
              description: String(item.description || ""),
            }))
            .filter((item) => item.name.length > 0)
        : [];

      const slug = String(data.slug || doc.id);
      const rawCover = String(data.coverImage ?? "/og-image.jpg");
      const coverImage =
        slug === "epoxy" && rawCover === "/services/renovation.jpg"
          ? "/services/epoxy.jpg"
          : rawCover;

      return {
        slug,
        title: String(data.title ?? ""),
        badge: String(data.badge ?? ""),
        badgeColor,
        icon: String(data.icon ?? "Building2"),
        coverImage,
        shortDescription: String(data.shortDescription ?? ""),
        longDescription: String(data.longDescription ?? ""),
        emergency: Boolean(data.emergency),
        services: subServices,
      };
    });

    // Include newly added certified BTP sectors from code defaults if not yet seeded in Firestore
    const existingSlugs = new Set(dbServices.map((s) => s.slug));
    const missingDefaults = servicesData.filter(
      (def) => !existingSlugs.has(def.slug)
    );

    return [...dbServices, ...missingDefaults];
  } catch {
    return servicesData;
  }
}

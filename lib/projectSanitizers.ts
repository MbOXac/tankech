import type { ProjectPhoto } from "@/data/projectsData";

export function sanitizeProjectImageUrl(
  raw: string | undefined,
  fallback: string
): string {
  const url = (raw ?? "").trim().slice(0, 1000);
  if (!url) return fallback;
  if (url.includes("..")) return fallback;
  if (url.startsWith("https://")) return url;
  if (!url.startsWith("//") && /^\/[a-zA-Z0-9._/-]+$/.test(url)) return url;
  return fallback;
}

export function sanitizeSlug(raw: string | undefined, fallback: string): string {
  const clean = (raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return clean || fallback;
}

export function normalizeProjectGallery(raw: unknown): ProjectPhoto[] {
  if (!Array.isArray(raw)) return [];
  const result: ProjectPhoto[] = [];

  for (let i = 0; i < raw.length && result.length < 30; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const url = sanitizeProjectImageUrl(
      typeof obj.url === "string" ? obj.url : "",
      ""
    );
    if (!url) continue;

    const idRaw = typeof obj.id === "string" ? obj.id.trim() : "";
    const id = (idRaw || `photo-${Date.now()}-${i}`).slice(0, 80);
    const stage = (
      typeof obj.stage === "string" ? obj.stage.trim() : "Avancement"
    ).slice(0, 60);
    const caption = (
      typeof obj.caption === "string" ? obj.caption.trim() : ""
    ).slice(0, 200);
    const date = (
      typeof obj.date === "string" ? obj.date.trim() : ""
    ).slice(0, 30);

    result.push({
      id,
      url,
      stage: stage || "Avancement",
      caption,
      date,
    });
  }

  return result;
}

export function normalizeProjectMaterials(raw: unknown): string[] {
  const items = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(",")
      : [];

  const seen = new Set<string>();
  const result: string[] = [];

  for (const entry of items) {
    if (result.length >= 15) break;
    if (typeof entry !== "string") continue;
    const clean = entry.trim().slice(0, 60);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }

  return result;
}

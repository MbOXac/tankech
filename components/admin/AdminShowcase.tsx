"use client";

import { useState } from "react";
import {
  PROJECT_STAGES,
  type Project,
  type ProjectPhoto,
} from "@/data/projectsData";
import type { Testimonial } from "@/data/testimonialsData";
import type { ServiceCategory } from "@/data/servicesData";
import ImageUploader from "@/components/admin/ImageUploader";
import {
  Plus,
  Trash2,
  Download,
  Star,
  FolderKanban,
  MessageSquareQuote,
  Camera,
  Pencil,
  Save,
  X,
  ExternalLink,
  ChevronUp,
  ChevronDown,
  MapPin,
  Ruler,
  Clock,
  Calendar,
  Loader2,
  CheckCircle2,
} from "lucide-react";

interface Props {
  projects: Project[];
  testimonials: Testimonial[];
  services: ServiceCategory[];
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
  onRefresh: () => Promise<void>;
}

interface ProjectFormState {
  title: string;
  categorySlug: string;
  location: string;
  surface: string;
  duration: string;
  year: string;
  materialsText: string;
  description: string;
  afterImage: string;
  beforeImage: string;
  featured: boolean;
  gallery: ProjectPhoto[];
}

interface PhotoDraft {
  url: string;
  stage: string;
  caption: string;
  date: string;
}

const emptyPhotoDraft = (): PhotoDraft => ({
  url: "",
  stage: PROJECT_STAGES[0],
  caption: "",
  date: "",
});

export default function AdminShowcase({
  projects,
  testimonials,
  services,
  authFetch,
  onRefresh,
}: Props) {
  const [subTab, setSubTab] = useState<"projects" | "testimonials">("projects");
  const [savingNew, setSavingNew] = useState(false);
  const [savingEditId, setSavingEditId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const makeEmptyProject = (): ProjectFormState => ({
    title: "",
    categorySlug: services[0]?.slug ?? "gros-oeuvre",
    location: "Tanger",
    surface: "",
    duration: "",
    year: String(new Date().getFullYear()),
    materialsText: "",
    description: "",
    afterImage: "/og-image.jpg",
    beforeImage: "",
    featured: true,
    gallery: [],
  });

  const [newProject, setNewProject] =
    useState<ProjectFormState>(makeEmptyProject);
  const [newPhotoDraft, setNewPhotoDraft] =
    useState<PhotoDraft>(emptyPhotoDraft);

  // Inline editor state for existing projects
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ProjectFormState | null>(null);
  const [editPhotoDraft, setEditPhotoDraft] =
    useState<PhotoDraft>(emptyPhotoDraft);

  const [newTestimonial, setNewTestimonial] = useState({
    name: "",
    role: "Propriétaire",
    location: "Tanger",
    service: services[0]?.title ?? "Gros Œuvre",
    rating: 5,
    text: "",
  });

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const addDraftToNewGallery = () => {
    if (!newPhotoDraft.url.trim()) return;
    const item: ProjectPhoto = {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      url: newPhotoDraft.url.trim(),
      stage: newPhotoDraft.stage || PROJECT_STAGES[0],
      caption: newPhotoDraft.caption.trim(),
      date: newPhotoDraft.date.trim(),
    };
    setNewProject((prev) => ({
      ...prev,
      gallery: [...prev.gallery, item],
    }));
    setNewPhotoDraft((prev) => ({
      url: "",
      stage: prev.stage,
      caption: "",
      date: "",
    }));
  };

  const removeNewGalleryPhoto = (photoId: string) => {
    setNewProject((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((p) => p.id !== photoId),
    }));
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNew(true);
    try {
      const cat = services.find((s) => s.slug === newProject.categorySlug);
      // Include a pending uploaded draft photo automatically if the admin uploaded one without clicking "+"
      const finalGallery = [...newProject.gallery];
      if (newPhotoDraft.url.trim()) {
        finalGallery.push({
          id: `photo-${Date.now()}`,
          url: newPhotoDraft.url.trim(),
          stage: newPhotoDraft.stage || PROJECT_STAGES[0],
          caption: newPhotoDraft.caption.trim(),
          date: newPhotoDraft.date.trim(),
        });
      }

      const res = await authFetch("/api/admin/projects", {
        method: "POST",
        body: JSON.stringify({
          ...newProject,
          materials: newProject.materialsText,
          category: cat?.title ?? "Rénovation",
          gallery: finalGallery,
        }),
      });
      if (res.ok) {
        setNewProject(makeEmptyProject());
        setNewPhotoDraft(emptyPhotoDraft());
        await onRefresh();
        showToast("Projet publié dans le portfolio public !");
      }
    } finally {
      setSavingNew(false);
    }
  };

  const startEditing = (p: Project) => {
    setEditingId(p.id);
    setEditForm({
      title: p.title,
      categorySlug: p.categorySlug || services[0]?.slug || "renovation",
      location: p.location,
      surface: p.surface ?? "",
      duration: p.duration ?? "",
      year: p.year ?? "",
      materialsText: (p.materials ?? []).join(", "),
      description: p.description,
      afterImage: p.afterImage,
      beforeImage: p.beforeImage ?? "",
      featured: p.featured,
      gallery: p.gallery ? [...p.gallery] : [],
    });
    setEditPhotoDraft(emptyPhotoDraft());
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm(null);
    setEditPhotoDraft(emptyPhotoDraft());
  };

  const addDraftToEditGallery = () => {
    if (!editForm || !editPhotoDraft.url.trim()) return;
    const item: ProjectPhoto = {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      url: editPhotoDraft.url.trim(),
      stage: editPhotoDraft.stage || PROJECT_STAGES[0],
      caption: editPhotoDraft.caption.trim(),
      date: editPhotoDraft.date.trim(),
    };
    setEditForm({
      ...editForm,
      gallery: [...editForm.gallery, item],
    });
    setEditPhotoDraft((prev) => ({
      url: "",
      stage: prev.stage,
      caption: "",
      date: "",
    }));
  };

  const moveEditGalleryPhoto = (index: number, delta: -1 | 1) => {
    if (!editForm) return;
    const target = index + delta;
    if (target < 0 || target >= editForm.gallery.length) return;
    const copy = [...editForm.gallery];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setEditForm({ ...editForm, gallery: copy });
  };

  const removeEditGalleryPhoto = (photoId: string) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      gallery: editForm.gallery.filter((item) => item.id !== photoId),
    });
  };

  const handleSaveEdit = async (projectId: string) => {
    if (!editForm) return;
    setSavingEditId(projectId);
    try {
      const cat = services.find((s) => s.slug === editForm.categorySlug);
      const finalGallery = [...editForm.gallery];
      if (editPhotoDraft.url.trim()) {
        finalGallery.push({
          id: `photo-${Date.now()}`,
          url: editPhotoDraft.url.trim(),
          stage: editPhotoDraft.stage || PROJECT_STAGES[0],
          caption: editPhotoDraft.caption.trim(),
          date: editPhotoDraft.date.trim(),
        });
      }

      const res = await authFetch(`/api/admin/projects/${projectId}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...editForm,
          materials: editForm.materialsText,
          category: cat?.title ?? "Rénovation",
          gallery: finalGallery,
        }),
      });
      if (res.ok) {
        cancelEditing();
        await onRefresh();
        showToast("Modifications et photos enregistrées !");
      }
    } finally {
      setSavingEditId(null);
    }
  };

  const seedDefaultProjects = async () => {
    const res = await authFetch("/api/admin/projects", {
      method: "POST",
      body: JSON.stringify({ seedDefaults: true }),
    });
    if (res.ok) {
      await onRefresh();
      showToast("6 projets par défaut importés dans Firestore !");
    }
  };

  const deleteProject = async (id: string) => {
    if (!window.confirm("Supprimer ce projet du portfolio public ?")) return;
    await authFetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (editingId === id) cancelEditing();
    await onRefresh();
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await authFetch("/api/admin/testimonials", {
      method: "POST",
      body: JSON.stringify(newTestimonial),
    });
    if (res.ok) {
      setNewTestimonial({
        name: "",
        role: "Propriétaire",
        location: "Tanger",
        service: services[0]?.title ?? "Gros Œuvre",
        rating: 5,
        text: "",
      });
      await onRefresh();
      showToast("Témoignage publié !");
    }
  };

  const seedDefaultTestimonials = async () => {
    const res = await authFetch("/api/admin/testimonials", {
      method: "POST",
      body: JSON.stringify({ seedDefaults: true }),
    });
    if (res.ok) await onRefresh();
  };

  const deleteTestimonial = async (id: string) => {
    if (!window.confirm("Supprimer ce témoignage ?")) return;
    await authFetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab("projects")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              subTab === "projects"
                ? "bg-yellow-500 text-gray-900 shadow"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            <FolderKanban className="h-4 w-4" /> Portfolio Projets (
            {projects.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("testimonials")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              subTab === "testimonials"
                ? "bg-yellow-500 text-gray-900 shadow"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            <MessageSquareQuote className="h-4 w-4" /> Témoignages (
            {testimonials.length})
          </button>
        </div>

        {feedback && (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {feedback}
          </div>
        )}
      </div>

      {subTab === "projects" && (
        <div className="grid gap-6 xl:grid-cols-12">
          {/* Left: Create New Recent Project Form */}
          <form
            onSubmit={handleCreateProject}
            className="xl:col-span-5 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm space-y-4 h-fit"
          >
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Plus className="h-5 w-5 text-yellow-500" /> Nouveau Projet
                Récent
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Crée automatiquement une page dédiée{" "}
                <span className="font-mono text-gray-700">/projets/…</span> avec
                détails et galerie d&apos;étapes.
              </p>
            </div>

            <input
              required
              type="text"
              placeholder="Titre du projet (ex: Villa Malabata) *"
              value={newProject.title}
              onChange={(e) =>
                setNewProject({ ...newProject, title: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-yellow-400 focus:outline-none"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={newProject.categorySlug}
                onChange={(e) =>
                  setNewProject({ ...newProject, categorySlug: e.target.value })
                }
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-yellow-400 focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
              <input
                required
                type="text"
                placeholder="Localisation (ex: Tanger, Malabata) *"
                value={newProject.location}
                onChange={(e) =>
                  setNewProject({ ...newProject, location: e.target.value })
                }
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-yellow-400 focus:outline-none"
              />
            </div>

            {/* Project Key Specs */}
            <div className="grid grid-cols-3 gap-2.5">
              <input
                type="text"
                placeholder="Surface (ex: 350 m²)"
                value={newProject.surface}
                onChange={(e) =>
                  setNewProject({ ...newProject, surface: e.target.value })
                }
                className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs focus:border-yellow-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Durée (ex: 6 mois)"
                value={newProject.duration}
                onChange={(e) =>
                  setNewProject({ ...newProject, duration: e.target.value })
                }
                className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs focus:border-yellow-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Année (2026)"
                value={newProject.year}
                onChange={(e) =>
                  setNewProject({ ...newProject, year: e.target.value })
                }
                className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs focus:border-yellow-400 focus:outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="Matériaux clés (ex: Béton armé C30, Étanchéité SBS, Menuiserie Alu)"
              value={newProject.materialsText}
              onChange={(e) =>
                setNewProject({ ...newProject, materialsText: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:border-yellow-400 focus:outline-none"
            />

            <ImageUploader
              label="Photo principale / Résultat final (Après) *"
              value={newProject.afterImage}
              onChange={(url) =>
                setNewProject({ ...newProject, afterImage: url })
              }
              folder="tankech/projects"
              authFetch={authFetch}
              placeholder="/services/renovation.jpg"
              compact
            />

            <ImageUploader
              label="Photo Avant (active le slider Avant/Après)"
              value={newProject.beforeImage}
              onChange={(url) =>
                setNewProject({ ...newProject, beforeImage: url })
              }
              folder="tankech/projects"
              authFetch={authFetch}
              placeholder="Optionnel — ajoutez pour comparer Avant/Après"
              compact
            />

            <textarea
              rows={3}
              placeholder="Description complète du projet (travaux réalisés, matériaux, défis relevés)…"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm resize-none focus:border-yellow-400 focus:outline-none"
            />

            {/* Multi-photo progression gallery builder */}
            <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-gray-900 flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-amber-600" />
                  Photos d&apos;avancement par étapes ({newProject.gallery.length}
                  )
                </p>
                <span className="text-[11px] text-gray-500">
                  Plusieurs photos possibles
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <select
                  aria-label="Étape d'avancement"
                  value={newPhotoDraft.stage}
                  onChange={(e) =>
                    setNewPhotoDraft({
                      ...newPhotoDraft,
                      stage: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs"
                >
                  {PROJECT_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Période / Date (ex: Mois 2)"
                  value={newPhotoDraft.date}
                  onChange={(e) =>
                    setNewPhotoDraft({ ...newPhotoDraft, date: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs"
                />
              </div>

              <input
                type="text"
                placeholder="Légende de cette étape (ex: Coulage de la dalle R+1)"
                value={newPhotoDraft.caption}
                onChange={(e) =>
                  setNewPhotoDraft({
                    ...newPhotoDraft,
                    caption: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs"
              />

              <ImageUploader
                label="Uploader une photo d'étape"
                value={newPhotoDraft.url}
                onChange={(url) =>
                  setNewPhotoDraft({ ...newPhotoDraft, url })
                }
                folder="tankech/projects"
                authFetch={authFetch}
                placeholder="Téléversez ou collez l'URL d'une photo"
                compact
              />

              <button
                type="button"
                onClick={addDraftToNewGallery}
                disabled={!newPhotoDraft.url.trim()}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B1F44] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#132f66] disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" /> Ajouter cette photo à
                l&apos;avancement
              </button>

              {newProject.gallery.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {newProject.gallery.map((photo, idx) => (
                    <div
                      key={photo.id}
                      className="flex items-center gap-2.5 rounded-lg bg-white border border-gray-200 p-2"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.url}
                        alt={photo.caption || photo.stage}
                        className="h-10 w-14 rounded object-cover shrink-0 bg-gray-100"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-amber-700 truncate">
                          {idx + 1}. {photo.stage}
                          {photo.date ? ` • ${photo.date}` : ""}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate">
                          {photo.caption || "Sans légende"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeNewGalleryPhoto(photo.id)}
                        aria-label="Retirer la photo"
                        className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={newProject.featured}
                onChange={(e) =>
                  setNewProject({ ...newProject, featured: e.target.checked })
                }
              />
              Mettre en avant sur l&apos;accueil
            </label>

            <button
              type="submit"
              disabled={savingNew}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 py-3 text-sm font-bold text-gray-900 hover:bg-yellow-400 transition disabled:opacity-50"
            >
              {savingNew ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Publication…
                </>
              ) : (
                "Publier le projet"
              )}
            </button>
          </form>

          {/* Right: Existing Projects List with Inline Multi-Photo Editor */}
          <div className="xl:col-span-7 space-y-4">
            {projects.length === 0 ? (
              <div className="rounded-2xl bg-white border border-gray-100 p-10 text-center">
                <p className="text-sm text-gray-500 mb-4">
                  Aucun projet dans Firestore (le site affiche les 6 projets par
                  défaut). Importez-les pour pouvoir ajouter vos propres photos
                  d&apos;avancement.
                </p>
                <button
                  type="button"
                  onClick={seedDefaultProjects}
                  className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-gray-800 transition"
                >
                  <Download className="h-4 w-4" /> Importer les 6 projets par
                  défaut
                </button>
              </div>
            ) : (
              projects.map((p) => {
                const isEditing = editingId === p.id && editForm !== null;
                const photoCount = p.gallery?.length ?? 0;

                return (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm transition hover:border-gray-200"
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 border border-gray-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.afterImage}
                            alt={p.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-bold text-gray-900 truncate">
                              {p.title}
                            </h4>
                            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-800">
                              {p.category}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                              <Camera className="h-3 w-3" /> {photoCount} photo
                              {photoCount > 1 ? "s" : ""} d&apos;étapes
                            </span>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-gray-400" />
                              {p.location}
                            </span>
                            {p.surface && (
                              <span className="inline-flex items-center gap-1">
                                <Ruler className="h-3.5 w-3.5 text-gray-400" />
                                {p.surface}
                              </span>
                            )}
                            {p.duration && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-gray-400" />
                                {p.duration}
                              </span>
                            )}
                            {p.year && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5 text-gray-400" />
                                {p.year}
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                            {p.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-start">
                        <a
                          href={`/projets/${p.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Ouvrir la page publique du projet"
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-yellow-400 hover:bg-yellow-50 transition"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> Voir
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            isEditing ? cancelEditing() : startEditing(p)
                          }
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                            isEditing
                              ? "bg-gray-200 text-gray-800"
                              : "bg-[#0B1F44] text-white hover:bg-[#132f66]"
                          }`}
                        >
                          {isEditing ? (
                            <>
                              <X className="h-3.5 w-3.5" /> Fermer
                            </>
                          ) : (
                            <>
                              <Pencil className="h-3.5 w-3.5" /> Modifier &amp;
                              Photos
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(p.id)}
                          aria-label={`Supprimer ${p.title}`}
                          className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Inline Edit & Multi-Photo Manager Panel */}
                    {isEditing && editForm && (
                      <div className="mt-5 pt-5 border-t border-gray-100 space-y-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            placeholder="Titre du projet"
                            value={editForm.title}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                title: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                          />
                          <select
                            value={editForm.categorySlug}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                categorySlug: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                          >
                            {services.map((s) => (
                              <option key={s.slug} value={s.slug}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-4">
                          <input
                            type="text"
                            placeholder="Localisation"
                            value={editForm.location}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                location: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs sm:col-span-1"
                          />
                          <input
                            type="text"
                            placeholder="Surface (350 m²)"
                            value={editForm.surface}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                surface: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Durée (6 mois)"
                            value={editForm.duration}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                duration: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Année (2026)"
                            value={editForm.year}
                            onChange={(e) =>
                              setEditForm({ ...editForm, year: e.target.value })
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs"
                          />
                        </div>

                        <input
                          type="text"
                          placeholder="Matériaux clés séparés par virgules (ex: Béton armé C30, Étanchéité SBS)"
                          value={editForm.materialsText}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              materialsText: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs"
                        />

                        <textarea
                          rows={3}
                          placeholder="Description détaillée…"
                          value={editForm.description}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              description: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm resize-none"
                        />

                        <div className="grid gap-3 sm:grid-cols-2">
                          <ImageUploader
                            label="Photo Après (principale)"
                            value={editForm.afterImage}
                            onChange={(url) =>
                              setEditForm({ ...editForm, afterImage: url })
                            }
                            folder="tankech/projects"
                            authFetch={authFetch}
                            compact
                          />
                          <ImageUploader
                            label="Photo Avant (slider Avant/Après)"
                            value={editForm.beforeImage}
                            onChange={(url) =>
                              setEditForm({ ...editForm, beforeImage: url })
                            }
                            folder="tankech/projects"
                            authFetch={authFetch}
                            compact
                          />
                        </div>

                        {/* Existing Gallery Photos Manager */}
                        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-3">
                          <h5 className="text-xs font-extrabold text-gray-900 flex items-center gap-1.5">
                            <Camera className="h-4 w-4 text-amber-600" />
                            Galerie d&apos;avancement ({editForm.gallery.length}{" "}
                            photo{editForm.gallery.length > 1 ? "s" : ""})
                          </h5>

                          {editForm.gallery.length > 0 && (
                            <div className="space-y-2">
                              {editForm.gallery.map((photo, idx) => (
                                <div
                                  key={photo.id}
                                  className="flex items-center gap-3 rounded-xl bg-white border border-gray-200 p-2.5"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={photo.url}
                                    alt={photo.caption || photo.stage}
                                    className="h-14 w-20 rounded-lg object-cover shrink-0 bg-gray-100"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-bold text-amber-700">
                                      Étape {idx + 1} — {photo.stage}
                                      {photo.date ? ` (${photo.date})` : ""}
                                    </p>
                                    <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                                      {photo.caption || "Sans légende"}
                                    </p>
                                  </div>
                                  <div className="flex flex-col gap-1 shrink-0">
                                    <button
                                      type="button"
                                      disabled={idx === 0}
                                      onClick={() =>
                                        moveEditGalleryPhoto(idx, -1)
                                      }
                                      aria-label="Monter"
                                      className="rounded border border-gray-200 p-1 text-gray-500 hover:bg-gray-50 disabled:opacity-30"
                                    >
                                      <ChevronUp className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      disabled={
                                        idx === editForm.gallery.length - 1
                                      }
                                      onClick={() =>
                                        moveEditGalleryPhoto(idx, 1)
                                      }
                                      aria-label="Descendre"
                                      className="rounded border border-gray-200 p-1 text-gray-500 hover:bg-gray-50 disabled:opacity-30"
                                    >
                                      <ChevronDown className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeEditGalleryPhoto(photo.id)
                                    }
                                    aria-label="Supprimer cette photo"
                                    className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Add New Progress Photo to This Project */}
                          <div className="rounded-xl bg-white border border-dashed border-amber-300 p-3 space-y-2.5">
                            <p className="text-[11px] font-bold text-gray-700">
                              Ajouter une nouvelle photo d&apos;avancement :
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              <select
                                value={editPhotoDraft.stage}
                                onChange={(e) =>
                                  setEditPhotoDraft({
                                    ...editPhotoDraft,
                                    stage: e.target.value,
                                  })
                                }
                                className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs"
                              >
                                {PROJECT_STAGES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                              <input
                                type="text"
                                placeholder="Date / Période (ex: Semaine 3)"
                                value={editPhotoDraft.date}
                                onChange={(e) =>
                                  setEditPhotoDraft({
                                    ...editPhotoDraft,
                                    date: e.target.value,
                                  })
                                }
                                className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs"
                              />
                            </div>
                            <input
                              type="text"
                              placeholder="Description de l'étape (ex: Pose du carrelage et peinture)"
                              value={editPhotoDraft.caption}
                              onChange={(e) =>
                                setEditPhotoDraft({
                                  ...editPhotoDraft,
                                  caption: e.target.value,
                                })
                              }
                              className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs"
                            />
                            <ImageUploader
                              label="Photo d'étape"
                              value={editPhotoDraft.url}
                              onChange={(url) =>
                                setEditPhotoDraft({ ...editPhotoDraft, url })
                              }
                              folder="tankech/projects"
                              authFetch={authFetch}
                              compact
                            />
                            <button
                              type="button"
                              onClick={addDraftToEditGallery}
                              disabled={!editPhotoDraft.url.trim()}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-gray-950 hover:bg-amber-400 disabled:opacity-40 transition"
                            >
                              <Plus className="h-3.5 w-3.5" /> Ajouter à la
                              galerie
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                            <input
                              type="checkbox"
                              checked={editForm.featured}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  featured: e.target.checked,
                                })
                              }
                            />
                            Afficher en vedette sur l&apos;accueil
                          </label>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={cancelEditing}
                              className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50"
                            >
                              Annuler
                            </button>
                            <button
                              type="button"
                              disabled={savingEditId === p.id}
                              onClick={() => handleSaveEdit(p.id)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-500 px-5 py-2 text-xs font-bold text-gray-950 shadow hover:bg-yellow-400 disabled:opacity-50 transition"
                            >
                              {savingEditId === p.id ? (
                                <>
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />{" "}
                                  Enregistrement…
                                </>
                              ) : (
                                <>
                                  <Save className="h-3.5 w-3.5" /> Enregistrer
                                  les modifications
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {subTab === "testimonials" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleCreateTestimonial}
            className="rounded-2xl bg-white border border-gray-100 p-6 shadow-sm space-y-3.5 h-fit"
          >
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Plus className="h-5 w-5 text-yellow-500" /> Ajouter un Témoignage
            </h3>
            <input
              required
              type="text"
              placeholder="Nom du client (ex: Mohammed B.) *"
              value={newTestimonial.name}
              onChange={(e) =>
                setNewTestimonial({ ...newTestimonial, name: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Rôle (ex: Propriétaire Villa)"
              value={newTestimonial.role}
              onChange={(e) =>
                setNewTestimonial({ ...newTestimonial, role: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Localisation (ex: Malabata, Tanger)"
              value={newTestimonial.location}
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  location: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
            />
            <select
              value={newTestimonial.service}
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  service: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-gray-600 mr-1">Note :</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n} étoiles`}
                  onClick={() =>
                    setNewTestimonial({ ...newTestimonial, rating: n })
                  }
                  className="p-1"
                >
                  <Star
                    className={`h-5 w-5 ${
                      n <= newTestimonial.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              required
              rows={4}
              placeholder="Avis du client *"
              value={newTestimonial.text}
              onChange={(e) =>
                setNewTestimonial({ ...newTestimonial, text: e.target.value })
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm resize-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-yellow-500 py-3 text-sm font-bold text-gray-900 hover:bg-yellow-400 transition"
            >
              Publier le témoignage
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {testimonials.length === 0 ? (
              <div className="rounded-2xl bg-white border border-gray-100 p-10 text-center">
                <p className="text-sm text-gray-500 mb-4">
                  Aucun témoignage dans Firestore (le site affiche les 6 avis
                  par défaut).
                </p>
                <button
                  type="button"
                  onClick={seedDefaultTestimonials}
                  className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-gray-800 transition"
                >
                  <Download className="h-4 w-4" /> Importer les 6 témoignages
                  par défaut
                </button>
              </div>
            ) : (
              testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-4 rounded-2xl bg-white border border-gray-100 p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">{t.name}</h4>
                      <span className="text-xs text-gray-400">
                        {t.role} — {t.location}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-yellow-600 mt-1">
                      {t.service} • {t.rating}/5 ★
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    aria-label={`Supprimer l'avis de ${t.name}`}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import type { ProjectPhoto } from "@/data/projectsData";
import { useLanguage } from "@/components/LanguageProvider";
import FallbackImage from "@/components/FallbackImage";
import {
  Camera,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  CheckCircle2,
} from "lucide-react";

interface ProjectProgressGalleryProps {
  photos: ProjectPhoto[];
  projectTitle: string;
}

export default function ProjectProgressGallery({
  photos,
  projectTitle,
}: ProjectProgressGalleryProps) {
  const { t } = useLanguage();
  const [activeStage, setActiveStage] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const stages = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of photos) {
      const st = p.stage.trim();
      if (st && !seen.has(st)) {
        seen.add(st);
        list.push(st);
      }
    }
    return list;
  }, [photos]);

  const effectiveStage =
    activeStage === "all" || stages.includes(activeStage)
      ? activeStage
      : "all";

  const visiblePhotos = useMemo(() => {
    if (effectiveStage === "all") return photos;
    return photos.filter((p) => p.stage.trim() === effectiveStage);
  }, [photos, effectiveStage]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  if (photos.length === 0) return null;

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <div>
      {/* Stage filter pills */}
      {stages.length > 1 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveStage("all");
              setLightboxIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              effectiveStage === "all"
                ? "bg-[#0B1F44] text-white shadow-sm"
                : "border border-stone-200 bg-white text-gray-600 hover:border-amber-400 hover:text-gray-900"
            }`}
          >
            {t.projectDetail.allStages} ({photos.length})
          </button>
          {stages.map((stage) => {
            const count = photos.filter((p) => p.stage.trim() === stage).length;
            const selected = effectiveStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => {
                  setActiveStage(stage);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selected
                    ? "bg-amber-500 text-gray-950 shadow-sm"
                    : "border border-stone-200 bg-white text-gray-600 hover:border-amber-400 hover:bg-amber-50 hover:text-gray-900"
                }`}
              >
                {stage} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Visual Step-by-Step Progression Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {visiblePhotos.map((photo, index) => {
          const stepNumber = String(index + 1).padStart(2, "0");
          const lowerStage = photo.stage.toLowerCase();
          const isFinal =
            lowerStage.includes("livraison") ||
            lowerStage.includes("handover") ||
            lowerStage.includes("entrega") ||
            lowerStage.includes("التسليم");

          return (
            <article
              key={photo.id}
              className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl flex flex-col"
            >
              {/* Photo */}
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative isolate aspect-[16/10] w-full overflow-hidden bg-stone-200 text-start focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <FallbackImage
                  src={photo.url}
                  alt={photo.caption || `${projectTitle} — ${photo.stage}`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Step counter badge */}
                <span className="absolute top-3 start-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0B1F44]/90 px-3 py-1 text-xs font-extrabold text-white backdrop-blur-sm shadow">
                  {t.projectDetail.stepLabel} {stepNumber}
                </span>

                {/* Stage pill */}
                <span
                  className={`absolute top-3 end-3 z-10 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold shadow ${
                    isFinal
                      ? "bg-emerald-600 text-white"
                      : "bg-white/95 text-gray-900 backdrop-blur-sm"
                  }`}
                >
                  {isFinal && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {photo.stage}
                </span>

                {/* Hover zoom hint */}
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0B1F44] shadow-lg">
                    <Maximize2 className="h-3.5 w-3.5" />{" "}
                    {t.projectDetail.enlargePhoto}
                  </span>
                </div>
              </button>

              {/* Step details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-base font-extrabold text-[#0B1F44]">
                      {photo.stage}
                    </h3>
                    {photo.date && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/70 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        <Calendar className="h-3 w-3" />
                        {photo.date}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {photo.caption || photo.stage}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxIndex + 1} / ${visiblePhotos.length}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.common.close}
            className="absolute top-4 end-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
          >
            <X className="h-6 w-6" />
          </button>

          {visiblePhotos.length > 1 && (
            <>
              <button
                type="button"
                aria-label={t.common.previous}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + visiblePhotos.length) %
                      visiblePhotos.length
                  );
                }}
                className="absolute start-3 sm:start-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
              >
                <ChevronLeft className="h-6 w-6 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label={t.common.next}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
                }}
                className="absolute end-3 sm:end-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
              >
                <ChevronRight className="h-6 w-6 rtl:rotate-180" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-gray-950 shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <FallbackImage
                src={activePhoto.url}
                alt={
                  activePhoto.caption ||
                  `${projectTitle} — ${activePhoto.stage}`
                }
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 bg-gray-950 px-6 py-4 text-white border-t border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-yellow-500 px-3 py-0.5 text-xs font-extrabold text-gray-950">
                    <Camera className="h-3 w-3" />
                    {t.projectDetail.stepLabel}{" "}
                    {String(lightboxIndex + 1).padStart(2, "0")} —{" "}
                    {activePhoto.stage}
                  </span>
                  {activePhoto.date && (
                    <span className="text-xs text-white/60">
                      {activePhoto.date}
                    </span>
                  )}
                </div>
                {activePhoto.caption && (
                  <p className="mt-2 text-sm text-white/90">
                    {activePhoto.caption}
                  </p>
                )}
              </div>
              <span className="text-xs font-bold text-white/50 shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

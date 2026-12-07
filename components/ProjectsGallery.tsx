"use client";

import { useMemo } from "react";
import Link from "next/link";
import { projectsData, type Project } from "@/data/projectsData";
import { useLanguage } from "@/components/LanguageProvider";
import { localizeProjects } from "@/lib/i18nContent";
import ScrollReveal from "./ScrollReveal";
import FallbackImage from "./FallbackImage";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  MapPin,
  ArrowRightLeft,
  ArrowRight,
  Camera,
  Eye,
  Ruler,
  Clock,
  Layers,
} from "lucide-react";

interface ProjectsGalleryProps {
  projects?: Project[];
}

export default function ProjectsGallery({
  projects = projectsData,
}: ProjectsGalleryProps) {
  const { locale, t } = useLanguage();
  const localizedProjects = useMemo(
    () => localizeProjects(projects, locale),
    [projects, locale]
  );

  return (
    <section id="projets" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-yellow-800 mb-4">
              {t.projects.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900">
              {t.projects.titlePart1}{" "}
              <span className="text-yellow-500">{t.projects.titleHighlight}</span>{" "}
              {t.projects.titlePart2}
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              {t.projects.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localizedProjects.map((project, i) => {
            const hasBeforeAfter = Boolean(
              project.beforeImage && project.beforeImage !== project.afterImage
            );
            const stepsCount = project.gallery?.length ?? 0;

            return (
              <ScrollReveal key={project.id} delay={i * 100}>
                <article className="group overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 shadow-sm hover:border-yellow-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  {/* Image or Interactive Before/After Slider */}
                  {hasBeforeAfter && project.beforeImage ? (
                    <div className="relative">
                      <BeforeAfterSlider
                        beforeSrc={project.beforeImage}
                        afterSrc={project.afterImage}
                        alt={project.title}
                        className="h-64 w-full"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <span className="pointer-events-none absolute bottom-3 start-3 z-20 rounded-lg bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800 backdrop-blur-sm shadow-sm">
                        {project.category}
                      </span>
                      {stepsCount > 0 && (
                        <span className="pointer-events-none absolute bottom-3 end-3 z-20 inline-flex items-center gap-1 rounded-full bg-[#0B1F44]/90 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                          <Camera className="h-3 w-3 text-yellow-400" />
                          {stepsCount} {t.common.steps}
                        </span>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={`/projets/${project.id}`}
                      className="relative isolate block h-64 overflow-hidden bg-gradient-to-br from-gray-800 to-yellow-900/60 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    >
                      <FallbackImage
                        src={project.afterImage}
                        alt={project.title}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 group-hover:bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0B1F44] shadow-lg">
                          <Eye className="h-4 w-4 text-amber-600" />{" "}
                          {t.projects.viewProgress}
                        </span>
                      </div>
                      <span className="absolute top-3 start-3 z-10 rounded-lg bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800 backdrop-blur-sm shadow-sm">
                        {project.category}
                      </span>
                      {stepsCount > 0 && (
                        <span className="absolute bottom-3 end-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#0B1F44]/90 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                          <Camera className="h-3 w-3 text-yellow-400" />
                          {stepsCount} {t.common.steps}
                        </span>
                      )}
                    </Link>
                  )}

                  {/* Info + Link to Full Project Page */}
                  <Link
                    href={`/projets/${project.id}`}
                    className="p-5 flex-1 flex flex-col justify-between focus:outline-none"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                          {project.title}
                        </h3>
                        {hasBeforeAfter && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-0.5 text-[11px] font-bold text-yellow-800 shrink-0">
                            <ArrowRightLeft className="h-3 w-3" />{" "}
                            {t.common.beforeAfter}
                          </span>
                        )}
                      </div>

                      {/* Technical Specs Strip (Surface, Duration, Location) */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-md bg-white border border-gray-200 px-2 py-1 font-medium text-gray-700">
                          <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                          {project.location}
                        </span>
                        {project.surface && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-white border border-gray-200 px-2 py-1 font-semibold text-gray-800">
                            <Ruler className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                            {project.surface}
                          </span>
                        )}
                        {project.duration && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-white border border-gray-200 px-2 py-1 font-semibold text-gray-800">
                            <Clock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                            {project.duration}
                          </span>
                        )}
                      </div>

                      {/* Key Materials Tags */}
                      {project.materials && project.materials.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                          {project.materials.slice(0, 3).map((material) => (
                            <span
                              key={material}
                              className="rounded-full bg-gray-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700"
                            >
                              {material}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="mt-3 text-sm text-gray-500 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-gray-200/70 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F44] group-hover:text-amber-600 transition-colors">
                        {t.projects.viewDetailsAndSteps}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </span>
                      {project.year && (
                        <span className="text-[11px] font-semibold text-gray-400">
                          {project.year}
                        </span>
                      )}
                    </div>
                  </Link>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

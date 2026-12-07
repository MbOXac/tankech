"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Project, ProjectPhoto } from "@/data/projectsData";
import type { ServiceCategory } from "@/data/servicesData";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import {
  localizeProject,
  localizeProjects,
  localizeStage,
} from "@/lib/i18nContent";
import FallbackImage from "@/components/FallbackImage";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ProjectProgressGallery from "@/components/ProjectProgressGallery";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import {
  ChevronRight,
  MapPin,
  Ruler,
  Clock,
  Calendar,
  Camera,
  ArrowRight,
  ArrowLeft,
  ArrowRightLeft,
  Phone,
  MessageCircle,
  CheckCircle2,
  Shield,
  Layers,
} from "lucide-react";

interface Props {
  project: Project;
  otherProjects: Project[];
  allServices: ServiceCategory[];
}

export default function ProjectDetailContent({
  project: rawProject,
  otherProjects: rawOthers,
  allServices,
}: Props) {
  const { locale, t } = useLanguage();

  const project = useMemo(
    () => localizeProject(rawProject, locale),
    [rawProject, locale]
  );
  const otherProjects = useMemo(
    () => localizeProjects(rawOthers, locale),
    [rawOthers, locale]
  );

  const hasBeforeAfter = Boolean(
    project.beforeImage && project.beforeImage !== project.afterImage
  );

  const progressPhotos: ProjectPhoto[] = useMemo(() => {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    if (hasBeforeAfter && project.beforeImage) {
      return [
        {
          id: `${project.id}-before`,
          url: project.beforeImage,
          stage: localizeStage("État initial / Démolition", locale),
          caption: project.description,
          date: t.common.before,
        },
        {
          id: `${project.id}-after`,
          url: project.afterImage,
          stage: localizeStage("Livraison finale", locale),
          caption: project.description,
          date: project.year || t.common.after,
        },
      ];
    }
    return [
      {
        id: `${project.id}-final`,
        url: project.afterImage,
        stage: localizeStage("Livraison finale", locale),
        caption: project.description,
        date: project.year || "",
      },
    ];
  }, [project, hasBeforeAfter, locale, t.common.before, t.common.after]);

  const specs = [
    { icon: MapPin, label: t.projectDetail.locationLabel, value: project.location },
    ...(project.surface
      ? [{ icon: Ruler, label: t.projectDetail.surfaceLabel, value: project.surface }]
      : []),
    ...(project.duration
      ? [{ icon: Clock, label: t.projectDetail.durationLabel, value: project.duration }]
      : []),
    ...(project.year
      ? [{ icon: Calendar, label: t.projectDetail.yearLabel, value: project.year }]
      : []),
  ];

  return (
    <>
      {/* Split Architectural Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#FCFBFA] to-white border-b border-stone-200/80 pt-32 pb-16 md:pt-40 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 end-0 h-96 w-96 rounded-full bg-amber-200/25 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-medium text-gray-500"
          >
            <Link href="/" className="hover:text-gray-900 transition">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400 rtl:rotate-180" />
            <Link href="/#projets" className="hover:text-gray-900 transition">
              {t.projectDetail.breadcrumbProjects}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400 rtl:rotate-180" />
            <span className="text-amber-700 font-bold">{project.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Project Summary */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Link
                  href={`/services/${project.categorySlug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F44] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#132f66] transition"
                >
                  <Layers className="h-3.5 w-3.5 text-yellow-400" />
                  {project.category}
                </Link>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">
                  <Camera className="h-3.5 w-3.5 text-amber-700" />
                  {progressPhotos.length} {t.common.progressPhotos}
                </span>
                {hasBeforeAfter && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    <ArrowRightLeft className="h-3.5 w-3.5" />{" "}
                    {t.projectDetail.beforeAfterBadge}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-[#0B1F44] tracking-tight leading-[1.1]">
                {project.title}
              </h1>

              <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400" />

              <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed">
                {project.description}
              </p>

              {/* Key Specs Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {specs.map((spec) => {
                  const SpecIcon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-stone-200/80 bg-white px-3.5 py-3 shadow-sm"
                    >
                      <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                        <SpecIcon className="h-3.5 w-3.5 text-amber-600" />
                        {spec.label}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[#0B1F44]">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Key Technical Materials */}
              {project.materials && project.materials.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-gray-400">
                    <Layers className="h-3.5 w-3.5 text-amber-600" />
                  </span>
                  {project.materials.map((material) => (
                    <span
                      key={material}
                      className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-[#0B1F44] shadow-2xs"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              )}

              {/* Action CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#devis-projet"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-6 py-3.5 text-sm sm:text-base font-bold text-gray-950 shadow-md transition hover:bg-yellow-400 hover:shadow-lg active:scale-95"
                >
                  {t.common.requestSimilarQuote}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
                <a
                  href={whatsappLink(
                    `${t.projectDetail.whatsappProjectMsg} "${project.title}" (${project.location}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition hover:bg-green-600"
                >
                  <MessageCircle className="h-5 w-5" /> {t.common.whatsapp}
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  dir="ltr"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3.5 text-sm sm:text-base font-bold text-[#0B1F44] shadow-sm transition hover:border-[#0B1F44] hover:bg-gray-50"
                >
                  <Phone className="h-4 w-4 text-amber-600" />{" "}
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Right Framed Visual */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -end-3 inset-0 rounded-3xl border-2 border-amber-400/50 bg-amber-50/40"
                />
                {hasBeforeAfter && project.beforeImage ? (
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/10">
                    <BeforeAfterSlider
                      beforeSrc={project.beforeImage}
                      afterSrc={project.afterImage}
                      alt={project.title}
                      className="aspect-[4/3] w-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="bg-[#0B1F44] px-4 py-2.5 text-center text-xs font-semibold text-white/90">
                      {t.projectDetail.sliderHint}
                    </div>
                  </div>
                ) : (
                  <div className="relative isolate aspect-[4/3] w-full overflow-hidden rounded-3xl bg-stone-200 shadow-2xl ring-1 ring-black/10">
                    <FallbackImage
                      src={project.afterImage}
                      alt={`${project.title} — ${siteConfig.name}`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                      className="object-cover"
                    />
                    <div className="absolute bottom-4 start-4 end-4 sm:end-auto z-10 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg ring-1 ring-black/5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F44] text-yellow-400">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#0B1F44] leading-tight">
                          {t.projectDetail.deliveredTitle}
                        </p>
                        <p className="text-xs font-medium text-gray-500 mt-0.5">
                          {project.location} • {project.category}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Progress Gallery */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-yellow-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-yellow-800 mb-3">
                  {t.projectDetail.progressBadge}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-[#0B1F44]">
                  {t.projectDetail.progressTitlePart1}{" "}
                  <span className="text-amber-600">
                    {t.projectDetail.progressTitleHighlight}
                  </span>
                </h2>
                <p className="mt-3 text-gray-500">
                  {t.projectDetail.progressSubtitle}
                </p>
              </div>
              <Link
                href={`/services/${project.categorySlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1F44] hover:text-amber-600 transition shrink-0"
              >
                {t.projectDetail.seeService} {project.category}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </ScrollReveal>

          <ProjectProgressGallery
            photos={progressPhotos}
            projectTitle={project.title}
          />

          {/* Quality Assurance Strip */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3 rounded-2xl bg-[#0B1F44] p-6 md:p-8 text-white">
            <div className="flex items-start gap-3">
              <Shield className="h-6 w-6 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">
                  {t.projectDetail.transparentTitle}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {t.projectDetail.transparentDesc}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">
                  {t.projectDetail.materialsTitle}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {t.projectDetail.materialsDesc}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-6 w-6 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">
                  {t.projectDetail.deadlinesTitle}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {t.projectDetail.deadlinesDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-filled Quote Request Section */}
      <section
        id="devis-projet"
        className="py-16 md:py-24 bg-[#FAF8F4] border-y border-stone-200/70"
      >
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center mb-8">
            <span className="inline-block rounded-full bg-yellow-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-yellow-800 mb-3">
              {t.projectDetail.quoteBadge}
            </span>
            <h2 className="text-3xl font-black text-[#0B1F44]">
              {t.projectDetail.quoteTitle}
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {t.projectDetail.quoteSubtitle}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200/80 shadow-lg p-6 md:p-10">
            <ContactForm
              services={allServices}
              defaultService={rawProject.category}
              defaultMessage={`${t.projectDetail.defaultQuoteMsg} "${project.title}" (${project.location}).`}
            />
          </div>
        </div>
      </section>

      {/* Other Recent Projects */}
      {otherProjects.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl font-black text-[#0B1F44]">
                {t.projectDetail.otherTitlePart1}{" "}
                <span className="text-amber-600">
                  {t.projectDetail.otherTitleHighlight}
                </span>
              </h2>
              <Link
                href="/#projets"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-[#0B1F44] transition"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />{" "}
                {t.projectDetail.backToAllProjects}
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((other) => {
                const count = other.gallery?.length ?? 0;
                return (
                  <Link
                    key={other.id}
                    href={`/projets/${other.id}`}
                    className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <div className="relative isolate h-52 overflow-hidden bg-stone-200">
                      <FallbackImage
                        src={other.afterImage}
                        alt={other.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 start-3 z-10 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold text-gray-900 shadow-sm">
                        {other.category}
                      </span>
                      {count > 0 && (
                        <span className="absolute bottom-3 end-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#0B1F44]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                          <Camera className="h-3 w-3 text-yellow-400" />
                          {count} {t.common.steps}
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                          {other.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="h-3.5 w-3.5" /> {other.location}
                        </p>
                        <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                          {other.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B1F44] group-hover:text-amber-600 transition">
                        {t.projects.viewDetailsAndSteps}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

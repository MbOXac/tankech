"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";
import { whatsappLink } from "@/data/siteConfig";
import {
  QUALIFICATIONS_SECTORS,
  QUALIFICATIONS_COPY,
  TOTAL_SECTORS,
  TOTAL_QUALIFICATIONS,
  type ClassificationLevel,
  type QualificationIconKey,
} from "@/data/qualificationsData";
import {
  Award,
  Building2,
  Droplets,
  DoorOpen,
  Thermometer,
  ShieldCheck,
  Layers,
  LayoutGrid,
  Paintbrush,
  Sparkles,
  Snowflake,
  UtensilsCrossed,
  FileCheck2,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Lock,
} from "lucide-react";

const SECTOR_ICONS: Record<QualificationIconKey, typeof Building2> = {
  building: Building2,
  droplets: Droplets,
  door: DoorOpen,
  thermometer: Thermometer,
  shield: ShieldCheck,
  layers: Layers,
  grid: LayoutGrid,
  paintbrush: Paintbrush,
  sparkles: Sparkles,
  snowflake: Snowflake,
  utensils: UtensilsCrossed,
};

const CLASS_LEVELS: ClassificationLevel[] = [3, 4, 5];

function getClassBadgeClasses(
  classe: ClassificationLevel,
  isDark: boolean
): string {
  if (classe === 3) {
    return isDark
      ? "bg-yellow-500/15 text-yellow-300 border-yellow-500/35"
      : "bg-yellow-100 text-yellow-900 border-yellow-300";
  }
  if (classe === 4) {
    return isDark
      ? "bg-sky-500/15 text-sky-300 border-sky-500/35"
      : "bg-sky-100 text-sky-900 border-sky-300";
  }
  return isDark
    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
    : "bg-emerald-100 text-emerald-900 border-emerald-300";
}

interface QualificationsSectionProps {
  id?: string;
  variant?: "preview" | "full";
  theme?: "dark" | "light";
}

export default function QualificationsSection({
  id = "qualifications",
  variant = "full",
  theme = "dark",
}: QualificationsSectionProps) {
  const { locale } = useLanguage();
  const copy = QUALIFICATIONS_COPY[locale];
  const isDark = theme === "dark";

  const [selectedClass, setSelectedClass] = useState<
    "all" | ClassificationLevel
  >("all");
  const [expanded, setExpanded] = useState(variant === "full");

  const classCounts = useMemo(() => {
    const counts: Record<ClassificationLevel, number> = { 3: 0, 4: 0, 5: 0 };
    for (const item of QUALIFICATIONS_SECTORS) {
      counts[item.classe] += 1;
    }
    return counts;
  }, []);

  const filteredSectors = useMemo(() => {
    if (selectedClass === "all") return QUALIFICATIONS_SECTORS;
    return QUALIFICATIONS_SECTORS.filter((s) => s.classe === selectedClass);
  }, [selectedClass]);

  const showAll =
    variant === "full" || expanded || selectedClass !== "all";
  const visibleSectors = showAll
    ? filteredSectors
    : filteredSectors.slice(0, 6);

  const summaryStats = [
    { value: String(TOTAL_SECTORS), label: copy.statSectors },
    { value: String(TOTAL_QUALIFICATIONS), label: copy.statQualifications },
    { value: copy.statClassesValue, label: copy.statClassesLabel },
    { value: copy.statValidityValue, label: copy.statValidityLabel },
  ];

  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 scroll-mt-24 overflow-hidden ${
        isDark ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.12),transparent_60%)]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        {/* Header & Ministry Accreditation */}
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 ${
                isDark
                  ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30"
                  : "bg-yellow-100 text-yellow-800 border border-yellow-200"
              }`}
            >
              <Award className="h-4 w-4" />
              {copy.badge}
            </span>

            <h2
              className={`text-3xl md:text-5xl font-black tracking-tight ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {copy.titlePart1}{" "}
              <span className={isDark ? "text-yellow-400" : "text-yellow-500"}>
                {copy.titleHighlight}
              </span>
            </h2>

            <p
              className={`mt-4 text-base md:text-lg leading-relaxed ${
                isDark ? "text-white/65" : "text-gray-600"
              }`}
            >
              {copy.subtitle}
            </p>

            {/* Ministry bar */}
            <div
              className={`mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border px-5 py-2.5 text-xs sm:text-sm font-medium ${
                isDark
                  ? "bg-white/5 border-white/10 text-white/80"
                  : "bg-white border-gray-200 text-gray-700 shadow-xs"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-4 w-4 text-yellow-500 shrink-0" />
                {copy.ministryLabel}
              </span>
              <span
                aria-hidden="true"
                className={isDark ? "text-white/30" : "text-gray-300"}
              >
                •
              </span>
              <span className={isDark ? "text-yellow-300/90" : "text-gray-500"}>
                {copy.decreeLabel}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Summary KPI Strip */}
        <ScrollReveal delay={80}>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {summaryStats.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl border p-5 text-center transition ${
                  isDark
                    ? "bg-white/[0.04] border-white/10"
                    : "bg-white border-gray-200 shadow-xs"
                }`}
              >
                <p
                  dir="ltr"
                  className={`text-2xl sm:text-3xl font-black tabular-nums ${
                    isDark ? "text-yellow-400" : "text-gray-900"
                  }`}
                >
                  {stat.value}
                </p>
                <p
                  className={`mt-1 text-xs sm:text-sm font-medium ${
                    isDark ? "text-white/60" : "text-gray-500"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Class Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedClass("all")}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
              selectedClass === "all"
                ? "bg-yellow-500 text-gray-950 shadow-md"
                : isDark
                  ? "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-yellow-400"
            }`}
          >
            {copy.filterAll}{" "}
            <span className="opacity-75" dir="ltr">
              ({TOTAL_SECTORS})
            </span>
          </button>

          {CLASS_LEVELS.map((level) => {
            const active = selectedClass === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedClass(level)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                  active
                    ? "bg-yellow-500 text-gray-950 shadow-md"
                    : isDark
                      ? "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10 hover:text-white"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-yellow-400"
                }`}
              >
                {copy.classPrefix} {level}{" "}
                <span className="opacity-75" dir="ltr">
                  ({classCounts[level]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Sector Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSectors.map((item) => {
            const Icon = SECTOR_ICONS[item.icon] ?? Building2;
            const badgeClass = getClassBadgeClasses(item.classe, isDark);

            return (
              <div
                key={item.sector}
                className={`group flex flex-col rounded-2xl border p-6 transition-all duration-300 ${
                  isDark
                    ? "bg-white/[0.04] border-white/10 hover:border-yellow-500/40 hover:bg-white/[0.06]"
                    : "bg-white border-gray-200 shadow-xs hover:border-yellow-400 hover:shadow-md"
                }`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isDark
                          ? "bg-yellow-500/15 text-yellow-400 group-hover:bg-yellow-500 group-hover:text-gray-950"
                          : "bg-yellow-100 text-yellow-700 group-hover:bg-yellow-500 group-hover:text-gray-950"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDark ? "text-white/50" : "text-gray-400"
                        }`}
                      >
                        {copy.sectorPrefix}{" "}
                        <span
                          dir="ltr"
                          className={
                            isDark ? "text-yellow-400" : "text-yellow-600"
                          }
                        >
                          {item.sector}
                        </span>
                      </span>
                      <p
                        className={`text-[11px] font-medium ${
                          isDark ? "text-white/40" : "text-gray-400"
                        }`}
                      >
                        {item.qualifications.length} {copy.qualificationsCount}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-extrabold tracking-wide ${badgeClass}`}
                  >
                    {copy.classPrefix} {item.classe}
                  </span>
                </div>

                {/* Sector Title */}
                <h3
                  className={`mt-4 text-lg font-bold leading-snug ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {item.title[locale]}
                </h3>

                {/* Qualifications List */}
                <ul
                  className={`mt-4 space-y-2.5 pt-4 border-t ${
                    isDark ? "border-white/10" : "border-gray-100"
                  }`}
                >
                  {item.qualifications.map((q) => (
                    <li
                      key={q.code}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <span
                        dir="ltr"
                        className={`mt-0.5 inline-flex min-w-[2.1rem] shrink-0 items-center justify-center rounded-md px-1.5 py-0.5 font-mono text-xs font-bold ${
                          isDark
                            ? "bg-white/10 text-yellow-300"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {q.code}
                      </span>
                      <span
                        className={
                          isDark ? "text-white/75" : "text-gray-600"
                        }
                      >
                        {q.label[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Preview Expand / Full Page Controls */}
        {variant === "preview" && selectedClass === "all" && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition cursor-pointer ${
                isDark
                  ? "bg-white/10 text-white hover:bg-white/15 border border-white/15"
                  : "bg-white text-gray-900 hover:bg-gray-100 border border-gray-200 shadow-xs"
              }`}
            >
              {expanded ? (
                <>
                  {copy.showLessBtn}
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  {copy.showAllBtn}
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>

            <Link
              href="/about#qualifications"
              className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                isDark
                  ? "text-yellow-400 hover:text-yellow-300"
                  : "text-yellow-700 hover:text-yellow-800"
              }`}
            >
              {copy.viewFullPageBtn}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        )}

        {/* Confidential Tender Dossier CTA Bar */}
        <ScrollReveal delay={120}>
          <div
            className={`mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border p-6 md:flex-row md:items-center md:p-8 ${
              isDark
                ? "bg-gradient-to-r from-yellow-500/10 via-white/[0.04] to-white/[0.02] border-yellow-500/25"
                : "bg-white border-gray-200 shadow-sm"
            }`}
          >
            <div className="flex items-start gap-4 max-w-2xl">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "bg-yellow-500/15 text-yellow-400"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                <FileCheck2 className="h-6 w-6" />
              </div>
              <div>
                <h3
                  className={`flex items-center gap-2 text-lg font-bold ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {copy.tenderTitle}
                  <Lock
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? "text-yellow-400/80" : "text-yellow-600"
                    }`}
                  />
                </h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    isDark ? "text-white/65" : "text-gray-600"
                  }`}
                >
                  {copy.tenderSubtitle}
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-6 py-3 text-sm font-bold text-gray-950 shadow transition hover:bg-yellow-400 active:scale-95"
              >
                {copy.tenderContactBtn}
              </Link>
              <a
                href={whatsappLink(copy.tenderWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-green-600 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                {copy.tenderWhatsappBtn}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

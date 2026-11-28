"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import { LOCALE_META } from "@/lib/i18n";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Calculator,
  ArrowRight,
  MessageCircle,
  Clock,
  Sparkles,
} from "lucide-react";

interface ProjectTypeOption {
  id: string;
  serviceTitle: string;
  minArea: number;
  maxArea: number;
  defaultArea: number;
  basePerUnit: [number, number];
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "renovation",
    serviceTitle: "Rénovation",
    minArea: 25,
    maxArea: 400,
    defaultArea: 90,
    basePerUnit: [1600, 2400],
  },
  {
    id: "gros-oeuvre",
    serviceTitle: "Gros Œuvre",
    minArea: 60,
    maxArea: 600,
    defaultArea: 150,
    basePerUnit: [2200, 3200],
  },
  {
    id: "epoxy",
    serviceTitle: "Résine Époxy",
    minArea: 15,
    maxArea: 500,
    defaultArea: 60,
    basePerUnit: [280, 480],
  },
  {
    id: "peinture",
    serviceTitle: "Peinture & Finitions",
    minArea: 20,
    maxArea: 500,
    defaultArea: 100,
    basePerUnit: [70, 140],
  },
  {
    id: "salle-de-bain",
    serviceTitle: "Rénovation",
    minArea: 6,
    maxArea: 60,
    defaultArea: 12,
    basePerUnit: [2200, 3600],
  },
  {
    id: "plomb-elec",
    serviceTitle: "Électricité",
    minArea: 30,
    maxArea: 400,
    defaultArea: 100,
    basePerUnit: [250, 450],
  },
];

const FINISH_TIERS = [
  { id: "standard", factor: 1 },
  { id: "standing", factor: 1.32 },
  { id: "luxe", factor: 1.68 },
] as const;

export default function BudgetEstimator() {
  const { locale, t } = useLanguage();
  const [selectedTypeId, setSelectedTypeId] = useState(PROJECT_TYPES[0].id);
  const [area, setArea] = useState(PROJECT_TYPES[0].defaultArea);
  const [tierId, setTierId] =
    useState<(typeof FINISH_TIERS)[number]["id"]>("standing");

  const projectType =
    PROJECT_TYPES.find((p) => p.id === selectedTypeId) ?? PROJECT_TYPES[0];
  const tier = FINISH_TIERS.find((item) => item.id === tierId) ?? FINISH_TIERS[1];

  const typeCopy = t.budget.projectTypes[projectType.id];
  const tierCopy = t.budget.tiers[tier.id];
  const numberLocale = LOCALE_META[locale].numberLocale;

  const handleSelectType = (opt: ProjectTypeOption) => {
    setSelectedTypeId(opt.id);
    setArea(opt.defaultArea);
  };

  const { minEstimate, maxEstimate } = useMemo(() => {
    const rawMin = area * projectType.basePerUnit[0] * tier.factor;
    const rawMax = area * projectType.basePerUnit[1] * tier.factor;
    return {
      minEstimate: Math.round(rawMin / 500) * 500,
      maxEstimate: Math.round(rawMax / 500) * 500,
    };
  }, [area, projectType, tier]);

  const summaryText = `${t.budget.summaryPrefix} : ${typeCopy.label} — ${t.budget.surfaceLabel} : ${area} ${typeCopy.unitLabel} — ${t.budget.finishLabel} : ${tierCopy.label} — ${minEstimate.toLocaleString(numberLocale)} – ${maxEstimate.toLocaleString(numberLocale)} DH.`;

  const contactHref = `/contact?service=${encodeURIComponent(
    projectType.serviceTitle
  )}&message=${encodeURIComponent(summaryText)}`;

  return (
    <section
      id="simulateur"
      className="py-20 md:py-24 bg-[#FAF8F4] border-y border-stone-200/70"
    >
      <div className="mx-auto max-w-6xl px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 mb-4">
              <Calculator className="h-3.5 w-3.5" /> {t.budget.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44]">
              {t.budget.titlePart1}{" "}
              <span className="text-amber-600">{t.budget.titleHighlight}</span>
            </h2>
            <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
              {t.budget.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="grid gap-8 lg:grid-cols-12 rounded-3xl bg-white border border-stone-200/80 p-6 md:p-10 shadow-xl">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-7">
              {/* Step 1: Project type */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">
                  {t.budget.step1}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PROJECT_TYPES.map((opt) => {
                    const active = opt.id === selectedTypeId;
                    const optCopy = t.budget.projectTypes[opt.id];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectType(opt)}
                        className={`rounded-xl border px-4 py-3 text-start text-sm font-bold transition ${
                          active
                            ? "border-[#0B1F44] bg-[#0B1F44] text-white shadow-md"
                            : "border-gray-200 bg-gray-50/70 text-gray-700 hover:border-amber-400 hover:bg-amber-50/40"
                        }`}
                      >
                        {optCopy.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Surface */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400">
                    {t.budget.step2}
                  </p>
                  <span className="rounded-xl bg-amber-100 px-3 py-1 text-base font-black text-[#0B1F44] tabular-nums">
                    {area} {typeCopy.unitLabel}
                  </span>
                </div>
                <input
                  type="range"
                  min={projectType.minArea}
                  max={projectType.maxArea}
                  step={projectType.maxArea > 100 ? 5 : 1}
                  aria-label={t.budget.areaAria}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] font-medium text-gray-400">
                  <span>
                    {projectType.minArea} {typeCopy.unitLabel}
                  </span>
                  <span>
                    {projectType.maxArea} {typeCopy.unitLabel}
                  </span>
                </div>
              </div>

              {/* Step 3: Finish Level */}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">
                  {t.budget.step3}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {FINISH_TIERS.map((tierOption) => {
                    const active = tierOption.id === tierId;
                    const copy = t.budget.tiers[tierOption.id];
                    return (
                      <button
                        key={tierOption.id}
                        type="button"
                        onClick={() => setTierId(tierOption.id)}
                        className={`rounded-xl border p-3.5 text-start transition ${
                          active
                            ? "border-amber-500 bg-amber-50 ring-2 ring-amber-200"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <p className="text-sm font-extrabold text-[#0B1F44]">
                          {copy.label}
                        </p>
                        <p className="mt-1 text-[11px] text-gray-500 leading-snug">
                          {copy.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Result Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0B1F44] p-6 md:p-8 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-yellow-400">
                  <Sparkles className="h-3.5 w-3.5" /> {t.budget.indicativeBadge}
                </span>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-white/60">
                  {t.budget.estimatedBudget} ({typeCopy.label})
                </p>
                <p
                  dir="ltr"
                  className="mt-2 text-3xl sm:text-4xl font-black text-yellow-400 tabular-nums leading-tight"
                >
                  {minEstimate.toLocaleString(numberLocale)} –{" "}
                  {maxEstimate.toLocaleString(numberLocale)} DH
                </p>

                <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/75">
                  <div className="flex justify-between">
                    <span>{t.budget.surfaceLabel}</span>
                    <strong className="text-white">
                      {area} {typeCopy.unitLabel}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.budget.finishLabel}</span>
                    <strong className="text-white">{tierCopy.label}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-yellow-400" />{" "}
                      {t.budget.avgTimelineLabel}
                    </span>
                    <strong className="text-white">{typeCopy.weeksRange}</strong>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-2.5">
                <Link
                  href={contactHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3.5 text-sm font-black text-gray-950 shadow-lg hover:bg-yellow-400 transition active:scale-95"
                >
                  {t.budget.ctaPreciseQuote}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <a
                  href={whatsappLink(
                    `${t.budget.whatsappIntro}\n${summaryText}\n${t.budget.whatsappOutro}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white hover:bg-green-600 transition"
                >
                  <MessageCircle className="h-4 w-4" /> {t.budget.ctaWhatsapp}
                </a>
                <p className="text-center text-[11px] text-white/45 pt-1">
                  {t.budget.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

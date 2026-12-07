"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Play,
  Film,
  Volume2,
  CheckCircle2,
  ArrowRight,
  Shield,
  Camera,
  Clock,
} from "lucide-react";

type ReelVersion = "fr-ar" | "en-es";

const REEL_SOURCES: Record<ReelVersion, { src: string; label: string }> = {
  "fr-ar": {
    src: "/videos/tankech-reel-9x16.mp4",
    label: "FR Audio • AR Sub",
  },
  "en-es": {
    src: "/videos/tankech-reel-en-es-9x16.mp4",
    label: "EN Audio • ES Sub",
  },
};

const VIDEO_COPY = {
  fr: {
    badge: "Vidéo Officielle • 1 min",
    titlePart1: "Découvrez",
    titleHighlight: "TANKECH",
    titlePart2: "en vidéo",
    subtitle:
      "Notre mission, nos équipes sur le terrain et nos 7 domaines d'expertise à Tanger — disponible en Français (sous-titres Arabe) et en Anglais (sous-titres Espagnol).",
    points: [
      "Un seul interlocuteur du gros œuvre jusqu'aux finitions",
      "67+ projets livrés et 7+ ans d'expérience à Tanger",
      "Suivi de chantier en direct en photos & urgence 24/7",
    ],
  },
  ar: {
    badge: "الفيديو الرسمي • دقيقة واحدة",
    titlePart1: "تعرّف على",
    titleHighlight: "TANKECH",
    titlePart2: "بالفيديو",
    subtitle:
      "رؤيتنا، فرقنا الميدانية ومجالات خبرتنا السبعة في طنجة — متوفر بالفرنسية مع ترجمة عربية، وبالإنجليزية مع ترجمة إسبانية.",
    points: [
      "مخاطب واحد من الأشغال الكبرى حتى تسليم المفاتيح",
      "أكثر من 67 مشروعاً منجزاً و7 سنوات خبرة في طنجة",
      "متابعة الورش مباشرة بالصور وطوارئ 24/7",
    ],
  },
  en: {
    badge: "Official Film • 1 min",
    titlePart1: "Discover",
    titleHighlight: "TANKECH",
    titlePart2: "in 1 minute",
    subtitle:
      "Our mission, our on-site teams, and 7 areas of expertise in Tangier — available in English (Spanish subtitles) and French (Arabic subtitles).",
    points: [
      "One trusted partner from structural work to handover",
      "67+ completed projects and 7+ years of experience",
      "Live photo site tracking & 24/7 emergency response",
    ],
  },
  es: {
    badge: "Video Oficial • 1 min",
    titlePart1: "Descubre",
    titleHighlight: "TANKECH",
    titlePart2: "en 1 minuto",
    subtitle:
      "Nuestra misión, nuestros equipos en obra y nuestras 7 áreas de experiencia en Tánger — disponible en Inglés (subtítulos en Español) y Francés (subtítulos en Árabe).",
    points: [
      "Un solo interlocutor de la estructura a la entrega",
      "67+ proyectos realizados y 7+ años de experiencia",
      "Seguimiento en directo con fotos y urgencias 24/7",
    ],
  },
} as const;

const POINT_ICONS = [Shield, Camera, Clock];

export default function PresentationVideo() {
  const { locale, t } = useLanguage();
  const copy = VIDEO_COPY[locale];
  const [manualVersion, setManualVersion] = useState<ReelVersion | null>(null);

  const defaultVersion: ReelVersion =
    locale === "en" || locale === "es" ? "en-es" : "fr-ar";
  const activeVersion: ReelVersion = manualVersion ?? defaultVersion;
  const activeReel = REEL_SOURCES[activeVersion];

  return (
    <section
      id="presentation-video"
      className="py-16 md:py-24 bg-[#FAF8F4] border-y border-stone-200/70"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 mb-4">
                <Film className="h-3.5 w-3.5" /> {copy.badge}
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] leading-tight">
                {copy.titlePart1}{" "}
                <span className="text-amber-600">{copy.titleHighlight}</span>{" "}
                {copy.titlePart2}
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400" />
              <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed">
                {copy.subtitle}
              </p>

              <ul className="mt-7 space-y-3.5">
                {copy.points.map((pt, idx) => {
                  const Icon = POINT_ICONS[idx] ?? CheckCircle2;
                  return (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm md:text-base font-semibold text-[#0B1F44]"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0B1F44] text-yellow-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-6 py-3.5 text-sm font-bold text-gray-950 shadow-md transition hover:bg-yellow-400 active:scale-95"
                >
                  {t.common.requestFreeQuote}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>

                {/* Version switcher */}
                <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 shadow-xs">
                  {(["fr-ar", "en-es"] as const).map((ver) => {
                    const selected = activeVersion === ver;
                    return (
                      <button
                        key={ver}
                        type="button"
                        onClick={() => setManualVersion(ver)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                          selected
                            ? "bg-[#0B1F44] text-yellow-400 shadow-xs"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        {REEL_SOURCES[ver].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right vertical 9:16 Reel player */}
          <div className="lg:col-span-6 flex justify-center">
            <ScrollReveal delay={100}>
              <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -end-3 inset-0 rounded-[2rem] border-2 border-amber-400/60 bg-amber-50/40"
                />
                <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1F44] shadow-2xl ring-1 ring-black/15">
                  <video
                    key={activeReel.src}
                    controls
                    playsInline
                    preload="metadata"
                    poster="/videos/tankech-reel-poster.jpg"
                    className="w-full aspect-[9/16] bg-black object-cover"
                  >
                    <source src={activeReel.src} type="video/mp4" />
                  </video>
                  <div className="flex items-center justify-between gap-2 bg-[#0B1F44] px-4 py-3 text-[11px] font-semibold text-white/85">
                    <span className="inline-flex items-center gap-1.5">
                      <Play className="h-3.5 w-3.5 text-yellow-400" /> TANKECH
                      Reel 9:16
                    </span>
                    <span className="text-yellow-400 font-bold">
                      {activeReel.label}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import FallbackImage from "./FallbackImage";
import { Calculator, FileText, Phone, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const HERO_DISTINCT_CTA = {
  fr: {
    simulator: "Simuler mon budget",
    freeQuote: "Devis Gratuit 24h",
    emergencyPrefix: "Urgence 24/7 :",
  },
  ar: {
    simulator: "احسب ميزانيتك الآن",
    freeQuote: "عرض سعر مجاني 24 ساعة",
    emergencyPrefix: "طوارئ 24/7:",
  },
  en: {
    simulator: "Estimate My Budget",
    freeQuote: "Free Quote in 24h",
    emergencyPrefix: "24/7 Emergency:",
  },
  es: {
    simulator: "Simular mi presupuesto",
    freeQuote: "Presupuesto Gratis 24h",
    emergencyPrefix: "Urgencias 24/7:",
  },
};

export default function Hero() {
  const { locale, t } = useLanguage();
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cta = HERO_DISTINCT_CTA[locale];

  useEffect(() => {
    if (siteConfig.heroVideo && videoRef.current) {
      videoRef.current.play().catch(() => {
        // autoplay blocked — fallback image/gradient remains visible
      });
    }
  }, []);

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gray-900 pt-28 pb-12 md:pt-36 md:pb-16">
      {/* Background fallback image & gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-900/30 animate-gradient" />
      <FallbackImage
        src={siteConfig.ogImage}
        alt={`${siteConfig.name} — ${t.common.tagline}`}
        sizes="100vw"
        priority
        className={`object-cover transition-opacity duration-1000 ${
          videoLoaded ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Optional background video when configured */}
      {siteConfig.heroVideo && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={siteConfig.heroVideo} type="video/mp4" />
        </video>
      )}

      {/* Dark gradient overlay for contrast & clean header readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/75" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2 text-sm font-medium text-white/95 shadow-lg">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          {t.hero.badgePrefix} {t.common.address} — {t.common.emergencyLabel}
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight text-white tracking-tight">
          {t.hero.titleLine1}
          <br />
          <span className="text-yellow-400">{t.hero.titleLine2}</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Distinct Purpose CTAs: Budget Simulator + Free Quote + 24/7 Emergency */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/#simulateur"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-yellow-500 px-8 py-4 text-lg font-bold text-gray-900 shadow-lg transition hover:bg-yellow-400 hover:shadow-xl active:scale-95"
          >
            <Calculator className="h-5 w-5" />
            {cta.simulator}
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-white/20 hover:shadow-xl active:scale-95"
          >
            <FileText className="h-5 w-5 text-yellow-400" />
            {cta.freeQuote}
          </Link>
        </div>

        {/* Direct 24/7 Emergency Hotline */}
        <div className="mt-5 flex justify-center">
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-full bg-red-600/20 border border-red-500/40 px-4 py-1.5 text-sm font-semibold text-white/95 backdrop-blur-sm transition hover:bg-red-600/35"
          >
            <Phone className="h-3.5 w-3.5 text-red-400" />
            <span>{cta.emergencyPrefix}</span>
            <span dir="ltr" className="font-bold text-yellow-300">
              {siteConfig.phone}
            </span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 animate-bounce">
          <ChevronDown
            className="mx-auto h-8 w-8 text-white/40"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

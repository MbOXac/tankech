"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Home, Wrench, Phone, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const NOT_FOUND_COPY = {
  fr: {
    code: "Erreur 404",
    title: "Page introuvable",
    subtitle:
      "La page que vous recherchez n'existe plus ou a été déplacée. Retournez à l'accueil ou découvrez nos services de construction et rénovation à Tanger.",
    homeBtn: "Retour à l'accueil",
    servicesBtn: "Voir nos services",
    contactBtn: "Nous contacter",
  },
  ar: {
    code: "خطأ 404",
    title: "الصفحة غير موجودة",
    subtitle:
      "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها. يمكنك العودة إلى الصفحة الرئيسية أو تصفح خدماتنا في البناء والتجديد.",
    homeBtn: "العودة للرئيسية",
    servicesBtn: "تصفح الخدمات",
    contactBtn: "اتصل بنا",
  },
  en: {
    code: "Error 404",
    title: "Page not found",
    subtitle:
      "The page you are looking for doesn't exist or has been moved. Return to the homepage or browse our construction & renovation services in Tangier.",
    homeBtn: "Back to Home",
    servicesBtn: "Browse Services",
    contactBtn: "Contact Us",
  },
  es: {
    code: "Error 404",
    title: "Página no encontrada",
    subtitle:
      "La página que buscas no existe o ha sido movida. Vuelve al inicio o explora nuestros servicios de construcción y reformas en Tánger.",
    homeBtn: "Volver al inicio",
    servicesBtn: "Ver servicios",
    contactBtn: "Contactar",
  },
};

export default function NotFound() {
  const { locale } = useLanguage();
  const copy = NOT_FOUND_COPY[locale];

  return (
    <section className="relative flex min-h-[80vh] items-center justify-center bg-gray-950 px-4 pt-32 pb-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.12),transparent_60%)]"
      />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
          {copy.code}
        </span>

        <p
          dir="ltr"
          className="mt-4 text-7xl sm:text-8xl font-black tracking-tight text-yellow-400"
        >
          404
        </p>

        <h1 className="mt-2 text-2xl sm:text-4xl font-black text-white">
          {copy.title}
        </h1>

        <p className="mt-4 text-base text-white/65 leading-relaxed">
          {copy.subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-500 px-6 py-3.5 text-sm font-bold text-gray-950 shadow-lg transition hover:bg-yellow-400 active:scale-95"
          >
            <Home className="h-4 w-4" />
            {copy.homeBtn}
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <Wrench className="h-4 w-4 text-yellow-400" />
            {copy.servicesBtn}
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-xs text-white/50">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 hover:text-yellow-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            {copy.contactBtn}
          </Link>
          <span>•</span>
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            dir="ltr"
            className="inline-flex items-center gap-1 hover:text-yellow-400 transition"
          >
            <Phone className="h-3.5 w-3.5 text-yellow-400" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import type { ServiceCategory } from "@/data/servicesData";
import { whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import ServicesGrid from "@/components/ServicesGrid";
import ScrollReveal from "@/components/ScrollReveal";

export default function ServicesPageContent({
  services,
}: {
  services: ServiceCategory[];
}) {
  const { t } = useLanguage();

  return (
    <>
      {/* Clean Light Architectural Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-white to-gray-50 border-b border-stone-200/70 pt-32 pb-12 md:pt-40 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-1/4 h-72 w-72 rounded-full bg-amber-200/25 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 mb-4">
            {t.servicesPage.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-[#0B1F44] tracking-tight">
            {services.length} {t.servicesPage.titleSuffix}{" "}
            <span className="text-amber-600">
              {t.servicesPage.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-gray-600">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      <ServicesGrid services={services} hideHeader />

      {/* Bottom CTA */}
      <section className="bg-yellow-500 py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-3xl font-black text-gray-900">
              {t.servicesPage.bottomTitle}
            </h2>
            <p className="mt-4 text-gray-800">{t.servicesPage.bottomSubtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-[#0B1F44] px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-gray-900"
              >
                {t.servicesPage.contactBtn}
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-green-600"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}

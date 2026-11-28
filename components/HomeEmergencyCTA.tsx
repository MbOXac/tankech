"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import { Phone } from "lucide-react";

export default function HomeEmergencyCTA() {
  const { t } = useLanguage();

  return (
    <section className="bg-gray-900 py-16">
      <ScrollReveal>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            {t.homeEmergency.title}
          </h2>
          <p className="mt-4 text-lg text-white/60">
            {t.homeEmergency.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-red-500 hover:shadow-xl active:scale-95 pulse-glow"
            >
              <Phone className="h-5 w-5" /> {t.homeEmergency.callBtn}
            </a>
            <a
              href={whatsappLink(t.homeEmergency.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-green-600"
            >
              {t.homeEmergency.whatsappBtn}
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

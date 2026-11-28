"use client";

import type { ServiceCategory } from "@/data/servicesData";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

interface Props {
  services: ServiceCategory[];
  defaultService: string;
  defaultMessage: string;
}

export default function ContactPageContent({
  services,
  defaultService,
  defaultMessage,
}: Props) {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gray-900 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-900/20" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <span className="inline-block rounded-full bg-yellow-500/10 px-4 py-1.5 text-sm font-semibold text-yellow-400 mb-6">
            {t.contact.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white">
            {t.contact.heroPart1}{" "}
            <span className="text-yellow-400">{t.contact.heroHighlight}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            {t.contact.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Emergency banner */}
      <section className="bg-red-600 text-white">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 animate-pulse shrink-0" />
            <div>
              <p className="font-bold">{t.contact.emergencyTitle}</p>
              <p className="text-sm text-white/80">
                {t.contact.emergencySubtitle}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-gray-100"
            >
              <Phone className="h-4 w-4" /> {t.common.call}
            </a>
            <a
              href={whatsappLink(t.homeEmergency.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" /> {t.common.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-6">
                    {t.contact.infoTitle}
                  </h2>

                  <div className="space-y-5">
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">
                          {t.contact.phoneLabel}
                        </p>
                        <p dir="ltr" className="font-bold text-gray-900">
                          {siteConfig.phone}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">
                          {t.contact.emailLabel}
                        </p>
                        <p className="font-bold text-gray-900">
                          {siteConfig.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">
                          {t.contact.addressLabel}
                        </p>
                        <p className="font-bold text-gray-900">
                          {t.common.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">
                          {t.contact.hoursLabel}
                        </p>
                        <p className="font-bold text-gray-900">
                          {t.contact.hoursValue}
                        </p>
                        <p className="text-sm text-red-600 font-semibold">
                          {t.contact.hoursEmergency}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Map */}
              <ScrollReveal delay={200}>
                <div className="overflow-hidden rounded-2xl border border-gray-200 h-64 bg-gray-200">
                  <iframe
                    src="https://maps.google.com/maps?q=Tanger,Maroc&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={t.contact.mapTitle}
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={100}>
                <div className="rounded-2xl bg-white border border-gray-100 shadow-lg p-8 md:p-10">
                  <ContactForm
                    services={services}
                    defaultService={defaultService}
                    defaultMessage={defaultMessage}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

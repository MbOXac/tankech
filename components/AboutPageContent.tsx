"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import FallbackImage from "@/components/FallbackImage";
import BrochureButton from "@/components/BrochureButton";
import PresentationVideo from "@/components/PresentationVideo";
import QualificationsSection from "@/components/QualificationsSection";
import { useLanguage } from "@/components/LanguageProvider";
import { whatsappLink } from "@/data/siteConfig";
import {
  Shield,
  Target,
  Heart,
  Award,
  Clock,
  CheckCircle2,
} from "lucide-react";

const VALUE_ICONS = [Shield, Target, Heart, Clock];
const CERT_ICONS = [Shield, Award, CheckCircle2];

export default function AboutPageContent() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gray-900 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-900/20" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <span className="inline-block rounded-full bg-yellow-500/10 px-4 py-1.5 text-sm font-semibold text-yellow-400 mb-6">
            {t.about.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white">
            {t.about.heroLine1}{" "}
            <span className="text-yellow-400">{t.about.heroHighlight1}</span>,
            <br className="hidden md:block" /> {t.about.heroLine2}{" "}
            <span className="text-yellow-400">{t.about.heroHighlight2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            {t.about.heroSubtitle}
          </p>
          <div className="mt-8">
            <BrochureButton variant="dark" />
          </div>
        </div>
      </section>

      {/* Presentation Video (1 min FR + AR Subtitles) */}
      <PresentationVideo />

      {/* Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <ScrollReveal>
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="relative isolate h-72 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-yellow-900/60 shadow-lg">
                <FallbackImage
                  src="/about-team.jpg"
                  alt={`TANKECH — ${t.about.storyTitle}`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                  {t.about.storyTitle}
                </h2>
                <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                  {t.about.storyParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                {t.about.valuesPart1 ? `${t.about.valuesPart1} ` : ""}
                <span className="text-yellow-500">{t.about.valuesHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((v, i) => {
              const Icon = VALUE_ICONS[i] ?? Shield;
              return (
                <ScrollReveal key={v.title} delay={i * 100}>
                  <div className="text-center rounded-2xl bg-white border border-gray-100 p-7 shadow-sm hover:shadow-lg transition h-full">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                {t.about.timelinePart1 ? `${t.about.timelinePart1} ` : ""}
                <span className="text-yellow-500">
                  {t.about.timelineHighlight}
                </span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute start-6 top-0 bottom-0 w-0.5 bg-yellow-200 md:start-1/2 md:-translate-x-px" />

            <div className="space-y-8">
              {t.about.timeline.map((item, i) => (
                <ScrollReveal key={item.year} delay={i * 100}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="absolute start-6 md:start-1/2 -translate-x-1/2 rtl:translate-x-1/2 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 ring-4 ring-yellow-100 z-10" />

                    <div
                      className={`ms-14 md:ms-0 md:w-1/2 ${
                        i % 2 === 0 ? "md:pe-12 md:text-end" : "md:ps-12"
                      }`}
                    >
                      <span className="text-sm font-bold text-yellow-600">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">{item.text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BTP Qualifications & Classifications */}
      <QualificationsSection id="qualifications" variant="full" theme="light" />

      {/* Certifications */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black">
                {t.about.certPart1}{" "}
                <span className="text-yellow-400">{t.about.certHighlight}</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid gap-6 sm:grid-cols-3">
              {t.about.certs.map((c, i) => {
                const Icon = CERT_ICONS[i] ?? Shield;
                return (
                  <div
                    key={c.title}
                    className="rounded-2xl bg-white/5 border border-white/10 p-8 text-center"
                  >
                    <Icon className="mx-auto h-12 w-12 text-yellow-400 mb-4" />
                    <h3 className="text-lg font-bold">{c.title}</h3>
                    <p className="mt-2 text-sm text-white/50">{c.text}</p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-500 py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-3xl font-black text-gray-900">
              {t.about.ctaTitle}
            </h2>
            <p className="mt-4 text-gray-800">{t.about.ctaSubtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-gray-900 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-gray-800"
              >
                {t.common.requestQuote}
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

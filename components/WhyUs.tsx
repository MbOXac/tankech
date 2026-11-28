"use client";

import { useLanguage } from "@/components/LanguageProvider";
import ScrollReveal from "./ScrollReveal";
import {
  Shield,
  Clock,
  Award,
  Users,
  ThumbsUp,
  Headphones,
} from "lucide-react";

const REASON_ICONS = [Shield, Clock, Award, Users, ThumbsUp, Headphones];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-yellow-800 mb-4">
              {t.whyUs.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900">
              {t.whyUs.titlePart1}{" "}
              <span className="text-yellow-500">{t.whyUs.titleHighlight}</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyUs.reasons.map((r, i) => {
            const Icon = REASON_ICONS[i] ?? Shield;
            return (
              <ScrollReveal key={r.title} delay={i * 80}>
                <div className="group rounded-2xl border border-gray-100 bg-gray-50 p-7 transition-all duration-300 hover:border-yellow-200 hover:bg-yellow-50/50 hover:shadow-lg">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600 transition-colors group-hover:bg-yellow-500 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{r.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

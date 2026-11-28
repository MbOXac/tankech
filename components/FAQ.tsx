"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import ScrollReveal from "./ScrollReveal";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="mx-auto max-w-3xl px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-yellow-800 mb-4">
              {t.faq.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900">
              {t.faq.titlePart1}{" "}
              <span className="text-yellow-500">{t.faq.titleHighlight}</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {t.faq.items.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 60}>
              <div
                className={`rounded-xl border transition-all duration-300 ${
                  open === i
                    ? "border-yellow-300 bg-yellow-50/50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-start"
                >
                  <span
                    className={`text-base font-semibold pe-4 ${
                      open === i ? "text-yellow-700" : "text-gray-800"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      open === i ? "rotate-180 text-yellow-500" : "text-gray-400"
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === i ? "max-h-96 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-6 text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

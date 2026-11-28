"use client";

import { useState, useMemo } from "react";
import { testimonialsData, type Testimonial } from "@/data/testimonialsData";
import { useLanguage } from "@/components/LanguageProvider";
import { localizeTestimonials } from "@/lib/i18nContent";
import ScrollReveal from "./ScrollReveal";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

export default function Testimonials({
  testimonials = testimonialsData,
}: TestimonialsProps) {
  const { locale, t } = useLanguage();
  const [index, setIndex] = useState(0);

  const items = useMemo(() => {
    const raw = testimonials.length > 0 ? testimonials : testimonialsData;
    return localizeTestimonials(raw, locale);
  }, [testimonials, locale]);

  const safeIndex = index < items.length ? index : 0;
  const item = items[safeIndex];

  const prev = () =>
    setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i >= items.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 md:py-28 bg-gray-900 text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-yellow-500/10 px-4 py-1.5 text-sm font-semibold text-yellow-400 mb-4">
              {t.testimonials.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black">
              {t.testimonials.titlePart1}{" "}
              <span className="text-yellow-400">
                {t.testimonials.titleHighlight}
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative mx-auto max-w-3xl">
            {/* Quote card */}
            <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 md:p-12">
              <Quote className="h-10 w-10 text-yellow-500/40 mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < item.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-6">
                &ldquo;{item.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-sm text-white/50">
                    {item.role} — {item.location}
                  </p>
                  <p className="text-xs text-yellow-400 font-medium mt-1">
                    {item.service}
                  </p>
                </div>

                {/* Nav arrows */}
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label={t.testimonials.prevAria}
                    className="rounded-lg border border-white/10 p-2 text-white/50 hover:bg-white/10 hover:text-white transition"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label={t.testimonials.nextAria}
                    className="rounded-lg border border-white/10 p-2 text-white/50 hover:bg-white/10 hover:text-white transition"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                </div>
              </div>

              {/* Dots */}
              <div className="mt-6 flex justify-center gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${t.testimonials.dotAria} ${i + 1}`}
                    aria-current={i === safeIndex ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${
                      i === safeIndex
                        ? "w-8 bg-yellow-400"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

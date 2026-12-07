"use client";

import { useState, useMemo } from "react";
import { testimonialsData, type Testimonial } from "@/data/testimonialsData";
import { useLanguage } from "@/components/LanguageProvider";
import { localizeTestimonials } from "@/lib/i18nContent";
import ScrollReveal from "./ScrollReveal";
import { Star, ChevronLeft, ChevronRight, Quote, MapPin } from "lucide-react";

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

const PAGE_SIZE = 3;

const VERIFIED_LABELS = {
  fr: "avis clients vérifiés · Tanger & Nord",
  ar: "آراء عملاء موثّقة · طنجة والشمال",
  en: "verified client reviews · Tangier & North",
  es: "opiniones verificadas · Tánger y Norte",
};

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Testimonials({
  testimonials = testimonialsData,
}: TestimonialsProps) {
  const { locale, t } = useLanguage();
  const [page, setPage] = useState(0);

  const items = useMemo(() => {
    const raw = testimonials.length > 0 ? testimonials : testimonialsData;
    return localizeTestimonials(raw, locale);
  }, [testimonials, locale]);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = page < totalPages ? page : 0;
  const visibleItems = items.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE
  );

  const averageRating = useMemo(() => {
    if (items.length === 0) return "5.0";
    const avg =
      items.reduce((acc, item) => acc + item.rating, 0) / items.length;
    return avg.toFixed(1);
  }, [items]);

  const prev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const next = () => setPage((p) => (p >= totalPages - 1 ? 0 : p + 1));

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

            {/* Verified Rating Summary */}
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span dir="ltr" className="font-black text-yellow-400">
                {averageRating} / 5
              </span>
              <span className="text-white/30">•</span>
              <span className="text-white/70">
                {items.length} {VERIFIED_LABELS[locale]}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Multi-card Grid (3 visible at once on desktop) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 90}>
              <article className="flex h-full flex-col justify-between rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-sm p-7 transition-all duration-300 hover:border-yellow-500/40 hover:bg-white/[0.08]">
                <div>
                  {/* Top row: service tag + quote mark */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center rounded-full bg-yellow-500/15 border border-yellow-500/30 px-3 py-1 text-xs font-bold text-yellow-300">
                      {item.service}
                    </span>
                    <Quote className="h-7 w-7 text-yellow-500/30 shrink-0" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < item.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p className="text-base leading-relaxed text-white/90">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                {/* Author */}
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-500/20 border border-yellow-500/35 text-sm font-black text-yellow-300">
                    {getInitials(item.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{item.name}</p>
                    <p className="text-xs text-white/55 truncate">{item.role}</p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/45">
                      <MapPin className="h-3 w-3 text-yellow-400/80 shrink-0" />
                      {item.location}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Pagination Controls (when > 3 testimonials) */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label={t.testimonials.prevAria}
              className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-white/70 hover:bg-white/15 hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>

            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`${t.testimonials.dotAria} ${i + 1}`}
                  aria-current={i === safePage ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === safePage
                      ? "w-8 bg-yellow-400"
                      : "w-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label={t.testimonials.nextAria}
              className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-white/70 hover:bg-white/15 hover:text-white transition cursor-pointer"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

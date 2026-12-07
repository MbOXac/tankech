"use client";

import { useEffect, useState, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import ScrollReveal from "./ScrollReveal";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  // Start at `target` so SSR, bots, and initial paint never display 0+ / 0% / 0/7
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    let frameId: number | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          observer.unobserve(el);

          const startVal = Math.max(1, Math.round(target * 0.3));
          const duration = 1100;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(startVal + (target - startVal) * eased);
            setCount(progress >= 1 ? target : value);
            if (progress < 1) {
              frameId = requestAnimationFrame(tick);
            }
          };

          frameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
      setCount(target);
    };
  }, [target]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums inline-block">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-20 bg-yellow-500">
      <div className="mx-auto max-w-7xl px-4">
        <ScrollReveal>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            {t.stats.items.map((s) => (
              <div key={s.label}>
                <p className="text-4xl md:text-6xl font-black text-gray-900">
                  <AnimatedNumber target={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm md:text-base font-medium text-gray-800">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

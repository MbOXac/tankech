"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";
import { Globe, Check, ChevronDown } from "lucide-react";

interface LanguageSwitcherProps {
  /** Use light styling over transparent dark hero navbars */
  inverted?: boolean;
  /** Render inline horizontal buttons (ideal for mobile menu) */
  variant?: "dropdown" | "pills";
  onSelect?: () => void;
}

export default function LanguageSwitcher({
  inverted = false,
  variant = "dropdown",
  onSelect,
}: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleChoose = (next: Locale) => {
    setLocale(next);
    setOpen(false);
    onSelect?.();
  };

  if (variant === "pills") {
    return (
      <div
        role="group"
        aria-label={t.nav.languageLabel}
        className="grid grid-cols-4 gap-1.5"
      >
        {SUPPORTED_LOCALES.map((loc) => {
          const meta = LOCALE_META[loc];
          const active = locale === loc;
          return (
            <button
              key={loc}
              type="button"
              onClick={() => handleChoose(loc)}
              aria-pressed={active}
              className={`rounded-lg px-2 py-2 text-xs font-bold transition text-center ${
                active
                  ? "bg-[#0B1F44] text-yellow-400 shadow-sm"
                  : "border border-gray-200 bg-gray-50 text-gray-700 hover:border-yellow-400 hover:bg-yellow-50"
              }`}
            >
              {meta.nativeLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.nav.languageLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
          inverted
            ? "border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
            : "border-gray-200 bg-gray-50 text-gray-700 hover:border-yellow-400 hover:bg-yellow-50"
        }`}
      >
        <Globe className="h-3.5 w-3.5 text-yellow-500" />
        <span>{LOCALE_META[locale].code}</span>
        <ChevronDown
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute end-0 mt-2 w-40 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-xl z-50"
        >
          {SUPPORTED_LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const active = locale === loc;
            return (
              <button
                key={loc}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleChoose(loc)}
                className={`flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold transition ${
                  active
                    ? "bg-yellow-50 text-[#0B1F44] font-bold"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="inline-block w-6 text-[10px] font-extrabold text-gray-400">
                    {meta.code}
                  </span>
                  <span>{meta.nativeLabel}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-amber-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

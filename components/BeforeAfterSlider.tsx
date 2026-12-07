"use client";

import { useState, useRef, useCallback } from "react";
import FallbackImage from "@/components/FallbackImage";
import { useLanguage } from "@/components/LanguageProvider";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  sizes?: string;
}

const COMPARE_LABELS = {
  fr: "Comparer",
  ar: "مقارنة",
  en: "Compare",
  es: "Comparar",
};

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  beforeLabel,
  afterLabel,
  className = "h-72 md:h-96",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: BeforeAfterSliderProps) {
  const { locale, t } = useLanguage();
  const resolvedBefore = beforeLabel ?? t.common.before;
  const resolvedAfter = afterLabel ?? t.common.after;

  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.stopPropagation();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    e.stopPropagation();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    }
  };

  const mode =
    position >= 95 ? "before" : position <= 5 ? "after" : "compare";

  return (
    <div
      ref={containerRef}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={`${resolvedBefore} / ${resolvedAfter} — ${alt}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      onClick={(e) => e.stopPropagation()}
      className={`relative isolate select-none overflow-hidden bg-gray-900 cursor-ew-resize touch-none focus:outline-none focus:ring-2 focus:ring-yellow-500 ${className}`}
    >
      {/* After image (full base layer) */}
      <FallbackImage
        src={afterSrc}
        alt={`${alt} — ${resolvedAfter}`}
        sizes={sizes}
        className="object-cover pointer-events-none"
      />

      {/* Before image (clipped left side) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <FallbackImage
          src={beforeSrc}
          alt={`${alt} — ${resolvedBefore}`}
          sizes={sizes}
          className="object-cover"
        />
      </div>

      {/* Interactive 1-Click Before / Compare / After Toggle Pill */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5 rounded-full bg-black/75 p-0.5 backdrop-blur-md border border-white/15 shadow-lg">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPosition(100);
          }}
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
            mode === "before"
              ? "bg-white text-gray-950 shadow"
              : "text-white/80 hover:text-white"
          }`}
        >
          {resolvedBefore}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPosition(50);
          }}
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
            mode === "compare"
              ? "bg-yellow-500 text-gray-950 shadow"
              : "text-white/80 hover:text-white"
          }`}
        >
          {COMPARE_LABELS[locale]}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPosition(0);
          }}
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
            mode === "after"
              ? "bg-yellow-500 text-gray-950 shadow"
              : "text-white/80 hover:text-white"
          }`}
        >
          {resolvedAfter}
        </button>
      </div>

      {/* Divider line & circular drag knob (visible in split mode) */}
      {mode === "compare" && (
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-yellow-500 text-gray-950 shadow-xl">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { whatsappLink } from "@/data/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.nav.whatsappAria}
      className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 md:h-16 md:w-16"
    >
      <MessageCircle className="h-7 w-7 md:h-8 md:w-8" />
      {/* Ping animation */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
    </a>
  );
}

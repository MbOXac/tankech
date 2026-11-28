"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  translations,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

const STORAGE_KEY = "tankech_lang";
const CHANGE_EVENT = "tankech-lang-change";

function isValidLocale(val: string | null): val is Locale {
  return Boolean(val && (SUPPORTED_LOCALES as string[]).includes(val));
}

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return "fr";
}

function subscribeLocale(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: Dictionary;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "fr",
  dir: "ltr",
  isRtl: false,
  t: translations.fr,
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = Boolean(pathname?.startsWith("/admin"));

  const storedLocale = useSyncExternalStore<Locale>(
    subscribeLocale,
    readStoredLocale,
    () => "fr"
  );

  // Keep admin ERP in French LTR while public site & client tracking portal switch smoothly
  const locale: Locale = isAdmin ? "fr" : storedLocale;
  const dir = LOCALE_META[locale].dir;

  const setLocale = useCallback((next: Locale) => {
    if (!isValidLocale(next)) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        isRtl: dir === "rtl",
        t: translations[locale],
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

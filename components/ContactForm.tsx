"use client";

import { useState, useMemo } from "react";
import { whatsappLink } from "@/data/siteConfig";
import { servicesData, type ServiceCategory } from "@/data/servicesData";
import { useLanguage } from "@/components/LanguageProvider";
import { localizeServices } from "@/lib/i18nContent";
import { Send, Loader2, Check, MessageCircle, AlertCircle } from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  city: "",
  message: "",
  website: "", // honeypot
};

interface SubmitResult {
  waUrl: string;
  savedToDb: boolean;
  emailSent: boolean;
}

interface ContactFormProps {
  services?: ServiceCategory[];
  defaultService?: string;
  defaultMessage?: string;
}

export default function ContactForm({
  services = servicesData,
  defaultService = "",
  defaultMessage = "",
}: ContactFormProps) {
  const { locale, t } = useLanguage();
  const localizedServices = useMemo(
    () => localizeServices(services, locale),
    [services, locale]
  );

  const [form, setForm] = useState({
    ...initialForm,
    service: defaultService,
    message: defaultMessage,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const waMsg = `Bonjour TANKECH,

Je souhaite demander un devis :
👤 Nom : ${form.name}
📱 Téléphone : ${form.phone}
📧 Email : ${form.email || "Non renseigné"}
🔧 Service : ${form.service || "Non précisé"}
🏙️ Ville : ${form.city || "Non renseignée"}
💬 Message : ${form.message || "Aucun"}`;

    const waUrl = whatsappLink(waMsg);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          category: form.service,
          services: form.service ? [form.service] : [],
          city: form.city,
          message: form.message,
          source: "contact_page",
          website: form.website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        savedToDb?: boolean;
        emailSent?: boolean;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || t.contactForm.genericError);
        setSubmitting(false);
        return;
      }

      if (!data.savedToDb && !data.emailSent) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      setResult({
        waUrl,
        savedToDb: Boolean(data.savedToDb),
        emailSent: Boolean(data.emailSent),
      });
    } catch {
      setError(t.contactForm.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const delivered = result.savedToDb || result.emailSent;
    return (
      <div className="py-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">
          {delivered
            ? t.contactForm.successDeliveredTitle
            : t.contactForm.successWhatsappTitle}
        </h3>
        <p className="mt-2 text-gray-500">
          {delivered
            ? t.contactForm.successDeliveredDesc
            : t.contactForm.successWhatsappDesc}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={result.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-green-600"
          >
            <MessageCircle className="h-4 w-4" />{" "}
            {delivered
              ? t.contactForm.followOnWhatsapp
              : t.contactForm.openWhatsapp}
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setResult(null);
            }}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
          >
            {t.contactForm.newRequest}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {t.contactForm.title}
      </h3>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          type="text"
          aria-label={t.contactForm.fullName}
          placeholder={t.contactForm.fullName}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100"
        />
        <input
          required
          type="tel"
          aria-label={t.contactForm.phone}
          placeholder={t.contactForm.phone}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100"
        />
      </div>

      <input
        type="email"
        aria-label={t.contactForm.emailOptional}
        placeholder={t.contactForm.emailOptional}
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <select
          aria-label={t.contactForm.selectService}
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100 text-gray-600"
        >
          <option value="">{t.contactForm.selectService}</option>
          {services.map((raw, idx) => (
            <option key={raw.slug} value={raw.title}>
              {localizedServices[idx]?.title ?? raw.title}
            </option>
          ))}
        </select>
        <input
          type="text"
          aria-label={t.contactForm.city}
          placeholder={t.contactForm.city}
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100"
        />
      </div>

      <textarea
        aria-label={t.contactForm.describeProject}
        placeholder={t.contactForm.describeProject}
        rows={5}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-100 resize-none"
      />

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 py-4 text-base font-bold text-gray-900 shadow-lg transition hover:bg-yellow-400 hover:shadow-xl active:scale-95 disabled:opacity-50"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> {t.contactForm.sending}
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> {t.contactForm.submitBtn}
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-400">
        {t.contactForm.footnote}
      </p>
    </form>
  );
}

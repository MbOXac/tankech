import type { Metadata } from "next";
import { getPublicServices } from "@/lib/content";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact & Devis",
  description:
    "Contactez TANKECH à Tanger pour un devis gratuit en construction, rénovation, plomberie, électricité ou peinture. Urgence 24/7.",
};

export const revalidate = 60;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; message?: string }>;
}) {
  const [services, query] = await Promise.all([
    getPublicServices(),
    searchParams,
  ]);
  const defaultService =
    typeof query.service === "string" ? query.service.slice(0, 100) : "";
  const defaultMessage =
    typeof query.message === "string" ? query.message.slice(0, 1500) : "";

  return (
    <ContactPageContent
      services={services}
      defaultService={defaultService}
      defaultMessage={defaultMessage}
    />
  );
}

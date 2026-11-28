import { Metadata } from "next";
import ServicesPageContent from "@/components/ServicesPageContent";
import { getPublicServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez tous les services TANKECH : gros œuvre, rénovation, plomberie, électricité, peinture, bricolage et résine époxy. Devis gratuit à Tanger.",
};

export const revalidate = 60;

export default async function ServicesPage() {
  const services = await getPublicServices();
  return <ServicesPageContent services={services} />;
}

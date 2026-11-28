import { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "À Propos",
  description:
    "Découvrez TANKECH — entreprise de construction et rénovation à Tanger. Notre histoire, nos valeurs, notre équipe.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/servicesData";
import { siteConfig } from "@/data/siteConfig";
import {
  getPublicProjects,
  getPublicServices,
  getPublicTestimonials,
} from "@/lib/content";
import ServiceDetailContent from "@/components/ServiceDetailContent";

export const revalidate = 60;

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const allServices = await getPublicServices();
  const service = allServices.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service introuvable" };
  }

  return {
    title: `${service.title} à Tanger`,
    description: `${service.shortDescription} Intervention rapide à Tanger et dans le Nord du Maroc — devis gratuit avec ${siteConfig.name}.`,
    openGraph: {
      title: `${service.title} à Tanger | ${siteConfig.name}`,
      description: service.shortDescription,
      images: [{ url: service.coverImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [allServices, allProjects, allTestimonials] = await Promise.all([
    getPublicServices(),
    getPublicProjects(),
    getPublicTestimonials(),
  ]);

  const service = allServices.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const relatedProjects = allProjects.filter(
    (p) => p.categorySlug === service.slug
  );
  const serviceTitleNorm = service.title.trim().toLowerCase();
  const serviceSlugNorm = service.slug.trim().toLowerCase();
  const relatedTestimonials = allTestimonials.filter((t) => {
    const revNorm = t.service.trim().toLowerCase();
    return (
      revNorm === serviceTitleNorm ||
      revNorm.includes(serviceTitleNorm) ||
      serviceTitleNorm.includes(revNorm) ||
      revNorm.includes(serviceSlugNorm)
    );
  });

  return (
    <ServiceDetailContent
      service={service}
      allServices={allServices}
      relatedProjects={relatedProjects}
      relatedTestimonials={relatedTestimonials}
    />
  );
}

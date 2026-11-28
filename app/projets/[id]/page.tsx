import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projectsData";
import { siteConfig } from "@/data/siteConfig";
import {
  getPublicProjectById,
  getPublicProjects,
  getPublicServices,
} from "@/lib/content";
import ProjectDetailContent from "@/components/ProjectDetailContent";

export const revalidate = 60;

export function generateStaticParams() {
  return projectsData.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getPublicProjectById(id);

  if (!project) {
    return { title: "Projet introuvable" };
  }

  return {
    title: `${project.title} — ${project.category} à ${project.location}`,
    description:
      project.description ||
      `Découvrez les détails et l'avancement étape par étape du projet ${project.title} réalisé par ${siteConfig.name} à ${project.location}.`,
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.description,
      images: [{ url: project.afterImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, allProjects, allServices] = await Promise.all([
    getPublicProjectById(id),
    getPublicProjects(),
    getPublicServices(),
  ]);

  if (!project) {
    notFound();
  }

  const otherProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <ProjectDetailContent
      project={project}
      otherProjects={otherProjects}
      allServices={allServices}
    />
  );
}

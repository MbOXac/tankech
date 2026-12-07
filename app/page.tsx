import Hero from "@/components/Hero";
import PresentationVideo from "@/components/PresentationVideo";
import ServicesGrid from "@/components/ServicesGrid";
import BudgetEstimator from "@/components/BudgetEstimator";
import ProjectsGallery from "@/components/ProjectsGallery";
import WhyUs from "@/components/WhyUs";
import QualificationsSection from "@/components/QualificationsSection";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import HomeEmergencyCTA from "@/components/HomeEmergencyCTA";
import {
  getPublicProjects,
  getPublicServices,
  getPublicTestimonials,
} from "@/lib/content";

export const revalidate = 60;

export default async function HomePage() {
  const [services, projects, testimonials] = await Promise.all([
    getPublicServices(),
    getPublicProjects(),
    getPublicTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <PresentationVideo />
      <ServicesGrid services={services} />
      <Stats />
      <BudgetEstimator />
      <WhyUs />
      <QualificationsSection id="qualifications" variant="preview" theme="dark" />
      <ProjectsGallery projects={projects} />
      <Testimonials testimonials={testimonials} />
      <FAQ />
      <HomeEmergencyCTA />
    </>
  );
}

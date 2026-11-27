import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { getCanonicalUrl } from "@/config/site-url";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGrid } from "@/features/projects/components/project-grid";
import { getAllProjects } from "@/features/projects/queries";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/projects"),
  },
  title: uiCopy.projectsPage.metadataTitle,
  description: uiCopy.projectsPage.metadataDescription,
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <Container className="space-y-10 py-16">
      <SectionHeading
        title={uiCopy.projectsPage.title}
        description={uiCopy.projectsPage.description}
      />
      <ProjectGrid projects={projects} />
    </Container>
  );
}

import { adminPagesCopy as uiCopy } from "../../../../../../content/copy/admin-pages.ts";
import { formatCopy } from "../../../../../../content/copy/format.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { getAdminProjectById } from "@/features/projects/admin-queries";
import { ProjectForm } from "@/features/projects/components/project-form";
import { ProjectThumbnailForm } from "@/features/projects/components/project-thumbnail-form";

type EditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const metadata: Metadata = {
  title: uiCopy.projectsIdEditPage.metadataTitle,
};

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;
  const project = await getAdminProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        description={formatCopy(uiCopy.projectsIdEditPage.description, { projectTitle: project.title })}
        title={uiCopy.projectsIdEditPage.title}
      />
      <ProjectThumbnailForm project={project} />
      <ProjectForm initialProject={project} mode="edit" />
    </div>
  );
}

import { adminPagesCopy as uiCopy } from "../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { ProjectForm } from "@/features/projects/components/project-form";

export const metadata: Metadata = {
  title: uiCopy.projectsNewPage.metadataTitle,
};

export default function NewProjectPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        description={uiCopy.projectsNewPage.description}
        title={uiCopy.projectsNewPage.title}
      />
      <ProjectForm mode="create" />
    </div>
  );
}

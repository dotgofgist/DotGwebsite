import { adminPagesCopy as uiCopy } from "../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { getAllAdminProjects } from "@/features/projects/admin-queries";
import { ProjectTable } from "@/features/projects/components/project-table";

export const metadata: Metadata = {
  title: uiCopy.projectsPage.metadataTitle,
};

export default async function AdminProjectsPage() {
  const projects = await getAllAdminProjects();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        action={
          <Link className={buttonClasses()} href="/admin/projects/new">
            {uiCopy.projectsPage.link}
          </Link>
        }
        description={uiCopy.projectsPage.description}
        title={uiCopy.projectsPage.title}
      />
      <ProjectTable projects={projects} />
    </div>
  );
}

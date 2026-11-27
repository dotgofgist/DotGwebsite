import { adminPagesCopy as uiCopy } from "../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { DashboardSummary } from "@/features/admin/components/dashboard-summary";
import { RecentContentList } from "@/features/admin/components/recent-content-list";
import { getAllAdminNotices } from "@/features/notices/admin-queries";
import { getAllAdminProjects } from "@/features/projects/admin-queries";
import { getCurrentAdminRecruitment } from "@/features/recruitment/admin-queries";
import {
  getAdminSiteSettings,
  getAllAdminContactItems,
  getAllAdminSocialLinks,
} from "@/features/settings/admin-queries";

export const metadata: Metadata = {
  title: uiCopy.page.metadataTitle,
};

export default async function AdminDashboardPage() {
  const [
    projects,
    notices,
    recruitment,
    siteSettings,
    contactItems,
    socialLinks,
  ] = await Promise.all([
    getAllAdminProjects(),
    getAllAdminNotices(),
    getCurrentAdminRecruitment(),
    getAdminSiteSettings(),
    getAllAdminContactItems(),
    getAllAdminSocialLinks(),
  ]);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.page.title}
        description={uiCopy.page.description}
      />
      <DashboardSummary
        contactItems={contactItems}
        notices={notices}
        projects={projects}
        recruitment={recruitment}
        siteSettings={siteSettings}
        socialLinks={socialLinks}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <RecentContentList
          title={uiCopy.page.title2}
          items={projects.slice(0, 3).map((project) => ({
            title: project.title,
            description: project.summary,
            href: `/admin/projects/${project.id}/edit`,
          }))}
        />
        <RecentContentList
          title={uiCopy.page.title3}
          items={notices.slice(0, 3).map((notice) => ({
            title: notice.title,
            description: notice.summary,
            href: `/admin/notices/${notice.id}/edit`,
          }))}
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link className={buttonClasses({ variant: "secondary" })} href="/admin/projects/new">
          {uiCopy.page.link}
        </Link>
        <Link className={buttonClasses({ variant: "secondary" })} href="/admin/notices/new">
          {uiCopy.page.link2}
        </Link>
        <Link className={buttonClasses({ variant: "secondary" })} href="/admin/settings">
          {uiCopy.page.link3}
        </Link>
      </div>
    </div>
  );
}

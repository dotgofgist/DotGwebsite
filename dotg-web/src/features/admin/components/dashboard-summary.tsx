import { adminCopy as uiCopy } from "../../../content/copy/admin.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import { getPublicationStatusLabel } from "@/features/recruitment/components/recruitment-status-badge";
import { getRecruitmentStatusLabel } from "@/features/recruitment/components/recruitment-status";
import type { AdminRecruitment } from "@/features/recruitment/types";
import type {
  AdminContactItem,
  AdminSiteSettings,
  AdminSocialLink,
} from "@/features/settings/types";
import type { Notice } from "@/features/notices/types";
import type { Project } from "@/features/projects/types";
import { DashboardStatCard } from "./dashboard-stat-card";

type DashboardSummaryProps = {
  projects: Project[];
  notices: Notice[];
  recruitment?: AdminRecruitment;
  siteSettings?: AdminSiteSettings;
  contactItems: AdminContactItem[];
  socialLinks: AdminSocialLink[];
};

export function DashboardSummary({
  projects,
  notices,
  recruitment,
  siteSettings,
  contactItems,
  socialLinks,
}: DashboardSummaryProps) {
  const pinnedNoticeCount = notices.filter((notice) => notice.pinned).length;
  const activeContactCount = contactItems.filter((item) => item.isActive).length;
  const activeSocialCount = socialLinks.filter(
    (link) => link.isActive && link.url,
  ).length;
  const recruitmentDescription = recruitment
    ? `${getPublicationStatusLabel(recruitment.publicationStatus)} · ${
        recruitment.schedule.startsAt?.slice(0, 10) ?? uiCopy.dashboardSummary.recruitmentDescription
      }`
    : uiCopy.dashboardSummary.recruitmentDescription2;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DashboardStatCard
        description={uiCopy.dashboardSummary.description}
        href="/admin/projects"
        label={uiCopy.dashboardSummary.label}
        value={projects.length}
      />
      <DashboardStatCard
        description={formatCopy(uiCopy.dashboardSummary.description2, { pinnedNoticeCount: pinnedNoticeCount })}
        href="/admin/notices"
        label={uiCopy.dashboardSummary.label2}
        value={notices.length}
      />
      <DashboardStatCard
        description={recruitmentDescription}
        href="/admin/recruitment"
        label={uiCopy.dashboardSummary.label3}
        value={recruitment ? getRecruitmentStatusLabel(recruitment.status) : uiCopy.dashboardSummary.value}
      />
      <DashboardStatCard
        description={formatCopy(uiCopy.dashboardSummary.description3, { activeContactCount: activeContactCount, contactItemsLength: contactItems.length, activeSocialCount: activeSocialCount, socialLinksLength: socialLinks.length })}
        href="/admin/settings"
        label={uiCopy.dashboardSummary.label4}
        value={siteSettings ? uiCopy.dashboardSummary.value2 : uiCopy.dashboardSummary.value3}
      />
    </div>
  );
}

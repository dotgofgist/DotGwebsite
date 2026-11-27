import { adminPagesCopy as uiCopy } from "../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { getAllAdminNotices } from "@/features/notices/admin-queries";
import { NoticeTable } from "@/features/notices/components/notice-table";

export const metadata: Metadata = {
  title: uiCopy.noticesPage.metadataTitle,
};

export default async function AdminNoticesPage() {
  const notices = await getAllAdminNotices();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        action={
          <Link className={buttonClasses()} href="/admin/notices/new">
            {uiCopy.noticesPage.link}
          </Link>
        }
        description={uiCopy.noticesPage.description}
        title={uiCopy.noticesPage.title}
      />
      <NoticeTable notices={notices} />
    </div>
  );
}

import { adminPagesCopy as uiCopy } from "../../../../../../content/copy/admin-pages.ts";
import { formatCopy } from "../../../../../../content/copy/format.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { getAdminNoticeById } from "@/features/notices/admin-queries";
import { NoticeForm } from "@/features/notices/components/notice-form";

type EditNoticePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const metadata: Metadata = {
  title: uiCopy.noticesIdEditPage.metadataTitle,
};

export default async function EditNoticePage({
  params,
}: EditNoticePageProps) {
  const { id } = await params;
  const notice = await getAdminNoticeById(id);

  if (!notice) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        description={formatCopy(uiCopy.noticesIdEditPage.description, { noticeTitle: notice.title })}
        title={uiCopy.noticesIdEditPage.title}
      />
      <NoticeForm initialNotice={notice} mode="edit" />
    </div>
  );
}

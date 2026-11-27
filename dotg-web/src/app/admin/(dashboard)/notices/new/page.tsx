import { adminPagesCopy as uiCopy } from "../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { NoticeForm } from "@/features/notices/components/notice-form";

export const metadata: Metadata = {
  title: uiCopy.noticesNewPage.metadataTitle,
};

export default function NewNoticePage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        description={uiCopy.noticesNewPage.description}
        title={uiCopy.noticesNewPage.title}
      />
      <NoticeForm mode="create" />
    </div>
  );
}

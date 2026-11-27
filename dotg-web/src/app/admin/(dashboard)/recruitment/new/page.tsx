import { adminPagesCopy as uiCopy } from "../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { RecruitmentForm } from "@/features/recruitment/components/recruitment-form";

export const metadata: Metadata = {
  title: uiCopy.recruitmentNewPage.metadataTitle,
};

export default function NewRecruitmentPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.recruitmentNewPage.title}
        description={uiCopy.recruitmentNewPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/recruitment">
            {uiCopy.recruitmentNewPage.link}
          </Link>
        }
      />
      <RecruitmentForm mode="create" />
    </div>
  );
}

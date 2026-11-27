import { adminPagesCopy as uiCopy } from "../../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { getAdminRecruitmentById } from "@/features/recruitment/admin-queries";
import { RecruitmentForm } from "@/features/recruitment/components/recruitment-form";

type EditRecruitmentPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: uiCopy.recruitmentIdEditPage.metadataTitle,
};

export default async function EditRecruitmentPage({
  params,
}: EditRecruitmentPageProps) {
  const { id } = await params;
  const recruitment = await getAdminRecruitmentById(id);

  if (!recruitment) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.recruitmentIdEditPage.title}
        description={uiCopy.recruitmentIdEditPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/recruitment">
            {uiCopy.recruitmentIdEditPage.link}
          </Link>
        }
      />
      <RecruitmentForm initialRecruitment={recruitment} mode="edit" />
    </div>
  );
}

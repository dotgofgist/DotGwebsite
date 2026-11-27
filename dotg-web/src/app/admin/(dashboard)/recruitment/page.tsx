import { adminPagesCopy as uiCopy } from "../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateRange } from "@/lib/utils/date";
import { getAllAdminRecruitments } from "@/features/recruitment/admin-queries";
import { RecruitmentAdminList } from "@/features/recruitment/components/recruitment-admin-list";
import { PublicationStatusBadge } from "@/features/recruitment/components/recruitment-status-badge";
import { getRecruitmentStatusLabel } from "@/features/recruitment/components/recruitment-status";

type AdminRecruitmentPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = {
  title: uiCopy.recruitmentPage.metadataTitle,
};

function statusMessage(params: Record<string, string | string[] | undefined>) {
  if (params.created) return uiCopy.recruitmentPage.text;
  if (params.saved) return uiCopy.recruitmentPage.text2;
  if (params.current) return uiCopy.recruitmentPage.text3;
  if (params.unset) return uiCopy.recruitmentPage.text4;
  if (params.archived) return uiCopy.recruitmentPage.text5;
  if (params.error === "archived-current") {
    return uiCopy.recruitmentPage.text6;
  }
  if (params.error) return uiCopy.recruitmentPage.text7;

  return null;
}

export default async function AdminRecruitmentPage({
  searchParams,
}: AdminRecruitmentPageProps) {
  const params = (await searchParams) ?? {};
  const recruitments = await getAllAdminRecruitments();
  const current = recruitments.find((recruitment) => recruitment.isCurrent);
  const message = statusMessage(params);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.recruitmentPage.title}
        description={uiCopy.recruitmentPage.description}
        action={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link className={buttonClasses({ variant: "secondary" })} href="/recruitment">
              {uiCopy.recruitmentPage.link}
            </Link>
            <Link className={buttonClasses()} href="/admin/recruitment/new">
              {uiCopy.recruitmentPage.link2}
            </Link>
          </div>
        }
      />

      {message ? (
        <p className="rounded-md border border-border bg-surface p-3 text-sm leading-6">
          {message}
        </p>
      ) : null}

      <Card>
        <CardContent className="space-y-3 p-5">
          <h2 className="text-xl font-semibold tracking-normal">{uiCopy.recruitmentPage.heading}</h2>
          {current ? (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <PublicationStatusBadge status={current.publicationStatus} />
                <span className="text-sm text-neutral-500">
                  {getRecruitmentStatusLabel(current.status)}
                </span>
              </div>
              <p className="font-semibold">{current.title}</p>
              <p className="text-sm text-neutral-500">
                {formatDateRange(current.schedule.startsAt, current.schedule.endsAt) || uiCopy.recruitmentPage.text8}
              </p>
            </div>
          ) : (
            <p className="text-sm leading-6 text-neutral-500">
              {uiCopy.recruitmentPage.description2}
            </p>
          )}
        </CardContent>
      </Card>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-normal">{uiCopy.recruitmentPage.heading2}</h2>
        <RecruitmentAdminList recruitments={recruitments} />
      </section>
    </div>
  );
}

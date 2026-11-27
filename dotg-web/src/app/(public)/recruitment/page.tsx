import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { getCanonicalUrl } from "@/config/site-url";
import { RecruitmentContact } from "@/features/recruitment/components/recruitment-contact";
import { RecruitmentGuide } from "@/features/recruitment/components/recruitment-guide";
import { RecruitmentOverview } from "@/features/recruitment/components/recruitment-overview";
import { RecruitmentProcess } from "@/features/recruitment/components/recruitment-process";
import { RecruitmentSchedule } from "@/features/recruitment/components/recruitment-schedule";
import { getCurrentRecruitment } from "@/features/recruitment/queries";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/recruitment"),
  },
  title: uiCopy.recruitmentPage.metadataTitle,
  description: uiCopy.recruitmentPage.metadataDescription,
};

export default async function RecruitmentPage() {
  const recruitment = await getCurrentRecruitment();

  if (!recruitment) {
    return (
      <section className="border-b border-border bg-background py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold text-primary">{uiCopy.recruitmentPage.description}</p>
            <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
              {uiCopy.recruitmentPage.heading}
            </h1>
            <p className="text-base leading-8 text-neutral-600 dark:text-neutral-300">
              {uiCopy.recruitmentPage.description2}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <RecruitmentOverview recruitment={recruitment} />
      <RecruitmentSchedule recruitment={recruitment} />
      <RecruitmentGuide recruitment={recruitment} />
      <RecruitmentProcess recruitment={recruitment} />
      <RecruitmentContact recruitment={recruitment} />
    </>
  );
}

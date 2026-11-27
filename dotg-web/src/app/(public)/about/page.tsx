import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { getCanonicalUrl } from "@/config/site-url";
import { Container } from "@/components/ui/container";
import { ActivityList } from "@/features/club/components/activity-list";
import { ClubGoals } from "@/features/club/components/club-goals";
import { ClubHistory } from "@/features/club/components/club-history";
import { ClubIntroduction } from "@/features/club/components/club-introduction";
import { ClubProcess } from "@/features/club/components/club-process";
import { ClubTimeline } from "@/features/club/components/club-timeline";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/about"),
  },
  title: uiCopy.aboutPage.metadataTitle,
  description: uiCopy.aboutPage.metadataDescription,
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-background py-16">
        <Container className="space-y-4">
          <p className="text-sm font-semibold text-primary">{uiCopy.aboutPage.description}</p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            {uiCopy.aboutPage.heading}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-neutral-600 dark:text-neutral-300">
            {uiCopy.aboutPage.description2}
          </p>
        </Container>
      </section>
      <ClubIntroduction />
      <ClubGoals />
      <ActivityList />
      <ClubProcess />
      <ClubHistory />
      <ClubTimeline />
    </>
  );
}

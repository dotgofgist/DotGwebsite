import { publicPagesCopy as uiCopy } from "../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCanonicalUrl } from "@/config/site-url";
import { SocialBanner } from "@/components/shared/social-banner";
import { ActivitySection } from "@/features/home/components/activity-section";
import { ClubSummarySection } from "@/features/home/components/club-summary-section";
import { FeaturedProjectsSection } from "@/features/home/components/featured-projects-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { LatestNoticesSection } from "@/features/home/components/latest-notices-section";
import { RecruitmentCtaSection } from "@/features/home/components/recruitment-cta-section";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  title: { absolute: siteConfig.title },
  description: uiCopy.page.metadataDescription,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClubSummarySection />
      <ActivitySection />
      <FeaturedProjectsSection />
      <LatestNoticesSection />
      <RecruitmentCtaSection />
      <SocialBanner />
    </>
  );
}

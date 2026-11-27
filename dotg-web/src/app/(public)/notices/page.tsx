import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { getCanonicalUrl } from "@/config/site-url";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { NoticeList } from "@/features/notices/components/notice-list";
import { getAllNotices } from "@/features/notices/queries";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/notices"),
  },
  title: uiCopy.noticesPage.metadataTitle,
  description: uiCopy.noticesPage.metadataDescription,
};

export default async function NoticesPage() {
  const notices = await getAllNotices();

  return (
    <Container className="space-y-10 py-16">
      <SectionHeading
        title={uiCopy.noticesPage.title}
        description={uiCopy.noticesPage.description}
      />
      <NoticeList notices={notices} />
    </Container>
  );
}

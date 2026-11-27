import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { getCanonicalUrl } from "@/config/site-url";
import { ContactCard } from "@/components/shared/contact-card";
import { SocialBanner } from "@/components/shared/social-banner";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/contact"),
  },
  title: uiCopy.contactPage.metadataTitle,
  description: uiCopy.contactPage.metadataDescription,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-background py-16">
        <Container className="space-y-4">
          <p className="text-sm font-semibold text-primary">{uiCopy.contactPage.description}</p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            {uiCopy.contactPage.heading}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-neutral-600 dark:text-neutral-300">
            {uiCopy.contactPage.description2}
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-primary">{uiCopy.contactPage.description3}</p>
            <h2 className="text-2xl font-semibold tracking-normal">
              {uiCopy.contactPage.heading2}
            </h2>
            <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
              {uiCopy.contactPage.description4}
            </p>
          </div>
          <ContactCard />
        </Container>
      </section>

      <SocialBanner />

      <section className="py-14">
        <Container>
          <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-primary">{uiCopy.contactPage.description5}</p>
              <h2 className="text-2xl font-semibold tracking-normal">
                {uiCopy.contactPage.heading3}
              </h2>
              <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                {uiCopy.contactPage.description6}
              </p>
            </div>
            <div className="mt-6">
              <Link className={buttonClasses()} href="/recruitment">
                {uiCopy.contactPage.link}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

import { homeCopy as uiCopy } from "../../../content/copy/home.ts";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getPublicSiteSettings } from "@/features/settings/public-queries";

const values = [
  {
    title: uiCopy.clubSummarySection.values1Title,
    description: uiCopy.clubSummarySection.values1Description,
  },
  {
    title: uiCopy.clubSummarySection.values2Title,
    description: uiCopy.clubSummarySection.values2Description,
  },
  {
    title: uiCopy.clubSummarySection.values3Title,
    description: uiCopy.clubSummarySection.values3Description,
  },
];

export async function ClubSummarySection() {
  const siteSettings = await getPublicSiteSettings();

  return (
    <section className="py-16">
      <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-primary">{uiCopy.clubSummarySection.description}</p>
          <h2 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            {uiCopy.clubSummarySection.heading}
          </h2>
          <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
            {siteSettings.shortDescription}
          </p>
          <Link
            className={buttonClasses({ variant: "secondary" })}
            href="/about"
          >
            {uiCopy.clubSummarySection.link}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {values.map((value, index) => (
            <Card key={value.title}>
              <CardHeader>
                <span className="text-sm font-semibold text-primary">
                  0{index + 1}
                </span>
                <CardTitle className="text-lg">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

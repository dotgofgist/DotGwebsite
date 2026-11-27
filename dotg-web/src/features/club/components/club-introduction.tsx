import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function ClubIntroduction() {
  return (
    <section className="py-14">
      <Container>
        <Card>
          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-primary">{uiCopy.clubIntroduction.description}</p>
              <h2 className="text-2xl font-semibold tracking-normal">
                {uiCopy.clubIntroduction.heading}
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
              <p>
                {siteConfig.name}{uiCopy.clubIntroduction.description2}
              </p>
              <p>
                {uiCopy.clubIntroduction.description3}
              </p>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}

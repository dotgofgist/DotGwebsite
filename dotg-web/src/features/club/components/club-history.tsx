import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const futureRecords = [uiCopy.clubHistory.futureRecords1, uiCopy.clubHistory.futureRecords2, uiCopy.clubHistory.futureRecords3];

export function ClubHistory() {
  return (
    <section className="py-14">
      <Container>
        <Card>
          <CardContent className="space-y-6 p-6 sm:p-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-primary">{uiCopy.clubHistory.description}</p>
              <h2 className="text-2xl font-semibold tracking-normal">
                {uiCopy.clubHistory.heading}
              </h2>
              <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                {uiCopy.clubHistory.description2}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {futureRecords.map((record) => (
                <li
                  className="rounded-md border border-border bg-background p-4 text-sm font-semibold"
                  key={record}
                >
                  {record}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}

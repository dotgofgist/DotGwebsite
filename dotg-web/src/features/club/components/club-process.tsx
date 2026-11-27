import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { Container } from "@/components/ui/container";

const processSteps = [
  uiCopy.clubProcess.processSteps1,
  uiCopy.clubProcess.processSteps2,
  uiCopy.clubProcess.processSteps3,
  uiCopy.clubProcess.processSteps4,
  uiCopy.clubProcess.processSteps5,
  uiCopy.clubProcess.processSteps6,
];

export function ClubProcess() {
  return (
    <section className="bg-surface py-14">
      <Container className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-primary">{uiCopy.clubProcess.description}</p>
          <h2 className="text-2xl font-semibold tracking-normal">
            {uiCopy.clubProcess.heading}
          </h2>
          <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
            {uiCopy.clubProcess.description2}
          </p>
        </div>
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li
              className="rounded-lg border border-border bg-background p-5"
              key={step}
            >
              <p className="text-sm font-semibold text-primary">
                {index + 1}{uiCopy.clubProcess.description3}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{step}</h3>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

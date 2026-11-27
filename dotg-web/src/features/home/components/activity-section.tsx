import { homeCopy as uiCopy } from "../../../content/copy/home.ts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const activities = [
  {
    title: uiCopy.activitySection.activities1Title,
    description: uiCopy.activitySection.activities1Description,
  },
  {
    title: uiCopy.activitySection.activities2Title,
    description: uiCopy.activitySection.activities2Description,
  },
  {
    title: uiCopy.activitySection.activities3Title,
    description: uiCopy.activitySection.activities3Description,
  },
  {
    title: uiCopy.activitySection.activities4Title,
    description: uiCopy.activitySection.activities4Description,
  },
  {
    title: uiCopy.activitySection.activities5Title,
    description: uiCopy.activitySection.activities5Description,
  },
  {
    title: uiCopy.activitySection.activities6Title,
    description: uiCopy.activitySection.activities6Description,
  },
];

export function ActivitySection() {
  return (
    <section className="bg-surface py-16">
      <Container className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-primary">{uiCopy.activitySection.description}</p>
          <h2 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            {uiCopy.activitySection.heading}
          </h2>
          <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
            {uiCopy.activitySection.description2}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => (
            <Card key={activity.title} className="bg-background">
              <CardHeader>
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {index + 1}
                </span>
                <CardTitle className="text-lg">{activity.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                  {activity.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

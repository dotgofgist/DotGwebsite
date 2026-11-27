import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { Container } from "@/components/ui/container";

const activities = [
  {
    title: uiCopy.activityList.activities1Title,
    description: uiCopy.activityList.activities1Description,
  },
  {
    title: uiCopy.activityList.activities2Title,
    description: uiCopy.activityList.activities2Description,
  },
  {
    title: uiCopy.activityList.activities3Title,
    description: uiCopy.activityList.activities3Description,
  },
  {
    title: uiCopy.activityList.activities4Title,
    description: uiCopy.activityList.activities4Description,
  },
  {
    title: uiCopy.activityList.activities5Title,
    description: uiCopy.activityList.activities5Description,
  },
  {
    title: uiCopy.activityList.activities6Title,
    description: uiCopy.activityList.activities6Description,
  },
];

export function ActivityList() {
  return (
    <section className="py-14">
      <Container className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-primary">{uiCopy.activityList.description}</p>
          <h2 className="text-2xl font-semibold tracking-normal">
            {uiCopy.activityList.heading}
          </h2>
          <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
            {uiCopy.activityList.description2}
          </p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {activities.map((activity) => (
            <li
              className="rounded-lg border border-border bg-surface p-5"
              key={activity.title}
            >
              <h3 className="text-base font-semibold">{activity.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                {activity.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

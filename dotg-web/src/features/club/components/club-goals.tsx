import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const goals = [
  {
    title: uiCopy.clubGoals.goals1,
    description: uiCopy.clubGoals.goals1Description,
  },
  {
    title: uiCopy.clubGoals.goals2,
    description: uiCopy.clubGoals.goals2Description,
  },
  {
    title: uiCopy.clubGoals.goals3,
    description: uiCopy.clubGoals.goals3Description,
  },
  {
    title: uiCopy.clubGoals.goals4,
    description: uiCopy.clubGoals.goals4Description,
  },
];

export function ClubGoals() {
  return (
    <section className="bg-surface py-14">
      <Container className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-primary">{uiCopy.clubGoals.description}</p>
          <h2 className="text-2xl font-semibold tracking-normal">
            {uiCopy.clubGoals.heading}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((goal, index) => (
            <Card key={goal.title} className="bg-background">
              <CardHeader>
                <p className="text-sm font-semibold text-primary">
                  {uiCopy.clubGoals.description2}{index + 1}
                </p>
                <CardTitle className="text-lg">{goal.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                  {goal.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

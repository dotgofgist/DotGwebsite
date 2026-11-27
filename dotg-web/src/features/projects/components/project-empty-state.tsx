import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";
import { Card, CardContent } from "@/components/ui/card";

export function ProjectEmptyState() {
  return (
    <Card>
      <CardContent className="p-8 text-center">
        <h2 className="text-xl font-semibold tracking-normal">
          {uiCopy.projectEmptyState.heading}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {uiCopy.projectEmptyState.description}
        </p>
      </CardContent>
    </Card>
  );
}

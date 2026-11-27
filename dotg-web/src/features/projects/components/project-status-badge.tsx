import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";
import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "../types";

const statusLabels: Record<ProjectStatus, string> = {
  planning: uiCopy.projectStatusBadge.statusLabelsPlanning,
  developing: uiCopy.projectStatusBadge.statusLabelsDeveloping,
  released: uiCopy.projectStatusBadge.statusLabelsReleased,
  archived: uiCopy.projectStatusBadge.statusLabelsArchived,
};

const statusTones: Record<ProjectStatus, "default" | "primary" | "success"> = {
  planning: "default",
  developing: "primary",
  released: "success",
  archived: "default",
};

export function getProjectStatusLabel(status: ProjectStatus): string {
  return statusLabels[status];
}

type ProjectStatusBadgeProps = {
  status: ProjectStatus;
};

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  return <Badge tone={statusTones[status]}>{statusLabels[status]}</Badge>;
}

import { recruitmentCopy as uiCopy } from "../../../content/copy/recruitment.ts";
import { Badge } from "@/components/ui/badge";
import type { RecruitmentStatus as RecruitmentStatusValue } from "../types";

const statusLabels: Record<RecruitmentStatusValue, string> = {
  upcoming: uiCopy.recruitmentStatus.statusLabelsUpcoming,
  open: uiCopy.recruitmentStatus.statusLabelsOpen,
  closed: uiCopy.recruitmentStatus.statusLabelsClosed,
  always: uiCopy.recruitmentStatus.statusLabelsAlways,
};

const statusDescriptions: Record<RecruitmentStatusValue, string> = {
  upcoming: uiCopy.recruitmentStatus.statusDescriptionsUpcoming,
  open: uiCopy.recruitmentStatus.statusDescriptionsOpen,
  closed: uiCopy.recruitmentStatus.statusDescriptionsClosed,
  always: uiCopy.recruitmentStatus.statusDescriptionsAlways,
};

const statusTones: Record<
  RecruitmentStatusValue,
  "default" | "primary" | "success" | "warning"
> = {
  upcoming: "warning",
  open: "success",
  closed: "default",
  always: "primary",
};

export function getRecruitmentStatusLabel(
  status: RecruitmentStatusValue,
): string {
  return statusLabels[status];
}

export function getRecruitmentStatusDescription(
  status: RecruitmentStatusValue,
): string {
  return statusDescriptions[status];
}

type RecruitmentStatusProps = {
  status: RecruitmentStatusValue;
  showDescription?: boolean;
};

export function RecruitmentStatus({
  status,
  showDescription = false,
}: RecruitmentStatusProps) {
  return (
    <div className="space-y-2">
      <Badge tone={statusTones[status]}>{statusLabels[status]}</Badge>
      {showDescription ? (
        <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {statusDescriptions[status]}
        </p>
      ) : null}
    </div>
  );
}

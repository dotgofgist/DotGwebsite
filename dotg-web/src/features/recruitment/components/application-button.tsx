import { recruitmentCopy as uiCopy } from "../../../content/copy/recruitment.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import { buttonClasses, Button } from "@/components/ui/button";
import { isRecruitmentOpen } from "../queries";
import type { Recruitment } from "../types";

type ApplicationButtonProps = {
  recruitment: Recruitment;
};

export function ApplicationButton({ recruitment }: ApplicationButtonProps) {
  const canApply =
    isRecruitmentOpen(recruitment) && Boolean(recruitment.applicationUrl);

  if (canApply && recruitment.applicationUrl) {
    return (
      <div className="space-y-2">
        <a
          aria-label={formatCopy(uiCopy.applicationButton.ariaLabel, { recruitmentApplicationLabel: recruitment.applicationLabel })}
          className={buttonClasses({ size: "lg" })}
          href={recruitment.applicationUrl}
          rel="noreferrer noopener"
          target="_blank"
        >
          {recruitment.applicationLabel}
        </a>
        <p className="text-xs text-neutral-500">
          {uiCopy.applicationButton.description}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Button disabled size="lg">
        {recruitment.applicationLabel}
      </Button>
      <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
        {uiCopy.applicationButton.description2}
      </p>
    </div>
  );
}

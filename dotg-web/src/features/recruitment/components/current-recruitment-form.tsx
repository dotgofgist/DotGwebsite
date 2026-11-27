import { recruitmentCopy as uiCopy } from "../../../content/copy/recruitment.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import { Button } from "@/components/ui/button";
import {
  archiveRecruitmentAction,
  setCurrentRecruitmentAction,
  unsetCurrentRecruitmentAction,
} from "../actions";
import type { AdminRecruitment } from "../types";

type CurrentRecruitmentFormProps = {
  recruitment: AdminRecruitment;
};

export function CurrentRecruitmentForm({
  recruitment,
}: CurrentRecruitmentFormProps) {
  if (recruitment.publicationStatus === "archived") {
    return (
      <form action={archiveRecruitmentAction}>
        <input name="id" type="hidden" value={recruitment.id} />
        <Button disabled type="submit" variant="secondary">
          {uiCopy.currentRecruitmentForm.button}
        </Button>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      {recruitment.isCurrent ? (
        <form action={unsetCurrentRecruitmentAction}>
          <input name="id" type="hidden" value={recruitment.id} />
          <Button
            aria-label={formatCopy(uiCopy.currentRecruitmentForm.ariaLabel, { recruitmentTitle: recruitment.title })}
            type="submit"
            variant="secondary"
          >
            {uiCopy.currentRecruitmentForm.button2}
          </Button>
        </form>
      ) : (
        <form action={setCurrentRecruitmentAction}>
          <input name="id" type="hidden" value={recruitment.id} />
          <Button
            aria-label={formatCopy(uiCopy.currentRecruitmentForm.ariaLabel2, { recruitmentTitle: recruitment.title })}
            type="submit"
            variant="secondary"
          >
            {uiCopy.currentRecruitmentForm.button3}
          </Button>
        </form>
      )}
      <form action={archiveRecruitmentAction}>
        <input name="id" type="hidden" value={recruitment.id} />
        <Button
          aria-label={formatCopy(uiCopy.currentRecruitmentForm.ariaLabel3, { recruitmentTitle: recruitment.title })}
          type="submit"
          variant="secondary"
        >
          {uiCopy.currentRecruitmentForm.button4}
        </Button>
      </form>
    </div>
  );
}

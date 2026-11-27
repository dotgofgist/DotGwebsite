import { recruitmentCopy as uiCopy } from "../../../content/copy/recruitment.ts";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateRange } from "@/lib/utils/date";
import type { Recruitment } from "../types";

type RecruitmentScheduleProps = {
  recruitment: Recruitment;
};

export function RecruitmentSchedule({
  recruitment,
}: RecruitmentScheduleProps) {
  const schedule = formatDateRange(
    recruitment.schedule.startsAt,
    recruitment.schedule.endsAt,
  );

  return (
    <section className="py-12">
      <Card>
        <CardContent className="space-y-3 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-normal">{uiCopy.recruitmentSchedule.heading}</h2>
          {schedule ? (
            <p className="text-base font-medium">{schedule}</p>
          ) : (
            <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
              {uiCopy.recruitmentSchedule.description}
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

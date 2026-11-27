import { noticesCopy as uiCopy } from "../../../content/copy/notices.ts";
import { Card, CardContent } from "@/components/ui/card";

export function NoticeEmptyState() {
  return (
    <Card>
      <CardContent className="p-8 text-center">
        <h2 className="text-xl font-semibold tracking-normal">
          {uiCopy.noticeEmptyState.heading}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {uiCopy.noticeEmptyState.description}
        </p>
      </CardContent>
    </Card>
  );
}

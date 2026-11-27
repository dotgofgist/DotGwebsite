import { noticesCopy as uiCopy } from "../../../content/copy/notices.ts";
import { Badge } from "@/components/ui/badge";

type NoticePinnedBadgeProps = {
  pinned: boolean;
};

export function NoticePinnedBadge({ pinned }: NoticePinnedBadgeProps) {
  if (!pinned) {
    return null;
  }

  return <Badge tone="primary">{uiCopy.noticePinnedBadge.badge}</Badge>;
}

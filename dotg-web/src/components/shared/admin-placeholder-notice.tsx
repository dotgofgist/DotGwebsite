import { sharedCopy as uiCopy } from "../../content/copy/shared.ts";
export function AdminPlaceholderNotice() {
  return (
    <div
      className="rounded-lg border border-border bg-surface p-4 text-sm leading-6 text-neutral-300"
      role="status"
    >
      {uiCopy.adminPlaceholderNotice.div}
    </div>
  );
}

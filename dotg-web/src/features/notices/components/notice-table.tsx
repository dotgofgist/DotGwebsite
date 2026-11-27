import { noticesCopy as uiCopy } from "../../../content/copy/notices.ts";
import Link from "next/link";
import { AdminEmptyState } from "@/components/shared/admin-empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils/date";
import type { AdminNotice, ContentStatus } from "../types";
import { NoticeDeleteForm } from "./notice-delete-form";
import { NoticePinnedBadge } from "./notice-pinned-badge";

type NoticeTableProps = {
  notices: AdminNotice[];
};

const publicationLabels: Record<ContentStatus, string> = {
  draft: uiCopy.noticeTable.publicationLabelsDraft,
  published: uiCopy.noticeTable.publicationLabelsPublished,
  archived: uiCopy.noticeTable.publicationLabelsArchived,
};

export function NoticeTable({ notices }: NoticeTableProps) {
  if (notices.length === 0) {
    return (
      <AdminEmptyState
        title={uiCopy.noticeTable.title}
        description={uiCopy.noticeTable.description}
      />
    );
  }

  return (
    <Card className="bg-surface">
      <CardContent className="overflow-x-auto p-0">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-border text-neutral-400">
            <tr>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column}</th>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column2}</th>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column3}</th>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column4}</th>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column5}</th>
              <th className="px-4 py-3 font-medium" scope="col">{uiCopy.noticeTable.column6}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {notices.map((notice) => (
              <tr key={notice.id}>
                <td className="px-4 py-4 align-top">
                  <p className="font-semibold">{notice.title}</p>
                  <p className="mt-1 max-w-sm break-words text-xs text-neutral-400">
                    {notice.slug}
                  </p>
                </td>
                <td className="px-4 py-4 align-top">
                  <Badge>{publicationLabels[notice.publicationStatus]}</Badge>
                </td>
                <td className="px-4 py-4 align-top">
                  {notice.publishedAt ? formatDate(notice.publishedAt) : "-"}
                </td>
                <td className="px-4 py-4 align-top">
                  {formatDate(notice.updatedAt) ?? "-"}
                </td>
                <td className="px-4 py-4 align-top">
                  {notice.pinned ? <NoticePinnedBadge pinned /> : uiCopy.noticeTable.text}
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      className={buttonClasses({ size: "sm", variant: "secondary" })}
                      href={`/admin/notices/${notice.id}/edit`}
                    >
                      {uiCopy.noticeTable.link}
                    </Link>
                    {notice.publicationStatus === "published" ? (
                      <Link
                        className={buttonClasses({ size: "sm", variant: "ghost" })}
                        href={`/notices/${notice.slug}`}
                      >
                        {uiCopy.noticeTable.link2}
                      </Link>
                    ) : (
                      <span className="inline-flex min-h-9 items-center rounded-md px-3 text-sm text-neutral-500">
                        {uiCopy.noticeTable.label}
                      </span>
                    )}
                    <NoticeDeleteForm
                      id={notice.id}
                      slug={notice.slug}
                      title={notice.title}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

"use client";

import { noticesCopy as uiCopy } from "../../../content/copy/notices.ts";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteNoticeAction } from "../actions";

type NoticeDeleteFormProps = {
  id: string;
  slug: string;
  title: string;
};

export function NoticeDeleteForm({ id, slug, title }: NoticeDeleteFormProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2">
      <Button
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        size="sm"
        type="button"
        variant="danger"
      >
        {uiCopy.noticeDeleteForm.button}
      </Button>
      {open ? (
        <div className="rounded-md border border-border bg-background p-3">
          <p className="text-sm font-semibold">{title}{uiCopy.noticeDeleteForm.description}</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">
            {uiCopy.noticeDeleteForm.description2}
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => setOpen(false)} size="sm" type="button" variant="secondary">
              {uiCopy.noticeDeleteForm.button2}
            </Button>
            <form action={deleteNoticeAction}>
              <input name="id" type="hidden" value={id} />
              <input name="slug" type="hidden" value={slug} />
              <Button size="sm" type="submit" variant="danger">
                {uiCopy.noticeDeleteForm.button3}
              </Button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

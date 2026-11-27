"use client";

import { noticesCopy as uiCopy } from "../../../content/copy/notices.ts";

import { useActionState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createNoticeAction, updateNoticeAction } from "../actions";
import type { AdminNotice } from "../types";
import type { NoticeActionState } from "../validation";
import { NoticeSubmitButton } from "./notice-submit-button";

type NoticeFormProps = {
  initialNotice?: AdminNotice;
  mode: "create" | "edit";
};

const initialState: NoticeActionState = {
  status: "idle",
};

export function NoticeForm({ initialNotice, mode }: NoticeFormProps) {
  const action = mode === "create" ? createNoticeAction : updateNoticeAction;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="grid gap-6 rounded-lg border border-border bg-surface p-6">
      {initialNotice ? <input name="id" type="hidden" value={initialNotice.id} /> : null}
      {initialNotice ? <input name="updatedAt" type="hidden" value={initialNotice.updatedAt} /> : null}
      {state.message ? (
        <p className="rounded-md border border-border bg-background p-3 text-sm text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.title} htmlFor="notice-title" label={uiCopy.noticeForm.noticeTitleLabel} required>
          <Input id="notice-title" name="title" required defaultValue={initialNotice?.title ?? ""} />
        </FormField>
        <FormField error={state.fieldErrors?.slug} htmlFor="notice-slug" label={uiCopy.noticeForm.noticeSlugLabel} required>
          <Input id="notice-slug" name="slug" required defaultValue={initialNotice?.slug ?? ""} />
        </FormField>
      </div>

      <FormField error={state.fieldErrors?.summary} htmlFor="notice-summary" label={uiCopy.noticeForm.noticeSummaryLabel} required>
        <Textarea id="notice-summary" name="summary" required defaultValue={initialNotice?.summary ?? ""} />
      </FormField>
      <FormField
        description={uiCopy.noticeForm.noticeContentDescription}
        error={state.fieldErrors?.content}
        htmlFor="notice-content"
        label={uiCopy.noticeForm.noticeContentLabel}
        required
      >
        <Textarea id="notice-content" name="content" required defaultValue={initialNotice?.content ?? ""} />
      </FormField>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          error={state.fieldErrors?.publicationStatus}
          htmlFor="notice-publication-status"
          label={uiCopy.noticeForm.noticePublicationStatusLabel}
        >
          <Select
            id="notice-publication-status"
            name="publicationStatus"
            defaultValue={initialNotice?.publicationStatus ?? "draft"}
          >
            <option value="draft">{uiCopy.noticeForm.option}</option>
            <option value="published">{uiCopy.noticeForm.option2}</option>
            <option value="archived">{uiCopy.noticeForm.option3}</option>
          </Select>
        </FormField>
        <div className="flex items-center gap-3 pt-7">
          <Checkbox id="notice-pinned" name="pinned" defaultChecked={initialNotice?.pinned ?? false} />
          <label className="text-sm font-medium" htmlFor="notice-pinned">
            {uiCopy.noticeForm.label}
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <NoticeSubmitButton label={mode === "create" ? uiCopy.noticeForm.label2 : uiCopy.noticeForm.label3} />
        <p className="text-sm leading-6 text-neutral-500">
          {uiCopy.noticeForm.description}
        </p>
      </div>
    </form>
  );
}

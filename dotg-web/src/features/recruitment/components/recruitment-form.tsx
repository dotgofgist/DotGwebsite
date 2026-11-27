"use client";

import { recruitmentCopy as uiCopy } from "../../../content/copy/recruitment.ts";

import { useActionState } from "react";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createRecruitmentAction, updateRecruitmentAction } from "../actions";
import type { AdminRecruitment } from "../types";
import type { RecruitmentActionState } from "../validation";
import { RecruitmentSubmitButton } from "./recruitment-submit-button";

type RecruitmentFormProps = {
  initialRecruitment?: AdminRecruitment;
  mode: "create" | "edit";
};

const initialState: RecruitmentActionState = {
  status: "idle",
};

function dateValue(value: string | undefined): string {
  return value?.slice(0, 10) ?? "";
}

function lineValue(values: string[] | undefined): string {
  return values?.join("\n") ?? "";
}

function processValue(recruitment: AdminRecruitment | undefined): string {
  return (
    recruitment?.process
      .map((step) => `${step.title}|${step.description}`)
      .join("\n") ?? ""
  );
}

export function RecruitmentForm({
  initialRecruitment,
  mode,
}: RecruitmentFormProps) {
  const action =
    mode === "create" ? createRecruitmentAction : updateRecruitmentAction;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="grid gap-6 rounded-lg border border-border bg-surface p-6">
      {initialRecruitment ? (
        <input name="id" type="hidden" value={initialRecruitment.id} />
      ) : null}
      {state.message ? (
        <p
          className="rounded-md border border-border bg-background p-3 text-sm text-red-600"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}

      {initialRecruitment ? (
        <p className="rounded-md border border-border bg-background p-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {uiCopy.recruitmentForm.description}{initialRecruitment.isCurrent ? uiCopy.recruitmentForm.text : uiCopy.recruitmentForm.text2}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.title} htmlFor="recruitment-title" label={uiCopy.recruitmentForm.recruitmentTitleLabel} required>
          <Input
            aria-invalid={Boolean(state.fieldErrors?.title)}
            id="recruitment-title"
            name="title"
            required
            defaultValue={initialRecruitment?.title ?? ""}
          />
        </FormField>
        <FormField error={state.fieldErrors?.applicationLabel} htmlFor="application-label" label={uiCopy.recruitmentForm.applicationLabelLabel} required>
          <Input
            aria-invalid={Boolean(state.fieldErrors?.applicationLabel)}
            id="application-label"
            name="applicationLabel"
            required
            defaultValue={initialRecruitment?.applicationLabel ?? uiCopy.recruitmentForm.applicationLabelDefaultValue}
          />
        </FormField>
      </div>

      <FormField error={state.fieldErrors?.summary} htmlFor="recruitment-summary" label={uiCopy.recruitmentForm.recruitmentSummaryLabel} required>
        <Textarea
          aria-invalid={Boolean(state.fieldErrors?.summary)}
          id="recruitment-summary"
          name="summary"
          required
          defaultValue={initialRecruitment?.summary ?? ""}
        />
      </FormField>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.status} htmlFor="recruitment-status" label={uiCopy.recruitmentForm.recruitmentStatusLabel} required>
          <Select id="recruitment-status" name="status" defaultValue={initialRecruitment?.status ?? "upcoming"}>
            <option value="upcoming">{uiCopy.recruitmentForm.option}</option>
            <option value="open">{uiCopy.recruitmentForm.option2}</option>
            <option value="closed">{uiCopy.recruitmentForm.option3}</option>
            <option value="always">{uiCopy.recruitmentForm.option4}</option>
          </Select>
        </FormField>
        <FormField error={state.fieldErrors?.publicationStatus} htmlFor="recruitment-publication-status" label={uiCopy.recruitmentForm.recruitmentPublicationStatusLabel} required>
          <Select
            id="recruitment-publication-status"
            name="publicationStatus"
            defaultValue={initialRecruitment?.publicationStatus ?? "draft"}
          >
            <option value="draft">{uiCopy.recruitmentForm.option5}</option>
            <option value="published">{uiCopy.recruitmentForm.option6}</option>
            <option value="archived">{uiCopy.recruitmentForm.option7}</option>
          </Select>
        </FormField>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.startsAt} htmlFor="starts-at" label={uiCopy.recruitmentForm.startsAtLabel}>
          <Input id="starts-at" name="startsAt" type="date" defaultValue={dateValue(initialRecruitment?.schedule.startsAt)} />
        </FormField>
        <FormField error={state.fieldErrors?.endsAt} htmlFor="ends-at" label={uiCopy.recruitmentForm.endsAtLabel}>
          <Input id="ends-at" name="endsAt" type="date" defaultValue={dateValue(initialRecruitment?.schedule.endsAt)} />
        </FormField>
      </div>

      <FormField
        error={state.fieldErrors?.applicationUrl}
        htmlFor="application-url"
        label={uiCopy.recruitmentForm.applicationUrlLabel}
        description={uiCopy.recruitmentForm.applicationUrlDescription}
      >
        <Input id="application-url" name="applicationUrl" type="url" defaultValue={initialRecruitment?.applicationUrl ?? ""} />
      </FormField>

      <FormField error={state.fieldErrors?.target} htmlFor="target" label={uiCopy.recruitmentForm.targetLabel} description={uiCopy.recruitmentForm.targetDescription} required>
        <Textarea id="target" name="target" required defaultValue={lineValue(initialRecruitment?.target)} />
      </FormField>
      <FormField error={state.fieldErrors?.qualifications} htmlFor="qualifications" label={uiCopy.recruitmentForm.qualificationsLabel} description={uiCopy.recruitmentForm.qualificationsDescription} required>
        <Textarea id="qualifications" name="qualifications" required defaultValue={lineValue(initialRecruitment?.qualifications)} />
      </FormField>
      <FormField error={state.fieldErrors?.activities} htmlFor="activities" label={uiCopy.recruitmentForm.activitiesLabel} description={uiCopy.recruitmentForm.activitiesDescription} required>
        <Textarea id="activities" name="activities" required defaultValue={lineValue(initialRecruitment?.activities)} />
      </FormField>
      <FormField error={state.fieldErrors?.process} htmlFor="process" label={uiCopy.recruitmentForm.processLabel} description={uiCopy.recruitmentForm.processDescription}>
        <Textarea id="process" name="process" defaultValue={processValue(initialRecruitment)} />
      </FormField>

      <div className="grid gap-4 md:grid-cols-3">
        <FormField error={state.fieldErrors?.contactLabel} htmlFor="contact-label" label={uiCopy.recruitmentForm.contactLabelLabel}>
          <Input id="contact-label" name="contactLabel" defaultValue={initialRecruitment?.contact?.label ?? ""} />
        </FormField>
        <FormField error={state.fieldErrors?.contactValue} htmlFor="contact-value" label={uiCopy.recruitmentForm.contactValueLabel}>
          <Input id="contact-value" name="contactValue" defaultValue={initialRecruitment?.contact?.value ?? ""} />
        </FormField>
        <FormField error={state.fieldErrors?.contactHref} htmlFor="contact-href" label={uiCopy.recruitmentForm.contactHrefLabel}>
          <Input id="contact-href" name="contactHref" type="url" defaultValue={initialRecruitment?.contact?.href ?? ""} />
        </FormField>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <RecruitmentSubmitButton label={mode === "create" ? uiCopy.recruitmentForm.label : uiCopy.recruitmentForm.label2} />
        <p className="text-sm leading-6 text-neutral-500">
          {uiCopy.recruitmentForm.description2}
        </p>
      </div>
    </form>
  );
}

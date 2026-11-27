import { recruitmentCopy as uiCopy } from "../../content/copy/recruitment.ts";
import type {
  ContentStatus,
  RecruitmentStatus,
  RecruitmentStep,
} from "./types";

export type RecruitmentActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: {
    title?: string;
    summary?: string;
    status?: string;
    publicationStatus?: string;
    target?: string;
    qualifications?: string;
    activities?: string;
    startsAt?: string;
    endsAt?: string;
    applicationLabel?: string;
    applicationUrl?: string;
    process?: string;
    contactLabel?: string;
    contactValue?: string;
    contactHref?: string;
  };
};

export type RecruitmentStepInput = RecruitmentStep & {
  sortOrder: number;
};

export type RecruitmentFormValues = {
  id?: string;
  title: string;
  summary: string;
  status: RecruitmentStatus;
  publicationStatus: ContentStatus;
  target: string[];
  qualifications: string[];
  activities: string[];
  startsAt?: string;
  endsAt?: string;
  applicationLabel: string;
  applicationUrl?: string;
  process: RecruitmentStepInput[];
  contactLabel?: string;
  contactValue?: string;
  contactHref?: string;
};

const recruitmentStatuses = new Set<RecruitmentStatus>([
  "upcoming",
  "open",
  "closed",
  "always",
]);
const contentStatuses = new Set<ContentStatus>([
  "draft",
  "published",
  "archived",
]);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
export const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const controlCharacterPattern = /[\u0000-\u001f\u007f]/;

function readString(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}

function parseLines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 30);
}

function parseProcess(value: string): RecruitmentStepInput[] {
  return value
    .split(/\r?\n/)
    .map((line, index) => {
      const [title, description] = line
        .split("|")
        .map((part) => part?.trim() ?? "");

      return { title, description, sortOrder: index };
    })
    .filter((step) => step.title || step.description)
    .slice(0, 20);
}

function isRealDate(value: string): boolean {
  if (!datePattern.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function toIsoDateStart(value?: string): string | undefined {
  return value ? `${value}T00:00:00.000Z` : undefined;
}

function toIsoDateEnd(value?: string): string | undefined {
  return value ? `${value}T23:59:59.000Z` : undefined;
}

function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isPlainText(value: string): boolean {
  return !controlCharacterPattern.test(value);
}

export function validateRecruitmentFormData(formData: FormData):
  | { ok: true; values: RecruitmentFormValues }
  | { ok: false; state: RecruitmentActionState } {
  const id = readString(formData, "id").trim();
  const title = readString(formData, "title").trim();
  const summary = readString(formData, "summary").trim();
  const status = readString(formData, "status") as RecruitmentStatus;
  const publicationStatus = readString(
    formData,
    "publicationStatus",
  ) as ContentStatus;
  const target = parseLines(readString(formData, "target"));
  const qualifications = parseLines(readString(formData, "qualifications"));
  const activities = parseLines(readString(formData, "activities"));
  const startsAt = readString(formData, "startsAt").trim();
  const endsAt = readString(formData, "endsAt").trim();
  const applicationLabel = readString(formData, "applicationLabel").trim();
  const applicationUrl = readString(formData, "applicationUrl").trim();
  const process = parseProcess(readString(formData, "process"));
  const contactLabel = readString(formData, "contactLabel").trim();
  const contactValue = readString(formData, "contactValue").trim();
  const contactHref = readString(formData, "contactHref").trim();
  const fieldErrors: NonNullable<RecruitmentActionState["fieldErrors"]> = {};

  if (id && !uuidPattern.test(id)) {
    fieldErrors.title = uiCopy.validation.titleError;
  }
  if (!title || title.length > 150 || !isPlainText(title)) {
    fieldErrors.title = uiCopy.validation.titleError2;
  }
  if (!summary || summary.length > 500 || !isPlainText(summary)) {
    fieldErrors.summary = uiCopy.validation.summaryError;
  }
  if (!recruitmentStatuses.has(status)) {
    fieldErrors.status = uiCopy.validation.statusError;
  }
  if (!contentStatuses.has(publicationStatus)) {
    fieldErrors.publicationStatus = uiCopy.validation.publicationStatusError;
  }
  if (target.length === 0 || target.some((item) => item.length > 120)) {
    fieldErrors.target = uiCopy.validation.targetError;
  }
  if (
    qualifications.length === 0 ||
    qualifications.some((item) => item.length > 160)
  ) {
    fieldErrors.qualifications = uiCopy.validation.qualificationsError;
  }
  if (activities.length === 0 || activities.some((item) => item.length > 160)) {
    fieldErrors.activities = uiCopy.validation.activitiesError;
  }
  if (startsAt && !isRealDate(startsAt)) {
    fieldErrors.startsAt = uiCopy.validation.startsAtError;
  }
  if (endsAt && !isRealDate(endsAt)) {
    fieldErrors.endsAt = uiCopy.validation.endsAtError;
  }
  if (startsAt && endsAt && endsAt < startsAt) {
    fieldErrors.endsAt = uiCopy.validation.endsAtError2;
  }
  if (!applicationLabel || applicationLabel.length > 80 || !isPlainText(applicationLabel)) {
    fieldErrors.applicationLabel = uiCopy.validation.applicationLabelError;
  }
  if (applicationUrl && !isSafeUrl(applicationUrl)) {
    fieldErrors.applicationUrl = uiCopy.validation.applicationUrlError;
  }
  if (
    process.length > 20 ||
    process.some(
      (step) =>
        !step.title ||
        !step.description ||
        step.title.length > 100 ||
        step.description.length > 300,
    )
  ) {
    fieldErrors.process = uiCopy.validation.processError;
  }
  if (contactLabel && contactLabel.length > 80) {
    fieldErrors.contactLabel = uiCopy.validation.contactLabelError;
  }
  if (contactValue && contactValue.length > 160) {
    fieldErrors.contactValue = uiCopy.validation.contactValueError;
  }
  if (contactHref && (!contactValue || !isSafeUrl(contactHref))) {
    fieldErrors.contactHref =
      uiCopy.validation.contactHrefError;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      state: {
        status: "error",
        message: uiCopy.validation.stateMessage,
        fieldErrors,
      },
    };
  }

  return {
    ok: true,
    values: {
      id: id || undefined,
      title,
      summary,
      status,
      publicationStatus,
      target,
      qualifications,
      activities,
      startsAt: toIsoDateStart(startsAt),
      endsAt: toIsoDateEnd(endsAt),
      applicationLabel,
      applicationUrl: applicationUrl || undefined,
      process,
      contactLabel: contactLabel || undefined,
      contactValue: contactValue || undefined,
      contactHref: contactHref || undefined,
    },
  };
}

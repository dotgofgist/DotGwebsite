import { settingsCopy as uiCopy } from "../../content/copy/settings.ts";
export type SiteSettingsActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: {
    name?: string;
    title?: string;
    description?: string;
    shortDescription?: string;
    updatedAt?: string;
  };
};

export type ContactItemActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: {
    label?: string;
    value?: string;
    href?: string;
    description?: string;
    sortOrder?: string;
  };
};

export type SocialLinkActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: {
    platform?: string;
    label?: string;
    url?: string;
    description?: string;
    sortOrder?: string;
  };
};

export type SiteSettingsFormValues = {
  name: string;
  title: string;
  description: string;
  shortDescription: string;
  updatedAt?: string;
};

export type ContactItemFormValues = {
  id?: string;
  label: string;
  value: string;
  href?: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
};

export type SocialLinkFormValues = {
  id?: string;
  platform: string;
  label: string;
  url?: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
};

export const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const platformPattern = /^[a-z0-9][a-z0-9-]{0,39}$/;
const controlCharacterPattern = /[\u0000-\u001f\u007f]/;

function readString(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}

function readSortOrder(formData: FormData): number {
  return Number.parseInt(readString(formData, "sortOrder").trim() || "0", 10);
}

function isPlainText(value: string): boolean {
  return !controlCharacterPattern.test(value);
}

function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:" || url.protocol === "mailto:";
  } catch {
    return false;
  }
}

function isSafeHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateSiteSettingsFormData(formData: FormData):
  | { ok: true; values: SiteSettingsFormValues }
  | { ok: false; state: SiteSettingsActionState } {
  const name = readString(formData, "name").trim();
  const title = readString(formData, "title").trim();
  const description = readString(formData, "description").trim();
  const shortDescription = readString(formData, "shortDescription").trim();
  const updatedAt = readString(formData, "updatedAt").trim();
  const fieldErrors: NonNullable<SiteSettingsActionState["fieldErrors"]> = {};

  if (!updatedAt) {
    fieldErrors.updatedAt = uiCopy.validation.updatedAtError;
  }
  if (!name || name.length > 80 || !isPlainText(name)) {
    fieldErrors.name = uiCopy.validation.nameError;
  }
  if (!title || title.length > 120 || !isPlainText(title)) {
    fieldErrors.title = uiCopy.validation.titleError;
  }
  if (!description || description.length > 1000 || !isPlainText(description)) {
    fieldErrors.description = uiCopy.validation.descriptionError;
  }
  if (
    !shortDescription ||
    shortDescription.length > 300 ||
    !isPlainText(shortDescription)
  ) {
    fieldErrors.shortDescription = uiCopy.validation.shortDescriptionError;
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

  return { ok: true, values: { name, title, description, shortDescription, updatedAt } };
}

export function validateContactItemFormData(formData: FormData):
  | { ok: true; values: ContactItemFormValues }
  | { ok: false; state: ContactItemActionState } {
  const id = readString(formData, "id").trim();
  const label = readString(formData, "label").trim();
  const value = readString(formData, "value").trim();
  const href = readString(formData, "href").trim();
  const description = readString(formData, "description").trim();
  const isActive = formData.get("isActive") === "on";
  const sortOrder = readSortOrder(formData);
  const fieldErrors: NonNullable<ContactItemActionState["fieldErrors"]> = {};

  if (id && !uuidPattern.test(id)) {
    fieldErrors.label = uiCopy.validation.labelError;
  }
  if (!label || label.length > 80 || !isPlainText(label)) {
    fieldErrors.label = uiCopy.validation.labelError2;
  }
  if (!value || value.length > 160 || !isPlainText(value)) {
    fieldErrors.value = uiCopy.validation.valueError;
  }
  if (href && !isSafeUrl(href)) {
    fieldErrors.href = uiCopy.validation.hrefError;
  }
  if (description.length > 300 || !isPlainText(description)) {
    fieldErrors.description = uiCopy.validation.descriptionError2;
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    fieldErrors.sortOrder = uiCopy.validation.sortOrderError;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      state: {
        status: "error",
        message: uiCopy.validation.stateMessage2,
        fieldErrors,
      },
    };
  }

  return {
    ok: true,
    values: {
      id: id || undefined,
      label,
      value,
      href: href || undefined,
      description: description || undefined,
      isActive,
      sortOrder,
    },
  };
}

export function validateSocialLinkFormData(formData: FormData):
  | { ok: true; values: SocialLinkFormValues }
  | { ok: false; state: SocialLinkActionState } {
  const id = readString(formData, "id").trim();
  const platform = readString(formData, "platform").trim().toLowerCase();
  const label = readString(formData, "label").trim();
  const url = readString(formData, "url").trim();
  const description = readString(formData, "description").trim();
  const isActive = formData.get("isActive") === "on";
  const sortOrder = readSortOrder(formData);
  const fieldErrors: NonNullable<SocialLinkActionState["fieldErrors"]> = {};

  if (id && !uuidPattern.test(id)) {
    fieldErrors.platform = uiCopy.validation.platformError;
  }
  if (!platformPattern.test(platform)) {
    fieldErrors.platform = uiCopy.validation.platformError2;
  }
  if (!label || label.length > 80 || !isPlainText(label)) {
    fieldErrors.label = uiCopy.validation.labelError3;
  }
  if (url && !isSafeHttpUrl(url)) {
    fieldErrors.url = uiCopy.validation.urlError;
  }
  if (isActive && !url) {
    fieldErrors.url = uiCopy.validation.urlError2;
  }
  if (description.length > 300 || !isPlainText(description)) {
    fieldErrors.description = uiCopy.validation.descriptionError3;
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    fieldErrors.sortOrder = uiCopy.validation.sortOrderError2;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      state: {
        status: "error",
        message: uiCopy.validation.stateMessage3,
        fieldErrors,
      },
    };
  }

  return {
    ok: true,
    values: {
      id: id || undefined,
      platform,
      label,
      url: url || undefined,
      description: description || undefined,
      isActive,
      sortOrder,
    },
  };
}

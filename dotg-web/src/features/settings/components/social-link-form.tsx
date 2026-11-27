"use client";

import { settingsCopy as uiCopy } from "../../../content/copy/settings.ts";

import { useActionState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createSocialLinkAction, updateSocialLinkAction } from "../actions";
import type { AdminSocialLink } from "../types";
import type { SocialLinkActionState } from "../validation";
import { SettingsSubmitButton } from "./settings-submit-button";

type SocialLinkFormProps = {
  initialSocialLink?: AdminSocialLink;
  mode: "create" | "edit";
};

const initialState: SocialLinkActionState = {
  status: "idle",
};

export function SocialLinkForm({
  initialSocialLink,
  mode,
}: SocialLinkFormProps) {
  const action = mode === "create" ? createSocialLinkAction : updateSocialLinkAction;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="grid gap-5 rounded-lg border border-border bg-surface p-6">
      {initialSocialLink ? (
        <input name="id" type="hidden" value={initialSocialLink.id} />
      ) : null}
      {state.message ? (
        <p className="rounded-md border border-border bg-background p-3 text-sm text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.platform} htmlFor="social-platform" label={uiCopy.socialLinkForm.socialPlatformLabel} description={uiCopy.socialLinkForm.socialPlatformDescription} required>
          <Input id="social-platform" name="platform" required defaultValue={initialSocialLink?.platform ?? ""} />
        </FormField>
        <FormField error={state.fieldErrors?.label} htmlFor="social-label" label={uiCopy.socialLinkForm.socialLabelLabel} required>
          <Input id="social-label" name="label" required defaultValue={initialSocialLink?.label ?? ""} />
        </FormField>
      </div>
      <FormField
        error={state.fieldErrors?.url}
        htmlFor="social-url"
        label={uiCopy.socialLinkForm.socialUrlLabel}
        description={uiCopy.socialLinkForm.socialUrlDescription}
      >
        <Input id="social-url" name="url" type="url" defaultValue={initialSocialLink?.url ?? ""} />
      </FormField>
      <FormField error={state.fieldErrors?.description} htmlFor="social-description" label={uiCopy.socialLinkForm.socialDescriptionLabel}>
        <Textarea id="social-description" name="description" defaultValue={initialSocialLink?.description ?? ""} />
      </FormField>
      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.sortOrder} htmlFor="social-sort-order" label={uiCopy.socialLinkForm.socialSortOrderLabel}>
          <Input
            id="social-sort-order"
            min={0}
            name="sortOrder"
            type="number"
            defaultValue={initialSocialLink?.sortOrder ?? 0}
          />
        </FormField>
        <div className="flex items-center gap-3 pt-7">
          <Checkbox id="social-is-active" name="isActive" defaultChecked={initialSocialLink?.isActive ?? false} />
          <label className="text-sm font-medium" htmlFor="social-is-active">
            {uiCopy.socialLinkForm.label}
          </label>
        </div>
      </div>
      <SettingsSubmitButton label={mode === "create" ? uiCopy.socialLinkForm.label2 : uiCopy.socialLinkForm.label3} />
    </form>
  );
}

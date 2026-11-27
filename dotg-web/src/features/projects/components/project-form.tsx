"use client";

import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";

import { useActionState, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createProjectAction, updateProjectAction } from "../actions";
import type { AdminProject } from "../types";
import type { ProjectActionState } from "../validation";
import { parseProjectTrailerUrl } from "../trailer";
import { ProjectSubmitButton } from "./project-submit-button";
import { ProjectTrailer } from "./project-trailer";

type ProjectFormProps = {
  initialProject?: AdminProject;
  mode: "create" | "edit";
};

const initialState: ProjectActionState = {
  status: "idle",
};

function dateValue(value: string | undefined): string {
  return value?.slice(0, 10) ?? "";
}

export function ProjectForm({ initialProject, mode }: ProjectFormProps) {
  const action = mode === "create" ? createProjectAction : updateProjectAction;
  const [state, formAction] = useActionState(action, initialState);
  const [trailerUrl, setTrailerUrl] = useState(initialProject?.trailerUrl ?? "");
  const tagValue = initialProject?.tags.join(", ") ?? "";
  const memberValue =
    initialProject?.members
      .map((member) => `${member.name}|${member.role}`)
      .join("\n") ?? "";
  const linkValue =
    initialProject?.links
      .map((link) => `${link.type}|${link.label}|${link.href}`)
      .join("\n") ?? "";

  return (
    <form action={formAction} className="grid gap-6 rounded-lg border border-border bg-surface p-6">
      {initialProject ? <input name="id" type="hidden" value={initialProject.id} /> : null}
      {initialProject ? <input name="updatedAt" type="hidden" value={initialProject.updatedAt} /> : null}
      {state.message ? (
        <p className="rounded-md border border-border bg-background p-3 text-sm text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.title} htmlFor="project-title" label={uiCopy.projectForm.projectTitleLabel} required>
          <Input id="project-title" name="title" required defaultValue={initialProject?.title ?? ""} />
        </FormField>
        <FormField error={state.fieldErrors?.slug} htmlFor="project-slug" label={uiCopy.projectForm.projectSlugLabel} required>
          <Input id="project-slug" name="slug" required defaultValue={initialProject?.slug ?? ""} />
        </FormField>
      </div>

      <FormField error={state.fieldErrors?.summary} htmlFor="project-summary" label={uiCopy.projectForm.projectSummaryLabel} required>
        <Textarea id="project-summary" name="summary" required defaultValue={initialProject?.summary ?? ""} />
      </FormField>
      <FormField error={state.fieldErrors?.description} htmlFor="project-description" label={uiCopy.projectForm.projectDescriptionLabel} required>
        <Textarea id="project-description" name="description" required defaultValue={initialProject?.description ?? ""} />
      </FormField>

      <FormField
        description={uiCopy.projectForm.projectTrailerUrlDescription}
        error={state.fieldErrors?.trailerUrl}
        htmlFor="project-trailer-url"
        label={uiCopy.projectForm.projectTrailerUrlLabel}
      >
        <Input
          aria-describedby={`project-trailer-url-description${state.fieldErrors?.trailerUrl ? " project-trailer-url-error" : ""}`}
          aria-invalid={Boolean(state.fieldErrors?.trailerUrl)}
          id="project-trailer-url"
          maxLength={2048}
          name="trailerUrl"
          onChange={(event) => setTrailerUrl(event.target.value)}
          placeholder={uiCopy.projectForm.trailerUrlPlaceholder}
          type="url"
          value={trailerUrl}
        />
      </FormField>
      {parseProjectTrailerUrl(trailerUrl) ? (
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium">{uiCopy.projectForm.description}</p>
          <ProjectTrailer url={trailerUrl} title={initialProject?.title ?? uiCopy.projectForm.title} poster={initialProject?.thumbnailUrl} />
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <FormField error={state.fieldErrors?.status} htmlFor="project-status" label={uiCopy.projectForm.projectStatusLabel}>
          <Select id="project-status" name="status" defaultValue={initialProject?.status ?? "planning"}>
            <option value="planning">{uiCopy.projectForm.option}</option>
            <option value="developing">{uiCopy.projectForm.option2}</option>
            <option value="released">{uiCopy.projectForm.option3}</option>
            <option value="archived">{uiCopy.projectForm.option4}</option>
          </Select>
        </FormField>
        <FormField error={state.fieldErrors?.publicationStatus} htmlFor="project-publication-status" label={uiCopy.projectForm.projectPublicationStatusLabel}>
          <Select
            id="project-publication-status"
            name="publicationStatus"
            defaultValue={initialProject?.publicationStatus ?? "draft"}
          >
            <option value="draft">{uiCopy.projectForm.option5}</option>
            <option value="published">{uiCopy.projectForm.option6}</option>
            <option value="archived">{uiCopy.projectForm.option7}</option>
          </Select>
        </FormField>
        <FormField error={state.fieldErrors?.sortOrder} htmlFor="project-sort-order" label={uiCopy.projectForm.projectSortOrderLabel}>
          <Input
            id="project-sort-order"
            min={0}
            name="sortOrder"
            type="number"
            defaultValue={initialProject?.sortOrder ?? 0}
          />
        </FormField>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField error={state.fieldErrors?.startedAt} htmlFor="project-started-at" label={uiCopy.projectForm.projectStartedAtLabel}>
          <Input id="project-started-at" name="startedAt" type="date" defaultValue={dateValue(initialProject?.startedAt)} />
        </FormField>
        <FormField error={state.fieldErrors?.releasedAt} htmlFor="project-released-at" label={uiCopy.projectForm.projectReleasedAtLabel}>
          <Input id="project-released-at" name="releasedAt" type="date" defaultValue={dateValue(initialProject?.releasedAt)} />
        </FormField>
      </div>

      <div className="flex items-center gap-3">
        <Checkbox id="project-featured" name="featured" defaultChecked={initialProject?.featured ?? false} />
        <label className="text-sm font-medium" htmlFor="project-featured">
          {uiCopy.projectForm.label}
        </label>
      </div>

      <FormField error={state.fieldErrors?.tags} htmlFor="project-tags" label={uiCopy.projectForm.projectTagsLabel} description={uiCopy.projectForm.projectTagsDescription}>
        <Textarea id="project-tags" name="tags" defaultValue={tagValue} />
      </FormField>
      <FormField error={state.fieldErrors?.members} htmlFor="project-members" label={uiCopy.projectForm.projectMembersLabel} description={uiCopy.projectForm.projectMembersDescription}>
        <Textarea id="project-members" name="members" defaultValue={memberValue} />
      </FormField>
      <FormField error={state.fieldErrors?.links} htmlFor="project-links" label={uiCopy.projectForm.projectLinksLabel} description={uiCopy.projectForm.projectLinksDescription}>
        <Textarea id="project-links" name="links" defaultValue={linkValue} />
      </FormField>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <ProjectSubmitButton label={mode === "create" ? uiCopy.projectForm.label2 : uiCopy.projectForm.label3} />
        <p className="text-sm leading-6 text-neutral-500">
          {uiCopy.projectForm.description2}
        </p>
      </div>
    </form>
  );
}

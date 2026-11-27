"use client";

import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function ProjectThumbnailSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button aria-disabled={pending} disabled={pending} type="submit">
      {pending ? uiCopy.projectThumbnailSubmitButton.text : uiCopy.projectThumbnailSubmitButton.text2}
    </Button>
  );
}

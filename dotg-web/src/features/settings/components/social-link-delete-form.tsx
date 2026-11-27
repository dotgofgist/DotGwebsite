"use client";

import { settingsCopy as uiCopy } from "../../../content/copy/settings.ts";
import { formatCopy } from "../../../content/copy/format.ts";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteSocialLinkAction } from "../actions";

type SocialLinkDeleteFormProps = {
  id: string;
  label: string;
};

export function SocialLinkDeleteForm({ id, label }: SocialLinkDeleteFormProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <form action={deleteSocialLinkAction} className="space-y-2">
      <input name="id" type="hidden" value={id} />
      {confirming ? (
        <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
          <p className="font-semibold">{label}{uiCopy.socialLinkDeleteForm.description}</p>
          <p className="text-neutral-500">{uiCopy.socialLinkDeleteForm.description2}</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => setConfirming(false)} type="button" variant="secondary">
              {uiCopy.socialLinkDeleteForm.button}
            </Button>
            <Button aria-label={formatCopy(uiCopy.socialLinkDeleteForm.ariaLabel, { label: label })} type="submit" variant="danger">
              {uiCopy.socialLinkDeleteForm.button2}
            </Button>
          </div>
        </div>
      ) : (
        <Button onClick={() => setConfirming(true)} type="button" variant="danger">
          {uiCopy.socialLinkDeleteForm.button3}
        </Button>
      )}
    </form>
  );
}

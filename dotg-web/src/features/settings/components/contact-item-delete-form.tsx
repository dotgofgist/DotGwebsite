"use client";

import { settingsCopy as uiCopy } from "../../../content/copy/settings.ts";
import { formatCopy } from "../../../content/copy/format.ts";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteContactItemAction } from "../actions";

type ContactItemDeleteFormProps = {
  id: string;
  label: string;
};

export function ContactItemDeleteForm({ id, label }: ContactItemDeleteFormProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <form action={deleteContactItemAction} className="space-y-2">
      <input name="id" type="hidden" value={id} />
      {confirming ? (
        <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
          <p className="font-semibold">{label}{uiCopy.contactItemDeleteForm.description}</p>
          <p className="text-neutral-500">{uiCopy.contactItemDeleteForm.description2}</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => setConfirming(false)} type="button" variant="secondary">
              {uiCopy.contactItemDeleteForm.button}
            </Button>
            <Button aria-label={formatCopy(uiCopy.contactItemDeleteForm.ariaLabel, { label: label })} type="submit" variant="danger">
              {uiCopy.contactItemDeleteForm.button2}
            </Button>
          </div>
        </div>
      ) : (
        <Button onClick={() => setConfirming(true)} type="button" variant="danger">
          {uiCopy.contactItemDeleteForm.button3}
        </Button>
      )}
    </form>
  );
}

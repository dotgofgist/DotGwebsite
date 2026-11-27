"use client";

import { sharedCopy as uiCopy } from "../../content/copy/shared.ts";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type ConfirmDialogProps = {
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm?: () => void;
};

export function ConfirmDialog({
  triggerLabel,
  title,
  description,
  confirmLabel = uiCopy.confirmDialog.text,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <Button
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        size="sm"
        type="button"
        variant="danger"
      >
        {triggerLabel}
      </Button>
      {open ? (
        <div className="rounded-md border border-border bg-background p-3">
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-1 text-xs leading-5 text-neutral-400">
            {description}
          </p>
          {!onConfirm ? (
            <p className="mt-2 text-xs leading-5 text-neutral-500">
              {uiCopy.confirmDialog.description}
            </p>
          ) : null}
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => setOpen(false)} size="sm" type="button" variant="secondary">
              {uiCopy.confirmDialog.button}
            </Button>
            <Button
              disabled={!onConfirm}
              onClick={onConfirm}
              size="sm"
              type="button"
              variant="danger"
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

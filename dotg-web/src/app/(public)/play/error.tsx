"use client";

import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";

export default function PlayError({ reset }: { reset: () => void }) {
  return <section className="mx-auto max-w-xl px-6 py-16"><h1 className="mb-4 text-2xl font-bold">{uiCopy.playError.heading}</h1><p className="mb-6">{uiCopy.playError.description}</p><button onClick={reset} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">{uiCopy.playError.button}</button></section>;
}

"use client";

import { publicPagesCopy as uiCopy } from "../../../content/copy/public-pages.ts";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

type ProjectsErrorProps = {
  reset: () => void;
};

export default function ProjectsError({ reset }: ProjectsErrorProps) {
  return (
    <Container className="space-y-6 py-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-semibold text-primary">{uiCopy.projectsError.description}</p>
        <h1 className="text-3xl font-semibold tracking-normal">
          {uiCopy.projectsError.heading}
        </h1>
        <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
          {uiCopy.projectsError.description2}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className={buttonClasses()} onClick={reset} type="button">
          {uiCopy.projectsError.button}
        </button>
        <Link className={buttonClasses({ variant: "secondary" })} href="/">
          {uiCopy.projectsError.link}
        </Link>
      </div>
    </Container>
  );
}

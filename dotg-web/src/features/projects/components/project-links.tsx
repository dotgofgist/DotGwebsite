import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";
import { buttonClasses } from "@/components/ui/button";
import type { ProjectLink, ProjectLinkType } from "../types";

const linkTypeLabels: Record<ProjectLinkType, string> = {
  github: "GitHub",
  website: uiCopy.projectLinks.linkTypeLabelsWebsite,
  download: uiCopy.projectLinks.linkTypeLabelsDownload,
  youtube: "YouTube",
  steam: "Steam",
  itchio: "itch.io",
};

type ProjectLinksProps = {
  links: ProjectLink[];
};

function isConfiguredLink(link: ProjectLink): boolean {
  return link.href.trim().length > 0 && link.href !== "#";
}

export function ProjectLinks({ links }: ProjectLinksProps) {
  const configuredLinks = links.filter(
    (link) => link.type !== "download" && isConfiguredLink(link),
  );

  if (configuredLinks.length === 0) {
    return (
      <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-300">
        {uiCopy.projectLinks.description}
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {configuredLinks.map((link) => (
        <li key={`${link.type}-${link.href}`}>
          <a
            className={buttonClasses({ variant: "secondary" })}
            href={link.href}
            rel="noreferrer noopener"
            target="_blank"
          >
            {link.label || linkTypeLabels[link.type]}{uiCopy.projectLinks.a}
          </a>
        </li>
      ))}
    </ul>
  );
}

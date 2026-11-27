import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import Image from "next/image";
import type { AdminProject } from "../types";

type ProjectThumbnailPreviewProps = {
  project: AdminProject;
};

export function ProjectThumbnailPreview({ project }: ProjectThumbnailPreviewProps) {
  if (project.thumbnailUrl) {
    return (
      <div className="aspect-video overflow-hidden rounded-md border border-border bg-background">
        <Image
          alt={formatCopy(uiCopy.projectThumbnailPreview.alt, { projectTitle: project.title })}
          className="h-full w-full object-cover"
          height={360}
          sizes="(max-width: 768px) 100vw, 560px"
          src={project.thumbnailUrl}
          width={640}
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-video items-center justify-center rounded-md border border-border bg-background text-sm text-neutral-500">
      {uiCopy.projectThumbnailPreview.div}
    </div>
  );
}

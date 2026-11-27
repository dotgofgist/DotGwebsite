import { projectsCopy as uiCopy } from "../../../content/copy/projects.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import type { MemberProfile } from "@/features/profiles/types";
import type { Project } from "../types";
import { parseProjectTrailerUrl } from "../trailer";
import { ProjectDownload } from "./project-download";
import { ProjectLinks } from "./project-links";
import { ProjectStatusBadge } from "./project-status-badge";
import { ProjectTrailer } from "./project-trailer";

type ProjectDetailProps = {
  project: Project;
  profiles: MemberProfile[];
};

function formatDate(value: string): string | undefined {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
  }).format(date);
}

function ProjectHeroImage({ project }: Pick<ProjectDetailProps, "project">) {
  if (project.thumbnailUrl) {
    return (
      <Image
        alt={formatCopy(uiCopy.projectDetail.alt, { projectTitle: project.title })}
        className="h-full w-full rounded-md object-cover"
        height={720}
        priority
        src={project.thumbnailUrl}
        width={1280}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full min-h-72 items-center justify-center rounded-md border border-border bg-surface"
    >
      <span className="text-6xl font-semibold text-primary">
        {project.title.charAt(0)}
      </span>
    </div>
  );
}

export function ProjectDetail({ project, profiles }: ProjectDetailProps) {
  const startedAt = project.startedAt ? formatDate(project.startedAt) : undefined;
  const releasedAt = project.releasedAt
    ? formatDate(project.releasedAt)
    : undefined;

  return (
    <article>
      <section className="border-b border-border bg-background py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <ProjectStatusBadge status={project.status} />
              {project.featured ? <Badge tone="primary">{uiCopy.projectDetail.badge}</Badge> : null}
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-neutral-600 dark:text-neutral-300">
                {project.summary}
              </p>
            </div>
            {project.tags.length > 0 ? (
              <ul className="flex flex-wrap gap-2" aria-label={uiCopy.projectDetail.ariaLabel}>
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ProjectDownload links={project.links} status={project.status} />
              <Link
                className={buttonClasses({ variant: "secondary", size: "lg" })}
                href="/projects"
              >
                {uiCopy.projectDetail.link}
              </Link>
            </div>
          </div>
          <div className="aspect-video overflow-hidden rounded-lg">
            <ProjectHeroImage project={project} />
          </div>
        </Container>
      </section>

      <Container className="grid gap-8 py-14 lg:grid-cols-[1fr_0.45fr]">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-normal">
              {uiCopy.projectDetail.heading}
            </h2>
            <p className="whitespace-pre-line text-sm leading-7 text-neutral-600 dark:text-neutral-300">
              {project.description}
            </p>
          </section>

          {project.trailerUrl && parseProjectTrailerUrl(project.trailerUrl) ? (
            <section aria-labelledby="project-trailer-heading" className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-normal" id="project-trailer-heading">
                {uiCopy.projectDetail.heading2}
              </h2>
              <ProjectTrailer url={project.trailerUrl} title={project.title} poster={project.thumbnailUrl} />
            </section>
          ) : null}

          {project.members.length > 0 ? (
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-normal">
                {uiCopy.projectDetail.heading3}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.members.map((member) => {
                  const matches = profiles.filter(
                    (profile) => profile.isPublished && profile.name === member.name,
                  );
                  const profile = matches.length === 1 ? matches[0] : undefined;
                  const content = (
                    <>
                      <p className="font-semibold">{member.name}</p>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                        {member.role}
                      </p>
                    </>
                  );

                  return (
                    <li key={`${member.name}-${member.role}`}>
                      {profile ? (
                        <Link
                          className="block h-full rounded-lg border border-border bg-surface p-4 transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          href={`/profiles/${profile.slug}`}
                        >
                          {content}
                        </Link>
                      ) : (
                        <div className="h-full rounded-lg border border-border bg-surface p-4">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-5">
          <Card>
            <CardContent className="space-y-4 p-5">
              <h2 className="text-xl font-semibold tracking-normal">
                {uiCopy.projectDetail.heading4}
              </h2>
              <dl className="space-y-3 text-sm">
                {startedAt ? (
                  <div>
                    <dt className="text-neutral-500">{uiCopy.projectDetail.dt}</dt>
                    <dd className="mt-1 font-medium">{startedAt}</dd>
                  </div>
                ) : null}
                {releasedAt ? (
                  <div>
                    <dt className="text-neutral-500">{uiCopy.projectDetail.dt2}</dt>
                    <dd className="mt-1 font-medium">{releasedAt}</dd>
                  </div>
                ) : null}
                {!startedAt && !releasedAt ? (
                  <div>
                    <dt className="text-neutral-500">{uiCopy.projectDetail.dt3}</dt>
                    <dd className="mt-1 font-medium">{uiCopy.projectDetail.dd}</dd>
                  </div>
                ) : null}
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-5">
              <h2 className="text-xl font-semibold tracking-normal">
                {uiCopy.projectDetail.heading5}
              </h2>
              <ProjectLinks links={project.links} />
            </CardContent>
          </Card>
        </aside>
      </Container>
    </article>
  );
}

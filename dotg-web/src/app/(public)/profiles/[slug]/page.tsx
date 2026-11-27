import { publicPagesCopy as uiCopy } from "../../../../content/copy/public-pages.ts";
import { formatCopy } from "../../../../content/copy/format.ts";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { getProfileBySlug } from "@/features/profiles/queries";
import { ProjectStatusBadge } from "@/features/projects/components/project-status-badge";
import { getProjectsByMemberName } from "@/features/projects/queries";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await getProfileBySlug(slug);

  if (!profile) notFound();

  const projects = await getProjectsByMemberName(profile.name);

  return (
    <Container className="py-16">
      <article className="mx-auto max-w-4xl space-y-12">
        <div className="grid gap-10 md:grid-cols-[320px_1fr]">
          <div className="aspect-square overflow-hidden rounded-xl border border-border bg-surface">
            {profile.imageUrl ? (
              <Image
                src={profile.imageUrl}
                alt={formatCopy(uiCopy.profilesSlugPage.alt, { profileName: profile.name })}
                width={640}
                height={640}
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full items-center justify-center text-8xl font-bold text-primary">
                {profile.name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">{profile.position}</p>
            <h1 className="mt-2 text-4xl font-bold">{profile.name}</h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              {profile.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
            </div>
            <p className="mt-8 whitespace-pre-wrap leading-8">{profile.details}</p>
            <div className="mt-8 flex gap-4">
              {profile.githubUrl && <Link href={profile.githubUrl}>{uiCopy.profilesSlugPage.link}</Link>}
              {profile.websiteUrl && <Link href={profile.websiteUrl}>{uiCopy.profilesSlugPage.link2}</Link>}
            </div>
          </div>
        </div>

        <section aria-labelledby="profile-projects-heading" className="space-y-5">
          <h2 className="text-2xl font-semibold" id="profile-projects-heading">
            {uiCopy.profilesSlugPage.projectsHeading}
          </h2>
          {projects.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link
                    className="group block h-full space-y-3 rounded-lg border border-border bg-surface p-5 transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    href={`/projects/${project.slug}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold group-hover:text-primary">
                        {project.title}
                      </h3>
                      <ProjectStatusBadge status={project.status} />
                    </div>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                      {project.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-neutral-500">{uiCopy.profilesSlugPage.projectsEmpty}</p>
          )}
        </section>
      </article>
    </Container>
  );
}

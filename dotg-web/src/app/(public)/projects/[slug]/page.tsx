import { publicPagesCopy as uiCopy } from "../../../../content/copy/public-pages.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCanonicalUrl, getSiteMetadataBase } from "@/config/site-url";
import { getProfiles } from "@/features/profiles/queries";
import { ProjectDetail } from "@/features/projects/components/project-detail";
import { getProjectBySlug } from "@/features/projects/queries";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: uiCopy.projectsSlugPage.title,
      description: uiCopy.projectsSlugPage.description,
    };
  }

  return {
    metadataBase: getSiteMetadataBase(),
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: getCanonicalUrl(`/projects/${project.slug}`),
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: getCanonicalUrl(`/projects/${project.slug}`),
      type: "article",
      images: project.thumbnailUrl ? [project.thumbnailUrl] : ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: project.thumbnailUrl ? [project.thumbnailUrl] : ["/opengraph-image"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const profiles = project.members.length > 0 ? await getProfiles() : [];

  return <ProjectDetail project={project} profiles={profiles} />;
}

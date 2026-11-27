import { adminPagesCopy as uiCopy } from "../../../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { getAdminSocialLinkById } from "@/features/settings/admin-queries";
import { SocialLinkDeleteForm } from "@/features/settings/components/social-link-delete-form";
import { SocialLinkForm } from "@/features/settings/components/social-link-form";

type EditSocialLinkPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: uiCopy.settingsSocialLinksIdEditPage.metadataTitle,
};

export default async function EditSocialLinkPage({
  params,
}: EditSocialLinkPageProps) {
  const { id } = await params;
  const socialLink = await getAdminSocialLinkById(id);

  if (!socialLink) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.settingsSocialLinksIdEditPage.title}
        description={uiCopy.settingsSocialLinksIdEditPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/settings">
            {uiCopy.settingsSocialLinksIdEditPage.link}
          </Link>
        }
      />
      <SocialLinkForm initialSocialLink={socialLink} mode="edit" />
      <SocialLinkDeleteForm id={socialLink.id} label={socialLink.label} />
    </div>
  );
}

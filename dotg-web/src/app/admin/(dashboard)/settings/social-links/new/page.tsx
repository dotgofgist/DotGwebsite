import { adminPagesCopy as uiCopy } from "../../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { SocialLinkForm } from "@/features/settings/components/social-link-form";

export const metadata: Metadata = {
  title: uiCopy.settingsSocialLinksNewPage.metadataTitle,
};

export default function NewSocialLinkPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.settingsSocialLinksNewPage.title}
        description={uiCopy.settingsSocialLinksNewPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/settings">
            {uiCopy.settingsSocialLinksNewPage.link}
          </Link>
        }
      />
      <SocialLinkForm mode="create" />
    </div>
  );
}

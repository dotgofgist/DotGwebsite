import { adminPagesCopy as uiCopy } from "../../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { ContactItemForm } from "@/features/settings/components/contact-item-form";

export const metadata: Metadata = {
  title: uiCopy.settingsContactsNewPage.metadataTitle,
};

export default function NewContactItemPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.settingsContactsNewPage.title}
        description={uiCopy.settingsContactsNewPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/settings">
            {uiCopy.settingsContactsNewPage.link}
          </Link>
        }
      />
      <ContactItemForm mode="create" />
    </div>
  );
}

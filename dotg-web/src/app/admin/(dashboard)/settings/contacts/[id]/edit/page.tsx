import { adminPagesCopy as uiCopy } from "../../../../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { getAdminContactItemById } from "@/features/settings/admin-queries";
import { ContactItemDeleteForm } from "@/features/settings/components/contact-item-delete-form";
import { ContactItemForm } from "@/features/settings/components/contact-item-form";

type EditContactItemPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: uiCopy.settingsContactsIdEditPage.metadataTitle,
};

export default async function EditContactItemPage({
  params,
}: EditContactItemPageProps) {
  const { id } = await params;
  const contactItem = await getAdminContactItemById(id);

  if (!contactItem) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.settingsContactsIdEditPage.title}
        description={uiCopy.settingsContactsIdEditPage.description}
        action={
          <Link className={buttonClasses({ variant: "secondary" })} href="/admin/settings">
            {uiCopy.settingsContactsIdEditPage.link}
          </Link>
        }
      />
      <ContactItemForm initialContactItem={contactItem} mode="edit" />
      <ContactItemDeleteForm id={contactItem.id} label={contactItem.label} />
    </div>
  );
}

import { adminPagesCopy as uiCopy } from "../../../../content/copy/admin-pages.ts";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/shared/admin-page-header";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import {
  getAdminSiteSettings,
  getAllAdminContactItems,
  getAllAdminSocialLinks,
} from "@/features/settings/admin-queries";
import { ContactItemList } from "@/features/settings/components/contact-item-list";
import { SiteHeroImageForm } from "@/features/settings/components/site-hero-image-form";
import { SiteLogoForm } from "@/features/settings/components/site-logo-form";
import { SiteSettingsForm } from "@/features/settings/components/site-settings-form";
import { SocialLinkList } from "@/features/settings/components/social-link-list";
import type { AdminSiteSettings } from "@/features/settings/types";

type AdminSettingsPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = {
  title: uiCopy.settingsPage.metadataTitle,
};

function fallbackAdminSiteSettings(): AdminSiteSettings {
  const timestamp = new Date(0).toISOString();

  return {
    id: 1,
    name: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    shortDescription: siteConfig.shortDescription,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function statusMessage(params: Record<string, string | string[] | undefined>) {
  if (params.saved === "settings") return uiCopy.settingsPage.text;
  if (params.image === "logo") return uiCopy.settingsPage.text2;
  if (params.image === "hero") return uiCopy.settingsPage.text3;
  if (params.image === "logo-removed") return uiCopy.settingsPage.text4;
  if (params.image === "hero-removed") return uiCopy.settingsPage.text5;
  if (params.deleted === "contact") return uiCopy.settingsPage.text6;
  if (params.deleted === "social") return uiCopy.settingsPage.text7;
  if (params.error) return uiCopy.settingsPage.text8;

  return null;
}

export default async function AdminSettingsPage({
  searchParams,
}: AdminSettingsPageProps) {
  const params = (await searchParams) ?? {};
  const [siteSettings, contactItems, socialLinks] = await Promise.all([
    getAdminSiteSettings(),
    getAllAdminContactItems(),
    getAllAdminSocialLinks(),
  ]);
  const settings = siteSettings ?? fallbackAdminSiteSettings();
  const message = statusMessage(params);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={uiCopy.settingsPage.title}
        description={uiCopy.settingsPage.description}
      />
      {message ? (
        <p className="rounded-md border border-border bg-surface p-3 text-sm leading-6">
          {message}
        </p>
      ) : null}
      {!siteSettings ? (
        <p className="rounded-md border border-border bg-surface p-3 text-sm leading-6 text-neutral-500">
          {uiCopy.settingsPage.description2}
        </p>
      ) : null}
      <SiteSettingsForm initialSettings={settings} />
      <div className="grid gap-6 lg:grid-cols-2">
        <SiteLogoForm settings={settings} />
        <SiteHeroImageForm settings={settings} />
      </div>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-normal">{uiCopy.settingsPage.heading}</h2>
            <p className="mt-1 text-sm text-neutral-500">
              {uiCopy.settingsPage.description3}
            </p>
          </div>
          <Link className={buttonClasses()} href="/admin/settings/contacts/new">
            {uiCopy.settingsPage.link}
          </Link>
        </div>
        <ContactItemList contactItems={contactItems} />
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-normal">{uiCopy.settingsPage.heading2}</h2>
            <p className="mt-1 text-sm text-neutral-500">
              {uiCopy.settingsPage.description4}
            </p>
          </div>
          <Link className={buttonClasses()} href="/admin/settings/social-links/new">
            {uiCopy.settingsPage.link2}
          </Link>
        </div>
        <SocialLinkList socialLinks={socialLinks} />
      </section>
    </div>
  );
}

import { configCopy as uiCopy } from "../content/copy/config.ts";
export const siteConfig = {
  name: uiCopy.site.siteConfigName,
  title: uiCopy.site.siteConfigTitle,
  description: uiCopy.site.siteConfigDescription,
  shortDescription:
    uiCopy.site.siteConfigShortDescription,
} as const;

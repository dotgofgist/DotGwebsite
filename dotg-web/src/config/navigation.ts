import { configCopy as uiCopy } from "../content/copy/config.ts";
export type NavigationItem = {
  label: string;
  href: string;
};

export const publicNavigation: readonly NavigationItem[] = [
  { label: uiCopy.navigation.publicNavigation1Label, href: "/" },
  { label: uiCopy.navigation.publicNavigation2Label, href: "/about" },
  { label: uiCopy.navigation.publicNavigation3Label, href: "/projects" },
  { label: uiCopy.navigation.publicNavigation4Label, href: "/profiles" },
  { label: uiCopy.navigation.publicNavigation5Label, href: "/recruitment" },
  { label: uiCopy.navigation.publicNavigation6Label, href: "/notices" },
  { label: uiCopy.navigation.publicNavigation7Label, href: "/contact" },
  { label: uiCopy.navigation.publicNavigation8Label, href: "/downloads" },
  { label: uiCopy.navigation.publicNavigation9Label, href: "/play" },
] as const;

export const adminNavigation: readonly NavigationItem[] = [
  { label: uiCopy.navigation.adminNavigation1Label, href: "/admin" },
  { label: uiCopy.navigation.adminNavigation2Label, href: "/admin/projects" },
  { label: uiCopy.navigation.adminNavigation3Label, href: "/admin/profiles" },
  { label: uiCopy.navigation.adminNavigation4Label, href: "/admin/notices" },
  { label: uiCopy.navigation.adminNavigation5Label, href: "/admin/recruitment" },
  { label: uiCopy.navigation.adminNavigation6Label, href: "/admin/settings" },
  { label: uiCopy.navigation.adminNavigation7Label, href: "/admin/downloads" },
] as const;

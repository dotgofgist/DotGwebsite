import { configCopy as uiCopy } from "../content/copy/config.ts";
export type SocialLink = {
  name: string;
  label: string;
  href: string;
  description?: string;
};

export const socialLinks: SocialLink[] = [
  {
    name: uiCopy.social.socialLinks1Name,
    label: uiCopy.social.socialLinks1Label,
    href: "#",
    description: uiCopy.social.socialLinks1Description,
  },
  {
    name: uiCopy.social.socialLinks2Name,
    label: uiCopy.social.socialLinks2Label,
    href: "#",
    description: uiCopy.social.socialLinks2Description,
  },
  {
    name: uiCopy.social.socialLinks3Name,
    label: uiCopy.social.socialLinks3Label,
    href: "#",
    description: uiCopy.social.socialLinks3Description,
  },
  {
    name: uiCopy.social.socialLinks4Name,
    label: uiCopy.social.socialLinks4Label,
    href: "#",
    description: uiCopy.social.socialLinks4Description,
  },
];

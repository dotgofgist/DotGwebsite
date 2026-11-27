import { configCopy as uiCopy } from "../content/copy/config.ts";
export type ContactItem = {
  label: string;
  value: string;
  href?: string;
  description?: string;
};

export const contactItems: ContactItem[] = [
  {
    label: uiCopy.contact.contactItems1Label,
    value: uiCopy.contact.contactItems1Value,
    description: uiCopy.contact.contactItems1Description,
  },
  {
    label: uiCopy.contact.contactItems2Label,
    value: uiCopy.contact.contactItems2Value,
    description: uiCopy.contact.contactItems2Description,
  },
];

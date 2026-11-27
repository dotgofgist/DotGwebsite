import { demoCopy as uiCopy } from "../../content/copy/demo.ts";
import type { Notice } from "./types";

export const notices: Notice[] = [
  {
    id: "website-operation-guide",
    slug: "website-operation-guide",
    title: uiCopy.notices.notices1Title,
    summary: uiCopy.notices.notices1Summary,
    content:
      uiCopy.notices.notices1Content,
    pinned: true,
    publishedAt: "2026-07-01",
    updatedAt: "2026-07-08",
  },
  {
    id: "project-registration-guide",
    slug: "project-registration-guide",
    title: uiCopy.notices.notices2Title,
    summary: uiCopy.notices.notices2Summary,
    content:
      uiCopy.notices.notices2Content,
    pinned: false,
    publishedAt: "2026-06-24",
  },
  {
    id: "recruitment-notice-guide",
    slug: "recruitment-notice-guide",
    title: uiCopy.notices.notices3Title,
    summary: uiCopy.notices.notices3Summary,
    content:
      uiCopy.notices.notices3Content,
    pinned: false,
    publishedAt: "2026-06-17",
  },
  {
    id: "activity-record-update",
    slug: "activity-record-update",
    title: uiCopy.notices.notices4Title,
    summary: uiCopy.notices.notices4Summary,
    content:
      uiCopy.notices.notices4Content,
    pinned: false,
    publishedAt: "2026-06-10",
  },
];

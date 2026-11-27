import { demoCopy as uiCopy } from "../../content/copy/demo.ts";
import type { Project } from "./types";
import { legacyGames } from "./legacy-games";

export const projects: Project[] = [
  ...legacyGames,
  {
    id: "project-aurora",
    slug: "project-aurora",
    title: uiCopy.projects.projects2Title,
    summary: uiCopy.projects.projects2Summary,
    description:
      uiCopy.projects.projects2Description,
    status: "developing",
    tags: [uiCopy.projects.projects2Tags1, uiCopy.projects.projects2Tags2, uiCopy.projects.projects2Tags3, uiCopy.projects.projects2Tags4],
    featured: true,
    members: [
      { name: uiCopy.projects.projects2Members1Name, role: uiCopy.projects.projects2Members1Role },
      { name: uiCopy.projects.projects2Members2Name, role: uiCopy.projects.projects2Members2Role },
      { name: uiCopy.projects.projects2Members3Name, role: uiCopy.projects.projects2Members3Role },
    ],
    links: [],
    startedAt: "2026-03-01",
    createdAt: "2026-02-20",
  },
  {
    id: "signal-lost",
    slug: "signal-lost",
    title: uiCopy.projects.projects3Title,
    summary: uiCopy.projects.projects3Summary,
    description:
      uiCopy.projects.projects3Description,
    status: "planning",
    tags: [uiCopy.projects.projects3Tags1, uiCopy.projects.projects3Tags2, uiCopy.projects.projects3Tags3],
    featured: true,
    members: [
      { name: uiCopy.projects.projects3Members1Name, role: uiCopy.projects.projects3Members1Role },
      { name: uiCopy.projects.projects3Members2Name, role: uiCopy.projects.projects3Members2Role },
    ],
    links: [],
    createdAt: "2026-04-05",
  },
  {
    id: "project-forge",
    slug: "project-forge",
    title: uiCopy.projects.projects4Title,
    summary: uiCopy.projects.projects4Summary,
    description:
      uiCopy.projects.projects4Description,
    status: "released",
    tags: [uiCopy.projects.projects4Tags1, uiCopy.projects.projects4Tags2, uiCopy.projects.projects4Tags3, uiCopy.projects.projects4Tags4],
    featured: false,
    members: [
      { name: uiCopy.projects.projects4Members1Name, role: uiCopy.projects.projects4Members1Role },
      { name: uiCopy.projects.projects4Members2Name, role: uiCopy.projects.projects4Members2Role },
      { name: uiCopy.projects.projects4Members3Name, role: uiCopy.projects.projects4Members3Role },
      { name: uiCopy.projects.projects4Members4Name, role: uiCopy.projects.projects4Members4Role },
    ],
    links: [],
    startedAt: "2026-01-15",
    releasedAt: "2026-05-20",
    createdAt: "2026-01-10",
  },
];

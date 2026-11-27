import { demoCopy as uiCopy } from "../../content/copy/demo.ts";
import type { Recruitment } from "./types";

export const recruitment: Recruitment = {
  id: "current-recruitment",
  title: uiCopy.recruitment.recruitmentTitle,
  summary:
    uiCopy.recruitment.recruitmentSummary,
  status: "upcoming",
  target: [
    uiCopy.recruitment.recruitmentTarget1,
    uiCopy.recruitment.recruitmentTarget2,
    uiCopy.recruitment.recruitmentTarget3,
  ],
  qualifications: [
    uiCopy.recruitment.recruitmentQualifications1,
    uiCopy.recruitment.recruitmentQualifications2,
    uiCopy.recruitment.recruitmentQualifications3,
  ],
  activities: [
    uiCopy.recruitment.recruitmentActivities1,
    uiCopy.recruitment.recruitmentActivities2,
    uiCopy.recruitment.recruitmentActivities3,
    uiCopy.recruitment.recruitmentActivities4,
  ],
  schedule: {},
  process: [
    {
      title: uiCopy.recruitment.recruitmentProcess1Title,
      description: uiCopy.recruitment.recruitmentProcess1Description,
    },
    {
      title: uiCopy.recruitment.recruitmentProcess2Title,
      description: uiCopy.recruitment.recruitmentProcess2Description,
    },
    {
      title: uiCopy.recruitment.recruitmentProcess3Title,
      description: uiCopy.recruitment.recruitmentProcess3Description,
    },
    {
      title: uiCopy.recruitment.recruitmentProcess4Title,
      description: uiCopy.recruitment.recruitmentProcess4Description,
    },
  ],
  applicationLabel: uiCopy.recruitment.recruitmentApplicationLabel,
  updatedAt: "2026-07-01",
};

// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const profilesCopy = {
  // src/features/profiles/actions.ts
  actions: {
    message: "이미 사용 중인 slug입니다.",
    message2: "프로필을 추가하지 못했습니다.",
    message3: "저장하지 못했습니다. 새로고침 후 다시 시도해 주세요.",
  },
  // src/features/profiles/components/profile-card.tsx
  profileCard: {
    alt: "{profileName} 프로필",
  },
  // src/features/profiles/components/profile-form.tsx
  profileForm: {
    profileNameLabel: "이름",
    profileSlugLabel: "Slug",
    profilePositionLabel: "역할 / 포지션",
    profileOrderLabel: "정렬 순서",
    profileSummaryLabel: "짧은 소개",
    profileDetailsLabel: "상세 소개",
    profileSkillsLabel: "기술 (쉼표 구분)",
    profileImageLabel: "이미지 URL",
    profileGithubLabel: "GitHub URL",
    profileWebsiteLabel: "웹사이트 URL",
    label: " 공개 프로필",
    text: "프로필 추가",
    text2: "프로필 저장",
  },
  // src/features/profiles/validation.ts
  validation: {
    idError: "Invalid profile id.",
    updatedAtError: "Refresh before saving again.",
    slugError: "Use lowercase letters, numbers, and hyphens.",
    nameError: "Name must be 1-80 characters.",
    positionError: "Position must be 1-80 characters.",
    summaryError: "Summary must be 1-240 characters.",
    detailsError: "Details must be 1-5000 characters.",
    urlsError: "Links must use http or https.",
    sortOrderError: "Use a non-negative number.",
    stateMessage: "프로필 입력을 확인해 주세요.",
  },
} as const;

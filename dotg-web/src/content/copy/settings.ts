// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const settingsCopy = {
  // src/features/settings/actions.ts
  actions: {
    message: "Could not save site settings.",
    message2: "Another admin saved site settings first. Refresh and try again.",
    message3: "Could not create contact item.",
    message4: "Contact item id is missing.",
    message5: "Could not save contact item.",
    message6: "Could not create social link.",
    message7: "Social link id is missing.",
    message8: "Could not save social link.",
  },
  // src/features/settings/admin-queries.ts
  adminQueries: {
    error: "사이트 설정을 불러오지 못했습니다.",
    error2: "연락처 목록을 불러오지 못했습니다.",
    error3: "연락처를 불러오지 못했습니다.",
    error4: "SNS 링크 목록을 불러오지 못했습니다.",
    error5: "SNS 링크를 불러오지 못했습니다.",
  },
  // src/features/settings/components/contact-item-delete-form.tsx
  contactItemDeleteForm: {
    description: " 연락처를 영구 삭제합니다.",
    description2: "공개에서만 숨기려면 비활성화를 사용하세요.",
    button: "취소",
    ariaLabel: "{label} 연락처 영구 삭제",
    button2: "삭제",
    button3: "삭제",
  },
  // src/features/settings/components/contact-item-form.tsx
  contactItemForm: {
    contactLabelLabel: "연락처 라벨",
    contactValueLabel: "표시 값",
    contactHrefLabel: "링크",
    contactHrefDescription: "http, https, mailto 주소만 사용할 수 있습니다.",
    contactDescriptionLabel: "설명",
    contactSortOrderLabel: "정렬 순서",
    label: "공개 연락처로 표시",
    label2: "연락처 생성",
    label3: "연락처 저장",
  },
  // src/features/settings/components/contact-item-list.tsx
  contactItemList: {
    heading: "등록된 연락처가 없습니다",
    description: "새 연락처를 추가해 주세요.",
    text: "활성",
    text2: "비활성",
    label: "정렬 ",
    link: "수정",
  },
  // src/features/settings/components/settings-submit-button.tsx
  settingsSubmitButton: {
    text: "Saving...",
  },
  // src/features/settings/components/site-hero-image-form.tsx
  siteHeroImageForm: {
    heading: "Hero 이미지",
    description: "JPEG, PNG, WebP 이미지를 8MB 이하로 업로드할 수 있습니다.",
    siteHeroImageLabel: "Hero 이미지 파일",
    label: "Hero 이미지 저장",
    description2: "Hero 이미지를 제거할까요?",
    description3: "메인 Hero에는 기본 배경 fallback이 표시됩니다.",
    button: "취소",
    ariaLabel: "Hero 이미지 제거",
    button2: "제거",
    button3: "Hero 이미지 제거",
  },
  // src/features/settings/components/site-hero-image-preview.tsx
  siteHeroImagePreview: {
    div: "등록된 Hero 이미지가 없습니다. 공개 메인에는 기본 배경이 표시됩니다.",
  },
  // src/features/settings/components/site-image-submit-button.tsx
  siteImageSubmitButton: {
    text: "업로드 중",
  },
  // src/features/settings/components/site-logo-form.tsx
  siteLogoForm: {
    heading: "사이트 로고",
    description: "JPEG, PNG, WebP 이미지를 2MB 이하로 업로드할 수 있습니다.",
    siteLogoImageLabel: "로고 이미지 파일",
    label: "로고 이미지 저장",
    description2: "사이트 로고를 제거할까요?",
    description3: "Header에는 텍스트 로고 fallback이 표시됩니다.",
    button: "취소",
    ariaLabel: "사이트 로고 제거",
    button2: "제거",
    button3: "로고 제거",
  },
  // src/features/settings/components/site-logo-preview.tsx
  siteLogoPreview: {
    div: "등록된 로고 이미지가 없습니다. 공개 Header에는 텍스트 로고가 표시됩니다.",
  },
  // src/features/settings/components/site-settings-form.tsx
  siteSettingsForm: {
    heading: "사이트 기본 정보",
    siteNameLabel: "사이트 이름",
    siteTitleLabel: "사이트 제목",
    siteDescriptionLabel: "사이트 설명",
    siteShortDescriptionLabel: "짧은 소개",
    label: "사이트 설정 저장",
    description: "저장 시 singleton row `id=1`에 upsert됩니다.",
  },
  // src/features/settings/components/social-link-delete-form.tsx
  socialLinkDeleteForm: {
    description: " SNS 링크를 영구 삭제합니다.",
    description2: "공개에서만 숨기려면 비활성화를 사용하세요.",
    button: "취소",
    ariaLabel: "{label} SNS 링크 영구 삭제",
    button2: "삭제",
    button3: "삭제",
  },
  // src/features/settings/components/social-link-form.tsx
  socialLinkForm: {
    socialPlatformLabel: "플랫폼",
    socialPlatformDescription: "예: github, instagram, youtube",
    socialLabelLabel: "표시 라벨",
    socialUrlLabel: "URL",
    socialUrlDescription: "활성 SNS 링크에는 http 또는 https URL이 필요합니다.",
    socialDescriptionLabel: "설명",
    socialSortOrderLabel: "정렬 순서",
    label: "공개 SNS 링크로 표시",
    label2: "SNS 링크 생성",
    label3: "SNS 링크 저장",
  },
  // src/features/settings/components/social-link-list.tsx
  socialLinkList: {
    heading: "등록된 SNS 링크가 없습니다",
    description: "새 SNS 링크를 추가해 주세요.",
    text: "활성",
    text2: "비활성",
    label: "정렬 ",
    label2: "URL 없음",
    link: "수정",
  },
  // src/features/settings/image-actions.ts
  imageActions: {
    logoFieldName: "Site logo",
    heroFieldName: "Hero",
    message: "Could not load site image state.",
    message2: "Could not upload the {optionsFieldName} image.",
    message3: "Image save failed and the uploaded object could not be cleaned up automatically.",
    message4: "Could not save the {optionsFieldName} image.",
    message5: "The site image changed while you were editing. Please retry.",
  },
  // src/features/settings/public-queries.ts
  publicQueries: {
    error: "사이트 설정을 불러오지 못했습니다.",
    error2: "연락처를 불러오지 못했습니다.",
    error3: "SNS 링크를 불러오지 못했습니다.",
  },
  // src/features/settings/validation.ts
  validation: {
    updatedAtError: "Refresh site settings before saving again.",
    nameError: "사이트 이름은 1~80자의 일반 텍스트로 입력해 주세요.",
    titleError: "사이트 제목은 1~120자의 일반 텍스트로 입력해 주세요.",
    descriptionError: "사이트 설명은 1~1000자의 일반 텍스트로 입력해 주세요.",
    shortDescriptionError: "짧은 소개는 1~300자의 일반 텍스트로 입력해 주세요.",
    stateMessage: "사이트 설정 입력값을 확인해 주세요.",
    labelError: "연락처 id가 올바르지 않습니다.",
    labelError2: "라벨은 1~80자의 일반 텍스트로 입력해 주세요.",
    valueError: "표시 값은 1~160자의 일반 텍스트로 입력해 주세요.",
    hrefError: "링크는 http, https, mailto 주소만 사용할 수 있습니다.",
    descriptionError2: "설명은 300자 이하의 일반 텍스트로 입력해 주세요.",
    sortOrderError: "정렬 순서는 0 이상의 숫자여야 합니다.",
    stateMessage2: "연락처 입력값을 확인해 주세요.",
    platformError: "SNS 링크 id가 올바르지 않습니다.",
    platformError2: "플랫폼은 영문 소문자, 숫자, 하이픈으로 입력해 주세요.",
    labelError3: "표시 라벨은 1~80자의 일반 텍스트로 입력해 주세요.",
    urlError: "SNS URL은 http 또는 https 주소만 사용할 수 있습니다.",
    urlError2: "활성 SNS 링크에는 URL이 필요합니다.",
    descriptionError3: "설명은 300자 이하의 일반 텍스트로 입력해 주세요.",
    sortOrderError2: "정렬 순서는 0 이상의 숫자여야 합니다.",
    stateMessage3: "SNS 링크 입력값을 확인해 주세요.",
  },
} as const;

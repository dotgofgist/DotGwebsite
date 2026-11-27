// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const sharedCopy = {
  // src/components/shared/admin-placeholder-notice.tsx
  adminPlaceholderNotice: {
    div: "현재 관리자 화면은 UI 시안 단계입니다. 입력하거나 수정한 내용은 아직 저장되지 않습니다.",
  },
  // src/components/shared/confirm-dialog.tsx
  confirmDialog: {
    text: "삭제 확인",
    description: "삭제 기능은 데이터베이스 연결 후 활성화됩니다.",
    button: "취소",
  },
  // src/components/shared/contact-card.tsx
  contactCard: {
    heading: "현재 등록된 연락처가 없습니다",
    description: "확인된 연락 수단이 생기면 이 페이지에 표시됩니다.",
    text: " 새 탭에서 열기",
  },
  // src/components/shared/social-banner.tsx
  socialBanner: {
    description: "SNS",
    heading: "활동 소식을 모아 보는 곳",
    description2: "공개된 SNS 채널을 통해 프로젝트 기록과 동아리 소식을 확인할 수 있습니다.",
    a: " 새 탭에서 열기",
  },
  // src/lib/supabase/storage-validation.ts
  storageValidation: {
    text: "{fieldName} image must be {mb}MB or smaller.",
    text2: "{fieldName} image must be at least {constraintsMinWidth}px wide.",
    text3: "{fieldName} image must be at least {constraintsMinHeight}px tall.",
    text4: "{fieldName} image must be {constraintsMaxWidth}px wide or smaller.",
    text5: "{fieldName} image must be {constraintsMaxHeight}px tall or smaller.",
    text6: "{fieldName} image has too many pixels.",
    message: "Select an image to upload.",
    message2: "Empty files cannot be uploaded.",
    message3: "Only JPEG, PNG, or WebP images can be uploaded.",
    message4: "The image file type is invalid.",
    message5: "The image dimensions could not be verified.",
  },
  // src/lib/utils/date.ts
  date: {
    text: "{start}부터",
    text2: "{end}까지",
  },
} as const;

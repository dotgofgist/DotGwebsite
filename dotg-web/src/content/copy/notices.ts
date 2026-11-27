// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const noticesCopy = {
  // src/features/notices/actions.ts
  actions: {
    message: "이미 사용 중인 slug입니다.",
    message2: "공지사항을 생성하지 못했습니다.",
    fieldErrorsSlug: "이미 사용 중인 slug입니다.",
    message3: "공지사항 id가 없습니다.",
    message4: "공지사항을 불러오지 못했습니다.",
    message5: "공지사항을 찾을 수 없습니다.",
    message6: "이미 사용 중인 slug입니다.",
    message7: "공지사항을 저장하지 못했습니다.",
    fieldErrorsSlug2: "이미 사용 중인 slug입니다.",
    message8: "Another admin saved this notice first. Refresh and try again.",
  },
  // src/features/notices/admin-queries.ts
  adminQueries: {
    error: "관리자 공지사항 목록을 불러오지 못했습니다.",
    error2: "관리자 공지사항 상세를 불러오지 못했습니다.",
  },
  // src/features/notices/components/notice-delete-form.tsx
  noticeDeleteForm: {
    button: "삭제",
    description: " 삭제",
    description2: "삭제하면 공지사항이 영구적으로 제거됩니다. 보관 상태와 다르게 공개/관리 목록에서 모두 사라집니다.",
    button2: "취소",
    button3: "삭제 확인",
  },
  // src/features/notices/components/notice-detail.tsx
  noticeDetail: {
    time: "발행 ",
    time2: "수정 ",
    link: "공지사항 목록으로 돌아가기",
  },
  // src/features/notices/components/notice-empty-state.tsx
  noticeEmptyState: {
    heading: "등록된 공지사항이 없습니다.",
    description: "새로운 안내가 등록되면 이곳에 표시됩니다.",
  },
  // src/features/notices/components/notice-form.tsx
  noticeForm: {
    noticeTitleLabel: "공지 제목",
    noticeSlugLabel: "slug",
    noticeSummaryLabel: "요약",
    noticeContentDescription: "plain text로 입력합니다. 빈 줄은 문단 구분으로 사용됩니다.",
    noticeContentLabel: "본문",
    noticePublicationStatusLabel: "공개 상태",
    option: "초안",
    option2: "공개",
    option3: "보관",
    label: "고정 공지로 표시",
    label2: "공지사항 생성",
    label3: "공지사항 저장",
    description: "저장 시 관리자 권한과 Supabase RLS가 다시 검증됩니다.",
  },
  // src/features/notices/components/notice-item.tsx
  noticeItem: {
    link: " 읽기",
  },
  // src/features/notices/components/notice-pinned-badge.tsx
  noticePinnedBadge: {
    badge: "고정",
  },
  // src/features/notices/components/notice-submit-button.tsx
  noticeSubmitButton: {
    text: "Saving...",
  },
  // src/features/notices/components/notice-table.tsx
  noticeTable: {
    publicationLabelsDraft: "초안",
    publicationLabelsPublished: "공개",
    publicationLabelsArchived: "보관",
    title: "등록된 공지사항이 없습니다",
    description: "새 공지사항을 생성하면 이 목록에서 관리할 수 있습니다.",
    column: "공지",
    column2: "공개 상태",
    column3: "발행일",
    column4: "수정일",
    column5: "고정",
    column6: "관리",
    text: "일반",
    link: "수정",
    link2: "공개 보기",
    label: "공개 안 됨",
  },
  // src/features/notices/validation.ts
  validation: {
    slugError: "Invalid notice id.",
    updatedAtError: "Refresh this notice before saving again.",
    titleError: "Title must be 1-150 characters.",
    slugError2: "Slug must use lowercase letters, numbers, and single hyphens.",
    summaryError: "Summary must be 1-300 characters.",
    contentError: "Content must be 1-10000 characters.",
    publicationStatusError: "Choose a valid publication status.",
    stateMessage: "Check the notice form fields.",
  },
} as const;

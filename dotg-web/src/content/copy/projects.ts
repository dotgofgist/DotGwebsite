// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const projectsCopy = {
  // src/features/projects/actions.ts
  actions: {
    message: "프로젝트 멤버 저장 중 문제가 발생했습니다.",
    message2: "프로젝트 링크 저장 중 문제가 발생했습니다.",
    message3: "프로젝트 멤버 저장 중 문제가 발생했습니다.",
    message4: "프로젝트 링크 저장 중 문제가 발생했습니다.",
    message5: "이미 사용 중인 slug입니다.",
    message6: "프로젝트를 생성하지 못했습니다.",
    fieldErrorsSlug: "이미 사용 중인 slug입니다.",
    message7: "프로젝트 id가 없습니다.",
    message8: "프로젝트를 불러오지 못했습니다.",
    message9: "프로젝트를 찾을 수 없습니다.",
    message10: "이미 사용 중인 slug입니다.",
    message11: "프로젝트를 저장하지 못했습니다.",
    fieldErrorsSlug2: "이미 사용 중인 slug입니다.",
    message12: "Another admin saved this project first. Refresh and try again.",
  },
  // src/features/projects/admin-queries.ts
  adminQueries: {
    error: "관리자 프로젝트 목록을 불러오지 못했습니다.",
    error2: "관리자 프로젝트 상세를 불러오지 못했습니다.",
  },
  // src/features/projects/components/project-card.tsx
  projectCard: {
    alt: "{projectTitle} 대표 이미지",
    ariaLabel: "프로젝트 태그",
    link: " 상세 보기",
  },
  // src/features/projects/components/project-delete-form.tsx
  projectDeleteForm: {
    button: "삭제",
    description: " 삭제",
    description2: "삭제하면 프로젝트와 멤버, 링크가 함께 제거됩니다. 이 작업은 되돌릴 수 없습니다.",
    button2: "취소",
    button3: "삭제 확인",
  },
  // src/features/projects/components/project-detail.tsx
  projectDetail: {
    alt: "{projectTitle} 대표 이미지",
    badge: "대표 프로젝트",
    ariaLabel: "프로젝트 태그",
    link: "프로젝트 목록으로 돌아가기",
    heading: "프로젝트 소개",
    heading2: "트레일러",
    heading3: "참여 구성원",
    heading4: "프로젝트 기간",
    dt: "시작",
    dt2: "공개",
    dt3: "일정",
    dd: "정리 중",
    heading5: "관련 링크",
  },
  // src/features/projects/components/project-download.tsx
  projectDownload: {
    text: "다운로드",
    label: " (새 탭에서 열기)",
    button: "다운로드",
    text2: "다운로드 파일을 준비 중입니다",
    text3: "출시되지 않은 게임입니다",
  },
  // src/features/projects/components/project-empty-state.tsx
  projectEmptyState: {
    heading: "등록된 프로젝트가 없습니다.",
    description: "새로운 프로젝트가 준비되면 이곳에 소개됩니다.",
  },
  // src/features/projects/components/project-form.tsx
  projectForm: {
    projectTitleLabel: "프로젝트 이름",
    projectSlugLabel: "slug",
    projectSummaryLabel: "요약",
    projectDescriptionLabel: "상세 설명",
    projectTrailerUrlDescription: "YouTube 링크 또는 HTTPS MP4·WebM 영상 주소를 입력하세요. 비워 두고 저장하면 트레일러가 표시되지 않습니다.",
    projectTrailerUrlLabel: "트레일러 영상 URL (선택)",
    trailerUrlPlaceholder: "https://www.youtube.com/watch?v=…",
    description: "트레일러 미리보기",
    title: "프로젝트",
    projectStatusLabel: "개발 상태",
    option: "기획 중",
    option2: "개발 중",
    option3: "공개됨",
    option4: "보관",
    projectPublicationStatusLabel: "공개 상태",
    option5: "초안",
    option6: "공개",
    option7: "보관",
    projectSortOrderLabel: "정렬 순서",
    projectStartedAtLabel: "시작일",
    projectReleasedAtLabel: "공개일",
    label: "대표 프로젝트로 표시",
    projectTagsLabel: "태그",
    projectTagsDescription: "쉼표로 구분해 입력",
    projectMembersLabel: "참여 구성원",
    projectMembersDescription: "한 줄에 이름|역할 형식으로 입력",
    projectLinksLabel: "외부 링크",
    projectLinksDescription: "한 줄에 type|label|https://url 형식으로 입력",
    label2: "프로젝트 생성",
    label3: "프로젝트 저장",
    description2: "저장 시 관리자 권한과 Supabase RLS가 다시 검증됩니다.",
  },
  // src/features/projects/components/project-links.tsx
  projectLinks: {
    linkTypeLabelsWebsite: "웹사이트",
    linkTypeLabelsDownload: "다운로드",
    description: "아직 연결된 외부 링크가 없습니다.",
    a: " 새 탭에서 열기",
  },
  // src/features/projects/components/project-status-badge.tsx
  projectStatusBadge: {
    statusLabelsPlanning: "기획 중",
    statusLabelsDeveloping: "개발 중",
    statusLabelsReleased: "공개됨",
    statusLabelsArchived: "보관",
  },
  // src/features/projects/components/project-submit-button.tsx
  projectSubmitButton: {
    text: "Saving...",
  },
  // src/features/projects/components/project-table.tsx
  projectTable: {
    publicationLabelsDraft: "초안",
    publicationLabelsPublished: "공개",
    publicationLabelsArchived: "보관",
    title: "등록된 프로젝트가 없습니다",
    description: "새 프로젝트를 생성하면 이 목록에서 관리할 수 있습니다.",
    column: "프로젝트",
    column2: "개발 상태",
    column3: "공개 상태",
    column4: "태그",
    column5: "수정일",
    column6: "관리",
    description2: "대표 프로젝트",
    link: "수정",
    link2: "공개 보기",
    label: "공개 안 됨",
  },
  // src/features/projects/components/project-thumbnail-form.tsx
  projectThumbnailForm: {
    heading: "대표 이미지",
    description: "JPEG, PNG, WebP 이미지를 5MB 이하로 업로드할 수 있습니다.",
    projectThumbnailImageLabel: "대표 이미지 파일",
    description2: " 대표 이미지를 제거할까요?",
    description3: "DB 경로를 비우고 기존 Storage object 삭제를 시도합니다.",
    button: "취소",
    ariaLabel: "{projectTitle} 대표 이미지 제거",
    button2: "제거",
    button3: "대표 이미지 제거",
  },
  // src/features/projects/components/project-thumbnail-preview.tsx
  projectThumbnailPreview: {
    alt: "{projectTitle} 대표 이미지",
    div: "대표 이미지가 등록되지 않았습니다.",
  },
  // src/features/projects/components/project-thumbnail-submit-button.tsx
  projectThumbnailSubmitButton: {
    text: "업로드 중",
    text2: "대표 이미지 저장",
  },
  // src/features/projects/components/project-trailer.tsx
  projectTrailer: {
    title: "{title} 트레일러",
    ariaLabel: "{title} 트레일러",
    a: "트레일러 새 탭에서 보기",
  },
  // src/features/projects/image-actions.ts
  imageActions: {
    fieldName: "Project thumbnail",
    message: "Invalid project id.",
    message2: "Could not load project image state.",
    message3: "Project not found.",
    message4: "Could not upload the project image.",
    message5: "Image save failed and the uploaded object could not be cleaned up automatically.",
    message6: "Could not save the project image.",
    message7: "The project image changed while you were editing. Please retry.",
  },
  // src/features/projects/legacy-games.ts
  legacyGames: {
    links1Label: "Windows v{gameVersion} 다운로드",
  },
  // src/features/projects/queries.ts
  queries: {
    error: "공개 프로젝트 목록을 불러오지 못했습니다.",
    error2: "공개 프로젝트 상세를 불러오지 못했습니다.",
  },
  // src/features/projects/validation.ts
  validation: {
    slugError: "Invalid project id.",
    updatedAtError: "Refresh this project before saving again.",
    titleError: "Title must be 1-120 characters.",
    slugError2: "Slug must use lowercase letters, numbers, and single hyphens.",
    summaryError: "Summary must be 1-300 characters.",
    descriptionError: "Description must be 1-5000 characters.",
    statusError: "Choose a valid project status.",
    trailerUrlError: "YouTube 영상 링크 또는 HTTPS로 시작하는 MP4·WebM 영상 주소를 입력해 주세요.",
    publicationStatusError: "Choose a valid publication status.",
    sortOrderError: "Sort order must be a non-negative integer.",
    startedAtError: "Use YYYY-MM-DD.",
    releasedAtError: "Use YYYY-MM-DD.",
    releasedAtError2: "Release date cannot be earlier than start date.",
    tagsError: "Each tag must be 30 characters or shorter.",
    membersError: "Enter members as name|role, one per line.",
    linksError: "Enter links as type|label|https://url, one per line.",
    stateMessage: "Check the project form fields.",
  },
} as const;

// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const recruitmentCopy = {
  // src/features/recruitment/actions.ts
  actions: {
    stateMessage: "모집 일정 또는 현재 모집 상태를 확인해 주세요.",
    stateMessage2: "모집 정보를 저장하지 못했습니다.",
    message: "모집 정보 id가 없습니다.",
  },
  // src/features/recruitment/admin-mappers.ts
  adminMappers: {
    contactLabel: "문의",
  },
  // src/features/recruitment/admin-queries.ts
  adminQueries: {
    error: "관리자 모집 정보를 불러오지 못했습니다.",
    error2: "관리자 모집 정보를 불러오지 못했습니다.",
    error3: "현재 모집 정보를 불러오지 못했습니다.",
  },
  // src/features/recruitment/components/application-button.tsx
  applicationButton: {
    ariaLabel: "{recruitmentApplicationLabel} 외부 지원 페이지 새 탭에서 열기",
    description: "외부 지원 페이지가 새 탭에서 열립니다.",
    description2: "현재 사용할 수 있는 지원 링크가 없습니다. 모집 일정과 지원 방법이 확정되면 이곳에 안내됩니다.",
  },
  // src/features/recruitment/components/current-recruitment-form.tsx
  currentRecruitmentForm: {
    button: "보관됨",
    ariaLabel: "{recruitmentTitle} 현재 모집 지정 해제",
    button2: "현재 해제",
    ariaLabel2: "{recruitmentTitle} 현재 모집으로 지정",
    button3: "현재 지정",
    ariaLabel3: "{recruitmentTitle} 보관 상태로 전환",
    button4: "보관",
  },
  // src/features/recruitment/components/recruitment-admin-list.tsx
  recruitmentAdminList: {
    heading: "모집 정보가 없습니다",
    description: "새 모집 정보를 만들어 공개 준비를 시작할 수 있습니다.",
    badge: "현재 모집",
    dt: "기간",
    text: "일정 미정",
    dt2: "지원 링크",
    text2: "있음",
    text3: "없음",
    dt3: "절차",
    dd: "개",
    dt4: "수정일",
    link: "수정",
  },
  // src/features/recruitment/components/recruitment-contact.tsx
  recruitmentContact: {
    heading: "모집 문의",
    text: " 새 탭에서 열기",
    heading2: "더 확인할 곳",
    description: "모집 문의 채널이 확정되기 전까지는 연락처와 공지사항 페이지에서 최신 안내를 확인해 주세요.",
    link: "연락처 보기",
    link2: "공지사항 보기",
  },
  // src/features/recruitment/components/recruitment-form.tsx
  recruitmentForm: {
    description: "현재 모집 여부: ",
    text: "현재 모집으로 지정됨",
    text2: "현재 모집 아님",
    recruitmentTitleLabel: "모집 제목",
    applicationLabelLabel: "지원 버튼 라벨",
    applicationLabelDefaultValue: "지원하기",
    recruitmentSummaryLabel: "요약",
    recruitmentStatusLabel: "모집 상태",
    option: "모집 예정",
    option2: "모집 중",
    option3: "모집 마감",
    option4: "상시 모집",
    recruitmentPublicationStatusLabel: "공개 상태",
    option5: "초안",
    option6: "공개",
    option7: "보관",
    startsAtLabel: "모집 시작일",
    endsAtLabel: "모집 종료일",
    applicationUrlLabel: "지원 URL",
    applicationUrlDescription: "실제 외부 지원 URL이 확정된 경우에만 http 또는 https 주소로 입력합니다.",
    targetLabel: "모집 대상",
    targetDescription: "한 줄에 하나씩 입력",
    qualificationsLabel: "지원 자격",
    qualificationsDescription: "한 줄에 하나씩 입력",
    activitiesLabel: "주요 활동",
    activitiesDescription: "한 줄에 하나씩 입력",
    processLabel: "모집 절차",
    processDescription: "한 줄에 제목|설명 형식으로 입력합니다.",
    contactLabelLabel: "문의 라벨",
    contactValueLabel: "문의 값",
    contactHrefLabel: "문의 URL",
    label: "모집 정보 생성",
    label2: "모집 정보 저장",
    description2: "저장 시 관리자 권한과 Supabase RLS가 다시 검증됩니다.",
  },
  // src/features/recruitment/components/recruitment-guide.tsx
  recruitmentGuide: {
    guideSections1Title: "모집 대상",
    guideSections2Title: "지원 자격",
    guideSections3Title: "주요 활동",
  },
  // src/features/recruitment/components/recruitment-process.tsx
  recruitmentProcess: {
    description: "지원 절차",
    heading: "안내된 절차에 따라 지원을 준비합니다",
    description2: "실제 모집 방식이 확정되면 각 단계의 세부 안내가 함께 업데이트됩니다.",
    description3: ". 단계",
  },
  // src/features/recruitment/components/recruitment-schedule.tsx
  recruitmentSchedule: {
    heading: "모집 일정",
    description: "정확한 모집 일정은 추후 공지사항을 통해 안내합니다.",
  },
  // src/features/recruitment/components/recruitment-status-badge.tsx
  recruitmentStatusBadge: {
    publicationLabelsDraft: "초안",
    publicationLabelsPublished: "공개",
    publicationLabelsArchived: "보관",
  },
  // src/features/recruitment/components/recruitment-status.tsx
  recruitmentStatus: {
    statusLabelsUpcoming: "모집 예정",
    statusLabelsOpen: "모집 중",
    statusLabelsClosed: "모집 마감",
    statusLabelsAlways: "상시 모집",
    statusDescriptionsUpcoming: "현재 모집 일정을 준비하고 있습니다.",
    statusDescriptionsOpen: "현재 지원을 받고 있습니다.",
    statusDescriptionsClosed: "현재 모집이 마감되었습니다.",
    statusDescriptionsAlways: "정해진 기간 없이 지원 안내를 확인할 수 있습니다.",
  },
  // src/features/recruitment/components/recruitment-submit-button.tsx
  recruitmentSubmitButton: {
    text: "Saving...",
  },
  // src/features/recruitment/queries.ts
  queries: {
    error: "모집 정보를 불러오지 못했습니다.",
  },
  // src/features/recruitment/validation.ts
  validation: {
    titleError: "모집 정보 id가 올바르지 않습니다.",
    titleError2: "제목은 1~150자의 일반 텍스트로 입력해 주세요.",
    summaryError: "요약은 1~500자의 일반 텍스트로 입력해 주세요.",
    statusError: "모집 상태를 확인해 주세요.",
    publicationStatusError: "공개 상태를 확인해 주세요.",
    targetError: "모집 대상은 한 줄에 하나씩, 1개 이상 입력해 주세요.",
    qualificationsError: "지원 자격은 한 줄에 하나씩, 1개 이상 입력해 주세요.",
    activitiesError: "주요 활동은 한 줄에 하나씩, 1개 이상 입력해 주세요.",
    startsAtError: "시작일은 YYYY-MM-DD 형식이어야 합니다.",
    endsAtError: "종료일은 YYYY-MM-DD 형식이어야 합니다.",
    endsAtError2: "종료일은 시작일보다 빠를 수 없습니다.",
    applicationLabelError: "지원 버튼 라벨은 1~80자로 입력해 주세요.",
    applicationUrlError: "지원 URL은 http 또는 https 주소만 사용할 수 있습니다.",
    processError: "절차는 한 줄에 제목|설명 형식으로 입력해 주세요.",
    contactLabelError: "문의 라벨은 80자 이하로 입력해 주세요.",
    contactValueError: "문의 값은 160자 이하로 입력해 주세요.",
    contactHrefError: "문의 링크는 표시 값과 함께 http 또는 https 주소로 입력해 주세요.",
    stateMessage: "입력한 모집 정보를 확인해 주세요.",
  },
} as const;

// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const adminPagesCopy = {
  // src/app/admin/(dashboard)/layout.tsx
  layout: {
    a: "관리자 본문 바로가기",
  },
  // src/app/admin/(dashboard)/notices/new/page.tsx
  noticesNewPage: {
    metadataTitle: "새 공지사항",
    description: "새 공지사항은 기본적으로 초안 상태로 저장됩니다.",
    title: "새 공지사항",
  },
  // src/app/admin/(dashboard)/notices/page.tsx
  noticesPage: {
    metadataTitle: "공지사항 관리",
    link: "새 공지사항",
    description: "공지사항 목록과 저장 기능은 Supabase 데이터와 연결됩니다.",
    title: "공지사항 관리",
  },
  // src/app/admin/(dashboard)/notices/[id]/edit/page.tsx
  noticesIdEditPage: {
    metadataTitle: "공지사항 수정",
    description: "\"{noticeTitle}\" 공지사항을 수정합니다.",
    title: "공지사항 수정",
  },
  // src/app/admin/(dashboard)/page.tsx
  page: {
    metadataTitle: "관리자 대시보드",
    title: "관리자 대시보드",
    description: "공개 사이트 콘텐츠 현황과 주요 관리 페이지를 확인합니다.",
    title2: "최근 프로젝트",
    title3: "최근 공지사항",
    link: "새 프로젝트",
    link2: "새 공지사항",
    link3: "사이트 설정",
  },
  // src/app/admin/(dashboard)/profiles/new/page.tsx
  profilesNewPage: {
    heading: "프로필 추가",
  },
  // src/app/admin/(dashboard)/profiles/page.tsx
  profilesPage: {
    heading: "프로필 관리",
    description: "구성원 프로필을 추가하고 수정하거나 삭제합니다.",
    link: "프로필 추가",
    text: "공개",
    text2: "비공개",
  },
  // src/app/admin/(dashboard)/profiles/[id]/edit/page.tsx
  profilesIdEditPage: {
    heading: " 프로필 편집",
    button: "프로필 삭제",
  },
  // src/app/admin/(dashboard)/projects/new/page.tsx
  projectsNewPage: {
    metadataTitle: "새 프로젝트",
    description: "새 프로젝트는 기본적으로 초안 상태로 저장됩니다.",
    title: "새 프로젝트",
  },
  // src/app/admin/(dashboard)/projects/page.tsx
  projectsPage: {
    metadataTitle: "프로젝트 관리",
    link: "새 프로젝트",
    description: "프로젝트 목록과 저장 기능은 Supabase 데이터와 연결됩니다.",
    title: "프로젝트 관리",
  },
  // src/app/admin/(dashboard)/projects/[id]/edit/page.tsx
  projectsIdEditPage: {
    metadataTitle: "프로젝트 수정",
    description: "\"{projectTitle}\" 프로젝트를 수정합니다.",
    title: "프로젝트 수정",
  },
  // src/app/admin/(dashboard)/recruitment/new/page.tsx
  recruitmentNewPage: {
    metadataTitle: "새 모집 정보",
    title: "새 모집 정보",
    description: "새 모집은 기본적으로 초안이며 현재 모집으로 자동 지정되지 않습니다.",
    link: "목록으로",
  },
  // src/app/admin/(dashboard)/recruitment/page.tsx
  recruitmentPage: {
    metadataTitle: "모집 관리",
    text: "모집 정보를 생성했습니다.",
    text2: "모집 정보를 저장했습니다.",
    text3: "현재 모집을 지정했습니다.",
    text4: "현재 모집 지정을 해제했습니다.",
    text5: "모집 정보를 보관했습니다.",
    text6: "보관 상태의 모집은 현재 모집으로 지정할 수 없습니다.",
    text7: "요청을 처리하지 못했습니다. 다시 시도해 주세요.",
    title: "모집 관리",
    description: "모집 이력을 만들고 현재 공개할 모집 정보를 지정합니다.",
    link: "공개 모집 보기",
    link2: "새 모집 정보",
    heading: "현재 모집",
    text8: "일정 미정",
    description2: "현재 지정된 모집 정보가 없습니다.",
    heading2: "모집 정보 목록",
  },
  // src/app/admin/(dashboard)/recruitment/[id]/edit/page.tsx
  recruitmentIdEditPage: {
    metadataTitle: "모집 정보 수정",
    title: "모집 정보 수정",
    description: "모집 본문과 절차를 함께 저장합니다.",
    link: "목록으로",
  },
  // src/app/admin/(dashboard)/settings/contacts/new/page.tsx
  settingsContactsNewPage: {
    metadataTitle: "새 연락처",
    title: "새 연락처",
    description: "공개 연락처 페이지에 표시할 연락 수단을 추가합니다.",
    link: "설정으로",
  },
  // src/app/admin/(dashboard)/settings/contacts/[id]/edit/page.tsx
  settingsContactsIdEditPage: {
    metadataTitle: "연락처 수정",
    title: "연락처 수정",
    description: "공개 노출 여부와 정렬 순서를 함께 관리합니다.",
    link: "설정으로",
  },
  // src/app/admin/(dashboard)/settings/page.tsx
  settingsPage: {
    metadataTitle: "사이트 설정",
    text: "사이트 설정을 저장했습니다.",
    text2: "사이트 로고 이미지를 저장했습니다.",
    text3: "Hero 이미지를 저장했습니다.",
    text4: "사이트 로고 이미지를 제거했습니다.",
    text5: "Hero 이미지를 제거했습니다.",
    text6: "연락처를 삭제했습니다.",
    text7: "SNS 링크를 삭제했습니다.",
    text8: "요청을 처리하지 못했습니다. 다시 시도해 주세요.",
    title: "사이트 설정",
    description: "사이트 기본 정보, 로고, Hero 이미지, 연락처, SNS 링크를 관리합니다.",
    description2: "아직 DB 설정 row가 없습니다. 현재 config 값을 초기값으로 표시하며 저장하면 singleton row가 생성됩니다.",
    heading: "연락처",
    description3: "비활성 연락처는 공개 페이지에 표시되지 않습니다.",
    link: "새 연락처",
    heading2: "SNS 링크",
    description4: "활성 상태이며 URL이 있는 SNS만 공개 페이지에 표시됩니다.",
    link2: "새 SNS 링크",
  },
  // src/app/admin/(dashboard)/settings/social-links/new/page.tsx
  settingsSocialLinksNewPage: {
    metadataTitle: "새 SNS 링크",
    title: "새 SNS 링크",
    description: "활성 SNS 링크는 URL이 있어야 공개 페이지에 표시됩니다.",
    link: "설정으로",
  },
  // src/app/admin/(dashboard)/settings/social-links/[id]/edit/page.tsx
  settingsSocialLinksIdEditPage: {
    metadataTitle: "SNS 링크 수정",
    title: "SNS 링크 수정",
    description: "공개 노출 여부와 정렬 순서를 함께 관리합니다.",
    link: "설정으로",
  },
  // src/app/admin/downloads/page.tsx
  downloadsPage: {
    message: "파일 목록을 불러오지 못했습니다.",
    message2: "업로드할 파일을 선택해주세요.",
    message3: "파일 크기는 100MB 이하만 업로드할 수 있습니다.",
    message4: "같은 이름의 파일이 이미 존재합니다. 파일명을 바꾼 뒤 다시 업로드해주세요.",
    message5: "업로드에 실패했습니다: {errorMessage}",
    message6: "업로드가 완료되었습니다.",
    text: "\"{name}\" 파일을 삭제할까요?",
    message7: "삭제에 실패했습니다: {errorMessage}",
    message8: "파일을 삭제했습니다.",
    message9: "다운로드에 실패했습니다: {errorMessage}",
    description: "파일 관리",
    heading: "자료실 관리",
    description2: "공개 자료실에 노출할 파일을 업로드하거나 삭제할 수 있습니다.",
    heading2: "새 파일 업로드",
    text2: "업로드 중...",
    text3: "업로드",
    description3: "최대 파일 크기: 100MB",
    heading3: "업로드된 파일",
    button: "새로고침",
    description4: "파일 목록을 불러오는 중...",
    description5: "업로드된 파일이 없습니다.",
    column: "파일명",
    column2: "크기",
    column3: "업로드 시각",
    column4: "관리",
    button2: "다운로드",
    button3: "삭제",
  },
  // src/app/admin/login/page.tsx
  loginPage: {
    metadataTitle: "관리자 로그인",
    metadataDescription: "DotG 관리자 페이지 로그인",
    description: "DotG Admin",
    title: "관리자 로그인",
    description2: "editor 또는 admin 역할이 있는 계정만 관리자 페이지에 접근할 수 있습니다.",
    description3: "Supabase 인증 환경이 설정되지 않았습니다.",
    link: "공개 사이트로 돌아가기",
  },
  // src/app/admin/unauthorized/page.tsx
  unauthorizedPage: {
    metadataTitle: "관리자 접근 권한 없음",
    description: "DotG Admin",
    title: "관리자 접근 권한이 없습니다",
    description2: "이 계정에는 관리자 페이지 접근 권한이 없습니다. 관리자 프로필 설정을 확인해 주세요.",
    link: "공개 사이트로 이동",
  },
} as const;

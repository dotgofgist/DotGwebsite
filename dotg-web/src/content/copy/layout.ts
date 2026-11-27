// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const layoutCopy = {
  // src/components/layout/admin-header.tsx
  adminHeader: {
    description: "관리자 페이지",
    link: "공개 사이트 보기",
  },
  // src/components/layout/admin-mobile-menu.tsx
  adminMobileMenu: {
    ariaLabel: "관리자 메뉴 닫기",
    ariaLabel2: "관리자 메뉴 열기",
    ariaLabel3: "모바일 관리자 메뉴",
    link: "공개 사이트 보기",
  },
  // src/components/layout/admin-sidebar.tsx
  adminSidebar: {
    link: "DotG Admin",
    description: "콘텐츠 관리 영역",
    ariaLabel: "관리자 메뉴",
    link2: "공개 사이트 보기",
  },
  // src/components/layout/mobile-menu.tsx
  mobileMenu: {
    ariaLabel: "주요 메뉴",
    ariaLabel2: "메뉴 닫기",
    ariaLabel3: "메뉴 열기",
    ariaLabel4: "모바일 주요 메뉴",
  },
  // src/components/layout/public-footer.tsx
  publicFooter: {
    description: ". All rights reserved.",
    ariaLabel: "바닥글 메뉴",
    description2: "빠른 링크",
    description3: "관리",
    link: "관리자 로그인",
  },
  // src/components/layout/public-header.tsx
  publicHeader: {
    ariaLabel: "{siteSettingsName} 홈으로 이동",
    alt: "{siteSettingsName} logo",
  },
} as const;

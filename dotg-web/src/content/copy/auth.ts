// 화면 문구 원본입니다. 값만 편집하세요. 사용법: ./README.md
export const authCopy = {
  // src/features/auth/actions.ts
  actions: {
    authMismatchMessage: "이메일 또는 비밀번호를 확인해 주세요.",
    message: "Supabase 인증 환경이 설정되지 않았습니다.",
    message2: "로그인 처리 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    message3: "관리자 프로필 설정을 확인해 주세요.",
    message4: "이 계정에는 관리자 페이지 접근 권한이 없습니다.",
  },
  // src/features/auth/components/admin-login-form.tsx
  adminLoginForm: {
    adminEmailLabel: "이메일",
    adminPasswordLabel: "비밀번호",
    text: "Supabase 인증 환경이 설정되지 않았습니다.",
    text2: "관리자 계정으로 로그인해 주세요.",
  },
  // src/features/auth/components/login-submit-button.tsx
  loginSubmitButton: {
    text: "Signing in...",
    text2: "Sign in",
  },
  // src/features/auth/components/logout-form.tsx
  logoutForm: {
    button: "로그아웃",
  },
  // src/features/auth/validation.ts
  validation: {
    emailError: "이메일을 입력해 주세요.",
    emailError2: "올바른 이메일 형식을 입력해 주세요.",
    passwordError: "비밀번호를 입력해 주세요.",
    passwordError2: "비밀번호가 너무 깁니다.",
    stateMessage: "입력한 내용을 확인해 주세요.",
  },
} as const;

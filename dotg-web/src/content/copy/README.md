# 화면 문구 편집

**고정 화면 문구는 이 폴더에서 편집합니다.** [전체 문구 테이블](./CATALOG.md)에서 현재 문구를 검색하고, 문구 키를 클릭해 원본 `.ts` 파일의 값을 수정하세요. 페이지와 컴포넌트는 이 파일을 직접 참조합니다.

## 어디를 수정하나요?

| 화면/용도 | 편집 파일 |
| --- | --- |
| 홈의 환영 문구, 활동 카드, 프로젝트/공지/모집 안내 | [home.ts](./home.ts) |
| 동아리 소개, 활동 목표/과정/기록 | [club.ts](./club.ts) |
| 공개 페이지 제목, 검색/공유 정보, 로딩/오류/없는 페이지 | [public-pages.ts](./public-pages.ts) |
| 상단/하단/모바일/관리자 메뉴 안내 | [layout.ts](./layout.ts) |
| 메뉴 항목 이름, 사이트/연락처/SNS 기본값 | [config.ts](./config.ts) |
| 프로젝트, 공지, 동아리원, 모집 화면과 관리 폼 | [projects.ts](./projects.ts), [notices.ts](./notices.ts), [profiles.ts](./profiles.ts), [recruitment.ts](./recruitment.ts) |
| 회원가입/로그인, 계정, 친구, 게임 방 | [game-social.ts](./game-social.ts) |
| 계정/게임 요청의 오류 메시지 | [game-api.ts](./game-api.ts) |
| 관리자 로그인/대시보드/페이지 안내 | [auth.ts](./auth.ts), [admin.ts](./admin.ts), [admin-pages.ts](./admin-pages.ts) |
| 사이트 설정, 연락처/SNS 관리, 이미지 업로드 | [settings.ts](./settings.ts) |
| 공통 안내, 날짜, 이미지 검증 | [shared.ts](./shared.ts) |
| DB를 연결하지 않은 개발 환경의 샘플 문구 | [demo.ts](./demo.ts) |

각 파일은 화면 영역별로 묶여 있습니다. 영역 위의 `// src/...` 주석은 사용하는 코드 위치입니다. 동일한 문구라도 서로 다른 위치에서 독립적으로 바꿀 수 있도록 별도 키를 사용합니다.

## 수정 예시

`home.ts`에서 따옴표 안의 값만 변경합니다.

```ts
heroSection: {
  heading: "지스트 게임창작부",
  heading2: "DotG에 오신 것을 환영합니다",
  link: "프로젝트 보기",
  link2: "모집 안내",
},
```

- 키 이름과 파일 이름은 코드가 참조하므로 문구만 바꿀 때는 유지합니다.
- `\n`은 줄바꿈, `\"`는 문장 안의 큰따옴표입니다. 실제 줄바꿈 표시 방식은 해당 화면을 따릅니다. 기존 `<br />`나 강조 태그는 컴포넌트에 유지됩니다.
- `{projectTitle}`, `{name}` 등의 **치환 항목 이름은 유지**하세요. 문장 안에서 위치를 옮기는 것은 가능합니다. 실행 시 실제 이름·개수·날짜가 들어갑니다.
- 문구는 일반 텍스트입니다. HTML을 넣어도 태그로 실행되지 않습니다.
- 개발 서버 실행 중에는 저장 후 화면에 반영됩니다. 운영 사이트에는 빌드와 배포가 필요합니다.

`dotg-web` 폴더에서 수정 결과를 확인합니다.

```powershell
pnpm copy:catalog
pnpm copy:check
pnpm exec tsc --noEmit
```

`CATALOG.md`는 조회용 자동 생성 문서입니다. 편집 원본은 같은 폴더의 `.ts` 파일이며, 문구 변경을 위한 별도 생성/동기화 단계는 필요하지 않습니다. `copy:catalog`는 조회용 표만 갱신합니다.

## DB에서 관리하는 콘텐츠

실제 등록 데이터는 기존 관리자 화면을 통해 수정합니다. 이 폴더의 고정 문구를 수정해도 DB 콘텐츠는 덮어쓰지 않습니다.

| 내용 | 편집 위치 | 관련 설명 |
| --- | --- | --- |
| 사이트 이름·소개·짧은 소개, 연락처, SNS | `/admin/settings` | [사이트 설정 관리](../../../docs/site-settings-management.md) |
| 프로젝트 제목·설명·참여자·링크 | `/admin/projects` | [프로젝트 관리](../../../docs/project-management.md) |
| 공지 제목·요약·본문 | `/admin/notices` | [공지 관리](../../../docs/notice-management.md) |
| 동아리원 이름·소개·기술 | `/admin/profiles` | [프로필 관리](../../../docs/profile-management.md) |
| 모집 제목·대상·활동·절차·문의 | `/admin/recruitment` | [모집 관리](../../../docs/recruitment-management.md) |
| 플레이어 닉네임·소개·소속 | `/account` | 로그인한 사용자의 계정 설정 |
| 게임 등록/가져오기 원본 | `content/legacy-games.json`, `content/tsb-v0.1.json` | 운영 데이터 반영에는 해당 가져오기 절차가 필요 |

`config.ts`의 사이트/연락처/SNS 문구와 `demo.ts`의 콘텐츠는 로컬 기본값 또는 초기 설정에 사용됩니다. DB가 연결되어 있으면 DB의 등록 데이터가 우선합니다. SQL 함수가 반환하는 오류나 Supabase 등 외부 서비스의 원문 오류, 브라우저 자체 입력 검증 문구는 이 테이블의 관리 대상이 아닙니다.

## 새 문구를 추가할 때

해당 영역 테이블에 문자열을 추가하고 컴포넌트에서 직접 참조합니다. 클라이언트 코드가 모든 문구를 가져오지 않도록 필요한 파일만 import합니다. 문구 파일에는 서버 코드, DB 조회, 비밀 값, JSX를 넣지 않습니다.

동적인 값은 `format.ts`의 `formatCopy`를 사용합니다. `as const`로 유지되는 문자열 타입으로 누락되거나 잘못된 치환 항목을 타입 검사에서 확인합니다. 새로운 테이블 파일을 추가하면 `scripts/copy-catalog.mts`의 `titles`에도 등록하세요.

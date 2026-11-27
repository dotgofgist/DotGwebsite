# Club Feature

동아리 소개, 활동 방식, 구성원 소개와 관련된 공개 콘텐츠를 관리합니다.

## 연혁 패널

소개 페이지(`/about#history`)에서 `components/club-timeline.tsx`를 표시합니다.
기존 활동 기록 영역(`components/club-history.tsx`)은 그대로 유지합니다.
연혁은 `src/content/club-history.ts`의 `clubHistoryEntries` 배열에서 관리합니다.
확인된 실제 기록이 없으면 빈 상태 안내를 표시하며, 예시 이력을 공개하지 않습니다.

아래는 입력 형식 예시입니다. 실제 연도와 활동 내용으로 바꿔 추가하세요.

```ts
export const clubHistoryEntries: readonly ClubHistoryEntry[] = [
  {
    id: "unique-event-id",
    year: 2026,
    month: 3,
    title: "활동 제목",
    description: "활동에 대한 설명",
  },
];
```

- `id`는 기록마다 고유해야 합니다.
- `year`와 `title`은 필수이며 `month`(1~12)와 `description`은 생략할 수 있습니다.
- 최신 연도·월부터 자동 정렬합니다. 월을 모르는 기록은 해당 연도 마지막에 표시하며, 같은 월의 기록은 입력 순서를 유지합니다.
- 설명의 줄바꿈은 화면에도 반영합니다.
- 제목, 안내, 날짜 형식 등 고정 문구는 `src/content/copy/club.ts`에서 편집합니다.
- 코드로 관리하는 콘텐츠이므로 운영 사이트에는 빌드와 배포 후 반영됩니다.

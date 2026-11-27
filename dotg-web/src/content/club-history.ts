import type { ClubHistoryEntry } from "../features/club/history.ts";

// 확인된 실제 연혁을 추가하세요. 작성 예시는 features/club/README.md에 있습니다.
// 화면에서는 연도와 월을 기준으로 최신 기록부터 자동 정렬합니다.
export const clubHistoryEntries: readonly ClubHistoryEntry[] = [
    {
        id: "head-1",
        year: 2023,
        month: 1,
        title: "1대 부장 김재형 등장",
        description: "동아리 설립",
    },
    {
        id: "page-1",
        year: 2023,
        month: 8,
        title: "공식 홈페이지 오픈",
        description: "",
    },
    {
        id: "head-2",
        year: 2024,
        month: 1,
        title: "2대 부장 박하민 등장",
        description: "",
    },
    {
        id: "head-3",
        year: 2025,
        month: 1,
        title: "3대 부장 김동휘 등장",
        description: "",
    },
    {
        id: "union-1",
        year: 2025,
        month: 9,
        title: "전국과기특대개발연합동아리 이스스텍 가입",
        description: "",
    },
    {
        id: "head-4",
        year: 2026,
        month: 1,
        title: "4대 부장 장도윤 등장",
        description: "",
    },
    {
        id: "union-2",
        year: 2026,
        month: 4,
        title: "전국게임개발연합동아리 UNIDEV 가입",
        description: "",
    },
    {
        id: "union-3",
        year: 2026,
        month: 7,
        title: "호남권게임개발연합동아리 HON 가입",
        description: "",
    },
    {
        id: "page-2",
        year: 2026,
        month: 11,
        title: "공식 홈페이지 리뉴얼",
        description: "",
    },
    {
        id: "head-5",
        year: 2027,
        month: 1,
        title: "5대 부장 조용빈 등장",
        description: "",
    },
];

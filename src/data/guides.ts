export interface Guide {
  id: number;
  title: string;
  gameName: string;
  author: string;
  avatar: string;
  category: "boss" | "build" | "tips" | "map" | "challenge";
  likes: number;
  views: number;
  replies: number;
  timeAgo: string;
  difficulty: "초급" | "중급" | "상급";
  hot: boolean;
  preview: string;
}

export const guideCategories = [
  { key: "boss" as const, label: "보스 공략", color: "#EF4444" },
  { key: "build" as const, label: "빌드 가이드", color: "#8B5CF6" },
  { key: "tips" as const, label: "팁 & 트릭", color: "#F59E0B" },
  { key: "map" as const, label: "맵 & 탐험", color: "#10B981" },
  { key: "challenge" as const, label: "도전과제", color: "#3B82F6" },
];

export const guides: Guide[] = [
  {
    id: 1, title: "말레니아 무피격 공략 (모든 빌드)", gameName: "엘든 링",
    author: "다크소울매니아", avatar: "DS", category: "boss",
    likes: 567, views: 12400, replies: 89, timeAgo: "3시간 전",
    difficulty: "상급", hot: true,
    preview: "말레니아 무피격 공략입니다. 근접, 마법, 원거리 모든 빌드별로 정리했습니다. 1페이즈와 2페이즈 패턴...",
  },
  {
    id: 2, title: "카제로스 레이드 입문 가이드", gameName: "로스트아크",
    author: "레이드마스터", avatar: "RM", category: "boss",
    likes: 432, views: 8900, replies: 67, timeAgo: "5시간 전",
    difficulty: "중급", hot: true,
    preview: "카제로스 레이드 1~4관문 기본 메커니즘과 직업별 역할을 정리한 입문 가이드입니다...",
  },
  {
    id: 3, title: "5.4 최강 DPS 빌드 총정리", gameName: "원신",
    author: "원신박사", avatar: "WB", category: "build",
    likes: 345, views: 7800, replies: 45, timeAgo: "1일 전",
    difficulty: "초급", hot: true,
    preview: "5.4 기준 DPS 캐릭터별 최적 무기, 성유물, 파티 조합을 총정리했습니다. 무과금/저과금...",
  },
  {
    id: 4, title: "어너모드 초반 필수 팁 20선", gameName: "발더스 게이트 3",
    author: "TRPG마스터", avatar: "TM", category: "tips",
    likes: 289, views: 6500, replies: 34, timeAgo: "2일 전",
    difficulty: "중급", hot: false,
    preview: "어너모드에서 살아남기 위한 필수 팁 20가지. 캐릭터 생성부터 초반 탐색 루트까지...",
  },
  {
    id: 5, title: "숨겨진 사당 & 코로그 위치 총정리", gameName: "젤다의 전설: 티어스 오브 더 킹덤",
    author: "탐험가정신", avatar: "EX", category: "map",
    likes: 512, views: 15600, replies: 78, timeAgo: "3일 전",
    difficulty: "초급", hot: false,
    preview: "모든 사당과 코로그 위치를 지역별로 정리했습니다. 각 사당의 퍼즐 힌트도 함께...",
  },
  {
    id: 6, title: "에란겔 포지션별 전략 가이드", gameName: "배틀그라운드",
    author: "치킨헌터", avatar: "CH", category: "map",
    likes: 198, views: 4300, replies: 23, timeAgo: "1일 전",
    difficulty: "중급", hot: false,
    preview: "에란겔 주요 포지션별 초반 파밍 루트, 자기장 대응, 교전 팁을 정리했습니다...",
  },
  {
    id: 7, title: "시즌 15 정글 루트 최적화", gameName: "리그 오브 레전드",
    author: "정글러장인", avatar: "JJ", category: "tips",
    likes: 267, views: 5800, replies: 41, timeAgo: "12시간 전",
    difficulty: "상급", hot: true,
    preview: "시즌 15 정글 변경점 반영한 챔피언별 최적 루트와 갱킹 타이밍 가이드입니다...",
  },
  {
    id: 8, title: "전 보스 무기 추천 & 패턴 정리", gameName: "라이즈 오브 피",
    author: "피노키오", avatar: "PN", category: "boss",
    likes: 234, views: 5200, replies: 31, timeAgo: "2일 전",
    difficulty: "상급", hot: false,
    preview: "챕터별 보스 패턴과 추천 무기, 리전 암 조합을 정리했습니다. 초보자도 쉽게...",
  },
  {
    id: 9, title: "올 도전과제 클리어 가이드", gameName: "데이브 더 다이버",
    author: "힐링게이머", avatar: "HG", category: "challenge",
    likes: 156, views: 3400, replies: 19, timeAgo: "4일 전",
    difficulty: "초급", hot: false,
    preview: "데이브 더 다이버 전체 도전과제 달성 방법을 챕터별로 정리했습니다...",
  },
  {
    id: 10, title: "DLC 신규 보스 3종 완벽 공략", gameName: "엘든 링",
    author: "보스킬러", avatar: "BK", category: "boss",
    likes: 389, views: 9200, replies: 56, timeAgo: "6시간 전",
    difficulty: "상급", hot: true,
    preview: "DLC 추가된 3종 보스의 패턴 분석과 빌드별 공략법을 정리했습니다...",
  },
  {
    id: 11, title: "PvP 최적 빌드 시즌 8", gameName: "엘든 링",
    author: "결투광", avatar: "DG", category: "build",
    likes: 178, views: 4100, replies: 29, timeAgo: "1일 전",
    difficulty: "상급", hot: false,
    preview: "시즌 8 PvP 메타 빌드 TOP 5. 무기, 유물, 스탯 배분까지 상세하게...",
  },
  {
    id: 12, title: "숨겨진 NPC 퀘스트 총정리", gameName: "엘든 링",
    author: "탐험가정신", avatar: "EX", category: "map",
    likes: 445, views: 11000, replies: 67, timeAgo: "3일 전",
    difficulty: "중급", hot: false,
    preview: "모든 NPC 퀘스트 라인과 분기 조건을 정리했습니다. 놓치기 쉬운 퀘스트 위주로...",
  },
  {
    id: 13, title: "에이전트별 포지션 가이드", gameName: "발로란트",
    author: "발로장인", avatar: "VJ", category: "tips",
    likes: 312, views: 7200, replies: 48, timeAgo: "8시간 전",
    difficulty: "중급", hot: true,
    preview: "모든 에이전트의 역할별 포지션 가이드. 맵별 최적 위치와 스킬 활용법...",
  },
  {
    id: 14, title: "무과금 나선 비경 12층 클리어", gameName: "원신",
    author: "무과금장인", avatar: "MG", category: "challenge",
    likes: 289, views: 6800, replies: 52, timeAgo: "1일 전",
    difficulty: "상급", hot: true,
    preview: "배포 캐릭터만으로 나선 비경 12층 36성 달성 가이드. 파티 조합과 로테이션...",
  },
  {
    id: 15, title: "시즌 15 미드 챔피언 티어표", gameName: "리그 오브 레전드",
    author: "미드장인", avatar: "MJ", category: "build",
    likes: 234, views: 5500, replies: 37, timeAgo: "10시간 전",
    difficulty: "중급", hot: true,
    preview: "시즌 15 미드 라인 챔피언 티어표와 빌드, 룬 세팅을 정리했습니다...",
  },
  {
    id: 16, title: "검은사막 사냥터 효율 TOP 10", gameName: "검은사막",
    author: "사냥꾼", avatar: "HT", category: "map",
    likes: 167, views: 3900, replies: 28, timeAgo: "2일 전",
    difficulty: "중급", hot: false,
    preview: "AP/DP 구간별 최적 사냥터와 시간당 수익을 정리했습니다...",
  },
  {
    id: 17, title: "동료 호감도 & 엔딩 분기 가이드", gameName: "발더스 게이트 3",
    author: "스토리텔러", avatar: "ST", category: "tips",
    likes: 345, views: 8100, replies: 43, timeAgo: "3일 전",
    difficulty: "초급", hot: false,
    preview: "모든 동료의 호감도 시스템과 엔딩 분기 조건을 정리했습니다...",
  },
  {
    id: 18, title: "복귀 유저를 위한 2025 가이드", gameName: "로스트아크",
    author: "레이드마스터", avatar: "RM", category: "tips",
    likes: 512, views: 12300, replies: 89, timeAgo: "1일 전",
    difficulty: "초급", hot: true,
    preview: "오랜만에 복귀하는 유저를 위한 현재 콘텐츠 정리, 효율적인 성장 루트...",
  },
];

export function getGuidesForGame(gameName: string): Guide[] {
  return guides.filter((g) => g.gameName === gameName);
}

export const difficultyColors: Record<string, string> = {
  "초급": "text-green-400 bg-green-400/10",
  "중급": "text-yellow-400 bg-yellow-400/10",
  "상급": "text-red-400 bg-red-400/10",
};

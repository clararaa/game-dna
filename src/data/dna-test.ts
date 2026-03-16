export type DnaTypeKey = "challenger" | "storyteller" | "explorer" | "social" | "healer" | "strategist";

export interface TestChoice {
  text: string;
  scores: Partial<Record<DnaTypeKey, number>>;
}

export interface TestQuestion {
  id: number;
  question: string;
  subtitle?: string;
  choices: TestChoice[];
}

export interface DnaResult {
  key: DnaTypeKey;
  type: string;
  typeEn: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  detailDescription: string;
  strengths: string[];
  preferredGenres: string[];
  recommendedGames: string[];
}

export const dnaResults: Record<DnaTypeKey, DnaResult> = {
  challenger: {
    key: "challenger",
    type: "도전자",
    typeEn: "Challenger",
    icon: "Sword",
    color: "#EF4444",
    gradient: "from-red-500 to-orange-500",
    description: "높은 난이도를 즐기는 하드코어 게이머",
    detailDescription: "당신은 어려운 도전을 통해 성취감을 느끼는 타입입니다. 반복적인 실패에도 굴하지 않고 끝까지 클리어하는 끈기가 있으며, 보스전과 고난이도 콘텐츠에서 진정한 즐거움을 찾습니다.",
    strengths: ["끈기와 인내심", "패턴 분석 능력", "높은 집중력", "성취감 추구"],
    preferredGenres: ["액션", "RPG", "로그라이크"],
    recommendedGames: ["Elden Ring", "Sekiro", "Hollow Knight", "Celeste"],
  },
  storyteller: {
    key: "storyteller",
    type: "이야기꾼",
    typeEn: "Storyteller",
    icon: "BookOpen",
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-500",
    description: "깊이 있는 서사를 추구하는 스토리 러버",
    detailDescription: "당신은 게임 속 이야기에 깊이 몰입하는 타입입니다. 캐릭터의 성장과 세계관의 디테일에 매료되며, 선택에 따라 달라지는 스토리에서 감동을 느낍니다.",
    strengths: ["공감 능력", "서사 이해력", "몰입력", "감성적 판단"],
    preferredGenres: ["RPG", "어드벤처", "비주얼노벨"],
    recommendedGames: ["Baldur's Gate 3", "Disco Elysium", "Persona 5 Royal", "The Last of Us"],
  },
  explorer: {
    key: "explorer",
    type: "탐험가",
    typeEn: "Explorer",
    icon: "Compass",
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-500",
    description: "새로운 세계를 발견하는 모험가",
    detailDescription: "당신은 미지의 영역을 탐험하며 새로운 것을 발견할 때 가장 큰 즐거움을 느낍니다. 숨겨진 장소, 비밀 아이템, 맵의 구석구석을 탐색하는 것이 게임의 핵심 재미입니다.",
    strengths: ["호기심", "관찰력", "인내심", "발견의 기쁨"],
    preferredGenres: ["오픈월드", "어드벤처", "메트로바니아"],
    recommendedGames: ["Zelda: TOTK", "Red Dead Redemption 2", "Outer Wilds", "Subnautica"],
  },
  social: {
    key: "social",
    type: "사교가",
    typeEn: "Social",
    icon: "Users",
    color: "#F59E0B",
    gradient: "from-amber-500 to-yellow-500",
    description: "함께하는 즐거움을 아는 소셜 게이머",
    detailDescription: "당신은 혼자보다 함께할 때 게임이 더 재미있다고 느끼는 타입입니다. 친구와의 협동, 경쟁, 소통이 게임 경험의 핵심이며, 커뮤니티 활동도 즐깁니다.",
    strengths: ["소통 능력", "팀워크", "리더십", "적응력"],
    preferredGenres: ["협동", "MMO", "파티게임"],
    recommendedGames: ["It Takes Two", "Monster Hunter", "Overcooked", "Valheim"],
  },
  healer: {
    key: "healer",
    type: "치유사",
    typeEn: "Healer",
    icon: "Heart",
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-500",
    description: "평화로운 게임 경험을 선호하는 힐러",
    detailDescription: "당신은 편안하고 평화로운 게임 경험을 추구합니다. 아름다운 풍경, 힐링 콘텐츠, 그리고 자신만의 속도로 즐기는 것을 좋아하며, 게임을 통해 일상의 스트레스를 해소합니다.",
    strengths: ["감성적 감각", "창의력", "꼼꼼함", "여유로운 마인드"],
    preferredGenres: ["시뮬레이션", "인디", "퍼즐"],
    recommendedGames: ["Stardew Valley", "Animal Crossing", "Journey", "Spiritfarer"],
  },
  strategist: {
    key: "strategist",
    type: "전략가",
    typeEn: "Strategist",
    icon: "Brain",
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-500",
    description: "깊은 사고와 계획을 즐기는 전략가",
    detailDescription: "당신은 깊이 있는 사고와 치밀한 계획으로 게임을 공략하는 타입입니다. 최적의 빌드, 효율적인 자원 관리, 그리고 전략적 의사결정에서 지적 만족감을 느낍니다.",
    strengths: ["분석적 사고", "계획 수립", "최적화 능력", "전략적 판단"],
    preferredGenres: ["전략", "턴제전략", "시뮬레이션"],
    recommendedGames: ["Civilization VI", "XCOM 2", "Divinity: Original Sin 2", "Factorio"],
  },
};

export const testQuestions: TestQuestion[] = [
  {
    id: 1,
    question: "새 게임을 시작했을 때, 가장 먼저 하는 행동은?",
    subtitle: "첫인상이 중요하죠!",
    choices: [
      { text: "튜토리얼 스킵하고 바로 전투부터", scores: { challenger: 3, explorer: 1 } },
      { text: "NPC 대화를 하나하나 꼼꼼히 읽기", scores: { storyteller: 3, explorer: 1 } },
      { text: "맵부터 열어보고 돌아다니기", scores: { explorer: 3, healer: 1 } },
      { text: "친구한테 같이 하자고 연락하기", scores: { social: 3, healer: 1 } },
      { text: "설정 메뉴부터 꼼꼼히 살피기", scores: { strategist: 3, storyteller: 1 } },
      { text: "예쁜 풍경 감상하며 천천히 걷기", scores: { healer: 3, explorer: 1 } },
    ],
  },
  {
    id: 2,
    question: "게임에서 가장 짜릿한 순간은?",
    subtitle: "심장이 두근거리는 그 순간",
    choices: [
      { text: "수십 번 죽은 보스를 드디어 잡았을 때", scores: { challenger: 3, strategist: 1 } },
      { text: "충격적인 스토리 반전을 만났을 때", scores: { storyteller: 3 } },
      { text: "숨겨진 비밀 장소를 발견했을 때", scores: { explorer: 3, healer: 1 } },
      { text: "친구들과 어려운 레이드를 클리어했을 때", scores: { social: 3, challenger: 1 } },
      { text: "내 농장/집이 예쁘게 완성됐을 때", scores: { healer: 3 } },
      { text: "완벽한 전략으로 압도적 승리할 때", scores: { strategist: 3, challenger: 1 } },
    ],
  },
  {
    id: 3,
    question: "게임을 고를 때 가장 중요하게 보는 것은?",
    subtitle: "당신의 선택 기준",
    choices: [
      { text: "전투 시스템과 난이도", scores: { challenger: 3 } },
      { text: "스토리와 세계관", scores: { storyteller: 3 } },
      { text: "맵의 크기와 탐험 요소", scores: { explorer: 3 } },
      { text: "멀티플레이/협동 지원 여부", scores: { social: 3 } },
      { text: "아트 스타일과 분위기", scores: { healer: 3, explorer: 1 } },
      { text: "시스템의 깊이와 자유도", scores: { strategist: 3, explorer: 1 } },
    ],
  },
  {
    id: 4,
    question: "RPG에서 당신의 플레이 스타일은?",
    subtitle: "모험가의 성향",
    choices: [
      { text: "최강 빌드로 모든 적을 쓸어버린다", scores: { challenger: 2, strategist: 2 } },
      { text: "모든 퀘스트와 대화를 빠짐없이 체험한다", scores: { storyteller: 3, explorer: 1 } },
      { text: "메인 퀘스트는 나중에, 일단 탐험부터", scores: { explorer: 3 } },
      { text: "파티원 조합과 역할 분담에 신경 쓴다", scores: { social: 2, strategist: 2 } },
      { text: "풍경 스크린샷 찍고 집 꾸미기에 몰두", scores: { healer: 3 } },
      { text: "스킬트리와 스탯 최적화에 시간을 쏟는다", scores: { strategist: 3 } },
    ],
  },
  {
    id: 5,
    question: "게임 중 길을 잃었을 때 당신의 반응은?",
    subtitle: "당황하지 마세요",
    choices: [
      { text: "일단 앞에 있는 적부터 처치하면서 길 찾기", scores: { challenger: 3 } },
      { text: "주변 환경 설명이나 힌트를 다시 읽어보기", scores: { storyteller: 2, strategist: 2 } },
      { text: "오히려 좋아! 새로운 곳을 탐험할 기회", scores: { explorer: 3 } },
      { text: "파티원이나 친구한테 물어보기", scores: { social: 3 } },
      { text: "근처에서 힐링하면서 여유롭게 둘러보기", scores: { healer: 3 } },
      { text: "미니맵을 분석하고 체계적으로 탐색", scores: { strategist: 3 } },
    ],
  },
  {
    id: 6,
    question: "주말에 10시간이 생겼다면 어떤 게임을 할까?",
    subtitle: "황금 같은 주말!",
    choices: [
      { text: "소울라이크 보스 러시 도전", scores: { challenger: 3 } },
      { text: "긴 스토리의 RPG에 몰입", scores: { storyteller: 3 } },
      { text: "오픈월드에서 자유롭게 방랑", scores: { explorer: 3 } },
      { text: "친구들과 온라인 게임 파티", scores: { social: 3 } },
      { text: "힐링 게임으로 느긋하게 힐링", scores: { healer: 3 } },
      { text: "전략/경영 게임으로 제국 건설", scores: { strategist: 3 } },
    ],
  },
  {
    id: 7,
    question: "게임에서 받고 싶은 보상은?",
    subtitle: "동기부여의 원천",
    choices: [
      { text: "도전 과제 / 트로피 달성", scores: { challenger: 3 } },
      { text: "새로운 스토리 챕터 해금", scores: { storyteller: 3 } },
      { text: "새로운 지역 맵 개방", scores: { explorer: 3 } },
      { text: "길드/클랜 랭킹 상승", scores: { social: 3 } },
      { text: "예쁜 커스터마이징 아이템", scores: { healer: 3, social: 1 } },
      { text: "더 강력한 스킬/장비 해금", scores: { strategist: 2, challenger: 2 } },
    ],
  },
  {
    id: 8,
    question: "게임 속에서 당신은 어떤 역할?",
    subtitle: "파티에서의 포지션",
    choices: [
      { text: "최전방 딜러 - 적에게 돌진!", scores: { challenger: 3 } },
      { text: "현자 - 로어와 지식의 수호자", scores: { storyteller: 3 } },
      { text: "정찰병 - 앞서서 길을 개척", scores: { explorer: 3 } },
      { text: "리더 - 파티를 이끄는 지휘자", scores: { social: 3, strategist: 1 } },
      { text: "서포터 - 팀원을 돌보는 힐러", scores: { healer: 3, social: 1 } },
      { text: "참모 - 전술을 짜는 두뇌", scores: { strategist: 3 } },
    ],
  },
];

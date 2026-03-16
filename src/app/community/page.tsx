"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Users, Dna, Star, Gamepad2, MessageSquare, UserPlus,
  Flame, BookOpen, Swords, Search, ChevronRight,
  ThumbsUp, Eye, Pin, Shield, Trophy, Lightbulb,
  Map, Clock, Filter,
} from "lucide-react";
import DnaChart from "@/components/DnaChart";
import { userProfiles, games } from "@/data/games";
import { guides as sharedGuides, guideCategories, difficultyColors } from "@/data/guides";

const similarUsers = userProfiles.slice(1);

// ── 전체 게시판 데이터 ──
const generalPosts = [
  {
    id: 1, title: "2025년 GOTY 후보 토론", author: "다크소울매니아", avatar: "DS",
    replies: 47, likes: 123, views: 1820, tags: ["토론", "GOTY"], pinned: true,
    preview: "올해 GOTY는 어떤 게임이 될까요? 개인적으로 몬헌 와일즈가 강력한 후보라고 생각합니다...",
    timeAgo: "2시간 전", hot: true, category: "토론",
  },
  {
    id: 2, title: "소울라이크 입문자 추천 게임", author: "스토리텔러", avatar: "ST",
    replies: 32, likes: 89, views: 945, tags: ["추천", "소울라이크"],
    preview: "소울라이크에 입문하고 싶은데 어떤 게임부터 시작하면 좋을까요? 너무 어렵지 않은 걸로...",
    timeAgo: "5시간 전", hot: true, category: "추천",
  },
  {
    id: 3, title: "BG3 멀티 같이 하실 분", author: "TRPG마스터", avatar: "TM",
    replies: 18, likes: 34, views: 412, tags: ["모집", "멀티"],
    preview: "발더스 게이트 3 어너모드 멀티 같이 하실 분 구합니다. 주말 저녁 위주로 플레이합니다.",
    timeAgo: "1일 전", hot: false, category: "모집",
  },
  {
    id: 4, title: "인디 게임 숨은 명작 공유", author: "힐링게이머", avatar: "HG",
    replies: 56, likes: 201, views: 2340, tags: ["인디", "추천"],
    preview: "최근에 플레이한 인디 게임 중에 정말 좋았던 작품들 공유합니다. 첫 번째는...",
    timeAgo: "2일 전", hot: false, category: "추천",
  },
  {
    id: 5, title: "게임 할인 정보 모음 (3월)", author: "절약게이머", avatar: "JG",
    replies: 29, likes: 167, views: 3120, tags: ["정보", "할인"], pinned: true,
    preview: "3월 스팀, PS Store, 닌텐도 eShop 할인 정보 총정리입니다. 매주 업데이트합니다.",
    timeAgo: "3시간 전", hot: true, category: "정보",
  },
  {
    id: 6, title: "요즘 할 게임이 없어요...", author: "게임탐험가", avatar: "GE",
    replies: 41, likes: 78, views: 890, tags: ["잡담"],
    preview: "최근에 큰 기대작이 없어서 뭘 할지 모르겠네요. 다들 요즘 뭐 하시나요?",
    timeAgo: "6시간 전", hot: false, category: "잡담",
  },
  {
    id: 7, title: "게임 OST 추천 좀 해주세요", author: "음악덕후", avatar: "MD",
    replies: 63, likes: 245, views: 1560, tags: ["추천", "OST"],
    preview: "게임하면서 BGM이 너무 좋아서 따로 듣는 OST 있으신가요? 저는 니어 오토마타...",
    timeAgo: "1일 전", hot: true, category: "추천",
  },
  {
    id: 8, title: "PC 사양 질문 - 이 정도면 돌아갈까요?", author: "뉴비게이머", avatar: "NG",
    replies: 12, likes: 15, views: 320, tags: ["질문", "PC"],
    preview: "RTX 4060에 램 16GB인데 최신 게임들 옵션 어느 정도로 돌릴 수 있을까요?",
    timeAgo: "4시간 전", hot: false, category: "질문",
  },
];

// ── 게임별 게시판 데이터 ──
const gameBoards = [
  {
    gameId: 1, gameName: "엘든 링", gameTitle: "Elden Ring",
    imageUrl: games.find((g) => g.titleKo === "엘든 링")?.imageUrl || "",
    postCount: 1243, activeUsers: 89,
    recentPosts: [
      { title: "DLC 2번째 보스 공략법", replies: 23, timeAgo: "1시간 전", hot: true },
      { title: "마법 빌드 vs 근접 빌드 장단점", replies: 45, timeAgo: "3시간 전", hot: true },
      { title: "숨겨진 지역 발견 공유", replies: 12, timeAgo: "5시간 전", hot: false },
    ],
  },
  {
    gameId: 2, gameName: "발더스 게이트 3", gameTitle: "Baldur's Gate 3",
    imageUrl: games.find((g) => g.titleKo === "발더스 게이트 3")?.imageUrl || "",
    postCount: 987, activeUsers: 67,
    recentPosts: [
      { title: "어너모드 바드 솔로 클리어 후기", replies: 34, timeAgo: "2시간 전", hot: true },
      { title: "동료 호감도 효율적으로 올리는 법", replies: 28, timeAgo: "4시간 전", hot: false },
      { title: "3회차인데 아직도 새로운 게...", replies: 51, timeAgo: "6시간 전", hot: true },
    ],
  },
  {
    gameId: 3, gameName: "로스트아크", gameTitle: "Lost Ark",
    imageUrl: games.find((g) => g.titleKo === "로스트아크")?.imageUrl || "",
    postCount: 2156, activeUsers: 234,
    recentPosts: [
      { title: "이번 패치 직업 밸런스 정리", replies: 89, timeAgo: "30분 전", hot: true },
      { title: "카제로스 신규 레이드 첫날 후기", replies: 67, timeAgo: "1시간 전", hot: true },
      { title: "복귀 유저 가이드 2025", replies: 34, timeAgo: "3시간 전", hot: false },
    ],
  },
  {
    gameId: 4, gameName: "배틀그라운드", gameTitle: "PUBG: Battlegrounds",
    imageUrl: games.find((g) => g.titleKo === "배틀그라운드")?.imageUrl || "",
    postCount: 1567, activeUsers: 156,
    recentPosts: [
      { title: "시즌 32 티어 변화 정리", replies: 41, timeAgo: "1시간 전", hot: true },
      { title: "미라마 포지션 팁 공유", replies: 23, timeAgo: "2시간 전", hot: false },
      { title: "신규 무기 성능 비교", replies: 56, timeAgo: "4시간 전", hot: true },
    ],
  },
  {
    gameId: 5, gameName: "리그 오브 레전드", gameTitle: "League of Legends",
    imageUrl: games.find((g) => g.titleKo === "리그 오브 레전드")?.imageUrl || "",
    postCount: 3421, activeUsers: 345,
    recentPosts: [
      { title: "시즌 15 원딜 티어표", replies: 112, timeAgo: "20분 전", hot: true },
      { title: "솔랭 골드 탈출 꿀팁", replies: 67, timeAgo: "1시간 전", hot: true },
      { title: "신규 챔피언 분석", replies: 45, timeAgo: "2시간 전", hot: false },
    ],
  },
  {
    gameId: 6, gameName: "원신", gameTitle: "Genshin Impact",
    imageUrl: games.find((g) => g.titleKo === "원신")?.imageUrl || "",
    postCount: 1890, activeUsers: 178,
    recentPosts: [
      { title: "5.4 신캐 성유물 세팅 가이드", replies: 78, timeAgo: "40분 전", hot: true },
      { title: "나선 비경 12층 공략", replies: 34, timeAgo: "2시간 전", hot: false },
      { title: "무과금 파티 추천", replies: 56, timeAgo: "3시간 전", hot: true },
    ],
  },
  {
    gameId: 7, gameName: "발로란트", gameTitle: "VALORANT",
    imageUrl: games.find((g) => g.titleKo === "발로란트")?.imageUrl || "",
    postCount: 2234, activeUsers: 267,
    recentPosts: [
      { title: "신규 맵 공략 포지션 정리", replies: 45, timeAgo: "1시간 전", hot: true },
      { title: "에임 연습 루틴 공유", replies: 89, timeAgo: "3시간 전", hot: true },
      { title: "랭크별 요원 추천", replies: 34, timeAgo: "5시간 전", hot: false },
    ],
  },
  {
    gameId: 8, gameName: "검은사막", gameTitle: "Black Desert Online",
    imageUrl: games.find((g) => g.titleKo === "검은사막")?.imageUrl || "",
    postCount: 1345, activeUsers: 112,
    recentPosts: [
      { title: "이번 업데이트 사냥터 효율 비교", replies: 56, timeAgo: "2시간 전", hot: true },
      { title: "신규 각성 클래스 리뷰", replies: 34, timeAgo: "4시간 전", hot: false },
      { title: "생활 콘텐츠 입문 가이드", replies: 23, timeAgo: "6시간 전", hot: false },
    ],
  },
];

const guideCategoryIcons: Record<string, typeof Swords> = {
  boss: Swords, build: Shield, tips: Lightbulb, map: Map, challenge: Trophy,
};

const guides = sharedGuides;

const mainTabs = ["DNA 매칭", "전체게시판", "게임별 게시판", "게임공략"];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("전체게시판");
  const [generalCategory, setGeneralCategory] = useState("전체");
  const [guideCategory, setGuideCategory] = useState("all");
  const [gameBoardSearch, setGameBoardSearch] = useState("");
  const [guideDifficulty, setGuideDifficulty] = useState("전체");

  // 전체게시판 필터
  const filteredGeneralPosts = useMemo(() => {
    if (generalCategory === "전체") return generalPosts;
    return generalPosts.filter((p) => p.category === generalCategory);
  }, [generalCategory]);

  // 게임별 게시판 검색
  const filteredGameBoards = useMemo(() => {
    if (!gameBoardSearch) return gameBoards;
    const q = gameBoardSearch.toLowerCase();
    return gameBoards.filter(
      (b) => b.gameName.toLowerCase().includes(q) || b.gameTitle.toLowerCase().includes(q)
    );
  }, [gameBoardSearch]);

  // 공략 필터
  const filteredGuides = useMemo(() => {
    let result = guides;
    if (guideCategory !== "all") result = result.filter((g) => g.category === guideCategory);
    if (guideDifficulty !== "전체") result = result.filter((g) => g.difficulty === guideDifficulty);
    return result;
  }, [guideCategory, guideDifficulty]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-6 h-6 text-[#ff6b2b]" />
          <h1 className="text-2xl font-bold text-white">커뮤니티</h1>
        </div>
        <p className="text-sm text-[#666] mb-8">취향이 비슷한 게이머를 만나고, 게임에 대해 이야기하세요</p>

        {/* Main Tabs */}
        <div className="flex gap-0 mb-8 border-b border-white/[0.04] overflow-x-auto scrollbar-hide">
          {mainTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? "border-[#ff6b2b] text-[#ff6b2b]"
                  : "border-transparent text-[#666] hover:text-[#999]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ═══ DNA 매칭 ═══ */}
        {activeTab === "DNA 매칭" && (
          <div>
            <p className="text-sm text-[#777] mb-6">당신의 게임 DNA와 비슷한 유저들입니다</p>
            <div className="grid md:grid-cols-2 gap-5">
              {similarUsers.map((user) => (
                <div key={user.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-5 hover:border-[#ff6b2b]/15 transition-all">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#ff6b2b] flex items-center justify-center text-white text-sm font-black flex-shrink-0">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white">{user.name}</h3>
                        <span className="text-[10px] text-[#555]">Lv.{user.level}</span>
                      </div>
                      <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-[#ff6b2b]/10 text-[#ff6b2b] rounded mt-1">
                        {user.dnaType}
                      </span>
                    </div>
                    {user.matchScore && (
                      <div className="text-right flex-shrink-0">
                        <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#ff6b2b]/10 rounded-lg">
                          <Dna className="w-3 h-3 text-[#ff6b2b]" />
                          <span className="text-sm font-black text-[#ff6b2b]">{user.matchScore}%</span>
                        </div>
                        <p className="text-[10px] text-[#555] mt-0.5">DNA 일치</p>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#777] mb-4 line-clamp-2">{user.dnaDescription}</p>
                  <DnaChart genres={user.topGenres} />
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {user.topTags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-[10px] bg-white/[0.04] text-[#888] rounded">#{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.04]">
                    <div className="flex gap-4 text-[11px] text-[#555]">
                      <span className="flex items-center gap-1"><Gamepad2 className="w-3 h-3" /> {user.gamesPlayed}게임</span>
                      <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {user.reviewCount}리뷰</span>
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#ff6b2b]/10 text-[#ff6b2b] hover:bg-[#ff6b2b]/20 rounded-lg transition-colors">
                      <UserPlus className="w-3.5 h-3.5" /> 팔로우
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ 전체게시판 ═══ */}
        {activeTab === "전체게시판" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {["전체", "토론", "추천", "모집", "정보", "질문", "잡담"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGeneralCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                      generalCategory === cat
                        ? "bg-[#ff6b2b] border-[#ff6b2b] text-white"
                        : "bg-[#1a1a1a] text-[#777] hover:text-white border-white/[0.06]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button className="px-4 py-2 text-xs font-semibold bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white rounded-lg transition-colors flex-shrink-0 ml-3">
                글쓰기
              </button>
            </div>

            <div className="space-y-3">
              {filteredGeneralPosts.map((post) => (
                <div key={post.id} className={`bg-[#141414] border rounded-xl p-5 hover:border-white/[0.08] transition-all cursor-pointer ${post.pinned ? "border-[#ff6b2b]/20" : "border-white/[0.04]"}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff6b2b] flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                      {post.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {post.pinned && <Pin className="w-3 h-3 text-[#ff6b2b]" />}
                        {post.hot && <Flame className="w-3.5 h-3.5 text-[#ff6b2b]" />}
                        <h3 className="font-bold text-white text-sm">{post.title}</h3>
                      </div>
                      <p className="text-xs text-[#777] line-clamp-1 mb-2">{post.preview}</p>
                      <div className="flex items-center gap-3 text-[11px] text-[#555]">
                        <span>{post.author}</span>
                        <span>{post.timeAgo}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {post.views}</span>
                        <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {post.replies}</span>
                        <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {post.likes}</span>
                      </div>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-[10px] bg-white/[0.04] text-[#666] rounded">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ 게임별 게시판 ═══ */}
        {activeTab === "게임별 게시판" && (
          <div>
            {/* 검색 */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
              <input
                type="text"
                placeholder="게임 이름으로 검색..."
                value={gameBoardSearch}
                onChange={(e) => setGameBoardSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#141414] border border-white/[0.06] rounded-xl text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ff6b2b]/40 transition-all"
              />
            </div>

            {/* 게임 보드 목록 */}
            <div className="grid md:grid-cols-2 gap-4">
              {filteredGameBoards.map((board) => (
                <div key={board.gameId} className="bg-[#141414] border border-white/[0.04] rounded-xl overflow-hidden hover:border-[#ff6b2b]/15 transition-all cursor-pointer group">
                  {/* 게임 헤더 */}
                  <div className="flex items-center gap-4 p-4 border-b border-white/[0.04]">
                    <div className="w-12 h-16 rounded-lg bg-[#1a1a1a] overflow-hidden flex-shrink-0">
                      {board.imageUrl && (
                        <img src={board.imageUrl} alt={board.gameName} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white text-sm group-hover:text-[#ff6b2b] transition-colors">{board.gameName}</h3>
                      <p className="text-[11px] text-[#555]">{board.gameTitle}</p>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-[#666]">
                        <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {board.postCount.toLocaleString()}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {board.activeUsers}명 활동 중</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#444] group-hover:text-[#ff6b2b] transition-colors" />
                  </div>

                  {/* 최근 글 */}
                  <div className="p-3 space-y-2">
                    {board.recentPosts.map((post, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        {post.hot && <Flame className="w-3 h-3 text-[#ff6b2b] flex-shrink-0" />}
                        <span className={`flex-1 truncate ${post.hot ? "text-[#ccc]" : "text-[#888]"}`}>{post.title}</span>
                        <span className="text-[#555] flex-shrink-0 flex items-center gap-1">
                          <MessageSquare className="w-2.5 h-2.5" />{post.replies}
                        </span>
                        <span className="text-[#444] flex-shrink-0">{post.timeAgo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {filteredGameBoards.length === 0 && (
              <div className="text-center py-16 text-[#555]">
                <Gamepad2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">검색 결과가 없습니다</p>
              </div>
            )}
          </div>
        )}

        {/* ═══ 게임공략 ═══ */}
        {activeTab === "게임공략" && (
          <div>
            {/* 카테고리 필터 */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setGuideCategory("all")}
                  className={`px-3 py-1.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                    guideCategory === "all"
                      ? "bg-[#ff6b2b] border-[#ff6b2b] text-white"
                      : "bg-[#1a1a1a] text-[#777] hover:text-white border-white/[0.06]"
                  }`}
                >
                  전체
                </button>
                {guideCategories.map((cat) => {
                  const CatIcon = guideCategoryIcons[cat.key] || BookOpen;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setGuideCategory(cat.key)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                        guideCategory === cat.key
                          ? "bg-[#ff6b2b] border-[#ff6b2b] text-white"
                          : "bg-[#1a1a1a] text-[#777] hover:text-white border-white/[0.06]"
                      }`}
                    >
                      <CatIcon className="w-3 h-3" />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-[#555]" />
                {["전체", "초급", "중급", "상급"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setGuideDifficulty(d)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                      guideDifficulty === d
                        ? "bg-white/10 text-white"
                        : "text-[#555] hover:text-[#999]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* 공략 글 목록 */}
            <div className="space-y-3">
              {filteredGuides.map((guide) => {
                const cat = guideCategories.find((c) => c.key === guide.category);
                const CatIcon = guideCategoryIcons[guide.category] || BookOpen;
                return (
                  <div key={guide.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-5 hover:border-white/[0.08] transition-all cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: cat?.color || "#ff6b2b" }}>
                        {guide.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          {guide.hot && <Flame className="w-3.5 h-3.5 text-[#ff6b2b]" />}
                          {cat && (
                            <span className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium rounded" style={{ background: `${cat.color}15`, color: cat.color }}>
                              <CatIcon className="w-2.5 h-2.5" />
                              {cat.label}
                            </span>
                          )}
                          <h3 className="font-bold text-white text-sm">{guide.title}</h3>
                        </div>
                        <p className="text-xs text-[#777] line-clamp-1 mb-2">{guide.preview}</p>
                        <div className="flex items-center gap-3 text-[11px] text-[#555] flex-wrap">
                          <span className="text-[#ff6b2b]/70">{guide.gameName}</span>
                          <span>{guide.author}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${difficultyColors[guide.difficulty]}`}>
                            {guide.difficulty}
                          </span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {guide.timeAgo}</span>
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {guide.views.toLocaleString()}</span>
                          <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {guide.likes}</span>
                          <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {guide.replies}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredGuides.length === 0 && (
              <div className="text-center py-16 text-[#555]">
                <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">해당 조건의 공략이 없습니다</p>
              </div>
            )}

            {/* 공략 작성 버튼 */}
            <div className="mt-6 text-center">
              <button className="px-6 py-3 text-sm font-semibold bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white rounded-xl transition-colors inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                공략 작성하기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

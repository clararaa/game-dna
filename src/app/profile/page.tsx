"use client";

import { useState } from "react";
import Link from "next/link";
import { Dna, Star, Gamepad2, MessageSquare, Trophy, Settings, BookOpen, BarChart3, Clock, Edit3 } from "lucide-react";
import DnaChart from "@/components/DnaChart";
import { games, reviews, userProfiles } from "@/data/games";

const myProfile = userProfiles[0]; // Current user
const myReviews = reviews.filter((r) => r.userId === myProfile.id);
const myGames = games.filter((g) => myProfile.recentGames.includes(g.id));

const tabs = ["라이브러리", "리뷰", "DNA 분석"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("DNA 분석");
  const [libraryStatus, setLibraryStatus] = useState<Record<number, string>>({
    1: "플레이 중", 4: "완료", 8: "완료", 12: "위시리스트"
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Profile Header */}
      <div className="border-b border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-[#ff6b2b] flex items-center justify-center text-white text-2xl font-black">
                {myProfile.avatar}
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-[#0a0a0a] border-2 border-[#ff6b2b] flex items-center justify-center">
                <span className="text-[10px] font-black text-[#ff6b2b]">{myProfile.level}</span>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-black text-white">{myProfile.name}</h1>
                <button className="p-1.5 text-[#555] hover:text-white transition-colors">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-bold bg-[#ff6b2b]/10 text-[#ff6b2b] rounded-lg border border-[#ff6b2b]/20">
                  {myProfile.dnaType}
                </span>
              </div>
              <p className="text-sm text-[#777] max-w-lg">{myProfile.dnaDescription}</p>

              <div className="flex gap-6 mt-5">
                {[
                  { icon: Gamepad2, label: "플레이한 게임", value: myProfile.gamesPlayed },
                  { icon: MessageSquare, label: "작성한 리뷰", value: myProfile.reviewCount },
                  { icon: Trophy, label: "레벨", value: myProfile.level },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-xl font-black text-white">{stat.value}</p>
                    <p className="text-[11px] text-[#555]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/[0.04] sticky top-14 bg-[#0a0a0a] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-[#ff6b2b] text-[#ff6b2b]"
                    : "border-transparent text-[#666] hover:text-[#999]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Library Tab */}
        {activeTab === "라이브러리" && (
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {["전체", "플레이 중", "완료", "위시리스트"].map((status) => (
                <button
                  key={status}
                  className="px-3.5 py-1.5 text-xs font-medium bg-[#1a1a1a] text-[#777] hover:text-white border border-white/[0.06] rounded-lg transition-colors"
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {myGames.map((game) => (
                <Link key={game.id} href={`/games/${game.id}`} className="group">
                  <div className="bg-[#141414] border border-white/[0.04] rounded-xl overflow-hidden hover:border-[#ff6b2b]/20 transition-all">
                    <div className="relative h-32 overflow-hidden">
                      <img src={game.imageUrl} alt={game.titleKo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
                      {libraryStatus[game.id] && (
                        <span className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold rounded ${
                          libraryStatus[game.id] === "플레이 중" ? "bg-green-500/20 text-green-400" :
                          libraryStatus[game.id] === "완료" ? "bg-[#ff6b2b]/20 text-[#ff6b2b]" :
                          "bg-blue-500/20 text-blue-400"
                        }`}>
                          {libraryStatus[game.id]}
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="font-bold text-white text-sm group-hover:text-[#ff6b2b] transition-colors line-clamp-1">{game.titleKo}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-[#ff6b2b] text-[#ff6b2b]" />
                        <span className="text-xs text-[#777]">{game.rating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "리뷰" && (
          <div className="space-y-4">
            {myReviews.map((review) => {
              const game = games.find((g) => g.id === review.gameId);
              return (
                <div key={review.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={game?.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <Link href={`/games/${game?.id}`} className="font-bold text-white text-sm hover:text-[#ff6b2b] transition-colors">
                        {game?.titleKo}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < review.rating ? "fill-[#ff6b2b] text-[#ff6b2b]" : "fill-[#222] text-[#222]"}`} />
                          ))}
                        </div>
                        <span className="text-[11px] text-[#555]">{review.date}</span>
                      </div>
                    </div>
                    <button className="ml-auto p-2 text-[#555] hover:text-white transition-colors">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-[#999] leading-relaxed">{review.content}</p>
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.04] text-[11px] text-[#555]">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {review.playtime}</span>
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {review.likes} 추천</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* DNA Analysis Tab */}
        {activeTab === "DNA 분석" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* DNA Card */}
            <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#ff6b2b]/10 flex items-center justify-center">
                  <Dna className="w-5 h-5 text-[#ff6b2b]" />
                </div>
                <div>
                  <h3 className="font-bold text-white">나의 게임 DNA</h3>
                  <p className="text-xs text-[#666]">{myProfile.gamesPlayed}개 게임 기반 분석</p>
                </div>
              </div>

              <div className="text-center mb-6 p-6 bg-[#0a0a0a] rounded-xl">
                <p className="text-3xl font-black text-[#ff6b2b] mb-1">{myProfile.dnaType}</p>
                <p className="text-sm text-[#777]">{myProfile.dnaDescription}</p>
              </div>

              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#ff6b2b]" />
                장르 선호도
              </h4>
              <DnaChart genres={myProfile.topGenres} />
            </div>

            {/* Tags & Style */}
            <div className="space-y-6">
              <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-6">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#ff6b2b]" />
                  플레이 스타일 태그
                </h3>
                <div className="flex flex-wrap gap-2">
                  {myProfile.topTags.map((tag) => (
                    <span key={tag} className="px-4 py-2 text-sm font-medium bg-[#ff6b2b]/[0.06] text-[#ff8f5e] border border-[#ff6b2b]/15 rounded-xl">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-6">
                <h3 className="font-bold text-white mb-4">DNA 인사이트</h3>
                <div className="space-y-4 text-sm text-[#999]">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ff6b2b] mt-2 flex-shrink-0" />
                    <p>높은 난이도의 게임에서 성취감을 느끼는 <span className="text-white font-medium">도전 지향</span> 성향이 강합니다.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ff8f5e] mt-2 flex-shrink-0" />
                    <p>액션과 RPG 장르를 주로 플레이하며, <span className="text-white font-medium">전투 시스템</span>에 대한 관심이 높습니다.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffb088] mt-2 flex-shrink-0" />
                    <p>인디 게임도 즐기는 편이며, <span className="text-white font-medium">예술적 표현</span>이 돋보이는 작품을 높게 평가합니다.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffd0b5] mt-2 flex-shrink-0" />
                    <p>평균 플레이 시간이 길어 <span className="text-white font-medium">깊이 있는 몰입</span>을 즐기는 타입입니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

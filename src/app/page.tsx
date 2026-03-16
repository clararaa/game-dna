"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Dna, Sparkles, Users, Library, ArrowRight, Star, TrendingUp, Gamepad2, ChevronRight, Eye } from "lucide-react";
import GameCard from "@/components/GameCard";
import { games, reviews } from "@/data/games";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function Home() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const profile = localStorage.getItem("game-dna-profile");
    if (!profile) {
      router.replace("/onboarding");
    } else {
      setReady(true);
    }
  }, [router]);

  const [recentlyViewed] = useLocalStorage<number[]>("game-dna-recent", []);
  const recentGames = recentlyViewed
    .map((id) => games.find((g) => g.id === id))
    .filter(Boolean)
    .slice(0, 6);

  const topGames = games.slice(0, 6);
  const latestReviews = reviews.slice(0, 4);

  if (!ready) {
    return <div className="min-h-screen bg-[#0a0a0a]" />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#ff6b2b]/[0.07] to-transparent" />
          <div className="absolute top-32 left-1/3 w-[500px] h-[500px] bg-[#ff6b2b]/[0.04] rounded-full blur-[120px]" />
          <div className="absolute top-48 right-1/4 w-[400px] h-[400px] bg-[#ff4500]/[0.03] rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#ff6b2b]/[0.08] border border-[#ff6b2b]/20 rounded-full mb-8 animate-slide-up">
              <Sparkles className="w-3.5 h-3.5 text-[#ff6b2b]" />
              <span className="text-xs font-medium text-[#ff8f5e]">AI 기반 게임 취향 분석</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-[1.1] mb-6 animate-slide-up animation-delay-100">
              <span className="text-white">당신의 </span>
              <span className="text-[#ff6b2b]">GAME DNA</span>
              <br />
              <span className="text-white">를 발견하세요</span>
            </h1>

            <p className="text-base sm:text-lg text-[#777] max-w-xl mx-auto mb-10 animate-slide-up animation-delay-200 leading-relaxed">
              플레이한 게임을 기록하고 별점과 리뷰를 남기세요.
              <br />
              AI가 당신만의 플레이 스타일을 분석합니다.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up animation-delay-300">
              <Link
                href="/profile"
                className="group flex items-center gap-2 px-7 py-3.5 bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white font-semibold rounded-xl transition-all"
              >
                <Dna className="w-5 h-5" />
                내 DNA 분석하기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/games"
                className="flex items-center gap-2 px-7 py-3.5 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#3a3a3a] text-[#ccc] hover:text-white font-semibold rounded-xl transition-all"
              >
                <Gamepad2 className="w-5 h-5" />
                게임 둘러보기
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mt-20 max-w-2xl mx-auto animate-slide-up animation-delay-400">
            {[
              { label: "게임", value: "12,847" },
              { label: "리뷰", value: "89,234" },
              { label: "유저", value: "23,456" },
              { label: "DNA 분석", value: "18,901" },
            ].map((stat) => (
              <div key={stat.label} className="text-center py-4">
                <p className="text-xl sm:text-2xl font-black text-white">{stat.value}</p>
                <p className="text-[11px] text-[#555] mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">어떻게 작동하나요?</h2>
          <p className="text-[#666] text-center mb-14 text-sm">3단계로 당신만의 게임 취향을 발견하세요</p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: Library,
                title: "게임 라이브러리 기록",
                desc: "플레이한 게임에 별점과 리뷰를 남기고 나만의 게임 라이브러리를 구축하세요.",
              },
              {
                step: "02",
                icon: Dna,
                title: "AI DNA 분석",
                desc: "AI가 플레이 패턴, 선호 장르, 게임 스타일을 분석해 고유한 게임 DNA를 생성합니다.",
              },
              {
                step: "03",
                icon: Sparkles,
                title: "맞춤 추천 & 매칭",
                desc: "DNA 기반 맞춤 게임 추천과 취향이 비슷한 게이머와의 연결을 제공합니다.",
              },
            ].map((item) => (
              <div key={item.step} className="relative p-6 bg-[#141414] border border-white/[0.04] rounded-xl hover:border-[#ff6b2b]/20 transition-all group">
                <span className="text-[64px] font-black text-[#1a1a1a] absolute -top-2 right-4 select-none group-hover:text-[#ff6b2b]/[0.06] transition-colors">
                  {item.step}
                </span>
                <div className="w-10 h-10 rounded-lg bg-[#ff6b2b]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#ff6b2b]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#777] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Games */}
      <section className="py-20 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#ff6b2b]" />
              <h2 className="text-2xl font-bold text-white">지금 인기 있는 게임</h2>
            </div>
            <Link href="/games" className="flex items-center gap-1 text-sm text-[#777] hover:text-[#ff6b2b] transition-colors">
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topGames.map((game, i) => (
              <GameCard key={game.id} game={game} rank={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentGames.length > 0 && (
        <section className="py-20 border-t border-white/[0.04]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-[#ff6b2b]" />
                <h2 className="text-2xl font-bold text-white">최근 본 게임</h2>
              </div>
              <Link href="/games" className="flex items-center gap-1 text-sm text-[#777] hover:text-[#ff6b2b] transition-colors">
                전체보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentGames.map((game) => (
                <GameCard key={game!.id} game={game!} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Reviews */}
      <section className="py-20 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Star className="w-5 h-5 text-[#ff6b2b]" />
            <h2 className="text-2xl font-bold text-white">최근 리뷰</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {latestReviews.map((review) => {
              const game = games.find((g) => g.id === review.gameId);
              return (
                <div key={review.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-5 hover:border-white/[0.08] transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff6b2b] flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                      {review.userAvatar}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm">{review.userName}</span>
                        {review.dnaMatch && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#ff6b2b]/10 text-[#ff6b2b] rounded">
                            DNA {review.dnaMatch}%
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#555]">{game?.titleKo}</p>
                    </div>
                    <div className="flex items-center gap-0.5 ml-auto">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? "fill-[#ff6b2b] text-[#ff6b2b]" : "fill-[#222] text-[#222]"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#999] leading-relaxed line-clamp-2">{review.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff6b2b]/10 via-[#141414] to-[#ff4500]/5 border border-[#ff6b2b]/10 p-10 sm:p-14 text-center">
            <Dna className="w-10 h-10 text-[#ff6b2b] mx-auto mb-5" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              나만의 게임 DNA를 발견할 준비가 되셨나요?
            </h2>
            <p className="text-[#777] mb-8 max-w-md mx-auto text-sm">
              지금 바로 시작하세요. AI가 당신의 게임 취향을 분석하고 완벽한 다음 게임을 추천합니다.
            </p>
            <Link
              href="/recommend"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white font-semibold rounded-xl transition-all"
            >
              <Sparkles className="w-5 h-5" />
              AI 추천 받기
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Dna className="w-5 h-5 text-[#ff6b2b]" />
              <span className="text-sm font-extrabold text-white">GAME <span className="text-[#ff6b2b]">DNA</span></span>
            </div>
            <div className="flex items-center gap-6 text-xs text-[#555]">
              <Link href="/games" className="hover:text-[#999] transition-colors">게임</Link>
              <Link href="/recommend" className="hover:text-[#999] transition-colors">추천</Link>
              <Link href="/community" className="hover:text-[#999] transition-colors">커뮤니티</Link>
              <Link href="/profile" className="hover:text-[#999] transition-colors">MY</Link>
            </div>
            <p className="text-[11px] text-[#333]">2025 GAME DNA</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

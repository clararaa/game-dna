"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Dna, Star, ArrowRight, RefreshCw, Zap, Target, Brain } from "lucide-react";
import { games } from "@/data/games";

interface Recommendation {
  game: typeof games[0];
  matchScore: number;
  reasons: string[];
}

const recommendations: Recommendation[] = [
  {
    game: games[7], // Hollow Knight
    matchScore: 94,
    reasons: ["하드코어 난이도 선호", "탐험 중심 게임플레이", "인디 게임 높은 평가 이력"],
  },
  {
    game: games[3], // Hades 2
    matchScore: 91,
    reasons: ["빠른 전투 선호", "반복 플레이 즐김", "액션 장르 높은 적합도"],
  },
  {
    game: games[11], // Celeste
    matchScore: 88,
    reasons: ["정밀 조작 게임 선호", "도전적 난이도 매칭", "인디 감성 높은 호응"],
  },
  {
    game: games[1], // BG3
    matchScore: 82,
    reasons: ["RPG 장르 높은 관심", "깊이 있는 스토리 선호", "장시간 플레이 패턴"],
  },
  {
    game: games[9], // MH Wilds
    matchScore: 79,
    reasons: ["보스전 높은 선호도", "액션 RPG 적합", "협동 플레이 경험"],
  },
  {
    game: games[10], // Disco Elysium
    matchScore: 73,
    reasons: ["스토리 중시 성향", "독특한 게임 경험 선호", "RPG 장르 매칭"],
  },
];

export default function RecommendPage() {
  const [analyzing, setAnalyzing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setAnalyzing(false);
            setShowResults(true);
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const analysisSteps = [
    { threshold: 10, label: "게임 라이브러리 분석 중..." },
    { threshold: 30, label: "플레이 패턴 추출 중..." },
    { threshold: 55, label: "장르 선호도 계산 중..." },
    { threshold: 75, label: "DNA 프로필 매칭 중..." },
    { threshold: 90, label: "맞춤 추천 생성 중..." },
    { threshold: 100, label: "분석 완료!" },
  ];

  const currentStep = analysisSteps.find((s) => progress <= s.threshold) || analysisSteps[analysisSteps.length - 1];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6 text-[#ff6b2b]" />
          <h1 className="text-2xl font-bold text-white">AI 맞춤 추천</h1>
        </div>
        <p className="text-sm text-[#666] mb-10">당신의 게임 DNA를 기반으로 AI가 선별한 추천 게임입니다</p>

        {/* Analysis Animation */}
        {analyzing && (
          <div className="max-w-lg mx-auto text-center py-16">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-2 border-[#1a1a1a]" />
              <div
                className="absolute inset-0 rounded-full border-2 border-[#ff6b2b] border-t-transparent animate-spin"
                style={{ animationDuration: "1.5s" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Dna className="w-8 h-8 text-[#ff6b2b]" />
              </div>
            </div>

            <p className="text-white font-semibold mb-2">{currentStep.label}</p>
            <div className="w-full h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-[#ff6b2b] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-[#555]">{progress}%</p>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div className="animate-fade-in">
            {/* DNA Summary */}
            <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-6 mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#ff6b2b]/10 flex items-center justify-center">
                    <Dna className="w-7 h-7 text-[#ff6b2b]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#666]">당신의 게임 DNA 타입</p>
                    <p className="text-xl font-black text-[#ff6b2b]">도전자 (Challenger)</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  {[
                    { icon: Zap, label: "하드코어", value: "95%" },
                    { icon: Target, label: "탐험", value: "82%" },
                    { icon: Brain, label: "전략", value: "71%" },
                  ].map((trait) => (
                    <div key={trait.label} className="text-center">
                      <trait.icon className="w-5 h-5 text-[#ff6b2b] mx-auto mb-1" />
                      <p className="text-xs font-bold text-white">{trait.value}</p>
                      <p className="text-[10px] text-[#555]">{trait.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Games */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">추천 게임 {recommendations.length}개</h2>
              <button className="flex items-center gap-1.5 text-xs text-[#666] hover:text-[#ff6b2b] transition-colors">
                <RefreshCw className="w-3.5 h-3.5" /> 다시 분석
              </button>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec, i) => (
                <Link
                  key={rec.game.id}
                  href={`/games/${rec.game.id}`}
                  className="group block bg-[#141414] border border-white/[0.04] rounded-xl overflow-hidden hover:border-[#ff6b2b]/20 transition-all"
                >
                  <div className="flex items-stretch">
                    <div className="relative w-32 sm:w-44 flex-shrink-0">
                      <img src={rec.game.imageUrl} alt={rec.game.titleKo} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#141414]" />
                      <div className="absolute top-3 left-3 w-7 h-7 rounded-lg bg-[#ff6b2b] flex items-center justify-center text-white text-xs font-black">
                        {i + 1}
                      </div>
                    </div>
                    <div className="flex-1 p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-white group-hover:text-[#ff6b2b] transition-colors">
                            {rec.game.titleKo}
                          </h3>
                          <p className="text-[11px] text-[#555] mt-0.5">
                            {rec.game.developer} &middot; {rec.game.genre.join(", ")}
                          </p>
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#ff6b2b]/10 rounded-lg">
                            <Dna className="w-3.5 h-3.5 text-[#ff6b2b]" />
                            <span className="text-sm font-black text-[#ff6b2b]">{rec.matchScore}%</span>
                          </div>
                          <p className="text-[10px] text-[#555] mt-1">DNA 매칭</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 mt-2">
                        <Star className="w-3.5 h-3.5 fill-[#ff6b2b] text-[#ff6b2b]" />
                        <span className="text-sm font-bold text-[#ff6b2b]">{rec.game.rating}</span>
                        <span className="text-[11px] text-[#555] ml-1">{rec.game.reviewCount.toLocaleString()} 리뷰</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {rec.reasons.map((reason) => (
                          <span key={reason} className="px-2 py-0.5 text-[10px] font-medium bg-white/[0.04] text-[#888] rounded">
                            {reason}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center pr-5">
                      <ArrowRight className="w-5 h-5 text-[#333] group-hover:text-[#ff6b2b] transition-colors" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

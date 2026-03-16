"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { Dna, Sword, BookOpen, Compass, Users, Heart, Brain, Sparkles, ArrowRight } from "lucide-react";
import { dnaResults, type DnaTypeKey } from "@/data/dna-test";
import DnaShareCard from "@/components/DnaShareCard";

const iconMap: Record<string, React.ReactNode> = {
  Sword: <Sword className="w-10 h-10" />,
  BookOpen: <BookOpen className="w-10 h-10" />,
  Compass: <Compass className="w-10 h-10" />,
  Users: <Users className="w-10 h-10" />,
  Heart: <Heart className="w-10 h-10" />,
  Brain: <Brain className="w-10 h-10" />,
};

interface ShareData {
  t: DnaTypeKey;
  s: Record<DnaTypeKey, number>;
}

export default function SharePage() {
  const params = useParams();
  const router = useRouter();

  const data = useMemo<ShareData | null>(() => {
    try {
      const decoded = atob(params.id as string);
      return JSON.parse(decoded);
    } catch {
      return null;
    }
  }, [params.id]);

  if (!data || !dnaResults[data.t]) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <div className="text-center">
          <Dna className="w-12 h-12 text-[#333] mx-auto mb-4" />
          <h1 className="text-xl font-bold text-white mb-2">잘못된 링크입니다</h1>
          <p className="text-[#666] text-sm mb-6">이 공유 링크는 유효하지 않아요.</p>
          <button
            onClick={() => router.push("/onboarding")}
            className="px-6 py-3 bg-[#ff6b2b] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            나의 Game DNA 찾기
          </button>
        </div>
      </div>
    );
  }

  const result = dnaResults[data.t];
  const totalScore = Object.values(data.s).reduce((a, b) => a + b, 0);
  const sortedScores = Object.entries(data.s)
    .sort(([, a], [, b]) => b - a)
    .map(([key, val]) => ({
      key: key as DnaTypeKey,
      result: dnaResults[key as DnaTypeKey],
      percent: Math.round((val / totalScore) * 100),
    }));

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(ellipse at center top, ${result.color}, transparent 70%)` }}
        />

        <div className="relative max-w-lg mx-auto px-4 pt-12 pb-6 text-center">
          <p className="text-[#666] text-xs mb-6">친구의 Game DNA 결과</p>

          {/* Icon */}
          <div
            className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${result.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg`}
            style={{ boxShadow: `0 8px 32px ${result.color}33` }}
          >
            <div className="text-white">{iconMap[result.icon]}</div>
          </div>

          <h1 className="text-3xl font-bold mb-1">
            <span style={{ color: result.color }}>{result.type}</span>
          </h1>
          <p className="text-[#666] text-sm mb-4">{result.typeEn}</p>
          <p className="text-[#aaa] text-sm leading-relaxed max-w-sm mx-auto">
            {result.detailDescription}
          </p>
        </div>
      </div>

      {/* Detail */}
      <div className="max-w-lg mx-auto px-4 pb-20 space-y-6">
        {/* Score bars */}
        <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">DNA 성향 분석</h3>
          <div className="space-y-3">
            {sortedScores.map((item) => (
              <div key={item.key} className="flex items-center gap-3">
                <div className="text-xs w-14 text-right flex-shrink-0" style={{ color: item.result.color }}>
                  {item.result.type}
                </div>
                <div className="flex-1 h-2 bg-[#222] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.percent}%`, backgroundColor: item.result.color }}
                  />
                </div>
                <span className="text-xs text-[#666] w-8">{item.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-3">강점</h3>
          <div className="flex flex-wrap gap-2">
            {result.strengths.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 text-xs rounded-full border"
                style={{ borderColor: `${result.color}33`, color: result.color, backgroundColor: `${result.color}0a` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Games */}
        <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-3">추천 게임</h3>
          <div className="space-y-2">
            {result.recommendedGames.map((g) => (
              <div key={g} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#0a0a0a]">
                <Sparkles className="w-3.5 h-3.5 flex-shrink-0" style={{ color: result.color }} />
                <span className="text-sm text-[#ccc]">{g}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA - Take Test */}
        <div className="bg-gradient-to-br from-[#ff6b2b]/10 to-transparent border border-[#ff6b2b]/20 rounded-xl p-6 text-center">
          <Dna className="w-8 h-8 text-[#ff6b2b] mx-auto mb-3" />
          <h3 className="text-white font-bold mb-2">나의 Game DNA는?</h3>
          <p className="text-[#888] text-xs mb-4">8개 질문으로 나만의 게이머 성향을 알아보세요</p>
          <button
            onClick={() => router.push("/onboarding")}
            className="w-full py-4 bg-gradient-to-r from-[#ff6b2b] to-[#ff4500] text-white font-bold rounded-xl text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            나도 테스트하기
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
